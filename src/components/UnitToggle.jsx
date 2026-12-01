import { useSettings } from '../context/SettingsContext.jsx'

export default function UnitToggle() {
  const { unit, setUnit } = useSettings()

  return (
    <fieldset className="segmented">
      <legend>Temperature unit</legend>
      {['C', 'F'].map((option) => (
        <button
          key={option}
          type="button"
          className={unit === option ? 'segmented__option is-selected' : 'segmented__option'}
          aria-pressed={unit === option}
          onClick={() => setUnit(option)}
        >
          °{option}
        </button>
      ))}
    </fieldset>
  )
}
