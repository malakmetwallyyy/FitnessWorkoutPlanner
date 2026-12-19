import { describe, it, expect, afterEach, vi } from 'vitest'
import { renderHook, waitFor, act } from '@testing-library/react'

import useFetch from '../src/hooks/useFetch'

describe('useFetch hook', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('loads JSON data and clears the loading state', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ id: 1, name: 'Barbell Bench Press' })
    })
    vi.stubGlobal('fetch', fetchMock)

    const { result } = renderHook(() =>
      useFetch('http://localhost:3001/exercises/1')
    )

    expect(result.current.loading).toBe(true)

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toEqual({
      id: 1,
      name: 'Barbell Bench Press'
    })
    expect(result.current.error).toBeNull()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('exposes an error message when the response is not ok', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ message: 'Server error' })
    })
    vi.stubGlobal('fetch', fetchMock)

    const { result } = renderHook(() =>
      useFetch('http://localhost:3001/exercises')
    )

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.data).toBeNull()
    expect(result.current.error).toBe('Request failed (500)')
  })

  it('refetches the data when refetch() is called', async () => {
    let callCount = 0
    const fetchMock = vi.fn().mockImplementation(async () => {
      callCount += 1
      return {
        ok: true,
        status: 200,
        json: async () => ({ count: callCount })
      }
    })
    vi.stubGlobal('fetch', fetchMock)

    const { result } = renderHook(() =>
      useFetch('http://localhost:3001/workouts')
    )

    await waitFor(() => expect(result.current.data).toEqual({ count: 1 }))

    act(() => {
      result.current.refetch()
    })

    await waitFor(() => expect(result.current.data).toEqual({ count: 2 }))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
