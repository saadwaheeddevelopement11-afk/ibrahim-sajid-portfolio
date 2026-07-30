export type Profile = {
  id: string
  name: string
  title: string
  hook: string
  bio: string
}

export type Skill = {
  id: string
  name: string
  category: string
  sort_order: number
}

export type Project = {
  id: string
  title: string
  description: string
  tech_stack: string[]
  github_url: string
  live_url: string
  sort_order: number
}

export type PortfolioData = {
  profile: Profile | null
  skills: Skill[]
  projects: Project[]
}
