import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { LinkButton } from "@/components/ui/Button";
import { CheckIcon, MailIcon, PhoneIcon, UsersIcon } from "@/components/ui/icons";
import SectionHeader from "@/components/ui/SectionHeader";
import VehicleMedia from "@/components/VehicleMedia";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { VEHICLE_LEAD, WHATSAPP_URL } from "@/lib/site";
import { ROUTE_VEHICLES, VEHICLES, VEHICLES_PATH } from "@/lib/vehicles";

const TITLE = "Vehicles: Cars, 4×4s, Jeeps and Vans";
const HERO = { src: "/Images/tours/the-rerouted-karakoram-highway.png", alt: "Lights along the Karakoram Highway beside a river between steep Hunza mountains" };

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description:
    "Which vehicle do you need in Gilgit-Baltistan? Compare cars, 4×4s, jeeps and vans by road and group size, for Hunza, Deosai, Naltar and Fairy Meadows.",
  path: VEHICLES_PATH,
  image: HERO,
});

const WHATSAPP_ASK = `${WHATSAPP_URL}?text=${encodeURIComponent("Hello Vortex Tours, I would like to ask about a vehicle for my trip.")}`;

export default function VehiclesPage() {
  return (
    <main className="bg-cream">
      <JsonLd
        data={[
          itemListJsonLd("Vehicles for Gilgit-Baltistan trips", VEHICLES.map(({ id, name }) => ({ name, path: `${VEHICLES_PATH}#${id}` }))),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Vehicles", path: VEHICLES_PATH },
          ]),
        ]}
      />

      <section className="relative overflow-hidden bg-forest">
        <div className="absolute inset-0">
          <Image src={HERO.src} alt={HERO.alt} fill priority quality={85} sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/60 to-forest/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-forest/30" />
        </div>
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-36 sm:px-6 sm:pb-16 lg:px-8 lg:pb-20 lg:pt-40">
          <span className="inline-flex rounded-full bg-cream/95 px-4 py-1.5 text-[0.6875rem] font-semibold tracking-wide text-green sm:text-xs">
            VEHICLES
          </span>
          <h1 className="mt-5 max-w-3xl font-serif text-[1.875rem] font-semibold leading-[1.12] tracking-tight text-cream sm:text-5xl">
            Cars, 4×4s, jeeps and vans for the mountains
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-cream/85 sm:text-base">
            The road decides the vehicle. Tell us where you want to go and how many you are, and we will arrange one that suits
            both, with a driver.
          </p>
        </div>
      </section>

      <section className="section-y mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Choose by road and group"
          heading={
            <>
              Our <span className="text-green">vehicles</span>
            </>
          }
          intro="Every vehicle comes with a driver. Tell us about large bags, because they can take up a seat."
        />
        <ul className="grid gap-[var(--space-gap)] sm:grid-cols-2">
          {VEHICLES.map((vehicle) => (
            <li
              key={vehicle.id}
              id={vehicle.id}
              className="group flex flex-col overflow-hidden rounded-[1.375rem] bg-white shadow-[0_0.125rem_1.125rem_rgba(18,36,28,0.07)]"
            >
              <VehicleMedia vehicle={vehicle} className="aspect-[4/3]" />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-2xl text-forest">{vehicle.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-green">
                  <UsersIcon size={16} />
                  {vehicle.seats} seats
                </p>
                <ul className="mt-4 space-y-2 text-[0.9375rem] leading-snug text-forest">
                  {vehicle.goodFor.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-0.5 shrink-0 text-green">
                        <CheckIcon size={16} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5">
                  <p className="border-t border-forest/10 pt-4 text-sm leading-relaxed text-muted">{vehicle.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-b mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="mb-12 overflow-hidden rounded-[1.375rem] bg-forest md:grid md:grid-cols-[17rem_1fr] lg:grid-cols-[21rem_1fr]">
          <div className="relative aspect-[5/4] md:aspect-auto md:min-h-[24rem]">
            <Image
              src={VEHICLE_LEAD.photo}
              alt={`${VEHICLE_LEAD.name}, ${VEHICLE_LEAD.role.toLowerCase()} at Vortex Tours`}
              fill
              sizes="(min-width: 1024px) 336px, (min-width: 768px) 272px, 100vw"
              className="object-cover object-[50%_25%]"
            />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:px-12 lg:py-10">
            <p className="flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">
              <span className="h-px w-8 bg-gold/60" />
              Your vehicle contact
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-cream sm:text-4xl">{VEHICLE_LEAD.name}</h2>
            <p className="mt-1 text-[0.9375rem] text-cream/70">{VEHICLE_LEAD.role}, Vortex Tours</p>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-cream/80 sm:text-base">
              Not sure which vehicle you need? Call with your route, dates and group size, and ask about seats, availability and
              price before you book.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-12 gap-y-5 border-t border-cream/10 pt-6">
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <PhoneIcon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-cream/60">Phone</p>
                  <a href={VEHICLE_LEAD.phoneHref} className="whitespace-nowrap text-base font-semibold text-cream transition-colors hover:text-gold sm:text-lg">
                    {VEHICLE_LEAD.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <MailIcon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-cream/60">Email</p>
                  <a href={`mailto:${VEHICLE_LEAD.email}`} className="break-all text-base font-semibold text-cream transition-colors hover:text-gold sm:text-lg">
                    {VEHICLE_LEAD.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={VEHICLE_LEAD.phoneHref}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-gold/90"
              >
                Call {VEHICLE_LEAD.name}
              </a>
              <LinkButton href={WHATSAPP_ASK} target="_blank" rel="noopener" variant="outline">
                WhatsApp our office
              </LinkButton>
            </div>
          </div>
        </div>

        <h2 className="font-serif text-2xl text-forest sm:text-3xl">Which vehicle for which place?</h2>
        <ul className="mt-5 divide-y divide-forest/10 rounded-[1.375rem] border border-forest/10 bg-white px-5 sm:px-7">
          {ROUTE_VEHICLES.map(({ route, href, vehicle, why }) => (
            <li key={route} className="grid gap-1 py-4 text-[0.9375rem] sm:grid-cols-3 sm:gap-4">
              <Link href={href} className="font-semibold text-green underline underline-offset-4 hover:text-green-dark">
                {route}
              </Link>
              <span className="text-forest">{vehicle}</span>
              <span className="text-muted">{why}</span>
            </li>
          ))}
        </ul>

        <LinkButton href="/plan-your-trip" className="mt-8">
          Plan your trip
        </LinkButton>
      </section>
    </main>
  );
}
