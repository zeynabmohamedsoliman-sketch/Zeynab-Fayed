
"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Package = {
  id: string;
  service_key: string;
  package_key: string;
  package_name: string;
  egypt_min: number;
  egypt_max: number | null;
  saudi_min: number;
  saudi_max: number | null;
  billing: "project" | "monthly";
  is_active: boolean;
  sort_order: number;
};

const emptyForm = {
  service_key: "web-development",
  package_key: "",
  package_name: "",
  egypt_min: "",
  egypt_max: "",
  saudi_min: "",
  saudi_max: "",
  billing: "project" as "project" | "monthly",
  is_active: true,
  sort_order: "0",
};

const services = [
  { value: "web-development", label: "Web Development" },
  { value: "ai-automation", label: "AI Automation" },
  { value: "ai-agents", label: "AI Agents" },
  { value: "gtm-engineering", label: "GTM Engineering" },
  { value: "seo", label: "SEO" },
  { value: "content-strategy", label: "Content Strategy" },
  { value: "ai-video", label: "AI Video" },
];

export default function PackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadPackages() {
    setLoading(true);

    const { data, error } = await supabase
      .from("service_packages")
      .select("*")
      .order("service_key")
      .order("sort_order");

    if (error) {
      setMessage("Could not load packages: " + error.message);
    } else {
      setPackages((data || []) as Package[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadPackages();
  }, []);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | boolean
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function startEdit(pkg: Package) {
    setEditingId(pkg.id);

    setForm({
      service_key: pkg.service_key,
      package_key: pkg.package_key,
      package_name: pkg.package_name,
      egypt_min: String(pkg.egypt_min),
      egypt_max: pkg.egypt_max === null ? "" : String(pkg.egypt_max),
      saudi_min: String(pkg.saudi_min),
      saudi_max: pkg.saudi_max === null ? "" : String(pkg.saudi_max),
      billing: pkg.billing,
      is_active: pkg.is_active,
      sort_order: String(pkg.sort_order),
    });

    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  }

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (
      !form.package_key.trim() ||
      !form.package_name.trim() ||
      form.egypt_min === "" ||
      form.saudi_min === ""
    ) {
      setMessage("Please complete the required fields.");
      return;
    }

    const egyptMin = Number(form.egypt_min);
    const egyptMax = form.egypt_max === "" ? null : Number(form.egypt_max);
    const saudiMin = Number(form.saudi_min);
    const saudiMax = form.saudi_max === "" ? null : Number(form.saudi_max);

    if (
      !Number.isFinite(egyptMin) ||
      !Number.isFinite(saudiMin) ||
      (egyptMax !== null && !Number.isFinite(egyptMax)) ||
      (saudiMax !== null && !Number.isFinite(saudiMax)) ||
      (egyptMax !== null && egyptMax < egyptMin) ||
      (saudiMax !== null && saudiMax < saudiMin)
    ) {
      setMessage("Please enter valid prices. Maximum must be greater than minimum.");
      return;
    }

    const payload = {
      service_key: form.service_key,
      package_key: form.package_key.trim(),
      package_name: form.package_name.trim(),
      egypt_min: egyptMin,
      egypt_max: egyptMax,
      saudi_min: saudiMin,
      saudi_max: saudiMax,
      billing: form.billing,
      is_active: form.is_active,
      sort_order: Number(form.sort_order) || 0,
      updated_at: new Date().toISOString(),
    };

    setSaving(true);

    const result = editingId
      ? await supabase
          .from("service_packages")
          .update(payload)
          .eq("id", editingId)
      : await supabase.from("service_packages").insert(payload);

    setSaving(false);

    if (result.error) {
      setMessage("Save failed: " + result.error.message);
      return;
    }

    setMessage(editingId ? "Package updated successfully." : "Package added successfully.");
    resetForm();
    await loadPackages();
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Are you sure you want to delete this package?")) {
      return;
    }

    const { error } = await supabase
      .from("service_packages")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Delete failed: " + error.message);
      return;
    }

    setMessage("Package deleted successfully.");
    await loadPackages();
  }

  async function toggleActive(pkg: Package) {
    const { error } = await supabase
      .from("service_packages")
      .update({
        is_active: !pkg.is_active,
        updated_at: new Date().toISOString(),
      })
      .eq("id", pkg.id);

    if (error) {
      setMessage("Update failed: " + error.message);
      return;
    }

    await loadPackages();
  }

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F2] px-5 py-8 text-[#20221F] md:px-10">
        <div className="mx-auto max-w-6xl">

          <a href="/admin" className="text-sm text-[#777B70] hover:underline">
            ← Back to Dashboard
          </a>

          <div className="mb-8 mt-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#8DAA22]">
              MAETHOR ADMIN
            </p>
            <h1 className="mt-2 text-3xl font-semibold">
              Services & Packages
            </h1>
            <p className="mt-2 text-sm text-[#777B70]">
              Manage your service packages and their prices.
            </p>
          </div>

          <form
            onSubmit={handleSave}
            className="mb-10 rounded-2xl border border-[#20221F]/10 bg-white p-6"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">
                {editingId ? "Edit Package" : "Add New Package"}
              </h2>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-sm text-[#777B70] underline"
                >
                  Cancel editing
                </button>
              )}
            </div>

            <div className="grid gap-5 md:grid-cols-2">

              <label className="text-sm font-medium">
                Service
                <select
                  value={form.service_key}
                  onChange={(e) => updateField("service_key", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#20221F]/15 bg-white p-3"
                >
                  {services.map((service) => (
                    <option key={service.value} value={service.value}>
                      {service.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium">
                Package Key
                <input
                  value={form.package_key}
                  onChange={(e) => updateField("package_key", e.target.value)}
                  placeholder="business-website"
                  required
                  className="mt-2 w-full rounded-xl border border-[#20221F]/15 p-3"
                />
              </label>

              <label className="text-sm font-medium md:col-span-2">
                Package Name
                <input
                  value={form.package_name}
                  onChange={(e) => updateField("package_name", e.target.value)}
                  placeholder="Business Website"
                  required
                  className="mt-2 w-full rounded-xl border border-[#20221F]/15 p-3"
                />
              </label>

              <div className="rounded-xl bg-[#F7F7F2] p-4">
                <h3 className="mb-4 font-semibold">Egypt Pricing (EGP)</h3>

                <label className="mb-3 block text-sm">
                  Minimum Price
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.egypt_min}
                    onChange={(e) => updateField("egypt_min", e.target.value)}
                    required
                    className="mt-2 w-full rounded-xl border border-[#20221F]/15 bg-white p-3"
                  />
                </label>

                <label className="block text-sm">
                  Maximum Price (optional)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.egypt_max}
                    onChange={(e) => updateField("egypt_max", e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#20221F]/15 bg-white p-3"
                  />
                </label>
              </div>

              <div className="rounded-xl bg-[#F7F7F2] p-4">
                <h3 className="mb-4 font-semibold">Saudi Pricing (SAR)</h3>

                <label className="mb-3 block text-sm">
                  Minimum Price
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.saudi_min}
                    onChange={(e) => updateField("saudi_min", e.target.value)}
                    required
                    className="mt-2 w-full rounded-xl border border-[#20221F]/15 bg-white p-3"
                  />
                </label>

                <label className="block text-sm">
                  Maximum Price (optional)
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.saudi_max}
                    onChange={(e) => updateField("saudi_max", e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#20221F]/15 bg-white p-3"
                  />
                </label>
              </div>

              <label className="text-sm font-medium">
                Billing Type
                <select
                  value={form.billing}
                  onChange={(e) =>
                    updateField("billing", e.target.value as "project" | "monthly")
                  }
                  className="mt-2 w-full rounded-xl border border-[#20221F]/15 bg-white p-3"
                >
                  <option value="project">One-time Project</option>
                  <option value="monthly">Monthly</option>
                </select>
              </label>

              <label className="text-sm font-medium">
                Display Order
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) => updateField("sort_order", e.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#20221F]/15 p-3"
                />
              </label>

              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => updateField("is_active", e.target.checked)}
                  className="h-4 w-4 accent-[#8DAA22]"
                />
                Active package
              </label>
            </div>

            {message && (
              <p className="mt-5 rounded-xl bg-[#F7F7F2] p-3 text-sm">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={saving}
              className="mt-6 rounded-full bg-[#20221F] px-7 py-3 text-sm font-medium text-white disabled:opacity-50"
            >
              {saving ? "Saving..." : editingId ? "Update Package" : "Add Package"}
            </button>
          </form>

          <div className="rounded-2xl border border-[#20221F]/10 bg-white p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">All Packages</h2>
              <span className="text-sm text-[#777B70]">
                {packages.length} packages
              </span>
            </div>

            {loading ? (
              <p className="py-8 text-center text-sm text-[#777B70]">
                Loading packages...
              </p>
            ) : packages.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#777B70]">
                No packages found.
              </p>
            ) : (
              <div className="space-y-4">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="rounded-xl border border-[#20221F]/10 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">{pkg.package_name}</h3>
                        <p className="mt-1 text-xs text-[#777B70]">
                          {pkg.service_key} · {pkg.package_key}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          pkg.is_active
                            ? "bg-[#EAF2D5] text-[#526B13]"
                            : "bg-[#EEEEEA] text-[#777B70]"
                        }`}
                      >
                        {pkg.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                      <p>
                        <strong>Egypt:</strong>{" "}
                        {pkg.egypt_min.toLocaleString()} –{" "}
                        {pkg.egypt_max === null
                          ? "No maximum"
                          : pkg.egypt_max.toLocaleString()} EGP
                      </p>

                      <p>
                        <strong>Saudi:</strong>{" "}
                        {pkg.saudi_min.toLocaleString()} –{" "}
                        {pkg.saudi_max === null
                          ? "No maximum"
                          : pkg.saudi_max.toLocaleString()} SAR
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-3 border-t border-[#20221F]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => startEdit(pkg)}
                        className="rounded-full border border-[#20221F]/15 px-4 py-2 text-xs"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleActive(pkg)}
                        className="rounded-full border border-[#20221F]/15 px-4 py-2 text-xs"
                      >
                        {pkg.is_active ? "Deactivate" : "Activate"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(pkg.id)}
                        className="rounded-full border border-red-200 px-4 py-2 text-xs text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </AdminGuard>
  );
}
