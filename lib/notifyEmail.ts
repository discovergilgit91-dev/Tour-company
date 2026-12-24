import "server-only";
import { formatDateTime, internationalDigits } from "./admin/format";
import { absoluteUrl } from "./site";
import { createServiceClient } from "./supabase/service";

/**
 * Emails the team about a saved booking or trip request through Resend's REST
 * API, then records the outcome on the row (notified_email / notify_error).
 * Runs after the visitor has their answer and never throws, so a failed email
 * can't affect the booking.
 */

export type Notification = {
  table: "bookings" | "trip_requests";
  id: string;
  createdAt: string;
  kind: "booking" | "trip request" | "custom trip";
  name: string;
  phone: string;
  email: string;
  tour: string;
  dates: string;
  travelers: string;
  message: string;
  /** Answers only some forms ask for, e.g. budget or pace. */
  extra?: [label: string, value: string][];
};

const RESEND_URL = "https://api.resend.com/emails";
const TIMEOUT_MS = 10_000;
const NOT_SET_UP = "Email notifications are not set up";

let warnedAboutSetup = false;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmail(item: Notification) {
  const rows: [string, string][] = [
    ["Type", item.kind[0].toUpperCase() + item.kind.slice(1)],
    ["Name", item.name],
    ["Phone", item.phone],
    ["Email", item.email],
    ["Tour", item.tour],
    ["Dates", item.dates],
    ["Travelers", item.travelers],
    ...(item.extra ?? []),
    ["Message", item.message || "No message"],
    ["Submitted", `${formatDateTime(item.createdAt)} (Pakistan time)`],
  ];

  const adminPath = item.table === "bookings" ? "/admin/bookings" : "/admin/trip-requests";
  const digits = internationalDigits(item.phone);
  const links: [string, string][] = [
    ["Open in admin", absoluteUrl(`${adminPath}/${item.id}`)],
    ["Call", `tel:+${digits}`],
    ["WhatsApp", `https://wa.me/${digits}`],
  ];

  // Everything in `rows` may come from a visitor, so all of it is escaped.
  const html = `<div style="font-family:Arial,sans-serif;color:#14231f;max-width:600px">
<h1 style="font-size:20px;color:#1f6a4c;margin:0 0 16px">New ${item.kind}</h1>
<table style="border-collapse:collapse;width:100%;font-size:15px">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="padding:8px 16px 8px 0;color:#6b7671;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:8px 0;white-space:pre-line">${escapeHtml(value)}</td></tr>`
  )
  .join("\n")}
</table>
<p style="margin:24px 0 0;font-size:15px">${links
    .map(([label, href]) => `<a href="${escapeHtml(href)}" style="color:#1f6a4c;font-weight:bold;margin-right:20px">${label}</a>`)
    .join(" ")}</p>
</div>`;

  const text = [
    `New ${item.kind}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    ...links.map(([label, href]) => `${label}: ${href}`),
  ].join("\n");

  return {
    // A subject is one line: drop any line breaks or control characters.
    subject: `New ${item.kind}: ${item.name.replace(/[\p{Cc}\s]+/gu, " ").trim()}`,
    html,
    text,
    reply_to: item.email,
  };
}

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
      body: JSON.stringify({ from, to, ...buildEmail(item) }),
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
