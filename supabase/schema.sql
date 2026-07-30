-- ============================================================
-- Task 3: Serverless CMS Portfolio — Supabase schema
-- Run this in Supabase → SQL Editor → New query → Run
-- Then disable RLS on each table (Table Editor → RLS → Off)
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

-- Seed profile (edit after insert if you like)
insert into profiles (name, title, hook, bio)
values (
  'Ayesha Sajid',
  'Full-Stack Developer',
  'I build sharp interfaces and serverless systems that feel fast, clear, and intentional.',
  'I am a software engineer focused on modern React applications, clean state architecture, and cloud-backed products. My work spans dashboards, CMS-driven sites, and full-stack SPAs where design systems and data flow have to stay in sync. I care about readable code, bold UI craft, and shipping work that holds up in production.'
);

insert into skills (name, category, sort_order) values
  ('TypeScript', 'Languages', 1),
  ('JavaScript', 'Languages', 2),
  ('HTML / CSS', 'Languages', 3),
  ('React', 'Frameworks', 4),
  ('React Router', 'Frameworks', 5),
  ('Redux Toolkit', 'Frameworks', 6),
  ('Vite', 'Tools', 7),
  ('Supabase', 'Tools', 8),
  ('Git / GitHub', 'Tools', 9),
  ('Vercel', 'Tools', 10);

insert into projects (title, description, tech_stack, github_url, live_url, sort_order) values
  (
    'GoodFood Dashboard',
    'A React state-driven restaurant dashboard with live metrics, inventory views, and polished operator UI.',
    array['React', 'TypeScript', 'Redux Toolkit', 'Recharts'],
    'https://github.com/',
    'https://vercel.com/',
    1
  ),
  (
    'Serverless CMS Portfolio',
    'A Supabase-backed SPA with a hidden admin route for live content updates — no hardcoded portfolio data.',
    array['React', 'React Router', 'Supabase', 'Vite'],
    'https://github.com/',
    'https://vercel.com/',
    2
  );

-- Assignment note (updated):
-- First seed uses open access. After creating an Auth user, run auth-rls.sql
-- so the public can READ but only authenticated users can WRITE.
alter table profiles disable row level security;
alter table skills disable row level security;
alter table projects disable row level security;
