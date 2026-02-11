import { use } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { Store } from '../store/Store'

export default function ProtectedRoute() {
  const {
    state: { userInfo },
  } = use(Store)
  if (userInfo) {
    return <Outlet />
  } else {
    return <Navigate to="/signin" />
  }
}
