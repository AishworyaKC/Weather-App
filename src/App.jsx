import React, { useState } from "react";
import axios from "axios";
import Weather from "./components/Weather";
import WeatherCard from "./components/WeatherCard";

const App = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_API_KEY;
  const API_URL = `https://api.openweathermap.org/data/2.5/weather`;

  const fetchWeather = async (city) => {
    setLoading(true);
    setError("");
    try {
      const url = `${API_URL}?q=${city}&appid=${API_KEY}`;
      const response = await axios.get(url);
      console.log(response.data);
      setWeather(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError("City not found. Please try again.");
      } else {
        setError("An error occurred. Please try again later.");
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="forecast">
        <Weather fetchWeather={fetchWeather} />
        {loading && <p className="weather-loading">Loading...</p>}
        {error && <p className="weather-error">{error}</p>}
        {weather && <WeatherCard weather={weather} />}
      </div>
    </div> 
  );
};

export default App;
