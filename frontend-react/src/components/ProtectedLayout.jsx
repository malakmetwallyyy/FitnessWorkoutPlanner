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
    <>
      <Navbar />

      <main
        key={location.pathname}
        className="page-fade mx-auto min-h-screen max-w-7xl p-4 sm:p-6 lg:p-8"
      >
        <Outlet />
      </main>

      <Footer />
    </>
  )
}

export default ProtectedLayout