import type { PortfolioData, Profile, Project, Skill } from '../types/portfolio'
import { localSeed } from '../data/seed'
import { isSupabaseConfigured, supabase } from './supabase'

function sortByOrder<T extends { sort_order: number }>(items: T[]) {
  return [...items].sort((a, b) => a.sort_order - b.sort_order)
}

async function requireAuthSession() {
  if (!supabase) return
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  if (!data.session) {
    throw new Error('You must be signed in to edit portfolio content.')
  }
}

export async function fetchPortfolio(): Promise<PortfolioData> {
  if (!supabase) {
    return {
      profile: localSeed.profile,
      skills: sortByOrder(localSeed.skills),
      projects: sortByOrder(localSeed.projects),
    }
  }

  const [profileRes, skillsRes, projectsRes] = await Promise.all([
    supabase.from('profiles').select('*').limit(1),
    supabase.from('skills').select('*').order('sort_order', { ascending: true }),
    supabase.from('projects').select('*').order('sort_order', { ascending: true }),
  ])

  if (profileRes.error) throw profileRes.error
  if (skillsRes.error) throw skillsRes.error
  if (projectsRes.error) throw projectsRes.error

  const profiles = (profileRes.data as Profile[] | null) ?? []

  return {
    profile: profiles[0] ?? null,
    skills: (skillsRes.data as Skill[]) ?? [],
    projects: (projectsRes.data as Project[]) ?? [],
  }
}

export async function updateProfile(
  id: string,
  payload: Omit<Profile, 'id'>,
): Promise<Profile> {
  if (!supabase) {
    return { id, ...payload }
  }

  await requireAuthSession()

  const { data, error } = await supabase
    .from('profiles')
    .update({ ...payload, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Profile
}

export async function createSkill(
  payload: Omit<Skill, 'id'>,
): Promise<Skill> {
  if (!supabase) {
    return { id: crypto.randomUUID(), ...payload }
  }

  await requireAuthSession()

  const { data, error } = await supabase
    .from('skills')
    .insert(payload)
    .select()
    .single()

  if (error) throw error
  return data as Skill
}

export async function deleteSkill(id: string): Promise<void> {
  if (!supabase) return

  await requireAuthSession()

  const { error } = await supabase.from('skills').delete().eq('id', id)
  if (error) throw error
}

export async function createProject(
  payload: Omit<Project, 'id'>,
): Promise<Project> {
  if (!supabase) {
    return { id: crypto.randomUUID(), ...payload }
  }

  await requireAuthSession()

  const { data, error } = await supabase
    .from('projects')
    .insert(payload)
    .select()
    .single()

  if (error) throw error
  return data as Project
}

export async function updateProject(
  id: string,
  payload: Omit<Project, 'id'>,
): Promise<Project> {
  if (!supabase) {
    return { id, ...payload }
  }

  await requireAuthSession()

  const { data, error } = await supabase
    .from('projects')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Project
}

export async function deleteProject(id: string): Promise<void> {
  if (!supabase) return

  await requireAuthSession()

  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw error
}

export { isSupabaseConfigured }
