
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminGuard from "@/components/AdminGuard";
import BlogEditor from "@/components/BlogEditor";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Language = "en" | "ar";

type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  seo_title: string | null;
  seo_description: string | null;
  content: string;
  category: string | null;
  cover_image: string | null;
  cover_image_alt: string | null;
  title_ar: string | null;
  slug_ar: string | null;
  excerpt_ar: string | null;
  content_ar: string | null;
  category_ar: string | null;
  cover_image_alt_ar: string | null;
  seo_title_ar: string | null;
  seo_description_ar: string | null;
  status: "Draft" | "Published";
  published_at: string | null;
  created_at: string;
};

type FormData = {
  title: string;
  slug: string;
  excerpt: string;
  seo_title: string;
  seo_description: string;
  content: string;
  category: string;
  cover_image: string;
  cover_image_alt: string;
  title_ar: string;
  slug_ar: string;
  excerpt_ar: string;
  seo_title_ar: string;
  seo_description_ar: string;
  content_ar: string;
  category_ar: string;
  cover_image_alt_ar: string;
};

const emptyForm: FormData = {
  title: "",
  slug: "",
  excerpt: "",
  seo_title: "",
  seo_description: "",
  content: "",
  category: "",
  cover_image: "",
  cover_image_alt: "",
  title_ar: "",
  slug_ar: "",
  excerpt_ar: "",
  seo_title_ar: "",
  seo_description_ar: "",
  content_ar: "",
  category_ar: "",
  cover_image_alt_ar: "",
};

const translations = {
  en: {
    title: "Blog Manager",
    subtitle: "Create, edit and publish bilingual articles.",
    back: "← Back to Dashboard",
    add: "+ Add New Article",
    all: "All Articles",
    published: "Published",
    drafts: "Drafts",
    new: "New Article",
    edit: "Edit Article",
    english: "English Version",
    arabic: "Arabic Version",
    titleLabel: "Article Title",
    slug: "URL Slug",
    excerpt: "Short Description",
    category: "Category",
    seo: "Search Engine Optimization (SEO)",
    seoHelp: "Customize how this article appears in search results.",
    seoTitle: "SEO Meta Title",
    seoDescription: "SEO Meta Description",
    cover: "Cover Image",
    coverAlt: "Cover Image Alt Text",
    content: "Article Content",
    upload: "Upload Cover Image",
    draft: "Save Draft",
    publish: "Publish Both Versions",
    saving: "Saving...",
    cancel: "Cancel",
    loading: "Loading articles...",
    empty: "No articles yet. Create your first article.",
    required: "Please enter the English title, slug, and content.",
    arabicRequired: "Before publishing, complete the Arabic title, slug, and content.",
    altRequired: "Please add Alt Text for the cover image in both languages.",
    imageAlt: "Please add Alt Text to every image inside both articles.",
    deleteConfirm: "Are you sure you want to delete this article?",
    uploadError: "Upload failed: ",
    invalidImage: "Only JPEG, PNG, WebP, and GIF images are allowed.",
    imageSize: "Image must be smaller than 5 MB.",
    error: "Error",
    status: "Status",
    arabicMissing: "Arabic version not completed",
    arabicReady: "Arabic version available",
    englishReady: "English version",
  },
  ar: {
    title: "إدارة المقالات",
    subtitle: "إنشاء وتعديل ونشر المقالات باللغتين.",
    back: "العودة إلى لوحة التحكم ←",
    add: "+ إضافة مقال جديد",
    all: "كل المقالات",
    published: "منشور",
    drafts: "مسودات",
    new: "مقال جديد",
    edit: "تعديل المقال",
    english: "النسخة الإنجليزية",
    arabic: "النسخة العربية",
    titleLabel: "عنوان المقال",
    slug: "رابط المقال",
    excerpt: "وصف مختصر",
    category: "التصنيف",
    seo: "تحسين محركات البحث (SEO)",
    seoHelp: "تخصيص ظهور المقال في نتائج البحث.",
    seoTitle: "عنوان SEO",
    seoDescription: "وصف SEO",
    cover: "صورة الغلاف",
    coverAlt: "النص البديل لصورة الغلاف",
    content: "محتوى المقال",
    upload: "رفع صورة الغلاف",
    draft: "حفظ كمسودة",
    publish: "نشر النسختين",
    saving: "جاري الحفظ...",
    cancel: "إلغاء",
    loading: "جاري تحميل المقالات...",
    empty: "لا توجد مقالات حتى الآن. أنشئي أول مقال.",
    required: "أدخلي العنوان والرابط والمحتوى الإنجليزي.",
    arabicRequired: "قبل النشر، أكْملي العنوان والرابط والمحتوى العربي.",
    altRequired: "أضيفي النص البديل لصورة الغلاف باللغتين.",
    imageAlt: "أضيفي النص البديل لكل صورة داخل المقالين.",
    deleteConfirm: "هل أنتِ متأكدة من حذف هذا المقال؟",
    uploadError: "فشل رفع الصورة: ",
    invalidImage: "الصيغ المسموحة JPEG وPNG وWebP وGIF فقط.",
    imageSize: "يجب أن يكون حجم الصورة أقل من 5 ميجابايت.",
    error: "خطأ",
    status: "الحالة",
    arabicMissing: "النسخة العربية غير مكتملة",
    arabicReady: "النسخة العربية موجودة",
    englishReady: "النسخة الإنجليزية",
  },
};

export default function BlogManager() {
  const [language, setLanguage] = useState<Language>("en");
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const t = translations[language];
  const isArabic = language === "ar";

  async function loadPosts() {
    setLoading(true);

    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setPosts((data || []) as Post[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  function updateField(field: keyof FormData, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "title" && !editingId
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
          }
        : {}),
    }));
  }

  function openNewPost() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  }

  function editPost(post: Post) {
    setEditingId(post.id);

    setForm({
      title: post.title || "",
      slug: post.slug || "",
      excerpt: post.excerpt || "",
      seo_title: post.seo_title || "",
      seo_description: post.seo_description || "",
      content: post.content || "",
      category: post.category || "",
      cover_image: post.cover_image || "",
      cover_image_alt: post.cover_image_alt || "",
      title_ar: post.title_ar || "",
      slug_ar: post.slug_ar || "",
      excerpt_ar: post.excerpt_ar || "",
      seo_title_ar: post.seo_title_ar || "",
      seo_description_ar: post.seo_description_ar || "",
      content_ar: post.content_ar || "",
      category_ar: post.category_ar || "",
      cover_image_alt_ar: post.cover_image_alt_ar || "",
    });

    setError("");
    setShowForm(true);
  }

  function imagesHaveAlt(content: string) {
    const imageTags = content.match(/<img\b[^>]*>/gi) || [];

    return imageTags.every((tag) => {
      const altMatch = tag.match(/\balt\s*=\s*(["'])(.*?)\1/i);
      return !!altMatch && !!altMatch[2].trim();
    });
  }

  async function savePost(status: "Draft" | "Published") {
    if (!form.title.trim() || !form.slug.trim() || !form.content.trim()) {
      setError(t.required);
      return;
    }

    if (
      status === "Published" &&
      (!form.title_ar.trim() ||
        !form.slug_ar.trim() ||
        !form.content_ar.trim())
    ) {
      setError(t.arabicRequired);
      return;
    }

    if (form.cover_image.trim()) {
      if (
        !form.cover_image_alt.trim() ||
        (status === "Published" && !form.cover_image_alt_ar.trim())
      ) {
        setError(t.altRequired);
        return;
      }
    }

    if (
      !imagesHaveAlt(form.content) ||
      (form.content_ar.trim() && !imagesHaveAlt(form.content_ar))
    ) {
      setError(t.imageAlt);
      return;
    }

    setSaving(true);
    setError("");

    const postData = {
      ...form,
      status,
      published_at:
        status === "Published"
          ? new Date().toISOString()
          : null,
      updated_at: new Date().toISOString(),
    };

    const result = editingId
      ? await supabase
          .from("blog_posts")
          .update(postData)
          .eq("id", editingId)
      : await supabase
          .from("blog_posts")
          .insert([postData]);

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setSaving(false);
    await loadPosts();
  }

  async function uploadCover(file: File) {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError(t.invalidImage);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError(t.imageSize);
      return;
    }

    const extension = file.name.split(".").pop() || "jpg";
    const filePath = `covers/${crypto.randomUUID()}.${extension}`;

    const { error } = await supabase.storage
      .from("Image blog")
      .upload(filePath, file, { upsert: false });

    if (error) {
      setError(t.uploadError + error.message);
      return;
    }

    const { data } = supabase.storage
      .from("Image blog")
      .getPublicUrl(filePath);

    updateField("cover_image", data.publicUrl);
  }

  async function deletePost(id: string) {
    if (!window.confirm(t.deleteConfirm)) return;

    const { error } = await supabase
      .from("blog_posts")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadPosts();
  }

  function field(
    label: string,
    name: keyof FormData,
    placeholder: string,
    multiline = false,
    maxLength?: number
  ) {
    const common =
      "mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]";

    return (
      <label className="block text-sm font-medium">
        {label}
        {multiline ? (
          <textarea
            dir={name.endsWith("_ar") ? "rtl" : "ltr"}
            value={form[name]}
            onChange={(e) => updateField(name, e.target.value)}
            rows={3}
            maxLength={maxLength}
            className={common}
            placeholder={placeholder}
          />
        ) : (
          <input
            dir={name.endsWith("_ar") ? "rtl" : "ltr"}
            value={form[name]}
            onChange={(e) => updateField(name, e.target.value)}
            maxLength={maxLength}
            className={common}
            placeholder={placeholder}
          />
        )}
        {maxLength && (
          <span className="mt-1 block text-xs text-[#777B70]">
            {form[name].length}/{maxLength}
          </span>
        )}
      </label>
    );
  }

  return (
    <AdminGuard>
      <main
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
        className="min-h-screen bg-[#F7F7F2] text-[#20221F]"
      >
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 bg-white px-6 py-7 md:px-10">
          <div>
            <Link href="/admin" className="text-sm text-[#777B70]">
              {t.back}
            </Link>
            <h1 className="mt-3 text-3xl font-semibold">{t.title}</h1>
            <p className="mt-2 text-sm text-[#777B70]">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setLanguage(isArabic ? "en" : "ar")}
              className="rounded-full border border-black/15 px-5 py-3 text-sm"
            >
              {isArabic ? "English" : "العربية"}
            </button>

            <button
              onClick={openNewPost}
              className="rounded-full bg-[#20221F] px-6 py-3 text-sm text-white"
            >
              {t.add}
            </button>
          </div>
        </header>

        <section className="p-6 md:p-10">
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { label: t.all, value: posts.length },
              {
                label: t.published,
                value: posts.filter((post) => post.status === "Published").length,
              },
              {
                label: t.drafts,
                value: posts.filter((post) => post.status === "Draft").length,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-black/10 bg-white p-5"
              >
                <p className="text-sm text-[#777B70]">{item.label}</p>
                <p className="mt-3 text-3xl font-semibold">{item.value}</p>
              </div>
            ))}
          </div>

          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {t.error}: {error}
            </div>
          )}

          {showForm && (
            <div className="mb-8 rounded-2xl border border-black/10 bg-white p-6 md:p-8">
              <h2 className="mb-6 text-xl font-semibold">
                {editingId ? t.edit : t.new}
              </h2>

              <div className="grid gap-8">
                <section className="grid gap-5 rounded-2xl border border-[#8DAA22]/30 bg-[#FAFAF8] p-5">
                  <h3 className="text-lg font-semibold">{t.english}</h3>

                  {field(t.titleLabel + " *", "title", "Enter article title")}
                  {field(t.slug + " *", "slug", "article-url")}
                  {field(t.excerpt, "excerpt", "Short article summary...", true)}
                  {field(t.category, "category", "Technology, SEO, AI")}

                  <div className="rounded-xl border border-black/10 bg-white p-5">
                    <h4 className="mb-1 font-semibold">{t.seo}</h4>
                    <p className="mb-4 text-xs text-[#777B70]">{t.seoHelp}</p>
                    {field(t.seoTitle, "seo_title", "Search result title", false, 60)}
                    {field(t.seoDescription, "seo_description", "Search result description", true, 160)}
                  </div>

                  <div className="text-sm font-medium">
                    {t.content} *
                    <div className="mt-2">
                      <BlogEditor
                        content={form.content}
                        onChange={(html) => updateField("content", html)}
                        direction="ltr"
                        language="en"
                      />
                    </div>
                  </div>
                </section>

                <section
                  dir="rtl"
                  className="grid gap-5 rounded-2xl border border-[#8DAA22]/30 bg-[#FAFAF8] p-5"
                >
                  <h3 className="text-lg font-semibold">{t.arabic}</h3>

                  {field("عنوان المقال *", "title_ar", "اكتبي عنوان المقال")}
                  {field("رابط المقال *", "slug_ar", "رابط-المقال")}
                  {field("وصف مختصر", "excerpt_ar", "اكتبي وصفًا مختصرًا...", true)}
                  {field("التصنيف", "category_ar", "تقنية، ذكاء اصطناعي، SEO")}

                  <div className="rounded-xl border border-black/10 bg-white p-5">
                    <h4 className="mb-1 font-semibold">{t.seo}</h4>
                    <p className="mb-4 text-xs text-[#777B70]">{t.seoHelp}</p>
                    {field("عنوان SEO", "seo_title_ar", "عنوان نتيجة البحث", false, 60)}
                    {field("وصف SEO", "seo_description_ar", "وصف نتيجة البحث", true, 160)}
                  </div>

                  <div className="text-sm font-medium">
                    محتوى المقال *
                    <div className="mt-2">
                      <BlogEditor
                        content={form.content_ar}
                        onChange={(html) => updateField("content_ar", html)}
                        direction="rtl"
                        language="ar"
                      />
                    </div>
                  </div>
                </section>

                <section className="grid gap-4 rounded-2xl border border-black/10 p-5">
                  <h3 className="font-semibold">{t.cover}</h3>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="block w-full rounded-xl border border-black/15 p-3 text-sm"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadCover(file);
                      e.target.value = "";
                    }}
                  />

                  {form.cover_image && (
                    <img
                      src={form.cover_image}
                      alt={form.cover_image_alt || ""}
                      className="max-h-48 rounded-xl object-cover"
                    />
                  )}

                  {field(t.coverAlt + " (English)", "cover_image_alt", "Describe the cover image...")}
                  {field("النص البديل لصورة الغلاف (عربي)", "cover_image_alt_ar", "اكتبي وصف الصورة باللغة العربية")}
                </section>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  disabled={saving}
                  onClick={() => void savePost("Draft")}
                  className="rounded-full border border-black/15 px-5 py-3 text-sm disabled:opacity-50"
                >
                  {t.draft}
                </button>

                <button
                  disabled={saving}
                  onClick={() => void savePost("Published")}
                  className="rounded-full bg-[#20221F] px-5 py-3 text-sm text-white disabled:opacity-50"
                >
                  {saving ? t.saving : t.publish}
                </button>

                <button
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                  }}
                  className="rounded-full px-5 py-3 text-sm text-[#777B70]"
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="border-b border-black/10 p-5">
              <h2 className="font-semibold">{t.all}</h2>
            </div>

            {loading ? (
              <p className="p-8 text-center text-sm text-[#777B70]">
                {t.loading}
              </p>
            ) : posts.length === 0 ? (
              <p className="p-10 text-center text-sm text-[#777B70]">
                {t.empty}
              </p>
            ) : (
              <div className="divide-y divide-black/10">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold">
                        {isArabic && post.title_ar ? post.title_ar : post.title}
                      </h3>

                      <p className="mt-1 text-xs text-[#777B70]">
                        {post.category || "Uncategorized"} · {post.slug}
                      </p>

                      <p className="mt-1 text-xs text-[#777B70]">
                        {post.title_ar ? t.arabicReady : t.arabicMissing}
                      </p>

                      <span
                        className={`mt-3 inline-block rounded-full px-3 py-1 text-xs ${
                          post.status === "Published"
                            ? "bg-[#EEF4DF] text-[#526B18]"
                            : "bg-[#F0F0EC] text-[#686B63]"
                        }`}
                      >
                        {post.status}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => editPost(post)}
                        className="rounded-full border border-black/15 px-4 py-2 text-xs"
                      >
                        {isArabic ? "تعديل" : "Edit"}
                      </button>

                      <button
                        onClick={() => void deletePost(post.id)}
                        className="rounded-full border border-red-200 px-4 py-2 text-xs text-red-600"
                      >
                        {isArabic ? "حذف" : "Delete"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </AdminGuard>
  );
}

