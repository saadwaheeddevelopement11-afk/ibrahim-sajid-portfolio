import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading, authEnabled } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="page-shell">
        <p className="status-msg">Checking authentication…</p>
      </div>
    )
  }

  // Local preview without Supabase keys: allow admin for development only.
  if (!authEnabled) {
    return children
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}
