-- Kitty Balloon Birthday is FREE: logged-in users can create it without a plan.
drop policy if exists "pages: insert own with active plan" on public.pages;
create policy "pages: insert own with active plan" on public.pages
  for insert with check (
    auth.uid() = owner_id
    and (public.has_active_plan() or template_id = 'kitty-balloon-birthday')
  );
drop policy if exists "pages: update own with active plan" on public.pages;
create policy "pages: update own with active plan" on public.pages
  for update using (
    auth.uid() = owner_id
    and (public.has_active_plan() or template_id = 'kitty-balloon-birthday')
  ) with check (
    auth.uid() = owner_id
    and (public.has_active_plan() or template_id = 'kitty-balloon-birthday')
  );
