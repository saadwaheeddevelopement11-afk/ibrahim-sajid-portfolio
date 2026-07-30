import type { PortfolioData } from '../types/portfolio'

/** Seed used only when Supabase is not configured yet (local preview). */
export const localSeed: PortfolioData = {
  profile: {
    id: 'local-profile',
    name: 'Ibrahim Sajid',
    title: 'Software Engineer',
    hook: 'I craft reliable products with clean code, bold interfaces, and systems that scale without drama.',
    bio: 'I am a software engineer focused on building practical web applications, APIs, and cloud-connected tools. I enjoy turning messy requirements into clear user flows, strong architecture, and interfaces people actually want to use. My recent work includes React SPAs, serverless backends, and CMS-driven product surfaces.',
  },
  skills: [
    { id: 's1', name: 'TypeScript', category: 'Languages', sort_order: 1 },
    { id: 's2', name: 'JavaScript', category: 'Languages', sort_order: 2 },
    { id: 's3', name: 'Python', category: 'Languages', sort_order: 3 },
    { id: 's4', name: 'React', category: 'Frameworks', sort_order: 4 },
    { id: 's5', name: 'Node.js', category: 'Frameworks', sort_order: 5 },
    { id: 's6', name: 'React Router', category: 'Frameworks', sort_order: 6 },
    { id: 's7', name: 'Supabase', category: 'Tools', sort_order: 7 },
    { id: 's8', name: 'PostgreSQL', category: 'Tools', sort_order: 8 },
    { id: 's9', name: 'Git / GitHub', category: 'Tools', sort_order: 9 },
    { id: 's10', name: 'Vercel', category: 'Tools', sort_order: 10 },
  ],
  projects: [
    {
      id: 'p1',
      title: 'Ops Pulse Dashboard',
      description:
        'An operations dashboard with live metrics, filterable tables, and role-aware views for day-to-day team decisions.',
      tech_stack: ['React', 'TypeScript', 'Recharts', 'Vite'],
      github_url: 'https://github.com/',
      live_url: 'https://vercel.com/',
      sort_order: 1,
    },
    {
      id: 'p2',
      title: 'Serverless CMS Portfolio',
      description:
        'A Supabase-backed portfolio SPA with authenticated admin editing and instant public updates.',
      tech_stack: ['React', 'React Router', 'Supabase', 'Vite'],
      github_url: 'https://github.com/',
      live_url: 'https://vercel.com/',
      sort_order: 2,
    },
  ],
}
