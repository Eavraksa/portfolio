import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'
import { useProjects } from '../context/ProjectsContext'

export default function Projects() {
  const { projects } = useProjects()

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Selected work"
          title="My Projects"
          subtitle="Click any project to see the full details."
        />

        {projects.length === 0 ? (
          <p className="empty">No projects yet. Add some from the /#/admin page.</p>
        ) : (
          <div className="projects-grid">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
