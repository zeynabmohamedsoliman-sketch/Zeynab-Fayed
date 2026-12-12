"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import AdminGuard from "@/components/AdminGuard";
import ProjectFilesManager from "@/components/ProjectFilesManager";

const supabase = createClient();

type Item = Record<string, any>;

const inputClass =
  "w-full rounded-xl border border-[#E4E5DD] bg-white px-3 py-3 text-sm outline-none focus:border-[#8DAA22]";

const buttonClass =
  "rounded-full bg-[#20221F] px-5 py-3 text-sm font-medium text-white hover:bg-[#8DAA22] disabled:opacity-50";

function ProjectsContent() {
  const [clients, setClients] = useState<Item[]>([]);
  const [employees, setEmployees] = useState<Item[]>([]);
  const [projects, setProjects] = useState<Item[]>([]);
  const [selected, setSelected] = useState<Item | null>(null);
  const [members, setMembers] = useState<Item[]>([]);
  const [milestones, setMilestones] = useState<Item[]>([]);
  const [tasks, setTasks] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState("overview");

  const [projectForm, setProjectForm] = useState({
    project_name: "",
    client_id: "",
    service_type: "",
    description: "",
    priority: "normal",
    status: "planning",
    due_date: "",
  });

  const [memberForm, setMemberForm] = useState({
    user_id: "",
    member_type: "employee",
  });

  const [milestoneForm, setMilestoneForm] = useState({
    title: "",
    description: "",
    visibility: "client",
    due_date: "",
  });

  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    assigned_to: "",
    milestone_id: "",
    priority: "normal",
    visibility: "internal",
    due_date: "",
  });

  const loadBase = useCallback(async () => {
    setLoading(true);
    setError("");

    const [clientsRes, employeesRes, projectsRes] = await Promise.all([
      supabase.from("clients").select("*").order("created_at", { ascending: false }),
      supabase
        .from("profiles")
        .select("id, full_name, role, account_status")
        .in("role", ["employee", "department_manager"])
        .eq("account_status", "active")
        .order("full_name"),
      supabase.from("projects").select("*").order("created_at", { ascending: false }),
    ]);

    const firstError =
      clientsRes.error || employeesRes.error || projectsRes.error;

    if (firstError) setError(firstError.message);

    setClients(clientsRes.data ?? []);
    setEmployees(employeesRes.data ?? []);
    setProjects(projectsRes.data ?? []);

    setLoading(false);
  }, []);

  const loadProjectDetails = useCallback(async (projectId: string) => {
    const [membersRes, milestonesRes, tasksRes] = await Promise.all([
      supabase
        .from("project_members")
        .select("*")
        .eq("project_id", projectId),
      supabase
        .from("project_milestones")
        .select("*")
        .eq("project_id", projectId)
        .order("sort_order"),
      supabase
        .from("tasks")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false }),
    ]);

    const firstError =
      membersRes.error || milestonesRes.error || tasksRes.error;

    if (firstError) setError(firstError.message);

    setMembers(membersRes.data ?? []);
    setMilestones(milestonesRes.data ?? []);
    setTasks(tasksRes.data ?? []);
  }, []);

  useEffect(() => {
    loadBase();
  }, [loadBase]);

  useEffect(() => {
    if (selected?.id) loadProjectDetails(selected.id);
  }, [selected?.id, loadProjectDetails]);

  function notify(message: string) {
    setNotice(message);
    setTimeout(() => setNotice(""), 3500);
  }

  async function createProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { data, error: insertError } = await supabase
      .from("projects")
      .insert({
        project_name: projectForm.project_name.trim(),
        client_id: projectForm.client_id,
        service_type: projectForm.service_type || null,
        description: projectForm.description || null,
        priority: projectForm.priority,
        status: projectForm.status,
        due_date: projectForm.due_date || null,
        completion_percentage: 0,
        created_by: user?.id,
      })
      .select()
      .single();

    setSaving(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setProjects((current) => [data, ...current]);
    setSelected(data);
    setProjectForm({
      project_name: "",
      client_id: "",
      service_type: "",
      description: "",
      priority: "normal",
      status: "planning",
      due_date: "",
    });
    setTab("overview");
    notify("Project created successfully.");
  }

  async function updateProject(field: string, value: string) {
    if (!selected) return;

    setError("");

    const { data, error: updateError } = await supabase
      .from("projects")
      .update({ [field]: value || null })
      .eq("id", selected.id)
      .select()
      .single();

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSelected(data);
    setProjects((current) =>
      current.map((project) => project.id === data.id ? data : project)
    );
    notify("Project updated.");
  }

  async function addMember(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || !memberForm.user_id) return;

    setSaving(true);
    setError("");

    const existing = members.find(
      (member) => member.user_id === memberForm.user_id
    );

    if (existing) {
      setError("This employee is already assigned to the project.");
      setSaving(false);
      return;
    }

    const { error: insertError } = await supabase
      .from("project_members")
      .insert({
        project_id: selected.id,
        user_id: memberForm.user_id,
        member_type: memberForm.member_type,
      });

    setSaving(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setMemberForm({ user_id: "", member_type: "employee" });
    await loadProjectDetails(selected.id);
    notify("Team member assigned.");
  }

  async function removeMember(memberId: string) {
    if (!selected || !window.confirm("Remove this member from the project?")) return;

    const { error: deleteError } = await supabase
      .from("project_members")
      .delete()
      .eq("id", memberId);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    await loadProjectDetails(selected.id);
    notify("Team member removed.");
  }

  async function addMilestone(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;

    setSaving(true);
    setError("");

    const { error: insertError } = await supabase
      .from("project_milestones")
      .insert({
        project_id: selected.id,
        title: milestoneForm.title.trim(),
        description: milestoneForm.description || null,
        visibility: milestoneForm.visibility,
        due_date: milestoneForm.due_date || null,
        status: "pending",
        sort_order: milestones.length + 1,
      });

    setSaving(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setMilestoneForm({
      title: "",
      description: "",
      visibility: "client",
      due_date: "",
    });

    await loadProjectDetails(selected.id);
    notify("Milestone added.");
  }

  async function changeMilestoneStatus(id: string, status: string) {
    if (!selected) return;

    const { error: updateError } = await supabase
      .from("project_milestones")
      .update({
        status,
        completed_at: status === "completed" ? new Date().toISOString() : null,
      })
      .eq("id", id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    await loadProjectDetails(selected.id);
  }

  async function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;

    setSaving(true);
    setError("");

    const { error: insertError } = await supabase.from("tasks").insert({
      project_id: selected.id,
      milestone_id: taskForm.milestone_id || null,
      title: taskForm.title.trim(),
      description: taskForm.description || null,
      assigned_to: taskForm.assigned_to || null,
      priority: taskForm.priority,
      visibility: taskForm.visibility,
      due_date: taskForm.due_date || null,
      status: "todo",
    });

    setSaving(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setTaskForm({
      title: "",
      description: "",
      assigned_to: "",
      milestone_id: "",
      priority: "normal",
      visibility: "internal",
      due_date: "",
    });

    await loadProjectDetails(selected.id);
    notify("Task created.");
  }

  async function updateTaskStatus(id: string, status: string) {
    if (!selected) return;

    const { error: updateError } = await supabase
      .from("tasks")
      .update({
        status,
        completed_at: status === "completed" ? new Date().toISOString() : null,
      })
      .eq("id", id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    await loadProjectDetails(selected.id);
  }

  async function deleteTask(id: string) {
    if (!selected || !window.confirm("Delete this task?")) return;

    const { error: deleteError } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id);

    if (deleteError) {
      setError(deleteError.message);
      return;
    }

    await loadProjectDetails(selected.id);
    notify("Task deleted.");
  }

  const clientName = (clientId: string) =>
    clients.find((client) => client.id === clientId)?.company ||
    clients.find((client) => client.id === clientId)?.name ||
    "Unknown client";

  const employeeName = (userId: string) =>
    employees.find((employee) => employee.id === userId)?.full_name ||
    "Employee";

  const completedTasks = tasks.filter((task) => task.status === "completed").length;
  const progress = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : Number(selected?.completion_percentage ?? 0);

  return (
    <main className="min-h-screen bg-[#F7F7F2] px-4 py-8 text-[#20221F] md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8DAA22]">
              MAETHOR OS
            </p>
            <h1 className="mt-2 text-3xl font-semibold">Project Management</h1>
            <p className="mt-2 text-sm text-[#686B64]">
              Manage clients, teams, milestones and project tasks.
            </p>
          </div>
          <a href="/admin" className="text-sm underline underline-offset-4">
            Back to Admin
          </a>
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {notice && (
          <div className="mt-6 rounded-xl border border-[#DCE6B9] bg-[#F0F5DF] p-4 text-sm text-[#52651B]">
            {notice}
          </div>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-5">
            <div className="rounded-2xl border border-[#E4E5DD] bg-white p-5">
              <h2 className="font-semibold">Create a project</h2>

              <form onSubmit={createProject} className="mt-4 space-y-3">
                <input
                  className={inputClass}
                  placeholder="Project name"
                  required
                  value={projectForm.project_name}
                  onChange={(e) => setProjectForm({ ...projectForm, project_name: e.target.value })}
                />

                <select
                  className={inputClass}
                  required
                  value={projectForm.client_id}
                  onChange={(e) => setProjectForm({ ...projectForm, client_id: e.target.value })}
                >
                  <option value="">Select client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.company || client.name}
                    </option>
                  ))}
                </select>

                <input
                  className={inputClass}
                  placeholder="Service type"
                  value={projectForm.service_type}
                  onChange={(e) => setProjectForm({ ...projectForm, service_type: e.target.value })}
                />

                <textarea
                  className={inputClass}
                  rows={3}
                  placeholder="Project description"
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                />

                <select
                  className={inputClass}
                  value={projectForm.priority}
                  onChange={(e) => setProjectForm({ ...projectForm, priority: e.target.value })}
                >
                  <option value="low">Low priority</option>
                  <option value="normal">Normal priority</option>
                  <option value="high">High priority</option>
                  <option value="urgent">Urgent</option>
                </select>

                <select
                  className={inputClass}
                  value={projectForm.status}
                  onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value })}
                >
                  <option value="planning">Planning</option>
                  <option value="pending">Pending</option>
                  <option value="in_progress">In progress</option>
                  <option value="on_hold">On hold</option>
                  <option value="review">Review</option>
                </select>

                <label className="block text-xs text-[#686B64]">
                  Due date
                  <input
                    type="date"
                    className={`${inputClass} mt-1`}
                    value={projectForm.due_date}
                    onChange={(e) => setProjectForm({ ...projectForm, due_date: e.target.value })}
                  />
                </label>

                <button className={`${buttonClass} w-full`} disabled={saving || !clients.length}>
                  {saving ? "Creating..." : "Create project"}
                </button>

                {!clients.length && (
                  <p className="text-xs text-amber-700">
                    Add a client in Admin → Clients before creating a project.
                  </p>
                )}
              </form>
            </div>

            <div className="rounded-2xl border border-[#E4E5DD] bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">All projects</h2>
                <span className="text-xs text-[#85877F]">{projects.length}</span>
              </div>

              {loading ? (
                <p className="py-5 text-sm text-[#85877F]">Loading projects...</p>
              ) : projects.length === 0 ? (
                <p className="py-5 text-sm text-[#85877F]">No projects yet.</p>
              ) : (
                <div className="mt-3 space-y-2">
                  {projects.map((project) => (
                    <button
                      key={project.id}
                      onClick={() => {
                        setSelected(project);
                        setTab("overview");
                      }}
                      className={`w-full rounded-xl border p-3 text-left ${
                        selected?.id === project.id
                          ? "border-[#8DAA22] bg-[#F5F7EC]"
                          : "border-[#EEEEEA] hover:border-[#C9D49F]"
                      }`}
                    >
                      <p className="text-sm font-medium">{project.project_name}</p>
                      <p className="mt-1 text-xs text-[#85877F]">
                        {clientName(project.client_id)}
                      </p>
                      <p className="mt-2 text-xs capitalize text-[#8DAA22]">
                        {project.status.replaceAll("_", " ")}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </aside>

          <section className="min-w-0">
            {!selected ? (
              <div className="flex min-h-96 items-center justify-center rounded-2xl border border-dashed border-[#D8DAD0] bg-white p-8 text-center">
                <div>
                  <h2 className="text-xl font-semibold">Select a project</h2>
                  <p className="mt-2 text-sm text-[#85877F]">
                    Choose a project or create a new one to manage its details.
                  </p>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E4E5DD] bg-white p-5 md:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#8DAA22]">
                      {clientName(selected.client_id)}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold">
                      {selected.project_name}
                    </h2>
                    <p className="mt-1 text-xs text-[#85877F]">
                      {selected.project_code || selected.id}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F1F3E8] px-3 py-2 text-xs capitalize text-[#657A1D]">
                    {selected.status.replaceAll("_", " ")}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#686B64]">Task completion</span>
                    <strong>{progress}%</strong>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ECEDE6]">
                    <div
                      className="h-full rounded-full bg-[#8DAA22]"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-b border-[#EEEEEA] pb-4">
                  {[
                    ["overview", "Overview"],
                    ["team", `Team (${members.length})`],
                    ["milestones", `Milestones (${milestones.length})`],
                    ["tasks", `Tasks (${tasks.length})`],
              ["files", "Project Files"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setTab(key)}
                      className={`rounded-full px-4 py-2 text-sm ${
                        tab === key
                          ? "bg-[#20221F] text-white"
                          : "bg-[#F3F4EE] text-[#686B64]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {tab === "files" && selected?.id && (
            <ProjectFilesManager projectId={selected.id} />
          )}

          {tab === "overview" && (
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <label className="text-sm font-medium">
                      Project name
                      <input
                        className={`${inputClass} mt-2`}
                        value={selected.project_name}
                        onChange={(e) => setSelected({ ...selected, project_name: e.target.value })}
                        onBlur={(e) => updateProject("project_name", e.target.value)}
                      />
                    </label>

                    <label className="text-sm font-medium">
                      Status
                      <select
                        className={`${inputClass} mt-2`}
                        value={selected.status}
                        onChange={(e) => updateProject("status", e.target.value)}
                      >
                        {["pending", "planning", "in_progress", "on_hold", "review", "completed", "cancelled"].map((status) => (
                          <option key={status} value={status}>{status.replaceAll("_", " ")}</option>
                        ))}
                      </select>
                    </label>

                    <label className="text-sm font-medium">
                      Priority
                      <select
                        className={`${inputClass} mt-2`}
                        value={selected.priority}
                        onChange={(e) => updateProject("priority", e.target.value)}
                      >
                        {["low", "normal", "high", "urgent"].map((priority) => (
                          <option key={priority} value={priority}>{priority}</option>
                        ))}
                      </select>
                    </label>

                    <label className="text-sm font-medium">
                      Due date
                      <input
                        type="date"
                        className={`${inputClass} mt-2`}
                        value={selected.due_date || ""}
                        onChange={(e) => updateProject("due_date", e.target.value)}
                      />
                    </label>

                    <label className="text-sm font-medium md:col-span-2">
                      Description
                      <textarea
                        rows={4}
                        className={`${inputClass} mt-2`}
                        value={selected.description || ""}
                        onChange={(e) => setSelected({ ...selected, description: e.target.value })}
                        onBlur={(e) => updateProject("description", e.target.value)}
                      />
                    </label>
                  </div>
                )}

                {tab === "team" && (
                  <div className="mt-6 space-y-6">
                    <form onSubmit={addMember} className="grid gap-3 md:grid-cols-[1fr_160px_auto]">
                      <select
                        className={inputClass}
                        required
                        value={memberForm.user_id}
                        onChange={(e) => setMemberForm({ ...memberForm, user_id: e.target.value })}
                      >
                        <option value="">Choose an employee</option>
                        {employees.map((employee) => (
                          <option key={employee.id} value={employee.id}>
                            {employee.full_name || employee.id} · {employee.role}
                          </option>
                        ))}
                      </select>

                      <select
                        className={inputClass}
                        value={memberForm.member_type}
                        onChange={(e) => setMemberForm({ ...memberForm, member_type: e.target.value })}
                      >
                        <option value="employee">Employee</option>
                        <option value="manager">Manager</option>
                      </select>

                      <button className={buttonClass} disabled={saving}>Assign</button>
                    </form>

                    {members.length === 0 ? (
                      <p className="text-sm text-[#85877F]">No team members assigned.</p>
                    ) : members.map((member) => (
                      <div key={member.id} className="flex items-center justify-between gap-3 rounded-xl border border-[#EEEEEA] p-4">
                        <div>
                          <p className="text-sm font-medium">{employeeName(member.user_id)}</p>
                          <p className="mt-1 text-xs capitalize text-[#85877F]">{member.member_type}</p>
                        </div>
                        <button
                          onClick={() => removeMember(member.id)}
                          className="text-xs text-red-600 underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))}

                    {employees.length === 0 && (
                      <p className="text-xs text-amber-700">
                        No active employee accounts found. Create and activate employee profiles first.
                      </p>
                    )}
                  </div>
                )}

                {tab === "milestones" && (
                  <div className="mt-6 space-y-5">
                    <form onSubmit={addMilestone} className="grid gap-3 md:grid-cols-2">
                      <input
                        className={inputClass}
                        placeholder="Milestone title"
                        required
                        value={milestoneForm.title}
                        onChange={(e) => setMilestoneForm({ ...milestoneForm, title: e.target.value })}
                      />
                      <input
                        type="date"
                        className={inputClass}
                        value={milestoneForm.due_date}
                        onChange={(e) => setMilestoneForm({ ...milestoneForm, due_date: e.target.value })}
                      />
                      <input
                        className={inputClass}
                        placeholder="Description"
                        value={milestoneForm.description}
                        onChange={(e) => setMilestoneForm({ ...milestoneForm, description: e.target.value })}
                      />
                      <select
                        className={inputClass}
                        value={milestoneForm.visibility}
                        onChange={(e) => setMilestoneForm({ ...milestoneForm, visibility: e.target.value })}
                      >
                        <option value="client">Visible to client</option>
                        <option value="internal">Internal only</option>
                      </select>
                      <button className={`${buttonClass} md:col-span-2`} disabled={saving}>
                        Add milestone
                      </button>
                    </form>

                    {milestones.map((milestone) => (
                      <div key={milestone.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#EEEEEA] p-4">
                        <div>
                          <p className="font-medium">{milestone.title}</p>
                          <p className="mt-1 text-xs text-[#85877F]">
                            {milestone.due_date || "No due date"} · {milestone.visibility}
                          </p>
                        </div>
                        <select
                          className="rounded-lg border border-[#E4E5DD] p-2 text-xs"
                          value={milestone.status}
                          onChange={(e) => changeMilestoneStatus(milestone.id, e.target.value)}
                        >
                          {["pending", "in_progress", "completed", "blocked"].map((status) => (
                            <option key={status} value={status}>{status.replaceAll("_", " ")}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}

                {tab === "tasks" && (
                  <div className="mt-6 space-y-5">
                    <form onSubmit={addTask} className="grid gap-3 md:grid-cols-2">
                      <input
                        className={inputClass}
                        placeholder="Task title"
                        required
                        value={taskForm.title}
                        onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                      />

                      <select
                        className={inputClass}
                        value={taskForm.assigned_to}
                        onChange={(e) => setTaskForm({ ...taskForm, assigned_to: e.target.value })}
                      >
                        <option value="">Unassigned</option>
                        {employees.map((employee) => (
                          <option key={employee.id} value={employee.id}>
                            {employee.full_name || employee.id}
                          </option>
                        ))}
                      </select>

                      <select
                        className={inputClass}
                        value={taskForm.milestone_id}
                        onChange={(e) => setTaskForm({ ...taskForm, milestone_id: e.target.value })}
                      >
                        <option value="">No milestone</option>
                        {milestones.map((milestone) => (
                          <option key={milestone.id} value={milestone.id}>{milestone.title}</option>
                        ))}
                      </select>

                      <select
                        className={inputClass}
                        value={taskForm.priority}
                        onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                      >
                        {["low", "normal", "high", "urgent"].map((priority) => (
                          <option key={priority} value={priority}>{priority} priority</option>
                        ))}
                      </select>

                      <select
                        className={inputClass}
                        value={taskForm.visibility}
                        onChange={(e) => setTaskForm({ ...taskForm, visibility: e.target.value })}
                      >
                        <option value="internal">Internal only</option>
                        <option value="client">Visible to client</option>
                      </select>

                      <input
                        type="date"
                        className={inputClass}
                        value={taskForm.due_date}
                        onChange={(e) => setTaskForm({ ...taskForm, due_date: e.target.value })}
                      />

                      <textarea
                        rows={2}
                        className={`${inputClass} md:col-span-2`}
                        placeholder="Task description"
                        value={taskForm.description}
                        onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                      />

                      <button className={`${buttonClass} md:col-span-2`} disabled={saving}>
                        Create task
                      </button>
                    </form>

                    <div className="space-y-3">
                      {tasks.length === 0 ? (
                        <p className="text-sm text-[#85877F]">No tasks created yet.</p>
                      ) : tasks.map((task) => (
                        <div key={task.id} className="rounded-xl border border-[#EEEEEA] p-4">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="font-medium">{task.title}</p>
                              <p className="mt-1 text-xs text-[#85877F]">
                                {task.assigned_to ? employeeName(task.assigned_to) : "Unassigned"}
                                {" · "}
                                {task.priority} priority
                                {" · "}
                                {task.due_date || "No due date"}
                              </p>
                              {task.description && (
                                <p className="mt-2 text-sm text-[#686B64]">{task.description}</p>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <select
                                className="rounded-lg border border-[#E4E5DD] p-2 text-xs"
                                value={task.status}
                                onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                              >
                                {["todo", "in_progress", "review", "completed", "blocked"].map((status) => (
                                  <option key={status} value={status}>{status.replaceAll("_", " ")}</option>
                                ))}
                              </select>
                              <button
                                onClick={() => deleteTask(task.id)}
                                className="text-xs text-red-600 underline"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

export default function AdminProjectsPage() {
  return (
    <AdminGuard>
      <ProjectsContent />
    </AdminGuard>
  );
}
