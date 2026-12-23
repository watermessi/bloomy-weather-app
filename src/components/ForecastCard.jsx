export default function ForecastCard({ item, units }) {
  const date = new Date(item.dt * 1000);
  const day = date.toLocaleDateString("en-US", { weekday: "short" });
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
  });
  const icon = item.weather[0].icon;
  const description = item.weather[0].description;
  const speedUnit = units === "metric" ? "m/s" : "mph";

  return (
    <div className="forecast-card glass-card-inner">
      <p className="forecast-day">{day}</p>
      <p className="forecast-time">{time}</p>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
      />
      <p className="forecast-temp">{Math.round(item.main.temp)}&deg;</p>
      <p className="forecast-desc">{description}</p>
      <div className="forecast-meta">
        <span>💧 {item.main.humidity}%</span>
        <span>💨 {Math.round(item.wind.speed)} {speedUnit}</span>
      </div>
    </div>
  );
}
