/* Panel de administración: catálogo, cotizaciones, clientes y plan de correos. Con el backend real, solo entra quien esté en la tabla "admins". */
(async () => {
  const main = document.getElementById("pagina"), cab = (t, b) => `<div class="cabeza"><div class="ancho"><p class="migas"><a href="./">Inicio</a><span>Administración</span></p><h1>${t}</h1>${b ? `<p>${b}</p>` : ""}</div></div>`;
  const s = await listo;
  if (!s || !s.admin) {
    main.innerHTML = cab("Administración", "Zona para quienes atienden la óptica.") + `<section><div class="ancho estrecho" style="margin-left:max(0px,calc((100% - var(--ancho,1120px))/2))">${Back.demo
      ? `<p>En la demostración no hay contraseña: el panel se abre para que veas cómo funciona. Los cambios se guardan solo en este navegador.</p><button class="btn lleno" type="button" id="demo-admin">Abrir el panel de demostración</button>`
      : `<p>${s ? "Tu cuenta no tiene permiso de administración." : "Entra con la cuenta de administración."}</p><a class="btn lleno" href="cuenta.html">${s ? "Ir a mi cuenta" : "Entrar"}</a>`}</div></section>`;
    const b = document.getElementById("demo-admin"); if (b) b.onclick = async () => { await Back.entraAdmin(); location.reload(); };
    return;
  }
  const [clientes, cots] = await Promise.all([Back.clientes().catch(() => []), Back.todasCotizaciones().catch(() => [])]);
  let aj = await Back.ajustes().catch(() => ({})), vista = "resumen", busca = "", cat = "todos";
  const fecha = f => f ? new Date(f).toLocaleDateString("es-CL") : "", EST = ["nueva", "cotizada", "vendida", "cerrada"], conCorreo = clientes.filter(c => c.correos);
  const VISTAS = {
    resumen: () => `<div class="cifras"><div><b class="num">${cots.filter(c => c.estado === "nueva").length}</b>cotizaciones por responder</div><div><b class="num">${clientes.length}</b>cuentas creadas</div><div><b class="num">${conCorreo.length}</b>aceptan correos</div><div><b class="num">${TODOS.filter(m => !m.oculto).length}</b>modelos visibles</div></div>
      <p class="suave">Las cotizaciones se anotan cuando alguien con cuenta envía su lista por WhatsApp. Las que llegan sin cuenta se ven solo en WhatsApp.</p>`,
    modelos: () => { const l = TODOS.filter(m => (cat === "todos" || m.k === cat) && (!busca || (m.id + " " + (m.nombre || "")).toLowerCase().includes(busca)));
      return `<div class="barra-admin"><input class="busca" id="busca" type="search" placeholder="Buscar por código o nombre" aria-label="Buscar modelo" value="${esc(busca)}"><select class="busca" id="cat" aria-label="Categoría" style="max-width:220px"><option value="todos">Todas las categorías</option>${CATS.map(c => `<option value="${c.k}"${c.k === cat ? " selected" : ""}>${c.n}</option>`).join("")}</select><span class="suave num">${l.length} modelos</span></div>
      <div class="tabla-caja"><table class="tabla"><thead><tr><th>Foto</th><th>Código</th><th>Nombre</th><th>Precio desde</th><th>Destacado</th><th>Oculto</th><th></th></tr></thead><tbody>${l.slice(0, 40).map(m => `<tr data-id="${m.id}"><td><img src="${m.f}" alt="" loading="lazy"></td><td class="num"><a href="${enlace(m.id)}">${m.id}</a><br><small class="suave">${m.l}</small></td>
        <td><input type="text" name="nombre" aria-label="Nombre de ${m.id}" value="${esc(m.nombre || "")}" placeholder="Modelo ${m.id}"></td><td><input type="number" name="precio" aria-label="Precio de ${m.id}" min="0" step="10" inputmode="numeric" value="${m.precio || ""}" placeholder="Cotizar"></td>
        <td><input type="checkbox" name="destacado" aria-label="Destacar ${m.id}"${m.destacado ? " checked" : ""}></td><td><input type="checkbox" name="oculto" aria-label="Ocultar ${m.id}"${m.oculto ? " checked" : ""}></td><td><button class="btn" type="button" data-guarda>Guardar</button></td></tr>`).join("")}</tbody></table></div>${l.length > 40 ? `<p class="suave" style="margin-top:12px">Se muestran 40. Usa el buscador o la categoría para ver el resto.</p>` : ""}`; },
    cotizaciones: () => cots.length ? `<div class="tabla-caja"><table class="tabla"><thead><tr><th>Fecha</th><th>Cliente</th><th>Modelos</th><th>Estado</th></tr></thead><tbody>${cots.map(c => `<tr><td class="num">${fecha(c.creado)}</td><td>${esc(c.email || "")}</td><td>${c.modelos.map(esc).join(", ")}</td><td><select data-cot="${c.id}" aria-label="Estado">${EST.map(e => `<option${e === c.estado ? " selected" : ""}>${e}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>` : `<p class="suave">Todavía no hay cotizaciones anotadas.</p>`,
    clientes: () => `<div class="barra-admin"><button class="btn lleno" type="button" id="csv"${conCorreo.length ? "" : " disabled"}>Descargar quienes aceptan correos (CSV)</button><span class="suave">${conCorreo.length} de ${clientes.length}</span></div>
      ${clientes.length ? `<div class="tabla-caja"><table class="tabla"><thead><tr><th>Nombre</th><th>Correo</th><th>Teléfono</th><th>Región</th><th>Correos</th><th>Desde</th></tr></thead><tbody>${clientes.map(c => `<tr><td>${esc(c.nombre)}</td><td>${esc(c.email)}</td><td class="num">${esc(c.telefono)}</td><td>${esc(c.region)}</td><td>${c.correos ? "Sí, " + fecha(c.correos_fecha) : "No"}</td><td class="num">${fecha(c.creado)}</td></tr>`).join("")}</tbody></table></div>` : `<p class="suave">Todavía no hay cuentas creadas.</p>`}
      <p class="suave" style="margin-top:14px">El archivo solo incluye a quienes marcaron la casilla de correos. No le escribas con promociones al resto.</p>`,
    correos: () => `<div class="texto" style="max-width:none"><p style="max-width:68ch">Plan de correos para cuando el backend esté activo. Se escribe solo a quienes aceptaron, siempre con el nombre de la óptica y un enlace para darse de baja.</p>
      <h2>Automáticos</h2><ul class="plan" style="list-style:none;padding:0">
        <li><b>Bienvenida</b>Al crear la cuenta: cómo cotizar en 4 pasos, los packs y el probador.<small>Envío: inmediato · Meta: primera cotización</small></li>
        <li><b>Lista sin cotizar</b>Guardó modelos y no envió la lista: se los recordamos con sus fotos y el botón de WhatsApp.<small>Envío: a los 3 días, una sola vez</small></li>
        <li><b>Después de la compra</b>Cuidados del lente, la boleta para el reembolso y la invitación a opinar en Google.<small>Envío: 7 días después de marcar «vendida»</small></li>
        <li><b>Tu receta cumple un año</b>Para quienes anotaron la fecha: recordatorio de control y modelos nuevos.<small>Envío: a los 11 meses de la fecha de la receta</small></li></ul>
      <h2>Campañas del año</h2><ul class="plan" style="list-style:none;padding:0">
        <li><b>Marzo · Vuelta a clases</b>Packs de 2 lentes y filtro azul para pantallas.</li><li><b>Mayo · Día de la Madre</b>Marcos con color y regalo con receta pendiente.</li>
        <li><b>Junio y octubre · Cyber</b>Una oferta clara por evento, con fecha de término real.</li><li><b>Septiembre a diciembre</b>Deportivos y clip on para el sol; regalos de Navidad.</li></ul>
      <h2>Reglas</h2><ul><li>Máximo 2 correos al mes por persona, más los automáticos.</li><li>Un solo tema y un solo botón por correo: casi siempre WhatsApp.</li><li>Medir aperturas, clics y cotizaciones por campaña; sacar de la lista a quien no abre en 6 meses.</li><li>Herramienta sugerida: Brevo o similar, con doble confirmación y baja automática. Al principio basta subir el CSV de «Clientes» antes de cada envío.</li><li>Revisar con asesoría legal el aviso de privacidad y el consentimiento (Ley 19.496 y la nueva ley de datos personales, Ley 21.719).</li></ul></div>`
  };
  const pinta = () => {
    main.innerHTML = (Back.demo ? `<div class="demo"><div class="ancho">Demostración: los cambios se guardan solo en este navegador y cualquiera puede abrir este panel. Con el backend real, se entra con contraseña.</div></div>` : "") + cab("Panel de la óptica") +
      `<section class="fondo-sup"><div class="ancho"><div class="pestanas" role="tablist">${[["resumen", "Resumen"], ["modelos", "Modelos"], ["cotizaciones", "Cotizaciones"], ["clientes", "Clientes"], ["correos", "Correos"]].map(v => `<button class="btn" role="tab" type="button" data-vista="${v[0]}" aria-selected="${v[0] === vista}">${v[1]}</button>`).join("")}<button class="btn" type="button" id="salir" style="margin-left:auto">Cerrar sesión</button></div>
      <p class="mensaje" id="msj" role="status"></p><div id="vista">${VISTAS[vista]()}</div></div></section>`;
  };
  const aviso = (t, ok) => { const m = document.getElementById("msj"); m.textContent = t; m.classList.toggle("ok", !!ok); };
  main.addEventListener("click", async ev => {
    const b = ev.target.closest("[data-vista], [data-guarda], #salir, #csv"); if (!b) return;
    if (b.dataset.vista) { vista = b.dataset.vista; pinta(); }
    else if (b.id === "salir") { await Back.sale(); location.reload(); }
    else if (b.id === "csv") { const f = v => '"' + String(v ?? "").replace(/"/g, '""') + '"', u = URL.createObjectURL(new Blob(["\ufeff" + ["correo,nombre,region,acepto_el"].concat(conCorreo.map(c => [c.email, c.nombre, c.region, c.correos_fecha].map(f).join(","))).join("\r\n")], { type: "text/csv" })), a = document.createElement("a"); a.href = u; a.download = "clientes-correos.csv"; a.click(); URL.revokeObjectURL(u); }
    else { const tr = b.closest("tr"), id = tr.dataset.id, v = n => tr.querySelector(`[name=${n}]`), a = { nombre: v("nombre").value.trim() || null, precio: v("precio").value === "" ? null : Math.max(0, Math.round(+v("precio").value)), destacado: v("destacado").checked, oculto: v("oculto").checked };
      try { await Back.guardaModelo(id, a); aj[id] = a; const m = modelo(id); m.nombre = a.nombre || undefined; m.precio = a.precio ?? CATS.find(c => c.k === m.k).precio; m.destacado = a.destacado; m.oculto = a.oculto; aviso("Guardado: " + id + ".", true); } catch (err) { aviso(err.message); } }
  });
  main.addEventListener("change", async ev => { const t = ev.target;
    if (t.id === "cat") { cat = t.value; document.getElementById("vista").innerHTML = VISTAS.modelos(); }
    else if (t.dataset.cot) { try { await Back.estadoCotizacion(isNaN(+t.dataset.cot) ? t.dataset.cot : +t.dataset.cot, t.value); cots.find(c => String(c.id) === t.dataset.cot).estado = t.value; aviso("Estado actualizado.", true); } catch (err) { aviso(err.message); } } });
  main.addEventListener("input", ev => { if (ev.target.id !== "busca") return; busca = ev.target.value.trim().toLowerCase(); const p = ev.target.selectionStart; document.getElementById("vista").innerHTML = VISTAS.modelos(); const n = document.getElementById("busca"); n.focus(); n.setSelectionRange(p, p); });
  pinta();
})();
