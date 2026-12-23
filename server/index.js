import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const API_KEY = process.env.WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const VALID_UNITS = new Set(["metric", "imperial", "standard"]);

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",")
  : ["http://localhost:5173"];

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "..", "dist")));

function validateUnits(units) {
  return VALID_UNITS.has(units) ? units : "metric";
}

const rateLimitMap = new Map();
const RATE_LIMIT = 30;
const RATE_WINDOW = 60000;

function rateLimit(req, res, next) {
  const ip = req.ip;
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.start > RATE_WINDOW) {
    rateLimitMap.set(ip, { start: now, count: 1 });
    return next();
  }

  entry.count++;
  if (entry.count > RATE_LIMIT) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  next();
}

app.use("/api", rateLimit);

app.get("/api/weather", async (req, res) => {
  const { city } = req.query;
  const units = validateUnits(req.query.units);

  if (!city) {
    return res.status(400).json({ error: "City parameter is required" });
  }

  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${units}`
    );
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
});

app.get("/api/geocode", async (req, res) => {
  const { q } = req.query;

  if (!q || q.length < 2) {
    return res.json([]);
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=5&appid=${API_KEY}`
    );
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    const results = data.map((item) => ({
      name: item.name,
      country: item.country,
      state: item.state || null,
      lat: item.lat,
      lon: item.lon,
    }));

    res.json(results);
  } catch {
    res.status(500).json({ error: "Failed to fetch city suggestions" });
  }
});

app.get("/api/forecast", async (req, res) => {
  const { city } = req.query;
  const units = validateUnits(req.query.units);

  if (!city) {
    return res.status(400).json({ error: "City parameter is required" });
  }

  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=${units}`
    );
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch {
    res.status(500).json({ error: "Failed to fetch forecast data" });
  }
});

app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Weather server running on http://localhost:${PORT}`);
});
