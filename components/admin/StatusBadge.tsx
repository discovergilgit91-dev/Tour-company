import type { Status } from "@/lib/admin/status";

const STYLES: Record<Status, string> = {
  New: "bg-gold/20 text-forest",
  Contacted: "bg-forest/10 text-forest",
  Confirmed: "bg-green text-white",
  Cancelled: "bg-white text-muted ring-1 ring-inset ring-forest/20",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${STYLES[status] ?? STYLES.Contacted}`}
    >
      {status}
    </span>
  );
}
