import Link from "next/link";
import { VEHICLES, VEHICLES_PATH } from "@/lib/vehicles";
import { LinkButton } from "./ui/Button";
import { ArrowIcon, UsersIcon } from "./ui/icons";
import SectionHeader from "./ui/SectionHeader";
import VehicleMedia from "./VehicleMedia";

/** Homepage teaser for /vehicles. */
export default function VehiclesSection() {
  return (
    <section id="vehicles" className="relative w-full overflow-hidden bg-cream section-b section-t-tight">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Vehicles"
          heading={
            <>
              A vehicle <span className="text-green">for every road</span>
            </>
          }
          intro="Paved highway or stony track, we match the vehicle to your route and group. Every trip comes with a driver."
          actions={
            <LinkButton href={VEHICLES_PATH} aria-label="More about our vehicles" variant="dark" className="text-[0.6875rem] uppercase tracking-[0.12em]">
              More
              <ArrowIcon size={14} />
            </LinkButton>
          }
        />

        <ul className="card-grid card-grid-4">
          {VEHICLES.map((vehicle) => (
            <li key={vehicle.id} className="flex">
              <Link
                href={`${VEHICLES_PATH}#${vehicle.id}`}
                className="group flex w-full flex-col overflow-hidden rounded-[1.375rem] bg-white shadow-[0_0.125rem_1.125rem_rgba(18,36,28,0.07)] outline-none focus-visible:ring-2 focus-visible:ring-green focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
              >
                <VehicleMedia vehicle={vehicle} className="aspect-[4/3]" />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl text-forest sm:text-2xl">{vehicle.name}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{vehicle.summary}</p>
                  <div className="mt-auto pt-4">
                    <div className="flex items-center justify-between border-t border-forest/10 pt-4 text-green">
                      <span className="flex items-center gap-2 text-sm text-forest">
                        <UsersIcon size={16} />
                        {vehicle.seats} seats
                      </span>
                      <ArrowIcon size={16} />
                    </div>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
