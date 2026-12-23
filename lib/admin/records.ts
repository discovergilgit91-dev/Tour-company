/* Types and constants for the admin area, shared by server pages and the
   small client components (status form, nav). No server code in here. */

export const STATUSES = ["new", "contacted", "confirmed", "cancelled"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  contacted: "Contacted",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
};

export function isStatus(value: unknown): value is Status {
  return typeof value === "string" && (STATUSES as readonly string[]).includes(value);
}

export type BookingRow = {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  email: string;
  phone: string;
  tour_slug: string | null;
  tour_name: string | null;
  tour_dates: string | null;
  travelers: number;
  message: string;
  consent: boolean;
  details: Record<string, unknown> | null;
  status: Status;
  notes: string;
};

export type TripRequestKind = "plan_your_trip" | "build_your_trip";

export const TRIP_KIND_LABEL: Record<TripRequestKind, string> = {
  plan_your_trip: "Plan Your Trip",
  build_your_trip: "Build Your Own Trip",
};

export type TripRequestRow = {
  id: string;
  created_at: string;
  updated_at: string;
  kind: TripRequestKind;
  full_name: string;
  email: string;
  phone: string;
  interests: string[];
  destinations: string[];
  flexible_destination: boolean;
  date_mode: "exact" | "flexible";
  start_date: string | null;
  end_date: string | null;
  travelers: string;
  duration: string;
  budget: string;
  pace: string | null;
  message: string;
  consent: boolean;
  status: Status;
  notes: string;
};

export type ChatMessage = { role: "user" | "assistant"; content: string; at: string; fallback?: boolean };

export type ChatSummary = {
  session_id: string;
  created_at: string;
  updated_at: string;
  message_count: number;
  first: ChatMessage | null;
};

export type ChatConversation = {
  session_id: string;
  created_at: string;
  updated_at: string;
  message_count: number;
  messages: ChatMessage[];
};

export type RecordKind = "booking" | "trip_request";
