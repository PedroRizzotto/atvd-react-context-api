import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const DEMO_PASSWORD = '123456'

export default function Login() {
  const { isAuthenticated, login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!username.trim() || !password.trim()) {
      setError('Preencha usuario e senha para continuar.')
      return
    }

    if (password !== DEMO_PASSWORD) {
      setError('Senha invalida. Use 123456 para o estudo.')
      return
    }

    setError('')
    login({ username: username.trim() })
  }

  return (
    <main className="page-shell">
      <section className="card">
        <p className="eyebrow">Estudo Dirigido</p>
        <h1>Login</h1>
        <p className="subtitle">
          Entre com um usuario qualquer e senha <strong>123456</strong>.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="username">Usuario</label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Digite seu usuario"
          />

          <label htmlFor="password">Senha</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Digite sua senha"
          />

          {error ? <p className="error-message">{error}</p> : null}

          <button type="submit">Entrar</button>
        </form>

        <p className="tip">
          Rota direta para demonstracao: <Link to="/dashboard">/dashboard</Link>
        </p>
      </section>
    </main>
  )
}
