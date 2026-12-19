
import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import ApiWarning from '../components/ApiWarning'

function Measurements() {
  const { measurements, addMeasurement, error } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)

  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    waist: '',
    chest: '',
    calories: '',
    date: new Date().toISOString().split('T')[0]
  })

  const [saved, setSaved] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value
    })

    setSaved(false)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const newMeasurement = {
      date: formData.date,
      weight: Number(formData.weight),
      height: formData.height ? Number(formData.height) : null,
      waist: formData.waist ? Number(formData.waist) : null,
      chest: formData.chest ? Number(formData.chest) : null,
      calories: formData.calories ? Number(formData.calories) : null
    }

    await addMeasurement(newMeasurement)

    setFormData({
      weight: '',
      height: '',
      waist: '',
      chest: '',
      calories: '',
      date: new Date().toISOString().split('T')[0]
    })

    showToast('Measurement saved.', 'success')
    setSaved(true)
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">

      {error && <ApiWarning message={error} />}

      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">TRACK YOUR PROGRESS</p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
            Body Measurements
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Record your weight, body measurements, and daily calories over time.
          </p>
        </div>

        <Link
          to="/profile"
          className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-center font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          ← Back to Profile
        </Link>
      </section>

      {saved && (
        <p
          className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
          role="status"
        >
          Measurement saved successfully!
        </p>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-6">

        <h2 className="mb-6 text-xl font-semibold md:text-2xl text-slate-900 dark:text-white">
          Log New Measurement
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <div className="space-y-2">
              <label htmlFor="weight" className="text-sm text-slate-500 dark:text-slate-400">
                Weight (kg) <span className="text-red-400">*</span>
              </label>

              <input
                id="weight"
                name="weight"
                type="number"
                step="0.1"
                min="0.1"
                value={formData.weight}
                onChange={handleChange}
                required
                placeholder="e.g. 78.5"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="height" className="text-sm text-slate-500 dark:text-slate-400">
                Height (cm)
              </label>

              <input
                id="height"
                name="height"
                type="number"
                min="1"
                value={formData.height}
                onChange={handleChange}
                placeholder="e.g. 178"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="waist" className="text-sm text-slate-500 dark:text-slate-400">
                Waist (cm)
              </label>

              <input
                id="waist"
                name="waist"
                type="number"
                step="0.1"
                min="0"
                value={formData.waist}
                onChange={handleChange}
                placeholder="e.g. 82"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="chest" className="text-sm text-slate-500 dark:text-slate-400">
                Chest (cm)
              </label>

              <input
                id="chest"
                name="chest"
                type="number"
                step="0.1"
                min="0"
                value={formData.chest}
                onChange={handleChange}
                placeholder="e.g. 100"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="calories" className="text-sm text-slate-500 dark:text-slate-400">
                Daily Calorie Intake (kcal)
              </label>

              <input
                id="calories"
                name="calories"
                type="number"
                min="0"
                value={formData.calories}
                onChange={handleChange}
                placeholder="e.g. 2400"
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="date" className="text-sm text-slate-500 dark:text-slate-400">
                Date of measurement <span className="text-red-400">*</span>
              </label>

              <input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
          >
            Save Measurement
          </button>

        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-6">

        <h2 className="mb-4 text-xl font-semibold text-slate-900 dark:text-white md:text-2xl">
          Previous Measurements
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">

            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Weight</th>
                <th className="px-4 py-3 font-medium">Height</th>
                <th className="px-4 py-3 font-medium">Waist</th>
                <th className="px-4 py-3 font-medium">Chest</th>
                <th className="px-4 py-3 font-medium">Calories</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">

              {measurements.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-4 py-6 text-center text-slate-500 dark:text-slate-400">
                    No measurements recorded yet.
                  </td>
                </tr>
              ) : (
                [...measurements]
                  .sort((a, b) => new Date(b.date) - new Date(a.date))
                  .map((measurement) => (
                    <tr key={measurement.id} className="hover:bg-slate-200/50 dark:hover:bg-slate-800/50">

                      <td className="px-4 py-3 font-medium text-emerald-600 dark:text-emerald-400">
                        {measurement.date}
                      </td>

                      <td className="px-4 py-3 text-slate-900 dark:text-white">
                        {measurement.weight} kg
                      </td>

                      <td className="px-4 py-3 text-slate-900 dark:text-white">
                        {measurement.height ?? '—'}{measurement.height ? ' cm' : ''}
                      </td>

                      <td className="px-4 py-3 text-slate-900 dark:text-white">
                        {measurement.waist ?? '—'}{measurement.waist ? ' cm' : ''}
                      </td>

                      <td className="px-4 py-3 text-slate-900 dark:text-white">
                        {measurement.chest ?? '—'}{measurement.chest ? ' cm' : ''}
                      </td>

                      <td className="px-4 py-3 text-slate-900 dark:text-white">
                        {measurement.calories ?? '—'}{measurement.calories != null ? ' kcal' : ''}
                      </td>

                    </tr>
                  ))
              )}

            </tbody>
          </table>
        </div>
      </section>

    </div>
  )
}

export default Measurements
