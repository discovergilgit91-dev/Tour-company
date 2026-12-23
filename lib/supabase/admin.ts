import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Service-role Supabase client. It bypasses row-level security, so it is
 * only for server code: the "server-only" import above makes the build fail
 * if a Client Component ever imports this file, and SUPABASE_SERVICE_ROLE_KEY
 * deliberately has no NEXT_PUBLIC_ prefix, so Next.js never inlines it into
 * the browser bundle. The key itself is never logged.
 *
 * Returns null (instead of throwing) when the server isn't configured, so a
 * missing key degrades to "not saved" rather than a crashed page.
 */
let cached: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient | null {
  if (cached) return cached;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;

  cached = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return cached;
}
