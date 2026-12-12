import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import FinancePaymentReviews from "@/components/FinancePaymentReviews";

import CreateInvoiceForm from "@/components/CreateInvoiceForm";
export const instant = false;

export default async function FinancePortal() {
  await connection();
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/workspace/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || profile.account_status !== "active") {
    redirect("/workspace/login");
  }

  const isAdmin = ["owner", "admin"].includes(profile.role);

  if (profile.role !== "finance" && !isAdmin) {
    const destinations: Record<string, string> = {
      client: "/client",
      employee: "/employee",
      department_manager: "/employee",
    };
    redirect(destinations[profile.role] || "/workspace/login");
  }

  const { data: submissions } = await supabase
    .from("payment_submissions")
    .select("id, invoice_id, amount, currency_code, payment_method, transaction_reference, proof_storage_path, created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  const invoiceIds = [...new Set((submissions || []).map((item) => item.invoice_id))];

  const { data: invoices } = invoiceIds.length
    ? await supabase
        .from("invoices")
        .select("id, invoice_number")
        .in("id", invoiceIds)
    : { data: [] };

  const invoiceMap = new Map((invoices || []).map((item) => [item.id, item.invoice_number]));

  const reviews = await Promise.all((submissions || []).map(async (item) => {
    const { data: signed } = await supabase.storage
      .from("payment-proofs")
      .createSignedUrl(item.proof_storage_path, 300);

    return {
      id: item.id,
      amount: Number(item.amount),
      currency_code: item.currency_code,
      payment_method: item.payment_method,
      transaction_reference: item.transaction_reference,
      created_at: item.created_at,
      proofUrl: signed?.signedUrl || null,
      invoiceNumber: invoiceMap.get(item.invoice_id) || "Invoice",
    };
  }));

  return (
    <main className="min-h-screen bg-[#F7F7F2] px-6 py-12 text-[#20221F]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#8DAA22]">MAETHOR OS</p>
        <h1 className="mt-3 text-4xl font-bold">Finance Portal</h1>
        <p className="mt-3 text-gray-600">
          Finance operations, payment reviews and financial records.
        </p>

        <CreateInvoiceForm />

      <FinancePaymentReviews reviews={reviews} />

        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">Invoices & Quotes</h2>
            <p className="mt-2 text-sm text-gray-600">Create and manage client quotes and invoices.</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">Expenses</h2>
            <p className="mt-2 text-sm text-gray-600">Track company expenses and operating costs.</p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">Payroll</h2>
            <p className="mt-2 text-sm text-gray-600">Manage payroll periods and employee records.</p>
          </div>
        </section>

        <div className="mt-8 text-sm text-gray-500">
          Signed in as {user.email} · Role: {profile.role}
        </div>

        {isAdmin && (
          <Link className="mt-4 inline-block font-semibold underline" href="/admin">
            Open Admin Dashboard
          </Link>
        )}
      </div>
    </main>
  );
}
