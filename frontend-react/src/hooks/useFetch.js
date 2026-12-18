import { useState, useEffect, useCallback } from 'react'

// Wrapper around fetch() with loading/error states and abort support.
// Useful for reading data from an API inside a component.
function useFetch(url, options = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    const controller = new AbortController()

    try {
      const response = await fetch(url, { ...options, signal: controller.signal })

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`)
      }

      const result = await response.json()
      setData(result)
    } catch (err) {
      if (err.name === 'AbortError') return
      setError(err.message)
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [url, options])

  useEffect(() => {
    let cancelled = false

    fetchData().then(() => {
      if (!cancelled) {
        setLoading(false)
      }
    })

    return () => {
      cancelled = true
    }
  }, [fetchData])

  return { data, loading, error }
}

export default useFetch
