"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { uploadPaymentProof } from "@/app/payment-actions";

type Invoice = {
  id: string;
  invoice_number: string;
  currency_code: string;
  total_amount: number;
  amount_paid: number;
  balance_due: number;
  status: string;
  due_date: string | null;
};

type Submission = {
  id: string;
  invoice_id: string;
  amount: number;
  currency_code: string;
  payment_method: string;
  status: string;
  rejection_reason: string | null;
  created_at: string;
};

export default function ClientPayments({
  invoices,
  submissions,
}: {
  invoices: Invoice[];
  submissions: Submission[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [busyInvoice, setBusyInvoice] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>, invoiceId: string) {
    event.preventDefault();
    setMessage("");
    setBusyInvoice(invoiceId);

    const formData = new FormData(event.currentTarget);
    formData.set("invoice_id", invoiceId);

    const result = await uploadPaymentProof(formData);
    setMessage(result.message);
    setBusyInvoice("");

    if (result.success) {
      event.currentTarget.reset();
      startTransition(() => router.refresh());
    }
  }

  return (
    <section className="mt-10 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Invoices & Payments</h2>
        <p className="mt-1 text-sm text-gray-600">
          Review your balances and submit payment proofs securely.
        </p>
      </div>

      {message && (
        <p className="rounded-xl bg-white p-4 text-sm" role="status">{message}</p>
      )}

      {invoices.length === 0 && (
        <div className="rounded-2xl border border-black/10 bg-white p-6">
          No invoices are available yet.
        </div>
      )}

      {invoices.map((invoice) => (
        <article key={invoice.id} className="rounded-2xl border border-black/10 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold">{invoice.invoice_number}</h3>
              <p className="mt-1 text-sm text-gray-500">
                Status: {invoice.status.replaceAll("_", " ")}
                {invoice.due_date ? ` · Due: ${invoice.due_date}` : ""}
              </p>
            </div>
            <span className="rounded-full bg-[#F0F4E4] px-3 py-1 text-sm font-semibold">
              {invoice.currency_code} {Number(invoice.balance_due).toFixed(2)} due
            </span>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
            <div><p className="text-gray-500">Total</p><strong>{Number(invoice.total_amount).toFixed(2)}</strong></div>
            <div><p className="text-gray-500">Paid</p><strong>{Number(invoice.amount_paid).toFixed(2)}</strong></div>
            <div><p className="text-gray-500">Remaining</p><strong>{Number(invoice.balance_due).toFixed(2)}</strong></div>
          </div>

          {Number(invoice.balance_due) > 0 &&
            ["issued", "partially_paid", "overdue"].includes(invoice.status) && (
            <form
              className="mt-6 grid gap-3 border-t border-black/10 pt-5"
              onSubmit={(event) => submit(event, invoice.id)}
            >
              <h4 className="font-semibold">Submit payment proof</h4>

              <label className="text-sm">
                Amount ({invoice.currency_code})
                <input
                  name="amount"
                  type="number"
                  min="0.01"
                  max={invoice.balance_due}
                  step="0.01"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 p-3"
                />
              </label>

              <label className="text-sm">
                Payment method
                <select
                  name="payment_method"
                  required
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-3"
                >
                  <option value="bank_transfer">Bank transfer</option>
                  <option value="wallet">Mobile wallet</option>
                  <option value="other">Other</option>
                </select>
              </label>

              <label className="text-sm">
                Transaction reference (optional)
                <input
                  name="transaction_reference"
                  maxLength={200}
                  className="mt-1 w-full rounded-lg border border-gray-300 p-3"
                />
              </label>

              <label className="text-sm">
                Proof file (PDF, JPG, PNG or WebP · max 5 MB)
                <input
                  name="proof"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  required
                  className="mt-1 block w-full rounded-lg border border-gray-300 p-3"
                />
              </label>

              <button
                type="submit"
                disabled={pending || busyInvoice === invoice.id}
                className="rounded-xl bg-[#20221F] px-5 py-3 font-semibold text-white disabled:opacity-50"
              >
                {busyInvoice === invoice.id ? "Submitting..." : "Submit payment proof"}
              </button>
            </form>
          )}
        </article>
      ))}

      <div className="rounded-2xl border border-black/10 bg-white p-6">
        <h3 className="text-lg font-bold">Payment submission history</h3>
        {submissions.length === 0 ? (
          <p className="mt-3 text-sm text-gray-500">No payment submissions yet.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {submissions.map((item) => (
              <div key={item.id} className="rounded-xl bg-[#F7F7F2] p-4 text-sm">
                <div className="flex flex-wrap justify-between gap-2">
                  <strong>{item.currency_code} {Number(item.amount).toFixed(2)}</strong>
                  <span className="font-semibold">{item.status}</span>
                </div>
                <p className="mt-1 text-gray-500">
                  {item.payment_method.replaceAll("_", " ")} · {new Date(item.created_at).toLocaleString()}
                </p>
                {item.rejection_reason && (
                  <p className="mt-2 text-red-700">Reason: {item.rejection_reason}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
