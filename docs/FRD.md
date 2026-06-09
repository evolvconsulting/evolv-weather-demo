# FRD — evolv Weather Demo

> Feature Requirements Document · evolv Coder Kit v0.9.0 SDD lifecycle (Step 1: Spec)

## Problem

People want a fast, no-friction way to check current conditions and a short-range
forecast for any city without ads, accounts, or API keys. Existing options are
heavy and tracker-laden. We need a lightweight, deployable reference app that
also demonstrates the ECK SDD lifecycle end to end.

## Scope

A single-page web app that lets a user search for a city, see current weather,
and a 7-day forecast. Data comes from Open-Meteo (free, keyless, CORS-enabled).
The deployed artifact is a static site (GitHub Pages); a local Express proxy
mirrors the same endpoints to demonstrate the full-stack structure.

## Acceptance Criteria

| AC-ID | Criterion                                                                                                                                 |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| AC-1  | User can type a city name and see a debounced dropdown of up to 5 matching locations (geocoding).                                         |
| AC-2  | Selecting a location fetches and displays **current conditions**: temperature, humidity, wind speed, a human description, and an icon.    |
| AC-3  | The app displays a **7-day forecast** with per-day hi/lo temperatures and a weather icon.                                                 |
| AC-4  | WMO `weather_code` values are mapped to human descriptions and emoji icons, with a safe fallback for unknown codes.                       |
| AC-5  | The UI is **responsive** (usable on mobile and desktop) and shows distinct **loading** and **error** states (with retry).                 |
| AC-6  | On first load the app defaults to a sensible location — browser geolocation when granted, otherwise London.                               |
| AC-7  | The production frontend calls Open-Meteo **directly** so it works as a static deploy with no backend.                                     |
| AC-8  | A local Express server proxies the same two endpoints for full-stack local development.                                                   |
| AC-9  | Automated tests cover WMO mapping, the API client, a component render, and the Express proxy routes; `npm test` runs them all and passes. |
| AC-10 | The build produces a static `dist/` deployable to GitHub Pages under the `/evolv-weather-demo/` base path.                                |

## Out of Scope

- User accounts, persistence, or saved/favorite locations.
- Historical weather, radar/maps, air quality, or severe-weather alerts.
- Internationalization / unit toggles (Celsius/metric are used throughout).
- A hosted/production backend (the proxy is local-dev only).
- Native mobile apps.
