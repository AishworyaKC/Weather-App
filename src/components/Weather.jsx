import React, { useState } from "react";

const Weather = ({ fetchWeather }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
      setCity("");
    }
  };

  return (
    <div className="forecast">
      <h1 className="main-title"> Weather App </h1>
      <form className="weather-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="search" type="submit">
          Search
        </button>
      </form>
    </div>
  );
};

export default Weather;
