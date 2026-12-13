import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { Buffer } from "node:buffer";

type Role =
  | "owner"
  | "admin"
  | "finance"
  | "department_manager"
  | "employee"
  | "client";

const ROLE_HOME: Record<Role, string> = {
  owner: "/admin",
  admin: "/admin",
  finance: "/finance",
  department_manager: "/employee",
  employee: "/employee",
  client: "/client",
};

function copyCookies(
  source: NextResponse,
  destination: NextResponse
) {
  source.cookies.getAll().forEach((cookie) => {
    destination.cookies.set(cookie);
  });

  return destination;
}

function redirectWithCookies(
  request: NextRequest,
  response: NextResponse,
  pathname: string,
  params?: Record<string, string>
) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  url.search = "";

  Object.entries(params ?? {}).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  return copyCookies(response, NextResponse.redirect(url));
}

export async function proxy(request: NextRequest) {

  // MAETHOR preview password protection
  const isPreview = process.env.VERCEL_ENV === "preview";

  if (isPreview) {
    const password = process.env.MAETHOR_PREVIEW_PASSWORD;

    if (!password) {
      return new NextResponse("Preview protection is not configured.", {
        status: 503,
      });
    }

    const expected = `Basic ${Buffer.from(
      `maethor:${password}`
    ).toString("base64")}`;

    const supplied = request.headers.get("authorization");

    if (supplied !== expected) {
      return new NextResponse("MAETHOR Preview - Password Required", {
        status: 401,
        headers: {
          "WWW-Authenticate":
            'Basic realm="MAETHOR Preview", charset="UTF-8"',
          "Cache-Control": "no-store",
        },
      });
    }
  }

  const pathname = request.nextUrl.pathname;

  const isAdminRoute =
    pathname === "/admin" || pathname.startsWith("/admin/");

  const isEmployeeRoute =
    pathname === "/employee" || pathname.startsWith("/employee/");

  const isClientRoute =
    pathname === "/client" || pathname.startsWith("/client/");

  const isFinanceRoute =
    pathname === "/finance" || pathname.startsWith("/finance/");

  const isWorkspaceHome = pathname === "/workspace";

  const isPortalRoute =
    isAdminRoute ||
    isEmployeeRoute ||
    isClientRoute ||
    isFinanceRoute ||
    isWorkspaceHome;

  if (!isPortalRoute) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  const isAdminLogin = pathname === "/admin/login";

  if (authError || !user) {
    if (isAdminLogin) return response;

    const loginPath = isAdminRoute
      ? "/admin/login"
      : "/workspace/login";

    return redirectWithCookies(request, response, loginPath, {
      next: pathname,
    });
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role, account_status")
    .eq("id", user.id)
    .maybeSingle();

  console.error(
    "MAETHOR PROFILE CHECK: " +
      JSON.stringify({
        userId: user.id,
        profileError: profileError?.message ?? null,
        profile,
      })
  );

  console.error("MAETHOR PROFILE CHECK", {
    userId: user.id,
    profileError: profileError?.message ?? null,
    profile,
  });

  if (
    profileError ||
    !profile ||
    profile.account_status !== "active" ||
    !(profile.role in ROLE_HOME)
  ) {
    if (isAdminLogin) return response;

    return redirectWithCookies(
      request,
      response,
      "/workspace/login",
      { error: "profile" }
    );
  }

  const role = profile.role as Role;
  const home = ROLE_HOME[role];

  if (isWorkspaceHome) {
    return redirectWithCookies(request, response, home);
  }

  if (isAdminLogin) {
    return redirectWithCookies(request, response, home);
  }

  const isOwnerOrAdmin = role === "owner" || role === "admin";

  const allowed =
    (isAdminRoute && isOwnerOrAdmin) ||
    (isFinanceRoute && (isOwnerOrAdmin || role === "finance")) ||
    (isEmployeeRoute &&
      (isOwnerOrAdmin ||
        role === "employee" ||
        role === "department_manager")) ||
    (isClientRoute && (isOwnerOrAdmin || role === "client"));

  if (!allowed) {
    return redirectWithCookies(request, response, home);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
