export function formatLocalDateTime(dt, timezone) {
  // dt: UTC timestamp in seconds
  // timezone: offset in seconds from UTC
  const localTimestamp = (dt + timezone) * 1000; // convert to ms
  const localDate = new Date(localTimestamp);

  // Arrays for weekday and month names
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const months = ["January", "February", "March", "April", "May", "June", 
                  "July", "August", "September", "October", "November", "December"];

  // Extract date components
  const dayName = days[localDate.getUTCDay()];
  const day = String(localDate.getUTCDate()).padStart(2, "0");
  const month = months[localDate.getUTCMonth()];
  const year = localDate.getUTCFullYear();

  // Extract time components
  let hours = localDate.getUTCHours();
  const minutes = String(localDate.getUTCMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // convert to 12-hour format

  // Format strings
  const timeStr = `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
  const dateStr = `${dayName}, ${day} ${month} ${year}`;

  return { dateStr, timeStr, fullDateTime: `${dateStr} | ${timeStr}` };
}

export function isDay(timeStr) {
  const h = Number(timeStr[0] + timeStr[1]);
  const lower = timeStr.toLowerCase();
  
  if (lower.includes('p')) {
    return (h === 12 || h < 7)
  }
  
  if (lower.includes('a')) {
    return (h >= 6 && h < 12)
  }
}

/*
{
    "cod": "200",
    "message": 0,
    "cnt": 40,
    "list": [
        {
            "dt": 1763056800,
            "main": {
                "temp": 19.93,
                "feels_like": 19.65,
                "temp_min": 17.56,
                "temp_max": 19.93,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 838,
                "humidity": 64,
                "temp_kf": 2.37
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03n"
                }
            ],
            "clouds": {
                "all": 40
            },
            "wind": {
                "speed": 5.24,
                "deg": 63,
                "gust": 9.9
            },
            "visibility": 10000,
            "pop": 0.14,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-13 18:00:00"
        },
        {
            "dt": 1763067600,
            "main": {
                "temp": 18.66,
                "feels_like": 18.49,
                "temp_min": 16.13,
                "temp_max": 18.66,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 838,
                "humidity": 73,
                "temp_kf": 2.53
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
                "all": 55
            },
            "wind": {
                "speed": 4.54,
                "deg": 51,
                "gust": 9.06
            },
            "visibility": 10000,
            "pop": 0.31,
            "rain": {
                "3h": 0.12
            },
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-13 21:00:00"
        },
        {
            "dt": 1763078400,
            "main": {
                "temp": 16.8,
                "feels_like": 16.68,
                "temp_min": 15.23,
                "temp_max": 16.8,
                "pressure": 1016,
                "sea_level": 1016,
                "grnd_level": 836,
                "humidity": 82,
                "temp_kf": 1.57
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
                "all": 51
            },
            "wind": {
                "speed": 2.84,
                "deg": 35,
                "gust": 6.89
            },
            "visibility": 10000,
            "pop": 0.03,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-14 00:00:00"
        },
        {
            "dt": 1763089200,
            "main": {
                "temp": 14.44,
                "feels_like": 14.29,
                "temp_min": 14.44,
                "temp_max": 14.44,
                "pressure": 1018,
                "sea_level": 1018,
                "grnd_level": 837,
                "humidity": 90,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03n"
                }
            ],
            "clouds": {
                "all": 48
            },
            "wind": {
                "speed": 1.65,
                "deg": 42,
                "gust": 3.79
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-14 03:00:00"
        },
        {
            "dt": 1763100000,
            "main": {
                "temp": 20.23,
                "feels_like": 19.88,
                "temp_min": 20.23,
                "temp_max": 20.23,
                "pressure": 1018,
                "sea_level": 1018,
                "grnd_level": 840,
                "humidity": 60,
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
                "all": 61
            },
            "wind": {
                "speed": 3.94,
                "deg": 55,
                "gust": 6.31
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-14 06:00:00"
        },
        {
            "dt": 1763110800,
            "main": {
                "temp": 25.03,
                "feels_like": 24.66,
                "temp_min": 25.03,
                "temp_max": 25.03,
                "pressure": 1015,
                "sea_level": 1015,
                "grnd_level": 840,
                "humidity": 41,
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
                "all": 73
            },
            "wind": {
                "speed": 5.41,
                "deg": 65,
                "gust": 5.85
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-14 09:00:00"
        },
        {
            "dt": 1763121600,
            "main": {
                "temp": 26.67,
                "feels_like": 26.37,
                "temp_min": 26.67,
                "temp_max": 26.67,
                "pressure": 1011,
                "sea_level": 1011,
                "grnd_level": 838,
                "humidity": 34,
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
                "all": 63
            },
            "wind": {
                "speed": 5.98,
                "deg": 73,
                "gust": 5.33
            },
            "visibility": 10000,
            "pop": 0.03,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-14 12:00:00"
        },
        {
            "dt": 1763132400,
            "main": {
                "temp": 21.77,
                "feels_like": 21.46,
                "temp_min": 21.77,
                "temp_max": 21.77,
                "pressure": 1013,
                "sea_level": 1013,
                "grnd_level": 837,
                "humidity": 56,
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
                "all": 72
            },
            "wind": {
                "speed": 6.64,
                "deg": 70,
                "gust": 8.43
            },
            "visibility": 10000,
            "pop": 0.14,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-14 15:00:00"
        },
        {
            "dt": 1763143200,
            "main": {
                "temp": 17.74,
                "feels_like": 17.71,
                "temp_min": 17.74,
                "temp_max": 17.74,
                "pressure": 1016,
                "sea_level": 1016,
                "grnd_level": 838,
                "humidity": 82,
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
                "all": 82
            },
            "wind": {
                "speed": 5.55,
                "deg": 66,
                "gust": 10.05
            },
            "visibility": 10000,
            "pop": 0.4,
            "rain": {
                "3h": 0.69
            },
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-14 18:00:00"
        },
        {
            "dt": 1763154000,
            "main": {
                "temp": 16.29,
                "feels_like": 16.27,
                "temp_min": 16.29,
                "temp_max": 16.29,
                "pressure": 1016,
                "sea_level": 1016,
                "grnd_level": 837,
                "humidity": 88,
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
                "all": 89
            },
            "wind": {
                "speed": 4.73,
                "deg": 59,
                "gust": 10.04
            },
            "visibility": 10000,
            "pop": 0.25,
            "rain": {
                "3h": 0.23
            },
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-14 21:00:00"
        },
        {
            "dt": 1763164800,
            "main": {
                "temp": 15.47,
                "feels_like": 15.42,
                "temp_min": 15.47,
                "temp_max": 15.47,
                "pressure": 1015,
                "sea_level": 1015,
                "grnd_level": 836,
                "humidity": 90,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 804,
                    "main": "Clouds",
                    "description": "overcast clouds",
                    "icon": "04n"
                }
            ],
            "clouds": {
                "all": 91
            },
            "wind": {
                "speed": 3.28,
                "deg": 32,
                "gust": 7.95
            },
            "visibility": 10000,
            "pop": 0.13,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-15 00:00:00"
        },
        {
            "dt": 1763175600,
            "main": {
                "temp": 14.9,
                "feels_like": 14.87,
                "temp_min": 14.9,
                "temp_max": 14.9,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 837,
                "humidity": 93,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 804,
                    "main": "Clouds",
                    "description": "overcast clouds",
                    "icon": "04n"
                }
            ],
            "clouds": {
                "all": 97
            },
            "wind": {
                "speed": 2.66,
                "deg": 46,
                "gust": 6.36
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-15 03:00:00"
        },
        {
            "dt": 1763186400,
            "main": {
                "temp": 18.91,
                "feels_like": 18.74,
                "temp_min": 18.91,
                "temp_max": 18.91,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 839,
                "humidity": 72,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 804,
                    "main": "Clouds",
                    "description": "overcast clouds",
                    "icon": "04d"
                }
            ],
            "clouds": {
                "all": 95
            },
            "wind": {
                "speed": 4.91,
                "deg": 45,
                "gust": 6.7
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-15 06:00:00"
        },
        {
            "dt": 1763197200,
            "main": {
                "temp": 24.95,
                "feels_like": 24.65,
                "temp_min": 24.95,
                "temp_max": 24.95,
                "pressure": 1013,
                "sea_level": 1013,
                "grnd_level": 839,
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
                "all": 68
            },
            "wind": {
                "speed": 5.3,
                "deg": 66,
                "gust": 6.13
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-15 09:00:00"
        },
        {
            "dt": 1763208000,
            "main": {
                "temp": 26.68,
                "feels_like": 26.34,
                "temp_min": 26.68,
                "temp_max": 26.68,
                "pressure": 1009,
                "sea_level": 1009,
                "grnd_level": 837,
                "humidity": 33,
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
                "all": 56
            },
            "wind": {
                "speed": 6.02,
                "deg": 72,
                "gust": 5.92
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-15 12:00:00"
        },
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
            "dt": 1763229600,
            "main": {
                "temp": 18.98,
                "feels_like": 18.71,
                "temp_min": 18.98,
                "temp_max": 18.98,
                "pressure": 1015,
                "sea_level": 1015,
                "grnd_level": 838,
                "humidity": 68,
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
                "all": 67
            },
            "wind": {
                "speed": 5.63,
                "deg": 67,
                "gust": 9.81
            },
            "visibility": 10000,
            "pop": 0.03,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-15 18:00:00"
        },
        {
            "dt": 1763240400,
            "main": {
                "temp": 17.43,
                "feels_like": 17.29,
                "temp_min": 17.43,
                "temp_max": 17.43,
                "pressure": 1015,
                "sea_level": 1015,
                "grnd_level": 837,
                "humidity": 79,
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
                "all": 76
            },
            "wind": {
                "speed": 4.88,
                "deg": 63,
                "gust": 9.69
            },
            "visibility": 10000,
            "pop": 0.03,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-15 21:00:00"
        },
        {
            "dt": 1763251200,
            "main": {
                "temp": 16.22,
                "feels_like": 16.09,
                "temp_min": 16.22,
                "temp_max": 16.22,
                "pressure": 1015,
                "sea_level": 1015,
                "grnd_level": 836,
                "humidity": 84,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03n"
                }
            ],
            "clouds": {
                "all": 50
            },
            "wind": {
                "speed": 2.87,
                "deg": 43,
                "gust": 7.17
            },
            "visibility": 10000,
            "pop": 0.03,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-16 00:00:00"
        },
        {
            "dt": 1763262000,
            "main": {
                "temp": 15.28,
                "feels_like": 15.14,
                "temp_min": 15.28,
                "temp_max": 15.28,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 837,
                "humidity": 87,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 801,
                    "main": "Clouds",
                    "description": "few clouds",
                    "icon": "02n"
                }
            ],
            "clouds": {
                "all": 15
            },
            "wind": {
                "speed": 2.52,
                "deg": 59,
                "gust": 5.87
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-16 03:00:00"
        },
        {
            "dt": 1763272800,
            "main": {
                "temp": 20.02,
                "feels_like": 19.7,
                "temp_min": 20.02,
                "temp_max": 20.02,
                "pressure": 1018,
                "sea_level": 1018,
                "grnd_level": 840,
                "humidity": 62,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 801,
                    "main": "Clouds",
                    "description": "few clouds",
                    "icon": "02d"
                }
            ],
            "clouds": {
                "all": 21
            },
            "wind": {
                "speed": 4.62,
                "deg": 56,
                "gust": 6.24
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-16 06:00:00"
        },
        {
            "dt": 1763283600,
            "main": {
                "temp": 24.88,
                "feels_like": 24.47,
                "temp_min": 24.88,
                "temp_max": 24.88,
                "pressure": 1014,
                "sea_level": 1014,
                "grnd_level": 840,
                "humidity": 40,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03d"
                }
            ],
            "clouds": {
                "all": 37
            },
            "wind": {
                "speed": 5.17,
                "deg": 74,
                "gust": 4.58
            },
            "visibility": 10000,
            "pop": 0.11,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-16 09:00:00"
        },
        {
            "dt": 1763294400,
            "main": {
                "temp": 25.49,
                "feels_like": 25.11,
                "temp_min": 25.49,
                "temp_max": 25.49,
                "pressure": 1012,
                "sea_level": 1012,
                "grnd_level": 838,
                "humidity": 39,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03d"
                }
            ],
            "clouds": {
                "all": 50
            },
            "wind": {
                "speed": 5.55,
                "deg": 90,
                "gust": 4.63
            },
            "visibility": 10000,
            "pop": 0.11,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-16 12:00:00"
        },
        {
            "dt": 1763305200,
            "main": {
                "temp": 21.7,
                "feels_like": 21.36,
                "temp_min": 21.7,
                "temp_max": 21.7,
                "pressure": 1013,
                "sea_level": 1013,
                "grnd_level": 837,
                "humidity": 55,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 804,
                    "main": "Clouds",
                    "description": "overcast clouds",
                    "icon": "04d"
                }
            ],
            "clouds": {
                "all": 94
            },
            "wind": {
                "speed": 5.63,
                "deg": 70,
                "gust": 7.43
            },
            "visibility": 10000,
            "pop": 0.19,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-16 15:00:00"
        },
        {
            "dt": 1763316000,
            "main": {
                "temp": 18.03,
                "feels_like": 17.9,
                "temp_min": 18.03,
                "temp_max": 18.03,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 838,
                "humidity": 77,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 804,
                    "main": "Clouds",
                    "description": "overcast clouds",
                    "icon": "04n"
                }
            ],
            "clouds": {
                "all": 94
            },
            "wind": {
                "speed": 5.1,
                "deg": 69,
                "gust": 9.23
            },
            "visibility": 10000,
            "pop": 0.19,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-16 18:00:00"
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
        },
        {
            "dt": 1763370000,
            "main": {
                "temp": 25.06,
                "feels_like": 24.59,
                "temp_min": 25.06,
                "temp_max": 25.06,
                "pressure": 1015,
                "sea_level": 1015,
                "grnd_level": 841,
                "humidity": 37,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 801,
                    "main": "Clouds",
                    "description": "few clouds",
                    "icon": "02d"
                }
            ],
            "clouds": {
                "all": 12
            },
            "wind": {
                "speed": 4.73,
                "deg": 66,
                "gust": 5.15
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-17 09:00:00"
        },
        {
            "dt": 1763380800,
            "main": {
                "temp": 25.25,
                "feels_like": 24.77,
                "temp_min": 25.25,
                "temp_max": 25.25,
                "pressure": 1012,
                "sea_level": 1012,
                "grnd_level": 838,
                "humidity": 36,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 801,
                    "main": "Clouds",
                    "description": "few clouds",
                    "icon": "02d"
                }
            ],
            "clouds": {
                "all": 24
            },
            "wind": {
                "speed": 5.59,
                "deg": 83,
                "gust": 5.25
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-17 12:00:00"
        },
        {
            "dt": 1763391600,
            "main": {
                "temp": 21.52,
                "feels_like": 21.14,
                "temp_min": 21.52,
                "temp_max": 21.52,
                "pressure": 1014,
                "sea_level": 1014,
                "grnd_level": 838,
                "humidity": 54,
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
                "all": 65
            },
            "wind": {
                "speed": 5.92,
                "deg": 74,
                "gust": 8.09
            },
            "visibility": 10000,
            "pop": 0.07,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-17 15:00:00"
        },
        {
            "dt": 1763402400,
            "main": {
                "temp": 17.74,
                "feels_like": 17.61,
                "temp_min": 17.74,
                "temp_max": 17.74,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 839,
                "humidity": 78,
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
                "all": 59
            },
            "wind": {
                "speed": 4.97,
                "deg": 53,
                "gust": 8.76
            },
            "visibility": 10000,
            "pop": 0.33,
            "rain": {
                "3h": 0.11
            },
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-17 18:00:00"
        },
        {
            "dt": 1763413200,
            "main": {
                "temp": 16.29,
                "feels_like": 16.27,
                "temp_min": 16.29,
                "temp_max": 16.29,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 838,
                "humidity": 88,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03n"
                }
            ],
            "clouds": {
                "all": 34
            },
            "wind": {
                "speed": 4.32,
                "deg": 48,
                "gust": 9.28
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-17 21:00:00"
        },
        {
            "dt": 1763424000,
            "main": {
                "temp": 15.51,
                "feels_like": 15.39,
                "temp_min": 15.51,
                "temp_max": 15.51,
                "pressure": 1016,
                "sea_level": 1016,
                "grnd_level": 836,
                "humidity": 87,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 801,
                    "main": "Clouds",
                    "description": "few clouds",
                    "icon": "02n"
                }
            ],
            "clouds": {
                "all": 22
            },
            "wind": {
                "speed": 3.08,
                "deg": 30,
                "gust": 7.72
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-18 00:00:00"
        },
        {
            "dt": 1763434800,
            "main": {
                "temp": 14.63,
                "feels_like": 14.34,
                "temp_min": 14.63,
                "temp_max": 14.63,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 837,
                "humidity": 84,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 801,
                    "main": "Clouds",
                    "description": "few clouds",
                    "icon": "02n"
                }
            ],
            "clouds": {
                "all": 12
            },
            "wind": {
                "speed": 2.26,
                "deg": 24,
                "gust": 6.42
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "n"
            },
            "dt_txt": "2025-11-18 03:00:00"
        },
        {
            "dt": 1763445600,
            "main": {
                "temp": 20.48,
                "feels_like": 20.12,
                "temp_min": 20.48,
                "temp_max": 20.48,
                "pressure": 1017,
                "sea_level": 1017,
                "grnd_level": 840,
                "humidity": 59,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03d"
                }
            ],
            "clouds": {
                "all": 29
            },
            "wind": {
                "speed": 3.98,
                "deg": 53,
                "gust": 5.66
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-18 06:00:00"
        },
        {
            "dt": 1763456400,
            "main": {
                "temp": 25.99,
                "feels_like": 25.99,
                "temp_min": 25.99,
                "temp_max": 25.99,
                "pressure": 1014,
                "sea_level": 1014,
                "grnd_level": 840,
                "humidity": 32,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03d"
                }
            ],
            "clouds": {
                "all": 25
            },
            "wind": {
                "speed": 4.77,
                "deg": 66,
                "gust": 5.22
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-18 09:00:00"
        },
        {
            "dt": 1763467200,
            "main": {
                "temp": 27.2,
                "feels_like": 26.51,
                "temp_min": 27.2,
                "temp_max": 27.2,
                "pressure": 1011,
                "sea_level": 1011,
                "grnd_level": 838,
                "humidity": 29,
                "temp_kf": 0
            },
            "weather": [
                {
                    "id": 802,
                    "main": "Clouds",
                    "description": "scattered clouds",
                    "icon": "03d"
                }
            ],
            "clouds": {
                "all": 37
            },
            "wind": {
                "speed": 5.35,
                "deg": 73,
                "gust": 5.05
            },
            "visibility": 10000,
            "pop": 0,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-18 12:00:00"
        },
        {
            "dt": 1763478000,
            "main": {
                "temp": 23.71,
                "feels_like": 23.15,
                "temp_min": 23.71,
                "temp_max": 23.71,
                "pressure": 1012,
                "sea_level": 1012,
                "grnd_level": 837,
                "humidity": 39,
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
                "all": 70
            },
            "wind": {
                "speed": 5.54,
                "deg": 70,
                "gust": 7.72
            },
            "visibility": 10000,
            "pop": 0.07,
            "sys": {
                "pod": "d"
            },
            "dt_txt": "2025-11-18 15:00:00"
        }
    ],
    "city": {
        "id": 184745,
        "name": "Nairobi",
        "coord": {
            "lat": -1.2833,
            "lon": 36.8167
        },
        "country": "KE",
        "population": 2750547,
        "timezone": 10800,
        "sunrise": 1763003516,
        "sunset": 1763047335
    }
}
*/