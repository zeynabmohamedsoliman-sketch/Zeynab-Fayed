import Link from "next/link";

import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  "use cache";

  return getPageMetadata("home", {
    title: "MAETHOR | Intelligent Digital Solutions",
    description:
      "MAETHOR helps businesses grow through AI automation, intelligent digital systems, web development, and SEO.",
  });
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">

      <section className="relative isolate flex min-h-[650px] items-center justify-center overflow-hidden px-6 py-24">

  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
  >
    <span className="whitespace-nowrap text-[20vw] font-extrabold leading-none tracking-[-0.09em] text-[#E9EAE2]">
      MAETHOR
    </span>
  </div>

  <div className="relative z-10 mx-auto w-full max-w-4xl text-center">

    <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#777B70]">
      Intelligent Digital Solutions
    </p>

    <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
      Build smarter.
      <br />
      Grow <span className="text-[#8DAA22]">further.</span>
    </h1>

    <p className="mx-auto mt-8 max-w-lg text-lg leading-8 text-[#686B64]">
      We help businesses grow and operate smarter through AI agents,
      intelligent digital systems, and thoughtful technology.
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-4">
      <a
        href="#services"
        className="rounded-full bg-[#20221F] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#8DAA22]"
      >
        Explore our services
      </a>

      <a
        href="#about"
        className="rounded-full border border-[#D8D9D1] bg-[#F7F7F2]/70 px-7 py-4 text-sm font-medium text-[#20221F] transition hover:border-[#20221F]"
      >
        Discover MAETHOR
      </a>
    </div>

  </div>
</section>
      <section id="about" className="border-y border-[#E4E5DD] bg-white px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 md:items-center">
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
            Not just websites.
            <br />
            Intelligent digital systems.
          </h2>
          <p className="max-w-xl leading-8 text-[#686B63]">
      We combine strategy, technology, and intelligent systems to help
      businesses solve complex challenges, work smarter, and grow with confidence.
    </p>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
              What we do
            </p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Services built around your growth.
            </h2>
          </div>
          <p className="max-w-sm leading-7 text-[#686B63]">
            Practical digital solutions, designed around the way your business works.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            ["01", "AI Automation", "Streamline repetitive work and connect your business tools.", "/services/ai-automation"],
            ["02", "AI Agents", "Build intelligent assistants for specific business tasks.", "/services/ai-agents"],
            ["03", "GTM Engineering", "Connect data, systems, and workflows to support growth.", "/services/gtm-engineering"],
            ["04", "Web Development", "Create fast, responsive websites built for real business needs.", "/services/web-development"],
            ["05", "SEO", "Improve search visibility and attract the right audience through strategic optimization.", "/services/seo"],
            ["06", "AI Video", "Create visual content that communicates your brand clearly.", "/services/ai-video"],
            ["07", "Content Strategy", "Plan meaningful content that supports your brand and business goals.", "/services/content-strategy"],
          ].map(([number, title, description, href]) => (
            <Link
              key={number}
              href={href}
              className="group block min-h-56 rounded-2xl border border-[#E4E5DD] bg-white p-7 transition hover:-translate-y-1 hover:border-[#B6D83C]"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="text-sm text-[#8B8E85]">{number}</span>
                <span className="text-xl transition group-hover:text-[#8DAA22]">↗</span>
              </div>
              <h3 className="mb-3 text-xl font-semibold">{title}</h3>
              <p className="text-sm leading-7 text-[#777B70]">{description}</p>
            </Link>
          ))}
        </div>

  <div className="mt-10 text-center">
    <a
      href="/services"
      className="inline-flex rounded-full border border-[#D8D9D1] px-7 py-3 text-sm font-medium text-[#20221F] transition hover:border-[#8DAA22] hover:text-[#8DAA22]"
    >
      Explore all services ↗
    </a>
  </div>
</section>

      <section id="process" className="bg-[#20221F] px-6 py-24 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#B6D83C]">
            How we work
          </p>
          <h2 className="mb-14 max-w-2xl text-4xl font-semibold md:text-5xl">
            Clear thinking. Thoughtful execution. Measurable progress.
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              ["01", "Understand", "We learn about your business, goals, and challenges."],
              ["02", "Build", "We develop a solution that fits your actual needs."],
              ["03", "Improve", "We refine the work as your business evolves."],
            ].map(([number, title, description]) => (
              <div key={number} className="border-t border-white/20 pt-6">
                <span className="text-sm text-[#B6D83C]">{number}</span>
                <h3 className="mt-6 text-2xl font-medium">{title}</h3>
                <p className="mt-3 leading-7 text-white/60">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#E9EAE2] px-8 py-16 text-center md:px-16">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
            Start a conversation
          </p>
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Let’s build something that moves your business forward.
          </h2>
          <a
            href="/contact"
            className="mt-9 inline-block rounded-full bg-[#20221F] px-8 py-4 text-sm text-white hover:bg-[#8DAA22]"
          >
            Get in touch ↗
          </a>
        </div>
      </section>


    </main>
  );
}
