-- RedlinePC appointment requests table & strict public-insert RLS policy
-- Run this in Supabase SQL Editor (Project -> SQL Editor -> New query).

create table if not exists public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 2 and 80),
  email text not null check (char_length(trim(email)) between 5 and 120),
  service_code text not null check (
    service_code in (
      'cleaning',
      'repaste',
      'upgrade',
      'windows',
      'maintenance',
      'build',
      'console',
      'diagnostics'
    )
  ),
  service_label text not null check (char_length(trim(service_label)) between 2 and 160),
  message text not null check (char_length(trim(message)) between 10 and 1500),
  lang text not null default 'hu' check (lang in ('hu', 'en')),
  status text not null default 'new' check (status in ('new', 'scheduled', 'done', 'archived'))
);

alter table public.appointment_requests enable row level security;

grant usage on schema public to anon;
grant insert on table public.appointment_requests to anon;

drop policy if exists "Allow anonymous appointment submission" on public.appointment_requests;

-- Visitors may only insert new requests; reading, updating, and deleting
-- remain restricted to authenticated dashboard admins / service role.
create policy "Allow anonymous appointment submission"
  on public.appointment_requests
  for insert
  to anon
  with check (
    status = 'new'
    and char_length(trim(name)) between 2 and 80
    and char_length(trim(email)) between 5 and 120
    and char_length(trim(message)) between 10 and 1500
  );
