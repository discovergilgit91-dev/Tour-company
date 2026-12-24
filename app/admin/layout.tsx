import type { Metadata } from "next";

// Applies to every page under /admin, the login page included.
export const metadata: Metadata = {
  title: "Staff area | Vortex Tours",
  description: "Private staff area.",
  robots: { index: false, follow: false },
};

// Always rendered per request; customer data must never be cached.
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
