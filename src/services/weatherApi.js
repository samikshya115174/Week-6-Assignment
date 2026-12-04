// Open-Meteo is a free third-party REST API used to retrieve weather information.
// No API key is required to access this service.
const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

// Async function to fetch current weather information for a selected city.
export async function fetchCurrentWeather(city, signal) {

  // Create URL parameters using the city's coordinates and required weather details.
  const params = new URLSearchParams({
    latitude: city.latitude,
    longitude: city.longitude,
    // Request temperature, humidity, weather code, and wind speed.
    current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
    // Automatically detect the city's local timezone.
    timezone: 'auto',
  })

  // Send a request to the Open-Meteo API with the provided abort signal.
  const response = await fetch(`${BASE_URL}?${params}`, { signal })

  // Check whether the API request was successful.
  if (!response.ok) {
    throw new Error(`Weather service responded with status ${response.status}.`)
  }

  // Convert the API response into JSON format.
  const json = await response.json()

  // Extract the current weather information from the response.
  const current = json.current

  // Check whether current weather data is available.
  if (!current) {
    throw new Error('Weather service returned no current data.')
  }

  // Return the required weather details in a simplified object.
  return {
    temperatureC: current.temperature_2m, // Current temperature in Celsius.
    humidity: current.relative_humidity_2m, // Current relative humidity percentage.
    weatherCode: current.weather_code, // Weather condition code.
    windSpeed: current.wind_speed_10m, // Current wind speed.
    observedAt: current.time, // Local time when the weather was observed.
  }
}
