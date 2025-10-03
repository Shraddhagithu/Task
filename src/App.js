import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import ForecastDisplay from "./components/ForecastDisplay";
import Loader from "./components/Loader";
import ToggleUnit from "./components/ToggleUnit";
import { fetchWeather, fetchForecast } from "./api/OpenWeatherService";
import "./styles.css";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");

  const handleSearch = async (city) => {
    setLoading(true);
    setError("");
    try {
      const weather = await fetchWeather(city, unit);
      setWeatherData(weather);
      localStorage.setItem("lastCity", city);

      const forecast = await fetchForecast(city, unit);
      const daily = forecast.list.filter(item => item.dt_txt.includes("12:00:00"));
      setForecastData(daily);
    } catch {
      setError("City not found!");
      setWeatherData(null);
      setForecastData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleUnit = () => {
    setUnit(prev => prev==="metric" ? "imperial" : "metric");
  };

  useEffect(() => {
    const lastCity = localStorage.getItem("lastCity");
    if (lastCity) handleSearch(lastCity);
  }, [unit]);

  return (
    <div className={`app ${weatherData ? weatherData.weather[0].main.toLowerCase() : "default-bg"}`}>
      <div className="container">
        <SearchBar onSearch={handleSearch} />
        <ToggleUnit unit={unit} onToggle={handleToggleUnit} />
        {loading && <Loader />}
        {error && <p className="error">{error}</p>}
        {weatherData && <WeatherDisplay data={weatherData} />}
        {forecastData.length>0 && <ForecastDisplay data={forecastData} />}
      </div>
    </div>
  );
}

export default App;
