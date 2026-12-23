/**
 * Bookings per day for the last 30 days. Plain HTML/CSS bars rather than an
 * SVG so the labels stay at a readable size on a phone (an SVG viewBox would
 * shrink them). One series, so one color and no legend; hover or focus a day
 * for its exact count, and the table under "Show as table" has every value.
 */

const dayLabel = (day: string, withMonth = true) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", ...(withMonth ? { month: "short" } : {}) }).format(
    new Date(`${day}T00:00:00Z`)
  );

function niceMax(max: number) {
  if (max <= 4) return Math.max(max, 1);
  const step = Math.ceil(max / 4);
  return step * 4;
}

export default function BookingsChart({ data }: { data: { day: string; count: number }[] }) {
  const total = data.reduce((sum, d) => sum + d.count, 0);
  const peak = Math.max(0, ...data.map((d) => d.count));
  const top = niceMax(peak);
  const peakIndex = peak > 0 ? data.findIndex((d) => d.count === peak) : -1;
  const gridValues = top <= 4 ? Array.from({ length: top + 1 }, (_, i) => i) : [0, top / 4, top / 2, (3 * top) / 4, top];

  return (
    <figure className="rounded-2xl border border-forest/10 bg-white p-4 shadow-[0_0.125rem_1rem_rgba(18,36,28,0.05)] sm:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-serif text-lg text-forest">Bookings per day</span>
        <span className="text-xs text-muted">
          Last 30 days · {total} {total === 1 ? "booking" : "bookings"}
        </span>
      </figcaption>

      <div className="mt-7 flex gap-2">
        {/* y axis */}
        <div className="relative h-40 w-6 shrink-0 text-right text-[0.6875rem] tabular-nums text-muted sm:h-48" aria-hidden="true">
          {gridValues.map((value) => (
            <span key={value} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(value / top) * 100}%` }}>
              {value}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative h-40 sm:h-48">
            {gridValues.map((value) => (
              <div
                key={value}
                aria-hidden="true"
                className={`absolute inset-x-0 border-t ${value === 0 ? "border-forest/25" : "border-forest/[0.07]"}`}
                style={{ bottom: `${(value / top) * 100}%` }}
              />
            ))}

            <ol className="absolute inset-0 flex items-end gap-[2px]" aria-label="Bookings per day">
              {data.map((d, i) => {
                const height = (d.count / top) * 100;
                const label = `${dayLabel(d.day)}: ${d.count} ${d.count === 1 ? "booking" : "bookings"}`;
                return (
                  // The whole column is the hover/focus target, not just the bar.
                  <li key={d.day} tabIndex={0} aria-label={label} className="group relative flex h-full flex-1 items-end outline-none">
                    {d.count > 0 && (
                      <span
                        className="block w-full rounded-t-[4px] bg-green transition-colors group-hover:bg-green-dark group-focus-visible:bg-green-dark"
                        style={{ height: `${Math.max(height, 2)}%` }}
                      />
                    )}
                    {i === peakIndex && (
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 -translate-x-1/2 -translate-y-full pb-1 text-[0.6875rem] font-semibold tabular-nums text-forest group-hover:opacity-0"
                        style={{ bottom: `${height}%` }}
                      >
                        {d.count}
                      </span>
                    )}
                    <span
                      role="tooltip"
                      className={`pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap rounded-lg bg-forest px-2.5 py-1.5 text-[0.6875rem] text-cream shadow-lg group-hover:block group-focus-visible:block ${
                        i < 4 ? "left-0" : i > data.length - 5 ? "right-0" : "left-1/2 -translate-x-1/2"
                      }`}
                    >
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* x axis: first day, every 7th, and today */}
          <div className="relative mt-1.5 h-4 text-[0.6875rem] text-muted" aria-hidden="true">
            {data.map((d, i) =>
              i === 0 || i === data.length - 1 || (i % 7 === 0 && i < data.length - 4) ? (
                <span
                  key={d.day}
                  className={`absolute whitespace-nowrap ${i === 0 ? "left-0" : i === data.length - 1 ? "right-0" : "-translate-x-1/2"}`}
                  style={i === 0 || i === data.length - 1 ? undefined : { left: `${((i + 0.5) / data.length) * 100}%` }}
                >
                  {i === data.length - 1 ? "Today" : dayLabel(d.day)}
                </span>
              ) : null
            )}
          </div>
        </div>
      </div>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-xs font-semibold text-green hover:text-green-dark">Show as table</summary>
        <div className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-forest/10">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-cream text-muted">
              <tr>
                <th className="px-3 py-2 font-semibold">Day</th>
                <th className="px-3 py-2 text-right font-semibold">Bookings</th>
              </tr>
            </thead>
            <tbody>
              {[...data].reverse().map((d) => (
                <tr key={d.day} className="border-t border-forest/[0.06]">
                  <td className="px-3 py-1.5">{dayLabel(d.day)}</td>
                  <td className="px-3 py-1.5 text-right tabular-nums">{d.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
