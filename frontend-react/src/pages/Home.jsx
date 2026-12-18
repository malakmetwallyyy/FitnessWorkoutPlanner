
import { useContext } from 'react'
import { Link } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import DataCard from '../components/DataCard'
import Button from '../components/Button'
import LoadingSpinner from '../components/LoadingSpinner'

function Home() {
  const { user, workouts, loading, error } = useContext(AppContext)

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl py-12">
        <LoadingSpinner text="Loading your fitness summary..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl space-y-8">
        <h1 className="text-3xl font-bold sm:text-4xl">Home</h1>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Welcome back, {user.name}!</p>
        <section className="rounded-xl border border-red-500/30 bg-red-900/20 p-6 text-red-200">
          {error}
        </section>
      </div>
    )
  }

  // Get today's date
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Get the start of this week (Monday)
  const day = today.getDay()
  const difference = day === 0 ? 6 : day - 1

  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - difference)

  // Get completed workouts from this week
  const thisWeekWorkouts = workouts.filter((workout) => {
    const workoutDate = new Date(workout.date + 'T00:00:00')

    return (
      workout.completed &&
      workoutDate >= weekStart &&
      workoutDate <= today
    )
  })

  // Calculate weekly statistics
  const totalWorkouts = thisWeekWorkouts.length

  const totalDuration = thisWeekWorkouts.reduce((total, workout) => {
    return total + workout.duration
  }, 0)

  // Calculate current streak
  const completedDates = workouts
    .filter((workout) => {
      const workoutDate = new Date(workout.date + 'T00:00:00')
      return workout.completed && workoutDate <= today
    })
    .map((workout) => workout.date)

  const uniqueDates = [...new Set(completedDates)].sort().reverse()

  let currentStreak = 0

  if (uniqueDates.length > 0) {
    const latestDate = new Date(uniqueDates[0] + 'T00:00:00')
    const yesterday = new Date(today)
    yesterday.setDate(today.getDate() - 1)

    if (latestDate.getTime() === today.getTime() ||
        latestDate.getTime() === yesterday.getTime()) {

      const dateSet = new Set(uniqueDates)
      const checkDate = new Date(latestDate)

      while (dateSet.has(
        `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`
      )) {
        currentStreak++

        checkDate.setDate(checkDate.getDate() - 1)
      }
    }
  }

  // Get the next upcoming workout
  const upcomingWorkouts = workouts
    .filter((workout) => {
      const workoutDate = new Date(workout.date + 'T00:00:00')
      return !workout.completed && workoutDate >= today
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))

  const nextWorkout = upcomingWorkouts[0]

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Welcome section */}
      <section>
        <p className="mb-2 text-emerald-400">
          YOUR FITNESS JOURNEY
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Welcome back, {user.name}!
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Keep going! Every workout brings you closer to your goal.
        </p>
      </section>

      {/* Weekly statistics */}
      <section>
        <h2 className="mb-4 text-xl font-semibold">
          This Week
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <DataCard
            title="Workouts Completed"
            value={totalWorkouts}
            description="This week"
          />

          <DataCard
            title="Workout Duration"
            value={`${totalDuration} min`}
            description="Total this week"
          />

          <DataCard
            title="Current Streak"
            value={`${currentStreak} days 🔥`}
            description="Consecutive workout days"
          />

        </div>
      </section>

      {/* Next workout */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6">

        <p className="text-sm font-semibold text-emerald-400">
          YOUR NEXT WORKOUT
        </p>

        {nextWorkout ? (
          <>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              {nextWorkout.name}
            </h2>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              Get ready for your next training session!
            </p>

            <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-600 dark:text-slate-300">
              <p>Duration: {nextWorkout.duration} minutes</p>
              <p>Exercises: {nextWorkout.exercises}</p>
            </div>

            <Link to="/workout">
              <Button>
                Start Workout
              </Button>
            </Link>
          </>
        ) : (
          <>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
              No Upcoming Workouts
            </h2>

            <p className="mt-2 text-slate-500 dark:text-slate-400">
              You have no scheduled workouts. Add a new workout to get started.
            </p>

            <Link to="/workout">
              <Button>
                View Workouts
              </Button>
            </Link>
          </>
        )}

      </section>

      {/* Current routine */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5">

        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Current Routine
        </h2>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Push / Pull / Legs / Upper / Lower
        </p>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          A weekly routine focused on strength and fitness.
        </p>

        <Link
          to="/workout"
          className="mt-4 inline-block font-semibold text-emerald-400 hover:text-emerald-300"
        >
          View Workouts →
        </Link>

      </section>

    </div>
  )
}

export default Home
