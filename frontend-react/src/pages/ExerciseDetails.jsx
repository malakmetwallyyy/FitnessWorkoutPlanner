
import { useState, useEffect, useContext } from 'react'
import { Link, useParams } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import Button from '../components/Button'
import LoadingSpinner from '../components/LoadingSpinner'

function ExerciseDetails() {
  const { id } = useParams()
  const { exercises, loading } = useContext(AppContext)

  const exercise = exercises.find(
    (item) => item.id === Number(id)
  )

  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('exerciseFavourites')
    return saved ? JSON.parse(saved) : []
  })

  const [routine, setRoutine] = useState(() => {
    const saved = localStorage.getItem('exerciseRoutine')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(
      'exerciseFavourites',
      JSON.stringify(favourites)
    )
  }, [favourites])

  useEffect(() => {
    localStorage.setItem(
      'exerciseRoutine',
      JSON.stringify(routine)
    )
  }, [routine])

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl py-12">
        <LoadingSpinner text="Loading exercise details..." />
      </div>
    )
  }

  if (!exercise) {
    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Exercise Not Found</h1>
        <p className="text-slate-500 dark:text-slate-400">
          This exercise does not exist.
        </p>
        <Link to="/exercises" className="font-medium text-emerald-600 hover:underline dark:text-emerald-400">
          Back to Exercise Library
        </Link>
      </div>
    )
  }

  const isFavourite = favourites.includes(exercise.id)
  const isInRoutine = routine.includes(exercise.id)

  function toggleFavourite() {
    if (isFavourite) {
      setFavourites(favourites.filter((item) => item !== exercise.id))
    } else {
      setFavourites([...favourites, exercise.id])
    }
  }

  function toggleRoutine() {
    if (isInRoutine) {
      setRoutine(routine.filter((item) => item !== exercise.id))
    } else {
      setRoutine([...routine, exercise.id])
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">

      <Link
        to="/exercises"
        className="inline-block self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        ← Back to Library
      </Link>

      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-6">

        <div className="flex flex-col gap-6 md:flex-row">

          <img
            src={exercise.image}
            alt={exercise.name}
            className="h-48 w-full rounded-xl object-cover md:w-72"
          />

          <div className="flex-1 space-y-3">

            <span className="inline-block rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400">
              {exercise.category}
            </span>

            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              {exercise.name}
            </h1>

            <p className="text-slate-500 dark:text-slate-400">
              Target muscles: {exercise.targetMuscles}
            </p>

            <p className="text-slate-500 dark:text-slate-400">
              Equipment: {exercise.equipment}
            </p>

            <p className="text-slate-500 dark:text-slate-400">
              Difficulty: {exercise.difficulty}
            </p>

            <div className="flex flex-wrap gap-3">

              <Button onClick={toggleRoutine}>
                {isInRoutine ? '✓ Added to Routine' : '+ Add to Routine'}
              </Button>

              <button
                onClick={toggleFavourite}
                aria-pressed={isFavourite}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {isFavourite ? '❤️ In Favourites' : '🤍 Add to Favourites'}
              </button>

            </div>
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800" />

        <section>
          <h2 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
            Step-by-Step Instructions
          </h2>

          <ol className="list-inside list-decimal space-y-2 text-slate-600 dark:text-slate-300">
            {exercise.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
          <h2 className="mb-3 text-xl font-semibold text-amber-700 dark:text-amber-400">
            ⚠️ Safety Tips & Common Mistakes
          </h2>

          <ul className="list-inside list-disc space-y-2 text-slate-600 dark:text-slate-300">
            {exercise.safetyTips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </section>

      </article>
    </div>
  )
}

export default ExerciseDetails
