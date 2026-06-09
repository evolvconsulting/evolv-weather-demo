# ADR-001 — Tech Stack

> Status: Accepted · Date: 2026-06-08 · SDD Step: Design (ADR)

## Context

We need a lightweight weather app that (a) deploys as a free static site on
GitHub Pages, (b) still demonstrates a "full-stack" shape for the ECK showcase,
and (c) requires no API keys or paid services. The data source must be
CORS-enabled so a static frontend can call it directly from the browser.

## Decision

- **Frontend: Vite + React (JSX) + plain CSS.** Vite gives a fast dev server and
  a small static build; React is the most familiar component model; plain CSS
  (no framework) keeps the dependency surface minimal and the bundle small.
- **Data: Open-Meteo.** Free, no API key, CORS-enabled, with both a geocoding
  endpoint and a forecast endpoint that returns current + daily data in one call.
- **Backend: Node + Express proxy (local dev only).** Provides the full-stack
  structure and a same-origin option for local development. It is **not**
  deployed — the static frontend calls Open-Meteo directly in production.
- **Tests: Vitest (frontend) + node:test/supertest (backend).** Vitest pairs
  natively with Vite; node:test ships with Node and needs no extra runner.
- **Deploy: GitHub Pages** with Vite `base: '/evolv-weather-demo/'`.

## Alternatives Considered

| Option                        | Why not                                                                   |
| ----------------------------- | ------------------------------------------------------------------------- |
| Next.js                       | SSR/server runtime is overkill for a static keyless app; heavier deploy.  |
| Create React App              | Deprecated, slow builds, larger footprint than Vite.                      |
| OpenWeatherMap / WeatherAPI   | Require an API key — incompatible with a pure static, secret-free deploy. |
| Tailwind / CSS framework      | Unnecessary weight for a single-screen UI; plain CSS is sufficient.       |
| Deployed backend (Render/Fly) | Adds cost and ops; Open-Meteo's CORS support makes it unnecessary.        |

## Consequences

- **Positive:** Zero hosting cost, no secrets, tiny bundle, fast builds, simple
  mental model. The proxy documents the full-stack pattern without an ops burden.
- **Negative:** Two slightly different request paths (direct vs proxy) must be
  kept in sync — mitigated by a single API client (`src/lib/api.js`) that
  switches on `VITE_API_BASE`, and by mirroring the same params in `server/`.
- The app inherits Open-Meteo's availability and rate limits.
