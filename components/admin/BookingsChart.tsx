"use client";

import { useState } from "react";
import { formatDay } from "@/lib/admin/format";

type Day = { day: string; total: number };

const bookings = (count: number) => `${count} ${count === 1 ? "booking" : "bookings"}`;
const shortDay = (day: string) => formatDay(day).replace(/ \d{4}$/, "");

/** Inline SVG column chart: hover, tap or use the arrow keys to read a day. */
export default function BookingsChart({ data }: { data: Day[] }) {
  const [active, setActive] = useState<number | null>(null);

  // An even maximum keeps the halfway gridline on a whole number.
  const max = Math.max(2, Math.ceil(Math.max(...data.map((d) => d.total)) / 2) * 2);
  const total = data.reduce((sum, d) => sum + d.total, 0);
  const shown = active === null ? null : data[active];

  return (
    <div className="mt-1">
      <p aria-live="polite" className="text-sm text-muted">
        {shown ? `${formatDay(shown.day)}: ${bookings(shown.total)}` : `${bookings(total)} in total`}
      </p>

      <div className="mt-5 flex gap-2">
        <div aria-hidden="true" className="relative w-6 shrink-0 text-right text-xs text-muted">
          {[max, max / 2, 0].map((tick) => (
            <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ top: `${100 - (tick / max) * 100}%` }}>
              {tick}
            </span>
          ))}
        </div>

        <div
          role="group"
          tabIndex={0}
          aria-label="Bookings per day. Use the left and right arrow keys to read each day."
          className="relative flex h-40 min-w-0 flex-1 rounded-sm border-b border-forest/30 outline-none focus-visible:ring-2 focus-visible:ring-green"
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
          onKeyDown={(event) => {
            const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
            if (!step) return;
            event.preventDefault();
            setActive((current) =>
              current === null ? data.length - 1 : Math.min(data.length - 1, Math.max(0, current + step))
            );
          }}
        >
          {/* One unit per day across, 0 to max upwards; the drawing stretches to fit. */}
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${data.length} ${max}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            {[0, max / 2].map((y) => (
              <line
                key={y}
                x1={0}
                x2={data.length}
                y1={y}
                y2={y}
                className="stroke-forest/10"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {data.map((d, index) => (
              <g key={d.day} onPointerEnter={() => setActive(index)} onPointerDown={() => setActive(index)}>
                {/* The full-height slot is the hover and tap target, not just the column. */}
                <rect x={index} y={0} width={1} height={max} className={active === index ? "fill-gold/20" : "fill-transparent"} />
                <rect x={index + 0.19} y={max - d.total} width={0.62} height={d.total} className="fill-green" />
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div aria-hidden="true" className="ml-8 mt-2 flex justify-between text-xs text-muted">
        <span>{shortDay(data[0].day)}</span>
        <span>{shortDay(data[Math.floor(data.length / 2)].day)}</span>
        <span>Today</span>
      </div>

      <details className="mt-4 text-sm">
        <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-green">Show as a table</summary>
        <table className="w-full max-w-sm text-left">
          <thead className="text-xs text-muted">
            <tr>
              <th scope="col" className="py-1.5">Day</th>
              <th scope="col" className="py-1.5 text-right">Bookings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/8">
            {[...data].reverse().map((d) => (
              <tr key={d.day}>
                <td className="py-1.5">{formatDay(d.day)}</td>
                <td className="py-1.5 text-right">{d.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
