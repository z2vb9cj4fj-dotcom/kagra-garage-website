const FAVORITES_KEY = "kagra_garage_favorites";

export function getFavoriteIds(): string[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function isFavorite(vehicleId: string): boolean {
  return getFavoriteIds().includes(String(vehicleId));
}

export function toggleFavorite(vehicleId: string): boolean {
  const id = String(vehicleId);
  const current = getFavoriteIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((item) => item !== id) : [...current, id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  return !exists;
}

const SHOW_SOLD_KEY = "kagra_garage_show_sold";

export function getShowSoldPreference(defaultValue = true): boolean {
  if (typeof window === "undefined") {
    return defaultValue;
  }
  const raw = localStorage.getItem(SHOW_SOLD_KEY);
  if (raw === null) {
    return defaultValue;
  }
  return raw === "1";
}

export function setShowSoldPreference(show: boolean): void {
  localStorage.setItem(SHOW_SOLD_KEY, show ? "1" : "0");
}
