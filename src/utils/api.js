import axios from "axios";

const API_BASE = import.meta.env.DEV ? "http://localhost:3001/api" : "/api";

export async function getCurrentWeather(city, units = "metric") {
  const response = await axios.get(`${API_BASE}/weather`, {
    params: { city, units },
  });
  return response.data;
}

export async function getCitySuggestions(query) {
  const response = await axios.get(`${API_BASE}/geocode`, {
    params: { q: query },
  });
  return response.data;
}

export async function getForecast(city, units = "metric") {
  const response = await axios.get(`${API_BASE}/forecast`, {
    params: { city, units },
  });
  return response.data;
}
