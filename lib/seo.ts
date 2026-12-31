import { cacheTag } from "next/cache";
import type { Metadata } from "next";
import { supabasePublic } from "@/lib/supabase/public";

type SeoPage =
  | "home"
  | "about"
  | "services"
  | "solutions"
  | "contact"
  | "blog";

const SITE_URL = "https://maethor.online";

const pagePaths: Record<SeoPage, string> = {
  home: "",
  about: "/about",
  services: "/services",
  solutions: "/solutions",
  contact: "/contact",
  blog: "/blog",
};

export async function getPageMetadata(
  page: SeoPage,
  fallback: { title: string; description: string },
  isArabic = false
): Promise<Metadata> {
  "use cache";
  cacheTag("site-settings");

  title:
  settings[titleKey]?.trim() ||
  settings[globalTitleKey]?.trim() ||
  fallback.title,

description:
  settings[descriptionKey]?.trim() ||
  settings[globalDescriptionKey]?.trim() ||
  fallback.description,

const globalTitleKey = isArabic ? "meta_title_ar" : "meta_title";
const globalDescriptionKey = isArabic
  ? "meta_description_ar"
  : "meta_description";

const { data } = await supabasePublic
  .from("site_settings")
  .select("setting_key, setting_value")
  .in("setting_key", [
    titleKey,
    descriptionKey,
    globalTitleKey,
    globalDescriptionKey,
  ]);

const settings = Object.fromEntries(
  (data || []).map((item) => [item.setting_key, item.setting_value])
);

  const englishPath = pagePaths[page] || "/";
  const arabicPath = page === "home" ? "/ar" : `/ar${pagePaths[page]}`;

  return {
        title:
      settings[titleKey]?.trim() ||
      settings[globalTitleKey]?.trim() ||
      fallback.title,

    description:
      settings[descriptionKey]?.trim() ||
      settings[globalDescriptionKey]?.trim() ||
      fallback.description,

    alternates: {
      canonical: isArabic ? arabicPath : englishPath,
      languages: {
        en: englishPath,
        ar: arabicPath,
        "x-default": englishPath,
      },
    },
  };
