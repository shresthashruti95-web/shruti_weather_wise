
import { useState, useEffect } from "react";
import { fetchWeatherApi } from "openmeteo";
import WeatherApp from "../api/useWeather";
import WeatherCard from "../components/WeatherCard";

// Coordinates of our five selected cities
const cities = {
  Kathmandu: {
    latitude: 27.7172,
    longitude: 85.3240,
  },
  Delhi: {
    latitude: 28.6139,
    longitude: 77.2090,
  },
  Seoul: {
    latitude: 37.5665,
    longitude: 126.9780,
  },
  "New York": {
    latitude: 40.7128,
    longitude: -74.0060,
  },
  Tokyo: {
    latitude: 35.6762,
    longitude: 139.6503,
  },
};

// Convert weather codes into readable descriptions
function getWeatherDescription(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2].includes(code)) return "Partly cloudy";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Foggy";
  if ([51, 53, 55].includes(code)) return "Drizzle";
  if ([61, 63, 65].includes(code)) return "Rainy";
  if ([71, 73, 75].includes(code)) return "Snowfall";
  if ([80, 81, 82].includes(code)) return "Rain showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";

  return "Weather unavailable";
}

function Home() {
  const [city, setCity] = useState("Kathmandu");

  const [unit, setUnit] = useState(
    localStorage.getItem("temperatureUnit") || "C"
  );

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weather whenever the selected city changes
  useEffect(() => {
    let cancelled = false;

    async function fetchWeather() {
      try {
        setLoading(true);
        setError("");

        const coordinates = cities[city];

        const params = {
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,

          hourly: [
            "temperature_2m",
            "weather_code",
            "wind_speed_10m",
            "soil_temperature_0cm",
            "relative_humidity_2m",
          ],

          timezone: "auto",
          forecast_days: 2,
        };

        const url = "https://api.open-meteo.com/v1/forecast";

        const responses = await fetchWeatherApi(url, params);

        const response = responses[0];

        const utcOffsetSeconds = response.utcOffsetSeconds();

        const hourly = response.hourly();

        const startTime = Number(hourly.time());
        const interval = hourly.interval();

        const temperatures = hourly.variables(0).valuesArray();
        const weatherCodes = hourly.variables(1).valuesArray();
        const windSpeeds = hourly.variables(2).valuesArray();
        const soilTemperatures = hourly.variables(3).valuesArray();
        const humidities = hourly.variables(4).valuesArray();

        const currentIndex = Math.max(
          0,
          Math.min(
            temperatures.length - 1,
            Math.floor(
              (Date.now() / 1000 - startTime) / interval
            )
          )
        );

        const currentWeather = {
          temperature: temperatures[currentIndex],
          weatherCode: weatherCodes[currentIndex],
          windSpeed: windSpeeds[currentIndex],
          soilTemperature: soilTemperatures[currentIndex],
          humidity: humidities[currentIndex],
        };

        const hourlyForecast = Array.from(
          { length: temperatures.length },
          (_, index) => ({
            time: new Date(
              (startTime +
                index * interval +
                utcOffsetSeconds) * 1000
            ),

            temperature: temperatures[index],
            weatherCode: weatherCodes[index],
          })
        ).slice(currentIndex, currentIndex + 6);

        if (!cancelled) {
          setWeather(currentWeather);
          setForecast(hourlyForecast);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load weather data.");
          setWeather(null);
          setForecast([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      cancelled = true;
    };
  }, [city]);

  // Switch between Celsius and Fahrenheit
  function toggleUnit() {
    const newUnit = unit === "C" ? "F" : "C";

    setUnit(newUnit);

    localStorage.setItem("temperatureUnit", newUnit);
  }

  function convertTemperature(temp) {
    if (temp === null || temp === undefined) {
      return "--";
    }

    const converted =
      unit === "C" ? temp : (temp * 9) / 5 + 32;

    return Math.round(converted);
  }

  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">

          <span className="eyebrow">
            YOUR PERSONAL WEATHER GUIDE
          </span>

          <h1>
            Discover the weather.
            <br />
            <span>Plan your day.</span>
          </h1>

          <p>
            Stay updated with weather conditions and
            hourly forecasts from around the world.
          </p>

          <div className="city-selector">
            <label htmlFor="city">
              Explore a city
            </label>

            <select
              id="city"
              value={city}
              onChange={(event) =>
                setCity(event.target.value)
              }
            >
              {Object.keys(cities).map((cityName) => (
                <option key={cityName} value={cityName}>
                  {cityName}
                </option>
              ))}
            </select>
          </div>

        </div>

        <div className="hero-illustration">
          <div className="sun">☀️</div>
          <div className="cloud">☁️</div>

          <div className="hero-temperature">
            WeatherWise
          </div>

          <p>Every forecast, one place.</p>
        </div>
      </section>

      {/* WEATHER DASHBOARD */}
      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              WEATHER DASHBOARD
            </span>

            <h2>Weather Overview</h2>

            <p>Selected location: {city}</p>
          </div>

          <button
            className="unit-button"
            onClick={toggleUnit}
          >
            Switch to °{unit === "C" ? "F" : "C"}
          </button>
        </div>

        {loading && (
          <p>Loading weather for {city}...</p>
        )}

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {!loading && !error && weather && (
          <div className="weather-grid">

            <WeatherCard
              icon="🌡️"
              title="Temperature"
              value={`${convertTemperature(weather.temperature)}°${unit}`}
              description="Current temperature"
            />

            <WeatherCard
              icon="💧"
              title="Humidity"
              value={`${weather.humidity}%`}
              description="Relative humidity"
            />

            <WeatherCard
              icon="💨"
              title="Wind Speed"
              value={`${weather.windSpeed} km/h`}
              description="Current wind speed"
            />

            <WeatherCard
              icon="🌤️"
              title="Conditions"
              value={getWeatherDescription(weather.weatherCode)}
              description="Current weather"
            />

          </div>
        )}

      </section>

      {/* HOURLY FORECAST */}
      <section className="forecast-section">

        <div className="section-heading">
          <div>
            <span className="eyebrow">
              HOURLY UPDATES
            </span>

            <h2>Hourly Forecast</h2>
          </div>
        </div>

        {loading && (
          <p>Loading hourly forecast...</p>
        )}

        {!loading && !error && (
          <div className="weather-grid">

            {forecast.map((item) => (
              <WeatherCard
                key={item.time.toISOString()}
                icon="🌤️"
                title={item.time.toLocaleTimeString([], {
                  hour: "numeric",
                  minute: "2-digit",
                })}
                value={`${convertTemperature(item.temperature)}°${unit}`}
                description={getWeatherDescription(item.weatherCode)}
              />
            ))}

          </div>
        )}

      </section>

      {/* API INFORMATION */}
      <section className="api-section">
        <h2>Powered by Open-Meteo</h2>

        <p>
          WeatherWise uses the Open-Meteo API to retrieve
          weather information and hourly forecasts.
        </p>

        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noreferrer"
        >
          Explore Open-Meteo →
        </a>
      </section>

      {/* TEACHER'S ORIGINAL API COMPONENT */}
      <div className="teacher-code-section">

        <h2>Weather API Demonstration</h2>

        <p>
          This section displays the original weather
          API implementation provided in class.
        </p>

        <WeatherApp />

      </div>

    </div>
  );
}

export default Home;
