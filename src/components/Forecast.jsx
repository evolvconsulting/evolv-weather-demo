import { describeWeatherCode } from "../lib/weatherCodes.js";
import { formatTemp, formatWeekday } from "../lib/format.js";

/**
 * 7-day forecast row. Expects Open-Meteo `daily` arrays (parallel by index).
 * @param {{ daily: { time: string[], weather_code: number[],
 *   temperature_2m_max: number[], temperature_2m_min: number[] } }} props
 */
export default function Forecast({ daily }) {
  if (!daily || !Array.isArray(daily.time)) return null;

  return (
    <section className="forecast" aria-label="7-day forecast">
      <h2 className="forecast__title">7-Day Forecast</h2>
      <ul className="forecast__list">
        {daily.time.map((day, i) => {
          const { description, icon } = describeWeatherCode(
            daily.weather_code[i],
          );
          return (
            <li className="forecast__day" key={day}>
              <span className="forecast__weekday">{formatWeekday(day)}</span>
              <span
                className="forecast__icon"
                role="img"
                aria-label={description}
                title={description}
              >
                {icon}
              </span>
              <span className="forecast__temps">
                <span className="forecast__hi">
                  {formatTemp(daily.temperature_2m_max[i])}
                </span>
                <span className="forecast__lo">
                  {formatTemp(daily.temperature_2m_min[i])}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
