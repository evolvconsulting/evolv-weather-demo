import { describe, it, expect, vi } from "vitest";
import { searchLocations, getForecast, __testing } from "./api.js";

function mockFetch(payload, { ok = true, status = 200 } = {}) {
  return vi.fn().mockResolvedValue({
    ok,
    status,
    json: async () => payload,
  });
}

describe("api client URL builders", () => {
  it("builds a direct geocoding URL with count=5", () => {
    const url = __testing.geocodingUrl("São Paulo");
    expect(url).toContain("geocoding-api.open-meteo.com/v1/search");
    expect(url).toContain("name=S%C3%A3o%20Paulo");
    expect(url).toContain("count=5");
  });

  it("builds a direct forecast URL with current + daily params", () => {
    const url = __testing.forecastUrl(51.5, -0.12);
    expect(url).toContain("api.open-meteo.com/v1/forecast");
    expect(url).toContain("latitude=51.5");
    expect(url).toContain("longitude=-0.12");
    expect(url).toContain("current=temperature_2m");
    expect(url).toContain("forecast_days=7");
    expect(url).toContain("timezone=auto");
  });
});

describe("searchLocations", () => {
  it("normalizes Open-Meteo results", async () => {
    const fetchImpl = mockFetch({
      results: [
        {
          id: 1,
          name: "London",
          country: "United Kingdom",
          admin1: "England",
          latitude: 51.5,
          longitude: -0.12,
          extra: "ignored",
        },
      ],
    });
    const out = await searchLocations("London", { fetchImpl });
    expect(out).toEqual([
      {
        id: 1,
        name: "London",
        country: "United Kingdom",
        admin1: "England",
        latitude: 51.5,
        longitude: -0.12,
      },
    ]);
  });

  it("returns [] for empty query without calling fetch", async () => {
    const fetchImpl = mockFetch({});
    const out = await searchLocations("   ", { fetchImpl });
    expect(out).toEqual([]);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("returns [] when results are absent", async () => {
    const fetchImpl = mockFetch({});
    expect(await searchLocations("Nowhere", { fetchImpl })).toEqual([]);
  });
});

describe("getForecast", () => {
  it("returns the parsed forecast payload", async () => {
    const payload = { current: { temperature_2m: 12 }, daily: { time: [] } };
    const fetchImpl = mockFetch(payload);
    const out = await getForecast(51.5, -0.12, { fetchImpl });
    expect(out).toEqual(payload);
  });

  it("throws on a non-ok response", async () => {
    const fetchImpl = mockFetch({}, { ok: false, status: 500 });
    await expect(getForecast(1, 2, { fetchImpl })).rejects.toThrow(
      /failed \(500\)/,
    );
  });

  it("throws when coordinates are missing", async () => {
    await expect(getForecast(null, null)).rejects.toThrow(/required/);
  });
});
