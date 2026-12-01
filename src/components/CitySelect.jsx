import { CITIES } from '../data/cities.js'

// Controlled <select>: the parent owns the value.
export default function CitySelect({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="city-select">City</label>
      <select id="city-select" value={value} onChange={(event) => onChange(event.target.value)}>
        {CITIES.map((city) => (
          <option key={city.id} value={city.id}>
            {city.name}, {city.country}
          </option>
        ))}
      </select>
    </div>
  )
}
