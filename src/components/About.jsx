import { motion } from 'framer-motion'
import { Building2, Calendar, GraduationCap, Lightbulb } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { profile } from '../data/profile'

const icons = {
  university: GraduationCap,
  department: Building2,
  year: Calendar,
  interest: Lightbulb,
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle eyebrow="Who I am" title="About Me" />

        <motion.p
          className="about__text"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {profile.about.description}
        </motion.p>

        <div className="info-grid">
          {profile.about.cards.map((card, i) => {
            const Icon = icons[card.icon] || Lightbulb
            return (
              <motion.div
                key={card.label}
                className="info-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className="icon-box">
                  <Icon size={24} />
                </div>
                <span className="info-card__label">{card.label}</span>
                <strong className="info-card__value">{card.value}</strong>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
