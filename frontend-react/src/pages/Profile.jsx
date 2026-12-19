import { useContext } from 'react'
import { Link } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import Button from '../components/Button'

function Profile() {
  const { user } = useContext(AppContext)

  return (
    <div className="mx-auto max-w-4xl space-y-8">

      {/* Page heading */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          My Profile
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          View your personal information and fitness preferences.
        </p>
      </section>

      {/* Profile information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <div className="flex flex-wrap items-center gap-5">

          <img
            src={user.profileImage || '/media/haifa.jpg'}
            alt="Profile"
            className="h-28 w-28 rounded-full object-cover"
          />

          <div className="flex-1">

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {user.name}
            </h2>

            <p className="mt-1 text-slate-500 dark:text-slate-400">
              {user.email}
            </p>

            <p className="mt-2 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              Fitness Planner Member
            </p>

          </div>

          <Link to="/edit-profile">
            <Button>
              Edit Profile
            </Button>
          </Link>

        </div>

      </section>

      {/* Personal information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Personal Information
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Full Name
            </p>

            <p className="mt-1 font-medium text-slate-900 dark:text-white">
              {user.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Email Address
            </p>

            <p className="mt-1 break-words font-medium text-slate-900 dark:text-white">
              {user.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Age
            </p>

            <p className="mt-1 font-medium text-slate-900 dark:text-white">
              {user.age} years
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Gender
            </p>

            <p className="mt-1 font-medium text-slate-900 dark:text-white">
              {user.gender || 'Not specified'}
            </p>
          </div>

        </div>

      </section>

      {/* Fitness goal */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Your Current Fitness Goal
        </h2>

        <p className="mt-1 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
          {user.goal || 'Improve Overall Fitness'}
        </p>

        <Link
          to="/edit-profile"
          className="mt-2 inline-block text-sm font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
        >
          Goal Setting →
        </Link>

      </section>

      {/* Fitness information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20">

        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Fitness Information
        </h2>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          View your measurements and other fitness information.
        </p>

        <Link
          to="/measurements"
          className="mt-4 inline-block rounded-lg border border-slate-300 dark:border-slate-600 px-4 py-3 font-semibold text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-800"
        >
          View Measurements
        </Link>

      </section>

    </div>
  )
}

export default Profile
