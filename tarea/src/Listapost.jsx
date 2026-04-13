import { useEffect, useState } from 'react'

function PostsList() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetch('https://jsonplaceholder.typicode.com/posts', {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('La respuesta no fue ok')
        }
        return response.json()
      })
      .then((data) => {
        setPosts(data.slice(0, 10))
        setLoading(false)
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError('No se pudieron obtener las publicaciones. Intenta nuevamente.')
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <section className="container py-5">
      <header className="mission-header mb-5 text-center text-white">
        <h1 className="display-6 fw-semibold mt-3">Publicaciones desde JSONPlaceholder</h1>
        <h2 className="h4 text-gold mt-3">Posts reales consumidos por API pública</h2>
        <p className="lead text-white-75 mx-auto mt-3" style={{ maxWidth: 640 }}>
          Listado de las primeras 10 publicaciones obtenidas directamente del endpoint de JSONPlaceholder.
        </p>
      </header>

      <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 mb-4">
        <div className="text-white-75 text-center text-md-start" style={{ flex: 1 }}>
          <p className="mb-1">Fuente: https://jsonplaceholder.typicode.com/posts</p>
          <p className="mb-0">Contenido auténtico de publicaciones, no texto inventado.</p>
        </div>
        <span className="badge bg-gold text-dark py-2 px-3">Publicaciones reales</span>
      </div>

      {loading && (
        <div className="alert alert-warning text-dark" role="status">
          Cargando el manifiesto cósmico...
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="row g-4">
          {posts.map((post) => (
            <article key={post.id} className="col-12 col-lg-6">
              <div className="card space-card h-100 text-white border-0 shadow-lg">
                <div className="card-body">
                  <h2 className="card-title text-white">{post.title}</h2>
                  <h3 className="h5 text-gold mt-2">Publicación #{post.id}</h3>
                  <h4 className="h6 text-white-75 mt-3">Descripción</h4>
                  <p className="card-text text-white-75 mt-2">{post.body}</p>
                  <div className="mt-4 d-flex align-items-center justify-content-between">
                    <span className="badge bg-light text-dark">JSONPlaceholder</span>
                    <small className="text-white-50">Fuente: JSONPlaceholder API</small>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default PostsList
