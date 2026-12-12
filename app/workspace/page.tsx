export const instant = false;

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import WorkspaceSignOut from "@/components/WorkspaceSignOut";

function amountLabel(amount: string | number | null, currency: string) {
  if (amount === null || amount === undefined) return "—";
  return `${String(amount)} ${currency}`;
}

function statusLabel(status: string) {
  return status.replaceAll("_", " ");
}

export default async function WorkspacePage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/workspace/login");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("full_name, role, account_status")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F7F2] p-6">
        <div className="max-w-lg rounded-2xl border border-[#E4E5DD] bg-white p-8">
          <h1 className="text-xl font-semibold text-[#20221F]">
            Workspace setup required
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#686B64]">
            Your account profile could not be loaded. Please contact the
            MAETHOR administrator.
          </p>
          <div className="mt-6">
            <WorkspaceSignOut />
          </div>
        </div>
      </main>
    );
  }

  if (profile.account_status !== "active") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F7F2] p-6">
        <div className="max-w-lg rounded-2xl border border-[#E4E5DD] bg-white p-8">
          <h1 className="text-xl font-semibold text-[#20221F]">
            Account unavailable
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#686B64]">
            This account is not currently active. Please contact MAETHOR.
          </p>
          <div className="mt-6">
            <WorkspaceSignOut />
          </div>
        </div>
      </main>
    );
  }

  const [projectsResult, tasksResult, invoicesResult] = await Promise.all([
    supabase
      .from("projects")
      .select("id, project_name, status, completion_percentage, due_date")
      .order("created_at", { ascending: false })
      .limit(8),

    supabase
      .from("tasks")
      .select("id, title, status, priority, due_date")
      .order("created_at", { ascending: false })
      .limit(8),

    supabase
      .from("invoices")
      .select("id, invoice_number, currency_code, total_amount, balance_due, status, due_date")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const projects = projectsResult.data ?? [];
  const tasks = tasksResult.data ?? [];
  const invoices = invoicesResult.data ?? [];

  const roleNames: Record<string, string> = {
    owner: "Owner",
    admin: "Administrator",
    department_manager: "Department Manager",
    employee: "Employee",
    finance: "Finance",
    client: "Client",
  };

  const isAdmin = profile.role === "owner" || profile.role === "admin";

  return (
    <main className="min-h-screen bg-[#F7F7F2] text-[#20221F]">
      <header className="border-b border-[#E4E5DD] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
          <div>
            <Link href="/workspace" className="text-lg font-bold tracking-[0.18em]">
              MAETHOR
            </Link>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#8DAA22]">
              Business workspace
            </p>
          </div>
          <WorkspaceSignOut />
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10">
        <section className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm text-[#8DAA22]">
              {roleNames[profile.role] ?? "Workspace"}
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Welcome, {profile.full_name || user.email}
            </h1>
            <p className="mt-2 text-sm text-[#686B64]">
              Your projects, tasks and financial overview.
            </p>
          </div>

          {isAdmin && (
            <Link
              href="/admin"
              className="rounded-full bg-[#20221F] px-5 py-3 text-sm text-white hover:bg-[#8DAA22]"
            >
              Open existing Admin
            </Link>
          )}
        </section>

        <section className="mt-9 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Projects", value: projects.length },
            { label: "Tasks", value: tasks.length },
            { label: "Invoices", value: invoices.length },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E4E5DD] bg-white p-6"
            >
              <p className="text-sm text-[#686B64]">{item.label}</p>
              <p className="mt-3 text-3xl font-semibold tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-[#85877F]">
                Recently accessible records
              </p>
            </div>
          ))}
        </section>

        <section className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E4E5DD] bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Projects</h2>
              <span className="text-xs text-[#85877F]">Latest 8</span>
            </div>

            <div className="mt-5 divide-y divide-[#EEEEEA]">
              {projects.length === 0 ? (
                <p className="py-6 text-sm text-[#85877F]">
                  No projects are assigned or available yet.
                </p>
              ) : (
                projects.map((project) => (
                  <div key={project.id} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium">{project.project_name}</p>
                      <span className="rounded-full bg-[#F2F3EC] px-3 py-1 text-xs capitalize text-[#686B64]">
                        {statusLabel(project.status)}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-[#85877F]">
                      <span>{project.completion_percentage}% complete</span>
                      <span>Due: {project.due_date || "Not set"}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#ECEDE6]">
                      <div
                        className="h-full rounded-full bg-[#8DAA22]"
                        style={{
                          width: `${Math.max(0, Math.min(100, Number(project.completion_percentage)))}%`,
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E4E5DD] bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">Tasks</h2>
              <span className="text-xs text-[#85877F]">Latest 8</span>
            </div>

            <div className="mt-5 divide-y divide-[#EEEEEA]">
              {tasks.length === 0 ? (
                <p className="py-6 text-sm text-[#85877F]">
                  No tasks are assigned or available yet.
                </p>
              ) : (
                tasks.map((task) => (
                  <div key={task.id} className="flex items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-medium">{task.title}</p>
                      <p className="mt-1 text-xs text-[#85877F]">
                        {task.priority} priority · Due: {task.due_date || "Not set"}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F2F3EC] px-3 py-1 text-xs capitalize text-[#686B64]">
                      {statusLabel(task.status)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#E4E5DD] bg-white p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Invoices</h2>
            <span className="text-xs text-[#85877F]">Latest 8</span>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#EEEEEA] text-xs text-[#85877F]">
                  <th className="py-3 pr-4 font-medium">Invoice</th>
                  <th className="py-3 pr-4 font-medium">Total</th>
                  <th className="py-3 pr-4 font-medium">Balance due</th>
                  <th className="py-3 pr-4 font-medium">Due date</th>
                  <th className="py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-[#85877F]">
                      No invoices are available yet.
                    </td>
                  </tr>
                ) : (
                  invoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-[#F0F0EC] last:border-0">
                      <td className="py-4 pr-4 font-medium">{invoice.invoice_number}</td>
                      <td className="py-4 pr-4">
                        {amountLabel(invoice.total_amount, invoice.currency_code)}
                      </td>
                      <td className="py-4 pr-4">
                        {amountLabel(invoice.balance_due, invoice.currency_code)}
                      </td>
                      <td className="py-4 pr-4">{invoice.due_date || "—"}</td>
                      <td className="py-4 capitalize">{statusLabel(invoice.status)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="mt-10 border-t border-[#E4E5DD] py-6 text-xs text-[#85877F]">
          MAETHOR OS · Secure business workspace
        </footer>
      </div>
    </main>
  );
}
