/**
 * Shapes shared by the public booking / trip-request forms (client) and the
 * server actions that receive them (lib/submissions/actions.ts). Types only,
 * so importing this from a Client Component pulls in no server code.
 */

export type ContactField = "name" | "email" | "phone";

export type SubmitResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Partial<Record<ContactField, string>> };

/** Every form sends a hidden "website" field: real visitors leave it empty, bots fill it. */
type Honeypot = { website?: string };

export type ReservationSubmission = Honeypot & {
  fullName: string;
  email: string;
  phone: string;
  travellers: number;
  specialRequests: string;
  consent: boolean;
  /** Null for a general inquiry made without picking a tour. */
  tour: {
    slug: string;
    name: string;
    dates: string;
    duration: string;
    route: string;
    physicalLevel: string;
    pricePerTraveller: number;
    totalPrice: number;
    currency: "USD";
    included: string[];
    notIncluded: string[];
  } | null;
};

export type TripRequestSubmission = Honeypot & {
  name: string;
  email: string;
  phone: string;
  interests: string[];
  destinations: string[];
  flexibleDestination: boolean;
  dateMode: "exact" | "flexible";
  startDate: string | null;
  endDate: string | null;
  groupSize: string;
  duration: string;
  budget: string;
  notes: string;
  consent: boolean;
};

export type CustomTripSubmission = Honeypot & {
  name: string;
  email: string;
  phone: string;
  /** Destination display names, e.g. ["Hunza Valley", "Skardu"] — one or more. */
  destinations: string[];
  dateMode: "exact" | "flexible";
  startDate: string | null;
  endDate: string | null;
  groupSize: string;
  pace: "relaxed" | "moderate" | "adventurous";
  budget: string;
  notes: string;
  consent: boolean;
};
