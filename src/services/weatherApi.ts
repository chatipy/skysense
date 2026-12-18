import { HourlyForecast, DailyForecast, WeatherData } from '../types';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchWeather(lat: number, lon: number) {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation_probability,uv_index,weather_code,is_day',
    hourly: 'temperature_2m,precipitation_probability,weather_code,is_day',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,uv_index_max',
    timezone: 'auto',
  });

  const response = await fetch(`${BASE_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }

  const data = await response.json();

  const current: WeatherData = {
    time: data.current.time,
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    precipitationProbability: data.current.precipitation_probability || 0,
    uvIndex: data.current.uv_index,
    weatherCode: data.current.weather_code,
  };

  const isDay = data.current.is_day === 1;

  const hourly: HourlyForecast[] = data.hourly.time.map((time: string, idx: number) => {
    return {
      time,
      temperature: data.hourly.temperature_2m[idx],
      precipitationProbability: data.hourly.precipitation_probability[idx] || 0,
      weatherCode: data.hourly.weather_code[idx],
      isDay: data.hourly.is_day ? data.hourly.is_day[idx] === 1 : true
    };
  });

  const daily: DailyForecast[] = data.daily.time.map((date: string, index: number) => ({
    date,
    maxTemp: data.daily.temperature_2m_max[index],
    minTemp: data.daily.temperature_2m_min[index],
    precipitationSum: data.daily.precipitation_sum[index],
    weatherCode: data.daily.weather_code[index],
    uvIndexMax: data.daily.uv_index_max[index],
  }));

  return { current, hourly, daily, isDay };
}

export async function searchCity(query: string) {
  const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
  if (!response.ok) {
    throw new Error('Failed to fetch city');
  }
  const data = await response.json();
  return data.results || [];
}
