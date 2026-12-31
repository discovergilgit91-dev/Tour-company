import Image from "next/image";
import type { Vehicle } from "@/lib/vehicles";
import VehicleArt from "./VehicleArt";

/** The picture area of a vehicle card: the real photo when there is one, otherwise the drawing. */
export default function VehicleMedia({ vehicle, className = "" }: { vehicle: Vehicle; className?: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden bg-forest ${className}`}>
      {vehicle.photo ? (
        <Image
          src={vehicle.photo}
          alt={vehicle.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
      ) : (
        <VehicleArt kind={vehicle.id} />
      )}
      <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-forest">
        {vehicle.badge}
      </span>
    </div>
  );
}
