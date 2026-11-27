import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { ProjectsProvider } from './context/ProjectsContext.jsx'
import './index.css'

// HashRouter keeps routing working on any static host (GitHub Pages, Netlify, file://, ...)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ProjectsProvider>
        <App />
      </ProjectsProvider>
    </HashRouter>
  </React.StrictMode>,
)
