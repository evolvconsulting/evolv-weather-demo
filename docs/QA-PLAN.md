# QA-PLAN — evolv Weather Demo

> Test strategy & coverage · SDD Step: Validate

## Strategy

Two automated suites, both run by `npm test`:

- **Frontend (Vitest + jsdom + React Testing Library):** pure logic (WMO mapping,
  API client URL building & normalization) and one component render. Network is
  always mocked via an injectable `fetchImpl` — tests never hit Open-Meteo.
- **Backend (node:test + supertest):** the Express proxy routes, exercised
  against a fake upstream `fetch` for deterministic, offline runs.

Manual verification covers the live UI paths (search, geolocation, responsive
layout) that aren't worth the cost of full E2E for a demo.

## Automated Coverage

| Suite       | File                               | Covers                                                                                                                                                        | AC-IDs                 |
| ----------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Unit        | `src/lib/weatherCodes.test.js`     | Known codes, unknown fallback, null/undefined safety.                                                                                                         | AC-4                   |
| Unit        | `src/lib/api.test.js`              | Direct URL builders (count=5, current/daily/timezone/forecast_days), result normalization, empty-query short-circuit, non-ok → throw, missing-coords → throw. | AC-1, AC-2, AC-3, AC-7 |
| Component   | `src/components/Forecast.test.jsx` | 7-day render, rounded hi/lo, icon aria-labels, empty-data guard.                                                                                              | AC-3, AC-4             |
| Integration | `server/index.test.js`             | `/health`, geocode/forecast proxy success, missing-param 400s, upstream 502s.                                                                                 | AC-8                   |

Run results (2026-06-08): **21 tests passed** (14 client + 7 server), 0 failures.

## Manual Test Checklist

| #   | Step              | Expected                                       | AC   |
| --- | ----------------- | ---------------------------------------------- | ---- |
| 1   | Load app          | Geolocation prompt, else London weather shown. | AC-6 |
| 2   | Type "Tok"        | Debounced dropdown of ~5 matches.              | AC-1 |
| 3   | Pick Tokyo        | Current temp/humidity/wind/desc/icon update.   | AC-2 |
| 4   | Inspect forecast  | 7 days, each with weekday + icon + hi/lo.      | AC-3 |
| 5   | Resize to mobile  | Layout reflows; forecast grid wraps.           | AC-5 |
| 6   | Go offline, retry | Error state + working Retry button.            | AC-5 |

## Out of Test Scope

Cross-browser matrix, visual-regression, load/performance, and live E2E against
Open-Meteo (avoided to keep CI deterministic and offline).
