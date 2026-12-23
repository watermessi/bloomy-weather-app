import { useState, useEffect } from "react";
import { getCurrentWeather } from "../utils/api";

const CITIES = ["London", "New York", "Tokyo", "Lagos", "Dubai", "Paris"];

export default function PopularCities({ onCityClick, units }) {
  const [citiesData, setCitiesData] = useState([]);
  const [loadingCities, setLoadingCities] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchAll() {
      setLoadingCities(true);
      const results = [];

      for (const city of CITIES) {
        try {
          const data = await getCurrentWeather(city, units);
          if (!cancelled) results.push(data);
        } catch {
          // skip failed cities
        }
      }

      if (!cancelled) {
        setCitiesData(results);
        setLoadingCities(false);
      }
    }

    fetchAll();
    return () => { cancelled = true; };
  }, [units]);

  if (loadingCities) {
    return (
      <div className="popular-cities">
        <h3 className="section-title">Popular Cities</h3>
        <div className="popular-grid">
          {CITIES.map((name) => (
            <div key={name} className="popular-card glass-card-inner skeleton-card">
              <span className="popular-name">{name}</span>
              <div className="skeleton-line" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (citiesData.length === 0) return null;

  return (
    <div className="popular-cities">
      <h3 className="section-title">Popular Cities</h3>
      <div className="popular-grid">
        {citiesData.map((city) => (
          <button
            key={city.id}
            className="popular-card glass-card-inner"
            onClick={() => onCityClick(city.name)}
          >
            <div className="popular-top">
              <div>
                <span className="popular-name">{city.name}</span>
                <span className="popular-country">{city.sys.country}</span>
              </div>
              <img
                src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
                alt={city.weather[0].description}
              />
            </div>
            <div className="popular-temp">
              {Math.round(city.main.temp)}&deg;
            </div>
            <div className="popular-desc">{city.weather[0].description}</div>
            <div className="popular-stats">
              <span>💧 {city.main.humidity}%</span>
              <span>💨 {city.wind.speed} {units === "metric" ? "m/s" : "mph"}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
