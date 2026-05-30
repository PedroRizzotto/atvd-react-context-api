import { useAuth } from '../hooks/useAuth'

export default function Dashboard() {
  const { isAuthenticated, logout, user } = useAuth()

  return (
    <main className="page-shell">
      <section className="card">
        <p className="eyebrow">Painel Interno</p>
        <h1>Dashboard</h1>
        <p className="subtitle">
          Usuario atual: <strong>{user?.username || 'nao autenticado'}</strong>
        </p>

        <div className="info-box">
          <p>Etapa sem rota protegida.</p>
          <p>Status de autenticacao: {isAuthenticated ? 'ativo' : 'inativo'}.</p>
        </div>

        <button type="button" onClick={logout}>
          Sair
        </button>
      </section>
    </main>
  )
}
