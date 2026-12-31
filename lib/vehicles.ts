/**
 * The kinds of vehicle used on trips, for the homepage section and /vehicles.
 *
 * The list (Corolla, Prado, jeep, van) came from the owner on 2026-12-31. Add a
 * vehicle, seat count, price or photo only once the owner has confirmed it.
 */
export type VehicleKind = "car" | "suv" | "jeep" | "van";

export type Vehicle = {
  /** Also the card's anchor on /vehicles. */
  id: VehicleKind;
  name: string;
  /** Short pill on the card. */
  badge: string;
  /** Total seats, as given by the owner. */
  seats: number;
  /** One line for the homepage card. */
  summary: string;
  /** Where it fits best, for the full page. */
  goodFor: string[];
  /** What to know before choosing it. */
  note: string;
  /** Path under /public of the owner's own photo, with the number plate hidden. Unset: the drawing is shown. */
  photo?: string;
};

export const VEHICLES: Vehicle[] = [
  {
    id: "car",
    name: "Toyota Corolla",
    photo: "/Images/vehicles/toyota-corolla.jpg",
    badge: "Car",
    seats: 5,
    summary: "For couples and small families on the main paved roads.",
    goodFor: ["Gilgit to Hunza on the Karakoram Highway", "City and airport transfers", "Couples and small families"],
    note: "Not suitable for Deosai, the Naltar lakes or other stony tracks.",
  },
  {
    id: "suv",
    name: "Toyota Prado",
    photo: "/Images/vehicles/toyota-prado.jpg",
    badge: "4×4",
    seats: 7,
    summary: "For rough mountain roads, high plains and longer trips.",
    goodFor: ["Deosai National Park", "Naltar Valley and its lakes", "Longer trips that mix paved and rough roads"],
    note: "Rain and snow can still close high roads, so we check the route before you leave.",
  },
  {
    id: "jeep",
    name: "Jeep",
    photo: "/Images/vehicles/jeep.jpg",
    badge: "4×4",
    seats: 8,
    summary: "For steep, narrow and stony mountain tracks.",
    goodFor: ["Steep and narrow village tracks", "Stony tracks to lakes and side valleys", "Short off-road trips"],
    note: "For Fairy Meadows you change to a local jeep at Raikot Bridge. Other vehicles are not allowed on that track.",
  },
  {
    id: "van",
    name: "Van",
    badge: "Groups",
    seats: 18,
    summary: "For bigger families and groups who want to travel together.",
    goodFor: ["Families and friends in one vehicle", "Gilgit, Hunza and Skardu by the main roads", "Groups with more luggage"],
    note: "For rough tracks, the group changes to 4×4s or jeeps.",
  },
];

export const VEHICLES_PATH = "/vehicles";

/** Which vehicle suits which well-known route. Must agree with the place guides (lib/placeGuides.ts). */
export const ROUTE_VEHICLES: { route: string; href: string; vehicle: string; why: string }[] = [
  { route: "Hunza Valley", href: "/destinations/hunza", vehicle: "Car or van", why: "Paved Karakoram Highway" },
  { route: "Fairy Meadows", href: "/destinations/fairy-meadows", vehicle: "Local jeep, then a walk", why: "Private cars are not allowed on the track" },
  { route: "Deosai", href: "/destinations/deosai-plains", vehicle: "4×4", why: "High, rough road" },
  { route: "Naltar Valley", href: "/destinations/naltar-valley", vehicle: "4×4", why: "Narrow, stony track to the lakes" },
];
