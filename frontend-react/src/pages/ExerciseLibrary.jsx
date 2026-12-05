
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import exercisesData from '../data/exercises'
import PageHeader from '../components/PageHeader'

function ExerciseLibrary() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('name')
  const [showFavourites, setShowFavourites] = useState(false)

  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('exerciseFavourites')
    return saved ? JSON.parse(saved) : []
  })

  // Save favourites
  useEffect(() => {
    localStorage.setItem(
      'exerciseFavourites',
      JSON.stringify(favourites)
    )
  }, [favourites])

  // Add or remove a favourite
  function toggleFavourite(id) {
    if (favourites.includes(id)) {
      setFavourites(favourites.filter((item) => item !== id))
    } else {
      setFavourites([...favourites, id])
    }
  }

  // Filter exercises
  let filteredExercises = exercisesData.filter((exercise) => {
    const matchesSearch =
      exercise.name.toLowerCase().includes(search.toLowerCase()) ||
      exercise.targetMuscles.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || exercise.category === category

    const matchesFavourite =
      !showFavourites || favourites.includes(exercise.id)

    return matchesSearch && matchesCategory && matchesFavourite
  })

  // Sort exercises
  if (sort === 'name') {
    filteredExercises.sort((a, b) =>
      a.name.localeCompare(b.name)
    )
  } else if (sort === 'difficulty') {
    const levels = {
      Beginner: 1,
      Intermediate: 2,
      Advanced: 3
    }

    filteredExercises.sort((a, b) =>
      levels[a.difficulty] - levels[b.difficulty]
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      <PageHeader
        title="Exercise Library"
        description="Search and filter exercises to build your next workout."
      />

      {/* Search and filters */}
      <section className="space-y-4">

        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises..."
          className="w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-3 text-slate-100"
          aria-label="Search exercises"
        />

        <div className="flex flex-wrap gap-3">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-3"
            aria-label="Filter by muscle group"
          >
            <option value="All">All Muscle Groups</option>
            <option value="Chest">Chest</option>
            <option value="Back">Back</option>
            <option value="Legs">Legs</option>
            <option value="Shoulders">Shoulders</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-3"
            aria-label="Sort exercises"
          >
            <option value="name">Sort by Name</option>
            <option value="difficulty">Sort by Difficulty</option>
          </select>

          <button
            onClick={() => setShowFavourites(!showFavourites)}
            className="rounded-lg border border-slate-600 px-4 py-3 hover:bg-slate-800"
          >
            {showFavourites ? '⭐ Showing Favourites' : '⭐ View Favourites'}
          </button>

        </div>
      </section>

      {/* Exercise cards */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {filteredExercises.map((exercise) => (
          <article
            key={exercise.id}
            className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900"
          >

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
                onClick={() => toggleFavourite(exercise.id)}
                aria-label={
                  favourites.includes(exercise.id)
                    ? `Remove ${exercise.name} from favourites`
                    : `Add ${exercise.name} to favourites`
                }
                className="absolute left-3 top-3 rounded-full bg-slate-950 px-3 py-2 text-xl"
              >
                {favourites.includes(exercise.id) ? '❤️' : '🤍'}
              </button>

            </div>

            <div className="space-y-3 p-5">

              <h2 className="text-lg font-semibold">
                {exercise.name}
              </h2>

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
        ))}

        {filteredExercises.length === 0 && (
          <p className="rounded-xl border border-slate-700 bg-slate-900 p-6 text-center text-slate-400 sm:col-span-2 lg:col-span-3">
            No exercises found. Try changing your search or filters.
          </p>
        )}

      </section>

    </div>
  )
}

export default ExerciseLibrary
