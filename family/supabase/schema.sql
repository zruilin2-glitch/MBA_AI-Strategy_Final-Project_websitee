-- HUDDLE Family — Supabase schema
-- Safe to run again: paste the whole file into Supabase → SQL Editor → Run, every release.
--
-- Who can see what: every visitor gets a guest (anonymous) account on their device.
-- Every row has an owner, and Row Level Security only lets that owner read or change it.
-- Photos live in a PRIVATE bucket, inside a folder named after the owner's id.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- tables
create table if not exists public.members (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name        text not null check (char_length(name) between 1 and 24),
  kind        text not null check (kind in ('dog','cat','kid','you')),
  birth       date check (birth <= current_date),
  note        text not null default '' check (char_length(note) <= 30),
  photo_path  text,
  notify      boolean not null default false,
  created_at  timestamptz not null default now()
);

create table if not exists public.checkins (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  member_id   uuid not null references public.members(id) on delete cascade,
  date        date not null,
  kg          numeric(6,2) check (kg > 0 and kg < 500),
  cm          numeric(6,2) check (cm > 0 and cm < 300),
  note        text not null default '' check (char_length(note) <= 80),
  created_at  timestamptz not null default now(),
  check (kg is not null or cm is not null)
);

create table if not exists public.health_events (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  member_id   uuid not null references public.members(id) on delete cascade,
  date        date not null,
  type        text not null check (type in ('Vet visit','Checkup','Vaccine','Medication','Note')),
  text        text not null check (char_length(text) between 1 and 80),
  created_at  timestamptz not null default now()
);

create table if not exists public.photos (
  id          uuid primary key default gen_random_uuid(),
  owner       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  member_id   uuid not null references public.members(id) on delete cascade,
  path        text not null,
  date        date not null default current_date,
  created_at  timestamptz not null default now()
);

create table if not exists public.settings (
  owner       uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  unit        text not null default 'us' check (unit in ('us','metric'))
);

create table if not exists public.orders (
  id          text primary key check (id ~ '^HD-[A-Z0-9]{4,10}$'),
  owner       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  items       int not null check (items between 1 and 999),
  total       numeric(8,2) not null check (total >= 0),
  lines       jsonb not null default '[]'::jsonb,
  created_at  timestamptz not null default now()
);

-- v3: order numbers come from the website, so the same number can reach two guest profiles
-- (say Messenger's browser and Chrome). Make them unique per owner, not across everyone.
do $$
begin
  if exists (select 1 from pg_constraint where conname = 'orders_pkey' and conrelid = 'public.orders'::regclass and array_length(conkey, 1) = 1) then
    alter table public.orders drop constraint orders_pkey;
    alter table public.orders add constraint orders_pkey primary key (owner, id);
  end if;
end $$;

-- v5: richer health log (stool, wound, vomit, appetite, food) with an optional photo.
alter table public.health_events add column if not exists photo_path text;
alter table public.health_events drop constraint if exists health_events_type_check;
alter table public.health_events add constraint health_events_type_check
  check (type in ('Vet visit','Checkup','Vaccine','Medication','Note','Stool','Wound','Vomit','Appetite','Food'));
alter table public.health_events drop constraint if exists health_events_text_check;
alter table public.health_events add constraint health_events_text_check check (char_length(text) between 1 and 200);

-- v6: more kinds of family member (giraffe, or any animal the owner names), and room for big animals.
alter table public.members add column if not exists species text not null default '' check (char_length(species) <= 20);
alter table public.members drop constraint if exists members_kind_check;
alter table public.members add constraint members_kind_check check (kind in ('dog','cat','kid','you','giraffe','other'));
alter table public.checkins drop constraint if exists checkins_kg_check;
alter table public.checkins add constraint checkins_kg_check check (kg > 0 and kg < 3000);
alter table public.checkins drop constraint if exists checkins_cm_check;
alter table public.checkins add constraint checkins_cm_check check (cm > 0 and cm < 800);

create index if not exists checkins_member_idx on public.checkins(member_id, date);
create index if not exists events_member_idx   on public.health_events(member_id, date);
create index if not exists photos_member_idx   on public.photos(member_id, date);
create index if not exists members_owner_idx   on public.members(owner);

-- Owner is always the signed-in user, whatever the app sends.
create or replace function public.set_owner() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.owner := auth.uid();
  if new.owner is null then raise exception 'not signed in'; end if;
  return new;
end $$;

-- A photo path must sit inside the owner's own folder.
create or replace function public.check_photo_path() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.path is not null and new.path !~ '^sample/[A-Za-z0-9_-]+\.jpg$' and split_part(new.path, '/', 1) <> auth.uid()::text then
    raise exception 'photo must be in your own folder';
  end if;
  return new;
end $$;

create or replace function public.check_member_photo() returns trigger
language plpgsql set search_path = public as $$
begin
  if new.photo_path is not null and new.photo_path !~ '^sample/[A-Za-z0-9_-]+\.jpg$' and split_part(new.photo_path, '/', 1) <> auth.uid()::text then
    raise exception 'photo must be in your own folder';
  end if;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array array['members','checkins','health_events','photos','settings','orders'] loop
    execute format('drop trigger if exists set_owner on public.%I', t);
    execute format('create trigger set_owner before insert on public.%I for each row execute function public.set_owner()', t);
  end loop;
end $$;
drop trigger if exists check_photo_path on public.photos;
create trigger check_photo_path before insert or update on public.photos for each row execute function public.check_photo_path();
drop trigger if exists check_event_photo on public.health_events;
create trigger check_event_photo before insert or update of photo_path on public.health_events for each row execute function public.check_member_photo();
drop trigger if exists check_member_photo on public.members;
create trigger check_member_photo before insert or update of photo_path on public.members for each row execute function public.check_member_photo();

-- Owner can never be changed after insert.
create or replace function public.keep_owner() returns trigger
language plpgsql set search_path = public as $$
begin
  new.owner := old.owner;
  return new;
end $$;
do $$
declare t text;
begin
  foreach t in array array['members','checkins','health_events','photos','settings','orders'] loop
    execute format('drop trigger if exists keep_owner on public.%I', t);
    execute format('create trigger keep_owner before update on public.%I for each row execute function public.keep_owner()', t);
  end loop;
end $$;

-- ---------------------------------------------------------------- row level security
alter table public.members       enable row level security;
alter table public.checkins      enable row level security;
alter table public.health_events enable row level security;
alter table public.photos        enable row level security;
alter table public.settings      enable row level security;
alter table public.orders        enable row level security;

-- Members, settings, orders: only your own rows.
drop policy if exists own_rows on public.members;
create policy own_rows on public.members for all to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());

drop policy if exists own_rows on public.settings;
create policy own_rows on public.settings for all to authenticated
  using (owner = auth.uid()) with check (owner = auth.uid());

-- Orders are a demo receipt: you can add and read them, not edit or delete them.
drop policy if exists own_rows on public.orders;
drop policy if exists read_own on public.orders;
drop policy if exists add_own on public.orders;
create policy read_own on public.orders for select to authenticated using (owner = auth.uid());
create policy add_own  on public.orders for insert to authenticated with check (owner = auth.uid());

-- Check-ins, health log, photos: your own rows, and only for a member you own.
do $$
declare t text;
begin
  foreach t in array array['checkins','health_events','photos'] loop
    execute format('drop policy if exists own_rows on public.%I', t);
    execute format($p$create policy own_rows on public.%I for all to authenticated
      using (owner = auth.uid())
      with check (owner = auth.uid() and exists (select 1 from public.members m where m.id = member_id and m.owner = auth.uid()))$p$, t);
  end loop;
end $$;

revoke all on public.members, public.checkins, public.health_events, public.photos, public.settings, public.orders from anon;
grant select, insert, update, delete on public.members, public.checkins, public.health_events, public.photos, public.settings to authenticated;
grant select, insert on public.orders to authenticated;

-- ---------------------------------------------------------------- photo storage (private)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('family-photos', 'family-photos', false, 3145728, array['image/jpeg'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "family photos: read own"   on storage.objects;
drop policy if exists "family photos: add own"    on storage.objects;
drop policy if exists "family photos: delete own" on storage.objects;
create policy "family photos: read own" on storage.objects for select to authenticated
  using (bucket_id = 'family-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "family photos: add own" on storage.objects for insert to authenticated
  with check (bucket_id = 'family-photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "family photos: delete own" on storage.objects for delete to authenticated
  using (bucket_id = 'family-photos' and (storage.foldername(name))[1] = auth.uid()::text);
