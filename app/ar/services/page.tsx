import { connection } from "next/server";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getPageMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata() {
  "use cache";

  return getPageMetadata("services", {
    title: "خدماتنا | MAETHOR",
    description:
      "اكتشف حلول MAETHOR في أتمتة الأعمال والذكاء الاصطناعي وهندسة النمو وتطوير الويب وتحسين الظهور الرقمي.",
  });
}

export default async function ArabicServicesPage() {
  await connection();

  const supabase = await createClient();

  const { data: services } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  return (
    <main dir="rtl" lang="ar" className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-20 md:pt-28">
        <p className="mb-6 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
          خدماتنا
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.3] tracking-tight md:text-7xl">
          حلول ذكية تساعد أعمالك على التطور والنمو.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-9 text-[#686B63]">
          نجمع بين التكنولوجيا والاستراتيجية والإبداع لبناء أنظمة رقمية
          تعالج تحديات الأعمال الحقيقية وتدعم نموها.
        </p>

        <a
          href="#our-services"
          className="mt-10 inline-flex rounded-full bg-[#20221F] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#8DAA22]"
        >
          اكتشف خدماتنا ↓
        </a>
      </section>

      <section
        id="our-services"
        className="mx-auto max-w-7xl px-6 pb-24 md:pb-32"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#DADBD3] pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
              إمكانياتنا
            </p>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              ماذا يمكننا أن نبني معًا؟
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-[#777B70]">
            لكل نشاط تجاري احتياجات مختلفة. نبدأ بفهم أهدافك وتحدياتك
            لاختيار الأدوات والحلول المناسبة لك.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {(services ?? []).map((service, index) => (
            <Link
              href={`/ar/services/${service.slug}`}
              key={service.slug}
              className="group flex min-h-[290px] flex-col rounded-2xl border border-[#E4E5DD] bg-white p-7 transition hover:-translate-y-1 hover:border-[#B6D83C] md:p-9"
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="text-sm text-[#8B8E85]" dir="ltr">
                  {service.number || String(index + 1).padStart(2, "0")}
                </span>

                <span className="text-xl text-[#8B8E85] transition group-hover:text-[#8DAA22]">
                  ↖
                </span>
              </div>

              <h3 className="text-2xl font-semibold tracking-tight">
                {service.title_ar || service.title}
              </h3>

              <p className="mt-4 text-sm leading-8 text-[#777B70]">
                {service.description_ar || service.description}
              </p>

              <div className="mt-8 border-t border-[#E4E5DD] pt-5">
                <p className="text-sm font-medium text-[#8DAA22]">
                  {service.outcome_ar || service.outcome}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#20221F] px-6 py-24 text-white md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#B6D83C]">
            منهجيتنا
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.3] tracking-tight md:text-5xl">
            نفهم التحدي، ونبني الحل المناسب، ونواصل التطوير.
          </h2>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "الفهم",
                description: "نتعرف على نشاطك التجاري وأهدافك والتحديات التي تواجهك.",
              },
              {
                number: "02",
                title: "البناء",
                description: "نطور حلًا عمليًا يتناسب مع احتياجات عملك الفعلية.",
              },
              {
                number: "03",
                title: "التطوير",
                description: "نواصل تحسين الحل مع تطور أعمالك واحتياجاتك.",
              },
            ].map((step) => (
              <div key={step.number} className="border-t border-white/20 pt-6">
                <span className="text-sm text-[#B6D83C]" dir="ltr">
                  {step.number}
                </span>
                <h3 className="mt-6 text-2xl font-medium">{step.title}</h3>
                <p className="mt-3 leading-8 text-white/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#E9EAE2] px-8 py-16 text-center md:px-16 md:py-20">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
            ابدأ محادثة
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.3] tracking-tight md:text-6xl">
            هل لديك تحدٍ تريد حله؟ دعنا نكتشف الطريق المناسب.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#686B63]">
            أخبرنا باحتياجات نشاطك التجاري، وسنبحث معك كيف يمكن للتكنولوجيا
            والاستراتيجية المناسبتين مساعدتك على التقدم.
          </p>

          <Link
            href="/ar/contact"
            className="mt-9 inline-block rounded-full bg-[#20221F] px-8 py-4 text-sm text-white transition hover:bg-[#8DAA22]"
          >
            تواصل معنا ↙
          </Link>
        </div>
      </section>
    </main>
  );
}
