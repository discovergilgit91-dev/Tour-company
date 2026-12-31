import type { VehicleKind } from "@/lib/vehicles";

/* Side-view drawings, one per vehicle type, shown until there is a real photo.
   All share a 240×120 canvas with the ground at y=104 so they line up. */

function Wheel({ x, r = 13 }: { x: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={104 - r} r={r} className="fill-night stroke-cream" strokeWidth="2.5" />
      <circle cx={x} cy={104 - r} r={r * 0.4} className="fill-gold" />
    </g>
  );
}

const BODY = "fill-cream";
const GLASS = "fill-green-dark";
const TRIM = "stroke-forest/40";

const DRAWINGS: Record<VehicleKind, React.ReactNode> = {
  car: (
    <>
      <path className={BODY} d="M28 92V76c0-5 3-8 8-9l30-5 24-19c4-3 8-4 13-4h38c6 0 11 2 15 6l20 18 26 5c7 1 11 6 11 12v8c0 3-2 5-5 5H33c-3 0-5-1-5-1Z" />
      <path className={GLASS} d="m78 62 18-14c3-2 5-3 9-3h13v17H78ZM124 45h16c4 0 7 1 10 4l14 13h-40V45Z" />
      <path className={TRIM} strokeWidth="1.5" d="M121 64v27M130 69h8M84 69h8" />
      <path className="fill-gold" d="M203 72h8l1 6h-9zM28 74h7v6h-7z" />
      <Wheel x={66} />
      <Wheel x={174} />
    </>
  ),
  suv: (
    <>
      <path className="stroke-cream" strokeWidth="3" strokeLinecap="round" d="M62 26h84M72 26v6M104 26v6M136 26v6" />
      <path className={BODY} d="M40 88V42c0-6 4-10 10-10h96c5 0 9 2 12 6l16 20 30 5c6 1 9 5 9 10v15H40Z" />
      <path className={GLASS} d="M50 41h30v18H50zM86 41h28v18H86zM120 41h23c3 0 5 1 7 3l12 15h-42V41Z" />
      <path className={TRIM} strokeWidth="1.5" d="M83 62v25M117 62v25M89 67h8M123 67h8" />
      <rect x="29" y="46" width="11" height="28" rx="4" className="fill-gold" />
      <path className="fill-gold" d="M205 67h8v7h-8z" />
      <path className="stroke-cream" strokeWidth="4" strokeLinecap="round" d="M213 84h6M38 86h-6" />
      <Wheel x={72} r={16} />
      <Wheel x={178} r={16} />
    </>
  ),
  jeep: (
    <>
      <path className="stroke-cream" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" d="M58 60V28h74l14 32M96 28v32" />
      <path className="fill-gold" d="M54 23h80c3 0 4 2 4 4v5H54z" />
      <path className={BODY} d="M46 86V62c0-3 2-5 5-5h49v10c0 3 2 5 5 5h20c3 0 5-2 5-5V57h16l46 5c5 1 8 4 8 9v15H46Z" />
      <path className={TRIM} strokeWidth="1.5" d="M154 60v24M162 66h20M162 72h20" />
      <circle cx="195" cy="70" r="4" className="fill-gold" />
      <circle cx="40" cy="66" r="12" className="fill-night stroke-cream" strokeWidth="2.5" />
      <path className="stroke-cream" strokeWidth="4" strokeLinecap="round" d="M200 85h7" />
      <Wheel x={76} r={16} />
      <Wheel x={174} r={16} />
    </>
  ),
  van: (
    <>
      <path className={BODY} d="M26 92V36c0-7 4-11 11-11h126c7 0 12 2 16 8l20 28c5 3 13 5 15 12v14c0 3-2 5-5 5H26Z" />
      <path className={GLASS} d="M36 35h30v22H36zM72 35h30v22H72zM108 35h30v22h-30zM145 35h16c4 0 7 1 9 4l13 18h-38V35Z" />
      <path className={TRIM} strokeWidth="1.5" d="M105 60v31M141 60v31M26 66h114M146 66h8" />
      <path className="fill-gold" d="M205 70h9v7h-9zM26 70h5v10h-5z" />
      <Wheel x={62} />
      <Wheel x={180} />
    </>
  ),
};

export default function VehicleArt({ kind }: { kind: VehicleKind }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-green-dark via-forest to-night" aria-hidden="true">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" fill="none" className="absolute inset-0 h-full w-full">
        <path d="M-10 230 70 120l45 55 70-105 80 115 45-45 100 90v80H-10z" className="fill-cream/[0.06]" />
        <path d="m185 70 24 34-14-3-10 9-11-9-10 6z" className="fill-cream/20" />
        <path d="M-10 236h420v70H-10z" className="fill-night/70" />
        <path d="M0 262h400" className="stroke-gold/50" strokeWidth="2.5" strokeDasharray="22 16" />
      </svg>
      {/* ground line of the drawing sits on the road edge of the backdrop */}
      <svg viewBox="0 0 240 120" fill="none" className="absolute inset-x-0 bottom-[13%] mx-auto w-[74%] transition-transform duration-700 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none">
        <ellipse cx="120" cy="105" rx="100" ry="5" className="fill-night/60" />
        {DRAWINGS[kind]}
      </svg>
    </div>
  );
}
