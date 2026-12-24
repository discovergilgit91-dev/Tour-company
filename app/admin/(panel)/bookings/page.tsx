import RecordList from "@/components/admin/RecordList";
import { requireAdmin } from "@/lib/admin/auth";
import { listRecords, parseFilters } from "@/lib/admin/records";
import { bookingRow } from "@/lib/admin/rows";

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const filters = parseFilters(await searchParams);
  const { rows, total } = await listRecords("bookings", filters);

  return (
    <RecordList
      title="Bookings"
      basePath="/admin/bookings"
      tripLabel="Tour"
      searchHint="Name, phone, email or tour"
      rows={rows.map(bookingRow)}
      total={total}
      {...filters}
    />
  );
}
