import type { Profile } from '../types/portfolio'

type HeroProps = {
  profile: Profile
}

export function Hero({ profile }: HeroProps) {
  return (
    <section className="hero-section" aria-label="Introduction">
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-sky" />
        <div className="hero-haze" />
        <svg className="hero-skyline" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice">
          <path
            d="M0 420V268l72-38 54 22 96-74 78 40 66-96 84 58 48-34 102 86 70-52 88 64 94-70 92 48 96-36 120 72 180-20V420H0Z"
            fill="currentColor"
            opacity="0.22"
          />
          <path
            d="M0 420V312l88-28 60 18 110-62 70 30 58-78 92 46 44-24 118 68 64-40 96 52 78-56 108 40 86-28 130 58 138-18V420H0Z"
            fill="currentColor"
            opacity="0.45"
          />
          <path
            d="M0 420V348l120-18 80 12 140-42 90 22 70-48 120 34 60-16 150 40 80-28 110 30 100-20 160 36 160-10V420H0Z"
            fill="currentColor"
          />
        </svg>
        <div className="hero-sun" />
      </div>

      <div className="hero-content">
        <h1 className="hero-name animate-rise">{profile.name}</h1>
        <p className="hero-title animate-rise delay-1">{profile.title}</p>
        <p className="hero-hook animate-rise delay-2">{profile.hook}</p>
        <div className="hero-actions animate-rise delay-3">
          <a className="btn btn-primary" href="#projects">
            View projects
          </a>
          <a className="btn btn-ghost" href="#about">
            About me
          </a>
        </div>
      </div>
    </section>
  )
}
