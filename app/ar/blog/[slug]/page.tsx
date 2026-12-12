import { createArticleSchema, createBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article } = await supabase
    .from("blog_posts")
    .select("title_ar, excerpt_ar, seo_title_ar, seo_description_ar, slug")
    .eq("slug_ar", slug)
    .eq("status", "Published")
    .single();

  if (!article) {
    return {
      title: "المقال غير موجود | MAETHOR",
    };
  }

  return {
    title:
      article.seo_title_ar ||
      (article.title_ar ? `${article.title_ar} | MAETHOR` : "مقالات MAETHOR"),
    description:
      article.seo_description_ar ||
      article.excerpt_ar ||
      "اقرأ أحدث رؤى ومقالات MAETHOR.",
    alternates: {
      canonical: `/ar/blog/${slug}`,
    },
  };
}

export default async function ArabicArticlePage({ params }: Props) {
  await connection();
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug_ar", slug)
    .eq("status", "Published")
    .single();

  if (error || !article || !article.title_ar || !article.content_ar) {
    notFound();
  }

  return (
    <main
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#F7F7F2] text-[#20221F]"
    >
      <JsonLd data={createArticleSchema({
        title: article.title_ar,
        description: article.seo_description_ar || article.excerpt_ar || "",
        slug: article.slug_ar,
        publishedAt: article.published_at,
        image: article.cover_image || undefined,
        language: "ar",
      })} />
      <JsonLd data={createBreadcrumbSchema([
        { name: "الرئيسية", url: "/" },
        { name: "المدونة", url: "/ar/blog" },
        { name: article.title_ar, url: `/ar/blog/${article.slug_ar}` },
      ])} />

      <article className="mx-auto max-w-4xl px-6 pb-28 pt-20 md:pt-28">
        <a
          href="/ar/blog"
          className="text-sm text-[#8DAA22] hover:underline"
        >
          ← العودة إلى المدونة
        </a>

        <header className="mt-12 border-b border-[#DADBD3] pb-10">
          <p className="mb-5 text-xs font-semibold tracking-[0.15em] text-[#8DAA22]">
            {article.category_ar || "مقالات MAETHOR"}
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {article.title_ar}
          </h1>

          {article.excerpt_ar && (
            <p className="mt-7 text-lg leading-8 text-[#686B63]">
              {article.excerpt_ar}
            </p>
          )}

          <p className="mt-6 text-xs text-[#999C93]">
            {article.published_at
              ? new Date(article.published_at).toLocaleDateString("ar-EG", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })
              : ""}
          </p>
        </header>

        {article.cover_image && (
          <img
            src={article.cover_image}
            alt={article.cover_image_alt_ar || article.title_ar}
            className="mt-10 w-full rounded-2xl object-cover"
          />
        )}

        <div
          className="blog-content mt-12 text-base leading-8 text-[#44463F] md:text-lg md:leading-9"
          dangerouslySetInnerHTML={{ __html: article.content_ar }}
        />

        <div className="mt-16 border-t border-[#DADBD3] pt-8">
          <a
            href="/ar/blog"
            className="text-sm font-semibold text-[#8DAA22]"
          >
            ← استكشف المزيد من المقالات
          </a>
        </div>
      </article>
    </main>
  );
}
