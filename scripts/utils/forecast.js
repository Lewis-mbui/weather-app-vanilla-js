// console.log('hello');
const forecasts = [
  {
    "dt": 1763218800,
    "main": {
        "temp": 23.23,
        "feels_like": 22.76,
        "temp_min": 23.23,
        "temp_max": 23.23,
        "pressure": 1011,
        "sea_level": 1011,
        "grnd_level": 837,
        "humidity": 44,
        "temp_kf": 0
    },
    "weather": [
        {
            "id": 803,
            "main": "Clouds",
            "description": "broken clouds",
            "icon": "04d"
        }
    ],
    "clouds": {
        "all": 51
    },
    "wind": {
        "speed": 6.25,
        "deg": 62,
        "gust": 8.28
    },
    "visibility": 10000,
    "pop": 0.03,
    "sys": {
        "pod": "d"
    },
    "dt_txt": "2025-11-15 15:00:00"
},
  {
  "dt": 1763326800,
  "main": {
      "temp": 16.53,
      "feels_like": 16.61,
      "temp_min": 16.53,
      "temp_max": 16.53,
      "pressure": 1017,
      "sea_level": 1017,
      "grnd_level": 838,
      "humidity": 91,
      "temp_kf": 0
  },
  "weather": [
      {
          "id": 500,
          "main": "Rain",
          "description": "light rain",
          "icon": "10n"
      }
  ],
  "clouds": {
      "all": 74
  },
  "wind": {
      "speed": 4.44,
      "deg": 55,
      "gust": 8.01
  },
  "visibility": 10000,
  "pop": 0.27,
  "rain": {
      "3h": 0.12
  },
  "sys": {
      "pod": "n"
  },
  "dt_txt": "2025-11-16 21:00:00"
},
{
  "dt": 1763337600,
  "main": {
      "temp": 15.51,
      "feels_like": 15.52,
      "temp_min": 15.51,
      "temp_max": 15.51,
      "pressure": 1016,
      "sea_level": 1016,
      "grnd_level": 836,
      "humidity": 92,
      "temp_kf": 0
  },
  "weather": [
      {
          "id": 803,
          "main": "Clouds",
          "description": "broken clouds",
          "icon": "04n"
      }
  ],
  "clouds": {
      "all": 65
  },
  "wind": {
      "speed": 3.72,
      "deg": 53,
      "gust": 7.69
  },
  "visibility": 10000,
  "pop": 0.07,
  "sys": {
      "pod": "n"
  },
  "dt_txt": "2025-11-17 00:00:00"
},
{
  "dt": 1763348400,
  "main": {
      "temp": 14.5,
      "feels_like": 14.41,
      "temp_min": 14.5,
      "temp_max": 14.5,
      "pressure": 1018,
      "sea_level": 1018,
      "grnd_level": 837,
      "humidity": 92,
      "temp_kf": 0
  },
  "weather": [
      {
          "id": 803,
          "main": "Clouds",
          "description": "broken clouds",
          "icon": "04n"
      }
  ],
  "clouds": {
      "all": 70
  },
  "wind": {
      "speed": 2.82,
      "deg": 35,
      "gust": 7.09
  },
  "visibility": 10000,
  "pop": 0,
  "sys": {
      "pod": "n"
  },
  "dt_txt": "2025-11-17 03:00:00"
},
{
  "dt": 1763359200,
  "main": {
      "temp": 20.04,
      "feels_like": 19.64,
      "temp_min": 20.04,
      "temp_max": 20.04,
      "pressure": 1018,
      "sea_level": 1018,
      "grnd_level": 841,
      "humidity": 59,
      "temp_kf": 0
  },
  "weather": [
      {
          "id": 803,
          "main": "Clouds",
          "description": "broken clouds",
          "icon": "04d"
      }
  ],
  "clouds": {
      "all": 52
  },
  "wind": {
      "speed": 4.44,
      "deg": 56,
      "gust": 5.95
  },
  "visibility": 10000,
  "pop": 0,
  "sys": {
      "pod": "d"
  },
  "dt_txt": "2025-11-17 06:00:00"
}];

const obj = {};

for (let forecast of forecasts) {
  const date = forecast.dt_txt.slice(0, 10);
  console.log(date);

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

console.log(obj);