
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ allowedRoles }) {
  const token =
    localStorage.getItem('token') ||
    sessionStorage.getItem('token')

  const storedUser =
    localStorage.getItem('user') ||
    sessionStorage.getItem('user')

  // Check whether the user is logged in
  if (!token || !storedUser) {
    return <Navigate to="/login" replace />
  }

  let user

  try {
    user = JSON.parse(storedUser)
  } catch (error) {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')

    return <Navigate to="/login" replace />
  }

  // Check user role
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
