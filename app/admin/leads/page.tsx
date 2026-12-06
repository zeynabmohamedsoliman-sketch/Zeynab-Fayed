
"use client";
import AdminGuard from "@/components/AdminGuard";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const supabase = createClient();

type Lead = {
  id: number;
  name: string;
  email: string;
  company: string | null;
  service: string;
  message: string;
  status: string;
  created_at: string;
};

const statuses = ["New", "Contacted", "Qualified", "Converted", "Closed"];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState("All");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLeads() {
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setLeads(data || []);
      }

      setLoading(false);
    }

    loadLeads();
  }, []);

  async function updateStatus(id: number, status: string) {
    const { error } = await supabase
      .from("leads")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert("Could not update status: " + error.message);
      return;
    }

    setLeads((current) =>
      current.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );

    if (selectedLead?.id === id) {
      setSelectedLead({ ...selectedLead, status });
    }
  }


  async function deleteLead(lead: Lead) {
    if (!window.confirm(`Permanently delete the inquiry from ${lead.name}?`)) return;

    const { error } = await supabase
      .from("leads")
      .delete()
      .eq("id", lead.id);

    if (error) {
      alert("Could not delete lead: " + error.message);
      return;
    }

    setLeads((current) => current.filter((item) => item.id !== lead.id));
    setSelectedLead(null);
  }

  const filteredLeads =
    filter === "All"
      ? leads
      : leads.filter((lead) => lead.status === filter);

  return (
  <AdminGuard>
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <header className="border-b border-black/10 bg-white px-6 py-8 md:px-10">
        <a href="/admin" className="text-sm text-[#777B70]">
          ← Back to Dashboard
        </a>
        <h1 className="mt-3 text-3xl font-semibold">
          Leads & Contact Inquiries
        </h1>
        <p className="mt-2 text-sm text-[#777B70]">
          Manage inquiries and track your potential clients.
        </p>
      </header>

      <section className="p-6 md:p-10">
        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-6">
          {["New", "Contacted", "Qualified", "Converted", "Closed", "All"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-xl border p-4 text-left transition ${
                  filter === status
                    ? "border-[#20221F] bg-[#20221F] text-white"
                    : "border-black/10 bg-white hover:bg-[#EFEFE9]"
                }`}
              >
                <p className="text-xs opacity-70">
                  {status === "All" ? "All Leads" : status}
                </p>
                <p className="mt-2 text-2xl font-semibold">
                  {status === "All"
                    ? leads.length
                    : leads.filter((lead) => lead.status === status).length}
                </p>
              </button>
            )
          )}
        </div>

        {loading && (
          <p className="p-8 text-center text-sm text-[#777B70]">
            Loading leads...
          </p>
        )}

        {error && (
          <p className="rounded-xl bg-red-50 p-5 text-sm text-red-700">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="border-b border-black/10 bg-[#FAFAF7]">
                <tr>
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Company</th>
                  <th className="p-4 font-medium">Service</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-black/5">
                    <td className="p-4">
                      <p className="font-medium">{lead.name}</p>
                      <p className="mt-1 text-xs text-[#777B70]">
                        {lead.email}
                      </p>
                    </td>
                    <td className="p-4">{lead.company || "—"}</td>
                    <td className="p-4">{lead.service}</td>
                    <td className="p-4">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4">
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          updateStatus(lead.id, e.target.value)
                        }
                        className="rounded-lg border border-black/10 bg-white px-3 py-2 text-xs"
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedLead(lead)}
                  className="rounded-full border border-black/10 px-4 py-1.5 text-xs font-medium hover:bg-[#F7F7F2]"
                >
                  View
                </button>
                <button
                  onClick={() => deleteLead(lead)}
                  className="rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
                >
                  Delete
                </button>
              </div>
            </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredLeads.length === 0 && (
              <div className="p-10 text-center text-sm text-[#777B70]">
                No leads in this category yet.
              </div>
            )}
          </div>
        )}

        {selectedLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Lead Details</h2>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <p><strong>Name:</strong> {selectedLead.name}</p>
                <p><strong>Email:</strong> {selectedLead.email}</p>
                <p><strong>Company:</strong> {selectedLead.company || "—"}</p>
                <p><strong>Service:</strong> {selectedLead.service}</p>
                <p><strong>Status:</strong> {selectedLead.status}</p>
                <div>
                  <strong>Project Details:</strong>
                  <p className="mt-2 whitespace-pre-wrap leading-7 text-[#686B64]">
                    {selectedLead.message}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedLead(null)}
                className="mt-6 rounded-full bg-[#20221F] px-5 py-2 text-sm text-white"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </section>
        </main>
  </AdminGuard>
  );
}
