/**
 * Site-wide constants for absolute URLs and structured data.
 *
 * SITE_URL is the one place the site's public address is set: the sitemap,
 * robots.txt, canonical links, share images and structured data all use it.
 * To move to a new domain, set the SITE_URL environment variable (server-only)
 * in Vercel, e.g. https://vortextours.pk, and redeploy — or change the fallback
 * below. Only switch once the domain actually opens the site.
 */
export const SITE_URL = (process.env.SITE_URL || "https://tour-company-zeta.vercel.app").replace(/\/+$/, "");

/** The name used in page titles and Open Graph `siteName` (also used by app/layout.tsx). */
export const SITE_NAME = "Vortex Tours";

/** Other spellings of the brand people may search for: the logo's one-word form and the singular. */
export const SITE_ALTERNATE_NAMES = ["VortexTours", "Vortex Tour"];

/** Publisher logo for structured data (the same artwork the header uses). */
export const SITE_LOGO_PATH = "/Images/brand/vortextours-lockup-dark.png";

/**
 * The registered company behind the brand: its registration with the Securities
 * and Exchange Commission of Pakistan (SECP). This is a company registration,
 * not a tourism licence — don't describe it as one.
 */
export const COMPANY_REGISTRATION = {
  legalName: "VORTEXTOUR.PK (PRIVATE) LIMITED",
  /** SECP Corporate Unique Identification Number (CUIN). */
  number: "0368159",
  verifyUrl: "https://leap.secp.gov.pk/#/verify-company-info/0368159",
} as const;

/** The people behind the company, as confirmed by the owner. Names of guides are added only once confirmed. */
export const TEAM = { contact: "Muhabat Khan", guides: 5, startedIn: 2026 } as const;

/** The public contact email, shown on every page. Change it here once info@vortextours.pk works. */
export const CONTACT_EMAIL = "discovergilgit91@gmail.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;

/** Company phone: as shown on the page, and as a tel: link. */
export const CONTACT_PHONE_DISPLAY = "0342 5166403";
export const CONTACT_PHONE_HREF = "tel:+923425166403";

/** The company's office: the street part for structured data, and the full line shown on pages. */
export const OFFICE_STREET = "Office No. 110, Nadir Chowk, Jutial";
export const OFFICE_ADDRESS = `${OFFICE_STREET}, Gilgit, Gilgit-Baltistan`;

/** Opens a WhatsApp chat with the company phone number. */
export const WHATSAPP_URL = "https://wa.me/923425166403";

/** The company's social profiles — the one place these URLs live. */
export const SOCIAL_URLS = {
  instagram: "https://www.instagram.com/vortex_tours_company/",
  facebook: "https://www.facebook.com/61596992375196/",
  tiktok: "https://www.tiktok.com/@vortextours",
  youtube: "https://www.youtube.com/@vortex_tours",
} as const;

/** Turns a site path ("/blog", "/Images/a(1).png") into a full, URL-encoded absolute URL. */
export function absoluteUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${encodeURI(normalized)}`;
}
