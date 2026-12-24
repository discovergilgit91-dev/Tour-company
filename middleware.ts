import { type NextRequest } from "next/server";
import { guardAdmin } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await guardAdmin(request);
}

// Only the private staff area needs a session; public pages skip this entirely.
export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
