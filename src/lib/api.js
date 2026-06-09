// Weather API client.
//
// By default the client calls Open-Meteo DIRECTLY (CORS-enabled, no API key),
// which is exactly how the static GitHub Pages deploy behaves. For local
// full-stack development you can route through the Express proxy by setting
// VITE_API_BASE (e.g. http://localhost:3001/api), in which case the same two
// logical endpoints are served by server/index.js.

const GEOCODING_DIRECT = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_DIRECT = "https://api.open-meteo.com/v1/forecast";

// Resolve once at module load. import.meta.env is provided by Vite.
const API_BASE =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE) ||
  "";

function geocodingUrl(query) {
  if (API_BASE) {
    return `${API_BASE}/geocode?name=${encodeURIComponent(query)}`;
  }
  return `${GEOCODING_DIRECT}?name=${encodeURIComponent(query)}&count=5`;
}

function forecastUrl(lat, lon) {
  if (API_BASE) {
    return `${API_BASE}/forecast?latitude=${lat}&longitude=${lon}`;
  }
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: "7",
  });
  return `${FORECAST_DIRECT}?${params.toString()}`;
}

async function getJson(url, { fetchImpl = fetch } = {}) {
  const res = await fetchImpl(url);
  if (!res.ok) {
    throw new Error(`Request failed (${res.status})`);
  }
  return res.json();
}

/**
 * Search for locations by name. Returns a normalized list of matches.
 * @param {string} query
 * @param {{ fetchImpl?: typeof fetch }} [opts]
 * @returns {Promise<Array<{id, name, country, admin1, latitude, longitude}>>}
 */
export async function searchLocations(query, opts = {}) {
  const trimmed = (query || "").trim();
  if (!trimmed) return [];
  const data = await getJson(geocodingUrl(trimmed), opts);
  const results = Array.isArray(data?.results) ? data.results : [];
  return results.map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

/**
 * Fetch the current conditions + 7-day forecast for a coordinate.
 * Returns the raw Open-Meteo shape (current, daily, current_units, ...).
 * @param {number} lat
 * @param {number} lon
 * @param {{ fetchImpl?: typeof fetch }} [opts]
 */
export async function getForecast(lat, lon, opts = {}) {
  if (lat == null || lon == null) {
    throw new Error("latitude and longitude are required");
  }
  return getJson(forecastUrl(lat, lon), opts);
}

// Exported for tests.
export const __testing = { geocodingUrl, forecastUrl, API_BASE };
