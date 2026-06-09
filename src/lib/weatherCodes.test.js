import { describe, it, expect } from "vitest";
import { describeWeatherCode } from "./weatherCodes.js";

describe("describeWeatherCode", () => {
  it("maps clear sky (0)", () => {
    expect(describeWeatherCode(0)).toEqual({
      description: "Clear sky",
      icon: "☀️",
    });
  });

  it("maps thunderstorm (95)", () => {
    const r = describeWeatherCode(95);
    expect(r.description).toBe("Thunderstorm");
    expect(r.icon).toBe("⛈️");
  });

  it("returns a safe Unknown fallback for an unmapped code", () => {
    expect(describeWeatherCode(1234)).toEqual({
      description: "Unknown",
      icon: "❓",
    });
  });

  it("handles null/undefined without throwing", () => {
    expect(describeWeatherCode(undefined).description).toBe("Unknown");
    expect(describeWeatherCode(null).description).toBe("Unknown");
  });
});
