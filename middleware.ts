import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { isAllowedAdminEmail, safeAdminPath } from "@/lib/admin/allowlist";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/") || pathname.startsWith("/api/admin")) {
    return adminGate(request);
  }
  return await updateSession(request);
}

/**
 * First line of defence for the private admin area (every page and server
 * action under /admin, and any /api/admin route). Each page and action also
 * re-checks on the server (lib/admin/auth.ts), so this is never the only
 * check. Unlike the public site, it fails closed: if Supabase can't confirm
 * a staff session, the request doesn't get through.
 */
async function adminGate(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const isLogin = pathname === "/admin/login";
  const isApi = pathname.startsWith("/api/admin");

  let response = NextResponse.next({ request });
  let email: string | null | undefined = null;
  let signedIn = false;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const supabase =
    supabaseUrl && supabaseAnonKey
      ? createServerClient(supabaseUrl, supabaseAnonKey, {
          cookies: {
            getAll() {
              return request.cookies.getAll();
            },
            setAll(cookiesToSet) {
              cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
              response = NextResponse.next({ request });
              cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
            },
          },
        })
      : null;

  if (supabase) {
    try {
      const { data } = await supabase.auth.getUser();
      signedIn = Boolean(data.user);
      email = data.user?.email;
    } catch {
      // Supabase unreachable: treated as signed out (fail closed).
    }
  }

  const allowed = signedIn && isAllowedAdminEmail(email);

  // Carries any refreshed or cleared auth cookies over to a redirect/JSON reply.
  const withCookies = <T extends NextResponse>(next: T): T => {
    response.cookies.getAll().forEach((cookie) => next.cookies.set(cookie));
    next.headers.set("X-Robots-Tag", "noindex, nofollow");
    next.headers.set("Cache-Control", "no-store");
    return next;
  };

  // Signed in, but not on the staff list: end that session here.
  if (signedIn && !allowed) {
    try {
      await supabase?.auth.signOut({ scope: "local" });
    } catch {
      // The cookies are cleared below regardless of the network call.
    }
    if (isApi) return withCookies(NextResponse.json({ error: "Access denied" }, { status: 403 }));
    if (isLogin && searchParams.get("error") === "denied") return withCookies(response);
    return withCookies(NextResponse.redirect(new URL("/admin/login?error=denied", request.url)));
  }

  if (!allowed) {
    if (isLogin) return withCookies(response);
    if (isApi) return withCookies(NextResponse.json({ error: "Not signed in" }, { status: 401 }));
    const loginUrl = new URL("/admin/login", request.url);
    if (pathname !== "/admin") loginUrl.searchParams.set("next", pathname);
    return withCookies(NextResponse.redirect(loginUrl));
  }

  // Already signed in as staff: skip the login form.
  if (isLogin) {
    return withCookies(NextResponse.redirect(new URL(safeAdminPath(searchParams.get("next")), request.url)));
  }

  return withCookies(response);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
