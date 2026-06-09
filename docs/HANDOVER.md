# HANDOVER — evolv Weather Demo

> Final handover · SDD Step: Deploy (prep)

## What Was Built

A complete, runnable full-stack weather app:

- **Frontend** (Vite + React + plain CSS): debounced city search, current
  conditions, 7-day forecast, responsive layout, loading/error/retry states,
  geolocation-with-London-fallback on first load.
- **Data**: Open-Meteo (keyless, CORS-enabled). The deployed static frontend
  calls Open-Meteo **directly**.
- **Backend** (Node + Express, `server/`): a local-dev proxy exposing the same
  two endpoints (`/api/geocode`, `/api/forecast`) plus `/health`. Not deployed.
- **Tests**: 21 automated tests (14 Vitest + 7 node:test/supertest), all passing.
- **Docs**: full SDD set in `docs/` (FRD, ADR-001, DESIGN, TASKS, QA-PLAN, this file).

All 10 acceptance criteria (AC-1…AC-10) are implemented and covered — see
`docs/QA-PLAN.md` for the AC→test mapping.

## How to Run

```bash
npm install

npm run dev          # frontend dev server (Vite)        -> http://localhost:5173
npm run dev:server   # local Express proxy (optional)     -> http://localhost:3001
npm run build        # static production build            -> dist/
npm run preview      # serve the built dist/ locally
npm test             # client + server test suites
```

**Direct vs proxy:** by default the frontend (dev and prod) calls Open-Meteo
directly. To exercise the full-stack path locally, set `VITE_API_BASE` (see
`.env.example`) to `http://localhost:3001/api` and run `npm run dev:server`.

## How to Deploy (GitHub Pages)

1. `npm run build` → produces static `dist/`.
2. Publish `dist/` to GitHub Pages (e.g. `gh-pages` branch or Pages action).
3. Vite is configured with `base: '/evolv-weather-demo/'` so assets resolve at
   `https://<user>.github.io/evolv-weather-demo/`. If you rename the repo,
   update `base` in `vite.config.js` to match.

No secrets, env vars, or backend are required for the deployed site.

## Known Limitations

- Metric units only (°C, km/h); no Celsius/Fahrenheit toggle.
- No persistence — selected location is not remembered between sessions.
- Subject to Open-Meteo availability and rate limits.
- The Express proxy is local-dev only and is not part of the deployed artifact.

## Next Steps (Ideas)

- Unit toggle (metric/imperial) and saved/favorite locations.
- Hourly forecast view and richer per-day detail.
- E2E smoke test (Playwright) against the built site.
- Optional deployed proxy if a same-origin/keyed data source is ever needed.

---

Built with **evolv Coder Kit v0.9.0**.
