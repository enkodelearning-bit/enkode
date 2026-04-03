create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  excerpt text,
  content_markdown text not null,
  category text not null default 'Blog',
  image text,
  seo_title text,
  seo_description text,
  published_at date not null default current_date,
  featured boolean not null default false,
  status text not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists blog_posts_published_at_idx on public.blog_posts (published_at desc);
create index if not exists blog_posts_status_idx on public.blog_posts (status);
