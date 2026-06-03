import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContext'

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <span className="brand-dot"></span>
      <span>LabAgentes</span>
    </div>
  )
}

export default function Navbar() {
  const { user } = useContext(AuthContext)
  const displayUser = user?.username

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <Link className="brand-link" to={user ? '/' : '/public'}>
          <BrandMark />
        </Link>
        <div className="topbar-links">
          {user && (
            <>
              <Link className="nav-link" to="/">
                Dashboard
              </Link>
              <span className="nav-user">{displayUser}</span>
            </>
          )}
          {!user && (
            <Link className="nav-link" to="/login">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
