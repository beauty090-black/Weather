import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import { fetchWeather } from "../api/WeatherApi.js";
import "./Home.css";

const Home = () => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [recentCities, setRecentCities] = useState([]);
  const [unit, setUnit] = useState("metric"); // metric | imperial

  /* Load recent searches */
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("recentCities"));
    if (saved) setRecentCities(saved);
  }, []);

  /* Save recent searches */
  useEffect(() => {
    localStorage.setItem("recentCities", JSON.stringify(recentCities));
  }, [recentCities]);

  const searchHandler = async (city) => {
    try {
      setLoading(true);
      const data = await fetchWeather(city, unit);
      setWeather(data);
      setError("");

      setRecentCities((prev) =>
        prev.includes(city) ? prev : [city, ...prev].slice(0, 5)
      );
    } catch {
      setError("City not found. Please try again.");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };
  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          setLoading(true);
          const { latitude, longitude } = pos.coords;
          const data = await fetchWeather(`${latitude},${longitude}`, unit);
          setWeather(data);
          setError("");
        } catch {
          setError("Unable to detect location");
        } finally {
          setLoading(false);
        }
      },
      () => setError("Location access denied")
    );
  };
  const getWeatherIcon = () => {
    if (!weather) return "";
    const main = weather.weather?.[0]?.main.toLowerCase();
    if (main.includes("cloud")) return "cloudy";
    if (main.includes("rain") || main.includes("drizzle")) return "rainy";
    if (main.includes("snow")) return "snowy";
    if (main.includes("clear")) return "sunny";
    if (main.includes("thunder")) return "thunder";
    return "sunny";
  };

  return (
    <main className="home">
      <section className="hero">
        <div className="hero-background">
          <div className={`weather-icon ${getWeatherIcon()}`} />
        </div>

        <div className="hero-content">
          <h2>Weather Intelligence Platform</h2>
          <p>Real-time global weather data with precise insights you can trust.</p>

          <SearchBar onSearch={searchHandler} />

          <div className="hero-actions">
            <button onClick={detectLocation}>📍 Use My Location</button>
            <button onClick={() => setUnit((u) => (u === "metric" ? "imperial" : "metric"))}>
              {unit === "metric" ? "°C → °F" : "°F → °C"}
            </button>
          </div>

          {error && <p className="error">{error}</p>}
          {loading && <p className="loading">Loading live weather data…</p>}
        </div>
      </section>
      {weather && (
        <section className="panel">
          <h3 className="panel-title">
            Current Conditions
            <span className="badge">{weather.weather?.[0]?.main}</span>
          </h3>
          <WeatherCard weather={weather} />
        </section>
      )}
      {recentCities.length > 0 && (
        <section className="panel">
          <h3 className="panel-title">Recent Searches</h3>
          <div className="recent-list">
            {recentCities.map((city, i) => (
              <button key={i} onClick={() => searchHandler(city)}>
                {city}
              </button>
            ))}
          </div>
        </section>
      )}
      {!weather && !loading && (
        <section className="empty">
          <h3>No City Selected</h3>
          <p>Search for a city or use your location to begin.</p>
        </section>
      )}
      <section className="feature-grid">
        <div className="feature-box">🌍 Global Coverage</div>
        <div className="feature-box">📊 Accurate Metrics</div>
        <div className="feature-box">⚡ Fast Response</div>
        <div className="feature-box">📱 Mobile Optimized</div>
      </section>

      <footer className="cta">
        <h3>Stay Ahead of the Weather</h3>
        <p>Reliable forecasts built for everyday decisions.</p>
      </footer>
    </main>
  );
};

export default Home;
