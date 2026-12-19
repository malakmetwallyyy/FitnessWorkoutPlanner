// Central export for all API service functions.
// Pages and context import from here instead of api.js directly.

export {
  getExercises,
  getExercise,
  createExercise,
  updateExercise,
  deleteExercise,
  getWorkouts,
  getWorkout,
  createWorkout,
  updateWorkout,
  deleteWorkout,
  getMeasurements,
  createMeasurement,
  updateMeasurement,
  deleteMeasurement,
  updateUser,
  loginUser,
  registerUser
} from './api'
