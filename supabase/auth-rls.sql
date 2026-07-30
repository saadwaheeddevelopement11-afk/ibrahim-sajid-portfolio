-- ============================================================
-- Auth + RLS hardening for Task 3 portfolio
-- Run this AFTER creating an admin user in Supabase Auth
-- ============================================================
-- 1) Supabase Dashboard → Authentication → Users → Add user
--    (email + password for yourself)
-- 2) Authentication → Providers → Email → enable Email
-- 3) Run this SQL in SQL Editor
-- ============================================================

-- Turn RLS back on
alter table profiles enable row level security;
alter table skills enable row level security;
alter table projects enable row level security;

-- Drop old policies if re-running
drop policy if exists "Public can read profiles" on profiles;
drop policy if exists "Auth can update profiles" on profiles;
drop policy if exists "Public can read skills" on skills;
drop policy if exists "Auth can insert skills" on skills;
drop policy if exists "Auth can update skills" on skills;
drop policy if exists "Auth can delete skills" on skills;
drop policy if exists "Public can read projects" on projects;
drop policy if exists "Auth can insert projects" on projects;
drop policy if exists "Auth can update projects" on projects;
drop policy if exists "Auth can delete projects" on projects;

-- Public visitors can READ everything
create policy "Public can read profiles"
  on profiles for select
  to anon, authenticated
  using (true);

create policy "Public can read skills"
  on skills for select
  to anon, authenticated
  using (true);

create policy "Public can read projects"
  on projects for select
  to anon, authenticated
  using (true);

-- Only logged-in users can WRITE
create policy "Auth can update profiles"
  on profiles for update
  to authenticated
  using (true)
  with check (true);

create policy "Auth can insert skills"
  on skills for insert
  to authenticated
  with check (true);

create policy "Auth can update skills"
  on skills for update
  to authenticated
  using (true)
  with check (true);

create policy "Auth can delete skills"
  on skills for delete
  to authenticated
  using (true);

create policy "Auth can insert projects"
  on projects for insert
  to authenticated
  with check (true);

create policy "Auth can update projects"
  on projects for update
  to authenticated
  using (true)
  with check (true);

create policy "Auth can delete projects"
  on projects for delete
  to authenticated
  using (true);
