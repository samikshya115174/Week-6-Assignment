// Import the list of available cities and the default city ID.
import { CITIES, DEFAULT_CITY_ID } from '../data/cities.js'

// Import the useSettings hook to access and update application settings.
import { useSettings } from '../context/SettingsContext.jsx'

// Import the useWeather hook to fetch weather information.
import { useWeather } from '../hooks/useWeather.js'

// Import components used for selecting cities, changing units, and displaying weather.
import CitySelect from '../components/CitySelect.jsx'
import UnitToggle from '../components/UnitToggle.jsx'
import WeatherCard from '../components/WeatherCard.jsx'

// Home component that displays the main weather dashboard.
export default function Home() {
  // Get the selected temperature unit, city ID, and city update function.
  const { unit, cityId, setCityId } = useSettings()

  // Find the selected city or use the default city on the first visit.
  const city = CITIES.find((item) => item.id === cityId) ?? CITIES.find((item) => item.id === DEFAULT_CITY_ID)

  // Get weather status, weather data, error message, and retry function.
  const { status, data, error, retry } = useWeather(city)

  return (
    // Main section containing the weather dashboard.
    <section className="home">
      {/* Hidden heading that describes the page for accessibility. */}
      <h1 className="visually-hidden">Weather dashboard</h1>

      {/* Controls for selecting a city and changing temperature units. */}
      <div className="controls">
        {/* CitySelect allows users to choose a city. */}
        <CitySelect value={city.id} onChange={setCityId} />

        {/* UnitToggle allows users to switch temperature units. */}
        <UnitToggle />
      </div>

      {/* Announces weather updates to screen readers. */}
      <div aria-live="polite" aria-busy={status === 'loading'}>
        {/* Display a loading message while weather data is being fetched. */}
        {status === 'loading' && !data && <p className="notice">Loading weather for {city.name}…</p>}

        {/* Display an error message if weather data cannot be loaded. */}
        {status === 'error' && (
          <div className="notice notice--error" role="alert">
            <p>Could not load weather for {city.name}. {error}</p>

            {/* Retry button to fetch the weather information again. */}
            <button type="button" className="button" onClick={retry}>Try again</button>
          </div>
        )}

        {/* Display the weather card when the data is successfully loaded. */}
        {status === 'success' && <WeatherCard city={city} weather={data} unit={unit} />}
      </div>
    </section>
  )
}
