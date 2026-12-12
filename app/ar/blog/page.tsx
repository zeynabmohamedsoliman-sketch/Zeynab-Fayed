import JsonLd from "@/components/JsonLd";
import Link from "next/link";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export async function generateMetadata() {
  return {
    title: "المدونة والرؤى الرقمية | MAETHOR",
    description:
      "اكتشف مقالات ورؤى عملية حول الذكاء الاصطناعي والأتمتة والتسويق الرقمي والنمو التقني.",
    alternates: {
      canonical: "/ar/blog",
    },
  };
}

async function BlogArticles() {
  const supabase = await createClient();

  const { data: articles, error } = await supabase
    .from("blog_posts")
    .select(
      "id, title_ar, slug_ar, excerpt_ar, category_ar, cover_image, cover_image_alt_ar, published_at, created_at"
    )
    .eq("status", "Published")
    .not("title_ar", "is", null)
    .not("slug_ar", "is", null)
    .neq("title_ar", "")
    .neq("slug_ar", "")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Arabic blog loading error:", error.message);

    return (
      <p className="rounded-2xl border border-red-200 bg-white p-8 text-center text-sm text-red-600">
        تعذر تحميل المقالات حاليًا. يرجى المحاولة مرة أخرى.
      </p>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E4E5DD] bg-white p-12 text-center">
        <h3 className="text-xl font-semibold">لا توجد مقالات عربية حاليًا</h3>
        <p className="mt-3 text-sm leading-7 text-[#777B70]">
          نعمل على إعداد محتوى عربي جديد. تابعنا قريبًا.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
  <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "مدونة MAETHOR",
        "url": "https://maethor.online/ar/blog",
        "inLanguage": "ar",
        "isPartOf": {
          "@type": "WebSite",
          "name": "MAETHOR",
          "url": "https://maethor.online"
        }
      }} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {"@type":"ListItem","position":1,"name":"الرئيسية","item":"https://maethor.online/"},
          {"@type":"ListItem","position":2,"name":"مدونة MAETHOR","item":"https://maethor.online/ar/blog"}
        ]
      }} />
          {articles.map((article) => (
        <article
          key={article.id}
          dir="rtl"
          className="flex flex-col rounded-2xl border border-[#E4E5DD] bg-white p-7 transition hover:-translate-y-1 hover:border-[#8DAA22]"
        >
          {article.cover_image && (
            <img
              src={article.cover_image}
              alt={article.cover_image_alt_ar || article.title_ar}
              className="mb-7 aspect-[16/9] w-full rounded-xl object-cover"
            />
          )}

          <div className="mb-8 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#8DAA22]">
              {article.category_ar || "مقالات ورؤى"}
            </span>

            <span className="text-xs text-[#999C93]">
              {article.published_at
                ? new Date(article.published_at).toLocaleDateString("ar-EG", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "MAETHOR"}
            </span>
          </div>

          <h3 className="text-xl font-semibold leading-snug">
            {article.title_ar}
          </h3>

          <p className="mt-4 flex-1 text-sm leading-7 text-[#777B70]">
            {article.excerpt_ar || ""}
          </p>

          <div className="mt-8 border-t border-[#E4E5DD] pt-5">
            <Link
              href={`/ar/blog/${article.slug_ar}`}
              className="text-sm font-medium text-[#8DAA22]"
            >
              اقرأ المقال ←
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

function BlogLoading() {
  return (
    <p className="rounded-2xl border border-[#E4E5DD] bg-white p-10 text-center text-sm text-[#777B70]">
      جارٍ تحميل المقالات...
    </p>
  );
}

export default function ArabicBlogPage() {
  return (
    <main
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#F7F7F2] text-[#20221F]"
    >
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-20 md:pt-28">
        <p className="mb-6 text-xs font-semibold tracking-[0.15em] text-[#8DAA22]">
          مجلة MAETHOR
        </p>

        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-7xl">
          رؤى وأفكار لمستقبل رقمي أكثر ذكاءً.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B63]">
          اكتشف رؤى عملية حول الذكاء الاصطناعي والأتمتة والتكنولوجيا والنمو
          الرقمي لمساعدة الشركات على اتخاذ قرارات أفضل.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="mb-8 flex items-center justify-between border-b border-[#DADBD3] pb-5">
          <h2 className="text-xl font-semibold">أحدث المقالات</h2>
          <span className="text-xs text-[#8B8E85]">
            أفكار · استراتيجية · تكنولوجيا
          </span>
        </div>

        <Suspense fallback={<BlogLoading />}>
          <BlogArticles />
        </Suspense>
      </section>

      <section className="bg-[#20221F] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl text-4xl font-semibold md:text-5xl">
            القرارات الأفضل تبدأ بفهم أعمق.
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-white/60">
            أفكار تربط التكنولوجيا باحتياجات الأعمال الحقيقية.
          </p>
        </div>
      </section>
    </main>
  );
}
