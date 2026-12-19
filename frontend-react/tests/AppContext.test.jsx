import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { useContext } from 'react'

import AppProvider, { AppContext } from '../src/context/AppContext'
import * as api from '../src/services'

vi.mock('../src/services', () => ({
  getExercises: vi.fn(),
  getExercise: vi.fn(),
  createExercise: vi.fn(),
  updateExercise: vi.fn(),
  deleteExercise: vi.fn(),
  getWorkouts: vi.fn(),
  getWorkout: vi.fn(),
  createWorkout: vi.fn(),
  updateWorkout: vi.fn(),
  deleteWorkout: vi.fn(),
  getMeasurements: vi.fn(),
  createMeasurement: vi.fn(),
  updateMeasurement: vi.fn(),
  deleteMeasurement: vi.fn(),
  updateUser: vi.fn(),
  loginUser: vi.fn(),
  registerUser: vi.fn()
}))

const seedExercises = [
  { id: 1, name: 'Barbell Bench Press', category: 'Chest', targetMuscles: 'Chest', difficulty: 'Intermediate' },
  { id: 2, name: 'Pull-Ups', category: 'Back', targetMuscles: 'Lats', difficulty: 'Intermediate' }
]

function wrapper({ children }) {
  return <AppProvider>{children}</AppProvider>
}

async function renderLoadedContext() {
  const hook = renderHook(() => useContext(AppContext), { wrapper })
  await waitFor(() => expect(hook.result.current.loading).toBe(false))
  return hook
}

describe('AppContext data integration', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.resetAllMocks()

    api.getExercises.mockResolvedValue(seedExercises)
    api.getWorkouts.mockResolvedValue([])
    api.getMeasurements.mockResolvedValue([])
  })

  it('loads exercises, workouts and measurements from the mock API', async () => {
    const { result } = await renderLoadedContext()

    expect(result.current.exercises).toEqual(seedExercises)
    expect(result.current.error).toBeNull()
    expect(api.getExercises).toHaveBeenCalledTimes(1)
    expect(api.getWorkouts).toHaveBeenCalledTimes(1)
    expect(api.getMeasurements).toHaveBeenCalledTimes(1)
  })

  it('optimistically deletes an exercise and keeps the deletion when the API succeeds', async () => {
    api.deleteExercise.mockResolvedValue(null)
    const { result } = await renderLoadedContext()

    let deleted
    await act(async () => {
      deleted = await result.current.deleteExercise(2)
    })

    expect(deleted).toBe(true)
    expect(api.deleteExercise).toHaveBeenCalledWith(2)
    await waitFor(() => {
      expect(result.current.exercises.map((exercise) => exercise.id)).toEqual([1])
    })
  })

  it('rolls back an optimistic delete when the API rejects the request', async () => {
    api.deleteExercise.mockRejectedValue(new Error('Request failed (500)'))
    const { result } = await renderLoadedContext()

    let deleted
    await act(async () => {
      deleted = await result.current.deleteExercise(2)
    })

    expect(deleted).toBe(false)
    await waitFor(() => {
      expect(result.current.exercises).toEqual(seedExercises)
    })
    expect(result.current.error).toBe('Request failed (500)')
  })

  it('keeps the local deletion when the API is offline', async () => {
    api.deleteExercise.mockRejectedValue(
      new Error('Network error: unable to reach the API. Is the mock server running?')
    )
    const { result } = await renderLoadedContext()

    let deleted
    await act(async () => {
      deleted = await result.current.deleteExercise(2)
    })

    expect(deleted).toBe(true)
    await waitFor(() => {
      expect(result.current.exercises.map((exercise) => exercise.id)).toEqual([1])
    })
    expect(result.current.error).toContain('Mock API is not running')
  })

  it('keeps using local data when the API is unreachable at startup', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    api.getExercises.mockRejectedValue(
      new Error('Network error: unable to reach the API. Is the mock server running?')
    )

    const { result } = await renderLoadedContext()

    expect(result.current.error).toContain('Mock API is not running')
    expect(result.current.exercises.length).toBeGreaterThan(0)
    consoleSpy.mockRestore()
  })

  it('updates the user profile and sends the change to the API', async () => {
    localStorage.setItem('fwp_session', JSON.stringify(1))
    api.updateUser.mockResolvedValue({})

    const { result } = await renderLoadedContext()
    expect(result.current.user.name).toBe('Haifa Wehbe')

    await act(async () => {
      await result.current.updateUser({
        ...result.current.user,
        name: 'Haifa Updated'
      })
    })

    expect(result.current.user.name).toBe('Haifa Updated')
    expect(api.updateUser).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ name: 'Haifa Updated' })
    )
  })
})
