"use client";

import { Button } from "@/components/ui/Button";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="rounded-[1.125rem] border border-gold/50 bg-white p-6">
      <h1 className="font-serif text-2xl text-forest">This page couldn&rsquo;t load</h1>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
        The database didn&rsquo;t answer as expected. If you are setting this up, check that supabase/admin-area.sql
        has been run in the Supabase SQL Editor and that SUPABASE_SERVICE_ROLE_KEY is set, then redeploy.
      </p>
      <Button type="button" onClick={reset} className="mt-5">
        Try again
      </Button>
    </div>
  );
}
