-- Anatomy app: profiles, friends, leaderboard, cross-device progress.
-- Paste everything into Supabase -> SQL Editor -> Run. Safe to run again.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  nick text unique not null check (char_length(nick) between 2 and 24),
  avatar text check (avatar is null or char_length(avatar) < 90000),
  xp int not null default 0,
  total_sec int not null default 0,
  week_sec int not null default 0,
  streak int not null default 0,
  topics_done int not null default 0,
  stats jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
drop policy if exists "profiles readable" on public.profiles;
create policy "profiles readable" on public.profiles for select to authenticated using (true);
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert to authenticated with check (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create table if not exists public.friends (
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  friend_id uuid not null references public.profiles on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);
alter table public.friends enable row level security;
drop policy if exists "friends read" on public.friends;
create policy "friends read" on public.friends for select to authenticated using (auth.uid() = user_id or auth.uid() = friend_id);
drop policy if exists "friends add" on public.friends;
create policy "friends add" on public.friends for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "friends remove" on public.friends;
create policy "friends remove" on public.friends for delete to authenticated using (auth.uid() = user_id);

create table if not exists public.user_state (
  id uuid primary key default auth.uid() references auth.users on delete cascade,
  state jsonb not null,
  updated bigint not null default 0
);
alter table public.user_state enable row level security;
drop policy if exists "own state" on public.user_state;
create policy "own state" on public.user_state for all to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Access rights for signed-in users (needed on new Supabase projects).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, delete on public.friends to authenticated;
grant select, insert, update, delete on public.user_state to authenticated;
drop policy if exists "own profile delete" on public.profiles;
create policy "own profile delete" on public.profiles for delete to authenticated using (auth.uid() = id);
