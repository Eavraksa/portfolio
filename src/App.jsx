import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectDetails from './pages/ProjectDetails'
import Admin from './pages/Admin'

function ScrollToTopOnRoute() {
  const { pathname, state } = useLocation()
  useEffect(() => {
    // On Home, a pending section scroll is handled by the Home page itself.
    if (pathname === '/' && state?.scrollTo) return
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, state])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTopOnRoute />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
