"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminGuard from "@/components/AdminGuard";
import BlogEditor from "@/components/BlogEditor";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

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
  status: "Draft" | "Published";
  published_at: string | null;
  created_at: string;
};

const emptyForm = {
  title: "",
  slug: "",
  excerpt: "",
  seo_title: "",
  seo_description: "",
  content: "",
  category: "",
  cover_image: "",
  cover_image_alt: "",
  status: "Draft" as "Draft" | "Published",
};

export default function BlogManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadPosts() {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setPosts(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  function updateField(field: string, value: string) {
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
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || "",
      seo_title: post.seo_title || "",
      seo_description: post.seo_description || "",
      content: post.content,
      category: post.category || "",
      cover_image: post.cover_image || "",
      cover_image_alt: post.cover_image_alt || "",
      status: post.status,
    });
    setError("");
    setShowForm(true);
  }

  async function savePost(status: "Draft" | "Published") {
    if (!form.title.trim() || !form.slug.trim() || !form.content.trim()) {
      setError("Please enter a title, slug, and article content.");
      return;
    }

    if (form.cover_image.trim() && !form.cover_image_alt.trim()) {
      setError("Please add Alt Text for the cover image.");
      return;
    }

    if (!form.cover_image.trim() && form.cover_image_alt.trim()) {
      setError("Please upload a cover image.");
      return;
    }

    const imageTags = form.content.match(/<img\b[^>]*>/gi) || [];

    const imagesMissingAlt = imageTags.some((tag) => {
      const altMatch = tag.match(/\balt\s*=\s*(["'])(.*?)\1/i);
      return !altMatch || !altMatch[2].trim();
    });

    if (imagesMissingAlt) {
      setError("Please add Alt Text to every image inside the article.");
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
      : await supabase.from("blog_posts").insert([postData]);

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

  async function deletePost(id: string) {
    if (!window.confirm("Are you sure you want to delete this article?")) {
      return;
    }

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

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 bg-white px-6 py-7 md:px-10">
          <div>
            <Link href="/admin" className="text-sm text-[#777B70]">
              ← Back to Dashboard
            </Link>
            <h1 className="mt-3 text-3xl font-semibold">Blog Manager</h1>
            <p className="mt-2 text-sm text-[#777B70]">
              Create, edit and publish your articles.
            </p>
          </div>

          <button
            onClick={openNewPost}
            className="rounded-full bg-[#20221F] px-6 py-3 text-sm text-white transition hover:bg-[#44463F]"
          >
            + Add New Article
          </button>
        </header>

        <section className="p-6 md:p-10">
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <p className="text-sm text-[#777B70]">All Articles</p>
              <p className="mt-3 text-3xl font-semibold">{posts.length}</p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <p className="text-sm text-[#777B70]">Published</p>
              <p className="mt-3 text-3xl font-semibold">
                {posts.filter((post) => post.status === "Published").length}
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white p-5">
              <p className="text-sm text-[#777B70]">Drafts</p>
              <p className="mt-3 text-3xl font-semibold">
                {posts.filter((post) => post.status === "Draft").length}
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {showForm && (
            <div className="mb-8 rounded-2xl border border-black/10 bg-white p-6 md:p-8">
              <h2 className="mb-6 text-xl font-semibold">
                {editingId ? "Edit Article" : "New Article"}
              </h2>

              <div className="grid gap-5">
                <label className="text-sm font-medium">
                  Article Title *
                  <input
                    value={form.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    className="mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]"
                    placeholder="Enter article title"
                  />
                </label>

                <label className="text-sm font-medium">
                  URL Slug *
                  <input
                    value={form.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                    className="mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]"
                    placeholder="article-url"
                  />
                </label>

                <label className="text-sm font-medium">
                  Short Description
                  <textarea
                    value={form.excerpt}
                    onChange={(e) => updateField("excerpt", e.target.value)}
                    rows={3}
                    className="mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]"
                    placeholder="A short article summary..."
                  />
                </label>

                <div className="rounded-xl border border-[#8DAA22]/30 bg-[#FAFAF8] p-5">
                  <h3 className="font-semibold">Search Engine Optimization (SEO)</h3>
                  <p className="mb-4 mt-1 text-xs text-[#777B70]">
                    Customize how this article appears in search results. Leave blank to use the article title and description.
                  </p>

                  <label className="block text-sm font-medium">
                    SEO Meta Title
                    <input
                      value={form.seo_title}
                      onChange={(e) => updateField("seo_title", e.target.value)}
                      maxLength={60}
                      className="mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]"
                      placeholder="Search result title"
                    />
                    <span className="mt-1 block text-xs text-[#777B70]">
                      {form.seo_title.length}/60 characters
                    </span>
                  </label>

                  <label className="mt-4 block text-sm font-medium">
                    SEO Meta Description
                    <textarea
                      value={form.seo_description}
                      onChange={(e) => updateField("seo_description", e.target.value)}
                      maxLength={160}
                      rows={3}
                      className="mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]"
                      placeholder="Search result description"
                    />
                    <span className="mt-1 block text-xs text-[#777B70]">
                      {form.seo_description.length}/160 characters
                    </span>
                  </label>
                </div>

                <label className="text-sm font-medium">
                  Category
                  <input
                    value={form.category}
                    onChange={(e) => updateField("category", e.target.value)}
                    className="mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]"
                    placeholder="e.g. Technology, SEO, AI"
                  />
                </label>

                <div className="text-sm font-medium">
                  <label className="block">
                    Cover Image *
                    <input
                      type="file"
                      accept="image/*"
                      className="mt-2 block w-full rounded-xl border border-black/15 p-3 font-normal"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        const allowedTypes = [
                          "image/jpeg",
                          "image/png",
                          "image/webp",
                          "image/gif",
                        ];

                        if (!allowedTypes.includes(file.type)) {
                          alert("Only JPEG, PNG, WebP, and GIF images are allowed.");
                          e.target.value = "";
                          return;
                        }

                        if (file.size > 5 * 1024 * 1024) {
                          alert("Image must be smaller than 5 MB.");
                          e.target.value = "";
                          return;
                        }

                        const extension = file.name.split(".").pop() || "jpg";
                        const filePath = `covers/${crypto.randomUUID()}.${extension}`;

                        const { error } = await supabase.storage
                          .from("Image blog")
                          .upload(filePath, file, { upsert: false });

                        if (error) {
                          alert("Upload failed: " + error.message);
                          return;
                        }

                        const { data } = supabase.storage
                          .from("Image blog")
                          .getPublicUrl(filePath);

                        updateField("cover_image", data.publicUrl);
                      }}
                    />
                  </label>

                  {form.cover_image && (
                    <img
                      src={form.cover_image}
                      alt={form.cover_image_alt || ""}
                      className="mt-3 max-h-48 rounded-xl object-cover"
                    />
                  )}

                  <label className="mt-4 block">
                    Cover Image Alt Text *
                    <input
                      value={form.cover_image_alt}
                      onChange={(e) => updateField("cover_image_alt", e.target.value)}
                      required
                      className="mt-2 w-full rounded-xl border border-black/15 p-3 font-normal outline-none focus:border-[#8DAA22]"
                      placeholder="Describe the cover image..."
                    />
                  </label>
                </div>

                <div className="text-sm font-medium">
              <span className="mb-2 block">Article Content *</span>
              <BlogEditor
                content={form.content}
                onChange={(html) => updateField("content", html)}
              />
            </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  disabled={saving}
                  onClick={() => savePost("Draft")}
                  className="rounded-full border border-black/15 px-5 py-3 text-sm disabled:opacity-50"
                >
                  Save Draft
                </button>
                <button
                  disabled={saving}
                  onClick={() => savePost("Published")}
                  className="rounded-full bg-[#20221F] px-5 py-3 text-sm text-white disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Publish Article"}
                </button>
                <button
                  onClick={() => {
                    setShowForm(false);
                    setError("");
                  }}
                  className="rounded-full px-5 py-3 text-sm text-[#777B70]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="border-b border-black/10 p-5">
              <h2 className="font-semibold">All Articles</h2>
            </div>

            {loading ? (
              <p className="p-8 text-center text-sm text-[#777B70]">
                Loading articles...
              </p>
            ) : posts.length === 0 ? (
              <p className="p-10 text-center text-sm text-[#777B70]">
                No articles yet. Create your first article.
              </p>
            ) : (
              <div className="divide-y divide-black/10">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="flex flex-wrap items-center justify-between gap-4 p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold">{post.title}</h3>
                      <p className="mt-1 text-xs text-[#777B70]">
                        {post.category || "Uncategorized"} · {post.slug}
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
                        Edit
                      </button>
                      <button
                        onClick={() => deletePost(post.id)}
                        className="rounded-full border border-red-200 px-4 py-2 text-xs text-red-600"
                      >
                        Delete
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
