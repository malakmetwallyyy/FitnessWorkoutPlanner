import { useState, useContext } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import InputField from '../components/InputField'
import Button from '../components/Button'
import { validateLogin } from '../utils/validation'

function Login() {
  const { login } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()
  const location = useLocation()

  // The page the user wanted before being sent to login
  const from = location.state?.from || '/'

  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setValues({ ...values, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setFormError('')
  }

  function useDemoAccount() {
    setValues({ email: 'haifawehbe@gmail.com', password: 'Demo1234' })
    setErrors({})
    setFormError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()

    // 1) check the fields
    const found = validateLogin(values)
    setErrors(found)

    if (Object.keys(found).length > 0) {
      return
    }

    // 2) check the account
    const problem = await login(values.email, values.password)

    if (problem) {
      setFormError(problem)
      return
    }

    showToast('Welcome back.', 'success')
    navigate(from, { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <main className="w-full max-w-md space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">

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
            Fitness <span className="text-emerald-600 dark:text-emerald-400">Planner</span>
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Welcome back! Please login to your account.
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

          <InputField
            label="Password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
          />

          <Button type="submit" className="w-full py-3">
            Login
          </Button>

          <Button
            type="button"
            variant="outline"
            className="w-full py-3"
            onClick={useDemoAccount}
          >
            Use demo account
          </Button>

        </form>

        <div className="text-center text-sm text-slate-500 dark:text-slate-400">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
          >
            Register here
          </Link>
        </div>

      </main>
    </div>
  )
}

export default Login
