import { useState, useContext } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import { ThemeContext } from '../context/ThemeContext'

const links = [
  { name: 'Home', path: '/', end: true },
  { name: 'Dashboard', path: '/dashboard' },
  { name: 'Workouts', path: '/workout' },
  { name: 'Exercise Library', path: '/exercises' },
  { name: 'Profile', path: '/profile' }
]

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  )
}

function Navbar() {
  const { user, logout } = useContext(AppContext)
  const { theme, setTheme } = useContext(ThemeContext)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  // NavLink tells us if the link is the current page
  function linkClass({ isActive }) {
    return `rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
      isActive
        ? 'bg-emerald-500/10 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`
  }

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/login')
  }

  const themeButtonClass = (isActive) =>
    `flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
      isActive
        ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/80 dark:bg-slate-700 dark:text-white dark:ring-slate-600'
        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <nav
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 rounded-lg text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-slate-950 shadow-sm shadow-emerald-500/30"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-5 w-5">
              <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
            </svg>
          </span>
          <span>
            Fitness <span className="text-emerald-600 dark:text-emerald-400">Planner</span>
          </span>
        </Link>

        {/* Menu button (phones only) */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-menu"
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
        >
          {open ? 'Close menu' : 'Menu'}
        </button>

        <div
          id="nav-menu"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 border-t border-slate-100 pt-3 text-sm md:flex md:w-auto md:flex-row md:items-center md:gap-1.5 md:border-0 md:pt-0`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mt-2 flex items-center gap-2 md:ml-2 md:mt-0">
            {/* Light / dark mode switch */}
            <div
              role="group"
              aria-label="Colour theme"
              className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={themeButtonClass(theme === 'light')}
              >
                <SunIcon />
                Light
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={themeButtonClass(theme === 'dark')}
              >
                <MoonIcon />
                Dark
              </button>
            </div>

            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-red-500/40 dark:hover:bg-red-500/10 dark:hover:text-red-300"
              >
                Log out
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
