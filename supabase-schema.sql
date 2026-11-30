-- Execute no SQL Editor do seu projeto Supabase.
create table if not exists public.study_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.study_data enable row level security;

create policy "Users can read their own study data"
  on public.study_data for select to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own study data"
  on public.study_data for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own study data"
  on public.study_data for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
