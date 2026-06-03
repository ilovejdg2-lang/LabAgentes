import { Route, Routes } from 'react-router-dom'
import AdminRoute from '../Components/AdminRoute'
import PrivateRoute from '../Components/PrivateRoute'
import PublicRoute from '../Components/PublicRoute'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import PublicLandingPage from '../pages/PublicLandingPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PrivateRoute>
            <AdminRoute>
              <HomePage />
            </AdminRoute>
          </PrivateRoute>
        }
      />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/public"
        element={
          <PublicRoute>
            <PublicLandingPage />
          </PublicRoute>
        }
      />
    </Routes>
  )
}
