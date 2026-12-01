
import React, { useEffect, useState } from "react";
import { fetchWeatherApi } from "openmeteo";

function WeatherApp() {
  const [weatherData, setWeatherData] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const params = {
          latitude: 40.7143,
          longitude: -74.006,
          hourly: [
            "temperature_2m",
            "weather_code",
            "wind_speed_10m",
            "soil_temperature_0cm",
            "relative_humidity_2m"
          ],
        };

        const url = "https://api.open-meteo.com/v1/forecast";
        const responses = await fetchWeatherApi(url, params);

        const response = responses[0];

        // Location information
        const latitude = response.latitude();
        const longitude = response.longitude();
        const elevation = response.elevation();
        const utcOffsetSeconds = response.utcOffsetSeconds();

        setLocation({
          latitude,
          longitude,
          elevation,
          utcOffsetSeconds,
        });

        // Hourly weather information
        const hourly = response.hourly();

        const weatherData = {
          time: Array.from(
            {
              length:
                (Number(hourly.timeEnd()) - Number(hourly.time())) /
                hourly.interval(),
            },
            (_, i) =>
              new Date(
                (Number(hourly.time()) +
                  i * hourly.interval() +
                  utcOffsetSeconds) *
                  1000
              )
          ),

          temperature_2m: hourly.variables(0).valuesArray(),
          weather_code: hourly.variables(1).valuesArray(),
          wind_speed_10m: hourly.variables(2).valuesArray(),
          soil_temperature_0cm: hourly.variables(3).valuesArray(),
          relative_humidity_2m: hourly.variables(4).valuesArray(),
        };

        setWeatherData(weatherData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, []);

  if (loading) {
    return <h2>Loading weather data...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Hourly Weather Information</h1>

      {location && (
        <div>
          <h2>Location Details</h2>
          <p>Latitude: {location.latitude}</p>
          <p>Longitude: {location.longitude}</p>
          <p>Elevation: {location.elevation} m asl</p>
          <p>Timezone Offset: {location.utcOffsetSeconds} seconds</p>
        </div>
      )}

      <h2>Weather Details</h2>

      {weatherData && (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Time</th>
              <th>Temperature (°C)</th>
              <th>Weather Code</th>
              <th>Wind Speed (km/h)</th>
              <th>Soil Temperature (°C)</th>
              <th>Humidity (%)</th>
            </tr>
          </thead>

          <tbody>
            {weatherData.time.map((time, index) => (
              <tr key={index}>
                <td>{time.toLocaleString()}</td>
                <td>{weatherData.temperature_2m[index]}</td>
                <td>{weatherData.weather_code[index]}</td>
                <td>{weatherData.wind_speed_10m[index]}</td>
                <td>{weatherData.soil_temperature_0cm[index]}</td>
                <td>{weatherData.relative_humidity_2m[index]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WeatherApp;
