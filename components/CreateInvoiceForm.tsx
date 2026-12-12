"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { createInvoice } from "@/app/invoice-actions";

type ClientOption = { id: string; name: string; company: string | null };
type ProjectOption = { id: string; project_name: string; client_id: string };
type CurrencyOption = { code: string; name: string; symbol: string | null };

export default function CreateInvoiceForm() {
  const [clients, setClients] = useState<ClientOption[]>([]);
  const [projects, setProjects] = useState<ProjectOption[]>([]);
  const [currencies, setCurrencies] = useState<CurrencyOption[]>([]);
  const [clientId, setClientId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      const supabase = createClient();
      const [clientResult, projectResult, currencyResult] = await Promise.all([
        supabase.from("clients").select("id,name,company").order("name"),
        supabase.from("projects").select("id,project_name,client_id").order("project_name"),
        supabase.from("currencies").select("code,name,symbol").eq("is_active", true).order("code"),
      ]);

      setClients(clientResult.data || []);
      setProjects(projectResult.data || []);
      setCurrencies(currencyResult.data || []);

      const loadErrors = [
        clientResult.error && `Clients: ${clientResult.error.message}`,
        projectResult.error && `Projects: ${projectResult.error.message}`,
        currencyResult.error && `Currencies: ${currencyResult.error.message}`,
      ].filter(Boolean);

      if (loadErrors.length) setError(loadErrors.join(" | "));
      setLoading(false);
    };
    load();
  }, []);

  async function handleSubmit(formData: FormData) {
    setSaving(true);
    setError("");
    setMessage("");
    const result = await createInvoice(formData);
    if (result.error) setError(result.error);
    else setMessage(`Invoice ${result.invoiceNumber} created and issued successfully.`);
    setSaving(false);
  }

  if (loading) return <section className="rounded-xl border p-5">Loading invoice options...</section>;

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 text-gray-900 shadow-sm">
      <h2 className="mb-1 text-xl font-semibold">Create Invoice</h2>
      <p className="mb-5 text-sm text-gray-500">Create and issue an invoice for a client.</p>

      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>}

      <form action={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm">
          Client *
          <select name="client_id" required value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="rounded-lg border p-3">
            <option value="">Select client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}{client.company ? ` — ${client.company}` : ""}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          Project (optional)
          <select name="project_id" className="rounded-lg border p-3">
            <option value="">No project</option>
            {projects.filter((p) => p.client_id === clientId).map((project) => (
              <option key={project.id} value={project.id}>{project.project_name}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          Currency *
          <select name="currency_code" required className="rounded-lg border p-3" defaultValue="">
            <option value="">Select currency</option>
            {currencies.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.code} — {currency.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 text-sm">
          Subtotal *
          <input name="subtotal" type="number" min="0.01" step="0.01" required
            className="rounded-lg border p-3" placeholder="0.00" />
        </label>

        <label className="grid gap-1 text-sm">
          Discount
          <input name="discount_amount" type="number" min="0" step="0.01" defaultValue="0"
            className="rounded-lg border p-3" />
        </label>

        <label className="grid gap-1 text-sm">
          Tax
          <input name="tax_amount" type="number" min="0" step="0.01" defaultValue="0"
            className="rounded-lg border p-3" />
        </label>

        <label className="grid gap-1 text-sm">
          Due date
          <input name="due_date" type="date" className="rounded-lg border p-3" />
        </label>

        <label className="grid gap-1 text-sm md:col-span-2">
          Notes
          <textarea name="notes" rows={3} className="rounded-lg border p-3"
            placeholder="Additional invoice details..." />
        </label>

        <div className="md:col-span-2">
          <button type="submit" disabled={saving || clients.length === 0 || currencies.length === 0}
            className="rounded-lg bg-gray-900 px-5 py-3 font-medium text-white disabled:opacity-50">
            {saving ? "Creating..." : "Create & Issue Invoice"}
          </button>
          {clients.length === 0 && <p className="mt-2 text-sm text-amber-700">No clients are available.</p>}
          {currencies.length === 0 && !error && <p className="mt-2 text-sm text-amber-700">No active currencies are available.</p>}
        </div>
      </form>
    </section>
  );
}
