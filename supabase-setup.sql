-- Amar Almari: database ar storage setup.
-- Supabase dashboard > SQL Editor > New query te puro file paste kore Run korun.

-- 1) Tables ------------------------------------------------------------
create table if not exists public.folders (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name       text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.files (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  folder_id  uuid references public.folders(id) on delete set null,
  name       text not null,
  ext        text not null default '',
  mime       text not null default '',
  size       bigint not null default 0,
  path       text not null unique,
  starred    boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists files_user_created_idx on public.files (user_id, created_at desc);

-- 2) Row Level Security: keu keu r file dekhte pabe na, shudhu nijer ----
alter table public.folders enable row level security;
alter table public.files   enable row level security;

drop policy if exists "own folders" on public.folders;
create policy "own folders" on public.folders
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists "own files" on public.files;
create policy "own files" on public.files
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- 3) Private storage bucket (protita file max 50 MB) --------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('files', 'files', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;

-- file path hobe  <user-id>/<random-id>  ar shudhu oi user er access thakbe
drop policy if exists "almari read"   on storage.objects;
drop policy if exists "almari insert" on storage.objects;
drop policy if exists "almari update" on storage.objects;
drop policy if exists "almari delete" on storage.objects;

create policy "almari read" on storage.objects
  for select to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "almari insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "almari update" on storage.objects
  for update to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "almari delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = auth.uid()::text);
