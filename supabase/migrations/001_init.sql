-- Demo Reservas — schema para Supabase
-- Ejecutar en SQL Editor cuando conecten el proyecto.

create extension if not exists btree_gist;

create type public.motivo_reserva as enum (
  'aniversario',
  'cumpleanos',
  'negocios',
  'vacaciones',
  'otro'
);

create type public.mobiliario_adicional as enum (
  'cuna',
  'silla_bebe',
  'escritorio_extra',
  'sofa_cama',
  'ninguno'
);

create table public.apartamentos (
  id text primary key,
  nombre text not null,
  ciudad text not null,
  descripcion text,
  capacidad int not null check (capacidad > 0),
  precio_noche numeric(12,2) not null check (precio_noche >= 0),
  amenities text[] default '{}',
  imagen_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.reservas (
  id uuid primary key default gen_random_uuid(),
  documento_identidad text not null,
  nombre_apellido text not null,
  id_apartamento text not null references public.apartamentos(id),
  fecha_llegada date not null,
  fecha_salida date not null,
  cantidad_huespedes int not null check (cantidad_huespedes > 0),
  mobiliario_adicional public.mobiliario_adicional[] not null default '{ninguno}',
  motivo public.motivo_reserva not null,
  cortesia text,
  created_at timestamptz not null default now(),
  check (fecha_salida > fecha_llegada)
);

create index reservas_apt_dates_idx
  on public.reservas (id_apartamento, fecha_llegada, fecha_salida);

alter table public.reservas
add constraint reservas_no_overlap
exclude using gist (
  id_apartamento with =,
  daterange(fecha_llegada, fecha_salida, '[)') with &&
);

alter table public.apartamentos enable row level security;
alter table public.reservas enable row level security;

create policy "apartamentos_public_read"
on public.apartamentos for select
using (is_active = true);

create policy "reservas_authenticated_read"
on public.reservas for select
to authenticated
using (true);

create policy "reservas_authenticated_insert"
on public.reservas for insert
to authenticated
with check (true);

insert into public.apartamentos (id, nombre, ciudad, descripcion, capacidad, precio_noche, amenities, imagen_url) values
('apt-01', 'Loft Centro Histórico', 'Caracas', 'Espacio luminoso cerca de plazas y cafés.', 4, 48, '{Wifi,Cocina,Escritorio,A/C}', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'),
('apt-02', 'Casa con patio', 'Valencia', 'Casa amplia con patio privado.', 6, 72, '{Wifi,Patio,Parqueadero,Lavadora}', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'),
('apt-03', 'Studio minimal', 'Maracaibo', 'Studio compacto para 1–2 personas.', 2, 39, '{Wifi,Cocina,TV}', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'),
('apt-04', 'Suite terraza', 'Barquisimeto', 'Suite con terraza para celebraciones.', 3, 55, '{Wifi,Terraza,Cocina,A/C}', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80');

