-- Jalankan di Supabase Dashboard > SQL Editor > New Query > Paste & Run
-- 1. Aktifkan UUID
create extension if not exists "pgcrypto";

-- 2. Tabel untuk Story HD (kode <-> file)
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  code text unique not null, -- format XXXXXX-XXXXX-XXXXX
  file_name text,
  file_size bigint,
  file_url text, -- URL public Supabase Storage
  status text default 'ready', -- ready | expired
  created_at timestamptz default now(),
  expires_at timestamptz default now() + interval '30 minutes'
);

-- 3. Supaya web bisa baca/tulis (untuk awal, buka dulu. Nanti bisa pakai RLS + anon key)
alter table public.jobs disable row level security;

-- 4. Index biar cari kode cepat
create index if not exists idx_jobs_code on public.jobs(code);
create index if not exists idx_jobs_expires on public.jobs(expires_at);

-- 5. Hapus otomatis kode expired (opsional, jalan tiap jam via cron)
-- Aktifkan pg_cron kalau ada, atau biarkan bot yang hapus manual
