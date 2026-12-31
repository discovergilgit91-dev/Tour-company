import Link from "next/link";
import { formatBlogDate } from "@/lib/blog";
import type { PlaceGuide } from "@/lib/placeGuides";
import { getTourDetail, priceSummary } from "@/lib/tourDetails";
import { LinkButton } from "./ui/Button";
import { ChevronDownIcon } from "./ui/icons";
import { renderInline, renderListItem } from "./ui/inlineText";

/** The longer planning guide on a destination page: practical sections, common questions and the tour that goes there. */
export default function PlaceGuideSection({ guide }: { guide: PlaceGuide }) {
  const tour = getTourDetail(guide.tourSlug);
  return (
    <section className="relative w-full bg-cream section-y">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl leading-[1.1] tracking-tight text-forest sm:text-4xl">{guide.heading}</h2>

        <div className="mt-8 space-y-9">
          {guide.sections.map(({ heading, text, items }) => (
            <div key={heading}>
              <h3 className="font-serif text-xl text-forest sm:text-2xl">{heading}</h3>
              {text && <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted sm:text-base">{renderInline(text)}</p>}
              {items && (
                <ul className="mt-2.5 list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                  {items.map((item) => (
                    <li key={item}>{renderListItem(item)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Native <details>, so every answer is in the page's HTML even while closed. */}
        <h3 className="mt-12 font-serif text-2xl text-forest sm:text-3xl">Common questions</h3>
        <div className="mt-5 divide-y divide-forest/8 border-y border-forest/8">
          {guide.faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                <h4 className="font-serif text-base text-forest sm:text-lg">{faq.question}</h4>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest/[0.06] text-forest transition-all duration-300 group-open:rotate-180 group-open:bg-forest group-open:text-cream">
                  <ChevronDownIcon size={14} />
                </span>
              </summary>
              <p className="pb-5 pr-10 text-[0.9375rem] leading-[1.55] text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>

        {tour && (
          <div className="mt-10 rounded-[1.375rem] border border-forest/10 bg-white p-5 sm:p-7">
            <h3 className="font-serif text-xl text-forest">
              <Link href={tour.href} className="hover:text-green">
                {tour.title}
              </Link>
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
              {tour.duration}. {priceSummary(tour)}.
            </p>
            <LinkButton href={tour.href} variant="primary" className="mt-5">
              See the tour
            </LinkButton>
          </div>
        )}

        <p className="mt-6 text-sm text-muted">
          Prices, opening dates and fees checked on {formatBlogDate(guide.checked)}. They can change, so ask us before you travel.
        </p>
      </div>
    </section>
  );
}
