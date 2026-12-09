/* ========================================
   1. IMPORTS
======================================== */

import { searchCities, getWeather } from "./api.js";

import {
  renderHourlyForecast,
  renderDailyForecast,
  renderCurrentWeather,
} from "./ui.js";

/* ========================================
   2. GLOBAL VARIABLES & HTML ELEMENTS
======================================== */

const input = document.getElementById("city");
const citySearch = document.querySelector(".city-search");
const dailyForecast = document.querySelector(".daily-forecast");
const searchForm = document.querySelector(".search-form");

const hourlyDayButton = document.querySelector(".hourly-day-button");
const hourlyDayDropdown = document.querySelector(".hourly-day-dropdown");
const selectedDayLabel = document.querySelector(".selected-day");

let results = [];
let selectedDay = 0;

let selectedCity = null;
let weatherData = null;
let pendingCity = null;

let daily = null;
let hourly = [];
let hourlyTime = [];
let hourlyWeatherCodes = [];

let temperatureUnit = "celsius";
let windUnit = "kmh";
let precipitationUnit = "mm";

/* ========================================
   3. SEARCH INPUT - FOCUS EVENT
======================================== */

input.addEventListener("focus", () => {
  input.value = "";
});

/* ========================================
   4. CITY SEARCH - INPUT EVENT LISTENER
======================================== */

input.addEventListener("input", async () => {
  const city = input.value;

  if (city.length < 2) {
    citySearch.innerHTML = "";
    results = [];
    return;
  }

  const searchIcon = document.querySelector(".search-icon");
  searchIcon.classList.add("is-searching");

  await new Promise((resolve) => setTimeout(resolve, 2000));

  try {
    results = await searchCities(city);

    if (results.length === 0) {
      citySearch.innerHTML = "No cities found";
      return;
    }

    const html = results.map((city, index) => {
      return `
        <div class="city-option" data-index="${index}">
          ${city.name}, ${city.country}
        </div>
      `;
    });

    citySearch.innerHTML = html.join("");
  } catch (error) {
    citySearch.innerHTML = "Something went wrong. Please try again.";
    results = [];
    console.error(error);
  } finally {
    searchIcon.classList.remove("is-searching");
  }
});

/* ========================================
   5. CITY SELECTION - CLICK EVENT LISTENER
======================================== */

citySearch.addEventListener("click", (event) => {
  const cityOption = event.target.closest(".city-option");

  if (!cityOption) return;

  const index = Number(cityOption.dataset.index);
  pendingCity = results[index];

  if (!pendingCity) return;

  input.value = `${pendingCity.name}, ${pendingCity.country}`;

  citySearch.innerHTML = "";
});

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!pendingCity) return;

  selectedDay = 0;

  const loadingIcon = document.querySelector(".loading-icon");
  loadingIcon.classList.add("is-loading");

  const lat = pendingCity.latitude;
  const lon = pendingCity.longitude;

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  try {
    weatherData = await getWeather(lat, lon);

    selectedCity = pendingCity;

    await delay(2000);

    daily = weatherData.daily;

    hourly = weatherData.hourly.temperature_2m;
    hourlyTime = weatherData.hourly.time;
    hourlyWeatherCodes = weatherData.hourly.weather_code;

    // Populate the custom hourly dropdown

    const options = daily.time.map((day, index) => {
      const date = new Date(day);

      const dayName = date.toLocaleDateString("en-US", {
        weekday: "long",
      });

      return `
        <button type="button" data-index="${index}">
          ${dayName}
        </button>
      `;
    });

    hourlyDayDropdown.innerHTML = options.join("");

    renderCurrentWeather(
      selectedCity,
      weatherData,
      temperatureUnit,
      windUnit,
      precipitationUnit,
    );

    input.value = `${selectedCity.name}, ${selectedCity.country}`;

    renderDailyForecast(daily, temperatureUnit);

    updateSelectedDay(0);

    closeHourlyDropdown();
  } catch (error) {
    console.error("Could not load weather:", error);
  } finally {
    loadingIcon.classList.remove("is-loading");
  }
});

/* ========================================
   6. DAY SELECTION - CLICK EVENT LISTENER
======================================== */

dailyForecast.addEventListener("click", (event) => {
  const day = event.target.closest(".day-option[data-index]");

  if (!day || !daily) return;

  updateSelectedDay(Number(day.dataset.index));
});

/* ========================================
   7. CUSTOM HOURLY DROPDOWN
======================================== */

// Open and close dropdown

hourlyDayButton.addEventListener("click", () => {
  if (!daily) return;

  hourlyDayDropdown.hidden = !hourlyDayDropdown.hidden;

  hourlyDayButton.setAttribute(
    "aria-expanded",
    String(!hourlyDayDropdown.hidden),
  );
});

// Select a day from dropdown

hourlyDayDropdown.addEventListener("click", (event) => {
  const dayButton = event.target.closest("button[data-index]");

  if (!dayButton) return;

  updateSelectedDay(Number(dayButton.dataset.index));

  closeHourlyDropdown();
});

// Close dropdown

function closeHourlyDropdown() {
  hourlyDayDropdown.hidden = true;
  hourlyDayButton.setAttribute("aria-expanded", "false");
}

// Close dropdown when clicking outside

document.addEventListener("click", (event) => {
  if (!event.target.closest(".hourly-day-container")) {
    closeHourlyDropdown();
  }
});

// Close dropdown with Escape

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !hourlyDayDropdown.hidden) {
    closeHourlyDropdown();
    hourlyDayButton.focus();
  }
});

// Update selected day everywhere

function updateSelectedDay(index) {
  if (!daily || !daily.time[index]) return;

  selectedDay = index;

  const date = new Date(daily.time[selectedDay]);

  selectedDayLabel.textContent = date.toLocaleDateString("en-US", {
    weekday: "long",
  });

  // Update active daily forecast card

  document.querySelectorAll(".day-option").forEach((day) => {
    day.classList.toggle("active", Number(day.dataset.index) === selectedDay);
  });

  // Update active dropdown option

  hourlyDayDropdown.querySelectorAll("button").forEach((button) => {
    button.classList.toggle(
      "active",
      Number(button.dataset.index) === selectedDay,
    );
  });

  // Update hourly forecast

  renderHourlyForecast(
    selectedDay,
    hourly,
    hourlyTime,
    hourlyWeatherCodes,
    temperatureUnit,
  );
}

/* ========================================
   8. UNITS DROPDOWN - CLICK EVENT
======================================== */

const unitsButton = document.querySelector(".units-button");
const unitsDropdown = document.querySelector(".units-dropdown");

unitsButton.addEventListener("click", () => {
  unitsDropdown.hidden = !unitsDropdown.hidden;
});

unitsDropdown.addEventListener("click", (event) => {
  const temperatureButton = event.target.closest("[data-unit]");
  const windSpeedButton = event.target.closest("[data-wind-unit]");
  const precipitationButton = event.target.closest("[data-precip-unit]");

  // Temperature

  if (temperatureButton) {
    temperatureUnit = temperatureButton.dataset.unit;

    unitsDropdown.querySelectorAll("[data-unit]").forEach((button) => {
      button.classList.remove("active");
    });

    temperatureButton.classList.add("active");
  }

  // Wind speed

  if (windSpeedButton) {
    windUnit = windSpeedButton.dataset.windUnit;

    unitsDropdown.querySelectorAll("[data-wind-unit]").forEach((button) => {
      button.classList.remove("active");
    });

    windSpeedButton.classList.add("active");
  }

  // Precipitation

  if (precipitationButton) {
    precipitationUnit = precipitationButton.dataset.precipUnit;

    unitsDropdown.querySelectorAll("[data-precip-unit]").forEach((button) => {
      button.classList.remove("active");
    });

    precipitationButton.classList.add("active");
  }

  // Update daily and hourly forecast

  if (daily) {
    renderDailyForecast(daily, temperatureUnit);

    updateSelectedDay(selectedDay);
  }

  // Update current weather

  if (selectedCity && weatherData) {
    renderCurrentWeather(
      selectedCity,
      weatherData,
      temperatureUnit,
      windUnit,
      precipitationUnit,
    );
  }
});
