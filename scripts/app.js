// MODEL/DATA
const weather = {};

const apiKey = '21da1e6135372787111d84cdb752d862';
let forecastUrl = `api.openweathermap.org/data/2.5/forecast?appid=${apiKey}&units=metric`;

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

// RENDERING
function render() {
  cityTag.innerText = weather.city;
  tempTag.innerText = Math.round(weather.temp);
  descriptionTag.innerText = weather.description;
  weatherImage.src = weather.icon;
  feelTempSpan.innerText = weather.feelTemp;
  humiditySpan.innerText = weather.humidity;
  windspeedSpan.innerText = Math.round(weather.windspeed);
}

// EVENT LISTENERS
document.addEventListener('DOMContentLoaded', async () => {
  appContainer.classList.toggle('loading');
  const response = await fetchWeatherData(`nyeri`);
  await setWeather(response);

  setTimeout(() => {
    appContainer.classList.toggle('loading');
  }, 1000);
  console.log(weather);
  render();
});

searchButton.addEventListener('click', async () => {
  const city = cityInput.value.trim();
  appContainer.classList.toggle('error', false);
  appContainer.classList.toggle('loading');
  const response = await fetchWeatherData(city);
  await setWeather(response);

  setTimeout(() => {
    appContainer.classList.toggle('loading');
    cityInput.value = '';
  }, 1000);
  console.log(weather);
  render();
});

cityInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') searchButton.click();
});
