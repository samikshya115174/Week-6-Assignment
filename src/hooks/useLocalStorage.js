import { useEffect, useState } from 'react'

// Works like useState, but the value is read from and written to localStorage.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw === null ? initialValue : JSON.parse(raw)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be full or blocked (private mode). The app still works.
    }
  }, [key, value])

  return [value, setValue]
}
