import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { PortfolioData, Profile, Project, Skill } from '../types/portfolio'
import {
  createProject,
  createSkill,
  deleteProject,
  deleteSkill,
  fetchPortfolio,
  isSupabaseConfigured,
  updateProfile,
  updateProject,
} from '../lib/api'

type PortfolioContextValue = {
  data: PortfolioData
  loading: boolean
  error: string | null
  usingLocalSeed: boolean
  refresh: () => Promise<void>
  saveProfile: (id: string, payload: Omit<Profile, 'id'>) => Promise<void>
  addSkill: (payload: Omit<Skill, 'id'>) => Promise<void>
  removeSkill: (id: string) => Promise<void>
  addProject: (payload: Omit<Project, 'id'>) => Promise<void>
  saveProject: (id: string, payload: Omit<Project, 'id'>) => Promise<void>
  removeProject: (id: string) => Promise<void>
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null)

const emptyData: PortfolioData = {
  profile: null,
  skills: [],
  projects: [],
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(emptyData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const next = await fetchPortfolio()
      setData(next)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load portfolio data'
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const saveProfile = useCallback(
    async (id: string, payload: Omit<Profile, 'id'>) => {
      const updated = await updateProfile(id, payload)
      setData((prev) => ({ ...prev, profile: updated }))
    },
    [],
  )

  const addSkill = useCallback(async (payload: Omit<Skill, 'id'>) => {
    const created = await createSkill(payload)
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, created].sort(
        (a, b) => a.sort_order - b.sort_order,
      ),
    }))
  }, [])

  const removeSkill = useCallback(async (id: string) => {
    await deleteSkill(id)
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }))
  }, [])

  const addProject = useCallback(async (payload: Omit<Project, 'id'>) => {
    const created = await createProject(payload)
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, created].sort(
        (a, b) => a.sort_order - b.sort_order,
      ),
    }))
  }, [])

  const saveProject = useCallback(
    async (id: string, payload: Omit<Project, 'id'>) => {
      const updated = await updateProject(id, payload)
      setData((prev) => ({
        ...prev,
        projects: prev.projects
          .map((project) => (project.id === id ? updated : project))
          .sort((a, b) => a.sort_order - b.sort_order),
      }))
    },
    [],
  )

  const removeProject = useCallback(async (id: string) => {
    await deleteProject(id)
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((project) => project.id !== id),
    }))
  }, [])

  const value = useMemo(
    () => ({
      data,
      loading,
      error,
      usingLocalSeed: !isSupabaseConfigured,
      refresh,
      saveProfile,
      addSkill,
      removeSkill,
      addProject,
      saveProject,
      removeProject,
    }),
    [
      data,
      loading,
      error,
      refresh,
      saveProfile,
      addSkill,
      removeSkill,
      addProject,
      saveProject,
      removeProject,
    ],
  )

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider')
  }
  return ctx
}
