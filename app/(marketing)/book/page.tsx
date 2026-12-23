import type { Metadata } from "next";
import BookingPage from "@/components/BookingPage";
import { getTourDetail, TOUR_DETAILS } from "@/lib/tourDetails";
import { pageMetadata } from "@/lib/seo";
import { getSessionProfile } from "@/lib/supabase/session";

export function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ tour?: string }>;
}): Promise<Metadata> {
  return searchParams.then(({ tour: slug }) => {
    const tour = slug ? getTourDetail(slug) : undefined;
    // Every /book?tour=… variant is the same form, so they share one canonical.
    return pageMetadata({
      title: tour ? `Reserve ${tour.title}` : "Reserve Your Spot",
      description: tour
        ? `Reserve your place on ${tour.title}, ${tour.dateRange} — ${tour.duration}.`
        : "Reserve your place on a guided tour or seasonal event across Gilgit-Baltistan.",
      path: "/book",
    });
  });
}

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ tour?: string }>;
}) {
  const { tour: slug } = await searchParams;
  const tour = slug ? getTourDetail(slug) ?? null : null;
  const allTours = Object.values(TOUR_DETAILS).map((t) => ({ slug: t.slug, title: t.title }));
  const sessionProfile = await getSessionProfile();

  return <BookingPage tour={tour} allTours={allTours} sessionProfile={sessionProfile} />;
}
