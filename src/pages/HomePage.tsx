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
      <div className="site-frame">
        <div className="page-shell">
          <SiteHeader />
          <p className="status-msg">Loading portfolio…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="site-frame">
        <div className="page-shell">
          <SiteHeader />
          <p className="status-msg error">{error}</p>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="site-frame">
        <div className="page-shell">
          <SiteHeader />
          <p className="status-msg">
            No profile found. Add one in Supabase or use the admin panel.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="site-frame">
      <div className="hero-frame">
        <div className="page-shell hero-shell">
          <SiteHeader tone="on-dark" />
          {usingLocalSeed && (
            <p className="banner">
              Preview mode — add Supabase keys in <code>.env</code> to go live.
            </p>
          )}
        </div>
        <Hero profile={profile} />
      </div>

      <div className="page-shell content-shell">
        <main>
          <About profile={profile} />
          <Skills skills={data.skills} />
          <Projects projects={data.projects} />
        </main>
        <footer className="site-footer">
          <p>Ibrahim Sajid · Built with React &amp; Supabase</p>
        </footer>
      </div>
    </div>
  )
}
