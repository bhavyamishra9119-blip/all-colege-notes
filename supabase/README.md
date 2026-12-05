# Supabase Setup for All College Notes

## 1. Create Database Tables & RLS Policies
1. Open your Supabase project -> **SQL Editor**.
2. Paste the contents of [`schema.sql`](./schema.sql) and click **Run**.

## 2. Configure Environment Variables (Vercel & Local `.env.local`)
Add these server-side variables in **Vercel Project Settings -> Environment Variables** (and `.env.local` for local testing):

- `SUPABASE_URL`: `https://<your-project-ref>.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase **service_role** key (never expose this in `client/`)
- `ADMIN_ACCESS_CODE`: Strong secret passcode for `Ctrl+Shift+A` Super Admin login
- `ADMIN_JWT_SECRET`: Random 32+ character string for signing HMAC-SHA256 admin session tokens
- `GEMINI_API_KEY` / `GROQ_API_KEY` (optional): Direct fallback keys for `/api/ai-assistant` and `/api/solve-doubt`
