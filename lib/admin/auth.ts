import "server-only";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAllowedAdminEmail } from "./allowlist";

export type AdminUser = { id: string; email: string };

/**
 * The signed-in staff member, or null. Verifies the session with Supabase
 * Auth (getUser re-validates the token server-side; it never trusts the
 * cookie on its own) and then checks the email against ADMIN_EMAILS.
 */
export async function getAdminUser(): Promise<AdminUser | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    const user = data?.user;
    if (error || !user?.email || !isAllowedAdminEmail(user.email)) return null;
    return { id: user.id, email: user.email };
  } catch {
    return null;
  }
}

/**
 * Server-side gate for every /admin page and admin server action. The
 * middleware already bounces signed-out and non-staff visitors, but this
 * runs again here so no admin data is ever served on the middleware's word
 * alone. Signed out -> login page; signed in but not on the list -> denied
 * (the middleware then signs that session out).
 */
export async function requireAdmin(): Promise<AdminUser> {
  const admin = await getAdminUser();
  if (admin) return admin;

  let signedIn = false;
  try {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    signedIn = Boolean(data?.user);
  } catch {
    // Treat as signed out.
  }
  redirect(signedIn ? "/admin/login?error=denied" : "/admin/login");
}
