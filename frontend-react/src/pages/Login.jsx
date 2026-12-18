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
    <div className="flex min-h-screen items-center justify-center p-4">
      <main className="w-full max-w-md space-y-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111C2E] p-6 sm:p-8">

        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold text-emerald-500">
            Fitness Planner
          </h1>

          <p className="text-sm text-slate-500 dark:text-[#94A3B8]">
            Welcome back! Please login to your account.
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

        <div className="text-center text-sm text-slate-500 dark:text-[#94A3B8]">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-emerald-500 hover:underline"
          >
            Register here
          </Link>
        </div>

      </main>
    </div>
  )
}

export default Login
