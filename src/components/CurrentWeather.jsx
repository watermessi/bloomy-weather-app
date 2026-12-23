import { formatTime } from "../utils/helpers";

export default function CurrentWeather({ data, units }) {
  if (!data) return null;

  const { name, sys, main, weather, wind, visibility, timezone } = data;
  const icon = weather[0].icon;
  const description = weather[0].description;
  const tempUnit = units === "metric" ? "C" : "F";
  const speedUnit = units === "metric" ? "m/s" : "mph";

  return (
    <div className="current-weather glass-card">
      <div className="current-main">
        <div className="current-left">
          <div className="current-location">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{name}, {sys.country}</span>
          </div>
          <div className="current-temp">{Math.round(main.temp)}&deg;</div>
          <p className="weather-description">{description}</p>
          <p className="feels-like">Feels like {Math.round(main.feels_like)}&deg;{tempUnit}</p>
          <div className="temp-range">
            <span>H: {Math.round(main.temp_max)}&deg;</span>
            <span>L: {Math.round(main.temp_min)}&deg;</span>
          </div>
        </div>
        <div className="current-right">
          <img
            src={`https://openweathermap.org/img/wn/${icon}@4x.png`}
            alt={description}
            className="weather-icon-large"
          />
        </div>
      </div>

      <div className="current-details">
        <div className="detail-card glass-card-inner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <span className="detail-label">Sunrise</span>
          <span className="detail-value">{formatTime(sys.sunrise, timezone)}</span>
        </div>
        <div className="detail-card glass-card-inner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 10V2M4.93 10.93l1.41-1.41M2 18h2M20 18h2M19.07 10.93l-1.41-1.41M17.24 17.24A6 6 0 1 0 6.76 17.24" />
          </svg>
          <span className="detail-label">Sunset</span>
          <span className="detail-value">{formatTime(sys.sunset, timezone)}</span>
        </div>
        <div className="detail-card glass-card-inner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          </svg>
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{main.humidity}%</span>
        </div>
        <div className="detail-card glass-card-inner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
          </svg>
          <span className="detail-label">Wind</span>
          <span className="detail-value">{wind.speed} {speedUnit}</span>
        </div>
        <div className="detail-card glass-card-inner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="16" />
            <line x1="8" y1="12" x2="16" y2="12" />
          </svg>
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{main.pressure} hPa</span>
        </div>
        <div className="detail-card glass-card-inner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span className="detail-label">Visibility</span>
          <span className="detail-value">{(visibility / 1000).toFixed(1)} km</span>
        </div>
      </div>
    </div>
  );
}
