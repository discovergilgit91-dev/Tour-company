import Link from "next/link";
import type { ReactNode } from "react";

const INLINE_LINK = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g;

const INLINE_LINK_CLASS =
  "font-medium text-green underline decoration-green/30 underline-offset-[0.1875rem] transition-colors duration-300 hover:text-green-dark hover:decoration-green-dark/60";

/** Turns [label](/path) and [label](https://…) markup in body text into real links; everything else stays plain text. */
export function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    nodes.push(
      match[2].startsWith("/") ? (
        <Link key={start} href={match[2]} className={INLINE_LINK_CLASS}>
          {match[1]}
        </Link>
      ) : (
        <a key={start} href={match[2]} target="_blank" rel="noopener" className={INLINE_LINK_CLASS}>
          {match[1]}
        </a>
      )
    );
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

/** "Day 1 — …", "Easy: …", "Hunza blossom: …" — gives a short lead-in label a little weight. */
const LEAD_IN = /^([^—:[\]]{2,32}?)(\s—|:)\s/;

export function renderListItem(item: string): ReactNode {
  const match = item.match(LEAD_IN);
  if (!match) return renderInline(item);
  return (
    <>
      <span className="font-semibold text-forest">
        {match[1]}
        {match[2]}
      </span>{" "}
      {renderInline(item.slice(match[0].length))}
    </>
  );
}
