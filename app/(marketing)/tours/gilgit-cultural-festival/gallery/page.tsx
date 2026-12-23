import type { Metadata } from "next";
import Hero from "@/components/Hero";
import FestivalGallery from "@/components/FestivalGallery";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Festival Gallery",
  description:
    "Browse every moment of the Gilgit-Baltistan Cultural Festival — traditional dance, local cuisine, handicrafts, live performances, cultural exhibitions, and community spirit.",
  path: "/tours/gilgit-cultural-festival/gallery",
});

export default function FestivalGalleryPage() {
  return (
    <>
      <Hero
        eyebrow="FESTIVAL GALLERY"
        title="Moments, colors and culture"
        description="Every dance, dish, and handmade craft from the Gilgit-Baltistan Cultural Festival — browse by category or take it all in."
        image="/Images/tours/the-climb-up-from-the-bazaar.png"
        imageAlt="The stone path climbing from Karimabad's bazaar toward Baltit Fort"
        primaryCta={null}
        secondaryCta={null}
      />
      <FestivalGallery />
    </>
  );
}
