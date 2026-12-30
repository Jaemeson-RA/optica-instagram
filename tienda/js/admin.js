/* Panel de administración: catálogo (con alta de modelos), cotizaciones, clientes, analítica y correos. Con el backend real, solo entra quien esté en la tabla "admins". */
(async () => {
  const main = document.getElementById("pagina"), cab = (t, b) => `<div class="cabeza"><div class="ancho"><p class="migas"><a href="./">Inicio</a><span>Administración</span></p><h1>${t}</h1>${b ? `<p>${b}</p>` : ""}</div></div>`;
  const s = await listo;
  if (!s || !s.admin) {
    main.innerHTML = cab("Administración", "Zona para quienes atienden la óptica.") + `<section><div class="ancho estrecho">${Back.demo
      ? `<p>En la demostración no hay contraseña: el panel se abre para que veas cómo funciona. Los cambios se guardan solo en este navegador.</p><button class="btn lleno" type="button" id="demo-admin">Abrir el panel de demostración</button>`
      : `<p>${s ? "Tu cuenta no tiene permiso de administración." : "Entra con la cuenta de administración."}</p><a class="btn lleno" href="cuenta.html">${s ? "Ir a mi cuenta" : "Entrar"}</a>`}</div></section>`;
    const b = document.getElementById("demo-admin"); if (b) b.onclick = async () => { await Back.entraAdmin(); location.reload(); };
    return;
  }
  const nada = () => [];
  const [clientes, cots, listas, tareas, campanas, avisoA] = await Promise.all([Back.clientes().catch(nada), Back.todasCotizaciones().catch(nada), Back.listas().catch(nada), Back.tareas().catch(nada), Back.campanas().catch(nada), Back.avisoA().catch(() => "")]);
  let aj = await Back.ajustes().catch(() => ({})), vista = "resumen", busca = "", cat = "todos", ana = null, dias = 30;
  const fecha = f => f ? new Date(f).toLocaleDateString("es-CL") : "", EST = ["nueva", "cotizada", "vendida", "cerrada"], conCorreo = clientes.filter(c => c.correos);
  const csv = (nombre, cabecera, filas) => { const f = v => '"' + String(v ?? "").replace(/"/g, '""') + '"', u = URL.createObjectURL(new Blob(["\ufeff" + [cabecera].concat(filas.map(l => l.map(f).join(","))).join("\r\n")], { type: "text/csv" })), a = document.createElement("a"); a.href = u; a.download = nombre; a.click(); URL.revokeObjectURL(u); };
  const abs = r => new URL(r || "./", location.href).href;

  /* ---------- Modelos nuevos y sus tareas ---------- */
  const sigue = k => { const c = CATS.find(x => x.k === k); return c.pre + "-" + dos(Math.max(0, ...TODOS.filter(m => m.k === k).map(m => +m.id.split("-").pop() || 0)) + 1); };
  const instrucciones = id => { const m = modelo(id) || { id, l: "" }, foto = m.f && m.f.startsWith("http") ? m.f : "", t = titulo(m);
    return "mailto:" + encodeURIComponent(avisoA) + "?subject=" + encodeURIComponent(`Modelo nuevo en la tienda: ${id}`) + "&body=" + encodeURIComponent(
`Se creó un modelo nuevo desde el panel.

Código: ${id}
Nombre: ${t}
Categoría: ${m.l}
Precio: ${m.precio ? peso(m.precio) : "a cotizar"}
Ficha: ${abs(enlace(id))}
Foto: ${foto || "está en el panel (modo demostración)"}

Qué falta hacer con Claude, en el proyecto optica-instagram:
1. Dejar la foto como las demás del catálogo: marco recortado, fondo blanco, 800 × 600.
2. Crear el modelo 3D del marco a partir de la foto, igual que el M-20.
3. Sumarlo al probador: foto de frente y medidas del marco.
4. Publicar y marcar la tarea como lista en el panel.

Texto para pegar en Claude:
«Modelo nuevo ${id} (${t}) creado desde el panel de la tienda. Foto: ${foto || "pídemela"}. Deja la foto como las del catálogo, crea su modelo 3D como el del M-20, súmalo al probador y publica.»`); };
  const pendientes = () => tareas.filter(t => t.estado !== "lista");
  const fotoLista = async (archivo, ancho, alto) => { const img = await createImageBitmap(archivo), c = document.createElement("canvas"), x = c.getContext("2d"), e = Math.min(ancho / img.width, alto / img.height); c.width = ancho; c.height = alto; x.fillStyle = "#fff"; x.fillRect(0, 0, ancho, alto); x.drawImage(img, (ancho - img.width * e) / 2, (alto - img.height * e) / 2, img.width * e, img.height * e);
    return Back.demo ? c.toDataURL("image/webp", .8) : new Promise(ok => c.toBlob(ok, "image/webp", .86)); };

  /* ---------- Correos: grupos (embudos), plantillas y vista previa ---------- */
  const conLista = new Set(listas.map(f => f.usuario)), cotDe = {}; cots.forEach(c => (cotDe[c.usuario] = cotDe[c.usuario] || []).push(c));
  const SEG = [
    ["todos", "Todas las personas que aceptan correos", "Para las novedades y las campañas del año.", () => true],
    ["lista", "Lista sin cotizar", "Guardaron modelos y no enviaron la lista. Es el carrito abandonado de este sitio.", c => conLista.has(c.id) && !cotDe[c.id]],
    ["cotizo", "Cotizaron y no compraron", "Cotización sin venta desde hace más de 3 días.", c => cotDe[c.id] && !cotDe[c.id].some(x => x.estado === "vendida") && cotDe[c.id].some(x => x.estado !== "cerrada" && Date.now() - new Date(x.creado) > 3 * 864e5)],
    ["sin", "Cuenta sin actividad", "Crearon la cuenta y no guardaron ni cotizaron nada.", c => !conLista.has(c.id) && !cotDe[c.id]],
    ["compro", "Ya compraron", "Cuidados del lente, boleta para el reembolso y opinión en Google.", c => cotDe[c.id] && cotDe[c.id].some(x => x.estado === "vendida")]
  ];
  const grupo = k => clientes.filter(SEG.find(g => g[0] === k)[3]), avisables = k => grupo(k).filter(c => c.correos);
  const PLANT = {
    todos: ["Llegaron modelos nuevos a {optica}", "Hola {nombre}:\n\nSumamos marcos nuevos al catálogo. Puedes verlos de cerca y probarlos con tu propia foto en el probador.\n\nSi alguno te gusta, súmalo a tu lista y te cotizamos por WhatsApp con tu receta.", "Ver los modelos nuevos", "modelos.html"],
    lista: ["Tu lista te está esperando", "Hola {nombre}:\n\nGuardaste modelos en tu lista y todavía no la envías. Están tal como los dejaste.\n\nMándanos la lista por WhatsApp con tu receta y te respondemos con el precio final, sin compromiso.", "Abrir mi lista", "cuenta.html"],
    cotizo: ["¿Te quedó alguna duda con tu cotización?", "Hola {nombre}:\n\nHace unos días te enviamos una cotización. Si te quedó una duda con los cristales, el plazo o el reembolso de tu Isapre o Fonasa, escríbenos y la resolvemos.\n\nTu cotización sigue vigente.", "Escribir por WhatsApp", wa],
    sin: ["Así se cotiza en 4 pasos", "Hola {nombre}:\n\nYa tienes tu cuenta. Elegir es simple: mira los modelos, pruébalos con tu foto, suma los que te gusten a tu lista y envíala por WhatsApp con tu receta.\n\nTe respondemos con el precio final.", "Mirar los modelos", "modelos.html"],
    compro: ["Cómo cuidar tus lentes nuevos", "Hola {nombre}:\n\nGracias por tu compra. Límpialos con el paño y agua tibia, nunca con la ropa, y guárdalos en su estuche.\n\nSi necesitas otra copia de la boleta para el reembolso, pídela por WhatsApp. Y si quedaste conforme, tu opinión en Google nos ayuda mucho.", "Escribir por WhatsApp", wa]
  };
  const plantilla = k => { const p = PLANT[k]; return { asunto: p[0], cuerpo: p[1], boton: p[2], enlace: p[3], segmento: k }; };
  let borr = plantilla("todos");
  const correoHTML = (b, nombre) => { const t = x => esc(x).replace(/\{nombre\}/g, nombre).replace(/\{optica\}/g, D.nombre);
    return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${t(b.asunto)}</title></head><body style="margin:0;background:#f1efff;font-family:Arial,Helvetica,sans-serif;color:#18123a"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:18px"><tr><td style="padding:28px 28px 8px;font-size:18px;font-weight:bold;color:#2f49e0">${D.nombre}</td></tr><tr><td style="padding:8px 28px 4px;font-size:26px;line-height:1.2;font-weight:bold">${t(b.asunto)}</td></tr><tr><td style="padding:12px 28px 8px;font-size:16px;line-height:1.55">${t(b.cuerpo).split(/\n{2,}/).map(p => `<p style="margin:0 0 14px">${p.replace(/\n/g, "<br>")}</p>`).join("")}</td></tr>${b.boton ? `<tr><td style="padding:4px 28px 28px"><a href="${esc(abs(b.enlace))}" style="display:inline-block;background:#2f49e0;color:#ffffff;text-decoration:none;font-weight:bold;padding:14px 24px;border-radius:999px">${t(b.boton)}</a></td></tr>` : ""}<tr><td style="padding:18px 28px 26px;border-top:1px solid #e4e1f5;font-size:13px;line-height:1.5;color:#4a4666">${D.nombre} · ${D.direccion}, ${D.comuna}<br>Recibes este correo porque lo aceptaste al crear tu cuenta. <a href="${esc(abs("cuenta.html"))}" style="color:#4a4666">Darme de baja</a></td></tr></table></td></tr></table></body></html>`; };
  const leeBorr = () => { const f = document.getElementById("f-correo"); if (f) { ["asunto", "cuerpo", "boton", "enlace", "segmento"].forEach(k => { borr[k] = f.elements[k].value; }); borr.automatico = f.elements.automatico.checked && borr.segmento !== "todos"; } };
  // Guarda el borrador con el correo ya armado: es lo que envía la función "correo"
  const guardaBorr = async () => { leeBorr(); if (!borr.asunto.trim()) throw new Error("Falta el asunto del correo."); const g = await Back.guardaCampana({ ...borr, html: correoHTML(borr, "{{params.NOMBRE}}") }), i = campanas.findIndex(x => x.id === g.id); borr.id = g.id; i < 0 ? campanas.unshift(g) : campanas.splice(i, 1, g); return g; };
  const previa = () => { const i = document.getElementById("previa"); if (i) i.srcdoc = correoHTML(borr, "Camila"); const n = document.getElementById("n-seg"); if (n) n.textContent = `${avisables(borr.segmento).length} de ${grupo(borr.segmento).length} aceptan correos`; };

  /* ---------- Analítica ---------- */
  const PAGS = { inicio: "Inicio", modelos: "Modelos", modelo: "Ficha de un modelo", probador: "Probador", packs: "Packs", "como-comprar": "Cómo comprar", local: "Cómo llegar", privacidad: "Privacidad", cuenta: "Cuenta" };
  const cargaAna = async () => { ana = null; try { ana = await Back.analitica(dias) || { dias: [], tipos: {}, paginas: [], modelos: [], sesiones: 0 }; } catch { ana = { error: true }; } if (vista === "analitica") document.getElementById("vista").innerHTML = VISTAS.analitica(); };

  const VISTAS = {
    resumen: () => `<div class="cifras"><div><b class="num">${cots.filter(c => c.estado === "nueva").length}</b>cotizaciones por responder</div><div><b class="num">${clientes.length}</b>cuentas creadas</div><div><b class="num">${conCorreo.length}</b>aceptan correos</div><div><b class="num">${TODOS.filter(m => !m.oculto).length}</b>modelos visibles</div></div>
      <p class="suave">Las cotizaciones se anotan cuando alguien con cuenta envía su lista por WhatsApp. Las que llegan sin cuenta se ven solo en WhatsApp.</p>`,
    modelos: () => { const l = TODOS.filter(m => (cat === "todos" || m.k === cat) && (!busca || (m.id + " " + (m.nombre || "")).toLowerCase().includes(busca))), p = pendientes();
      return `${p.length ? `<div class="tareas"><b>Modelos nuevos que esperan su 3D y su lugar en el probador</b><ul>${p.map(t => `<li><b class="num">${esc(t.modelo)}${t.estado === "avisada" ? " · aviso enviado" : ""}</b><a class="btn" href="${instrucciones(t.modelo)}" data-aviso="${t.id}">Enviar instrucciones por correo</a><button class="btn" type="button" data-tarea="${t.id}">Marcar como lista</button></li>`).join("")}</ul></div>` : ""}
      <div class="barra-admin"><button class="btn lleno mas" type="button" id="nuevo" aria-label="Crear un modelo nuevo" title="Crear un modelo nuevo">+</button><input class="busca" id="busca" type="search" placeholder="Buscar por código o nombre" aria-label="Buscar modelo" value="${esc(busca)}"><select class="busca" id="cat" aria-label="Categoría" style="max-width:220px"><option value="todos">Todas las categorías</option>${CATS.map(c => `<option value="${c.k}"${c.k === cat ? " selected" : ""}>${c.n}</option>`).join("")}</select><span class="suave num">${l.length} modelos</span></div>
      <div class="tabla-caja"><table class="tabla"><thead><tr><th>Foto</th><th>Código</th><th>Nombre</th><th>Precio desde</th><th>Destacado</th><th>Oculto</th><th></th></tr></thead><tbody>${l.slice(0, 40).map(m => `<tr data-id="${m.id}"><td><img src="${m.f}" alt="" loading="lazy"></td><td class="num"><a href="${enlace(m.id)}">${m.id}</a><br><small class="suave">${m.l}${m.nuevo ? " · nuevo" : ""}</small></td>
        <td><input type="text" name="nombre" aria-label="Nombre de ${m.id}" value="${esc(m.nombre || "")}" placeholder="Modelo ${m.id}"></td><td><input type="number" name="precio" aria-label="Precio de ${m.id}" min="0" step="10" inputmode="numeric" value="${m.precio || ""}" placeholder="Cotizar"></td>
        <td><input type="checkbox" name="destacado" aria-label="Destacar ${m.id}"${m.destacado ? " checked" : ""}></td><td><input type="checkbox" name="oculto" aria-label="Ocultar ${m.id}"${m.oculto ? " checked" : ""}></td><td><button class="btn" type="button" data-guarda>Guardar</button></td></tr>`).join("")}</tbody></table></div>${l.length > 40 ? `<p class="suave" style="margin-top:12px">Se muestran 40. Usa el buscador o la categoría para ver el resto.</p>` : ""}`; },
    cotizaciones: () => cots.length ? `<div class="tabla-caja"><table class="tabla"><thead><tr><th>Fecha</th><th>Cliente</th><th>Modelos</th><th>Estado</th></tr></thead><tbody>${cots.map(c => `<tr><td class="num">${fecha(c.creado)}</td><td>${esc(c.email || "")}</td><td>${c.modelos.map(esc).join(", ")}</td><td><select data-cot="${c.id}" aria-label="Estado">${EST.map(e => `<option${e === c.estado ? " selected" : ""}>${e}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>` : `<p class="suave">Todavía no hay cotizaciones anotadas.</p>`,
    clientes: () => `<div class="barra-admin"><button class="btn lleno" type="button" id="csv"${conCorreo.length ? "" : " disabled"}>Descargar quienes aceptan correos (CSV)</button><span class="suave">${conCorreo.length} de ${clientes.length}</span></div>
      ${clientes.length ? `<div class="tabla-caja"><table class="tabla"><thead><tr><th>Nombre</th><th>Correo</th><th>Teléfono</th><th>Región</th><th>Correos</th><th>Desde</th></tr></thead><tbody>${clientes.map(c => `<tr><td>${esc(c.nombre)}</td><td>${esc(c.email)}</td><td class="num">${esc(c.telefono)}</td><td>${esc(c.region)}</td><td>${c.correos ? "Sí, " + fecha(c.correos_fecha) : "No"}</td><td class="num">${fecha(c.creado)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="suave">Todavía no hay cuentas creadas.</p>`}
      <p class="suave" style="margin-top:14px">El archivo solo incluye a quienes marcaron la casilla de correos. No le escribas con promociones al resto.</p>`,
    analitica: () => { const sel = `<div class="barra-admin"><select class="busca" id="dias" aria-label="Período" style="max-width:220px">${[[7, "Últimos 7 días"], [30, "Últimos 30 días"], [90, "Últimos 90 días"]].map(o => `<option value="${o[0]}"${o[0] === dias ? " selected" : ""}>${o[1]}</option>`).join("")}</select></div>`;
      if (!ana) return sel + `<p class="suave">Cargando las cifras.</p>`;
      if (ana.error) return sel + `<p class="suave">No pudimos leer las cifras. Recarga la página.</p>`;
      const t = ana.tipos || {}, vis = t.visita || 0, contactos = (t.whatsapp || 0) + (t.cotizacion || 0), porDia = Object.fromEntries(ana.dias.map(d => [String(d.dia).slice(0, 10), d]));
      const serie = Array.from({ length: dias }, (_, i) => { const k = new Date(Date.now() - (dias - 1 - i) * 864e5).toLocaleDateString("sv-SE", { timeZone: "America/Santiago" }); return { k, n: (porDia[k] || {}).visitas || 0 }; }), max = Math.max(1, ...serie.map(d => d.n)), corta = k => k.slice(8) + "/" + k.slice(5, 7);
      if (!vis && !contactos) return sel + `<p class="suave">Todavía no hay visitas anotadas en este período. Las cifras aparecen a medida que la gente entra al sitio; el panel y quienes administran no se cuentan.</p>`;
      return sel + `<div class="cifras cinco"><div><b class="num">${ana.sesiones}</b>visitas</div><div><b class="num">${vis}</b>páginas vistas</div><div><b class="num">${t.lista || 0}</b>modelos sumados a una lista</div><div><b class="num">${t.whatsapp || 0}</b>toques a WhatsApp</div><div><b class="num">${t.cotizacion || 0}</b>listas enviadas a cotizar</div></div>
      <div class="barras"><h3>Páginas vistas por día</h3><ol aria-label="Páginas vistas por día">${serie.map(d => `<li title="${corta(d.k)}: ${d.n}"><span style="height:${Math.round(d.n / max * 100)}%"></span></li>`).join("")}</ol><p class="pie-barras num"><span>${corta(serie[0].k)}</span><span>día con más páginas vistas: ${max}</span><span>${corta(serie[dias - 1].k)}</span></p></div>
      <p class="suave" style="margin-bottom:18px">De cada 100 visitas, <b class="num">${ana.sesiones ? Math.round(contactos / ana.sesiones * 100) : 0}</b> terminan en WhatsApp o en una lista enviada.</p>
      <div class="dos-tablas"><div><h3>Páginas más vistas</h3><div class="tabla-caja"><table class="tabla"><thead><tr><th>Página</th><th>Vistas</th></tr></thead><tbody>${ana.paginas.map(p => `<tr><td>${esc(PAGS[p.pagina] || p.pagina)}</td><td class="num">${p.n}</td></tr>`).join("")}</tbody></table></div></div>
      <div><h3>Modelos que más interesan</h3>${ana.modelos.length ? `<div class="tabla-caja"><table class="tabla"><thead><tr><th>Modelo</th><th>Fichas vistas</th><th>A una lista</th></tr></thead><tbody>${ana.modelos.map(m => `<tr><td class="num"><a href="${enlace(m.modelo)}">${esc(m.modelo)}</a></td><td class="num">${m.vistas}</td><td class="num">${m.lista}</td></tr>`).join("")}</tbody></table></div>` : `<p class="suave">Todavía nadie abrió una ficha.</p>`}</div></div>
      <p class="suave" style="margin-top:16px">Medición propia y anónima: sin cookies y sin datos personales. Una visita es una pestaña abierta en el sitio.</p>`; },
    correos: () => `<h2 style="margin-top:0">Embudos</h2><ul class="embudos">${SEG.map(g => `<li><b>${g[1]}</b><span class="num">${grupo(g[0]).length}</span><small>${g[2]} Aceptan correos: <span class="num">${avisables(g[0]).length}</span>.</small><button class="btn" type="button" data-seg="${g[0]}">Escribirles</button></li>`).join("")}</ul>
      <h2>Redactar un correo</h2><div class="redactor"><form id="f-correo">
        <div class="campo"><label for="segmento">Para</label><select id="segmento" name="segmento">${SEG.map(g => `<option value="${g[0]}"${g[0] === borr.segmento ? " selected" : ""}>${g[1]}</option>`).join("")}</select><small id="n-seg"></small></div>
        <div class="campo"><label for="asunto">Asunto</label><input id="asunto" name="asunto" maxlength="90" value="${esc(borr.asunto)}"></div>
        <div class="campo"><label for="cuerpo">Mensaje</label><textarea id="cuerpo" name="cuerpo" rows="9">${esc(borr.cuerpo)}</textarea><small>{nombre} se cambia por el nombre de cada persona. Una línea en blanco separa los párrafos.</small></div>
        <div class="campo"><label for="boton">Texto del botón</label><input id="boton" name="boton" maxlength="40" value="${esc(borr.boton)}"></div>
        <div class="campo"><label for="enlace">Adónde lleva el botón</label><input id="enlace" name="enlace" value="${esc(borr.enlace)}"><small>Una página del sitio (modelos.html) o una dirección completa.</small></div>
        <label class="marca-fila"><input type="checkbox" name="automatico"${borr.automatico ? " checked" : ""}><span>Enviarlo solo, una vez por persona, a quien entre en este grupo. <small class="suave">No aplica a «Todos».</small></span></label>
        <div class="acciones"><button class="btn lleno" type="button" id="c-guarda">Guardar borrador</button><button class="btn" type="button" id="c-prueba">Enviarme una prueba</button><button class="btn" type="button" id="c-envia">Enviar a este grupo</button></div>
        <div class="acciones"><button class="btn" type="button" id="c-html">Copiar el correo (HTML)</button><button class="btn" type="button" id="c-csv">Descargar destinatarios</button></div>
      </form><iframe id="previa" title="Vista previa del correo" sandbox=""></iframe></div>
      ${campanas.length ? `<h2>Correos guardados</h2><div class="tabla-caja"><table class="tabla"><thead><tr><th>Fecha</th><th>Asunto</th><th>Para</th><th>Estado</th><th></th></tr></thead><tbody>${campanas.map(c => `<tr><td class="num">${fecha(c.creado)}</td><td>${esc(c.asunto)}</td><td>${esc((SEG.find(g => g[0] === c.segmento) || SEG[0])[1])}</td><td>${c.automatico ? "Automático" : c.estado === "enviada" ? "Enviado" : "Borrador"}</td><td><button class="btn" type="button" data-camp="${c.id}">Abrir</button></td></tr>`).join("")}</tbody></table></div>` : ""}
      <div class="texto" style="max-width:none;margin-top:26px"><h2>Cómo se envía</h2><ul><li>Guarda el correo, envíate una prueba y después envíalo al grupo. Sale desde la cuenta de Brevo de la óptica (hasta 300 correos al día en el plan gratis).</li><li>Solo entran quienes aceptaron correos. Cada correo lleva el nombre de la óptica y el enlace para darse de baja.</li><li>Máximo 2 correos al mes por persona. Un solo tema y un solo botón por correo.</li><li>Con la casilla de envío automático, el correo sale solo una vez al día y una sola vez por persona: lista sin cotizar a los 3 días, cotización sin compra a los 3, cuenta sin lista a los 2, después de la compra a los 7.</li><li>Revisar con asesoría legal el aviso de privacidad y el consentimiento (Ley 19.496 y Ley 21.719).</li></ul></div>`
  };
  const FORM = () => `<dialog id="nuevo-dlg" aria-labelledby="nuevo-t"><form class="formu" id="f-nuevo">
    <h3 id="nuevo-t">Modelo nuevo</h3><p class="suave">Crea la ficha y queda publicada al tiro. El modelo 3D y el probador se suman después.</p>
    <div class="dos"><div class="campo"><label for="n-cat">Categoría</label><select id="n-cat" name="categoria">${CATS.map(c => `<option value="${c.k}">${c.n}</option>`).join("")}</select></div>
    <div class="campo"><label for="n-id">Código</label><input id="n-id" name="codigo" readonly value="${sigue(CATS[0].k)}"></div></div>
    <div class="campo"><label for="n-nombre">Nombre</label><input id="n-nombre" name="nombre" maxlength="60" required placeholder="Redondo verde transparente"></div>
    <div class="campo"><label for="n-precio">Precio desde, con cristales</label><input id="n-precio" name="precio" type="number" min="0" step="10" inputmode="numeric"><small>Déjalo vacío para que diga «Cotiza con tu receta».</small></div>
    <div class="campo"><label for="n-desc">Descripción</label><textarea id="n-desc" name="descripcion" rows="3" maxlength="400" placeholder="Material, color, para quién es."></textarea></div>
    <div class="campo"><label for="n-foto">Foto del marco</label><input id="n-foto" name="foto" type="file" accept="image/*" required><small>De frente y con fondo claro. Se ajusta sola al tamaño del catálogo.</small><img class="vista-foto" id="n-vista" alt="" hidden></div>
    <p class="mensaje" id="n-msj" role="alert"></p>
    <div class="acciones" style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn lleno" type="submit">Crear la ficha</button><button class="btn" type="button" data-cierra>Cancelar</button></div>
    <button class="cerrar" type="button" data-cierra aria-label="Cerrar">${X}</button></form></dialog>`;
  const TABS = [["resumen", "Resumen"], ["modelos", "Modelos"], ["cotizaciones", "Cotizaciones"], ["clientes", "Clientes"], ["analitica", "Analítica"], ["correos", "Correos"]];
  const pinta = () => {
    main.innerHTML = (Back.demo ? `<div class="demo"><div class="ancho">Demostración: los cambios se guardan solo en este navegador y cualquiera puede abrir este panel. Con el backend real, se entra con contraseña.</div></div>` : "") + cab("Panel de la óptica") +
      `<section class="fondo-sup"><div class="ancho"><div class="pestanas" role="tablist">${TABS.map(v => `<button class="btn" role="tab" type="button" data-vista="${v[0]}" aria-selected="${v[0] === vista}">${v[1]}</button>`).join("")}<button class="btn" type="button" id="salir" style="margin-left:auto">Cerrar sesión</button></div>
      <p class="mensaje" id="msj" role="status"></p><div id="vista">${VISTAS[vista]()}</div></div></section>` + FORM();
    if (vista === "correos") previa();
  };
  const aviso = (t, ok) => { const m = document.getElementById("msj"); m.textContent = t; m.classList.toggle("ok", !!ok); };
  const repinta = () => { document.getElementById("vista").innerHTML = VISTAS[vista](); if (vista === "correos") previa(); };
  main.addEventListener("click", async ev => {
    const b = ev.target.closest("[data-vista], [data-guarda], [data-tarea], [data-aviso], [data-seg], [data-camp], #salir, #csv, #nuevo, #c-guarda, #c-prueba, #c-envia, #c-html, #c-csv"); if (!b) return;
    try {
      if (b.dataset.vista) { vista = b.dataset.vista; pinta(); if (vista === "analitica" && !ana) cargaAna(); }
      else if (b.id === "salir") { await Back.sale(); location.reload(); }
      else if (b.id === "csv") csv("clientes-correos.csv", "correo,nombre,region,acepto_el", conCorreo.map(c => [c.email, c.nombre, c.region, c.correos_fecha]));
      else if (b.id === "nuevo") { const d = document.getElementById("nuevo-dlg"); d.querySelector("form").reset(); d.querySelector("#n-id").value = sigue(d.querySelector("#n-cat").value); d.querySelector("#n-vista").hidden = true; d.querySelector("#n-msj").textContent = ""; d.showModal(); }
      else if (b.dataset.aviso) { const t = tareas.find(x => String(x.id) === b.dataset.aviso); if (t && t.estado === "pendiente") { t.estado = "avisada"; Back.estadoTarea(t.id, "avisada").catch(() => {}); } }
      else if (b.dataset.tarea) { const t = tareas.find(x => String(x.id) === b.dataset.tarea); await Back.estadoTarea(t.id, "lista"); t.estado = "lista"; repinta(); aviso("Tarea cerrada: " + t.modelo + ".", true); }
      else if (b.dataset.seg) { borr = plantilla(b.dataset.seg); repinta(); document.getElementById("f-correo").scrollIntoView({ behavior: "smooth", block: "start" }); }
      else if (b.dataset.camp) { const c = campanas.find(x => String(x.id) === b.dataset.camp); borr = { id: c.id, asunto: c.asunto, cuerpo: c.cuerpo, boton: c.boton, enlace: c.enlace, segmento: c.segmento, automatico: !!c.automatico }; repinta(); document.getElementById("f-correo").scrollIntoView({ behavior: "smooth", block: "start" }); }
      else if (b.id === "c-guarda") { await guardaBorr(); repinta(); aviso(borr.automatico ? "Guardado. Saldrá solo, una vez por persona." : "Borrador guardado.", true); }
      else if (b.id === "c-prueba") { const g = await guardaBorr(); await Back.correo({ accion: "campana", id: g.id, prueba: true }); repinta(); aviso("Prueba enviada a tu correo.", true); }
      else if (b.id === "c-envia") { leeBorr(); const n = avisables(borr.segmento).length; if (!n) return aviso("En este grupo nadie acepta correos todavía."); if (!confirm(`Se enviará «${borr.asunto}» a ${n} ${n === 1 ? "persona" : "personas"}. ¿Enviar ahora?`)) return; const g = await guardaBorr(), r = await Back.correo({ accion: "campana", id: g.id }); g.estado = "enviada"; repinta(); aviso(`Correo enviado a ${r.enviados} ${r.enviados === 1 ? "persona" : "personas"}.`, true); }
      else if (b.id === "c-html") { leeBorr(); await navigator.clipboard.writeText(correoHTML(borr, "{{ contact.NOMBRE }}")); aviso("Correo copiado. Pégalo en la herramienta de correo como HTML.", true); }
      else if (b.id === "c-csv") { leeBorr(); const l = avisables(borr.segmento); if (!l.length) return aviso("En este grupo nadie acepta correos todavía."); csv("destinatarios-" + borr.segmento + ".csv", "EMAIL,NOMBRE", l.map(c => [c.email, c.nombre])); }
      else { const tr = b.closest("tr"), id = tr.dataset.id, v = n => tr.querySelector(`[name=${n}]`), a = { nombre: v("nombre").value.trim() || null, precio: v("precio").value === "" ? null : Math.max(0, Math.round(+v("precio").value)), destacado: v("destacado").checked, oculto: v("oculto").checked };
        await Back.guardaModelo(id, a); aj[id] = { ...aj[id], ...a }; const m = modelo(id); m.nombre = a.nombre || undefined; m.precio = a.precio ?? CATS.find(c => c.k === m.k).precio; m.destacado = a.destacado; m.oculto = a.oculto; aviso("Guardado: " + id + ".", true); }
    } catch (err) { aviso(err.message); }
  });
  main.addEventListener("submit", async ev => {
    if (!ev.target.matches("#f-nuevo")) return; ev.preventDefault();
    const f = ev.target, e = f.elements, msj = f.querySelector("#n-msj"), bot = f.querySelector("[type=submit]"), id = sigue(e.categoria.value);
    bot.disabled = true; msj.textContent = "";
    try {
      const foto = await fotoLista(e.foto.files[0], Back.demo ? 480 : 800, Back.demo ? 360 : 600).catch(() => { throw new Error("No pudimos leer esa foto. Prueba con un JPG o un PNG."); });
      const fila = await Back.creaModelo({ id, categoria: e.categoria.value, nombre: e.nombre.value.trim(), precio: e.precio.value === "" ? null : Math.max(0, Math.round(+e.precio.value)), descripcion: e.descripcion.value.trim() || null }, foto);
      aj[id] = fila; aplicaAjustes(aj); if (!Back.demo) tareas.unshift(...(await Back.tareas().catch(nada)).filter(t => !tareas.some(x => x.id === t.id))); else tareas.splice(0, tareas.length, ...await Back.tareas());
      f.closest("dialog").close(); vista = "modelos"; busca = ""; cat = "todos"; pinta(); const avisado = await Back.correo({ accion: "aviso", modelo: id }).then(() => true, () => false); if (avisado) { const t = tareas.find(x => x.modelo === id); if (t) t.estado = "avisada"; pinta(); }
      aviso(avisado ? `Ficha creada: ${id}. Las instrucciones para su modelo 3D ya salieron por correo.` : `Ficha creada: ${id}. Falta avisar para su modelo 3D: usa «Enviar instrucciones por correo».`, true);
    } catch (err) { msj.textContent = err.message; } finally { bot.disabled = false; }
  });
  main.addEventListener("change", async ev => { const t = ev.target;
    if (t.id === "cat") { cat = t.value; repinta(); }
    else if (t.id === "dias") { dias = +t.value; repinta(); cargaAna(); }
    else if (t.id === "n-cat") document.getElementById("n-id").value = sigue(t.value);
    else if (t.id === "n-foto") { const v = document.getElementById("n-vista"), a = t.files[0]; v.hidden = !a; if (a) { v.onload = () => URL.revokeObjectURL(v.src); v.src = URL.createObjectURL(a); } }
    else if (t.id === "segmento") { leeBorr(); previa(); }
    else if (t.dataset.cot) { try { await Back.estadoCotizacion(isNaN(+t.dataset.cot) ? t.dataset.cot : +t.dataset.cot, t.value); cots.find(c => String(c.id) === t.dataset.cot).estado = t.value; aviso("Estado actualizado.", true); } catch (err) { aviso(err.message); } } });
  main.addEventListener("input", ev => { const t = ev.target;
    if (t.closest("#f-correo")) { leeBorr(); previa(); return; }
    if (t.id !== "busca") return; busca = t.value.trim().toLowerCase(); const p = t.selectionStart; repinta(); const n = document.getElementById("busca"); n.focus(); n.setSelectionRange(p, p); });
  pinta();
})();
