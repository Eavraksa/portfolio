import { motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data/profile'

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
})

export default function Hero({ onNavigate }) {
  const { hero } = profile

  return (
    <section id="home" className="hero">
      <div className="hero__glow hero__glow--a" />
      <div className="hero__glow hero__glow--b" />
      <div className="container hero__inner">
        <div className="hero__content">
          <motion.span className="badge" {...fade(0)}>
            <Sparkles size={14} /> Available for projects &amp; internships
          </motion.span>

          <motion.h1 {...fade(0.1)}>
            {hero.greeting} <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.h2 className="hero__subtitle" {...fade(0.2)}>
            {hero.subtitle}
          </motion.h2>

          <motion.p className="hero__intro" {...fade(0.3)}>
            {hero.intro}
          </motion.p>

          <motion.div className="hero__meta" {...fade(0.35)}>
            <MapPin size={16} /> {profile.location}
          </motion.div>

          <motion.div className="hero__buttons" {...fade(0.45)}>
            <button className="btn btn--primary" onClick={() => onNavigate('projects')}>
              View My Projects <ArrowRight size={18} />
            </button>
            <button className="btn btn--ghost" onClick={() => onNavigate('contact')}>
              <Mail size={18} /> Contact Me
            </button>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="avatar-ring">
            <div className="avatar">
              {profile.image ? (
                <img src={profile.image} alt={profile.name} />
              ) : (
                <span className="avatar__initials">{profile.initials}</span>
              )}
            </div>
          </div>
          <motion.div
            className="floating-chip chip-1"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          >
            {'</>'} React
          </motion.div>
          <motion.div
            className="floating-chip chip-2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
          >
            Flutter
          </motion.div>
          <motion.div
            className="floating-chip chip-3"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
          >
            Python
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
