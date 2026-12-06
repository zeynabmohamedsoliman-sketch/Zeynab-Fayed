import Link from "next/link";

export const instant = false;

export const metadata = {
  title: "من نحن | MAETHOR",
  description:
    "اكتشف رؤية MAETHOR ونهجها في الاستراتيجية والتكنولوجيا الذكية والحلول الرقمية التي تساعد الشركات على النمو.",
  alternates: { canonical: "/ar/about" },
};

export default function ArabicAboutPage() {
  const values = [
    {
      number: "01",
      title: "الهدف قبل التعقيد",
      description:
        "يجب أن تحل التكنولوجيا مشكلات حقيقية. نركز على تقديم حلول تصنع قيمة ملموسة بدلًا من إضافة تعقيدات غير ضرورية.",
    },
    {
      number: "02",
      title: "الاستراتيجية قبل التنفيذ",
      description:
        "كل حل ناجح يبدأ بفهم طبيعة العمل وأهدافه والتحديات التي تقف في طريقه.",
    },
    {
      number: "03",
      title: "حلول تتطور باستمرار",
      description:
        "نبني أسسًا رقمية مرنة قادرة على التكيف والتحسن والنمو بالتوازي مع تطور الأعمال.",
    },
  ];

  const steps = [
    ["01", "نفهم", "نتعرف على أعمالك وتحدياتك وما يعنيه النجاح بالنسبة إليك."],
    ["02", "نخطط", "نحدد الاتجاه المناسب ونختار الحلول الأكثر تأثيرًا."],
    ["03", "نبني", "نحول الاستراتيجية إلى تجارب وأنظمة رقمية عملية."],
    ["04", "نتطور", "نحسن الحلول مع نمو أعمالك وتغير احتياجاتها."],
  ];

  return (
    <main dir="rtl" lang="ar" className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-28 pt-24 md:pb-36 md:pt-32">
        <p className="mb-6 text-xs font-semibold tracking-[0.25em] text-[#8DAA22]">
          عن MAETHOR
        </p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
          رؤية جديدة تدفع أعمالك إلى الأمام.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-9 text-[#686B64]">
          تجمع MAETHOR بين الاستراتيجية والتكنولوجيا والإبداع لمساعدة الشركات
          على العمل بذكاء أكبر، والتكيف بسرعة، وبناء مستقبلها بثقة.
        </p>
        <div className="mt-16 grid gap-8 border-t border-[#E4E5DD] pt-8 md:grid-cols-2">
          <p className="text-sm font-semibold leading-8 tracking-wide text-[#8DAA22]">
            نؤمن أن التقدم الحقيقي يبدأ عندما تكون للتكنولوجيا غاية واضحة.
          </p>
          <p className="leading-8 text-[#686B64]">
            لذلك نتجاوز مجرد استخدام الأدوات المنفصلة، ونقدم حلولًا مترابطة
            تُصمم حول احتياجات الأعمال الحقيقية.
          </p>
        </div>
      </section>

      <section className="border-y border-[#E4E5DD] px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
              رؤيتنا للتكنولوجيا
            </p>
            <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
              التكنولوجيا يجب أن تدفع أعمالك إلى الأمام، لا أن تكتفي بإبقائها
              متصلة بالإنترنت.
            </h2>
          </div>
          <div className="flex items-center">
            <p className="text-lg leading-9 text-[#686B64]">
              لا تكتسب المواقع الإلكترونية أو أنظمة الأتمتة أو الأدوات الرقمية
              قيمتها الحقيقية إلا عندما تخدم هدفًا أكبر. نربط التفكير التجاري
              بالتكنولوجيا المدروسة لتحسين العمليات اليومية وفتح المجال أمام
              فرص جديدة للنمو.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-14 max-w-2xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
            ما الذي يميزنا؟
          </p>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            لا نقدم أدوات رقمية فحسب، بل نبني حلولًا برؤية أشمل.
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
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#B6D83C]">
            طريقة عملنا
          </p>
          <h2 className="max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
            منهج واضح وخطوات مدروسة في كل مشروع.
          </h2>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, description]) => (
              <article key={number} className="border-t border-[#55584F] pt-6">
                <p className="text-sm text-[#B6D83C]">{number}</p>
                <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
                <p className="mt-4 leading-7 text-[#C3C5BD]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
            رؤيتنا
          </p>
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            أن تصبح التكنولوجيا الذكية جزءًا مؤثرًا في نمو الأعمال.
          </h2>
        </div>
        <div className="space-y-10">
          <div>
            <h3 className="text-xl font-semibold">رسالتنا</h3>
            <p className="mt-3 leading-8 text-[#686B64]">
              تحويل تحديات الأعمال إلى تقدم ملموس من خلال التفكير الاستراتيجي
              والأنظمة الذكية والتطوير المستمر، وتقديم حلول رقمية تساعد الشركات
              على تحقيق أهدافها بكفاءة.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">التزامنا</h3>
            <p className="mt-3 leading-8 text-[#686B64]">
              نتعامل مع كل مشروع بوضوح واهتمام، ونركز على تقديم عمل يدعم أهداف
              الأعمال الحقيقية ويحقق قيمة مستدامة.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E4E5DD] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#8DAA22]">
            الخطوة التالية
          </p>
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              كل تغيير مؤثر يبدأ بحوار.
            </h2>
            <Link
              href="/ar/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#20221F] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#3A3D35]"
            >
              ابدأ التواصل <span aria-hidden="true">↖</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
