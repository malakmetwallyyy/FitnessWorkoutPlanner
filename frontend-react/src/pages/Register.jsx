import { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import InputField from '../components/InputField'
import Button from '../components/Button'
import { validateRegister } from '../utils/validation'

const selectClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 p-3 text-slate-900 dark:text-white outline-none focus:border-emerald-500'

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
    <div className="flex min-h-screen items-center justify-center p-4">
      <main className="my-8 w-full max-w-lg space-y-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111C2E] p-6 sm:p-8">

        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold text-emerald-500">
            Create Account
          </h1>

          <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
            Join us and start tracking your fitness journey.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">

          {formError && (
            <p
              role="alert"
              className="rounded-lg border border-red-400 bg-red-950/40 p-3 text-sm text-red-200"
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
              <label htmlFor="gender" className="font-medium text-slate-600 dark:text-slate-300">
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
              <label htmlFor="goal" className="font-medium text-slate-600 dark:text-slate-300">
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

        <div className="text-center text-sm text-slate-500 dark:text-[#94A3B8]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-emerald-500 hover:underline"
          >
            Login here
          </Link>
        </div>

      </main>
    </div>
  )
}

export default Register
