"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdminEmail } from "@/lib/admin/allowlist";
import { requireAdmin } from "@/lib/admin/auth";
import { isStatus, NOTES_MAX_LENGTH } from "@/lib/admin/status";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";

export type LoginState = { error: string | null };
export type SaveState = { error: string | null; saved: boolean };

const isRateLimited = createRateLimiter(10, 10 * 60_000);

export async function signIn(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  if (isRateLimited(clientIp(await headers()))) {
    return { error: "Too many attempts. Please wait a few minutes and try again." };
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      // 4xx means Supabase refused the login; anything else is an outage.
      return error.status && error.status < 500
        ? { error: "Email or password is incorrect." }
        : { error: "We couldn't reach the login service. Please try again." };
    }

    if (!isAdminEmail(data.user.email)) {
      await supabase.auth.signOut({ scope: "local" });
      return { error: "Access denied" };
    }
  } catch {
    return { error: "We couldn't reach the login service. Please try again." };
  }

  redirect("/admin");
}

export async function signOut() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut({ scope: "local" });
  } catch {
    // Supabase unreachable: still leave the admin area.
  }
  redirect("/admin/login");
}

/** Saves the private notes of one record and, except for chats, its status. */
export async function updateRecord(_previous: SaveState, formData: FormData): Promise<SaveState> {
  await requireAdmin();

  const table = formData.get("table");
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status");
  const notes = String(formData.get("notes") ?? "").trim();

  const isChat = table === "chat_conversations";
  if ((table !== "bookings" && table !== "trip_requests" && !isChat) || !id || (!isChat && !isStatus(status))) {
    return { error: "That change isn't valid. Reload the page and try again.", saved: false };
  }
  if (notes.length > NOTES_MAX_LENGTH) {
    return { error: `Notes can be up to ${NOTES_MAX_LENGTH.toLocaleString("en")} characters.`, saved: false };
  }

  try {
    const { data, error } = await createServiceClient()
      .from(table)
      .update(isChat ? { notes } : { status, notes })
      .eq("id", id)
      .select("id");
    if (error || data.length === 0) {
      console.error(`[admin] could not update ${table}: ${error?.message ?? "no such record"}`);
      return { error: "Couldn't save. Please try again.", saved: false };
    }
  } catch {
    return { error: "Couldn't save. Please try again.", saved: false };
  }

  revalidatePath("/admin", "layout");
  return { error: null, saved: true };
}
