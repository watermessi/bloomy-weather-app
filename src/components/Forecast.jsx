import ForecastCard from "./ForecastCard";

export default function Forecast({ data, units }) {
  if (!data) return null;

  const dailyForecasts = data.list.filter((_, index) => index % 8 === 0);

  return (
    <div className="forecast">
      <h3 className="section-title">5-Day Forecast</h3>
      <div className="forecast-grid">
        {dailyForecasts.map((item) => (
          <ForecastCard key={item.dt} item={item} units={units} />
        ))}
      </div>
    </div>
  );
}
