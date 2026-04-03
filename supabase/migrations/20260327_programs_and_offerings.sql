create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  page_title text,
  program_type text not null check (program_type in ('free_session', 'cohort')),
  topic text,
  level text,
  min_age integer,
  max_age integer,
  age_range text,
  track_label text,
  summary text,
  description text,
  bullets jsonb not null default '[]'::jsonb,
  outcome text,
  format text not null default 'Live Online',
  image text,
  hero_image text,
  register_url text,
  learn_more_href text,
  enroll_href text,
  detail_path text,
  hero_badge_label text,
  card_badge_label text,
  back_href text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  constraint programs_age_bounds_check check (
    (min_age is null and max_age is null)
    or (min_age is not null and max_age is not null and min_age >= 0 and max_age >= min_age)
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.program_offerings (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs(id) on delete cascade,
  slug text not null,
  display_dates text,
  start_date date,
  end_date date,
  meeting_pattern text,
  meeting_time text,
  timezone text not null default 'America/New_York',
  duration_minutes integer,
  sessions_per_week integer,
  total_sessions integer,
  capacity integer,
  seats_remaining integer,
  registration_deadline date,
  status_label text,
  visibility text not null default 'public' check (visibility in ('public', 'hidden')),
  featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists programs_program_type_idx on public.programs (program_type);
create index if not exists programs_status_idx on public.programs (status);
create index if not exists programs_sort_order_idx on public.programs (sort_order);
create index if not exists program_offerings_program_id_idx on public.program_offerings (program_id);
create unique index if not exists program_offerings_program_id_slug_idx on public.program_offerings (program_id, slug);
create index if not exists program_offerings_start_date_idx on public.program_offerings (start_date);
create index if not exists program_offerings_visibility_idx on public.program_offerings (visibility);
