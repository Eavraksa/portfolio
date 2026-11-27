import { motion } from 'framer-motion'
import {
  Atom,
  Braces,
  Cpu,
  FileCode2,
  Flame,
  GitBranch,
  Palette,
  Smartphone,
  Target,
  Terminal,
} from 'lucide-react'
import SectionTitle from './SectionTitle'
import { skills } from '../data/skills'

const iconMap = {
  html: FileCode2,
  css: Palette,
  js: Braces,
  react: Atom,
  python: Terminal,
  cpp: Cpu,
  git: GitBranch,
  firebase: Flame,
}

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionTitle
          eyebrow="What I use"
          title="My Skills"
          subtitle="Technologies and tools I work with while studying and building projects."
        />

        <div className="skills-grid">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] || Braces
            return (
              <motion.div
                key={skill.name}
                className="skill-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (i % 5) * 0.07 }}
                whileHover={{ y: -6 }}
              >
                <div className="skill-card__top">
                  <div className="icon-box">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3>{skill.name}</h3>
                    {skill.category && <span className="skill-card__cat">{skill.category}</span>}
                  </div>
                  <span className="skill-card__pct">{skill.level}%</span>
                </div>
                <div className="progress" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100} aria-label={skill.name}>
                  <motion.div
                    className="progress__bar"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
