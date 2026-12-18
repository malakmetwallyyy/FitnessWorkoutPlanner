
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
        <Link to="/exercises" className="text-emerald-400">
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
        className="inline-block rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-3 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800"
      >
        ← Back to Library
      </Link>

      <article className="space-y-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 sm:p-6">

        <div className="flex flex-col gap-6 md:flex-row">

          <img
            src={exercise.image}
            alt={exercise.name}
            className="h-48 w-full rounded-xl object-cover md:w-72"
          />

          <div className="flex-1 space-y-3">

            <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-400">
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
                className="rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-2 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                {isFavourite ? '❤️ In Favourites' : '🤍 Add to Favourites'}
              </button>

            </div>
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-700" />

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

        <section className="rounded-xl border border-amber-500/40 bg-slate-200/60 dark:bg-slate-800/60 p-4">
          <h2 className="mb-3 text-xl font-semibold text-amber-400">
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
