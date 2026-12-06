"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Client = {
  id: string;
  name: string;
  company: string | null;
  email: string | null;
  phone: string | null;
  service: string | null;
  status: string;
  notes: string | null;
};

type ClientForm = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  status: string;
  notes: string;
};

const emptyForm: ClientForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  status: "Active",
  notes: "",
};

const inputClass =
  "mt-2 w-full rounded-lg border border-[#20221F]/15 bg-[#FAFAF8] px-4 py-3 text-sm outline-none focus:border-[#8DAA22]";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [form, setForm] = useState<ClientForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadClients() {
    setLoading(true);

    const { data, error } = await supabase
      .from("clients")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) setError(error.message);
    else setClients((data ?? []) as Client[]);

    setLoading(false);
  }

  useEffect(() => {
    loadClients();
  }, []);

  const filteredClients = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return clients;

    return clients.filter((client) =>
      [
        client.name,
        client.company,
        client.email,
        client.phone,
        client.service,
      ].some((value) => (value ?? "").toLowerCase().includes(term))
    );
  }, [clients, search]);

  function updateField(key: keyof ClientForm, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function openNewForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setMessage("");
    setShowForm(true);
  }

  function openEditForm(client: Client) {
    setEditingId(client.id);
    setForm({
      name: client.name,
      company: client.company ?? "",
      email: client.email ?? "",
      phone: client.phone ?? "",
      service: client.service ?? "",
      status: client.status,
      notes: client.notes ?? "",
    });
    setError("");
    setMessage("");
    setShowForm(true);
  }

  async function saveClient(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Client name is required.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    const payload = {
      name: form.name.trim(),
      company: form.company.trim() || null,
      email: form.email.trim() || null,
      phone: form.phone.trim() || null,
      service: form.service.trim() || null,
      status: form.status,
      notes: form.notes.trim() || null,
      updated_at: new Date().toISOString(),
    };

    const result = editingId
      ? await supabase.from("clients").update(payload).eq("id", editingId)
      : await supabase.from("clients").insert(payload);

    if (result.error) {
      setError(result.error.message);
    } else {
      setMessage(editingId ? "Client updated successfully." : "Client added successfully.");
      setShowForm(false);
      setForm(emptyForm);
      setEditingId(null);
      await loadClients();
    }

    setSaving(false);
  }

  async function deleteClient(client: Client) {
    if (!window.confirm(`Delete ${client.name}? This cannot be undone.`)) return;

    const { error } = await supabase
      .from("clients")
      .delete()
      .eq("id", client.id);

    if (error) setError(error.message);
    else {
      setMessage("Client deleted successfully.");
      await loadClients();
    }
  }

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F2] px-5 py-8 text-[#20221F] md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs tracking-[0.2em] text-[#8DAA22]">
                MAETHOR / ADMIN
              </p>
              <h1 className="text-3xl font-semibold">Clients</h1>
              <p className="mt-2 text-sm text-[#777B70]">
                Manage your clients and ongoing relationships.
              </p>
            </div>

            <button
              onClick={openNewForm}
              className="rounded-lg bg-[#20221F] px-5 py-3 text-sm font-medium text-white hover:bg-[#8DAA22]"
            >
              + Add Client
            </button>
          </div>

          <div className="mb-5 grid gap-4 sm:grid-cols-3">
            {[
              { label: "Total Clients", value: clients.length },
              { label: "Active", value: clients.filter((c) => c.status === "Active").length },
              { label: "Completed", value: clients.filter((c) => c.status === "Completed").length },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-[#20221F]/10 bg-white p-5">
                <p className="text-sm text-[#777B70]">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>

          {message && <p className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}
          {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

          {showForm && (
            <form onSubmit={saveClient} className="mb-6 rounded-2xl border border-[#20221F]/10 bg-white p-6">
              <div className="mb-5 flex justify-between">
                <h2 className="text-lg font-semibold">{editingId ? "Edit Client" : "Add New Client"}</h2>
                <button type="button" onClick={() => setShowForm(false)} className="text-sm text-[#777B70]">
                  Cancel
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-medium">
                  Client Name *
                  <input required value={form.name} onChange={(e) => updateField("name", e.target.value)} className={inputClass} />
                </label>

                <label className="text-sm font-medium">
                  Company
                  <input value={form.company} onChange={(e) => updateField("company", e.target.value)} className={inputClass} />
                </label>

                <label className="text-sm font-medium">
                  Email
                  <input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} className={inputClass} />
                </label>

                <label className="text-sm font-medium">
                  Phone
                  <input value={form.phone} onChange={(e) => updateField("phone", e.target.value)} className={inputClass} />
                </label>

                <label className="text-sm font-medium">
                  Service
                  <input value={form.service} onChange={(e) => updateField("service", e.target.value)} placeholder="SEO, AI Automation..." className={inputClass} />
                </label>

                <label className="text-sm font-medium">
                  Status
                  <select value={form.status} onChange={(e) => updateField("status", e.target.value)} className={inputClass}>
                    <option>Active</option>
                    <option>On Hold</option>
                    <option>Completed</option>
                    <option>Archived</option>
                  </select>
                </label>

                <label className="text-sm font-medium md:col-span-2">
                  Notes
                  <textarea rows={3} value={form.notes} onChange={(e) => updateField("notes", e.target.value)} className={inputClass} />
                </label>
              </div>

              <button disabled={saving} type="submit" className="mt-5 rounded-lg bg-[#20221F] px-6 py-3 text-sm font-medium text-white disabled:opacity-50">
                {saving ? "Saving..." : editingId ? "Save Changes" : "Add Client"}
              </button>
            </form>
          )}

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clients by name, company, email or service..."
            className={`${inputClass} mb-4 bg-white`}
          />

          <div className="overflow-hidden rounded-2xl border border-[#20221F]/10 bg-white">
            {loading ? (
              <p className="p-6 text-sm text-[#777B70]">Loading clients...</p>
            ) : filteredClients.length === 0 ? (
              <div className="p-10 text-center">
                <p className="font-medium">No clients found</p>
                <p className="mt-2 text-sm text-[#777B70]">
                  Add your first client to start managing your relationships.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-[#F7F7F2] text-xs uppercase text-[#777B70]">
                    <tr>
                      <th className="px-5 py-4">Client</th>
                      <th className="px-5 py-4">Contact</th>
                      <th className="px-5 py-4">Service</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClients.map((client) => (
                      <tr key={client.id} className="border-t border-[#20221F]/10">
                        <td className="px-5 py-4">
                          <p className="font-semibold">{client.name}</p>
                          <p className="mt-1 text-xs text-[#777B70]">{client.company || "No company"}</p>
                        </td>
                        <td className="px-5 py-4">
                          <p>{client.email || "—"}</p>
                          <p className="mt-1 text-xs text-[#777B70]">{client.phone || "—"}</p>
                        </td>
                        <td className="px-5 py-4">{client.service || "—"}</td>
                        <td className="px-5 py-4">
                          <span className="rounded-full bg-[#F2F2EC] px-3 py-1 text-xs">{client.status}</span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex gap-3">
                            <button onClick={() => openEditForm(client)} className="font-medium hover:text-[#8DAA22]">Edit</button>
                            <button onClick={() => deleteClient(client)} className="font-medium text-red-600">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </AdminGuard>
  );
}
