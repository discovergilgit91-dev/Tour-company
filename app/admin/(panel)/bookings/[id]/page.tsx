import { notFound } from "next/navigation";
import RecordDetail from "@/components/admin/RecordDetail";
import { requireAdmin } from "@/lib/admin/auth";
import { getRecord } from "@/lib/admin/records";

const usd = (amount: number | null) => (amount === null ? null : `$${Number(amount).toLocaleString("en")}`);

export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const booking = await getRecord("bookings", (await params).id);
  if (!booking) notFound();

  return (
    <RecordDetail
      table="bookings"
      record={booking}
      backHref="/admin/bookings"
      backLabel="All bookings"
      fields={[
        ["Tour", booking.tour_name ?? "General inquiry"],
        ["Tour dates", booking.tour_dates],
        ["Travellers", booking.travelers ? String(booking.travelers) : null],
        ["Price per person", usd(booking.price_per_person_usd)],
        ["Estimated total", usd(booking.estimated_total_usd)],
      ]}
    />
  );
}
