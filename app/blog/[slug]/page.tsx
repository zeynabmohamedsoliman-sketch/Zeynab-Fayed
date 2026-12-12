import JsonLd from "@/components/JsonLd";
import { createServiceSchema, createArticleSchema, createBreadcrumbSchema } from "@/lib/schema";
export const instant = false;

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article } = await supabase
    .from("blog_posts")
    .select("title, excerpt, seo_title, seo_description, slug_ar")
    .eq("slug", slug)
    .eq("status", "Published")
    .single();

  return {
      alternates: {
        canonical: `/blog/${slug}`,
        languages: article?.slug_ar
          ? {
              en: `/blog/${slug}`,
              ar: `/ar/blog/${article.slug_ar}`,
              "x-default": `/blog/${slug}`,
            }
          : {
              en: `/blog/${slug}`,
              "x-default": `/blog/${slug}`,
            },
      },

    title: article?.seo_title || article?.title || "Insights | MAETHOR",
    description:
      article?.seo_description || article?.excerpt || "Insights from MAETHOR.",
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: article, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "Published")
    .single();

  if (error || !article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <JsonLd data={createArticleSchema({
        title: article.seo_title || article.title,
        description: article.seo_description || article.excerpt || "",
        slug: article.slug,
        publishedAt: article.published_at || undefined,
        image: article.cover_image || undefined,
        language: "en",
      })} />
      <JsonLd data={createBreadcrumbSchema([
        { name: "Home", url: "https://maethor.online/" },
        { name: "Blog", url: "https://maethor.online/blog" },
        { name: article.title, url: `https://maethor.online/blog/${article.slug}` },
      ])} />

      <article className="mx-auto max-w-4xl px-6 pb-28 pt-20 md:pt-28">
        <a
          href="/blog"
          className="text-sm text-[#8DAA22] hover:underline"
        >
          ← Back to Insights
        </a>

        <header className="mt-12 border-b border-[#DADBD3] pb-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
            {article.category || "MAETHOR INSIGHTS"}
          </p>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-7 text-lg leading-8 text-[#686B63]">
              {article.excerpt}
            </p>
          )}

          <p className="mt-6 text-xs text-[#999C93]">
            {article.published_at
              ? new Date(article.published_at).toLocaleDateString("en", {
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
            alt={article.cover_image_alt || article.title}
            className="mt-10 w-full rounded-2xl object-cover"
          />
        )}

        <div
          className="blog-content mt-12 text-base leading-8 text-[#44463F] md:text-lg md:leading-9"
          dangerouslySetInnerHTML={{ __html: article.content || "" }}
        />

        <div className="mt-16 border-t border-[#DADBD3] pt-8">
          <a href="/blog" className="text-sm font-semibold text-[#8DAA22]">
            ← Explore more insights
          </a>
        </div>
      </article>
    </main>
  );
}
