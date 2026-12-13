create table public.storefront_home (
  id text primary key,
  content jsonb not null,
  published boolean not null default false
);
alter table public.storefront_home enable row level security;
revoke all on public.storefront_home from anon, authenticated;
grant select on public.storefront_home to anon, authenticated;
create policy "Published homepage is public" on public.storefront_home
  for select to anon, authenticated using (published);

create table public.newsletter_subscribers (
  email text primary key check (char_length(email) <= 254 and email = lower(btrim(email)) and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  subscribed_at timestamptz not null default now()
);
alter table public.newsletter_subscribers enable row level security;
revoke all on public.newsletter_subscribers from anon, authenticated;
grant insert (email) on public.newsletter_subscribers to anon, authenticated;
create policy "Allow newsletter signup" on public.newsletter_subscribers
  for insert to anon, authenticated with check (true);
