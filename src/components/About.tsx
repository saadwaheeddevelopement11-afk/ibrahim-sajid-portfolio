import type { Profile } from '../types/portfolio'

type AboutProps = {
  profile: Profile
}

export function About({ profile }: AboutProps) {
  return (
    <section id="about" className="section about-section">
      <div className="section-head">
        <p className="section-index">About</p>
        <h2>How I build</h2>
        <p className="section-lead">Focus, craft, and the systems behind the work.</p>
      </div>
      <p className="about-bio">{profile.bio}</p>
    </section>
  )
}
