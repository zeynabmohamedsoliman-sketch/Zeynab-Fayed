"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  approvePaymentSubmission,
  rejectPaymentSubmission,
} from "@/app/payment-actions";

type Review = {
  id: string;
  amount: number;
  currency_code: string;
  payment_method: string;
  transaction_reference: string | null;
  created_at: string;
  proofUrl: string | null;
  invoiceNumber: string;
};

export default function FinancePaymentReviews({ reviews }: { reviews: Review[] }) {
  const router = useRouter();
  const [reason, setReason] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [busy, startTransition] = useTransition();

  async function approve(id: string) {
    setMessage("");
    const result = await approvePaymentSubmission(id);
    setMessage(result.message);
    if (result.success) startTransition(() => router.refresh());
  }

  async function reject(id: string) {
    setMessage("");
    const result = await rejectPaymentSubmission(id, reason[id] || "");
    setMessage(result.message);
    if (result.success) startTransition(() => router.refresh());
  }

  return (
    <section className="mt-10 space-y-5">
      <div>
        <h2 className="text-2xl font-bold">Payment Reviews</h2>
        <p className="mt-1 text-sm text-gray-600">
          Review uploaded proofs before recording payments.
        </p>
      </div>

      {message && <p className="rounded-xl bg-white p-4 text-sm" role="status">{message}</p>}

      {reviews.length === 0 && (
        <div className="rounded-2xl border border-black/10 bg-white p-6">
          No pending payment submissions.
        </div>
      )}

      {reviews.map((item) => (
        <article key={item.id} className="rounded-2xl border border-black/10 bg-white p-6">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <h3 className="font-bold">{item.invoiceNumber}</h3>
              <p className="mt-1 text-sm text-gray-500">
                {new Date(item.created_at).toLocaleString()}
              </p>
            </div>
            <strong>{item.currency_code} {Number(item.amount).toFixed(2)}</strong>
          </div>

          <p className="mt-3 text-sm">
            Method: {item.payment_method.replaceAll("_", " ")}
          </p>
          {item.transaction_reference && (
            <p className="mt-1 break-all text-sm text-gray-500">
              Reference: {item.transaction_reference}
            </p>
          )}

          {item.proofUrl ? (
            <a
              href={item.proofUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-semibold text-[#718A18] underline"
            >
              Open payment proof
            </a>
          ) : (
            <p className="mt-4 text-sm text-red-700">Could not generate proof preview.</p>
          )}

          <div className="mt-5 grid gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={() => approve(item.id)}
              className="rounded-xl bg-[#20221F] px-5 py-3 font-semibold text-white disabled:opacity-50"
            >
              Approve payment
            </button>

            <label className="text-sm">
              Rejection reason
              <input
                value={reason[item.id] || ""}
                onChange={(event) =>
                  setReason((current) => ({ ...current, [item.id]: event.target.value }))
                }
                maxLength={500}
                placeholder="Explain why this proof is rejected"
                className="mt-1 w-full rounded-lg border border-gray-300 p-3"
              />
            </label>

            <button
              type="button"
              disabled={busy || !(reason[item.id] || "").trim()}
              onClick={() => reject(item.id)}
              className="rounded-xl border border-red-300 px-5 py-3 font-semibold text-red-700 disabled:opacity-50"
            >
              Reject submission
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
