
// Rough estimate: about 6 kcal per minute of training
export const CALORIES_PER_MINUTE = 6

const DAY_MS = 1000 * 60 * 60 * 24

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const MUSCLE_COLORS = [
  '#10B981',
  '#38BDF8',
  '#F59E0B',
  '#A78BFA',
  '#F472B6',
  '#94A3B8',
  '#FB7185',
  '#2DD4BF'
]

// ---------------- DATE HELPERS ----------------

// Convert a date into YYYY-MM-DD
export function toKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Convert a date string into a Date object
export function parseDate(text) {
  return new Date(text + 'T00:00:00')
}

// Get today's date without the time
export function getToday() {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return today
}

// Calculate how many days ago a date was
export function daysAgo(text) {
  return Math.round((getToday() - parseDate(text)) / DAY_MS)
}

// Format a date for display
export function formatDate(text) {
  return parseDate(text).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

// ---------------- BASIC CALCULATIONS ----------------

// Calculate total workouts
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

// Estimate calories burned
export function getCalories(minutes) {
  return minutes * CALORIES_PER_MINUTE
}

// ---------------- WORKOUT FILTERING ----------------

// Get completed workouts that already happened
export function getCompleted(workouts) {
  return workouts.filter((workout) => {
    return workout.completed && daysAgo(workout.date) >= 0
  })
}

// Get completed workouts from the last N days
export function filterByDays(workouts, days) {
  return getCompleted(workouts).filter((workout) => {
    return daysAgo(workout.date) < days
  })
}

// ---------------- WORKOUT ANALYSIS ----------------

// Calculate the current workout streak
export function getStreak(workouts) {
  const dates = new Set(
    getCompleted(workouts).map((workout) => workout.date)
  )

  const day = getToday()

  // If there is no workout today, start from yesterday
  if (!dates.has(toKey(day))) {
    day.setDate(day.getDate() - 1)
  }

  let streak = 0

  while (dates.has(toKey(day))) {
    streak++
    day.setDate(day.getDate() - 1)
  }

  return streak
}

// Get workout data for the last 7 days
export function getWeekData(workouts) {
  const completed = getCompleted(workouts)
  const data = []

  for (let i = 6; i >= 0; i--) {
    const day = getToday()
    day.setDate(day.getDate() - i)

    const key = toKey(day)

    const minutes = completed
      .filter((workout) => workout.date === key)
      .reduce((total, workout) => total + workout.duration, 0)

    data.push({
      label: DAY_NAMES[day.getDay()],
      minutes: minutes,
      calories: getCalories(minutes)
    })
  }

  return data
}

// Get workout data for the last 4 weeks
export function getMonthData(workouts) {
  const completed = getCompleted(workouts)

  const labels = [
    '3 wks ago',
    '2 wks ago',
    'Last week',
    'This week'
  ]

  return labels.map((label, index) => {
    const weekIndex = 3 - index

    const minutes = completed
      .filter((workout) => {
        const days = daysAgo(workout.date)

        return days >= weekIndex * 7 && days < weekIndex * 7 + 7
      })
      .reduce((total, workout) => total + workout.duration, 0)

    return {
      label: label,
      minutes: minutes,
      calories: getCalories(minutes)
    }
  })
}

// Get the number of workouts for each muscle group
export function getMuscleData(workouts) {
  const counts = {}

  workouts.forEach((workout) => {
    if (!workout.muscleGroups) {
      return
    }

    workout.muscleGroups.forEach((muscle) => {
      counts[muscle] = (counts[muscle] || 0) + 1
    })
  })

  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .map((item, index) => ({
      ...item,
      fill: MUSCLE_COLORS[index % MUSCLE_COLORS.length]
    }))
}

// Get useful workout insights
export function getInsights(workouts) {
  const completed = getCompleted(workouts)

  // Best day in the last 7 days
  const week = getWeekData(workouts)

  const best = week.reduce((top, day) => {
    return day.minutes > top.minutes ? day : top
  }, week[0])

  // Compare this week with last week
  const thisWeek = completed
    .filter((workout) => daysAgo(workout.date) < 7)
    .reduce((total, workout) => total + workout.duration, 0)

  const lastWeek = completed
    .filter((workout) => {
      const days = daysAgo(workout.date)
      return days >= 7 && days < 14
    })
    .reduce((total, workout) => total + workout.duration, 0)

  const change = lastWeek === 0
    ? null
    : Math.round(((thisWeek - lastWeek) / lastWeek) * 100)

  // Most trained muscle in the last 30 days
  const muscles = getMuscleData(filterByDays(workouts, 30))

  return {
    bestDay: best.minutes > 0 ? best : null,
    change: change,
    topMuscle: muscles.length > 0 ? muscles[0].name : null,
    average: getAverageDuration(completed)
  }
}

// Get weight history for the line chart
export function getWeightData(measurements) {
  return [...measurements]
    .sort((a, b) => parseDate(a.date) - parseDate(b.date))
    .map((measurement) => ({
      date: parseDate(measurement.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      weight: measurement.weight
    }))
}

// Get the next planned workout
export function getNextWorkout(workouts) {
  const upcoming = workouts
    .filter((workout) => {
      return !workout.completed && daysAgo(workout.date) <= 0
    })
    .sort((a, b) => parseDate(a.date) - parseDate(b.date))

  return upcoming[0] || null
}

// Get the latest completed workouts
export function getRecentWorkouts(workouts, count) {
  return getCompleted(workouts)
    .sort((a, b) => parseDate(b.date) - parseDate(a.date))
    .slice(0, count)
}
