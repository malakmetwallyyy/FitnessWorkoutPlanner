/* eslint-disable react-refresh/only-export-components -- context and provider intentionally live together */
import { createContext, useState, useEffect } from 'react'

import { saveData, getData, removeData } from '../utils/storage'
import demoUser from '../data/user'
import workoutData from '../data/workouts'
import exerciseData from '../data/exercises'
import measurementData from '../data/measurements'

import * as api from '../services'

// Create shared context
export const AppContext = createContext()

// Remove the password before sending user information to pages
function removePassword(account) {
  const safeUser = { ...account }
  delete safeUser.password
  return safeUser
}

// Calculate age from date of birth
function calculateAge(dateOfBirth) {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)

  let age = today.getFullYear() - birthDate.getFullYear()

  const month = today.getMonth() - birthDate.getMonth()

  if (
    month < 0 ||
    (month === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--
  }

  return age
}

function AppProvider({ children }) {
  // All registered accounts
  const [users, setUsers] = useState(() => {
    return getData('fwp_users') || [demoUser]
  })

  // Logged-in account ID
  const [sessionId, setSessionId] = useState(() => {
    return getData('fwp_session')
  })

  // Demo auth token (kept in localStorage)
  const [token, setToken] = useState(() => {
    return getData('fwp_token')
  })

  // Load workout data
  const [workouts, setWorkouts] = useState(() => {
    return getData('workouts_v4') || workoutData
  })

  // Load exercise data
  const [exercises, setExercises] = useState(() => {
    return getData('exercises_v4') || exerciseData
  })

  // Load measurement data
  const [measurements, setMeasurements] = useState(() => {
    return getData('measurements_v4') || measurementData
  })

  // Global loading and error flags (used for loading spinners / error alerts)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Get the currently logged-in user
  const currentAccount = users.find((account) => {
    return account.id === sessionId
  })

  const user = currentAccount ? removePassword(currentAccount) : null
  const isAuthenticated = !!user

  // Persist users, session and token to localStorage whenever they change
  useEffect(() => {
    saveData('fwp_users', users)
  }, [users])

  useEffect(() => {
    saveData('fwp_session', sessionId)
  }, [sessionId])

  useEffect(() => {
    saveData('fwp_token', token)
  }, [token])

  useEffect(() => {
    saveData('workouts_v4', workouts)
  }, [workouts])

  useEffect(() => {
    saveData('exercises_v4', exercises)
  }, [exercises])

  useEffect(() => {
    saveData('measurements_v4', measurements)
  }, [measurements])

  // ---------------- INITIAL DATA LOAD (from mock API) ----------------

  useEffect(() => {
    let cancelled = false

    async function loadInitialData() {
      setLoading(true)
      setError(null)

      try {
        const [exList, woList, meList] = await Promise.all([
          api.getExercises(),
          api.getWorkouts(),
          api.getMeasurements()
        ])

        if (!cancelled) {
          setExercises(Array.isArray(exList) ? exList : exerciseData)
          setWorkouts(Array.isArray(woList) ? woList : workoutData)
          setMeasurements(Array.isArray(meList) ? meList : measurementData)
        }
      } catch {
        // API unreachable: keep using local / mock data. The app still works.
        if (!cancelled) {
          setError(
            'Mock API is not running. Using local data. Start backend/ to sync with the server.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadInitialData()

    return () => {
      cancelled = true
    }
  }, [])

  // ---------------- AUTHENTICATION ----------------

  async function login(email, password) {
    setError(null)

    // 1) Try the mock API first
    try {
      const data = await api.loginUser(email, password)

      if (data && data.user) {
        setSessionId(data.user.id)
        setToken(data.token)

        if (!users.find((u) => u.id === data.user.id)) {
          setUsers((currentUsers) => [...currentUsers, data.user])
        }

        return null
      }
    } catch {
      // API down or wrong credentials: fall back to local accounts below
    }

    // 2) Local fallback authentication
    const found = users.find((account) => {
      return (
        account.email.toLowerCase() === email.trim().toLowerCase() &&
        account.password === password
      )
    })

    if (!found) {
      return 'Email or password is incorrect.'
    }

    setSessionId(found.id)
    setToken('demo-token-local-' + found.id)
    return null
  }

  async function register(values) {
    setError(null)

    // 1) Try the mock API first
    try {
      const data = await api.registerUser({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
        dob: values.dob,
        gender: values.gender,
        goal: values.goal
      })

      if (data && data.user) {
        const newAccount = { ...data.user }
        setUsers((currentUsers) => [...currentUsers, newAccount])
        setSessionId(newAccount.id)
        setToken(data.token)
        return null
      }
    } catch {
      // API down: fall back to local registration below
    }

    // 2) Local fallback registration
    const emailTaken = users.some((account) => {
      return account.email.toLowerCase() === values.email.trim().toLowerCase()
    })

    if (emailTaken) {
      return 'An account with this email already exists.'
    }

    const newAccount = {
      id: Date.now(),
      name: values.fullName.trim(),
      email: values.email.trim(),
      password: values.password,
      dateOfBirth: values.dob,
      age: calculateAge(values.dob),
      gender: values.gender,
      goal: values.goal,
      height: 0,
      weight: 0,
      goals: [values.goal],
      profileImage: ''
    }

    setUsers((currentUsers) => [...currentUsers, newAccount])
    setSessionId(newAccount.id)
    setToken('demo-token-local-' + newAccount.id)

    return null
  }

  // Logout
  function logout() {
    setSessionId(null)
    setToken(null)
    removeData('fwp_token')
  }

  // Update the currently logged-in user's information.
  // The local state/localStorage update happens immediately; the mock API
  // call is best-effort so profile editing also works in offline mode.
  async function updateUser(changes) {
    setUsers((currentUsers) =>
      currentUsers.map((account) =>
        account.id === sessionId ? { ...account, ...changes } : account
      )
    )

    try {
      await api.updateUser(changes.id, changes)
    } catch {
      // API unavailable or account only exists locally: keep the local change.
    }
  }

  // ---------------- WORKOUTS (via API) ----------------

  async function addWorkout(workout) {
    try {
      const created = await api.createWorkout(workout)
      setWorkouts((currentWorkouts) => [...currentWorkouts, created])
      return created
    } catch (err) {
      setError(err.message)
      const localWorkout = { ...workout, id: Date.now() }
      setWorkouts((currentWorkouts) => [...currentWorkouts, localWorkout])
      return localWorkout
    }
  }

  async function updateWorkout(updatedWorkout) {
    try {
      await api.updateWorkout(updatedWorkout.id, updatedWorkout)
      setWorkouts((currentWorkouts) =>
        currentWorkouts.map((workout) =>
          workout.id === updatedWorkout.id ? updatedWorkout : workout
        )
      )
    } catch (err) {
      setError(err.message)
      setWorkouts((currentWorkouts) =>
        currentWorkouts.map((workout) =>
          workout.id === updatedWorkout.id ? updatedWorkout : workout
        )
      )
    }
  }

  async function deleteWorkout(id) {
    try {
      await api.deleteWorkout(id)
      setWorkouts((currentWorkouts) =>
        currentWorkouts.filter((workout) => workout.id !== id)
      )
    } catch (err) {
      setError(err.message)
      setWorkouts((currentWorkouts) =>
        currentWorkouts.filter((workout) => workout.id !== id)
      )
    }
  }

  // ---------------- EXERCISES (via API) ----------------

  async function addExercise(exercise) {
    try {
      const created = await api.createExercise(exercise)
      setExercises((currentExercises) => [...currentExercises, created])
      return created
    } catch (err) {
      setError(err.message)
      const localExercise = { ...exercise, id: Date.now() }
      setExercises((currentExercises) => [...currentExercises, localExercise])
      return localExercise
    }
  }

  async function updateExercise(updatedExercise) {
    try {
      await api.updateExercise(updatedExercise.id, updatedExercise)
      setExercises((currentExercises) =>
        currentExercises.map((exercise) =>
          exercise.id === updatedExercise.id ? updatedExercise : exercise
        )
      )
    } catch (err) {
      setError(err.message)
      setExercises((currentExercises) =>
        currentExercises.map((exercise) =>
          exercise.id === updatedExercise.id ? updatedExercise : exercise
        )
      )
    }
  }

  // Optimistic delete: remove the exercise from the UI immediately, then call
  // the API. If the server rejects the request, restore the previous list and
  // return false so the page can show an error toast. If the API is simply
  // offline, keep the change locally so the app still works without a server.
  async function deleteExercise(id) {
    const previousExercises = exercises

    setExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise.id !== id)
    )

    try {
      await api.deleteExercise(id)
      return true
    } catch (err) {
      const apiIsOffline = err.message
        .toLowerCase()
        .includes('unable to reach the api')

      if (apiIsOffline) {
        setError(
          'Mock API is not running. Changes are saved locally. Start backend/ to sync with the server.'
        )
        return true
      }

      setExercises(previousExercises)
      setError(err.message)
      return false
    }
  }

  // ---------------- MEASUREMENTS (via API) ----------------

  async function addMeasurement(measurement) {
    try {
      const created = await api.createMeasurement(measurement)
      setMeasurements((currentMeasurements) => [
        ...currentMeasurements,
        created
      ])
      return created
    } catch (err) {
      setError(err.message)
      const localMeasurement = { ...measurement, id: Date.now() }
      setMeasurements((currentMeasurements) => [
        ...currentMeasurements,
        localMeasurement
      ])
      return localMeasurement
    }
  }

  async function updateMeasurement(updatedMeasurement) {
    try {
      await api.updateMeasurement(updatedMeasurement.id, updatedMeasurement)
      setMeasurements((currentMeasurements) =>
        currentMeasurements.map((measurement) =>
          measurement.id === updatedMeasurement.id
            ? updatedMeasurement
            : measurement
        )
      )
    } catch (err) {
      setError(err.message)
      setMeasurements((currentMeasurements) =>
        currentMeasurements.map((measurement) =>
          measurement.id === updatedMeasurement.id
            ? updatedMeasurement
            : measurement
        )
      )
    }
  }

  async function deleteMeasurement(id) {
    try {
      await api.deleteMeasurement(id)
      setMeasurements((currentMeasurements) =>
        currentMeasurements.filter((measurement) => measurement.id !== id)
      )
    } catch (err) {
      setError(err.message)
      setMeasurements((currentMeasurements) =>
        currentMeasurements.filter((measurement) => measurement.id !== id)
      )
    }
  }

  // Share data and functions with all pages
  const value = {
    // User and authentication
    user,
    login,
    register,
    logout,
    updateUser,
    token,
    isAuthenticated,
    loading,
    error,

    // Workouts
    workouts,
    setWorkouts,
    addWorkout,
    updateWorkout,
    deleteWorkout,

    // Exercises
    exercises,
    setExercises,
    addExercise,
    updateExercise,
    deleteExercise,

    // Measurements
    measurements,
    setMeasurements,
    addMeasurement,
    updateMeasurement,
    deleteMeasurement
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export default AppProvider
