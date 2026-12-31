import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import { LinkButton } from "@/components/ui/Button";
import { breadcrumbJsonLd, founderJsonLd, organizationJsonLd, pageMetadata, teamJsonLd } from "@/lib/seo";
import {
  COMPANY_REGISTRATION,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  OFFICE_ADDRESS,
  SOCIAL_URLS,
  TEAM,
  WHATSAPP_URL,
  absoluteUrl,
} from "@/lib/site";
import { getAllTourSlugs } from "@/lib/tourDetails";

const PATH = "/about";
const TITLE = "About Us";
const DESCRIPTION =
  "Vortex Tours is a new tour company based in Gilgit, started in 2026. Meet the team, see what we offer, and check our registration, office and contacts.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  image: { src: "/Images/tours/view-over-karimabad.png", alt: "Hunza Valley seen through carved wooden arches" },
});

const LINK_CLASS = "font-semibold text-green underline underline-offset-4 hover:text-green-dark";

const SOCIAL_NAMES: Record<keyof typeof SOCIAL_URLS, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  youtube: "YouTube",
};

function Outside({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={LINK_CLASS}>
      {children}
    </a>
  );
}

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-forest sm:text-3xl">{heading}</h2>
      <div className="mt-3 space-y-3 text-[0.9375rem] leading-relaxed text-muted sm:text-base">{children}</div>
    </section>
  );
}

export default function AboutPage() {
  const tours = getAllTourSlugs().length;
  const facts: [string, ReactNode][] = [
    ["Started", TEAM.startedIn],
    ["Founder", TEAM.founder],
    ["Team", `${TEAM.members.length} people`],
    ["Tours", `${tours} guided tours across Gilgit-Baltistan`],
    ["Registered company", COMPANY_REGISTRATION.legalName],
    [
      "Registration number",
      <Outside key="secp" href={COMPANY_REGISTRATION.verifyUrl}>
        {COMPANY_REGISTRATION.number} (check it with SECP)
      </Outside>,
    ],
    ["Office", OFFICE_ADDRESS],
    [
      "Phone",
      <a key="phone" href={CONTACT_PHONE_HREF} className={LINK_CLASS}>
        {CONTACT_PHONE_DISPLAY}
      </a>,
    ],
    [
      "Email",
      <a key="email" href={CONTACT_EMAIL_HREF} className={`${LINK_CLASS} break-all`}>
        {CONTACT_EMAIL}
      </a>,
    ],
  ];

  return (
    <main className="bg-cream">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: TITLE,
          description: DESCRIPTION,
          url: absoluteUrl(PATH),
          mainEntity: { ...organizationJsonLd(), founder: founderJsonLd(), employee: teamJsonLd() },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: TITLE, path: PATH },
        ])}
      />

      <section className="relative overflow-hidden bg-forest">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/Images/tours/view-over-karimabad.png"
            alt="Green Hunza Valley seen through the carved wooden arches of a balcony"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/60 to-forest/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-forest/30" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-36 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20 lg:pt-40">
          <span className="inline-flex items-center rounded-full bg-cream/95 px-4 py-1.5 text-[0.6875rem] font-semibold tracking-wide text-green sm:text-xs">
            ABOUT US
          </span>
          <h1 className="mt-5 max-w-3xl font-serif text-[1.875rem] font-semibold leading-[1.12] tracking-tight text-cream sm:text-5xl">
            A new tour company, based in Gilgit
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-cream/85 sm:text-base">
            Vortex Tours plans and guides trips across Gilgit-Baltistan. We started in {TEAM.startedIn} and work from our office
            in Jutial, Gilgit.
          </p>
        </div>
      </section>

      <div className="section-y mx-auto w-full max-w-3xl space-y-12 px-5 sm:px-6 lg:px-8">
        <dl className="divide-y divide-forest/10 rounded-[1.375rem] border border-forest/10 bg-white px-5 sm:px-7">
          {facts.map(([label, value]) => (
            <div key={label} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-4">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-[0.9375rem] text-forest">{value}</dd>
            </div>
          ))}
        </dl>

        <Section heading="Who we are">
          <p>
            {TEAM.founder} founded Vortex Tours in {TEAM.startedIn}. We are a team of {TEAM.members.length}, and we look after the
            guiding, the hotels and the vehicles on your trip.
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-7 pt-4 sm:grid-cols-3 sm:gap-x-5">
            {TEAM.members.map(({ name, role, photo }) => (
              <li key={name}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.375rem] bg-forest/10">
                  <Image
                    src={photo}
                    alt={`${name}, ${role.toLowerCase()} at Vortex Tours`}
                    fill
                    sizes="(min-width: 640px) 230px, 45vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-3 font-serif text-lg text-forest">{name}</h3>
                <p className="text-sm text-muted">{role}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section heading="What we do">
          <p>
            We run small group tours with a guide, a car and driver, hotels and the meals in the itinerary. You can{" "}
            <Link href="/tours" className={LINK_CLASS}>
              choose one of our {tours} tours
            </Link>{" "}
            or{" "}
            <Link href="/build-your-trip" className={LINK_CLASS}>
              build your own trip
            </Link>
            . Each tour page shows the price per person in rupees and dollars.
          </p>
        </Section>

        <Section heading="Why are there no guest reviews here?">
          <p>
            Because we are new. We will only show reviews from people who have travelled with us. Until then, you can check us in
            other ways:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Look up our <Outside href={COMPANY_REGISTRATION.verifyUrl}>company registration</Outside> with the Securities and
              Exchange Commission of Pakistan
            </li>
            <li>Visit our office at {OFFICE_ADDRESS}</li>
            <li>
              Call us, or <Outside href={WHATSAPP_URL}>message us on WhatsApp</Outside>, and ask anything before you book
            </li>
            <li>Get your final price in writing before you pay. This website never takes a payment</li>
          </ul>
        </Section>

        <Section heading="Follow us">
          <p className="flex flex-wrap gap-x-5 gap-y-2">
            {(Object.keys(SOCIAL_URLS) as (keyof typeof SOCIAL_URLS)[]).map((key) => (
              <Outside key={key} href={SOCIAL_URLS[key]}>
                {SOCIAL_NAMES[key]}
              </Outside>
            ))}
          </p>
        </Section>

        <LinkButton href="/plan-your-trip" variant="primary">
          Plan your trip
        </LinkButton>
      </div>
    </main>
  );
}
