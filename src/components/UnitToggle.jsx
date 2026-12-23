export default function UnitToggle({ units, onToggle }) {
  return (
    <button className="unit-toggle" onClick={onToggle} title="Toggle temperature unit">
      <span className={units === "metric" ? "active" : ""}>°C</span>
      <span className="toggle-divider">/</span>
      <span className={units === "imperial" ? "active" : ""}>°F</span>
    </button>
  );
}
