import { NextRequest, NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient as createSessionClient } from "@/lib/supabase/server";

const adminClient = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) throw new Error("Missing server configuration.");

  return createSupabaseClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
};

async function authorize() {
  const session = await createSessionClient();
  const { data: { user }, error } = await session.auth.getUser();

  if (error || !user) {
    return { error: "Unauthorized", status: 401 as const };
  }

  const { data: profile, error: profileError } = await session
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .single();

  if (
    profileError ||
    !profile ||
    profile.account_status !== "active" ||
    !["owner", "admin"].includes(profile.role)
  ) {
    return { error: "Forbidden", status: 403 as const };
  }

  return { user };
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
    const { data, error } = await supabase
      .from("employee_performance_reviews")
      .select("*")
      .order("review_period_start", { ascending: false });

    if (error) throw error;

    return NextResponse.json({ reviews: data ?? [] });
  } catch (error) {
    console.error("Performance reviews GET error:", error);
    return NextResponse.json(
      { error: "Could not load performance reviews." },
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

    const ratings = [
      body.work_quality,
      body.productivity,
      body.deadline_commitment,
      body.communication,
      body.teamwork,
    ];

    if (
      !body.employee_user_id ||
      !body.review_period_start ||
      !body.review_period_end ||
      ratings.some((value) => !Number.isInteger(value) || value < 1 || value > 5) ||
      !["draft", "published"].includes(body.review_status || "draft")
    ) {
      return NextResponse.json(
        { error: "Invalid review information." },
        { status: 400 }
      );
    }

    const supabase = adminClient();

    const { data: employee, error: employeeError } = await supabase
      .from("employee_profiles")
      .select("user_id")
      .eq("user_id", body.employee_user_id)
      .maybeSingle();

    if (employeeError) throw employeeError;

    if (!employee) {
      return NextResponse.json(
        { error: "Employee profile not found." },
        { status: 404 }
      );
    }

    const { data, error } = await supabase
      .from("employee_performance_reviews")
      .insert({
        employee_user_id: body.employee_user_id,
        reviewer_user_id: access.user.id,
        review_period_start: body.review_period_start,
        review_period_end: body.review_period_end,
        work_quality: body.work_quality,
        productivity: body.productivity,
        deadline_commitment: body.deadline_commitment,
        communication: body.communication,
        teamwork: body.teamwork,
        strengths: body.strengths || null,
        improvement_areas: body.improvement_areas || null,
        manager_notes: body.manager_notes || null,
        review_status: body.review_status || "draft",
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ review: data }, { status: 201 });
  } catch (error) {
    console.error("Performance reviews POST error:", error);
    return NextResponse.json(
      { error: "Could not create performance review." },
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

    if (!body.id || !["draft", "published"].includes(body.review_status)) {
      return NextResponse.json(
        { error: "Review ID and valid status are required." },
        { status: 400 }
      );
    }

    const supabase = adminClient();

    const { data, error } = await supabase
      .from("employee_performance_reviews")
      .update({
        review_status: body.review_status,
        updated_at: new Date().toISOString(),
      })
      .eq("id", body.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ review: data });
  } catch (error) {
    console.error("Performance reviews PATCH error:", error);
    return NextResponse.json(
      { error: "Could not update performance review." },
      { status: 500 }
    );
  }
}
