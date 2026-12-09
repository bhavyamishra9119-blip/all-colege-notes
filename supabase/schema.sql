-- =========================================================================
-- ALL COLLEGE NOTES — SUPABASE POSTGRESQL SCHEMA + ROW-LEVEL SECURITY (RLS)
-- =========================================================================
-- Run this script once in your Supabase Dashboard -> SQL Editor.
-- All sensitive tables deny direct anon/authenticated access via RLS and are
-- accessed exclusively by the Express backend using SUPABASE_SERVICE_ROLE_KEY.
-- =========================================================================

create extension if not exists pgcrypto;

-- 1. Portal Users (Admin + Registered Accounts)
create table if not exists public.portal_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  role text not null default 'student',
  is_super_admin boolean not null default false,
  password_salt text,
  password_hash text,
  bio text default 'Verified Student Account',
  last_device text default 'Web / Mobile',
  active_devices jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portal_users_username_lower
  on public.portal_users (lower(username));

-- 2. Live Telemetry & Audit Stream
create table if not exists public.telemetry_events (
  id text primary key,
  username text not null default 'Guest',
  action text not null,
  resource text not null default 'Academic Portal',
  details text default '',
  device text default 'Device',
  badge_color text default '#00f0ff',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_telemetry_events_created_at
  on public.telemetry_events (created_at desc);

-- 3. Unique Visitor Profiles
create table if not exists public.visitor_profiles (
  visitor_id text primary key,
  platform text not null default 'web',
  device text default 'Device',
  visits integer not null default 1,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now()
);

-- 4. Recent Visitor Logs
create table if not exists public.visitor_logs (
  id text primary key,
  visitor_id text not null,
  platform text not null,
  device text default 'Device',
  page text default 'home',
  is_new boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_visitor_logs_created_at
  on public.visitor_logs (created_at desc);

-- 5. Portal System Controls (Singleton Row 'default')
create table if not exists public.system_controls (
  id text primary key default 'default',
  announcement text not null default '',
  announcement_active boolean not null default false,
  maintenance_mode boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into public.system_controls (id, announcement, announcement_active, maintenance_mode)
values ('default', '', false, false)
on conflict (id) do nothing;

-- 6. Community Doubts & AI Verified Solutions
create table if not exists public.community_doubts (
  id text primary key,
  author text not null,
  subject text not null default 'General Engineering',
  question text not null,
  best_answer text,
  is_ai_verified boolean not null default false,
  ai_model text,
  upvotes integer not null default 1,
  answers_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_community_doubts_created_at
  on public.community_doubts (created_at desc);

-- =========================================================================
-- ROW-LEVEL SECURITY (RLS) HARDENING
-- =========================================================================
alter table public.portal_users enable row level security;
alter table public.telemetry_events enable row level security;
alter table public.visitor_profiles enable row level security;
alter table public.visitor_logs enable row level security;
alter table public.system_controls enable row level security;
alter table public.community_doubts enable row level security;

-- Public read-only access for system banners and community doubts
drop policy if exists "Public read system_controls" on public.system_controls;
create policy "Public read system_controls"
  on public.system_controls for select
  to anon, authenticated
  using (true);

drop policy if exists "Public read community_doubts" on public.community_doubts;
create policy "Public read community_doubts"
  on public.community_doubts for select
  to anon, authenticated
  using (true);

-- Explicit deny-all policies for client roles on private/admin tables
-- (Backend Express API uses SUPABASE_SERVICE_ROLE_KEY which bypasses RLS)
drop policy if exists "Deny direct client access portal_users" on public.portal_users;
create policy "Deny direct client access portal_users"
  on public.portal_users for all
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists "Deny direct client access telemetry_events" on public.telemetry_events;
create policy "Deny direct client access telemetry_events"
  on public.telemetry_events for all
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists "Deny direct client access visitor_profiles" on public.visitor_profiles;
create policy "Deny direct client access visitor_profiles"
  on public.visitor_profiles for all
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists "Deny direct client access visitor_logs" on public.visitor_logs;
create policy "Deny direct client access visitor_logs"
  on public.visitor_logs for all
  to anon, authenticated
  using (false)
  with check (false);

-- Explicit role grants so service_role backend REST calls never hit SQLSTATE 42501
grant usage on schema public to anon, authenticated, service_role;
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
grant select on public.system_controls, public.community_doubts to anon, authenticated;
