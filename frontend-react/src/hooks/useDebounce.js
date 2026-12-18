import { useState, useEffect } from 'react'

// Delays updating a value until the user stops typing for a given delay.
// Used for live search inputs so we don't filter on every keystroke.
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}

export default useDebounce
