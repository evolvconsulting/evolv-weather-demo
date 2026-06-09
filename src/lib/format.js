// Small presentation helpers shared across components.

/**
 * Build a human label for a geocoding result, e.g. "London, England, United Kingdom".
 * Skips missing parts gracefully.
 */
export function locationLabel(loc) {
  if (!loc) return "";
  return [loc.name, loc.admin1, loc.country].filter(Boolean).join(", ");
}

/**
 * Round a temperature to a whole number with a degree symbol.
 * Returns '—' for nullish input.
 */
export function formatTemp(value) {
  if (value == null || Number.isNaN(value)) return "—";
  return `${Math.round(value)}°`;
}

/**
 * Format an ISO date (YYYY-MM-DD) to a short weekday label, e.g. "Mon".
 */
export function formatWeekday(isoDate) {
  if (!isoDate) return "";
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString(undefined, { weekday: "short" });
}
