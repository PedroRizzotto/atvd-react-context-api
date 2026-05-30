import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Dashboard() {
  const { isAuthenticated, logout, user } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <main className="page-shell">
      <section className="card">
        <p className="eyebrow">Painel Interno</p>
        <h1>Dashboard</h1>
        <p className="subtitle">
          Usuario autenticado: <strong>{user?.username}</strong>
        </p>

        <div className="info-box">
          <p>Este conteudo so aparece para quem esta logado.</p>
          <p>
            O estado de autenticacao e o usuario ativo estao vindo do Context API.
          </p>
        </div>

        <button type="button" onClick={logout}>
          Sair
        </button>
      </section>
    </main>
  )
}
