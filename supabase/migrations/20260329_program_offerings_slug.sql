alter table public.program_offerings
add column if not exists slug text;

with offering_bases as (
  select
    po.id,
    po.program_id,
    coalesce(
      nullif(trim(both '-' from regexp_replace(lower(po.start_date::text), '[^a-z0-9]+', '-', 'g')), ''),
      nullif(trim(both '-' from regexp_replace(lower(po.display_dates), '[^a-z0-9]+', '-', 'g')), ''),
      nullif(trim(both '-' from regexp_replace(lower(po.meeting_pattern), '[^a-z0-9]+', '-', 'g')), ''),
      nullif(trim(both '-' from regexp_replace(lower(po.meeting_time), '[^a-z0-9]+', '-', 'g')), ''),
      'offering'
    ) as base_slug
  from public.program_offerings po
),
ranked_offerings as (
  select
    offering_bases.id,
    offering_bases.program_id,
    offering_bases.base_slug,
    row_number() over (
      partition by offering_bases.program_id, offering_bases.base_slug
      order by offering_bases.id
    ) as sequence_number
  from offering_bases
)
update public.program_offerings po
set slug = case
  when ranked_offerings.sequence_number = 1 then ranked_offerings.base_slug
  else ranked_offerings.base_slug || '-' || ranked_offerings.sequence_number
end
from ranked_offerings
where ranked_offerings.id = po.id
  and (po.slug is null or btrim(po.slug) = '');

alter table public.program_offerings
alter column slug set not null;

create unique index if not exists program_offerings_program_id_slug_idx
on public.program_offerings (program_id, slug);
