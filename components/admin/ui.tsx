import Link from "next/link";
import { STATUSES, STATUS_LABEL, type Status } from "@/lib/admin/records";
import { telHref, whatsAppHref } from "@/lib/admin/format";

/* Small server-rendered building blocks shared by the admin pages. */

const STATUS_STYLE: Record<Status, string> = {
  new: "bg-gold/15 text-[#7a5b1f] ring-gold/40",
  contacted: "bg-sky-50 text-sky-800 ring-sky-200",
  confirmed: "bg-green/10 text-green-dark ring-green/30",
  cancelled: "bg-forest/[0.05] text-muted ring-forest/15",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold ring-1 ring-inset ${STATUS_STYLE[status] ?? STATUS_STYLE.new}`}
    >
      {STATUS_LABEL[status] ?? status}
    </span>
  );
}

export function PageTitle({ title, subtitle, back }: { title: string; subtitle?: string; back?: { href: string; label: string } }) {
  return (
    <div className="mb-6">
      {back && (
        <Link href={back.href} className="mb-3 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-green hover:text-green-dark">
          <span aria-hidden>←</span> {back.label}
        </Link>
      )}
      <h1 className="font-serif text-2xl text-forest sm:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
    </div>
  );
}

export function Notice({ message }: { message: string }) {
  return (
    <div role="status" className="rounded-2xl border border-gold/40 bg-gold/10 px-5 py-4 text-sm leading-relaxed text-forest">
      {message}
    </div>
  );
}

export function EmptyState({ text }: { text: string }) {
  return <div className="rounded-2xl border border-dashed border-forest/20 bg-white/60 px-5 py-10 text-center text-sm text-muted">{text}</div>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-forest/10 bg-white p-4 shadow-[0_0.125rem_1rem_rgba(18,36,28,0.05)] sm:p-6 ${className}`}>
      {children}
    </section>
  );
}

const FIELD =
  "min-h-11 rounded-xl border border-forest/15 bg-white px-3.5 text-base text-forest outline-none focus:border-green/60 focus:ring-4 focus:ring-green/10 sm:text-sm";

/** GET form: search box + status filter (+ optional extra select). Resets to page 1. */
export function ListToolbar({
  action,
  q,
  status,
  extra,
}: {
  action: string;
  q: string;
  status: Status | null;
  extra?: { name: string; value: string | null; label: string; options: { value: string; label: string }[] };
}) {
  return (
    <form action={action} method="get" className="mb-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
      <label className="sr-only" htmlFor="q">
        Search
      </label>
      <input
        id="q"
        name="q"
        type="search"
        defaultValue={q}
        placeholder="Search name, email, phone…"
        className={`${FIELD} w-full sm:w-72`}
      />
      <div className="flex gap-2.5">
        <label className="sr-only" htmlFor="status">
          Status
        </label>
        <select id="status" name="status" defaultValue={status ?? ""} className={`${FIELD} min-w-0 flex-1 cursor-pointer sm:flex-none`}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABEL[s]}
            </option>
          ))}
        </select>
        {extra && (
          <>
            <label className="sr-only" htmlFor={extra.name}>
              {extra.label}
            </label>
            <select id={extra.name} name={extra.name} defaultValue={extra.value ?? ""} className={`${FIELD} min-w-0 flex-1 cursor-pointer sm:flex-none`}>
              <option value="">{extra.label}</option>
              {extra.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </>
        )}
      </div>
      <div className="flex gap-2.5">
        <button type="submit" className="min-h-11 flex-1 rounded-full bg-green px-5 text-sm font-semibold text-white hover:bg-green-dark sm:flex-none">
          Apply
        </button>
        {(q || status || extra?.value) && (
          <Link
            href={action}
            className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-forest/15 px-5 text-sm font-medium text-forest hover:bg-forest/5 sm:flex-none"
          >
            Clear
          </Link>
        )}
      </div>
    </form>
  );
}

export function Pagination({
  basePath,
  params,
  page,
  pageCount,
  total,
}: {
  basePath: string;
  params: Record<string, string | null | undefined>;
  page: number;
  pageCount: number;
  total: number;
}) {
  if (total === 0) return null;
  const href = (target: number) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) if (value) search.set(key, value);
    if (target > 1) search.set("page", String(target));
    const query = search.toString();
    return query ? `${basePath}?${query}` : basePath;
  };
  const linkClass = "flex min-h-11 items-center rounded-full border border-forest/15 bg-white px-4 text-sm font-medium text-forest hover:bg-forest/5";

  return (
    <nav aria-label="Pages" className="mt-5 flex items-center justify-between gap-3">
      <p className="text-xs text-muted">
        Page {page} of {pageCount} · {total} total
      </p>
      <div className="flex gap-2">
        {page > 1 && (
          <Link href={href(page - 1)} className={linkClass}>
            Previous
          </Link>
        )}
        {page < pageCount && (
          <Link href={href(page + 1)} className={linkClass}>
            Next
          </Link>
        )}
      </div>
    </nav>
  );
}

/** Call / WhatsApp / Email buttons for the visitor's own contact details. */
export function ContactButtons({ phone, email }: { phone: string; email: string }) {
  const tel = telHref(phone);
  const whatsApp = whatsAppHref(phone);
  const button = "flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors sm:flex-none";

  return (
    <div className="flex flex-wrap gap-2.5">
      {tel && (
        <a href={tel} className={`${button} bg-green text-white hover:bg-green-dark`}>
          Call
        </a>
      )}
      {whatsApp && (
        <a href={whatsApp} target="_blank" rel="noopener noreferrer" className={`${button} bg-[#1f8f4e] text-white hover:bg-[#187240]`}>
          WhatsApp
        </a>
      )}
      <a href={`mailto:${email}`} className={`${button} border border-forest/15 bg-white text-forest hover:bg-forest/5`}>
        Email
      </a>
    </div>
  );
}

/** Label/value rows for a detail view; empty values show a dash. */
export function DetailList({ items }: { items: [string, React.ReactNode][] }) {
  return (
    <dl className="divide-y divide-forest/[0.07]">
      {items.map(([label, value]) => (
        <div key={label} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
          <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{label}</dt>
          <dd className="min-w-0 break-words text-sm text-forest">{value === "" || value === null || value === undefined ? "—" : value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function pageFrom(value: string | undefined): number {
  const page = Math.trunc(Number(value));
  return Number.isFinite(page) && page > 0 ? Math.min(page, 10000) : 1;
}
