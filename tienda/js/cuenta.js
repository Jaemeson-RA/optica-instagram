/* Mi cuenta: entrar, crear cuenta, datos, consentimiento de correos, cotizaciones y eliminar la cuenta */
(async () => {
  const main = document.getElementById("pagina"), REGIONES = ["Arica y Parinacota", "Tarapacá", "Antofagasta", "Atacama", "Coquimbo", "Valparaíso", "Metropolitana", "O'Higgins", "Maule", "Ñuble", "Biobío", "La Araucanía", "Los Ríos", "Los Lagos", "Aysén", "Magallanes"];
  const cab = t => `<div class="cabeza"><div class="ancho"><p class="migas"><a href="./">Inicio</a><span>Mi cuenta</span></p><h1>${t}</h1></div></div>`;
  const aviso = (t, ok) => { const m = document.getElementById("msj"); m.textContent = t; m.classList.toggle("ok", !!ok); if (t) m.scrollIntoView({ block: "nearest" }); };
  const demo = Back.demo ? `<div class="demo"><div class="ancho">Demostración: la cuenta se guarda solo en este navegador y la contraseña no se comprueba. No uses una contraseña real.</div></div>` : "";

  const fuera = (modo = "entrar") => {
    const crear = modo === "crear";
    main.innerHTML = demo + cab(crear ? "Crear mi cuenta" : "Entrar a mi cuenta") + `<section class="fondo-sup"><div class="ancho"><div class="caja estrecho">
      <div class="pestanas" role="tablist"><button class="btn" role="tab" type="button" data-modo="entrar" aria-selected="${!crear}">Ya tengo cuenta</button><button class="btn" role="tab" type="button" data-modo="crear" aria-selected="${crear}">Crear cuenta</button></div>
      <p class="mensaje" id="msj" role="status"></p>
      <form id="f" novalidate>
        ${crear ? `<div class="campo"><label for="nombre">Nombre</label><input id="nombre" name="nombre" autocomplete="given-name" required></div>` : ""}
        <div class="campo"><label for="email">Correo</label><input id="email" name="email" type="email" autocomplete="email" inputmode="email" required></div>
        <div class="campo"><label for="clave">Contraseña</label><input id="clave" name="clave" type="password" autocomplete="${crear ? "new-password" : "current-password"}" minlength="8" required>${crear ? "<small>Mínimo 8 caracteres.</small>" : ""}</div>
        ${crear ? `<label class="marca-fila"><input type="checkbox" name="correos"><span>Quiero recibir correos con modelos nuevos y promociones. <small class="suave">Opcional. Puedes darte de baja cuando quieras.</small></span></label>
        <p class="suave" style="font-size:.9rem">Al crear la cuenta aceptas el uso de tus datos descrito en <a href="privacidad.html">Privacidad y correos</a>.</p>` : ""}
        <div class="acciones" style="margin-top:8px"><button class="btn lleno" type="submit">${crear ? "Crear mi cuenta" : "Entrar"}</button></div>
        ${crear ? "" : `<p style="margin:14px 0 0"><button class="enlace" type="button" id="olvido">Olvidé mi contraseña</button></p>`}
      </form>
      <p class="suave" style="margin:18px 0 0;font-size:.95rem">La cuenta es opcional: sirve para guardar tu lista y ver tus cotizaciones. Para cotizar basta WhatsApp.</p></div></div></section>`;
    main.querySelector(".pestanas").onclick = e => { const b = e.target.closest("[data-modo]"); if (b) fuera(b.dataset.modo); };
    const f = document.getElementById("f");
    f.onsubmit = async e => {
      e.preventDefault(); const v = Object.fromEntries(new FormData(f)), email = (v.email || "").trim().toLowerCase();
      if (!/^\S+@\S+\.\S+$/.test(email)) return aviso("Revisa el correo: parece incompleto.");
      if ((v.clave || "").length < 8) return aviso("La contraseña debe tener al menos 8 caracteres.");
      if (crear && !(v.nombre || "").trim()) return aviso("Escribe tu nombre.");
      const b = f.querySelector("[type=submit]"); b.disabled = true;
      try {
        if (crear) { const r = await Back.registra({ email, clave: v.clave, nombre: v.nombre.trim(), correos: !!v.correos }); if (r.confirmar) { f.reset(); return aviso("Te enviamos un correo para confirmar tu cuenta. Ábrelo y vuelve a entrar.", true); } }
        else await Back.entra(email, v.clave);
        location.reload();
      } catch (err) { aviso(err.message); } finally { b.disabled = false; }
    };
    const o = document.getElementById("olvido");
    if (o) o.onclick = async () => { const email = f.email.value.trim().toLowerCase(); if (!email) return aviso("Escribe tu correo arriba y vuelve a tocar «Olvidé mi contraseña»."); try { await Back.recupera(email); aviso(Back.demo ? "En la demostración no se envían correos." : "Si ese correo tiene cuenta, te llegará un enlace para cambiar la contraseña.", true); } catch (err) { aviso(err.message); } };
  };

  const dentro = async s => {
    const p = await Back.perfil() || {}, cots = await Back.cotizaciones().catch(() => []), EST = { nueva: "Recibida", cotizada: "Cotizada", vendida: "Comprada", cerrada: "Cerrada" };
    main.innerHTML = demo + cab("Hola" + (p.nombre ? ", " + esc(p.nombre.split(" ")[0]) : "")) + `<section class="fondo-sup"><div class="ancho dos">
      <div class="caja"><h2 style="font-size:1.5rem">Mis datos</h2><p class="mensaje" id="msj" role="status"></p>
        <form id="f">
          <div class="campo"><span>Correo</span><p style="margin:0">${esc(s.email)}</p></div>
          <div class="campo"><label for="nombre">Nombre</label><input id="nombre" name="nombre" autocomplete="name" value="${esc(p.nombre)}"></div>
          <div class="campo"><label for="telefono">Teléfono (opcional)</label><input id="telefono" name="telefono" type="tel" autocomplete="tel" inputmode="tel" value="${esc(p.telefono)}"></div>
          <div class="campo"><label for="region">Región (opcional)</label><select id="region" name="region"><option value="">Elegir</option>${REGIONES.map(r => `<option${r === p.region ? " selected" : ""}>${esc(r)}</option>`).join("")}</select></div>
          <div class="campo"><label for="receta">Fecha de mi última receta (opcional)</label><input id="receta" name="receta" type="date" value="${esc(p.receta || "")}"><small>Solo la fecha, para avisarte cuando cumpla un año. La receta misma no se guarda.</small></div>
          <label class="marca-fila"><input type="checkbox" name="correos"${p.correos ? " checked" : ""}><span>Quiero recibir correos con modelos nuevos y promociones.</span></label>
          <div class="acciones"><button class="btn lleno" type="submit">Guardar</button><button class="btn" type="button" id="salir">Cerrar sesión</button></div>
        </form></div>
      <div><div class="caja" style="margin-bottom:14px"><h2 style="font-size:1.5rem">Mi lista</h2><p class="suave" id="cuantos-l"></p><div class="acciones" style="margin-top:0"><button class="btn ver-lista" type="button">Mi lista</button><a class="btn" href="modelos.html">Ver modelos</a></div></div>
        <div class="caja" style="margin-bottom:14px"><h2 style="font-size:1.5rem">Mis cotizaciones</h2>${cots.length ? `<ul class="servicios">${cots.map(c => `<li><b>${new Date(c.creado).toLocaleDateString("es-CL")}</b><span>${c.modelos.map(esc).join(", ")} · ${EST[c.estado] || esc(c.estado)}</span></li>`).join("")}</ul>` : `<p class="suave" style="margin:0">Cuando envíes tu lista por WhatsApp con la sesión abierta, quedará anotada acá.</p>`}</div>
        <div class="caja"><h2 style="font-size:1.5rem">Eliminar mi cuenta</h2><p class="suave">Borra tus datos, tu lista guardada y tus cotizaciones. No se puede deshacer.</p><button class="btn" type="button" id="borrar">Eliminar mi cuenta</button></div></div></div></section>`;
    const cl = () => { document.getElementById("cuantos-l").textContent = LISTA.length ? `Tienes ${LISTA.length} modelo${LISTA.length > 1 ? "s" : ""} guardado${LISTA.length > 1 ? "s" : ""} en tu cuenta.` : "Todavía no guardas ningún modelo."; }; alCambiar.push(cl); cl(); pintaLista();
    const f = document.getElementById("f");
    f.onsubmit = async e => { e.preventDefault(); const v = Object.fromEntries(new FormData(f)); try { await Back.guardaPerfil({ nombre: v.nombre.trim(), telefono: v.telefono.trim(), region: v.region, receta: v.receta || null, correos: !!v.correos }); aviso("Datos guardados.", true); } catch (err) { aviso(err.message); } };
    document.getElementById("salir").onclick = async () => { await Back.sale(); location.reload(); };
    let seguro = false;
    document.getElementById("borrar").onclick = async e => { if (!seguro) { seguro = true; e.target.textContent = "Sí, eliminar todo"; e.target.classList.add("lleno"); return; } try { await Back.borraCuenta(); location.href = "./"; } catch (err) { aviso(err.message); } };
  };

  const s = await listo, tipo = await Back.tipoEnlace();
  if (s && (tipo === "recovery" || tipo === "invite")) {
    main.innerHTML = cab("Elige tu contraseña") + `<section class="fondo-sup"><div class="ancho"><div class="caja estrecho"><form id="f-clave" novalidate>
      <p>Cuenta: <b>${esc(s.email)}</b></p>
      <div class="campo"><label for="clave">Contraseña nueva</label><input id="clave" name="clave" type="password" autocomplete="new-password" minlength="8" required><small>Mínimo 8 caracteres.</small></div>
      <p class="mensaje" id="msj" role="status"></p><button class="btn lleno" type="submit">Guardar contraseña</button></form></div></div></section>`;
    document.getElementById("f-clave").onsubmit = async e => { e.preventDefault(); const c = e.target.clave.value; if (c.length < 8) return aviso("La contraseña debe tener al menos 8 caracteres."); try { await Back.cambiaClave(c); location.href = s.admin ? "admin.html" : "cuenta.html"; } catch (err) { aviso(err.message); } };
  }
  else if (!s) fuera(); else if (s.admin) { main.innerHTML = cab("Sesión de administración") + `<section><div class="ancho"><div class="acciones" style="margin:0"><a class="btn lleno" href="admin.html">Ir al panel</a><button class="btn" type="button" id="salir">Cerrar sesión</button></div></div></section>`; document.getElementById("salir").onclick = async () => { await Back.sale(); location.reload(); }; }
  else dentro(s);
})();
