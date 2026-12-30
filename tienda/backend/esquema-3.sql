-- Tienda de la óptica · tercera parte: envío de correos con la función "correo" (ver funcion-correo.ts).
-- Se corre una vez en el editor SQL, después de esquema-2.sql.

-- El correo ya armado (HTML) se guarda con la campaña; "automatico" lo deja como correo diario del embudo.
alter table public.campanas
  add column if not exists html text,
  add column if not exists automatico boolean not null default false;

-- Quién ya recibió el correo automático de cada embudo: una sola vez por persona.
create table if not exists public.envios (
  usuario uuid not null references public.perfiles on delete cascade,
  embudo text not null,
  creado timestamptz not null default now(),
  primary key (usuario, embudo)
);
alter table public.envios enable row level security;  -- sin políticas: solo la función la usa

-- Destinatarios de un grupo. Siempre y solo quienes aceptaron correos.
-- Con auto = true se aplican las esperas (3 días, 2 días, 7 días) y se salta a quien ya lo recibió.
create or replace function public.destinatarios(seg text, auto boolean default false)
returns table (id uuid, email text, nombre text)
language sql stable security definer set search_path = public as $$
  select p.id, p.email, p.nombre from perfiles p
  where p.correos
    and case seg
      when 'todos' then not auto
      when 'lista' then exists (select 1 from favoritos f where f.usuario = p.id and (not auto or f.creado < now() - interval '3 days'))
                    and not exists (select 1 from cotizaciones c where c.usuario = p.id)
      when 'cotizo' then exists (select 1 from cotizaciones c where c.usuario = p.id and c.estado <> 'cerrada' and c.creado < now() - interval '3 days')
                    and not exists (select 1 from cotizaciones c where c.usuario = p.id and c.estado = 'vendida')
      when 'sin' then not exists (select 1 from favoritos f where f.usuario = p.id)
                    and not exists (select 1 from cotizaciones c where c.usuario = p.id)
                    and (not auto or p.creado < now() - interval '2 days')
      when 'compro' then exists (select 1 from cotizaciones c where c.usuario = p.id and c.estado = 'vendida' and (not auto or c.creado < now() - interval '7 days'))
      else false end
    and (not auto or not exists (select 1 from envios e where e.usuario = p.id and e.embudo = seg))
$$;
revoke execute on function public.destinatarios(text, boolean) from public, anon, authenticated;

-- La función trabaja con el rol de servicio, que no pasa por las reglas de fila pero sí necesita permisos de tabla.
grant usage on schema public to service_role;
grant select, insert, update, delete on public.admins, public.perfiles, public.favoritos, public.cotizaciones, public.modelos, public.tareas, public.config, public.campanas, public.envios to service_role;
grant execute on function public.destinatarios(text, boolean) to service_role;

-- Remitente de los correos (un correo verificado en Brevo):
-- insert into public.config values ('remitente_correo', 'hola@tu-optica.cl'), ('remitente_nombre', 'Óptica Ejemplo');

-- Reloj diario de los embudos (10:00 de Chile aprox.), una vez desplegada la función:
-- create extension if not exists pg_cron; create extension if not exists pg_net;
-- select cron.schedule('embudos-diarios', '0 13 * * *', $c$ select net.http_post(url := 'https://TU-PROYECTO.supabase.co/functions/v1/correo', headers := '{"Content-Type":"application/json"}'::jsonb, body := '{"accion":"embudos"}'::jsonb) $c$);
