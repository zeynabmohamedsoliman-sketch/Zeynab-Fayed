import Link from "next/link";

export const instant = false;

export const metadata = {
  title: "حلول الأعمال | MAETHOR",
  description:
    "اكتشف كيف تساعد MAETHOR الشركات على تطوير العمليات، وتوليد الفرص، وربط الأنظمة الرقمية، وتحقيق نمو مستدام.",
  alternates: { canonical: "/ar/solutions" },
};

const solutions = [
  {
    number: "01",
    title: "عمليات أعمال أكثر ذكاءً",
    description:
      "قلل المهام المتكررة، واربط الأدوات والأنظمة المنفصلة، وأنشئ مسارات عمل مؤتمتة تساعد فريقك على التركيز فيما يحقق قيمة حقيقية.",
    outcome: "عمل يدوي أقل. وعمليات أكثر كفاءة.",
  },
  {
    number: "02",
    title: "أنظمة أعمال ذكية",
    description:
      "ادمج أدوات الذكاء الاصطناعي والأنظمة المترابطة في عملياتك اليومية لتحسين سير العمل ودعم اتخاذ قرارات أكثر وعيًا.",
    outcome: "عمليات مترابطة. وقرارات أكثر ذكاءً.",
  },
  {
    number: "03",
    title: "أنظمة جذب العملاء وتحقيق النمو",
    description:
      "أنشئ منهجًا منظمًا للوصول إلى العملاء المحتملين، وإدارة بياناتهم، وتحسين رحلتهم من أول تواصل حتى إتمام عملية التحويل.",
    outcome: "إدارة أفضل للعملاء المحتملين. وفرص نمو أوضح.",
  },
];

export default function ArabicSolutionsPage() {
  return (
    <main dir="rtl" lang="ar" className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:pb-32 md:pt-32">
        <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-[#8DAA22]">
          ما الذي نساعدك على حله؟
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          تحديات الأعمال تستحق حلولًا أكثر ذكاءً.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B64]">
          نجمع بين التكنولوجيا الذكية والأتمتة والاستراتيجية الرقمية لمساعدة
          الشركات على تبسيط عملياتها، وتحسين تجربة عملائها، والتقدم نحو أهدافها
          بوضوح.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
            حلول تصنع فرقًا
          </p>
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
            حلول تنطلق من احتياجات أعمالك، لا من التكنولوجيا وحدها.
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
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#B6D83C]">
              لنبنِ ما هو قادم
            </p>
            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
              مرحلتك القادمة من النمو تبدأ بالحل المناسب.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[#C3C5BD]">
              أخبرنا إلى أين تريد أن تصل بأعمالك، ولنكتشف معًا كيف يمكن
              للتكنولوجيا أن تساعدك على تحقيق ذلك.
            </p>
          </div>

          <Link
            href="/ar/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#B6D83C] px-8 py-4 text-sm font-semibold text-[#20221F] transition hover:bg-[#C6E65A]"
          >
            ناقش مشروعك <span aria-hidden="true">↖</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
