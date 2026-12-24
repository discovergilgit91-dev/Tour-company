import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdminEmail } from "./allowlist";

/**
 * The signed-in staff member, or null. getUser() asks Supabase to verify the
 * session (it does not just trust the cookie), and the email is checked
 * against ADMIN_EMAILS on every request, so removing someone from the list
 * locks them out straight away. Any failure counts as "not an admin".
 */
export const getAdmin = cache(async (): Promise<{ email: string } | null> => {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    return user?.email && isAdminEmail(user.email) ? { email: user.email } : null;
  } catch {
    return null;
  }
});

/**
 * Must be the first call in every admin page and every admin server action.
 * The middleware already blocks these routes; this is the second, independent
 * check.
 */
export async function requireAdmin(): Promise<{ email: string }> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
