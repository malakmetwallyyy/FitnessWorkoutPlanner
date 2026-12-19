import { useContext, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ToastContext } from '../components/ToastProvider'
import Button from '../components/Button'
import InputField from '../components/InputField'

function EditProfile() {
  const { user, updateUser } = useContext(AppContext)
  const { showToast } = useContext(ToastContext)

  const navigate = useNavigate()

  // Store form information
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [age, setAge] = useState(user.age)
  const [gender, setGender] = useState(user.gender || '')
  const [goal, setGoal] = useState(
    user.goal || 'Improve Overall Fitness'
  )

  // Save changes
  async function handleSubmit(event) {
    event.preventDefault()

    const updatedUser = {
      ...user,
      name: name.trim(),
      email: email.trim(),
      age: Number(age),
      gender: gender,
      goal: goal
    }

    await updateUser(updatedUser)

    showToast('Profile updated.', 'success')
    navigate('/profile')
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">

      {/* Page heading */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Edit Profile
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Update your personal information and fitness goals.
        </p>
      </section>

      {/* Edit form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <form onSubmit={handleSubmit} className="space-y-5">

          <InputField
            label="Full Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
            required
          />

          <InputField
            label="Email Address"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
          />

          <InputField
            label="Age"
            type="number"
            value={age}
            onChange={(event) => setAge(event.target.value)}
            placeholder="Enter your age"
            required
          />

          {/* Gender */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Gender
            </label>

            <select
              value={gender}
              onChange={(event) => setGender(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              required
            >
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>

          </div>

          {/* Fitness goal */}
          <div className="flex flex-col gap-2">

            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Fitness Goal
            </label>

            <select
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
              required
            >
              <option value="Lose Weight">Lose Weight</option>
              <option value="Build Muscle">Build Muscle</option>
              <option value="Improve Overall Fitness">
                Improve Overall Fitness
              </option>
            </select>

          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-3">

            <Button type="submit">
              Save Changes
            </Button>

            <Link
              to="/profile"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Cancel
            </Link>

          </div>

        </form>

      </section>

    </div>
  )
}

export default EditProfile
