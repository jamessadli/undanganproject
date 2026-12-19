-- Jalankan SQL ini di Supabase Dashboard -> SQL Editor

create table if not exists public.rsvp_wishes (
  id bigint generated always as identity primary key,
  guest_name text not null check (char_length(trim(guest_name)) > 0),
  attendance text not null check (attendance in ('hadir', 'tidak_hadir', 'ragu')),
  guest_count smallint not null default 1 check (guest_count between 1 and 5),
  message text not null check (char_length(trim(message)) > 0 and char_length(message) <= 400),
  created_at timestamptz not null default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.rsvp_wishes enable row level security;

-- Izinkan tamu melihat daftar ucapan (SELECT publik)
create policy "Allow public read wishes"
  on public.rsvp_wishes
  for select
  to anon, authenticated
  using (true);

-- Izinkan tamu mengirim RSVP baru (INSERT publik)
create policy "Allow public insert rsvp"
  on public.rsvp_wishes
  for insert
  to anon, authenticated
  with check (true);
