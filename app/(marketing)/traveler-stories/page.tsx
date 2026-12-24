import type { Metadata } from "next";
import TravelerStoriesPage from "@/components/TravelerStoriesPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Traveler Stories",
  description:
    "Honest words from the people who've walked the valleys, treks, and heritage sites of Gilgit-Baltistan with us.",
  path: "/traveler-stories",
});

export default function Page() {
  return <TravelerStoriesPage />;
}
