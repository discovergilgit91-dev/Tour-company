import { CANCELLATION_POLICY, INCLUDED, NOT_INCLUDED } from "./bookingFacts";
import type { Crumb, JsonLdObject } from "./seo";
import { organizationJsonLd } from "./seo";
import { absoluteUrl } from "./site";
import { TOUR_HERO_IMAGES, formatRupees, groupLabel, type TourDetail } from "./tourDetails";
import { parseDateRange } from "./tripDates";

/** SEO for tour pages, all filled from the tour's own data. */

export type Faq = { question: string; answer: string };

const sentenceList = (items: string[]) =>
  new Intl.ListFormat("en").format(items.map((item) => item[0].toLowerCase() + item.slice(1)));

/** "5 Days / 4 Nights" → "5 days and 4 nights" */
const spokenDuration = (duration: string) => duration.toLowerCase().replace(" / ", " and ");

/**
 * The questions shown on a tour page. Answers use only facts stated elsewhere
 * on the site (tour data, /book and /terms) — nothing here is new information.
 */
export function tourFaqs(tour: TourDetail): Faq[] {
  const stops = tour.route.replace(/ → /g, " to ");
  const groupLimit = tour.groupSize.replace(/^Max /, "").toLowerCase();

  return [
    {
      question: `How much does the ${tour.title} cost?`,
      answer: `${
        tour.groupPrices
          ? `It depends on how many travel together. Per person: ${tour.groupPrices.map((p) => `US$${p.dollars} for ${groupLabel(p)}`).join(", ")}. Pakistani guests pay ${tour.groupPrices.map((p) => `${formatRupees(p.rupees)} for ${groupLabel(p)}`).join(", ")}.`
          : tour.rupees
            ? `US${tour.price} per person for foreign guests, or ${formatRupees(tour.rupees)} per person for Pakistani guests.`
            : `It starts from US${tour.price} per person.`
      } Prices on the site are indicative; your final price is confirmed in writing before you book.`,
    },
    {
      question: "How long is the trip, and when does it run?",
      answer: `It lasts ${spokenDuration(tour.duration)} and the route is ${stops}. ${
        tour.datesToConfirm
          ? "Ask our team to confirm the departure dates before you make travel plans."
          : `The listed departure is ${tour.dateRange}.`
      }`,
    },
    { question: "What is included in the price?", answer: `The price includes: ${sentenceList(INCLUDED)}.` },
    { question: "What is not included?", answer: `Not included: ${sentenceList(NOT_INCLUDED)}.` },
    {
      question: "How difficult is it, and how big is the group?",
      answer: `The physical level is ${tour.level.toLowerCase()}, and the group is limited to ${groupLimit}. Tell us about any health conditions or needs when you send your request.`,
    },
    {
      question: "What happens if the weather or roads are bad?",
      answer:
        "Altitude, weather, road and trail conditions in Gilgit-Baltistan can change quickly, so the itinerary may be adjusted or re-routed for safety.",
    },
    {
      question: "How do I reserve a place, and can I cancel?",
      answer: `Send a reservation request; no payment is taken on the website. A local trip planner replies within one working day, then arranges a deposit and payment plan with you once your spot is confirmed. ${CANCELLATION_POLICY}`,
    },
  ];
}

export function tourCrumbs(tour: TourDetail): Crumb[] {
  return [
    { name: "Home", path: "/" },
    { name: "Tours & Events", path: "/tours" },
    { name: tour.title, path: tour.href },
  ];
}

export function faqJsonLd(faqs: Faq[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** schema.org TouristTrip. Guide names and reviews are left out until the company confirms them. */
export function tourJsonLd(tour: TourDetail): JsonLdObject {
  const url = absoluteUrl(tour.href);
  const image = TOUR_HERO_IMAGES[tour.slug];
  const range = tour.datesToConfirm ? null : parseDateRange(tour.dateRange);
  const isoDay = (date: Date) => date.toISOString().slice(0, 10);

  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.heroDescription,
    url,
    ...(image ? { image: [absoluteUrl(image.src)] } : {}),
    ...(range ? { departureTime: isoDay(range.start), arrivalTime: isoDay(range.end) } : {}),
    provider: organizationJsonLd(),
    offers: tour.groupPrices
      ? tour.groupPrices.flatMap((p) => {
          const group = {
            "@type": "Offer",
            url,
            eligibleQuantity: { "@type": "QuantitativeValue", minValue: p.min, maxValue: p.max, unitText: "people" },
          };
          return [
            { ...group, priceCurrency: "USD", price: String(p.dollars), description: `Price per person, ${groupLabel(p)}` },
            {
              ...group,
              priceCurrency: "PKR",
              price: String(p.rupees),
              description: `Price per person for Pakistani guests, ${groupLabel(p)}`,
            },
          ];
        })
      : [
          {
            "@type": "Offer",
            url,
            priceCurrency: "USD",
            price: tour.price.replace(/[^\d.]/g, ""),
            description: tour.rupees ? "Price per person" : "Starting price per person",
          },
          ...(tour.rupees
            ? [
                {
                  "@type": "Offer",
                  url,
                  priceCurrency: "PKR",
                  price: String(tour.rupees),
                  description: "Price per person for Pakistani guests",
                },
              ]
            : []),
        ],
    itinerary: {
      "@type": "ItemList",
      numberOfItems: tour.itinerary.length,
      itemListElement: tour.itinerary.map((day, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${day.day}: ${day.title}`,
        description: day.description,
      })),
    },
  };
}
