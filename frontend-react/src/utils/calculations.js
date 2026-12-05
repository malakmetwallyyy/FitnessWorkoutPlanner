// Calculate total completed workouts
export function getTotalWorkouts(workouts) {
  return workouts.length
}

// Calculate total workout duration
export function getTotalDuration(workouts) {
  return workouts.reduce((total, workout) => {
    return total + workout.duration
  }, 0)
}

// Calculate average workout duration
export function getAverageDuration(workouts) {
  if (workouts.length === 0) {
    return 0
  }

  return Math.round(getTotalDuration(workouts) / workouts.length)
}

// Calculate workout completion percentage
export function getCompletionPercentage(completed, total) {
  if (total === 0) {
    return 0
  }

  return Math.round((completed / total) * 100)
}