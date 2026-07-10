-- Cardano Atlas production schema for PostgreSQL/Supabase.
-- The app can run from seeded data without DATABASE_URL, but these tables are
-- ready for durable project submissions, claims, metrics, governance, and alerts.

create extension if not exists pgcrypto;

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text not null,
  description text not null,
  category text not null,
  status text not null check (status in ('live', 'beta', 'research', 'paused', 'archived')),
  website text,
  docs_url text,
  github_url text,
  x_url text,
  logo_url text,
  launched_at timestamptz,
  tags text[] not null default '{}',
  metrics jsonb not null default '{}',
  links jsonb not null default '[]',
  source text not null default 'community',
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists tools (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  summary text not null,
  category text not null,
  website text,
  docs_url text,
  github_url text,
  maturity text not null default 'production',
  tags text[] not null default '{}',
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists roadmap_items (
  id uuid primary key default gen_random_uuid(),
  era text not null,
  title text not null,
  summary text not null,
  status text not null,
  starts_at date,
  target_at date,
  impact text not null,
  source_url text,
  updated_at timestamptz not null default now()
);

create table if not exists governance_proposals (
  id uuid primary key default gen_random_uuid(),
  external_id text unique,
  title text not null,
  summary text not null,
  status text not null,
  category text not null,
  yes_votes numeric,
  no_votes numeric,
  abstain_votes numeric,
  source_url text,
  closes_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists project_submissions (
  id uuid primary key default gen_random_uuid(),
  project_slug text,
  payload jsonb not null,
  wallet_address text,
  wallet_signature text,
  moderation_status text not null default 'pending' check (moderation_status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create table if not exists watchlist_items (
  id uuid primary key default gen_random_uuid(),
  wallet_address text not null,
  project_slug text not null references projects(slug) on delete cascade,
  created_at timestamptz not null default now(),
  unique(wallet_address, project_slug)
);

create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  wallet_address text,
  email text,
  topic text not null,
  delivery_channel text not null check (delivery_channel in ('in_app', 'email', 'webhook')),
  enabled boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists projects_category_idx on projects(category);
create index if not exists projects_status_idx on projects(status);
create index if not exists projects_updated_at_idx on projects(updated_at desc);
create index if not exists governance_status_idx on governance_proposals(status);
create index if not exists submissions_status_idx on project_submissions(moderation_status);
