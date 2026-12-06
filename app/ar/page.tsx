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
    title: "استراتيجية المحتوى",
    description:
      "خطط محتوى تربط احتياجات جمهورك برسالة علامتك التجارية وأهدافك التسويقية.",
    href: "/ar/services/content-strategy",
  },
  {
    number: "07",
    title: "إنتاج الفيديو بالذكاء الاصطناعي",
    description:
      "طوّر محتوى مرئيًا للحملات والمنصات الرقمية باستخدام أساليب إنتاج إبداعية مدعومة بالذكاء الاصطناعي.",
    href: "/ar/services/ai-video",
  },
];

const solutions = [
  {
    title: "للشركات الناشئة",
    description:
      "أنظمة وأدوات رقمية تساعدك على بناء أساس قوي والانطلاق بكفاءة.",
  },
  {
    title: "للشركات الصغيرة والمتوسطة",
    description:
      "حلول عملية لتنظيم العمليات وتحسين تجربة العملاء ودعم التوسع.",
  },
  {
    title: "للشركات المتنامية",
    description:
      "تكاملات وأتمتة واستراتيجيات رقمية تساعد على إدارة النمو بصورة أكثر كفاءة.",
  },
];

const process = [
  {
    number: "01",
    title: "نفهم احتياجاتك",
    description: "نبدأ بفهم نشاطك التجاري والتحديات والأهداف التي تريد تحقيقها.",
  },
  {
    number: "02",
    title: "نحدد الحل المناسب",
    description: "نضع تصورًا واضحًا للحل والتقنيات وخطوات التنفيذ.",
  },
  {
    number: "03",
    title: "نبني وننفذ",
    description: "نحوّل الخطة إلى نظام أو تجربة رقمية قابلة للاستخدام.",
  },
  {
    number: "04",
    title: "نختبر ونحسّن",
    description: "نراجع النتائج ونعمل على تحسين الحل وفق احتياجات العمل.",
  },
];

export default function ArabicHomePage() {
  return (
    <main dir="rtl" lang="ar" className="overflow-hidden">
      <section className="relative px-6 py-24 md:px-12 md:py-36">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-sm font-semibold tracking-widest text-lime-700">
            حلول رقمية ذكية لنمو أعمالك
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            ابنِ بذكاء.
            <br />
            <span className="text-lime-700">وانطلق إلى أبعد.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-gray-600 md:text-xl">
            نساعد الشركات على تحويل أفكارها إلى أنظمة رقمية أكثر ذكاءً،
            من خلال الذكاء الاصطناعي والأتمتة والتقنيات الرقمية
            واستراتيجيات النمو.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/ar/contact"
              className="rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white transition hover:bg-lime-700"
            >
              ابدأ مشروعك معنا
            </Link>

            <Link
              href="/ar/services"
              className="rounded-full border border-gray-300 px-8 py-4 text-sm font-semibold transition hover:border-[#20221F]"
            >
              اكتشف خدماتنا
            </Link>
          </div>

          <p className="mt-16 text-xs tracking-[0.25em] text-gray-400">
            MAETHOR — INTELLIGENT DIGITAL SOLUTIONS
          </p>
        </div>
      </section>

      <section className="bg-[#20221F] px-6 py-20 text-white md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-sm font-semibold text-[#B6D83C]">
              من الفكرة إلى التنفيذ
            </p>
            <h2 className="text-3xl font-semibold leading-relaxed md:text-5xl">
              التكنولوجيا ليست مجرد أدوات.
              <br />
              إنها طريقة أفضل للعمل والنمو.
            </h2>
          </div>

          <p className="text-lg leading-9 text-gray-300">
            في MAETHOR، نؤمن أن الحلول الرقمية يجب أن تخدم أهداف الأعمال
            الحقيقية. لذلك نجمع بين التفكير الاستراتيجي والتكنولوجيا
            والتنفيذ العملي لبناء تجارب وأنظمة تساعد الشركات على التطور.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold text-lime-700">
                خدماتنا
              </p>
              <h2 className="text-4xl font-semibold md:text-5xl">
                حلول تصنع فرقًا
              </h2>
            </div>

            <Link
              href="/ar/services"
              className="text-sm font-semibold underline underline-offset-8"
            >
              جميع الخدمات
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.number}
                href={service.href}
                className="group rounded-2xl border border-gray-200 p-7 transition hover:-translate-y-1 hover:border-lime-600"
              >
                <span className="text-sm text-lime-700">
                  {service.number}
                </span>

                <h3 className="mt-8 text-xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {service.description}
                </p>

                <span className="mt-8 inline-block text-sm font-semibold transition group-hover:text-lime-700">
                  اكتشف الخدمة ←
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F7F2] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold text-lime-700">
            لمن نصمم حلولنا؟
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
            لكل شركة لديها طموح للنمو بشكل أفضل.
          </h2>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {solutions.map((solution) => (
              <div
                key={solution.title}
                className="rounded-2xl bg-white p-8"
              >
                <h3 className="text-xl font-semibold">
                  {solution.title}
                </h3>
                <p className="mt-5 leading-8 text-gray-600">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold text-lime-700">
              لماذا MAETHOR؟
            </p>
            <h2 className="text-4xl font-semibold leading-tight md:text-5xl">
              لا نقدم أدوات فقط.
              <br />
              نبني حلولًا تخدم أهدافك.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-xl font-semibold">تفكير استراتيجي</h3>
              <p className="mt-4 leading-8 text-gray-600">
                نبدأ من أهداف العمل والتحديات الفعلية، وليس من التكنولوجيا وحدها.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">تنفيذ عملي</h3>
              <p className="mt-4 leading-8 text-gray-600">
                نصمم حلولًا قابلة للاستخدام والتطوير، تتناسب مع احتياجات كل مشروع.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold">نظرة متكاملة</h3>
              <p className="mt-4 leading-8 text-gray-600">
                نربط التكنولوجيا والتسويق والعمليات الرقمية لدعم نمو أكثر اتساقًا.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F7F2] px-6 py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold text-lime-700">
            طريقة عملنا
          </p>

          <h2 className="text-4xl font-semibold md:text-5xl">
            خطوات واضحة. نتائج قابلة للتطوير.
          </h2>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div key={step.number}>
                <span className="text-sm font-semibold text-lime-700">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold">
                  {step.title}
                </h3>
                <p className="mt-4 leading-8 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#20221F] px-6 py-24 text-center text-white md:px-12 md:py-32">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-sm font-semibold text-[#B6D83C]">
            مستعد للخطوة القادمة؟
          </p>

          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
            لنبنِ شيئًا أفضل لأعمالك.
          </h2>

          <p className="mt-7 text-lg leading-9 text-gray-300">
            أخبرنا عن مشروعك والتحديات التي تواجهك، ولنبدأ في استكشاف
            الحل المناسب معًا.
          </p>

          <Link
            href="/ar/contact"
            className="mt-10 inline-block rounded-full bg-[#B6D83C] px-9 py-4 text-sm font-bold text-[#20221F] transition hover:bg-white"
          >
            تواصل مع MAETHOR
          </Link>
        </div>
      </section>
    </main>
  );
}
