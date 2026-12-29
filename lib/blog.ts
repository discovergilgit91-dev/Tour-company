/**
 * Blog posts, kept as plain typed data (same approach as lib/destinations.ts
 * and lib/tourDetails.ts) — no CMS or database. To add a post, append an
 * entry to RAW_POSTS; the listing, the post page, the footer and the sitemap-
 * style helpers below all pick it up. Newest posts are shown first.
 *
 * Every factual statement here is taken from content already on the site
 * (destination guide notes, tour pages, the booking page FAQs) — keep it that
 * way, and update the post if the underlying page changes. A fact from outside
 * the site links to its source.
 *
 * Body text supports one piece of inline markup: [label](/internal/path) renders
 * as a real link to a page on this site, and [label](https://…) as a link to an
 * outside source (see BlogPostPage). Link the first
 * natural mention of a destination or tour, not every mention.
 */

import type { DistrictSlug } from "./districts";

export type BlogCategory = "Planning" | "Trekking" | "Nature" | "Good to Know";

export const BLOG_CATEGORIES: BlogCategory[] = ["Planning", "Trekking", "Nature", "Good to Know"];

/** One block of article body. Kept deliberately simple — a markdown-like structure without a parser. */
export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "callout"; title: string; text: string };

export type BlogRelatedLink = { label: string; href: string; description: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  /** ISO date, YYYY-MM-DD. */
  publishDate: string;
  /** Derived from the body, e.g. "4 min read". */
  readTime: string;
  /** Derived: whole minutes behind `readTime` (never less than 1). */
  readMinutes: number;
  /** Derived: words in the article body. */
  wordCount: number;
  featuredImage: string;
  /** Intrinsic pixel size of the featured image — used for the Open Graph image tags. */
  featuredImageSize: { width: number; height: number };
  /** Describes what the photo shows (not the post title). */
  featuredImageAlt: string;
  /** Search/social title, when the on-page title is too long for ~60 characters with the site name. Falls back to `title`. */
  seoTitle?: string;
  /** Meta description, written for search results (≤ 160 characters). */
  seoDescription: string;
  /** A short set of search keywords specific to this post. */
  keywords: string[];
  /** District pages this article is "related reading" for — tag a post about a district's culture, food or places. */
  districts?: DistrictSlug[];
  /** ISO date of the last substantive edit, if different from `publishDate`. Bump it when a post is revised. */
  modifiedDate?: string;
  body: BlogBlock[];
  /** "Plan it" links shown under the article. */
  related: BlogRelatedLink[];
};

type RawPost = Omit<BlogPost, "readTime" | "readMinutes" | "wordCount">;

const RAW_POSTS: RawPost[] = [
  {
    slug: "islamabad-to-hunza",
    districts: ["hunza", "gilgit"],
    title: "Islamabad to Hunza: should you fly or go by road?",
    excerpt:
      "Flying to Gilgit and driving on is the quickest way, but flights are often cancelled. By road, allow two days. Here are the times, fares and seasonal closures for both.",
    category: "Planning",
    publishDate: "2026-12-29",
    featuredImage: "/Images/tours/juction-point.png",
    featuredImageSize: { width: 2172, height: 724 },
    featuredImageAlt: "A mountain road curving above a turquoise river where it meets a grey one, with snowy peaks behind",
    seoTitle: "Islamabad to Hunza: Flight or Road?",
    seoDescription:
      "Fly to Gilgit in about an hour, then drive about 2.5 hours to Hunza. By road from Islamabad, allow two days. Times, fares, Babusar Pass and safety.",
    keywords: ["Islamabad to Hunza", "Islamabad to Hunza by road", "Islamabad to Gilgit flight", "Babusar Pass open", "Karakoram Highway"],
    body: [
      {
        type: "p",
        text: "Fly if you are short of time: Islamabad to Gilgit takes about an hour, and [Karimabad](/destinations/karimabad) in Hunza is about two and a half hours further by road. Go by road if your dates are fixed or your budget is small, and allow two days. Flights depend on the weather, so keep a spare day at each end if you fly.",
      },
      {
        type: "callout",
        title: "Checked on 29 December 2026",
        text: "Fares, flight schedules and road conditions change quickly. Check them again in the week you travel.",
      },
      { type: "h2", text: "How do the two compare?" },
      {
        type: "list",
        items: [
          "Flight and car: about an hour in the air, then about two and a half hours by road from Gilgit",
          "Car all the way: about 700 km and [16 to 19 hours of driving](https://gilgitbaltistandiscoveries.com/2026/10/29/karakoram-highway-road-trip-guide/) through Besham, best split over two days",
          "Bus to Gilgit: [16 to 18 hours](https://sastaticketprice.com/islamabad-to-gilgit-ticket-price/), then the road to Hunza",
        ],
      },
      { type: "h2", text: "How much does each one cost?" },
      {
        type: "p",
        text: "A bus to Gilgit costs about [Rs 3,760 to 4,500 one way](https://sastaticketprice.com/islamabad-to-gilgit-ticket-price/). A flight costs about [Rs 23,000 to 35,000 one way](https://passagetopakistan.pk/hunza-tour-cost-2026/), by one operator's estimate. Our [Hunza trip cost guide](/blog/hunza-trip-cost) adds these to the price of a tour.",
      },
      { type: "h2", text: "How reliable are flights to Gilgit?" },
      {
        type: "p",
        text: "Not very, so plan for a cancellation. Planes do not fly when cloud is low, and [cancellations are common in winter and the months either side of summer](https://exploreajk.com/blog/how-to-get-to-skardu-gilgit-flights-roads). Don't book your international flight home for the same day as your flight from Gilgit.",
      },
      { type: "h2", text: "Which road should you take?" },
      { type: "h3", text: "Naran and Babusar Pass, in summer only" },
      {
        type: "p",
        text: "This is the shorter road, and it saves about two to three hours on the way to Gilgit. The pass is 4,173 metres high. It usually opens in late May or June and closes with the first heavy snow. In 2026 it [closed on 11 October](https://gilgitbaltistandiscoveries.com/2026/10/29/karakoram-highway-road-trip-guide/).",
      },
      { type: "h3", text: "Besham and the Karakoram Highway, all year" },
      {
        type: "p",
        text: "This road stays open in winter, though snow and landslides can hold you up. Before you choose it, read the safety advice below.",
      },
      { type: "h2", text: "Is the road from Islamabad safe?" },
      {
        type: "p",
        text: "Governments warn about part of it. The UK [advises against all travel](https://gov.uk/foreign-travel-advice/pakistan/regional-risks) on the Karakoram Highway between Mansehra and Chilas, through Battagram, Besham and Dasu. The Babusar road joins the highway at Chilas, beyond that stretch. The UK also advises against using the highway at night.",
      },
      {
        type: "p",
        text: "Going against your government's advice can cancel your travel insurance. If this applies to you, fly to Gilgit, or ask your insurer before you book the road.",
      },
      { type: "h2", text: "Where should you stop for the night?" },
      {
        type: "p",
        text: "Many travellers stop at Chilas, or at Naran when the Babusar road is open. Start early, and reach your hotel before dark. From Chilas, Gilgit is about three hours away.",
      },
      { type: "h2", text: "Which one suits our tours?" },
      {
        type: "p",
        text: "Our [Blossoms of Hunza](/tours/hunza-spring) tour starts and ends in Gilgit, so either works. It runs in April, when Babusar Pass is normally closed. Not sure what to book? [Send us your dates](/plan-your-trip) and a local planner will help.",
      },
    ],
    related: [
      {
        label: "How much does a Hunza trip cost?",
        href: "/blog/hunza-trip-cost",
        description: "Tour prices, fares and full totals from Islamabad.",
      },
      {
        label: "Permits, visas and safety for foreigners",
        href: "/blog/gilgit-baltistan-permits-safety",
        description: "What you need before you travel, and what governments advise.",
      },
      {
        label: "Hunza Valley travel guide",
        href: "/destinations/hunza",
        description: "Forts, lakes, food and how to get there.",
      },
    ],
  },

  {
    slug: "hunza-or-skardu",
    districts: ["hunza", "skardu"],
    title: "Hunza or Skardu: which should you visit first?",
    excerpt:
      "Choose Hunza for old forts, villages and an easy first trip. Choose Skardu for lakes, cold deserts and the Deosai Plains. Here is how they differ, and how to see both.",
    category: "Planning",
    publishDate: "2026-12-29",
    featuredImage: "/Images/tours/skardu.png",
    featuredImageSize: { width: 1594, height: 986 },
    featuredImageAlt: "Red-roofed cottages and golden poplars reflected in a still lake below a mountainside",
    seoTitle: "Hunza or Skardu: Which to Visit First?",
    seoDescription:
      "Hunza suits a first trip, with forts, villages and spring blossom. Skardu suits lakes, cold deserts and Deosai. Compare seasons, travel and days needed.",
    keywords: ["Hunza or Skardu", "Hunza vs Skardu", "Skardu or Hunza first trip", "Hunza and Skardu itinerary", "Gilgit to Skardu road"],
    body: [
      {
        type: "p",
        text: "For a first trip, choose [Hunza](/destinations/hunza): its forts, villages and viewpoints are close together, and it has more to see in spring. Choose [Skardu](/destinations/skardu) if you want lakes, cold deserts and the wide plains of Deosai, and can travel in summer. With eight days or more, you can see both.",
      },
      { type: "h2", text: "What is the difference?" },
      { type: "h3", text: "Hunza" },
      {
        type: "list",
        items: [
          "Known for: [Baltit Fort](/destinations/baltit-fort) and [Altit Fort](/destinations/altit-fort), [Attabad Lake](/destinations/attabad-lake) and the [Passu Cones](/destinations/passu-cones)",
          "Best months: late March to April for blossom, and September to October for autumn colour",
          "Getting there: about two and a half hours by road from Gilgit",
        ],
      },
      { type: "h3", text: "Skardu" },
      {
        type: "list",
        items: [
          "Known for: the [Katpana cold desert](/destinations/skardu-katpana), [Kachura Lake](/destinations/kachura-lake), [Shigar](/destinations/shigar) and the [Deosai Plains](/destinations/deosai-plains)",
          "Best months: June to August for lakes and treks, and September to October for golden poplars",
          "Getting there: fly from Islamabad, or go by road from the Karakoram Highway near Jaglot",
        ],
      },
      { type: "h2", text: "Which is better for you?" },
      {
        type: "list",
        items: [
          "First visit to the north: Hunza",
          "Travelling in March or April: Hunza, for the blossom",
          "Travelling in July or August: Skardu, because the road to Deosai is open",
          "Forts, old villages and local culture: Hunza",
          "Lakes, dunes and open plains: Skardu",
          "Families who want short drives: Hunza",
          "Only three or four days: whichever one you can reach directly. Don't try both",
        ],
      },
      { type: "h2", text: "Which is easier to reach?" },
      {
        type: "p",
        text: "Skardu has flights from Islamabad that take [about an hour](https://exploreajk.com/blog/how-to-get-to-skardu-gilgit-flights-roads). For Hunza you fly to Gilgit and then drive. Both flights depend on the weather, so keep a spare day. Our guide to [getting from Islamabad to Hunza](/blog/islamabad-to-hunza) compares the flight and the road.",
      },
      { type: "h2", text: "Can you visit both in one trip?" },
      {
        type: "p",
        text: "Yes. Gilgit to Skardu is [about four hours on a paved road](https://exploreajk.com/blog/how-to-get-to-skardu-gilgit-flights-roads), so you can join the two through Gilgit. A simple plan for eight days:",
      },
      {
        type: "list",
        items: [
          "Day 1: arrive in Gilgit and drive to Karimabad",
          "Day 2: Baltit Fort, Altit Fort and the old villages",
          "Day 3: Attabad Lake and Passu",
          "Day 4: drive back to Gilgit",
          "Day 5: drive to Skardu",
          "Day 6: Shigar, or Deosai in summer",
          "Day 7: Kachura Lake and the Katpana desert",
          "Day 8: fly home from Skardu, or start the drive back",
        ],
      },
      {
        type: "p",
        text: "Add a spare day in case your flight is cancelled.",
      },
      { type: "h2", text: "What about winter?" },
      {
        type: "p",
        text: "Both are cold, and many services close. Deosai is shut under snow until about July. In Hunza, Baltit Fort can be visited all year. See [the best time to visit Gilgit-Baltistan](/blog/best-time-to-visit-gilgit-baltistan) for each season.",
      },
      {
        type: "p",
        text: "Still can't choose? [Tell us your dates](/plan-your-trip) and what you enjoy, and a local planner will suggest a route.",
      },
    ],
    related: [
      {
        label: "Blossoms of Hunza tour",
        href: "/tours/hunza-spring",
        description: "Five days in Hunza, 8 to 12 April 2027.",
      },
      {
        label: "Skardu Cold Desert Expedition",
        href: "/tours/skardu-cold-desert",
        description: "Skardu, the Sarfaranga desert and Shigar.",
      },
      {
        label: "Islamabad to Hunza: fly or go by road?",
        href: "/blog/islamabad-to-hunza",
        description: "Times, fares and seasonal closures.",
      },
    ],
  },

  {
    slug: "gilgit-baltistan-permits-safety",
    districts: ["gilgit", "hunza", "skardu"],
    title: "Do foreigners need a permit for Gilgit-Baltistan, and is it safe?",
    excerpt:
      "Foreign visitors need a visa, but usually no special permit for Hunza, Skardu or Fairy Meadows. Some border areas and big treks do need one. Here is what to arrange, and what governments advise.",
    category: "Good to Know",
    publishDate: "2026-12-29",
    featuredImage: "/Images/tours/view-over-karimabad.png",
    featuredImageSize: { width: 1200, height: 896 },
    featuredImageAlt: "Green Hunza Valley and its river seen through the carved wooden arches of a balcony, with snowy peaks beyond",
    seoTitle: "Gilgit-Baltistan Permits & Safety for Foreigners",
    seoDescription:
      "Foreigners need a Pakistan visa but usually no special permit for Hunza, Skardu or Fairy Meadows. Which areas need one, and what governments advise.",
    keywords: ["Gilgit-Baltistan permit for foreigners", "Hunza NOC", "Is Hunza safe", "Pakistan tourist visa 2026", "K2 base camp permit"],
    body: [
      {
        type: "p",
        text: "You need a visa for Pakistan, but [Hunza](/destinations/hunza), [Skardu](/destinations/skardu) and [Fairy Meadows](/destinations/fairy-meadows) are [generally open to foreign visitors without a special permit](https://adventureplanners.net/faq/is-a-no-objection-certificate-noc-required-for-travel-to-gilgit-baltistan). Areas close to a border and some long treks do need one. On safety, read your own government's advice before you book, because it warns about some roads and regions.",
      },
      {
        type: "callout",
        title: "Checked on 29 December 2026",
        text: "Visa, permit and safety rules change, sometimes without notice. This is a guide, not official advice. Confirm everything with the official source for your passport.",
      },
      { type: "h2", text: "Do you need a visa?" },
      {
        type: "p",
        text: "Most foreign visitors do. Apply on the government's [online visa system](https://visa.nadra.gov.pk). The free visa that 126 nationalities could get before arrival was [suspended on 1 January 2026](https://en.wikipedia.org/wiki/Visa_policy_of_Pakistan), so older travel guides may be wrong. Expect to pay a fee that depends on your nationality.",
      },
      {
        type: "p",
        text: "Processing takes about 7 to 10 business days by that account, and [up to 20 by another](https://easyvisa.pk/pakistan-new-visa-policy). Apply at least four weeks before you travel, and wait for the visa before you pay for flights.",
      },
      { type: "h2", text: "Where do you need a permit?" },
      {
        type: "list",
        items: [
          "Near the borders: a permit is needed within [10 miles of the Chinese and Afghan borders and 5 miles of the Line of Control](https://travelwithmoazam.com/trekking-permits-noc-pakistan/), away from official crossings",
          "K2 base camp and the Baltoro Glacier: a trekking permit, and a trekking visa instead of a tourist visa",
          "High peaks: a climbing permit for any peak above 6,500 metres",
          "National parks such as Deosai: an entry fee",
        ],
      },
      {
        type: "p",
        text: "Sources disagree about some remote valleys, including Chapursan and Shimshal. Ask before you plan a route there. The UK government says a trekking permit [can take up to two months](https://gov.uk/foreign-travel-advice/pakistan/regional-risks), so start early.",
      },
      {
        type: "p",
        text: "On our guided tours, permits and park entry fees are [included in the price](/blog/whats-included-on-a-vortex-tours-trip). Your visa is not.",
      },
      { type: "h2", text: "What should you carry?" },
      {
        type: "list",
        items: [
          "Your original passport and a printed copy of your visa",
          "Several photocopies of both, for checkpoints",
          "Your hotel booking or tour confirmation",
          "Your travel insurance details",
        ],
      },
      {
        type: "p",
        text: "The UK government says all foreign nationals [must register with the local authorities](https://gov.uk/foreign-travel-advice/pakistan/regional-risks) when they visit Gilgit-Baltistan. Ask your hotel or guide how this will be done.",
      },
      { type: "h2", text: "Is Gilgit-Baltistan safe?" },
      {
        type: "p",
        text: "No one can promise that, and we are a tour company, so check independent advice too. This is what two governments said when we checked:",
      },
      {
        type: "list",
        items: [
          "United Kingdom: [no warning against travel to Gilgit, Hunza or Skardu towns](https://gov.uk/foreign-travel-advice/pakistan/regional-risks), but it advises against all travel on the Karakoram Highway between Mansehra and Chilas",
          "United States: [Level 3, reconsider travel](https://travel.state.gov/en/international-travel/travel-advisories/pakistan.html) for the whole country. It says do not travel to Khyber Pakhtunkhwa, which the road from Islamabad to Gilgit crosses, or to the Line of Control area",
        ],
      },
      {
        type: "p",
        text: "Going against your government's advice can cancel your travel insurance. Our guide to [getting from Islamabad to Hunza](/blog/islamabad-to-hunza) explains which routes avoid the stretch the UK warns about.",
      },
      { type: "h2", text: "What are the everyday risks?" },
      {
        type: "list",
        items: [
          "Mountain roads: landslides and snow can close them. Travel by day and keep a spare day",
          "Flights: Gilgit and Skardu flights are often cancelled in bad weather",
          "Altitude: Khunjerab Pass and Deosai are above 4,000 metres. Go up slowly and rest if you feel ill",
          "Trekking: never walk alone, and stay on known routes",
        ],
      },
      {
        type: "p",
        text: "Have a question about your own route? [Ask a local planner](/plan-your-trip) before you book.",
      },
    ],
    related: [
      {
        label: "Islamabad to Hunza: fly or go by road?",
        href: "/blog/islamabad-to-hunza",
        description: "Times, fares and which road to take.",
      },
      {
        label: "What's included on a Vortex Tours trip",
        href: "/blog/whats-included-on-a-vortex-tours-trip",
        description: "Guides, stays, meals, permits and what to arrange yourself.",
      },
      {
        label: "Hunza or Skardu?",
        href: "/blog/hunza-or-skardu",
        description: "Which one to visit first, and how to see both.",
      },
    ],
  },

  {
    slug: "hunza-trip-cost",
    districts: ["hunza"],
    title: "How much does a Hunza trip cost in 2027?",
    excerpt:
      "Our five-day Hunza tour costs Rs 20,000 to 30,000 per person for Pakistani guests and US$73 to 110 for foreign guests, depending on group size. Here is what that covers, and what getting to Gilgit adds.",
    category: "Planning",
    publishDate: "2026-12-29",
    featuredImage: "/Images/tours/hunza-valley.png",
    featuredImageSize: { width: 1672, height: 941 },
    featuredImageAlt: "Snow-covered peaks above golden poplars and red autumn orchards in Hunza Valley",
    seoTitle: "Hunza Trip Cost 2027: 5-Day Tour Price",
    seoDescription:
      "A five-day Hunza tour from Gilgit costs Rs 20,000 to 30,000 for Pakistani guests or US$73 to 110 for foreigners, with hotel, car, food and guide.",
    keywords: ["Hunza trip cost 2027", "Hunza tour price", "Hunza tour package 5 days", "Islamabad to Gilgit fare", "Hunza budget"],
    body: [
      {
        type: "p",
        text: "Our five-day [Blossoms of Hunza](/tours/hunza-spring) tour costs Rs 30,000 for one Pakistani guest or US$110 for one foreign guest. In a group, each person pays less: from Rs 20,000 or US$73. Hotel, car, food and a local guide are included. The tour starts and ends in Gilgit, so add your travel to Gilgit and back.",
      },
      {
        type: "callout",
        title: "Prices checked on 29 December 2026",
        text: "Bus and air fares change often, so check them again before you book. We confirm your final tour price in writing before you book.",
      },
      { type: "h2", text: "How much does a group pay?" },
      {
        type: "p",
        text: "The more people travel together, the less each person pays:",
      },
      {
        type: "list",
        items: [
          "1 person: Rs 30,000 or US$110",
          "2 to 4 people: Rs 25,000 or US$92 each",
          "5 to 8 people: Rs 22,000 or US$81 each",
          "9 to 12 people: Rs 20,000 or US$73 each",
        ],
      },
      {
        type: "p",
        text: "Rupee prices are for Pakistani guests and dollar prices are for foreign guests. The largest group is 12 people. [Reserve your places](/book?tour=hunza-spring).",
      },
      { type: "h2", text: "What does the tour price include?" },
      {
        type: "list",
        items: [
          "Four nights in a hotel",
          "Car and driver for the whole trip, with transfers in Gilgit",
          "Meals listed in the itinerary",
          "A local guide",
          "Permits and park entry fees",
        ],
      },
      { type: "h2", text: "What is not included?" },
      {
        type: "list",
        items: [
          "Your travel to Gilgit and back",
          "International flights",
          "Travel insurance",
          "Shopping and other personal expenses",
        ],
      },
      { type: "h2", text: "How much does it cost to reach Gilgit from Islamabad?" },
      {
        type: "list",
        items: [
          "By bus: about Rs 3,760 to 4,500 one way, and 16 to 18 hours on the road, on [one fare list](https://sastaticketprice.com/islamabad-to-gilgit-ticket-price/)",
          "By air: about Rs 23,000 to 35,000 one way, as [one tour operator estimates](https://passagetopakistan.pk/hunza-tour-cost-2026/). [Another travel guide](https://itsalexabroad.com/how-to-visit-hunza-and-gilgit/) puts a return ticket lower, at €100 to 150. The flight takes about an hour",
        ],
      },
      {
        type: "p",
        text: "Flights to Gilgit depend on the weather. Keep a spare day at each end, and some money for an extra hotel night.",
      },
      { type: "h2", text: "What is the total from Islamabad?" },
      {
        type: "p",
        text: "These totals add the tour price and a return ticket for one person travelling alone, using the bus fares and the higher air fares above. Dollar amounts use about Rs 276 to the dollar, the [interbank rate on 11 December 2026](https://mettisglobal.news/PKR-extends-gains-against-USD-settles-at-27626-65601).",
      },
      {
        type: "list",
        items: [
          "Pakistani guest, by bus: about Rs 37,500 to 39,000",
          "Pakistani guest, by air: about Rs 76,000 to 100,000",
          "Foreign guest, by bus: about US$137 to 143",
          "Foreign guest, by air: about US$277 to 364",
        ],
      },
      { type: "h2", text: "Do solo travellers pay more?" },
      {
        type: "p",
        text: "Yes, compared with a group. You can come alone, and one person pays Rs 30,000 or US$110.",
      },
      { type: "h2", text: "How can I spend less?" },
      {
        type: "list",
        items: [
          "Come as a group. Five Pakistani friends pay Rs 22,000 each instead of Rs 30,000, and five foreign friends pay US$81 each instead of US$110",
          "Take the bus one way or both ways. It is the biggest saving",
          "Travel outside the busiest weeks. Blossom season and summer fill up first",
          "Book early, so you can choose cheaper seats",
        ],
      },
      {
        type: "p",
        text: "Want a different route or more days? [Send us your plans](/plan-your-trip) and a local planner will reply with a price.",
      },
    ],
    related: [
      {
        label: "Blossoms of Hunza tour",
        href: "/tours/hunza-spring",
        description: "Five days, 8 to 12 April 2027, Rs 20,000 to 30,000 or US$73 to 110.",
      },
      {
        label: "Hunza blossom season 2027",
        href: "/blog/hunza-blossom-season",
        description: "Which villages flower first, and how to choose your dates.",
      },
      {
        label: "Hunza Valley travel guide",
        href: "/destinations/hunza",
        description: "Forts, lakes, food and how to get there.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------ */
  {
    slug: "hunza-blossom-season",
    districts: ["hunza"],
    title: "Hunza blossom season 2027: when and where to see it",
    excerpt:
      "Blossom climbs the valley from mid-March to late April. Which villages flower first, how to choose your dates, and what to do if the bloom is early or late.",
    category: "Planning",
    publishDate: "2026-12-28",
    featuredImage: "/Images/tours/hunza-blossom.png",
    featuredImageSize: { width: 1537, height: 1023 },
    featuredImageAlt: "Pink blossom on green terraces below Altit Fort, with steep mountains behind",
    seoTitle: "Hunza Blossom Season 2027: Dates by Village",
    seoDescription:
      "Hunza blossom usually starts in mid-March in the lower valley, peaks around Karimabad in late March to early April, and reaches Gulmit and Passu in April.",
    keywords: [
      "Hunza blossom season 2027",
      "Hunza cherry blossom dates",
      "Hunza apricot blossom",
      "Karimabad blossom",
      "Gulmit blossom",
    ],
    body: [
      {
        type: "p",
        text: "Hunza's blossom usually runs from mid-March to late April. It starts in the lower valley, reaches Karimabad and Altit in late March and early April, and arrives in Gulmit and Passu in April. For one trip in 2027, the last week of March to the first ten days of April is the safest choice.",
      },
      {
        type: "callout",
        title: "These dates are a forecast",
        text: "Nobody can promise bloom dates months ahead. A warm or cold spring moves them, so treat every date here as a guide and check again in early March.",
      },
      { type: "h2", text: "When does each village bloom?" },
      {
        type: "p",
        text: "Height decides the order. Low, sunny slopes flower first and higher villages follow. These are the usual windows:",
      },
      {
        type: "list",
        items: [
          "Lower Hunza: Aliabad and below, from mid-March",
          "Central Hunza: Karimabad, Altit and Ganish, late March to early April",
          "Upper Hunza: Gulmit and Passu, from early or mid-April, sometimes to late April",
        ],
      },
      {
        type: "p",
        text: "Two recent springs fit this pattern. In 2026, [The Express Tribune](https://tribune.com.pk/story/2600480/hunza-valley-gears-up-for-breathtaking-cherry-blossom-season) gave the main season as mid-March to mid-April, with higher places near [Attabad Lake](/destinations/attabad-lake) flowering later. In 2025, [Dawn](https://www.dawn.com/news/1904046) reported on 14 April that the blossom in Gulmit was at its peak.",
      },
      { type: "h2", text: "How long does the blossom last?" },
      {
        type: "p",
        text: "The full display lasts about two to three weeks, and a single orchard is at its best for less time than that. Wind and rain can bring the petals down early. Because the bloom moves uphill, you can often find fresh blossom by driving to a higher or lower village.",
      },
      { type: "h2", text: "Is it cherry or apricot blossom?" },
      {
        type: "p",
        text: "Many people search for cherry blossom, but most of what you see in Hunza is apricot. The flowers are white to pale pink. Cherry, almond, apple and pear trees flower in the valley too.",
      },
      { type: "h2", text: "Where are the best places to see it?" },
      {
        type: "list",
        items: [
          "Karimabad: terraced orchards below [Baltit Fort](/destinations/baltit-fort), with Rakaposhi across the valley",
          "Altit: orchards beside [Altit Fort](/destinations/altit-fort) and the old village",
          "Duikar: a high viewpoint where you look down on the flowering terraces at sunrise",
          "Gulmit and Passu: a good choice from mid-April, close to the [Passu Cones](/destinations/passu-cones)",
        ],
      },
      { type: "h2", text: "Which dates should I choose?" },
      {
        type: "list",
        items: [
          "Mid to late March: stay in lower Hunza, and expect some trees to be bare",
          "Late March to 10 April: base yourself in [Karimabad](/destinations/karimabad)",
          "Mid to late April: spend more nights in Gulmit and Passu",
          "May: the blossom is usually over, so come for green orchards instead",
        ],
      },
      {
        type: "p",
        text: "Prefer to join a group? Our [Blossoms of Hunza](/tours/hunza-spring) tour runs from 8 to 12 April 2027: five days with Baltit Fort, Altit Fort, sunrise at Duikar and a day in Gulmit and Passu, where the bloom comes later.",
      },
      { type: "h2", text: "What is the weather like?" },
      {
        type: "p",
        text: "Days are often between 10 and 20°C, and nights are cold. Bring warm layers and a rain jacket. Flights between Islamabad and Gilgit depend on the weather, so keep a spare day at each end of your trip.",
      },
      {
        type: "p",
        text: "Want help matching your dates to the bloom? [Send us your plans](/plan-your-trip) and a local planner will suggest the right villages.",
      },
    ],
    related: [
      {
        label: "Blossoms of Hunza tour",
        href: "/tours/hunza-spring",
        description: "Five days in Karimabad, Altit, Gulmit and Passu, 8 to 12 April 2027.",
      },
      {
        label: "Plan your trip",
        href: "/plan-your-trip",
        description: "Share your dates, and a local planner matches them to the right villages.",
      },
      {
        label: "Hunza Valley travel guide",
        href: "/destinations/hunza",
        description: "Forts, lakes, food and how to get there.",
      },
      {
        label: "Karimabad",
        href: "/destinations/karimabad",
        description: "The best base for the late March and early April bloom.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "best-time-to-visit-gilgit-baltistan",
    title: "The best time to visit Gilgit-Baltistan",
    excerpt:
      "Spring blossom, summer high country, autumn gold and winter skiing — which months open which valleys, from our guides' notes on every destination.",
    category: "Planning",
    publishDate: "2026-10-06",
    modifiedDate: "2026-12-28",
    featuredImage: "/Images/tours/borith-seabuckthorn-october.png",
    featuredImageSize: { width: 1248, height: 832 },
    featuredImageAlt: "Orange sea-buckthorn berries in October with snow-capped peaks beyond",
    seoDescription:
      "Month-by-month guide to Gilgit-Baltistan: Hunza blossom in spring, Fairy Meadows and Khunjerab in summer, autumn gold, and Naltar skiing in winter.",
    keywords: [
      "best time to visit Gilgit-Baltistan",
      "Hunza blossom season",
      "Gilgit-Baltistan weather by month",
      "Khunjerab Pass open months",
      "Naltar skiing season",
    ],
    body: [
      {
        type: "p",
        text: "There is no single best month for Gilgit-Baltistan. The north changes character with the seasons, and every valley has its own window. Here is how the year breaks down, using the notes our guides keep for each destination.",
      },
      { type: "h2", text: "Spring (March–April): blossom in Hunza" },
      {
        type: "p",
        text: "[Karimabad](/destinations/karimabad)'s orchards usually flower from late March to early April, and the bloom reaches upper Hunza later in April. Our [blossom season guide](/blog/hunza-blossom-season) covers it village by village. The lower valleys open up from April, too: [Altit Fort](/destinations/altit-fort), Passu Cones, Skardu & Katpana, Shigar Valley and Kachura Lake all list April–October as their window.",
      },
      { type: "h2", text: "Summer (June–September): the high country opens" },
      {
        type: "p",
        text: "Most of the high routes are only clear of snow in summer. [Fairy Meadows](/destinations/fairy-meadows), Rakaposhi Base Camp, Shimshal Valley, Minapin Glacier, Phander Valley, Haramosh Valley and the Naltar lakes all open in June and run through September. [Khunjerab Pass](/destinations/khunjerab-pass) is open from May to September, and the road-accessible valleys of Ghizer and Yasin also run May–September. Rush Lake's high trail is reliably clear only from July to September.",
      },
      {
        type: "callout",
        title: "Deosai is a short season",
        text: "[Deosai](/destinations/deosai-plains) is open from July to September only — it is snowbound and closed the rest of the year. From July the plains fill with wildflowers.",
      },
      { type: "h2", text: "Autumn (September–October): gold in the valleys" },
      {
        type: "p",
        text: "September and October bring golden orchards to Karimabad and autumn colour along the shore of [Borith Lake](/destinations/borith-lake). Skardu & Katpana shows its clearest desert-and-mountain contrast in autumn, and Baltit Fort's clearest mountain views come from September to November. Attabad Lake is calmest and clearest from May to October. Our autumn departures — the [Skardu Cold Desert Expedition](/tours/skardu-cold-desert), Shigar Valley Heritage Trail and Attabad & Karimabad Lake Escape — run in September and October, and the [Phander & Naltar Lakes Circuit](/tours/phander-naltar-circuit) in October.",
      },
      { type: "h2", text: "Winter (December–February): skiing at Naltar" },
      {
        type: "p",
        text: "Much of the north is snowbound in winter, but [Naltar](/destinations/naltar-valley) is the exception for skiers: it is home to Pakistan's main ski slope and a winter sports training centre, with a December–February window for skiing. Baltit Fort, in Karimabad, is listed as a year-round visit.",
      },
      { type: "h2", text: "Quick reference" },
      {
        type: "list",
        items: [
          "Hunza blossom: mid-March to late April",
          "Hunza autumn orchards: September–October",
          "Khunjerab Pass: May–September",
          "Fairy Meadows: June–September",
          "Deosai Plains: July–September only",
          "Skardu & Katpana: April–October, clearest contrast in autumn",
          "Naltar skiing: December–February",
        ],
      },
      {
        type: "p",
        text: "Not sure which window suits your plans? Tell us your exact dates — or say you're flexible — when you [plan your trip](/plan-your-trip), and a local planner will suggest the right valleys for the time you have.",
      },
    ],
    related: [
      {
        label: "Plan your trip",
        href: "/plan-your-trip",
        description: "Share your dates or stay flexible — a local planner matches them to the right valleys.",
      },
      {
        label: "Hunza blossom season 2027",
        href: "/blog/hunza-blossom-season",
        description: "When each village flowers, and how to choose your dates.",
      },
      {
        label: "Browse all destinations",
        href: "/lands",
        description: "Every place in the north, with its own best-time notes.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "fairy-meadows-trek-nanga-parbat",
    districts: ["diamer"],
    title: "Fairy Meadows and the trek to Nanga Parbat",
    excerpt:
      "A jeep ride, a short trek and one of the closest views of an 8,000-metre peak anywhere in Pakistan — what to expect at Fairy Meadows and on the way to Base Camp.",
    category: "Trekking",
    publishDate: "2026-09-22",
    featuredImage: "/Images/tours/fairymeadows(4).png",
    featuredImageSize: { width: 1200, height: 896 },
    featuredImageAlt: "Nanga Parbat reflected in a pond at Fairy Meadows, with pine forest and meadow below",
    seoTitle: "Fairy Meadows Trek to Nanga Parbat",
    seoDescription:
      "Fairy Meadows sits at 3,300 m beneath Nanga Parbat. Jeep from Raikot Bridge, a 2–3 hour trek, Kutwal Lake, and our 4-day Base Camp trek itinerary.",
    keywords: [
      "Fairy Meadows trek",
      "Nanga Parbat Base Camp trek",
      "Raikot Bridge jeep track",
      "Kutwal Lake",
      "Fairy Meadows best season",
    ],
    body: [
      {
        type: "p",
        text: "[Fairy Meadows](/destinations/fairy-meadows) sits at the foot of Nanga Parbat, the world's ninth-highest peak, wrapped in pine forest and morning mist. At 3,300 metres, reached by jeep track and a final trek, it offers one of the most direct, uninterrupted views of an 8,000-metre peak anywhere in Pakistan.",
      },
      { type: "h2", text: "Why Fairy Meadows is special" },
      {
        type: "p",
        text: "Unlike most 8,000-metre base camps, Fairy Meadows is reachable in a single day's trek after a jeep ride — genuine high-mountain scenery without a multi-week expedition. Early mornings often bring low mist rolling through the pine forest, with Nanga Parbat's summit catching the first light.",
      },
      {
        type: "list",
        items: [
          "Uninterrupted views of Nanga Parbat's Rakhiot Face, the north side of the mountain",
          "Alpine meadows surrounded by dense pine forest",
          "A relatively short, accessible trek compared to other 8,000er base camps",
          "Simple mountain huts and camping right beneath the peak",
        ],
      },
      {
        type: "quote",
        text: "Four days, and by the end Nanga Parbat felt close enough to touch. The meadows alone were worth the trip.",
        cite: "A trekker from Rawalpindi",
      },
      { type: "h2", text: "Getting there" },
      {
        type: "p",
        text: "The route begins with a jeep ride from Raikot Bridge on the Karakoram Highway, followed by a 2–3 hour trek up to the meadows. On the way, [Kutwal Lake](/destinations/kutwal-lake) sits above Tato village, a short stretch below the jeep track and trekking trail. Fewer travellers stop there than at the meadows above, so its still water and pine forest stay quiet even in peak season — a natural rest stop on the way up or down, and a favourite for calm-morning reflections.",
      },
      { type: "h2", text: "When to go" },
      {
        type: "p",
        text: "June to September, when the jeep track and trekking trail are open. Kutwal Lake follows the same season.",
      },
      { type: "h2", text: "Going on to Base Camp" },
      {
        type: "p",
        text: "Our [Fairy Meadows Basecamp Trek](/tours/fairy-meadows-trek) (four days, three nights, moderate grade, groups of up to 12) climbs from the meadows to Nanga Parbat's Base Camp, crossing glacial streams and moraine fields:",
      },
      {
        type: "list",
        items: [
          "Day 1 — Chilas to Fairy Meadows: the jeep trail up into the pine forest, arriving with Nanga Parbat framed dead ahead.",
          "Day 2 — Fairy Meadows to the Base Camp trail head: through alpine pasture and moraine to a high camp at Beyal.",
          "Day 3 — Push to Nanga Parbat Base Camp: glacial moraine trails to Base Camp beneath the Rakhiot Face — the high point of the trek.",
          "Day 4 — Descent to Fairy Meadows and back to Chilas for onward travel.",
        ],
      },
      {
        type: "p",
        text: "Prefer to camp rather than push on to Base Camp? Our [Nanga Parbat Camping Experience](/tours/nanga-parbat-camping) is a 3-day, 2-night moderate trip for up to 10 people, running from Chilas to Fairy Meadows and on to a high meadow beneath the Rakhiot Face — no trekking or climbing experience required.",
      },
      {
        type: "callout",
        title: "On the trail",
        text: "Trail and safety guides oversee the river crossings, particularly on the glacial-melt sections later in summer, and a camp manager keeps meals hot at altitude.",
      },
    ],
    related: [
      {
        label: "Fairy Meadows Basecamp Trek",
        href: "/tours/fairy-meadows-trek",
        description: "The four-day guided trek to Nanga Parbat Base Camp.",
      },
      {
        label: "Fairy Meadows",
        href: "/destinations/fairy-meadows",
        description: "The destination guide: views, huts and how to reach it.",
      },
      {
        label: "Kutwal Lake",
        href: "/destinations/kutwal-lake",
        description: "The quiet alpine lake on the way in.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "deosai-plains-land-of-giants",
    districts: ["skardu"],
    title: "Deosai Plains: the Land of Giants",
    excerpt:
      "A plateau above 4,000 metres that is open only from July to September — brown bears, wildflowers and Sheosar Lake on one of the highest plateaus in the world.",
    category: "Nature",
    publishDate: "2026-09-08",
    featuredImage: "/Images/tours/deosai(4).png",
    featuredImageSize: { width: 1200, height: 896 },
    featuredImageAlt: "Wildflowers and a still lake across Deosai's open plateau under a big sky",
    seoDescription:
      "Deosai Plains, above 4,000 m, open July–September only: Himalayan brown bears, wildflowers, Sheosar Lake and our 3-day wildlife safari from Skardu.",
    keywords: [
      "Deosai Plains",
      "Deosai National Park season",
      "Himalayan brown bear Pakistan",
      "Sheosar Lake",
      "Deosai wildlife safari",
    ],
    body: [
      {
        type: "p",
        text: "[Deosai](/destinations/deosai-plains) means “the land of giants” — vast alpine plains at over 4,000 metres where wild landscapes stretch beneath an endless sky. One of the highest plateaus in the world, largely treeless and open, it is protected as a national park and home to one of the last strongholds of the Himalayan brown bear.",
      },
      { type: "h2", text: "A very short season" },
      {
        type: "p",
        text: "Deosai can only be visited from July to September. The plateau is snowbound and closed the rest of the year, which is part of why it feels so untouched. From July the plains erupt in wildflowers, drawing photographers to a landscape that looks completely different from its stark spring appearance.",
      },
      { type: "h2", text: "The Himalayan brown bear" },
      {
        type: "p",
        text: "Deosai National Park protects one of the last viable populations of Himalayan brown bears in South Asia, with sightings possible on quieter summer mornings. The bears are most active at dawn and dusk, so that's when our safari drives take place — alongside marmots and golden eagles across the open plateau.",
      },
      {
        type: "quote",
        text: "We watched a brown bear cross the plateau at dusk from maybe two hundred metres — completely unforgettable, and handled so responsibly by our guides.",
        cite: "A visitor from Islamabad",
      },
      { type: "h2", text: "Sheosar Lake" },
      {
        type: "p",
        text: "Within the plateau, Sheosar Lake is a high-altitude lake that reflects the surrounding peaks with almost no development around its shoreline — the safari camps beside it as the light turns gold over the grasslands.",
      },
      { type: "h2", text: "Getting there" },
      {
        type: "p",
        text: "Deosai is about two to three hours by road from [Skardu](/destinations/skardu-katpana), via a high mountain pass into the park.",
      },
      { type: "h2", text: "The Deosai Wildlife Safari" },
      {
        type: "p",
        text: "Our [Deosai Wildlife Safari](/tours/deosai-wildlife-safari) runs three days and two nights at an easy grade, with groups of up to ten travelling with national park rangers and naturalists:",
      },
      {
        type: "list",
        items: [
          "Day 1 — Skardu to the plateau, arriving to camp beside Sheosar Lake.",
          "Day 2 — Dedicated dawn and dusk wildlife drives, tracking brown bears, marmots and golden eagles.",
          "Day 3 — A morning wildflower walk, then the descent back to Skardu.",
        ],
      },
      {
        type: "callout",
        title: "Wildlife is never guaranteed",
        text: "No guarantees with wildlife — but few places in the country offer better odds, or a more spectacular plateau.",
      },
    ],
    related: [
      {
        label: "Deosai Wildlife Safari",
        href: "/tours/deosai-wildlife-safari",
        description: "Three days on the plateau with park rangers and naturalists.",
      },
      {
        label: "Deosai Plains",
        href: "/destinations/deosai-plains",
        description: "The destination guide to the Land of Giants.",
      },
      {
        label: "Skardu & Katpana",
        href: "/destinations/skardu-katpana",
        description: "The base for the road up to the plateau.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "whats-included-on-a-vortex-tours-trip",
    title: "What's included on a Vortex Tours trip",
    excerpt:
      "Guides, drivers, stays, meals, transfers, permits and park fees — plus what to arrange yourself, how our trip levels work, and how reserving a place works.",
    category: "Good to Know",
    publishDate: "2026-08-25",
    featuredImage: "/Images/tours/Stay.png",
    featuredImageSize: { width: 1600, height: 1067 },
    featuredImageAlt: "A group sharing a meal on the floor of a timber-beamed room",
    seoTitle: "What's Included on a Guided Trip",
    seoDescription:
      "What a Vortex Tours guided trip includes — guide, driver, stays, meals, transfers, permits — what's not, trip levels and how reserving works.",
    keywords: [
      "Gilgit-Baltistan tour inclusions",
      "guided tour Gilgit what is included",
      "Gilgit-Baltistan trip difficulty levels",
      "how to book a Gilgit tour",
      "tour cancellation policy",
    ],
    body: [
      {
        type: "p",
        text: "Before you reserve a place, it helps to know exactly what a guided departure covers and what's left for you to arrange. Here's the short version, then the detail.",
      },
      { type: "h2", text: "What's included" },
      {
        type: "list",
        items: [
          "Local guide and driver throughout",
          "Accommodation per the itinerary",
          "All meals listed in the itinerary",
          "Airport and city transfers",
          "Permits and park entry fees",
        ],
      },
      {
        type: "p",
        text: "Permits and park entry fees are part of every guided departure, so they're taken care of as part of your trip rather than being something to chase down yourself.",
      },
      { type: "h2", text: "What's not included" },
      {
        type: "list",
        items: ["International flights", "Travel insurance", "Personal expenses and souvenirs"],
      },
      {
        type: "callout",
        title: "Visas and entry requirements",
        text: "Visa and entry rules depend on your nationality and can change, so check the official guidance for your passport before you book flights. Our guide to [permits, visas and safety](/blog/gilgit-baltistan-permits-safety) explains where to start. Ask your trip planner if you're unsure what to check.",
      },
      { type: "h2", text: "Choosing the right level" },
      {
        type: "p",
        text: "Every trip is rated Easy, Moderate or Strenuous, and group sizes are capped — depending on the trip, between 10 and 14 people — so you're never lost in a crowd.",
      },
      {
        type: "list",
        items: [
          "Easy: the [Deosai Wildlife Safari](/tours/deosai-wildlife-safari), the [Cultural Heritage Tour](/tours/altit-baltit) and the [Shigar Valley Heritage Trail](/tours/shigar-heritage-trail).",
          "Moderate: the [Fairy Meadows Basecamp Trek](/tours/fairy-meadows-trek) and the [Nanga Parbat Camping Experience](/tours/nanga-parbat-camping).",
          "Strenuous: the [Rakaposhi Base Camp Trek](/tours/rakaposhi-trek) and the [Passu Cathedral Peaks Trek](/tours/passu-cathedral-trek).",
        ],
      },
      { type: "h2", text: "How reserving works" },
      {
        type: "list",
        items: [
          "Send a [reservation request](/book) for the trip you want. No payment is taken through the form.",
          "A local trip planner reviews every request personally and replies within one working day, usually sooner.",
          "Once your spot is confirmed, we arrange a deposit and payment plan directly with you.",
          "Full cancellation terms are shared once your booking is confirmed; most departures allow free cancellation up to 30 days before the trip starts.",
        ],
      },
      {
        type: "p",
        text: "Group departures run on the fixed dates listed for each trip. If you'd like a different date, note your preferred timing in the special requests box and we'll flag upcoming alternatives.",
      },
    ],
    related: [
      {
        label: "Browse tours & events",
        href: "/tours",
        description: "Every upcoming departure, with dates, levels and prices.",
      },
      {
        label: "Reserve your spot",
        href: "/book",
        description: "Send a reservation request — no payment taken.",
      },
      {
        label: "Plan your trip",
        href: "/plan-your-trip",
        description: "Not sure yet? Tell a planner what you have in mind.",
      },
    ],
  },
];

/** Drops the [label](/path) or [label](https://…) link markup, leaving just the label. */
export function stripInlineMarkup(text: string): string {
  return text.replace(/\[([^\]]+)\]\((?:\/|https:\/\/)[^)\s]*\)/g, "$1");
}

/** The article body as plain text — for word counts and structured data. */
export function bodyToPlainText(blocks: BlogBlock[]): string {
  return blocks
    .map((block) => {
      if (block.type === "list") return block.items.map(stripInlineMarkup).join(" ");
      if (block.type === "callout") return `${stripInlineMarkup(block.title)} ${stripInlineMarkup(block.text)}`;
      return stripInlineMarkup(block.text);
    })
    .join(" ");
}

function wordCount(blocks: BlogBlock[]): number {
  return bodyToPlainText(blocks).split(/\s+/).filter(Boolean).length;
}

/** Roughly 200 words a minute, never less than one. */
function readMinutesFor(words: number): number {
  return Math.max(1, Math.round(words / 200));
}

/** All posts, newest first. */
export const BLOG_POSTS: BlogPost[] = RAW_POSTS.map((post) => {
  const words = wordCount(post.body);
  const readMinutes = readMinutesFor(words);
  return { ...post, wordCount: words, readMinutes, readTime: `${readMinutes} min read` };
}).sort((a, b) => b.publishDate.localeCompare(a.publishDate));

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Other posts to suggest under an article — same category first, then newest. */
export function getMorePosts(current: BlogPost, count = 3): BlogPost[] {
  const others = BLOG_POSTS.filter((post) => post.slug !== current.slug);
  return [...others.filter((p) => p.category === current.category), ...others.filter((p) => p.category !== current.category)].slice(
    0,
    count
  );
}

/** e.g. "6 October 2026" — fixed to UTC so server and browser always render the same date. */
export function formatBlogDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
