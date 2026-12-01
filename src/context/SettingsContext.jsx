import { createContext, useContext, useEffect, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage('skycast-unit', 'C')
  const [theme, setTheme] = useLocalStorage('skycast-theme', 'light')
  const [cityId, setCityId] = useLocalStorage('skycast-city', null)

  // Keep the <html> element in sync with the theme so CSS variables switch.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const value = useMemo(
    () => ({ unit, setUnit, theme, setTheme, cityId, setCityId }),
    [unit, setUnit, theme, setTheme, cityId, setCityId],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings must be used inside SettingsProvider')
  return context
}
