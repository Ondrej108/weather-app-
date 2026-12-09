/* ========================================
   1. IMPORTS
======================================== */

import {
  getWeatherIcon,
  convertTemperature,
  convertWindSpeed,
  convertPrecipitation,
} from "./weather.js";

/* ========================================
   2. FUNCTION - HOURLY FORECAST
======================================== */

export function renderHourlyForecast(
  selectedDay,
  hourly,
  hourlyTime,
  hourlyWeatherCodes,
  temperatureUnit,
) {
  const hourlyForecast = document.querySelector(".hourly-grid");

  const start = selectedDay * 24;
  const end = start + 24;

  const selectedTemperatures = hourly.slice(start, end);
  const selectedTimes = hourlyTime.slice(start, end);
  const selectedWeatherCodes = hourlyWeatherCodes.slice(start, end);

  const hourlyHtml = selectedTimes.map((time, index) => {
    const temp = selectedTemperatures[index];
    const convertedTemp = convertTemperature(temp, temperatureUnit);
    const code = selectedWeatherCodes[index];
    const icon = getWeatherIcon(code);

    const hour = new Date(time).toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });

    return `
      <div class="hour-option">
        <img src="${icon}" alt="Weather icon">
        <span>${hour}</span>
        <span>${Math.round(convertedTemp)}°</span>
      </div>
    `;
  });

  hourlyForecast.innerHTML = hourlyHtml.join("");
}

/* ========================================
   3. FUNCTION - DAILY FORECAST
======================================== */

export function renderDailyForecast(daily, temperatureUnit) {
  const dailyForecast = document.querySelector(".daily-grid");

  const dailyHtml = daily.time.map((day, index) => {
    const date = new Date(day);

    const maxTemp = daily.temperature_2m_max[index];
    const convertedMaxTemp = convertTemperature(maxTemp, temperatureUnit);

    const minTemp = daily.temperature_2m_min[index];
    const convertedMinTemp = convertTemperature(minTemp, temperatureUnit);

    const code = daily.weather_code[index];
    const icon = getWeatherIcon(code);

    const dayName = date.toLocaleDateString("en-US", {
      weekday: "short",
    });

    return `
      <div class="day-option" data-index="${index}">
        <p>${dayName}</p>
        <img src="${icon}" alt="Weather icon">
        <p>${Math.round(convertedMaxTemp)}°</p>
        <p>${Math.round(convertedMinTemp)}°</p>
      </div>
    `;
  });

  dailyForecast.innerHTML = dailyHtml.join("");

  const firstDay = dailyForecast.querySelector(".day-option");

  if (firstDay) {
    firstDay.classList.add("active");
  }
}

/* ========================================
   4. FUNCTION - CURRENT WEATHER
======================================== */

export function renderCurrentWeather(
  selectedCity,
  weatherData,
  temperatureUnit,
  windUnit,
  precipitationUnit,
) {
  const cityForecast = document.querySelector(".city-forecast");

  const temperature = weatherData.current.temperature_2m;
  const convertedCurrentTemperature = convertTemperature(
    temperature,
    temperatureUnit,
  );

  const feelsLike = weatherData.current.apparent_temperature;
  const convertedFeelsLike = convertTemperature(feelsLike, temperatureUnit);

  const humidity = weatherData.current.relative_humidity_2m;
  const wind = weatherData.current.wind_speed_10m;
  const convertedWind = convertWindSpeed(wind, windUnit);
  const precipitation = weatherData.current.precipitation;
  const convertedPrecipitation = convertPrecipitation(
    precipitation,
    precipitationUnit,
  );
  const code = weatherData.current.weather_code;
  const icon = getWeatherIcon(code);

  const date = new Date(weatherData.current.time);

  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  cityForecast.innerHTML = `
    <div class="city-info">
      <h2 class="city-name">
        ${selectedCity.name}, ${selectedCity.country}
      </h2>

      <p class="forecast-date">
        ${formattedDate}
      </p>
    </div>

    <div class="current-temperature">
      <img src="${icon}" alt="Weather icon">
      <span>${Math.round(convertedCurrentTemperature)}°</span>
    </div>
  `;

  document.getElementById("feels-like").textContent =
    `${Math.round(convertedFeelsLike)}°`;

  document.getElementById("humidity").textContent = `${humidity}%`;
  document.getElementById("wind").textContent =
    `${Math.round(convertedWind)} ${windUnit === "mph" ? "mph" : "km/h"}`;

  document.getElementById("precipitation").textContent =
    `${convertedPrecipitation.toFixed(2)} ${precipitationUnit}`;
}
