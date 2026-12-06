"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminGuard from "@/components/AdminGuard";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

const statuses = ["New", "Contacted", "Qualified", "Converted", "Closed"];

type AnalyticsData = {
  totalLeads: number;
  leadsByStatus: Record<string, number>;
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  totalServices: number;
  activeServices: number;
  hiddenServices: number;
};

const initialData: AnalyticsData = {
  totalLeads: 0,
  leadsByStatus: {},
  totalPosts: 0,
  publishedPosts: 0,
  draftPosts: 0,
  totalServices: 0,
  activeServices: 0,
  hiddenServices: 0,
};

export default function AnalyticsPage() {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAnalytics() {
    setLoading(true);
    setError("");

    const [leadsResult, postsResult, servicesResult] = await Promise.all([
      supabase.from("leads").select("status"),
      supabase.from("blog_posts").select("status"),
      supabase.from("services").select("is_active"),
    ]);

    const errors = [
      leadsResult.error,
      postsResult.error,
      servicesResult.error,
    ].filter(Boolean);

    if (errors.length) {
      setError(errors.map((item) => item!.message).join(" | "));
      setLoading(false);
      return;
    }

    const leads = leadsResult.data || [];
    const posts = postsResult.data || [];
    const services = servicesResult.data || [];

    const leadsByStatus: Record<string, number> = {};

    statuses.forEach((status) => {
      leadsByStatus[status] = leads.filter(
        (lead) => lead.status === status
      ).length;
    });

    setData({
      totalLeads: leads.length,
      leadsByStatus,
      totalPosts: posts.length,
      publishedPosts: posts.filter(
        (post) => post.status === "Published"
      ).length,
      draftPosts: posts.filter(
        (post) => post.status === "Draft"
      ).length,
      totalServices: services.length,
      activeServices: services.filter(
        (service) => service.is_active
      ).length,
      hiddenServices: services.filter(
        (service) => !service.is_active
      ).length,
    });

    setLoading(false);
  }

  useEffect(() => {
    loadAnalytics();
  }, []);

  const cardClass =
    "rounded-2xl border border-[#E5E5DE] bg-white p-6";

  function StatCard({
    label,
    value,
    detail,
  }: {
    label: string;
    value: number;
    detail: string;
  }) {
    return (
      <div className={cardClass}>
        <p className="text-sm text-[#777B70]">{label}</p>
        <p className="mt-4 text-4xl font-semibold tracking-tight">
          {loading ? "—" : value}
        </p>
        <p className="mt-2 text-xs text-[#8A8D82]">{detail}</p>
      </div>
    );
  }

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F2] px-5 py-8 text-[#20221F] md:px-10">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/admin"
            className="text-sm text-[#777B70] hover:text-[#20221F]"
          >
            ← Back to Dashboard
          </Link>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#8A8D82]">
                MAETHOR / Admin
              </p>
              <h1 className="mt-2 text-3xl font-semibold">Analytics</h1>
              <p className="mt-2 text-sm text-[#777B70]">
                An overview of your website data and activity.
              </p>
            </div>

            <button
              onClick={loadAnalytics}
              disabled={loading}
              className="rounded-lg bg-[#20221F] px-5 py-3 text-sm text-white disabled:opacity-50"
            >
              {loading ? "Loading..." : "Refresh Data"}
            </button>
          </div>

          {error && (
            <div className="mt-6 rounded-xl border border-red-200 bg-white p-5 text-sm text-red-600">
              Could not load analytics: {error}
            </div>
          )}

          <section className="mt-9">
            <h2 className="mb-4 text-lg font-semibold">Leads Overview</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Total Leads"
                value={data.totalLeads}
                detail="All submitted inquiries"
              />
              <StatCard
                label="New Leads"
                value={data.leadsByStatus.New || 0}
                detail="Waiting for follow-up"
              />
              <StatCard
                label="Qualified Leads"
                value={data.leadsByStatus.Qualified || 0}
                detail="Potential opportunities"
              />
              <StatCard
                label="Converted Leads"
                value={data.leadsByStatus.Converted || 0}
                detail="Successfully converted"
              />
            </div>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-lg font-semibold">Lead Status</h2>
            <div className={`${cardClass} space-y-5`}>
              {statuses.map((status) => {
                const count = data.leadsByStatus[status] || 0;
                const percentage =
                  data.totalLeads > 0
                    ? (count / data.totalLeads) * 100
                    : 0;

                return (
                  <div key={status}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span>{status}</span>
                      <span className="text-[#777B70]">
                        {loading ? "—" : count}
                        {!loading && ` (${Math.round(percentage)}%)`}
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#ECEDE6]">
                      <div
                        className="h-full rounded-full bg-[#8DAA22] transition-all"
                        style={{ width: `${loading ? 0 : percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-lg font-semibold">Blog Performance</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard
                label="Total Articles"
                value={data.totalPosts}
                detail="All blog entries"
              />
              <StatCard
                label="Published"
                value={data.publishedPosts}
                detail="Live articles"
              />
              <StatCard
                label="Drafts"
                value={data.draftPosts}
                detail="Unpublished articles"
              />
            </div>
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-lg font-semibold">Services Overview</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard
                label="Total Services"
                value={data.totalServices}
                detail="All registered services"
              />
              <StatCard
                label="Active Services"
                value={data.activeServices}
                detail="Visible on the website"
              />
              <StatCard
                label="Hidden Services"
                value={data.hiddenServices}
                detail="Not displayed publicly"
              />
            </div>
          </section>

          <p className="mt-10 text-xs text-[#8A8D82]">
            Data is retrieved directly from your Supabase database.
          </p>
        </div>
      </main>
    </AdminGuard>
  );
}
