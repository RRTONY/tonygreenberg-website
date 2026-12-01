-- Brockfolio (/brockfolio) session analytics, share links, share-link rate limiting and DAF tables (2026-12-01).
-- NOT YET APPLIED. Run once after 0001-0011, in the Supabase dashboard (SQL Editor > New query > paste this
-- file > Run) or through the Management API, as 0007-0011 were. Until it runs, /brockfolio still works:
-- analytics simply isn't recorded, Session Analytics shows no sessions, and share links can't be created
-- (src/lib/brockfolio/store.ts logs one warning and carries on).
--
-- Ported from the Brockfolio Manus app's drizzle/schema.ts (MySQL) to Postgres. The Manus database is NOT
-- copied; every table starts empty. Not carried over: `users` (Supabase Auth + the BROCKFOLIO_*_EMAILS
-- allow-list replace Manus OAuth and the shared passwords).
-- Changes from the app:
-- - visitor_sessions: also stores the account (user_id, email); session_key is derived on the server
--   from the account and its sign-in time (the app took a random id from the browser).
-- - access_tokens: password_hash (salted scrypt) instead of the plain-text password column.
-- - access_logs: grant_id / grant_expires_at, the one-hour pass a correct share password gives that browser.
-- - ip_rate_limits: now counts wrong share-link passwords per IP (5 → blocked until the owner unblocks it
--   in Session Analytics). The app used it to cap the shared partner password at 2 sessions per IP; with
--   named accounts that cap no longer applies.
-- - daf_*: same columns as the app. No page reads them yet (the app's DAF page showed its built-in data and
--   its dafRouter was never called); they're here so the DAF page can move to real records later.
--
-- Access model: same as 0001/0002/0006-0011. Row-level security is ON and there are no policies: only the
-- site's server (service-role key, src/app/brockfolio/actions.ts and the /brockfolio pages, all behind the
-- owner/partner gate) reads and writes these tables. Tony can read them in the Table Editor.

-- One row per Supabase sign-in that opened Brockfolio (visitor_sessions).
create table if not exists public.brockfolio_visitor_sessions (
  id bigint generated always as identity primary key,
  session_key text not null unique check (session_key ~ '^[a-f0-9]{32}$'),
  user_id uuid references auth.users (id) on delete set null,
  email text check (char_length(email) <= 320),
  mode text not null check (mode in ('owner', 'partner')),
  ip_address text check (char_length(ip_address) <= 45),
  user_agent text check (char_length(user_agent) <= 500),
  browser text check (char_length(browser) <= 64),
  started_at bigint not null,
  ended_at bigint,
  total_pages integer not null default 0 check (total_pages >= 0),
  total_duration_sec integer not null default 0 check (total_duration_sec >= 0),
  created_at timestamptz not null default now()
);
create index if not exists brockfolio_visitor_sessions_started_idx on public.brockfolio_visitor_sessions (started_at desc);
alter table public.brockfolio_visitor_sessions enable row level security;

-- One row per page visit within a session (page_views).
create table if not exists public.brockfolio_page_views (
  id bigint generated always as identity primary key,
  session_key text not null check (session_key ~ '^[a-f0-9]{32}$'),
  path text not null check (char_length(path) between 1 and 512),
  page_title text check (char_length(page_title) <= 255),
  entered_at bigint not null,
  left_at bigint,
  duration_sec integer not null default 0 check (duration_sec >= 0),
  scroll_depth integer default 0 check (scroll_depth between 0 and 100),
  created_at timestamptz not null default now()
);
create index if not exists brockfolio_page_views_session_idx on public.brockfolio_page_views (session_key, entered_at);
create index if not exists brockfolio_page_views_path_idx on public.brockfolio_page_views (path);
alter table public.brockfolio_page_views enable row level security;

-- Time-limited, password-protected share links (access_tokens).
create table if not exists public.brockfolio_access_tokens (
  id bigint generated always as identity primary key,
  token text not null unique check (token ~ '^[A-Za-z0-9_-]{24,64}$'),
  password_hash text not null check (password_hash like 'scrypt:%'),
  max_views integer not null default 6 check (max_views between 1 and 100),
  current_views integer not null default 0 check (current_views >= 0),
  expires_at timestamptz not null,
  label text check (char_length(label) <= 255),
  is_active boolean not null default true,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.brockfolio_access_tokens enable row level security;

-- Each successful share-link unlock (access_logs).
create table if not exists public.brockfolio_access_logs (
  id bigint generated always as identity primary key,
  token_id bigint not null references public.brockfolio_access_tokens (id) on delete cascade,
  accessed_at timestamptz not null default now(),
  ip_address text check (char_length(ip_address) <= 45),
  user_agent text check (char_length(user_agent) <= 500),
  grant_id text not null unique check (grant_id ~ '^[A-Za-z0-9_-]{16,64}$'),
  grant_expires_at timestamptz not null
);
create index if not exists brockfolio_access_logs_token_idx on public.brockfolio_access_logs (token_id, accessed_at desc);
alter table public.brockfolio_access_logs enable row level security;

-- Wrong share-link passwords per IP (ip_rate_limits).
create table if not exists public.brockfolio_ip_rate_limits (
  id bigint generated always as identity primary key,
  ip_address text not null unique check (char_length(ip_address) between 1 and 45),
  attempt_count integer not null default 0 check (attempt_count >= 0),
  is_blocked boolean not null default false,
  last_attempt_at timestamptz,
  blocked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.brockfolio_ip_rate_limits enable row level security;

-- Donor-advised fund accounts (daf_accounts).
create table if not exists public.brockfolio_daf_accounts (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 255),
  custodian text not null check (char_length(custodian) between 1 and 255),
  account_number text check (char_length(account_number) <= 64),
  balance numeric(15, 2) not null default 0,
  total_contributed numeric(15, 2) not null default 0,
  total_granted numeric(15, 2) not null default 0,
  total_tax_savings numeric(15, 2) not null default 0,
  investment_strategy text check (char_length(investment_strategy) <= 255),
  status text not null default 'active' check (status in ('active', 'closed', 'pending')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.brockfolio_daf_accounts enable row level security;

-- Money into a DAF (daf_contributions).
create table if not exists public.brockfolio_daf_contributions (
  id bigint generated always as identity primary key,
  account_id bigint not null references public.brockfolio_daf_accounts (id) on delete cascade,
  amount numeric(15, 2) not null,
  asset_type text not null check (char_length(asset_type) between 1 and 64),
  description text,
  tax_deduction numeric(15, 2),
  capital_gains_avoided numeric(15, 2),
  contributed_at bigint not null,
  tax_year integer not null check (tax_year between 1900 and 2200),
  created_at timestamptz not null default now()
);
create index if not exists brockfolio_daf_contributions_account_idx on public.brockfolio_daf_contributions (account_id, contributed_at desc);
alter table public.brockfolio_daf_contributions enable row level security;

-- Grants out of a DAF to charities (daf_grants).
create table if not exists public.brockfolio_daf_grants (
  id bigint generated always as identity primary key,
  account_id bigint not null references public.brockfolio_daf_accounts (id) on delete cascade,
  recipient_name text not null check (char_length(recipient_name) between 1 and 255),
  recipient_ein text check (char_length(recipient_ein) <= 20),
  amount numeric(15, 2) not null,
  purpose text,
  category text check (char_length(category) <= 64),
  status text not null default 'pending' check (status in ('pending', 'approved', 'disbursed', 'rejected')),
  granted_at bigint not null,
  created_at timestamptz not null default now()
);
create index if not exists brockfolio_daf_grants_account_idx on public.brockfolio_daf_grants (account_id, granted_at desc);
alter table public.brockfolio_daf_grants enable row level security;
