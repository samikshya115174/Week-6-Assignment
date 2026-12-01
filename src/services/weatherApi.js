// Open-Meteo: a free third-party REST API. No API key is required.
const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

export async function fetchCurrentWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    timezone: 'auto',
  })

  const response = await fetch(`${BASE_URL}?${params}`, { signal })
  if (!response.ok) {
    throw new Error(`Weather service responded with status ${response.status}.`)
  }

  const json = await response.json()
  const current = json.current
  if (!current) {
    throw new Error('Weather service returned no current data.')
  }

  return {
    temperatureC: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    weatherCode: current.weather_code,
    windSpeed: current.wind_speed_10m,
    observedAt: current.time,
  }
}
