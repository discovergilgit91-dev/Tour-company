import type { Metadata } from "next";
import Link from "next/link";
import BookingsChart from "@/components/admin/BookingsChart";
import { BookingList } from "@/components/admin/RecordLists";
import { Card, EmptyState, Notice, PageTitle } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { getDashboardStats } from "@/lib/admin/data";
import { STATUSES, STATUS_LABEL } from "@/lib/admin/records";

export const metadata: Metadata = { title: "Dashboard" };

function StatTile({ label, value, href }: { label: string; value: number; href?: string }) {
  const body = (
    <>
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted">{label}</p>
      <p className="mt-2 font-serif text-3xl tabular-nums text-forest sm:text-4xl">{value.toLocaleString()}</p>
    </>
  );
  const className = "block rounded-2xl border border-forest/10 bg-white p-4 shadow-[0_0.125rem_1rem_rgba(18,36,28,0.05)] sm:p-5";
  return href ? (
    <Link href={href} className={`${className} transition-colors hover:border-green/40`}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

export default async function AdminDashboardPage() {
  await requireAdmin();
  const result = await getDashboardStats();

  return (
    <>
      <PageTitle title="Dashboard" subtitle="Bookings at a glance. Times are Pakistan time." />

      {!result.ok ? (
        <Notice message={result.message} />
      ) : (
        <div className="space-y-6">
          <section aria-labelledby="new-bookings">
            <h2 id="new-bookings" className="mb-3 text-sm font-semibold text-forest">
              New bookings
            </h2>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <StatTile label="Today" value={result.data.today} />
              <StatTile label="This week" value={result.data.week} />
              <StatTile label="This month" value={result.data.month} />
            </div>
          </section>

          <section aria-labelledby="by-status">
            <h2 id="by-status" className="mb-3 text-sm font-semibold text-forest">
              Bookings by status
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {STATUSES.map((status) => (
                <StatTile
                  key={status}
                  label={STATUS_LABEL[status]}
                  value={result.data.byStatus[status]}
                  href={`/admin/bookings?status=${status}`}
                />
              ))}
            </div>
          </section>

          <BookingsChart data={result.data.perDay} />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <Link
              href="/admin/trip-requests?status=new"
              className="flex items-center justify-between rounded-2xl border border-forest/10 bg-white px-5 py-4 text-sm text-forest transition-colors hover:border-green/40"
            >
              <span>New trip requests</span>
              <span className="font-serif text-xl tabular-nums">{result.data.newTripRequests}</span>
            </Link>
            <Link
              href="/admin/chats"
              className="flex items-center justify-between rounded-2xl border border-forest/10 bg-white px-5 py-4 text-sm text-forest transition-colors hover:border-green/40"
            >
              <span>Chats this week</span>
              <span className="font-serif text-xl tabular-nums">{result.data.chatsThisWeek}</span>
            </Link>
          </div>

          <section aria-labelledby="latest">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 id="latest" className="text-sm font-semibold text-forest">
                Latest 10 bookings
              </h2>
              <Link href="/admin/bookings" className="text-sm font-medium text-green hover:text-green-dark">
                View all
              </Link>
            </div>
            {result.data.latest.length > 0 ? (
              <BookingList rows={result.data.latest} />
            ) : (
              <Card>
                <EmptyState text="No bookings yet. New ones from the Book form appear here." />
              </Card>
            )}
          </section>
        </div>
      )}
    </>
  );
}
