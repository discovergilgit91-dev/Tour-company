/**
 * Who may enter /admin: the comma-separated emails in ADMIN_EMAILS. Read by
 * the middleware and by every admin page and action. An empty or missing
 * list lets nobody in.
 */
export function isAdminEmail(email: string | null | undefined): boolean {
  const candidate = email?.trim().toLowerCase();
  if (!candidate) return false;

  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .includes(candidate);
}
