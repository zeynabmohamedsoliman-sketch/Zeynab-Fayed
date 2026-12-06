import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  "use cache";

  return getPageMetadata("about", {
    title: "About MAETHOR | Intelligent Digital Solutions",
    description:
      "Discover MAETHOR's approach to strategy, intelligent technology, AI systems, and digital solutions designed to help businesses grow.",
  });
}

export default function AboutPage() {
  const values = [
    {
      number: "01",
      title: "Purpose over complexity",
      description:
        "Technology should solve real problems. We focus on solutions that create meaningful value instead of adding unnecessary complexity.",
    },
    {
      number: "02",
      title: "Strategy before execution",
      description:
        "Every successful solution starts with understanding the business, its goals, and the challenges standing in its way.",
    },
    {
      number: "03",
      title: "Built to evolve",
      description:
        "We create digital foundations that can adapt, improve, and grow alongside the businesses they support.",
    },
  ];

  const steps = [
    ["01", "Understand", "We learn about your business, your challenges, and what success means to you."],
    ["02", "Strategize", "We define the right direction and identify the solutions that make the most impact."],
    ["03", "Build", "We turn the strategy into practical digital experiences and systems."],
    ["04", "Evolve", "We refine and improve solutions as your business grows and its needs change."],
  ];

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-28 pt-24 md:pb-36 md:pt-32">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
          About MAETHOR
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
          A new way to move business forward.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B64]">
          MAETHOR brings strategy, technology, and creativity together to
          help businesses work smarter, adapt faster, and build what comes next.
        </p>

        <div className="mt-16 grid gap-8 border-t border-[#E4E5DD] pt-8 md:grid-cols-2">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8DAA22]">
            Beyond traditional digital solutions
          </p>
          <p className="max-w-xl leading-8 text-[#686B64]">
            We believe progress happens when technology has a clear purpose.
            That is why we look beyond individual tools and deliver connected
            solutions designed around real business needs.
          </p>
        </div>
      </section>

      <section className="border-y border-[#E4E5DD] px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8DAA22]">
              Our Perspective
            </p>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
              Technology should move your business forward, not just keep it online.
            </h2>
          </div>

          <div className="flex items-center">
            <p className="text-lg leading-9 text-[#686B64]">
              A website, an automation, or a digital tool is only valuable
              when it serves a bigger purpose. We connect business thinking
              with thoughtful technology to make everyday operations more
              effective and create room for new opportunities.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-14 max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8DAA22]">
            What Makes Us Different
          </p>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            We don't just deliver digital tools. We build with a bigger picture in mind.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.number}
              className="rounded-2xl border border-[#E4E5DD] bg-white p-8 md:p-10"
            >
              <p className="mb-12 text-sm font-semibold text-[#8DAA22]">
                {value.number}
              </p>
              <h3 className="text-2xl font-semibold">{value.title}</h3>
              <p className="mt-4 leading-7 text-[#777B70]">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#E4E5DD] bg-[#20221F] px-6 py-24 text-[#F7F7F2] md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B6D83C]">
            How We Work
          </p>
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            From understanding the challenge to building what comes next.
          </h2>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, description]) => (
              <article key={number} className="border-t border-[#55584F] pt-6">
                <p className="text-sm text-[#B6D83C]">{number}</p>
                <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-[#C3C5BD]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8DAA22]">
            Our Vision
          </p>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            Make intelligent technology a meaningful part of business growth.
          </h2>
        </div>

        <div className="space-y-10">
          <div>
            <h3 className="text-xl font-semibold">Our Mission</h3>
            <p className="mt-3 leading-8 text-[#686B64]">
              Turn business challenges into practical digital solutions
              Our mission is to help businesses turn complex challenges into meaningful progress Our mission is to help businesses turn complex challenges into meaningful progress through strategic thinking, intelligent systems, and continuous improvement.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Our Commitment</h3>
            <p className="mt-3 leading-8 text-[#686B64]">
              Approach every project with clarity, care, and a focus on
              delivering work that supports real business objectives.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E4E5DD] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8DAA22]">
            The Next Step
          </p>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              Every meaningful change starts with a conversation.
            </h2>
            <a
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#3A3D35]"
            >
              Start a Conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
