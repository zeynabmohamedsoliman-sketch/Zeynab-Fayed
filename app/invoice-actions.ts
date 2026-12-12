"use server";

import { createClient } from "@/lib/supabase/server";

export async function createInvoice(formData: FormData) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Please sign in again." };

  const { data: profile } = await supabase
    .from("profiles")
    .select("role,account_status")
    .eq("id", user.id)
    .single();

  if (!profile || profile.account_status !== "active" ||
      !["owner", "admin", "finance"].includes(profile.role)) {
    return { error: "You are not allowed to create invoices." };
  }

  const clientId = String(formData.get("client_id") || "");
  const projectId = String(formData.get("project_id") || "");
  const currencyCode = String(formData.get("currency_code") || "").toUpperCase();
  const subtotalInput = Number(formData.get("subtotal"));
  const discountInput = Number(formData.get("discount_amount") || 0);
  const taxInput = Number(formData.get("tax_amount") || 0);
  const dueDate = String(formData.get("due_date") || "");
  const notes = String(formData.get("notes") || "").trim();

  if (!clientId || !currencyCode ||
      !Number.isFinite(subtotalInput) ||
      !Number.isFinite(discountInput) ||
      !Number.isFinite(taxInput) ||
      subtotalInput <= 0 || discountInput < 0 || taxInput < 0 ||
      discountInput > subtotalInput) {
    return { error: "Please check the invoice amounts and required fields." };
  }

  const { data: currency } = await supabase
    .from("currencies")
    .select("code,decimal_places")
    .eq("code", currencyCode)
    .eq("is_active", true)
    .single();

  if (!currency) return { error: "Please select an active currency." };

  const { data: client } = await supabase
    .from("clients")
    .select("id")
    .eq("id", clientId)
    .single();

  if (!client) return { error: "Selected client was not found." };

  if (projectId) {
    const { data: project } = await supabase
      .from("projects")
      .select("id")
      .eq("id", projectId)
      .eq("client_id", clientId)
      .single();

    if (!project) return { error: "The selected project does not belong to this client." };
  }

  const factor = 10 ** Number(currency.decimal_places || 2);
  const toMinor = (value: number) => Math.round(value * factor);
  const subtotalMinor = toMinor(subtotalInput);
  const discountMinor = toMinor(discountInput);
  const taxMinor = toMinor(taxInput);
  const totalMinor = subtotalMinor - discountMinor + taxMinor;

  if (totalMinor <= 0) return { error: "The invoice total must be greater than zero." };

  const total = totalMinor / factor;
  const today = new Date().toISOString().slice(0, 10);
  const invoiceNumber = `INV-${today.replaceAll("-", "")}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;

  const { data: invoice, error } = await supabase
    .from("invoices")
    .insert({
      invoice_number: invoiceNumber,
      client_id: clientId,
      project_id: projectId || null,
      currency_code: currencyCode,
      subtotal: subtotalMinor / factor,
      discount_amount: discountMinor / factor,
      tax_amount: taxMinor / factor,
      total_amount: total,
      amount_paid: 0,
      balance_due: total,
      status: "issued",
      issue_date: today,
      due_date: dueDate || null,
      notes: notes || null,
      created_by: user.id,
    })
    .select("id,invoice_number")
    .single();

  if (error) return { error: error.message };

  return { success: true, invoiceNumber: invoice.invoice_number };
}
