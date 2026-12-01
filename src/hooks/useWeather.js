import { useCallback, useEffect, useState } from 'react'
import { fetchCurrentWeather } from '../services/weatherApi.js'

// Fetches weather whenever the selected city changes (and once on mount).
// The effect depends only on `city` and `reloadKey`, which are stable values,
// so it cannot loop. AbortController cancels a stale request if the user
// picks another city before the first one finishes.
export function useWeather(city) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState((prev) => ({ ...prev, status: 'loading', error: null }))

    fetchCurrentWeather(city, controller.signal)
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ status: 'error', data: null, error: error.message })
      })

    return () => controller.abort()
  }, [city, reloadKey])

  const retry = useCallback(() => setReloadKey((key) => key + 1), [])

  return { ...state, retry }
}
