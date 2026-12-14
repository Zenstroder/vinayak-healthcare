-- Vinayak Healthcare Pvt. Ltd. — Supabase Schema
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard -> SQL Editor)

-- 1. Appointments (from Self Booking & Quick Appointment forms)
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  patient_name text not null,
  phone text not null,
  dob text,
  gender text,
  language text,
  appointment_type text not null default 'OPD Consultation',
  firm_slug text not null,
  firm_name text not null,
  doctor_name text,
  preferred_date text,
  preferred_time text,
  message text,
  consent boolean not null default true,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled'))
);

-- 2. Callback Requests (from Get A Call Back form)
create table if not exists public.callback_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  patient_name text not null,
  phone text not null,
  firm_slug text not null,
  firm_name text not null,
  language text,
  consent boolean not null default true,
  status text not null default 'pending' check (status in ('pending', 'called', 'closed'))
);

-- 3. Enable Row Level Security (RLS)
alter table public.appointments enable row level security;
alter table public.callback_requests enable row level security;

-- Public website visitors can INSERT new appointments & callback requests
drop policy if exists "Allow public appointment insert" on public.appointments;
create policy "Allow public appointment insert"
  on public.appointments
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Allow public callback insert" on public.callback_requests;
create policy "Allow public callback insert"
  on public.callback_requests
  for insert
  to anon, authenticated
  with check (true);

-- Only authenticated staff/users can READ or UPDATE records (for the upcoming Portal)
drop policy if exists "Allow authenticated read appointments" on public.appointments;
create policy "Allow authenticated read appointments"
  on public.appointments
  for select
  to authenticated
  using (true);

drop policy if exists "Allow authenticated update appointments" on public.appointments;
create policy "Allow authenticated update appointments"
  on public.appointments
  for update
  to authenticated
  using (true);

drop policy if exists "Allow authenticated read callbacks" on public.callback_requests;
create policy "Allow authenticated read callbacks"
  on public.callback_requests
  for select
  to authenticated
  using (true);

drop policy if exists "Allow authenticated update callbacks" on public.callback_requests;
create policy "Allow authenticated update callbacks"
  on public.callback_requests
  for update
  to authenticated
  using (true);
