import type { Metadata } from "next";
import BuildYourTripPage from "@/components/BuildYourTripPage";

export const metadata: Metadata = {
  title: "Build Your Own Trip — Discover Gilgit",
  description:
    "Pick your own destinations across Gilgit-Baltistan, tell us your dates, pace, and budget, and a local trip planner will turn it into a real itinerary.",
};

// The form's Server Action (lib/submissions/actions.ts) can wait up to 45s on
// n8n; without this the host would cut it off at its much shorter default.
export const maxDuration = 60;

export default function Page() {
  return <BuildYourTripPage />;
}
