import Link from "next/link";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { getPageMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata() {
  "use cache";

  return getPageMetadata("blog", {
    title: "Insights | MAETHOR",
    description:
      "Explore practical insights on AI automation, GTM engineering, SEO, web development, and digital growth from MAETHOR.",
  });
}

async function BlogArticles() {
  const supabase = await createClient();

  const { data: articles, error } = await supabase
    .from("blog_posts")
    .select(
      "id, title, slug, excerpt, category, cover_image, cover_image_alt, published_at, created_at"
    )
    .eq("status", "Published")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Blog loading error:", error.message);
  }

  return articles && articles.length > 0 ? (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <article
          key={article.id}
          className="flex min-h-[330px] flex-col rounded-2xl border border-[#E4E5DD] bg-white p-7 transition hover:-translate-y-1 hover:border-[#B6D83C]"
        >
          {article.cover_image && (
            <img
              src={article.cover_image}
              alt={article.cover_image_alt || article.title}
              className="mb-7 aspect-[16/9] w-full rounded-xl object-cover"
            />
          )}

          <div className="mb-12 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold tracking-wider text-[#8DAA22]">
              {article.category || "INSIGHTS"}
            </span>
            <span className="text-xs text-[#999C93]">
              {article.published_at
                ? new Date(article.published_at).toLocaleDateString("en", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "MAETHOR"}
            </span>
          </div>

          <h3 className="text-xl font-semibold leading-snug">
            {article.title}
          </h3>

          <p className="mt-4 flex-1 text-sm leading-7 text-[#777B70]">
            {article.excerpt || ""}
          </p>

          <div className="mt-8 border-t border-[#E4E5DD] pt-5">
            <Link
              href={`/blog/${article.slug}`}
              className="text-sm font-medium text-[#8DAA22]"
            >
              Read Article →
            </Link>
          </div>
        </article>
      ))}
    </div>
  ) : (
    <p className="rounded-2xl border border-[#E4E5DD] bg-white p-10 text-center text-sm text-[#777B70]">
      No published articles yet. New insights are coming soon.
    </p>
  );
}

function BlogLoading() {
  return (
    <p className="rounded-2xl border border-[#E4E5DD] bg-white p-10 text-center text-sm text-[#777B70]">
      Loading insights...
    </p>
  );
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-20 md:pt-28">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#8DAA22]">
          The MAETHOR Journal
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.1] tracking-tight md:text-7xl">
          Insights for a smarter digital future.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-[#686B63]">
          Practical perspectives on AI, automation, technology, and digital
          growth to help businesses make better decisions.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28">
        <div className="mb-8 flex items-center justify-between border-b border-[#DADBD3] pb-5">
          <h2 className="text-xl font-semibold">Latest Insights</h2>
          <span className="text-xs uppercase tracking-widest text-[#8B8E85]">
            Ideas · Strategy · Technology
          </span>
        </div>

        <Suspense fallback={<BlogLoading />}>
          <BlogArticles />
        </Suspense>
      </section>

      <section className="bg-[#20221F] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-2xl text-4xl font-semibold md:text-5xl">
            Better decisions start with better understanding.
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-white/60">
            Explore ideas that connect technology with real business needs.
          </p>
        </div>
      </section>
    </main>
  );
}
