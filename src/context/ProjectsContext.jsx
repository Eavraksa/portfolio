import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { defaultProjects } from '../data/projects'

// v2: ignores the old sample projects that earlier versions saved in the browser
const STORAGE_KEY = 'raksa_portfolio_projects_v2'
const ProjectsContext = createContext(null)

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* ignore corrupted storage */
  }
  return defaultProjects
}

export function slugify(text) {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `project-${Date.now()}`
  )
}

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(load)
  // Only write to localStorage after the user edits in /admin, so changes
  // made to src/data/projects.js always show up for people who haven't edited.
  const edited = useRef(false)

  useEffect(() => {
    if (!edited.current) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
    } catch {
      /* storage full or unavailable */
    }
  }, [projects])

  const addProject = useCallback((project) => {
    edited.current = true
    setProjects((prev) => {
      let id = project.id || slugify(project.title)
      while (prev.some((p) => p.id === id)) id = `${id}-${Math.floor(Math.random() * 1000)}`
      return [...prev, { ...project, id }]
    })
  }, [])

  const updateProject = useCallback((id, changes) => {
    edited.current = true
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes, id } : p)))
  }, [])

  const deleteProject = useCallback((id) => {
    edited.current = true
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const resetProjects = useCallback(() => {
    edited.current = false
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* ignore */
    }
    setProjects(defaultProjects)
  }, [])

  const value = useMemo(
    () => ({ projects, addProject, updateProject, deleteProject, resetProjects }),
    [projects, addProject, updateProject, deleteProject, resetProjects],
  )

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used inside ProjectsProvider')
  return ctx
}
