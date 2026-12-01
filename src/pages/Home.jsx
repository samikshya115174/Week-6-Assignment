import { CITIES, DEFAULT_CITY_ID } from '../data/cities.js'
import { useSettings } from '../context/SettingsContext.jsx'
import { useWeather } from '../hooks/useWeather.js'
import CitySelect from '../components/CitySelect.jsx'
import UnitToggle from '../components/UnitToggle.jsx'
import WeatherCard from '../components/WeatherCard.jsx'

export default function Home() {
  const { unit, cityId, setCityId } = useSettings()

  // Fall back to the default city on the very first visit (nothing saved yet).
  const city = CITIES.find((item) => item.id === cityId) ?? CITIES.find((item) => item.id === DEFAULT_CITY_ID)
  const { status, data, error, retry } = useWeather(city)

  return (
    <section id="home" className="section">
      <h2>Weather</h2>

      <div className="controls">
        <CitySelect value={city.id} onChange={setCityId} />
        <UnitToggle />
      </div>

      <div aria-live="polite" aria-busy={status === 'loading'}>
        {status === 'loading' && !data && <p className="notice">Loading weather for {city.name}…</p>}

        {status === 'error' && (
          <div className="notice notice--error" role="alert">
            <p>Could not load weather for {city.name}. {error}</p>
            <button type="button" className="button" onClick={retry}>Try again</button>
          </div>
        )}

        {status === 'success' && <WeatherCard city={city} weather={data} unit={unit} />}
      </div>
    </section>
  )
}
