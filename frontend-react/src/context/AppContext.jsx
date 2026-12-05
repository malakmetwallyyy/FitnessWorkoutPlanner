
import { createContext, useState, useEffect } from 'react'

import userData from '../data/user'
import workoutData from '../data/workouts'
import exerciseData from '../data/exercises'
import measurementData from '../data/measurements'

import { saveData, getData } from '../utils/storage'

// Create shared context
export const AppContext = createContext()

function AppProvider({ children }) {

  // Load user data
  const [user, setUser] = useState(() => {
    return getData('user') || userData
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

  // Save data whenever it changes
  useEffect(() => {
    saveData('user', user)
  }, [user])

  useEffect(() => {
    saveData('workouts_v3', workouts)
  }, [workouts])

  useEffect(() => {
    saveData('exercises', exercises)
  }, [exercises])

  useEffect(() => {
    saveData('measurements', measurements)
  }, [measurements])

  // Update user information
  function updateUser(newUser) {
    setUser(newUser)
  }

  // Add a new workout
  function addWorkout(workout) {
    setWorkouts((currentWorkouts) => [
      ...currentWorkouts,
      workout
    ])
  }

  // Update an existing workout
  function updateWorkout(updatedWorkout) {
    setWorkouts((currentWorkouts) =>
      currentWorkouts.map((workout) =>
        workout.id === updatedWorkout.id ? updatedWorkout : workout
      )
    )
  }

  // Delete a workout
  function deleteWorkout(id) {
    setWorkouts((currentWorkouts) =>
      currentWorkouts.filter((workout) => workout.id !== id)
    )
  }

  // Add a new exercise
  function addExercise(exercise) {
    setExercises((currentExercises) => [
      ...currentExercises,
      exercise
    ])
  }

  // Update an existing exercise
  function updateExercise(updatedExercise) {
    setExercises((currentExercises) =>
      currentExercises.map((exercise) =>
        exercise.id === updatedExercise.id ? updatedExercise : exercise
      )
    )
  }

  // Delete an exercise
  function deleteExercise(id) {
    setExercises((currentExercises) =>
      currentExercises.filter((exercise) => exercise.id !== id)
    )
  }

  // Add a new measurement
  function addMeasurement(measurement) {
    setMeasurements((currentMeasurements) => [
      ...currentMeasurements,
      measurement
    ])
  }

  // Update an existing measurement
  function updateMeasurement(updatedMeasurement) {
    setMeasurements((currentMeasurements) =>
      currentMeasurements.map((measurement) =>
        measurement.id === updatedMeasurement.id
          ? updatedMeasurement
          : measurement
      )
    )
  }

  // Delete a measurement
  function deleteMeasurement(id) {
    setMeasurements((currentMeasurements) =>
      currentMeasurements.filter((measurement) =>
        measurement.id !== id
      )
    )
  }

  // Share data and functions with all pages
  const value = {
    user,
    setUser,
    updateUser,

    workouts,
    setWorkouts,
    addWorkout,
    updateWorkout,
    deleteWorkout,

    exercises,
    setExercises,
    addExercise,
    updateExercise,
    deleteExercise,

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
