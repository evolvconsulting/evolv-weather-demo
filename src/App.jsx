import { useCallback, useEffect, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import CurrentConditions from "./components/CurrentConditions.jsx";
import Forecast from "./components/Forecast.jsx";
import { getForecast } from "./lib/api.js";
import { locationLabel } from "./lib/format.js";

// Sensible default if geolocation is denied/unavailable.
const DEFAULT_LOCATION = {
  id: "default-london",
  name: "London",
  admin1: "England",
  country: "United Kingdom",
  latitude: 51.5074,
  longitude: -0.1278,
};

export default function App() {
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch forecast whenever the selected location changes.
  const loadWeather = useCallback(async (loc) => {
    if (!loc) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getForecast(loc.latitude, loc.longitude);
      setWeather(data);
    } catch {
      setError("Could not load weather. Please try again.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // On first load: try geolocation, fall back to London.
  useEffect(() => {
    let cancelled = false;
    function useDefault() {
      if (!cancelled) setLocation(DEFAULT_LOCATION);
    }

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          if (cancelled) return;
          setLocation({
            id: "geo",
            name: "Your location",
            admin1: "",
            country: "",
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          });
        },
        useDefault,
        { timeout: 5000 },
      );
    } else {
      useDefault();
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (location) loadWeather(location);
  }, [location, loadWeather]);

  const locName = location ? locationLabel(location) || location.name : "";

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">
          <span role="img" aria-label="weather">
            🌦️
          </span>{" "}
          evolv Weather
        </h1>
        <SearchBar onSelect={setLocation} />
      </header>

      <main className="app__main">
        {loading && (
          <div className="state state--loading" role="status">
            <span className="state__spinner" aria-hidden="true" />
            Loading weather…
          </div>
        )}

        {!loading && error && (
          <div className="state state--error" role="alert">
            {error}
            <button
              type="button"
              className="state__retry"
              onClick={() => loadWeather(location)}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            <CurrentConditions
              locationName={locName}
              current={weather.current}
              units={weather.current_units}
            />
            <Forecast daily={weather.daily} />
          </>
        )}
      </main>

      <footer className="app__footer">
        Data by{" "}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open-Meteo
        </a>{" "}
        · Built with evolv Coder Kit v0.9.0
      </footer>
    </div>
  );
}
