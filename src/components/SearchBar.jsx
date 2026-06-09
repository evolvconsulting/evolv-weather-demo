import { useEffect, useRef, useState } from "react";
import { searchLocations } from "../lib/api.js";
import { locationLabel } from "../lib/format.js";

const DEBOUNCE_MS = 350;

/**
 * Debounced location search with a dropdown of matches.
 * Calls `onSelect(location)` when the user picks a result.
 */
export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  // Debounced geocoding lookup.
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setError(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    const handle = setTimeout(async () => {
      try {
        const matches = await searchLocations(trimmed);
        if (!cancelled) {
          setResults(matches);
          setOpen(true);
          setError(null);
        }
      } catch {
        if (!cancelled) setError("Search failed. Try again.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, DEBOUNCE_MS);

    return () => {
      cancelled = true;
      clearTimeout(handle);
    };
  }, [query]);

  // Close dropdown on outside click.
  useEffect(() => {
    function handleClick(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handlePick(loc) {
    setQuery(locationLabel(loc));
    setResults([]);
    setOpen(false);
    onSelect(loc);
  }

  return (
    <div className="search" ref={containerRef}>
      <label htmlFor="search-input" className="visually-hidden">
        Search for a city
      </label>
      <input
        id="search-input"
        type="text"
        className="search__input"
        placeholder="Search for a city…"
        value={query}
        autoComplete="off"
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => results.length > 0 && setOpen(true)}
        aria-expanded={open}
        aria-controls="search-results"
      />
      {loading && <span className="search__spinner" aria-hidden="true" />}

      {open && (results.length > 0 || error) && (
        <ul id="search-results" className="search__dropdown" role="listbox">
          {error && <li className="search__error">{error}</li>}
          {results.map((loc) => (
            <li key={loc.id} role="option" aria-selected="false">
              <button
                type="button"
                className="search__option"
                onClick={() => handlePick(loc)}
              >
                {locationLabel(loc)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
