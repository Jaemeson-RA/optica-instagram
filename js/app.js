/* Aplicación sin dependencias. Todo lo que marca el usuario se guarda en este navegador (localStorage). */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PREF = "optica.";
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(PREF + k)); return v ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem(PREF + k, JSON.stringify(v)); }
  };

  let ajustes = { ...CONFIG, ...store.get("ajustes", {}) };
  const tag = () => ajustes.comuna.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  const valor = k => (k === "tag" ? tag() : ajustes[k]);
  /* fill: texto plano · fillH: HTML de data.js con los datos del usuario escapados */
  const fill = t => t.replace(/\{(\w+)\}/g, (m, k) => valor(k) ?? m);
  const fillH = t => t.replace(/\{(\w+)\}/g, (m, k) => (valor(k) === undefined ? m : esc(valor(k))));

  /* Fechas locales, sin zonas horarias */
  const pd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const mas = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const lunes = d => mas(d, -((d.getDay() + 6) % 7));
  const HOY = fd(new Date());
  const largo = s => pd(s).toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
  const corto = s => pd(s).toLocaleDateString("es-CL", { weekday: "short", day: "numeric", month: "short" });
  const clp = n => "$" + Math.round(n).toLocaleString("es-CL");

  const VISTAS = [
    ["inicio", "Inicio", "house"], ["guia", "Crear la cuenta", "book-open-check"], ["crear", "Crear posts", "pen-line"],
    ["plantillas", "Plantillas", "layout-template"], ["fotos", "Fotos", "camera"], ["calendario", "Calendario", "calendar-days"], ["gestion", "Gestión", "messages-square"], ["publicidad", "Publicidad", "megaphone"], ["canales", "Otros canales", "share-2"],
    ["competencia", "Mercado", "store"], ["competidores", "Competidores", "binoculars"], ["metricas", "Métricas", "chart-line"], ["ajustes", "Ajustes", "settings"]
  ];

  /* ---------- Datos derivados ---------- */
  function posts() {
    const ini = lunes(pd(ajustes.inicio));
    const base = DATA.posts.map((p, n) => ({ id: "b" + n, fecha: fd(mas(ini, (p.s - 1) * 7 + p.d)), f: p.f, p: p.p, t: fill(p.t), i: fill(p.i), c: fill(p.c), h: fill(DATA.hashtags[p.h] || "") }));
    return [...base, ...store.get("propios", [])].sort((a, b) => a.fecha.localeCompare(b.fecha));
  }
  const estados = () => store.get("estados", {});
  const estadoDe = id => estados()[id] || DATA.estados[0];
  const checks = () => store.get("checks", {});
  const pasosGuia = () => DATA.guia.flatMap((f, a) => f.pasos.map((_, b) => `g-${a}-${b}`));

  /* ---------- Piezas ---------- */
  const ic = n => `<i class="ic ic-${n}"></i>`;
  const pastilla = p => `<span class="pastilla" style="background:${DATA.pilares[p].color}">${esc(DATA.pilares[p].nombre)}</span>`;
  const casilla = (clave, texto) => { const on = !!checks()[clave]; return `<label class="${on ? "hecho" : ""}"><input type="checkbox" data-check="${clave}" ${on ? "checked" : ""}><span>${texto}</span></label>`; };
  const secciones = lista => lista.map(s => `<section class="carta"><h2>${esc(s.t)}</h2>${fillH(s.html)}</section>`).join("");

  function aviso(t) { const a = $("#aviso"); a.textContent = t; a.classList.add("ver"); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove("ver"), 1800); }
  function copiar(t) { navigator.clipboard.writeText(t).then(() => aviso("Copiado"), () => aviso("No se pudo copiar")); }
  function descargar(nombre, contenido, tipo) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([contenido], { type: tipo })); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------- Vistas ---------- */
  const V = {};

  V.inicio = () => {
    const ids = pasosGuia(), ch = checks(), hechos = ids.filter(k => ch[k]).length;
    const todos = posts(), prox = todos.filter(p => p.fecha >= HOY && estadoDe(p.id) !== "Publicado").slice(0, 4);
    const fechas = DATA.fechas.filter(f => f[0] >= HOY).slice(0, 4);
    const publicados = todos.filter(p => estadoDe(p.id) === "Publicado").length;
    return `<h1>${esc(ajustes.nombre)} en Instagram</h1>
    <p class="entrada">Todo lo necesario para abrir la cuenta, publicar con orden y convertir seguidores de ${esc(ajustes.comuna)} en clientes. Parte por la guía y sigue el calendario semana a semana.</p>
    <div class="rejilla">
      <div class="carta"><h3>1. Crear la cuenta</h3><p class="cifra">${hechos} / ${ids.length}</p><p class="gris">pasos listos</p><div class="barra"><i style="width:${hechos / ids.length * 100}%"></i></div><p style="margin-top:14px"><a class="btn primario" href="#guia">${hechos ? "Continuar" : "Empezar"}</a></p></div>
      <div class="carta"><h3>2. Publicar</h3><p class="cifra">${publicados} / ${todos.length}</p><p class="gris">publicaciones hechas del plan</p><div class="barra"><i style="width:${todos.length ? publicados / todos.length * 100 : 0}%"></i></div><p style="margin-top:14px"><a class="btn" href="#calendario">Ver calendario</a> <a class="btn" href="#crear">Pautas</a> <a class="btn" href="#plantillas">Plantillas</a> <a class="btn" href="#fotos">Fotos</a></p></div>
      <div class="carta"><h3>3. Vender</h3><p>Responde rápido, mide cada mes y refuerza con publicidad lo que ya funciona.</p><p><a class="btn" href="#gestion">Gestión</a> <a class="btn" href="#publicidad">Publicidad</a> <a class="btn" href="#metricas">Métricas</a></p></div>
      <div class="carta"><h3>4. Más allá de Instagram</h3><p>Deja listos Google y WhatsApp, y mira qué hacen bien y mal las otras ópticas.</p><p><a class="btn" href="#canales">Otros canales</a> <a class="btn" href="#competencia">Mercado</a> <a class="btn" href="#competidores">Competidores</a></p></div>
    </div>
    <div class="rejilla" style="margin-top:16px">
      <div class="carta"><h2>Próximas publicaciones</h2>${prox.length ? prox.map(p => `<div class="item-lista"><span class="gris">${esc(corto(p.fecha))}</span><button class="titulo" data-post="${p.id}">${esc(p.t)}</button><span class="gris">${esc(p.f)}</span></div>`).join("") : `<p class="gris">No quedan publicaciones pendientes. Agrega nuevas en el calendario.</p>`}</div>
      <div class="carta"><h2>Fechas clave</h2>${fechas.map(f => `<div class="item-lista" style="grid-template-columns:92px 1fr"><span class="gris">${esc(corto(f[0]))}</span><span>${esc(f[1])}</span></div>`).join("")}</div>
    </div>
    <div class="carta"><h2>De qué hablamos</h2><p class="gris">Cinco temas y cuánto pesa cada uno en el mes. Si solo publicas ofertas, la gente deja de mirar.</p>
      <div class="desliza"><table class="tabla"><tr><th>Tema</th><th>Peso</th><th>Ejemplos</th></tr>
      <tr><td>${pastilla("educa")}</td><td>30 %</td><td>Señales de que necesitas examen, cuidado de los lentes, mitos</td></tr>
      <tr><td>${pastilla("producto")}</td><td>30 %</td><td>Marcos nuevos, qué marco le queda a tu cara, lentes de sol</td></tr>
      <tr><td>${pastilla("confianza")}</td><td>20 %</td><td>El equipo, el taller, opiniones de clientes</td></tr>
      <tr><td>${pastilla("local")}</td><td>10 %</td><td>Cómo llegar, vecinos de ${esc(ajustes.comuna)}, vida de barrio</td></tr>
      <tr><td>${pastilla("promo")}</td><td>10 %</td><td>Promociones con fecha, convenios, medios de pago</td></tr></table></div></div>`;
  };

  V.guia = () => {
    const ids = pasosGuia(), ch = checks(), hechos = ids.filter(k => ch[k]).length;
    return `<h1>Crear la cuenta de Instagram</h1>
    <p class="entrada">Sigue los pasos en orden y marca cada uno al terminar. Con todo a mano toma cerca de dos horas.</p>
    <div class="carta"><div class="fila separa"><b>${hechos} de ${ids.length} pasos listos</b><button class="btn chico" data-act="imprimir">Imprimir</button></div><div class="barra" style="margin-top:10px"><i style="width:${hechos / ids.length * 100}%"></i></div></div>
    ${DATA.guia.map((f, a) => `<section class="carta"><h2>${esc(f.fase)}</h2>${f.pasos.map((p, b) => { const k = `g-${a}-${b}`; return `<details class="paso ${ch[k] ? "hecho" : ""}"><summary><input type="checkbox" data-check="${k}" ${ch[k] ? "checked" : ""} aria-label="Paso listo"><span>${esc(p.t)}</span></summary><div class="cuerpo">${fillH(p.d)}</div></details>`; }).join("")}</section>`).join("")}`;
  };

  V.crear = () => `<h1>Crear posts</h1>
    <p class="entrada">Pautas para que cada publicación se vea profesional y se entienda en dos segundos. Vuelve a esta página cada vez que prepares la semana.</p>
    ${secciones(DATA.crear)}
    <section class="carta"><div class="fila separa"><h2>Antes de publicar</h2><button class="btn chico" data-act="reiniciar" data-pref="c-">Desmarcar todo</button></div><div class="lista-check">${DATA.checklistPost.map((t, n) => casilla("c-" + n, esc(t))).join("")}</div></section>`;

  /* ---------- Plantillas de posts e historias (js/plantillas.js) ---------- */
  const pl = { estilo: 1, formato: "post", modelo: "oferta", ...store.get("plantilla", {}), val: {}, fotos: {} };
  if (!PL.MODELOS[pl.modelo]) pl.modelo = "oferta";
  const PL_FOTO = { modelo: "maqueta/fotos/prod-5.jpg", foto: "maqueta/fotos/cat-sol.jpg" }, plImg = {};
  const plGuardar = () => store.set("plantilla", { estilo: pl.estilo, formato: pl.formato, modelo: pl.modelo });
  const plDef = f => { const t = fill(f[2]); return f[3] ? t.replace(/ · /g, "\n") : t; };
  const plVal = m => { const o = {}; PL.MODELOS[m].campos.forEach(f => { o[f[0]] = pl.val[m] && pl.val[m][f[0]] != null ? pl.val[m][f[0]] : plDef(f); }); return o; };
  const plFoto = m => pl.fotos[m] || plImg[PL_FOTO[m]] || null;
  const plCargarImg = src => plImg[src] ? Promise.resolve() : new Promise(r => { const i = new Image(); i.onload = () => { plImg[src] = i; r(); }; i.onerror = r; i.src = src; });
  function plDibujar(soloGrande) {
    const cv = $("#pl-lienzo"); if (!cv) return;
    const o = m => ({ estilo: pl.estilo, formato: pl.formato, modelo: m, valores: plVal(m), foto: plFoto(m), marca: { nombre: ajustes.nombre, usuario: ajustes.usuario } });
    PL.dibujar(cv, o(pl.modelo));
    if (!soloGrande) document.querySelectorAll("canvas[data-mini]").forEach(c => PL.dibujar(c, { ...o(c.dataset.mini), ancho: 324 }));
  }
  function plListo() { plDibujar(); Promise.all([PL.cargar(pl.estilo), ...Object.values(PL_FOTO).map(plCargarImg)]).then(() => plDibujar()); }

  V.plantillas = () => {
    const E = PL.ESTILOS[pl.estilo], M = PL.MODELOS[pl.modelo], v = plVal(pl.modelo);
    const op = (act, n, txt, on) => `<button class="btn chico ${on ? "primario" : ""}" data-act="${act}" data-n="${n}" aria-pressed="${on}">${txt}</button>`;
    return `<h1>Plantillas de posts e historias</h1>
    <p class="entrada">Ocho diseños listos, con los colores y tipografías de los cuatro estilos de la <a href="maqueta/">maqueta web</a>. Elige uno, cambia el texto, sube tu foto y descarga la imagen lista para publicar.</p>
    <div class="pl">
      <section class="carta">
        <h2>1. Estilo y formato</h2>
        <p class="fila">${Object.entries(PL.ESTILOS).map(([n, e]) => op("pl-estilo", n, `<i class="pl-color" style="background:${e.oscuro}"></i><i class="pl-color" style="background:${e.acento}"></i>${n}. ${e.n}`, +n === +pl.estilo)).join("")}</p>
        <p class="fila">${op("pl-formato", "post", "Post · 4:5", pl.formato !== "historia")}${op("pl-formato", "historia", "Historia · 9:16", pl.formato === "historia")}</p>
        <h2>2. Diseño</h2>
        <div class="campos"><label class="ancho">Plantilla<select id="pl-modelo">${Object.entries(PL.MODELOS).map(([k, m]) => `<option value="${k}" ${k === pl.modelo ? "selected" : ""}>${esc(m.n)}</option>`).join("")}</select></label></div>
        <p class="gris" style="margin-top:8px">${esc(M.uso)}</p>
        <h2>3. Texto${M.foto ? " y foto" : ""}</h2>
        <div class="campos">${M.campos.map(f => `<label class="ancho">${esc(f[1])}${f[3] ? `<textarea rows="3" data-pl-campo="${f[0]}">${esc(v[f[0]])}</textarea>` : `<input type="text" data-pl-campo="${f[0]}" value="${esc(v[f[0]])}">`}</label>`).join("")}</div>
        ${M.foto ? `<p class="fila" style="margin-top:12px"><label class="btn">${ic("upload")} Subir mi foto<input type="file" id="pl-foto" accept="image/*" hidden></label>${pl.fotos[pl.modelo] ? `<button class="btn" data-act="pl-sin-foto">Volver a la foto de ejemplo</button>` : ""}</p><p class="gris">La foto no sale de tu equipo: solo se usa aquí para armar la imagen.</p>` : ""}
        <p class="fila" style="margin-top:14px"><button class="btn primario" data-act="pl-bajar">${ic("download")} Descargar imagen</button><button class="btn" data-act="pl-textos">Volver a los textos de ejemplo</button></p>
      </section>
      <section class="carta pl-vista"><canvas id="pl-lienzo" role="img" aria-label="Vista previa: ${esc(M.n)}, estilo ${esc(E.n)}"></canvas><p class="gris">${pl.formato === "historia" ? "Historia · 1080 × 1920 px" : "Post · 1080 × 1350 px"} · PNG</p></section>
    </div>
    <section class="carta"><h2>Los ocho diseños en estilo ${esc(E.n)}</h2><p class="gris">Toca uno para editarlo.</p>
      <div class="pl-galeria">${Object.entries(PL.MODELOS).map(([k, m]) => `<button data-act="pl-modelo" data-n="${k}" class="${k === pl.modelo ? "activo" : ""}"><canvas data-mini="${k}"></canvas><span>${esc(m.n)}</span></button>`).join("")}</div></section>
    <div class="rejilla">
      <section class="carta"><h2>Colores y tipografías: ${esc(E.n)}</h2><p class="gris">Para usar los mismos en Canva, en las historias o en la gráfica del local.</p>
        <div class="pl-paleta">${[["Fondo claro", E.claro], ["Fondo alterno", E.medio], ["Oscuro", E.oscuro], ["Acento", E.acento]].map(c => `<div><i style="background:${c[1]}"></i><b>${c[0]}</b><code>${c[1]}</code></div>`).join("")}</div>
        <p style="margin-top:12px"><b>Títulos:</b> ${esc(E.fam[0])}<br><b>Textos:</b> ${esc(E.fam[1])}</p><p class="gris">Son tipografías gratuitas de Google Fonts y están en Canva con el mismo nombre.</p></section>
      <section class="carta"><h2>Cómo usarlas</h2><ol>
        <li>Elijan <b>un solo estilo</b> y manténganlo: el perfil se reconoce cuando todo se ve de la misma familia.</li>
        <li>Combinen: de cada tres publicaciones, que al menos dos sean <b>fotos reales</b> del local, los marcos o el equipo. Las plantillas son el apoyo, no el perfil entero.</li>
        <li><b>Poco texto:</b> un titular que se lea en dos segundos. El detalle va en el texto de la publicación.</li>
        <li>Descarguen la imagen, pásenla al celular y súbanla a Instagram. El texto y los hashtags están en el <a href="#calendario">Calendario</a>.</li>
        <li>En <b>historias</b>, el diseño deja libre arriba y abajo para los botones de Instagram.</li></ol>
        <p class="gris">El nombre y el usuario que aparecen al pie salen de <a href="#ajustes">Ajustes</a>.</p></section>
    </div>`;
  };

  let canal = store.get("canal", "google");
  V.canales = () => {
    const ch = checks();
    const c = DATA.canales.find(x => x.id === canal) || DATA.canales[0];
    const claves = x => x.fases.flatMap((f, a) => f.pasos.map((_, b) => `cn-${x.id}-${a}-${b}`));
    const hechos = x => claves(x).filter(k => ch[k]).length;
    return `<h1>Otros canales</h1>
    <p class="entrada">Instagram no trabaja solo. Estas cuatro guías cubren la ficha de Google, WhatsApp Business, TikTok y LinkedIn: qué aporta cada uno, cómo crearlo paso a paso y textos listos para copiar.</p>
    <section class="carta"><h2>En qué orden</h2><div class="desliza"><table class="tabla"><tr><th></th><th>Canal</th><th>Cuándo</th><th>Para qué</th><th>Tiempo</th></tr>${DATA.canalesOrden.map(o => `<tr>${o.map((x, n) => `<td>${n === 1 ? "<b>" + esc(x) + "</b>" : esc(x)}</td>`).join("")}</tr>`).join("")}</table></div></section>
    <div class="canales-sel" role="tablist">${DATA.canales.map(x => `<button class="btn ${x.id === c.id ? "primario" : ""}" role="tab" aria-selected="${x.id === c.id}" data-act="canal" data-n="${x.id}">${ic(x.icono)} ${esc(x.nombre)} <small>${hechos(x)}/${claves(x).length}</small></button>`).join("")}</div>
    <section class="carta" id="canal-cab"><div class="fila separa"><h2>${esc(c.nombre)} <span class="pastilla canal-pri">${esc(c.prioridad)}</span></h2><span><button class="btn chico" data-act="imprimir">Imprimir</button> <button class="btn chico" data-act="reiniciar" data-pref="cn-${c.id}-">Desmarcar todo</button></span></div><p>${esc(c.resumen)}</p><div class="barra"><i style="width:${hechos(c) / claves(c).length * 100}%"></i></div></section>
    ${c.fases.map((f, a) => `<section class="carta"><h2>${esc(f.fase)}</h2>${f.pasos.map((p, b) => { const k = `cn-${c.id}-${a}-${b}`; return `<details class="paso ${ch[k] ? "hecho" : ""}"><summary><input type="checkbox" data-check="${k}" ${ch[k] ? "checked" : ""} aria-label="Paso listo"><span>${esc(p.t)}</span></summary><div class="cuerpo">${fillH(p.d)}</div></details>`; }).join("")}</section>`).join("")}
    <p class="gris">Ayuda oficial: ${c.fuentes.map(f => `<a href="${f[1]}" target="_blank" rel="noopener">${esc(f[0])}</a>`).join(" · ")}. Los menús de estas aplicaciones cambian seguido: si un nombre no coincide, busca el más parecido.</p>`;
  };

  V.competidores = () => {
    const K = DATA.competidores, riv = store.get("rivales", []);
    const li = l => `<ul>${l.map(x => `<li>${fillH(x)}</li>`).join("")}</ul>`;
    const ficha = c => `<section class="carta comp" id="comp-${c.id}">
      <div class="fila separa"><h3>${esc(c.nombre)}</h3><span class="gris">${esc(c.tipo)}</span></div>
      <p class="comp-datos">${c.datos.map(d => `<span><b>${esc(d[0])}:</b> ${esc(d[1])}</span>`).join("")}</p>
      <div class="comp-dos"><div class="comp-bien"><h4>${ic("thumbs-up")} Lo que hacen bien</h4>${li(c.bien)}</div><div class="comp-mal"><h4>${ic("thumbs-down")} Lo que hacen mal</h4>${li(c.mal)}</div></div>
      <p class="comp-leccion"><b>Qué copiar:</b> ${fillH(c.copiar)}</p>
      <p class="comp-leccion"><b>Cómo ganarles:</b> ${fillH(c.ganar)}</p>
      <p class="gris">Fuentes: ${c.fuentes.map(f => `<a href="${f[1]}" target="_blank" rel="noopener">${esc(f[0])}</a>`).join(" · ")}</p></section>`;
    const campo = f => f[2] === "area" ? `<label class="ancho">${esc(f[1])}<textarea name="${f[0]}" rows="2" placeholder="${esc(f[3] || "")}"></textarea></label>` : `<label>${esc(f[1])}<input type="text" name="${f[0]}" placeholder="${esc(f[3] || "")}" ${f[0] === "nombre" ? "required" : ""}></label>`;
    return `<h1>Competidores: qué hacen bien y qué hacen mal</h1>
    <p class="entrada">${fillH(K.entrada)}</p>
    <section class="carta"><h2>En una mirada</h2><div class="desliza"><table class="tabla"><tr><th>Competidor</th><th>Precio de entrada</th><th>Su mayor fuerza</th><th>Su punto débil</th></tr>
      ${K.grupos.map(g => `<tr><th colspan="4">${esc(g.nombre)}</th></tr>` + K.lista.filter(c => c.grupo === g.id).map(c => `<tr><td><button class="titulo" data-act="ir" data-n="comp-${c.id}"><b>${esc(c.nombre)}</b></button></td><td>${esc(c.entrada)}</td><td>${esc(c.fuerza)}</td><td>${esc(c.debil)}</td></tr>`).join("")).join("")}</table></div>
      <p class="gris">${esc(K.aviso)}</p></section>
    ${K.grupos.map(g => `<h2 class="comp-grupo">${esc(g.nombre)}</h2><p class="gris comp-sub">${fillH(g.sub)}</p>${K.lista.filter(c => c.grupo === g.id).map(ficha).join("")}`).join("")}
    <h2 class="comp-grupo">Lo que se repite</h2>
    <div class="rejilla"><div class="carta comp-bien"><h3>${ic("thumbs-up")} Para copiar</h3>${li(K.patrones.bien)}</div><div class="carta comp-mal"><h3>${ic("thumbs-down")} Para no repetir</h3>${li(K.patrones.mal)}</div></div>
    <h2 class="comp-grupo" id="comp-barrio">Tus competidores del barrio</h2>
    <p class="gris comp-sub">Lo anterior es el panorama nacional. Las ópticas que de verdad te quitan clientes están a pocas cuadras: anótalas aquí.</p>
    <section class="carta"><h3>Cómo revisar una óptica vecina en 20 minutos</h3><div class="lista-check">${K.revision.map((t, n) => casilla("cp-" + n, fillH(t))).join("")}</div></section>
    <section class="carta"><h3>Agregar una óptica</h3><form id="f-rival"><div class="campos">${K.campos.map(campo).join("")}</div><p style="margin-top:12px"><button class="btn primario">${ic("plus")} Guardar</button></p></form></section>
    ${riv.length ? `<div class="fila separa"><h3>${riv.length} ${riv.length === 1 ? "óptica anotada" : "ópticas anotadas"}</h3><button class="btn chico" data-act="rivales-csv">${ic("download")} Descargar en Excel</button></div>
      ${riv.map(r => `<section class="carta comp"><div class="fila separa"><h3>${esc(r.nombre)}</h3><button class="btn chico" data-borrar-rival="${r.id}">Borrar</button></div>
        <p class="comp-datos">${K.campos.filter(f => f[2] !== "area" && f[0] !== "nombre" && r[f[0]]).map(f => `<span><b>${esc(f[1])}:</b> ${esc(r[f[0]])}</span>`).join("")}</p>
        <div class="comp-dos"><div class="comp-bien"><h4>${ic("thumbs-up")} Lo que hace bien</h4><p>${esc(r.bien || "Sin anotar")}</p></div><div class="comp-mal"><h4>${ic("thumbs-down")} Lo que hace mal</h4><p>${esc(r.mal || "Sin anotar")}</p></div></div>
        ${r.idea ? `<p class="comp-leccion"><b>Qué haremos distinto:</b> ${esc(r.idea)}</p>` : ""}</section>`).join("")}` : `<p class="gris">Aún no hay ópticas anotadas. Con cinco ya tienes un buen mapa del barrio.</p>`}`;
  };

  V.fotos = () => `<h1>Fotos y videos en el local</h1>
    <p class="entrada">Cómo sacar con el celular fotos de marcos, clientes y del local que se vean profesionales. Una hora al mes alcanza para tener material de todo el mes.</p>
    <section class="carta"><div class="fila separa"><h2>Antes de disparar</h2><button class="btn chico" data-act="reiniciar" data-pref="f-">Desmarcar todo</button></div><div class="lista-check">${DATA.checklistFoto.map((t, n) => casilla("f-" + n, esc(t))).join("")}</div></section>
    ${secciones(DATA.fotos)}
    <section class="carta"><div class="fila separa"><h2>Autorización para publicar fotos de personas</h2><button class="btn chico primario" data-act="copiar-aut">${ic("copy")} Copiar texto</button></div>
      <p>La imagen de una persona es un dato personal: para publicarla con fines comerciales se necesita su consentimiento, y el de la madre, el padre o quien tenga el cuidado cuando es menor de edad. Lo más simple es una hoja firmada que se guarda en el local. Para una historia del momento, al menos un «sí» por escrito en WhatsApp.</p>
      <pre>${esc(fill(DATA.autorizacion))}</pre>
      <p class="gris">Es un modelo de referencia, no asesoría legal. Pide a tu abogado o contador que lo revise según la ley chilena de protección de datos personales.</p></section>`;

  let cal = null;
  V.calendario = () => {
    const todos = posts();
    if (!cal) { const ref = pd(HOY < ajustes.inicio ? ajustes.inicio : HOY); cal = { y: ref.getFullYear(), m: ref.getMonth(), vista: innerWidth < 700 ? "lista" : "mes", filtro: "" }; }
    const primero = new Date(cal.y, cal.m, 1), titulo = primero.toLocaleDateString("es-CL", { month: "long", year: "numeric" });
    const mesK = fd(primero).slice(0, 7), est = estados();
    const ver = todos.filter(p => !cal.filtro || p.p === cal.filtro);
    const chip = p => `<button class="chip ${est[p.id] === "Publicado" ? "publicado" : ""}" style="--c:${DATA.pilares[p.p].color}" data-post="${p.id}" title="${esc(p.t)}"><b>${esc(p.f)}</b>${esc(p.t)}</button>`;
    let cuerpo;
    if (cal.vista === "mes") {
      let d = lunes(primero), celdas = "";
      do {
        for (let n = 0; n < 7; n++, d = mas(d, 1)) {
          const k = fd(d);
          celdas += `<div class="dia ${d.getMonth() !== cal.m ? "fuera" : ""} ${k === HOY ? "hoy" : ""}"><span class="num">${d.getDate()}</span>${DATA.fechas.filter(f => f[0] === k).map(f => `<span class="clave">${esc(f[1])}</span>`).join("")}${ver.filter(p => p.fecha === k).map(chip).join("")}</div>`;
        }
      } while (d.getMonth() === cal.m);
      cuerpo = `<div class="cal-cab">${["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map(x => `<span>${x}</span>`).join("")}</div><div class="cal">${celdas}</div>`;
    }
    const delMes = ver.filter(p => p.fecha.startsWith(mesK)), clavesMes = DATA.fechas.filter(f => f[0].startsWith(mesK));
    const lista = `<div class="carta" style="margin-top:16px"><h2>${cal.vista === "mes" ? "Detalle del mes" : "Publicaciones"}</h2>
      ${clavesMes.length ? `<p class="gris"><b>Fechas clave:</b> ${clavesMes.map(f => `${pd(f[0]).getDate()} · ${esc(f[1])}`).join(" &nbsp;|&nbsp; ")}</p>` : ""}
      ${delMes.length ? delMes.map(p => `<div class="item-lista"><span class="gris">${esc(corto(p.fecha))}</span><div><button class="titulo" data-post="${p.id}">${esc(p.t)}</button><div class="fila" style="margin-top:4px">${pastilla(p.p)}<span class="gris">${esc(p.f)}</span></div></div>
        <select data-estado="${p.id}" aria-label="Estado">${DATA.estados.map(e => `<option ${estadoDe(p.id) === e ? "selected" : ""}>${e}</option>`).join("")}</select></div>`).join("") : `<p class="gris">Sin publicaciones este mes. Usa "Agregar" para crear una.</p>`}</div>`;
    return `<h1>Calendario de publicaciones</h1>
    <p class="entrada">Plan de 12 semanas: martes, jueves y sábado. Toca una publicación para ver la idea, copiar el texto y cambiar su estado.</p>
    <div class="fila separa"><div class="fila"><button class="btn chico" data-act="mes" data-n="-1" aria-label="Mes anterior">${ic("chevron-left")}</button><h2 class="mayus" style="margin:0;min-width:170px;text-align:center">${esc(titulo)}</h2><button class="btn chico" data-act="mes" data-n="1" aria-label="Mes siguiente">${ic("chevron-right")}</button></div>
      <div class="fila"><button class="btn chico" data-act="vista">${cal.vista === "mes" ? "Ver lista" : "Ver mes"}</button><button class="btn chico primario" data-act="nuevo">${ic("plus")} Agregar</button><button class="btn chico" data-act="csv">${ic("download")} Excel (CSV)</button><button class="btn chico" data-act="ics">${ic("download")} Calendario (.ics)</button></div></div>
    <div class="leyenda" style="margin-top:12px"><button data-filtro="" class="${cal.filtro ? "" : "activo"}">Todos</button>${Object.entries(DATA.pilares).map(([k, p]) => `<button data-filtro="${k}" class="${cal.filtro === k ? "activo" : ""}" style="--c:${p.color}"><i></i>${esc(p.nombre)}</button>`).join("")}</div>
    ${cal.vista === "mes" ? cuerpo : ""}${lista}
    <div class="carta"><h2>Historias: rutina de la semana</h2><p class="gris">Las historias no se planifican una por una. Sigue esta pauta fija y adapta según lo que pase en el local.</p><div class="desliza"><table class="tabla">${DATA.historias.map(h => `<tr><th style="width:110px">${h[0]}</th><td>${esc(h[1])}</td></tr>`).join("")}</table></div></div>`;
  };

  V.gestion = () => `<h1>Gestión del día a día</h1>
    <p class="entrada">Rutinas cortas, respuestas listas para copiar y las reglas del rubro. La meta: que ningún mensaje quede más de un día hábil sin respuesta.</p>
    <div class="rejilla">${Object.entries(DATA.rutina).map(([k, r]) => `<section class="carta"><div class="fila separa"><h3>${esc(r.titulo)}</h3><button class="btn chico" data-act="reiniciar" data-pref="r-${k}-">Reiniciar</button></div><div class="lista-check">${r.items.map((t, n) => casilla(`r-${k}-${n}`, esc(t))).join("")}</div></section>`).join("")}</div>
    <section class="carta" style="margin-top:16px"><h2>Respuestas rápidas</h2><p class="gris">Cópialas en WhatsApp Business (Herramientas → Respuestas rápidas) y en Instagram (Respuestas guardadas). Cambia lo que está entre [corchetes].</p>
      ${DATA.respuestas.map((r, n) => `<details class="paso"><summary><span>${esc(r.t)}</span></summary><div class="cuerpo"><div class="texto-post">${esc(fill(r.x))}</div><button class="btn chico" data-copiar-resp="${n}">${ic("copy")} Copiar</button></div></details>`).join("")}</section>
    <section class="carta"><h2>Hashtags por tema</h2><p class="gris">De 3 a 5 por publicación. Toca un grupo para copiarlo.</p><div class="desliza"><table class="tabla">${Object.entries(DATA.hashtags).map(([k, h]) => `<tr><th style="width:140px">${esc(DATA.hashtagsNombres[k])}</th><td>${esc(fill(h))}</td><td style="width:90px"><button class="btn chico" data-copiar-hash="${k}">${ic("copy")} Copiar</button></td></tr>`).join("")}</table></div></section>
    ${secciones(DATA.gestion)}`;

  let gestor = store.get("gestor", "meta");
  const gestores = () => {
    const ch = checks();
    const c = DATA.gestores.find(x => x.id === gestor) || DATA.gestores[0];
    const claves = x => x.fases.flatMap((f, a) => f.pasos.map((_, b) => `bm-${x.id}-${a}-${b}`));
    const hechos = x => claves(x).filter(k => ch[k]).length;
    return `<h2 class="comp-grupo" id="gestores">Primero: la cuenta de administración</h2>
    <p class="gris comp-sub">Cada plataforma tiene una «carpeta» del negocio donde quedan sus cuentas y los permisos de cada persona. Se crea una sola vez, a nombre de la óptica, antes de pagar el primer anuncio.</p>
    <section class="carta"><div class="desliza"><table class="tabla"><tr><th>Plataforma</th><th>Cómo se llama</th><th>¿Hace falta?</th><th>Dónde se crea</th><th>Tiempo</th></tr>${DATA.gestoresOrden.map(o => `<tr>${o.map((x, n) => `<td>${n === 0 ? "<b>" + esc(x) + "</b>" : n === 3 ? "<code>" + esc(x) + "</code>" : esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>
      <p class="nota"><b>La regla de oro:</b> las cuentas las crea la óptica y quedan a su nombre. Los empleados y las agencias reciben un permiso; nunca la clave, y nunca son los dueños.</p></section>
    <div class="canales-sel" role="tablist">${DATA.gestores.map(x => `<button class="btn ${x.id === c.id ? "primario" : ""}" role="tab" aria-selected="${x.id === c.id}" data-act="gestor" data-n="${x.id}">${ic(x.icono)} ${esc(x.nombre)} <small>${hechos(x)}/${claves(x).length}</small></button>`).join("")}</div>
    <section class="carta" id="gestor-cab"><div class="fila separa"><h2>${esc(c.nombre)} <span class="pastilla canal-pri">${esc(c.prioridad)}</span></h2><span><button class="btn chico" data-act="reiniciar" data-pref="bm-${c.id}-">Desmarcar todo</button></span></div><p>${esc(c.resumen)}</p><div class="barra"><i style="width:${hechos(c) / claves(c).length * 100}%"></i></div></section>
    ${c.fases.map((f, a) => `<section class="carta"><h2>${esc(f.fase)}</h2>${f.pasos.map((p, b) => { const k = `bm-${c.id}-${a}-${b}`; return `<details class="paso ${ch[k] ? "hecho" : ""}"><summary><input type="checkbox" data-check="${k}" ${ch[k] ? "checked" : ""} aria-label="Paso listo"><span>${esc(p.t)}</span></summary><div class="cuerpo">${fillH(p.d)}</div></details>`; }).join("")}</section>`).join("")}
    <p class="gris">Ayuda oficial: ${c.fuentes.map(f => `<a href="${f[1]}" target="_blank" rel="noopener">${esc(f[0])}</a>`).join(" · ")}. Los menús cambian seguido: si un nombre no coincide, busca el más parecido.</p>`;
  };

  V.publicidad = () => `<h1>Publicidad</h1>
    <p class="entrada">Cómo dejar lista la publicidad: primero la cuenta de administración de cada plataforma (Meta, TikTok, LinkedIn) y después, para Instagram y Facebook, los documentos, la primera campaña y cuánta plata reservar cada mes.</p>
    <p class="fila"><button class="btn chico" data-act="ir" data-n="gestores">Cuentas de administración</button> <button class="btn chico" data-act="ir" data-n="meta-ads">Meta Ads paso a paso</button> <button class="btn chico" data-act="ir" data-n="ad-calc">Calculadora</button></p>
    ${gestores()}
    <h2 class="comp-grupo" id="meta-ads">Publicidad en Meta Ads (Instagram y Facebook)</h2>
    <p class="gris comp-sub">Documentos, pagos, IVA, primera campaña y presupuesto mensual.</p>
    ${secciones(DATA.ads.antes)}
    <section class="carta" id="ad-calc"><h2>Calculadora de presupuesto mensual</h2>
      <div class="fila" style="margin-bottom:12px">${DATA.ads.planes.map((p, n) => `<button class="btn chico" data-plan="${n}">${esc(p.nombre)}</button>`).join("")}</div>
      <div class="campos"><label>Presupuesto diario (CLP)<input type="number" id="ad-dia" min="1000" step="500" value="${DATA.ads.planes[1].dia}"></label>
      <label>Días activos al mes<input type="number" id="ad-dias" min="1" max="31" value="30"></label>
      <label>Costo por conversación estimado (CLP)<input type="number" id="ad-cpc" min="100" step="50" value="${DATA.ads.costoConversacion}"></label>
      <label>De cada 10 conversaciones, ¿cuántas compran?<input type="number" id="ad-cierre" min="0" max="10" step="1" value="1"></label></div>
      <div class="rejilla" style="margin-top:16px" id="ad-res"></div>
      <p class="gris" style="margin-top:12px">${fillH(DATA.ads.notaCalculadora)}</p></section>
    ${secciones(DATA.ads.despues)}`;

  function calcAds() {
    const dia = +$("#ad-dia").value || 0, dias = +$("#ad-dias").value || 0, cpc = +$("#ad-cpc").value || 1, cierre = Math.min(10, +$("#ad-cierre").value || 0);
    const neto = dia * dias, iva = neto * 0.19, conv = neto / cpc, ventas = conv * cierre / 10;
    $("#ad-res").innerHTML = [["Inversión en anuncios", clp(neto), "al mes"], ["IVA (19 %)", clp(iva), "se suma al cobro"], ["Total a pagar", clp(neto + iva), "cargo en la tarjeta"], ["Conversaciones", "≈ " + Math.round(conv), "estimadas al mes"], ["Ventas", "≈ " + Math.round(ventas), ventas ? `${clp((neto + iva) / ventas)} por venta` : "estimadas"]]
      .map(x => `<div class="carta"><p class="gris">${x[0]}</p><p class="cifra">${x[1]}</p><p class="gris">${x[2]}</p></div>`).join("");
  }

  V.competencia = () => `<h1>Estudio de mercado y competencia</h1>
    <p class="entrada">${fillH(DATA.mercado.entrada)}</p>
    <nav class="carta indice" aria-label="Contenido"><h2>Contenido</h2><ol>${DATA.mercado.secciones.map((x, i) => `<li><a href="#competencia" onclick="document.querySelectorAll('#vista section.carta')[${i}].scrollIntoView({behavior:'smooth'});return false">${esc(x.t)}</a></li>`).join("")}</ol></nav>
    ${secciones(DATA.mercado.secciones)}`;

  V.metricas = () => {
    const filas = store.get("kpis", []).sort((a, b) => a.mes.localeCompare(b.mes));
    return `<h1>Métricas</h1>
    <p class="entrada">Una vez al mes, cinco minutos. Lo que importa no son los me gusta sino cuántas conversaciones y ventas llegan desde Instagram.</p>
    <form class="carta" id="f-kpi"><h2>Anotar un mes</h2><div class="campos"><label>Mes<input type="month" name="mes" required value="${HOY.slice(0, 7)}"></label>
      ${DATA.kpis.map(k => `<label>${esc(k[1])}<input type="number" name="${k[0]}" min="0" placeholder="${esc(k[2])}"></label>`).join("")}</div>
      <p style="margin-top:14px"><button class="btn primario">Guardar mes</button></p></form>
    <div class="carta"><h2>Historial</h2>${filas.length ? `<div class="desliza"><table class="tabla"><tr><th>Mes</th>${DATA.kpis.map(k => `<th>${esc(k[1])}</th>`).join("")}<th></th></tr>
      ${filas.map((f, n) => `<tr><td><b>${esc(f.mes)}</b></td>${DATA.kpis.map(k => { const v = f[k[0]], a = n ? filas[n - 1][k[0]] : null; const dif = v != null && a ? Math.round((v - a) / a * 100) : null; return `<td>${v ?? "–"}${dif !== null ? ` <span class="gris" style="color:${dif >= 0 ? "var(--ok)" : "#b42318"}">${dif >= 0 ? "+" : ""}${dif} %</span>` : ""}</td>`; }).join("")}<td><button class="btn chico peligro" data-borrar-kpi="${esc(f.mes)}">Borrar</button></td></tr>`).join("")}</table></div>` : `<p class="gris">Todavía no hay meses anotados.</p>`}</div>
    <div class="carta"><h2>Metas razonables para los primeros 3 meses</h2><ul><li><b>Mes 1:</b> 200 a 300 seguidores del sector, perfil completo, 12 publicaciones.</li><li><b>Mes 2:</b> 10 o más conversaciones por semana desde Instagram.</li><li><b>Mes 3:</b> saber cuántas ventas vienen de redes. Pregunta siempre en el mesón: "¿Cómo nos conociste?".</li></ul></div>`;
  };

  V.ajustes = () => {
    const c = (k, n, tipo = "text") => `<label>${n}<input type="${tipo}" name="${k}" value="${esc(ajustes[k])}" required></label>`;
    return `<h1>Ajustes</h1>
    <p class="entrada">Escribe los datos reales de la óptica: se usan en la guía, los textos de las publicaciones, los hashtags y las respuestas rápidas.</p>
    <form class="carta" id="f-ajustes"><h2>Datos del negocio</h2><div class="campos">
      ${c("nombre", "Nombre de la óptica")}${c("usuario", "Usuario de Instagram (sin @)")}${c("comuna", "Comuna")}${c("ciudad", "Ciudad")}
      <div class="ancho">${c("direccion", "Dirección")}</div><div class="ancho">${c("horario", "Horario")}</div>${c("whatsapp", "WhatsApp")}${c("inicio", "Lunes de inicio del plan", "date")}</div>
      <p style="margin-top:14px" class="fila"><button class="btn primario">Guardar</button><button type="button" class="btn" data-act="restablecer">Volver a los datos de ejemplo</button></p></form>
    <div class="carta"><h2>Respaldo</h2><p>Lo que marcas (pasos, estados, métricas, publicaciones propias) se guarda <b>solo en este navegador</b>. Para pasarlo a otro computador o celular, descarga el respaldo y cárgalo allá.</p>
      <p class="fila"><button class="btn" data-act="respaldo">${ic("download")} Descargar respaldo</button><label class="btn">Cargar respaldo<input type="file" id="f-import" accept="application/json" hidden></label></p></div>`;
  };

  /* ---------- Diálogos ---------- */
  const dlg = $("#dlg"), dlgC = $("#dlg-cuerpo");
  const cerrarBtn = `<button class="cerrar" data-act="cerrar" aria-label="Cerrar">${ic("x")}</button>`;
  function verPost(id) {
    const p = posts().find(x => x.id === id); if (!p) return;
    dlgC.innerHTML = `${cerrarBtn}<p class="gris mayus">${esc(largo(p.fecha))}</p><h2>${esc(p.t)}</h2>
      <p class="fila">${pastilla(p.p)}<span class="gris">${esc(p.f)}</span></p>
      ${p.i ? `<h3>Qué grabar o diseñar</h3><p>${esc(p.i)}</p>` : ""}
      <h3>Texto de la publicación</h3><div class="texto-post" id="txt-post">${esc(p.c)}${p.h ? "\n\n" + esc(p.h) : ""}</div>
      <div class="fila separa"><div class="fila"><button class="btn primario" data-act="copiar-post">${ic("copy")} Copiar texto</button>${id[0] === "x" ? `<button class="btn peligro" data-borrar-post="${id}">Eliminar</button>` : ""}</div>
      <label class="fila gris">Estado <select data-estado="${id}" style="width:auto">${DATA.estados.map(e => `<option ${estadoDe(id) === e ? "selected" : ""}>${e}</option>`).join("")}</select></label></div>`;
    dlg.showModal();
  }
  function nuevoPost() {
    dlgC.innerHTML = `${cerrarBtn}<h2>Agregar publicación</h2><form id="f-post"><div class="campos">
      <label>Fecha<input type="date" name="fecha" required value="${HOY}"></label>
      <label>Formato<select name="f">${DATA.formatos.map(f => `<option>${f}</option>`).join("")}</select></label>
      <label>Tema<select name="p">${Object.entries(DATA.pilares).map(([k, p]) => `<option value="${k}">${esc(p.nombre)}</option>`).join("")}</select></label>
      <label class="ancho">Título<input type="text" name="t" required maxlength="90"></label>
      <label class="ancho">Qué grabar o diseñar<textarea name="i" rows="2"></textarea></label>
      <label class="ancho">Texto de la publicación<textarea name="c" rows="5"></textarea></label></div>
      <p style="margin-top:14px"><button class="btn primario">Guardar</button></p></form>`;
    dlg.showModal();
  }

  /* ---------- Exportar ---------- */
  function exportCSV() {
    const q = s => `"${String(s).replace(/"/g, '""')}"`;
    const filas = [["Fecha", "Formato", "Tema", "Título", "Qué grabar o diseñar", "Texto", "Hashtags", "Estado"], ...posts().map(p => [p.fecha, p.f, DATA.pilares[p.p].nombre, p.t, p.i || "", p.c || "", p.h || "", estadoDe(p.id)])];
    descargar("calendario-instagram.csv", "\ufeff" + filas.map(f => f.map(q).join(";")).join("\r\n"), "text/csv;charset=utf-8");
  }
  function exportICS() {
    const e = s => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
    const ev = posts().map(p => ["BEGIN:VEVENT", `UID:${p.id}-${p.fecha}@optica-instagram`, `DTSTAMP:${HOY.replace(/-/g, "")}T000000Z`, `DTSTART;VALUE=DATE:${p.fecha.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${fd(mas(pd(p.fecha), 1)).replace(/-/g, "")}`, `SUMMARY:${e("Instagram · " + p.f + ": " + p.t)}`, `DESCRIPTION:${e((p.i ? p.i + "\n\n" : "") + (p.c || ""))}`, "END:VEVENT"].join("\r\n"));
    descargar("calendario-instagram.ics", ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//optica-instagram//ES", ...ev, "END:VCALENDAR"].join("\r\n"), "text/calendar;charset=utf-8");
  }

  /* ---------- Tutorial de primera visita ---------- */
  const TUTO = [
    { t: "Bienvenida a tu plan de Instagram", html: () => `<p>Este sitio es el <b>cuaderno de trabajo</b> de la óptica para Instagram y sus otros canales: qué hacer, en qué orden, qué publicar cada semana, qué hace la competencia y cómo saber si funciona.</p>
      <p>En 3 minutos te mostramos <b>qué hay en cada sección y para qué sirve</b>. Primero te pediremos los datos de la óptica, porque con ellos se escriben solos los textos, los hashtags y las respuestas.</p>
      <p class="gris">Lo que escribas y marques se guarda solo en este navegador. Nada se envía a internet.</p>` },
    { t: "Los datos de la óptica", form: true, html: () => {
        const g = store.get("ajustes", {}), c = (k, n) => `<label>${n}<input type="text" name="${k}" value="${esc(g[k] || "")}" placeholder="${esc(CONFIG[k])}"></label>`;
        return `<p><b>Por qué:</b> el nombre, la comuna, la dirección, el horario y el WhatsApp aparecen en los 36 textos listos del calendario, en la guía y en las respuestas rápidas. Con los datos reales, todo queda listo para copiar y pegar.</p>
        <div class="campos">${c("nombre", "Nombre de la óptica")}${c("usuario", "Usuario de Instagram (sin @)")}${c("comuna", "Comuna")}${c("ciudad", "Ciudad")}
        <div class="ancho">${c("direccion", "Dirección")}</div><div class="ancho">${c("horario", "Horario")}</div>${c("whatsapp", "WhatsApp")}
        <label>Lunes en que parte el plan<input type="date" name="inicio" value="${esc(ajustes.inicio)}"></label></div>
        <p class="gris" style="margin-top:10px">¿Aún no tienes algún dato, como el nombre definitivo? Déjalo en blanco: se usa el ejemplo y lo cambias después en <b>Ajustes</b>. La fecha de inicio ordena el calendario: la semana 1 parte ese lunes.</p>`; } },
    { v: "inicio", t: "Inicio: qué toca hoy", html: () => `<p><b>Qué hay:</b> el avance de la puesta en marcha, las publicaciones de esta semana, las próximas fechas importantes y accesos a todas las secciones.</p>
      <p><b>Para qué:</b> es la página para abrir cada mañana. En un minuto sabes qué publicar hoy y qué falta, sin revisar todo lo demás.</p>` },
    { v: "guia", t: "Crear la cuenta: el paso a paso", html: () => `<p><b>Qué hay:</b> ${pasosGuia().length} pasos en ${DATA.guia.length} etapas para dejar el Instagram de empresa bien armado: cuenta profesional, biografía, botón de WhatsApp, destacadas y primeras publicaciones.</p>
      <p><b>Para qué:</b> una cuenta mal configurada pierde clientes aunque publique bien. Marca cada paso al terminarlo; el avance se ve en Inicio. <b>Empieza por aquí</b> y hazlo una sola vez.</p>` },
    { v: "crear", t: "Crear posts: cómo hacer una buena publicación", html: () => `<p><b>Qué hay:</b> las pautas de fotos, Reels, carruseles, textos e historias, lo que la norma chilena no permite decir y una lista de revisión antes de publicar.</p>
      <p><b>Para qué:</b> para que cualquier persona del equipo pueda publicar con la misma calidad. Léela completa una vez y vuelve a la lista de revisión cada vez que publiques.</p>` },
    { v: "plantillas", t: "Plantillas: imágenes listas en un minuto", html: () => `<p><b>Qué hay:</b> ${Object.keys(PL.MODELOS).length} diseños de publicaciones e historias (oferta, consejo, modelo nuevo, opinión de cliente, aviso…) en los cuatro estilos de la maqueta. Cambias el texto, subes tu foto y descargas la imagen.</p>
      <p><b>Para qué:</b> para que todo lo que se publica se vea de la misma marca, sin diseñador ni programas. La imagen sale en la medida exacta de Instagram.</p>` },
    { v: "fotos", t: "Fotos: el material del mes", html: () => `<p><b>Qué hay:</b> cómo sacar con el celular buenas fotos y videos de marcos, clientes y del local, una lista para revisar antes de disparar y un texto de autorización para quien aparece en las fotos.</p>
      <p><b>Para qué:</b> lo que más frena es no tener qué subir. Con una sesión de una hora al mes queda listo el material de todo el mes.</p>` },
    { v: "calendario", t: "Calendario: 12 semanas ya escritas", html: () => `<p><b>Qué hay:</b> ${DATA.posts.length} publicaciones (martes, jueves y sábado) con la idea, el texto listo para copiar y los hashtags. Puedes agregar las tuyas, marcar el estado de cada una y exportar a Excel o al calendario del celular.</p>
      <p><b>Para qué:</b> lo más difícil de Instagram es la constancia. Con el plan escrito, solo falta sacar la foto o grabar el video. Toca cualquier publicación para ver su texto.</p>` },
    { v: "gestion", t: "Gestión: el día a día", html: () => `<p><b>Qué hay:</b> la rutina diaria, semanal y mensual, respuestas rápidas para las preguntas de siempre (precio, horario, receta, cuotas), grupos de hashtags y qué hacer ante un reclamo.</p>
      <p><b>Para qué:</b> en Instagram la venta se cierra en los mensajes. Responder rápido y bien vale más que una publicación perfecta. Cada respuesta se copia con un toque.</p>` },
    { v: "publicidad", t: "Publicidad: anuncios pagados", html: () => `<p><b>Qué hay:</b> primero, cómo crear la cuenta de administración de cada plataforma (el portafolio comercial de Meta, el Centro de negocios de TikTok y el Business Manager de LinkedIn), con pasos para marcar. Después, la guía para anunciar con Meta: qué documentos piden, cómo se paga, el IVA, la primera campaña y una calculadora del costo mensual.</p>
      <p><b>Para qué:</b> para que las cuentas queden a nombre de la óptica (y no de un empleado o una agencia) y para saber cuánto presupuestar antes de gastar. No es para el primer día: conviene tener la cuenta armada y unas 9 publicaciones antes de invertir.</p>` },
    { v: "canales", t: "Otros canales: Google, WhatsApp, TikTok y LinkedIn", html: () => `<p><b>Qué hay:</b> cuatro guías paso a paso, con casillas y textos para copiar: la ficha de Google (para aparecer en Maps y juntar opiniones), WhatsApp Business (mensajes automáticos, respuestas rápidas, catálogo), TikTok y LinkedIn.</p>
      <p><b>Para qué:</b> quien te descubre en Instagram te busca después en Google y te escribe por WhatsApp. La ficha de Google y WhatsApp Business conviene dejarlos listos la primera semana; TikTok y LinkedIn pueden esperar.</p>` },
    { v: "competencia", t: "Mercado: el estudio completo", html: () => `<p><b>Qué hay:</b> cuánta gente necesita lentes, quién vende más, precios por marca y por tipo de cristal, cuotas, Fonasa e Isapres, normas, y las tendencias. Tiene un índice para saltar a cada tema.</p>
      <p><b>Para qué:</b> para fijar precios, elegir en qué diferenciarse y sacar ideas de contenido. Es material de consulta: no hace falta leerlo de corrido.</p>` },
    { v: "competidores", t: "Competidores: qué hacen bien y mal", html: () => `<p><b>Qué hay:</b> una ficha por cada cadena, óptica en línea y óptica independiente destacada: lo que hacen bien, lo que hacen mal, qué copiar y cómo ganarles. Al final, un formulario para anotar las ópticas de tu barrio.</p>
      <p><b>Para qué:</b> para no competir a ciegas. La tarea más útil de todo el sitio está aquí: revisar las cinco ópticas más cercanas al local y anotar en qué puedes ser mejor.</p>` },
    { v: "metricas", t: "Métricas: saber si funciona", html: () => `<p><b>Qué hay:</b> un formulario para anotar una vez al mes los números que importan y un historial para compararlos.</p>
      <p><b>Para qué:</b> los me gusta no pagan las cuentas. Lo que se mide aquí es cuántas conversaciones y ventas llegan desde Instagram. Son 5 minutos al mes.</p>` },
    { v: "ajustes", t: "Ajustes, respaldo y Maqueta web", html: () => `<p><b>Ajustes:</b> aquí cambias los datos de la óptica cuando quieras y descargas un <b>respaldo</b>. Todo lo que marcas y escribes (pasos, publicaciones, métricas, ópticas del barrio) se guarda solo en este navegador: el respaldo sirve para pasarlo a otro computador o al celular.</p>
      <p><b>Maqueta web</b> (penúltimo enlace del menú): cuatro propuestas de estilo para un futuro sitio web de la óptica. Sirve para elegir colores y tipografías, que después se usan también en las Plantillas.</p>
      <p><b>Tutorial</b> (último enlace del menú): vuelve a abrir este recorrido.</p>` },
    { v: "inicio", t: "Por dónde empezar", html: () => `<ol><li><b>Hoy:</b> sigue los pasos de <b>Crear la cuenta</b>.</li>
      <li><b>Esta semana:</b> deja listos la ficha de Google y WhatsApp Business (<b>Otros canales</b>), lee <b>Crear posts</b> y prepara las 3 primeras publicaciones del <b>Calendario</b> con ayuda de <b>Fotos</b> y <b>Plantillas</b>.</li>
      <li><b>Cada día:</b> abre <b>Inicio</b> y responde los mensajes con ayuda de <b>Gestión</b>.</li>
      <li><b>En el primer mes:</b> anota en <b>Competidores</b> las cinco ópticas más cercanas y elige el estilo en la <b>Maqueta web</b>.</li>
      <li><b>Al mes:</b> anota los números en <b>Métricas</b> y recién ahí evalúa <b>Publicidad</b>.</li></ol>
      <p class="gris">Puedes volver a ver este recorrido cuando quieras con el botón <b>Tutorial</b> del menú.</p>` }
  ];
  let tutoN = 0;
  function tuto(n) {
    tutoN = Math.max(0, Math.min(TUTO.length - 1, n));
    const p = TUTO[tutoN], ult = tutoN === TUTO.length - 1, vista = p.v && VISTAS.find(x => x[0] === p.v);
    store.set("tuto", 1);
    if (p.v && location.hash !== "#" + p.v) location.hash = p.v;
    const cuerpo = `${cerrarBtn}<p class="gris tuto-paso">${vista && !ult ? ic(vista[2]) + " " : ""}Paso ${tutoN + 1} de ${TUTO.length}</p>
      <div class="tuto-barra"><i style="width:${(tutoN + 1) / TUTO.length * 100}%"></i></div>
      <h2>${esc(p.t)}</h2>${fillH(p.html())}
      <p class="fila tuto-pie">${tutoN ? `<button type="button" class="btn" data-act="tuto-ir" data-n="${tutoN - 1}">Atrás</button>` : ""}
      ${p.form ? `<button class="btn primario">Guardar y seguir</button>` : ult ? `<button type="button" class="btn primario" data-act="tuto-fin">Ir a Crear la cuenta</button>` : `<button type="button" class="btn primario" data-act="tuto-ir" data-n="${tutoN + 1}">${tutoN ? "Siguiente" : "Empezar"}</button>`}
      ${ult ? "" : `<button type="button" class="btn enlace" data-act="cerrar">Saltar</button>`}</p>`;
    dlgC.innerHTML = p.form ? `<form id="f-tuto">${cuerpo}</form>` : cuerpo;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  /* ---------- Navegación y eventos ---------- */
  function pintar() {
    const v = V[location.hash.slice(1)] ? location.hash.slice(1) : "inicio";
    $("#logo-nombre").textContent = ajustes.nombre;
    $("#nav").innerHTML = VISTAS.map(x => `<a href="#${x[0]}" class="${x[0] === v ? "activo" : ""}" ${x[0] === v ? 'aria-current="page"' : ""}>${ic(x[2])}<span>${x[1]}</span></a>`).join("") + `<hr><a href="maqueta/">${ic("monitor")}<span>Maqueta web</span></a><a href="#" data-act="tuto-ir" data-n="0">${ic("compass")}<span>Tutorial</span></a>`;
    const abiertos = [...document.querySelectorAll("#vista details[open] summary span")].map(s => s.textContent);
    $("#vista").innerHTML = V[v]();
    document.querySelectorAll("#vista details summary span").forEach(s => { if (abiertos.includes(s.textContent)) s.closest("details").open = true; });
    if (v === "publicidad") calcAds();
    if (v === "plantillas") plListo();
    document.title = `${VISTAS.find(x => x[0] === v)[1]} · ${ajustes.nombre}`;
  }
  addEventListener("hashchange", () => { pintar(); scrollTo(0, 0); $("#vista").focus({ preventScroll: true }); });

  document.addEventListener("click", ev => {
    const t = ev.target.closest("[data-act],[data-post],[data-filtro],[data-plan],[data-copiar-resp],[data-copiar-hash],[data-borrar-kpi],[data-borrar-post]");
    if (ev.target === dlg) return dlg.close();
    if (!t) return;
    const d = t.dataset;
    if (d.post) return verPost(d.post);
    if (d.filtro !== undefined) { cal.filtro = d.filtro; return pintar(); }
    if (d.plan) { $("#ad-dia").value = DATA.ads.planes[d.plan].dia; return calcAds(); }
    if (d.copiarResp) return copiar(fill(DATA.respuestas[d.copiarResp].x));
    if (d.copiarHash) return copiar(fill(DATA.hashtags[d.copiarHash]));
    if (d.borrarRival) { if (confirm("¿Borrar esta óptica de tu lista?")) { store.set("rivales", store.get("rivales", []).filter(r => r.id !== d.borrarRival)); pintar(); } return; }
    if (d.borrarKpi) { store.set("kpis", store.get("kpis", []).filter(k => k.mes !== d.borrarKpi)); return pintar(); }
    if (d.borrarPost) { store.set("propios", store.get("propios", []).filter(p => p.id !== d.borrarPost)); dlg.close(); return pintar(); }
    if (d.act && d.act.startsWith("tuto")) ev.preventDefault();
    switch (d.act) {
      case "cerrar": dlg.close(); break;
      case "pl-estilo": pl.estilo = +d.n; plGuardar(); pintar(); break;
      case "pl-formato": pl.formato = d.n; plGuardar(); pintar(); break;
      case "pl-modelo": pl.modelo = d.n; plGuardar(); pintar(); $("#pl-lienzo").scrollIntoView({ block: "center" }); break;
      case "pl-sin-foto": delete pl.fotos[pl.modelo]; pintar(); break;
      case "pl-textos": delete pl.val[pl.modelo]; pintar(); break;
      case "pl-bajar": $("#pl-lienzo").toBlob(b => { const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = `${pl.modelo}-${pl.formato}-estilo${pl.estilo}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); aviso("Imagen descargada"); }, "image/png"); break;
      case "copiar-aut": copiar(fill(DATA.autorizacion)); break;
      case "ir": document.getElementById(d.n).scrollIntoView({ behavior: "smooth", block: "start" }); break;
      case "rivales-csv": { const q = s => `"${String(s || "").replace(/"/g, '""')}"`, cs = DATA.competidores.campos; descargar("competidores-del-barrio.csv", "\ufeff" + [cs.map(f => f[1]), ...store.get("rivales", []).map(r => cs.map(f => r[f[0]]))].map(f => f.map(q).join(";")).join("\r\n"), "text/csv;charset=utf-8"); break; }
      case "copiar-pre": copiar(t.parentElement.querySelector("pre").textContent); break;
      case "gestor": gestor = d.n; store.set("gestor", gestor); pintar(); $("#gestor-cab").scrollIntoView({ block: "start" }); break;
      case "canal": canal = d.n; store.set("canal", canal); pintar(); $("#canal-cab").scrollIntoView({ block: "start" }); break;
      case "tuto-ir": tuto(+d.n); break;
      case "tuto-fin": dlg.close(); location.hash = "guia"; break;
      case "imprimir": document.querySelectorAll("#vista details").forEach(x => x.open = true); print(); break;
      case "mes": { const n = new Date(cal.y, cal.m + +d.n, 1); cal.y = n.getFullYear(); cal.m = n.getMonth(); pintar(); break; }
      case "vista": cal.vista = cal.vista === "mes" ? "lista" : "mes"; pintar(); break;
      case "nuevo": nuevoPost(); break;
      case "csv": exportCSV(); break;
      case "ics": exportICS(); break;
      case "copiar-post": copiar($("#txt-post").textContent); break;
      case "reiniciar": { const ch = checks(); Object.keys(ch).forEach(k => k.startsWith(d.pref) && delete ch[k]); store.set("checks", ch); pintar(); break; }
      case "restablecer": if (confirm("¿Volver a los datos de ejemplo? Tus pasos y publicaciones no se borran.")) { localStorage.removeItem(PREF + "ajustes"); ajustes = { ...CONFIG }; cal = null; pintar(); } break;
      case "respaldo": { const o = {}; Object.keys(localStorage).filter(k => k.startsWith(PREF)).forEach(k => o[k] = localStorage.getItem(k)); descargar("respaldo-optica-instagram.json", JSON.stringify(o, null, 1), "application/json"); break; }
    }
  });

  document.addEventListener("change", ev => {
    const t = ev.target;
    if (t.dataset.check) { const ch = checks(); t.checked ? ch[t.dataset.check] = true : delete ch[t.dataset.check]; store.set("checks", ch); return pintar(); }
    if (t.dataset.estado) { const e = estados(); e[t.dataset.estado] = t.value; store.set("estados", e); if (!dlg.open) pintar(); else aviso("Estado guardado"); return; }
    if (t.id === "pl-modelo") { pl.modelo = t.value; plGuardar(); return pintar(); }
    if (t.id === "pl-foto" && t.files[0]) { const i = new Image(); i.onload = () => { pl.fotos[pl.modelo] = i; pintar(); }; i.onerror = () => aviso("No se pudo abrir la foto"); i.src = URL.createObjectURL(t.files[0]); return; }
    if (t.id === "f-import" && t.files[0]) {
      t.files[0].text().then(txt => { const o = JSON.parse(txt); Object.entries(o).forEach(([k, v]) => { if (k.startsWith(PREF) && typeof v === "string") { JSON.parse(v); localStorage.setItem(k, v); } }); ajustes = { ...CONFIG, ...store.get("ajustes", {}) }; cal = null; pintar(); aviso("Respaldo cargado"); }).catch(() => aviso("Archivo no válido"));
    }
  });
  document.addEventListener("input", ev => {
    if (ev.target.id && ev.target.id.startsWith("ad-")) calcAds();
    if (ev.target.dataset.plCampo) { (pl.val[pl.modelo] = pl.val[pl.modelo] || plVal(pl.modelo))[ev.target.dataset.plCampo] = ev.target.value; plDibujar(true); }
  });
  dlg.addEventListener("close", () => { if (location.hash === "#calendario" || location.hash === "" || location.hash === "#inicio") pintar(); });

  document.addEventListener("submit", ev => {
    ev.preventDefault();
    const f = ev.target, o = Object.fromEntries(new FormData(f));
    if (f.id === "f-ajustes") { Object.keys(o).forEach(k => o[k] = o[k].trim()); o.usuario = o.usuario.replace(/^@/, ""); ajustes = { ...CONFIG, ...o }; store.set("ajustes", o); cal = null; pintar(); aviso("Datos guardados"); }
    if (f.id === "f-post") { const l = store.get("propios", []); l.push({ id: "x" + Date.now(), fecha: o.fecha, f: o.f, p: o.p, t: o.t.trim(), i: o.i.trim(), c: o.c.trim(), h: "" }); store.set("propios", l); const n = pd(o.fecha); cal.y = n.getFullYear(); cal.m = n.getMonth(); dlg.close(); pintar(); aviso("Publicación agregada"); }
    if (f.id === "f-tuto") { const g = store.get("ajustes", {}); Object.keys(o).forEach(k => { const x = o[k].trim(); if (x) g[k] = k === "usuario" ? x.replace(/^@/, "") : x; }); store.set("ajustes", g); ajustes = { ...CONFIG, ...g }; cal = null; pintar(); tuto(tutoN + 1); }
    if (f.id === "f-rival") { Object.keys(o).forEach(k => o[k] = o[k].trim()); if (!o.nombre) return; const l = store.get("rivales", []); l.push({ id: "r" + Date.now(), ...o }); store.set("rivales", l); pintar(); aviso("Óptica guardada"); }
    if (f.id === "f-kpi") { const fila = { mes: o.mes }; DATA.kpis.forEach(k => { if (o[k[0]] !== "") fila[k[0]] = +o[k[0]]; }); const l = store.get("kpis", []).filter(k => k.mes !== o.mes); l.push(fila); store.set("kpis", l); pintar(); aviso("Mes guardado"); }
  });

  pintar();
  if (!store.get("tuto") && !store.get("ajustes") && !Object.keys(store.get("checks", {})).length) tuto(0);
})();
