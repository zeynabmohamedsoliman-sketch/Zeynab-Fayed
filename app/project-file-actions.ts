"use server";

import { createClient } from "@/lib/supabase/server";

export async function getProjectFileDownloadUrl(fileId: string) {
  try {
    if (!fileId) return { error: "Invalid file." };

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { error: "Please sign in again." };

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, account_status")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.role !== "client" || profile.account_status !== "active") {
      return { error: "Not authorized." };
    }

    const { data: membership, error: membershipError } = await supabase
      .from("client_memberships")
      .select("client_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (membershipError || !membership) {
      return { error: "Client membership not found." };
    }

    const { data: file, error: fileError } = await supabase
      .from("project_files")
      .select("id, project_id, invoice_id, storage_path, file_name, visibility, status")
      .eq("id", fileId)
      .maybeSingle();

    if (fileError || !file) {
      return { error: "File not found." };
    }

    if (file.visibility !== "client" || file.status !== "published") {
      return { error: "This file is not available." };
    }

    if (!file.invoice_id) {
      return { error: "No invoice is linked to this file." };
    }

    const { data: invoice, error: invoiceError } = await supabase
      .from("invoices")
      .select("id, total_amount, amount_paid, balance_due")
      .eq("id", file.invoice_id)
      .eq("project_id", file.project_id)
      .eq("client_id", membership.client_id)
      .maybeSingle();

    if (invoiceError || !invoice) {
      return { error: "Invoice not found." };
    }

    const total = Number(invoice.total_amount);
    const paid = Number(invoice.amount_paid);
    const balance = Number(invoice.balance_due);

    if (
      !Number.isFinite(total) ||
      !Number.isFinite(paid) ||
      !Number.isFinite(balance) ||
      total <= 0 ||
      paid < total ||
      balance > 0
    ) {
      return {
        error: "Download locked. Please pay the invoice in full.",
      };
    }

    const { data, error: storageError } = await supabase.storage
      .from("project-files")
      .createSignedUrl(file.storage_path, 60, {
        download: file.file_name,
      });

    if (storageError || !data?.signedUrl) {
      return {
        error: storageError?.message || "Could not prepare download.",
      };
    }

    return { url: data.signedUrl };
  } catch {
    return { error: "An unexpected error occurred." };
  }
}
