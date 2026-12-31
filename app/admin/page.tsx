
"use client";

import { useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type Language = "en" | "ar";

type Activity = {
  id: string | number;
  name: string;
  status: string;
  created_at: string;
  type: "lead" | "quotation";
};

const translations = {
  en: {
    workspace: "Workspace",
    admin: "MAETHOR Admin",
    business: "Your business workspace",
    overview: "Overview",
    leads: "Leads & Contacts",
    clients: "Clients",
    projects: "Projects",
    users: "Users",
    blog: "Blog Manager",
    services: "Services & Packages",
    pricing: "Pricing",
    quotations: "Quotation Requests",
    analytics: "Analytics",
    settings: "Settings",
    dashboard: "Dashboard Overview",
    website: "View Website ↗",
    logout: "Log out",
    welcome: "Welcome to MAETHOR.",
    subtitle: "Manage your website, content, inquiries and business activity from one place.",
    totalLeads: "Total Leads",
    leadsNote: "Incoming customer inquiries",
    published: "Published Articles",
    publishedNote: "Articles published on your website",
    activeServices: "Active Services",
    servicesNote: "Currently available services",
    quotationsTotal: "Quotation Requests",
    quotationsNote: "Total customer quotation requests",
    pending: "Pending Quotations",
    pendingNote: "Requests waiting for review",
    quick: "Quick Actions",
    quickNote: "Shortcuts to manage your business.",
    manageBlog: "Manage Blog ↗",
    viewLeads: "View Leads ↗",
    viewQuotations: "View Quotations ↗",
    recent: "Recent Activity",
    recentNote: "Your latest customer inquiries and quotation requests.",
    empty: "No recent activity yet.",
    loading: "Loading dashboard data...",
    error: "Some dashboard data could not be loaded.",
    refresh: "Refresh",
    language: "العربية",
    lead: "New lead",
    quotation: "Quotation request",
    status: "Status",
  },
  ar: {
    workspace: "مساحة العمل",
    admin: "إدارة MAETHOR",
    business: "مساحة إدارة أعمالك",
    overview: "الرئيسية",
    leads: "العملاء المحتملون",
    clients: "العملاء",
    projects: "المشروعات",
    users: "المستخدمون",
    blog: "إدارة المقالات",
    services: "الخدمات والباقات",
    pricing: "الأسعار",
    quotations: "طلبات عروض الأسعار",
    analytics: "التحليلات",
    settings: "الإعدادات",
    dashboard: "لوحة التحكم",
    website: "عرض الموقع ↗",
    logout: "تسجيل الخروج",
    welcome: "مرحبًا بك في MAETHOR.",
    subtitle: "أديري موقعك ومحتواك وطلبات العملاء ونشاط شركتك من مكان واحد.",
    totalLeads: "إجمالي العملاء المحتملين",
    leadsNote: "طلبات واستفسارات العملاء",
    published: "المقالات المنشورة",
    publishedNote: "المقالات المنشورة على الموقع",
    activeServices: "الخدمات النشطة",
    servicesNote: "الخدمات المتاحة حاليًا",
    quotationsTotal: "طلبات عروض الأسعار",
    quotationsNote: "إجمالي طلبات عروض الأسعار",
    pending: "طلبات قيد الانتظار",
    pendingNote: "طلبات تحتاج إلى المراجعة",
    quick: "إجراءات سريعة",
    quickNote: "روابط سريعة لإدارة أعمالك.",
    manageBlog: "إدارة المقالات ↗",
    viewLeads: "عرض العملاء المحتملين ↗",
    viewQuotations: "عرض طلبات الأسعار ↗",
    recent: "أحدث الأنشطة",
    recentNote: "أحدث استفسارات العملاء وطلبات عروض الأسعار.",
    empty: "لا توجد أنشطة حديثة حتى الآن.",
    loading: "جاري تحميل بيانات لوحة التحكم...",
    error: "تعذر تحميل بعض بيانات لوحة التحكم.",
    refresh: "تحديث",
    language: "English",
    lead: "عميل محتمل جديد",
    quotation: "طلب عرض سعر",
    status: "الحالة",
  },
};

const menu = [
  { key: "overview", href: "/admin", icon: "▦" },
  { key: "leads", href: "/admin/leads", icon: "♧" },
  { key: "clients", href: "/admin/clients", icon: "◉" },
  { key: "projects", href: "/admin/projects", icon: "▣" },
  { key: "users", href: "/admin/users", icon: "◈" },
  { key: "blog", href: "/admin/blog", icon: "▤" },
  { key: "services", href: "/admin/packages", icon: "◇" },
  { key: "pricing", href: "/admin/pricing", icon: "＄" },
  { key: "quotations", href: "/admin/quotations", icon: "▧" },
  { key: "analytics", href: "/admin/analytics", icon: "↗" },
  { key: "settings", href: "/admin/settings", icon: "⚙" },
] as const;

export default function AdminPage() {
  const router = useRouter();

  const [language, setLanguage] = useState<Language>("en");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [counts, setCounts] = useState({
    leads: 0,
    published: 0,
    services: 0,
    quotations: 0,
    pending: 0,
  });

  const [activities, setActivities] = useState<Activity[]>([]);

  const t = translations[language];
  const isArabic = language === "ar";

  async function loadDashboard() {
    setLoading(true);
    setError(false);

    const [
      leadsResult,
      publishedResult,
      servicesResult,
      quotationsResult,
      pendingResult,
      recentLeadsResult,
      recentQuotationsResult,
    ] = await Promise.all([
      supabase.from("leads").select("*", { count: "exact", head: true }),

      supabase
        .from("blog_posts")
        .select("*", { count: "exact", head: true })
        .eq("status", "Published"),

      supabase
        .from("services")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),

      supabase
        .from("quotation_requests")
        .select("*", { count: "exact", head: true }),

      supabase
        .from("quotation_requests")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending"),

      supabase
        .from("leads")
        .select("id, name, status, created_at")
        .order("created_at", { ascending: false })
        .limit(5),

      supabase
        .from("quotation_requests")
        .select("id, company, status, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

    const results = [
      leadsResult,
      publishedResult,
      servicesResult,
      quotationsResult,
      pendingResult,
      recentLeadsResult,
      recentQuotationsResult,
    ];

    if (results.some((result) => result.error)) {
      console.error(
        "Dashboard loading error:",
        results.filter((result) => result.error)
      );
      setError(true);
    }

    setCounts({
      leads: leadsResult.count ?? 0,
      published: publishedResult.count ?? 0,
      services: servicesResult.count ?? 0,
      quotations: quotationsResult.count ?? 0,
      pending: pendingResult.count ?? 0,
    });

    const recentLeads: Activity[] = (recentLeadsResult.data || []).map(
      (item) => ({
        id: item.id,
        name: item.name,
        status: item.status,
        created_at: item.created_at,
        type: "lead",
      })
    );

    const recentQuotations: Activity[] = (
      recentQuotationsResult.data || []
    ).map((item) => ({
      id: item.id,
      name: item.company,
      status: item.status,
      created_at: item.created_at,
      type: "quotation",
    }));

    const combined = [...recentLeads, ...recentQuotations]
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() -
          new Date(a.created_at).getTime()
      )
      .slice(0, 6);

    setActivities(combined);
    setLoading(false);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = [
    {
      label: t.totalLeads,
      value: counts.leads,
      note: t.leadsNote,
      href: "/admin/leads",
    },
    {
      label: t.published,
      value: counts.published,
      note: t.publishedNote,
      href: "/admin/blog",
    },
    {
      label: t.activeServices,
      value: counts.services,
      note: t.servicesNote,
      href: "/admin/services",
    },
    {
      label: t.quotationsTotal,
      value: counts.quotations,
      note: t.quotationsNote,
      href: "/admin/quotations",
    },
    {
      label: t.pending,
      value: counts.pending,
      note: t.pendingNote,
      href: "/admin/quotations",
    },
  ];

  return (
    <AdminGuard>
      <main
        dir={isArabic ? "rtl" : "ltr"}
        lang={language}
        className="min-h-screen bg-[#F7F7F2] text-[#20221F]"
      >
        <div className="flex min-h-screen">

          <aside
            className={`hidden w-64 shrink-0 bg-white p-6 md:flex md:flex-col ${
              isArabic ? "border-l" : "border-r"
            } border-[#20221F]/10`}
          >
            <a href="/" className="mb-12 text-2xl font-bold tracking-tight">
              MAETHOR<span className="text-[#B6D83C]">.</span>
            </a>

            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#888B82]">
              {t.workspace}
            </p>

            <nav className="flex flex-col gap-2">
              {menu.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    item.key === "overview"
                      ? "bg-[#20221F] text-white"
                      : "text-[#686B63] hover:bg-[#F2F2EC]"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {t[item.key]}
                </a>
              ))}
            </nav>

            <div className="mt-auto rounded-2xl bg-[#F7F7F2] p-4">
              <p className="text-sm font-semibold">{t.admin}</p>
              <p className="mt-1 text-xs text-[#777B70]">{t.business}</p>
            </div>
          </aside>

          <section className="min-w-0 flex-1">

            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#20221F]/10 bg-white px-6 py-5 md:px-10">
              <div>
                <p className="text-xs text-[#777B70]">MAETHOR / Admin</p>
                <h1 className="mt-1 text-xl font-semibold">
                  {t.dashboard}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() =>
                    setLanguage(language === "en" ? "ar" : "en")
                  }
                  className="rounded-full border border-[#20221F]/15 px-4 py-2 text-sm"
                >
                  {t.language}
                </button>

                <a
                  href="/"
                  className="rounded-full border border-[#20221F]/15 px-4 py-2 text-sm transition hover:bg-[#F7F7F2]"
                >
                  {t.website}
                </a>

                <button
                  onClick={handleLogout}
                  className="rounded-full bg-[#20221F] px-4 py-2 text-sm text-white"
                >
                  {t.logout}
                </button>
              </div>
            </header>

            <div className="p-6 md:p-10">

              <div className="mb-9">
                <p className="text-sm text-[#777B70]">
                  {t.subtitle}
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {t.welcome}
                </h2>
              </div>

              <div className="mb-5 flex items-center justify-between gap-3">
                {error && (
                  <p className="text-sm text-red-600">{t.error}</p>
                )}

                <button
                  onClick={loadDashboard}
                  disabled={loading}
                  className="rounded-full border border-[#20221F]/15 bg-white px-4 py-2 text-sm disabled:opacity-50"
                >
                  {loading ? t.loading : t.refresh}
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat) => (
                  <a
                    key={stat.label}
                    href={stat.href}
                    className="rounded-2xl border border-[#20221F]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-sm"
                  >
                    <p className="text-sm text-[#777B70]">
                      {stat.label}
                    </p>

                    <p className="mt-5 text-3xl font-semibold tabular-nums">
                      {loading ? "—" : stat.value.toLocaleString(
                        isArabic ? "ar-EG" : "en-US"
                      )}
                    </p>

                    <p className="mt-2 text-xs text-[#92958D]">
                      {stat.note}
                    </p>
                  </a>
                ))}
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-2">

                <div className="rounded-2xl border border-[#20221F]/10 bg-white p-6">
                  <h3 className="font-semibold">{t.quick}</h3>

                  <p className="mt-1 text-sm text-[#777B70]">
                    {t.quickNote}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="/admin/blog"
                      className="rounded-full bg-[#20221F] px-5 py-3 text-sm text-white"
                    >
                      {t.manageBlog}
                    </a>

                    <a
                      href="/admin/leads"
                      className="rounded-full border border-[#20221F]/15 px-5 py-3 text-sm"
                    >
                      {t.viewLeads}
                    </a>

                    <a
                      href="/admin/quotations"
                      className="rounded-full border border-[#20221F]/15 px-5 py-3 text-sm"
                    >
                      {t.viewQuotations}
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#20221F]/10 bg-white p-6">
                  <h3 className="font-semibold">{t.recent}</h3>

                  <p className="mt-1 text-sm text-[#777B70]">
                    {t.recentNote}
                  </p>

                  {loading ? (
                    <p className="mt-6 rounded-xl bg-[#F7F7F2] p-4 text-sm text-[#777B70]">
                      {t.loading}
                    </p>
                  ) : activities.length === 0 ? (
                    <div className="mt-6 rounded-xl bg-[#F7F7F2] p-4 text-sm text-[#777B70]">
                      {t.empty}
                    </div>
                  ) : (
                    <div className="mt-5 space-y-3">
                      {activities.map((activity) => (
                        <div
                          key={`${activity.type}-${activity.id}`}
                          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#20221F]/10 pb-3 last:border-0"
                        >
                          <div>
                            <p className="text-sm font-semibold">
                              {activity.name}
                            </p>

                            <p className="mt-1 text-xs text-[#777B70]">
                              {activity.type === "lead"
                                ? t.lead
                                : t.quotation}
                            </p>
                          </div>

                          <div className="text-end">
                            <p className="text-xs font-medium text-[#829D24]">
                              {activity.status}
                            </p>

                            <p className="mt-1 text-xs text-[#92958D]">
                              {new Date(
                                activity.created_at
                              ).toLocaleDateString(
                                isArabic ? "ar-EG" : "en-US"
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          </section>
        </div>
      </main>
    </AdminGuard>
  );
}
