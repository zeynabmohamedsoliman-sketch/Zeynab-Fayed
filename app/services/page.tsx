import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getPageMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata() {
  "use cache";

  return getPageMetadata("services", {
    title: "Our Services | MAETHOR",
    description:
      "Explore MAETHOR services: AI automation, AI agents, GTM engineering, web development, SEO, content strategy, and AI video.",
  });
}

export default async function ServicesPage() {
  await connection();
  const supabase = await createClient();
  const { data: services } = await supabase
    .from("services")
    .select("number, title, slug, description, outcome")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24 md:pb-28 md:pt-32">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
          What We Do
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight md:text-7xl">
          Intelligent solutions for businesses ready to move forward.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B63]">
          We bring technology, strategy, and creativity together to build
          digital systems that solve real business challenges and support
          meaningful growth.
        </p>

        <a
          href="#our-services"
          className="mt-10 inline-flex rounded-full bg-[#20221F] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#8DAA22]"
        >
          Explore our services ↘
        </a>
      </section>

      <section
        id="our-services"
        className="mx-auto max-w-7xl px-6 pb-24 md:pb-32"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#DADBD3] pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
              Our Capabilities
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              What we can build together.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#777B70]">
            Every business is different. We focus on understanding your needs
            before choosing the right tools and approach.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {(services ?? []).map((service) => (
            <Link
              href={`/services/${service.slug}`}
              key={service.slug}
              className="group flex min-h-[290px] flex-col rounded-2xl border border-[#E4E5DD] bg-white p-7 transition hover:-translate-y-1 hover:border-[#B6D83C] md:p-9"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="text-sm text-[#8B8E85]">
                  {service.number}
                </span>
                <span className="text-xl text-[#8B8E85] transition group-hover:text-[#8DAA22]">
                  ↗
                </span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#777B70]">
                {service.description}
              </p>

              {service.outcome && (
                <p className="mt-5 border-t border-[#E4E5DD] pt-4 text-sm font-medium leading-6 text-[#8DAA22]">
                  {service.outcome}
                </p>
              )}

              <div className="mt-8 border-t border-[#E4E5DD] pt-5">
                <p className="text-sm font-medium text-[#8DAA22]">
                  {service.outcome}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#20221F] px-6 py-24 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B6D83C]">
            Our Approach
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Understand the challenge. Build the right solution. Keep improving.
          </h2>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Understand",
                description:
                  "We learn about your business, goals, and challenges.",
              },
              {
                number: "02",
                title: "Build",
                description:
                  "We develop a solution that fits your actual needs.",
              },
              {
                number: "03",
                title: "Improve",
                description:
                  "We refine the work as your business evolves.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="border-t border-white/20 pt-6"
              >
                <span className="text-sm text-[#B6D83C]">
                  {step.number}
                </span>
                <h3 className="mt-6 text-2xl font-medium">{step.title}</h3>
                <p className="mt-3 leading-7 text-white/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#E9EAE2] px-8 py-16 text-center md:px-16 md:py-20">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
            Start a Conversation
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            Have a challenge in mind? Let's find the right way forward.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-[#686B63]">
            Tell us what your business needs. We’ll explore how the right
            technology and strategy can help.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-block rounded-full bg-[#20221F] px-8 py-4 text-sm text-white transition hover:bg-[#8DAA22]"
          >
            Get in touch ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
