
import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'

function Workout() {
  const navigate = useNavigate()
  const { addWorkout } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)

  const [seconds, setSeconds] = useState(0)
  const [restSeconds, setRestSeconds] = useState(0)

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
        return {
          ...exercise,
          sets: [
            ...exercise.sets,
            {
              id: Date.now(),
              weight: 0,
              reps: 0,
              done: false
            }
          ]
        }
      }

      return exercise
    })

    setExercises(updatedExercises)
  }

  function addExercise() {
    const newExercise = {
      id: Date.now(),
      name: 'Cable Triceps Pushdown',
      sets: [
        { id: 1, weight: 20, reps: 12, done: false }
      ]
    }

    setExercises([...exercises, newExercise])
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

  return (
    <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">

      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-b border-slate-200 dark:border-slate-700 pb-6">

        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-emerald-500">
            Active Workout
          </h1>

          <p className="text-slate-500 dark:text-[#94A3B8] mt-2">
            Chest & Triceps Routine
          </p>
        </div>

        <button
          onClick={endWorkout}
          className="bg-red-600 hover:bg-red-500 text-white font-semibold rounded-lg px-4 py-2"
        >
          End Workout
        </button>

      </header>

      <section className="bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-slate-700 rounded-xl p-5 grid grid-cols-2 gap-4">

        <div className="text-center">
          <p className="text-slate-500 dark:text-[#94A3B8] text-sm">
            Workout Time
          </p>

          <p className="text-3xl font-bold text-slate-900 dark:text-white">
            {formatTime(seconds)}
          </p>
        </div>

        <div className="text-center">
          <p className="text-slate-500 dark:text-[#94A3B8] text-sm">
            Rest Timer
          </p>

          <p className="text-3xl font-bold text-[#38BDF8]">
            {formatTime(restSeconds)}
          </p>

          <button
            onClick={() => setRestSeconds(90)}
            className="mt-2 text-sm text-emerald-400 hover:underline"
          >
            Start 90-second rest
          </button>
        </div>

      </section>

      {exercises.map((exercise) => (
        <section
          key={exercise.id}
          className="bg-white dark:bg-[#111C2E] border border-slate-200 dark:border-slate-700 rounded-xl p-5 space-y-4"
        >

          <h2 className="text-xl md:text-2xl font-semibold text-emerald-400">
            {exercise.name}
          </h2>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-slate-500 dark:text-[#94A3B8] text-xs sm:text-sm text-center font-semibold pb-2 border-b border-slate-200 dark:border-slate-700">
            <div>Set</div>
            <div>Weight (kg)</div>
            <div>Reps</div>
            <div>Done</div>
          </div>

          {exercise.sets.map((set, index) => (
            <div
              key={set.id}
              className="grid grid-cols-4 gap-2 sm:gap-4 items-center text-center"
            >

              <div className="font-bold text-slate-900 dark:text-white">
                {index + 1}
              </div>

              <div>
                <input
                  type="number"
                  min="0"
                  aria-label={`Set ${index + 1} weight in kg`}
                  value={set.weight}
                  onChange={(event) =>
                    updateSet(
                      exercise.id,
                      set.id,
                      'weight',
                      Number(event.target.value)
                    )
                  }
                  className="w-full min-w-0 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded px-2 py-2 text-center text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <input
                  type="number"
                  min="0"
                  aria-label={`Set ${index + 1} repetitions`}
                  value={set.reps}
                  onChange={(event) =>
                    updateSet(
                      exercise.id,
                      set.id,
                      'reps',
                      Number(event.target.value)
                    )
                  }
                  className="w-full min-w-0 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded px-2 py-2 text-center text-slate-900 dark:text-white"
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
                  className="w-5 h-5 accent-emerald-500"
                />
              </div>

            </div>
          ))}

          <button
            onClick={() => addSet(exercise.id)}
            className="w-full border border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg px-4 py-2 mt-4"
          >
            + Add Set
          </button>

        </section>
      ))}

      <button
        onClick={addExercise}
        className="w-full bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold rounded-lg px-4 py-4 text-lg"
      >
        + Add Another Exercise
      </button>

    </main>
  )
}

export default Workout
