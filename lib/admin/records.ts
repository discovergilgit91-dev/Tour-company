import "server-only";
import { createServiceClient } from "@/lib/supabase/service";
import { isStatus, type Status } from "./status";

/**
 * Reads for the admin area. They use the service role key, so call them only
 * after requireAdmin().
 */

type CommonFields = {
  id: string;
  created_at: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  message: string | null;
  status: Status;
  notes: string;
  notified_email: boolean;
  notify_error: string | null;
};

export type Booking = CommonFields & {
  tour_slug: string | null;
  tour_name: string | null;
  tour_dates: string | null;
  travelers: number | null;
  price_per_person_usd: number | null;
  estimated_total_usd: number | null;
};

export type TripRequest = CommonFields & {
  type: "plan" | "custom" | null;
  destinations: string[];
  flexible_destination: boolean;
  interests: string[];
  date_mode: "exact" | "flexible" | null;
  start_date: string | null;
  end_date: string | null;
  group_size: string | null;
  duration: string | null;
  pace: string | null;
  budget: string | null;
};

type RecordTypes = { bookings: Booking; trip_requests: TripRequest };
export type RecordTable = keyof RecordTypes;

export const PAGE_SIZE = 20;

const SEARCH_COLUMNS: Record<RecordTable, string[]> = {
  bookings: ["full_name", "email", "phone", "tour_name", "message"],
  trip_requests: ["full_name", "email", "phone", "message"],
};

export type ListFilters = { query: string; status: Status | null; page: number };

type SearchParams = Record<string, string | string[] | undefined>;

export function parsePage(value: string | string[] | undefined): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 && page < 100_000 ? page : 1;
}

export function parseFilters(params: SearchParams): ListFilters {
  return {
    query: typeof params.q === "string" ? params.q.trim().slice(0, 100) : "",
    status: isStatus(params.status) ? params.status : null,
    page: parsePage(params.page),
  };
}

function logged(context: string, message: string): never {
  console.error(`[admin] ${context}: ${message}`);
  throw new Error(`Could not load ${context}`);
}

export async function listRecords<T extends RecordTable>(
  table: T,
  { query, status, page }: ListFilters
): Promise<{ rows: RecordTypes[T][]; total: number }> {
  const from = (page - 1) * PAGE_SIZE;
  let request = createServiceClient().from(table).select("*", { count: "exact" });

  if (status) request = request.eq("status", status);

  // Characters with a meaning in the filter syntax become spaces, so a search can't
  // change the filter; "%" between words lets "ali khan" match "Ali Raza Khan".
  const terms = query.replace(/[^\p{L}\p{N}@.+\-\s]/gu, " ").trim().split(/\s+/).filter(Boolean);
  if (terms.length > 0) {
    const pattern = `%${terms.join("%")}%`;
    request = request.or(SEARCH_COLUMNS[table].map((column) => `${column}.ilike."${pattern}"`).join(","));
  }

  const { data, count, error, status: httpStatus } = await request
    .order("created_at", { ascending: false })
    .order("id")
    .range(from, from + PAGE_SIZE - 1);

  // 416: the page number is past the end (e.g. an old link).
  if (error && httpStatus === 416) return { rows: [], total: 0 };
  if (error) logged(table, error.message);
  return { rows: (data ?? []) as RecordTypes[T][], total: count ?? 0 };
}

export async function getRecord<T extends RecordTable>(table: T, id: string): Promise<RecordTypes[T] | null> {
  const { data, error } = await createServiceClient().from(table).select("*").eq("id", id).maybeSingle();
  // 22P02: the id in the address isn't a valid one, so there is no such record.
  if (error?.code === "22P02") return null;
  if (error) logged(table, error.message);
  return data as RecordTypes[T] | null;
}

export async function countByStatus(table: RecordTable, status: Status): Promise<number> {
  const { count, error } = await createServiceClient()
    .from(table)
    .select("id", { count: "exact", head: true })
    .eq("status", status);
  if (error) logged(`${table} counts`, error.message || "the count query failed");
  return count ?? 0;
}

/** Bookings per day in Pakistan time, for days that have any. */
export async function getBookingsPerDay(since: string): Promise<Map<string, number>> {
  const { data, error } = await createServiceClient().rpc("bookings_per_day", { p_since: since });
  if (error) logged("bookings per day", error.message);
  return new Map((data as { day: string; total: number }[]).map(({ day, total }) => [day, Number(total)]));
}

export async function getLatestBookings(limit: number): Promise<Booking[]> {
  const { data, error } = await createServiceClient()
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) logged("latest bookings", error.message);
  return (data ?? []) as Booking[];
}

export type ChatMessage = { role: "user" | "bot"; text: string; at: string };
export type Conversation = {
  id: string;
  session_id: string;
  created_at: string;
  updated_at: string;
  messages: ChatMessage[];
  notes: string;
};

/** Two messages sent in quick succession can be stored out of order, so sort by when they were sent. */
function inOrder(chat: Conversation): Conversation {
  return { ...chat, messages: [...chat.messages].sort((a, b) => Date.parse(a.at) - Date.parse(b.at)) };
}

export async function listConversations(page: number): Promise<{ rows: Conversation[]; total: number }> {
  const from = (page - 1) * PAGE_SIZE;
  const { data, count, error, status } = await createServiceClient()
    .from("chat_conversations")
    .select("*", { count: "exact" })
    .order("updated_at", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);
  if (error && status === 416) return { rows: [], total: 0 };
  if (error) logged("chats", error.message);
  return { rows: ((data ?? []) as Conversation[]).map(inOrder), total: count ?? 0 };
}

export async function getConversation(id: string): Promise<Conversation | null> {
  const { data, error } = await createServiceClient()
    .from("chat_conversations")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error?.code === "22P02") return null;
  if (error) logged("chat", error.message);
  return data ? inOrder(data as Conversation) : null;
}
