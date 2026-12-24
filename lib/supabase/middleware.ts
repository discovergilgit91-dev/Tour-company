import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isAdminEmail } from "@/lib/admin/allowlist";

const LOGIN_PATH = "/admin/login";

/**
 * Guards /admin and /api/admin: refreshes the Supabase session, then lets the
 * request through only for a signed-in email on ADMIN_EMAILS. It fails closed:
 * if Supabase is misconfigured or unreachable, nobody gets in. Every admin
 * page and action also runs its own check (lib/admin/auth.ts).
 */
export async function guardAdmin(request: NextRequest) {
  let response = NextResponse.next({ request });
  const { pathname } = request.nextUrl;
  const isLogin = pathname === LOGIN_PATH;
  const isApi = pathname.startsWith("/api/");

  const deny = (reason: "signed-out" | "not-allowed") => {
    if (isLogin) return response;

    let denied: NextResponse;
    if (isApi) {
      denied = NextResponse.json({ error: "Access denied" }, { status: reason === "signed-out" ? 401 : 403 });
    } else {
      const url = new URL(LOGIN_PATH, request.url);
      if (reason === "not-allowed") url.searchParams.set("error", "denied");
      denied = NextResponse.redirect(url);
    }
    // Carry over cookie changes (e.g. the cleared session after a sign-out).
    response.cookies.getAll().forEach((cookie) => denied.cookies.set(cookie));
    return denied;
  };

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) return deny("signed-out");

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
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
  });

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return deny("signed-out");

    if (!isAdminEmail(user.email)) {
      await supabase.auth.signOut({ scope: "local" });
      return deny("not-allowed");
    }
  } catch {
    return deny("signed-out");
  }

  return response;
}
