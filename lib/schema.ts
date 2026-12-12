const siteUrl = "https://maethor.online";

export const organizationSchema = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "MAETHOR",
  url: siteUrl,
  description:
    "MAETHOR provides intelligent digital solutions, AI automation, GTM engineering, web development and digital growth services.",
  email: "maethor4ai@gmail.com",
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "MAETHOR",
  url: siteUrl,
  description: "Intelligent Digital Solutions",
  inLanguage: ["en", "ar"],
  publisher: {
    "@id": `${siteUrl}/#organization`,
  },
};

export const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema],
};

const BASE_URL = "https://maethor.online";

export function createServiceSchema(data: {
  name: string;
  description: string;
  slug: string;
  language?: string;
}) {
  const url = `${BASE_URL}${data.language === "ar" ? "/ar" : ""}/services/${data.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: data.name,
    description: data.description,
    url,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: [
      { "@type": "Place", name: "Worldwide" },
    ],
  };
}

export function createArticleSchema(data: {
  title: string;
  description: string;
  slug: string;
  publishedAt?: string;
  updatedAt?: string;
  image?: string;
  language?: string;
}) {
  const url = `${BASE_URL}${data.language === "ar" ? "/ar" : ""}/blog/${data.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: data.title,
    description: data.description,
    url,
    mainEntityOfPage: url,
    datePublished: data.publishedAt,
    dateModified: data.updatedAt || data.publishedAt,
    image: data.image ? [data.image] : undefined,
    inLanguage: data.language || "en",
    author: { "@id": `${BASE_URL}/#organization` },
    publisher: { "@id": `${BASE_URL}/#organization` },
  };
}

export function createBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}


export function createFaqSchema(
  faqs: unknown,
  language: "en" | "ar" = "en"
) {
  const items = Array.isArray(faqs) ? faqs : [];

  const mainEntity = items
    .filter((item) => item && typeof item === "object")
    .map((item: Record<string, unknown>) => {
      const question = language === "ar"
        ? item.question_ar || item.question || item.q || item.title
        : item.question || item.q || item.question_ar || item.title;

      const answer = language === "ar"
        ? item.answer_ar || item.answer || item.a || item.description
        : item.answer || item.a || item.answer_ar || item.description;

      if (typeof question !== "string" || typeof answer !== "string") {
        return null;
      }

      return {
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      };
    })
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}
