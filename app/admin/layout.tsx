import type { Metadata } from "next";

// Every page under /admin: never indexed or followed (emits
// <meta name="robots" content="noindex, nofollow">; middleware.ts also sends
// an X-Robots-Tag header), and never cached.
export const metadata: Metadata = {
  title: { default: "Admin — VortexTours", template: "%s — VortexTours Admin" },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function AdminRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-dvh bg-cream text-forest">{children}</div>;
}
