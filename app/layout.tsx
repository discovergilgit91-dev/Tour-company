import type { Metadata, Viewport } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import HalixWidget from "@/components/HalixWidget";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  // Relative metadata URLs (share images) resolve against this on every page.
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "Guided journeys through Gilgit-Baltistan",
  // Defaults for link previews; individual pages inherit these.
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
};

// viewportFit: "cover" lets fixed elements (such as a chat widget's
// launcher) use safe-area-inset-* padding to clear the iOS home indicator
// instead of having it clamped to 0.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${workSans.variable}`}>
      <body className="bg-cream font-sans text-forest">
        {children}
        {/* Halix AI chat widget. Mounted at the app root (not the
            (marketing) layout) so it also loads on the 404 page; it skips
            /admin and loads nothing unless both NEXT_PUBLIC_HALIX_* are set. */}
        <HalixWidget />
      </body>
    </html>
  );
}
