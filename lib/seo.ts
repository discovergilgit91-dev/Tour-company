import type { Metadata } from "next";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog";
import type { SiteEvent } from "@/lib/events";
import {
  COMPANY_REGISTRATION,
  CONTACT_EMAIL,
  CONTACT_PHONE_HREF,
  OFFICE_STREET,
  SITE_ALTERNATE_NAMES,
  SITE_LOGO_PATH,
  SITE_NAME,
  SITE_URL,
  SOCIAL_URLS,
  TEAM,
  absoluteUrl,
} from "@/lib/site";

/* ------------------------------------------------------------------ *
 * Metadata
 *
 * A page's own `openGraph` replaces the root layout's wholesale (Next only
 * shallow-merges), so siteName and locale are repeated here on purpose.
 * `metadataBase` is set once, in app/layout.tsx.
 * ------------------------------------------------------------------ */

const OPEN_GRAPH_BASE = { siteName: SITE_NAME, locale: "en_US" } as const;

/** app/opengraph-image.jpg — the share image for pages without a photo of their own. */
const DEFAULT_SHARE_IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — guided journeys through Gilgit-Baltistan`,
};

/**
 * Metadata for an indexable page: "<title> | Vortex Tours", a canonical link to
 * `path`, and matching share tags. Pass `absoluteTitle` for a title that
 * already names the brand.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string };
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);
  const shareImage = image ? { url: absoluteUrl(image.src), alt: image.alt } : DEFAULT_SHARE_IMAGE;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: { ...OPEN_GRAPH_BASE, type: "website", url, title: fullTitle, description, images: [shareImage] },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    },
  };
}

export const BLOG_LISTING_PATH = "/blog";

export function blogPostPath(post: Pick<BlogPost, "slug">): string {
  return `${BLOG_LISTING_PATH}/${post.slug}`;
}

/** "<title> | Vortex Tours" — uses the post's shorter `seoTitle` when the full title would run past ~60 characters. */
export function blogPostTitle(post: BlogPost): string {
  return `${post.seoTitle ?? post.title} | ${SITE_NAME}`;
}

export function blogPostMetadata(post: BlogPost): Metadata {
  const title = blogPostTitle(post);
  const url = absoluteUrl(blogPostPath(post));
  const image = {
    url: absoluteUrl(post.featuredImage),
    width: post.featuredImageSize.width,
    height: post.featuredImageSize.height,
    alt: post.featuredImageAlt,
  };

  return {
    title,
    description: post.seoDescription,
    keywords: post.keywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    alternates: { canonical: url },
    openGraph: {
      ...OPEN_GRAPH_BASE,
      type: "article",
      url,
      title,
      description: post.seoDescription,
      publishedTime: post.publishDate,
      modifiedTime: post.modifiedDate ?? post.publishDate,
      section: post.category,
      tags: post.keywords,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.seoDescription,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

const LISTING_TITLE = `Gilgit-Baltistan Travel Blog & Guides | ${SITE_NAME}`;
const LISTING_DESCRIPTION =
  "Travel guides for Gilgit-Baltistan: best time to visit, the Fairy Meadows trek, Deosai Plains and what's included on a guided trip.";
const LISTING_KEYWORDS = [
  "Gilgit-Baltistan travel blog",
  "Gilgit-Baltistan travel guide",
  "northern Pakistan trekking guides",
  "Hunza travel tips",
];

export function blogListingMetadata(): Metadata {
  const url = absoluteUrl(BLOG_LISTING_PATH);
  // The newest post's photo stands in as the listing's share image.
  const lead = BLOG_POSTS[0];
  const images = lead
    ? [
        {
          url: absoluteUrl(lead.featuredImage),
          width: lead.featuredImageSize.width,
          height: lead.featuredImageSize.height,
          alt: lead.featuredImageAlt,
        },
      ]
    : undefined;

  return {
    title: LISTING_TITLE,
    description: LISTING_DESCRIPTION,
    keywords: LISTING_KEYWORDS,
    alternates: { canonical: url },
    openGraph: {
      ...OPEN_GRAPH_BASE,
      type: "website",
      url,
      title: LISTING_TITLE,
      description: LISTING_DESCRIPTION,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: LISTING_TITLE,
      description: LISTING_DESCRIPTION,
      images: images?.map(({ url: src, alt }) => ({ url: src, alt })),
    },
  };
}

/* ------------------------------------------------------------------ *
 * Structured data (schema.org JSON-LD). Plain builders returning objects —
 * render them with <JsonLd data={...} />.
 * ------------------------------------------------------------------ */

export type JsonLdObject = Record<string, unknown>;

/** One id for the company, so every mention across the site is read as the same business. */
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd({ withLogo = true }: { withLogo?: boolean } = {}): JsonLdObject {
  return {
    "@type": "TravelAgency",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAMES,
    url: SITE_URL,
    ...(withLogo ? { logo: { "@type": "ImageObject", url: absoluteUrl(SITE_LOGO_PATH) } } : {}),
  };
}

/** The founder, as named on the About page. */
export function founderJsonLd(): JsonLdObject {
  return { "@type": "Person", name: TEAM.founder };
}

/** Everyone shown on the About page except the founder, who has a field of their own. */
export function teamJsonLd(): JsonLdObject[] {
  return TEAM.members
    .filter(({ name }) => name !== TEAM.founder)
    .map(({ name, role, photo }) => ({ "@type": "Person", name, jobTitle: role, image: absoluteUrl(photo) }));
}

/**
 * The homepage's full company record plus the site itself. Only details shown
 * on the site belong here.
 */
export function homeJsonLd(description: string): JsonLdObject[] {
  return [
    {
      "@context": "https://schema.org",
      ...organizationJsonLd(),
      legalName: COMPANY_REGISTRATION.legalName,
      founder: founderJsonLd(),
      identifier: {
        "@type": "PropertyValue",
        propertyID: "SECP CUIN",
        name: "SECP company registration number",
        value: COMPANY_REGISTRATION.number,
      },
      description,
      image: absoluteUrl(DEFAULT_SHARE_IMAGE.url),
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_HREF.replace("tel:", ""),
      address: {
        "@type": "PostalAddress",
        streetAddress: OFFICE_STREET,
        addressLocality: "Gilgit",
        addressRegion: "Gilgit-Baltistan",
        addressCountry: "PK",
      },
      areaServed: { "@type": "AdministrativeArea", name: "Gilgit-Baltistan, Pakistan" },
      sameAs: Object.values(SOCIAL_URLS),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      alternateName: SITE_ALTERNATE_NAMES,
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ];
}

/** A listing page's entries, in the order the page shows them. */
export function itemListJsonLd(name: string, items: Crumb[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}

/** No organiser, price or attendance figures: the site doesn't state who runs the event or what it costs. */
export function eventJsonLd(event: SiteEvent, { description, image }: { description: string; image: string }): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: event.title,
    description,
    url: absoluteUrl(event.href),
    image: [absoluteUrl(image)],
    startDate: event.startDate,
    endDate: event.endDate ?? event.startDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    ...(event.location
      ? {
          location: {
            "@type": "Place",
            name: event.location,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Gilgit",
              addressRegion: "Gilgit-Baltistan",
              addressCountry: "PK",
            },
          },
        }
      : {}),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function blogPostCrumbs(post: BlogPost): Crumb[] {
  return [
    { name: "Home", path: "/" },
    { name: "Blog", path: BLOG_LISTING_PATH },
    { name: post.title, path: blogPostPath(post) },
  ];
}

export function blogPostingJsonLd(post: BlogPost): JsonLdObject {
  const url = absoluteUrl(blogPostPath(post));
  const publisher = organizationJsonLd();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: post.title,
    description: post.seoDescription,
    image: [absoluteUrl(post.featuredImage)],
    datePublished: post.publishDate,
    dateModified: post.modifiedDate ?? post.publishDate,
    author: organizationJsonLd({ withLogo: false }),
    publisher,
    articleSection: post.category,
    keywords: post.keywords.join(", "),
    wordCount: post.wordCount,
    timeRequired: `PT${post.readMinutes}M`,
    inLanguage: "en",
  };
}

export function blogListingJsonLd(posts: BlogPost[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_NAME} Journal`,
    description: LISTING_DESCRIPTION,
    url: absoluteUrl(BLOG_LISTING_PATH),
    inLanguage: "en",
    publisher: organizationJsonLd(),
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(blogPostPath(post)),
      datePublished: post.publishDate,
      image: absoluteUrl(post.featuredImage),
    })),
  };
}
