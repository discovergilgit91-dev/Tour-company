import Link from "next/link";
import { LogoIcon } from "@/components/ui/Logo";
import AdminNav from "@/components/admin/AdminNav";
import { adminSignOut } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";

export default async function AdminPanelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const admin = await requireAdmin();

  return (
    <>
      <header className="sticky top-0 z-30 bg-forest text-cream shadow-[0_0.25rem_1.25rem_rgba(7,23,25,0.18)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pt-3 sm:px-6 lg:px-8">
          <Link href="/admin" className="flex min-w-0 items-center gap-2.5">
            <LogoIcon className="h-9 w-9 shrink-0" sizes="72px" tone="light" />
            <span className="min-w-0">
              <span className="block font-serif text-lg leading-tight">VortexTours</span>
              <span className="block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-gold">Admin</span>
            </span>
          </Link>

          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden max-w-[16rem] truncate text-xs text-cream/60 sm:block" title={admin.email}>
              {admin.email}
            </span>
            <form action={adminSignOut}>
              <button
                type="submit"
                className="min-h-10 rounded-full border border-cream/25 px-4 text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
        <AdminNav />
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
    </>
  );
}
