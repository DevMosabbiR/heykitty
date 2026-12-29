-- ============================================================
-- KittyLove — Gmail দিয়ে Pro plan দেওয়া (Admin plan grant)
-- ------------------------------------------------------------
-- ★ প্রথমবার শুধু এই file-টা Supabase SQL Editor-এ চালাও:
--   supabase.com → তোমার project → SQL Editor → New query
--   → পুরোটা paste → Run
-- তারপর Admin panel থেকে যেকোনো Gmail + plan (Weekly/Monthly/
-- Yearly) select করে দিলেই ওই account pro হয়ে যাবে।
-- Account এখনো না থাকলে grant জমা থাকবে — ওই Gmail দিয়ে
-- sign up/login করলেই plan নিজে নিজে চালু হয়ে যাবে।
-- এই file বারবার চালালেও সমস্যা নেই।
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- plan_grants — যাদের account এখনো হয়নি, তাদের জন্য জমা plan
-- ------------------------------------------------------------
create table if not exists public.plan_grants (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  plan text not null check (plan in ('weekly', 'monthly', 'yearly')),
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table public.plan_grants enable row level security;

drop policy if exists "plan_grants: admin all" on public.plan_grants;
drop policy if exists "plan_grants: read own" on public.plan_grants;
drop policy if exists "plan_grants: delete own" on public.plan_grants;

-- Admin সব grant দেখতে/বদলাতে/মুছতে পারবে
create policy "plan_grants: admin all"
  on public.plan_grants for all
  using (public.is_admin())
  with check (public.is_admin());

-- User শুধু নিজের email-এর grant দেখতে/মুছতে পারবে
create policy "plan_grants: read own"
  on public.plan_grants for select
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

create policy "plan_grants: delete own"
  on public.plan_grants for delete
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- ------------------------------------------------------------
-- grant_plan(email, plan) — Admin panel-এর "Give a plan" button
-- Account থাকলে সাথে সাথে subscription চালু/বাড়ানো হয়
-- (expiry = max(এখন, আগের expiry) + plan-এর দিন)।
-- Account না থাকলে plan_grants-এ জমা থাকে।
-- ------------------------------------------------------------
create or replace function public.grant_plan(p_email text, p_plan text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text := lower(trim(p_email));
  v_days integer;
  v_user_id uuid;
  v_current_expiry timestamptz;
  v_new_expiry timestamptz;
begin
  if not public.is_admin() then
    raise exception 'Admin access only';
  end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Please enter a valid email address';
  end if;
  v_days := case p_plan
    when 'weekly' then 7
    when 'monthly' then 30
    when 'yearly' then 365
  end;
  if v_days is null then
    raise exception 'Unknown plan';
  end if;

  select id into v_user_id
  from public.profiles
  where lower(email) = v_email
  limit 1;

  if v_user_id is not null then
    select expires_at into v_current_expiry
    from public.subscriptions
    where user_id = v_user_id;
    v_new_expiry := greatest(now(), coalesce(v_current_expiry, now()))
      + make_interval(days => v_days);
    insert into public.subscriptions (user_id, plan, starts_at, expires_at, updated_at, active)
    values (v_user_id, p_plan,
      case when v_current_expiry > now()
        then (select starts_at from public.subscriptions where user_id = v_user_id)
        else now() end,
      v_new_expiry, now(), true)
    on conflict (user_id) do update
      set plan = excluded.plan,
          starts_at = excluded.starts_at,
          expires_at = excluded.expires_at,
          updated_at = now(),
          active = true;
    return jsonb_build_object('status', 'active', 'email', v_email,
      'plan', p_plan, 'expires_at', v_new_expiry);
  end if;

  -- Account নেই: grant জমা রাখো (আগের grant থাকলে মেয়াদ বাড়বে)
  select expires_at into v_current_expiry
  from public.plan_grants
  where email = v_email;
  v_new_expiry := greatest(now(), coalesce(v_current_expiry, now()))
    + make_interval(days => v_days);
  insert into public.plan_grants (email, plan, expires_at)
  values (v_email, p_plan, v_new_expiry)
  on conflict (email) do update
    set plan = excluded.plan,
        expires_at = excluded.expires_at;
  return jsonb_build_object('status', 'pending', 'email', v_email,
    'plan', p_plan, 'expires_at', v_new_expiry);
end;
$$;

-- ------------------------------------------------------------
-- claim_plan_grant() — user login করলে website নিজে ডাকে।
-- নিজের email-এ জমা grant থাকলে subscription চালু করে
-- grant-টা মুছে দেয়। (User নিজে নিজেকে plan দিতে পারবে না —
-- শুধু admin-এর দেওয়া grant-ই claim করা যায়।)
-- ------------------------------------------------------------
create or replace function public.claim_plan_grant()
returns public.subscriptions
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
  v_grant public.plan_grants;
  v_sub public.subscriptions;
begin
  if auth.uid() is null or v_email = '' then
    return null;
  end if;

  select * into v_grant
  from public.plan_grants
  where email = v_email
  for update;
  if not found then
    return null;
  end if;

  if v_grant.expires_at <= now() then
    delete from public.plan_grants where id = v_grant.id;
    return null;
  end if;

  select * into v_sub
  from public.subscriptions
  where user_id = auth.uid();
  if found and v_sub.expires_at > now() then
    return v_sub;
  end if;

  insert into public.subscriptions (user_id, plan, starts_at, expires_at, updated_at, active)
  values (auth.uid(), v_grant.plan, now(), v_grant.expires_at, now(), true)
  on conflict (user_id) do update
    set plan = excluded.plan,
        starts_at = excluded.starts_at,
        expires_at = excluded.expires_at,
        updated_at = now(),
        active = true
  returning * into v_sub;

  delete from public.plan_grants where id = v_grant.id;
  return v_sub;
end;
$$;

revoke all on function public.grant_plan(text, text) from public, anon;
revoke all on function public.claim_plan_grant() from public, anon;
grant execute on function public.grant_plan(text, text) to authenticated;
grant execute on function public.claim_plan_grant() to authenticated;
