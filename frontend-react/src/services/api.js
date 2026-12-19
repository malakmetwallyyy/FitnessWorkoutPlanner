// API service layer for the Fitness & Workout Planner.
// Connects to the mock REST backend (json-server) running on port 3001.
// Every request uses fetch() with async/await and try/catch.
// A small simulated delay is added so loading states can be demonstrated.

// The API URL can be overridden at build time with VITE_API_URL
// (for example when the mock API is hosted separately from the frontend).
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const SIMULATED_DELAY = 500 // milliseconds

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  }

  await delay(SIMULATED_DELAY)

  try {
    const response = await fetch(url, { ...options, headers })

    if (!response.ok) {
      let message = `Request failed (${response.status})`
      try {
        const errorData = await response.json()
        message = errorData.message || message
      } catch {
        // ignore if body is not JSON
      }
      throw new Error(message)
    }

    if (response.status === 204) {
      return null
    }

    return await response.json()
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Network error: unable to reach the API. Is the mock server running?', { cause: error })
    }
    throw new Error(error.message, { cause: error })
  }
}

// ---------------- EXERCISES ----------------

export function getExercises() {
  return request('/exercises')
}

export function getExercise(id) {
  return request(`/exercises/${id}`)
}

export function createExercise(exercise) {
  return request('/exercises', {
    method: 'POST',
    body: JSON.stringify(exercise)
  })
}

export function updateExercise(id, exercise) {
  return request(`/exercises/${id}`, {
    method: 'PUT',
    body: JSON.stringify(exercise)
  })
}

export function deleteExercise(id) {
  return request(`/exercises/${id}`, {
    method: 'DELETE'
  })
}

// ---------------- WORKOUTS ----------------

export function getWorkouts() {
  return request('/workouts')
}

export function getWorkout(id) {
  return request(`/workouts/${id}`)
}

export function createWorkout(workout) {
  return request('/workouts', {
    method: 'POST',
    body: JSON.stringify(workout)
  })
}

export function updateWorkout(id, workout) {
  return request(`/workouts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(workout)
  })
}

export function deleteWorkout(id) {
  return request(`/workouts/${id}`, {
    method: 'DELETE'
  })
}

// ---------------- MEASUREMENTS ----------------

export function getMeasurements() {
  return request('/measurements')
}

export function createMeasurement(measurement) {
  return request('/measurements', {
    method: 'POST',
    body: JSON.stringify(measurement)
  })
}

export function updateMeasurement(id, measurement) {
  return request(`/measurements/${id}`, {
    method: 'PUT',
    body: JSON.stringify(measurement)
  })
}

export function deleteMeasurement(id) {
  return request(`/measurements/${id}`, {
    method: 'DELETE'
  })
}

// ---------------- USERS ----------------

export function updateUser(id, changes) {
  // PATCH merges the changed fields so fields like the password are kept
  return request(`/users/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(changes)
  })
}

// ---------------- AUTHENTICATION ----------------

export function loginUser(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  })
}

export function registerUser(userData) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  })
}
