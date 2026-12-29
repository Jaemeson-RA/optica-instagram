/* Probador: la foto real de cada marco, que se inclina, se pone sobre un retrato y se suma a una lista */
(function () {
  const sec = document.getElementById("probador"); if (!sec) return;
  const $ = id => document.getElementById("pb-" + id), n = MARCOS.length, escena = $("escena"), cv = $("visor"), ft = $("foto");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const mini = k => `${F}${MARCOS[k].f}.webp`, puesta = k => MARCOS[k].d ? mini(k) : `${F}${MARCOS[k].f}-p.webp?v=5`;
  /* Puesto se usa la versión sin patillas: en la foto de mesa van plegadas detrás de los cristales */
  const vista = () => escena.dataset.modo === "puesto" ? puesta(i) : mini(i);
  let i = Math.max(0, MARCOS.findIndex(m => m.ref === new URLSearchParams(location.search).get("m"))), cara = 0, saliendo = false, pend = 0, anims = [];
  if (quieto) $("pista").hidden = true; else $("pista").textContent = fino ? "Mueve el cursor para inclinarlo" : "Desliza para inclinarlo";

  const pintaBoton = () => { $("sumar").textContent = enLista(MARCOS[i].ref) ? "Quitar de mi lista" : "Sumar a mi lista"; };
  alCambiar.push(pintaBoton);
  /* Deja la foto centrada en la escena o, si va puesta, a la escala del rostro: el centro de cada lente cae sobre un ojo,
     el marco nunca queda más ancho que la cara y las patillas se dibujan abiertas, desde la bisagra hasta la oreja */
  const patas = $("patas"), trazos = patas.querySelectorAll("path"), grads = patas.querySelectorAll("linearGradient");
  /* Foto propia: la misma composición de los retratos de ejemplo, hecha en el teléfono (la foto no sale del dispositivo) */
  const lienzos = new Map(), trae = u => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = u; });
  const compone = async (c, k) => {
    const id = c.f + "|" + k; if (lienzos.has(id)) return lienzos.get(id);
    lienzos.forEach((u, q) => { if (q.indexOf(c.f + "|")) { URL.revokeObjectURL(u); lienzos.delete(q); } });
    const m = MARCOS[k], [ca, fr] = await Promise.all([trae(c.f), trae(puesta(k))]), W = 720, H = 900, w = fr.naturalWidth, h = fr.naturalHeight, o = m.o;
    const cn = document.createElement("canvas"); cn.width = W; cn.height = H; const x = cn.getContext("2d"); x.drawImage(ca, 0, 0, W, H);
    const dx = (c.oi[0] - c.od[0]) * W, dy = (c.oi[1] - c.od[1]) * H, cx = (c.od[0] + c.oi[0]) / 2 * W, cy = (c.od[1] + c.oi[1]) / 2 * H;
    const ang = Math.atan2(dy, dx) - Math.atan2((o[3] - o[1]) * h, (o[2] - o[0]) * w);
    const s = Math.min(Math.hypot(dx, dy) * .97 / Math.hypot((o[2] - o[0]) * w, (o[3] - o[1]) * h), (c.sien[1] - c.sien[0]) * W / ((m.h[2] - m.h[0]) * w));
    const pvx = (o[0] + o[2]) / 2 * w, pvy = (o[1] + o[3]) / 2 * h, co = Math.cos(ang), si = Math.sin(ang), g1 = s * w * .024, g2 = g1 * .55;
    const marco = () => { x.save(); x.translate(cx, cy); x.rotate(ang); x.scale(s, s); x.drawImage(fr, -pvx, -pvy, w, h); x.restore(); };
    const ps = [0, 1].map(l => {
      const lx = (m.h[l * 2] + (l ? -.012 : .012)) * w - pvx, ly = m.h[l * 2 + 1] * h - pvy, hx = cx + s * (lx * co - ly * si), hy = cy + s * (lx * si + ly * co);
      const tp = (c.oreja[l][0] * W - hx) * co + (c.oreja[l][1] * H - hy) * si, ab = Math.abs(tp), ox = hx + co * tp - si * ab * .04, oy = hy + si * tp + co * ab * .04;
      const vx = ox - hx, vy = oy - hy, d = Math.hypot(vx, vy); if ((l ? vx <= 0 : vx >= 0) || d < g1 * 1.2) return null;
      return { hx, hy, ox, oy, nx: -vy / d, ny: vx / d };
    }).filter(Boolean);
    const pata = p => { x.beginPath(); x.moveTo(p.hx + p.nx * g1 / 2, p.hy + p.ny * g1 / 2); x.lineTo(p.ox + p.nx * g2 / 2, p.oy + p.ny * g2 / 2); x.lineTo(p.ox - p.nx * g2 / 2, p.oy - p.ny * g2 / 2); x.lineTo(p.hx - p.nx * g1 / 2, p.hy - p.ny * g1 / 2); x.closePath(); x.fill(); };
    const tinte = (p, a, b) => { const g = x.createLinearGradient(p.hx, p.hy, p.ox, p.oy); g.addColorStop(0, a); g.addColorStop(.8, b); g.addColorStop(1, "rgba(0,0,0,0)"); return g; };
    /* Sombras sobre la piel: se dibuja todo corrido fuera del lienzo y solo cae la sombra (funciona también en Safari) */
    [[5, 2.5, .5], [16, 6, .3]].forEach(([bl, dy2, al]) => {
      x.save(); x.shadowColor = `rgba(24,12,6,${al})`; x.shadowBlur = bl; x.shadowOffsetX = 3000; x.shadowOffsetY = dy2; x.translate(-3000, 0);
      ps.forEach(p => { x.fillStyle = tinte(p, "#000", "#000"); pata(p); }); marco(); x.restore();
    });
    if (c.luz && "filter" in x) x.filter = c.luz;
    ps.forEach(p => {
      x.fillStyle = tinte(p, m.c, "#" + [1, 3, 5].map(q => Math.round(parseInt(m.c.slice(q, q + 2), 16) * .62).toString(16).padStart(2, "0")).join("")); pata(p);
      x.strokeStyle = tinte(p, "rgba(255,255,255,.3)", "rgba(255,255,255,.08)"); x.lineWidth = Math.max(.8, g1 * .16); const q = p.ny > 0 ? -1 : 1;
      x.beginPath(); x.moveTo(p.hx + q * p.nx * g1 * .36, p.hy + q * p.ny * g1 * .36); x.lineTo(p.ox + q * p.nx * g2 * .36, p.oy + q * p.ny * g2 * .36); x.stroke();
    });
    marco();
    const u = URL.createObjectURL(await new Promise(ok => cn.toBlob(ok, "image/jpeg", .9))); lienzos.set(id, u); return u;
  };
  let gen = "m"; const dep = m => m["d" + gen] || m.d;
  /* El probador se ordena por tipo: mujer, hombre y deportivos. Las flechas recorren solo el tipo elegido */
  const grupo = m => m.d ? "d" : m.f.includes("hombre") ? "h" : "m"; let tipo = grupo(MARCOS[i]); if (tipo === "h") cara = CARAS.findIndex(c => c.g === "h"); const lista = () => MARCOS.map((m, k) => k).filter(k => grupo(MARCOS[k]) === tipo);
  const hecha = $("hecha"), quien = () => { const c = CARAS[cara]; return MARCOS[i].d ? "dep" : c.k || (c.mia ? c.f : ""); };
  const horno = () => { const c = CARAS[cara], d = MARCOS[i].d; return escena.dataset.modo !== "puesto" ? "" : d ? `${F}pu/${dep(MARCOS[i])}.jpg` : c.k ? `${F}pu/${c.k}-${MARCOS[i].f.slice(3)}.jpg?v=5` : c.mia ? c.f + "|" + i : ""; };
  const hornea = () => {
    const u = horno(), c = CARAS[cara]; escena.classList.toggle("horno", !!u);
    if (!u) { escena.classList.remove("hecha"); return; }
    if (hecha.dataset.u === u) { escena.classList.add("hecha"); return; }
    if (hecha.dataset.q !== quien() && quien() !== "dep" && hecha.dataset.q !== "dep") escena.classList.remove("hecha");
    const pon = src => { if (horno() !== u) return; hecha.src = src; hecha.dataset.u = u; hecha.dataset.q = quien(); escena.classList.add("hecha"); };
    if (c.mia && !MARCOS[i].d) { compone(c, i).then(pon, () => { if (horno() === u) escena.classList.remove("horno", "hecha"); }); return; }
    const im = new Image(), k = c.k;
    im.onload = () => { pon(u); MARCOS.forEach(m => { new Image().src = m.d ? `${F}pu/${dep(m)}.jpg` : k ? `${F}pu/${k}-${m.f.slice(3)}.jpg?v=5` : mini(0); }); };
    im.src = u;
  };
  const coloca = suave => {
    const pu = escena.dataset.modo === "puesto", m = MARCOS[i], E = escena.getBoundingClientRect(), w = cv.offsetWidth, h = w * (pu ? m.r : m.rm);
    let t = `translate(${(E.width / 2).toFixed(1)}px, ${(E.height / 2).toFixed(1)}px) rotate(0rad) scale(1) translate(${(-w / 2).toFixed(1)}px, ${(-h / 2).toFixed(1)}px)`;
    if (escena.dataset.modo === "puesto") {
      const c = CARAS[cara], B = escena.querySelector(".cara").getBoundingClientRect(), o = m.o, bx = B.left - E.left, by = B.top - E.top;
      const dx = (c.oi[0] - c.od[0]) * B.width, dy = (c.oi[1] - c.od[1]) * B.height;
      const cx = bx + (c.od[0] + c.oi[0]) / 2 * B.width, cy = by + (c.od[1] + c.oi[1]) / 2 * B.height;
      const ang = Math.atan2(dy, dx) - Math.atan2((o[3] - o[1]) * h, (o[2] - o[0]) * w);
      const s = Math.min(Math.hypot(dx, dy) * .97 / Math.hypot((o[2] - o[0]) * w, (o[3] - o[1]) * h), (c.sien[1] - c.sien[0]) * B.width / ((m.h[2] - m.h[0]) * w));
      const pvx = (o[0] + o[2]) / 2 * w, pvy = (o[1] + o[3]) / 2 * h, co = Math.cos(ang), si = Math.sin(ang);
      t = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) rotate(${ang.toFixed(4)}rad) scale(${s.toFixed(4)}) translate(${(-pvx).toFixed(1)}px, ${(-pvy).toFixed(1)}px)`;
      const g1 = s * w * .026, g2 = g1 * .6;
      [0, 1].forEach(l => {
        const lx = (m.h[l * 2] + (l ? -.012 : .012)) * w - pvx, ly = m.h[l * 2 + 1] * h - pvy;
        const hx = cx + s * (lx * co - ly * si), hy = cy + s * (lx * si + ly * co); let ox = bx + c.oreja[l][0] * B.width, oy = by + c.oreja[l][1] * B.height;
        /* En la foto propia la pata sigue el eje del marco (la cabeza puede venir inclinada) y sube apenas hacia la oreja */
        if (c.mia) { const tp = (ox - hx) * co + (oy - hy) * si, ab = Math.abs(tp); ox = hx + co * tp + si * ab * .1; oy = hy + si * tp - co * ab * .1; }
        const vx = ox - hx, vy = oy - hy, d = Math.hypot(vx, vy), fuera = l ? vx > 0 : vx < 0;
        if (!fuera || d < g1 * (c.mia ? 1.2 : .5)) { trazos[l].setAttribute("d", ""); trazos[l + 2].setAttribute("d", ""); return; }
        const nx = -vy / d, ny = vx / d, f = v => v.toFixed(1);
        const camino = (k, b) => `M${f(hx + nx * g1 / 2)} ${f(hy + ny * g1 / 2 + b)}L${f(ox + nx * g2 / 2 * k)} ${f(oy + ny * g2 / 2 * k + b)}L${f(ox - nx * g2 / 2 * k)} ${f(oy - ny * g2 / 2 * k + b)}L${f(hx - nx * g1 / 2)} ${f(hy - ny * g1 / 2 + b)}Z`;
        trazos[l].setAttribute("d", camino(1.3, g1 * .45)); trazos[l + 2].setAttribute("d", camino(1, 0)); trazos[l + 2].setAttribute("fill", `url(#pb-g${l})`);
        const g = grads[l]; g.setAttribute("x1", f(hx)); g.setAttribute("y1", f(hy)); g.setAttribute("x2", f(ox)); g.setAttribute("y2", f(oy));
        g.innerHTML = `<stop offset="0" style="stop-color:${m.c}"/><stop offset=".86" style="stop-color:color-mix(in srgb, ${m.c} 70%, #000)"/><stop offset="1" style="stop-color:color-mix(in srgb, ${m.c} 60%, #000);stop-opacity:0"/>`;
      });
    }
    if (!suave) cv.style.transition = "none";
    cv.style.transform = t;
    if (!suave) { cv.offsetWidth; cv.style.transition = ""; }
    hornea();
  };
  /* Con un deportivo puesto no hay retrato que elegir: se avisa en vez de mostrar los botones */
  const retratos = () => { const pu = escena.dataset.modo === "puesto", d = !!MARCOS[i].d; $("caras").hidden = !pu || d; $("genero").hidden = !pu || !d;
    if (d) { const m = MARCOS[i], hay = !!m["d" + gen]; $("genero").querySelectorAll("button").forEach(b => { const g = b.dataset.gen; b.disabled = !m["d" + g]; b.setAttribute("aria-pressed", String(!!m["d" + g] && (g === gen || !hay))); }); $("nota").textContent = hay ? "" : `El retrato de ${gen === "m" ? "mujer" : "hombre"} de este modelo viene pronto.`; }
    $("cara").alt = pu && !d ? "Retrato de ejemplo" : ""; hecha.alt = pu && d ? "Deportista con el modelo " + MARCOS[i].ref + " puesto" : ""; };
  $("genero").addEventListener("click", e => { const b = e.target.closest("[data-gen]"); if (!b || b.disabled || b.dataset.gen === gen) return; gen = b.dataset.gen; retratos(); hornea(); });
  const pinta = () => {
    const m = MARCOS[i], L = lista(), p = L.indexOf(i), a = L[(p + L.length - 1) % L.length], s = L[(p + 1) % L.length];
    $("nombre").textContent = m.n; $("medidas").textContent = "Modelo " + m.ref + " · " + modelo(m.ref).l; $("precio").textContent = precioTxt(modelo(m.ref));
    $("cotiza").href = waTxt(`Hola, quiero cotizar el modelo ${m.ref} (${m.n}). Les mando mi receta.`);
    $("cuenta").textContent = (p + 1) + " de " + L.length; $("ant").style.visibility = $("sig").style.visibility = L.length < 2 ? "hidden" : "";
    $("ant").firstChild.src = mini(a); $("ant").setAttribute("aria-label", "Ver " + MARCOS[a].n);
    $("sig").firstChild.src = mini(s); $("sig").setAttribute("aria-label", "Ver " + MARCOS[s].n);
    ft.src = vista(); ft.alt = m.n;
    retratos(); pintaBoton(); coloca(false);
  };
  const aparece = () => { if (!quieto && !escena.classList.contains("horno")) ft.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" }); };
  const cambia = dir => {
    const paso = () => { const L = lista(), q = L.length; i = L[(((L.indexOf(i) + dir + pend) % q) + q) % q]; pend = 0; pinta(); };
    if (saliendo) { pend += dir; return; }
    if (escena.dataset.modo === "puesto") { paso(); aparece(); return; }
    if (quieto) { paso(); return; }
    /* El marco sale hacia un lado con desenfoque y el siguiente entra desde el otro */
    const lejos = s => ({ translate: `${s * 24}% 0`, scale: .7, opacity: 0, filter: "blur(4px)" }), aqui = { translate: "0 0", scale: 1, opacity: 1, filter: "blur(0px)" };
    saliendo = true;
    anims.forEach(a => a.cancel());
    const sale = ft.animate([aqui, lejos(-dir)], { duration: 120, easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards" }); anims = [sale];
    setTimeout(() => { saliendo = false; paso(); if (escena.dataset.modo === "puesto") { sale.cancel(); return; }
      anims = [ft.animate([lejos(dir), aqui], { duration: 340, easing: "cubic-bezier(.16,1,.3,1)" })]; sale.cancel(); }, 120);
  };

  /* Inclinación: sigue al cursor o al dedo y, si nadie la toca, se mece sola. Solo corre con el probador a la vista */
  let rx = 0, ry = 0, fy = 0, mx = 0, my = 0, libre = true, raf = 0, antes = 0, px = null, cargadas = false, visible = !("IntersectionObserver" in window);
  const tick = t => {
    raf = 0; const dt = Math.min(Math.max(t - antes, 1), 50); antes = t;
    const pu = escena.dataset.modo === "puesto", k = 1 - Math.exp(-dt / 120);
    let ox = 0, oy = 0, of = 0;
    if (!pu) { if (libre) { ox = Math.sin(t / 2300) * 2.5; oy = Math.sin(t / 1700) * 8; of = Math.sin(t / 1400) * 5; } else { ox = mx; oy = my; } }
    rx += (ox - rx) * k; ry += (oy - ry) * k; fy += (of - fy) * k;
    const quieta = pu && Math.abs(rx) + Math.abs(ry) + Math.abs(fy) < .03;
    ft.style.transform = quieta ? "" : `perspective(1100px) translateY(${fy.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (visible && !quieta) raf = requestAnimationFrame(tick);
  };
  const anda = () => { if (!raf && visible && !quieto) { antes = performance.now(); raf = requestAnimationFrame(tick); } };
  escena.addEventListener("pointerdown", ev => { if (ev.pointerType !== "mouse") px = ev.clientX; });
  escena.addEventListener("pointermove", ev => {
    if (escena.dataset.modo === "puesto") return;
    const E = escena.getBoundingClientRect();
    if (ev.pointerType === "mouse") { my = ((ev.clientX - E.left) / E.width - .5) * 30; mx = ((ev.clientY - E.top) / E.height - .5) * -14; }
    else if (px !== null) { my = Math.max(-24, Math.min(24, (ev.clientX - px) / E.width * 70)); mx = 0; }
    else return;
    libre = false; $("pista").classList.add("fuera");
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(e => escena.addEventListener(e, () => { px = null; libre = true; }));
  const precarga = () => { if (cargadas) return; cargadas = true; MARCOS.forEach((m, k) => { new Image().src = mini(k); new Image().src = puesta(k); }); };
  if (visible) precarga(); else new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) { precarga(); anda(); } }, { rootMargin: "200px" }).observe(escena);

  const modo = m => {
    anims.forEach(a => a.cancel()); anims = [];
    escena.style.setProperty("--esp", m === "puesto" && !quieto ? ".45s" : "0s"); setTimeout(() => escena.style.setProperty("--esp", "0s"), 700);
    escena.dataset.modo = m; ft.src = vista(); coloca(!quieto); anda();
    retratos();
    sec.querySelectorAll("[data-modo].btn").forEach(b => b.setAttribute("aria-pressed", b.dataset.modo === m));
  };
  const vuela = () => {
    const a = escena.getBoundingClientRect(), b = [...document.querySelectorAll(".ver-lista")].find(x => x.offsetWidth).getBoundingClientRect(), f = new Image(), w = Math.min(a.width * .6, 320);
    f.src = mini(i); f.className = "vuelo"; f.alt = ""; f.style.cssText = `left:${a.left + a.width / 2 - w / 2}px;top:${a.top + a.height / 2 - w * MARCOS[i].rm / 2}px;width:${w}px`;
    document.body.append(f);
    f.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(.12)`, opacity: .3 }], { duration: 520, easing: "cubic-bezier(.5,0,.2,1)" }).finished.then(() => f.remove());
  };
  sec.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if (!b) return;
    if (b.id === "pb-ant") cambia(-1); else if (b.id === "pb-sig") cambia(1);
    else if (b.dataset.modo) modo(b.dataset.modo);
    else if (b.dataset.cara) ponCara(+b.dataset.cara);
    else if (b.id === "pb-selfie") abreSelfie();
    else if (b.id === "pb-sumar") { const esta = enLista(MARCOS[i].ref); alterna(MARCOS[i].ref); if (!esta && !quieto) vuela(); }
  });
  const pintaCaras = () => { $("caras").innerHTML = CARAS.map((c, k) => `<button type="button" data-cara="${k}"${c.g && c.g !== tipo ? " hidden" : ""} aria-pressed="${k === cara}" aria-label="${c.mia ? "Mi foto" : "Retrato " + (k + 1)}"><img src="${c.f}" alt=""></button>`).join("") + `<button type="button" class="btn selfie" id="pb-selfie">${CARAS.some(c => c.mia) ? "Cambiar mi foto" : "Probar con mi foto"}</button>`; };
  const ponCara = k => { cara = k; const im = $("cara"); if (CARAS[k].luz) escena.style.setProperty("--luz", CARAS[k].luz); else escena.style.removeProperty("--luz"); im.src = CARAS[k].f; (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(() => { if (k === cara) { coloca(false); aparece(); } }); pintaCaras(); };
  /* Foto propia: cámara o archivo, encuadrada con un óvalo y dos marcas para los ojos. No sale del teléfono */
  const dlg = document.getElementById("selfie"), zona = document.getElementById("sf-zona"), vid = zona.querySelector("video"), fo = zona.querySelector("img"), aviso = document.getElementById("sf-aviso");
  let flujo = null, M = {}, arr = null, urlMia = "";
  const pts = [...zona.querySelectorAll(".sf-p")], lim = (v, a = .02, b = .98) => Math.min(b, Math.max(a, v));
  const apaga = () => { if (flujo) { flujo.getTracks().forEach(t => t.stop()); flujo = null; } vid.srcObject = null; };
  const paso = cual => { dlg.dataset.paso = cual; document.getElementById("sf-texto").textContent = cual === "camara" ? "Pon tu cara dentro de la silueta, con los ojos sobre las dos marcas. De frente, sin lentes y con buena luz." : cual === "ajuste" ? "Arrastra cada círculo al centro de un ojo y las dos líneas al borde de tu cara. Así el marco queda a tu medida." : "Sube una foto de frente, sin lentes y con buena luz. Después marcas tus ojos y el borde de tu cara."; };
  /* Corrector: cuatro marcas que se arrastran. Con ellas se reencuadra la foto y el marco toma la medida de la cara */
  const pon = () => { M.sd[1] = M.si[1] = (M.od[1] + M.oi[1]) / 2; pts.forEach(b => { const v = M[b.dataset.p]; b.style.left = v[0] * 100 + "%"; b.style.top = v[1] * 100 + "%"; }); };
  const detecta = async () => {
    if (!("FaceDetector" in window)) return;
    try {
      const c = (await new FaceDetector({ fastMode: true, maxDetectedFaces: 1 }).detect(fo))[0]; if (!c) return;
      const sw = zona.clientWidth, sh = zona.clientHeight, e = Math.max(sw / fo.naturalWidth, sh / fo.naturalHeight), ox = (sw - fo.naturalWidth * e) / 2, oy = (sh - fo.naturalHeight * e) / 2;
      const ojos = (c.landmarks || []).filter(l => l.type === "eye").map(l => l.locations[0]).sort((a, b) => a.x - b.x), b = c.boundingBox;
      if (ojos.length === 2) { M.od = [lim((ox + ojos[0].x * e) / sw), lim((oy + ojos[0].y * e) / sh)]; M.oi = [lim((ox + ojos[1].x * e) / sw), lim((oy + ojos[1].y * e) / sh)]; }
      M.sd = [lim((ox + b.x * e) / sw), 0]; M.si = [lim((ox + (b.x + b.width) * e) / sw), 0]; pon();
    } catch (e) {}
  };
  const ajusta = src => { apaga(); M = { od: [.38, .42], oi: [.62, .42], sd: [.22, .42], si: [.78, .42] }; aviso.textContent = ""; fo.onload = () => { paso("ajuste"); pon(); detecta(); }; fo.src = src; };
  const camara = async () => {
    paso("camara"); aviso.textContent = "";
    try { flujo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }, audio: false }); vid.srcObject = flujo; await vid.play(); }
    catch (e) { apaga(); paso("sin"); aviso.textContent = "No pudimos abrir la cámara. Puedes subir una foto."; }
  };
  const abreSelfie = () => { dlg.showModal(); if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) camara(); else paso("sin"); };
  dlg.addEventListener("close", apaga);
  document.getElementById("sf-toma").addEventListener("click", () => {
    if (!vid.videoWidth) return;
    const c = document.createElement("canvas"); c.width = vid.videoWidth; c.height = vid.videoHeight;
    const x = c.getContext("2d"); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(vid, 0, 0); ajusta(c.toDataURL("image/jpeg", .92));
  });
  document.getElementById("sf-archivo").addEventListener("change", ev => { const f = ev.target.files[0]; if (f) { const l = new FileReader(); l.onload = () => ajusta(l.result); l.readAsDataURL(f); } ev.target.value = ""; });
  document.getElementById("sf-otra").addEventListener("click", () => { if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) camara(); else paso("sin"); });
  pts.forEach(b => {
    const ojo = b.classList.contains("ojo");
    b.addEventListener("pointerdown", ev => { const R = zona.getBoundingClientRect(), v = M[b.dataset.p]; arr = { b, x: ev.clientX - v[0] * R.width, y: ev.clientY - v[1] * R.height }; b.setPointerCapture(ev.pointerId); ev.preventDefault(); });
    b.addEventListener("pointermove", ev => { if (!arr || arr.b !== b) return; const R = zona.getBoundingClientRect(), v = M[b.dataset.p]; v[0] = lim((ev.clientX - arr.x) / R.width); if (ojo) v[1] = lim((ev.clientY - arr.y) / R.height); pon(); });
    ["pointerup", "pointercancel"].forEach(e => b.addEventListener(e, () => { arr = null; }));
    b.addEventListener("keydown", ev => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (!d) return; ev.preventDefault(); const v = M[b.dataset.p]; v[0] = lim(v[0] + d[0] * .005); if (ojo) v[1] = lim(v[1] + d[1] * .005); pon(); });
  });
  /* Iguala la luz de la foto propia a la de las fotos de los marcos: luz de día, neutra y pareja */
  const iguala = x => {
    let d; try { d = x.getImageData(0, 0, 720, 900); } catch (e) { return ""; }
    const p = d.data, hi = new Uint32Array(256), hc = new Uint32Array(256), sum = [0, 0, 0]; let nt = 0, nc = 0;
    for (let y = 0; y < 900; y += 3) for (let xx = 0; xx < 720; xx += 3) {
      const k = (y * 720 + xx) * 4, l = (p[k] * 54 + p[k + 1] * 183 + p[k + 2] * 19) >> 8;
      hi[l]++; nt++; sum[0] += p[k]; sum[1] += p[k + 1]; sum[2] += p[k + 2];
      if (xx > 216 && xx < 504 && y > 250 && y < 610) { hc[l]++; nc++; }
    }
    const pct = (h, n, q) => { let a = 0; for (let v = 0; v < 256; v++) { a += h[v]; if (a >= n * q) return v; } return 255; };
    const lo = Math.min(pct(hi, nt, .01), 60), al = Math.max(pct(hi, nt, .995), 170), med = (pct(hc, nc, .5) - lo) / (al - lo);
    const gam = Math.min(1.25, Math.max(.55, Math.log(.6) / Math.log(Math.min(.95, Math.max(.08, med)))));
    const gris = (sum[0] + sum[1] + sum[2]) / 3, lut = [0, 1, 2].map(c => {
      const g = Math.min(1.2, Math.max(.85, 1 + (gris / Math.max(1, sum[c]) - 1) * .6)), t = new Uint8ClampedArray(256);
      for (let v = 0; v < 256; v++) t[v] = 255 * Math.pow(Math.min(1, Math.max(0, (v * g - lo) / (al - lo))), gam);
      return t;
    });
    for (let k = 0; k < p.length; k += 4) { p[k] = lut[0][p[k]]; p[k + 1] = lut[1][p[k + 1]]; p[k + 2] = lut[2][p[k + 2]]; }
    x.putImageData(d, 0, 0);
    /* Si la foto salió suave (cámara web, poca luz), el marco se suaviza igual para que no parezca pegado */
    let gr = 0, ng = 0;
    for (let y = 420; y < 610; y += 2) for (let xx = 216; xx < 504; xx += 2) { const k = (y * 720 + xx) * 4; gr += Math.abs((p[k + 8] * 54 + p[k + 9] * 183 + p[k + 10] * 19 - p[k] * 54 - p[k + 1] * 183 - p[k + 2] * 19) >> 8); ng++; }
    const sua = Math.min(1, Math.max(0, (4.5 - gr / ng) / 4.5));
    return sua > .08 ? `blur(${(sua * 1.4).toFixed(2)}px) contrast(${(1 - sua * .22).toFixed(2)}) saturate(${(1 - sua * .25).toFixed(2)})` : "";
  };
  document.getElementById("sf-usar").addEventListener("click", () => {
    const { od, oi, sd, si } = M, dist = Math.hypot((oi[0] - od[0]) * 720, (oi[1] - od[1]) * 900);
    if (!(sd[0] < od[0] && od[0] < oi[0] && oi[0] < si[0])) { aviso.textContent = "Revisa las marcas: los círculos van sobre los ojos y las líneas por fuera, en el borde de la cara."; return; }
    if (dist < 70) { aviso.textContent = "Tu cara se ve muy chica en la foto. Toma otra más de cerca."; return; }
    /* Reencuadre: lleva los ojos al lugar de la guía, sin dejar zonas vacías */
    const z = Math.min(3, Math.max(1, 172.8 / dist)), tx = Math.min(0, Math.max(720 * (1 - z), 360 - z * (od[0] + oi[0]) * 360)), ty = Math.min(0, Math.max(900 * (1 - z), 378 - z * (od[1] + oi[1]) * 450));
    const e = Math.max(720 / fo.naturalWidth, 900 / fo.naturalHeight), bw = fo.naturalWidth * e, bh = fo.naturalHeight * e, c = document.createElement("canvas"); c.width = 720; c.height = 900;
    const x = c.getContext("2d"), q = v => [(tx + z * v[0] * 720) / 720, (ty + z * v[1] * 900) / 900], a = q(od), b = q(oi), s0 = q(sd)[0], s1 = q(si)[0];
    x.fillStyle = "#ddd"; x.fillRect(0, 0, 720, 900); x.drawImage(fo, tx + z * (720 - bw) / 2, ty + z * (900 - bh) / 2, z * bw, z * bh); const luz = iguala(x);
    c.toBlob(bl => {
      if (urlMia) URL.revokeObjectURL(urlMia); urlMia = URL.createObjectURL(bl);
      const mia = { f: urlMia, mia: true, luz, od: a, oi: b, sien: [s0, s1], oreja: [[s0 - .003, a[1]], [s1 + .003, b[1]]] }, q = CARAS.findIndex(z => z.mia);
      if (q < 0) CARAS.push(mia); else CARAS[q] = mia;
      dlg.close(); if (escena.dataset.modo !== "puesto") modo("puesto"); ponCara(CARAS.findIndex(z => z.mia));
    }, "image/jpeg", .9);
  });
  if ("ResizeObserver" in window) new ResizeObserver(() => coloca(false)).observe(escena);
  const ponTipo = t => {
    if (t === tipo || saliendo) return;
    tipo = t; i = lista()[0];
    $("tipos").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.tipo === t));
    const c = CARAS[cara];
    if (t !== "d" && c.g && c.g !== t) ponCara(CARAS.findIndex(x => x.g === t)); else pintaCaras();
    pinta(); aparece();
  };
  $("tipos").addEventListener("click", e => { const b = e.target.closest("[data-tipo]"); if (b) ponTipo(b.dataset.tipo); });
  $("tipos").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.tipo === tipo));
  if (cara) $("cara").src = CARAS[cara].f;
  pintaCaras(); pinta(); anda();
})();
