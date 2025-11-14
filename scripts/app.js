import { formatLocalDateTime, isDay, getDayName } from "./utils/date.js";

// MODEL/DATA
const weather = loadWeather() || {};
const apiKey = '21da1e6135372787111d84cdb752d862';


// DOM
const appContainer = document.querySelector('.js-container');
const cityInput = document.querySelector('.js-city-input');
const searchButton = document.querySelector('.js-search');
const cityTag = document.querySelector('.js-city');
const dateTag = document.querySelector('.js-date');
const timeTag = document.querySelector('.js-time');
const tempTag = document.querySelector('.js-temp-value');
const descriptionTag = document.querySelector('.js-description');
const weatherImage = document.querySelector('.js-weather-icon');
const feelTempSpan = document.querySelector('.js-feel-temp');
const humiditySpan = document.querySelector('.js-humidity');
const windspeedSpan = document.querySelector('.js-windspeed');
const forecastsContainer = document.querySelector('.js-forecasts');
const errorContainer = document.querySelector('.js-error-container');

// HELPER FUNCTIONS
function saveWeather() {
  localStorage.setItem('weather', JSON.stringify(weather));
}

function loadWeather() {
  return JSON.parse(localStorage.getItem('weather'));
}

async function fetchWeatherData(cityName) {
  let weatherUrl = `https://api.openweathermap.org/data/2.5/weather?appid=${apiKey}&units=metric`;
  weatherUrl += `&q=${cityName}`;
  try {
    const response = await fetch(weatherUrl);

    if (!response.ok) {
      if (response.status >= 400 && response.status < 500)
        throw new Error('user error');
      if (response.status >= 500)
        throw new Error('network error');
      throw new Error('unexpected');
    } else return response;
  } catch (error) {
    if (error.message === 'network error') {
      displayError("Server error: try again later.")
    } else if (error.message === 'user error') {
      displayError("Client error: please check your input or API key.")
    } else displayError('Unexpected error: try again later');
  }
}

async function setWeather(response) {
  const parsed = await response.json();
  weather.description = parsed.weather[0].description;
  weather.icon = `/assets/icons/${parsed.weather[0].icon}.svg`;
  weather.temp = parsed.main.temp;
  weather.feelTemp = parsed.main['feels_like'];
  weather.humidity = parsed.main.humidity;
  weather.windspeed = parsed.wind.speed;
  weather.city = parsed.name;
  weather.date = formatLocalDateTime(parsed.dt, parsed.timezone).dateStr;
  weather.time = formatLocalDateTime(parsed.dt, parsed.timezone).timeStr;
  saveWeather();
}

async function fetchForecast(city) {
  let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?appid=${apiKey}&units=metric`;
  forecastUrl += `&q=${city}`;

  const response = await fetch(forecastUrl);
  const parsed = await response.json();
  const forecasts = parsed.list;
  const obj = {};

  // Every date is a key in obj whose value is an array
  // containing forecast object for every 3hrs
  for (let forecast of forecasts) {
    const date = forecast.dt_txt.slice(0, 10);
    // console.log(date);

    if (!obj[date]) {
      obj[date] = [{
        dt: forecast.dt_txt,
        minTemp: forecast.main.temp_min,
        maxTemp: forecast.main.temp_max,
        description: forecast.weather[0].description,
        icon: `/assets/icons/${forecast.weather[0].icon}.svg`
      }];
    } else {
      obj[date].push({
        dt: forecast.dt_txt,
        minTemp: forecast.main.temp_min,
        maxTemp: forecast.main.temp_max,
        description: forecast.weather[0].description,
        icon: `/assets/icons/${forecast.weather[0].icon}.svg`
      });
    }
  }
// set forecast property on weather object
  weather.forecast = obj;
  saveWeather();
}

function displayError(message) {
  setTimeout(() => {
    appContainer.classList.toggle('loading', false);
    appContainer.classList.toggle('error');
    cityInput.focus();
    cityInput.setSelectionRange(cityInput.value.length, cityInput.value.length);
    errorContainer.innerText = message;
  }, 1000);
}

function forecastHtml(forecast) {
  let html = '';
  for (let key in forecast) {
    const dayOfWeek = getDayName(key);
    console.log(dayOfWeek);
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
    `
  }

  return html;
}

function getDescription(dayForecast) {
  const freq = {};
  let freqDescription;
  let max = 0;

  for (let forecast of dayForecast) {
    const {description} = forecast;
    freq[description] = (freq[description] || 0) + 1;
  }

  for (let key in freq) {
    // if all descriptions have same frequency
    // we will get the latest one
    if (freq[key] >= max) {
      max = freq[key];
      freqDescription = key;
    }
  }

  console.log(freq, freqDescription);
  return freqDescription;
}

function getIcon(dayForecast) {
  const freq = {};
  let freqIcon;
  let max = 0;

  for (let forecast of dayForecast) {
    const iconNum = forecast.icon.slice(14, 16);
    freq[iconNum] = (freq[iconNum]|| 0) + 1;
  }

  for (let key in freq) {
    // if all icons have same frequency
    // we will get the latest one
    if (freq[key] >= max) {
      max = freq[key];
      freqIcon = key;
    }
  }

  // console.log(freq, freqIcon);
  return freqIcon;
}

function getTempRange(dayForecast) {
  let minTemp = dayForecast[0].minTemp;
  let maxTemp = dayForecast[0].maxTemp;

  for (let forecast of dayForecast) {
    if (forecast.minTemp < minTemp) minTemp = forecast.minTemp;
    if (forecast.maxTemp > maxTemp) maxTemp = forecast.maxTemp;
  }

  return [Math.round(minTemp), Math.round(maxTemp)];
}

// RENDERING
function render() {
  const timeOfDay = isDay(weather.time) ? 'day' : 'night';

  cityTag.innerText = weather.city;
  tempTag.innerText = Math.round(weather.temp);
  descriptionTag.innerText = weather.description;
  weatherImage.src = weather.icon;
  feelTempSpan.innerText = weather.feelTemp;
  humiditySpan.innerText = weather.humidity;
  windspeedSpan.innerText = Math.round(weather.windspeed);
  dateTag.innerText = weather.date;
  timeTag.innerText = weather.time;
  appContainer.style.background = `url(/assets/images/background-${timeOfDay}.png)`;
  console.log(weather.forecast);
  forecastsContainer.innerHTML = forecastHtml(weather.forecast);
}

// EVENT LISTENERS
document.addEventListener('DOMContentLoaded', async () => {
  appContainer.classList.toggle('loading');
  const response = await fetchWeatherData(weather.city || 'Nyeri');
  await setWeather(response);
  await fetchForecast(weather.city || 'Nyeri');
  console.log(weather);

  setTimeout(() => {
    appContainer.classList.toggle('loading');
    render();
    cityInput.value = '';
    // console.log(weather);
  }, 1000);
});

searchButton.addEventListener('click', async () => {
  const city = cityInput.value.trim();
  if (city === '') return;
  appContainer.classList.toggle('error', false);
  appContainer.style.background = 'royalblue';
  appContainer.classList.toggle('loading');
  const response = await fetchWeatherData(city);
  await setWeather(response);
  await fetchForecast(city);
  // forecastHtml(weather.forecast);

  setTimeout(() => {
    appContainer.classList.toggle('loading');
    cityInput.value = '';
    render();
    // console.log(weather);
  }, 1000);
});

cityInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') searchButton.click();
});