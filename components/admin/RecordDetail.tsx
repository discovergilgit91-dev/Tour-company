import Link from "next/link";
import type { RecordTable } from "@/lib/admin/records";
import { formatDateTime } from "@/lib/admin/format";
import type { Status } from "@/lib/admin/status";
import EmailWarning from "./EmailWarning";
import ContactButtons from "./ContactButtons";
import StatusBadge from "./StatusBadge";
import NotesForm from "./NotesForm";
import { CARD_CLASS } from "./styles";

type DetailRecord = {
  id: string;
  created_at: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  message: string | null;
  status: Status;
  notes: string;
  notified_email: boolean;
  notify_error: string | null;
};

export default function RecordDetail({
  table,
  record,
  backHref,
  backLabel,
  fields,
}: {
  table: RecordTable;
  record: DetailRecord;
  backHref: string;
  backLabel: string;
  /** Label and value pairs specific to this kind of record. */
  fields: [label: string, value: string | null][];
}) {
  const rows: [string, React.ReactNode][] = [
    ["Phone", record.phone],
    [
      "Email",
      record.email && (
        <a href={`mailto:${record.email}`} className="text-green underline underline-offset-2">
          {record.email}
        </a>
      ),
    ],
    ...fields,
    ["Received", formatDateTime(record.created_at)],
  ];

  return (
    <>
      <Link href={backHref} className="inline-flex min-h-11 items-center text-sm font-semibold text-green">
        ← {backLabel}
      </Link>

      <div className="mt-1 flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <h1 className="font-serif text-3xl leading-tight text-forest [overflow-wrap:anywhere]">
            {record.full_name || "No name"}
          </h1>
          <StatusBadge status={record.status} />
        </div>
        <div className="w-full sm:w-auto">
          <ContactButtons phone={record.phone} name={record.full_name} />
        </div>
      </div>

      {!record.notified_email && (
        <div className="mt-4">
          <EmailWarning reason={record.notify_error} />
        </div>
      )}

      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[1fr_22rem]">
        <section className={`${CARD_CLASS} p-5 sm:p-6`}>
          <h2 className="font-serif text-xl text-forest">Details</h2>
          <dl className="mt-3 divide-y divide-forest/8 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5">
                <dt className="text-muted">{label}</dt>
                <dd className="text-forest [overflow-wrap:anywhere]">{value || "Not given"}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-4 text-sm text-muted">Message</h3>
          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-forest [overflow-wrap:anywhere]">
            {record.message || "No message"}
          </p>
        </section>

        <section className={`${CARD_CLASS} p-5 sm:p-6`}>
          <h2 className="font-serif text-xl text-forest">Follow-up</h2>
          <NotesForm table={table} id={record.id} status={record.status} notes={record.notes} />
        </section>
      </div>
    </>
  );
}
