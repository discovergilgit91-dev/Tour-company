import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF } from "@/lib/site";

export type LegalSection = { heading: string; body: ReactNode };

/**
 * Shared layout for the Terms and Privacy pages: a photo hero with the same
 * overlays the other inner-page heroes use (the header floats over it), then a
 * readable single column of numbered sections.
 */
export default function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  image,
  imageAlt,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  /** Human-readable "last updated" date. */
  updated: string;
  /** Hero background photo (path under /public). */
  image: string;
  imageAlt: string;
  sections: LegalSection[];
}) {
  return (
    <main className="bg-cream">
      <section className="relative overflow-hidden bg-forest">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image src={image} alt={imageAlt} fill priority quality={85} sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/80 via-forest/45 to-forest/15 sm:from-forest/75 sm:via-forest/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-forest/20" />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-24 top-10 h-[23.75rem] w-[23.75rem] rounded-full bg-gold/10 blur-3xl"
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-36 sm:px-6 sm:pb-16 sm:pt-36 lg:px-8 lg:pb-20 lg:pt-40">
          <span className="inline-flex items-center rounded-full bg-cream/95 px-4 py-1.5 text-[0.6875rem] font-semibold tracking-wide text-green sm:text-xs">
            {eyebrow}
          </span>
          <h1 className="mt-5 font-serif text-[1.875rem] font-semibold leading-[1.12] tracking-tight text-cream sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.8438rem] leading-relaxed text-cream/80 sm:text-base">{intro}</p>
          <p className="mt-4 text-xs text-cream/50">Last updated {updated}</p>
        </div>
      </section>

      <section className="section-y">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {sections.map((section, index) => (
              <section key={section.heading}>
                <h2 className="flex items-baseline gap-3 font-serif text-xl text-forest sm:text-2xl">
                  <span className="text-sm text-gold">{String(index + 1).padStart(2, "0")}</span>
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted sm:text-base">{section.body}</div>
              </section>
            ))}
          </div>

          <p className="mt-14 border-t border-forest/10 pt-6 text-sm text-muted">
            Questions? Write to{" "}
            <a href={CONTACT_EMAIL_HREF} className="font-semibold text-green hover:text-green-dark">
              {CONTACT_EMAIL}
            </a>
            . Back to{" "}
            <Link href="/" className="font-semibold text-green hover:text-green-dark">
              the homepage
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
