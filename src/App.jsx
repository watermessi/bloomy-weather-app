import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import Forecast from "./components/Forecast";
import PopularCities from "./components/PopularCities";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import LiveClock from "./components/LiveClock";
import UnitToggle from "./components/UnitToggle";
import AnimatedBackground from "./components/AnimatedBackground";
import { useWeather } from "./hooks/useWeather";
import { getBackgroundGradient, isDarkBackground } from "./utils/helpers";
import "./App.css";

function App() {
  const { current, forecast, loading, error, units, fetchWeather, toggleUnits } = useWeather();
  const [lastCity, setLastCity] = useState("");

  function handleSearch(city) {
    setLastCity(city);
    fetchWeather(city);
  }

  function handleToggleUnits() {
    toggleUnits(lastCity);
  }

  const weatherIcon = current?.weather?.[0]?.icon;
  const bg = getBackgroundGradient(weatherIcon);
  const isDark = isDarkBackground(weatherIcon) || !current;

  return (
    <div className={`app ${isDark ? "dark-mode" : "light-mode"}`} style={{ background: bg }}>
      <AnimatedBackground />
      <div className="app-inner">
        <header className="app-header">
          <div className="header-top">
            <LiveClock />
            <UnitToggle units={units} onToggle={handleToggleUnits} />
          </div>
          <div className="hero-section">
            <div className="hero-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v2M4.93 4.93l1.41 1.41M2 12h2M4.93 19.07l1.41-1.41M12 20v2M19.07 19.07l-1.41-1.41M22 12h-2M19.07 4.93l-1.41 1.41" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </div>
            <h1>Weather Dashboard</h1>
            <p className="hero-subtitle">Real-time weather data and forecasts for any city worldwide</p>
          </div>
        </header>

        <SearchBar onSearch={handleSearch} loading={loading} />

        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}

        {current && (
          <div className="weather-content fade-in">
            <CurrentWeather data={current} units={units} />
            {forecast && <Forecast data={forecast} units={units} />}
          </div>
        )}

        {!current && !loading && !error && (
          <div className="fade-in">
            <PopularCities onCityClick={handleSearch} units={units} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
