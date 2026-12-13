create table public.storefront_articles (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(btrim(title)) > 0),
  summary text not null check (length(btrim(summary)) > 0),
  seo jsonb not null check (coalesce(length(btrim(seo->>'title')), 0) > 0 and coalesce(length(btrim(seo->>'description')), 0) > 0),
  image jsonb not null check (coalesce(length(btrim(image->>'src')), 0) > 0 and coalesce(length(btrim(image->>'alt')), 0) > 0),
  sections jsonb not null check (jsonb_array_length(sections) > 0),
  published_at timestamptz,
  updated_at timestamptz not null default now()
);

alter table public.storefront_articles enable row level security;
revoke all on public.storefront_articles from anon, authenticated;
grant select on public.storefront_articles to anon, authenticated;
create policy "Published storefront articles are public" on public.storefront_articles
  for select to anon, authenticated using (published_at <= now());

create index storefront_articles_publication on public.storefront_articles (published_at desc)
  where published_at is not null;
