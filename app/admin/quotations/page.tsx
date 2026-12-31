
"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Language = "en" | "ar";

type Quotation = {
  id: string;
  company: string;
  email: string;
  market: "eg" | "sa";
  currency: string;
  selected_packages: {
    category?: string;
    package?: string;
    billing?: string;
    price?: [number, number | null];
  }[];
  project_estimate: string | null;
  monthly_estimate: string | null;
  project_details: string | null;
  status: string;
  created_at: string;
};

const translations = {
  en: {
    title: "Quotation Requests",
    subtitle: "Review and manage customer requests.",
    refresh: "Refresh Requests",
    pending: "Pending",
    reviewing: "Reviewing",
    approved: "Approved",
    rejected: "Rejected",
    loading: "Loading quotation requests...",
    empty: "No quotation requests yet.",
    error: "Unable to load quotation requests.",
    status: "Request Status",
    market: "Market",
    project: "Project Estimate",
    monthly: "Monthly Estimate",
    packages: "Selected Packages",
    details: "Project Details",
    egypt: "Egypt",
    saudi: "Saudi Arabia",
    monthlyLabel: "Monthly",
    custom: "Custom",
    language: "العربية",
    updateError: "Unable to update request status.",
    updateSuccess: "Status updated successfully.",
  },
  ar: {
    title: "طلبات عروض الأسعار",
    subtitle: "مراجعة وإدارة طلبات العملاء.",
    refresh: "تحديث الطلبات",
    pending: "قيد الانتظار",
    reviewing: "قيد المراجعة",
    approved: "تمت الموافقة",
    rejected: "مرفوض",
    loading: "جاري تحميل طلبات عروض الأسعار...",
    empty: "لا توجد طلبات عروض أسعار حتى الآن.",
    error: "تعذر تحميل طلبات عروض الأسعار.",
    status: "حالة الطلب",
    market: "السوق",
    project: "تقدير تكلفة المشروع",
    monthly: "التكلفة الشهرية",
    packages: "الباقات المختارة",
    details: "تفاصيل المشروع",
    egypt: "مصر",
    saudi: "السعودية",
    monthlyLabel: "شهري",
    custom: "حسب المتطلبات",
    language: "English",
    updateError: "تعذر تحديث حالة الطلب.",
    updateSuccess: "تم تحديث حالة الطلب بنجاح.",
  },
};

const statusValues = ["pending", "reviewing", "approved", "rejected"];

export default function QuotationsPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [requests, setRequests] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const t = translations[language];
  const isArabic = language === "ar";

  async function loadRequests() {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("quotation_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setRequests((data || []) as Quotation[]);
    setLoading(false);
  }

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from("quotation_requests")
      .update({ status })
      .eq("id", id);

    if (error) {
      alert(t.updateError);
      return;
    }

    setRequests((current) =>
      current.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );

    alert(t.updateSuccess);
  }

  useEffect(() => {
    loadRequests();
  }, []);

  function statusLabel(status: string) {
    return t[status as keyof typeof t] || status;
  }

  return (
    <AdminGuard>
      <main
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
        className="min-h-screen bg-[#F7F7F2] p-6 md:p-10 text-[#20221F]"
      >
        <div className="mx-auto max-w-6xl">

          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#829D24]">
                MAETHOR / ADMIN
              </p>
              <h1 className="mt-3 text-3xl font-semibold">
                {t.title}
              </h1>
              <p className="mt-2 text-sm text-[#777]">
                {t.subtitle}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() =>
                  setLanguage(language === "en" ? "ar" : "en")
                }
                className="rounded-lg border border-[#20221F] px-4 py-3 text-sm font-semibold"
              >
                {t.language}
              </button>

              <button
                onClick={loadRequests}
                className="rounded-lg bg-[#20221F] px-5 py-3 text-sm text-white"
              >
                {t.refresh}
              </button>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {statusValues.map((status) => (
              <div
                key={status}
                className="rounded-xl border border-[#e8e8e2] bg-white p-5"
              >
                <p className="text-sm text-[#777]">
                  {statusLabel(status)}
                </p>
                <p className="mt-2 text-2xl font-semibold">
                  {requests.filter((r) => r.status === status).length}
                </p>
              </div>
            ))}
          </div>

          {loading && (
            <p className="py-10 text-center text-[#777]">
              {t.loading}
            </p>
          )}

          {error && (
            <div className="rounded-xl bg-red-50 p-5 text-red-700">
              {t.error} {error}
            </div>
          )}

          {!loading && !error && requests.length === 0 && (
            <div className="rounded-xl border border-[#e8e8e2] bg-white p-10 text-center">
              {t.empty}
            </div>
          )}

          <div className="space-y-5">
            {requests.map((request) => (
              <article
                key={request.id}
                className="rounded-xl border border-[#e8e8e2] bg-white p-6"
              >
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">
                      {request.company}
                    </h2>

                    <a
                      href={`mailto:${request.email}`}
                      className="mt-1 block text-sm text-[#829D24]"
                    >
                      {request.email}
                    </a>

                    <p className="mt-2 text-xs text-[#888]">
                      {new Date(request.created_at).toLocaleString(
                        language === "ar" ? "ar-EG" : "en-US"
                      )}
                    </p>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-[#777]">
                      {t.status}
                    </label>

                    <select
                      value={request.status}
                      onChange={(e) =>
                        updateStatus(request.id, e.target.value)
                      }
                      className="rounded-lg border border-[#ddd] bg-white px-4 py-2 text-sm"
                    >
                      {statusValues.map((status) => (
                        <option key={status} value={status}>
                          {statusLabel(status)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg bg-[#F7F7F2] p-4">
                    <p className="text-xs text-[#777]">{t.market}</p>
                    <p className="mt-1 font-semibold">
                      {request.market === "eg" ? t.egypt : t.saudi}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F7F7F2] p-4">
                    <p className="text-xs text-[#777]">{t.project}</p>
                    <p className="mt-1 font-semibold">
                      {request.project_estimate || "—"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#F7F7F2] p-4">
                    <p className="text-xs text-[#777]">{t.monthly}</p>
                    <p className="mt-1 font-semibold">
                      {request.monthly_estimate || "—"}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="mb-3 font-semibold">{t.packages}</h3>

                  <div className="space-y-2">
                    {(request.selected_packages || []).map((item, index) => (
                      <div
                        key={index}
                        className="flex flex-wrap justify-between gap-2 border-b border-[#eee] pb-2 text-sm"
                      >
                        <span>
                          {item.category}: {item.package}
                          {item.billing === "monthly"
                            ? ` (${t.monthlyLabel})`
                            : ""}
                        </span>

                        <span className="text-[#777]">
                          {Array.isArray(item.price)
                            ? `${item.price[0].toLocaleString()} – ${
                                item.price[1] === null
                                  ? t.custom
                                  : item.price[1].toLocaleString()
                              } ${request.currency}`
                            : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {request.project_details && (
                  <div className="mt-6 rounded-lg bg-[#F7F7F2] p-4">
                    <h3 className="mb-2 text-sm font-semibold">
                      {t.details}
                    </h3>
                    <p className="whitespace-pre-wrap text-sm text-[#666]">
                      {request.project_details}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </main>
    </AdminGuard>
  );
}
