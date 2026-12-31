import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedDestinations from "@/components/destination";
import AboutStory from "@/components/AboutStory";
import UpcomingTours from "@/components/UpcomingTours";
import VehiclesSection from "@/components/VehiclesSection";
import FeaturedEvent from "@/components/FeaturedEvent";
import PartnerSection from "@/components/PartnerSection";
import ClosingCTA from "@/components/ClosingCTA";
import JsonLd from "@/components/JsonLd";
import { DISTRICTS } from "@/lib/districts";
import { homeJsonLd, pageMetadata } from "@/lib/seo";
import { TEAM } from "@/lib/site";
import { getAllTourSlugs } from "@/lib/tourDetails";

type Tour = {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  location: string;
  image_url: string | null;
};

const DESCRIPTION =
  "Locally guided tours, treks and cultural events across Hunza, Skardu, Deosai, Fairy Meadows and the rest of Gilgit-Baltistan — plan a trip or build your own with a local planner.";

export const metadata: Metadata = pageMetadata({
  title: "Vortex Tours — Guided Journeys Through Gilgit-Baltistan",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: "/",
});

export default async function Home() {
  let tours: Tour[] | null = null;
  let error: unknown = null;

  try {
    const supabase = await createClient();
    const result = await supabase.from("tours").select("*").returns<Tour[]>();
    tours = result.data;
    error = result.error;
  } catch (err) {
    error = err;
  }

  return (
    <main className="min-h-screen bg-cream">
      <JsonLd data={homeJsonLd(DESCRIPTION)} />
      <Hero />
      <WhyChooseUs />
      <FeaturedDestinations />
      <AboutStory
        stats={[
          { value: TEAM.members.length, label: "People on our team" },
          { value: getAllTourSlugs().length, label: "Guided tours" },
          { value: DISTRICTS.length, label: "Districts to explore" },
        ]}
      />
      <UpcomingTours />
      <FeaturedEvent />
      <VehiclesSection />

      {!error && tours && tours.length > 0 ? (
        <section className="bg-cream">
          <div className="mx-auto w-full max-w-7xl px-5 section-b sm:px-6 lg:px-8">
            <h3 className="mb-8 font-serif text-2xl text-forest">More tours from our team</h3>
            <div className="card-grid">
              {tours.map((tour) => (
                <article key={tour.id} className="overflow-hidden rounded-[1.75rem] bg-white shadow-sm">
                  {tour.image_url ? (
                    <div className="relative h-56 w-full overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={tour.image_url} alt={tour.title} className="h-full w-full object-cover" />
                    </div>
                  ) : null}

                  <div className="p-6">
                    <p className="mb-2 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-green">
                      {tour.location}
                    </p>

                    <h3 className="font-serif text-xl leading-tight text-forest sm:text-2xl">{tour.title}</h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted">{tour.description}</p>

                    <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4">
                      <span className="font-semibold text-green">${tour.price}</span>
                      <span className="text-xs text-muted">{tour.duration}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ClosingCTA />
      <PartnerSection />
    </main>
  );
}
