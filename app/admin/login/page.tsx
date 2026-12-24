import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { Logo } from "@/components/ui/Logo";
import { getAdmin } from "@/lib/admin/auth";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  if (await getAdmin()) redirect("/admin");
  const { error } = await searchParams;

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-forest px-5 py-10">
      <Logo />
      <div className="mt-8 w-full max-w-sm rounded-[1.375rem] border-t-4 border-gold bg-cream p-6 shadow-xl sm:p-8">
        <h1 className="font-serif text-2xl text-forest">Staff login</h1>
        <p className="mt-1.5 text-sm text-muted">Bookings, trip requests and chats.</p>
        <LoginForm initialError={error === "denied" ? "Access denied" : null} />
      </div>
    </main>
  );
}
