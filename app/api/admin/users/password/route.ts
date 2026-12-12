import { NextRequest, NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { createClient as createSessionClient } from "@/lib/supabase/server";
import { decryptPassword } from "@/lib/server/password-vault";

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
        { error: "You are not authorized to view passwords." },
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

    const supabase = adminClient();

    const { data: credential, error: credentialError } = await supabase
      .from("admin_user_credentials")
      .select("encrypted_password, iv, auth_tag")
      .eq("user_id", userId)
      .maybeSingle();

    if (credentialError) throw credentialError;

    if (!credential) {
      return NextResponse.json(
        { error: "No saved password for this account. A password reset is required." },
        { status: 404 }
      );
    }

    const password = decryptPassword(credential);

    return NextResponse.json({ password });
  } catch (error) {
    console.error("Admin password retrieval error:", error);
    return NextResponse.json(
      { error: "Could not retrieve this password." },
      { status: 500 }
    );
  }
}
