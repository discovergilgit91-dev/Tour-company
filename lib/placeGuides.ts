import type { Faq } from "./tourSeo";

/**
 * Longer, sourced guides for single places, shown on their destination page.
 * Paragraphs may hold [label](/path) or [label](https://…) links; FAQ answers
 * are plain text, because the page's structured data repeats them word for word.
 */
export type PlaceGuide = {
  /** The page's title and description in search results. */
  seo: { title: string; description: string };
  heading: string;
  sections: { heading: string; text?: string; items?: string[] }[];
  faqs: Faq[];
  /** The tour that visits this place. */
  tourSlug: string;
  /** Date the outside facts were last checked, YYYY-MM-DD. */
  checked: string;
};

export const PLACE_GUIDES: Record<string, PlaceGuide> = {
  "attabad-lake": {
    seo: {
      title: "Attabad Lake, Hunza: Boats, Best Time and How to Get There",
      description:
        "Attabad Lake is under an hour's drive from Karimabad in Hunza. See the best months, boat ride prices, what happens in winter and how the lake was formed.",
    },
    heading: "Planning a visit to Attabad Lake",
    sections: [
      {
        heading: "How do you get to Attabad Lake?",
        text: "Drive north from [Karimabad](/destinations/karimabad) on the Karakoram Highway. The lake is 15 to 20 km away, and the drive takes [30 to 45 minutes](https://karakoramventure.com/attabad-lake-hunza-gojal-complete-guide-2026/). The road is paved, so any car can make the trip. You pass through road tunnels before you reach the lake.",
      },
      {
        heading: "How was the lake formed?",
        text: "On 4 January 2010 a landslide at Attabad village blocked the Hunza River. [Twenty people died, and about 6,000 were forced from their homes](https://en.wikipedia.org/wiki/Attabad_Lake) as the water rose. By June 2010 the lake was 21 km long and more than 100 metres deep. It has been smaller since the outlet was lowered in 2012.",
      },
      {
        heading: "How did the road reopen?",
        text: "The lake covered part of the Karakoram Highway, so for five years people and goods crossed by boat. In September 2015 a [new 24 km section of road opened, with five tunnels](https://www.dawn.com/news/1207061) that are 7 km long in total.",
      },
      {
        heading: "What can you do there?",
        items: [
          "Boat ride: a shared boat costs about [Rs 500 to 1,000 per person](https://www.gowithguide.pk/blog/attabad-lake-guide/). Agree the price before you board",
          "Jet ski: about Rs 1,500 to 5,000 for a short ride",
          "Lunch by the water: small stalls grill fresh trout",
          "Carry on north: [Borith Lake](/destinations/borith-lake) and the [Passu Cones](/destinations/passu-cones) are further up the same road",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the best time to visit Attabad Lake?",
        answer:
          "May to October. The water is brightest from June to August, when the boats are busiest. September and October are quieter, with clearer skies.",
      },
      {
        question: "Can you visit Attabad Lake in winter?",
        answer:
          "Yes, if the highway is open. Parts of the lake can freeze in January, boat rides stop in the coldest weeks, and many lakeside services close from December to February. Do not walk on the ice.",
      },
      {
        question: "How much time do you need at Attabad Lake?",
        answer:
          "Half a day from Karimabad is enough for the drive, a boat ride and lunch. Take a full day if you also want to see Gulmit and the Passu Cones.",
      },
    ],
    tourSlug: "attabad-karimabad-escape",
    checked: "2026-12-31",
  },

  "deosai-plains": {
    seo: {
      title: "Deosai Plains: When It Opens, Bears and How to Get There",
      description:
        "Deosai National Park near Skardu is usually open from June to October and needs a 4×4. See the best months, entry fees, brown bear numbers and altitude tips.",
    },
    heading: "Planning a visit to Deosai",
    sections: [
      {
        heading: "When is Deosai open?",
        text: "Snow closes the roads for most of the year. They usually open in June and close again in October or November. In 2026 the park [opened on 10 June](https://northerndiscover.com/guides/deosai-national-park/). July to September is the safest time to plan for, and wildflowers cover the plains from July.",
      },
      {
        heading: "How do you get there?",
        items: [
          "From [Skardu](/destinations/skardu): the park entrance is about 30 km away by way of Sadpara Lake, or 1.5 to 3 hours by jeep",
          "From [Astore](/destinations/astore): about 70 km by way of Chilam, or 3 to 5 hours",
          "Right across, from Skardu to Astore: about 150 km, or 7 to 8 hours",
          "Vehicle: you need a 4×4 and a driver who knows the road. Ordinary cars are not suitable",
        ],
      },
      {
        heading: "Will you see a brown bear?",
        text: "Perhaps, but nobody can promise it. Deosai became a national park in 1993 to protect the Himalayan brown bear. A 2022 survey put the number at [about 66 bears](https://tribune.com.pk/story/2633041/rare-brown-bears-face-new-threat-in-deosai) in Deosai and the valleys around it. The park covers [3,584 square kilometres](https://whc.unesco.org/en/tentativelists/6115), so they are spread thinly. Early morning and evening are the best times to look. Marmots are much easier to see.",
      },
      {
        heading: "How do you visit responsibly?",
        text: "Take all your rubbish and food waste back with you. Leftover food at campsites [draws bears towards people](https://tribune.com.pk/story/2633041/rare-brown-bears-face-new-threat-in-deosai). If you see a bear, stay in the vehicle and keep your distance.",
      },
      {
        heading: "What about the altitude?",
        text: "The plains are about 4,100 metres high, and Sheosar Lake is higher still. Spend at least one night in Skardu first, drink plenty of water and walk slowly. If you get a bad headache or feel sick, go back down. Nights are cold even in July, so bring a warm jacket.",
      },
    ],
    faqs: [
      {
        question: "Can you visit Deosai as a day trip from Skardu?",
        answer:
          "Yes. Start early, because the drive takes 1.5 to 3 hours each way. A night in camp gives you the early morning and evening, which are the best times to look for wildlife.",
      },
      {
        question: "Is there an entry fee for Deosai National Park?",
        answer:
          "Yes. In 2026 it was reported as Rs 500 for Pakistani visitors and $20 to $40 for foreign visitors. Fees change, so ask before you travel. On our Deosai tour, the park fee is included in the price.",
      },
      {
        question: "Can you visit Deosai in winter?",
        answer: "No. From about November to May the roads are closed by snow.",
      },
    ],
    tourSlug: "deosai-wildlife-safari",
    checked: "2026-12-31",
  },

  "khunjerab-pass": {
    seo: {
      title: "Khunjerab Pass from Hunza: Opening Months, Drive and Fees",
      description:
        "Khunjerab Pass is 3 to 5 hours by road from Karimabad, Hunza. See when tourists can reach it, what to carry, park fees, wildlife and altitude advice.",
    },
    heading: "Planning a visit to Khunjerab Pass",
    sections: [
      {
        heading: "When can you visit?",
        text: "May to October is the dependable time. The border used to close every winter. Since December 2024 it has been [open all year by agreement between Pakistan and China](https://www.dawn.com/news/1906063). For tourists, snow still decides: in winter, staff at the checkposts above Sost [choose each day whether visitors may go up](https://www.hunzaandbeyond.com/guides/hunza-in-winter).",
      },
      {
        heading: "How do you get there from Hunza?",
        text: "Follow the Karakoram Highway north from [Karimabad](/destinations/karimabad), past [Attabad Lake](/destinations/attabad-lake) and the [Passu Cones](/destinations/passu-cones), to Sost. The pass is 2 to 3 hours beyond Sost. The whole drive is [about 135 km](https://passagetopakistan.pk/khunjerab-pass-pakistan/) and takes 3 to 5 hours each way, so leave early. Sost is the last town, so buy fuel, food and water there.",
      },
      {
        heading: "What should you carry?",
        items: [
          "Passport or CNIC: keep the original with you for the checkposts",
          "Warm clothes: a windproof jacket, hat and gloves, even in summer",
          "Water and snacks: there is little to buy above Sost",
          "Cash: for the national park entry fee",
        ],
      },
      {
        heading: "Which animals might you see?",
        text: "The road runs through Khunjerab National Park. Himalayan ibex, yaks and marmots are the most likely sightings. Marco Polo sheep live here too. Snow leopards do as well, but seeing one from the road is extremely rare.",
      },
      {
        heading: "How do you handle the altitude?",
        text: "At 4,693 metres the air is thin, and many people feel short of breath. Sleep in Hunza the night before, keep your time at the top short, and walk slowly. Go down at once if you have a bad headache or feel sick. Ask your doctor first if you have a heart or lung condition.",
      },
    ],
    faqs: [
      {
        question: "Can you visit Khunjerab Pass without a Chinese visa?",
        answer:
          "Yes. You can go up to the border gate on the Pakistani side and come back. You need a Chinese visa only if you want to cross into China.",
      },
      {
        question: "Can you do Khunjerab Pass as a day trip from Karimabad?",
        answer:
          "Yes, but it is a long day of 6 to 10 hours on the road. A night in Sost or Passu makes it easier.",
      },
      {
        question: "Is there an entry fee for Khunjerab National Park?",
        answer:
          "Yes, it is paid at the park entrance. Foreign visitors pay much more than Pakistani visitors, and recent reports of the amount differ, so ask before you travel. On our Khunjerab tour, the park fee is included in the price.",
      },
    ],
    tourSlug: "khunjerab-border-expedition",
    checked: "2026-12-31",
  },

  "fairy-meadows": {
    seo: {
      title: "Fairy Meadows: Jeep Fare, Walking Time and Best Months",
      description:
        "To reach Fairy Meadows, take a jeep from Raikot Bridge and then walk uphill for 2 to 4 hours. See 2026 jeep fares, the best months, huts and what to carry.",
    },
    heading: "Planning a visit to Fairy Meadows",
    sections: [
      {
        heading: "How do you get to Fairy Meadows?",
        items: [
          "By road: go to Raikot Bridge on the Karakoram Highway, between Gilgit and Chilas",
          "By jeep: a local jeep takes you to Tato village in 1 to 1.5 hours. Private cars are [not allowed on this track](https://www.gowithguide.pk/blog/fairy-meadows-guide-2026/)",
          "On foot: walk uphill from Tato for 2 to 4 hours. You can hire a horse or a porter there",
        ],
      },
      {
        heading: "How much does the jeep cost?",
        text: "You pay for the whole jeep, which holds five or six people. In 2026, guides gave prices from [Rs 12,000](https://pakistanlocals.com/blog/fairy-meadows-nanga-parbat-guide) to [Rs 22,500](https://www.gowithguide.pk/blog/fairy-meadows-guide-2026/). Ask if the price covers the return trip.",
      },
      {
        heading: "When should you go?",
        text: "June to September is the dependable time. The track and huts usually open in May or June and close by October. Snow cuts the meadow off in winter.",
      },
      {
        heading: "What can you do from the meadow?",
        items: [
          "Beyal Camp: [about two hours](https://pakistantourmaker.com/destinations/fairy-meadows-pakistan/) further up, through forest",
          "Nanga Parbat Base Camp: a full day of 8 to 10 hours, there and back",
          "Sunrise and sunset: the Rakhiot Face of Nanga Parbat stands straight ahead",
        ],
      },
      {
        heading: "What are the huts like?",
        text: "Simple. There are wooden huts and campsites, with a few hours of electricity from solar panels or a generator. Phone signal is poor and there are no cash machines, so bring enough cash, a power bank, a torch and warm clothes.",
      },
    ],
    faqs: [
      {
        question: "Can beginners walk to Fairy Meadows?",
        answer:
          "Yes, if you are reasonably fit. The path from Tato is clear but uphill all the way, and it takes 2 to 4 hours. You can ride a horse instead.",
      },
      {
        question: "Can you visit Fairy Meadows in one day?",
        answer:
          "It is not a good idea. The jeep and the walk take 3 to 6 hours each way. Stay at least one night, or two if you want to walk to Nanga Parbat Base Camp.",
      },
      {
        question: "Can you see Nanga Parbat from Fairy Meadows?",
        answer:
          "Yes. In clear weather the mountain, 8,126 metres high, fills the view to the south. Early morning is usually the clearest time.",
      },
    ],
    tourSlug: "fairy-meadows-trek",
    checked: "2026-12-31",
  },

  "naltar-valley": {
    seo: {
      title: "Naltar Valley from Gilgit: Lakes, Skiing and Road",
      description:
        "Naltar Valley is about 40 km from Gilgit. See how to reach its coloured lakes by 4×4, the best months to visit, when the ski slope runs and what to carry.",
    },
    heading: "Planning a visit to Naltar",
    sections: [
      {
        heading: "How do you get to Naltar?",
        text: "Naltar is [about 40 km from Gilgit](https://gilgitbaltistandiscoveries.com/2026/10/27/naltar-valley-travel-guide/) by way of Nomal. The drive to the upper village, Naltar Bala, takes 1.5 to 2 hours in good conditions. Parts of the road are rough, so go by 4×4.",
      },
      {
        heading: "How do you reach the lakes?",
        text: "The lakes are 12 to 13 km beyond Naltar Bala on a narrow, stony track. It takes [1.5 to 2 hours by 4×4](https://karakoramventure.com/naltar-valley-bashkiri-lakes-gilgit-guide-2026/), and the last part is a short walk. Heavy rain can close the track, so ask in the village before you set off.",
      },
      {
        heading: "Which lakes will you see?",
        text: "The best known are Satrangi Lake, Blue Lake and Feroza Lake, together called the Bashkiri lakes. They are at about 3,100 metres. Each has its own colour, from deep green to bright blue. Local people sometimes use other names for them.",
      },
      {
        heading: "When should you go?",
        items: [
          "Lakes: May to October, with June to September the easiest",
          "Autumn colour: October",
          "Skiing: December to March if there is enough snow, with January and February the best months",
        ],
      },
    ],
    faqs: [
      {
        question: "Can you visit Naltar as a day trip from Gilgit?",
        answer:
          "Yes, but start early. Allow 3 to 4 hours each way to the lakes. A night in Naltar gives you more time there.",
      },
      {
        question: "Can you see the Naltar lakes in winter?",
        answer: "Usually not. Snow closes the track to the lakes from about December to February. Winter visitors come for the ski slope at Naltar Bala.",
      },
      {
        question: "Do you need a 4×4 for Naltar?",
        answer: "Yes. The track to the lakes is stony and narrow, and ordinary cars are not suitable. You can hire a jeep with a driver.",
      },
    ],
    tourSlug: "phander-naltar-circuit",
    checked: "2026-12-31",
  },

  "phander-valley": {
    seo: {
      title: "Phander Valley and Lake: Road from Gilgit, Trout, Best Time",
      description:
        "Phander is about 170 to 185 km west of Gilgit, or 5 to 7 hours by road. See the best months, how to get a trout fishing permit and where to stay.",
    },
    heading: "Planning a visit to Phander",
    sections: [
      {
        heading: "How do you get to Phander?",
        text: "Drive west from Gilgit on the road to Chitral, past Gahkuch, Gupis and Khalti Lake. It is [about 170](https://gilgitbaltistandiscoveries.com/2026/10/26/phander-valley-travel-guide/) to [185 km](https://northerndiscover.com/guides/phandar-valley/). Most guides say 5 to 7 hours, because the road is narrow and rough in places. Heavy rain in summer can cause landslides, so check the road before you leave.",
      },
      {
        heading: "When should you go?",
        text: "Late May to October. The valley is greenest from June to August, and the poplars turn gold in October. Winter is very cold, and most places to stay close.",
      },
      {
        heading: "Can you fish for trout?",
        text: "Yes, with a permit. The season is from about May or June to September. Your guesthouse or a local guide can [arrange the permit and a rod](https://www.hunzaandbeyond.com/destinations/phander-lake).",
      },
      {
        heading: "Where do you stay?",
        text: "There is a PTDC motel above the lake, and a few simple family guesthouses in the village. Book early for July, when people pass through on the way to the Shandur polo festival.",
      },
      {
        heading: "What is nearby?",
        items: [
          "Shandur Pass: 3,700 metres high, about two hours further west, and open only in summer",
          "[Yasin Valley](/destinations/yasin-valley): a quiet side valley that you pass on the way from Gilgit",
        ],
      },
    ],
    faqs: [
      {
        question: "How many days do you need in Phander?",
        answer:
          "Plan at least two nights. The drive from Gilgit takes most of a day, so one night leaves little time at the lake.",
      },
      {
        question: "Can you travel from Phander to Chitral?",
        answer:
          "Yes, in summer. The road continues over Shandur Pass to Chitral. The pass is usually open from late June to early October.",
      },
      {
        question: "Is Phander crowded?",
        answer: "No. It gets far fewer visitors than Hunza or Skardu. The busiest time is around the Shandur polo festival in July.",
      },
    ],
    tourSlug: "phander-naltar-circuit",
    checked: "2026-12-31",
  },

  "rakaposhi-base-camp": {
    seo: {
      title: "Rakaposhi Base Camp Trek: Route, Hours and Best Months",
      description:
        "The Rakaposhi Base Camp trek starts in Minapin, Nagar, and usually takes two days. See walking times, heights, the best months, costs and what to carry.",
    },
    heading: "Planning the walk to Rakaposhi Base Camp",
    sections: [
      {
        heading: "Where does the trek start?",
        text: "In [Minapin village](https://karakoramventure.com/rakaposhi-base-camp-trek-the-complete-2026-guide/) in Nagar, just off the Karakoram Highway and about 70 km from Gilgit. You can also reach it easily from Karimabad.",
      },
      {
        heading: "How long does it take?",
        items: [
          "Day 1: Minapin (2,000 m) to Hapakun (about 2,800 m), 3 to 5 hours uphill",
          "Day 2: Hapakun to Tagaphari base camp (about 3,400 m), 2 to 3 hours, then back down to Minapin in 3 to 4 hours",
        ],
      },
      {
        heading: "How hard is it?",
        text: "Moderate. You need no climbing skills, but the path is steep, with [long zigzags and loose stones near the top](https://intothewildunknown.com/rakaposhi-base-camp-trek/). Very fit walkers do it in one day of about eight hours. Two days are more comfortable and better for getting used to the height.",
      },
      {
        heading: "When should you go?",
        text: "June to September. The path can also be open in May and early October, but expect snow higher up.",
      },
      {
        heading: "Where do you sleep?",
        text: "There are summer campsites at Hapakun and at base camp, where you can rent a tent and buy simple meals. In 2026 a rented tent and sleeping bag cost about [Rs 3,500 to 5,000 a night](https://intothewildunknown.com/rakaposhi-base-camp-trek/).",
      },
    ],
    faqs: [
      {
        question: "Do you need a permit for Rakaposhi Base Camp?",
        answer: "No permit is needed for the walk to base camp. Carry your passport or CNIC for the checkposts on the road.",
      },
      {
        question: "Do you need a guide for Rakaposhi Base Camp?",
        answer:
          "The main path is clear, but a guide is a good idea if you are new to mountain walking. Never walk onto the Minapin Glacier without one.",
      },
      {
        question: "What will you see at Rakaposhi Base Camp?",
        answer:
          "The north side of Rakaposhi, 7,788 metres high, with Diran Peak beside it and the Minapin Glacier below you.",
      },
    ],
    tourSlug: "rakaposhi-trek",
    checked: "2026-12-31",
  },

  "passu-cones": {
    seo: {
      title: "Passu Cones, Hunza: Best Viewpoints, Light and Getting There",
      description:
        "The Passu Cones are about an hour's drive from Karimabad in Hunza. See the best viewpoints, the best light for photos, when to go and what else is nearby.",
    },
    heading: "Planning a visit to the Passu Cones",
    sections: [
      {
        heading: "How do you get to the Passu Cones?",
        text: "Drive north from [Karimabad](/destinations/karimabad) on the Karakoram Highway, past [Attabad Lake](/destinations/attabad-lake) and Gulmit. Passu village is [40 to 50 km away, about an hour](https://realpakistan.com.pk/passu-cones-tupopdan-travel-guide/) to an hour and a half. The road is paved, and you can see the cones from the car.",
      },
      {
        heading: "Where are the best viewpoints?",
        items: [
          "The highway at Passu: the classic photo, with the road leading to the cones",
          "Hussaini suspension bridge: just south of Passu, best in the morning",
          "Gulmit: a wider view from further back",
        ],
      },
      {
        heading: "When is the best light?",
        text: "The first and last hour of sun, when the rock turns warm in colour. April to October is the easiest time to visit. Autumn often has the clearest skies. The road is usually open in winter too, but it is very cold.",
      },
      {
        heading: "What does the name mean?",
        text: "The highest cone is called Tupopdan and is [6,106 metres high](https://trekkers.pk/passu-cones-hunza-guide/). The name comes from Wakhi, the local language, and is usually translated as “hot rock” or “sun-drenched mountain”, because snow soon slides off its sunny side. Visitors also call it Passu Cathedral.",
      },
      {
        heading: "What is nearby?",
        items: [
          "[Borith Lake](/destinations/borith-lake): a quiet lake above Hussaini",
          "Passu Glacier: a half-day walk to the viewpoint. Do not step onto the ice without a local guide",
          "[Khunjerab Pass](/destinations/khunjerab-pass): further north on the same road",
        ],
      },
    ],
    faqs: [
      {
        question: "Is there a fee to see the Passu Cones?",
        answer: "No. You can see them free from the public road.",
      },
      {
        question: "How much time do you need at the Passu Cones?",
        answer:
          "An hour is enough for photos. Take half a day to add the Hussaini bridge and Borith Lake, or stay a night in Passu to see both sunset and sunrise.",
      },
      {
        question: "Can you climb the Passu Cones?",
        answer: "Not as a visitor. The cones are steep, loose rock. Walk to Borith Lake or the Passu Glacier viewpoint instead.",
      },
    ],
    tourSlug: "passu-cathedral-trek",
    checked: "2026-12-31",
  },
};
