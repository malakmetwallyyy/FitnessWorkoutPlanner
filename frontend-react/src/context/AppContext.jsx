
import { createContext, useState, useEffect } from 'react'

import demoUser from '../data/user'
import workoutData from '../data/workouts'
import exerciseData from '../data/exercises'
import measurementData from '../data/measurements'

import { saveData, getData } from '../utils/storage'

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

  // Load workout data
  const [workouts, setWorkouts] = useState(() => {
    return getData('workouts_v3') || workoutData
  })

  // Load exercise data
  const [exercises, setExercises] = useState(() => {
    return getData('exercises') || exerciseData
  })

  // Load measurement data
  const [measurements, setMeasurements] = useState(() => {
    return getData('measurements') || measurementData
  })

  // Get the currently logged-in user
  const currentAccount = users.find((account) => {
    return account.id === sessionId
  })

  const user = currentAccount ? removePassword(currentAccount) : null

  // Save data whenever it changes
  useEffect(() => {
    saveData('fwp_users', users)
  }, [users])

  useEffect(() => {
    saveData('fwp_session', sessionId)
  }, [sessionId])

  useEffect(() => {
    saveData('workouts_v3', workouts)
  }, [workouts])

  useEffect(() => {
    saveData('exercises', exercises)
  }, [exercises])

  useEffect(() => {
    saveData('measurements', measurements)
  }, [measurements])

  // ---------------- AUTHENTICATION ----------------

  // Login
  function login(email, password) {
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
    return null
  }

  // Register
  function register(values) {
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

    return null
  }

  // Logout
  function logout() {
    setSessionId(null)
  }

  // Update the currently logged-in user's information
  function updateUser(changes) {
    setUsers((currentUsers) =>
      currentUsers.map((account) =>
        account.id === sessionId
          ? { ...account, ...changes }
          : account
      )
    )
  }

  // ---------------- WORKOUTS ----------------

  function addWorkout(workout) {
    setWorkouts((currentWorkouts) => [
      ...currentWorkouts,
      workout
    ])
  }

  function updateWorkout(updatedWorkout) {
    setWorkouts((currentWorkouts) =>
      currentWorkouts.map((workout) =>
        workout.id === updatedWorkout.id
          ? updatedWorkout
          : workout
      )
    )
  }

  function deleteWorkout(id) {
    setWorkouts((currentWorkouts) =>
      currentWorkouts.filter((workout) => workout.id !== id)
    )
  }

  // ---------------- EXERCISES ----------------

  function addExercise(exercise) {
    setExercises((currentExercises) => [
      ...currentExercises,
      exercise
    ])
  }

  function updateExercise(updatedExercise) {
    setExercises((currentExercises) =>
      currentExercises.map((exercise) =>
        exercise.id === updatedExercise.id
          ? updatedExercise
          : exercise
      )
    )
  }

  function deleteExercise(id) {
    setExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise.id !== id)
    )
  }

  // ---------------- MEASUREMENTS ----------------

  function addMeasurement(measurement) {
    setMeasurements((currentMeasurements) => [
      ...currentMeasurements,
      measurement
    ])
  }

  function updateMeasurement(updatedMeasurement) {
    setMeasurements((currentMeasurements) =>
      currentMeasurements.map((measurement) =>
        measurement.id === updatedMeasurement.id
          ? updatedMeasurement
          : measurement
      )
    )
  }

  function deleteMeasurement(id) {
    setMeasurements((currentMeasurements) =>
      currentMeasurements.filter((measurement) =>
        measurement.id !== id
      )
    )
  }

  // Share data and functions with all pages
  const value = {
    // User and authentication
    user,
    login,
    register,
    logout,
    updateUser,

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