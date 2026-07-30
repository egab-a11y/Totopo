-- Ejecuta este script en Supabase → SQL Editor → New query → Run
-- Proyecto: vetor

create extension if not exists "pgcrypto";

create table if not exists public.pacientes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  especie text not null,
  raza text,
  sexo text,
  estado_reproductivo text,
  edad text,
  peso text,
  origen text,
  tutor text,
  telefono text,
  alergias text,
  created_at timestamptz not null default now()
);

create index if not exists pacientes_created_at_idx
  on public.pacientes (created_at desc);

create index if not exists pacientes_nombre_idx
  on public.pacientes (nombre);

alter table public.pacientes enable row level security;

-- Políticas temporales para desarrollo sin autenticación.
-- Reemplázalas por políticas basadas en auth.uid() cuando agregues login.
create policy "Permitir lectura pública de pacientes"
  on public.pacientes
  for select
  to anon, authenticated
  using (true);

create policy "Permitir inserción pública de pacientes"
  on public.pacientes
  for insert
  to anon, authenticated
  with check (true);

create policy "Permitir eliminación pública de pacientes"
  on public.pacientes
  for delete
  to anon, authenticated
  using (true);
