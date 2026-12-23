import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RecordStatusForm from "@/components/admin/RecordStatusForm";
import { Card, ContactButtons, DetailList, Notice, PageTitle, StatusBadge } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";
import { getBooking } from "@/lib/admin/data";
import { formatDateTime } from "@/lib/admin/format";

export const metadata: Metadata = { title: "Booking" };

const money = (value: unknown) => (typeof value === "number" && value > 0 ? `$${value.toLocaleString()} USD` : "");
const text = (value: unknown) => (typeof value === "string" ? value : "");

export default async function AdminBookingPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const result = await getBooking(id);
  const back = { href: "/admin/bookings", label: "All bookings" };

  if (!result.ok) {
    return (
      <>
        <PageTitle title="Booking" back={back} />
        <Notice message={result.message} />
      </>
    );
  }
  const booking = result.data;
  if (!booking) notFound();
  const details = booking.details ?? {};

  return (
    <>
      <PageTitle title={booking.full_name} subtitle={`Received ${formatDateTime(booking.created_at)}`} back={back} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-6">
          <Card>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-lg text-forest">Contact</h2>
              <StatusBadge status={booking.status} />
            </div>
            <DetailList
              items={[
                ["Full name", booking.full_name],
                ["Phone", booking.phone],
                ["Email", booking.email],
              ]}
            />
            <div className="mt-4">
              <ContactButtons phone={booking.phone} email={booking.email} />
            </div>
          </Card>

          <Card>
            <h2 className="mb-2 font-serif text-lg text-forest">Booking</h2>
            <DetailList
              items={[
                ["Tour", booking.tour_name ?? "General inquiry (no tour picked)"],
                ["Dates", booking.tour_dates ?? ""],
                ["Duration", text(details.duration)],
                ["Route", text(details.route)],
                ["Physical level", text(details.physicalLevel)],
                ["Travellers", String(booking.travelers)],
                ["Price per traveller", money(details.pricePerTraveller)],
                ["Estimated total", money(details.totalPrice)],
                ["Special requests", booking.message ? <span className="whitespace-pre-wrap">{booking.message}</span> : ""],
                ["Agreed to be contacted", booking.consent ? "Yes" : "No"],
                ["Last updated", formatDateTime(booking.updated_at)],
              ]}
            />
          </Card>
        </div>

        <Card className="self-start lg:sticky lg:top-36">
          <h2 className="mb-4 font-serif text-lg text-forest">Follow-up</h2>
          <RecordStatusForm kind="booking" id={booking.id} status={booking.status} notes={booking.notes} />
        </Card>
      </div>
    </>
  );
}
