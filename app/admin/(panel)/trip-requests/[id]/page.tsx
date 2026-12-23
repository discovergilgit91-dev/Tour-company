import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecordStatusForm from "@/components/admin/RecordStatusForm";
import { Card, ContactButtons, DetailList, Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { getTripRequest } from "@/lib/admin/data";
import { formatDate, formatDateTime } from "@/lib/admin/format";
import { TRIP_KIND_LABEL } from "@/lib/admin/records";

export const metadata: Metadata = { title: "Trip request" };

export default async function AdminTripRequestPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const result = await getTripRequest(id);
  const back = { href: "/admin/trip-requests", label: "All trip requests" };

  if (!result.ok) {
    return (
      <>
        <PageTitle title="Trip request" back={back} />
        <Notice message={result.message} />
      </>
    );
  }
  const request = result.data;
  if (!request) notFound();

  const dates =
    request.date_mode === "exact"
      ? `${formatDate(request.start_date)} – ${formatDate(request.end_date)}`
      : "Flexible";
  const isPlan = request.kind === "plan_your_trip";

  return (
    <>
      <PageTitle
        title={request.full_name}
        subtitle={`${TRIP_KIND_LABEL[request.kind] ?? request.kind} · received ${formatDateTime(request.created_at)}`}
        back={back}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <Card>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-lg text-forest">Contact</h2>
              <StatusBadge status={request.status} />
            </div>
            <DetailList
              items={[
                ["Full name", request.full_name],
                ["Phone", request.phone],
                ["Email", request.email],
              ]}
            />
            <div className="mt-4">
              <ContactButtons phone={request.phone} email={request.email} />
            </div>
          </Card>

          <Card>
            <h2 className="mb-2 font-serif text-lg text-forest">Trip</h2>
            <DetailList
              items={[
                ["Form", TRIP_KIND_LABEL[request.kind] ?? request.kind],
                [
                  "Destinations",
                  request.flexible_destination ? "Flexible — open to suggestions" : request.destinations.join(", "),
                ],
                ...(isPlan ? ([["Interests", request.interests.join(", ")]] as [string, string][]) : []),
                ["Dates", dates],
                ["Group size", request.travelers],
                ...(isPlan
                  ? ([["Trip duration", request.duration]] as [string, string][])
                  : ([["Pace", request.pace ? request.pace[0].toUpperCase() + request.pace.slice(1) : ""]] as [string, string][])),
                ["Budget per person", request.budget],
                ["Notes from the visitor", request.message ? <span className="whitespace-pre-wrap">{request.message}</span> : ""],
                ["Agreed to be contacted", request.consent ? "Yes" : "No"],
                ["Last updated", formatDateTime(request.updated_at)],
              ]}
            />
          </Card>
        </div>

        <Card className="self-start lg:sticky lg:top-36">
          <h2 className="mb-4 font-serif text-lg text-forest">Follow-up</h2>
          <RecordStatusForm kind="trip_request" id={request.id} status={request.status} notes={request.notes} />
        </Card>
      </div>
    </>
  );
}
