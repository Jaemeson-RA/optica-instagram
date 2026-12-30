/* Cuentas, favoritos, cotizaciones y administración.
   Con SUPA vacío el sitio funciona en modo demostración: todo se guarda solo en este navegador y la contraseña no se comprueba.
   Para activar el backend real: crear un proyecto en Supabase, correr backend/esquema.sql y pegar aquí la URL y la clave pública (anon).
   La clave anon es pública por diseño: lo que protege los datos son las reglas (RLS) de esquema.sql. Nunca pegar aquí la clave service_role. */
const SUPA = { url: "https://jjassfgofbqcieftwbwq.supabase.co", anon: "sb_publishable_a6QnZQ7JZ_Hvdee-ZRn_RA_mrPCynuv" };

const Back = (() => {
  const demo = !SUPA.url || !SUPA.anon, lee = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } }, pon = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const falla = m => { throw new Error(m); };

  /* ---------- Demostración ---------- */
  const D0 = {
    demo: true,
    async sesion() { return lee("tienda.sesion", null); },
    async registra({ email, nombre, correos }) {
      const us = lee("tienda.usuarios", {}); if (us[email]) falla("Ya existe una cuenta con ese correo.");
      us[email] = { id: "demo-" + Date.now(), email, nombre, telefono: "", region: "", receta: "", correos: !!correos, correos_fecha: correos ? new Date().toISOString() : null, creado: new Date().toISOString() };
      pon("tienda.usuarios", us); pon("tienda.sesion", { id: us[email].id, email, admin: false }); return { confirmar: false };
    },
    async entra(email) { const u = lee("tienda.usuarios", {})[email]; if (!u) falla("No encontramos una cuenta con ese correo."); pon("tienda.sesion", { id: u.id, email, admin: false }); },
    async entraAdmin() { pon("tienda.sesion", { id: "demo-admin", email: "admin@demo", admin: true }); },
    async sale() { localStorage.removeItem("tienda.sesion"); },
    async recupera() {}, async tipoEnlace() { return null; }, async cambiaClave() {},
    async perfil() { const s = lee("tienda.sesion", null); return s && lee("tienda.usuarios", {})[s.email] || null; },
    async guardaPerfil(p) { const s = lee("tienda.sesion", null), us = lee("tienda.usuarios", {}), a = us[s.email]; if (p.correos !== a.correos) p.correos_fecha = new Date().toISOString(); us[s.email] = { ...a, ...p }; pon("tienda.usuarios", us); },
    async favoritos() { const s = lee("tienda.sesion", null); return s ? lee("tienda.fav." + s.id, null) : null; },
    async ponFavoritos(ids) { const s = lee("tienda.sesion", null); if (s) pon("tienda.fav." + s.id, ids); },
    async cotizaciones() { const s = lee("tienda.sesion", null); return lee("tienda.cotizaciones", []).filter(c => s && c.usuario === s.id); },
    async creaCotizacion({ modelos }) { const s = lee("tienda.sesion", null); if (!s || s.admin || !modelos.length) return; const l = lee("tienda.cotizaciones", []); l.unshift({ id: Date.now(), usuario: s.id, email: s.email, modelos, estado: "nueva", creado: new Date().toISOString() }); pon("tienda.cotizaciones", l); },
    async ajustes() { return lee("tienda.ajustes", {}); },
    async guardaModelo(id, a) { const t = lee("tienda.ajustes", {}); t[id] = { ...t[id], ...a }; pon("tienda.ajustes", t); },
    async creaModelo(m, foto) { const t = lee("tienda.ajustes", {}); t[m.id] = { ...m, foto, nuevo: true }; pon("tienda.ajustes", t); const l = lee("tienda.tareas", []); l.unshift({ id: Date.now(), modelo: m.id, estado: "pendiente", creado: new Date().toISOString() }); pon("tienda.tareas", l); return t[m.id]; },
    async tareas() { return lee("tienda.tareas", []); },
    async estadoTarea(id, estado) { const l = lee("tienda.tareas", []); l.forEach(x => { if (x.id === id) x.estado = estado; }); pon("tienda.tareas", l); },
    async avisoA() { return ""; },
    async evento(e) { const l = lee("tienda.eventos", []); l.push({ ...e, creado: new Date().toISOString() }); pon("tienda.eventos", l.slice(-2000)); },
    async analitica(dias) {
      const l = lee("tienda.eventos", []).filter(e => Date.now() - new Date(e.creado) < dias * 864e5), cuenta = (a, f) => a.reduce((o, e) => { o[f(e)] = (o[f(e)] || 0) + 1; return o; }, {}), pd = {}, pm = {};
      l.forEach(e => { const o = pd[e.creado.slice(0, 10)] = pd[e.creado.slice(0, 10)] || { dia: e.creado.slice(0, 10), visitas: 0, s: new Set() }; if (e.tipo === "visita") o.visitas++; o.s.add(e.sesion);
        if (e.modelo) { const m = pm[e.modelo] = pm[e.modelo] || { modelo: e.modelo, vistas: 0, lista: 0 }; if (e.tipo === "visita") m.vistas++; if (e.tipo === "lista") m.lista++; } });
      return { dias: Object.values(pd).map(o => ({ dia: o.dia, visitas: o.visitas, personas: o.s.size })), tipos: cuenta(l, e => e.tipo), paginas: Object.entries(cuenta(l.filter(e => e.tipo === "visita"), e => e.pagina)).map(([pagina, n]) => ({ pagina, n })).sort((x, y) => y.n - x.n).slice(0, 10), modelos: Object.values(pm).sort((x, y) => y.vistas - x.vistas || y.lista - x.lista).slice(0, 12), sesiones: new Set(l.map(e => e.sesion)).size };
    },
    async listas() { return Object.keys(localStorage).filter(k => k.startsWith("tienda.fav.")).flatMap(k => lee(k, []).map(modelo => ({ usuario: k.slice(11), modelo }))); },
    async campanas() { return lee("tienda.campanas", []); },
    async correo() { throw new Error("En la demostración no se envían correos."); },
    async guardaCampana(c) { const l = lee("tienda.campanas", []).filter(x => x.id !== c.id), n = { creado: new Date().toISOString(), ...c, id: c.id || Date.now() }; l.unshift(n); pon("tienda.campanas", l); return n; },
    async clientes() { return Object.values(lee("tienda.usuarios", {})); },
    async todasCotizaciones() { return lee("tienda.cotizaciones", []); },
    async estadoCotizacion(id, estado) { const l = lee("tienda.cotizaciones", []); l.forEach(c => { if (c.id === id) c.estado = estado; }); pon("tienda.cotizaciones", l); },
    async borraCuenta() { const s = lee("tienda.sesion", null), us = lee("tienda.usuarios", {}); delete us[s.email]; pon("tienda.usuarios", us); localStorage.removeItem("tienda.fav." + s.id); pon("tienda.cotizaciones", lee("tienda.cotizaciones", []).filter(c => c.usuario !== s.id)); localStorage.removeItem("tienda.sesion"); }
  };
  if (demo) return D0;

  /* ---------- Supabase (Auth + PostgREST, sin librerías) ---------- */
  let S = lee("tienda.supa", null);
  const guarda = j => { S = j && j.access_token ? { t: j.access_token, r: j.refresh_token, v: Date.now() + (j.expires_in - 60) * 1000, id: j.user.id, email: j.user.email } : null; S ? pon("tienda.supa", S) : localStorage.removeItem("tienda.supa"); };
  const pide = async (ruta, { metodo = "GET", cuerpo, token, prefer } = {}) => {
    const r = await fetch(SUPA.url + ruta, { method: metodo, headers: { apikey: SUPA.anon, Authorization: "Bearer " + (token || SUPA.anon), "Content-Type": "application/json", ...(prefer ? { Prefer: prefer } : {}) }, body: cuerpo ? JSON.stringify(cuerpo) : undefined });
    const j = r.status === 204 ? null : await r.json().catch(() => null);
    if (!r.ok) falla({ invalid_credentials: "Correo o contraseña incorrectos.", user_already_exists: "Ya existe una cuenta con ese correo.", weak_password: "La contraseña es muy corta.", email_not_confirmed: "Falta confirmar tu correo: revisa tu bandeja." }[j && (j.error_code || j.code)] || "No pudimos completar la operación. Intenta de nuevo.");
    return j;
  };
  /* Enlaces de los correos (confirmar, invitación, cambiar contraseña): llegan con la sesión en el # de la dirección */
  let tipo = null;
  const enlace = (async () => {
    const h = new URLSearchParams(location.hash.slice(1)), t = h.get("access_token"); if (!t) return;
    history.replaceState(null, "", location.pathname + location.search);
    try { const user = await pide("/auth/v1/user", { token: t }); guarda({ access_token: t, refresh_token: h.get("refresh_token"), expires_in: +h.get("expires_in") || 3600, user }); tipo = h.get("type"); } catch {}
  })();
  const tok = async () => { await enlace; if (!S) return null; if (Date.now() > S.v) { try { guarda(await pide("/auth/v1/token?grant_type=refresh_token", { metodo: "POST", cuerpo: { refresh_token: S.r } })); } catch { guarda(null); } } return S && S.t; };
  const db = async (ruta, o = {}) => pide("/rest/v1/" + ruta, { ...o, token: await tok() });
  return {
    demo: false,
    async sesion() { if (!await tok()) return null; const admin = await db("rpc/es_admin", { metodo: "POST", cuerpo: {} }).catch(() => false); return { id: S.id, email: S.email, admin: admin === true }; },
    async registra({ email, clave, nombre, correos }) { const j = await pide("/auth/v1/signup", { metodo: "POST", cuerpo: { email, password: clave, data: { nombre, correos: !!correos } } }); if (j.access_token) { guarda(j); return { confirmar: false }; } return { confirmar: true }; },
    async entra(email, clave) { guarda(await pide("/auth/v1/token?grant_type=password", { metodo: "POST", cuerpo: { email, password: clave } })); },
    async sale() { const t = await tok(); if (t) await pide("/auth/v1/logout", { metodo: "POST", token: t }).catch(() => {}); guarda(null); },
    async recupera(email) { await pide("/auth/v1/recover", { metodo: "POST", cuerpo: { email } }); },
    async tipoEnlace() { await enlace; return tipo; },
    async cambiaClave(clave) { await pide("/auth/v1/user", { metodo: "PUT", cuerpo: { password: clave }, token: await tok() }); },
    async perfil() { if (!await tok()) return null; const p = (await db("perfiles?select=*&id=eq." + S.id))[0]; return p ? { ...p, email: S.email } : null; },
    async guardaPerfil(p) { await db("perfiles?id=eq." + S.id, { metodo: "PATCH", cuerpo: p }); },
    async favoritos() { if (!await tok()) return null; const f = await db("favoritos?select=modelo&order=creado"); return f.length ? f.map(x => x.modelo) : null; },
    async ponFavoritos(ids) { if (!await tok()) return; await db("favoritos?usuario=eq." + S.id, { metodo: "DELETE" }); if (ids.length) await db("favoritos", { metodo: "POST", cuerpo: ids.map(modelo => ({ usuario: S.id, modelo })) }); },
    async cotizaciones() { return db("cotizaciones?select=*&usuario=eq." + S.id + "&order=creado.desc"); },
    async creaCotizacion({ modelos }) { if (!await tok() || !modelos.length) return; await db("cotizaciones", { metodo: "POST", cuerpo: { usuario: S.id, modelos } }); },
    async ajustes() { const f = await pide("/rest/v1/modelos?select=*"); return Object.fromEntries(f.map(x => [x.id, x])); },
    async guardaModelo(id, a) { await db("modelos", { metodo: "POST", cuerpo: { id, ...a }, prefer: "resolution=merge-duplicates" }); },
    /* Modelo nuevo: la foto va a la carpeta pública "modelos" y la fila deja sola una tarea pendiente (ver esquema-2.sql) */
    async creaModelo(m, foto) {
      const ruta = "modelos/" + encodeURIComponent(m.id) + ".webp", r = await fetch(SUPA.url + "/storage/v1/object/" + ruta, { method: "POST", headers: { apikey: SUPA.anon, Authorization: "Bearer " + await tok(), "Content-Type": foto.type, "x-upsert": "true" }, body: foto });
      if (!r.ok) falla("No pudimos subir la foto. Intenta de nuevo.");
      const fila = { ...m, foto: SUPA.url + "/storage/v1/object/public/" + ruta, nuevo: true }; await db("modelos", { metodo: "POST", cuerpo: fila }); return fila;
    },
    async tareas() { return db("tareas?select=*&order=creado.desc"); },
    async estadoTarea(id, estado) { await db("tareas?id=eq." + id, { metodo: "PATCH", cuerpo: { estado } }); },
    async avisoA() { const f = await db("config?select=valor&clave=eq.aviso_3d").catch(() => []); return f[0] ? f[0].valor : ""; },
    async evento(e) { await fetch(SUPA.url + "/rest/v1/eventos", { method: "POST", keepalive: true, headers: { apikey: SUPA.anon, Authorization: "Bearer " + SUPA.anon, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(e) }); },
    async analitica(dias) { return db("rpc/resumen_analitica", { metodo: "POST", cuerpo: { dias } }); },
    async listas() { return db("favoritos?select=usuario,modelo"); },
    async campanas() { return db("campanas?select=*&order=creado.desc"); },
    async correo(c) { const r = await fetch(SUPA.url + "/functions/v1/correo", { method: "POST", headers: { apikey: SUPA.anon, Authorization: "Bearer " + (await tok()), "Content-Type": "application/json" }, body: JSON.stringify(c) }).catch(() => null), j = r ? await r.json().catch(() => ({})) : {}; if (!r || !r.ok) throw new Error(j.error || "El envío de correos todavía no está activo."); return j; },
    async guardaCampana(c) { return (await db("campanas", { metodo: "POST", cuerpo: c, prefer: "resolution=merge-duplicates,return=representation" }))[0]; },
    async clientes() { return db("perfiles?select=*&order=creado.desc"); },
    async todasCotizaciones() { return db("cotizaciones?select=*,perfiles(email)&order=creado.desc").then(l => l.map(c => ({ ...c, email: c.perfiles && c.perfiles.email }))); },
    async estadoCotizacion(id, estado) { await db("cotizaciones?id=eq." + id, { metodo: "PATCH", cuerpo: { estado } }); },
    async borraCuenta() { await db("rpc/borra_mi_cuenta", { metodo: "POST", cuerpo: {} }); guarda(null); }
  };
})();

/* Medición propia y anónima: sin cookies ni datos personales. No cuenta el panel, ni a quien administra, ni a quien pide no ser seguido. */
const SES = (() => { try { let s = sessionStorage.getItem("tienda.ses"); if (!s) { s = Math.random().toString(36).slice(2, 12); sessionStorage.setItem("tienda.ses", s); } return s; } catch { return "sin"; } })();
const mide = (tipo, mod) => { try { if (pag === "admin" || navigator.doNotTrack === "1" || localStorage.getItem("tienda.nomedir")) return; Back.evento({ tipo, pagina: pag, modelo: mod || null, sesion: SES }).catch(() => {}); } catch {} };
const idVisto = () => pag === "modelo" ? new URLSearchParams(location.search).get("id") : null;
document.addEventListener("click", ev => { const a = ev.target.closest('a[href^="https://wa.me"], [data-suma]'); if (!a) return;
  if (a.dataset.suma) { if (enLista(a.dataset.suma)) mide("lista", a.dataset.suma); } else mide(a.id === "lista-wa" ? "cotizacion" : "whatsapp", idVisto()); });

/* Al cargar: aplica los ajustes del catálogo y, con sesión abierta, une la lista del teléfono con la de la cuenta */
const listo = (async () => {
  try { aplicaAjustes(await Back.ajustes()); const g = (JSON.parse(localStorage.getItem("optica.lista")) || []).filter(modelo); if (g.length !== LISTA.length) ponLista(g, false); } catch {}
  let s = null;
  try { s = await Back.sesion(); if (s && !s.admin) { const f = await Back.favoritos(); if (f) ponLista([...f, ...LISTA], false); alCambiar.push(av => { if (av !== false) Back.ponFavoritos(LISTA).catch(() => {}); }); if (f && LISTA.length !== f.length) Back.ponFavoritos(LISTA).catch(() => {}); } } catch {}
  if (s) { const c = document.querySelector(".cuenta-ico"); c.classList.add("dentro"); c.querySelector("span").textContent = s.admin ? "Panel" : "Mi cuenta"; if (s.admin) c.href = "admin.html"; }
  try { if (s && s.admin) localStorage.setItem("tienda.nomedir", "1"); } catch {}
  mide("visita", idVisto());
  return s;
})();
