# Ibrahim Sajid — Serverless CMS Portfolio

Full-stack portfolio SPA for **Ibrahim Sajid**. Public content loads from Supabase. `/admin` is protected by Supabase Auth.

## Stack

- React + TypeScript + Vite
- React Router (`/`, `/login`, `/admin`)
- Supabase Auth + PostgreSQL
- Studio atlas visual direction (Bricolage Grotesque + Figtree, dusk skyline hero)

## Important: use a NEW Supabase project

Do **not** reuse Ayesha’s Supabase keys. Create a fresh project for Ibrahim.

## Setup checklist

### 1. Install

```bash
cd "ibrahim-sajid-portfolio"
npm install
```

### 2. Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. SQL Editor → run `supabase/schema.sql`
3. Authentication → Users → Add user (Auto Confirm ON)
4. SQL Editor → run `supabase/auth-rls.sql`
5. Copy Project URL + anon key

### 3. Environment

```bash
cp .env.example .env
```

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### 4. Run locally

```bash
npm run dev
```

- Public: `/`
- Login: `/login`
- Admin: `/admin`

### 5. Deploy

1. New GitHub repo
2. Push this folder
3. Import in Vercel
4. Add the same two env vars
5. Deploy

## Suggested test accounts (create in Supabase Auth)

| Name | Email example | Notes |
|------|----------------|-------|
| Ibrahim Sajid | `ibrahim.sajid@portfolio.dev` | Auto Confirm ON |
| Instructor / tester | `tester@portfolio.dev` | Optional second account |

## Design note

This copy intentionally uses a **terminal / blueprint** look (Sora + IBM Plex Mono, grid paper, terminal-green accents) so it does not match Ayesha’s mint editorial portfolio.
