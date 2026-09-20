-- ============================================================
-- DevStudio — Supabase backend for the contact form + admin page
-- ============================================================
-- RUN THIS ONCE in the SQL editor of a NEW Supabase project:
--   https://supabase.com/dashboard > Create new project > SQL Editor
--
-- After running it:
--   1. Project Settings > API  → copy the "Project URL" and the
--      "anon" public key.
--   2. Paste both into CONFIG.supabase in script.js AND admin.html.
--   3. Set YOUR_ADMIN_KEY below to a strong passphrase. This key is
--      stored server-side only — you enter it on the admin page to
--      unlock it. It never ships in the site's code.
--
-- How it works:
--   • The contact form inserts a row (anon role, insert-only policy).
--   • The table has NO select policy, so nobody can read submissions
--     directly, even with the anon key.
--   • Reads only happen through get_enquiries(), which returns rows
--     only when given the correct admin key.
-- ============================================================

create table if not exists public.enquiries (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null,
  email        text not null,
  project_type text not null,
  budget       text not null,
  message      text not null
);

alter table public.enquiries enable row level security;

-- Visitors may submit the form.
drop policy if exists "anon can insert enquiries" on public.enquiries;
create policy "anon can insert enquiries" on public.enquiries
  for insert to anon
  with check (true);

-- No read policy is created on purpose (see comments above).

grant insert, select on table public.enquiries to anon;

-- Key-guarded read endpoint for the admin page.
create or replace function public.get_enquiries(admin_key text)
returns setof public.enquiries
language plpgsql
security definer
set search_path = public
as $$
begin
  if admin_key is null or admin_key = '' or admin_key <> 'YOUR_ADMIN_KEY' then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  return query select * from public.enquiries order by created_at desc;
end $$;

grant execute on function public.get_enquiries(text) to anon;