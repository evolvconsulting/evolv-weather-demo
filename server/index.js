// Local-dev Express proxy for Open-Meteo.
//
// IMPORTANT: This server is for LOCAL development only. The deployed static
// GitHub Pages frontend calls Open-Meteo directly (CORS-enabled, no key). This
// proxy exists to demonstrate the full-stack structure and to allow exercising
// the same two logical endpoints behind your own origin during local dev.
//
// Routes:
//   GET /api/geocode?name=<q>                  -> Open-Meteo geocoding (count=5)
//   GET /api/forecast?latitude=<>&longitude=<> -> Open-Meteo 7-day forecast
//   GET /health                                -> liveness probe

import express from "express";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

/**
 * Build the Express app. `fetchImpl` is injectable for testing.
 * @param {{ fetchImpl?: typeof fetch }} [opts]
 */
export function createApp({ fetchImpl = fetch } = {}) {
  const app = express();

  // Permissive CORS for local dev (frontend on a different Vite port).
  app.use((req, res, next) => {
    res.set("Access-Control-Allow-Origin", "*");
    res.set("Access-Control-Allow-Methods", "GET, OPTIONS");
    if (req.method === "OPTIONS") return res.sendStatus(204);
    next();
  });

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.get("/api/geocode", async (req, res) => {
    const name = (req.query.name || "").toString().trim();
    if (!name) {
      return res.status(400).json({ error: "name query param is required" });
    }
    const url = `${GEOCODING_URL}?name=${encodeURIComponent(name)}&count=5`;
    try {
      const upstream = await fetchImpl(url);
      if (!upstream.ok) {
        return res
          .status(502)
          .json({ error: `upstream geocoding error (${upstream.status})` });
      }
      res.json(await upstream.json());
    } catch {
      res.status(502).json({ error: "failed to reach geocoding service" });
    }
  });

  app.get("/api/forecast", async (req, res) => {
    const { latitude, longitude } = req.query;
    if (latitude == null || longitude == null) {
      return res
        .status(400)
        .json({ error: "latitude and longitude are required" });
    }
    const params = new URLSearchParams({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current:
        "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
      daily: "weather_code,temperature_2m_max,temperature_2m_min",
      timezone: "auto",
      forecast_days: "7",
    });
    try {
      const upstream = await fetchImpl(`${FORECAST_URL}?${params.toString()}`);
      if (!upstream.ok) {
        return res
          .status(502)
          .json({ error: `upstream forecast error (${upstream.status})` });
      }
      res.json(await upstream.json());
    } catch {
      res.status(502).json({ error: "failed to reach forecast service" });
    }
  });

  return app;
}

// Start the server only when run directly (not when imported by tests).
const isMain =
  process.argv[1] && import.meta.url === `file://${process.argv[1]}`;
if (isMain) {
  const port = process.env.PORT || 3001;
  createApp().listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Weather proxy listening on http://localhost:${port}`);
  });
}
