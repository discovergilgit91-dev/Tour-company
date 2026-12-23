"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAllowedAdminEmail, safeAdminPath } from "@/lib/admin/allowlist";
import { clientIpFrom, createRateLimiter } from "@/lib/rateLimit";

export type LoginState = { error: string | null };

// One message for every refusal (not on the list, wrong password, unknown
// account), so the form never reveals which emails belong to staff.
const DENIED = "Access denied. Check your email and password, or ask the site owner to add you.";

const isIpLimited = createRateLimiter({ name: "admin-login-ip", max: 10, windowMs: 15 * 60_000 });
const isEmailLimited = createRateLimiter({ name: "admin-login-email", max: 5, windowMs: 15 * 60_000 });

export async function adminSignIn(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().slice(0, 254);
  const password = String(formData.get("password") ?? "").slice(0, 200);
  const next = safeAdminPath(formData.get("next"));

  if (!email || !password) return { error: "Enter your email and password." };

  const ipLimited = isIpLimited(clientIpFrom(await headers()));
  const emailLimited = isEmailLimited(email.toLowerCase());
  if (ipLimited || emailLimited) {
    return { error: "Too many sign-in attempts. Please wait 15 minutes and try again." };
  }

  // Not on the allowlist: refuse without even asking Supabase, so no
  // session is ever created for a non-staff account.
  if (!isAllowedAdminEmail(email)) return { error: DENIED };

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { error: "Admin sign-in isn't configured on this server." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: DENIED };

  // Belt and braces: the account Supabase signed in must itself be listed.
  if (!isAllowedAdminEmail(data.user.email)) {
    await supabase.auth.signOut();
    return { error: DENIED };
  }

  redirect(next);
}
