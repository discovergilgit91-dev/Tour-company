import Link from "next/link";
import { PAGE_SIZE } from "@/lib/admin/records";

const LINK_CLASS =
  "flex min-h-11 items-center rounded-full border border-forest/20 bg-white px-5 text-sm font-semibold text-forest hover:border-forest/50";

export default function Pagination({
  basePath,
  page,
  total,
  params = {},
}: {
  basePath: string;
  page: number;
  total: number;
  params?: Record<string, string>;
}) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages <= 1) return null;

  const href = (target: number) => {
    const search = new URLSearchParams(Object.entries(params).filter(([, value]) => value));
    if (target > 1) search.set("page", String(target));
    const text = search.toString();
    return text ? `${basePath}?${text}` : basePath;
  };

  return (
    <nav aria-label="Pages" className="mt-6 flex items-center justify-between gap-3">
      {page > 1 ? (
        <Link href={href(page - 1)} className={LINK_CLASS}>
          Newer
        </Link>
      ) : (
        <span />
      )}
      <p className="text-sm text-muted">
        Page {page} of {pages}
      </p>
      {page < pages ? (
        <Link href={href(page + 1)} className={LINK_CLASS}>
          Older
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
