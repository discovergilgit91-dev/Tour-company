/**
 * Carries what a visitor picked in the homepage hero search bar over to the
 * "Plan Your Trip" form, which reads it once, fills itself in, and clears it.
 */

export type TripSearch = {
  destinations: string[];
  flexibleDestination: boolean;
  dateMode: "exact" | "flexible";
  startDate: string;
  endDate: string;
  groupSize: string;
};

const STORAGE_KEY = "vt-trip-search";
const MAX_AGE_MS = 30 * 60 * 1000;

export function saveTripSearch(search: TripSearch) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ search, savedAt: Date.now() }));
  } catch {
    // sessionStorage unavailable (private browsing, quota, etc.) — the
    // visitor just picks their options again in the form.
  }
}

export function readTripSearch(): TripSearch | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const { search, savedAt } = JSON.parse(raw) as { search: TripSearch; savedAt: number };
    return Date.now() - savedAt > MAX_AGE_MS ? null : search;
  } catch {
    return null;
  }
}

export function clearTripSearch() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
