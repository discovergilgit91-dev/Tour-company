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
};
