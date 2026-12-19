import { memo } from 'react'
import { Link } from 'react-router-dom'

// A single exercise card, memoized so it only re-renders when its own data changes.
const ExerciseCard = ({
  exercise,
  isFavourite,
  onToggleFavourite,
  onDelete
}) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

      <div className="relative h-48 bg-slate-100 dark:bg-slate-800">

        <img
          src={exercise.image}
          alt={exercise.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />

        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur dark:bg-slate-950/80 dark:text-emerald-400">
          {exercise.category}
        </span>

        <button
          type="button"
          onClick={onToggleFavourite}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${exercise.name} from favourites`
              : `Add ${exercise.name} to favourites`
          }
          className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg shadow-sm backdrop-blur transition-transform hover:scale-110 dark:bg-slate-950/80"
        >
          {isFavourite ? '❤️' : '🤍'}
        </button>

        <button
          type="button"
          onClick={onDelete}
          aria-label={`Delete ${exercise.name}`}
          className="absolute right-3 bottom-3 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-medium text-white backdrop-blur transition-colors hover:bg-red-600"
        >
          🗑 Delete
        </button>

      </div>

      <div className="space-y-3 p-5">

        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{exercise.name}</h2>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Target: {exercise.targetMuscles}
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          Difficulty: {exercise.difficulty}
        </p>

        <Link
          to={`/exercises/${exercise.id}`}
          className="block rounded-lg bg-emerald-500 px-4 py-3 text-center font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
        >
          View Details
        </Link>

      </div>
    </article>
  )
}

export default memo(ExerciseCard)
