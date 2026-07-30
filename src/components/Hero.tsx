import type { Profile } from '../types/portfolio'

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="hero-section" aria-label="Introduction">
      <div className="hero-copy">
        <p className="hero-kicker animate-rise">Engineer / Builder / 2026</p>
        <h1 className="hero-name animate-rise delay-1">{profile.name}</h1>
        <p className="hero-title animate-rise delay-2">{profile.title}</p>
        <p className="hero-hook animate-rise delay-3">{profile.hook}</p>
        <div className="hero-actions animate-rise delay-4">
          <a className="btn btn-primary" href="#projects">
            See projects
          </a>
          <a className="btn btn-ghost" href="#about">
            About Ibrahim
          </a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="hero-panel">
          <span className="hero-panel-label">Now shipping</span>
          <strong>Open to collaborations</strong>
          <span className="hero-panel-meta">React · APIs · Supabase</span>
        </div>
        <div className="hero-grid-lines" />
      </div>
    </section>
  )
}
