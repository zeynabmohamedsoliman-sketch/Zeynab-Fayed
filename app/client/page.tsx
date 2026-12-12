import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ClientPayments from "@/components/ClientPayments";
import ClientSignOut from "@/components/ClientSignOut";
import ClientProjectFiles from "@/components/ClientProjectFiles";

export const instant = false;

type Project = {
  id: string;
  project_name: string;
  service_type: string | null;
  description: string | null;
  status: string;
  completion_percentage: number | null;
  due_date: string | null;
};

type ProjectFile = {
  id: string;
  project_id: string;
  invoice_id: string | null;
  file_name: string;
  description: string | null;
  size_bytes: number | null;
  created_at: string;
};

type Milestone = {
  id: string;
  project_id: string;
  title: string;
  description: string | null;
  status: string;
  due_date: string | null;
  completed_at: string | null;
  sort_order: number;
};

function statusLabel(status: string) {
  return status.replaceAll("_", " ");
}

function dateLabel(value: string | null) {
  if (!value) return "Not set";
  return new Date(`${value.slice(0, 10)}T00:00:00`).toLocaleDateString("en-GB");
}

function progressValue(value: number | null) {
  return Math.min(100, Math.max(0, Number(value ?? 0)));
}

export default async function ClientPortal() {
  await connection();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/workspace/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .maybeSingle();

  if (!profile || profile.account_status !== "active") {
    redirect("/workspace/login");
  }

  const isAdmin = ["owner", "admin"].includes(profile.role);

  if (profile.role !== "client" && !isAdmin) {
    const destinations: Record<string, string> = {
      finance: "/finance",
      employee: "/employee",
      department_manager: "/employee",
    };
    redirect(destinations[profile.role] || "/workspace/login");
  }

  const [invoicesRes, submissionsRes, projectsRes] = await Promise.all([
    supabase
      .from("invoices")
      .select(
        "id, invoice_number, currency_code, total_amount, amount_paid, balance_due, status, due_date"
      )
      .order("created_at", { ascending: false }),

    supabase
      .from("payment_submissions")
      .select(
        "id, invoice_id, amount, currency_code, payment_method, status, rejection_reason, created_at"
      )
      .order("created_at", { ascending: false }),

    supabase
      .from("projects")
      .select(
        "id, project_name, service_type, description, status, completion_percentage, due_date"
      )
      .order("created_at", { ascending: false }),
  ]);

  const projects = (projectsRes.data ?? []) as Project[];
  const projectIds = projects.map((project) => project.id);

const { data: projectFilesData } = projectIds.length
  ? await supabase
      .from("project_files")
      .select("id, project_id, invoice_id, file_name, description, size_bytes, created_at")
      .in("project_id", projectIds)
      .eq("visibility", "client")
      .eq("status", "published")
      .order("created_at", { ascending: false })
  : { data: [] as ProjectFile[] };

const projectFiles = (projectFilesData ?? []) as ProjectFile[];


  let milestones: Milestone[] = [];

  if (projectIds.length > 0) {
    const { data: milestonesData } = await supabase
      .from("project_milestones")
      .select(
        "id, project_id, title, description, status, due_date, completed_at, sort_order"
      )
      .in("project_id", projectIds)
      .eq("visibility", "client")
      .order("sort_order", { ascending: true });

    milestones = (milestonesData ?? []) as Milestone[];
  }

  const milestonesByProject = new Map<string, Milestone[]>();

  for (const milestone of milestones) {
    const current = milestonesByProject.get(milestone.project_id) ?? [];
    current.push(milestone);
    milestonesByProject.set(milestone.project_id, current);
  }

  return (
    <main className="min-h-screen bg-[#F7F7F2] px-6 py-12 text-[#20221F]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#8DAA22]">
          MAETHOR OS
        </p>
        <h1 className="mt-3 text-4xl font-bold">Client Portal</h1>
        <p className="mt-2 text-sm text-gray-600">
          Manage your projects, payments and account.
        </p>

        <ClientPayments
          invoices={invoicesRes.data || []}
          submissions={submissionsRes.data || []}
        />

        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-2xl font-bold">Project Progress</h2>
            <p className="mt-1 text-sm text-gray-600">
              Follow your projects and client-visible milestones.
            </p>
          </div>

          {projects.length === 0 ? (
            <div className="rounded-2xl border border-black/10 bg-white p-7">
              <p className="font-semibold">No projects available yet.</p>
              <p className="mt-2 text-sm text-gray-600">
                Your projects will appear here once they are assigned to your account.
              </p>
            </div>
          ) : (
            <div className="grid gap-5">
              {projects.map((project) => {
                const progress = progressValue(project.completion_percentage);
                const projectMilestones =
                  milestonesByProject.get(project.id) ?? [];

                return (
                  <article
                    key={project.id}
                    className="rounded-2xl border border-black/10 bg-white p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold">
                          {project.project_name}
                        </h3>
                        {project.service_type && (
                          <p className="mt-1 text-sm text-gray-500">
                            {project.service_type}
                          </p>
                        )}
                      </div>
                      <span className="rounded-full bg-[#F0F2E8] px-3 py-1 text-xs font-semibold capitalize">
                        {statusLabel(project.status)}
                      </span>
                    </div>

                    {project.description && (
                      <p className="mt-4 text-sm leading-6 text-gray-600">
                        {project.description}
                      </p>
                    )}

                    <div className="mt-6">
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-semibold">Overall progress</span>
                        <span className="font-bold tabular-nums">
                          {progress}%
                        </span>
                      </div>
                      <div
                        className="h-3 overflow-hidden rounded-full bg-[#E9EBDD]"
                        role="progressbar"
                        aria-valuenow={progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${project.project_name} progress`}
                      >
                        <div
                          className="h-full rounded-full bg-[#8DAA22] transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-600">
                      <p>
                        <span className="font-semibold text-[#20221F]">
                          Due date:
                        </span>{" "}
                        {dateLabel(project.due_date)}
                      </p>
                      <p>
                        <span className="font-semibold text-[#20221F]">
                          Client milestones:
                        </span>{" "}
                        {projectMilestones.length}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-black/10 pt-5">
                      <h4 className="font-semibold">Project milestones</h4>

                      {projectMilestones.length === 0 ? (
                        <p className="mt-3 text-sm text-gray-500">
                          No client-visible milestones have been added yet.
                        </p>
                      ) : (
                        <div className="mt-4 space-y-4">
                          {projectMilestones.map((milestone) => (
                            <div
                              key={milestone.id}
                              className="flex gap-3"
                            >
                              <div className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#8DAA22]" />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="font-medium">
                                    {milestone.title}
                                  </p>
                                  <span className="text-xs capitalize text-gray-500">
                                    {statusLabel(milestone.status)}
                                  </span>
                                </div>
                                {milestone.description && (
                                  <p className="mt-1 text-sm text-gray-600">
                                    {milestone.description}
                                  </p>
                                )}
                                {milestone.due_date && (
                                  <p className="mt-1 text-xs text-gray-500">
                                    Due: {dateLabel(milestone.due_date)}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">Project Files</h2>
      <ClientProjectFiles
        files={projectFiles}
        invoices={invoicesRes.data ?? []}
        projects={projects}
      />
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">Account</h2>
            <p className="mt-2 break-all text-sm text-gray-600">
              {user.email}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Role: {profile.role}
            </p>
          </div>

          <ClientSignOut />
        </section>

        {isAdmin && (
          <Link
            className="mt-8 inline-block font-semibold underline"
            href="/admin"
          >
            Open Admin Dashboard
          </Link>
        )}
      </div>
    </main>
  );
}
