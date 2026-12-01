create table if not exists public.shared_study_data (
  id integer primary key check (id = 1),
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.shared_study_data enable row level security;
drop policy if exists "Public sync access" on public.shared_study_data;
create policy "Public sync access" on public.shared_study_data
  for all to anon, authenticated
  using (true) with check (true);
grant select, insert, update on public.shared_study_data to anon, authenticated;
