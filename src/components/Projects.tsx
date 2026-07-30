import type { Project } from '../types/portfolio'

type ProjectsProps = {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-head">
        <p className="section-index">03</p>
        <h2>Projects</h2>
        <p className="section-lead">Selected work — loaded live from the database.</p>
      </div>

      <div className="projects-list">
        {projects.map((project, index) => (
          <article key={project.id} className="project-item">
            <div className="project-top">
              <span className="project-num">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{project.title}</h3>
            </div>
            <p>{project.description}</p>
            <ul className="tech-list">
              {project.tech_stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <div className="project-links">
              <a href={project.github_url} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.live_url} target="_blank" rel="noreferrer">
                Live demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
