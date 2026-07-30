import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Skills } from '../components/Skills'
import { Projects } from '../components/Projects'
import { SiteHeader } from '../components/SiteHeader'
import { usePortfolio } from '../context/PortfolioContext'

export function HomePage() {
  const { data, loading, error, usingLocalSeed } = usePortfolio()
  const profile = data.profile

  if (loading) {
    return (
      <div className="page-shell">
        <SiteHeader />
        <p className="status-msg">Loading portfolio…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page-shell">
        <SiteHeader />
        <p className="status-msg error">{error}</p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="page-shell">
        <SiteHeader />
        <p className="status-msg">
          No profile found. Add one in Supabase or use the admin panel.
        </p>
      </div>
    )
  }

  return (
    <div className="page-shell">
      <SiteHeader />
      {usingLocalSeed && (
        <p className="banner">
          Preview mode — add Supabase keys in <code>.env</code> to go live.
        </p>
      )}
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={data.skills} />
        <Projects projects={data.projects} />
      </main>
      <footer className="site-footer">
        <p>Ibrahim Sajid · Serverless SPA · React · Supabase</p>
      </footer>
    </div>
  )
}
