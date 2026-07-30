-- ============================================================
-- Ibrahim Sajid — Serverless CMS Portfolio schema
-- Run in Supabase → SQL Editor
-- ============================================================

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text not null,
  hook text not null,
  bio text not null,
  updated_at timestamptz default now()
);

create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null default 'Tools',
  sort_order int not null default 0
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  tech_stack text[] not null default '{}',
  github_url text not null default '',
  live_url text not null default '',
  sort_order int not null default 0
);

insert into profiles (name, title, hook, bio)
values (
  'Ibrahim Sajid',
  'Software Engineer',
  'I craft reliable products with clean code, bold interfaces, and systems that scale without drama.',
  'I am a software engineer focused on building practical web applications, APIs, and cloud-connected tools. I enjoy turning messy requirements into clear user flows, strong architecture, and interfaces people actually want to use. My recent work includes React SPAs, serverless backends, and CMS-driven product surfaces.'
);

insert into skills (name, category, sort_order) values
  ('TypeScript', 'Languages', 1),
  ('JavaScript', 'Languages', 2),
  ('Python', 'Languages', 3),
  ('React', 'Frameworks', 4),
  ('Node.js', 'Frameworks', 5),
  ('React Router', 'Frameworks', 6),
  ('Supabase', 'Tools', 7),
  ('PostgreSQL', 'Tools', 8),
  ('Git / GitHub', 'Tools', 9),
  ('Vercel', 'Tools', 10);

insert into projects (title, description, tech_stack, github_url, live_url, sort_order) values
  (
    'Ops Pulse Dashboard',
    'An operations dashboard with live metrics, filterable tables, and role-aware views for day-to-day team decisions.',
    array['React', 'TypeScript', 'Recharts', 'Vite'],
    'https://github.com/',
    'https://vercel.com/',
    1
  ),
  (
    'Serverless CMS Portfolio',
    'A Supabase-backed portfolio SPA with authenticated admin editing and instant public updates.',
    array['React', 'React Router', 'Supabase', 'Vite'],
    'https://github.com/',
    'https://vercel.com/',
    2
  );

-- Temporary open access for first seed. After creating Auth users, run auth-rls.sql.
alter table profiles disable row level security;
alter table skills disable row level security;
alter table projects disable row level security;
