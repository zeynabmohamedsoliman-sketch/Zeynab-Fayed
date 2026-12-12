import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default async function EmployeePortal() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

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
  const allowed = isAdmin ||
    ["employee", "department_manager"].includes(profile.role);

  if (!allowed) {
    const destinations: Record<string, string> = {
      finance: "/finance",
      client: "/client",
    };
    redirect(destinations[profile.role] || "/workspace/login");
  }

  return (
    <main className="min-h-screen bg-[#F7F7F2] px-6 py-12 text-[#20221F]">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold tracking-[0.2em] text-[#8DAA22]">MAETHOR OS</p>
        <h1 className="mt-3 text-4xl font-bold">Employee Portal</h1>
        <p className="mt-3 text-gray-600">
          Your workspace for assigned projects, tasks and team updates.
        </p>
        <section className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">My Tasks</h2>
            <p className="mt-2 text-sm text-gray-600">
              Your assigned work and task progress will appear here.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">My Projects</h2>
            <p className="mt-2 text-sm text-gray-600">
              Projects assigned to you will appear here.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">Team Updates</h2>
            <p className="mt-2 text-sm text-gray-600">
              Internal announcements and project updates.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-semibold">My Account</h2>
            <p className="mt-2 break-all text-sm text-gray-600">{user.email}</p>
            <p className="mt-1 text-sm text-gray-500">Role: {profile.role}</p>
          </div>
        </section>
        {isAdmin && (
          <Link className="mt-8 inline-block font-semibold underline" href="/admin">
            Open Admin Dashboard
          </Link>
        )}
      </div>
    </main>
  );
}
