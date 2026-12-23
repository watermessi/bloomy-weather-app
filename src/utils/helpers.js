export function getBackgroundGradient(weatherCode) {
  if (!weatherCode) return "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

  const code = String(weatherCode);
  const gradients = {
    "01d": "linear-gradient(135deg, #f6d365 0%, #fda085 50%, #fbc2eb 100%)",
    "01n": "linear-gradient(135deg, #0c0d2e 0%, #1a1a4e 50%, #2d1b69 100%)",
    "02d": "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 50%, #fbc2eb 100%)",
    "02n": "linear-gradient(135deg, #141e30 0%, #243b55 100%)",
    "03d": "linear-gradient(135deg, #89b4c6 0%, #a8c6d8 50%, #c5d8e4 100%)",
    "03n": "linear-gradient(135deg, #1a1a3e 0%, #2a2a5e 100%)",
    "04d": "linear-gradient(135deg, #8e9eab 0%, #a2b3c4 50%, #bdc8d4 100%)",
    "04n": "linear-gradient(135deg, #1e2130 0%, #2a2d40 100%)",
    "09d": "linear-gradient(135deg, #4b6584 0%, #778ca3 50%, #a4b6c8 100%)",
    "09n": "linear-gradient(135deg, #0f1923 0%, #1a2a3a 100%)",
    "10d": "linear-gradient(135deg, #5b7fa6 0%, #7a9ec0 50%, #a1c4e0 100%)",
    "10n": "linear-gradient(135deg, #0f1c2e 0%, #1b3148 100%)",
    "11d": "linear-gradient(135deg, #3a3a5c 0%, #5a5a7c 50%, #7a7a9c 100%)",
    "11n": "linear-gradient(135deg, #0a0a1a 0%, #1a1a3a 100%)",
    "13d": "linear-gradient(135deg, #e6e9f0 0%, #cfd4e0 50%, #b8c0d4 100%)",
    "13n": "linear-gradient(135deg, #1a1c2e 0%, #2a2c4e 100%)",
    "50d": "linear-gradient(135deg, #b8c6d8 0%, #c8d4e2 50%, #d8e0ea 100%)",
    "50n": "linear-gradient(135deg, #1a1c26 0%, #2a2c3a 100%)",
  };

  return gradients[code] || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
}

export function formatTime(timestamp, timezone) {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  });
}

export function isDarkBackground(weatherCode) {
  if (!weatherCode) return false;
  return String(weatherCode).endsWith("n");
}
