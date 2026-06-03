import { Navigate } from 'react-router-dom'
import { useRequireAdmin } from '../Hooks/useRequireAdmin'

export default function AdminRoute({ children }) {
  const isAdmin = useRequireAdmin()
  if (!isAdmin) return <Navigate to="/public" replace />
  return children
}
