/* Contenido de cada página de la tienda. La página se elige con <body data-pagina="..."> */
const main = document.getElementById("pagina"), q = new URLSearchParams(location.search);
const cabeza = (t, bajada, migas = []) => `<div class="cabeza"><div class="ancho"><p class="migas"><a href="./">Inicio</a>${migas.map(m => `<span>${m}</span>`).join("")}</p><h1>${t}</h1>${bajada ? `<p>${bajada}</p>` : ""}</div></div>`;
const packs = () => `<ul class="servicios packs">${PACKS.map(p => `<li><div><b>${p[0]}</b><small>${p[1]}</small></div><strong class="num">${peso(p[2])}</strong><a class="btn lleno" data-wat="Hola, quiero cotizar el pack de ${p[0]}. Les mando mi receta." href="#">Cotizar este pack</a></li>`).join("")}</ul>
  <p class="suave nota-pack">Los aviadores ópticos parten en ${peso(34990)}. Graduaciones altas y multifocales se cotizan aparte.</p>`;
const pasos = `<ol class="pasos">
  <li><div><h3>Elige tu modelo</h3><p>Súmalo a tu lista acá en el sitio o sácale un pantallazo al que te guste.</p></div></li>
  <li><div><h3>Mándanos tu receta por WhatsApp</h3><p>Basta una foto. Sirve la receta vigente de tu oftalmólogo o tecnólogo médico.</p></div></li>
  <li><div><h3>Te cotizamos marco y cristales</h3><p>Con el precio de cada opción de cristal, para que elijas con calma.</p></div></li>
  <li><div><h3>Pagas y los recibes</h3><p>Con link de pago o transferencia. Te los enviamos a cualquier región o los retiras en el local.</p></div></li></ol>`;
const cierre = `<section class="cierre"><div class="ancho"><h2>¿Tienes tu receta a mano?</h2>
  <p class="suave" style="max-width:46ch">Mándanos una foto por WhatsApp junto con el modelo que te gustó y te cotizamos. Respondemos en horario de atención.</p>
  <div class="acciones"><a class="btn wa" data-wa href="#">Enviar mi receta por WhatsApp</a><a class="btn" href="local.html">Ver cómo llegar</a></div></div></section>`;
const preguntas = `<details><summary>¿Hacen envíos a regiones?</summary><p>Sí, a todo Chile. El valor y el plazo del envío te los confirmamos al cotizar.</p></details>
  <details><summary>¿Cómo les mando mi receta?</summary><p>Con una foto por WhatsApp, donde se lean bien los números. Si tienes dudas con algún dato, te ayudamos a leerla.</p></details>
  <details><summary>¿Cuánto demoran los lentes?</summary><p>Depende del cristal. Los multifocales y las graduaciones altas toman más días; te damos el plazo antes de que pagues.</p></details>
  <details><summary>¿Puedo usar mi marco actual?</summary><p>Casi siempre. Mándanos una foto o tráelo al local para confirmar que resiste el cambio de cristales.</p></details>
  <details><summary>¿Entregan boleta para reembolso?</summary><p>Sí, con el detalle del marco y de los cristales.</p></details>`;

const PAG = {
  inicio: () => {
    const dest = MODELOS.filter(m => m.destacado), ocho = (dest.length ? dest : MODELOS).slice(0, 8);
    main.innerHTML = `<div class="heroe"><div class="ancho"><div>
      <h1>Lentes con cristales desde <span class="pr">${peso(DESDE)}</span></h1>
      <p class="bajada">Ópticos, clip on y deportivos. Elige el tuyo, manda tu receta y te llega a la casa.</p>
      <div class="acciones"><a class="btn lleno" href="modelos.html">Ver los ${MODELOS.length} modelos</a><a class="btn" href="packs.html">Ver packs</a></div></div>
      <div class="retratos">${[["c6-mujer-20", "M-20", "Mujer sonriendo con el marco redondo verde"], ["dep-16", "D-16", "Deportista con el lente deportivo blanco"], ["c8-hombre-07", "H-07", "Hombre sonriendo con el marco de doble puente"]].map((r, n) => `<a class="ret" href="${enlace(r[1])}"><img src="${F}pu/${r[0]}.jpg" alt="${r[2]}, modelo ${r[1]}" width="720" height="900"${n === 1 ? ' fetchpriority="high"' : ""}><span><span class="mo">Modelo </span>${r[1]}</span></a>`).join("")}</div></div></div>
    <section id="busca"><div class="ancho"><h2>¿Qué andas buscando?</h2>
      <div class="cats">${CATS.map((c, n) => `<a class="cat" href="modelos.html?cat=${c.k}"><div class="foto"><img src="${F}cat/${c.k}-${["02", "06", "05", "06", "03", "05"][n]}.webp" alt="" loading="lazy" width="800" height="600"></div><span>${c.n}<small>${c.c} modelos</small></span></a>`).join("")}</div></div></section>
    <section id="color"><div class="ancho"><h2>Marcos con color</h2><p class="suave">Diez modelos para salir del negro de siempre.</p>
      <div class="fila">${TONOS.map(t => `<a class="tono" style="--t:${t[3]}" href="${enlace(t[1])}"><img src="${F}cat/${t[0]}.webp" alt="" loading="lazy" width="800" height="600"><b>${t[2]}</b><small>Modelo ${t[1]}</small></a>`).join("")}</div></div></section>
    <section id="coleccion"><div class="ancho"><div class="titulo-fila"><h2>${dest.length ? "Destacados" : "Recién llegados"}</h2><a href="modelos.html">Ver los ${MODELOS.length} modelos</a></div>
      <div class="prods">${ocho.map(tarjeta).join("")}</div></div></section>
    <section id="puestos"><div class="ancho"><h2>Así se ven puestos</h2><p class="suave">Retratos de ejemplo con marcos de la tienda.</p>
      <div class="fila">${[0, 5, 4, 1, 8, 2, 7, 3, 9, 6].map(i => { const m = MARCOS[i], f = m.d || ["c6", "c7", "c7", "c6", "c8"][i] + "-" + m.f.slice(3); return `<a class="look" href="${enlace(m.ref)}"><img src="${F}pu/${f}.jpg" alt="Persona con el modelo ${m.ref} puesto" loading="lazy" width="720" height="900"><b>${m.n}</b><small>Modelo ${m.ref}</small></a>`; }).join("")}</div>
      <div class="acciones"><a class="btn lleno" href="probador.html">Probármelos con mi foto</a></div></div></section>
    <section id="packs"><div class="ancho"><h2>Packs para llevar dos</h2>${packs()}</div></section>
    <section class="promesas"><div class="ancho"><ul>
      <li>Envíos a todo Chile<small>O retiro en el local, como te acomode.</small></li>
      <li>Boleta para tu reembolso<small>Sirve para Isapre y seguro complementario.</small></li>
      <li>Cotiza por WhatsApp<small>Mandas la foto de tu receta y te respondemos en horario de atención.</small></li></ul></div></section>
    <section id="opiniones"><div class="ancho"><h2>Lo que dicen en Google</h2>
      <div class="opiniones">${OPINIONES.map(o => `<blockquote class="opinion" style="margin:0"><p>${o[0]}</p><footer>${o[1]} · ${o[2]}</footer></blockquote>`).join("")}</div></div></section>
    <section id="instagram"><div class="ancho"><h2>En Instagram: <a href="#">@${D.usuario}</a></h2>
      <div class="insta">${["pu/c7-mujer-21.jpg", "cat/mujer-34.webp", "pu/dep-06.jpg", "cat/mujer-35.webp", "pu/c6-mujer-17.jpg", "cat/deporte-14.webp"].map(f => `<div${f.startsWith("pu/") ? ' class="p"' : ""}><img src="${F}${f}" alt="" loading="lazy" width="800" height="600"></div>`).join("")}</div></div></section>${cierre}`;
  },

  modelos: () => {
    const TANDA = 16; let filtro = CATS.some(c => c.k === q.get("cat")) ? q.get("cat") : "todos", visibles = TANDA;
    main.innerHTML = cabeza("Todos los modelos", "Toca un modelo para verlo en grande y cotizarlo. El precio final depende de tu receta y del cristal que elijas.", ["Modelos"]) +
      `<section id="coleccion" class="claro"><div class="ancho">
      <div class="filtros" id="filtros" role="group" aria-label="Filtrar modelos"><button class="btn" type="button" data-filtro="todos">Todos</button>${CATS.map(c => `<button class="btn" type="button" data-filtro="${c.k}">${c.n}</button>`).join("")}</div>
      <p class="cuantos num suave" id="cuantos" aria-live="polite"></p><div class="prods" id="prods"></div>
      <div class="mas"><button class="btn" type="button" id="ver-mas"></button></div></div></section>` + cierre;
    const pinta = () => {
      const todos = filtro === "todos" ? MODELOS : MODELOS.filter(m => m.k === filtro), quedan = todos.length - visibles;
      document.getElementById("prods").innerHTML = todos.slice(0, visibles).map(tarjeta).join("");
      document.getElementById("cuantos").textContent = todos.length + " modelos";
      const mas = document.getElementById("ver-mas"); mas.hidden = quedan <= 0; mas.textContent = `Ver ${Math.min(TANDA, quedan)} más (quedan ${quedan})`;
      document.querySelectorAll("[data-filtro]").forEach(x => x.setAttribute("aria-pressed", x.dataset.filtro === filtro)); marca();
    };
    main.addEventListener("click", ev => {
      const b = ev.target.closest("[data-filtro], #ver-mas"); if (!b) return;
      if (b.dataset.filtro) { filtro = b.dataset.filtro; visibles = TANDA; history.replaceState(null, "", filtro === "todos" ? "modelos.html" : "modelos.html?cat=" + filtro); pinta(); b.scrollIntoView({ block: "nearest", inline: "center" }); }
      else { const antes = visibles; visibles += TANDA; pinta(); const p = document.querySelectorAll("#prods .abre")[antes]; if (p) p.focus({ preventScroll: true }); }
    });
    pinta();
  },

  modelo: () => {
    const m = modelo(q.get("id"));
    if (!m || m.oculto) { main.innerHTML = cabeza("No encontramos ese modelo", "Puede que ya no esté disponible.", ["Modelos"]) + `<section><div class="ancho"><a class="btn lleno" href="modelos.html">Ver todos los modelos</a></div></section>`; return; }
    const cat = CATS.find(c => c.k === m.k), lista = MODELOS.filter(x => x.k === m.k), n = lista.indexOf(m), ant = lista[n - 1], sig = lista[n + 1], pb = MARCOS.find(x => x.ref === m.id), pu = puestos(m.id);
    const vistas = [[m.f, m.l + ", modelo " + m.id, "m"], ...pu.map(p => [...p, "r"])];
    document.title = titulo(m) + " · " + m.l + " · " + d.nombre;
    main.innerHTML = `<section><div class="ancho"><p class="migas"><a href="./">Inicio</a><span><a href="modelos.html">Modelos</a></span><span><a href="modelos.html?cat=${m.k}">${cat.n}</a></span><span>${m.id}</span></p>
      <div class="modelo"><div><div class="gal-foto" id="gal"><img src="${m.f}" alt="${vistas[0][1]}" width="800" height="600"></div>
        <div class="gal-minis" role="group" aria-label="Fotos del modelo">${vistas.length > 1 ? vistas.map((v, k) => `<button type="button" class="${v[2]}" data-v="${k}" aria-pressed="${!k}" aria-label="${k ? "Verlo puesto" : "Ver el marco"}"><img src="${v[0]}" alt=""></button>`).join("") : ""}</div></div>
      <div><h1>${esc(pb ? pb.n : titulo(m))}</h1><p class="suave">${m.nombre ? `Modelo ${m.id} · ` : ""}${m.l}</p>${m.descripcion ? `<p>${esc(m.descripcion)}</p>` : ""}<p class="precio num">${precioTxt(m)}</p>
        <p>Mándanos tu receta y te cotizamos este modelo con el cristal que necesites.</p>
        <div class="acciones"><a class="btn wa" data-wat="Hola, quiero cotizar el modelo ${m.id} (${m.l}). Les mando mi receta." href="#">Cotizar por WhatsApp</a><button class="btn" type="button" data-suma="${m.id}"></button>${pb ? `<a class="btn lleno" href="probador.html?m=${m.id}">Probármelo con mi foto</a>` : ""}</div>
        <ul class="puntos"><li>Envío a todo Chile o retiro en ${D.comuna}</li><li>Boleta con detalle para Isapre o seguro</li><li>Antirreflejo, filtro azul o fotocromático, a elección</li></ul></div></div>
      <div class="vecinos">${ant ? `<a href="${enlace(ant.id)}">← Modelo ${ant.id}</a>` : "<span></span>"}${sig ? `<a href="${enlace(sig.id)}">Modelo ${sig.id} →</a>` : ""}</div></div></section>
    <section id="coleccion" class="claro"><div class="ancho"><div class="titulo-fila"><h2>Más de ${cat.n.toLowerCase()}</h2><a href="modelos.html?cat=${m.k}">Ver los ${lista.length}</a></div>
      <div class="prods">${[...lista.slice(n + 1), ...lista.slice(0, n)].slice(0, 4).map(tarjeta).join("")}</div></div></section>` + cierre;
    main.querySelector(".gal-minis").addEventListener("click", ev => { const b = ev.target.closest("[data-v]"); if (!b) return; const v = vistas[+b.dataset.v], g = document.getElementById("gal");
      g.classList.toggle("retrato", v[2] === "r"); g.firstChild.src = v[0]; g.firstChild.alt = v[1]; main.querySelectorAll("[data-v]").forEach(x => x.setAttribute("aria-pressed", x === b)); });
  },

  probador: () => {
    main.innerHTML = cabeza("Míralos, pruébatelos, elige", "Son fotos de nuestros marcos, no dibujos. Inclínalos, míralos puestos y suma a tu lista los que te gusten.", ["Probador"]) +
    `<section id="probador"><div class="ancho">
    <div class="filtros tipos" id="pb-tipos" role="group" aria-label="Tipo de lentes">${[["m", "Mujer"], ["h", "Hombre"], ["d", "Deportivos"]].map(t => `<button class="btn" type="button" data-tipo="${t[0]}">${t[1]} <span class="num">${MARCOS.filter(m => (m.d ? "d" : m.f.includes("hombre") ? "h" : "m") === t[0]).length}</span></button>`).join("")}</div>
    <div class="probador"><div class="escenario">
      <div class="escena" id="pb-escena" data-modo="marco">
        <div class="cara"><img id="pb-cara" src="${F}cara-6.jpg" alt="" loading="lazy"><img id="pb-hecha" alt=""></div>
        <svg id="pb-patas" aria-hidden="true"><defs><linearGradient id="pb-g0" gradientUnits="userSpaceOnUse"></linearGradient><linearGradient id="pb-g1" gradientUnits="userSpaceOnUse"></linearGradient><filter id="pb-som" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="2.2"/></filter></defs><path class="som"/><path class="som"/><path/><path/></svg>
        <div id="pb-visor"><img id="pb-foto" alt="" draggable="false"></div>
        <p class="pista" id="pb-pista"></p></div>
      <button class="lado ant" id="pb-ant" type="button"><img alt=""></button><p class="cuenta num" id="pb-cuenta"></p><button class="lado sig" id="pb-sig" type="button"><img alt=""></button></div>
    <div class="panel"><div><h2 id="pb-nombre" aria-live="polite" style="font-size:clamp(1.6rem,3.2vw,2.4rem)"></h2><p class="ficha num" id="pb-medidas"></p><p class="precio num" id="pb-precio"></p></div>
      <div><div class="filtros" role="group" aria-label="Cómo verlo"><button class="btn" type="button" data-modo="marco" aria-pressed="true">Solo el marco</button><button class="btn" type="button" data-modo="puesto" aria-pressed="false">Puesto</button></div>
        <div class="caras" id="pb-caras" role="group" aria-label="Elegir el retrato" hidden></div>
        <div class="genero" id="pb-genero" role="group" aria-label="Ver el deportivo puesto en" hidden><button type="button" data-gen="m">Mujer</button><button type="button" data-gen="h">Hombre</button><span class="suave" id="pb-nota"></span></div>
        <div class="acciones"><button class="btn lleno" type="button" id="pb-sumar"></button><a class="btn wa" id="pb-cotiza" href="#" target="_blank" rel="noopener">Cotizar este</a></div></div></div>
    </div></div></section>`;
  },

  packs: () => { main.innerHTML = cabeza("Packs para llevar dos", "Dos pares con cristales, antirreflejo y filtro UV. Uno para todos los días y otro de repuesto, o un clip on para manejar.", ["Packs"]) + `<section id="packs"><div class="ancho">${packs()}</div></section>
    <section id="servicios"><div class="ancho dos"><div><h2>Cristales y tratamientos</h2><ul class="servicios">
      <li><b>Monofocales</b><span>Para ver de lejos o de cerca</span></li><li><b>Bifocales y multifocales</b><span>Lejos y cerca en un mismo lente</span></li>
      <li><b>Antirreflejo y filtro UV</b><span>Menos brillos al manejar de noche</span></li><li><b>Filtro azul</b><span>Para las horas de pantalla</span></li>
      <li><b>Fotocromáticos</b><span>Gris, café, rosa o violeta</span></li><li><b>De sol polarizados</b><span>Con o sin receta</span></li></ul></div>
      <div class="pagos"><h3>Boleta para reembolso</h3><p class="suave">Te entregamos la boleta con el detalle para que la presentes en tu Isapre o seguro complementario.</p>
        <h3>Medios de pago</h3><p class="suave">Link de pago con débito o crédito, transferencia y efectivo en el local.</p></div></div></section>` + cierre; },

  "como-comprar": () => { main.innerHTML = cabeza("Cómo comprar", "Cuatro pasos, todo por WhatsApp. No necesitas crear una cuenta para cotizar.", ["Cómo comprar"]) + `<section id="visita"><div class="ancho">${pasos}</div></section>
    <section><div class="ancho dos"><div><h2>Preguntas frecuentes</h2>${preguntas}</div>
      <div class="pagos"><h3>Envíos</h3><p class="suave">A todo Santiago y a regiones. Si prefieres, los retiras en el local.</p><h3>Medios de pago</h3><p class="suave">Link de pago con débito o crédito, transferencia y efectivo en el local.</p>
      <h3>¿Para qué sirve la cuenta?</h3><p class="suave">Para guardar tu lista entre el teléfono y el computador y ver tus cotizaciones. <a href="cuenta.html">Crear mi cuenta</a></p></div></div></section>` + cierre; },

  local: () => { main.innerHTML = cabeza("Cómo llegar", `Estamos en ${D.comuna}. Puedes venir a probarte los marcos o retirar tu pedido.`, ["Cómo llegar"]) + `<section id="local" class="local"><div class="ancho dos"><div>
    <dl><dt>Dirección</dt><dd>${D.direccion}<br>${D.comuna}, ${D.ciudad}</dd><dt>Horario</dt><dd>${D.horario}</dd><dt>WhatsApp</dt><dd class="num">${D.whatsapp}</dd></dl>
    <div class="acciones" style="margin:0 0 1.6em"><a class="btn wa" data-wa href="#">Escribir por WhatsApp</a></div>${preguntas}</div>
    <div class="mapa"><span class="suave">Aquí va el mapa de Google</span><b>${D.direccion}, ${D.comuna}</b><a class="btn" data-mapa href="#">Abrir en Google Maps</a></div></div></section>`; },

  privacidad: () => { main.innerHTML = cabeza("Privacidad y correos", "Qué datos guardamos, para qué, y cómo pedir que los borremos.", ["Privacidad"]) + `<section><div class="ancho texto">
    <p class="suave">Texto de ejemplo: antes de publicar el sitio real debe revisarlo quien asesore legalmente a la óptica.</p>
    <h2>Qué guardamos</h2><ul><li>Si creas una cuenta: tu correo, tu nombre y, si quieres, tu teléfono y tu región.</li><li>Los modelos que sumas a tu lista y las cotizaciones que envías.</li><li>Si la anotas, la fecha de tu última receta, solo para avisarte cuando cumpla un año.</li><li>Estadísticas anónimas de uso: qué páginas y modelos se miran y cuántas veces se toca WhatsApp. Sin cookies, sin tu nombre y sin guardar tu dirección IP; si tu navegador pide no ser seguido, no anotamos nada.</li></ul>
    <h2>Qué no guardamos</h2><ul><li>Tu receta: la envías por WhatsApp y no queda en este sitio.</li><li>La foto del probador: se usa en tu teléfono y no se sube a ninguna parte.</li><li>Datos de tarjetas: el pago se hace con link de pago o transferencia, fuera del sitio.</li></ul>
    <h2>Correos</h2><p>Solo te escribimos con novedades si marcaste la casilla al crear tu cuenta. Puedes desmarcarla cuando quieras en <a href="cuenta.html">Mi cuenta</a>, o con el enlace «Darme de baja» que va al final de cada correo.</p>
    <h2>Tus derechos</h2><p>Puedes ver y corregir tus datos en Mi cuenta, y eliminar tu cuenta con todo lo que guardamos desde ahí mismo. Para cualquier otra solicitud, escríbenos por WhatsApp al <span class="num">${D.whatsapp}</span>.</p></div></section>`; }
};
const corre = () => { (PAG[pag] || (() => {}))(); enlaza(main); marca(); };
/* Las páginas con catálogo esperan los ajustes del panel (precios, ocultos) antes de pintarse */
if (typeof listo !== "undefined" && ["inicio", "modelos", "modelo"].includes(pag)) listo.then(corre, corre); else corre();
