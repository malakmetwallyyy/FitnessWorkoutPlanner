import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import InputField from '../components/InputField'
import Button from '../components/Button'
import { validateRegister } from '../utils/validation'

const selectClass =
  'w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white'

function Register() {
  const { register } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const [values, setValues] = useState({
    fullName: '',
    dob: '',
    gender: 'Female',
    goal: 'Improve Overall Fitness',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  // Today's date, so the user can't pick a future birthday
  const today = new Date().toISOString().split('T')[0]

  function handleChange(event) {
    const { name, value } = event.target

    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setFormError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    // 1) check the fields
    const found = validateRegister(values)
    setErrors(found)

    if (Object.keys(found).length > 0) {
      return
    }

    // 2) create the account
    const problem = await register(values)

    if (problem) {
      setFormError(problem)
      return
    }

    showToast('Account created.', 'success')
    navigate('/', { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <main className="w-full max-w-lg space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">

        <div className="space-y-3 text-center">
          <span
            aria-hidden="true"
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/30"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-6 w-6">
              <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
            </svg>
          </span>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Create <span className="text-emerald-600 dark:text-emerald-400">Account</span>
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Join us and start tracking your fitness journey.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">

          {formError && (
            <p
              role="alert"
              className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-950/30 dark:text-red-300"
            >
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Full Name"
              name="fullName"
              autoComplete="name"
              placeholder="John Doe"
              value={values.fullName}
              onChange={handleChange}
              error={errors.fullName}
            />

            <InputField
              label="Date of Birth"
              name="dob"
              type="date"
              max={today}
              value={values.dob}
              onChange={handleChange}
              error={errors.dob}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="gender" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Gender
              </label>

              <select
                id="gender"
                name="gender"
                value={values.gender}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="goal" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Fitness Goal
              </label>

              <select
                id="goal"
                name="goal"
                value={values.goal}
                onChange={handleChange}
                className={selectClass}
              >
                <option value="Lose Weight">Lose Weight</option>
                <option value="Build Muscle">Build Muscle</option>
                <option value="Improve Overall Fitness">Improve Overall Fitness</option>
              </select>
            </div>
          </div>

          <InputField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InputField
              label="Password"
              name="password"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              hint="At least 8 characters, letters and numbers."
              value={values.password}
              onChange={handleChange}
              error={errors.password}
            />

            <InputField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />
          </div>

          <Button type="submit" className="mt-2 w-full py-3">
            Create Account
          </Button>

        </form>

        <div className="text-center text-sm text-slate-500 dark:text-slate-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Login here
          </Link>
        </div>

      </main>
    </div>
  )
}

export default Register
