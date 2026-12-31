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
  "Cancel 2 days or more before the trip starts and you get all your money back. Cancel 1 day before and you get 50% back. If you cancel on the day of the trip or later, please ask our team.";

/** "$1,250" → 1250. Shared by the booking page's estimate and the server's own calculation. */
export function extractPrice(price: string): number {
  const match = price.replace(/,/g, "").match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}
