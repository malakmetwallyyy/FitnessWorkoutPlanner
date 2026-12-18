import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

import { AppContext } from '../context/AppContext'

function PublicRoute() {
  const { user } = useContext(AppContext)

  // Already logged in: no need to see login or register
  if (user) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default PublicRoute