// MODEL/DATA
const weather = {};

const apiKey = '21da1e6135372787111d84cdb752d862';
let weatherUrl = `https://api.openweathermap.org/data/2.5/weather?appid=${apiKey}&units=metric`;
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
  weatherUrl += `&q=${cityName}`
  return await fetch(weatherUrl)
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
  try {
    appContainer.classList.toggle('loading');
    const response = await fetchWeatherData(`nyeri`);

    if (!response.ok) {
      if (response.status >= 400 && response.status < 500)
        throw new Error('user error');
      if (response.status >= 500)
        throw new Error('network error');
      throw new Error('unexpected');
    }

    await setWeather(response);
    setTimeout(() => {
      appContainer.classList.toggle('loading');
    }, 1000);
    console.log(weather);
    render();

  } catch(error) {
    if (error.message === 'network error') {
      displayError("Server error: try again later.")
    } else if (error.message === 'user error') {
      displayError("Client error: please check your input or API key.")
    } else displayError('Unexpected error: try again later');
  }
});
