import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, CheckCircle2, ExternalLink, Github, User, Activity } from 'lucide-react'
import { useProjects } from '../context/ProjectsContext'
import { ProjectImage } from '../components/ProjectCard'

export default function ProjectDetails() {
  const { id } = useParams()
  const { projects } = useProjects()
  const navigate = useNavigate()

  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]

  if (!project) {
    return (
      <section className="section details details--empty">
        <div className="container">
          <h1>Project not found</h1>
          <p>This project may have been removed or renamed.</p>
          <Link className="btn btn--primary" to="/" state={{ scrollTo: 'projects' }}>
            <ArrowLeft size={18} /> Back to projects
          </Link>
        </div>
      </section>
    )
  }

  const next = projects[(index + 1) % projects.length]
  const hasLive = project.liveUrl && project.liveUrl !== '#'

  return (
    <motion.section
      className="section details"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container details__inner">
        <button className="back-link" onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}>
          <ArrowLeft size={18} /> Back to projects
        </button>

        <h1 className="details__title">{project.title}</h1>
        <ul className="tags tags--lg">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="details__hero">
          <ProjectImage project={project} className="project-img--hero" />
        </div>

        <div className="details__grid">
          <div className="details__main">
            <h2>Overview</h2>
            <p>{project.description}</p>

            {project.features?.length > 0 && (
              <>
                <h2>Key Features</h2>
                <ul className="feature-list">
                  {project.features.map((f) => (
                    <li key={f}>
                      <CheckCircle2 size={20} /> <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {project.gallery?.length > 0 && (
              <>
                <h2>Gallery</h2>
                <div className="gallery">
                  {project.gallery.map((src, i) => (
                    <img key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
                  ))}
                </div>
              </>
            )}
          </div>

          <aside className="details__side">
            <div className="side-card">
              <h3>Project Info</h3>
              {project.role && (
                <div className="meta-row">
                  <User size={18} />
                  <div>
                    <span>Role</span>
                    <strong>{project.role}</strong>
                  </div>
                </div>
              )}
              {project.year && (
                <div className="meta-row">
                  <Calendar size={18} />
                  <div>
                    <span>Year</span>
                    <strong>{project.year}</strong>
                  </div>
                </div>
              )}
              {project.status && (
                <div className="meta-row">
                  <Activity size={18} />
                  <div>
                    <span>Status</span>
                    <strong>{project.status}</strong>
                  </div>
                </div>
              )}

              <div className="side-card__actions">
                {hasLive && (
                  <a className="btn btn--primary btn--block" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a className="btn btn--ghost btn--block" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github size={18} /> View on GitHub
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>

        {projects.length > 1 && (
          <Link className="next-project" to={`/projects/${next.id}`}>
            <span>Next project</span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </div>
    </motion.section>
  )
}
