
"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Quotation = {
  id: string;
  company: string;
  email: string;
  market: "eg" | "sa";
  currency: string;
  selected_packages: {
    category?: string;
    package?: string;
    billing?: string;
    price?: [number, number | null];
  }[];
  project_estimate: string | null;
  monthly_estimate: string | null;
  project_details: string | null;
  status: string;
  created_at: string;
};

const statuses = [
  { value: "pending", label: "Pending" },
  { value: "reviewing", label: "Reviewing" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

export default function QuotationsPage() {
  const [requests, setRequests] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadRequests() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("quotation_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setRequests((data || []) as Quotation[]);
    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from("quotation_requests")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert("Unable to update request status.");
      return;
    }

    setRequests((current) =>
      current.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
  }

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F2] p-6 md:p-10 text-[#20221F]">
        <div className="mx-auto max-w-6xl">

          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#829D24] font-bold">
                MAETHOR / ADMIN
              </p>
              <h1 className="text-3xl font-semibold mt-3">
                Quotation Requests
              </h1>
              <p className="text-sm text-[#777] mt-2">
                Review and manage incoming customer requests.
              </p>
            </div>

            <button
              onClick={loadRequests}
              className="rounded-lg bg-[#20221F] px-5 py-3 text-sm text-white"
            >
              Refresh Requests
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statuses.map((status) => (
              <div key={status.value} className="bg-white rounded-xl p-5 border border-[#e8e8e2]">
                <p className="text-sm text-[#777]">{status.label}</p>
                <p className="text-2xl font-semibold mt-2">
                  {requests.filter((r) => r.status === status.value).length}
                </p>
              </div>
            ))}
          </div>

          {loading && (
            <p className="py-10 text-center text-[#777]">
              Loading quotation requests...
            </p>
          )}

          {error && (
            <div className="rounded-xl bg-red-50 p-5 text-red-700">
              {error}
            </div>
          )}

          {!loading && !error && requests.length === 0 && (
            <div className="rounded-xl bg-white p-10 text-center border border-[#e8e8e2]">
              No quotation requests yet.
            </div>
          )}

          <div className="space-y-5">
            {requests.map((request) => (
              <article
                key={request.id}
                className="rounded-xl border border-[#e8e8e2] bg-white p-6"
              >
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">
                      {request.company}
                    </h2>
                    <a
                      href={`mailto:${request.email}`}
                      className="text-sm text-[#829D24] mt-1 block"
                    >
                      {request.email}
                    </a>
                    <p className="text-xs text-[#888] mt-2">
                      {new Date(request.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs text-[#777] mb-2">
                      Request Status
                    </label>
                    <select
                      value={request.status}
                      onChange={(e) =>
                        updateStatus(request.id, e.target.value)
                      }
                      className="rounded-lg border border-[#ddd] bg-white px-4 py-2 text-sm"
                    >
                      {statuses.map((status) => (
                        <option key={status.value} value={status.value}>
                          {status.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mt-6">
                  <div className="rounded-lg bg-[#F7F7F2] p-4">
                    <p className="text-xs text-[#777]">Market</p>
                    <p className="font-semibold mt-1">
                      {request.market === "eg" ? "Egypt" : "Saudi Arabia"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F7F7F2] p-4">
                    <p className="text-xs text-[#777]">Project Estimate</p>
                    <p className="font-semibold mt-1">
                      {request.project_estimate || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F7F7F2] p-4">
                    <p className="text-xs text-[#777]">Monthly Estimate</p>
                    <p className="font-semibold mt-1">
                      {request.monthly_estimate || "—"}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold mb-3">Selected Packages</h3>

                  <div className="space-y-2">
                    {(request.selected_packages || []).map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-wrap justify-between gap-2 border-b border-[#eee] pb-2 text-sm"
                      >
                        <span>
                          {item.category}: {item.package}
                          {item.billing === "monthly" ? " (Monthly)" : ""}
                        </span>
                        <span className="text-[#777]">
                          {Array.isArray(item.price)
                            ? `${item.price[0]} – ${item.price[1] ?? "Custom"} ${request.currency}`
                            : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {request.project_details && (
                  <div className="mt-6 rounded-lg bg-[#F7F7F2] p-4">
                    <h3 className="text-sm font-semibold mb-2">
                      Project Details
                    </h3>
                    <p className="text-sm text-[#666] whitespace-pre-wrap">
                      {request.project_details}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>

        </div>
      </main>
    </AdminGuard>
  );
}
