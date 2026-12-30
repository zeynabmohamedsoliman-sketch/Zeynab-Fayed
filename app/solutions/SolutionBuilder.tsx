
"use client";

import { useMemo, useState } from "react";

const services = [
  {
    id: "web",
    name: "Web Development",
    description: "Custom websites and digital experiences.",
    base: 1200,
    options: [
      { id: "pages", name: "Additional pages", price: 100, quantity: true },
      { id: "language", name: "Additional language", price: 350 },
      { id: "seo", name: "SEO foundation", price: 500 },
      { id: "integration", name: "Third-party integrations", price: 400 },
    ],
  },
  {
    id: "automation",
    name: "AI Automation",
    description: "Automate workflows and connect business tools.",
    base: 1500,
    options: [
      { id: "workflows", name: "Additional workflows", price: 400, quantity: true },
      { id: "integration", name: "External integrations", price: 500 },
      { id: "dashboard", name: "Custom dashboard", price: 900 },
    ],
  },
  {
    id: "agents",
    name: "AI Agents",
    description: "Intelligent agents for business operations.",
    base: 2500,
    options: [
      { id: "knowledge", name: "Knowledge base", price: 700 },
      { id: "tools", name: "External tool integrations", price: 600 },
      { id: "dashboard", name: "Management dashboard", price: 900 },
    ],
  },
  {
    id: "gtm",
    name: "GTM Engineering",
    description: "Build and improve your go-to-market systems.",
    base: 1800,
    options: [
      { id: "research", name: "Market and ICP research", price: 500 },
      { id: "pipeline", name: "Pipeline automation", price: 700 },
      { id: "analytics", name: "Performance dashboard", price: 800 },
    ],
  },
  {
    id: "seo",
    name: "SEO & Growth",
    description: "Improve organic visibility and growth.",
    base: 900,
    options: [
      { id: "audit", name: "Technical SEO audit", price: 400 },
      { id: "content", name: "Content strategy", price: 500 },
      { id: "tracking", name: "Analytics setup", price: 350 },
    ],
  },
  {
    id: "video",
    name: "AI Video Production",
    description: "Create branded AI-assisted video content.",
    base: 700,
    options: [
      { id: "videos", name: "Additional videos", price: 300, quantity: true },
      { id: "voice", name: "Professional voice-over", price: 250 },
      { id: "subtitles", name: "Multilingual subtitles", price: 200 },
    ],
  },
];

type Selection = {
  id: string;
  options: string[];
  quantities: Record<string, number>;
};

export default function SolutionBuilder() {
  const [selected, setSelected] = useState<Selection[]>([]);
  const [step, setStep] = useState(1);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  const total = useMemo(() => {
    return selected.reduce((sum, item) => {
      const service = services.find((s) => s.id === item.id);
      if (!service) return sum;

      const extras = service.options.reduce((value, option) => {
        if (!item.options.includes(option.id)) return value;
        const quantity = option.quantity
          ? item.quantities[option.id] || 1
          : 1;
        return value + option.price * quantity;
      }, 0);

      return sum + service.base + extras;
    }, 0);
  }, [selected]);

  function toggleService(id: string) {
    setSelected((current) =>
      current.some((item) => item.id === id)
        ? current.filter((item) => item.id !== id)
        : [...current, { id, options: [], quantities: {} }]
    );
  }

  function toggleOption(serviceId: string, optionId: string) {
    setSelected((current) =>
      current.map((item) => {
        if (item.id !== serviceId) return item;
        const exists = item.options.includes(optionId);
        return {
          ...item,
          options: exists
            ? item.options.filter((id) => id !== optionId)
            : [...item.options, optionId],
        };
      })
    );
  }

  function updateQuantity(serviceId: string, optionId: string, quantity: number) {
    setSelected((current) =>
      current.map((item) =>
        item.id === serviceId
          ? {
              ...item,
              quantities: {
                ...item.quantities,
                [optionId]: Math.max(1, quantity),
              },
            }
          : item
      )
    );
  }

  function submitRequest() {
    const summary = selected.map((item) => {
      const service = services.find((s) => s.id === item.id);
      return `${service?.name}: ${item.options.join(", ") || "Base package"}`;
    }).join("\n");

    const subject = encodeURIComponent("MAETHOR Solution Request");
    const body = encodeURIComponent(
      `Company: ${company}\nEmail: ${email}\n\n${summary}\n\nEstimated price: $${total} USD\n\nProject details:\n${details}\n\nPlease review my requirements and prepare a quotation.`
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
          Tell us what your business needs. Select your services,
          customize your solution, and receive an initial estimate.
        </p>

        <div className="mt-12 flex flex-wrap items-center gap-4 text-sm">
          {["Choose services", "Customize", "Project details"].map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <span className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold ${
                step >= index + 1
                  ? "bg-[#B6D83C] text-[#20221F]"
                  : "border border-[#D9DBD1] text-[#777]"
              }`}>
                {index + 1}
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>

        {step === 1 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Choose your services</h2>
            <p className="mt-2 text-sm text-[#777]">Select all that apply.</p>

            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {services.map((service) => {
                const active = selected.some((item) => item.id === service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className={`rounded-2xl border p-6 text-left transition ${
                      active
                        ? "border-[#9DBB29] bg-[#F0F5DC]"
                        : "border-[#E1E3DA] bg-white hover:border-[#AAB78B]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-lg font-semibold">{service.name}</h3>
                      <span className="text-lg">{active ? "✓" : "+"}</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[#777]">
                      {service.description}
                    </p>
                    <p className="mt-5 text-sm font-semibold">
                      Starting from ${service.base.toLocaleString("en-US")}
                    </p>
                  </button>
                );
              })}
            </div>

            <button
              disabled={!selected.length}
              onClick={() => setStep(2)}
              className="mt-9 rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white disabled:opacity-30"
            >
              Customize your solution →
            </button>
          </section>
        )}

        {step === 2 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Customize your solution</h2>

            <div className="mt-7 space-y-5">
              {selected.map((item) => {
                const service = services.find((s) => s.id === item.id);
                if (!service) return null;

                return (
                  <div key={item.id} className="rounded-2xl border border-[#E1E3DA] bg-white p-6">
                    <h3 className="text-xl font-semibold">{service.name}</h3>
                    <p className="mt-2 text-sm text-[#777]">
                      Base price: ${service.base.toLocaleString("en-US")}
                    </p>

                    <div className="mt-5 space-y-4">
                      {service.options.map((option) => (
                        <div key={option.id} className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEEEEA] pt-4">
                          <label className="flex items-center gap-3 text-sm">
                            <input
                              type="checkbox"
                              checked={item.options.includes(option.id)}
                              onChange={() => toggleOption(item.id, option.id)}
                              className="h-4 w-4 accent-[#9DBB29]"
                            />
                            {option.name}
                          </label>

                          <div className="flex items-center gap-3">
                            {option.quantity && item.options.includes(option.id) && (
                              <input
                                type="number"
                                min="1"
                                value={item.quantities[option.id] || 1}
                                onChange={(e) =>
                                  updateQuantity(item.id, option.id, Number(e.target.value))
                                }
                                className="w-16 rounded-lg border border-[#DDD] p-2 text-sm"
                              />
                            )}
                            <span className="text-sm font-medium">
                              +${option.price.toLocaleString("en-US")}
                              {option.quantity ? " each" : ""}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => setStep(1)} className="rounded-full border border-[#20221F] px-7 py-4 text-sm font-semibold">
                ← Back
              </button>
              <button onClick={() => setStep(3)} className="rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white">
                Continue →
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-semibold">Tell us about your project</h2>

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
                <button onClick={() => setStep(2)} className="rounded-full border border-[#20221F] px-7 py-4 text-sm font-semibold">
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
              <p className="mt-5 text-4xl font-semibold">
                ${total.toLocaleString("en-US")}
              </p>
              <p className="mt-2 text-xs text-[#BFC1B8]">Preliminary estimate · USD</p>

              <div className="mt-7 border-t border-white/15 pt-5">
                {selected.map((item) => (
                  <p key={item.id} className="mb-3 text-sm text-[#E2E3DD]">
                    {services.find((s) => s.id === item.id)?.name}
                  </p>
                ))}
              </div>

              <p className="mt-5 text-xs leading-6 text-[#BFC1B8]">
                Final pricing is subject to requirements review and MAETHOR approval.
              </p>
            </aside>
          </section>
        )}
      </div>
    </main>
  );
}
