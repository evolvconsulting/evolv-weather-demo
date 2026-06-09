# evolv Weather Demo

A clean, responsive full-stack weather app — search any city and see current
conditions plus a 7-day forecast. Built as a showcase of the **evolv Coder Kit
v0.9.0** spec-driven-development (SDD) lifecycle.

![status](https://img.shields.io/badge/tests-21%20passing-brightgreen)

## What It Is

- **Frontend:** Vite + React + plain CSS. Builds to a static site that deploys to
  GitHub Pages with **no backend and no API keys**.
- **Data:** [Open-Meteo](https://open-meteo.com/) — free, keyless, CORS-enabled.
  The deployed frontend calls Open-Meteo **directly** from the browser.
- **Backend:** a small Node/Express proxy (`server/`) that mirrors the same
  Open-Meteo endpoints. It is **for local development only** — it is _not_
  deployed, and the production site does not depend on it.

### Features

- Debounced location search (geocoding) with a dropdown of matches
- Current conditions: temperature, humidity, wind, description, icon
- 7-day forecast with per-day hi/lo and icons
- WMO weather-code → human description + emoji mapping
- Responsive (mobile + desktop), with loading and error/retry states
- Defaults to your geolocation on first load, falling back to London

## Quick Start

```bash
npm install

npm run dev          # frontend dev server      -> http://localhost:5173
npm run dev:server   # Express proxy (optional)  -> http://localhost:3001
npm run build        # static build              -> dist/
npm run preview      # preview the built site
npm test             # run all tests (client + server)
```

### Direct vs. proxy (full-stack local dev)

By default the frontend calls Open-Meteo directly — the same behavior as the
deployed static site. To route through the local Express proxy instead (to
exercise the full-stack path), set `VITE_API_BASE` and run the server:

```bash
cp .env.example .env
# in .env, set: VITE_API_BASE=http://localhost:3001/api
npm run dev:server   # terminal 1
npm run dev          # terminal 2
```

> **API keys:** none required. Open-Meteo is keyless, so `.env` is optional —
> `.env.example` exists only to document the local-dev knobs.

## Deploy (GitHub Pages)

```bash
npm run build        # produces static dist/
```

Publish `dist/` to GitHub Pages. The app is configured with Vite
`base: '/evolv-weather-demo/'` (in `vite.config.js`) so assets resolve under the
project subpath `https://<user>.github.io/evolv-weather-demo/`. If you rename the
repo, update `base` to match.

## Project Structure

```
evolv-weather-demo/
├── index.html
├── vite.config.js          # base: '/evolv-weather-demo/'
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css
│   ├── components/         # SearchBar, CurrentConditions, Forecast
│   └── lib/                # api, weatherCodes, format (+ tests)
├── server/                 # Express proxy (local dev) + tests
└── docs/                   # SDD lifecycle artifacts (FRD, ADR, DESIGN, …)
```

## Testing

- **Frontend:** Vitest + jsdom + React Testing Library — WMO mapping, API
  client, and a component render. Network is mocked; tests run offline.
- **Backend:** node:test + supertest — Express proxy routes and error handling.

`npm test` runs both suites (21 tests).

## SDD Lifecycle Artifacts

This repo mirrors the ECK 12-step SDD lifecycle. See [`docs/`](docs/):

| Doc                                                           | Purpose                                         |
| ------------------------------------------------------------- | ----------------------------------------------- |
| [FRD.md](docs/FRD.md)                                         | Feature spec + acceptance criteria (AC-1…AC-10) |
| [adrs/ADR-001-tech-stack.md](docs/adrs/ADR-001-tech-stack.md) | Tech-stack decision                             |
| [DESIGN.md](docs/DESIGN.md)                                   | Architecture, data flow, API contract           |
| [TASKS.md](docs/TASKS.md)                                     | Task breakdown mapped to AC-IDs                 |
| [QA-PLAN.md](docs/QA-PLAN.md)                                 | Test strategy + coverage                        |
| [HANDOVER.md](docs/HANDOVER.md)                               | Final handover, run/deploy notes, limitations   |

---

Built with **evolv Coder Kit v0.9.0** · Weather data by [Open-Meteo](https://open-meteo.com/).
