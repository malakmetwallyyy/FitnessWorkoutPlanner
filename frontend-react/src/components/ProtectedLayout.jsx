import { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

import { AppContext } from '../context/AppContext'
import Navbar from './Navbar'
import Footer from './Footer'

function ProtectedLayout() {
  const { user } = useContext(AppContext)
  const location = useLocation()

  // Not logged in: go to login and remember the page the user wanted
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main
        key={location.pathname}
        className="page-fade mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default ProtectedLayout
