"use server";

import { after } from "next/server";
import { headers } from "next/headers";
import { extractPrice } from "@/lib/bookingFacts";
import { formatDay } from "@/lib/admin/format";
import { notifyTeam, type Notification } from "@/lib/notifyEmail";
import { clientIp, createRateLimiter } from "@/lib/rateLimit";
import { SUBMISSION_FAILED_MESSAGE } from "@/lib/submissionMessages";
import { createServiceClient } from "@/lib/supabase/service";
import { getAllTourSlugs, getTourDetail } from "@/lib/tourDetails";

/**
 * The public forms: Book, Plan Your Trip and Build Your Own Trip. No account
 * is needed, so everything arriving here is untrusted: it is validated and
 * shortened on the server, then saved to Supabase. The team is emailed
 * afterwards.
 */

export type SubmissionResult = { ok: true } | { ok: false; error: string };

export type BookingInput = {
  fullName: string;
  email: string;
  phone: string;
  travellers: number;
  message: string;
  consent: boolean;
  /** Null for a general inquiry made without picking a tour. */
  tourSlug: string | null;
  honeypot: string;
};

export type TripRequestInput = {
  type: "plan" | "custom";
  fullName: string;
  email: string;
  phone: string;
  interests?: string[];
  destinations: string[];
  flexibleDestination?: boolean;
  dateMode: "exact" | "flexible";
  startDate: string;
  endDate: string;
  groupSize: string;
  duration?: string;
  pace?: string;
  budget: string;
  message: string;
  consent: boolean;
  honeypot: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s-]{6,}$/;
const PACES = ["relaxed", "moderate", "adventurous"] as const;
const MAX_TRAVELLERS = 16;

const isRateLimited = createRateLimiter(5, 10 * 60_000);

const clip = (value: unknown, max: number) => (typeof value === "string" ? value : "").trim().slice(0, max);
const clipList = (value: unknown) =>
  (Array.isArray(value) ? value : [])
    .slice(0, 20)
    .map((item) => clip(item, 100))
    .filter(Boolean);

function parseDay(value: unknown): string | null {
  const text = clip(value, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return null;
  const time = Date.parse(`${text}T00:00:00Z`);
  // The round trip rejects days that don't exist, like 2027-02-31.
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(text) ? text : null;
}

type Contact = { fullName: string; email: string; phone: string };

function parseContact(input: { fullName?: unknown; email?: unknown; phone?: unknown; consent?: unknown }):
  | { contact: Contact }
  | { error: string } {
  const contact = {
    fullName: clip(input.fullName, 200),
    email: clip(input.email, 254),
    phone: clip(input.phone, 50),
  };
  if (!contact.fullName) return { error: "Please enter your full name." };
  if (!PHONE_RE.test(contact.phone)) return { error: "Please enter a valid phone number, like +92 300 1234567." };
  if (!EMAIL_RE.test(contact.email)) return { error: "Please enter a valid email address." };
  if (input.consent !== true) return { error: "Please tick the box to say we may contact you." };
  return { contact };
}

async function tooManyRequests(): Promise<boolean> {
  return isRateLimited(clientIp(await headers()));
}

const RATE_LIMIT_ERROR = "You've sent several requests in a short time. Please wait a few minutes and try again.";

/** What a request with the hidden field filled in is marked with. */
const SPAM_FLAG = {
  notes: "Possible spam: the hidden anti-spam field was filled in. Check before replying.",
  notify_error: "Held back as possible spam",
};

/**
 * Saves the row; the visitor sees success only if that worked. The email goes
 * out after the response, so it can neither delay nor fail the request.
 *
 * Possible spam is saved too, with a note and without an email. It must never
 * be dropped: browser autofill can fill in the hidden field for a real customer.
 */
async function save(
  table: Notification["table"],
  row: Record<string, unknown>,
  notification: Omit<Notification, "table" | "id" | "createdAt">,
  possibleSpam: boolean
): Promise<SubmissionResult> {
  try {
    const { data, error } = await createServiceClient()
      .from(table)
      .insert(possibleSpam ? { ...row, ...SPAM_FLAG } : row)
      .select("id, created_at")
      .single();
    if (error) {
      console.error(`[submissions] could not save to ${table}: ${error.message}`);
      return { ok: false, error: SUBMISSION_FAILED_MESSAGE };
    }

    if (!possibleSpam) {
      after(() => notifyTeam({ ...notification, table, id: String(data.id), createdAt: data.created_at }));
    }
    return { ok: true };
  } catch (error) {
    console.error(`[submissions] could not save to ${table}: ${error instanceof Error ? error.message : "unknown error"}`);
    return { ok: false, error: SUBMISSION_FAILED_MESSAGE };
  }
}

export async function submitBooking(input: BookingInput): Promise<SubmissionResult> {
  if (!input || typeof input !== "object") return { ok: false, error: SUBMISSION_FAILED_MESSAGE };

  const parsed = parseContact(input);
  if ("error" in parsed) return { ok: false, error: parsed.error };
  const { contact } = parsed;

  const travellers = Number(input.travellers);
  if (!Number.isInteger(travellers) || travellers < 1 || travellers > MAX_TRAVELLERS) {
    return { ok: false, error: "Please choose the number of travellers." };
  }

  const tourSlug = clip(input.tourSlug, 100);
  const tour = getAllTourSlugs().includes(tourSlug) ? getTourDetail(tourSlug) : undefined;
  if (tourSlug && !tour) return { ok: false, error: "We couldn't find that tour. Please pick it again." };

  if (await tooManyRequests()) return { ok: false, error: RATE_LIMIT_ERROR };

  const message = clip(input.message, 2000);
  const pricePerTraveller = tour ? extractPrice(tour.price) : 0;
  const totalPrice = pricePerTraveller * travellers;

  return save(
    "bookings",
    {
      full_name: contact.fullName,
      email: contact.email,
      phone: contact.phone,
      tour_slug: tour?.slug ?? null,
      tour_name: tour?.title ?? null,
      tour_dates: tour?.dateRange ?? null,
      travelers: travellers,
      message,
      price_per_person_usd: tour ? pricePerTraveller : null,
      estimated_total_usd: tour ? totalPrice : null,
    },
    {
      kind: "booking",
      name: contact.fullName,
      phone: contact.phone,
      email: contact.email,
      tour: tour?.title ?? "General inquiry",
      dates: tour?.dateRange ?? "Not chosen yet",
      travelers: String(travellers),
      message,
    },
    Boolean(input.honeypot)
  );
}

export async function submitTripRequest(input: TripRequestInput): Promise<SubmissionResult> {
  if (!input || typeof input !== "object") return { ok: false, error: SUBMISSION_FAILED_MESSAGE };

  const parsed = parseContact(input);
  if ("error" in parsed) return { ok: false, error: parsed.error };
  const { contact } = parsed;

  const type = input.type === "custom" ? "custom" : "plan";
  const destinations = clipList(input.destinations);
  const flexibleDestination = type === "plan" && input.flexibleDestination === true;
  if (destinations.length === 0 && !flexibleDestination) {
    return { ok: false, error: "Please pick at least one destination." };
  }

  const dateMode = input.dateMode === "exact" ? "exact" : "flexible";
  const startDate = dateMode === "exact" ? parseDay(input.startDate) : null;
  const endDate = dateMode === "exact" ? parseDay(input.endDate) : null;
  if (dateMode === "exact" && (!startDate || !endDate || endDate <= startDate)) {
    return { ok: false, error: "Please pick a start date and a later end date." };
  }

  const pace = PACES.find((item) => item === input.pace);
  if (type === "custom" && !pace) return { ok: false, error: "Please pick the pace that fits you best." };

  if (await tooManyRequests()) return { ok: false, error: RATE_LIMIT_ERROR };

  const interests = clipList(input.interests);
  const groupSize = clip(input.groupSize, 100);
  const duration = clip(input.duration, 100);
  const budget = clip(input.budget, 100);
  const message = clip(input.message, 2000);

  return save(
    "trip_requests",
    {
      type,
      full_name: contact.fullName,
      email: contact.email,
      phone: contact.phone,
      destinations,
      flexible_destination: flexibleDestination,
      interests,
      date_mode: dateMode,
      start_date: startDate,
      end_date: endDate,
      group_size: groupSize,
      duration: duration || null,
      pace: pace ?? null,
      budget,
      message,
    },
    {
      kind: type === "custom" ? "custom trip" : "trip request",
      name: contact.fullName,
      phone: contact.phone,
      email: contact.email,
      tour: destinations.join(", ") || "Flexible on destination",
      dates: startDate && endDate ? `${formatDay(startDate)} to ${formatDay(endDate)}` : "Flexible dates",
      travelers: groupSize || "Not given",
      message,
      extra: [
        ...(pace ? [["Pace", pace] as [string, string]] : []),
        ...(duration ? [["Duration", duration] as [string, string]] : []),
        ...(interests.length > 0 ? [["Interests", interests.join(", ")] as [string, string]] : []),
        ["Budget", budget || "Not given"],
      ],
    },
    Boolean(input.honeypot)
  );
}
