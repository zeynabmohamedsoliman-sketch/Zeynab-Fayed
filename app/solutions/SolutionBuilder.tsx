
"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Package = {
  id: string;
  name: string;
  eg: [number, number | null];
  sa: [number, number | null];
  billing: "monthly" | "project";
};

type ServicePackageRow = {
  id: string;
  service_key: string;
  package_key: string;
  package_name: string;
  egypt_min: number;
  egypt_max: number | null;
  saudi_min: number;
  saudi_max: number | null;
  billing: "monthly" | "project";
  is_active: boolean;
  sort_order: number;
};

const serviceCategories = [
  { id: "web-development", name: "Web Development & Growth" },
  { id: "ai-automation", name: "Intelligent Automation" },
  { id: "ai-agents", name: "AI Agents" },
  { id: "gtm-engineering", name: "GTM Engineering" },
  { id: "seo", name: "SEO & Growth" },
  { id: "content-strategy", name: "Content Strategy" },
  { id: "ai-video", name: "AI Video Production" },
];
type Market = "eg" | "sa";

export default function SolutionBuilder() {
  const [market, setMarket] = useState<Market>("sa");
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [step, setStep] = useState(1);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  const [packages, setPackages] = useState<ServicePackageRow[]>([]);
  const [loadingPackages, setLoadingPackages] = useState(true);
  const [packagesError, setPackagesError] = useState("");

  useEffect(() => {
    async function loadPackages() {
      setLoadingPackages(true);
      setPackagesError("");

      const { data, error } = await supabase
        .from("service_packages")
        .select(
          "id, service_key, package_key, package_name, egypt_min, egypt_max, saudi_min, saudi_max, billing, is_active, sort_order"
        )
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (error) {
        setPackagesError("Unable to load packages. Please try again later.");
        setLoadingPackages(false);
        return;
      }

      setPackages((data || []) as ServicePackageRow[]);
      setLoadingPackages(false);
    }

    loadPackages();
  }, []);

  const categories = useMemo(() => {
    return serviceCategories
      .map((service) => ({
        ...service,
        packages: packages
          .filter((item) => item.service_key === service.id)
          .map((item) => ({
            id: item.package_key,
            name: item.package_name,
            eg: [Number(item.egypt_min), item.egypt_max === null ? null : Number(item.egypt_max)] as [number, number | null],
            sa: [Number(item.saudi_min), item.saudi_max === null ? null : Number(item.saudi_max)] as [number, number | null],
            billing: item.billing,
          })),
      }))
      .filter((service) => service.packages.length > 0);
  }, [packages]);

  const currency = market === "eg" ? "EGP" : "SAR";
  const currencyName = market === "eg" ? "Egyptian Pound" : "Saudi Riyal";

  const formatter = new Intl.NumberFormat(
    market === "eg" ? "en-EG" : "en-SA",
    {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }
  );

  const chosenPackages = useMemo(() => {
    return categories.flatMap((category) => {
      const packageId = selected[category.id];
      const item = category.packages.find((p) => p.id === packageId);
      return item ? [{ ...item, categoryName: category.name }] : [];
    });
  },[selected, categories]);

  const totals = useMemo(() => {
    return chosenPackages.reduce(
      (result, item) => {
        const range = item[market];
        const target = item.billing === "monthly" ? "monthly" : "project";

        result[target].min += range[0];
        if (range[1] === null) {
          result[target].openEnded = true;
        } else {
          result[target].max += range[1];
        }
        return result;
      },
      {
        project: { min: 0, max: 0, openEnded: false },
        monthly: { min: 0, max: 0, openEnded: false },
      }
    );
  }, [chosenPackages, market]);

  function priceRange(range: [number, number | null]) {
    if (range[1] === null) {
      return `From ${formatter.format(range[0])}`;
    }
    return `${formatter.format(range[0])} – ${formatter.format(range[1])}`;
  }

  function totalRange(
    range: { min: number; max: number; openEnded: boolean }
  ) {
    if (range.min === 0) return "—";
    if (range.openEnded) {
      return `From ${formatter.format(range.min)}`;
    }
    return `${formatter.format(range.min)} – ${formatter.format(range.max)}`;
  }

  function submitRequest() {
    const summary = chosenPackages
      .map((item) => {
        const range = item[market];
        return `${item.categoryName}: ${item.name} (${priceRange(range)}${item.billing === "monthly" ? " / month" : ""}
      })
      .join("\n");

    const subject = encodeURIComponent("MAETHOR Solution Request");
    const body = encodeURIComponent(
      `Market: ${market === "eg" ? "Egypt" : "Saudi Arabia"}\nCurrency: ${currency}\nCompany: ${company}\nEmail: ${email}\n\nSelected packages:\n${summary}\n\nProject estimate: ${totalRange(totals.project)}\nMonthly estimate: ${totalRange(totals.monthly)}\n\nProject details:\n${details}\n\nPlease review my requirements and prepare a quotation.`
    );

    window.location.href =
      `mailto:maethor4ai@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#829D24]">
          MAETHOR / SOLUTION BUILDER
        </p>

        <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
          Build the right solution for your business.
        </h1>

        <p className="mt-6 max-w-2xl leading-8 text-[#70736A]">
          Choose your market, explore our service packages, and build a solution
          that matches your business needs.
        </p>

        <section className="mt-10 rounded-2xl border border-[#E1E3DA] bg-white p-6">
          <h2 className="text-xl font-semibold">Choose your market</h2>
          <p className="mt-2 text-sm text-[#777]">
            Prices are displayed in your selected market currency.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {([
              ["eg", "🇪🇬 Egypt", "EGP"],
              ["sa", "🇸🇦 Saudi Arabia", "SAR"],
            ] as const).map(([id, label, code]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMarket(id)}
                className={`rounded-xl border p-5 text-left font-semibold transition ${
                  market === id
                    ? "border-[#9DBB29] bg-[#F0F5DC]"
                    : "border-[#E1E3DA] hover:border-[#AAB78B]"
                }`}
              >
                <span className="block">{label}</span>
                <span className="mt-2 block text-sm text-[#777]">{code}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap items-center gap-4 text-sm">
          {["Choose packages", "Review selection", "Project details"].map(
            (label, index) => (
              <div key={label} className="flex items-center gap-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold ${
                    step >= index + 1
                      ? "bg-[#B6D83C] text-[#20221F]"
                      : "border border-[#D9DBD1] text-[#777]"
                  }`}
                >
                  {index + 1}
                </span>
                <span>{label}</span>
              </div>
            )
          )}
        </div>

        {step === 1 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Choose your packages</h2>
            <p className="mt-2 text-sm text-[#777]">
              Select one package from each service category.
            </p>
{loadingPackages && (
  <p className="mt-6 text-sm text-[#777]">
    Loading available packages...
  </p>
)}

{packagesError && (
  <p className="mt-6 text-sm text-red-600">
    {packagesError}
  </p>
)}

{!loadingPackages && !packagesError && categories.length === 0 && (
  <p className="mt-6 text-sm text-[#777]">
    No active packages are currently available.
  </p>
)}

            <div className="mt-8 space-y-8">
              {categories.map((category) => (
                <div key={category.id}>
                  <h3 className="mb-4 text-xl font-semibold">
                    {category.name}
                  </h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    {category.packages.map((item) => {
                      const active = selected[category.id] === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            setSelected((current) => ({
                              ...current,
                              [category.id]: active ? "" : item.id,
                            }))
                          }
                          className={`rounded-2xl border p-6 text-left transition ${
                            active
                              ? "border-[#9DBB29] bg-[#F0F5DC]"
                              : "border-[#E1E3DA] bg-white hover:border-[#AAB78B]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3">
                            <h4 className="font-semibold">{item.name}</h4>
                            <span>{active ? "✓" : "+"}</span>
                          </div>
                          <p className="mt-4 text-sm font-semibold">
                            {priceRange(item[market])}
                          </p>
                          {item.billing === "monthly" && (
                            <p className="mt-1 text-xs text-[#777]">
                              Billed monthly
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <button
              disabled={!chosenPackages.length}
              onClick={() => setStep(2)}
              className="mt-10 rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white disabled:opacity-30"
            >
              Review your solution →
            </button>
          </section>
        )}

        {step === 2 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Review your selection</h2>

            <div className="mt-7 space-y-4">
              {chosenPackages.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E1E3DA] bg-white p-6"
                >
                  <div>
                    <p className="text-sm text-[#777]">{item.categoryName}</p>
                    <h3 className="mt-1 font-semibold">{item.name}</h3>
                  </div>
                  <p className="font-semibold">
                    {priceRange(item[market])}
                    {item.billing === "monthly" ? " / month" : ""}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-2xl bg-[#20221F] p-7 text-white">
              <p className="text-sm font-semibold text-[#B6D83C]">
                Estimated pricing · {currency}
              </p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#BFC1B8]">Project total</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {totalRange(totals.project)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#BFC1B8]">Monthly services</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {totalRange(totals.monthly)}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-6 text-[#BFC1B8]">
                These are provisional price ranges. Final pricing depends on
                project requirements and MAETHOR approval.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => setStep(1)}
                className="rounded-full border border-[#20221F] px-7 py-4 text-sm font-semibold"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white"
              >
                Continue →
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-semibold">
                Tell us about your project
              </h2>

              <div className="mt-7 space-y-5">
                <label className="block text-sm font-medium">
                  Company name
                  <input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Your company"
                    className="mt-2 w-full rounded-xl border border-[#DCDDD5] bg-white p-4 outline-none focus:border-[#9DBB29]"
                  />
                </label>

                <label className="block text-sm font-medium">
                  Business email
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 w-full rounded-xl border border-[#DCDDD5] bg-white p-4 outline-none focus:border-[#9DBB29]"
                  />
                </label>

                <label className="block text-sm font-medium">
                  Project requirements
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    rows={5}
                    placeholder="Describe your business goals and requirements..."
                    className="mt-2 w-full rounded-xl border border-[#DCDDD5] bg-white p-4 outline-none focus:border-[#9DBB29]"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="rounded-full border border-[#20221F] px-7 py-4 text-sm font-semibold"
                >
                  ← Back
                </button>
                <button
                  onClick={submitRequest}
                  disabled={!company.trim() || !email.trim()}
                  className="rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white disabled:opacity-30"
                >
                  Request a quotation →
                </button>
              </div>
            </div>

            <aside className="h-fit rounded-2xl bg-[#20221F] p-7 text-white">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B6D83C]">
                Project estimate
              </p>
              <p className="mt-2 text-xs text-[#BFC1B8]">{currencyName}</p>

              <div className="mt-5">
                <p className="text-xs text-[#BFC1B8]">Project total</p>
                <p className="mt-2 text-2xl font-semibold">
                  {totalRange(totals.project)}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-xs text-[#BFC1B8]">Monthly services</p>
                <p className="mt-2 text-2xl font-semibold">
                  {totalRange(totals.monthly)}
                </p>
              </div>

              <div className="mt-7 border-t border-white/15 pt-5">
                {chosenPackages.map((item) => (
                  <p key={item.id} className="mb-3 text-sm text-[#E2E3DD]">
                    {item.name}
                  </p>
                ))}
              </div>

              <p className="mt-5 text-xs leading-6 text-[#BFC1B8]">
                Final pricing is subject to requirements review and MAETHOR
                approval.
              </p>
            </aside>
          </section>
        )}
      </div>
    </main>
  );
}
