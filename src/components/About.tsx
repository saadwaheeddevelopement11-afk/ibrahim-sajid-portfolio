import type { Profile } from '../types/portfolio'

type AboutProps = {
  profile: Profile
}

export function About({ profile }: AboutProps) {
  return (
    <section id="about" className="section about-section">
      <div className="section-head">
        <p className="section-index">01</p>
        <h2>About</h2>
        <p className="section-lead">Background, focus, and how I like to build.</p>
      </div>
      <p className="about-bio">{profile.bio}</p>
    </section>
  )
}
