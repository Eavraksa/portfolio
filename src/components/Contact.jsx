import { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Facebook, Github, Loader2, Mail, Send, AlertCircle } from 'lucide-react'
import SectionTitle from './SectionTitle'
import { profile } from '../data/profile'

const { contact } = profile

const channels = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Send, label: 'Telegram', value: contact.telegramHandle, href: contact.telegram },
  { icon: Facebook, label: 'Facebook', value: 'Facebook Profile', href: contact.facebook },
  { icon: Github, label: 'GitHub', value: contact.githubHandle, href: contact.github },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()

    // No backend configured → open the visitor's email app with the message pre-filled.
    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionTitle
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Have a project, question or just want to say hi? I'd love to hear from you."
        />

        <div className="contact-grid">
          <div className="contact-channels">
            {channels.map((c, i) => (
              <motion.a
                key={c.label}
                className="channel"
                href={c.href}
                target={c.label === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 6 }}
              >
                <div className="icon-box">
                  <c.icon size={22} />
                </div>
                <div>
                  <span className="channel__label">{c.label}</span>
                  <strong className="channel__value">{c.value}</strong>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.form
            className="contact-form"
            onSubmit={onSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <label>
              Name
              <input name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
            </label>
            <label>
              Message
              <textarea name="message" rows={5} value={form.message} onChange={onChange} placeholder="How can I help you?" required />
            </label>

            <button className="btn btn--primary btn--block" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? (
                <>
                  <Loader2 size={18} className="spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>

            {status === 'success' && (
              <p className="form-note form-note--ok">
                <CheckCircle2 size={18} />
                {contact.formEndpoint ? 'Thanks! Your message was sent.' : 'Your email app should open with the message ready to send.'}
              </p>
            )}
            {status === 'error' && (
              <p className="form-note form-note--err">
                <AlertCircle size={18} /> Something went wrong. Please try again or email me directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
