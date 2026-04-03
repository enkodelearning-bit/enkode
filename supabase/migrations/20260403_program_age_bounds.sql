alter table if exists public.programs
  add column if not exists min_age integer,
  add column if not exists max_age integer;

alter table if exists public.programs
  drop constraint if exists programs_age_bounds_check;

alter table if exists public.programs
  add constraint programs_age_bounds_check
  check (
    (min_age is null and max_age is null)
    or (min_age is not null and max_age is not null and min_age >= 0 and max_age >= min_age)
  );
