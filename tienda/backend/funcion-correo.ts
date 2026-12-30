// Función de Supabase (Edge Function) "correo": envía los correos de la tienda con Brevo.
// Se despliega en Supabase > Edge Functions con el nombre "correo" y la opción "Verify JWT" apagada (la función revisa sola quién llama).
// Secreto necesario: BREVO_API_KEY (lo crea y lo pega la persona dueña de la cuenta, nunca va en el sitio).
// El remitente se lee de la tabla config: remitente_correo y remitente_nombre.
import { createClient } from "npm:@supabase/supabase-js@2";

const SITIO = "https://jaemeson-ra.github.io";
const TIENDA = SITIO + "/optica-instagram/tienda/";
const cors = { "Access-Control-Allow-Origin": SITIO, "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const db = createClient(Deno.env.get("SUPABASE_URL")!, (Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? Deno.env.get("SUPABASE_SECRET_KEY"))!, { auth: { persistSession: false } });
const sale = (cuerpo: unknown, estado = 200) => new Response(JSON.stringify(cuerpo), { status: estado, headers: { ...cors, "Content-Type": "application/json" } });
const limpia = (t: unknown) => String(t ?? "").replace(/[<>{}]/g, "").slice(0, 80);
const esc = (t: unknown) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

async function config() {
  const { data, error } = await db.from("config").select("clave, valor");
  if (error) throw new Error("La función no puede leer la base: " + error.message);
  return Object.fromEntries((data ?? []).map((f) => [f.clave, f.valor])) as Record<string, string>;
}

// Un correo por persona; {{params.NOMBRE}} se cambia por su nombre. Brevo acepta hasta 1000 versiones por llamada.
async function envia(cfg: Record<string, string>, gente: { email: string; nombre?: string }[], asunto: string, html: string) {
  const clave = Deno.env.get("BREVO_API_KEY");
  if (!clave) throw new Error("Falta la clave de Brevo en los secretos de la función.");
  if (!cfg.remitente_correo) throw new Error("Falta el remitente en la tabla config.");
  for (let i = 0; i < gente.length; i += 500) {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": clave, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sender: { email: cfg.remitente_correo, name: cfg.remitente_nombre || "Óptica" },
        subject: asunto, htmlContent: html,
        messageVersions: gente.slice(i, i + 500).map((p) => ({ to: [{ email: p.email }], params: { NOMBRE: limpia(p.nombre) || "hola" } })),
      }),
    });
    if (!r.ok) throw new Error("Brevo rechazó el envío (" + r.status + "): " + (await r.text()).slice(0, 200));
  }
}

async function quienLlama(req: Request) {
  const t = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!t) return null;
  const { data } = await db.auth.getUser(t);
  if (!data?.user) return null;
  const { data: a } = await db.from("admins").select("usuario").eq("usuario", data.user.id).maybeSingle();
  return a ? data.user : null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const p = await req.json().catch(() => ({}));
    const cfg = await config();

    // Embudos automáticos: la llama el reloj de la base una vez al día. No necesita permiso porque no hace nada distinto
    // de lo programado: un correo por persona y por embudo, y como mucho una pasada cada 20 horas.
    if (p.accion === "embudos") {
      if (cfg.embudos_ultimo && Date.now() - new Date(cfg.embudos_ultimo).getTime() < 20 * 3600e3) return sale({ ok: true, omitido: true });
      await db.from("config").upsert({ clave: "embudos_ultimo", valor: new Date().toISOString() });
      const { data: autos } = await db.from("campanas").select("*").eq("automatico", true).neq("segmento", "todos");
      const hecho: Record<string, number> = {};
      for (const c of autos ?? []) {
        if (!c.html || hecho[c.segmento] !== undefined) continue;
        const { data: gente } = await db.rpc("destinatarios", { seg: c.segmento, auto: true });
        hecho[c.segmento] = gente?.length ?? 0;
        if (!gente?.length) continue;
        await envia(cfg, gente, c.asunto, c.html);
        await db.from("envios").insert(gente.map((g: { id: string }) => ({ usuario: g.id, embudo: c.segmento })));
      }
      return sale({ ok: true, enviados: hecho });
    }

    const admin = await quienLlama(req);
    if (!admin) return sale({ error: "Solo quien administra puede enviar correos." }, 403);

    // Aviso de modelo nuevo: instrucciones para crear su 3D y sumarlo al probador
    if (p.accion === "aviso") {
      if (!cfg.aviso_3d) return sale({ error: "Falta el correo de aviso en la tabla config." }, 400);
      const { data: m } = await db.from("modelos").select("*").eq("id", String(p.modelo)).maybeSingle();
      if (!m) return sale({ error: "No encontramos ese modelo." }, 404);
      const pedido = `Modelo nuevo ${m.id} (${m.nombre || "sin nombre"}) creado desde el panel de la tienda. Foto: ${m.foto}. Deja la foto como las del catálogo, crea su modelo 3D como el del M-20, súmalo al probador y publica.`;
      const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#18123a;max-width:560px">
<p>Se creó un modelo nuevo desde el panel.</p>
<p><b>Código:</b> ${esc(m.id)}<br><b>Nombre:</b> ${esc(m.nombre || "")}<br><b>Categoría:</b> ${esc(m.categoria || "")}<br><b>Precio:</b> ${m.precio ? "$" + Number(m.precio).toLocaleString("es-CL") : "a cotizar"}<br><b>Descripción:</b> ${esc(m.descripcion || "")}</p>
<p><a href="${TIENDA}modelo.html?id=${encodeURIComponent(m.id)}">Ver la ficha</a> · <a href="${esc(m.foto)}">Ver la foto</a></p>
<p><b>Qué falta hacer con Claude, en el proyecto optica-instagram:</b></p>
<ol><li>Dejar la foto como las demás del catálogo: marco recortado, fondo blanco, 800 × 600.</li><li>Crear el modelo 3D del marco a partir de la foto, igual que el M-20.</li><li>Sumarlo al probador: foto de frente y medidas del marco.</li><li>Publicar y marcar la tarea como lista en el panel.</li></ol>
<p><b>Texto para pegar en Claude:</b></p><p style="background:#f1efff;padding:14px;border-radius:10px">${esc(pedido)}</p></div>`;
      await envia(cfg, [{ email: cfg.aviso_3d }], `Modelo nuevo en la tienda: ${m.id}`, html);
      await db.from("tareas").update({ estado: "avisada" }).eq("modelo", m.id).eq("estado", "pendiente");
      return sale({ ok: true });
    }

    // Campaña redactada en el panel: de prueba (solo a quien la pide) o al grupo completo
    if (p.accion === "campana") {
      const { data: c } = await db.from("campanas").select("*").eq("id", p.id).maybeSingle();
      if (!c || !c.html) return sale({ error: "Guarda el correo antes de enviarlo." }, 400);
      if (p.prueba) { await envia(cfg, [{ email: admin.email!, nombre: "Camila" }], "[Prueba] " + c.asunto, c.html); return sale({ ok: true, enviados: 1 }); }
      const { data: gente } = await db.rpc("destinatarios", { seg: c.segmento, auto: false });
      if (!gente?.length) return sale({ error: "En este grupo nadie acepta correos todavía." }, 400);
      await envia(cfg, gente, c.asunto, c.html);
      await db.from("campanas").update({ estado: "enviada" }).eq("id", c.id);
      return sale({ ok: true, enviados: gente.length });
    }
    return sale({ error: "Acción desconocida." }, 400);
  } catch (e) {
    return sale({ error: e instanceof Error ? e.message : "No se pudo enviar." }, 500);
  }
});
