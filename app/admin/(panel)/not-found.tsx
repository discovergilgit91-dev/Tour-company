import { LinkButton } from "@/components/ui/Button";

export default function AdminNotFound() {
  return (
    <div className="rounded-[1.125rem] border border-forest/10 bg-white p-6">
      <h1 className="font-serif text-2xl text-forest">Not found</h1>
      <p className="mt-2 text-sm text-muted">This record doesn&rsquo;t exist, or it was removed.</p>
      <LinkButton href="/admin" className="mt-5">
        Back to the dashboard
      </LinkButton>
    </div>
  );
}
