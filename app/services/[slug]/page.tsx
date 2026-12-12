import JsonLd from "@/components/JsonLd";
import { createServiceSchema, createArticleSchema, createBreadcrumbSchema, createFaqSchema } from "@/lib/schema";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";

type FAQ = { question: string; answer: string };

type Service = {
  number: string;
  title: string;
  slug: string;
  description: string;
  outcome: string | null;
  headline: string | null;
  intro: string | null;
  problems: string[] | null;
  solutions: string[] | null;
  benefits: string[] | null;
  process: string[] | null;
  faqs: FAQ[] | null;
  seo_title: string | null;
  seo_description: string | null;
  is_active: boolean;
};

async function getService(slug: string): Promise<Service | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("services").select("*")
    .eq("slug", slug).eq("is_active", true).maybeSingle();
  if (error) throw new Error("Could not load service: " + error.message);
  return data as Service | null;
}

export const instant = false;

export async function generateStaticParams() {
  return [
    { slug: "ai-automation" },
    { slug: "ai-agents" },
    { slug: "gtm-engineering" },
    { slug: "web-development" },
    { slug: "seo" },
    { slug: "content-strategy" },
    { slug: "ai-video" },
  ];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "Service Not Found | MAETHOR" };

  return {
    title: service.seo_title || `${service.title} Services | MAETHOR`,
    description: service.seo_description || service.description,
    alternates: {
        canonical: `/services/${slug}`,
        languages: {
          en: `/services/${slug}`,
          ar: `/ar/services/${slug}`,
          "x-default": `/services/${slug}`,
        },
      },
    openGraph: {
      title: service.seo_title || `${service.title} Services | MAETHOR`,
      description: service.seo_description || service.description,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const problems = service.problems || [];
  const solutions = service.solutions || [];
  const benefits = service.benefits || [];
  const process = service.process || [];
  const faqs = service.faqs || [];

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <JsonLd data={createServiceSchema({
        name: service.headline || service.title,
        description: service.description || "",
        slug: service.slug,
        language: "en",
      })} />
      {faqs.length > 0 && (
        <JsonLd data={createFaqSchema(faqs, "en")} />
      )}
      <JsonLd data={createBreadcrumbSchema([
        { name: "Home", url: "https://maethor.online/" },
        { name: "Services", url: "https://maethor.online/services" },
        { name: service.title, url: `https://maethor.online/services/${service.slug}` },
      ])} />

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24 md:pb-28 md:pt-32">
        <Link href="/services" className="mb-12 inline-flex text-sm text-[#777970] hover:text-[#20221F]">← All Services</Link>
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.2em] text-[#829B27]">SERVICE {service.number}</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{service.headline || service.title}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-[#66685F]">{service.description}</p>
          <Link href="/contact" className="mt-10 inline-flex rounded-full bg-[#20221F] px-7 py-4 text-sm font-medium text-white hover:bg-[#829B27]">Discuss Your Project ↗</Link>
        </div>
      </section>

      {service.intro && <section className="border-y border-[#E1E2DA] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:py-28">
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">Technology should solve real business problems.</h2>
          <p className="text-lg leading-9 text-[#66685F]">{service.intro}</p>
        </div>
      </section>}

      {(problems.length > 0 || solutions.length > 0) && <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-2">
          {problems.length > 0 && <div>
            <p className="text-sm font-semibold tracking-widest text-[#829B27]">THE CHALLENGES</p>
            <h2 className="mt-4 text-3xl font-semibold">What we help you solve</h2>
            <ul className="mt-8 space-y-5">{problems.map((item, i) => <li key={i} className="flex gap-4 border-b border-[#E1E2DA] pb-5 text-[#66685F]"><span className="font-semibold text-[#829B27]">—</span>{item}</li>)}</ul>
          </div>}
          {solutions.length > 0 && <div>
            <p className="text-sm font-semibold tracking-widest text-[#829B27]">OUR APPROACH</p>
            <h2 className="mt-4 text-3xl font-semibold">What we build</h2>
            <ul className="mt-8 space-y-5">{solutions.map((item, i) => <li key={i} className="flex gap-4 border-b border-[#E1E2DA] pb-5 text-[#66685F]"><span className="font-semibold text-[#829B27]">+</span>{item}</li>)}</ul>
          </div>}
        </div>
      </section>}

      {process.length > 0 && <section className="border-y border-[#E1E2DA] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <p className="text-sm font-semibold tracking-widest text-[#829B27]">HOW WE WORK</p>
          <h2 className="mt-4 text-3xl font-semibold">Our process</h2>
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => <div key={i} className="border-t border-[#DADBD3] pt-5"><span className="text-sm text-[#829B27]">0{i + 1}</span><p className="mt-3 leading-7">{step}</p></div>)}
          </div>
        </div>
      </section>}

      {benefits.length > 0 && <section className="bg-[#20221F] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <p className="text-sm font-semibold tracking-widest text-[#B6D83C]">THE OUTCOME</p>
          <h2 className="mt-5 max-w-2xl text-3xl font-semibold md:text-4xl">{service.outcome || "Designed to create meaningful business impact."}</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item, i) => <div key={i} className="border-t border-white/20 pt-6"><span className="text-sm text-[#B6D83C]">0{i + 1}</span><p className="mt-4 leading-7 text-white/80">{item}</p></div>)}
          </div>
        </div>
      </section>}

      {faqs.length > 0 && <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <p className="text-sm font-semibold tracking-widest text-[#829B27]">FAQ</p>
        <h2 className="mt-4 text-3xl font-semibold">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-[#DADBD3]">
          {faqs.map((faq, i) => <details key={i} className="py-5">
            <summary className="cursor-pointer font-semibold">{faq.question}</summary>
            <p className="mt-4 leading-8 text-[#66685F]">{faq.answer}</p>
          </details>)}
        </div>
      </section>}

      <section className="mx-auto max-w-7xl px-6 py-24 text-center md:py-32">
        <p className="text-sm font-semibold tracking-widest text-[#829B27]">LET&apos;S BUILD WHAT&apos;S NEXT</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">Have a challenge in mind? Let&apos;s find the right solution.</h2>
        <Link href="/contact" className="mt-9 inline-flex rounded-full bg-[#20221F] px-8 py-4 text-sm font-medium text-white hover:bg-[#829B27]">Start a Conversation ↗</Link>
      </section>
    </main>
  );
}
