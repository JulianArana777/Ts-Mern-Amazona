import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { Store } from '../store/Store'

export default function ProtectedRoute() {
  const {
    state: { userInfo },
  } = useContext(Store)

  if (userInfo && userInfo.isAdmin) {
    return <Outlet />
  } else {
    return <Navigate to="/signin" />
  }
}
