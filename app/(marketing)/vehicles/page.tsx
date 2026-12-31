import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { LinkButton } from "@/components/ui/Button";
import { CheckIcon, UsersIcon } from "@/components/ui/icons";
import SectionHeader from "@/components/ui/SectionHeader";
import VehicleMedia from "@/components/VehicleMedia";
import { breadcrumbJsonLd, itemListJsonLd, pageMetadata } from "@/lib/seo";
import { WHATSAPP_URL } from "@/lib/site";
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
              <VehicleMedia vehicle={vehicle} className="aspect-[16/9]" />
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

        <div className="mt-10 flex flex-col gap-5 rounded-[1.375rem] bg-forest p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-serif text-2xl text-cream sm:text-3xl">Not sure which one you need?</h2>
            <p className="mt-2 max-w-xl text-[0.9375rem] leading-relaxed text-cream/75">
              Send us your route, dates and group size. We will tell you the vehicle and the price before you book.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="/plan-your-trip">Plan your trip</LinkButton>
            <LinkButton href={WHATSAPP_ASK} target="_blank" rel="noopener" variant="outline">
              Ask on WhatsApp
            </LinkButton>
          </div>
        </div>
      </section>
    </main>
  );
}
