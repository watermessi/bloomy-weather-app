import { useState, useEffect, useRef, useCallback } from "react";
import { getCitySuggestions } from "../utils/api";
import { getRecentSearches } from "../hooks/useWeather";

export default function SearchBar({ onSearch, loading }) {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [recents, setRecents] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    setRecents(getRecentSearches());
  }, [loading]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchSuggestions = useCallback(async (query) => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      const results = await getCitySuggestions(query);
      setSuggestions(results);
      setActiveIndex(-1);
    } catch {
      setSuggestions([]);
    }
  }, []);

  function handleChange(e) {
    const value = e.target.value;
    setCity(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (value.trim().length >= 2) {
      debounceRef.current = setTimeout(() => {
        fetchSuggestions(value.trim());
        setShowDropdown(true);
      }, 300);
    } else {
      setSuggestions([]);
      if (value.trim().length === 0 && recents.length > 0) {
        setShowDropdown(true);
      }
    }
  }

  function handleFocus() {
    if (city.trim().length >= 2 && suggestions.length > 0) {
      setShowDropdown(true);
    } else if (city.trim().length === 0 && recents.length > 0) {
      setShowDropdown(true);
    }
  }

  function selectCity(name) {
    setCity(name);
    onSearch(name);
    setShowDropdown(false);
    setSuggestions([]);
    setActiveIndex(-1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (activeIndex >= 0 && suggestions.length > 0) {
      const selected = suggestions[activeIndex];
      selectCity(selected.name);
    } else {
      const trimmed = city.trim();
      if (trimmed) {
        onSearch(trimmed);
        setShowDropdown(false);
        setSuggestions([]);
      }
    }
  }

  function handleKeyDown(e) {
    const totalItems = suggestions.length > 0 ? suggestions.length : recents.length;
    if (!showDropdown || totalItems === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < totalItems - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : totalItems - 1));
    } else if (e.key === "Escape") {
      setShowDropdown(false);
      setActiveIndex(-1);
    }
  }

  const showSuggestions = showDropdown && suggestions.length > 0;
  const showRecents = showDropdown && suggestions.length === 0 && city.trim().length === 0 && recents.length > 0;

  return (
    <form className="search-bar" onSubmit={handleSubmit} ref={wrapperRef}>
      <div className="search-input-wrapper">
        <svg
          className="search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={handleChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          disabled={loading}
          autoComplete="off"
        />

        {showSuggestions && (
          <div className="suggestions-dropdown">
            <span className="dropdown-label">Suggestions</span>
            {suggestions.map((item, index) => (
              <button
                key={`${item.lat}-${item.lon}`}
                type="button"
                className={`suggestion-item ${index === activeIndex ? "active" : ""}`}
                onClick={() => selectCity(item.name)}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div className="suggestion-text">
                  <span className="suggestion-name">{item.name}</span>
                  <span className="suggestion-detail">
                    {item.state ? `${item.state}, ` : ""}{item.country}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {showRecents && (
          <div className="suggestions-dropdown">
            <span className="dropdown-label">Recent Searches</span>
            {recents.map((name, index) => (
              <button
                key={name}
                type="button"
                className={`suggestion-item ${index === activeIndex ? "active" : ""}`}
                onClick={() => selectCity(name)}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span className="suggestion-name">{name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <button type="submit" disabled={loading || !city.trim()}>
        {loading ? <span className="btn-spinner" /> : "Search"}
      </button>
    </form>
  );
}
