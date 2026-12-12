# Sarvam Haritham — Solid Waste Hotspot Tracker

100% free-tier monorepo containing two mobile-first React applications sharing one Supabase backend:

- **`apps/public-pwa`**: Kerala Solid Waste Hotspot Tracker & AI Waste Segregator (Beta live for **Chengannur Taluk, Alappuzha District**).
- **`apps/admin-dashboard`**: Standalone Admin-Only Monitoring & Control Portal.
- **`supabase/`**: PostgreSQL + PostGIS schema, RLS policies, RPCs, seed data, and Edge Functions (`time-token`, `notify-authority`).
- **`packages/shared`**: Shared TypeScript types and Kerala District → Taluk → Local Body hierarchy.

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure Supabase**
   - Create a free-tier project at [supabase.com](https://supabase.com).
   - Run `supabase/migrations/20261212000001_initial_schema.sql` and `supabase/seed.sql` in the SQL Editor (or via `supabase db push`).
   - Create an admin user in Supabase Auth matching the email in `public.admin_users` (e.g., `admin@keralacivic.org`).
   - Set Edge Function secrets:
     ```bash
     supabase secrets set RESEND_API_KEY=... RESEND_FROM_EMAIL="GoKeralaGreen <onboarding@resend.dev>" TIME_TOKEN_SECRET=... TELEGRAM_BOT_TOKEN=...
     ```
   - Deploy Edge Functions:
     ```bash
     supabase functions deploy time-token notify-authority
     ```

3. **Run Locally**
   - Copy `.env.example` to `.env` in both `apps/public-pwa` and `apps/admin-dashboard`.
   - `npm run dev:public` (http://localhost:5173)
   - `npm run dev:admin` (http://localhost:5174)

4. **GitHub Keep-Alive**
   - Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` to GitHub repository Secrets for `.github/workflows/keep-alive.yml`.
