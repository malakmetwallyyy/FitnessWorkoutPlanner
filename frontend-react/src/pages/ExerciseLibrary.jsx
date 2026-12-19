import { useState, useEffect, useMemo, useCallback, useContext, useRef } from 'react'
import { useSearchParams, useLocation } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import PageHeader from '../components/PageHeader'
import LoadingSpinner from '../components/LoadingSpinner'
import ConfirmModal from '../components/ConfirmModal'
import ExerciseCard from '../components/ExerciseCard'
import ApiWarning from '../components/ApiWarning'
import useDebounce from '../hooks/useDebounce'
import useLocalStorage from '../hooks/useLocalStorage'

const SEARCH_DEBOUNCE_MS = 300

function ExerciseLibrary() {
  const { exercises, loading, error, deleteExercise } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const searchInputRef = useRef(null)

  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [sort, setSort] = useState(searchParams.get('sort') || 'name')
  const [showFavourites, setShowFavourites] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  // Custom hooks:
  // - useDebounce delays filtering until the user pauses typing.
  // - useLocalStorage keeps favourites in sync with localStorage.
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS)
  const [favourites, setFavourites] = useLocalStorage('exerciseFavourites', [])

  // Focus the search box when the user presses Ctrl+K (KeyboardShortcuts
  // navigates here with state.focusSearch = true).
  useEffect(() => {
    if (location.state?.focusSearch) {
      searchInputRef.current?.focus()
    }
  }, [location])

  // Keep the URL in sync with the current filters so views are bookmarkable
  useEffect(() => {
    const params = new URLSearchParams()
    if (debouncedSearch) params.set('search', debouncedSearch)
    if (category && category !== 'All') params.set('category', category)
    if (sort && sort !== 'name') params.set('sort', sort)
    setSearchParams(params, { replace: true })
  }, [debouncedSearch, category, sort, setSearchParams])

  const toggleFavourite = useCallback(
    (id) => {
      setFavourites((current) => {
        if (current.includes(id)) {
          return current.filter((item) => item !== id)
        }
        return [...current, id]
      })
    },
    [setFavourites]
  )

  const handleDelete = useCallback((id) => {
    setDeleteId(id)
  }, [])

  const confirmDelete = useCallback(async () => {
    if (!deleteId) return

    const id = deleteId
    setDeleteId(null)

    const deleted = await deleteExercise(id)

    if (deleted) {
      showToast('Exercise deleted.', 'success')
    } else {
      showToast('Could not delete the exercise. It was restored.', 'error')
    }
  }, [deleteId, deleteExercise, showToast])

  // Memoized filtering / sorting so the list does not recompute on every render
  const filteredExercises = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()

    let result = exercises.filter((exercise) => {
      const matchesSearch =
        exercise.name.toLowerCase().includes(query) ||
        exercise.targetMuscles.toLowerCase().includes(query)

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
  }, [exercises, debouncedSearch, category, sort, showFavourites, favourites])

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl">
        <PageHeader title="Exercise Library" description="Search and filter exercises to build your next workout." />
        <LoadingSpinner text="Loading exercises from the server..." />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      <PageHeader
        title="Exercise Library"
        description="Search and filter exercises to build your next workout."
      />

      {error && <ApiWarning message={error} />}

      {/* Search and filters */}
      <section className="space-y-4">

        <input
          ref={searchInputRef}
          id="exercise-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search exercises..."
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
          aria-label="Search exercises"
        />

        <div className="flex flex-wrap gap-3">

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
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
            className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
            aria-label="Sort exercises"
          >
            <option value="name">Sort by Name</option>
            <option value="difficulty">Sort by Difficulty</option>
          </select>

          <button
            onClick={() => setShowFavourites(!showFavourites)}
            aria-pressed={showFavourites}
            className={`rounded-lg border px-4 py-3 font-medium transition-colors ${
              showFavourites
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
            }`}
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
          <p className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-slate-500 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 sm:col-span-2 lg:col-span-3">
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
