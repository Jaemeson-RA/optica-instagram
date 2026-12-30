/* Tienda: datos y piezas comunes a todas las páginas (cabecera, pie, Mi lista, enlaces de WhatsApp) */
let d = CONFIG;
try { d = { ...CONFIG, ...(JSON.parse(localStorage.getItem("optica.ajustes")) || {}) }; } catch {}
const esc = t => String(t ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const D = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, esc(v)]));
const F = "../maqueta/fotos/";
const peso = n => "$" + Number(n).toLocaleString("es-CL");
const dos = n => String(n).padStart(2, "0");

/* Catálogo: fotos reales de los marcos. c = cuántas hay de cada categoría */
const DESDE = 29990;
const CATS = [
  { k: "mujer", n: "Mujer", l: "Óptico mujer", pre: "M", c: 53, precio: DESDE },
  { k: "hombre", n: "Caballeros", l: "Óptico caballero", pre: "H", c: 43, precio: DESDE },
  { k: "clip-m", n: "Clip on mujer", l: "Clip on de 1 mica, mujer", pre: "CM", c: 41 },
  { k: "clip-h", n: "Clip on caballeros", l: "Clip on de 1 mica, caballero", pre: "CH", c: 24 },
  { k: "clip-5", n: "Clip on 5 micas", l: "Clip on con 5 micas", pre: "C5", c: 20 },
  { k: "deporte", n: "Deportivos", l: "Deportivo con lente espejado", pre: "D", c: 21 }
];
const POR_CAT = CATS.map(c => Array.from({ length: c.c }, (_, n) => ({ id: c.pre + "-" + dos(n + 1), k: c.k, l: c.l, f: `${F}cat/${c.k}-${dos(n + 1)}.webp`, precio: c.precio })));
let MODELOS = Array.from({ length: Math.max(...CATS.map(c => c.c)) }, (_, n) => POR_CAT.map(l => l[n]).filter(Boolean)).flat();
const TODOS = MODELOS;
const modelo = id => TODOS.find(m => m.id === id);
const titulo = m => m.nombre || "Modelo " + m.id;
const precioTxt = m => m.precio ? `Desde ${peso(m.precio)} con cristales` : "Cotiza con tu receta";
const enlace = id => "modelo.html?id=" + encodeURIComponent(id);
const PACKS = [["2 lentes clásicos", "Con antirreflejo y filtro UV", 54990], ["2 lentes clip on", "Con antirreflejo y filtro UV", 74990], ["1 lente clásico y 1 clip on", "Con antirreflejo y filtro UV", 69990]];
const OPINIONES = [
  ["Mandé la receta por WhatsApp un lunes y me cotizaron al tiro. Llegaron bien embalados a Temuco.", "Patricia S.", "5 de 5 · hace 2 semanas"],
  ["Buenos lentes y buena atención. El envío se demoró un día más de lo que me dijeron, pero me avisaron antes.", "Rodrigo P.", "4 de 5 · hace 3 meses"],
  ["Compré los clip on para manejar. Me dieron la boleta y la Isapre me reembolsó sin problema.", "Carolina M.", "5 de 5 · hace 5 meses"]
];
/* Marcos del probador (ver la maqueta para el detalle de cada campo) */
const MARCOS = [
  { f: "pb-mujer-20", ref: "M-20", n: "Redondo verde transparente", r: .3867, rm: .3911, o: [.244, .462, .738, .516], h: [0, .134, 1, .237], c: "#728956" },
  { f: "pb-mujer-16", ref: "M-16", n: "Redondo negro, puente dorado", r: .3744, rm: .4178, o: [.239, .513, .766, .483], h: [0, .266, 1, .22], c: "#141414" },
  { f: "pb-mujer-17", ref: "M-17", n: "Mariposa carey oscuro", r: .3633, rm: .3867, o: [.247, .513, .761, .463], h: [0, .24, 1, .162], c: "#15110f" },
  { f: "pb-mujer-21", ref: "M-21", n: "Burdeo degradado", r: .3633, rm: .4033, o: [.232, .47, .756, .509], h: [0, .151, 1, .168], c: "#3a1014" },
  { f: "pb-hombre-07", ref: "H-07", n: "Doble puente azul noche", r: .3833, rm: .4078, o: [.236, .462, .766, .505], h: [0, .245, 1, .321], c: "#1a1d28" },
  { f: "pb-deporte-16", ref: "D-16", n: "Deportivo blanco, espejo dorado", r: .5489, rm: .5489, o: [.27, .45, .73, .45], h: [0, .2, 1, .2], c: "#e9e9e6", d: "dep-16", dh: "dep-16", dm: "dep-16-m" },
  { f: "pb-deporte-08", ref: "D-08", n: "Deportivo negro, espejo naranjo", r: .5356, rm: .5356, o: [.27, .45, .73, .45], h: [0, .2, 1, .2], c: "#17171a", d: "dep-08", dh: "dep-08" },
  { f: "pb-deporte-20", ref: "D-20", n: "Deportivo amarillo flúor, espejo rojo", r: .5144, rm: .5144, o: [.27, .45, .73, .45], h: [0, .2, 1, .2], c: "#c9d62e", d: "dep-20", dm: "dep-20" },
  { f: "pb-deporte-06", ref: "D-06", n: "Deportivo azul petróleo, espejo turquesa", r: .5100, rm: .5100, o: [.27, .45, .73, .45], h: [0, .2, 1, .2], c: "#2f5f86", d: "dep-06", dm: "dep-06", dh: "dep-06-h" },
  { f: "pb-deporte-14", ref: "D-14", n: "Deportivo violeta transparente", r: .5500, rm: .5500, o: [.27, .45, .73, .45], h: [0, .2, 1, .2], c: "#8a6fd0", d: "dep-14", dh: "dep-14", dm: "dep-14-m" }
];
const CARAS = [
  { f: F + "cara-6.jpg", k: "c6", g: "m", od: [.4102, .3698], oi: [.5907, .3657], sien: [.284, .717], oreja: [[.282, .357], [.719, .353]] },
  { f: F + "cara-7.jpg", k: "c7", g: "m", od: [.4005, .2788], oi: [.5803, .2737], sien: [.275, .706], oreja: [[.273, .266], [.708, .261]] },
  { f: F + "cara-8.jpg", k: "c8", g: "h", od: [.4048, .3402], oi: [.5638, .3367], sien: [.294, .675], oreja: [[.292, .327], [.677, .324]] }
];
const GUIA = { od: [.38, .42], oi: [.62, .42], sien: [.22, .78], oreja: [[.217, .41], [.783, .41]] };
const TONOS = [["mujer-20", "M-20", "Verde transparente", "#cdeec0"], ["mujer-34", "M-34", "Miel", "#ffd9a8"], ["mujer-35", "M-35", "Amarillo con azul", "#cfe6ff"], ["mujer-48", "M-48", "Frambuesa", "#ffc2d4"], ["deporte-06", "D-06", "Espejo turquesa", "#b9ecf0"], ["mujer-46", "M-46", "Rosa transparente", "#ffdcd4"], ["deporte-14", "D-14", "Violeta", "#ddd2ff"], ["mujer-44", "M-44", "Burdeo", "#f1c9d0"], ["deporte-20", "D-20", "Amarillo flúor", "#eef5a0"], ["hombre-21", "H-21", "Blanco", "#dfe4f7"]];
/* Retratos de ejemplo con un modelo puesto: [archivo, texto alternativo] */
const puestos = id => { const m = MARCOS.find(x => x.ref === id); if (!m) return [];
  if (m.d) return [...new Set([m.dm, m.dh].filter(Boolean))].map(f => [`${F}pu/${f}.jpg`, "Deportista con el modelo " + id]);
  return (m.f.includes("hombre") ? ["c8"] : ["c6", "c7"]).map(c => [`${F}pu/${c}-${m.f.slice(3)}.jpg`, "Persona con el modelo " + id + " puesto"]); };

/* Los cambios hechos en el panel de administración (precio, nombre, oculto, destacado y modelos nuevos) se aplican encima del catálogo */
const aplicaAjustes = aj => {
  /* Modelos creados a mano en el panel: van primero, como novedad */
  Object.values(aj).forEach(a => { const c = a && a.nuevo && CATS.find(x => x.k === a.categoria); if (!c || !a.id || !a.foto || modelo(a.id)) return; TODOS.unshift({ id: a.id, k: c.k, l: c.l, f: a.foto, precio: c.precio, nuevo: true, descripcion: a.descripcion || "" }); });
  TODOS.forEach(m => { const a = aj[m.id]; if (!a) return; if (a.precio != null && a.precio !== "") m.precio = +a.precio; if (a.nombre) m.nombre = a.nombre; m.oculto = !!a.oculto; m.destacado = !!a.destacado; }); MODELOS = TODOS.filter(m => !m.oculto); };

const wa = "https://wa.me/" + String(d.whatsapp).replace(/\D/g, "");
const waTxt = t => wa + "?text=" + encodeURIComponent(t);
const X = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;

/* Cabecera, pie y Mi lista: iguales en todas las páginas */
const NAV = [["modelos", "Modelos"], ["probador", "Probador"], ["packs", "Packs"], ["como-comprar", "Cómo comprar", "Comprar"], ["local", "Cómo llegar", "Local"]];
const pag = document.body.dataset.pagina;
document.getElementById("cab").innerHTML = `<div class="ancho">
  <a class="marca" href="./">${D.nombre}</a>
  <nav aria-label="Principal">${NAV.map(n => `<a href="${n[0]}.html"${n[0] === pag ? ' aria-current="page"' : ""}>${n[2] ? `<span class="largo">${n[1]}</span><span class="corto">${n[2]}</span>` : n[1]}</a>`).join("")}</nav>
  <div class="cab-der"><a class="cuenta-ico" href="cuenta.html"${pag === "cuenta" ? ' aria-current="page"' : ""}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span>Entrar</span></a>
  <button class="btn lleno ver-lista" type="button">Mi lista</button></div></div>`;
document.getElementById("pie").innerHTML = `<div class="ancho pie-cols">
  <div><b>${D.nombre}</b><p>${D.direccion}<br>${D.comuna}, ${D.ciudad}<br>${D.horario}</p></div>
  <div><b>Tienda</b><ul>${NAV.map(n => `<li><a href="${n[0]}.html">${n[1]}</a></li>`).join("")}</ul></div>
  <div><b>Tu cuenta</b><ul><li><a href="cuenta.html">Entrar o crear cuenta</a></li><li><a href="privacidad.html">Privacidad y correos</a></li><li><a href="admin.html">Administración</a></li></ul></div>
  <div><b>Hablemos</b><ul><li><a data-wa href="#">WhatsApp ${D.whatsapp}</a></li><li><a href="#">Instagram @${D.usuario}</a></li></ul></div></div>
  <div class="ancho pie-nota">Sitio de demostración: las fotos de los marcos son reales; los textos y las opiniones son ejemplos y los precios están por confirmar.</div>`;
document.body.insertAdjacentHTML("beforeend", `<div class="barra-movil"><a class="btn wa" data-wa href="#">WhatsApp</a><button class="btn ver-lista" type="button">Mi lista</button></div>
<dialog id="lista-dlg" aria-labelledby="lista-t"><div class="lista">
  <h3 id="lista-t">Mi lista para cotizar</h3>
  <p class="suave vacia">Todavía no sumas ningún modelo. Toca el «+» de un modelo en el catálogo.</p>
  <ul></ul>
  <div class="acciones"><a class="btn wa" id="lista-wa" href="#" target="_blank" rel="noopener">Enviar la lista por WhatsApp</a><button class="btn" type="button" data-cierra>Seguir mirando</button></div>
  <button class="cerrar" type="button" data-cierra aria-label="Cerrar">${X}</button></div></dialog>`);
const enlaza = (raiz = document) => {
  raiz.querySelectorAll("[data-wa]").forEach(a => { a.href = waTxt("Hola, quiero cotizar unos lentes. Les mando mi receta."); a.target = "_blank"; a.rel = "noopener"; });
  raiz.querySelectorAll("[data-wat]").forEach(a => { a.href = waTxt(a.dataset.wat); a.target = "_blank"; a.rel = "noopener"; });
  raiz.querySelectorAll("[data-mapa]").forEach(a => { a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(d.direccion + ", " + d.comuna + ", " + d.ciudad); a.target = "_blank"; a.rel = "noopener"; });
};
enlaza();

/* Mi lista: se guarda en el teléfono y, si la persona tiene cuenta, también en su cuenta (ver backend.js) */
let LISTA = [];
try { LISTA = (JSON.parse(localStorage.getItem("optica.lista")) || []).filter(modelo); } catch {}
const alCambiar = [];
const enLista = id => LISTA.includes(id);
const ponLista = (ids, avisa = true) => { LISTA = [...new Set(ids)].filter(modelo); try { localStorage.setItem("optica.lista", JSON.stringify(LISTA)); } catch {} alCambiar.forEach(f => f(avisa)); };
const alterna = id => ponLista(enLista(id) ? LISTA.filter(x => x !== id) : [...LISTA, id]);
const dlgLista = document.getElementById("lista-dlg");
const pintaLista = () => {
  document.querySelectorAll(".ver-lista").forEach(b => { b.textContent = LISTA.length ? `Mi lista (${LISTA.length})` : "Mi lista"; });
  dlgLista.querySelector("ul").innerHTML = LISTA.map(id => { const m = modelo(id); return `<li><img src="${m.f}" alt="" width="64" height="64"><a href="${enlace(m.id)}">${esc(titulo(m))}<small>${m.l}</small></a><button type="button" data-quita="${m.id}" aria-label="Quitar el modelo ${m.id}">Quitar</button></li>`; }).join("");
  dlgLista.querySelector(".vacia").hidden = LISTA.length > 0;
  const env = document.getElementById("lista-wa"); env.hidden = !LISTA.length;
  env.href = waTxt("Hola, quiero cotizar estos modelos: " + LISTA.map(id => id + " (" + modelo(id).l + ")").join("; ") + ". Les mando mi receta.");
};
const marca = () => document.querySelectorAll("[data-suma]").forEach(b => { const on = enLista(b.dataset.suma); b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", (on ? "Quitar de mi lista el modelo " : "Sumar a mi lista el modelo ") + b.dataset.suma); if (b.classList.contains("btn")) b.textContent = on ? "Quitar de mi lista" : "Sumar a mi lista"; });
alCambiar.push(pintaLista, marca); pintaLista();
const tarjeta = m => `<article class="prod"><div class="foto"><img src="${m.f}" alt="${m.l}, modelo ${m.id}" loading="lazy" decoding="async" width="800" height="600"></div><h3>${esc(titulo(m))}</h3><p class="ficha">${m.l}</p><p class="precio num">${precioTxt(m)}</p><a class="abre" href="${enlace(m.id)}" aria-label="Ver el modelo ${m.id}"></a><button class="suma" type="button" data-suma="${m.id}"></button></article>`;
document.addEventListener("click", ev => {
  const t = ev.target;
  if (t.tagName === "DIALOG") { t.close(); return; }
  const b = t.closest("[data-suma], [data-quita], .ver-lista, [data-cierra]"); if (!b) return;
  if (b.dataset.suma) alterna(b.dataset.suma);
  else if (b.dataset.quita) alterna(b.dataset.quita);
  else if (b.dataset.cierra !== undefined) b.closest("dialog").close();
  else dlgLista.showModal();
});
document.getElementById("lista-wa").addEventListener("click", () => { if (typeof Back !== "undefined") Back.creaCotizacion({ modelos: LISTA }).catch(() => {}); });
