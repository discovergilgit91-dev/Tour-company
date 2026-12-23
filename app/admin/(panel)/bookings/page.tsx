import type { Metadata } from "next";
import { BookingList } from "@/components/admin/RecordLists";
import { EmptyState, ListToolbar, Notice, PageTitle, Pagination, pageFrom } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { listBookings } from "@/lib/admin/data";
import { isStatus } from "@/lib/admin/records";

export const metadata: Metadata = { title: "Bookings" };

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const q = (params.q ?? "").slice(0, 80);
  const status = isStatus(params.status) ? params.status : null;
  const result = await listBookings({ q, status, page: pageFrom(params.page) });

  return (
    <>
      <PageTitle title="Bookings" subtitle="Reservations from the Book form, newest first." />
      <ListToolbar action="/admin/bookings" q={q} status={status} />

      {!result.ok ? (
        <Notice message={result.message} />
      ) : result.data.rows.length === 0 ? (
        <EmptyState text={q || status ? "No bookings match these filters." : "No bookings yet."} />
      ) : (
        <>
          <BookingList rows={result.data.rows} />
          <Pagination
            basePath="/admin/bookings"
            params={{ q, status }}
            page={result.data.page}
            pageCount={result.data.pageCount}
            total={result.data.total}
          />
        </>
      )}
    </>
  );
}
