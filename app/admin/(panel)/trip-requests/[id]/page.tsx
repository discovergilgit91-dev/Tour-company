import { notFound } from "next/navigation";
import RecordDetail from "@/components/admin/RecordDetail";
import { requireAdmin } from "@/lib/admin/auth";
import { getRecord } from "@/lib/admin/records";
import { destinationsLabel, tripDatesLabel } from "@/lib/admin/rows";

export default async function TripRequestPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const request = await getRecord("trip_requests", (await params).id);
  if (!request) notFound();

  const isCustom = request.type === "custom";

  return (
    <RecordDetail
      table="trip_requests"
      record={request}
      backHref="/admin/trip-requests"
      backLabel="All trip requests"
      fields={[
        ["Form", isCustom ? "Build Your Own Trip" : "Plan Your Trip"],
        ["Destinations", destinationsLabel(request)],
        ["Dates", tripDatesLabel(request)],
        ["Group size", request.group_size],
        // Each form asks a slightly different set of questions.
        isCustom ? ["Pace", request.pace] : ["Duration", request.duration],
        ["Budget", request.budget],
        ...(isCustom ? [] : [["Interests", request.interests.join(", ")] as [string, string]]),
      ]}
    />
  );
}
