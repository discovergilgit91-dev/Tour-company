import type { Metadata } from "next";
import Hero from "@/components/Hero";
import FestivalPage from "@/components/FestivalPage";
import JsonLd from "@/components/JsonLd";
import { EVENTS } from "@/lib/events";
import { breadcrumbJsonLd, eventJsonLd, pageMetadata } from "@/lib/seo";

const FESTIVAL = EVENTS.find((event) => event.slug === "gilgit-cultural-festival")!;
const FESTIVAL_IMAGE = {
  src: "/Images/tours/sword-dance.png",
  alt: "Dancers in traditional dress performing at the Gilgit-Baltistan Cultural Festival",
};
const FESTIVAL_INTRO =
  "Immerse yourself in the vibrant culture, music, and traditional food of Gilgit-Baltistan — a celebration of our heritage and community spirit.";

export const metadata: Metadata = pageMetadata({
  title: "Gilgit-Baltistan Cultural Festival",
  description:
    "Immerse yourself in the vibrant culture, music, and traditional food of Gilgit-Baltistan — a celebration of heritage and community spirit, 12–14 August 2027 in Gilgit City.",
  path: "/tours/gilgit-cultural-festival",
  image: FESTIVAL_IMAGE,
});

export default function GilgitCulturalFestivalPage() {
  return (
    <>
      <JsonLd
        data={[
          eventJsonLd(FESTIVAL, { description: FESTIVAL_INTRO, image: FESTIVAL_IMAGE.src }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Tours & Events", path: "/tours" },
            { name: FESTIVAL.title, path: FESTIVAL.href },
          ]),
        ]}
      />
      <Hero
        eyebrow="FEATURED EVENT"
        title="Gilgit-Baltistan Cultural Festival"
        description={FESTIVAL_INTRO}
        image={FESTIVAL_IMAGE.src}
        imageAlt={FESTIVAL_IMAGE.alt}
        primaryCta={null}
        secondaryCta={null}
        videoCta={{ label: "Watch Festival Highlights" }}
      />
      <FestivalPage />
    </>
  );
}
