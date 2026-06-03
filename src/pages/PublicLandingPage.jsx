import { Link } from 'react-router-dom'

export default function PublicLandingPage() {
  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">LabAgentes</p>
        <h1 className="title">Inicia sesion</h1>
        <p className="subtitle">Conoce los libros y explora la plataforma.</p>
        <Link className="btn btn-primary" to="/login">
          Ir a login
        </Link>
      </section>
    </main>
  )
}
