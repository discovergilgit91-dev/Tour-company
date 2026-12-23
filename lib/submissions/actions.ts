"use server";

/**
 * Server actions behind the public Book, Plan Your Trip and Build Your Own
 * Trip forms. No account is needed. Each one:
 *   1. drops honeypot hits (the hidden "website" field) with a fake success,
 *   2. validates name / email / phone on the server,
 *   3. applies a per-connection rate limit,
 *   4. saves the request to Supabase with the service-role client, and
 *   5. forwards it to the same n8n webhook as before.
 *
 * When the row is saved, the n8n call runs after the response (next/server
 * `after`) so the visitor never waits on it. When saving fails (for example
 * SUPABASE_SERVICE_ROLE_KEY isn't set yet), n8n is the only copy, so the
 * action waits for it and reports a real failure if that fails too.
 */

import { after } from "next/server";
import {
  DELIVERY_FAILED,
  RATE_LIMITED,
  clip,
  clipDate,
  clipList,
  invalid,
  isRateLimited,
  postToN8n,
  saveRow,
  validateContact,
} from "./server";
import type { CustomTripSubmission, ReservationSubmission, SubmitResult, TripRequestSubmission } from "./types";

const PACES = ["relaxed", "moderate", "adventurous"] as const;

async function deliver(
  saved: boolean,
  envName: string,
  body: Record<string, unknown>,
  timeoutMs: number
): Promise<SubmitResult> {
  if (saved) {
    after(async () => {
      await postToN8n(envName, body, timeoutMs);
    });
    return { ok: true };
  }
  return (await postToN8n(envName, body, timeoutMs)) ? { ok: true } : DELIVERY_FAILED;
}

function contactFrom(raw: { name?: unknown; email?: unknown; phone?: unknown }) {
  return { name: clip(raw.name, 200), email: clip(raw.email, 254), phone: clip(raw.phone, 50) };
}

function datesFrom(dateMode: "exact" | "flexible", start: unknown, end: unknown) {
  if (dateMode !== "exact") return { startDate: null, endDate: null };
  const startDate = clipDate(start);
  const endDate = clipDate(end);
  if (startDate && endDate && endDate < startDate) return { startDate: null, endDate: null };
  return { startDate, endDate };
}

/* ---------------------------------------------------------------- /book */

export async function submitReservation(payload: ReservationSubmission): Promise<SubmitResult> {
  if (!payload || typeof payload !== "object") return DELIVERY_FAILED;
  if (clip(payload.website, 200)) return { ok: true };

  const contact = contactFrom({ name: payload.fullName, email: payload.email, phone: payload.phone });
  const fieldErrors = validateContact(contact);
  if (fieldErrors) return invalid(fieldErrors);
  if (await isRateLimited()) return RATE_LIMITED;

  const travellers = Math.min(Math.max(Math.trunc(Number(payload.travellers)) || 1, 1), 100);
  const specialRequests = clip(payload.specialRequests, 2000);
  const consent = payload.consent === true;
  const tour = payload.tour
    ? {
        slug: clip(payload.tour.slug, 100),
        name: clip(payload.tour.name, 200),
        dates: clip(payload.tour.dates, 100),
        duration: clip(payload.tour.duration, 100),
        route: clip(payload.tour.route, 200),
        physicalLevel: clip(payload.tour.physicalLevel, 100),
        pricePerTraveller: Number(payload.tour.pricePerTraveller) || 0,
        totalPrice: Number(payload.tour.totalPrice) || 0,
        currency: "USD" as const,
        included: clipList(payload.tour.included, 200),
        notIncluded: clipList(payload.tour.notIncluded, 200),
      }
    : null;

  const saved = await saveRow("bookings", {
    full_name: contact.name,
    email: contact.email,
    phone: contact.phone,
    tour_slug: tour?.slug || null,
    tour_name: tour?.name || null,
    tour_dates: tour?.dates || null,
    travelers: travellers,
    message: specialRequests,
    consent,
    details: tour
      ? {
          duration: tour.duration,
          route: tour.route,
          physicalLevel: tour.physicalLevel,
          pricePerTraveller: tour.pricePerTraveller,
          totalPrice: tour.totalPrice,
          currency: tour.currency,
        }
      : {},
  });

  return deliver(
    saved,
    "N8N_RESERVATION_WEBHOOK_URL",
    { fullName: contact.name, email: contact.email, phone: contact.phone, travellers, specialRequests, consent, tour },
    8000
  );
}

/* ------------------------------------------------------- /plan-your-trip */

export async function submitTripRequest(payload: TripRequestSubmission): Promise<SubmitResult> {
  if (!payload || typeof payload !== "object") return DELIVERY_FAILED;
  if (clip(payload.website, 200)) return { ok: true };

  const contact = contactFrom(payload);
  const fieldErrors = validateContact(contact);
  if (fieldErrors) return invalid(fieldErrors);
  if (await isRateLimited()) return RATE_LIMITED;

  const dateMode = payload.dateMode === "exact" ? "exact" : "flexible";
  const { startDate, endDate } = datesFrom(dateMode, payload.startDate, payload.endDate);
  const flexibleDestination = payload.flexibleDestination === true;
  const fields = {
    interests: clipList(payload.interests, 100),
    destinations: flexibleDestination ? [] : clipList(payload.destinations, 100),
    groupSize: clip(payload.groupSize, 100),
    duration: clip(payload.duration, 100),
    budget: clip(payload.budget, 100),
    notes: clip(payload.notes, 2000),
    consent: payload.consent === true,
  };

  const saved = await saveRow("trip_requests", {
    kind: "plan_your_trip",
    full_name: contact.name,
    email: contact.email,
    phone: contact.phone,
    interests: fields.interests,
    destinations: fields.destinations,
    flexible_destination: flexibleDestination,
    date_mode: dateMode,
    start_date: startDate,
    end_date: endDate,
    travelers: fields.groupSize,
    duration: fields.duration,
    budget: fields.budget,
    message: fields.notes,
    consent: fields.consent,
  });

  return deliver(
    saved,
    "N8N_WEBHOOK_URL",
    {
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      interests: fields.interests,
      destinations: fields.destinations,
      flexibleDestination,
      dateMode,
      startDate,
      endDate,
      groupSize: fields.groupSize,
      duration: fields.duration,
      budget: fields.budget,
      notes: fields.notes,
    },
    8000
  );
}

/* ------------------------------------------------------ /build-your-trip */

export async function submitCustomTrip(payload: CustomTripSubmission): Promise<SubmitResult> {
  if (!payload || typeof payload !== "object") return DELIVERY_FAILED;
  if (clip(payload.website, 200)) return { ok: true };

  const contact = contactFrom(payload);
  const fieldErrors = validateContact(contact);
  if (fieldErrors) return invalid(fieldErrors);
  if (await isRateLimited()) return RATE_LIMITED;

  const dateMode = payload.dateMode === "exact" ? "exact" : "flexible";
  const { startDate, endDate } = datesFrom(dateMode, payload.startDate, payload.endDate);
  const fields = {
    destinations: clipList(payload.destinations, 100),
    groupSize: clip(payload.groupSize, 100),
    pace: PACES.find((pace) => pace === payload.pace) ?? "",
    budget: clip(payload.budget, 100),
    notes: clip(payload.notes, 2000),
    consent: payload.consent === true,
  };

  const saved = await saveRow("trip_requests", {
    kind: "build_your_trip",
    full_name: contact.name,
    email: contact.email,
    phone: contact.phone,
    destinations: fields.destinations,
    flexible_destination: false,
    date_mode: dateMode,
    start_date: startDate,
    end_date: endDate,
    travelers: fields.groupSize,
    pace: fields.pace || null,
    budget: fields.budget,
    message: fields.notes,
    consent: fields.consent,
  });

  // This n8n workflow runs several steps, hence the long timeout (the page
  // allows 60s via maxDuration).
  return deliver(
    saved,
    "N8N_CUSTOM_TRIP_WEBHOOK_URL",
    {
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      destinations: fields.destinations,
      dateMode,
      startDate,
      endDate,
      groupSize: fields.groupSize,
      pace: fields.pace,
      budget: fields.budget,
      notes: fields.notes,
      consent: fields.consent,
    },
    45000
  );
}
