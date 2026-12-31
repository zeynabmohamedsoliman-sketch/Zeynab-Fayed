
"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Package = {
  id: string;
  service_key: string;
  package_name: string;
  egypt_min: number;
  egypt_max: number | null;
  saudi_min: number;
  saudi_max: number | null;
  billing: "project" | "monthly";
  is_active: boolean;
};

const serviceNames: Record<string, string> = {
  "web-development": "Web Development",
  "ai-automation": "AI Automation",
  "ai-agents": "AI Agents",
  "gtm-engineering": "GTM Engineering",
  seo: "SEO",
  "content-strategy": "Content Strategy",
  "ai-video": "AI Video",
};

export default function PricingPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  async function loadPackages() {
    setLoading(true);

    const { data, error } = await supabase
      .from("service_packages")
      .select("*")
      .order("service_key");

    if (error) {
      setMessage("Could not load pricing: " + error.message);
    } else {
      setPackages((data || []) as Package[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadPackages();
  }, []);

  function updatePackage(
    id: string,
    field: keyof Package,
    value: string | number | boolean | null
  ) {
    setPackages((current) =>
      current.map((pkg) =>
        pkg.id === id ? { ...pkg, [field]: value } : pkg
      )
    );
  }

  async function savePackage(pkg: Package) {
    if (
      !Number.isFinite(Number(pkg.egypt_min)) ||
      !Number.isFinite(Number(pkg.saudi_min)) ||
      (pkg.egypt_max !== null &&
        Number(pkg.egypt_max) < Number(pkg.egypt_min)) ||
      (pkg.saudi_max !== null &&
        Number(pkg.saudi_max) < Number(pkg.saudi_min))
    ) {
      setMessage("Please check the price values.");
      return;
    }

    setSavingId(pkg.id);
    setMessage("");

    const { error } = await supabase
      .from("service_packages")
      .update({
        egypt_min: Number(pkg.egypt_min),
        egypt_max: pkg.egypt_max === null ? null : Number(pkg.egypt_max),
        saudi_min: Number(pkg.saudi_min),
        saudi_max: pkg.saudi_max === null ? null : Number(pkg.saudi_max),
        billing: pkg.billing,
        updated_at: new Date().toISOString(),
      })
      .eq("id", pkg.id);

    setSavingId(null);

    if (error) {
      setMessage("Save failed: " + error.message);
      return;
    }

    setMessage(`${pkg.package_name} updated successfully.`);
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
            <h1 className="mt-2 text-3xl font-semibold">Pricing Management</h1>
            <p className="mt-2 text-sm text-[#777B70]">
              Manage prices for Egypt and Saudi Arabia.
            </p>
          </div>

          {message && (
            <div className="mb-5 rounded-xl bg-white p-4 text-sm">
              {message}
            </div>
          )}

          {loading ? (
            <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#777B70]">
              Loading pricing...
            </div>
          ) : packages.length === 0 ? (
            <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#777B70]">
              No packages found.
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(
                packages.reduce<Record<string, Package[]>>((groups, pkg) => {
                  if (!groups[pkg.service_key]) {
                    groups[pkg.service_key] = [];
                  }
                  groups[pkg.service_key].push(pkg);
                  return groups;
                }, {})
              ).map(([serviceKey, items]) => (
                <section
                  key={serviceKey}
                  className="rounded-2xl border border-[#20221F]/10 bg-white p-6"
                >
                  <h2 className="mb-5 text-lg font-semibold">
                    {serviceNames[serviceKey] || serviceKey}
                  </h2>

                  <div className="space-y-5">
                    {items.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="rounded-xl border border-[#20221F]/10 p-4"
                      >
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h3 className="font-semibold">{pkg.package_name}</h3>
                            <p className="mt-1 text-xs text-[#777B70]">
                              {pkg.billing === "monthly" ? "Monthly" : "One-time project"}
                            </p>
                          </div>
                          <span className={`rounded-full px-3 py-1 text-xs ${
                            pkg.is_active
                              ? "bg-[#EAF2D5] text-[#526B13]"
                              : "bg-[#EEEEEA] text-[#777B70]"
                          }`}>
                            {pkg.is_active ? "Active" : "Inactive"}
                          </span>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="rounded-xl bg-[#F7F7F2] p-4">
                            <h4 className="mb-3 text-sm font-semibold">Egypt (EGP)</h4>
                            <label className="mb-3 block text-xs">
                              Minimum
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={pkg.egypt_min}
                                onChange={(e) =>
                                  updatePackage(pkg.id, "egypt_min", Number(e.target.value))
                                }
                                className="mt-2 w-full rounded-lg border border-[#20221F]/15 bg-white p-3 text-sm"
                              />
                            </label>
                            <label className="block text-xs">
                              Maximum (leave blank for no maximum)
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={pkg.egypt_max ?? ""}
                                onChange={(e) =>
                                  updatePackage(
                                    pkg.id,
                                    "egypt_max",
                                    e.target.value === "" ? null : Number(e.target.value)
                                  )
                                }
                                className="mt-2 w-full rounded-lg border border-[#20221F]/15 bg-white p-3 text-sm"
                              />
                            </label>
                          </div>

                          <div className="rounded-xl bg-[#F7F7F2] p-4">
                            <h4 className="mb-3 text-sm font-semibold">Saudi Arabia (SAR)</h4>
                            <label className="mb-3 block text-xs">
                              Minimum
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={pkg.saudi_min}
                                onChange={(e) =>
                                  updatePackage(pkg.id, "saudi_min", Number(e.target.value))
                                }
                                className="mt-2 w-full rounded-lg border border-[#20221F]/15 bg-white p-3 text-sm"
                              />
                            </label>
                            <label className="block text-xs">
                              Maximum (leave blank for no maximum)
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={pkg.saudi_max ?? ""}
                                onChange={(e) =>
                                  updatePackage(
                                    pkg.id,
                                    "saudi_max",
                                    e.target.value === "" ? null : Number(e.target.value)
                                  )
                                }
                                className="mt-2 w-full rounded-lg border border-[#20221F]/15 bg-white p-3 text-sm"
                              />
                            </label>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => savePackage(pkg)}
                          disabled={savingId === pkg.id}
                          className="mt-4 rounded-full bg-[#20221F] px-6 py-3 text-sm text-white disabled:opacity-50"
                        >
                          {savingId === pkg.id ? "Saving..." : "Save Prices"}
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
    </AdminGuard>
  );
}
