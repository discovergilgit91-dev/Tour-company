/**
 * Carries the homepage hero search (destination, dates, travellers) over to
 * /plan-your-trip, which reads + restores + clears it once it's on screen so
 * the visitor doesn't have to pick the same things twice.
 */

export type PendingFormId = "plan-your-trip";

export type PendingSubmission<T = Record<string, unknown>> = {
  formId: PendingFormId;
  values: T;
  savedAt: number;
};

const STORAGE_KEY = "dg-pending-trip-submission";
const MAX_AGE_MS = 30 * 60 * 1000;

export function savePendingSubmission<T>(submission: Omit<PendingSubmission<T>, "savedAt">) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...submission, savedAt: Date.now() }));
  } catch {
    // sessionStorage unavailable (private browsing, quota, etc.) — the
    // navigation still happens, the visitor just picks again.
  }
}

export function readPendingSubmission<T = Record<string, unknown>>(): PendingSubmission<T> | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as PendingSubmission<T>;
    if (Date.now() - parsed.savedAt > MAX_AGE_MS) {
      sessionStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearPendingSubmission() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
