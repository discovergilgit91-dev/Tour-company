/** What every guided departure covers — shown on /book and in each tour page's FAQ. */
export const INCLUDED = [
  "Local guide and driver throughout",
  "Accommodation per the itinerary",
  "All meals listed in the itinerary",
  "Airport and city transfers",
  "Permits and park entry fees",
];

export const NOT_INCLUDED = ["International flights", "Travel insurance", "Personal expenses & souvenirs"];

export const CANCELLATION_POLICY =
  "Full terms are shared once your booking is confirmed, but most departures allow free cancellation up to 30 days before the trip starts.";

/** "$1,250" → 1250. Shared by the booking page's estimate and the server's own calculation. */
export function extractPrice(price: string): number {
  const match = price.replace(/,/g, "").match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}
