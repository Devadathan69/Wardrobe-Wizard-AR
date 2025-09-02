import React, { useEffect, useState } from "react";

const WeatherPanel = ({ onWeatherFetched }) => {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported.");
      setWeather({ main: "Clear", temp: 25 });
      onWeatherFetched("Clear");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const { latitude, longitude } = coords;
        fetchWeather(latitude, longitude);
      },
      (err) => {
        console.error("Geolocation error:", err);
        setError("Failed to get location.");
        setWeather({ main: "Clear", temp: 25 });
        onWeatherFetched("Clear");
      }
    );
  }, [onWeatherFetched]);

  const fetchWeather = async (lat, lon) => {
    try {
      const key = process.env.REACT_APP_WEATHER_API_KEY;
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${key}`
      );
      const data = await res.json();

      const weatherMain = data?.weather?.[0]?.main;
      const temp = data?.main?.temp;

      if (weatherMain && temp !== undefined) {
        setWeather(data);
        onWeatherFetched(weatherMain);
      } else {
        console.warn("Weather data missing, using fallback.", data);
        setWeather({ main: "Clear", temp: 25 });
        onWeatherFetched("Clear");
      }
    } catch (err) {
      console.error("Weather fetch failed:", err);
      setWeather({ main: "Clear", temp: 25 });
      onWeatherFetched("Clear");
    }
  };

  if (error) return <p className="text-red-500">{error}</p>;
  if (!weather) return <p>Fetching weather...</p>;

  return (
    <div className="weather-panel">
  <h2>Current Weather</h2>
  <p>{weather?.weather?.[0]?.main || weather.main}, {weather?.main?.temp || weather.temp}°C</p>
</div>

  );
};

export default WeatherPanel;
