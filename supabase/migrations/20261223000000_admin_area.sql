-- =====================================================================
-- VortexTours: bookings, trip requests and chat conversations
-- (used by the public forms, the chat widget and the private /admin area)
--
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Safe to run again: every statement is idempotent.
--
-- Security model
--   * Row-level security is ON for all three tables and there are NO
--     policies, so the public anon key (and any signed-in non-staff user)
--     can neither read nor write them.
--   * The site writes and reads them only from server code, using the
--     service-role key (SUPABASE_SERVICE_ROLE_KEY), which bypasses RLS.
-- =====================================================================

create extension if not exists pgcrypto;

-- Keeps updated_at current on every UPDATE.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- bookings: the /book "Reserve your spot" form
-- ---------------------------------------------------------------------
create table if not exists public.bookings (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  full_name   text not null check (char_length(full_name) between 1 and 200),
  email       text not null check (char_length(email) between 3 and 254),
  phone       text not null check (char_length(phone) between 7 and 50),
  tour_slug   text,
  tour_name   text,          -- null = general inquiry, no tour picked
  tour_dates  text,
  travelers   integer not null default 1 check (travelers between 1 and 100),
  message     text not null default '',   -- the visitor's "special requests"
  consent     boolean not null default false,
  details     jsonb not null default '{}'::jsonb,  -- duration, route, prices...
  status      text not null default 'new'
              check (status in ('new', 'contacted', 'confirmed', 'cancelled')),
  notes       text not null default ''    -- private staff notes
);

-- Adds status/notes if a bookings table already existed without them.
alter table public.bookings add column if not exists status text not null default 'new';
alter table public.bookings add column if not exists notes text not null default '';

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists bookings_status_idx on public.bookings (status);

drop trigger if exists bookings_set_updated_at on public.bookings;
create trigger bookings_set_updated_at
  before update on public.bookings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- trip_requests: /plan-your-trip and /build-your-trip
-- ---------------------------------------------------------------------
create table if not exists public.trip_requests (
  id                   uuid primary key default gen_random_uuid(),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  kind                 text not null check (kind in ('plan_your_trip', 'build_your_trip')),
  full_name            text not null check (char_length(full_name) between 1 and 200),
  email                text not null check (char_length(email) between 3 and 254),
  phone                text not null check (char_length(phone) between 7 and 50),
  interests            text[] not null default '{}',
  destinations         text[] not null default '{}',
  flexible_destination boolean not null default false,
  date_mode            text not null default 'flexible' check (date_mode in ('exact', 'flexible')),
  start_date           date,
  end_date             date,
  travelers            text not null default '',   -- group size label, e.g. "Couple"
  duration             text not null default '',
  budget               text not null default '',
  pace                 text,                        -- build-your-trip only
  message              text not null default '',    -- the visitor's notes
  consent              boolean not null default false,
  status               text not null default 'new'
                       check (status in ('new', 'contacted', 'confirmed', 'cancelled')),
  notes                text not null default ''     -- private staff notes
);

alter table public.trip_requests add column if not exists status text not null default 'new';
alter table public.trip_requests add column if not exists notes text not null default '';

create index if not exists trip_requests_created_at_idx on public.trip_requests (created_at desc);
create index if not exists trip_requests_status_idx on public.trip_requests (status);
create index if not exists trip_requests_kind_idx on public.trip_requests (kind);

drop trigger if exists trip_requests_set_updated_at on public.trip_requests;
create trigger trip_requests_set_updated_at
  before update on public.trip_requests
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- chat_conversations: one row per chat widget session
-- messages = [{ "role": "user" | "assistant", "content": "...", "at": "<iso time>" }, ...]
-- ---------------------------------------------------------------------
create table if not exists public.chat_conversations (
  session_id    text primary key check (session_id ~ '^[A-Za-z0-9_-]{8,64}$'),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  messages      jsonb not null default '[]'::jsonb check (jsonb_typeof(messages) = 'array'),
  message_count integer generated always as (jsonb_array_length(messages)) stored
);

create index if not exists chat_conversations_updated_at_idx on public.chat_conversations (updated_at desc);

-- Appends messages atomically (two quick turns can't overwrite each other).
-- A conversation stops growing at 400 messages.
create or replace function public.append_chat_messages(p_session_id text, p_messages jsonb)
returns void
language sql
set search_path = ''
as $$
  insert into public.chat_conversations as c (session_id, messages)
  values (p_session_id, p_messages)
  on conflict (session_id) do update
    set messages   = c.messages || excluded.messages,
        updated_at = now()
    where jsonb_array_length(c.messages) < 400;
$$;

-- Only the server (service role) may call it.
revoke all on function public.append_chat_messages(text, jsonb) from public, anon, authenticated;
grant execute on function public.append_chat_messages(text, jsonb) to service_role;

-- ---------------------------------------------------------------------
-- Lock the tables down: RLS on, no policies, no grants to public roles.
-- ---------------------------------------------------------------------
alter table public.bookings           enable row level security;
alter table public.trip_requests      enable row level security;
alter table public.chat_conversations enable row level security;

revoke all on table public.bookings           from anon, authenticated;
revoke all on table public.trip_requests      from anon, authenticated;
revoke all on table public.chat_conversations from anon, authenticated;

grant all on table public.bookings           to service_role;
grant all on table public.trip_requests      to service_role;
grant all on table public.chat_conversations to service_role;

-- Make the new tables visible to the API straight away.
notify pgrst, 'reload schema';

-- =====================================================================
-- Optional check (run separately): which public tables have RLS off?
-- Any row returned here with rls_enabled = false is readable/writable
-- with the public anon key (subject to grants).
--
--   select c.relname as table_name, c.relrowsecurity as rls_enabled
--   from pg_class c
--   join pg_namespace n on n.oid = c.relnamespace
--   where n.nspname = 'public' and c.relkind = 'r'
--   order by 1;
--
-- If "profiles" (left over from the old visitor accounts) shows
-- rls_enabled = false, lock it down too:
--
--   alter table public.profiles enable row level security;
-- =====================================================================
