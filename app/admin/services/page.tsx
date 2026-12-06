"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type FAQ = { question: string; answer: string };

type Service = {
  id: string;
  number: string;
  title: string;
  slug: string;
  description: string;
  outcome: string | null;
  headline: string | null;
  intro: string | null;
  problems: string[];
  solutions: string[];
  benefits: string[];
  process: string[];
  faqs: FAQ[];
  seo_title: string | null;
  seo_description: string | null;
  title_ar: string | null;
  description_ar: string | null;
  outcome_ar: string | null;
  headline_ar: string | null;
  intro_ar: string | null;
  problems_ar: string[] | null;
  solutions_ar: string[] | null;
  benefits_ar: string[] | null;
  process_ar: string[] | null;
  faqs_ar: FAQ[] | null;
  seo_title_ar: string | null;
  seo_description_ar: string | null;
  sort_order: number;
  is_active: boolean;
};

type FormData = {
  number: string;
  title: string;
  slug: string;
  description: string;
  outcome: string;
  headline: string;
  intro: string;
  problems: string;
  solutions: string;
  benefits: string;
  process: string;
  faqs: string;
  seo_title: string;
  seo_description: string;
  title_ar: string;
  description_ar: string;
  outcome_ar: string;
  headline_ar: string;
  intro_ar: string;
  problems_ar: string;
  solutions_ar: string;
  benefits_ar: string;
  process_ar: string;
  faqs_ar: string;
  seo_title_ar: string;
  seo_description_ar: string;
  sort_order: number;
  is_active: boolean;
};

const emptyForm: FormData = {
  number: "", title: "", slug: "", description: "", outcome: "",
  headline: "", intro: "", problems: "", solutions: "", benefits: "",
  process: "", faqs: "", seo_title: "", seo_description: "",
  title_ar: "", description_ar: "", outcome_ar: "", headline_ar: "", intro_ar: "",
  problems_ar: "", solutions_ar: "", benefits_ar: "", process_ar: "", faqs_ar: "",
  seo_title_ar: "", seo_description_ar: "",
  sort_order: 0, is_active: true,
};

const inputClass = "mt-2 w-full rounded-lg border border-[#DADBD3] bg-white p-3 text-sm";
const labelClass = "block text-sm font-medium";

function slugify(value: string) {
  return value.toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function lines(value: string) {
  return value.split("\n").map((x) => x.trim()).filter(Boolean);
}

function faqLines(value: string): FAQ[] {
  return value.split("\n").map((line) => {
    const [question, ...answer] = line.split("||");
    return { question: question.trim(), answer: answer.join("||").trim() };
  }).filter((x) => x.question && x.answer);
}

function faqText(items: FAQ[] | null | undefined) {
  return (items || []).map((x) => `${x.question} || ${x.answer}`).join("\n");
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function loadServices() {
    setLoading(true);
    const { data, error } = await supabase.from("services").select("*")
      .order("sort_order", { ascending: true });
    if (error) setMessage("Could not load services: " + error.message);
    else {
      setServices((data || []) as Service[]);
      setMessage("");
    }
    setLoading(false);
  }

  useEffect(() => { loadServices(); }, []);

  function startNew() {
    setForm({ ...emptyForm, sort_order: services.length + 1 });
    setEditingId(null);
    setShowForm(true);
    setMessage("");
  }

  function startEdit(s: Service) {
    setForm({
      number: s.number || "", title: s.title || "", slug: s.slug || "",
      description: s.description || "", outcome: s.outcome || "",
      headline: s.headline || "", intro: s.intro || "",
      problems: (s.problems || []).join("\n"),
      solutions: (s.solutions || []).join("\n"),
      benefits: (s.benefits || []).join("\n"),
      process: (s.process || []).join("\n"),
      faqs: faqText(s.faqs),
      seo_title: s.seo_title || "", seo_description: s.seo_description || "",
      title_ar: s.title_ar || "", description_ar: s.description_ar || "",
      outcome_ar: s.outcome_ar || "", headline_ar: s.headline_ar || "",
      intro_ar: s.intro_ar || "",
      problems_ar: (s.problems_ar || []).join("\n"),
      solutions_ar: (s.solutions_ar || []).join("\n"),
      benefits_ar: (s.benefits_ar || []).join("\n"),
      process_ar: (s.process_ar || []).join("\n"),
      faqs_ar: faqText(s.faqs_ar),
      seo_title_ar: s.seo_title_ar || "", seo_description_ar: s.seo_description_ar || "",
      sort_order: s.sort_order, is_active: s.is_active,
    });
    setEditingId(s.id);
    setShowForm(true);
    setMessage("");
  }

  async function saveService(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const slug = slugify(form.slug || form.title);
    if (!slug) {
      setMessage("Please enter a valid URL slug.");
      setSaving(false);
      return;
    }

    const payload = {
      number: form.number.trim(),
      title: form.title.trim(),
      slug,
      description: form.description.trim(),
      outcome: form.outcome.trim() || null,
      headline: form.headline.trim() || null,
      intro: form.intro.trim() || null,
      problems: lines(form.problems),
      solutions: lines(form.solutions),
      benefits: lines(form.benefits),
      process: lines(form.process),
      faqs: faqLines(form.faqs),
      seo_title: form.seo_title.trim() || null,
      seo_description: form.seo_description.trim() || null,
      title_ar: form.title_ar.trim() || null,
      description_ar: form.description_ar.trim() || null,
      outcome_ar: form.outcome_ar.trim() || null,
      headline_ar: form.headline_ar.trim() || null,
      intro_ar: form.intro_ar.trim() || null,
      problems_ar: lines(form.problems_ar),
      solutions_ar: lines(form.solutions_ar),
      benefits_ar: lines(form.benefits_ar),
      process_ar: lines(form.process_ar),
      faqs_ar: faqLines(form.faqs_ar),
      seo_title_ar: form.seo_title_ar.trim() || null,
      seo_description_ar: form.seo_description_ar.trim() || null,
      sort_order: form.sort_order,
      is_active: form.is_active,
      updated_at: new Date().toISOString(),
    };

    const result = editingId
      ? await supabase.from("services").update(payload).eq("id", editingId)
      : await supabase.from("services").insert(payload);

    if (result.error) setMessage("Save failed: " + result.error.message);
    else {
      setMessage("Service saved successfully.");
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await loadServices();
    }
    setSaving(false);
  }

  async function toggleService(s: Service) {
    const { error } = await supabase.from("services")
      .update({ is_active: !s.is_active, updated_at: new Date().toISOString() })
      .eq("id", s.id);
    if (error) setMessage("Update failed: " + error.message);
    else await loadServices();
  }

  async function deleteService(s: Service) {
    if (!window.confirm(`Delete "${s.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("services").delete().eq("id", s.id);
    if (error) setMessage("Delete failed: " + error.message);
    else {
      setMessage("Service deleted.");
      await loadServices();
    }
  }

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function textField(key: keyof FormData, label: string, placeholder = "") {
    return (
      <label className={labelClass}>
        {label}
        <input value={String(form[key])}
          onChange={(e) => update(key, e.target.value as never)}
          placeholder={placeholder} className={inputClass} />
      </label>
    );
  }

  function areaField(key: keyof FormData, label: string, hint: string, rows = 4) {
    return (
      <label className={labelClass}>
        {label}
        <textarea rows={rows} value={String(form[key])}
          onChange={(e) => update(key, e.target.value as never)}
          placeholder={hint} className={inputClass} />
        <span className="mt-1 block text-xs font-normal text-[#888B81]">{hint}</span>
      </label>
    );
  }

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F2] px-5 py-8 text-[#20221F] md:px-10">
        <div className="mx-auto max-w-6xl">
          <Link href="/admin" className="text-sm text-[#777B70] hover:text-[#20221F]">
            ← Back to Dashboard
          </Link>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8A8D82]">MAETHOR / Admin</p>
              <h1 className="mt-2 text-3xl font-semibold">Services Manager</h1>
              <p className="mt-2 text-sm text-[#777B70]">Manage service pages and their SEO content.</p>
            </div>
            <button onClick={startNew} className="rounded-lg bg-[#20221F] px-5 py-3 text-sm text-white">
              + Add Service
            </button>
          </div>

          {message && <p className="mt-5 rounded-lg border border-[#D8D9D1] bg-white p-4 text-sm">{message}</p>}

          {showForm && (
            <form onSubmit={saveService} className="mt-7 space-y-8 rounded-xl border border-[#E5E5DE] bg-white p-5 md:p-7">
              <div>
                <h2 className="text-xl font-semibold">{editingId ? "Edit Service" : "Add New Service"}</h2>
                <p className="mt-1 text-sm text-[#777B70]">All fields below are saved to Supabase.</p>
              </div>

              <section className="space-y-4">
                <h3 className="border-b pb-2 font-semibold">Basic Information</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className={labelClass}>Number
                    <input required value={form.number} onChange={(e) => update("number", e.target.value)} className={inputClass} placeholder="01" />
                  </label>
                  <label className={labelClass}>Display Order
                    <input type="number" value={form.sort_order} onChange={(e) => update("sort_order", Number(e.target.value))} className={inputClass} />
                  </label>
                </div>
                {textField("title", "Service Title")}
                {textField("slug", "URL Slug", "ai-automation")}
                <p className="text-xs text-[#777B70]">Page URL: /services/{slugify(form.slug || form.title)}</p>
                {areaField("description", "Short Description", "Used in service listings and search previews.")}
                {textField("headline", "Main Headline")}
                {areaField("intro", "Introduction", "Detailed introduction displayed on the service page.", 5)}
                {areaField("outcome", "Short Outcome", "Optional short result shown in the services overview.", 3)}
              </section>

              <section className="space-y-4">
                <h3 className="border-b pb-2 font-semibold">Service Page Content</h3>
                {areaField("problems", "Problems We Solve", "Write one item per line.", 5)}
                {areaField("solutions", "Our Solutions", "Write one item per line.", 5)}
                {areaField("benefits", "Benefits / Outcomes", "Write one item per line.", 5)}
                {areaField("process", "Our Process", "Write one step per line.", 5)}
                {areaField("faqs", "Frequently Asked Questions", "One FAQ per line: Question || Answer", 7)}
              </section>

              <section className="space-y-4">
                <h3 className="border-b pb-2 font-semibold">SEO Settings</h3>
                {textField("seo_title", "SEO Title")}
                {areaField("seo_description", "Meta Description", "Write a unique search description for this service.", 3)}
              </section>

                            <section dir="rtl" className="space-y-4 rounded-xl border border-[#DADBD3] bg-[#F7F7F2] p-5">
                <h3 className="border-b pb-2 font-semibold">المحتوى العربي</h3>
                {textField("title_ar", "عنوان الخدمة بالعربية")}
                {areaField("description_ar", "الوصف المختصر بالعربية", "وصف الخدمة بالعربية.", 3)}
                {textField("headline_ar", "العنوان الرئيسي بالعربية")}
                {areaField("intro_ar", "المقدمة بالعربية", "مقدمة تفصيلية عن الخدمة.", 5)}
                {areaField("outcome_ar", "النتيجة المختصرة بالعربية", "النتيجة التي يحصل عليها العميل.", 3)}
                {areaField("problems_ar", "المشكلات التي نعالجها", "كل مشكلة في سطر.", 5)}
                {areaField("solutions_ar", "حلولنا", "كل حل في سطر.", 5)}
                {areaField("benefits_ar", "الفوائد والنتائج", "كل فائدة في سطر.", 5)}
                {areaField("process_ar", "مراحل العمل", "كل خطوة في سطر.", 5)}
                {areaField("faqs_ar", "الأسئلة الشائعة", "السؤال || الإجابة، سؤال واحد في كل سطر.", 7)}
                {textField("seo_title_ar", "عنوان SEO بالعربية")}
                {areaField("seo_description_ar", "وصف SEO بالعربية", "وصف فريد لمحركات البحث.", 3)}
              </section>

<label className="flex items-center gap-3 text-sm">
                <input type="checkbox" checked={form.is_active} onChange={(e) => update("is_active", e.target.checked)} />
                Visible on website
              </label>

              <div className="flex flex-wrap gap-3">
                <button disabled={saving} type="submit" className="rounded-lg bg-[#20221F] px-5 py-3 text-sm text-white disabled:opacity-50">
                  {saving ? "Saving..." : "Save Service"}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="rounded-lg border border-[#DADBD3] px-5 py-3 text-sm">
                  Cancel
                </button>
              </div>
            </form>
          )}

          <section className="mt-7 space-y-3">
            {loading ? <p className="py-10 text-center text-sm text-[#777B70]">Loading services...</p>
              : services.length === 0 ? <p className="rounded-xl bg-white p-8 text-center text-sm text-[#777B70]">No services found.</p>
              : services.map((s) => (
                <article key={s.id} className="flex flex-col justify-between gap-5 rounded-xl border border-[#E5E5DE] bg-white p-5 md:flex-row md:items-center">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs text-[#8A8D82]">{s.number}</span>
                      <h2 className="font-semibold">{s.title}</h2>
                      <span className={`rounded-full px-3 py-1 text-xs ${s.is_active ? "bg-[#EDF2E2] text-[#53652B]" : "bg-[#EEEEEA] text-[#777B70]"}`}>
                        {s.is_active ? "Active" : "Hidden"}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#777B70]">/services/{s.slug}</p>
                    <p className="mt-2 max-w-2xl text-sm text-[#777B70]">{s.description}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button onClick={() => startEdit(s)} className="rounded-lg border border-[#DADBD3] px-4 py-2 text-sm">Edit</button>
                    <button onClick={() => toggleService(s)} className="rounded-lg border border-[#DADBD3] px-4 py-2 text-sm">{s.is_active ? "Hide" : "Activate"}</button>
                    <button onClick={() => deleteService(s)} className="rounded-lg border border-red-200 px-4 py-2 text-sm text-red-600">Delete</button>
                  </div>
                </article>
              ))}
          </section>
        </div>
      </main>
    </AdminGuard>
  );
}
