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
