import type { Metadata } from "next";
import { LogoIcon } from "@/components/ui/Logo";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import { safeAdminPath } from "@/lib/admin/allowlist";

export const metadata: Metadata = { title: "Staff sign in" };

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string; signed_out?: string }>;
}) {
  const { error, next, signed_out } = await searchParams;

  const notice =
    error === "denied"
      ? { tone: "error" as const, text: "Access denied. That account isn't on the staff list, so it has been signed out." }
      : signed_out
        ? { tone: "info" as const, text: "You've been signed out." }
        : null;

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-forest px-5 py-12">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-green/30 blur-3xl" />

      <div className="relative w-full max-w-sm">
        <div className="flex flex-col items-center text-center">
          <LogoIcon className="h-16 w-16" sizes="128px" tone="light" />
          <p className="mt-4 font-serif text-2xl text-cream">VortexTours</p>
          <p className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold">Staff area</p>
        </div>

        <div className="mt-8 rounded-[1.375rem] bg-cream p-6 shadow-[0_1.5rem_3rem_-1rem_rgba(0,0,0,0.45)] sm:p-7">
          <h1 className="font-serif text-xl text-forest">Sign in</h1>
          <p className="mt-1 text-sm text-muted">For VortexTours staff only.</p>
          <AdminLoginForm next={safeAdminPath(next)} notice={notice} />
        </div>
      </div>
    </main>
  );
}
