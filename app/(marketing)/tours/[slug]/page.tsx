import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TourDetailPage from "@/components/TourDetailPage";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { faqJsonLd, tourCrumbs, tourFaqs, tourJsonLd } from "@/lib/tourSeo";
import { TOUR_HERO_IMAGES, getAllTourSlugs, getTourDetail } from "@/lib/tourDetails";

export function generateStaticParams() {
  return getAllTourSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourDetail(slug);
  if (!tour) return {};

  return pageMetadata({
    title: `${tour.title} — ${tour.tagline.split(" · ")[0]}`,
    description: tour.heroDescription,
    path: tour.href,
    image: TOUR_HERO_IMAGES[tour.slug],
  });
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = getTourDetail(slug);
  if (!tour) notFound();

  const faqs = tourFaqs(tour);

  return (
    <>
      <JsonLd data={[tourJsonLd(tour), faqJsonLd(faqs), breadcrumbJsonLd(tourCrumbs(tour))]} />
      <TourDetailPage tour={tour} faqs={faqs} />
    </>
  );
}
