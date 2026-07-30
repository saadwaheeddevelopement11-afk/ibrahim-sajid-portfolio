import type { Profile } from '../types/portfolio'

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="hero-section" aria-label="Introduction">
      <div className="hero-copy">
        <p className="hero-kicker animate-rise">Portfolio / 2026</p>
        <h1 className="hero-name animate-rise delay-1">{profile.name}</h1>
        <p className="hero-title animate-rise delay-2">{profile.title}</p>
        <p className="hero-hook animate-rise delay-3">{profile.hook}</p>
        <div className="hero-actions animate-rise delay-4">
          <a className="btn btn-primary" href="#projects">
            View projects
          </a>
          <a className="btn btn-ghost" href="#about">
            About me
          </a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-panel">
          <span className="hero-panel-label">Currently</span>
          <strong>Available for work</strong>
          <span className="hero-panel-meta">React · Supabase · Vercel</span>
        </div>
        <div className="hero-grid-lines" />
      </div>
    </section>
  )
}
