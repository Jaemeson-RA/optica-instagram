/* Plantillas de posts e historias dibujadas en <canvas>. Sin dependencias.
   Todo se arma en el navegador: las fotos que sube el usuario no salen de su equipo. */
(function () {
  "use strict";

  /* Los mismos cuatro estilos de la maqueta web */
  const ESTILOS = {
    1: { n: "Clásica", fam: ["Playfair Display", "DM Sans"], claro: "#f6f3ec", medio: "#ece5d6", oscuro: "#16263a", tinta: "#16263a", suave: "#5b6878", acento: "#d9603b", sobre: "#ffffff", r: 28 },
    2: { n: "Minimal", fam: ["Inter", "Inter"], claro: "#ffffff", medio: "#f4f4f2", oscuro: "#111111", tinta: "#111111", suave: "#666666", acento: "#1d4ed8", sobre: "#ffffff", r: 0 },
    3: { n: "Boutique", fam: ["Playfair Display", "Montserrat"], claro: "#f1ebdf", medio: "#e2d6c0", oscuro: "#23402f", tinta: "#1f2b24", suave: "#66705f", acento: "#a8823a", sobre: "#ffffff", r: 4 },
    4: { n: "Vibrante", fam: ["Poppins", "Poppins"], claro: "#ffe28a", medio: "#ffd3df", oscuro: "#1a1a2e", tinta: "#1a1a2e", suave: "#55556b", acento: "#ff5c39", sobre: "#1a1a2e", r: 44 }
  };
  const ft = E => `"${E.fam[0]}", Georgia, serif`, fc = E => `"${E.fam[1]}", system-ui, sans-serif`;

  /* Bloques que se apilan de arriba hacia abajo */
  const T = {
    tag: x => ({ k: "tag", x }), gap: h => ({ k: "gap", h }), flex: () => ({ k: "flex", flex: 1 }), regla: () => ({ k: "regla", h: 6 }),
    t: (x, s, o) => ({ k: "t", x: String(x || ""), s, o: o || {} }), img: () => ({ k: "img", flex: 1 }), estrellas: () => ({ k: "estrellas", h: 64 }), btn: x => ({ k: "btn", x, h: 104 })
  };

  /* campos: [clave, etiqueta, texto de ejemplo, ¿varias líneas?] */
  const MODELOS = {
    oferta: { n: "Promoción", uso: "Ofertas con fecha de término. Escribe siempre hasta cuándo dura y qué incluye.",
      campos: [["a", "Etiqueta", "Solo esta semana"], ["b", "Titular", "20 % en lentes de sol"], ["c", "Condiciones", "Hasta el sábado 30 de enero o hasta agotar stock. Cristales con receta se cotizan aparte.", 1]],
      hacer: v => ({ fondo: "oscuro", b: [T.tag(v.a), T.gap(40), T.t(v.b, 124, { tit: 1, lineas: 4 }), T.gap(36), T.regla(), T.gap(36), T.t(v.c, 40, { sub: 1, lineas: 5 })] }) },
    consejo: { n: "Consejo de salud visual", uso: "Un dato útil por publicación. Son las que más se guardan y se comparten.",
      campos: [["a", "Etiqueta", "Consejo"], ["b", "Titular", "¿Cada cuánto conviene revisar la vista?"], ["c", "Texto", "Como referencia: adultos, cada uno o dos años; niños, antes de entrar al colegio. Tu oftalmólogo define la frecuencia.", 1]],
      hacer: v => ({ fondo: "claro", b: [T.tag(v.a), T.gap(40), T.t(v.b, 96, { tit: 1, lineas: 5 }), T.gap(36), T.regla(), T.gap(36), T.t(v.c, 42, { sub: 1, lineas: 6 })] }) },
    modelo: { n: "Marco nuevo", uso: "Un marco por imagen, con nombre, material y precio desde.", foto: 1,
      campos: [["a", "Nombre del modelo", "Modelo Ñuble"], ["b", "Detalle", "Carey · redondo · 3 colores"], ["c", "Precio", "Desde $39.990"]],
      hacer: v => ({ fondo: "claro", sinDecor: 1, b: [T.img(), T.gap(44), T.t(v.a, 72, { tit: 1, lineas: 2 }), T.gap(10), T.t(v.b, 36, { sub: 1, lineas: 2 }), T.gap(20), T.t(v.c, 48, { peso: 700, color: "acento", lineas: 1 })] }) },
    opinion: { n: "Opinión de cliente", uso: "Usa opiniones reales y pide permiso antes de publicar el nombre.",
      campos: [["b", "Opinión", "Me explicaron cada opción sin apuro y los lentes quedaron perfectos.", 1], ["c", "Quién lo dice", "Camila, vecina de {comuna}"]],
      hacer: v => ({ fondo: "medio", al: "centro", b: [T.estrellas(), T.gap(40), T.t(v.b ? "“" + v.b + "”" : "", 70, { tit: 1, lineas: 7 }), T.gap(44), T.t(v.c, 36, { sub: 1, lineas: 2 })] }) },
    portada: { n: "Portada de carrusel o Reel", uso: "La primera lámina: un número grande y una promesa clara.",
      campos: [["a", "Número", "3"], ["b", "Titular", "señales de que necesitas revisar tu vista"], ["c", "Pie", "Desliza para verlas"]],
      hacer: v => ({ fondo: "oscuro", b: [T.t(v.a, 400, { tit: 1, color: "acento", lineas: 1, min: 160, alto: .95 }), T.gap(10), T.t(v.b, 92, { tit: 1, lineas: 4 }), T.gap(44), T.t(v.c ? v.c + "  →" : "", 38, { peso: 700, sub: 1, lineas: 1 })] }) },
    aviso: { n: "Horario o aviso", uso: "Cambios de horario, feriados, vacaciones o un aviso del local.",
      campos: [["a", "Etiqueta", "Aviso"], ["b", "Titular", "Nuestro horario"], ["c", "Detalle", "{horario}", 1], ["d", "Pie", "Te esperamos en {direccion}"]],
      hacer: v => ({ fondo: "claro", b: [T.tag(v.a), T.gap(40), T.t(v.b, 104, { tit: 1, lineas: 3 }), T.gap(36), T.regla(), T.gap(40), T.t(v.c, 50, { peso: 700, lineas: 6 }), T.gap(30), T.t(v.d, 36, { sub: 1, lineas: 3 })] }) },
    foto: { n: "Foto con frase", uso: "Una buena foto del local, de un marco o de un cliente, con una frase corta encima.", foto: 1,
      campos: [["a", "Etiqueta", "Nuevo"], ["b", "Titular", "Llegaron los lentes de sol"], ["c", "Texto", "Con filtro UV400. Ven a probártelos."]],
      hacer: v => ({ fondo: "foto", b: [T.flex(), T.tag(v.a), T.gap(30), T.t(v.b, 104, { tit: 1, lineas: 3 }), T.gap(22), T.t(v.c, 40, { sub: 1, lineas: 3 })] }) },
    agenda: { n: "Llamado a agendar", uso: "Para cerrar un carrusel o como historia fija: una sola acción, por WhatsApp.",
      campos: [["a", "Titular", "¿Hace cuánto no revisas tu vista?"], ["b", "Texto", "Agenda tu hora y te atendemos sin apuro."], ["c", "Botón", "WhatsApp {whatsapp}"]],
      hacer: v => ({ fondo: "medio", al: "centro", b: [T.t(v.a, 100, { tit: 1, lineas: 4 }), T.gap(34), T.t(v.b, 42, { sub: 1, lineas: 3 }), T.gap(60), T.btn(v.c)] }) }
  };

  function partir(c, txt, maxW) {
    const out = [];
    String(txt).split("\n").forEach(par => {
      let l = "";
      par.trim().split(/\s+/).forEach(p => { const t = l ? l + " " + p : p; if (l && c.measureText(t).width > maxW) { out.push(l); l = p; } else l = t; });
      out.push(l);
    });
    return out;
  }
  function caja(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function cubrir(c, img, x, y, w, h, r) {
    const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height; if (!iw || !ih) return;
    const s = Math.max(w / iw, h / ih), dw = iw * s, dh = ih * s;
    c.save(); caja(c, x, y, w, h, r || 0); c.clip(); c.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); c.restore();
  }
  const espaciado = (c, n) => { if ("letterSpacing" in c) c.letterSpacing = n + "px"; };
  const fuente = (E, b, s) => `${b.o.tit ? 700 : (b.o.peso || 500)} ${s}px ${b.o.tit ? ft(E) : fc(E)}`;

  function medir(c, b, E, aw) {
    if (b.k === "t") {
      const max = b.o.lineas || 4, min = b.o.min || Math.round(b.s * .55); let s = b.s, L;
      for (;;) { c.font = fuente(E, b, s); L = partir(c, b.x, aw); if ((L.length <= max && L.every(l => c.measureText(l).width <= aw)) || s <= min) break; s -= 4; }
      if (L.length > max) { L = L.slice(0, max); L[max - 1] = L[max - 1].replace(/[\s.,;:]*$/, "") + "…"; }
      b.L = L; b.sz = s; b.lh = s * (b.o.alto || (b.o.tit ? 1.12 : 1.4)); b.h = b.x.trim() ? L.length * b.lh : 0;
    } else if (b.k === "tag") b.h = String(b.x || "").trim() ? 60 : 0;
    else if (b.k === "btn" && !String(b.x || "").trim()) b.h = 0;
  }

  function decorar(c, E, n, fondo, W, H, osc) {
    c.save();
    const circ = (x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); };
    if (n === 1) { c.strokeStyle = osc ? "rgba(255,255,255,.13)" : "rgba(22,38,58,.1)"; c.lineWidth = 9; circ(W - 250, 70, 150); c.stroke(); circ(W + 80, 70, 150); c.stroke(); c.beginPath(); c.moveTo(W - 100, 60); c.quadraticCurveTo(W - 85, 30, W - 70, 60); c.stroke(); }
    if (n === 2) { c.strokeStyle = osc ? "#fff" : E.tinta; c.lineWidth = 6; c.strokeRect(36, 36, W - 72, H - 72); }
    if (n === 3) { c.strokeStyle = E.acento; c.lineWidth = 3; c.strokeRect(40, 40, W - 80, H - 80); c.lineWidth = 1.5; c.strokeRect(54, 54, W - 108, H - 108); }
    if (n === 4) { c.fillStyle = osc ? "#3d5afe" : fondo === "medio" ? E.claro : E.medio; circ(W - 30, 50, 250); c.fill(); c.fillStyle = E.acento; circ(W - 330, 250, 42); c.fill(); }
    c.restore();
  }

  function dibujar(cv, o) {
    const n = +o.estilo in ESTILOS ? +o.estilo : 1, E = ESTILOS[n], M = MODELOS[o.modelo] || MODELOS.oferta, hist = o.formato === "historia";
    const W = 1080, H = hist ? 1920 : 1350, k = (o.ancho || W) / W;
    cv.width = Math.round(W * k); cv.height = Math.round(H * k);
    const c = cv.getContext("2d"); c.setTransform(k, 0, 0, k, 0, 0); c.textBaseline = "top";
    const v = {}; M.campos.forEach(f => { v[f[0]] = o.valores && o.valores[f[0]] != null ? o.valores[f[0]] : f[2]; });
    const d = M.hacer(v), osc = d.fondo === "oscuro" || d.fondo === "foto", centro = d.al === "centro";
    const col = { txt: osc ? "#ffffff" : E.tinta, sub: osc ? "rgba(255,255,255,.82)" : E.suave };

    c.fillStyle = d.fondo === "foto" ? "#2a2a2a" : E[d.fondo]; c.fillRect(0, 0, W, H);
    if (d.fondo === "foto") {
      if (o.foto) cubrir(c, o.foto, 0, 0, W, H);
      const g = c.createLinearGradient(0, H * .25, 0, H); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.8)"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    } else if (!d.sinDecor) decorar(c, E, n, d.fondo, W, H, osc);

    /* En historias se deja libre arriba y abajo: ahí Instagram pone sus botones */
    const mx = 96, arriba = hist ? 270 : 110, abajo = H - (hist ? 310 : 100), aw = W - 2 * mx;

    /* Firma: nombre de la óptica y usuario */
    const marca = o.marca || {};
    c.font = `700 38px ${ft(E)}`; c.fillStyle = col.txt; c.textAlign = "left";
    const wn = c.measureText(marca.nombre || "").width; c.fillText(marca.nombre || "", mx, abajo - 46, aw);
    if (marca.usuario) { c.font = `500 28px ${fc(E)}`; const u = "@" + marca.usuario; if (wn + c.measureText(u).width + 40 <= aw) { c.fillStyle = col.sub; c.textAlign = "right"; c.fillText(u, W - mx, abajo - 38); } }
    c.fillStyle = osc ? "rgba(255,255,255,.25)" : "rgba(0,0,0,.12)"; c.fillRect(mx, abajo - 78, aw, 2);

    const y1 = abajo - 118;
    d.b.forEach(b => medir(c, b, E, aw));
    const fijo = d.b.reduce((s, b) => s + (b.flex ? 0 : b.h), 0), flex = d.b.reduce((s, b) => s + (b.flex || 0), 0), libre = Math.max(0, y1 - arriba - fijo);
    let y = arriba + (flex ? 0 : libre / 2);
    d.b.forEach(b => {
      const h = b.flex ? libre * b.flex / flex : b.h, x0 = centro ? W / 2 : mx;
      c.textAlign = centro ? "center" : "left";
      if (b.k === "t" && b.h) {
        c.font = fuente(E, b, b.sz); c.fillStyle = b.o.color === "acento" ? E.acento : b.o.sub ? col.sub : col.txt;
        b.L.forEach((l, i) => c.fillText(l, x0, y + i * b.lh + (b.lh - b.sz) / 2));
      } else if (b.k === "tag" && b.h) {
        const txt = String(b.x).toUpperCase(); c.font = `700 26px ${fc(E)}`; espaciado(c, 3);
        const w = c.measureText(txt).width + 56, x = centro ? (W - w) / 2 : mx;
        c.fillStyle = E.acento; caja(c, x, y, w, 56, Math.min(E.r, 28)); c.fill();
        c.fillStyle = E.sobre; c.textAlign = "left"; c.fillText(txt, x + 28, y + 16); espaciado(c, 0);
      } else if (b.k === "regla") { c.fillStyle = E.acento; c.fillRect(centro ? W / 2 - 60 : mx, y, 120, 6); }
      else if (b.k === "estrellas") { c.font = "58px system-ui, sans-serif"; c.fillStyle = E.acento; espaciado(c, 8); c.fillText("★★★★★", x0, y); espaciado(c, 0); }
      else if (b.k === "btn" && b.h) {
        c.font = `700 40px ${fc(E)}`; const w = Math.min(aw, c.measureText(b.x).width + 120), x = centro ? (W - w) / 2 : mx;
        c.fillStyle = E.acento; caja(c, x, y, w, 100, Math.min(E.r * 2, 50)); c.fill();
        c.fillStyle = E.sobre; c.textAlign = "center"; c.fillText(b.x, x + w / 2, y + 30, w - 60);
      } else if (b.k === "img") {
        if (o.foto) cubrir(c, o.foto, mx, y, aw, h, E.r);
        else { c.fillStyle = "rgba(0,0,0,.08)"; caja(c, mx, y, aw, h, E.r); c.fill(); c.font = `500 34px ${fc(E)}`; c.fillStyle = col.sub; c.textAlign = "center"; c.fillText("Tu foto aquí", W / 2, y + h / 2 - 17); }
      }
      y += h;
    });
  }

  /* El lienzo solo usa una tipografía si ya está cargada */
  function cargar(n) {
    const E = ESTILOS[+n] || ESTILOS[1];
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all([`700 40px "${E.fam[0]}"`, `500 40px "${E.fam[1]}"`, `700 40px "${E.fam[1]}"`].map(f => document.fonts.load(f).catch(() => 0)));
  }

  window.PL = { ESTILOS, MODELOS, dibujar, cargar };
})();
