/**
 * Staff allowlist for /admin, from the server-only ADMIN_EMAILS env var
 * (comma-separated, case-insensitive). Shared by middleware.ts and the
 * server-side checks in lib/admin/auth.ts. An empty or missing list lets
 * nobody in.
 */
export function getAdminEmails(): Set<string> {
  return new Set(
    (process.env.ADMIN_EMAILS ?? "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean)
  );
}

export function isAllowedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return getAdminEmails().has(email.trim().toLowerCase());
}

/** Only same-site /admin paths are accepted as a post-login destination. */
export function safeAdminPath(value: unknown): string {
  const path = typeof value === "string" ? value : "";
  return /^\/admin(\/[A-Za-z0-9\-_/]*)?$/.test(path) && path !== "/admin/login" ? path : "/admin";
}
