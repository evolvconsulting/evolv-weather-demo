# TASKS — evolv Weather Demo

> Task breakdown mapped to AC-IDs · SDD Step: Develop (plan)

| Task | Description                                                                                             | AC-IDs                 | Status |
| ---- | ------------------------------------------------------------------------------------------------------- | ---------------------- | ------ |
| T-1  | Scaffold Vite + React project, root `package.json`, scripts, `.gitignore`, `.env.example`.              | AC-10                  | Done   |
| T-2  | `weatherCodes.js` — full WMO map + `describeWeatherCode` with Unknown fallback.                         | AC-4                   | Done   |
| T-3  | `api.js` — geocoding + forecast clients, direct/proxy switch via `VITE_API_BASE`, error throwing.       | AC-1, AC-2, AC-3, AC-7 | Done   |
| T-4  | `format.js` — `locationLabel`, `formatTemp`, `formatWeekday` helpers.                                   | AC-2, AC-3             | Done   |
| T-5  | `SearchBar` component — debounced input, dropdown, outside-click close.                                 | AC-1, AC-5             | Done   |
| T-6  | `CurrentConditions` component — temp, humidity, wind, description, icon.                                | AC-2                   | Done   |
| T-7  | `Forecast` component — 7-day grid with weekday, icon, hi/lo.                                            | AC-3                   | Done   |
| T-8  | `App` — state orchestration, geolocation→London fallback, loading/error/retry.                          | AC-5, AC-6             | Done   |
| T-9  | Responsive CSS (`styles.css`) for mobile + desktop.                                                     | AC-5                   | Done   |
| T-10 | Express proxy (`server/index.js`) — `/api/geocode`, `/api/forecast`, `/health`, CORS, 400/502 handling. | AC-8                   | Done   |
| T-11 | Frontend tests (Vitest): WMO map, API client, Forecast render.                                          | AC-9                   | Done   |
| T-12 | Backend tests (node:test + supertest): proxy routes, validation, upstream errors.                       | AC-9                   | Done   |
| T-13 | Wire `npm test` to run client + server suites; verify build → `dist/`.                                  | AC-9, AC-10            | Done   |
| T-14 | Docs: FRD, ADR-001, DESIGN, TASKS, QA-PLAN, HANDOVER, README.                                           | —                      | Done   |
