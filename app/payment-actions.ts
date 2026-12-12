"use server";

import { createClient } from "@/lib/supabase/server";

async function getUserAndProfile() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) throw new Error("Please sign in again.");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || profile.account_status !== "active") {
    throw new Error("Your account is not active.");
  }

  return { supabase, user, profile };
}

export async function uploadPaymentProof(formData: FormData) {
  try {
    const { supabase, user, profile } = await getUserAndProfile();

    if (profile.role !== "client") {
      throw new Error("Only clients can submit payment proofs.");
    }

    const invoiceId = String(formData.get("invoice_id") || "");
    const amount = Number(formData.get("amount"));
    const method = String(formData.get("payment_method") || "");
    const reference = String(formData.get("transaction_reference") || "").trim();
    const file = formData.get("proof");

    if (!invoiceId || !Number.isFinite(amount) || amount <= 0) {
      throw new Error("Enter a valid payment amount.");
    }

    if (!["bank_transfer", "wallet", "other"].includes(method)) {
      throw new Error("Invalid payment method.");
    }

    if (!(file instanceof File) || file.size === 0) {
      throw new Error("Please select a payment proof.");
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Maximum file size is 5 MB.");
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      throw new Error("Only PDF, JPG, PNG and WebP files are allowed.");
    }

    const { data: membership, error: membershipError } = await supabase
      .from("client_memberships")
      .select("client_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (membershipError) {
      throw new Error(`Could not read client membership: ${membershipError.message}`);
    }
    if (!membership) throw new Error("Client membership not found.");

    const { data: invoice, error: invoiceError } = await supabase
      .from("invoices")
      .select("id, client_id, currency_code, balance_due, status")
      .eq("id", invoiceId)
      .eq("client_id", membership.client_id)
      .maybeSingle();

    if (invoiceError || !invoice) throw new Error("Invoice not found.");

    if (!["issued", "partially_paid", "overdue"].includes(invoice.status)) {
      throw new Error("This invoice cannot accept payments.");
    }

    if (amount > Number(invoice.balance_due)) {
      throw new Error("Payment amount cannot exceed the remaining balance.");
    }

    const extension = file.name.split(".").pop()?.toLowerCase() || "file";
    const safeExtension = ["pdf", "jpg", "jpeg", "png", "webp"].includes(extension)
      ? extension
      : "file";

    const storagePath =
      `${user.id}/${invoice.id}/${crypto.randomUUID()}.${safeExtension}`;

    const { error: uploadError } = await supabase.storage
      .from("payment-proofs")
      .upload(storagePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) throw new Error(uploadError.message);

    const { error: insertError } = await supabase
      .from("payment_submissions")
      .insert({
        invoice_id: invoice.id,
        submitted_by: user.id,
        amount,
        currency_code: invoice.currency_code,
        payment_method: method,
        transaction_reference: reference || null,
        proof_storage_path: storagePath,
        status: "pending",
      });

    if (insertError) {
      await supabase.storage.from("payment-proofs").remove([storagePath]);
      throw new Error(insertError.message);
    }

    return { success: true, message: "Payment proof submitted successfully." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Could not submit payment proof.",
    };
  }
}

export async function approvePaymentSubmission(submissionId: string) {
  try {
    const { supabase, profile } = await getUserAndProfile();

    if (!["owner", "admin", "finance"].includes(profile.role)) {
      throw new Error("You are not authorized to approve payments.");
    }

    const { error } = await supabase.rpc("approve_payment_submission", {
      p_submission_id: submissionId,
    });

    if (error) throw new Error(error.message);

    return { success: true, message: "Payment approved and invoice updated." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Approval failed.",
    };
  }
}

export async function rejectPaymentSubmission(
  submissionId: string,
  reason: string
) {
  try {
    const { supabase, profile } = await getUserAndProfile();

    if (!["owner", "admin", "finance"].includes(profile.role)) {
      throw new Error("You are not authorized to reject payments.");
    }

    if (!reason.trim()) throw new Error("Enter a rejection reason.");

    const { error } = await supabase.rpc("reject_payment_submission", {
      p_submission_id: submissionId,
      p_rejection_reason: reason.trim(),
    });

    if (error) throw new Error(error.message);

    return { success: true, message: "Payment submission rejected." };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Rejection failed.",
    };
  }
}
