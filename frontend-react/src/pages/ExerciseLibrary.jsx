import { useState, useEffect, useMemo, useCallback, useContext } from 'react'
import { useSearchParams } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import ConfirmModal from '../components/ConfirmModal'
import ExerciseCard from '../components/ExerciseCard'

function ExerciseLibrary() {
  const { exercises, loading, error, deleteExercise } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)
  const [searchParams, setSearchParams] = useSearchParams()

  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [sort, setSort] = useState(searchParams.get('sort') || 'name')
  const [showFavourites, setShowFavourites] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const [favourites, setFavourites] = useState(() => {
    const saved = localStorage.getItem('exerciseFavourites')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('exerciseFavourites', JSON.stringify(favourites))
  }, [favourites])

  // Keep the URL in sync with the current filters so views are bookmarkable
  useEffect(() => {
    const params = new URLSearchParams()
    if (search) params.set('search', search)
    if (category && category !== 'All') params.set('category', category)
    if (sort && sort !== 'name') params.set('sort', sort)
    setSearchParams(params)
  }, [search, category, sort, setSearchParams])

  const toggleFavourite = useCallback((id) => {
    setFavourites((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id)
      }
      return [...current, id]
    })
  }, [])

  const handleDelete = useCallback((id) => {
    setDeleteId(id)
  }, [])

  const confirmDelete = useCallback(async () => {
    if (!deleteId) return
    await deleteExercise(deleteId)
    setDeleteId(null)
    showToast('Exercise deleted.', 'success')
  }, [deleteId, deleteExercise, showToast])

  // Memoized filtering / sorting so the list does not recompute on every render
  const filteredExercises = useMemo(() => {
    let result = exercises.filter((exercise) => {
      const matchesSearch =
        exercise.name.toLowerCase().includes(search.toLowerCase()) ||
        exercise.targetMuscles.toLowerCase().includes(search.toLowerCase())

      const matchesCategory = category === 'All' || exercise.category === category

      const matchesFavourite = !showFavourites || favourites.includes(exercise.id)

      return matchesSearch && matchesCategory && matchesFavourite
    })

    if (sort === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    } else if (sort === 'difficulty') {
      const levels = { Beginner: 1, Intermediate: 2, Advanced: 3 }
      result = [...result].sort((a, b) => levels[a.difficulty] - levels[b.difficulty])
    }

    return result
  }, [exercises, search, category, sort, showFavourites, favourites])

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl">
        <PageHeader title="Exercise Library" description="Search and filter exercises to build your next workout." />
        <LoadingSpinner text="Loading exercises from the server..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader title="Exercise Library" description="Search and filter exercises to build your next workout." />
        <section className="rounded-xl border border-red-500/30 bg-red-900/20 p-6 text-red-200">
          {error}
        </section>
      </div>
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
          className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white"
          aria-label="Search exercises"
        />

        <div className="flex flex-wrap gap-3">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg p-3 text-slate-900 dark:text-white"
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
            className="bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg p-3 text-slate-900 dark:text-white"
            aria-label="Sort exercises"
          >
            <option value="name">Sort by Name</option>
            <option value="difficulty">Sort by Difficulty</option>
          </select>

          <button
            onClick={() => setShowFavourites(!showFavourites)}
            className="rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-3 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            {showFavourites ? '⭐ Showing Favourites' : '⭐ View Favourites'}
          </button>

        </div>
      </section>

      {/* Exercise cards */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {filteredExercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            isFavourite={favourites.includes(exercise.id)}
            onToggleFavourite={() => toggleFavourite(exercise.id)}
            onDelete={() => handleDelete(exercise.id)}
          />
        ))}

        {filteredExercises.length === 0 && (
          <p className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-6 text-center text-slate-500 dark:text-slate-400 sm:col-span-2 lg:col-span-3">
            No exercises found. Try changing your search or filters.
          </p>
        )}

      </section>

      <ConfirmModal
        isOpen={deleteId !== null}
        onConfirm={confirmDelete}
        onClose={() => setDeleteId(null)}
        title="Delete exercise?"
        confirmLabel="Delete"
      />

    </div>
  )
}

export default ExerciseLibrary
