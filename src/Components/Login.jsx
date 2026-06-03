import { useContext, useRef } from 'react'

import { Link } from 'react-router-dom'

import { useNavigate } from 'react-router-dom'

import { AuthContext } from '../Context/AuthContext'



export default function Login() {

  const { login, loginLoading, loginError, loginErrorMessage, rememberMe, setRememberMe } =

    useContext(AuthContext)

  const usernameRef = useRef(null)

  const passwordRef = useRef(null)

  const navigate = useNavigate()



  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await login(usernameRef.current.value, passwordRef.current.value, { rememberMe })

      navigate('/', { replace: true })

    } catch {


    }

  }



  return (

    <main className="page">

      <section className="card auth-card">

        <p className="eyebrow">Acceso seguro</p>

        <h1 className="title">Iniciar sesion</h1>

        <p className="subtitle">Ingresa tu usuario y contrasena.</p>



        <form onSubmit={handleSubmit} className="auth-form">

          <label className="field">

            <span>Usuario</span>

            <input ref={usernameRef} type="text" placeholder="Ingresa tu usuario" required />

          </label>



          <label className="field">

            <span>Contrasena</span>

            <input

              ref={passwordRef}

              type="password"

              placeholder="Ingresa tu contrasena"

              required

            />

          </label>



          <label className="remember-toggle">

            <input

              type="checkbox"

              checked={rememberMe}

              onChange={(e) => setRememberMe(e.target.checked)}

            />

            <span>Recordarme en este dispositivo</span>

          </label>



          <button type="submit" disabled={loginLoading} className="btn btn-primary">

            {loginLoading ? 'Ingresando...' : 'Ingresar'}

          </button>



          {loginError && <p className="error-msg">{loginErrorMessage}</p>}

        </form>



        <Link to="/public" className="ghost-link">

          Volver al inicio publico

        </Link>

      </section>

    </main>

  )

}


