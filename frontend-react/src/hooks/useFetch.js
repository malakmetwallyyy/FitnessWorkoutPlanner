import { useState, useEffect, useCallback } from 'react'

// Wrapper around fetch() with loading/error states and abort support.
// Useful for reading data from an API inside a component.
function useFetch(url, options = {}) {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState({ key: null, data: null, error: null })

  const optionsKey = JSON.stringify(options)
  const requestKey = `${url}|${optionsKey}|${reloadKey}`

  const refetch = useCallback(() => {
    setReloadKey((current) => current + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(url, {
          ...JSON.parse(optionsKey),
          signal: controller.signal
        })

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`)
        }

        const result = await response.json()
        setState({ key: requestKey, data: result, error: null })
      } catch (err) {
        if (err.name === 'AbortError') return
        setState({ key: requestKey, data: null, error: err.message })
      }
    }

    load()

    return () => controller.abort()
  }, [url, optionsKey, requestKey])

  // loading is true until the state matches the current request
  const loading = state.key !== requestKey

  return {
    data: loading ? null : state.data,
    loading,
    error: loading ? null : state.error,
    refetch
  }
}

export default useFetch
