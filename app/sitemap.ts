import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

const SITE_URL = "https://maethor.online";

const staticPages = [
  "",
  "/about",
  "/services",
  "/solutions",
  "/blog",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  const staticUrls: MetadataRoute.Sitemap = staticPages.flatMap((path) => {
    const english = path || "/";
    const arabic = path ? `/ar${path}` : "/ar";
    const languages = {
  en: `${SITE_URL}${english}`,
  ar: `${SITE_URL}${arabic}`,
  "x-default": `${SITE_URL}${english}`,
};

    return [
      {
        url: `${SITE_URL}${english}`,
        changeFrequency: "weekly",
        priority: path === "" ? 1 : 0.8,
        alternates: { languages },
      },
      {
        url: `${SITE_URL}${arabic}`,
        changeFrequency: "weekly",
        priority: path === "" ? 0.9 : 0.7,
        alternates: { languages },
      },
    ];
  });

  const supabase = await createClient();

  const [{ data: services, error: servicesError }, { data: articles, error: articlesError }] =
    await Promise.all([
      supabase.from("services").select("slug").eq("is_active", true),
      supabase
        .from("blog_posts")
        .select("slug, slug_ar, published_at")
        .eq("status", "Published")
        .not("slug", "is", null),
    ]);

  if (servicesError) console.error("Sitemap services error:", servicesError.message);
  if (articlesError) console.error("Sitemap articles error:", articlesError.message);

  const serviceUrls: MetadataRoute.Sitemap = (services || [])
    .filter((service) => service.slug)
    .flatMap((service) => {
      const english = `/services/${service.slug}`;
      const arabic = `/ar/services/${service.slug}`;
      const languages = {
  en: `${SITE_URL}${english}`,
  ar: `${SITE_URL}${arabic}`,
  "x-default": `${SITE_URL}${english}`,
};
      return [
        {
          url: `${SITE_URL}${english}`,
          changeFrequency: "monthly",
          priority: 0.8,
          alternates: { languages },
        },
        {
          url: `${SITE_URL}${arabic}`,
          changeFrequency: "monthly",
          priority: 0.7,
          alternates: { languages },
        },
      ];
    });

  const articleUrls: MetadataRoute.Sitemap = (articles || [])
    .filter((article) => article.slug)
    .flatMap((article) => {
      const english = `/blog/${article.slug}`;
      const arabic = article.slug_ar ? `/ar/blog/${article.slug_ar}` : null;
      const languages = arabic
  ? {
      en: `${SITE_URL}${english}`,
      ar: `${SITE_URL}${arabic}`,
      "x-default": `${SITE_URL}${english}`,
    }
  : undefined;

      return [
        {
          url: `${SITE_URL}${english}`,
          lastModified: article.published_at
            ? new Date(article.published_at)
            : undefined,
          changeFrequency: "monthly",
          priority: 0.7,
          ...(languages ? { alternates: { languages } } : {}),
        },
        ...(arabic
          ? [{
              url: `${SITE_URL}${arabic}`,
              lastModified: article.published_at
                ? new Date(article.published_at)
                : undefined,
              changeFrequency: "monthly" as const,
              priority: 0.7,
              alternates: { languages: languages! },
            }]
          : []),
      ];
    });

  return [...staticUrls, ...serviceUrls, ...articleUrls];
}
