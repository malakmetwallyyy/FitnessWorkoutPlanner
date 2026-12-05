import { Navigate } from 'react-router-dom'

function ProtectedLayout({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" />
  }

  return children
}

export default ProtectedLayout