/** Shown on records the team was never emailed about. The reason is only given on the detail page. */
export default function EmailWarning({ reason }: { reason?: string | null }) {
  return (
    <span className="inline-flex items-start gap-1.5 text-xs font-semibold text-red-700">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-px shrink-0">
        <path d="M12 4 2.8 20h18.4L12 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M12 10v4.5M12 17.2v.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="[overflow-wrap:anywhere]">Email not sent{reason ? `: ${reason}` : ""}</span>
    </span>
  );
}
