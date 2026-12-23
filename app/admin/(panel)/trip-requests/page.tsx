import type { Metadata } from "next";
import { TripRequestList } from "@/components/admin/RecordLists";
import { EmptyState, ListToolbar, Notice, PageTitle, Pagination, pageFrom } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { listTripRequests } from "@/lib/admin/data";
import { TRIP_KIND_LABEL, isStatus, type TripRequestKind } from "@/lib/admin/records";

export const metadata: Metadata = { title: "Trip requests" };

const KINDS = Object.keys(TRIP_KIND_LABEL) as TripRequestKind[];

export default async function AdminTripRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; kind?: string; page?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const q = (params.q ?? "").slice(0, 80);
  const status = isStatus(params.status) ? params.status : null;
  const kind = KINDS.find((k) => k === params.kind) ?? null;
  const result = await listTripRequests({ q, status, kind, page: pageFrom(params.page) });

  return (
    <>
      <PageTitle title="Trip requests" subtitle="From Plan Your Trip and Build Your Own Trip, newest first." />
      <ListToolbar
        action="/admin/trip-requests"
        q={q}
        status={status}
        extra={{
          name: "kind",
          value: kind,
          label: "Both forms",
          options: KINDS.map((k) => ({ value: k, label: TRIP_KIND_LABEL[k] })),
        }}
      />

      {!result.ok ? (
        <Notice message={result.message} />
      ) : result.data.rows.length === 0 ? (
        <EmptyState text={q || status || kind ? "No trip requests match these filters." : "No trip requests yet."} />
      ) : (
        <>
          <TripRequestList rows={result.data.rows} />
          <Pagination
            basePath="/admin/trip-requests"
            params={{ q, status, kind }}
            page={result.data.page}
            pageCount={result.data.pageCount}
            total={result.data.total}
          />
        </>
      )}
    </>
  );
}
