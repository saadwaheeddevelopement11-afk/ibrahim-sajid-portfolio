import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function LoginPage() {
  const { user, loading, authEnabled, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from =
    (location.state as { from?: string } | null)?.from &&
    typeof (location.state as { from?: string }).from === 'string'
      ? (location.state as { from: string }).from
      : '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  if (!loading && user) {
    return <Navigate to={from} replace />
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setBusy(true)
    try {
      await signIn(email.trim(), password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="page-shell auth-shell">
      <section className="auth-card">
        <p className="hero-kicker">Secure access</p>
        <h1>Admin login</h1>
        <p className="auth-lead">
          Only authenticated owners can edit portfolio content. The public site
          stays open for visitors.
        </p>

        {!authEnabled && (
          <p className="banner">
            Supabase is not configured. Add keys in <code>.env</code> to enable
            login.
          </p>
        )}

        <form className="admin-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
              disabled={!authEnabled || busy}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={!authEnabled || busy}
            />
          </label>

          {error && <p className="status-msg error">{error}</p>}

          <button
            className="btn btn-primary"
            type="submit"
            disabled={!authEnabled || busy}
          >
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <Link className="auth-back" to="/">
          ← Back to portfolio
        </Link>
      </section>
    </div>
  )
}
