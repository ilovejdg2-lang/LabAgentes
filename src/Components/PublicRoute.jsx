import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

export default function PublicRoute({ children }) {
  const { user } = useContext(AuthContext)

  if (user) {
    return <Navigate to="/" replace />
  }

  return children
}
