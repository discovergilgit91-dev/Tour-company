import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { formatDateTime } from "@/lib/admin/format";
import { STATUSES, type Status } from "@/lib/admin/status";
import EmailWarning from "./EmailWarning";
import Pagination from "./Pagination";
import StatusBadge from "./StatusBadge";
import { CARD_CLASS, FIELD_CLASS, LABEL_CLASS } from "./styles";

export type RecordRow = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  /** What they asked for, e.g. the tour name or the destinations. */
  trip: string;
  /** Dates and group size. */
  detail: string;
  status: Status;
  emailSent: boolean;
};

/** The rows themselves: a table on wide screens, tappable cards on phones. */
export function RecordTable({ basePath, rows, tripLabel }: { basePath: string; rows: RecordRow[]; tripLabel: string }) {
  return (
    <>
      <ul className="space-y-3 md:hidden">
        {rows.map((row) => (
          <li key={row.id}>
            <Link href={`${basePath}/${row.id}`} className={`${CARD_CLASS} block p-4 active:bg-gold/10`}>
              <div className="flex items-start justify-between gap-3">
                <p className="min-w-0 font-serif text-lg leading-tight text-forest [overflow-wrap:anywhere]">{row.name}</p>
                <StatusBadge status={row.status} />
              </div>
              <p className="mt-2 text-sm text-forest">{row.trip}</p>
              <p className="mt-0.5 text-sm text-muted">{row.detail}</p>
              <p className="mt-2 text-xs text-muted">
                {row.phone} · {formatDateTime(row.createdAt)}
              </p>
              {!row.emailSent && (
                <p className="mt-2">
                  <EmailWarning />
                </p>
              )}
            </Link>
          </li>
        ))}
      </ul>

      <div className={`${CARD_CLASS} hidden overflow-x-auto md:block`}>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/10 text-xs text-muted">
            <tr>
              {["Received", "Name", "Contact", tripLabel, "Status"].map((heading) => (
                <th key={heading} scope="col" className="px-4 py-3 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/8">
            {rows.map((row) => (
              // The name's link stretches over the row, so the whole row opens it.
              <tr key={row.id} className="relative align-top transition-colors hover:bg-gold/[0.07]">
                <td className="whitespace-nowrap px-4 py-3.5 text-muted">{formatDateTime(row.createdAt)}</td>
                <td className="px-4 py-3.5 font-semibold text-forest [overflow-wrap:anywhere]">
                  <Link href={`${basePath}/${row.id}`} className="after:absolute after:inset-0">
                    {row.name}
                  </Link>
                </td>
                <td className="px-4 py-3.5 text-muted [overflow-wrap:anywhere]">
                  {row.phone}
                  <br />
                  {row.email}
                </td>
                <td className="px-4 py-3.5 text-forest">
                  {row.trip}
                  <br />
                  <span className="text-muted">{row.detail}</span>
                </td>
                <td className="px-4 py-3.5">
                  <StatusBadge status={row.status} />
                  {!row.emailSent && (
                    <div className="mt-1.5 whitespace-nowrap">
                      <EmailWarning />
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function RecordList({
  title,
  basePath,
  tripLabel,
  searchHint,
  rows,
  total,
  query,
  status,
  page,
}: {
  title: string;
  basePath: string;
  tripLabel: string;
  searchHint: string;
  rows: RecordRow[];
  total: number;
  query: string;
  status: Status | null;
  page: number;
}) {
  const filtered = Boolean(query || status);

  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="font-serif text-3xl text-forest">{title}</h1>
        <p className="text-sm text-muted">
          {total.toLocaleString("en")} {filtered ? "found" : "in total"}
        </p>
      </div>

      <form method="get" action={basePath} className="mt-5 flex flex-wrap items-end gap-3">
        <div className="min-w-[12rem] flex-1 basis-full sm:basis-0">
          <label htmlFor="q" className={LABEL_CLASS}>
            Search
          </label>
          <input id="q" name="q" type="search" defaultValue={query} placeholder={searchHint} className={FIELD_CLASS} />
        </div>
        <div className="flex-1 sm:flex-none">
          <label htmlFor="status" className={LABEL_CLASS}>
            Status
          </label>
          <select id="status" name="status" defaultValue={status ?? ""} className={`${FIELD_CLASS} cursor-pointer`}>
            <option value="">All statuses</option>
            {STATUSES.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>
        <Button type="submit" className="min-h-11">
          Apply
        </Button>
        {filtered && (
          <Link href={basePath} className="flex min-h-11 items-center px-1 text-sm font-semibold text-green">
            Clear
          </Link>
        )}
      </form>

      <div className="mt-5">
        {rows.length > 0 ? (
          <RecordTable basePath={basePath} rows={rows} tripLabel={tripLabel} />
        ) : (
          <p className={`${CARD_CLASS} p-6 text-sm text-muted`}>
            {filtered || page > 1 ? "Nothing matches. Try clearing the search or the status." : "Nothing here yet."}
          </p>
        )}
      </div>

      <Pagination basePath={basePath} page={page} total={total} params={{ q: query, status: status ?? "" }} />
    </>
  );
}
