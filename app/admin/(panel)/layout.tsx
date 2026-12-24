import AdminNav from "@/components/admin/AdminNav";
import { Logo } from "@/components/ui/Logo";
import { requireAdmin } from "@/lib/admin/auth";
import { countByStatus } from "@/lib/admin/records";
import { signOut } from "../actions";

// Frame around the signed-in pages. The check here protects the frame only:
// layouts aren't re-run on every navigation, so each page checks again itself.
export default async function AdminPanelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { email } = await requireAdmin();
  // The badges are a convenience: if the counts fail, the page itself reports the problem.
  const [bookings, trips] = await Promise.all([
    countByStatus("bookings", "New").catch(() => 0),
    countByStatus("trip_requests", "New").catch(() => 0),
  ]);

  return (
    <div className="min-h-svh bg-cream">
      <header className="bg-forest text-cream">
        <div className="mx-auto w-full max-w-6xl px-4 pt-3 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <Logo compact />
            <div className="flex min-w-0 items-center gap-3">
              <span className="hidden truncate text-xs text-cream/65 sm:block">{email}</span>
              <form action={signOut}>
                <button
                  type="submit"
                  className="min-h-11 whitespace-nowrap rounded-full border border-cream/30 px-4 text-sm font-semibold transition-colors hover:bg-cream hover:text-forest"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
          <div className="mt-2">
            <AdminNav newCounts={{ "/admin/bookings": bookings, "/admin/trip-requests": trips }} />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">{children}</main>
    </div>
  );
}
