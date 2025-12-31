import React from "react";

const WeatherCard = ({ weather }) => {
  return (
    <div className="weather-card">
      <h2 className="weather-name">
        {weather.name}, {weather.sys.country}
      </h2>
      <div className="weather-condition">
        <img
        src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].description}
          className="weather-icon"
        />
        <p className="temp">{Math.round(weather.main.temp)}°C</p>
      </div>
      <p className="desc">{weather.weather[0].description}</p>
      <div className="weather-data">
        <div className="atmosphere">
        <p className="weather-elements">Humidity</p>
        <p className="weather-attributes">{weather.main.humidity}%</p>
      </div>
      <div className="atmosphere">
        <p className="weather-elements">Wind</p>
        <p className="weather-attributes">{weather.wind.speed}m/s</p>
      </div>
      <div className="atmosphere">
        <p className="weather-elements">Pressure</p>
        <p className="weather-attributes">{weather.main.pressure}hPa</p>
      </div>
      <div className="atmosphere">
        <p className="weather-elements">Feels Like</p>
        <p className="weather-attributes">{Math.round(weather.main.feels_like)}°C</p>
      </div>
    </div>
    </div>
  );
};

export default WeatherCard;
