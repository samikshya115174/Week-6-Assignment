import { describeWeather } from '../utils/weatherCodes.js'
import { formatTemperature } from '../utils/temperature.js'

export default function WeatherCard({ city, weather, unit }) {
  const observed = new Date(weather.observedAt).toLocaleString([], {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  })

  return (
    <article className="weather" aria-label={`Current weather in ${city.name}`}>
      <p className="weather__place">{city.name}, {city.country}</p>
      <p className="weather__temp">{formatTemperature(weather.temperatureC, unit)}<span>{unit}</span></p>
      <p className="weather__conditions">{describeWeather(weather.weatherCode)}</p>

      <dl className="weather__stats">
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(weather.windSpeed)} km/h</dd>
        </div>
        <div>
          <dt>Local time</dt>
          <dd>{observed}</dd>
        </div>
      </dl>
    </article>
  )
}
