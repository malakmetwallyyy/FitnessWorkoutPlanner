import { useState, useEffect } from 'react'

// Syncs a piece of state with browser localStorage so it survives page reloads.
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      // localStorage may be unavailable in private mode; ignore silently
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}

export default useLocalStorage
