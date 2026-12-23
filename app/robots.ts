import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // API routes have nothing for a search engine to index. /admin is not
      // listed here on purpose: naming it would advertise it, and crawlers
      // need to fetch it to see its noindex/nofollow meta tag and header.
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
