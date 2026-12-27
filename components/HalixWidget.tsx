"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/**
 * Loads the Halix AI chat widget on public pages:
 *   <script src="{NEXT_PUBLIC_HALIX_SITE}/widget.js" data-halix="{NEXT_PUBLIC_HALIX_WIDGET_ID}" async>
 *
 * Both settings are public (NEXT_PUBLIC_*), so Next.js builds them into the
 * page: changing them needs a rebuild/redeploy. If either is empty, or the
 * site address isn't an http(s) URL, nothing is loaded and nothing is logged.
 * The private /admin area never loads it.
 */
const HALIX_SITE = process.env.NEXT_PUBLIC_HALIX_SITE?.trim() ?? "";
const HALIX_WIDGET_ID = process.env.NEXT_PUBLIC_HALIX_WIDGET_ID?.trim() ?? "";

function widgetSrc(site: string): string | null {
  try {
    const url = new URL(site);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return `${url.origin}${url.pathname.replace(/\/+$/, "")}/widget.js`;
  } catch {
    return null;
  }
}

const SRC = HALIX_SITE && HALIX_WIDGET_ID ? widgetSrc(HALIX_SITE) : null;

export default function HalixWidget() {
  const pathname = usePathname();
  if (!SRC) return null;
  if (pathname === "/admin" || pathname?.startsWith("/admin/")) return null;

  return <Script id="halix-widget" src={SRC} data-halix={HALIX_WIDGET_ID} strategy="afterInteractive" />;
}
