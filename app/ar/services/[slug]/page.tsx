import JsonLd from "@/components/JsonLd";
import { createServiceSchema, createArticleSchema, createBreadcrumbSchema, createFaqSchema } from "@/lib/schema";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";

type FAQ = { question: string; answer: string };

type Service = {
  number: string;
  title: string;
  title_ar: string | null;
  slug: string;
  description: string;
  description_ar: string | null;
  outcome: string | null;
  outcome_ar: string | null;
  headline: string | null;
  headline_ar: string | null;
  intro: string | null;
  intro_ar: string | null;
  problems: string[] | null;
  problems_ar: string[] | null;
  solutions: string[] | null;
  solutions_ar: string[] | null;
  benefits: string[] | null;
  benefits_ar: string[] | null;
  process: string[] | null;
  process_ar: string[] | null;
  faqs: FAQ[] | null;
  faqs_ar: FAQ[] | null;
  seo_title: string | null;
  seo_title_ar: string | null;
  seo_description: string | null;
  seo_description_ar: string | null;
};

async function getService(slug: string): Promise<Service | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return { title: "الخدمة غير موجودة | MAETHOR" };

  const title = service.seo_title_ar || `${service.title_ar || service.title} | MAETHOR`;
  const description = service.seo_description_ar || service.description_ar || service.description;

  return {
      title,
    description,
    alternates: {
      canonical: `/ar/services/${slug}`,
      languages: {
        en: `/services/${slug}`,
        ar: `/ar/services/${slug}`,
          "x-default": `/services/${slug}`,
      },
    },
    openGraph: { title, description, type: "website" },
  };
}

export default async function ArabicServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const title = service.title_ar || service.title;
  const headline = service.headline_ar || service.headline || title;
  const description = service.description_ar || service.description;
  const intro = service.intro_ar || service.intro;
  const outcome = service.outcome_ar || service.outcome;
  const problems = service.problems_ar?.length ? service.problems_ar : service.problems || [];
  const solutions = service.solutions_ar?.length ? service.solutions_ar : service.solutions || [];
  const benefits = service.benefits_ar?.length ? service.benefits_ar : service.benefits || [];
  const process = service.process_ar?.length ? service.process_ar : service.process || [];
  const faqs = service.faqs_ar?.length ? service.faqs_ar : service.faqs || [];

  return (
    <main dir="rtl" lang="ar" className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <JsonLd data={createServiceSchema({
        name: service.headline_ar || service.title_ar || service.title,
        description: service.description_ar || service.description || "",
        slug: service.slug,
        language: "ar",
      })} />
      {faqs.length > 0 && (
        <JsonLd data={createFaqSchema(faqs, "ar")} />
      )}
      <JsonLd data={createBreadcrumbSchema([
        { name: "الرئيسية", url: "https://maethor.online/ar" },
        { name: "الخدمات", url: "https://maethor.online/ar/services" },
        { name: service.title_ar || service.title, url: `https://maethor.online/ar/services/${service.slug}` },
      ])} />

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="mb-12 flex items-center justify-between">
          <Link href="/ar/services" className="text-sm text-[#777970] hover:text-[#20221F]">← جميع الخدمات</Link>
        </div>
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-semibold tracking-widest text-[#829B27]">الخدمة {service.number}</p>
          <h1 className="text-4xl font-semibold leading-tight md:text-6xl">{headline}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-[#66685F]">{description}</p>
          <Link href="/ar/contact" className="mt-10 inline-flex rounded-full bg-[#20221F] px-7 py-4 text-sm font-medium text-white hover:bg-[#829B27]">
            ناقش مشروعك معنا ↗
          </Link>
        </div>
      </section>

      {intro && (
        <section className="border-y border-[#E1E2DA] bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:py-28">
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl">التكنولوجيا يجب أن تقدم حلولًا حقيقية للأعمال.</h2>
            <p className="text-lg leading-9 text-[#66685F]">{intro}</p>
          </div>
        </section>
      )}

      {(problems.length > 0 || solutions.length > 0) && (
        <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid gap-14 md:grid-cols-2">
            {problems.length > 0 && (
              <div>
                <p className="text-sm font-semibold tracking-widest text-[#829B27]">التحديات</p>
                <h2 className="mt-4 text-3xl font-semibold">ما الذي نساعدك على حله؟</h2>
                <ul className="mt-8 space-y-5">
                  {problems.map((item, i) => <li key={i} className="flex gap-4 border-b border-[#E1E2DA] pb-5 text-[#66685F]"><span className="font-semibold text-[#829B27]">—</span>{item}</li>)}
                </ul>
              </div>
            )}
            {solutions.length > 0 && (
              <div>
                <p className="text-sm font-semibold tracking-widest text-[#829B27]">نهجنا</p>
                <h2 className="mt-4 text-3xl font-semibold">الحلول التي نقدمها</h2>
                <ul className="mt-8 space-y-5">
                  {solutions.map((item, i) => <li key={i} className="flex gap-4 border-b border-[#E1E2DA] pb-5 text-[#66685F]"><span className="font-semibold text-[#829B27]">+</span>{item}</li>)}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {process.length > 0 && (
        <section className="border-y border-[#E1E2DA] bg-white">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
            <p className="text-sm font-semibold tracking-widest text-[#829B27]">طريقة عملنا</p>
            <h2 className="mt-4 text-3xl font-semibold">مراحل التنفيذ</h2>
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step, i) => <div key={i} className="border-t border-[#DADBD3] pt-5"><span className="text-sm text-[#829B27]">0{i + 1}</span><p className="mt-3 leading-7">{step}</p></div>)}
            </div>
          </div>
        </section>
      )}

      {benefits.length > 0 && (
        <section className="bg-[#20221F] text-white">
          <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
            <p className="text-sm font-semibold tracking-widest text-[#B6D83C]">النتائج</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-relaxed md:text-4xl">{outcome || "حلول مصممة لتحقيق أثر حقيقي ومستدام لأعمالك."}</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((item, i) => <div key={i} className="border-t border-white/20 pt-6"><span className="text-sm text-[#B6D83C]">0{i + 1}</span><p className="mt-4 leading-7 text-white/80">{item}</p></div>)}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
          <p className="text-sm font-semibold tracking-widest text-[#829B27]">الأسئلة الشائعة</p>
          <h2 className="mt-4 text-3xl font-semibold">إجابات عن أهم أسئلتك</h2>
          <div className="mt-8 divide-y divide-[#DADBD3]">
            {faqs.map((faq, i) => <details key={i} className="py-5"><summary className="cursor-pointer font-semibold">{faq.question}</summary><p className="mt-4 leading-8 text-[#66685F]">{faq.answer}</p></details>)}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-6 py-24 text-center md:py-32">
        <p className="text-sm font-semibold tracking-widest text-[#829B27]">لنبدأ معًا</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-relaxed md:text-5xl">هل لديك تحدٍ في عملك؟ دعنا نصل إلى الحل المناسب.</h2>
        <Link href="/ar/contact" className="mt-9 inline-flex rounded-full bg-[#20221F] px-8 py-4 text-sm font-medium text-white hover:bg-[#829B27]">ابدأ محادثة معنا ↗</Link>
      </section>
    </main>
  );
}
