# WeatherWise – React Weather Forecasting Application

## Project Overview

WeatherWise is a responsive, client-side multi-page weather forecasting application developed using React. It allows users to explore weather information for different cities around the world. The application retrieves weather data from the Open-Meteo API and displays important weather details through an interactive dashboard.

## Technologies Used

- **React:** Used to build the application's user interface and reusable components.
- **JavaScript:** Used for application logic, state management, and asynchronous operations.
- **HTML5:** Used to structure the application.
- **CSS3:** Used for styling and responsive layouts.
- **React Router DOM:** Used for client-side navigation between pages without full-page browser refreshes.
- **Open-Meteo API:** Used to retrieve weather information and hourly forecasts.
- **Local Storage:** Used to save the user's preferred temperature unit.
- **Vite:** Used as the development server and build tool.

## Application Features

### 1. Multi-Page Navigation

WeatherWise contains three main pages:

- **Home (/):** Displays the weather dashboard, city selection, current weather information, and hourly forecast.
- **About (/about):** Provides information about the application and the technologies used to develop it.
- **Contact (/contact):** Contains a contact form with Name, Email, and Message fields.

React Router DOM is used to navigate between these pages without reloading the entire browser.

### 2. Weather Dashboard

The homepage retrieves weather information from the Open-Meteo API.

Users can select from five different cities:

- Kathmandu
- Delhi
- Seoul
- New York
- Tokyo

The dashboard displays:

- Current temperature
- Relative humidity
- Wind speed
- Weather conditions
- Hourly weather forecast

The weather information updates automatically whenever the user selects a different city.

### 3. Temperature Unit Preference

Users can switch between Celsius (°C) and Fahrenheit (°F).

The selected temperature preference is stored in the browser's Local Storage, allowing it to remain saved even after refreshing the application.

## API Information

WeatherWise uses the **Open-Meteo Forecast API** to retrieve weather information.

API endpoint:

https://api.open-meteo.com/v1/forecast

The application uses the `openmeteo` JavaScript package and its `fetchWeatherApi` function to retrieve weather data.

The API provides the following weather variables:

| API Variable | Description |
|---|---|
| `temperature_2m` | Air temperature at 2 metres |
| `relative_humidity_2m` | Relative humidity |
| `weather_code` | Weather condition code |
| `wind_speed_10m` | Wind speed at 10 metres |
| `soil_temperature_0cm` | Soil temperature at the surface |

Open-Meteo provides free access to the forecast API used in this project without requiring an API key.

Official API documentation: https://open-meteo.com/en/docs

## Project Setup and Installation

### Prerequisites

Before running the project, make sure you have installed:

- Node.js
- npm (Node Package Manager)
- Visual Studio Code or another code editor

### Installation Steps

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/WeatherWise.git
```

Replace `YOUR_USERNAME` with your GitHub username.

**2. Navigate to the project directory**

```bash
cd WeatherWise
```

**3. Install the dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local development URL displayed in the terminal. The default Vite address is:

```text
http://localhost:5173/
```

## Environment Variables and API Keys

No API key or environment variables are required for the Open-Meteo Forecast API used in this application.

The application directly accesses the Open-Meteo forecast endpoint through the `openmeteo` JavaScript package.

## Project Structure

```text
weatherreact/
│
├── public/
│
├── src/
│   ├── api/
│   │   └── useWeather.jsx
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── WeatherCard.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## Conclusion

WeatherWise demonstrates the use of React components, client-side routing, asynchronous API requests, state management, and browser Local Storage. It provides an interactive platform for exploring weather information across multiple global cities while demonstrating important concepts of modern frontend web development.