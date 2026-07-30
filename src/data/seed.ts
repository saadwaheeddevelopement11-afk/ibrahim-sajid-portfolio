import type { PortfolioData } from '../types/portfolio'

/** Seed used only when Supabase is not configured yet (local preview). */
export const localSeed: PortfolioData = {
  profile: {
    id: 'local-profile',
    name: 'Ayesha Sajid',
    title: 'Full-Stack Developer',
    hook: 'I build sharp interfaces and serverless systems that feel fast, clear, and intentional.',
    bio: 'I am a software engineer focused on modern React applications, clean state architecture, and cloud-backed products. My work spans dashboards, CMS-driven sites, and full-stack SPAs where design systems and data flow have to stay in sync. I care about readable code, bold UI craft, and shipping work that holds up in production.',
  },
  skills: [
    { id: 's1', name: 'TypeScript', category: 'Languages', sort_order: 1 },
    { id: 's2', name: 'JavaScript', category: 'Languages', sort_order: 2 },
    { id: 's3', name: 'HTML / CSS', category: 'Languages', sort_order: 3 },
    { id: 's4', name: 'React', category: 'Frameworks', sort_order: 4 },
    { id: 's5', name: 'React Router', category: 'Frameworks', sort_order: 5 },
    { id: 's6', name: 'Vite', category: 'Tools', sort_order: 6 },
    { id: 's7', name: 'Supabase', category: 'Tools', sort_order: 7 },
    { id: 's8', name: 'Redux Toolkit', category: 'Frameworks', sort_order: 8 },
    { id: 's9', name: 'Git / GitHub', category: 'Tools', sort_order: 9 },
    { id: 's10', name: 'Vercel', category: 'Tools', sort_order: 10 },
  ],
  projects: [
    {
      id: 'p1',
      title: 'GoodFood Dashboard',
      description:
        'A React state-driven restaurant dashboard with live metrics, inventory views, and polished operator UI.',
      tech_stack: ['React', 'TypeScript', 'Redux Toolkit', 'Recharts'],
      github_url: 'https://github.com/',
      live_url: 'https://vercel.com/',
      sort_order: 1,
    },
    {
      id: 'p2',
      title: 'Serverless CMS Portfolio',
      description:
        'This portfolio itself — a Supabase-backed SPA with a hidden admin route for live content updates.',
      tech_stack: ['React', 'React Router', 'Supabase', 'Vite'],
      github_url: 'https://github.com/',
      live_url: 'https://vercel.com/',
      sort_order: 2,
    },
  ],
}
