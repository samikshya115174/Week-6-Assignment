// The API always returns Celsius. We convert here so switching units
// never needs a new network request.
export function convertTemperature(celsius, unit) {
  return unit === 'F' ? (celsius * 9) / 5 + 32 : celsius
}

export function formatTemperature(celsius, unit) {
  return `${Math.round(convertTemperature(celsius, unit))}°`
}
