import Link from "next/link";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  "use cache";

  return getPageMetadata("home", {
    title: "MAETHOR | حلول رقمية ذكية ونمو الأعمال",
    description:
      "تساعد MAETHOR الشركات على النمو من خلال الذكاء الاصطناعي والأتمتة وتطوير المواقع وتحسين الظهور الرقمي واستراتيجيات النمو.",
  });
}

const services = [
  {
    number: "01",
    title: "أتمتة الذكاء الاصطناعي",
    description:
      "حوّل العمليات المتكررة إلى أنظمة ذكية توفر الوقت وتساعد فريقك على التركيز على ما يحقق قيمة حقيقية.",
    href: "/ar/services/ai-automation",
  },
  {
    number: "02",
    title: "وكلاء الذكاء الاصطناعي",
    description:
      "أنظمة ذكية تساعد في تنفيذ المهام وفهم المعلومات والتفاعل مع أدوات العمل وفق قواعد وصلاحيات محددة.",
    href: "/ar/services/ai-agents",
  },
  {
    number: "03",
    title: "هندسة الوصول إلى السوق",
    description:
      "اربط البيانات والتواصل والأتمتة في منظومة منظمة لدعم اكتساب العملاء وتحسين عمليات النمو.",
    href: "/ar/services/gtm-engineering",
  },
  {
    number: "04",
    title: "تطوير المواقع الإلكترونية",
    description:
      "مواقع احترافية وسريعة ومتجاوبة، مصممة لتقديم تجربة أفضل ودعم أهداف شركتك.",
    href: "/ar/services/web-development",
  },
  {
    number: "05",
    title: "تحسين محركات البحث",
    description:
      "عزّز ظهور شركتك في نتائج البحث من خلال التحسين التقني والمحتوى واستراتيجيات البحث.",
    href: "/ar/services/seo",
  },
  {
    number: "06",
    title: "إنتاج الفيديو بالذكاء الاصطناعي",
    description:
      "طوّر محتوى مرئيًا للحملات والمنصات الرقمية باستخدام أساليب إنتاج إبداعية مدعومة بالذكاء الاصطناعي.",
    href: "/ar/services/ai-video",
  },
  {
    number: "07",
    title: "استراتيجية المحتوى",
    description:
      "خطط محتوى تربط احتياجات جمهورك برسالة علامتك التجارية وأهدافك التسويقية.",
    href: "/ar/services/content-strategy",
  },
];

const process = [
  {
    number: "01",
    title: "نفهم احتياجاتك",
    description:
      "نبدأ بفهم نشاطك التجاري وأهدافك والتحديات التي تريد تجاوزها.",
  },
  {
    number: "02",
    title: "نبني الحل المناسب",
    description:
      "نطوّر حلًا رقميًا يتناسب مع احتياجات عملك الفعلية.",
  },
  {
    number: "03",
    title: "نطوّر ونحسّن",
    description:
      "نراجع العمل ونحسّنه مع تطور احتياجات شركتك.",
  },
];

export default function ArabicHomePage() {
  return (
    <main
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#F7F7F2] text-[#20221F]"
    >
      {/* Hero */}
      <section className="relative isolate flex min-h-[650px] items-center justify-center overflow-hidden px-6 py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span
            dir="ltr"
            className="whitespace-nowrap text-[20vw] font-extrabold leading-none tracking-[-0.09em] text-[#E9EAE2]"
          >
            MAETHOR
          </span>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
          <p className="mb-7 text-xs font-semibold tracking-[0.25em] text-[#777B70]">
            حلول رقمية ذكية لنمو أعمالك
          </p>

          <h1 className="text-5xl font-semibold leading-[1.2] tracking-tight md:text-7xl">
            ابنِ بذكاء.
            <br />
            وانطلق إلى{" "}
            <span className="text-[#8DAA22]">أبعد.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-lg text-lg leading-8 text-[#686B64]">
            نساعد الشركات على تحويل أفكارها إلى أنظمة رقمية أكثر ذكاءً،
            من خلال الذكاء الاصطناعي والأتمتة والتقنيات الرقمية
            واستراتيجيات النمو.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#services"
              className="rounded-full bg-[#20221F] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#8DAA22]"
            >
              اكتشف خدماتنا
            </a>

            <a
              href="#about"
              className="rounded-full border border-[#D8D9D1] bg-[#F7F7F2]/70 px-7 py-4 text-sm font-medium text-[#20221F] transition hover:border-[#20221F]"
            >
              اكتشف MAETHOR
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-y border-[#E4E5DD] bg-white px-6 py-16"
      >
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 md:items-center">
          <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
            لسنا مجرد مواقع إلكترونية.
            <br />
            نبني أنظمة رقمية ذكية.
          </h2>

          <p className="max-w-xl leading-8 text-[#686B63]">
            نجمع بين الاستراتيجية والتكنولوجيا والأنظمة الذكية
            لمساعدة الشركات على حل التحديات المعقدة والعمل بكفاءة
            أكبر والنمو بثقة.
          </p>
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#8DAA22]">
              خدماتنا
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
              حلول تدعم نمو أعمالك.
            </h2>
          </div>

          <p className="max-w-sm leading-7 text-[#686B63]">
            حلول رقمية عملية مصممة وفقًا لطريقة عمل شركتك واحتياجاتها.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.number}
              href={service.href}
              className="group block min-h-56 rounded-2xl border border-[#E4E5DD] bg-white p-7 transition hover:-translate-y-1 hover:border-[#B6D83C]"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="text-sm text-[#8B8E85]">
                  {service.number}
                </span>

                <span
                  dir="ltr"
                  className="text-xl transition group-hover:text-[#8DAA22]"
                >
                  ↗
                </span>
              </div>

              <h3 className="mb-3 text-xl font-semibold">
                {service.title}
              </h3>

              <p className="text-sm leading-7 text-[#777B70]">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="/ar/services"
            className="inline-flex rounded-full border border-[#D8D9D1] px-7 py-3 text-sm font-medium text-[#20221F] transition hover:border-[#8DAA22] hover:text-[#8DAA22]"
          >
            استكشف جميع الخدمات ↗
          </a>
        </div>
      </section>

      {/* Process */}
      <section
        id="process"
        className="bg-[#20221F] px-6 py-24 text-white"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#B6D83C]">
            طريقة عملنا
          </p>

          <h2 className="mb-14 max-w-2xl text-4xl font-semibold md:text-5xl">
            تفكير واضح. تنفيذ مدروس. وتطور مستمر.
          </h2>

          <div className="grid gap-10 md:grid-cols-3">
            {process.map((step) => (
              <div
                key={step.number}
                className="border-t border-white/20 pt-6"
              >
                <span className="text-sm text-[#B6D83C]">
                  {step.number}
                </span>

                <h3 className="mt-6 text-2xl font-medium">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-white/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#E9EAE2] px-8 py-16 text-center md:px-16">
          <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-[#8DAA22]">
            لنبدأ حوارًا
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
            لنبنِ شيئًا يدفع أعمالك إلى الأمام.
          </h2>

          <a
            href="/ar/contact"
            className="mt-9 inline-block rounded-full bg-[#20221F] px-8 py-4 text-sm text-white transition hover:bg-[#8DAA22]"
          >
            تواصل معنا ↗
          </a>
        </div>
      </section>
    </main>
  );
}
