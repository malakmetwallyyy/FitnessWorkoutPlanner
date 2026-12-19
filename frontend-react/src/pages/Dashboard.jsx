
import { useContext } from 'react'

import { AppContext } from '../context/AppContext'
import DataCard from '../components/DataCard'
import LoadingSpinner from '../components/LoadingSpinner'

function Dashboard() {
  const { workouts, loading, error } = useContext(AppContext)

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl py-12">
        <LoadingSpinner text="Loading your workout data..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl space-y-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Dashboard</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Track your fitness progress and activity.
        </p>
        <section className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-700 dark:border-red-500/30 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </section>
      </div>
    )
  }

  // Get completed workouts
  const completedWorkouts = workouts.filter((workout) => {
    return workout.completed
  })

  // Calculate total workouts
  const totalWorkouts = completedWorkouts.length

  // Calculate total duration
  const totalDuration = completedWorkouts.reduce((total, workout) => {
    return total + workout.duration
  }, 0)

  // Get the start of the current week (Monday)
  const today = new Date()
  const day = today.getDay()
  const difference = day === 0 ? 6 : day - 1

  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - difference)
  weekStart.setHours(0, 0, 0, 0)

  // Create the days of the week
  const weeklyWorkouts = [
    { name: 'Mon', duration: 0 },
    { name: 'Tue', duration: 0 },
    { name: 'Wed', duration: 0 },
    { name: 'Thu', duration: 0 },
    { name: 'Fri', duration: 0 },
    { name: 'Sat', duration: 0 },
    { name: 'Sun', duration: 0 }
  ]

  // Add workout duration to the correct day
  completedWorkouts.forEach((workout) => {
    const parts = workout.date.split('-')

    const workoutDate = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2])
    )

    const differenceInTime = workoutDate - weekStart

    const dayIndex = Math.floor(
      differenceInTime / (1000 * 60 * 60 * 24)
    )

    if (dayIndex >= 0 && dayIndex <= 6) {
      weeklyWorkouts[dayIndex].duration += workout.duration
    }
  })

  // Find the highest daily duration
  const highestDuration = Math.max(
    ...weeklyWorkouts.map((workout) => workout.duration),
    1
  )

  // Calculate muscle group activity
  const muscleGroups = [
    'Chest',
    'Back',
    'Legs',
    'Shoulders',
    'Arms',
    'Glutes'
  ]

  const muscles = muscleGroups.map((muscle) => {
    const muscleWorkouts = completedWorkouts.filter((workout) => {
      return workout.muscleGroups &&
        workout.muscleGroups.includes(muscle)
    })

    const progress = totalWorkouts === 0
      ? 0
      : Math.round((muscleWorkouts.length / totalWorkouts) * 100)

    return {
      name: muscle,
      progress: progress
    }
  })

  // Calculate current workout streak
  const todayDate = new Date()
  todayDate.setHours(0, 0, 0, 0)

  // Get completed workout dates, excluding future dates
  const workoutDates = completedWorkouts
    .filter((workout) => {
      const parts = workout.date.split('-')

      const workoutDate = new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        Number(parts[2])
      )

      return workoutDate <= todayDate
    })
    .map((workout) => workout.date)

  // Remove duplicate dates
  const uniqueDates = [...new Set(workoutDates)]

  // Sort dates from newest to oldest
  uniqueDates.sort((a, b) => new Date(b) - new Date(a))

  let currentStreak = 0

  if (uniqueDates.length > 0) {
    const latestParts = uniqueDates[0].split('-')

    const latestDate = new Date(
      Number(latestParts[0]),
      Number(latestParts[1]) - 1,
      Number(latestParts[2])
    )

    const yesterday = new Date(todayDate)
    yesterday.setDate(todayDate.getDate() - 1)

    // A streak can continue if the last workout was today or yesterday
    if (latestDate.getTime() === todayDate.getTime() ||
        latestDate.getTime() === yesterday.getTime()) {

      const dateSet = new Set(uniqueDates)

      let checkDate = new Date(latestDate)

      while (dateSet.has(
        `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`
      )) {
        currentStreak++

        checkDate.setDate(checkDate.getDate() - 1)
      }
    }
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page heading */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Track your fitness progress and activity.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <DataCard
          title="Total Workouts"
          value={totalWorkouts}
          description="Completed workouts"
        />

        <DataCard
          title="Total Duration"
          value={`${totalDuration} min`}
          description="Time spent working out"
        />

        <DataCard
          title="Current Streak"
          value={`${currentStreak} days 🔥`}
          description="Consecutive workout days"
        />

      </section>

      {/* Weekly activity */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <h2 className="mb-6 text-xl font-semibold text-slate-900 dark:text-white">
          Weekly Activity
        </h2>

        <div className="flex h-52 items-end justify-between gap-3">

          {weeklyWorkouts.map((workout) => (
            <div
              key={workout.name}
              className="flex h-full flex-1 flex-col items-center justify-end gap-2"
            >

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {workout.duration}
              </p>

              <div
                className="w-full rounded-t-md bg-emerald-500"
                style={{
                  height: `${(workout.duration / highestDuration) * 150}px`,
                  minHeight: workout.duration === 0 ? '4px' : '0',
                  opacity: workout.duration === 0 ? 0.35 : 1
                }}
              />

              <p className="text-sm text-slate-500 dark:text-slate-400">
                {workout.name}
              </p>

            </div>
          ))}

        </div>

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Workout duration in minutes
        </p>

      </section>

      {/* Muscle group progress */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <h2 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">
          Muscle Group Progress
        </h2>

        <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">
          Percentage of completed workouts targeting each muscle group.
        </p>

        <div className="space-y-6">

          {muscles.map((muscle) => (
            <div key={muscle.name}>

              <div className="mb-2 flex justify-between">
                <p className="text-slate-600 dark:text-slate-300">
                  {muscle.name}
                </p>

                <p className="text-emerald-600 dark:text-emerald-400">
                  {muscle.progress}%
                </p>
              </div>

              <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">

                <div
                  className="h-3 rounded-full bg-emerald-500"
                  style={{ width: `${muscle.progress}%` }}
                />

              </div>

            </div>
          ))}

        </div>

      </section>

    </div>
  )
}

export default Dashboard
