import Link from "next/link";
import { Logo, LogoIcon } from "./ui/Logo";
import {
  ArrowIcon,
  CompassIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "./ui/icons";
import { BLOG_POSTS } from "@/lib/blog";
import { NAV_LINKS, navHref } from "@/lib/nav";
import { COMPANY_REGISTRATION, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, SOCIAL_URLS, WHATSAPP_URL } from "@/lib/site";

type FooterLinkItem = { href: string; label: string };

const CONTACT_DETAILS = [
  {
    label: "Email",
    value: "hello@discovergilgit.com",
    href: "mailto:hello@discovergilgit.com",
    Icon: MailIcon,
  },
  {
    label: "Phone",
    value: CONTACT_PHONE_DISPLAY,
    href: CONTACT_PHONE_HREF,
    Icon: PhoneIcon,
  },
  {
    label: "Office",
    value: "Jutial Road, Gilgit, Gilgit-Baltistan",
    href: undefined,
    Icon: PinIcon,
  },
];

// Instagram, TikTok and YouTube come from SOCIAL_URLS in lib/site.ts. Paste a
// full profile URL here to show the Facebook icon; while it is empty the icon
// is left out, because an icon that goes nowhere is worse than none.
const FACEBOOK_URL = "";

function InstagramIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.5 21v-7.2h2.4l.4-2.8h-2.8V9.1c0-.8.2-1.4 1.4-1.4h1.5V5.2C16.9 5.1 15.9 5 14.8 5c-2.5 0-4.2 1.5-4.2 4.3v2.7H8.2v2.8h2.4V21h3.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.2 3.5c.4 2.6 2.1 4.3 4.8 4.6v2.7c-1.7 0-3.2-.5-4.6-1.4v5.8a5.3 5.3 0 1 1-5.3-5.3c.3 0 .6 0 .9.1v2.8a2.6 2.6 0 1 0 1.7 2.4V3.5h2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="2.5"
        y="5.5"
        width="19"
        height="13"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M10.3 9.3v5.4l4.6-2.7-4.6-2.7Z" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3.5a8.4 8.4 0 0 0-7.2 12.7L3.8 20.5l4.4-1.2A8.4 8.4 0 1 0 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M9 9.6c.1-.6.6-.6 1-.6h.5c.3 0 .5.1.6.4l.6 1.4c.1.2 0 .5-.1.6l-.5.6c-.1.1-.1.3 0 .4.4.9 1.2 1.7 2.1 2.1.1.1.3.1.4 0l.6-.5c.2-.1.4-.2.6-.1l1.4.6c.3.1.4.3.4.6v.5c0 .4 0 .9-.6 1-1 .2-2.4 0-4.2-1.2-1.5-1-2.4-2.2-2.9-3.4-.5-1.1-.5-2-.4-2.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

const SOCIAL_LINKS: {
  href: string;
  label: string;
  Icon: () => React.JSX.Element;
}[] = [
  { href: SOCIAL_URLS.instagram, label: "Vortex Tours on Instagram", Icon: InstagramIcon },
  { href: SOCIAL_URLS.tiktok, label: "Vortex Tours on TikTok", Icon: TikTokIcon },
  { href: SOCIAL_URLS.youtube, label: "Vortex Tours on YouTube", Icon: YouTubeIcon },
  { href: FACEBOOK_URL, label: "Facebook", Icon: FacebookIcon },
  // wa.me opens a WhatsApp chat with the same number shown under Contact.
  { href: WHATSAPP_URL, label: "WhatsApp", Icon: WhatsAppIcon },
].filter((link) => link.href);

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 lg:h-8 lg:w-8 text-cream/55 transition-all duration-200 hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
    >
      {children}
    </a>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group flex min-h-11 items-center justify-between gap-4 text-[0.8125rem] text-cream/60 transition-colors hover:text-cream lg:min-h-0"
    >
      <span>{children}</span>
      <ArrowIcon />
    </Link>
  );
}

function FooterColumn({
  title,
  links,
  className = "",
  viewAll,
}: {
  title: string;
  links: FooterLinkItem[];
  className?: string;
  /** Closing link under the list, in the same gold style as "Plan your journey". */
  viewAll?: FooterLinkItem;
}) {
  return (
    <div className={className}>
      <h3 className="inline-block border-b border-gold/40 pb-2 font-serif text-[0.8125rem] font-semibold text-gold">
        {title}
      </h3>
      <ul className="mt-4 space-y-0 lg:space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <FooterLink href={link.href}>{link.label}</FooterLink>
          </li>
        ))}
      </ul>

      {viewAll && (
        <Link
          href={viewAll.href}
          className="mt-2 inline-flex min-h-11 items-center gap-2.5 text-[0.8125rem] font-medium text-gold transition-colors hover:text-gold/80 lg:mt-4 lg:min-h-0"
        >
          <span>{viewAll.label}</span>
          <ArrowIcon />
        </Link>
      )}
    </div>
  );
}

export default function Footer() {
  // Same helper the header uses: section links ("#reviews") become "/#reviews"
  // so they work from any page, real page links ("/lands") pass through.
  const exploreLinks: FooterLinkItem[] = NAV_LINKS.map((link) => ({
    ...link,
    href: navHref(link.href),
  }));

  // The two newest articles.
  const latestPosts: FooterLinkItem[] = BLOG_POSTS.slice(0, 2).map((post) => ({
    href: `/blog/${post.slug}`,
    label: post.title,
  }));

  return (
    <footer className="relative overflow-hidden bg-night text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[26.25rem] w-[26.25rem] rounded-full bg-green/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-[21.875rem] w-[21.875rem] rounded-full bg-gold/[0.04] blur-3xl"
      />

      {/* Same container as every section above (WhyChooseUs, AboutStory, UpcomingTours, ...):
          max-w-7xl + px-5 sm:px-6 lg:px-8, so the footer's edges line up with
          the rest of the page at every width. */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-8 pb-[calc(env(safe-area-inset-bottom)+5rem)] sm:px-6 sm:pt-9 lg:px-8 lg:pt-10">
        {/* Brand gets its own full-width row at every breakpoint below
            desktop (sm:grid-cols-3 + sm:col-span-3), with Explore/Blog/
            Contact sharing the row below it — two rows instead of the four
            stacking one-per-row the way a plain sm:grid-cols-2 would leave
            Brand and Contact (the two widest blocks) each alone on a row. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4">
          {/* BRAND */}
          <div className="border-b border-cream/[0.08] pb-6 col-span-2 sm:col-span-3 sm:pb-7 lg:col-span-1 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <Logo />

            <p className="mt-4 max-w-[17.8125rem] text-[0.8125rem] leading-[1.7] text-cream/60">
              Guided journeys through the valleys, rivers, villages, and peaks
              of Gilgit-Baltistan.
            </p>

            <div className="mt-5 flex w-full max-w-[18.875rem] items-center gap-3 rounded-xl border border-cream/[0.09] bg-cream/[0.025] px-3.5 py-3">
              <CompassIcon />
              <div className="min-w-0">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  Our Home
                </p>
                <p className="mt-1 truncate text-[0.8125rem] text-cream/60">
                  Gilgit-Baltistan, Pakistan
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <SocialIcon key={label} href={href} label={label}>
                  <Icon />
                </SocialIcon>
              ))}
            </div>
          </div>

          <FooterColumn
            title="Explore"
            links={exploreLinks}
            className="lg:border-r lg:border-cream/[0.08] lg:pr-8"
          />
          <div className="lg:border-r lg:border-cream/[0.08] lg:pr-8">
            {latestPosts.length > 0 && (
              <FooterColumn
                title="Latest from the blog"
                links={latestPosts}
                viewAll={{ href: "/blog", label: "Read the blog" }}
              />
            )}
          </div>

          {/* CONTACT */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="inline-block border-b border-gold/40 pb-2 font-serif text-[0.8125rem] font-semibold text-gold">
              Contact
            </h3>

            <ul className="mt-4 space-y-3">
              {CONTACT_DETAILS.map(({ label, value, href, Icon }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cream/15 text-cream/55">
                    <Icon size={14} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-cream/50">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 flex min-h-11 items-center break-words text-[0.8125rem] leading-snug text-cream/70 transition-colors hover:text-cream lg:min-h-0"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-[0.8125rem] leading-snug text-cream/70">
                        {value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/plan-your-trip"
              className="mt-2 inline-flex min-h-11 items-center gap-2.5 text-[0.8125rem] font-medium text-gold transition-colors hover:text-gold/80 lg:mt-4 lg:min-h-0"
            >
              <LogoIcon className="h-5 w-6" tone="light" />
              <span>Plan your journey</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="mt-7 border-t border-cream/[0.08] pt-4 sm:mt-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5 text-[0.75rem] text-cream/50">
              <CompassIcon />
              <span>35.9° N, 74.3° E — Gilgit-Baltistan</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.75rem] text-cream/50 sm:justify-end">
              <Link
                href="/terms"
                className="inline-flex min-h-11 items-center transition-colors hover:text-cream/70 lg:min-h-0"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="inline-flex min-h-11 items-center transition-colors hover:text-cream/70 lg:min-h-0"
              >
                Privacy
              </Link>
              <p>
                © {new Date().getFullYear()} Vortex Tours. All rights
                reserved.
              </p>
            </div>
          </div>
          <p className="mt-3 text-center text-[0.6875rem] leading-relaxed text-cream/60">
            Operated by {COMPANY_REGISTRATION.legalName}.{" "}
            <a
              href={COMPANY_REGISTRATION.verifyUrl}
              target="_blank"
              rel="noopener"
              className="underline underline-offset-2 transition-colors hover:text-cream"
            >
              SECP company registration no. {COMPANY_REGISTRATION.number}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
