import { NavLink } from 'react-router-dom'

function Navbar() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Workouts', path: '/workout' },
    { name: 'Exercise Library', path: '/exercises' },
    { name: 'Profile', path: '/profile' },
  ]

  return (
    <nav className="bg-slate-900 border-b border-slate-700 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold text-emerald-400">
          Fitness Planner
        </h1>

        <div className="flex gap-6">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? 'text-emerald-400 font-semibold'
                  : 'text-slate-300 hover:text-emerald-400'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar