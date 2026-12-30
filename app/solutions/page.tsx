import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  "use cache";
  
  return getPageMetadata("solutions", {
    title: "Business Solutions",
    description:
      "Discover how MAETHOR helps businesses streamline operations, generate opportunities, connect digital systems, and build sustainable growth.",
  });
}

const solutions = [
  {
    number: "01",
    title: "Smarter Business Operations",
    description:
      "Reduce repetitive work, connect disconnected tools, and create automated workflows that help your team focus on what matters.",
    outcome: "Less manual work. More efficient operations.",
  },
  {
    number: "02",
    title: "Intelligent Business Systems",
    description:
      "Bring AI-powered tools and connected systems into everyday operations to support better workflows and more informed decisions.",
    outcome: "Connected processes. Smarter decisions.",
  },
  {
    number: "03",
    title: "Lead Generation & Growth Systems",
    description:
      "Build structured approaches to finding potential customers, organizing leads, and improving the journey from first contact to conversion.",
    outcome: "Better lead management. Clearer growth opportunities.",
  },
  {
    number: "04",
    title: "Digital Presence & Visibility",
    description:
      "Combine web development, SEO, and content strategy to create a stronger online presence and help the right audience discover your business.",
    outcome: "Stronger visibility. A more effective digital presence.",
  },
];

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:pb-32 md:pt-32">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
          What We Solve
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
          Business challenges deserve smarter solutions.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B64]">
          We bring intelligent technology, automation, and digital strategy
          together to help businesses simplify operations, create better
          customer journeys, and move forward with purpose.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8DAA22]">
            Solutions That Matter
          </p>
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
            Built around your business needs, not just technology.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {solutions.map((item) => (
            <article
              key={item.number}
              className="flex flex-col rounded-2xl border border-[#E4E5DD] bg-white p-8 transition hover:border-[#8DAA22] md:p-10"
            >
              <span className="text-sm font-semibold text-[#8DAA22]">
                {item.number}
              </span>

              <h2 className="mt-8 text-2xl font-semibold">{item.title}</h2>

              <p className="mt-4 max-w-md leading-7 text-[#777B70]">
                {item.description}
              </p>

              <p className="mt-8 border-t border-[#E4E5DD] pt-5 text-sm font-medium text-[#686B64]">
                {item.outcome}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#E4E5DD] bg-[#20221F] px-6 py-24 text-[#F7F7F2] md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B6D83C]">
              Let's Build What Comes Next
            </p>
            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
              Your next stage of growth starts with the right solution.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[#C3C5BD]">
              Tell us where your business wants to go. Let's explore how
              technology can help you get there.
            </p>
          </div>
<a
  href="/solution/builder"
  className="inline-flex items-center justify-center rounded-full bg-[#B6D83C] px-8 py-4 text-sm font-semibold text-[#20221F] transition hover:bg-[#A5C52F]"
>
  Build Your Solution →
</a>
          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#B6D83C] px-8 py-4 text-sm font-semibold text-[#20221F] transition hover:bg-[#C6E65A]"
          >
            Discuss Your Project <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
