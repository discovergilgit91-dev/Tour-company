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

/** The people behind the company: names, roles and photos as sent by the owner. Add people only once confirmed. */
export const TEAM = {
  founder: "Muhabat Khan",
  startedIn: 2026,
  members: [
    { name: "Muhabat Khan", role: "Founder and owner", photo: "/Images/team/muhabat-khan.jpg" },
    { name: "Salman Rasool", role: "Hotel management", photo: "/Images/team/salman-rasool.jpg" },
    { name: "Ali Ahmed", role: "Vehicle lead", photo: "/Images/team/ali-ahmed.jpg" },
    { name: "Radika Karim", role: "Tour guide", photo: "/Images/team/radika-karim.jpg" },
    { name: "Muhammad Sirang", role: "Tour guide", photo: "/Images/team/muhammad-sirang.jpg" },
  ],
} as const;

/** The team member guests can ask about vehicles; the phone and email are published at the owner's request (2026-12-31). */
export const VEHICLE_LEAD = {
  ...TEAM.members[2],
  phoneDisplay: "0348 5846822",
  phoneHref: "tel:+923485846822",
  email: "aleeahmed8a@gmail.com",
} as const;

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
