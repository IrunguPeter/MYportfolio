-- ============================================================
-- DevStudio — Finances, Invoices & Marketing (run AFTER supabase-setup.sql)
-- ============================================================
-- Run this in the Supabase SQL editor after you've already run
-- admin/supabase-setup.sql.
--
--   • YOUR_ADMIN_KEY must be the SAME passphrase you set in
--     admin/supabase-setup.sql (the one you type on admin.html).
--
--   • These tables have RLS enabled with NO policies, so nothing is
--     readable or writable directly — not even with the anon key.
--     All access goes through the key-guarded functions below.
--
--   • IntaSend notes: admin.html uses IntaSend's Checkout Link API
--     with the PUBLISHABLE key only (safe client-side). The payment
--     link it generates is stored in `invoices.payment_url`.
-- ============================================================

-- ---------- Tables ----------

create table if not exists public.transactions (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  kind        text not null check (kind in ('income','expense')),
  category    text not null default 'General',
  description text not null,
  amount      numeric(12,2) not null check (amount > 0),
  currency    text not null default 'KES',
  tx_date     date not null default current_date
);

create table if not exists public.invoices (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  invoice_no   text not null,
  client_name  text not null,
  client_email text,
  client_phone text,
  description  text not null,
  amount       numeric(12,2) not null check (amount > 0),
  currency     text not null default 'KES',
  due_date     date,
  status       text not null default 'pending' check (status in ('pending','paid')),
  payment_url  text not null,
  intasend_ref text
);

create table if not exists public.marketing_plans (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  channel     text not null check (channel in ('youtube','tiktok','instagram')),
  title       text not null,
  description text not null default '',
  cost        numeric(12,2) not null default 0 check (cost >= 0),
  status      text not null default 'planned' check (status in ('planned','running','done')),
  start_date  date
);

alter table public.transactions enable row level security;
alter table public.invoices enable row level security;
alter table public.marketing_plans enable row level security;

-- ---------- Admin key check ----------

create or replace function public.is_admin_key(admin_key text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select $1 = 'YOUR_ADMIN_KEY'
$$;

-- ---------- Transactions ----------

create or replace function public.get_transactions(admin_key text)
returns setof public.transactions
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  return query select * from public.transactions order by tx_date desc, created_at desc;
end $$;

create or replace function public.add_transaction(
  admin_key text, kind text, category text, description text,
  amount numeric, currency text, tx_date date
)
returns public.transactions
language plpgsql
security definer
set search_path = public
as $$
declare t public.transactions;
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  insert into public.transactions (kind, category, description, amount, currency, tx_date)
  values (kind, coalesce(category, 'General'), description, amount,
          coalesce(currency, 'KES'), coalesce(tx_date, current_date))
  returning * into t;
  return t;
end $$;

create or replace function public.delete_transaction(admin_key text, tid uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  delete from public.transactions where id = tid;
end $$;

-- ---------- Invoices ----------

create or replace function public.get_invoices(admin_key text)
returns setof public.invoices
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  return query select * from public.invoices order by created_at desc;
end $$;

create or replace function public.store_invoice(
  admin_key text, invoice_no text, client_name text, client_email text,
  client_phone text, description text, amount numeric, currency text,
  due_date date, payment_url text, intasend_ref text
)
returns public.invoices
language plpgsql
security definer
set search_path = public
as $$
declare v public.invoices;
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  insert into public.invoices
    (invoice_no, client_name, client_email, client_phone, description,
     amount, currency, due_date, payment_url, intasend_ref)
  values
    (invoice_no, client_name, client_email, client_phone, description,
     amount, coalesce(currency, 'KES'), due_date, payment_url, intasend_ref)
  returning * into v;
  return v;
end $$;

create or replace function public.update_invoice_status(admin_key text, iid uuid, nstatus text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  update public.invoices set status = nstatus where id = iid;
end $$;

create or replace function public.delete_invoice(admin_key text, iid uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  delete from public.invoices where id = iid;
end $$;

-- ---------- Marketing plans ----------

create or replace function public.get_marketing_plans(admin_key text)
returns setof public.marketing_plans
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  return query select * from public.marketing_plans order by channel, start_date nulls last, created_at;
end $$;

create or replace function public.add_marketing_plan(
  admin_key text, channel text, title text, description text,
  cost numeric, start_date date
)
returns public.marketing_plans
language plpgsql
security definer
set search_path = public
as $$
declare p public.marketing_plans;
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  insert into public.marketing_plans (channel, title, description, cost, start_date)
  values (channel, title, coalesce(description, ''), coalesce(cost, 0), start_date)
  returning * into p;
  return p;
end $$;

create or replace function public.update_marketing_status(admin_key text, pid uuid, nstatus text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  update public.marketing_plans set status = nstatus where id = pid;
end $$;

create or replace function public.delete_marketing_plan(admin_key text, pid uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin_key(admin_key) then
    raise exception 'Unauthorized' using errcode = '28000';
  end if;
  delete from public.marketing_plans where id = pid;
end $$;

-- ---------- Grants (anon can CALL the functions, but only with the key) ----------

grant execute on function public.is_admin_key(text) to anon;
grant execute on function public.get_transactions(text) to anon;
grant execute on function public.add_transaction(text, text, text, text, numeric, text, date) to anon;
grant execute on function public.delete_transaction(text, uuid) to anon;
grant execute on function public.get_invoices(text) to anon;
grant execute on function public.store_invoice(text, text, text, text, text, text, numeric, text, date, text, text) to anon;
grant execute on function public.update_invoice_status(text, uuid, text) to anon;
grant execute on function public.delete_invoice(text, uuid) to anon;
grant execute on function public.get_marketing_plans(text) to anon;
grant execute on function public.add_marketing_plan(text, text, text, text, numeric, date) to anon;
grant execute on function public.update_marketing_status(text, uuid, text) to anon;
grant execute on function public.delete_marketing_plan(text, uuid) to anon;