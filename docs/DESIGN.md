# DESIGN — evolv Weather Demo

> Architecture & design · SDD Step: Design

## Component Tree

```
App                         (state: location, weather, loading, error)
├── SearchBar               (debounced geocoding, results dropdown)
├── CurrentConditions       (temp, humidity, wind, description, icon)
└── Forecast                (7 × day: weekday, icon, hi/lo)
```

Shared libraries (`src/lib/`):

- `api.js` — request layer; builds URLs, fetches JSON, normalizes results.
- `weatherCodes.js` — WMO code → `{ description, icon }` mapping (+ fallback).
- `format.js` — presentation helpers (`locationLabel`, `formatTemp`, `formatWeekday`).

## Data Flow

1. User types in **SearchBar** → input debounced 350ms → `searchLocations(q)`.
2. Dropdown renders up to 5 matches → user picks one → `onSelect(loc)` bubbles to **App**.
3. **App** sets `location` → effect calls `getForecast(lat, lon)`.
4. Response stored in `weather` → **CurrentConditions** + **Forecast** render.
5. On mount, **App** tries `navigator.geolocation`; on denial/timeout it falls
   back to London, then runs the same fetch path (AC-6).

```
SearchBar ──onSelect──▶ App.location ──effect──▶ getForecast ──▶ App.weather
                                                                   ├─▶ CurrentConditions
                                                                   └─▶ Forecast
```

## API Contract (Open-Meteo)

The single client in `src/lib/api.js` targets Open-Meteo directly by default,
or the Express proxy when `VITE_API_BASE` is set. Both serve identical data.

**Geocoding** — `GET https://geocoding-api.open-meteo.com/v1/search?name={q}&count=5`

Response (relevant fields): `results[] = { id, name, country, admin1, latitude, longitude }`.

**Forecast** —
`GET https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}`
`&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
`&daily=weather_code,temperature_2m_max,temperature_2m_min`
`&timezone=auto&forecast_days=7`

Response (relevant fields):

```
{
  current_units: { temperature_2m, relative_humidity_2m, wind_speed_10m, ... },
  current: { temperature_2m, relative_humidity_2m, weather_code, wind_speed_10m },
  daily: {
    time: string[7],
    weather_code: number[7],
    temperature_2m_max: number[7],
    temperature_2m_min: number[7]
  }
}
```

The proxy (`server/index.js`) re-exposes these as `/api/geocode` and
`/api/forecast` with the same params and adds permissive CORS for local dev.

## Error Handling

- **Network / non-2xx:** `api.js` throws `Request failed (<status>)`; `server/`
  returns `502` with a JSON `error`. The UI catches and shows an error state
  with a **Retry** button (AC-5).
- **Empty / short query:** `searchLocations` short-circuits to `[]` (no request).
- **Missing coordinates:** `getForecast` throws before any request.
- **Unknown WMO code:** `describeWeatherCode` returns a safe `Unknown / ❓`
  rather than crashing (AC-4).
- **Geolocation denied/timeout:** falls back to London (AC-6).

## Build & Deploy

Vite builds to static `dist/` with `base: '/evolv-weather-demo/'` so asset URLs
resolve under the GitHub Pages project subpath (AC-10). No backend is deployed.
