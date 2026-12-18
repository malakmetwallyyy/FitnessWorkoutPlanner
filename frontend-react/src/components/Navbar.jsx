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

function Navbar() {
  const { user, logout } = useContext(AppContext)
  const { theme, toggleTheme } = useContext(ThemeContext)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  // NavLink tells us if the link is the current page
  function linkClass({ isActive }) {
    return `rounded px-1 py-2 focus-visible:outline-2 focus-visible:outline-emerald-400 ${
      isActive
        ? 'font-semibold text-emerald-400'
        : 'text-slate-300 hover:text-emerald-400'
    }`
  }

  function handleLogout() {
    logout()
    setOpen(false)
    navigate('/login')
  }

  return (
    <header className="border-b border-slate-700 bg-slate-900">
      <nav
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link to="/" className="text-xl font-bold text-emerald-400">
          Fitness Planner
        </Link>

        {/* Menu button (phones only) */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-menu"
          className="rounded-lg border border-slate-600 px-3 py-2 text-slate-100 md:hidden focus-visible:outline-2 focus-visible:outline-emerald-400"
        >
          {open ? 'Close menu' : 'Menu'}
        </button>

        <div
          id="nav-menu"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 text-sm md:flex md:w-auto md:flex-row md:items-center md:gap-5`}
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

          {user && (
            <>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-600 px-4 py-2 text-left text-slate-100 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                Log out
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-lg border border-slate-600 px-4 py-2 text-left text-slate-100 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-400 dark:bg-slate-800 dark:text-white"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar