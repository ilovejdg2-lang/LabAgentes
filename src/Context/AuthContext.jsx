import { createContext, useEffect, useMemo, useState } from 'react'
import { useLogin } from '../Hooks/useLogin'
import { decodeToken, client as axiosClient } from '../Services/AuthService'

export const AuthContext = createContext(null)

const AUTH_STORAGE_KEY = 'authToken'
const AUTH_SESSION_KEY = 'authTokenSession'
const REMEMBER_KEY = 'rememberMe'
const USERNAME_CLAIM =
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'
const ROLE_CLAIM = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loginErrorMessage, setLoginErrorMessage] = useState('')
  const [rememberMe, setRememberMe] = useState(true)

  const {
    mutateAsync: loginMutation,
    isPending: isLoading,
    isError,
  } = useLogin()

  const login = async (username, password, options = {}) => {
    const persist = options.rememberMe ?? rememberMe
    try {
      const newToken = await loginMutation({ username, password })
      if (persist) {
        localStorage.setItem(AUTH_STORAGE_KEY, newToken)
        sessionStorage.removeItem(AUTH_SESSION_KEY)
      } else {
        sessionStorage.setItem(AUTH_SESSION_KEY, newToken)
        localStorage.removeItem(AUTH_STORAGE_KEY)
      }
      localStorage.setItem(REMEMBER_KEY, String(persist))
      axiosClient.defaults.headers.common.Authorization = `Bearer ${newToken}`
      setToken(newToken)

      const data = decodeToken(newToken)
      const claimUsername = data?.[USERNAME_CLAIM] ?? data?.unique_name ?? username
      setUser({
        username: claimUsername,
        role: data?.[ROLE_CLAIM] ?? null,
        ...data,
      })
      setRememberMe(persist)
      setLoginErrorMessage('')
      return data
    } catch (error) {
      const status = error?.response?.status
      if (status === 401) {
        setLoginErrorMessage('Usuario o contrasena incorrectos')
      } else {
        setLoginErrorMessage('No se pudo conectar con el backend de autenticacion')
      }
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    sessionStorage.removeItem(AUTH_SESSION_KEY)
    delete axiosClient.defaults.headers.common.Authorization
    setToken(null)
    setUser(null)
  }

  useEffect(() => {
    const storedRemember = localStorage.getItem(REMEMBER_KEY)
    if (storedRemember === 'false') setRememberMe(false)

    const stored = localStorage.getItem(AUTH_STORAGE_KEY) ?? sessionStorage.getItem(AUTH_SESSION_KEY)
    if (!stored) return

    try {
      const data = decodeToken(stored)
      const nowInSeconds = Math.floor(Date.now() / 1000)

      if (typeof data?.exp === 'number' && data.exp <= nowInSeconds) {
        localStorage.removeItem(AUTH_STORAGE_KEY)
        return
      }

      setToken(stored)
      axiosClient.defaults.headers.common.Authorization = `Bearer ${stored}`
      setUser({
        username: data?.[USERNAME_CLAIM] ?? data?.unique_name ?? null,
        role: data?.[ROLE_CLAIM] ?? null,
        ...data,
      })
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY)
      sessionStorage.removeItem(AUTH_SESSION_KEY)
    }
  }, [])

  useEffect(() => {
    if (!token || !user?.exp) return
    const msUntilExpiry = user.exp * 1000 - Date.now()
    if (msUntilExpiry <= 0) {
      logout()
      return
    }

    const timeoutId = window.setTimeout(() => {
      logout()
      setLoginErrorMessage('Tu sesion expiro. Inicia sesion nuevamente.')
    }, msUntilExpiry)

    return () => window.clearTimeout(timeoutId)
  }, [token, user])

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      loginLoading: isLoading,
      loginError: isError,
      loginErrorMessage,
      rememberMe,
      setRememberMe,
    }),
    [isError, isLoading, loginErrorMessage, rememberMe, token, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
