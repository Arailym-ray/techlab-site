-- TECHLAB Digital Solutions — схема базы данных Supabase (PostgreSQL)
-- Выполнить один раз: Supabase → SQL Editor → вставить файл целиком → Run.
-- Тексты, видимые посетителям, хранятся как jsonb {"ru": "...", "kk": "...", "en": "..."}.


-- ---------- Сотрудники и роли ----------
create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  role text not null default 'manager' check (role in ('admin','manager')),
  created_at timestamptz not null default now()
);

create or replace function is_staff() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid());
$$;
create or replace function is_admin() returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from profiles where id = auth.uid() and role = 'admin');
$$;

-- ---------- Контент ----------
create table if not exists coaches (
  id uuid primary key default gen_random_uuid(),
  name jsonb not null,
  bio jsonb,
  photo_url text,
  sort int not null default 0,
  published boolean not null default true
);

create table if not exists courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name jsonb not null,
  summary jsonb,
  description jsonb,
  skills jsonb,              -- {"ru": ["...", "..."], ...}
  requirements jsonb,
  certificate jsonb,
  direction text not null check (direction in ('robotics','electronics','programming','research')),
  formats text[] not null default '{offline}',
  age_min int not null check (age_min between 5 and 17),
  age_max int not null check (age_max between 5 and 17),
  age_note jsonb,
  lesson_minutes int,        -- null = уточняется
  lesson_note jsonb,         -- например «2 раза в неделю»
  trial_price int,           -- null = бесплатно, если trial_free
  trial_free boolean not null default false,
  price_on_request boolean not null default false,
  photo_url text,
  color text default '#009DA8',
  coach_id uuid references coaches on delete set null,
  is_sport boolean not null default false,
  sort int not null default 0,
  published boolean not null default true
);

create table if not exists course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses on delete cascade,
  title jsonb not null,
  content jsonb,
  sort int not null default 0
);

create table if not exists tariffs (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses on delete cascade,
  lessons int not null,
  price int not null,
  sort int not null default 0
);

create table if not exists promotions (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  body jsonb,
  kind text not null default 'promo' check (kind in ('promo','gift','certificate','installment')),
  starts_on date,
  ends_on date,
  published boolean not null default true,
  check (kind in ('certificate','installment') or (starts_on is not null and ends_on is not null))
);

create table if not exists slots (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references courses on delete cascade,
  coach_id uuid references coaches on delete set null,
  weekday int not null check (weekday between 1 and 7),   -- 1 = понедельник
  start_time time not null,
  kind text not null default 'regular' check (kind in ('trial','regular')),
  trial_free boolean not null default false,
  capacity int not null default 5 check (capacity >= 0),
  taken int not null default 0 check (taken >= 0),
  active boolean not null default true
);

create table if not exists competitions (
  id uuid primary key default gen_random_uuid(),
  category text not null,           -- Astana Tech Cup, WRO, FLL ...
  title jsonb not null,
  discipline jsonb,
  event_date date,                  -- публикуется только после подтверждения
  place jsonb,
  age_min int, age_max int,
  conditions jsonb,
  registration text not null default 'tbc' check (registration in ('tbc','open','closed','finished')),
  results jsonb,
  photo_url text,
  confirmed boolean not null default false,
  published boolean not null default true
);

create table if not exists research_projects (
  id uuid primary key default gen_random_uuid(),
  title jsonb not null,
  summary jsonb,
  github_url text,
  photo_url text,
  year int,
  published boolean not null default true
);

create table if not exists gallery (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  caption jsonb,
  publish_permission boolean not null default false,   -- без разрешения фото не показывается
  sort int not null default 0
);

create table if not exists settings (
  key text primary key,
  value jsonb not null
);

-- ---------- Заявки ----------
create table if not exists applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  parent_name text not null,
  phone text not null,
  child_age int not null check (child_age between 5 and 17),
  course_id uuid references courses on delete set null,
  slot_id uuid references slots on delete set null,
  waitlist boolean not null default false,
  comment text,
  locale text,
  source text,                 -- utm_source или домен перехода
  ip_hash text,
  status text not null default 'new' check (status in ('new','in_progress','enrolled','done','cancelled')),
  manager_note text,
  updated_at timestamptz not null default now()
);
create index if not exists applications_created on applications (created_at desc);
create index if not exists applications_ip on applications (ip_hash, created_at);

-- Место в группе занимается, когда менеджер переводит заявку в «Записан», и освобождается при уходе из него.
create or replace function applications_seat() returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  if new.slot_id is not null and new.status = 'enrolled' and (old.status is distinct from 'enrolled' or old.slot_id is distinct from new.slot_id) then
    update slots set taken = taken + 1 where id = new.slot_id and taken < capacity;
    if not found then raise exception 'В группе нет свободных мест'; end if;
  end if;
  if old.slot_id is not null and old.status = 'enrolled' and (new.status <> 'enrolled' or old.slot_id is distinct from new.slot_id) then
    update slots set taken = greatest(taken - 1, 0) where id = old.slot_id;
  end if;
  return new;
end $$;
drop trigger if exists applications_seat on applications;
create trigger applications_seat before update on applications for each row execute function applications_seat();

-- ---------- RLS ----------
alter table profiles enable row level security;
alter table coaches enable row level security;
alter table courses enable row level security;
alter table course_modules enable row level security;
alter table tariffs enable row level security;
alter table promotions enable row level security;
alter table slots enable row level security;
alter table competitions enable row level security;
alter table research_projects enable row level security;
alter table gallery enable row level security;
alter table settings enable row level security;
alter table applications enable row level security;

do $$ declare t text; begin
  foreach t in array array['coaches','courses','course_modules','tariffs','promotions','slots','competitions','research_projects','gallery','settings'] loop
    execute format('drop policy if exists "public read" on %I', t);
    execute format('drop policy if exists "admin write" on %I', t);
    execute format('create policy "public read" on %I for select using (true)', t);
    execute format('create policy "admin write" on %I for all using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;
-- Менеджер может менять места в группах (создание/отмена слотов)
drop policy if exists "manager slots" on slots;
create policy "manager slots" on slots for all using (is_staff()) with check (is_staff());

drop policy if exists "self read" on profiles;
create policy "self read" on profiles for select using (id = auth.uid() or is_admin());
drop policy if exists "admin profiles" on profiles;
create policy "admin profiles" on profiles for all using (is_admin()) with check (is_admin());

-- Заявки создаются только сервером (service role) через /api/applications.
drop policy if exists "staff read" on applications;
create policy "staff read" on applications for select using (is_staff());
drop policy if exists "staff update" on applications;
create policy "staff update" on applications for update using (is_staff()) with check (is_staff());
drop policy if exists "admin delete" on applications;
create policy "admin delete" on applications for delete using (is_admin());

-- ---------- Хранилище фото ----------
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict do nothing;
drop policy if exists "media read" on storage.objects;
create policy "media read" on storage.objects for select using (bucket_id = 'media');
drop policy if exists "media admin" on storage.objects;
create policy "media admin" on storage.objects for all using (bucket_id = 'media' and is_admin()) with check (bucket_id = 'media' and is_admin());
