import "server-only";
import { buildNotificationEmail, type Notification } from "./notificationEmail";
import { createServiceClient } from "./supabase/service";

/**
 * Emails the team about a saved booking or trip request through Resend's REST
 * API, then records the outcome on the row (notified_email / notify_error).
 * Runs after the visitor has their answer and never throws, so a failed email
 * can't affect the booking.
 */

export type { Notification };

const RESEND_URL = "https://api.resend.com/emails";
const TIMEOUT_MS = 10_000;
const NOT_SET_UP = "Email notifications are not set up";

let warnedAboutSetup = false;

/** Sends the email. Resolves with null on success, otherwise a short reason. */
async function send(item: Notification): Promise<string | null> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.NOTIFY_FROM;
  const to = (process.env.NOTIFY_EMAILS ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  if (!apiKey || !from || to.length === 0) {
    if (!warnedAboutSetup) {
      warnedAboutSetup = true;
      console.warn("[notifyEmail] RESEND_API_KEY, NOTIFY_EMAILS or NOTIFY_FROM is missing, so no emails are sent");
    }
    return NOT_SET_UP;
  }

  try {
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, ...buildNotificationEmail(item) }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (response.ok) return null;

    const body = (await response.json().catch(() => null)) as { message?: unknown } | null;
    const reason = typeof body?.message === "string" ? body.message : "no reason given";
    return `Resend error ${response.status}: ${reason}`.slice(0, 200);
  } catch (error) {
    return error instanceof Error && error.name === "TimeoutError" ? "Resend took too long" : "Could not reach Resend";
  }
}

export async function notifyTeam(item: Notification): Promise<void> {
  const problem = await send(item);
  if (problem && problem !== NOT_SET_UP) console.error(`[notifyEmail] ${item.table} ${item.id}: ${problem}`);

  try {
    const { error } = await createServiceClient()
      .from(item.table)
      .update({ notified_email: problem === null, notify_error: problem })
      .eq("id", item.id);
    if (error) console.error(`[notifyEmail] could not record the outcome: ${error.message}`);
  } catch {
    console.error("[notifyEmail] could not record the outcome");
  }
}
