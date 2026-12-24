-- Vortex Tours: tables for bookings, trip requests and chat conversations.
--
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- It is safe to run again, and it never deletes data. If a table with one of
-- these names already exists, only the missing columns are added to it.

begin;

-- ---------------------------------------------------------------- bookings
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid()
);
alter table public.bookings
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists full_name text,
  add column if not exists email text,
  add column if not exists phone text,
  add column if not exists tour_slug text,
  add column if not exists tour_name text,
  add column if not exists tour_dates text,
  add column if not exists travelers integer,
  add column if not exists message text,
  add column if not exists price_per_person_usd numeric,
  add column if not exists estimated_total_usd numeric,
  -- For staff only:
  add column if not exists status text not null default 'New',
  add column if not exists notes text not null default '',
  -- Set by the website after it tries to email the team:
  add column if not exists notified_email boolean not null default false,
  add column if not exists notify_error text;

-- ----------------------------------------------------------- trip_requests
-- type: 'plan' = Plan Your Trip form, 'custom' = Build Your Own Trip form
create table if not exists public.trip_requests (
  id uuid primary key default gen_random_uuid()
);
alter table public.trip_requests
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists type text,
  add column if not exists full_name text,
  add column if not exists email text,
  add column if not exists phone text,
  add column if not exists destinations text[] not null default '{}',
  add column if not exists flexible_destination boolean not null default false,
  add column if not exists interests text[] not null default '{}',
  add column if not exists date_mode text,
  add column if not exists start_date date,
  add column if not exists end_date date,
  add column if not exists group_size text,
  add column if not exists duration text,
  add column if not exists pace text,
  add column if not exists budget text,
  add column if not exists message text,
  -- For staff only:
  add column if not exists status text not null default 'New',
  add column if not exists notes text not null default '',
  -- Set by the website after it tries to email the team:
  add column if not exists notified_email boolean not null default false,
  add column if not exists notify_error text;

-- Only the four statuses used in the admin area are accepted.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'bookings_status_allowed') then
    alter table public.bookings add constraint bookings_status_allowed
      check (status in ('New', 'Contacted', 'Confirmed', 'Cancelled')) not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'trip_requests_status_allowed') then
    alter table public.trip_requests add constraint trip_requests_status_allowed
      check (status in ('New', 'Contacted', 'Confirmed', 'Cancelled')) not valid;
  end if;
end $$;

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
create index if not exists trip_requests_created_at_idx on public.trip_requests (created_at desc);

-- ------------------------------------------------------ chat_conversations
-- messages: [{ "role": "user" | "bot", "text": "...", "at": "ISO time" }, ...]
create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  messages jsonb not null default '[]'::jsonb,
  -- For staff only:
  notes text not null default ''
);
create index if not exists chat_conversations_updated_at_idx on public.chat_conversations (updated_at desc);

-- Adds messages to a conversation in one step. A conversation stops growing
-- at 500 messages, so a script cannot fill the database through one chat.
create or replace function public.append_chat_messages(p_session_id text, p_messages jsonb)
returns void
language sql
set search_path = ''
as $$
  insert into public.chat_conversations as c (session_id, messages)
  values (p_session_id, p_messages)
  on conflict (session_id) do update
    set messages = c.messages || excluded.messages,
        updated_at = now()
    where jsonb_array_length(c.messages) < 500;
$$;

-- Bookings received per day in Pakistan time, for the dashboard.
create or replace function public.bookings_per_day(p_since date)
returns table (day date, total bigint)
language sql
stable
set search_path = ''
as $$
  select (created_at at time zone 'Asia/Karachi')::date as day, count(*) as total
  from public.bookings
  where created_at >= (p_since::timestamp at time zone 'Asia/Karachi')
  group by 1
  order by 1;
$$;

-- ---------------------------------------------------------------- security
-- Row-level security is on and there are no policies, so the public (anon) key
-- and signed-in users can neither read nor write. The website's server uses the
-- service role key, which is allowed through.
alter table public.bookings enable row level security;
alter table public.trip_requests enable row level security;
alter table public.chat_conversations enable row level security;

revoke all on public.bookings, public.trip_requests, public.chat_conversations from anon, authenticated;
grant select, insert, update on public.bookings, public.trip_requests, public.chat_conversations to service_role;

revoke execute on function public.append_chat_messages(text, jsonb) from public, anon, authenticated;
revoke execute on function public.bookings_per_day(date) from public, anon, authenticated;
grant execute on function public.append_chat_messages(text, jsonb) to service_role;
grant execute on function public.bookings_per_day(date) to service_role;

commit;

-- Make the new tables visible to the website straight away.
notify pgrst, 'reload schema';
