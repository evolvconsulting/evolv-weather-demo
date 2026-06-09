import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Forecast from "./Forecast.jsx";

const daily = {
  time: ["2026-06-08", "2026-06-09", "2026-06-10"],
  weather_code: [0, 61, 95],
  temperature_2m_max: [22.4, 18.1, 16.9],
  temperature_2m_min: [12.2, 10.7, 9.3],
};

describe("<Forecast />", () => {
  it("renders one entry per forecast day with rounded hi/lo", () => {
    render(<Forecast daily={daily} />);
    expect(screen.getByText("7-Day Forecast")).toBeInTheDocument();
    // Rounded highs
    expect(screen.getByText("22°")).toBeInTheDocument();
    expect(screen.getByText("18°")).toBeInTheDocument();
    // A low
    expect(screen.getByText("9°")).toBeInTheDocument();
    // Icons via aria-label (weather descriptions)
    expect(screen.getByLabelText("Clear sky")).toBeInTheDocument();
    expect(screen.getByLabelText("Thunderstorm")).toBeInTheDocument();
  });

  it("renders nothing when daily data is missing", () => {
    const { container } = render(<Forecast daily={null} />);
    expect(container).toBeEmptyDOMElement();
  });
});
