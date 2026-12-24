import type { Metadata } from "next";
import BuildYourTripPage from "@/components/BuildYourTripPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Build Your Own Trip",
  description:
    "Pick your own destinations across Gilgit-Baltistan, tell us your dates, pace, and budget, and a local trip planner will turn it into a real itinerary.",
  path: "/build-your-trip",
});

export default function Page() {
  return <BuildYourTripPage />;
}
