import { NextRequest, NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { randomBytes } from "node:crypto";
import { encryptPassword } from "@/lib/server/password-vault";
import { createClient as createSessionClient } from "@/lib/supabase/server";


const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const SECRET_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const adminClient = () =>
  createSupabaseClient(URL, SECRET_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

async function authorize() {
  if (!URL || !ANON_KEY || !SECRET_KEY) {
    return { error: "Supabase server configuration is incomplete.", status: 500 };
  }

  const session = await createSessionClient();
  const { data, error } = await session.auth.getUser();

  if (error || !data.user) {
    return { error: "Authentication required.", status: 401 };
  }

  const { data: profile, error: profileError } = await session
    .from("profiles")
    .select("role, account_status")
    .eq("id", data.user.id)
    .maybeSingle();

  if (
    profileError ||
    !profile ||
    !["owner", "admin"].includes(profile.role) ||
    profile.account_status !== "active"
  ) {
    return { error: "You are not authorized to manage users.", status: 403 };
  }

  return { user: data.user, role: profile.role };
}

export async function GET() {
  try {
    const access = await authorize();

    if ("error" in access) {
      return NextResponse.json(
        { error: access.error },
        { status: access.status }
      );
    }

    const supabase = adminClient();
    const users: Array<{ id: string; email?: string; created_at?: string; last_sign_in_at?: string; user_metadata?: Record<string, unknown> }> = [];

    for (let page = 1; page <= 20; page++) {
      const { data, error } = await supabase.auth.admin.listUsers({
        page,
        perPage: 100,
      });

      if (error) throw error;

      users.push(...data.users);

      if (data.users.length < 100) break;
    }

    const ids = users.map((user) => user.id);

    const [
      profilesResult,
      employeesResult,
      membershipsResult,
      tasksResult,
      projectMembersResult,
      clientsResult,
      departmentsResult,
    ] = await Promise.all([
      ids.length
        ? supabase.from("profiles").select("*").in("id", ids)
        : Promise.resolve({ data: [], error: null }),
      ids.length
        ? supabase.from("employee_profiles").select("*").in("user_id", ids)
        : Promise.resolve({ data: [], error: null }),
      ids.length
        ? supabase.from("client_memberships").select("*").in("user_id", ids)
        : Promise.resolve({ data: [], error: null }),
      ids.length
        ? supabase.from("tasks").select("id, assigned_to, status").in("assigned_to", ids)
        : Promise.resolve({ data: [], error: null }),
      ids.length
        ? supabase.from("project_members").select("id, user_id, project_id").in("user_id", ids)
        : Promise.resolve({ data: [], error: null }),
      supabase.from("clients").select("id, name, company, email"),
      supabase.from("departments").select("id, name, is_active"),
    ]);

    for (const result of [
      profilesResult,
      employeesResult,
      membershipsResult,
      tasksResult,
      projectMembersResult,
      clientsResult,
      departmentsResult,
    ]) {
      if (result.error) throw result.error;
    }

    return NextResponse.json({
      users,
      profiles: profilesResult.data ?? [],
      employees: employeesResult.data ?? [],
      memberships: membershipsResult.data ?? [],
      tasks: tasksResult.data ?? [],
      projectMembers: projectMembersResult.data ?? [],
      clients: clientsResult.data ?? [],
      departments: departmentsResult.data ?? [],
    });
  } catch (error) {
    console.error(
      "Admin users GET error:",
      error instanceof Error
        ? error.stack
        : JSON.stringify(error, Object.getOwnPropertyNames(error))
    );
    return NextResponse.json(
      { error: "Could not load users." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const access = await authorize();

    if ("error" in access) {
      return NextResponse.json(
        { error: access.error },
        { status: access.status }
      );
    }

    const body = await request.json();

    const fullName = String(body.full_name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const role = String(body.role ?? "").trim();
    const departmentId = body.department_id || null;
    const jobTitle = String(body.job_title ?? "").trim();
    const employeeCode = String(body.employee_code ?? "").trim();
    const clientId = body.client_id || null;

    if (!fullName || fullName.length > 120) {
      return NextResponse.json(
        { error: "Enter a valid full name." },
        { status: 400 }
      );
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254
    ) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    const allowedRoles = [
      "employee",
      "department_manager",
      "finance",
      "client",
    ];

    if (!allowedRoles.includes(role)) {
      return NextResponse.json(
        { error: "This role cannot be assigned through this form." },
        { status: 400 }
      );
    }

    if (role === "department_manager" && !departmentId) {
      return NextResponse.json(
        { error: "A department is required for a department manager." },
        { status: 400 }
      );
    }

    if (role === "client" && !clientId) {
      return NextResponse.json(
        { error: "Select the existing client record to link this account to." },
        { status: 400 }
      );
    }

    const supabase = adminClient();

    if (departmentId) {
      const { data: department, error } = await supabase
        .from("departments")
        .select("id, is_active")
        .eq("id", departmentId)
        .maybeSingle();

      if (error || !department || !department.is_active) {
        return NextResponse.json(
          { error: "The selected department is unavailable." },
          { status: 400 }
        );
      }
    }

    if (clientId) {
      const { data: client, error } = await supabase
        .from("clients")
        .select("id")
        .eq("id", clientId)
        .maybeSingle();

      if (error || !client) {
        return NextResponse.json(
          { error: "The selected client record was not found." },
          { status: 400 }
        );
      }
    }

    const temporaryPassword = randomBytes(18).toString("base64url") + "A9!";

    const { data: created, error: createError } =
      await supabase.auth.admin.createUser({
        email,
        password: temporaryPassword,
        email_confirm: true,
        user_metadata: { full_name: fullName },
      });

    if (createError || !created.user) {
      return NextResponse.json(
        { error: createError?.message ?? "Could not create the account." },
        { status: 400 }
      );
    }

    const userId = created.user.id;

    const cleanup = async () => {
      await supabase.auth.admin.deleteUser(userId);
    };

    const { error: credentialError } = await supabase
      .from("admin_user_credentials")
      .insert({
        user_id: userId,
        ...encryptPassword(temporaryPassword),
      });

    if (credentialError) {
      await cleanup();
      throw credentialError;
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .upsert(
        {
          id: userId,
          full_name: fullName,
          phone: phone || null,
          role,
          account_status: "active",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "id" }
      );

    if (profileError) {
      await cleanup();
      throw profileError;
    }

    if (["employee", "department_manager"].includes(role)) {
      const { error } = await supabase.from("employee_profiles").upsert(
        {
          user_id: userId,
          department_id: departmentId,
          job_title: jobTitle || null,
          employee_code: employeeCode || null,
          employment_status: "active",
          joined_at: new Date().toISOString().slice(0, 10),
        },
        { onConflict: "user_id" }
      );

      if (error) {
        await cleanup();
        throw error;
      }
    }

    if (role === "client") {
      const { error } = await supabase.from("client_memberships").insert({
        client_id: clientId,
        user_id: userId,
        membership_role: "client",
      });

      if (error) {
        await cleanup();
        throw error;
      }
    }

    return NextResponse.json(
      {
        success: true,
        user: {
          id: userId,
          email,
          full_name: fullName,
          role,
        },
        temporaryPassword,
        message: "Account created. Save the temporary password now.",
      },
      { status: 201 }
    );
  } catch (error) {
    const info = error && typeof error === "object"
      ? Object.fromEntries(
          Object.getOwnPropertyNames(error).map((key) => [
            key,
            (error as Record<string, unknown>)[key],
          ])
        )
      : { value: String(error) };

    const message =
      typeof info.message === "string"
        ? info.message
        : String(info.value ?? "Unknown account creation error.");

    console.error("Admin users POST error details:", JSON.stringify(info));

    return NextResponse.json(
      {
        error: message,
        code: info.code ?? null,
        details: info.details ?? null,
        hint: info.hint ?? null,
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const access = await authorize();

    if ("error" in access) {
      return NextResponse.json(
        { error: access.error },
        { status: access.status }
      );
    }

    const body = await request.json();
    const userId = String(body.user_id ?? "");
    const accountStatus = String(body.account_status ?? "");

    if (!userId || !["active", "suspended"].includes(accountStatus)) {
      return NextResponse.json(
        { error: "Invalid user or account status." },
        { status: 400 }
      );
    }

    const supabase = adminClient();

    const { data: target, error: targetError } = await supabase
      .from("profiles")
      .select("id, role, account_status")
      .eq("id", userId)
      .maybeSingle();

    if (targetError || !target) {
      return NextResponse.json(
        { error: "User profile not found." },
        { status: 404 }
      );
    }

    if (target.role === "owner") {
      return NextResponse.json(
        { error: "The owner account cannot be suspended." },
        { status: 403 }
      );
    }

    if (access.role === "admin" && target.role === "admin") {
      return NextResponse.json(
        { error: "Only the owner can manage another admin account." },
        { status: 403 }
      );
    }

    const { error: authError } = await supabase.auth.admin.updateUserById(
      userId,
      {
        ban_duration:
          accountStatus === "suspended" ? "876000h" : "none",
      }
    );

    if (authError) throw authError;

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        account_status: accountStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId);

    if (updateError) {
      await supabase.auth.admin.updateUserById(userId, {
        ban_duration:
          target.account_status === "suspended" ? "876000h" : "none",
      });
      throw updateError;
    }

    return NextResponse.json({
      success: true,
      user_id: userId,
      account_status: accountStatus,
    });
  } catch (error) {
    console.error("Admin users PATCH error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not update account." },
      { status: 500 }
    );
  }
}
