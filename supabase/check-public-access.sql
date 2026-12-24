-- Read-only check: which tables can someone read with the public (anon) key?
-- Run it in the Supabase SQL Editor. Nothing is changed.
--
-- "READABLE BY ANYONE" is fine for "tours" (it is shown on the website). It is
-- a problem for bookings, trip_requests, chat_conversations or profiles.

select
  c.relname as table_name,
  c.relrowsecurity as row_level_security_on,
  case
    when not (has_table_privilege('anon', c.oid, 'select') or has_any_column_privilege('anon', c.oid, 'select'))
      then 'blocked'
    when c.relkind in ('v', 'm') then 'CHECK: this is a view, it may bypass row-level security'
    when not c.relrowsecurity then 'READABLE BY ANYONE'
    when p.policies is null then 'blocked'
    else 'READABLE BY ANYONE, limited by these policies: ' || p.policies
  end as public_read_access
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
left join lateral (
  select string_agg(policyname || ' [' || coalesce(qual, 'true') || ']', '; ') as policies
  from pg_policies
  where schemaname = 'public'
    and tablename = c.relname
    and cmd in ('SELECT', 'ALL')
    and roles && array['anon', 'public']::name[]
) p on true
where n.nspname = 'public' and c.relkind in ('r', 'p', 'v', 'm')
order by c.relname;
