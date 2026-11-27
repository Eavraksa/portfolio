import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Copy, Download, Pencil, Plus, RotateCcw, Save, Trash2, Upload, X } from 'lucide-react'
import { useProjects } from '../context/ProjectsContext'

const emptyForm = {
  title: '',
  short: '',
  description: '',
  tech: '',
  image: '',
  gradient: 'linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%)',
  liveUrl: '',
  githubUrl: '',
  features: '',
  role: '',
  year: String(new Date().getFullYear()),
  status: 'Completed',
  gallery: '',
}

const toForm = (p) => ({
  ...p,
  tech: (p.tech || []).join(', '),
  features: (p.features || []).join('\n'),
  gallery: (p.gallery || []).join('\n'),
})

const fromForm = (f) => ({
  ...f,
  title: f.title.trim(),
  tech: f.tech.split(',').map((s) => s.trim()).filter(Boolean),
  features: f.features.split('\n').map((s) => s.trim()).filter(Boolean),
  gallery: f.gallery.split('\n').map((s) => s.trim()).filter(Boolean),
})

// Reads an image file and shrinks it so it fits comfortably in localStorage.
function fileToDataUrl(file, maxWidth = 1100) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = reject
    reader.onload = () => {
      const img = new Image()
      img.onerror = reject
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width)
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  })
}

export default function Admin() {
  const { projects, addProject, updateProject, deleteProject, resetProjects } = useProjects()
  const [editingId, setEditingId] = useState(null) // null = list, 'new' = add form, else project id
  const [form, setForm] = useState(emptyForm)
  const [copied, setCopied] = useState(false)

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const startNew = () => {
    setForm(emptyForm)
    setEditingId('new')
  }
  const startEdit = (p) => {
    setForm(toForm(p))
    setEditingId(p.id)
  }
  const cancel = () => setEditingId(null)

  const submit = (e) => {
    e.preventDefault()
    const data = fromForm(form)
    if (editingId === 'new') addProject(data)
    else updateProject(editingId, data)
    setEditingId(null)
  }

  const onImageFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const url = await fileToDataUrl(file)
      setForm((f) => ({ ...f, image: url }))
    } catch {
      alert('Could not read that image.')
    }
  }

  const remove = (p) => {
    if (window.confirm(`Delete "${p.title}"?`)) deleteProject(p.id)
  }

  const reset = () => {
    if (window.confirm('Reset all projects back to the defaults in src/data/projects.js?')) resetProjects()
  }

  const exportJson = async () => {
    // Don't dump huge uploaded images into the export; keep it readable.
    const text = JSON.stringify(projects, null, 2)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt('Copy this JSON:', text)
    }
  }

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'projects.json'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <section className="section admin">
      <div className="container admin__inner">
        <Link className="back-link" to="/" state={{ scrollTo: 'projects' }}>
          <ArrowLeft size={18} /> Back to portfolio
        </Link>

        <h1 className="details__title">Manage Projects</h1>
        <p className="admin__note">
          Changes are saved in <strong>this browser only</strong> (localStorage). To make them permanent for every
          visitor, use <em>Copy JSON</em> and paste the result into <code>src/data/projects.js</code> as the{' '}
          <code>defaultProjects</code> array.
        </p>

        {editingId === null ? (
          <>
            <div className="admin__toolbar">
              <button className="btn btn--primary btn--sm" onClick={startNew}>
                <Plus size={16} /> Add Project
              </button>
              <button className="btn btn--ghost btn--sm" onClick={exportJson}>
                <Copy size={16} /> {copied ? 'Copied!' : 'Copy JSON'}
              </button>
              <button className="btn btn--ghost btn--sm" onClick={downloadJson}>
                <Download size={16} /> Download JSON
              </button>
              <button className="btn btn--ghost btn--sm" onClick={reset}>
                <RotateCcw size={16} /> Reset
              </button>
            </div>

            <ul className="admin__list">
              {projects.map((p) => (
                <li key={p.id} className="admin__item">
                  <div>
                    <strong>{p.title}</strong>
                    <small>{p.short}</small>
                  </div>
                  <div className="admin__item-actions">
                    <button className="icon-btn" onClick={() => startEdit(p)} aria-label={`Edit ${p.title}`}>
                      <Pencil size={18} />
                    </button>
                    <button className="icon-btn icon-btn--danger" onClick={() => remove(p)} aria-label={`Delete ${p.title}`}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              ))}
              {projects.length === 0 && <li className="admin__item">No projects yet.</li>}
            </ul>
          </>
        ) : (
          <form className="admin__form" onSubmit={submit}>
            <h2>{editingId === 'new' ? 'Add Project' : 'Edit Project'}</h2>

            <label>
              Title *
              <input name="title" value={form.title} onChange={set} required />
            </label>
            <label>
              Short description *
              <input name="short" value={form.short} onChange={set} required />
            </label>
            <label>
              Full description
              <textarea name="description" rows={4} value={form.description} onChange={set} />
            </label>
            <label>
              Technologies (comma separated)
              <input name="tech" value={form.tech} onChange={set} placeholder="React, Firebase, CSS" />
            </label>

            <div className="admin__row">
              <label>
                Live demo URL
                <input name="liveUrl" value={form.liveUrl} onChange={set} placeholder="https://..." />
              </label>
              <label>
                GitHub URL
                <input name="githubUrl" value={form.githubUrl} onChange={set} placeholder="https://github.com/..." />
              </label>
            </div>

            <label>
              Image URL (or upload below)
              <input
                name="image"
                value={form.image.startsWith('data:') ? '(uploaded image)' : form.image}
                onChange={set}
                onFocus={() => {
                  if (form.image.startsWith('data:')) setForm((f) => ({ ...f, image: '' }))
                }}
                placeholder="https://... or /my-image.png"
              />
            </label>
            <div className="admin__upload">
              <label className="btn btn--ghost btn--sm file-btn">
                <Upload size={16} /> Upload screenshot
                <input type="file" accept="image/*" onChange={onImageFile} hidden />
              </label>
              {form.image && (
                <>
                  <img src={form.image} alt="Preview" className="admin__preview" />
                  <button type="button" className="icon-btn" onClick={() => setForm((f) => ({ ...f, image: '' }))} aria-label="Remove image">
                    <X size={18} />
                  </button>
                </>
              )}
            </div>

            <label>
              Placeholder gradient (used when there is no image)
              <input name="gradient" value={form.gradient} onChange={set} />
            </label>

            <label>
              Key features (one per line)
              <textarea name="features" rows={4} value={form.features} onChange={set} />
            </label>
            <label>
              Extra screenshots (one URL per line)
              <textarea name="gallery" rows={3} value={form.gallery} onChange={set} />
            </label>

            <div className="admin__row admin__row--3">
              <label>
                Role
                <input name="role" value={form.role} onChange={set} />
              </label>
              <label>
                Year
                <input name="year" value={form.year} onChange={set} />
              </label>
              <label>
                Status
                <input name="status" value={form.status} onChange={set} />
              </label>
            </div>

            <div className="admin__toolbar">
              <button className="btn btn--primary" type="submit">
                <Save size={18} /> Save Project
              </button>
              <button className="btn btn--ghost" type="button" onClick={cancel}>
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
