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
