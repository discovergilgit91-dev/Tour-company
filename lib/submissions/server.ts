import "server-only";
import { headers } from "next/headers";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { clientIpFrom, createRateLimiter } from "@/lib/rateLimit";
import type { ContactField, SubmitResult } from "./types";

/* Shared plumbing for the public form server actions. Server actions are
   public endpoints (anyone can call them with any payload), so everything
   here assumes hostile input: clip, validate, rate-limit. */

export const clip = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export const clipList = (value: unknown, max: number, maxItems = 20) =>
  (Array.isArray(value) ? value : [])
    .slice(0, maxItems)
    .map((item) => clip(item, max))
    .filter(Boolean);

export const clipDate = (value: unknown) => {
  const text = clip(value, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text)) ? text : null;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits plus the usual separators; 7–15 digits covers local and E.164 numbers.
const PHONE_CHARS_RE = /^\+?[\d\s\-().]+$/;

export function validateContact(input: { name: string; email: string; phone: string }) {
  const fieldErrors: Partial<Record<ContactField, string>> = {};

  if (!input.name) fieldErrors.name = "Please enter your full name.";

  if (!input.email) fieldErrors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(input.email)) fieldErrors.email = "Enter a valid email address.";

  const digits = input.phone.replace(/\D/g, "");
  if (!input.phone) fieldErrors.phone = "Please enter a phone or WhatsApp number.";
  else if (!PHONE_CHARS_RE.test(input.phone) || digits.length < 7 || digits.length > 15) {
    fieldErrors.phone = "Enter a valid phone number, like +92 300 1234567.";
  }

  return Object.keys(fieldErrors).length > 0 ? fieldErrors : null;
}

export function invalid(fieldErrors: Partial<Record<ContactField, string>>): SubmitResult {
  return { ok: false, error: "Please check the highlighted fields and try again.", fieldErrors };
}

// Five submissions per ten minutes per connection, across all public forms.
const isSubmissionRateLimited = createRateLimiter({ name: "public-forms", max: 5, windowMs: 10 * 60_000 });

export const RATE_LIMITED: SubmitResult = {
  ok: false,
  error: "You've sent several requests in a short time. Please wait a few minutes and try again, or message us on WhatsApp.",
};

export const DELIVERY_FAILED: SubmitResult = {
  ok: false,
  error: "We couldn't send your request just now. Please try again in a moment, or message us on WhatsApp.",
};

export async function isRateLimited(): Promise<boolean> {
  return isSubmissionRateLimited(clientIpFrom(await headers()));
}

/** Inserts one row with the service-role client. Never throws; logs without any field values. */
export async function saveRow(table: "bookings" | "trip_requests", row: Record<string, unknown>): Promise<boolean> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    console.error(`[submissions] SUPABASE_SERVICE_ROLE_KEY is not set — ${table} row not saved (${new Date().toISOString()})`);
    return false;
  }

  try {
    const { error } = await supabase.from(table).insert(row);
    if (error) {
      console.error(`[submissions] insert into ${table} failed: ${error.code ?? ""} ${error.message} (${new Date().toISOString()})`);
      return false;
    }
    return true;
  } catch {
    console.error(`[submissions] insert into ${table} failed to reach Supabase (${new Date().toISOString()})`);
    return false;
  }
}

/** POSTs to an n8n webhook named by an env var. Never throws; logs without field values. */
export async function postToN8n(envName: string, body: Record<string, unknown>, timeoutMs: number): Promise<boolean> {
  const webhookUrl = process.env[envName];
  if (!webhookUrl) {
    console.error(`[submissions] ${envName} is not set (${new Date().toISOString()})`);
    return false;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, submittedAt: new Date().toISOString() }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(`[submissions] ${envName} responded ${response.status} (${new Date().toISOString()})`);
      return false;
    }
    return true;
  } catch (error) {
    const reason = error instanceof Error && error.name === "AbortError" ? "timed out" : "failed to reach";
    console.error(`[submissions] ${envName} ${reason} (${new Date().toISOString()})`);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}
