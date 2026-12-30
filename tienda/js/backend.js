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
    async guardaModelo(id, a) { const t = lee("tienda.ajustes", {}); t[id] = a; pon("tienda.ajustes", t); },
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
    async clientes() { return db("perfiles?select=*&order=creado.desc"); },
    async todasCotizaciones() { return db("cotizaciones?select=*,perfiles(email)&order=creado.desc").then(l => l.map(c => ({ ...c, email: c.perfiles && c.perfiles.email }))); },
    async estadoCotizacion(id, estado) { await db("cotizaciones?id=eq." + id, { metodo: "PATCH", cuerpo: { estado } }); },
    async borraCuenta() { await db("rpc/borra_mi_cuenta", { metodo: "POST", cuerpo: {} }); guarda(null); }
  };
})();

/* Al cargar: aplica los ajustes del catálogo y, con sesión abierta, une la lista del teléfono con la de la cuenta */
const listo = (async () => {
  try { aplicaAjustes(await Back.ajustes()); } catch {}
  let s = null;
  try { s = await Back.sesion(); if (s && !s.admin) { const f = await Back.favoritos(); if (f) ponLista([...f, ...LISTA], false); alCambiar.push(av => { if (av !== false) Back.ponFavoritos(LISTA).catch(() => {}); }); if (f && LISTA.length !== f.length) Back.ponFavoritos(LISTA).catch(() => {}); } } catch {}
  if (s) document.querySelector(".cuenta-ico").classList.add("dentro");
  return s;
})();
