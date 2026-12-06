import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { Buffer } from "node:buffer";

const ADMIN_EMAIL = "maethor4ai@gmail.com";

export async function proxy(request: NextRequest) {
  // MAETHOR preview password protection
  const password = process.env.MAETHOR_PREVIEW_PASSWORD;

  if (!password) {
    return new NextResponse("Preview protection is not configured.", {
      status: 503,
    });
  }

  const expected = `Basic ${Buffer.from(`maethor:${password}`).toString("base64")}`;
  const supplied = request.headers.get("authorization");

  if (supplied !== expected) {
    return new NextResponse("MAETHOR Preview — Password Required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="MAETHOR Preview", charset="UTF-8"',
        "Cache-Control": "no-store",
      },
    });
  }

  // Public website: password accepted
  if (!request.nextUrl.pathname.startsWith("/admin")) {
    return NextResponse.next();
  }

  // Preserve existing Supabase admin protection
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
  } = await supabase.auth.getUser();

  const isLoginPage = request.nextUrl.pathname === "/admin/login";

  if (!user) {
    if (isLoginPage) return response;

    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("next", request.nextUrl.pathname);

    const redirectResponse = NextResponse.redirect(url);

    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie);
    });

    return redirectResponse;
  }

  const isAuthorized =
    user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  if (!isAuthorized) {
    if (isLoginPage) return response;

    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.searchParams.set("error", "unauthorized");

    const redirectResponse = NextResponse.redirect(url);

    response.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie);
    });

    return redirectResponse;
  }

  if (isLoginPage) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
