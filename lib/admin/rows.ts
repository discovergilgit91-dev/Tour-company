import type { RecordRow } from "@/components/admin/RecordList";
import type { Booking, TripRequest } from "./records";
import { formatDay } from "./format";

/** Turns database rows into what the admin lists show. */

export const travellersLabel = (count: number | null) =>
  count ? `${count} ${count === 1 ? "traveller" : "travellers"}` : "Group size not given";

export function tripDatesLabel(request: TripRequest): string {
  return request.date_mode === "exact" && request.start_date && request.end_date
    ? `${formatDay(request.start_date)} to ${formatDay(request.end_date)}`
    : "Flexible dates";
}

export const destinationsLabel = (request: TripRequest) => request.destinations.join(", ") || "Flexible on destination";

const contact = (row: Booking | TripRequest) => ({
  id: row.id,
  createdAt: row.created_at,
  name: row.full_name || "No name",
  phone: row.phone ?? "",
  email: row.email ?? "",
  status: row.status,
  emailSent: row.notified_email,
});

export function bookingRow(booking: Booking): RecordRow {
  return {
    ...contact(booking),
    trip: booking.tour_name ?? "General inquiry",
    detail: [booking.tour_dates, travellersLabel(booking.travelers)].filter(Boolean).join(" · "),
  };
}

export function tripRequestRow(request: TripRequest): RecordRow {
  return {
    ...contact(request),
    trip: destinationsLabel(request),
    detail: [tripDatesLabel(request), request.group_size].filter(Boolean).join(" · "),
  };
}
