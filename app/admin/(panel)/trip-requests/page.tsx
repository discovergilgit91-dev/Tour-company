import RecordList from "@/components/admin/RecordList";
import { requireAdmin } from "@/lib/admin/auth";
import { listRecords, parseFilters } from "@/lib/admin/records";
import { tripRequestRow } from "@/lib/admin/rows";

export default async function TripRequestsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();
  const filters = parseFilters(await searchParams);
  const { rows, total } = await listRecords("trip_requests", filters);

  return (
    <RecordList
      title="Trip requests"
      basePath="/admin/trip-requests"
      tripLabel="Destinations"
      searchHint="Name, phone, email or message"
      rows={rows.map(tripRequestRow)}
      total={total}
      {...filters}
    />
  );
}
