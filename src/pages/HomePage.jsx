import { useContext, useState } from 'react'
import { AuthContext } from '../Context/AuthContext'
import { useCreateLibrary, useLibraries } from '../Hooks/useLibraries'
import { useBooksByLibrary, useCreateBook } from '../Hooks/useBooks'
import { useRequireAdmin } from '../Hooks/useRequireAdmin'

function LibraryBooks({ libraryId }) {
  const { data: books, isLoading, isError } = useBooksByLibrary(libraryId)
  const { mutateAsync: createBook, isPending } = useCreateBook()
  const [bookName, setBookName] = useState('')
  const [bookCategory, setBookCategory] = useState('')

  const handleAddBook = async (e) => {
    e.preventDefault()
    if (!bookName.trim() || !bookCategory.trim()) return

    await createBook({
      libraryId,
      name: bookName.trim(),
      category: bookCategory.trim(),
    })

    setBookName('')
    setBookCategory('')
  }

  return (
    <div className="books-section">
      <h3 className="books-title">Libros</h3>

      <form className="book-form" onSubmit={handleAddBook}>
        <input
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
          placeholder="Nombre del libro"
          required
        />
        <input
          value={bookCategory}
          onChange={(e) => setBookCategory(e.target.value)}
          placeholder="Categoria"
          required
        />
        <button type="submit" className="btn btn-primary" disabled={isPending}>
          {isPending ? 'Guardando...' : 'Agregar libro'}
        </button>
      </form>

      {isLoading && <p className="libraries-msg">Cargando libros...</p>}
      {isError && <p className="error-msg">No se pudieron cargar los libros.</p>}

      {!isLoading && !isError && (
        <ul className="books-list">
          {books?.length ? (
            books.map((book) => (
              <li key={book.id ?? `${book.name}-${book.category}`} className="book-item">
                <strong>{book.name}</strong>
                <span>{book.category}</span>
              </li>
            ))
          ) : (
            <li className="libraries-msg">Esta libreria aun no tiene libros.</li>
          )}
        </ul>
      )}
    </div>
  )
}

export default function HomePage() {
  const { user, logout } = useContext(AuthContext)
  const isAdmin = useRequireAdmin()
  const { data: libraries, isLoading, isError, error } = useLibraries()
  const { mutateAsync: addLibrary, isPending: isAdding } = useCreateLibrary()
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')

  const roleClaim = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
  const role = user?.[roleClaim] ?? 'sin rol'

  const handleAddLibrary = async (e) => {
    e.preventDefault()
    if (!name.trim() || !location.trim()) return

    await addLibrary({ name: name.trim(), location: location.trim() })
    setName('')
    setLocation('')
  }

  return (
    <main className="page">
      <section className="card">
        <p className="eyebrow">Panel privado</p>
        <h1 className="title">Bienvenida a tu espacio</h1>
        <p className="subtitle">Tu sesion ya esta autenticada y lista para trabajar.</p>

        <div className="user-grid">
          <article className="user-chip">
            <span className="chip-label">Usuario</span>
            <strong>{user?.username ?? 'sin usuario'}</strong>
          </article>
          <article className="user-chip">
            <span className="chip-label">Rol</span>
            <strong>{role}</strong>
          </article>
        </div>

        <button type="button" className="btn btn-primary" onClick={logout}>
          Cerrar sesion
        </button>

        <section className="libraries-section">
          <div className="libraries-header">
            <h2 className="libraries-title">Librerias</h2>
            <span className="libraries-count">{libraries?.length ?? 0}</span>
          </div>

          {isAdmin && (
            <form className="library-form" onSubmit={handleAddLibrary}>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nombre de la libreria"
                required
              />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ubicacion"
                required
              />
              <button type="submit" className="btn btn-primary" disabled={isAdding}>
                {isAdding ? 'Guardando...' : 'Agregar'}
              </button>
            </form>
          )}

          {isLoading && <p className="libraries-msg">Cargando librerias...</p>}
          {isError && (
            <p className="error-msg">
              Error al cargar librerias: {error?.response?.status ?? 'sin respuesta'}
            </p>
          )}

          {!isLoading && !isError && (
            <div className="libraries-list">
              {libraries?.length ? (
                libraries.map((library) => (
                  <article key={library.id ?? `${library.name}-${library.location}`} className="library-item">
                    <div className="library-main">
                      <div className="library-header">
                        <strong>{library.name}</strong>
                        <span>{library.location}</span>
                      </div>
                      <LibraryBooks libraryId={library.id} />
                    </div>
                  </article>
                ))
              ) : (
                <p className="libraries-msg">Aun no hay librerias registradas.</p>
              )}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}
