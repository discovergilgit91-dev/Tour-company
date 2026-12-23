import "server-only";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import {
  STATUSES,
  type BookingRow,
  type ChatConversation,
  type ChatSummary,
  type Status,
  type TripRequestKind,
  type TripRequestRow,
} from "./records";

/* Read/write queries for the admin pages, all through the service-role
   client. Callers must have passed requireAdmin() first; every page and
   action in app/admin does that before calling in here. */

export const PAGE_SIZE = 20;
const MIGRATION_FILE = "supabase/migrations/20261223000000_admin_area.sql";

export type DataResult<T> = { ok: true; data: T } | { ok: false; message: string };

type PgError = { code?: string; message: string } | null;

function failure(table: string, error: PgError): { ok: false; message: string } {
  if (error && (error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message))) {
    return { ok: false, message: `The "${table}" table doesn't exist yet. Run ${MIGRATION_FILE} in the Supabase SQL editor.` };
  }
  console.error(`[admin] ${table} query failed: ${error?.code ?? ""} ${error?.message ?? "unknown error"} (${new Date().toISOString()})`);
  return { ok: false, message: `Couldn't load ${table.replace("_", " ")} right now. Please refresh in a moment.` };
}

function client() {
  return getSupabaseAdmin();
}

const NOT_CONFIGURED = {
  ok: false as const,
  message: "SUPABASE_SERVICE_ROLE_KEY isn't set on the server yet, so nothing can be loaded. Add it to the environment and restart.",
};

/** Makes free text safe to drop into a PostgREST or() filter. */
function searchTerm(q: string): string {
  return q.replace(/[,()*%\\"':]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

/** or() filter matching any of the columns; the value is quoted so "." and "@" are literal. */
function ilikeAny(columns: string[], term: string): string {
  return columns.map((column) => `${column}.ilike."%${term}%"`).join(",");
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (value: string) => UUID_RE.test(value);

export type ListQuery = { q: string; status: Status | null; page: number };
export type ListPage<T> = { rows: T[]; total: number; page: number; pageCount: number };

/* ---------------------------------------------------------------- lists */

export async function listBookings(query: ListQuery): Promise<DataResult<ListPage<BookingRow>>> {
  const supabase = client();
  if (!supabase) return NOT_CONFIGURED;

  const from = (query.page - 1) * PAGE_SIZE;
  let request = supabase
    .from("bookings")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);
  if (query.status) request = request.eq("status", query.status);
  const term = searchTerm(query.q);
  if (term) {
    request = request.or(ilikeAny(["full_name", "email", "phone", "tour_name"], term));
  }

  const { data, error, count } = await request;
  if (error) return failure("bookings", error);
  const total = count ?? 0;
  return {
    ok: true,
    data: { rows: (data ?? []) as BookingRow[], total, page: query.page, pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)) },
  };
}

export async function listTripRequests(
  query: ListQuery & { kind: TripRequestKind | null }
): Promise<DataResult<ListPage<TripRequestRow>>> {
  const supabase = client();
  if (!supabase) return NOT_CONFIGURED;

  const from = (query.page - 1) * PAGE_SIZE;
  let request = supabase
    .from("trip_requests")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);
  if (query.status) request = request.eq("status", query.status);
  if (query.kind) request = request.eq("kind", query.kind);
  const term = searchTerm(query.q);
  if (term) {
    request = request.or(ilikeAny(["full_name", "email", "phone", "message"], term));
  }

  const { data, error, count } = await request;
  if (error) return failure("trip_requests", error);
  const total = count ?? 0;
  return {
    ok: true,
    data: { rows: (data ?? []) as TripRequestRow[], total, page: query.page, pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)) },
  };
}

export async function listChats(page: number): Promise<DataResult<ListPage<ChatSummary>>> {
  const supabase = client();
  if (!supabase) return NOT_CONFIGURED;

  const from = (page - 1) * PAGE_SIZE;
  const { data, error, count } = await supabase
    .from("chat_conversations")
    .select("session_id, created_at, updated_at, message_count, first:messages->0", { count: "exact" })
    .order("updated_at", { ascending: false })
    .range(from, from + PAGE_SIZE - 1);
  if (error) return failure("chat_conversations", error);
  const total = count ?? 0;
  return {
    ok: true,
    data: { rows: (data ?? []) as unknown as ChatSummary[], total, page, pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)) },
  };
}

/* -------------------------------------------------------------- details */

export async function getBooking(id: string): Promise<DataResult<BookingRow | null>> {
  const supabase = client();
  if (!supabase) return NOT_CONFIGURED;
  if (!isUuid(id)) return { ok: true, data: null };
  const { data, error } = await supabase.from("bookings").select("*").eq("id", id).maybeSingle();
  if (error) return failure("bookings", error);
  return { ok: true, data: (data as BookingRow | null) ?? null };
}

export async function getTripRequest(id: string): Promise<DataResult<TripRequestRow | null>> {
  const supabase = client();
  if (!supabase) return NOT_CONFIGURED;
  if (!isUuid(id)) return { ok: true, data: null };
  const { data, error } = await supabase.from("trip_requests").select("*").eq("id", id).maybeSingle();
  if (error) return failure("trip_requests", error);
  return { ok: true, data: (data as TripRequestRow | null) ?? null };
}

export async function getChat(sessionId: string): Promise<DataResult<ChatConversation | null>> {
  const supabase = client();
  if (!supabase) return NOT_CONFIGURED;
  if (!/^[A-Za-z0-9_-]{8,64}$/.test(sessionId)) return { ok: true, data: null };
  const { data, error } = await supabase.from("chat_conversations").select("*").eq("session_id", sessionId).maybeSingle();
  if (error) return failure("chat_conversations", error);
  return { ok: true, data: (data as ChatConversation | null) ?? null };
}

/* -------------------------------------------------------------- updates */

export async function updateRecord(
  table: "bookings" | "trip_requests",
  id: string,
  changes: { status: Status; notes: string }
): Promise<boolean> {
  const supabase = client();
  if (!supabase || !isUuid(id)) return false;
  const { error, count } = await supabase.from(table).update(changes, { count: "exact" }).eq("id", id);
  if (error) {
    console.error(`[admin] update ${table} failed: ${error.code ?? ""} ${error.message} (${new Date().toISOString()})`);
    return false;
  }
  return (count ?? 0) > 0;
}

/* ------------------------------------------------------------ dashboard */

// Pakistan Standard Time is UTC+5 all year (no daylight saving).
const PKT_OFFSET_MS = 5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function pktDayStart(date: Date): Date {
  const local = new Date(date.getTime() + PKT_OFFSET_MS);
  local.setUTCHours(0, 0, 0, 0);
  return new Date(local.getTime() - PKT_OFFSET_MS);
}

/** "YYYY-MM-DD" of a moment, in Pakistan time. */
function pktDayKey(date: Date): string {
  return new Date(date.getTime() + PKT_OFFSET_MS).toISOString().slice(0, 10);
}

export type DashboardStats = {
  today: number;
  week: number;
  month: number;
  byStatus: Record<Status, number>;
  latest: BookingRow[];
  /** Last 30 days in Pakistan time, oldest first. */
  perDay: { day: string; count: number }[];
  newTripRequests: number;
  chatsThisWeek: number;
};

export async function getDashboardStats(): Promise<DataResult<DashboardStats>> {
  const supabase = client();
  if (!supabase) return NOT_CONFIGURED;

  const now = new Date();
  const todayStart = pktDayStart(now);
  const localNow = new Date(now.getTime() + PKT_OFFSET_MS);
  const weekStart = new Date(todayStart.getTime() - ((localNow.getUTCDay() + 6) % 7) * DAY_MS); // Monday
  const monthStart = new Date(todayStart.getTime() - (localNow.getUTCDate() - 1) * DAY_MS);
  const chartStart = new Date(todayStart.getTime() - 29 * DAY_MS);

  const countSince = (since: Date) =>
    supabase.from("bookings").select("id", { count: "exact", head: true }).gte("created_at", since.toISOString());
  const countStatus = (status: Status) =>
    supabase.from("bookings").select("id", { count: "exact", head: true }).eq("status", status);

  const [today, week, month, ...rest] = await Promise.all([
    countSince(todayStart),
    countSince(weekStart),
    countSince(monthStart),
    ...STATUSES.map(countStatus),
  ]);
  const statusResults = rest.slice(0, STATUSES.length);

  const [latest, recent, tripRequests, chats] = await Promise.all([
    supabase.from("bookings").select("*").order("created_at", { ascending: false }).limit(10),
    supabase
      .from("bookings")
      .select("created_at")
      .gte("created_at", chartStart.toISOString())
      .order("created_at", { ascending: true })
      .limit(10000),
    supabase.from("trip_requests").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("chat_conversations").select("session_id", { count: "exact", head: true }).gte("updated_at", weekStart.toISOString()),
  ]);

  const firstError = [today, week, month, ...statusResults, latest, recent].find((result) => result.error)?.error;
  if (firstError) return failure("bookings", firstError);

  const buckets = new Map<string, number>();
  for (let i = 0; i < 30; i++) buckets.set(pktDayKey(new Date(chartStart.getTime() + i * DAY_MS)), 0);
  for (const row of (recent.data ?? []) as { created_at: string }[]) {
    const key = pktDayKey(new Date(row.created_at));
    if (buckets.has(key)) buckets.set(key, (buckets.get(key) ?? 0) + 1);
  }

  const byStatus = Object.fromEntries(STATUSES.map((status, i) => [status, statusResults[i].count ?? 0])) as Record<
    Status,
    number
  >;

  return {
    ok: true,
    data: {
      today: today.count ?? 0,
      week: week.count ?? 0,
      month: month.count ?? 0,
      byStatus,
      latest: (latest.data ?? []) as BookingRow[],
      perDay: [...buckets].map(([day, count]) => ({ day, count })),
      // The other tables may not exist yet; show 0 rather than failing the page.
      newTripRequests: tripRequests.error ? 0 : tripRequests.count ?? 0,
      chatsThisWeek: chats.error ? 0 : chats.count ?? 0,
    },
  };
}
