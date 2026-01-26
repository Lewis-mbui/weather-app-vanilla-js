# 🌤 Weather App (Vanilla JavaScript)

A sleek and responsive **Weather Application** built using **HTML, CSS, and Vanilla JavaScript**.
The app fetches real-time weather data and 5-day forecasts using the **OpenWeatherMap API**, with dynamic backgrounds and persistent storage for improved UX.

---

## 🚀 Preview

<p align="center">
  <img src="assets/screenshots/weather-screenshot.png" width="700" alt="Weather App Overview">
</p>

---

## ✨ Features

### 🔎 Search City Weather

Users can type a city name and click **Search** or press **Enter** to fetch weather data.
A loading spinner appears while fetching data, and errors are displayed gracefully.

#### Success:

<p align="center">
  <img src="assets/previews/search-success.gif" width="650" alt="Search Weather Feature">
</p>

#### Error:

<p align="center">
  <img src="assets/previews/search-error.gif" width="650" alt="Search Weather Feature">
</p>

```js
searchButton.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  if (city === "") return;
  fetchWeatherData(city); // fetches data and updates state
});
```

### 🌡 Current Weather Display

Displays essential weather information:

- Temperature (°C)
- Feels like temperature
- Humidity
- Wind speed
- Weather description and icon

The background dynamically changes depending on **day/night**.

<p align="center">
  <img src="assets/screenshots/search-night.png" width="650" alt="Current Weather Display">
</p>

```js
function render() {
  tempTag.innerText = Math.round(weather.temp);
  descriptionTag.innerText = weather.description;
  weatherImage.src = weather.icon;
  appContainer.style.background = `url(/assets/images/background-${isDay(weather.time) ? "day" : "night"}.png)`;
}
```

### 📅 5-Day Forecast

Displays daily forecasts with:

- Day of the week
- Weather icon
- Min & Max temperatures
- Most frequent description of the day

<p align="center">
  <img src="assets/screenshots/forecast.png" width="650" alt="Forecast Feature">
</p>

```js
function forecastHtml(forecast) {
  for (let key in forecast) {
    const dayOfWeek = getDayName(key);
    const dayForecast = forecast[key];
    const description = getDescription(dayForecast);
    const icon = getIcon(dayForecast);
    const tempRange = getTempRange(dayForecast);

    html += `
      <div class="forecast">
        <p class="day">${dayOfWeek}</p>
        <img src="/assets/icons/${icon}d.svg" alt="" class="forecast__image" />
        <p class="temp-range">${tempRange[0]}° - ${tempRange[1]}°</p>
        <p class="forecast__description">${description}</p>
      </div>
    `;
  }
}
```

### ⚠️ Error & Loading Handling

- **Error states:** Invalid city or network issues trigger friendly messages.
- **Loading state:** Spinner animation while fetching data.

<p align="center">
  <img src="assets/preview/loading-error.gif" width="650" alt="Loading & Error Handling">
</p>

```js
function displayError(message) {
  appContainer.classList.toggle("error", true);
  errorContainer.innerText = message;
}
```

---

## 🏗 How It Works — Architecture & State Management

This app follows a **single-source-of-truth / MVC-inspired pattern**:

- **Model (State):**
  - `weather` object holds all app data (current weather, forecast, city, date, time)
  - Stored in **localStorage** for persistence

    ```js
    const weather = {
      city: "Nyeri",
      temp: 22,
      feelTemp: 21,
      humidity: 68,
      windspeed: 7,
      description: "clear sky",
      icon: "/assets/icons/01d.svg",
      date: "Sunday, 26 January 2026",
      time: "03:15 PM",
      forecast: {...}
    }
    ```

- **View (Rendering):**
  - `render()` updates all DOM elements based on `weather`
  - Forecasts are rendered dynamically using `forecastHtml()`

- **Controller (Actions / Event Handlers):**
  - Handles user input, fetch requests, and updates state
  - Event listeners for **Search button**, **Enter key**, and `DOMContentLoaded`

- **Utilities (date.js):**
  - `formatLocalDateTime()` → formats timestamps to human-readable date & time
  - `isDay()` → checks whether the current time is day or night
  - `getDayName()` → returns the weekday for a given date string

- **Persistence:**
  - `localStorage` ensures last fetched weather is displayed on page reload

**Flow in practice:**

1. User enters a city name →
2. App fetches current weather & forecast →
3. `weather` object updated →
4. `render()` updates UI →
5. `localStorage` is synced →
6. Background & forecast reflect updated data

---

## 🛠️ Tech Stack

- **HTML5** – Semantic markup
- **CSS3** – Responsive layout, loading & error states
- **Vanilla JavaScript (ES6+):**
  - Fetch API for OpenWeatherMap
  - Single-source-of-truth state management
  - Event delegation & modular rendering
  - LocalStorage persistence

---

## 📁 Project Structure

```
weather-app/
│
├── index.html
├── css/
│   └── style.css
├── scripts/
│   ├── app.js
│   └── utils/
│       └── date.js
├── assets/
│
└── README.md
```

---

## ⚙️ Getting Started

1. Clone the repository

```bash
git clone https://github.com/Lewis-mbui/weather-app
```

2. Open `index.html` in your browser (No build tools required)

---

## 👤 Author

Github - [Lewis](https://github.com/Lewis-mbui)
