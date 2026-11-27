import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'

export default function Home() {
  const { state, pathname } = useLocation()
  const navigate = useNavigate()

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  // Coming back from a project page: scroll to the requested section.
  useEffect(() => {
    if (state?.scrollTo) {
      const id = state.scrollTo
      const t = setTimeout(() => {
        scrollTo(id)
        navigate(pathname, { replace: true, state: null })
      }, 80)
      return () => clearTimeout(t)
    }
  }, [state, pathname, navigate])

  return (
    <>
      <Hero onNavigate={scrollTo} />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  )
}
