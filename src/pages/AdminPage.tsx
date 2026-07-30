import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { usePortfolio } from '../context/PortfolioContext'
import type { Project } from '../types/portfolio'

const emptyProject = {
  title: '',
  description: '',
  tech_stack: '',
  github_url: '',
  live_url: '',
}

export function AdminPage() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const {
    data,
    loading,
    usingLocalSeed,
    saveProfile,
    addSkill,
    removeSkill,
    addProject,
    saveProject,
    removeProject,
  } = usePortfolio()

  const profile = data.profile
  const [profileForm, setProfileForm] = useState({
    name: '',
    title: '',
    hook: '',
    bio: '',
  })
  const [skillName, setSkillName] = useState('')
  const [skillCategory, setSkillCategory] = useState('Tools')
  const [projectForm, setProjectForm] = useState(emptyProject)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  async function handleSignOut() {
    setBusy(true)
    try {
      await signOut()
      navigate('/login', { replace: true })
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Sign out failed')
    } finally {
      setBusy(false)
    }
  }

  useEffect(() => {
    if (!profile) return
    setProfileForm({
      name: profile.name,
      title: profile.title,
      hook: profile.hook,
      bio: profile.bio,
    })
  }, [profile])

  async function run(action: () => Promise<void>, success: string) {
    setBusy(true)
    setStatus(null)
    try {
      await action()
      setStatus(success)
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setBusy(false)
    }
  }

  function handleProfileSubmit(event: FormEvent) {
    event.preventDefault()
    if (!profile) return
    void run(
      () => saveProfile(profile.id, profileForm),
      'Profile updated — home page will show the change without refresh.',
    )
  }

  function handleSkillSubmit(event: FormEvent) {
    event.preventDefault()
    if (!skillName.trim()) return
    void run(async () => {
      await addSkill({
        name: skillName.trim(),
        category: skillCategory.trim() || 'Tools',
        sort_order: data.skills.length + 1,
      })
      setSkillName('')
    }, 'Skill added.')
  }

  function handleProjectSubmit(event: FormEvent) {
    event.preventDefault()
    const payload = {
      title: projectForm.title.trim(),
      description: projectForm.description.trim(),
      tech_stack: projectForm.tech_stack
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      github_url: projectForm.github_url.trim(),
      live_url: projectForm.live_url.trim(),
      sort_order: editingId
        ? (data.projects.find((p) => p.id === editingId)?.sort_order ??
          data.projects.length + 1)
        : data.projects.length + 1,
    }

    if (!payload.title || !payload.description) return

    void run(async () => {
      if (editingId) {
        await saveProject(editingId, payload)
        setEditingId(null)
      } else {
        await addProject(payload)
      }
      setProjectForm(emptyProject)
    }, editingId ? 'Project updated.' : 'Project added.')
  }

  function startEdit(project: Project) {
    setEditingId(project.id)
    setProjectForm({
      title: project.title,
      description: project.description,
      tech_stack: project.tech_stack.join(', '),
      github_url: project.github_url,
      live_url: project.live_url,
    })
  }

  if (loading) {
    return (
      <div className="page-shell admin-shell">
        <p className="status-msg">Loading admin…</p>
      </div>
    )
  }

  return (
    <div className="page-shell admin-shell">
      <header className="admin-header">
        <div>
          <p className="hero-kicker">Protected route</p>
          <h1>Admin CMS</h1>
          <p>Edit portfolio content. Changes sync to Supabase and the public page.</p>
          {user?.email && (
            <p className="admin-user">Signed in as {user.email}</p>
          )}
        </div>
        <div className="admin-header-actions">
          <Link className="btn btn-ghost" to="/">
            ← View site
          </Link>
          <button
            type="button"
            className="btn btn-danger"
            disabled={busy}
            onClick={() => void handleSignOut()}
          >
            Sign out
          </button>
        </div>
      </header>

      {usingLocalSeed && (
        <p className="banner">
          Local preview — edits stay in memory until Supabase is connected.
        </p>
      )}

      {status && <p className="admin-status">{status}</p>}

      <section className="admin-panel">
        <h2>Profile</h2>
        <form className="admin-form" onSubmit={handleProfileSubmit}>
          <label>
            Name
            <input
              value={profileForm.name}
              onChange={(e) =>
                setProfileForm((prev) => ({ ...prev, name: e.target.value }))
              }
              required
            />
          </label>
          <label>
            Title
            <input
              value={profileForm.title}
              onChange={(e) =>
                setProfileForm((prev) => ({ ...prev, title: e.target.value }))
              }
              required
            />
          </label>
          <label>
            Hook
            <textarea
              rows={2}
              value={profileForm.hook}
              onChange={(e) =>
                setProfileForm((prev) => ({ ...prev, hook: e.target.value }))
              }
              required
            />
          </label>
          <label>
            Bio
            <textarea
              rows={5}
              value={profileForm.bio}
              onChange={(e) =>
                setProfileForm((prev) => ({ ...prev, bio: e.target.value }))
              }
              required
            />
          </label>
          <button className="btn btn-primary" type="submit" disabled={busy || !profile}>
            Save profile
          </button>
        </form>
      </section>

      <section className="admin-panel">
        <h2>Skills</h2>
        <form className="admin-form inline-form" onSubmit={handleSkillSubmit}>
          <label>
            Skill name
            <input
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              placeholder="e.g. PostgreSQL"
              required
            />
          </label>
          <label>
            Category
            <input
              value={skillCategory}
              onChange={(e) => setSkillCategory(e.target.value)}
              placeholder="Languages / Frameworks / Tools"
            />
          </label>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            Add skill
          </button>
        </form>
        <ul className="admin-list">
          {data.skills.map((skill) => (
            <li key={skill.id}>
              <span>
                <strong>{skill.name}</strong> · {skill.category}
              </span>
              <button
                type="button"
                className="btn btn-danger"
                disabled={busy}
                onClick={() =>
                  void run(() => removeSkill(skill.id), 'Skill removed.')
                }
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="admin-panel">
        <h2>{editingId ? 'Edit project' : 'Add project'}</h2>
        <form className="admin-form" onSubmit={handleProjectSubmit}>
          <label>
            Title
            <input
              value={projectForm.title}
              onChange={(e) =>
                setProjectForm((prev) => ({ ...prev, title: e.target.value }))
              }
              required
            />
          </label>
          <label>
            Description
            <textarea
              rows={3}
              value={projectForm.description}
              onChange={(e) =>
                setProjectForm((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              required
            />
          </label>
          <label>
            Tech stack (comma-separated)
            <input
              value={projectForm.tech_stack}
              onChange={(e) =>
                setProjectForm((prev) => ({
                  ...prev,
                  tech_stack: e.target.value,
                }))
              }
              placeholder="React, Supabase, Vite"
              required
            />
          </label>
          <label>
            GitHub URL
            <input
              type="url"
              value={projectForm.github_url}
              onChange={(e) =>
                setProjectForm((prev) => ({
                  ...prev,
                  github_url: e.target.value,
                }))
              }
              required
            />
          </label>
          <label>
            Live demo URL
            <input
              type="url"
              value={projectForm.live_url}
              onChange={(e) =>
                setProjectForm((prev) => ({
                  ...prev,
                  live_url: e.target.value,
                }))
              }
              required
            />
          </label>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit" disabled={busy}>
              {editingId ? 'Update project' : 'Add project'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  setEditingId(null)
                  setProjectForm(emptyProject)
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <ul className="admin-list">
          {data.projects.map((project) => (
            <li key={project.id}>
              <span>
                <strong>{project.title}</strong>
              </span>
              <div className="list-actions">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => startEdit(project)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  disabled={busy}
                  onClick={() =>
                    void run(() => removeProject(project.id), 'Project removed.')
                  }
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
