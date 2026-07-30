import type { Profile } from '../types/portfolio'

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="hero-section" aria-label="Introduction">
      <div className="hero-copy">
        <p className="hero-kicker animate-rise">~/ibrahim · software engineer</p>
        <h1 className="hero-name animate-rise delay-1">{profile.name}</h1>
        <p className="hero-title animate-rise delay-2">{profile.title}</p>
        <p className="hero-hook animate-rise delay-3">{profile.hook}</p>
        <div className="hero-actions animate-rise delay-4">
          <a className="btn btn-primary" href="#projects">
            ./projects
          </a>
          <a className="btn btn-ghost" href="#about">
            cat about.md
          </a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-panel">
          <div className="hero-panel-chrome">
            <span />
            <span />
            <span />
          </div>
          <span className="hero-panel-label">status --watch</span>
          <strong>available for build work</strong>
          <pre className="hero-panel-code">{`stack: react · supabase · vercel
mode: shipping`}</pre>
        </div>
        <div className="hero-grid-lines" />
      </div>
    </section>
  )
}
