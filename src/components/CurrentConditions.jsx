import { describeWeatherCode } from "../lib/weatherCodes.js";
import { formatTemp } from "../lib/format.js";

/**
 * Current conditions panel: big temp, icon, description, and detail stats.
 * @param {{ locationName: string, current: object, units: object }} props
 */
export default function CurrentConditions({ locationName, current, units }) {
  if (!current) return null;
  const { description, icon } = describeWeatherCode(current.weather_code);

  return (
    <section className="current" aria-label="Current conditions">
      <div className="current__location">{locationName}</div>
      <div className="current__main">
        <span className="current__icon" role="img" aria-label={description}>
          {icon}
        </span>
        <span className="current__temp">
          {formatTemp(current.temperature_2m)}
        </span>
      </div>
      <div className="current__desc">{description}</div>

      <dl className="current__stats">
        <div className="stat">
          <dt>Humidity</dt>
          <dd>
            {current.relative_humidity_2m}
            {units?.relative_humidity_2m ?? "%"}
          </dd>
        </div>
        <div className="stat">
          <dt>Wind</dt>
          <dd>
            {Math.round(current.wind_speed_10m)}{" "}
            {units?.wind_speed_10m ?? "km/h"}
          </dd>
        </div>
      </dl>
    </section>
  );
}
