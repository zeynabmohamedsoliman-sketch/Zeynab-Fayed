"use client";

import AdminGuard from "@/components/AdminGuard";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();
const stats = [
  { label: "Total Leads", value: "—", note: "Your incoming inquiries" },
  { label: "Published Articles", value: "—", note: "Your blog content" },
  { label: "Active Services", value: "—", note: "Your service offerings" },
  { label: "Website Visits", value: "—", note: "Connect analytics to view" },
];

const menu = [
  { label: "Overview", href: "/admin", icon: "▦" },
  { label: "Leads & Contacts", href: "/admin/leads", icon: "♧" },
  { label: "Clients", href: "/admin/clients", icon: "◉" },
  { label: "Projects", href: "/admin/projects", icon: "▣" },
  { label: "Users", href: "/admin/users", icon: "◈" },
  { label: "Blog Manager", href: "/admin/blog", icon: "▤" },
  { label: "Services & Packages", href: "/admin/packages", icon: "◇" },
  { label: "Pricing", href: "/admin/pricing", icon: "＄" },
  { label: "Analytics", href: "/admin/analytics", icon: "↗" },
  { label: "Settings", href: "/admin/settings", icon: "⚙" },
];

export default function AdminPage() {
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  return (
  <AdminGuard>
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r border-[#20221F]/10 bg-white p-6 md:flex md:flex-col">
          <a href="/" className="mb-12 text-2xl font-bold tracking-tight">
            MAETHOR<span className="text-[#B6D83C]">.</span>
          </a>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#888B82]">
            Workspace
          </p>

          <nav className="flex flex-col gap-2">
            {menu.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  index === 0
                    ? "bg-[#20221F] text-white"
                    : "text-[#686B63] hover:bg-[#F2F2EC]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-[#F7F7F2] p-4">
            <p className="text-sm font-semibold">MAETHOR Admin</p>
            <p className="mt-1 text-xs text-[#777B70]">Your business workspace</p>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex items-center justify-between border-b border-[#20221F]/10 bg-white px-6 py-5 md:px-10">
            <div>
              <p className="text-xs text-[#777B70]">MAETHOR / Admin</p>
              <h1 className="mt-1 text-xl font-semibold">Dashboard Overview</h1>
            </div>
            <a
              href="/"
              className="rounded-full border border-[#20221F]/15 px-4 py-2 text-sm transition hover:bg-[#F7F7F2]"
            >
              View Website ↗
            </a>
            <button
          onClick={handleLogout}
          className="rounded-full bg-[#20221F] px-4 py-2 text-sm text-white"
        >
          Log out
        </button>
      </header>

          <div className="p-6 md:p-10">
            <div className="mb-9">
              <p className="text-sm text-[#777B70]">Your workspace at a glance</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Welcome to MAETHOR.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#686B63]">
                Manage your website, content, inquiries and business activity from one place.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#20221F]/10 bg-white p-6"
                >
                  <p className="text-sm text-[#777B70]">{stat.label}</p>
                  <p className="mt-5 text-3xl font-semibold">{stat.value}</p>
                  <p className="mt-2 text-xs text-[#92958D]">{stat.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#20221F]/10 bg-white p-6">
                <h3 className="font-semibold">Quick Actions</h3>
                <p className="mt-1 text-sm text-[#777B70]">
                  Shortcuts to manage your business.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="/admin/blog" className="rounded-full bg-[#20221F] px-5 py-3 text-sm text-white">
                    Manage Blog ↗
                  </a>
                  <a href="/admin/leads" className="rounded-full border border-[#20221F]/15 px-5 py-3 text-sm">
                    View Leads ↗
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#20221F]/10 bg-white p-6">
                <h3 className="font-semibold">Recent Activity</h3>
                <p className="mt-1 text-sm text-[#777B70]">
                  Your latest website and business updates will appear here.
                </p>
                <div className="mt-6 rounded-xl bg-[#F7F7F2] p-4 text-sm text-[#777B70]">
                  No activity to display yet.
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
      </AdminGuard>
  );
}
