import Link from "next/link";
import { formatDate, formatDateTime } from "@/lib/admin/format";
import { TRIP_KIND_LABEL, type BookingRow, type TripRequestRow } from "@/lib/admin/records";
import { StatusBadge } from "./ui";

/* Newest-first lists. A table-like grid from md up, stacked cards on phones;
   every row is one link to its detail view. */

const ROW =
  "grid gap-x-4 gap-y-1 px-4 py-3.5 transition-colors hover:bg-cream/70 focus-visible:bg-cream/70 focus-visible:outline-none sm:px-5";
const HEAD = "hidden gap-x-4 px-5 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-muted md:grid";

export function BookingList({ rows }: { rows: BookingRow[] }) {
  const cols = "md:grid-cols-[9.5rem_minmax(0,1.2fr)_minmax(0,1.3fr)_5rem_6.5rem]";
  return (
    <div className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_0.125rem_1rem_rgba(18,36,28,0.05)]">
      <div className={`${HEAD} ${cols} border-b border-forest/10 bg-cream/60`}>
        <span>Received</span>
        <span>Name</span>
        <span>Tour</span>
        <span>Travellers</span>
        <span>Status</span>
      </div>
      <ul className="divide-y divide-forest/[0.07]">
        {rows.map((row) => (
          <li key={row.id}>
            <Link href={`/admin/bookings/${row.id}`} className={`${ROW} grid-cols-[1fr_auto] ${cols} md:items-center`}>
              <span className="order-3 col-span-2 text-xs text-muted md:order-none md:col-span-1">{formatDateTime(row.created_at)}</span>
              <span className="order-1 min-w-0 md:order-none">
                <span className="block truncate font-medium text-forest">{row.full_name}</span>
                <span className="block truncate text-xs text-muted">{row.phone}</span>
              </span>
              <span className="order-4 col-span-2 truncate text-sm text-forest/80 md:order-none md:col-span-1">
                {row.tour_name ?? <span className="text-muted">General inquiry</span>}
              </span>
              <span className="order-5 col-span-2 text-sm text-forest/80 md:order-none md:col-span-1">
                <span className="md:hidden">Travellers: </span>
                {row.travelers}
              </span>
              <span className="order-2 justify-self-end md:order-none md:justify-self-start">
                <StatusBadge status={row.status} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function tripSummary(row: TripRequestRow): string {
  const places = row.flexible_destination ? "Flexible destination" : row.destinations.join(", ");
  const dates =
    row.date_mode === "exact" && row.start_date ? `${formatDate(row.start_date)} – ${formatDate(row.end_date)}` : "Flexible dates";
  return [places, dates, row.travelers].filter(Boolean).join(" · ");
}

export function TripRequestList({ rows }: { rows: TripRequestRow[] }) {
  const cols = "md:grid-cols-[9.5rem_minmax(0,1fr)_9.5rem_minmax(0,1.5fr)_6.5rem]";
  return (
    <div className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_0.125rem_1rem_rgba(18,36,28,0.05)]">
      <div className={`${HEAD} ${cols} border-b border-forest/10 bg-cream/60`}>
        <span>Received</span>
        <span>Name</span>
        <span>Form</span>
        <span>Trip</span>
        <span>Status</span>
      </div>
      <ul className="divide-y divide-forest/[0.07]">
        {rows.map((row) => (
          <li key={row.id}>
            <Link href={`/admin/trip-requests/${row.id}`} className={`${ROW} grid-cols-[1fr_auto] ${cols} md:items-center`}>
              <span className="order-3 col-span-2 text-xs text-muted md:order-none md:col-span-1">{formatDateTime(row.created_at)}</span>
              <span className="order-1 min-w-0 md:order-none">
                <span className="block truncate font-medium text-forest">{row.full_name}</span>
                <span className="block truncate text-xs text-muted">{row.phone}</span>
              </span>
              <span className="order-4 col-span-2 text-xs font-medium text-gold md:order-none md:col-span-1 md:text-sm md:text-forest/80">
                {TRIP_KIND_LABEL[row.kind] ?? row.kind}
              </span>
              <span className="order-5 col-span-2 truncate text-sm text-forest/80 md:order-none md:col-span-1">{tripSummary(row)}</span>
              <span className="order-2 justify-self-end md:order-none md:justify-self-start">
                <StatusBadge status={row.status} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
