import { useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'

const ROLE_CLAIM = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'

export function useRequireAdmin() {
  const { user } = useContext(AuthContext)
  const role = user?.role ?? user?.[ROLE_CLAIM]
  return role === 'admin'
}
