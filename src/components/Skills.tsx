import type { Skill } from '../types/portfolio'

type SkillsProps = {
  skills: Skill[]
}

export function Skills({ skills }: SkillsProps) {
  const categories = [...new Set(skills.map((skill) => skill.category))]

  return (
    <section id="skills" className="section skills-section">
      <div className="section-head">
        <p className="section-index">Skills</p>
        <h2>Working stack</h2>
        <p className="section-lead">Languages, frameworks, and tools in active use.</p>
      </div>

      <div className="skills-layout">
        {categories.map((category) => (
          <div key={category} className="skill-group">
            <h3>{category}</h3>
            <ul className="skill-grid">
              {skills
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <li key={skill.id}>{skill.name}</li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
