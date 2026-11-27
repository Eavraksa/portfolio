import { ArrowUp, Facebook, Github, Mail, Send } from 'lucide-react'
import { profile } from '../data/profile'

const { contact } = profile

const socials = [
  { icon: Github, label: 'GitHub', href: contact.github },
  { icon: Send, label: 'Telegram', href: contact.telegram },
  { icon: Facebook, label: 'Facebook', href: contact.facebook },
  { icon: Mail, label: 'Email', href: `mailto:${contact.email}` },
]

export default function Footer() {
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="logo__mark">{profile.initials}</span>
          <div>
            <strong>{profile.name}</strong>
            <small>
              {profile.departmentShort} · {profile.universityShort}
            </small>
          </div>
        </div>

        <div className="socials">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.label === 'Email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="social"
            >
              <s.icon size={20} />
            </a>
          ))}
        </div>

        <button className="back-top" onClick={toTop} aria-label="Back to top">
          <ArrowUp size={18} /> Back to top
        </button>
      </div>
      <div className="footer__copy">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </div>
    </footer>
  )
}
