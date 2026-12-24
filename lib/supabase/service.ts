import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client that uses the service role key, which bypasses row-level
 * security. "server-only" above makes the build fail if this file is ever
 * imported into browser code. Admin pages must call requireAdmin() before
 * using it.
 */
export function createServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not set");
  }

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    // Never let Next.js cache customer data.
    global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
  });
}
