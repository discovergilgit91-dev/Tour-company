export const NAV_LINKS = [
  { href: "#why-choose-us", label: "Why Choose Us" },
  { href: "/lands", label: "Destinations" },
  { href: "/about", label: "About Us" },
  { href: "/tours", label: "Upcoming Tours & Events" },
  { href: "/vehicles", label: "Vehicles" },
  { href: "#partners", label: "Partners" },
  { href: "/blog", label: "Blog" },
  { href: "/plan-your-trip", label: "Plan Your Trip" },
];

/**
 * Hash hrefs ("#partners") only point at something on the homepage, where those
 * sections live. Prefixing "/" makes them work from every page: on the
 * homepage it's a same-page smooth scroll, anywhere else Next navigates to the
 * homepage and then scrolls to the section. Real paths pass through untouched.
 */
export function navHref(href: string): string {
  return href.startsWith("#") ? `/${href}` : href;
}
