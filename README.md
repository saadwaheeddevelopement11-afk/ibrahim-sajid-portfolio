# Task 3 — Serverless CMS Portfolio

Modern tech portfolio SPA. Public content loads from **Supabase**. A protected `/admin` CMS updates the database — only after login.

## Stack

- React + TypeScript + Vite
- React Router (`/`, `/login`, `/admin`)
- Supabase Auth + PostgreSQL

## Setup

### 1. Install

```bash
npm install
```

### 2. Supabase database

1. Create a project at [supabase.com](https://supabase.com)
2. SQL Editor → run `supabase/schema.sql`
3. Copy Project URL + anon key from **Settings → API**

### 3. Create admin user (authentication)

1. Supabase → **Authentication → Users → Add user**
2. Enter your email + password (Auto Confirm User: ON)
3. SQL Editor → run `supabase/auth-rls.sql`  
   (public can **read**; only logged-in users can **write**)

### 4. Environment

```bash
cp .env.example .env
```

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### 5. Develop

```bash
npm run dev
```

- Public: `/`
- Login: `/login`
- Admin (protected): `/admin`

### 6. Deploy (Vercel)

1. Push to GitHub (never commit `.env`)
2. Add `VITE_SUPABASE_*` env vars in Vercel
3. Deploy

## Routes

| Path | Access |
|------|--------|
| `/` | Public portfolio |
| `/login` | Admin sign-in |
| `/admin` | Authenticated only |

## LinkedIn share tip

After deploy, post your live URL with a short caption, e.g.  
“Built a serverless CMS portfolio with React, Supabase Auth, and a protected admin panel — [your Vercel link]”
