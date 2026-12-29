-- ============================================================
-- KittyLove — Supabase database setup (একবারে পুরোটা)
-- ============================================================
-- কীভাবে চালাবে:
--   ১. supabase.com-এ তোমার project খোলো
--   ২. বাম পাশের menu থেকে "SQL Editor" → "New query"
--   ৩. এই পুরো file-টা copy করে paste করো
--   ৪. "Run" চাপো — ব্যস, backend তৈরি!
--
-- এই file বারবার চালালেও সমস্যা নেই (idempotent করে বানানো)।
-- পুরো guide: SETUP-BANGLA.md
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- ১. profiles — প্রতিটা user-এর পরিচয় + admin কিনা
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- নতুন user sign up করলেই auto profile তৈরি হবে
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------
-- ২. payments — bKash Transaction ID জমা পড়ে এখানে
--    trxid UNIQUE = একই ID দুইবার ব্যবহার করা যাবে না
-- ------------------------------------------------------------
create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  plan text not null check (plan in ('weekly', 'monthly', 'yearly')),
  amount integer not null check (amount > 0),
  trxid text not null unique,
  sender_number text not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users (id)
);

-- ------------------------------------------------------------
-- ৩. subscriptions — কার account কতদিন পর্যন্ত open
-- ------------------------------------------------------------
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan text not null check (plan in ('weekly', 'monthly', 'yearly')),
  starts_at timestamptz not null default now(),
  expires_at timestamptz not null,
  updated_at timestamptz not null default now(),
  active boolean not null default true
);

-- ------------------------------------------------------------
-- ৪. pages — user-দের বানানো page (share link-এর data)
--    id ছোট (যেমন a3k9x2m7) → link হয় #/g/a3k9x2m7
-- ------------------------------------------------------------
create table if not exists public.pages (
  id text primary key,
  owner_id uuid not null references auth.users (id) on delete cascade,
  template_id text not null,
  title text default '',
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- ৫. messages — recipient-এর reply (owner-এর mailbox)
-- ------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  page_id text not null references public.pages (id) on delete cascade,
  owner_id uuid not null references auth.users (id) on delete cascade,
  sender_name text default 'Someone',
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- Helper: বর্তমান user admin কিনা
-- ------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select coalesce(
    (select is_admin from public.profiles where id = auth.uid()),
    false
  );
$$;

-- ------------------------------------------------------------
-- Row Level Security চালু করা (সব table-এ)
-- ------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.payments enable row level security;
alter table public.subscriptions enable row level security;
alter table public.pages enable row level security;
alter table public.messages enable row level security;

-- পুরনো policy থাকলে মুছে আবার বানাই (বারবার চালানো যাবে)
drop policy if exists "profiles: read own or admin" on public.profiles;
drop policy if exists "payments: read own or admin" on public.payments;
drop policy if exists "payments: insert own pending" on public.payments;
drop policy if exists "payments: admin update" on public.payments;
drop policy if exists "subscriptions: read own or admin" on public.subscriptions;
drop policy if exists "pages: public read by link" on public.pages;
drop policy if exists "pages: insert own" on public.pages;
drop policy if exists "pages: update own" on public.pages;
drop policy if exists "pages: delete own" on public.pages;
drop policy if exists "messages: anyone can reply" on public.messages;
drop policy if exists "messages: owner reads" on public.messages;

-- profiles: নিজেরটা নিজে, admin সবারটা দেখতে পারবে
create policy "profiles: read own or admin"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

-- payments: নিজের payment নিজে দেখবে, admin সব দেখবে
create policy "payments: read own or admin"
  on public.payments for select
  using (auth.uid() = user_id or public.is_admin());

-- payments: user শুধু নিজের নামে, pending অবস্থায় জমা দিতে পারবে
-- (নিজে নিজেকে approved করতে পারবে না — এটাই আসল সুরক্ষা)
create policy "payments: insert own pending"
  on public.payments for insert
  with check (auth.uid() = user_id and status = 'pending');

-- payments: শুধু admin update (approve/reject) করতে পারবে
create policy "payments: admin update"
  on public.payments for update
  using (public.is_admin())
  with check (public.is_admin());

-- subscriptions: নিজেরটা নিজে, admin সবারটা
-- (insert/update শুধু approve_payment function দিয়ে হবে)
create policy "subscriptions: read own or admin"
  on public.subscriptions for select
  using (auth.uid() = user_id or public.is_admin());

-- pages: link যার কাছে আছে সে-ই খুলতে পারবে (anon সহ),
-- কিন্তু site-এ কোথাও list হয় না
create policy "pages: public read by link"
  on public.pages for select
  using (true);

create policy "pages: insert own"
  on public.pages for insert
  with check (auth.uid() = owner_id);

create policy "pages: update own"
  on public.pages for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "pages: delete own"
  on public.pages for delete
  using (auth.uid() = owner_id);

-- messages: page-এর link যার কাছে আছে সে reply দিতে পারবে,
-- কিন্তু reply পড়তে পারবে শুধু page-এর মালিক (আর admin)
create policy "messages: anyone can reply"
  on public.messages for insert
  with check (
    exists (
      select 1 from public.pages
      where pages.id = page_id and pages.owner_id = owner_id
    )
  );

create policy "messages: owner reads"
  on public.messages for select
  using (auth.uid() = owner_id or public.is_admin());

-- ------------------------------------------------------------
-- Approve / Reject — admin panel-এর button এগুলো ডাকে।
-- Approve হলে একই সাথে subscription চালু/বাড়ানো হয়:
--   নতুন expiry = max(এখন, আগের expiry) + plan-এর দিন
--   weekly = ৭ দিন, monthly = ৩০ দিন, yearly = ৩৬৫ দিন
-- ------------------------------------------------------------
create or replace function public.approve_payment(p_payment_id uuid)
returns public.payments
language plpgsql
security definer
set search_path = public
as $$
declare
  v_payment public.payments;
  v_days integer;
  v_current_expiry timestamptz;
begin
  if not public.is_admin() then
    raise exception 'Admin access only';
  end if;

  select * into v_payment
  from public.payments
  where id = p_payment_id
  for update;

  if not found then
    raise exception 'Payment not found';
  end if;
  if v_payment.status <> 'pending' then
    raise exception 'This payment was already %', v_payment.status;
  end if;

  v_days := case v_payment.plan
    when 'weekly' then 7
    when 'monthly' then 30
    when 'yearly' then 365
  end;

  select expires_at into v_current_expiry
  from public.subscriptions
  where user_id = v_payment.user_id;

  insert into public.subscriptions (user_id, plan, starts_at, expires_at, updated_at, active)
  values (
    v_payment.user_id,
    v_payment.plan,
    case when v_current_expiry > now()
      then (select starts_at from public.subscriptions
            where user_id = v_payment.user_id)
      else now() end,
    greatest(now(), coalesce(v_current_expiry, now()))
      + make_interval(days => v_days),
    now(),
    true
  )
  on conflict (user_id) do update
    set plan = excluded.plan,
        starts_at = excluded.starts_at,
        expires_at = excluded.expires_at,
        updated_at = now(),
        active = true;

  update public.payments
  set status = 'approved', reviewed_at = now(), reviewed_by = auth.uid()
  where id = p_payment_id
  returning * into v_payment;

  return v_payment;
end;
$$;

create or replace function public.reject_payment(p_payment_id uuid)
returns public.payments
language plpgsql
security definer
set search_path = public
as $$
declare
  v_payment public.payments;
begin
  if not public.is_admin() then
    raise exception 'Admin access only';
  end if;

  update public.payments
  set status = 'rejected', reviewed_at = now(), reviewed_by = auth.uid()
  where id = p_payment_id and status = 'pending'
  returning * into v_payment;

  if not found then
    raise exception 'Payment not found or already reviewed';
  end if;
  return v_payment;
end;
$$;

-- ============================================================
-- ৬. Gmail দিয়ে Pro plan দেওয়া (Admin plan grant)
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

-- ============================================================
-- KittyLove — Admin: plan ON/OFF, plan remove, user remove
-- ------------------------------------------------------------
-- ★ প্রথমবার শুধু এই file-টা Supabase SQL Editor-এ চালাও:
--   supabase.com → তোমার project → SQL Editor → New query
--   → পুরোটা paste → Run
-- তারপর Admin panel-এর "Users & subscriptions" table থেকে
-- প্রতিটা user-এর plan ON/OFF, plan remove আর user remove
-- করা যাবে। এই file বারবার চালালেও সমস্যা নেই।
-- ============================================================

-- Plan সাময়িক বন্ধ (OFF) রাখার column। OFF থাকলে user
-- page বানাতে পারবে না, ON করলে আগের expiry-তেই চলবে।
alter table public.subscriptions
  add column if not exists active boolean not null default true;

-- ------------------------------------------------------------
-- admin_set_plan_active(user, true/false) — plan ON/OFF
-- ------------------------------------------------------------
create or replace function public.admin_set_plan_active(
  p_user_id uuid, p_active boolean)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Admin access only';
  end if;
  update public.subscriptions
    set active = p_active, updated_at = now()
    where user_id = p_user_id;
  if not found then
    raise exception 'This user has no plan to switch on or off';
  end if;
  return jsonb_build_object('status', case when p_active
    then 'on' else 'off' end, 'user_id', p_user_id);
end;
$$;

-- ------------------------------------------------------------
-- admin_remove_plan(user) — শুধু plan মুছে যাবে, account থাকবে
-- ------------------------------------------------------------
create or replace function public.admin_remove_plan(p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Admin access only';
  end if;
  delete from public.subscriptions where user_id = p_user_id;
  return jsonb_build_object('status', 'plan_removed',
    'user_id', p_user_id);
end;
$$;

-- ------------------------------------------------------------
-- admin_remove_user(user) — account + plan + page + mailbox
-- সব মুছে যাবে। নিজেকে বা অন্য admin-কে remove করা যাবে না।
-- ------------------------------------------------------------
create or replace function public.admin_remove_user(p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email text;
begin
  if not public.is_admin() then
    raise exception 'Admin access only';
  end if;
  if p_user_id = auth.uid() then
    raise exception 'You cannot remove your own admin account';
  end if;
  select email into v_email from public.profiles
    where id = p_user_id;
  if exists (select 1 from public.profiles
             where id = p_user_id and is_admin) then
    raise exception 'Admin accounts cannot be removed here';
  end if;

  -- নির্ভরশীল data আগে মুছো (cascade থাকলেও নিশ্চিত থাকা ভালো)
  delete from public.messages where owner_id = p_user_id;
  delete from public.pages where owner_id = p_user_id;
  delete from public.payments where user_id = p_user_id;
  update public.payments set reviewed_by = null
    where reviewed_by = p_user_id;
  delete from public.subscriptions where user_id = p_user_id;
  if v_email is not null then
    delete from public.plan_grants
      where lower(email) = lower(v_email);
  end if;
  delete from public.profiles where id = p_user_id;
  delete from auth.users where id = p_user_id;

  return jsonb_build_object('status', 'user_removed',
    'user_id', p_user_id, 'email', v_email);
end;
$$;

revoke all on function public.admin_set_plan_active(uuid, boolean)
  from public, anon;
revoke all on function public.admin_remove_plan(uuid)
  from public, anon;
revoke all on function public.admin_remove_user(uuid)
  from public, anon;
grant execute on function public.admin_set_plan_active(uuid, boolean)
  to authenticated;
grant execute on function public.admin_remove_plan(uuid)
  to authenticated;
grant execute on function public.admin_remove_user(uuid)
  to authenticated;

-- ============================================================
-- ★ নিজেকে ADMIN বানানো (সবচেয়ে জরুরি ধাপ) ★
-- ------------------------------------------------------------
-- ১. আগে website-এ নিজের email দিয়ে sign up করো।
-- ২. তারপর এই SQL Editor-এ নিচের লাইনটা চালাও
--    (নিজের আসল email বসিয়ে, সামনের -- মুছে দিয়ে):
--
-- update public.profiles set is_admin = true
-- where email = 'tomar-email@example.com';
--
-- ৩. Website-এ logout করে আবার login করলেই
--    header-এ "Admin" menu দেখতে পাবে।
-- ============================================================
-- ============================================================
-- KittyLove — PAYMENT SECURITY (একবার run করো)
-- টাকা সত্যিই না ঢুকলে plan ON হবে না:
--  1) Page বানানো/edit এখন server-side-এও active plan ছাড়া বন্ধ
--     (শুধু website-এর button লুকানো না — API দিয়েও ঢোকা যাবে না)
--  2) Payment জমা: amount plan-এর দামের সাথে হুবহু মিলতে হবে,
--     Transaction ID আর sender number-এর format ঠিক থাকতে হবে
--  3) একই Transaction ID দ্বিতীয়বার ব্যবহার করা যাবে না (unique)
--  4) Spam বন্ধ: একসাথে সর্বোচ্চ ৩টা pending, দিনে সর্বোচ্চ ৫টা জমা
--  5) Plan চালু হয় শুধু admin Approve করলে (approve_payment)
-- ============================================================

-- কার active plan আছে কিনা (server নিজে check করে)
create or replace function public.has_active_plan()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select public.is_admin() or exists (
    select 1 from public.subscriptions
    where user_id = auth.uid()
      and active = true
      and expires_at > now()
  );
$$;

-- Page বানানো: শুধু active plan থাকলে (বা admin হলে)
drop policy if exists "pages: insert own" on public.pages;
create policy "pages: insert own with active plan"
  on public.pages for insert
  with check (auth.uid() = owner_id and public.has_active_plan());

-- Page edit: শুধু active plan থাকলে
drop policy if exists "pages: update own" on public.pages;
create policy "pages: update own with active plan"
  on public.pages for update
  using (auth.uid() = owner_id and public.has_active_plan())
  with check (auth.uid() = owner_id and public.has_active_plan());

-- Payment জমা: দাম হুবহু, format ঠিক, শুধু pending
drop policy if exists "payments: insert own pending" on public.payments;
create policy "payments: insert own pending exact amount"
  on public.payments for insert
  with check (
    auth.uid() = user_id
    and status = 'pending'
    and reviewed_at is null
    and reviewed_by is null
    and amount = case plan
          when 'weekly' then 49
          when 'monthly' then 199
          when 'yearly' then 1999
        end
    and trxid ~ '^[A-Z0-9]{6,20}$'
    and sender_number ~ '^01[3-9][0-9]{8}$'
  );

-- Transaction ID সবসময় বড় হাতের অক্ষরে save হবে (duplicate ধরা সহজ)
-- + spam limit
create or replace function public.guard_payment_insert()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.trxid := upper(trim(new.trxid));
  new.sender_number := regexp_replace(new.sender_number, '[\s-]', '', 'g');
  if (select count(*) from public.payments
      where user_id = new.user_id and status = 'pending') >= 3 then
    raise exception 'You already have 3 payments waiting for approval. Please wait for us to check them.';
  end if;
  if (select count(*) from public.payments
      where user_id = new.user_id
        and created_at > now() - interval '24 hours') >= 5 then
    raise exception 'Too many payment submissions today. Please try again tomorrow or message us on WhatsApp.';
  end if;
  return new;
end;
$$;

drop trigger if exists guard_payment_insert on public.payments;
create trigger guard_payment_insert
  before insert on public.payments
  for each row execute function public.guard_payment_insert();
