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
    <article className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">

      <div className="relative h-48 bg-slate-800">

        <img
          src={exercise.image}
          alt={exercise.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />

        <span className="absolute right-3 top-3 rounded-full bg-slate-950 px-3 py-1 text-sm text-emerald-400">
          {exercise.category}
        </span>

        <button
          onClick={onToggleFavourite}
          aria-label={
            isFavourite
              ? `Remove ${exercise.name} from favourites`
              : `Add ${exercise.name} to favourites`
          }
          className="absolute left-3 top-3 rounded-full bg-slate-950 px-3 py-2 text-xl"
        >
          {isFavourite ? '❤️' : '🤍'}
        </button>

        <button
          onClick={onDelete}
          aria-label={`Delete ${exercise.name}`}
          className="absolute right-3 bottom-3 rounded-full bg-red-900/60 px-2 py-1 text-xs text-red-300 hover:bg-red-600"
        >
          🗑️
        </button>

      </div>

      <div className="space-y-3 p-5">

        <h2 className="text-lg font-semibold">{exercise.name}</h2>

        <p className="text-sm text-slate-400">
          Target: {exercise.targetMuscles}
        </p>

        <p className="text-sm text-slate-400">
          Difficulty: {exercise.difficulty}
        </p>

        <Link
          to={`/exercises/${exercise.id}`}
          className="block rounded-lg bg-emerald-500 px-4 py-3 text-center font-semibold text-slate-950 hover:bg-emerald-400"
        >
          View Details
        </Link>

      </div>
    </article>
  )
}

export default memo(ExerciseCard)
