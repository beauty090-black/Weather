import React from "react";
import "./WeatherCard.css";

const WeatherCard = ({ weather, unit = "metric" }) => {
  if (!weather) return null;

  const { main, weather: condition, wind } = weather;

  const getWeatherIcon = () => {
    const mainCondition = condition[0].main.toLowerCase();
    if (mainCondition.includes("cloud")) return "☁️";
    if (mainCondition.includes("rain") || mainCondition.includes("drizzle")) return "🌧️";
    if (mainCondition.includes("snow")) return "❄️";
    if (mainCondition.includes("clear")) return "☀️";
    if (mainCondition.includes("thunder")) return "⚡";
    return "🌤️";
  };

  const tempUnit = unit === "metric" ? "°C" : "°F";
  const speedUnit = unit === "metric" ? "m/s" : "mph";

  return (
    <div className={`weather-card ${condition[0].main.toLowerCase()}`}>
      <div className="weather-header">
        <h2>{weather.name}</h2>
        <div className="weather-icon">{getWeatherIcon()}</div>
      </div>

      <p className="condition">{condition[0].description}</p>

      <div className="temperature">
        <h3>{Math.round(main.temp)} {tempUnit}</h3>
        <p>Feels like: {Math.round(main.feels_like)} {tempUnit}</p>
      </div>

      <div className="weather-details">
        <p>Humidity: {main.humidity}%</p>
        <p>Pressure: {main.pressure} hPa</p>
        <p>Wind: {wind.speed} {speedUnit}</p>
      </div>
    </div>
  );
};

export default WeatherCard;
