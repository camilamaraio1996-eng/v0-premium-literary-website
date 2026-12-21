-- Reservas de llamadas del taller (/curso/aplicar)
-- Correr UNA vez en Supabase > SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.meet_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  slot_start timestamptz not null unique,   -- el unique evita que dos personas reserven el mismo horario
  name text not null,
  email text not null,
  whatsapp text not null,
  answers jsonb,
  utm jsonb,
  email_status text                          -- sent | failed | not_configured
);

create table if not exists public.meet_blocks (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  date date not null,
  start_time time,                           -- vacío = todo el día
  end_time time,
  note text
);

alter table public.meet_bookings enable row level security;
alter table public.meet_blocks enable row level security;

drop policy if exists "meet_bookings insert" on public.meet_bookings;
create policy "meet_bookings insert" on public.meet_bookings
  for insert to anon, authenticated with check (true);

drop policy if exists "meet_bookings admin" on public.meet_bookings;
create policy "meet_bookings admin" on public.meet_bookings
  for all to authenticated using (true) with check (true);

drop policy if exists "meet_blocks admin" on public.meet_blocks;
create policy "meet_blocks admin" on public.meet_blocks
  for all to authenticated using (true) with check (true);

-- El público solo puede saber QUÉ horarios están ocupados, nunca los datos de las personas.
create or replace function public.meet_taken_slots()
returns setof timestamptz
language sql security definer set search_path = public as $$
  select slot_start from public.meet_bookings where slot_start > now() - interval '1 day';
$$;

create or replace function public.meet_blocked()
returns table(date date, start_time time, end_time time)
language sql security definer set search_path = public as $$
  select date, start_time, end_time from public.meet_blocks where date >= current_date - 1;
$$;

create or replace function public.meet_mark_email(p_id uuid, p_status text)
returns void
language sql security definer set search_path = public as $$
  update public.meet_bookings set email_status = p_status where id = p_id;
$$;

grant execute on function public.meet_taken_slots() to anon, authenticated;
grant execute on function public.meet_blocked() to anon, authenticated;
grant execute on function public.meet_mark_email(uuid, text) to anon, authenticated;
