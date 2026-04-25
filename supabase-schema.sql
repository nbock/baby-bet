-- Baby Bet: Supabase Schema
-- Run this in the Supabase SQL Editor (https://supabase.com/dashboard → SQL Editor)

-- 1. Create predictions table
create table if not exists predictions (
  id text primary key,
  name text not null,
  created_at timestamptz not null default now(),

  -- Step 1: Size & Arrival
  length numeric not null,
  weight_lbs integer not null,
  weight_oz integer not null,
  birth_date date not null,
  birth_time text not null,

  -- Step 2: Appearance
  eye_color text not null,
  hair_color text not null,
  hair_at_birth text not null,
  hair_texture text not null,
  rosy_cheeks boolean not null default false,

  -- Step 3: Bonus
  temperament text not null default '',
  resembles text not null default 'Both',
  dimples boolean not null default false,
  zodiac text not null default '',
  nickname text not null default '',
  standout_feature text not null default ''
);

-- 2. Enable Row Level Security
alter table predictions enable row level security;

-- 3. Allow anyone to read predictions (public leaderboard)
create policy "Anyone can read predictions"
  on predictions for select
  using (true);

-- 4. Allow anyone to insert predictions (no auth required)
create policy "Anyone can insert predictions"
  on predictions for insert
  with check (true);
