
import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import ApiWarning from '../components/ApiWarning'

const inputClass =
  'w-full min-w-0 rounded-lg border border-slate-300 bg-white px-2 py-2 text-center text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500'

function Workout() {
  const navigate = useNavigate()
  const { addWorkout, exercises: libraryExercises, error } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)

  const [seconds, setSeconds] = useState(0)
  const [restSeconds, setRestSeconds] = useState(0)

  // Exercise picker state
  const [pickerOpen, setPickerOpen] = useState(false)
  const [pickValue, setPickValue] = useState('')
  const [customName, setCustomName] = useState('')
  const [pickerError, setPickerError] = useState('')

  const [exercises, setExercises] = useState([
    {
      id: 1,
      name: 'Barbell Bench Press',
      sets: [
        { id: 1, weight: 60, reps: 10, done: true },
        { id: 2, weight: 65, reps: 8, done: false }
      ]
    }
  ])

  // Workout timer
  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((current) => current + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Rest timer
  useEffect(() => {
    if (restSeconds <= 0) return

    const timer = setInterval(() => {
      setRestSeconds((current) => current - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [restSeconds])

  function formatTime(time) {
    const minutes = Math.floor(time / 60)
    const remainingSeconds = time % 60

    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
  }

  function updateSet(exerciseId, setId, field, value) {
    const updatedExercises = exercises.map((exercise) => {
      if (exercise.id === exerciseId) {
        return {
          ...exercise,
          sets: exercise.sets.map((set) => {
            if (set.id === setId) {
              return {
                ...set,
                [field]: value
              }
            }

            return set
          })
        }
      }

      return exercise
    })

    setExercises(updatedExercises)
  }

  function addSet(exerciseId) {
    const updatedExercises = exercises.map((exercise) => {
      if (exercise.id === exerciseId) {
        const previousSet = exercise.sets[exercise.sets.length - 1]

        return {
          ...exercise,
          // Start the new set with the previous weight/reps so it is quick to fill in
          sets: [
            ...exercise.sets,
            {
              id: Date.now(),
              weight: previousSet?.weight ?? '',
              reps: previousSet?.reps ?? '',
              done: false
            }
          ]
        }
      }

      return exercise
    })

    setExercises(updatedExercises)
  }

  function removeExercise(exerciseId) {
    setExercises((current) => current.filter((exercise) => exercise.id !== exerciseId))
  }

  // Exercises from the library that are not already in this workout
  const availableExercises = libraryExercises.filter((libraryExercise) => {
    return !exercises.some(
      (exercise) => exercise.name.toLowerCase() === libraryExercise.name.toLowerCase()
    )
  })

  function openPicker() {
    setPickerOpen(true)
    setPickValue('')
    setCustomName('')
    setPickerError('')
  }

  function closePicker() {
    setPickerOpen(false)
    setPickValue('')
    setCustomName('')
    setPickerError('')
  }

  function handleAddExercise(event) {
    event.preventDefault()

    let name = ''

    if (pickValue === 'custom') {
      name = customName.trim()
    } else if (pickValue) {
      const chosen = libraryExercises.find((item) => String(item.id) === pickValue)
      name = chosen ? chosen.name : ''
    }

    if (!name) {
      setPickerError('Choose an exercise from the list or type a custom name.')
      return
    }

    const alreadyAdded = exercises.some(
      (exercise) => exercise.name.toLowerCase() === name.toLowerCase()
    )

    if (alreadyAdded) {
      setPickerError('This exercise is already in your workout.')
      return
    }

    const now = Date.now()

    const newExercise = {
      id: now,
      name,
      // A brand-new exercise starts with one empty set instead of copied numbers
      sets: [
        { id: now + 1, weight: '', reps: '', done: false }
      ]
    }

    setExercises((current) => [...current, newExercise])
    closePicker()
  }

  async function endWorkout() {
    const today = new Date()
    const date = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-')

    const newWorkout = {
      id: Date.now(),
      name: 'Chest & Triceps Workout',
      date: date,
      duration: Math.max(1, Math.round(seconds / 60)),
      completed: true,
      exercises: exercises.length,
      muscleGroups: ['Chest', 'Triceps', 'Arms']
    }

    await addWorkout(newWorkout)

    showToast('Workout saved successfully.', 'success')

    navigate('/dashboard')
  }

  const totalSets = exercises.reduce((total, exercise) => total + exercise.sets.length, 0)

  return (
    <div className="mx-auto max-w-7xl space-y-6">

      <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400 md:text-4xl">
            Active Workout
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Chest &amp; Triceps Routine · {exercises.length} {exercises.length === 1 ? 'exercise' : 'exercises'} · {totalSets} {totalSets === 1 ? 'set' : 'sets'}
          </p>
        </div>

        <button
          onClick={endWorkout}
          className="rounded-lg bg-red-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-red-500"
        >
          End Workout
        </button>

      </header>

      {error && <ApiWarning message={error} />}

      <section className="grid grid-cols-2 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <div className="text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Workout Time
          </p>

          <p className="text-3xl font-bold text-slate-900 dark:text-white">
            {formatTime(seconds)}
          </p>
        </div>

        <div className="text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Rest Timer
          </p>

          <p className="text-3xl font-bold text-sky-600 dark:text-sky-400">
            {formatTime(restSeconds)}
          </p>

          <button
            onClick={() => setRestSeconds(90)}
            className="mt-2 text-sm font-medium text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Start 90-second rest
          </button>
        </div>

      </section>

      {exercises.map((exercise) => (
        <section
          key={exercise.id}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
        >

          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-semibold text-emerald-600 dark:text-emerald-400 md:text-2xl">
              {exercise.name}
            </h2>

            {exercises.length > 1 && (
              <button
                type="button"
                onClick={() => removeExercise(exercise.id)}
                aria-label={`Remove ${exercise.name} from workout`}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-red-500/40 dark:hover:bg-red-500/10 dark:hover:text-red-300"
              >
                Remove
              </button>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2 border-b border-slate-200 pb-2 text-center text-xs font-semibold text-slate-500 dark:border-slate-700 dark:text-slate-400 sm:gap-4 sm:text-sm">
            <div>Set</div>
            <div>Weight (kg)</div>
            <div>Reps</div>
            <div>Done</div>
          </div>

          {exercise.sets.map((set, index) => (
            <div
              key={set.id}
              className="grid grid-cols-4 items-center gap-2 text-center sm:gap-4"
            >

              <div className="font-bold text-slate-900 dark:text-white">
                {index + 1}
              </div>

              <div>
                <input
                  type="number"
                  min="0"
                  inputMode="decimal"
                  placeholder="0"
                  aria-label={`Set ${index + 1} weight in kg`}
                  value={set.weight}
                  onChange={(event) =>
                    updateSet(
                      exercise.id,
                      set.id,
                      'weight',
                      event.target.value === '' ? '' : Number(event.target.value)
                    )
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  placeholder="0"
                  aria-label={`Set ${index + 1} repetitions`}
                  value={set.reps}
                  onChange={(event) =>
                    updateSet(
                      exercise.id,
                      set.id,
                      'reps',
                      event.target.value === '' ? '' : Number(event.target.value)
                    )
                  }
                  className={inputClass}
                />
              </div>

              <div className="flex justify-center">
                <input
                  type="checkbox"
                  aria-label={`Mark set ${index + 1} as done`}
                  checked={set.done}
                  onChange={(event) =>
                    updateSet(
                      exercise.id,
                      set.id,
                      'done',
                      event.target.checked
                    )
                  }
                  className="h-5 w-5 accent-emerald-500"
                />
              </div>

            </div>
          ))}

          <button
            onClick={() => addSet(exercise.id)}
            className="mt-4 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            + Add Set
          </button>

        </section>
      ))}

      {pickerOpen ? (
        <form
          onSubmit={handleAddExercise}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20"
        >
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Add an exercise
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Pick an exercise from the library or add your own. It starts with one empty set.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="exercise-picker" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Exercise
              </label>

              <select
                id="exercise-picker"
                value={pickValue}
                onChange={(event) => {
                  setPickValue(event.target.value)
                  setPickerError('')
                }}
                className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              >
                <option value="">
                  {availableExercises.length === 0 ? 'All library exercises added' : 'Choose an exercise...'}
                </option>

                {availableExercises.map((item) => (
                  <option key={item.id} value={String(item.id)}>
                    {item.name} — {item.targetMuscles}
                  </option>
                ))}

                <option value="custom">Custom exercise...</option>
              </select>
            </div>

            {pickValue === 'custom' && (
              <div className="flex flex-col gap-2">
                <label htmlFor="custom-exercise-name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Exercise name
                </label>

                <input
                  id="custom-exercise-name"
                  type="text"
                  value={customName}
                  onChange={(event) => {
                    setCustomName(event.target.value)
                    setPickerError('')
                  }}
                  placeholder="e.g. Incline Dumbbell Press"
                  className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            )}
          </div>

          {pickerError && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {pickerError}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-lg bg-emerald-500 px-5 py-2.5 font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              Add Exercise
            </button>

            <button
              type="button"
              onClick={closePicker}
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={openPicker}
          className="w-full rounded-lg bg-emerald-500 px-4 py-4 text-lg font-bold text-slate-950 transition-colors hover:bg-emerald-400"
        >
          + Add Another Exercise
        </button>
      )}

    </div>
  )
}

export default Workout
