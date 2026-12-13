"use client";

import { useCallback, useEffect, useState } from "react";
import AdminGuard from "@/components/AdminGuard";

type Profile = {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: string;
  account_status: string;
};

type AuthUser = {
  id: string;
  email?: string;
  created_at?: string;
  last_sign_in_at?: string;
};

type Employee = {
  user_id: string;
  department_id: string | null;
  job_title: string | null;
  employee_code: string | null;
};

type Client = {
  id: string;
  name: string;
  company: string | null;
  email: string | null;
};

type Department = {
  id: string;
  name: string;
  is_active: boolean;
};

type TaskRecord = {
  id: string;
  assigned_to: string | null;
  status: string | null;
};

type ProjectMemberRecord = {
  id: string;
  user_id: string;
  project_id: string;
};

type PerformanceReview = {
  id: string;
  employee_user_id: string;
  reviewer_user_id: string;
  review_period_start: string;
  review_period_end: string;
  work_quality: number;
  productivity: number;
  deadline_commitment: number;
  communication: number;
  teamwork: number;
  strengths: string | null;
  improvement_areas: string | null;
  manager_notes: string | null;
  review_status: "draft" | "published";
  created_at: string;
};

type UserRow = {
  auth: AuthUser;
  profile: Profile;
  employee?: Employee;
  taskCount: number;
  completedTaskCount: number;
  projectCount: number;
};

const roleLabels: Record<string, string> = {
  owner: "Owner",
  admin: "Admin",
  department_manager: "Department Manager",
  employee: "Employee",
  finance: "Finance",
  client: "Client",
};

const inputClass =
  "w-full rounded-xl border border-[#E5E7DF] bg-white px-4 py-3 text-sm text-[#20221F] outline-none transition focus:border-[#8DAA22]";

export default function AdminUsersPage() {
  const [performanceReviews, setPerformanceReviews] = useState<PerformanceReview[]>([]);
  const [reviewEmployee, setReviewEmployee] = useState<UserRow | null>(null);
  const [reviewSaving, setReviewSaving] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");
const [reviewForm, setReviewForm] = useState({
  review_period_start: "",
  review_period_end: "",
  work_quality: 3,
  productivity: 3,
  deadline_commitment: 3,
  communication: 3,
  teamwork: 3,
  strengths: "",
  improvement_areas: "",
  manager_notes: "",
});
  const [users, setUsers] = useState<UserRow[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [temporaryPassword, setTemporaryPassword] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [userPasswords, setUserPasswords] = useState<Record<string, string>>({});
  const [passwordMessages, setPasswordMessages] = useState<Record<string, string>>({});
  const [loadingPasswordId, setLoadingPasswordId] = useState("");

  const [resetRequiredIds, setResetRequiredIds] = useState<Record<string, boolean>>({});

  const toggleUserPassword = async (userId: string) => {
    if (userPasswords[userId]) {
      setUserPasswords((current) => {
        const next = { ...current };
        delete next[userId];
        return next;
      });
      return;
    }

    setLoadingPasswordId(userId);
    setPasswordMessages((current) => ({ ...current, [userId]: "" }));

    try {
      const response = await fetch("/api/admin/users/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId }),
      });

      const result = await response.json();

      if (response.status === 404) {
        setResetRequiredIds((current) => ({ ...current, [userId]: true }));
        setPasswordMessages((current) => ({
          ...current,
          [userId]: result.error || "A password reset is required.",
        }));
        return;
      }

      if (!response.ok) throw new Error(result.error || "Could not retrieve password.");

      setResetRequiredIds((current) => ({ ...current, [userId]: false }));
      setUserPasswords((current) => ({ ...current, [userId]: result.password }));
    } catch (err) {
      setPasswordMessages((current) => ({
        ...current,
        [userId]: err instanceof Error ? err.message : "Could not retrieve password.",
      }));
    } finally {
      setLoadingPasswordId("");
    }
  };

  const resetUserPassword = async (userId: string) => {
    if (!window.confirm("This will change the user's current password. Continue?")) return;

    setLoadingPasswordId(userId);
    setPasswordMessages((current) => ({ ...current, [userId]: "" }));

    try {
      const response = await fetch("/api/admin/users/password/reset", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not reset password.");

      setUserPasswords((current) => ({ ...current, [userId]: result.password }));
      setResetRequiredIds((current) => ({ ...current, [userId]: false }));
    } catch (err) {
      setPasswordMessages((current) => ({
        ...current,
        [userId]: err instanceof Error ? err.message : "Could not reset password.",
      }));
    } finally {
      setLoadingPasswordId("");
    }
  };

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("employee");
  const [departmentId, setDepartmentId] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [employeeCode, setEmployeeCode] = useState("");
  const [clientId, setClientId] = useState("");

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/users", {
        cache: "no-store",
      });
      const result = await response.json();

      if (!response.ok) throw new Error(result.error || "Could not load users.");

      const profiles: Profile[] = result.profiles || [];
      const authUsers: AuthUser[] = result.users || [];
      const employees: Employee[] = result.employees || [];
      const tasks: TaskRecord[] = result.tasks || [];
      const projectMembers: ProjectMemberRecord[] = result.projectMembers || [];

      setUsers(
        profiles.map((profile) => {
          const userTasks = tasks.filter((task) => task.assigned_to === profile.id);
          const userProjects = new Set(
            projectMembers
              .filter((member) => member.user_id === profile.id)
              .map((member) => member.project_id)
          );

          return {
            profile,
            auth: authUsers.find((user) => user.id === profile.id) || {
              id: profile.id,
            },
            employee: employees.find((item) => item.user_id === profile.id),
            taskCount: userTasks.length,
            completedTaskCount: userTasks.filter((task) =>
              ["completed", "done"].includes((task.status || "").toLowerCase())
            ).length,
            projectCount: userProjects.size,
          };
        })
      );

      setClients(result.clients || []);
      setDepartments(result.departments || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  async function createUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    setTemporaryPassword("");

    try {
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          role,
          department_id: departmentId || null,
          job_title: jobTitle,
          employee_code: employeeCode,
          client_id: clientId || null,
        }),
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.error || "Could not create account.");

      setTemporaryPassword(result.temporaryPassword);
      setSuccess("Account created successfully.");
      setFullName("");
      setEmail("");
      setPhone("");
      setJobTitle("");
      setEmployeeCode("");
      setDepartmentId("");
      setClientId("");
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create account.");
    } finally {
      setSaving(false);
    }
  }
async function savePerformanceReview(status: "draft" | "published") {
  if (!reviewEmployee) return;

  if (!reviewForm.review_period_start || !reviewForm.review_period_end) {
    setReviewError("Please select the review period.");
    return;
  }

  if (reviewForm.review_period_end < reviewForm.review_period_start) {
    setReviewError("Review end date must be after start date.");
    return;
  }

  setReviewSaving(true);
  setReviewError("");
  setReviewSuccess("");

  try {
    const response = await fetch("/api/admin/performance-reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employee_user_id: reviewEmployee.profile.id,
        ...reviewForm,
        review_status: status,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Could not save performance review.");
    }

    const reviewsResponse = await fetch(
      "/api/admin/performance-reviews",
      { cache: "no-store" }
    );
    const reviewsResult = await reviewsResponse.json();

    if (!reviewsResponse.ok) {
      throw new Error("Review saved, but the list could not be refreshed.");
    }

    setPerformanceReviews(reviewsResult.reviews || []);
    setReviewEmployee(null);
    setSuccess(
      status === "published"
        ? "Performance review published successfully."
        : "Performance review saved as draft."
    );
  } catch (err) {
    setReviewError(
      err instanceof Error
        ? err.message
        : "Could not save performance review."
    );
  } finally {
    setReviewSaving(false);
  }
}

  async function changeStatus(user: UserRow) {
    const nextStatus =
      user.profile.account_status === "active" ? "suspended" : "active";

    const confirmed = window.confirm(
      nextStatus === "suspended"
        ? `Suspend ${user.profile.full_name || user.auth.email || "this account"}?`
        : `Reactivate ${user.profile.full_name || user.auth.email || "this account"}?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.profile.id,
          account_status: nextStatus,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not update account.");

      setSuccess("Account status updated.");
      await loadUsers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update account.");
    }
  }

  return (
    <AdminGuard>
      <main className="min-h-screen bg-[#F7F7F2] px-5 py-8 text-[#20221F] md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <a
                href="/admin"
                className="mb-3 inline-block text-sm text-[#777B70] hover:text-[#20221F]"
              >
                ← Back to Dashboard
              </a>
              <h1 className="text-3xl font-semibold tracking-tight">
                User Management
              </h1>
              <p className="mt-2 text-sm text-[#777B70]">
                Manage team accounts, client access and account status.
              </p>
            </div>

            <button
              onClick={() => {
                setShowForm(!showForm);
                setError("");
                setSuccess("");
                setTemporaryPassword("");
              }}
              className="rounded-xl bg-[#20221F] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#3A3D35]"
            >
              {showForm ? "Close Form" : "+ Create Account"}
            </button>
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-xl border border-[#DCE6B9] bg-[#F0F5DF] p-4 text-sm text-[#46551D]">
              {success}
            </div>
          )}

          {temporaryPassword && (
            <section className="mb-6 rounded-2xl border border-[#DCE6B9] bg-white p-5">
              <h2 className="font-semibold">Temporary password</h2>
              <p className="mt-1 text-sm text-[#777B70]">
                Copy this password now and share it securely with the new user.
                It will not be displayed again.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <code className="break-all rounded-lg bg-[#F3F4EF] px-4 py-3 text-sm">
                  {temporaryPassword}
                </code>
                <button
                  onClick={() => navigator.clipboard.writeText(temporaryPassword)}
                  className="rounded-lg border border-[#D9DCD2] px-4 py-3 text-sm hover:bg-[#F7F7F2]"
                >
                  Copy Password
                </button>
                <button
                  onClick={() => setTemporaryPassword("")}
                  className="text-sm text-[#777B70] underline"
                >
                  Hide
                </button>
              </div>
            </section>
          )}

          {showForm && (
            <form
              onSubmit={createUser}
              className="mb-8 rounded-2xl border border-[#E7E8E0] bg-white p-5 shadow-sm md:p-7"
            >
              <h2 className="mb-5 text-lg font-semibold">Create a new account</h2>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm font-medium">
                  Full name *
                  <input
                    required
                    maxLength={120}
                    className={`${inputClass} mt-2`}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                  />
                </label>

                <label className="text-sm font-medium">
                  Email *
                  <input
                    required
                    type="email"
                    className={`${inputClass} mt-2`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </label>

                <label className="text-sm font-medium">
                  Phone
                  <input
                    className={`${inputClass} mt-2`}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+20..."
                  />
                </label>

                <label className="text-sm font-medium">
                  Account role *
                  <select
                    className={`${inputClass} mt-2`}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="employee">Employee</option>
                    <option value="department_manager">Department Manager</option>
                    <option value="finance">Finance</option>
                    <option value="client">Client</option>
                  </select>
                </label>

                {(role === "employee" || role === "department_manager") && (
                  <>
                    <label className="text-sm font-medium">
                      Department {role === "department_manager" ? "*" : ""}
                      <select
                        required={role === "department_manager"}
                        className={`${inputClass} mt-2`}
                        value={departmentId}
                        onChange={(e) => setDepartmentId(e.target.value)}
                      >
                        <option value="">Select department</option>
                        {departments
                          .filter((department) => department.is_active)
                          .map((department) => (
                            <option key={department.id} value={department.id}>
                              {department.name}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label className="text-sm font-medium">
                      Job title
                      <input
                        className={`${inputClass} mt-2`}
                        value={jobTitle}
                        onChange={(e) => setJobTitle(e.target.value)}
                        placeholder="e.g. SEO Specialist"
                      />
                    </label>

                    <label className="text-sm font-medium">
                      Employee code
                      <input
                        className={`${inputClass} mt-2`}
                        value={employeeCode}
                        onChange={(e) => setEmployeeCode(e.target.value)}
                        placeholder="Optional"
                      />
                    </label>
                  </>
                )}

                {role === "client" && (
                  <label className="text-sm font-medium md:col-span-2">
                    Link to existing client *
                    <select
                      required
                      className={`${inputClass} mt-2`}
                      value={clientId}
                      onChange={(e) => setClientId(e.target.value)}
                    >
                      <option value="">Select client</option>
                      {clients.map((client) => (
                        <option key={client.id} value={client.id}>
                          {client.name}
                          {client.company ? ` — ${client.company}` : ""}
                          {client.email ? ` (${client.email})` : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  disabled={saving}
                  className="rounded-xl bg-[#20221F] px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
                >
                  {saving ? "Creating..." : "Create Account"}
                </button>
                <p className="text-xs text-[#85887F]">
                  A secure temporary password will be generated automatically.
                </p>
              </div>
            </form>
          )}

          <section className="mb-8 rounded-2xl border border-[#E7E8E0] bg-white p-5 shadow-sm md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">Employee Management</h2>
                <p className="mt-1 text-sm text-[#777B70]">
                  Monitor departments, assignments and employee workload.
                </p>
              </div>
              <span className="rounded-full bg-[#EDF3DF] px-4 py-2 text-sm font-semibold text-[#526B1B]">
                {users.filter((user) =>
                  ["employee", "department_manager"].includes(user.profile.role)
                ).length} team members
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Active Employees",
                  value: users.filter((user) =>
                    ["employee", "department_manager"].includes(user.profile.role) &&
                    user.profile.account_status === "active"
                  ).length,
                },
                {
                  label: "Departments",
                  value: departments.filter((department) => department.is_active).length,
                },
                {
                  label: "Assigned Tasks",
                  value: users.reduce((sum, user) => sum + user.taskCount, 0),
                },
                {
                  label: "Completed Tasks",
                  value: users.reduce((sum, user) => sum + user.completedTaskCount, 0),
                },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-[#F7F7F2] p-4">
                  <p className="text-sm text-[#777B70]">{item.label}</p>
                  <p className="mt-2 text-2xl font-bold">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#F7F7F2] text-xs text-[#777B70]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Employee</th>
                    <th className="px-4 py-3 font-medium">Department</th>
                    <th className="px-4 py-3 font-medium">Employee Code</th>
                    <th className="px-4 py-3 font-medium">Projects</th>
                    <th className="px-4 py-3 font-medium">Tasks</th>
                    <th className="px-4 py-3 font-medium">Completed</th>
                    <th className="px-4 py-3 font-medium">Latest Score</th>
                    <th className="px-4 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEDE7]">
                  {users
                    .filter((user) =>
                      ["employee", "department_manager"].includes(user.profile.role)
                    )
                    .map((user) => {
                      const department = departments.find(
                        (item) => item.id === user.employee?.department_id
                      );
                      const employeeReviews = performanceReviews.filter(
                        (review) => review.employee_user_id === user.profile.id
                      );
                      const latestReview = employeeReviews[0];
                      const latestScore = latestReview
                        ? (
                            latestReview.work_quality +
                            latestReview.productivity +
                            latestReview.deadline_commitment +
                            latestReview.communication +
                            latestReview.teamwork
                          ) / 5
                        : null;

                      return (
                        <tr key={user.profile.id}>
                          <td className="px-4 py-4">
                            <p className="font-medium">
                              {user.profile.full_name || "Unnamed user"}
                            </p>
                            <p className="mt-1 text-xs text-[#85887F]">
                              {user.employee?.job_title || roleLabels[user.profile.role]}
                            </p>
                          </td>
                          <td className="px-4 py-4 text-[#777B70]">
                            {department?.name || "Not assigned"}
                          </td>
                          <td className="px-4 py-4 text-[#777B70]">
                            {user.employee?.employee_code || "—"}
                          </td>
                          <td className="px-4 py-4 font-medium">
                            {user.projectCount}
                          </td>
                          <td className="px-4 py-4 font-medium">
                            {user.taskCount}
                          </td>
                          <td className="px-4 py-4 font-medium text-[#526B1B]">
                            {user.completedTaskCount}
                          </td>
                          <td className="px-4 py-4">
                            {latestScore !== null ? (
                              <span className="font-semibold text-[#526B1B]">
                                {latestScore.toFixed(1)} / 5
                              </span>
                            ) : (
                              <span className="text-[#85887F]">Not rated</span>
                            )}
                            {latestReview && (
                              <p className="mt-1 text-xs text-[#85887F]">
                                {latestReview.review_status === "published" ? "Published" : "Draft"}
                              </p>
                            )}
                          </td>
                          <td className="px-4 py-4">
                            <button
                              type="button"
                              onClick={() => {
                                setReviewError("");
                                setReviewSuccess("");
                                setReviewEmployee(user);
                              }}
                              className="rounded-lg bg-[#20221F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3A3D34]"
                            >
                              Evaluate
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>

              {users.filter((user) =>
                ["employee", "department_manager"].includes(user.profile.role)
              ).length === 0 && (
                <p className="py-8 text-center text-sm text-[#777B70]">
                  No employees have been created yet.
                </p>
              )}
            </div>
          </section>

          {reviewEmployee && (
            <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
              <div
                role="dialog"
                aria-modal="true"
                aria-label="Performance review"
                className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold">Performance Review</h2>
                    <p className="mt-1 text-sm text-[#777B70]">
                      {reviewEmployee.profile.full_name || reviewEmployee.auth.email || "Employee"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReviewEmployee(null)}
                    className="rounded-lg px-3 py-2 text-sm text-[#777B70] hover:bg-[#F7F7F2]"
                  >
                    Close
                  </button>
                </div>

                {reviewError && (
                  <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    {reviewError}
                  </p>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-medium">
                    Review period start
                    <input
                      type="date"
                      required
                      value={reviewForm.review_period_start}
                      onChange={(event) => setReviewForm((form) => ({
                        ...form,
                        review_period_start: event.target.value,
                      }))}
                      className="mt-2 w-full rounded-lg border border-[#E7E8E0] p-3"
                    />
                  </label>
                  <label className="text-sm font-medium">
                    Review period end
                    <input
                      type="date"
                      required
                      value={reviewForm.review_period_end}
                      onChange={(event) => setReviewForm((form) => ({
                        ...form,
                        review_period_end: event.target.value,
                      }))}
                      className="mt-2 w-full rounded-lg border border-[#E7E8E0] p-3"
                    />
                  </label>
                </div>

                <div className="mt-6 space-y-4">
                  {([
                    ["work_quality", "Work Quality"],
                    ["productivity", "Productivity"],
                    ["deadline_commitment", "Deadline Commitment"],
                    ["communication", "Communication"],
                    ["teamwork", "Teamwork"],
                  ] as const).map(([key, label]) => (
                    <label key={key} className="flex items-center justify-between gap-4 text-sm">
                      <span className="font-medium">{label}</span>
                      <select
                        value={reviewForm[key]}
                        onChange={(event) => setReviewForm((form) => ({
                          ...form,
                          [key]: Number(event.target.value),
                        }))}
                        className="w-24 rounded-lg border border-[#E7E8E0] p-2"
                      >
                        {[1, 2, 3, 4, 5].map((score) => (
                          <option key={score} value={score}>{score} / 5</option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-[#F7F7F2] p-4">
                  <p className="text-sm text-[#777B70]">Overall score</p>
                  <p className="mt-1 text-2xl font-bold text-[#526B1B]">
                    {(
                      reviewForm.work_quality +
                      reviewForm.productivity +
                      reviewForm.deadline_commitment +
                      reviewForm.communication +
                      reviewForm.teamwork
                    ) / 5} / 5
                  </p>
                </div>

                <div className="mt-5 space-y-4">
                  {([
                    ["strengths", "Strengths", "What did the employee do well?"],
                    ["improvement_areas", "Areas to Improve", "What should improve?"],
                    ["manager_notes", "Manager Notes", "Additional feedback..."],
                  ] as const).map(([key, label, placeholder]) => (
                    <label key={key} className="block text-sm font-medium">
                      {label}
                      <textarea
                        rows={3}
                        value={reviewForm[key]}
                        onChange={(event) => setReviewForm((form) => ({
                          ...form,
                          [key]: event.target.value,
                        }))}
                        placeholder={placeholder}
                        className="mt-2 w-full rounded-lg border border-[#E7E8E0] p-3 font-normal"
                      />
                    </label>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap justify-end gap-3">
                  <button
                    type="button"
                    disabled={reviewSaving}
                    onClick={() => savePerformanceReview("draft")}
                    className="rounded-lg border border-[#DADDD1] px-4 py-3 text-sm font-semibold disabled:opacity-50"
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    disabled={reviewSaving}
                    onClick={() => savePerformanceReview("published")}
                    className="rounded-lg bg-[#20221F] px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    {reviewSaving ? "Saving..." : "Publish Review"}
                  </button>
                </div>
              </div>
            </div>
          )}

          <section className="overflow-hidden rounded-2xl border border-[#E7E8E0] bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEDE7] px-5 py-4">
              <div>
                <h2 className="font-semibold">All accounts</h2>
                <p className="mt-1 text-xs text-[#85887F]">
                  {users.length} registered profiles
                </p>
              </div>
              <button
                onClick={loadUsers}
                className="rounded-lg border border-[#E5E7DF] px-4 py-2 text-sm hover:bg-[#F7F7F2]"
              >
                Refresh
              </button>
            </div>

            {loading ? (
              <p className="p-8 text-center text-sm text-[#777B70]">
                Loading accounts...
              </p>
            ) : users.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#777B70]">
                No user profiles found.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-[#F7F7F2] text-xs text-[#777B70]">
                    <tr>
                      <th className="px-5 py-4 font-medium">User</th>
                      <th className="px-5 py-4 font-medium">Role</th>
                      <th className="px-5 py-4 font-medium">Created</th>
                      <th className="px-5 py-4 font-medium">Last sign in</th>
                      <th className="px-5 py-4 font-medium">Status</th>
                      <th className="px-5 py-4 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEDE7]">
                    {users.map((user) => (
                      <tr key={user.profile.id}>
                        <td className="px-5 py-4">
                          <p className="font-medium">
                            {user.profile.full_name || "Unnamed user"}
                          </p>
                          <p className="mt-1 text-xs text-[#85887F]">
                            {user.auth.email || "Email unavailable"}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {userPasswords[user.profile.id] ? (
                              <>
                                <code className="rounded bg-[#F3F4EF] px-2 py-1 text-xs">
                                  {userPasswords[user.profile.id]}
                                </code>
                                <button type="button" onClick={() => navigator.clipboard.writeText(userPasswords[user.profile.id])} className="text-xs text-[#526B1B] underline">Copy</button>
                                <button type="button" onClick={() => void toggleUserPassword(user.profile.id)} className="text-xs text-[#777B70] underline">Hide</button>
                              </>
                            ) : (
                              <button type="button" disabled={loadingPasswordId === user.profile.id} onClick={() => void toggleUserPassword(user.profile.id)} className="text-xs font-medium text-[#526B1B] underline disabled:opacity-50">
                                {loadingPasswordId === user.profile.id ? "Loading..." : "Show password"}
                              </button>
                            )}
                          </div>
                          {passwordMessages[user.profile.id] && (
                            <p className="mt-1 text-xs text-red-600">{passwordMessages[user.profile.id]}</p>
                          )}
                          {resetRequiredIds[user.profile.id] && (
                            <button
                              type="button"
                              disabled={loadingPasswordId === user.profile.id}
                              onClick={() => void resetUserPassword(user.profile.id)}
                              className="mt-2 text-xs font-medium text-[#526B1B] underline disabled:opacity-50"
                            >
                              {loadingPasswordId === user.profile.id ? "Generating..." : "Generate New Password"}
                            </button>
                          )}
                          {user.employee?.job_title && (
                            <p className="mt-1 text-xs text-[#85887F]">
                              {user.employee.job_title}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          {roleLabels[user.profile.role] || user.profile.role}
                        </td>
                        <td className="px-5 py-4 text-[#777B70]">
                          {user.auth.created_at
                            ? new Date(user.auth.created_at).toLocaleDateString()
                            : "—"}
                        </td>
                        <td className="px-5 py-4 text-[#777B70]">
                          {user.auth.last_sign_in_at
                            ? new Date(user.auth.last_sign_in_at).toLocaleDateString()
                            : "Never"}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs ${
                              user.profile.account_status === "active"
                                ? "bg-[#EDF3DF] text-[#526B1B]"
                                : "bg-red-50 text-red-700"
                            }`}
                          >
                            {user.profile.account_status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          {user.profile.role === "owner" ? (
                            <span className="text-xs text-[#85887F]">
                              Protected
                            </span>
                          ) : (
                            <button
                              onClick={() => changeStatus(user)}
                              className="text-xs font-medium text-[#687F20] underline underline-offset-4"
                            >
                              {user.profile.account_status === "active"
                                ? "Suspend"
                                : "Reactivate"}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </main>
    </AdminGuard>
  );
}
