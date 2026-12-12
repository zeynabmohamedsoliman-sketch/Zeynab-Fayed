import { NextRequest, NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { randomBytes } from "node:crypto";
import { createClient as createSessionClient } from "@/lib/supabase/server";
import { encryptPassword } from "@/lib/server/password-vault";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SECRET_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const adminClient = () =>
  createSupabaseClient(URL, SECRET_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

export async function POST(request: NextRequest) {
  try {
    if (!URL || !SECRET_KEY) {
      return NextResponse.json(
        { error: "Server configuration is incomplete." },
        { status: 500 }
      );
    }

    const session = await createSessionClient();
    const { data, error } = await session.auth.getUser();

    if (error || !data.user) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401 }
      );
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
      return NextResponse.json(
        { error: "You are not authorized to reset passwords." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const userId = String(body.user_id ?? "").trim();

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required." },
        { status: 400 }
      );
    }

    if (userId === data.user.id) {
      return NextResponse.json(
        { error: "You cannot reset your own password here." },
        { status: 400 }
      );
    }

    const supabase = adminClient();
    const newPassword = randomBytes(18).toString("base64url") + "A9!";

    const { error: updateError } = await supabase.auth.admin.updateUserById(
      userId,
      { password: newPassword }
    );

    if (updateError) throw updateError;

    const { error: saveError } = await supabase
      .from("admin_user_credentials")
      .upsert({
        user_id: userId,
        ...encryptPassword(newPassword),
        updated_at: new Date().toISOString(),
      });

    if (saveError) throw saveError;

    return NextResponse.json({ password: newPassword });
  } catch (error) {
    console.error("Admin password reset error:", error);
    return NextResponse.json(
      { error: "Could not reset and save this password." },
      { status: 500 }
    );
  }
}
