/* Gafas3D: visor WebGL sin dependencias. Construye cada marco a partir de sus medidas (mm). */
(function () {
"use strict";

const VS = `
attribute vec3 aP; attribute vec3 aN; attribute float aK;
uniform mat4 uMVP, uMV; uniform mat3 uR;
varying vec3 vN, vV, vO; varying float vK;
void main(){ vO = aP; vK = aK; vN = uR * aN; vV = (uMV * vec4(aP, 1.)).xyz; gl_Position = uMVP * vec4(aP, 1.); }`;

const FS = `
precision highp float;
varying vec3 vN, vV, vO; varying float vK;
uniform vec3 uC0, uC1, uC2; uniform vec4 uL; uniform float uCarey, uPuesto;
float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float ruido(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3. - 2.*f);
  return mix(mix(mix(h(i), h(i+vec3(1,0,0)), f.x), mix(h(i+vec3(0,1,0)), h(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h(i+vec3(0,0,1)), h(i+vec3(1,0,1)), f.x), mix(h(i+vec3(0,1,1)), h(i+vec3(1,1,1)), f.x), f.y), f.z); }
/* Estudio de fotos falso: un techo de luz, una caja a la izquierda y un rebote a la derecha */
float estudio(vec3 r){
  float techo = smoothstep(.35, .92, r.y);
  float caja = smoothstep(.08, .26, r.y) * smoothstep(.66, .5, r.y) * smoothstep(.8, .2, abs(r.x + .35));
  float lado = smoothstep(.55, .95, r.x) * smoothstep(-.4, .3, r.y);
  return .08 + techo * .85 + caja * 1.15 + lado * .55; }
void main(){
  vec3 N = normalize(vN);
  vec3 V = uPuesto > .5 ? vec3(0., 0., 1.) : normalize(-vV);
  if (dot(N, V) < 0.) N = -N;
  vec3 R = reflect(-V, N);
  float nv = max(dot(N, V), 0.), fr = pow(1. - nv, 5.), e = estudio(R);
  vec3 L1 = normalize(vec3(-.5, .8, .6)), L2 = normalize(vec3(.7, .2, .5));
  float dif = max(dot(N, L1), 0.) * .78 + max(dot(N, L2), 0.) * .3 + .26;
  float brillo = pow(max(dot(N, normalize(L1 + V)), 0.), 70.);
  float a = 1.; vec3 c;
  if (vK > 1.5) {
    a = uL.a * mix(1., .72, smoothstep(8., -16., vO.y));
    float refl = e * (.11 + .6 * fr);
    c = uL.rgb * a * (.55 + .45 * dif) + vec3(.78, .95, 1.) * refl * .5;
    a = clamp(a + refl * .42, 0., 1.);
    gl_FragColor = vec4(c, a); return;
  }
  if (vK > .5) {
    c = uC1 * (e * 1.1 + .12) + uC1 * dif * .28 + vec3(brillo) * .55;
  } else {
    vec3 base = uC0;
    if (uCarey > .5) { float n = ruido(vO * .11) * .7 + ruido(vO * .33 + 7.) * .3; base = mix(uC0, uC2, smoothstep(.5, .74, n)); }
    c = base * dif + vec3(1.) * (e * (.075 + .6 * fr) + brillo * .5);
  }
  if (uPuesto > .5) a *= smoothstep(-66., -30., vO.z);
  gl_FragColor = vec4(c * a, a);
}`;

/* ---------- Matemática mínima (matrices 4x4 por columnas) ---------- */
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3]; return o; };
const T = (x, y, z) => new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1]);
const E = (x, y, z) => new Float32Array([x,0,0,0, 0,y,0,0, 0,0,z,0, 0,0,0,1]);
const Rx = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]); };
const Ry = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]); };
const Rz = a => { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]); };
const persp = (fov, asp, n, f) => { const t = 1 / Math.tan(fov / 2); return new Float32Array([t/asp,0,0,0, 0,t,0,0, 0,0,(f+n)/(n-f),-1, 0,0,2*f*n/(n-f),0]); };
const m3 = m => new Float32Array([m[0],m[1],m[2], m[4],m[5],m[6], m[8],m[9],m[10]]);
const norm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0]/l, v[1]/l, v[2]/l]; };
const cruz = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const ANCHO = 236, ALTO = 150; /* milímetros que caben en el visor */
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

/* ---------- Geometría del marco ---------- */
function construir(g) {
  const P = [], N = [], K = [], I = [], IL = [];
  const v = (p, n, k) => { P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); K.push(k); return P.length / 3 - 1; };

  function tubo(pts, marcos, radios, clases, cerrado, S, caja, tapas) {
    const base = P.length / 3, n = pts.length, e = 2 / caja;
    const punto = (i, j) => { const f = j / S * 2 * Math.PI, c = Math.cos(f), s = Math.sin(f), U = marcos[i][0], W = marcos[i][1], ru = radios[i][0], rw = radios[i][1];
      const pu = Math.sign(c) * Math.abs(c) ** e, pw = Math.sign(s) * Math.abs(s) ** e, nu = Math.sign(c) * Math.abs(c) ** (2 - e) / ru, nw = Math.sign(s) * Math.abs(s) ** (2 - e) / rw;
      return [[0, 1, 2].map(q => pts[i][q] + U[q] * ru * pu + W[q] * rw * pw), norm([0, 1, 2].map(q => U[q] * nu + W[q] * nw))]; };
    for (let i = 0; i < n; i++) for (let j = 0; j < S; j++) { const r = punto(i, j); v(r[0], r[1], clases[i]); }
    for (let i = 0; i < (cerrado ? n : n - 1); i++) { const a = base + i * S, b = base + ((i + 1) % n) * S;
      for (let j = 0; j < S; j++) { const k = (j + 1) % S; I.push(a + j, b + j, b + k, a + j, b + k, a + k); } }
    if (tapas && !cerrado) for (const [i, sg] of [[0, -1], [n - 1, 1]]) {
      const t = cruz(marcos[i][0], marcos[i][1]).map(x => x * sg), c0 = v(pts[i], t, clases[i]), r0 = P.length / 3;
      for (let j = 0; j < S; j++) v(punto(i, j)[0], t, clases[i]);
      for (let j = 0; j < S; j++) I.push(c0, r0 + j, r0 + (j + 1) % S); }
  }

  const contorno = th => { const c = Math.cos(th), s = Math.sin(th), e = 2 / g.n;
    const y = g.b * Math.sign(s) * Math.abs(s) ** e; let x = g.a * Math.sign(c) * Math.abs(c) ** e; x *= 1 + (g.taper || 0) * y / g.b; return [x, y]; };
  const NS = 128, metal = !!g.metal, d1 = g.d, t1 = g.t, t2 = g.t2 || g.t, d2 = g.d2 || g.d;
  const yh = g.b * (g.yPatilla == null ? (g.ceja ? .62 : .5) : g.yPatilla), talon = metal ? 0 : (g.talon == null ? 2.6 : g.talon);
  /* Grosor del aro en cada punto: más arriba que abajo, y con un talón donde va la bisagra */
  const grosor = (q, w) => { let t = t2 + (t1 - t2) * w; if (metal) return t; if (!g.ceja) t *= .88 + .3 * sm(-.4, 1, q[1] / g.b);
    return t + talon * w * Math.exp(-(((q[1] - yh) / (g.b * .34)) ** 2)) * sm(.45, .92, q[0] / g.a); };

  for (const sd of [1, -1]) {
    const cx = sd * (g.a + g.puente / 2), pts = [], mar = [], rad = [], cls = [], borde = [];
    for (let i = 0; i < NS; i++) {
      const th = i / NS * 2 * Math.PI, p = contorno(th), p1 = contorno(th + .012), p0 = contorno(th - .012);
      const tx = p1[0] - p0[0], ty = p1[1] - p0[1], l = Math.hypot(tx, ty), nx = ty / l, ny = -tx / l;
      const w = g.ceja ? sm(-.05, .32, p[1] / g.b) : 1, t = grosor(p, w), dd = d2 + (d1 - d2) * w;
      pts.push([cx + sd * (p[0] + nx * t / 2), p[1] + ny * t / 2, 0]); mar.push([[sd * nx, ny, 0], [0, 0, 1]]); rad.push([t / 2, dd / 2]);
      cls.push(metal ? 1 : (g.ceja ? (w > .5 ? 0 : 1) : 0)); borde.push([cx + sd * p[0], p[1]]);
    }
    tubo(pts, mar, rad, cls, true, 12, metal ? 2 : 3.4);
    const c = v([cx, 0, -.3], [0, 0, 1], 2), r0 = P.length / 3;
    borde.forEach(q => v([q[0], q[1], -.3], norm([(q[0] - cx) / 62, q[1] / 62, 1]), 2));
    for (let i = 0; i < NS; i++) IL.push(c, r0 + i, r0 + (i + 1) % NS);
  }

  /* Puente */
  { const fino = metal || g.ceja, hx = g.puente / 2 + (fino ? 1.6 : t1 * .7), yb = g.b * (fino ? (g.ceja ? .3 : .5) : .46), pts = [], mar = [], rad = [], cls = [];
    for (let i = 0; i <= 14; i++) { const u = i / 7 - 1; pts.push([u * hx, yb + (fino ? 1.4 : 1.1) * (1 - u * u), 0]); mar.push([[0, 1, 0], [0, 0, 1]]);
      rad.push(fino ? [.75, .75] : [t1 * .5 + t1 * .34 * u * u, d1 / 2]); cls.push(fino ? 1 : 0); }
    tubo(pts, mar, rad, cls, false, 10, fino ? 2 : 3.2, true); }

  /* Plaquetas, solo en los marcos de metal o combinados */
  if (metal || g.ceja) for (const sd of [1, -1]) {
    const x0 = sd * (g.puente / 2 + .4), xp = sd * (g.puente / 2 - 1.2), yp = -g.b * .3;
    tubo([[x0, -g.b * .12, -.6], [sd * (g.puente / 2 - .6), -g.b * .16, -4], [xp, yp + 2, -6]], [[[1,0,0],[0,1,0]], [[1,0,0],[0,1,0]], [[1,0,0],[0,1,0]]], [[.4,.4],[.4,.4],[.4,.4]], [1,1,1], false, 6, 2, true);
    const pts = [], mar = [], rad = [], cls = [];
    for (let i = 0; i <= 6; i++) { const u = i / 6, r = Math.sin(Math.PI * (.08 + .84 * u)); pts.push([xp, yp + 3.6 - 7.2 * u, -6.4]); mar.push([[1, 0, 0], [0, 0, 1]]); rad.push([2.1 * r, .9 * r]); cls.push(1); }
    tubo(pts, mar, rad, cls, false, 8, 2, true); }

  /* Curvatura del frente */
  const RC = 230;
  for (let i = 0; i < P.length; i += 3) { const x = P[i], a = x / RC, c = Math.cos(a), s = Math.sin(a), nx = N[i], nz = N[i + 2];
    P[i + 2] -= x * x / (2 * RC); N[i] = nx * c + nz * s; N[i + 2] = -nx * s + nz * c; }

  /* Patillas y remaches */
  let xe = 0, mejor = 1e9;
  for (let i = 0; i < NS; i++) { const q = contorno(i / NS * 2 * Math.PI), e = Math.abs(q[1] - yh); if (q[0] > 0 && e < mejor) { mejor = e; const gr = grosor(q, 1); xe = q[0] + Math.max(gr * .5, gr - 1.9); } }
  xe += g.a + g.puente / 2; const z0 = -xe * xe / (2 * RC);
  for (const sd of [1, -1]) {
    const pts = [], rad = [], cls = [], M = 30;
    for (let i = 0; i <= M; i++) { const s = i / M, caida = sm(.66, 1, s) ** 1.4;
      pts.push([sd * (xe - 8 * s * s - 3 * caida), yh - 25 * caida, z0 + 1 - 142 * s]);
      if (metal || g.ceja) { const f = sm(.56, .64, s); rad.push([.8 + .8 * f, .8 + 1.8 * f]); cls.push(f > .5 ? 0 : 1); }
      else { rad.push([1.9 - .3 * s, 4.5 - 2.1 * sm(0, .45, s) + 1.2 * sm(.62, 1, s)]); cls.push(0); } }
    const mar = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(M, i + 1)], t = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), U = norm(cruz(t, [0, 1, 0])); return [U, cruz(U, t)]; });
    tubo(pts, mar, rad, cls, false, 10, metal || g.ceja ? 2 : 2.8, true);
    if (!metal) for (const dy of [1.4, -1.4]) tubo([[sd * (xe - 2.4), yh + dy, z0 + d1 / 2 - .4], [sd * (xe - 2.4), yh + dy, z0 + d1 / 2 + .22]], [[[1,0,0],[0,1,0]], [[1,0,0],[0,1,0]]], [[.85,.85],[.85,.85]], [1, 1], false, 10, 2, true);
  }
  return { P: new Float32Array(P), N: new Float32Array(N), K: new Float32Array(K), I: new Uint16Array(I.concat(IL)), nOpaco: I.length, nLente: IL.length };
}

/* ---------- Capa WebGL ---------- */
const GEO = new WeakMap(); /* la malla de cada marco se arma una sola vez */
function crear(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  let pr, buf, uc, gAct = null;
  const U = n => uc[n] || (uc[n] = gl.getUniformLocation(pr, n)), A = n => gl.getAttribLocation(pr, n);
  const init = () => { pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    uc = {}; buf = { P: gl.createBuffer(), N: gl.createBuffer(), K: gl.createBuffer(), I: gl.createBuffer() };
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0); };
  init();
  let geo = null, col = { c0: [.08, .08, .08], c1: [.8, .65, .3], c2: [.7, .4, .13], l: [.8, .9, .93, .07], carey: 0 }, anim = 0;
  const api = {
    gl, canvas,
    modelo(g) { gAct = g; geo = GEO.get(g); if (!geo) GEO.set(g, geo = construir(g));
      for (const [k, n, a] of [["P", 3, "aP"], ["N", 3, "aN"], ["K", 1, "aK"]]) { gl.bindBuffer(gl.ARRAY_BUFFER, buf[k]); gl.bufferData(gl.ARRAY_BUFFER, geo[k], gl.STATIC_DRAW); const loc = A(a); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0); }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf.I); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, geo.I, gl.STATIC_DRAW); },
    color(c, ms, alCambiar) {
      const fin = { c0: rgb(c.c0 || "#141414"), c1: rgb(c.c1 || "#c9a24e"), c2: rgb(c.c2 || "#b06a22"), l: [...rgb(c.lente || "#cfe6ee"), c.la == null ? .07 : c.la], carey: c.carey ? 1 : 0 };
      cancelAnimationFrame(anim);
      if (!ms) { col = fin; return; }
      const ini = col, t0 = performance.now(), mezcla = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
      const paso = now => { const t = Math.min(1, (now - t0) / ms), k = t * t * (3 - 2 * t);
        col = { c0: mezcla(ini.c0, fin.c0, k), c1: mezcla(ini.c1, fin.c1, k), c2: mezcla(ini.c2, fin.c2, k), l: mezcla(ini.l, fin.l, k), carey: t < .5 ? ini.carey : fin.carey };
        alCambiar && alCambiar(); if (t < 1) anim = requestAnimationFrame(paso); };
      anim = requestAnimationFrame(paso); },
    ajusta() { const r = Math.min(2, window.devicePixelRatio || 1), w = Math.max(2, Math.round(canvas.clientWidth * r)), hh = Math.max(2, Math.round(canvas.clientHeight * r));
      if (canvas.width !== w || canvas.height !== hh) { canvas.width = w; canvas.height = hh; return true; } return false; },
    dibuja(mvp, mv, r3, puesto) { if (!geo) return;
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(U("uMVP"), false, mvp); gl.uniformMatrix4fv(U("uMV"), false, mv); gl.uniformMatrix3fv(U("uR"), false, r3);
      gl.uniform3fv(U("uC0"), col.c0); gl.uniform3fv(U("uC1"), col.c1); gl.uniform3fv(U("uC2"), col.c2); gl.uniform4fv(U("uL"), col.l); gl.uniform1f(U("uCarey"), col.carey); gl.uniform1f(U("uPuesto"), puesto ? 1 : 0);
      gl.depthMask(true); gl.drawElements(gl.TRIANGLES, geo.nOpaco, gl.UNSIGNED_SHORT, 0);
      gl.depthMask(false); gl.drawElements(gl.TRIANGLES, geo.nLente, gl.UNSIGNED_SHORT, geo.nOpaco * 2); gl.depthMask(true); }
  };
  /* Si el navegador pierde el contexto (pasa en celulares), se vuelve a armar todo */
  canvas.addEventListener("webglcontextlost", e => e.preventDefault());
  canvas.addEventListener("webglcontextrestored", () => { init(); if (gAct) api.modelo(gAct); api.alRestaurar && api.alRestaurar(); });
  return api;
}

/* ---------- Visor libre: se arrastra para girar ---------- */
function visor(canvas, o) {
  o = o || {}; let c; try { c = crear(canvas); } catch (e) { console.warn(e); } if (!c) return null;
  let fijo = null, pid = null, tm = 0, act = null, yaw = -.5, pitch = .12, vy = 0, extra = 0, arrastra = false, ultimo = -1e9, previo = 0, visible = true, sucio = true, px = 0, py = 0, cuadro = 0, girado = false;
  const pinta = (y, p) => { const asp = canvas.width / canvas.height, fov = .32, d = Math.max(ANCHO / (2 * Math.tan(fov / 2) * asp), ALTO / (2 * Math.tan(fov / 2)));
    const rot = mul(Rx(p), Ry(y)), mv = mul(T(0, -1, -d), mul(rot, T(0, 0, 34))); c.dibuja(mul(persp(fov, asp, 40, 2000), mv), mv, m3(rot), false); };
  const paso = now => { cuadro = 0; const dt = Math.min(.05, (now - previo) / 1000 || 0); previo = now;
    if (c.ajusta()) sucio = true;
    if (fijo) { while (yaw > Math.PI) yaw -= 2 * Math.PI; while (yaw < -Math.PI) yaw += 2 * Math.PI;
      const k = o.quieto ? 1 : Math.min(1, dt * 9), ey = fijo[0] - yaw, ep = fijo[1] - pitch; vy = 0;
      if (Math.abs(ey) + Math.abs(ep) > .003) { yaw += ey * k; pitch += ep * k; sucio = true; if (visible) pide(); } }
    else if (!arrastra) {
      if (!o.quieto && now - ultimo > 2400) { while (yaw > Math.PI) yaw -= 2 * Math.PI; while (yaw < -Math.PI) yaw += 2 * Math.PI;
        const k = Math.min(1, dt * 1.6); yaw += (.6 * Math.sin(now * .00042) - yaw) * k; pitch += (.11 + .05 * Math.sin(now * .00061) - pitch) * k; sucio = true; }
      else if (Math.abs(vy) > .01) { yaw += vy * dt; vy *= Math.exp(-dt * 3.5); sucio = true; }
    }
    if (Math.abs(extra) > .002) { extra *= Math.exp(-dt * 4.2); sucio = true; } else extra = 0;
    if (sucio) { pinta(yaw + extra, pitch); sucio = false; }
    if (visible && !fijo && (!o.quieto || arrastra || Math.abs(vy) > .01 || extra)) pide(); };
  const pide = () => { if (!cuadro) cuadro = requestAnimationFrame(paso); };
  canvas.addEventListener("pointerdown", ev => { if (pid !== null || ev.button !== 0 || fijo) return; pid = ev.pointerId; arrastra = true; px = ev.clientX; py = ev.clientY; tm = ev.timeStamp; vy = 0; canvas.setPointerCapture(pid); pide(); });
  canvas.addEventListener("pointermove", ev => { if (!arrastra || ev.pointerId !== pid) return; const dx = ev.clientX - px, dy = ev.clientY - py, dt = Math.max(4, ev.timeStamp - tm); px = ev.clientX; py = ev.clientY; tm = ev.timeStamp;
    yaw += dx * .011; pitch = Math.max(-.5, Math.min(.6, pitch + dy * .006)); vy = dx * .011 / dt * 1000 * .35; sucio = true;
    if (!girado) { girado = true; o.alGirar && o.alGirar(); } });
  const suelta = ev => { if (ev.pointerId !== pid) return; pid = null; if (ev.timeStamp - tm > 80) vy = 0; if (arrastra) { arrastra = false; ultimo = performance.now(); pide(); } };
  for (const e of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(e, suelta);
  c.alRestaurar = () => { sucio = true; pide(); };
  canvas.addEventListener("keydown", ev => { const k = { ArrowLeft: -.2, ArrowRight: .2 }[ev.key]; if (!k) return; ev.preventDefault(); yaw += k; ultimo = performance.now(); sucio = true; pide(); });
  if ("IntersectionObserver" in window) new IntersectionObserver(en => { visible = en[0].isIntersecting; if (visible) { previo = performance.now(); pide(); } }).observe(canvas);
  if ("ResizeObserver" in window) new ResizeObserver(() => { sucio = true; pide(); }).observe(canvas);
  pide();
  return {
    modelo(g, col, entrada) { act = [g, col]; c.modelo(g); c.color(col, 0); if (entrada && !o.quieto) extra = .8; sucio = true; pide(); },
    color(col) { if (act) act[1] = col; c.color(col, o.quieto ? 0 : 320, () => { sucio = true; pide(); }); sucio = true; pide(); },
    /* Lleva el marco a una pose fija (de frente, para ponerlo en la cara) o lo suelta con null */
    mira(pose) { fijo = pose; arrastra = false; pid = null; yaw += extra; extra = 0; ultimo = performance.now() - 1800; previo = performance.now(); pide(); },
    /* Foto fija para las fichas: devuelve un PNG con fondo transparente */
    foto(g, col, w, hh) { const cw = canvas.width, ch = canvas.height; canvas.width = w; canvas.height = hh; c.modelo(g); c.color(col, 0); pinta(-.52, .13); const u = canvas.toDataURL("image/png"); canvas.width = cw; canvas.height = ch; if (act) { c.modelo(act[0]); c.color(act[1], 0); } sucio = true; pide(); return u; }
  };
}

/* ---------- Marco puesto sobre un retrato: se alinea con los ojos ---------- */
function puesto(canvas) {
  let c; try { c = crear(canvas); } catch (e) { console.warn(e); } if (!c) return null;
  let cara = null;
  const pinta = () => { if (!cara) return; c.ajusta(); const asp = canvas.width / canvas.height;
    const dx = cara.oi[0] - cara.od[0], dy = (cara.oi[1] - cara.od[1]) / asp, iod = Math.hypot(dx, dy), s = iod / 63;
    const mx = (cara.od[0] + cara.oi[0]) / 2, my = (cara.od[1] + cara.oi[1]) / 2, giro = Math.asin(Math.max(-.5, Math.min(.5, (cara.nariz[0] - mx) / iod / .55)));
    const rot = mul(Rz(-Math.atan2(dy, dx)), mul(Ry(giro), Rx(.1)));
    c.dibuja(mul(T(2 * mx - 1, 1 - 2 * my, 0), mul(E(2 * s, 2 * s * asp, -.004), mul(rot, T(0, -2, 11)))), rot, m3(rot), true); };
  if ("ResizeObserver" in window) new ResizeObserver(pinta).observe(canvas);
  c.alRestaurar = pinta;
  return { modelo(g, col) { c.modelo(g); c.color(col, 0); pinta(); }, color(col, ms) { c.color(col, ms == null ? 320 : ms, pinta); pinta(); }, cara(x) { cara = x; pinta(); } };
}

window.Gafas3D = { visor, puesto, ANCHO, ALTO };
})();
