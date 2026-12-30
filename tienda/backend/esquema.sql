-- Tienda de la óptica · esquema para Supabase (Postgres).
-- Se corre una vez en el editor SQL del proyecto. Después: pegar la URL y la clave anon en tienda/js/backend.js.
-- Todo queda protegido con RLS: cada persona ve solo lo suyo y solo quien esté en la tabla "admins" ve y edita el resto.

create table public.admins (usuario uuid primary key references auth.users on delete cascade);
alter table public.admins enable row level security;  -- sin políticas: nadie la lee desde el sitio

create or replace function public.es_admin() returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from admins where usuario = auth.uid()) $$;

-- Perfil de cada clienta o cliente. La receta NO se guarda aquí: se sigue enviando por WhatsApp.
create table public.perfiles (
  id uuid primary key references auth.users on delete cascade,
  email text not null,
  nombre text not null default '',
  telefono text not null default '',
  region text not null default '',
  receta date,                          -- fecha de la última receta (opcional), solo para avisar cuando cumpla un año
  correos boolean not null default false,  -- aceptó recibir correos con novedades
  correos_fecha timestamptz,               -- cuándo lo aceptó o lo retiró (prueba del consentimiento)
  creado timestamptz not null default now()
);
alter table public.perfiles enable row level security;
create policy "ver el propio perfil o ser admin" on public.perfiles for select using (id = auth.uid() or public.es_admin());
create policy "editar el propio perfil" on public.perfiles for update using (id = auth.uid()) with check (id = auth.uid());

create or replace function public.nuevo_perfil() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into perfiles (id, email, nombre, correos, correos_fecha)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'nombre', ''),
          coalesce((new.raw_user_meta_data->>'correos')::boolean, false),
          case when (new.raw_user_meta_data->>'correos')::boolean then now() end);
  return new;
end $$;
create trigger al_crear_usuario after insert on auth.users for each row execute function public.nuevo_perfil();

create or replace function public.marca_consentimiento() returns trigger
language plpgsql as $$
begin
  if new.correos is distinct from old.correos then new.correos_fecha := now(); end if;
  new.email := old.email; new.id := old.id; new.creado := old.creado;
  return new;
end $$;
create trigger al_editar_perfil before update on public.perfiles for each row execute function public.marca_consentimiento();

-- Modelos guardados (Mi lista)
create table public.favoritos (
  usuario uuid not null references auth.users on delete cascade,
  modelo text not null,
  creado timestamptz not null default now(),
  primary key (usuario, modelo)
);
alter table public.favoritos enable row level security;
create policy "mis favoritos" on public.favoritos for all using (usuario = auth.uid()) with check (usuario = auth.uid());

-- Cotizaciones: se registra una cada vez que alguien con cuenta envía su lista por WhatsApp
create table public.cotizaciones (
  id bigint generated always as identity primary key,
  usuario uuid not null references public.perfiles on delete cascade,
  modelos text[] not null,
  estado text not null default 'nueva' check (estado in ('nueva', 'cotizada', 'vendida', 'cerrada')),
  creado timestamptz not null default now()
);
alter table public.cotizaciones enable row level security;
create policy "ver mis cotizaciones o ser admin" on public.cotizaciones for select using (usuario = auth.uid() or public.es_admin());
create policy "crear mis cotizaciones" on public.cotizaciones for insert with check (usuario = auth.uid());
create policy "el admin cambia el estado" on public.cotizaciones for update using (public.es_admin()) with check (public.es_admin());

-- Ajustes del catálogo hechos desde el panel: precio, nombre, oculto, destacado. Lectura pública.
create table public.modelos (
  id text primary key,
  nombre text,
  precio integer check (precio is null or precio >= 0),
  oculto boolean not null default false,
  destacado boolean not null default false
);
alter table public.modelos enable row level security;
create policy "catalogo publico" on public.modelos for select using (true);
create policy "el admin edita el catalogo" on public.modelos for all using (public.es_admin()) with check (public.es_admin());

-- Derecho a eliminar la cuenta: borra el usuario y, en cascada, su perfil, favoritos y cotizaciones
create or replace function public.borra_mi_cuenta() returns void
language sql security definer set search_path = public as
$$ delete from auth.users where id = auth.uid() $$;
revoke execute on function public.borra_mi_cuenta() from anon;

-- Permisos de la API (los proyectos nuevos no los dan solos). Las políticas de arriba siguen limitando cada fila.
grant usage on schema public to anon, authenticated;
grant select on public.modelos to anon;
grant select, insert, update, delete on public.perfiles, public.favoritos, public.cotizaciones, public.modelos to authenticated;
grant execute on function public.es_admin() to anon, authenticated;
grant execute on function public.borra_mi_cuenta() to authenticated;

-- Para nombrar a la primera persona administradora (después de que cree su cuenta en el sitio):
-- insert into public.admins select id from auth.users where email = 'correo-de-la-duena@ejemplo.cl';
