create table if not exists public.push_subscriptions(id uuid primary key default gen_random_uuid(),endpoint text unique not null,subscription jsonb not null,created_at timestamptz default now());
alter table public.push_subscriptions enable row level security;
create policy "anyone can subscribe" on public.push_subscriptions for insert with check(true);
