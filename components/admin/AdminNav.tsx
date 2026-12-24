"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/trip-requests", label: "Trip requests" },
  { href: "/admin/chats", label: "Chats" },
];

/** `newCounts`: how many records still have the status New, by link. */
export default function AdminNav({ newCounts }: { newCounts: Record<string, number> }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Staff area" className="-mx-1 flex justify-between sm:justify-start sm:gap-2">
      {LINKS.map(({ href, label }) => {
        const newCount = newCounts[href] ?? 0;
        const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center justify-center gap-1.5 border-b-2 px-1 py-1 text-center text-[0.8125rem] font-medium leading-tight transition-colors sm:px-3 sm:text-sm ${
              active ? "border-gold text-cream" : "border-transparent text-cream/70 hover:text-cream"
            }`}
          >
            {label}
            {newCount > 0 && (
              <span className="rounded-full bg-gold px-1.5 py-0.5 text-[0.6875rem] font-bold leading-none text-forest">
                {newCount > 99 ? "99+" : newCount}
                <span className="sr-only"> new</span>
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
