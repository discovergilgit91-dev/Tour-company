/** Shared by the admin pages (server) and their forms (client). */
export const STATUSES = ["New", "Contacted", "Confirmed", "Cancelled"] as const;
export type Status = (typeof STATUSES)[number];

export function isStatus(value: unknown): value is Status {
  return STATUSES.some((status) => status === value);
}

export const NOTES_MAX_LENGTH = 5000;
