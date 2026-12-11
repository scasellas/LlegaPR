-- Fresh-database schema for daily-article-publisher (Postgres / Supabase).
-- SETUP mode generates the final SQL from this template:
--   * Repeat every block marked [PER LANGUAGE] once per translation language,
--     replacing {{L}} with its code (es, fr, ...). Delete them if there are none.
--   * Replace {{PRIMARY}} with cfg.languages.primary.
-- Show the generated SQL to the operator and run it only after an explicit yes.
-- Everything lives in `public` so the site can read it through PostgREST, which is
-- exactly why RLS is enabled on every table below.

create extension if not exists pgcrypto;

-- ── categories ────────────────────────────────────────────────────────────────
create table if not exists public.categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name        text not null,
  description text,
  created_at  timestamptz not null default now()
);

-- ── articles ──────────────────────────────────────────────────────────────────
create table if not exists public.articles (
  id                   uuid primary key default gen_random_uuid(),
  slug                 text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  status               text not null default 'draft'
                         check (status in ('draft','published','archived')),
  published_at         timestamptz,
  category_id          uuid references public.categories(id),
  author_id            uuid,                       -- null = no byline
  cluster              text,                       -- hub key
  is_pillar            boolean not null default false,  -- true = the hub of its cluster
  cover_image_url      text check (char_length(cover_image_url) <= 2000),
  reading_time_minutes int,
  title                text check (char_length(title) <= 200),
  excerpt              text check (char_length(excerpt) <= 500),
  content              text not null default '' check (char_length(content) <= 200000),
  meta_title           text,
  meta_description     text,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

-- [PER LANGUAGE]
alter table public.articles
  add column if not exists title_{{L}}            text check (char_length(title_{{L}}) <= 200),
  add column if not exists excerpt_{{L}}          text check (char_length(excerpt_{{L}}) <= 500),
  add column if not exists content_{{L}}          text not null default '' check (char_length(content_{{L}}) <= 200000),
  add column if not exists meta_title_{{L}}       text,
  add column if not exists meta_description_{{L}} text;
-- [/PER LANGUAGE]

create index if not exists articles_status_pub_idx on public.articles (status, published_at desc);
create index if not exists articles_category_idx   on public.articles (category_id);
create index if not exists articles_cluster_idx    on public.articles (cluster, is_pillar);
-- one live hub per cluster
create unique index if not exists articles_one_hub_per_cluster
  on public.articles (cluster) where is_pillar and status = 'published';

-- ── content_briefs (the plan) ─────────────────────────────────────────────────
create table if not exists public.content_briefs (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  headline        text not null,
  category_id     uuid references public.categories(id),
  primary_keyword text,
  secondary_keywords text[] not null default '{}',
  pain_point      text,                              -- name from audience-research.md
  questions       text[] not null default '{}',      -- PAA + forum questions -> FAQ
  angle           text,                              -- the gap this article fills
  serp_notes      text,                              -- winning format, who ranks, features
  search_volume   int,                               -- tool numbers only, else null
  difficulty      int,                               -- tool numbers only, else null
  demand_signal   text check (demand_signal in ('strong','medium','weak')),
  keyword_source  text,                              -- autocomplete, paa, reddit, gsc, dataforseo...
  researched_at   timestamptz,
  topic_type      text,
  reader_intent   text,
  funnel_stage    text,
  section         text,
  source_signal   text,
  cluster         text,
  priority        int,                               -- 1 = highest
  is_pillar       boolean not null default false,
  notes           text,
  page_type       text not null default 'article',
  language        text not null default '{{PRIMARY}}',
  status          text not null default 'idea'
                    check (status in ('idea','briefed','published','archived')),
  article_id      uuid references public.articles(id),
  created_at      timestamptz not null default now()
);

create index if not exists briefs_queue_idx
  on public.content_briefs (category_id, status, priority, created_at);

-- ── completeness trigger: refuse to publish an incomplete row ─────────────────
create or replace function public.articles_require_complete()
returns trigger language plpgsql as $$
declare missing text[] := '{}';
begin
  new.updated_at := now();
  if new.status <> 'published' then return new; end if;

  if coalesce(new.title,'') = ''            then missing := missing || 'title'; end if;
  if coalesce(new.excerpt,'') = ''          then missing := missing || 'excerpt'; end if;
  if coalesce(new.content,'') = ''          then missing := missing || 'content'; end if;
  if coalesce(new.meta_title,'') = ''       then missing := missing || 'meta_title'; end if;
  if coalesce(new.meta_description,'') = '' then missing := missing || 'meta_description'; end if;
  if coalesce(new.cluster,'') = ''          then missing := missing || 'cluster'; end if;
  if coalesce(new.cover_image_url,'') = ''  then missing := missing || 'cover_image_url'; end if;
  if new.category_id is null                then missing := missing || 'category_id'; end if;
  if new.reading_time_minutes is null       then missing := missing || 'reading_time_minutes'; end if;
  if new.published_at is null               then missing := missing || 'published_at'; end if;

  -- [PER LANGUAGE]
  if coalesce(new.title_{{L}},'') = ''            then missing := missing || 'title_{{L}}'; end if;
  if coalesce(new.excerpt_{{L}},'') = ''          then missing := missing || 'excerpt_{{L}}'; end if;
  if coalesce(new.content_{{L}},'') = ''          then missing := missing || 'content_{{L}}'; end if;
  if coalesce(new.meta_title_{{L}},'') = ''       then missing := missing || 'meta_title_{{L}}'; end if;
  if coalesce(new.meta_description_{{L}},'') = '' then missing := missing || 'meta_description_{{L}}'; end if;
  -- [/PER LANGUAGE]

  if array_length(missing, 1) > 0 then
    raise exception 'Cannot publish article %: missing %', new.slug, array_to_string(missing, ', ');
  end if;
  return new;
end $$;

drop trigger if exists articles_require_complete on public.articles;
create trigger articles_require_complete
  before insert or update on public.articles
  for each row execute function public.articles_require_complete();

-- ── row level security ────────────────────────────────────────────────────────
-- The anon key ships in the site's frontend. Anon may read published articles and
-- categories, nothing else, and may write nothing. The pipeline writes through the
-- pinned MCP connector, which does not use the anon role.
alter table public.categories     enable row level security;
alter table public.articles       enable row level security;
alter table public.content_briefs enable row level security;

revoke all on public.content_briefs from anon, authenticated;
revoke insert, update, delete, truncate on public.articles   from anon, authenticated;
revoke insert, update, delete, truncate on public.categories from anon, authenticated;
grant select on public.articles, public.categories to anon;

drop policy if exists categories_public_read on public.categories;
create policy categories_public_read on public.categories
  for select to anon using (true);

-- Hides drafts and future-dated posts from the public.
drop policy if exists articles_public_read on public.articles;
create policy articles_public_read on public.articles
  for select to anon
  using (status = 'published' and published_at is not null and published_at <= now());

-- Reminder for later maintenance: if you ever create a backup table, put it in a
-- non-public schema (e.g. `backup`). A backup left in `public` without RLS exposes
-- every draft to anyone holding the anon key.

-- ── upgrading an existing briefs table (older schema) ────────────────────────
-- alter table public.content_briefs
--   add column if not exists secondary_keywords text[] not null default '{}',
--   add column if not exists pain_point text,
--   add column if not exists questions text[] not null default '{}',
--   add column if not exists angle text,
--   add column if not exists serp_notes text,
--   add column if not exists search_volume int,
--   add column if not exists difficulty int,
--   add column if not exists demand_signal text,
--   add column if not exists keyword_source text,
--   add column if not exists researched_at timestamptz;

-- ── upgrading an existing articles table for hub and spoke ──────────────────
-- alter table public.articles add column if not exists is_pillar boolean not null default false;
-- create index if not exists articles_cluster_idx on public.articles (cluster, is_pillar);
-- create unique index if not exists articles_one_hub_per_cluster
--   on public.articles (cluster) where is_pillar and status = 'published';
