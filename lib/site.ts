/**
 * Site-wide constants for absolute URLs and structured data. The canonical
 * origin comes from the SITE_URL environment variable (server-only — set it
 * to the production origin, e.g. https://discovergilgit.com); the fallback is
 * used when it isn't set, so local builds still produce well-formed URLs.
 */
export const SITE_URL = (process.env.SITE_URL ?? "https://discovergilgit.com").replace(/\/+$/, "");

/** The name used in page titles and Open Graph `siteName` (matches app/layout.tsx). */
export const SITE_NAME = "Discover Gilgit";

/** The longer brand name shown in the logo wordmark. */
export const SITE_LEGAL_NAME = "Discover Gilgit-Baltistan";

/** Publisher logo for structured data (the same artwork the header uses). */
export const SITE_LOGO_PATH = "/Images/tours/logo-dark.png";

/** Company phone: as shown on the page, and as a tel: link. */
export const CONTACT_PHONE_DISPLAY = "0342 5166403";
export const CONTACT_PHONE_HREF = "tel:+923425166403";

/** Opens a WhatsApp chat with the company phone number. */
export const WHATSAPP_URL = "https://wa.me/923425166403";

/** The company's social profiles — the one place these URLs live. */
export const SOCIAL_URLS = {
  instagram: "https://www.instagram.com/vortex_tours_company/",
  tiktok: "https://www.tiktok.com/@vortextours",
  youtube: "https://www.youtube.com/@vortex_tours",
} as const;

/** Turns a site path ("/blog", "/Images/a(1).png") into a full, URL-encoded absolute URL. */
export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${encodeURI(normalized)}`;
}
