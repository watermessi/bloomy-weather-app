import { useState } from "react";
import { getCurrentWeather, getForecast } from "../utils/api";

export function useWeather() {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [units, setUnits] = useState(() => {
    return localStorage.getItem("weather-units") || "metric";
  });

  async function fetchWeather(city, overrideUnits) {
    const activeUnits = overrideUnits || units;
    setLoading(true);
    setError(null);
    setCurrent(null);
    setForecast(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(city, activeUnits),
        getForecast(city, activeUnits),
      ]);
      setCurrent(weatherData);
      setForecast(forecastData);
      saveRecentSearch(city);
    } catch (err) {
      if (err.response?.status === 404) {
        setError("City not found. Please check the name and try again.");
      } else if (err.response?.status === 401) {
        setError("API key is not active yet. Please wait a few minutes and try again.");
      } else {
        setError("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  }

  function toggleUnits(city) {
    const newUnits = units === "metric" ? "imperial" : "metric";
    setUnits(newUnits);
    localStorage.setItem("weather-units", newUnits);
    if (city) {
      fetchWeather(city, newUnits);
    }
  }

  return { current, forecast, loading, error, units, fetchWeather, toggleUnits };
}

function saveRecentSearch(city) {
  const key = "weather-recent";
  const stored = JSON.parse(localStorage.getItem(key) || "[]");
  const filtered = stored.filter((c) => c.toLowerCase() !== city.toLowerCase());
  const updated = [city, ...filtered].slice(0, 5);
  localStorage.setItem(key, JSON.stringify(updated));
}

export function getRecentSearches() {
  return JSON.parse(localStorage.getItem("weather-recent") || "[]");
}
