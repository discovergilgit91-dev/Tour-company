import type { Metadata } from "next";
import PlanYourTripPage from "@/components/PlanYourTripPage";
import { getSessionProfile } from "@/lib/supabase/session";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Plan Your Trip",
  description:
    "Not sure which tour yet? Tell us what you love, when you're free, and how many are coming — a local trip planner will shape a custom itinerary around you.",
  path: "/plan-your-trip",
});

export default async function Page() {
  const sessionProfile = await getSessionProfile();
  return <PlanYourTripPage sessionProfile={sessionProfile} />;
}
