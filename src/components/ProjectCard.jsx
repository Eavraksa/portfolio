import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Code2, Github } from 'lucide-react'

export function ProjectImage({ project, className = '' }) {
  return project.image ? (
    <img className={`project-img ${className}`} src={project.image} alt={project.title} loading="lazy" />
  ) : (
    <div className={`project-img project-img--placeholder ${className}`} style={{ background: project.gradient }}>
      <Code2 size={44} />
      <span>{project.title.split(/[–-]/)[0].trim()}</span>
    </div>
  )
}

export default function ProjectCard({ project, index = 0 }) {
  const navigate = useNavigate()
  const open = () => navigate(`/projects/${project.id}`)

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -8 }}
      onClick={open}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), open())}
      tabIndex={0}
      role="link"
      aria-label={`View details of ${project.title}`}
    >
      <div className="project-card__media">
        <ProjectImage project={project} />
        <div className="project-card__overlay">
          <ArrowUpRight size={28} />
        </div>
      </div>

      <div className="project-card__body">
        <h3>{project.title}</h3>
        <p>{project.short}</p>

        <ul className="tags">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <div className="project-card__actions">
          <button
            className="btn btn--primary btn--sm"
            onClick={(e) => {
              e.stopPropagation()
              open()
            }}
          >
            View Project <ArrowUpRight size={16} />
          </button>
          {project.githubUrl && (
            <a
              className="btn btn--ghost btn--sm"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={16} /> GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
