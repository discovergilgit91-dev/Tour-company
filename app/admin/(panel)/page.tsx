import Link from "next/link";
import BookingsChart from "@/components/admin/BookingsChart";
import { RecordTable } from "@/components/admin/RecordList";
import { CARD_CLASS } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/admin/auth";
import { addDays, todayInPakistan } from "@/lib/admin/format";
import { countByStatus, getBookingsPerDay, getLatestBookings } from "@/lib/admin/records";
import { bookingRow } from "@/lib/admin/rows";
import { STATUSES } from "@/lib/admin/status";

const CHART_DAYS = 30;
const LATEST = 10;

export default async function DashboardPage() {
  await requireAdmin();

  const today = todayInPakistan();
  const weekday = new Date(`${today}T00:00:00Z`).getUTCDay(); // 0 = Sunday
  const weekStart = addDays(today, -((weekday + 6) % 7)); // weeks start on Monday
  const monthStart = `${today.slice(0, 8)}01`;
  const chartStart = addDays(today, -(CHART_DAYS - 1));

  const [perDay, latest, ...statusCounts] = await Promise.all([
    getBookingsPerDay(monthStart < chartStart ? monthStart : chartStart),
    getLatestBookings(LATEST),
    ...STATUSES.map((status) => countByStatus("bookings", status)),
  ]);

  const since = (start: string) =>
    [...perDay].reduce((sum, [day, total]) => (day >= start ? sum + total : sum), 0);

  const received = [
    { label: "Today", value: since(today) },
    { label: "This week", value: since(weekStart) },
    { label: "This month", value: since(monthStart) },
  ];
  const chart = Array.from({ length: CHART_DAYS }, (_, index) => {
    const day = addDays(chartStart, index);
    return { day, total: perDay.get(day) ?? 0 };
  });

  return (
    <>
      <h1 className="font-serif text-3xl text-forest">Dashboard</h1>

      <section aria-labelledby="received" className="mt-5">
        <h2 id="received" className="text-sm font-semibold text-muted">
          New bookings received
        </h2>
        <div className="mt-2 grid grid-cols-3 gap-2.5 sm:gap-4">
          {received.map(({ label, value }) => (
            <div key={label} className="rounded-[1.125rem] bg-forest p-4 text-cream sm:p-5">
              <p className="text-xs text-cream/75 sm:text-sm">{label}</p>
              <p className="mt-1 text-3xl font-semibold sm:text-4xl">{value.toLocaleString("en")}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="by-status" className="mt-6">
        <h2 id="by-status" className="text-sm font-semibold text-muted">
          All bookings by status
        </h2>
        <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
          {STATUSES.map((status, index) => (
            <Link
              key={status}
              href={`/admin/bookings?status=${status}`}
              className={`${CARD_CLASS} p-4 transition-colors hover:border-gold sm:p-5`}
            >
              <p className="text-xs text-muted sm:text-sm">{status}</p>
              <p className="mt-1 text-2xl font-semibold text-forest">{statusCounts[index].toLocaleString("en")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${CARD_CLASS} mt-6 p-4 sm:p-6`}>
        <h2 className="font-serif text-xl text-forest">Bookings per day, last 30 days</h2>
        <BookingsChart data={chart} />
      </section>

      <section className="mt-8">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-xl text-forest">Latest bookings</h2>
          <Link href="/admin/bookings" className="text-sm font-semibold text-green">
            See all
          </Link>
        </div>
        {latest.length > 0 ? (
          <RecordTable basePath="/admin/bookings" rows={latest.map(bookingRow)} tripLabel="Tour" />
        ) : (
          <p className={`${CARD_CLASS} p-6 text-sm text-muted`}>No bookings yet.</p>
        )}
      </section>
    </>
  );
}
