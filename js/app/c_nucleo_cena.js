import {
  CAM
} from "./c_luz_motor.js";
import {
  material
} from "./c_nucleo_shader.js";
import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix4,
  Mesh,
  NoColorSpace,
  RepeatWrapping,
  SRGBColorSpace,
  Sphere,
  Texture,
  Vector3
} from "./c_build_three.module.js";

// v2/js/nucleo/acervo_mapa.js
var PACOTE = { "puff_cubo": 0, "polt_lounge": 1, "almo_zig": 2, "esc_cinza": 2, "polt_giro_creme": 3, "q_floresta": 3, "sofa_chaise": 4, "cama_cinza": 4, "ph_planta_mesa": 5, "ph_polt_0": 5, "ph_planta_alta_1": 6, "gamer_cinza": 6, "ph_armario": 7, "sofa_nuvem": 7, "polt_aberta": 8, "ph_planta_alta_0": 8, "almo_marinho": 9, "cama_revolve": 9, "polt_giro_cinza": 10, "puff_bege": 10, "almo_mosaico": 11, "sofa_apex": 11, "tap_creme": 12, "sofa_cyprus": 12, "tap_ondas": 13, "bean_cinza": 13, "almo_geo": 14, "ph_planta_folha_0": 14, "ph_polt_lounge": 15, "sofa_couro": 15, "piso_curva": 15, "gamer_branca": 16, "gamer_alta": 16, "piso_globo": 16, "vent_madeira": 17, "estante_metal": 17, "ph_planta_folha_1": 17, "sofa_encosto_couro": 18, "sofa_bloco": 18, "rack_oak": 18, "esp_organico": 18, "cama_compacta": 19, "q_ondas": 19, "mesa_gamer": 19, "piso_led": 19, "mesa_nogueira": 20, "vent_reto": 20, "ph_exib": 20, "aran_concreto": 20, "ph_pend_0": 21, "pend_domo": 21, "rack_nog": 21, "ph_vaso_latao": 21, "centro_oval": 22, "centro_retang": 22, "ph_centro_ret": 22, "q_agata": 22, "vaso_trio": 22, "ar_portatil": 23, "estante_fina": 23, "pend_concreto": 23, "vent_preto": 23, "esp_corpo": 23, "rack_preto": 24, "q_monstera": 24, "centro_marm": 24, "mesa_oak": 24, "piso_arco": 24, "vaso_alto": 25, "q_azul_ouro": 25, "ph_pend_1": 25, "q_abs_preto": 25, "mesa_branca": 25, "lat_gaveta": 25, "ph_polt_1": 26, "rack_branco_pe": 26, "relogio": 26, "rack_susp": 26, "rack_branco": 26, "vaso_branco": 26, "vaso_par": 26, "centro_preta": 27, "esp_pilula": 27, "q_montanha": 27, "ph_vaso_cer": 27, "lat_preta": 27, "vaso_preto": 27, "c_cerebro": 28, "c_couve": 28, "c_chifre": 28, "c_leque": 29, "c_ramos": 29, "c_dedo": 29, "c_alface": 30, "c_estrela": 30, "c_meandro": 30, "c_rocha": 30, "r_pedra_a": 31, "r_pedra_b": 31, "r_pedra_c": 31, "r_concha": 31, "r_raiz": 32, "r_galho": 32, "r_samamb_a": 33, "r_samamb_b": 33, "r_cala_a": 33, "r_cala_c": 33, "r_antur_c": 34, "r_antur_e": 34, "r_arbu_a": 34, "r_arbu_c": 34, "r_rosca_a": 35, "r_rosca_d": 35, "r_pachira_t": 36, "r_pachira_f": 36, "r_vaso_1": 37, "r_vaso_3": 37, "r_tigela": 37 };

// v2/js/nucleo/acervo.js
var b64 = (s) => {
  const b = atob(s), u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u;
};
async function infla(u) {
  const s = new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate"));
  return new Uint8Array(await new Response(s).arrayBuffer());
}
var memo = /* @__PURE__ */ new Map();
var pac = /* @__PURE__ */ new Map();
function pacote(base, n) {
  if (globalThis.RAIZ) throw new Error("acervo");
  const u = base + "p" + String(n).padStart(2, "0") + (globalThis.CASA?.acervo || ".json");
  if (!pac.has(u)) {
    const p = fetch(u).then(async (r) => {
      if (!r.ok) throw new Error("pacote " + u + " " + r.status);
      return u.endsWith(".bin") ? JSON.parse(new TextDecoder().decode(await infla(new Uint8Array(await r.arrayBuffer())))) : r.json();
    });
    p.catch(() => pac.delete(u));
    pac.set(u, p);
  }
  return pac.get(u);
}
function carrega(id, base = "acervo/") {
  if (!memo.has(id)) memo.set(id, (async () => {
    const o = (await pacote(base, PACOTE[id]))[id];
    if (!o) throw new Error("peça " + id + " não encontrada");
    return monta(o);
  })().catch((e) => {
    memo.delete(id);
    throw e;
  }));
  return memo.get(id);
}
var adianta = (e) => {
  for (const i of e.itens || []) {
    const k = String(i.o || "").split("@")[0];
    if (k in PACOTE) carrega(k).catch(() => {
    });
  }
};
async function monta(o) {
  const u = await infla(b64(o.geo));
  let q = 0;
  const pega = (n2) => {
    const r2 = u.subarray(q, q + n2);
    q += n2;
    return r2;
  };
  const inv = (n2, s, b) => {
    const m = n2 * s, r2 = pega(m * b), o2 = new Int32Array(m);
    for (let k = 0; k < s; k++) {
      let p = 0;
      for (let i = 0; i < n2; i++) {
        const j = i * s + k;
        let v = 0;
        for (let c = b - 1; c >= 0; c--) v = v * 256 + r2[c * m + j];
        const d = v & 1 ? -((v + 1) / 2) : v / 2;
        p += d;
        o2[j] = p;
      }
    }
    return o2;
  };
  const { nv, nt, gv, gt } = o;
  const qp = inv(nv, 3, 4), qn = inv(nv, 2, 2), qu = inv(nv, 2, 4), gi = inv(nv, 3, 4), gw = pega(nv * 3).slice(), cl = pega(nv).slice(), ix = inv(nt * 3, 1, 4), gp = inv(gv, 3, 4), gn = new Int8Array(pega(gv * 2).slice().buffer), gT = inv(gt * 3, 1, 4), alb = pega(gt * 3);
  const oc = (x, y, o2, j) => {
    let z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) {
      const a2 = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1), b = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1);
      x = a2;
      y = b;
    }
    const l = Math.hypot(x, y, z) || 1;
    o2[j] = x / l;
    o2[j + 1] = y / l;
    o2[j + 2] = z / l;
  };
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2);
  for (let i = 0; i < nv * 3; i++) P[i] = o.lo[i % 3] + qp[i] * o.esc;
  for (let i = 0; i < nv; i++) {
    oc(qn[i * 2] / 2047, qn[i * 2 + 1] / 2047, N, i * 3);
    U[i * 2] = o.uv[0] + qu[i * 2] / 65535 * o.uv[2];
    U[i * 2 + 1] = o.uv[1] + qu[i * 2 + 1] / 65535 * o.uv[3];
  }
  const GP = new Float32Array(gv * 3), GN = new Float32Array(gv * 3), C = new Float32Array(gt * 3);
  for (let i = 0; i < gv * 3; i++) GP[i] = o.lo[i % 3] + gp[i] * o.esc;
  for (let i = 0; i < gv; i++) oc(gn[i * 2] / 127, gn[i * 2 + 1] / 127, GN, i * 3);
  for (let i = 0; i < gt * 3; i++) C[i] = Math.min(0.9, Math.pow(alb[i] / 255, 2.2));
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(P, 3));
  g.setAttribute("normal", new BufferAttribute(N, 3));
  g.setAttribute("uv", new BufferAttribute(U, 2));
  g.setAttribute("gi", new BufferAttribute(Uint32Array.from(gi), 3));
  g.setAttribute("gw", new BufferAttribute(gw, 3, true));
  g.setAttribute("cl", new BufferAttribute(cl, 1));
  g.setIndex(new BufferAttribute(nv < 65536 ? Uint16Array.from(ix) : Uint32Array.from(ix), 1));
  g.computeBoundingBox();
  g.computeBoundingSphere();
  const tex = async (s, srgb) => {
    if (!s) return null;
    const bmp = await createImageBitmap(new Blob([b64(s)], { type: "image/webp" }), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    const t = new Texture(bmp);
    t.flipY = false;
    t.wrapS = t.wrapT = RepeatWrapping;
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    t.anisotropy = 8;
    t.generateMipmaps = true;
    t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
    t.needsUpdate = true;
    return t;
  };
  const [a, n, r, e] = await Promise.all([tex(o.alb, 1), tex(o.nor), tex(o.orm), tex(o.emi, 1)]);
  return { id: o.id, nome: o.nome, tipo: o.tipo, dim: o.dim, geo: g, luz: { P: GP, N: GN, T: Uint32Array.from(gT), C, dupla: false, grades: [] }, tex: { alb: a, nor: n, orm: r, emi: e }, cor: o.cor, met: o.met, rug: o.rug, alfa: o.alfa, mats: o.mats };
}

// v2/js/nucleo/cena.js
var cont = 0;
function caixas(pc, max = 10, n = 14) {
  if (pc.caixas) return pc.caixas;
  const P = pc.P, T = pc.T, V = pc.V || P;
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < V.length; i++) {
    lo[i % 3] = Math.min(lo[i % 3], V[i]);
    hi[i % 3] = Math.max(hi[i % 3], V[i]);
  }
  const d = hi.map((h2, i) => Math.max(h2 - lo[i], 0.01)), m = Math.max(...d) / n;
  const N = d.map((x) => Math.max(1, Math.min(n + 2, Math.round(x / m)))), c = d.map((x, i) => x / N[i]);
  const g = new Uint8Array(N[0] * N[1] * N[2]), id = (i, j, k) => (k * N[1] + j) * N[0] + i;
  const cel = (p, e) => Math.max(0, Math.min(N[e] - 1, Math.floor((p - lo[e]) / c[e])));
  for (let t = 0; t < T.length; t += 3) {
    const a = [0, 1, 2].map((e) => V[T[t] * 3 + e]), b = [0, 1, 2].map((e) => V[T[t + 1] * 3 + e]), q = [0, 1, 2].map((e) => V[T[t + 2] * 3 + e]);
    const L = Math.max(Math.hypot(...a.map((x, i) => x - b[i])), Math.hypot(...a.map((x, i) => x - q[i])), Math.hypot(...b.map((x, i) => x - q[i])));
    const s = Math.max(1, Math.ceil(L / (Math.min(...c) * 0.7)));
    for (let i = 0; i <= s; i++) for (let j = 0; j <= s - i; j++) {
      const u2 = i / s, v = j / s, w2 = 1 - u2 - v;
      const p = [0, 1, 2].map((e) => a[e] * w2 + b[e] * u2 + q[e] * v + ((lo[e] + hi[e]) / 2 - a[e]) * 1e-4);
      g[id(cel(p[0], 0), cel(p[1], 1), cel(p[2], 2))] = 1;
    }
  }
  const h = g.slice();
  for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) {
    if (g[id(i, j, k)]) continue;
    let ok = 0;
    const f = (di, dj, dk) => {
      let x = i + di, y = j + dj, z = k + dk;
      while (x >= 0 && y >= 0 && z >= 0 && x < N[0] && y < N[1] && z < N[2]) {
        if (g[id(x, y, z)]) return 1;
        x += di;
        y += dj;
        z += dk;
      }
      return 0;
    };
    ok = f(1, 0, 0) & f(-1, 0, 0) & f(0, 1, 0) & f(0, -1, 0) & f(0, 0, 1) & f(0, 0, -1);
    if (ok) h[id(i, j, k)] = 1;
  }
  const R = [];
  const u = h;
  for (let q = 0; q < max; q++) {
    let best = null, bv = 0;
    for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) {
      if (!u[id(i, j, k)]) continue;
      const s2 = [i, j, k], e2 = [i, j, k];
      let mud = 1;
      const cheio = (x0, y0, z0, x1, y1, z1) => {
        for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (!u[id(x, y, z)]) return 0;
        return 1;
      };
      const ord = [[0, 1, 2], [1, 0, 2], [2, 1, 0]][(i + j + k) % 3];
      while (mud) {
        mud = 0;
        for (const a2 of ord) {
          if (e2[a2] + 1 < N[a2]) {
            const s22 = s2.slice(), e22 = e2.slice();
            s22[a2] = e2[a2] + 1;
            e22[a2] = e2[a2] + 1;
            if (cheio(...s22, ...e22)) {
              e2[a2]++;
              mud = 1;
            }
          }
        }
      }
      const v = (e2[0] - s2[0] + 1) * (e2[1] - s2[1] + 1) * (e2[2] - s2[2] + 1);
      if (v > bv) {
        bv = v;
        best = [s2, e2];
      }
    }
    if (!best || bv < 2 && q > 0) break;
    const [s, e] = best;
    for (let z = s[2]; z <= e[2]; z++) for (let y = s[1]; y <= e[1]; y++) for (let x = s[0]; x <= e[0]; x++) u[id(x, y, z)] = 0;
    const a = s.map((x, i) => lo[i] + x * c[i]), b = e.map((x, i) => lo[i] + (x + 1) * c[i]);
    R.push({ c: a.map((x, i) => (x + b[i]) / 2), h: a.map((x, i) => Math.max(4e-3, (b[i] - x) / 2 - c[i] * 0.12)), v: bv });
  }
  const ce = lo.map((x, i) => (x + hi[i]) / 2);
  pc.esfera = [...ce, Math.hypot(...d) / 2];
  let cm = [0, 0, 0], w = 0;
  if (pc.C) for (let t = 0; t < pc.C.length; t += 3) {
    cm[0] += pc.C[t];
    cm[1] += pc.C[t + 1];
    cm[2] += pc.C[t + 2];
    w++;
  }
  pc.corM = w ? cm.map((x) => x / w) : [0.5, 0.5, 0.5];
  pc.lo = lo;
  pc.hi = hi;
  return pc.caixas = R;
}
var bCache = /* @__PURE__ */ new WeakMap();
var poeBlocos = (g, L) => bCache.set(g, L);
function blocos(g) {
  if (bCache.has(g)) {
    const L2 = bCache.get(g);
    if (L2) {
      for (const h of L2) for (const n in g.attributes) if (h.attributes[n] !== g.attributes[n]) h.setAttribute(n, g.attributes[n]);
    }
    return L2;
  }
  const ix = g.index?.array, nt = ix ? ix.length / 3 : 0;
  if (nt < 5e3) {
    bCache.set(g, null);
    return null;
  }
  const p = g.attributes.position.array, C = new Float32Array(nt * 3);
  for (let i = 0; i < nt; i++) for (let k = 0; k < 3; k++) C[i * 3 + k] = p[ix[i * 3] * 3 + k] + p[ix[i * 3 + 1] * 3 + k] + p[ix[i * 3 + 2] * 3 + k];
  const R = [];
  const corta = (T) => {
    if (T.length <= 3200) {
      R.push(T);
      return;
    }
    const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    for (const t of T) for (let k = 0; k < 3; k++) {
      const v = C[t * 3 + k];
      if (v < a[k]) a[k] = v;
      if (v > b[k]) b[k] = v;
    }
    const d = b.map((x2, k) => x2 - a[k]), e = d[0] >= d[1] && d[0] >= d[2] ? 0 : d[1] >= d[2] ? 1 : 2, m = (a[e] + b[e]) / 2;
    let n = 0;
    for (const t of T) if (C[t * 3 + e] < m) n++;
    if (n < T.length * 0.12 || n > T.length * 0.88) {
      const h = T.length >> 1, o = Float32Array.from(T, (t) => C[t * 3 + e]).sort()[h];
      n = 0;
      for (const t of T) if (C[t * 3 + e] < o) n++;
      if (!n || n === T.length) {
        R.push(T);
        return;
      }
      const x2 = new Uint32Array(n), y2 = new Uint32Array(T.length - n);
      let i2 = 0, j2 = 0;
      for (const t of T) C[t * 3 + e] < o ? x2[i2++] = t : y2[j2++] = t;
      corta(x2);
      corta(y2);
      return;
    }
    const x = new Uint32Array(n), y = new Uint32Array(T.length - n);
    let i = 0, j = 0;
    for (const t of T) C[t * 3 + e] < m ? x[i++] = t : y[j++] = t;
    corta(x);
    corta(y);
  };
  corta(Uint32Array.from({ length: nt }, (_, i) => i));
  const L = R.map((T) => {
    T.sort();
    const I = new ix.constructor(T.length * 3);
    const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    for (let i = 0; i < T.length; i++) for (let k = 0; k < 3; k++) {
      const v = I[i * 3 + k] = ix[T[i] * 3 + k];
      for (let e = 0; e < 3; e++) {
        const q = p[v * 3 + e];
        if (q < a[e]) a[e] = q;
        if (q > b[e]) b[e] = q;
      }
    }
    const h = new BufferGeometry();
    for (const n in g.attributes) h.setAttribute(n, g.attributes[n]);
    h.setIndex(new BufferAttribute(I, 1));
    h.boundingBox = new Box3(new Vector3(...a), new Vector3(...b));
    h.boundingSphere = h.boundingBox.getBoundingSphere(new Sphere());
    return h;
  });
  bCache.set(g, L);
  return L;
}
function emBlocos(me) {
  const B = blocos(me.geometry);
  if (!B) return;
  const cam = me.layers.mask;
  me.layers.mask = 0;
  me.pedacos = B.map((g) => {
    const q = new Mesh(g, me.material);
    q.renderOrder = me.renderOrder;
    q.layers.mask = cam;
    q.dono = me;
    me.add(q);
    return q;
  });
}
var folhaLm = (m, u, g) => {
  const a = m.geometry.attributes.lm.array;
  let x = 0, y = 0;
  for (let i = 0; i < a.length; i += 2) {
    if (a[i] > x) x = a[i];
    if (a[i + 1] > y) y = a[i + 1];
  }
  u.uLs.value.set(g.x, g.y, g.x + x, g.y + y);
};
function solta() {
  this.array = new this.array.constructor(0);
}
function enxuga(me) {
  const g = me.geometry;
  if (!g.propria || g.enxuta) return;
  g.enxuta = true;
  for (const n of ["normal", "uv", "gi", "gw", "ng"]) g.attributes[n]?.onUpload(solta);
}
var Cena = class {
  constructor(rd) {
    this.rd = rd;
    this.luz = rd.luz;
    this.itens = /* @__PURE__ */ new Map();
    this.saindo = /* @__PURE__ */ new Set();
    this.anims = /* @__PURE__ */ new Set();
    this.mov = /* @__PURE__ */ new Map();
    this.precisa = false;
    this.qual = "alta";
    this.extraLuz = [];
    this.sondas = null;
    this.canais = [8, 9, 10, 11, 12];
  }
  // canal de luz só da peça: ligar, apagar, regular e colorir sem recalcular nada
  _canal(it) {
    if (it.canal !== void 0) return it.canal;
    if (!it.estado || it.peca.tela || !it.luzes.some((l) => l.g === 1 || l.g === 5) || !this.canais.length) return it.canal = 0;
    const c = it.canal = this.canais.shift();
    it.g0 = it.luzes.find((l) => l.g === 1 || l.g === 5).g;
    for (const m of it.malhas) {
      const u = m.material.uniforms;
      if (u?.uEg && (u.uEg.value === 1 || u.uEg.value === 5)) u.uEg.value = c;
    }
    return c;
  }
  // quanto a cor e a força escolhidas mudam a luz da peça
  ganho(it) {
    const t = it.tom, l = it.luzes.find((l2) => l2.g === it.g0);
    if (!t) return [1, 1, 1];
    if (!t.cor) return [t.f, t.f, t.f];
    const b = Math.max(...l.c) || 1, y = 0.2126 * l.c[0] * 1.55 + 0.7152 * l.c[1] * 0.95 + 0.0722 * l.c[2] * 0.42, Y = 0.2126 * t.cor[0] * 1.55 + 0.7152 * t.cor[1] * 0.95 + 0.0722 * t.cor[2] * 0.42, k = Math.min(y / Math.max(Y, 0.05), b * 2.2) * t.f;
    return t.cor.map((x, i) => x * k / Math.max(l.c[i], 1e-6));
  }
  // peca: {id?,pc,partes:[{geo,mat:opcoes|nome,lm,camada}],luzes} ; mats: nome->opcoes
  instala(chave, peca, mats = {}, { pos = [0, 0, 0], rot = 0, quat = null } = {}) {
    const gr = new Group();
    gr.matrixAutoUpdate = true;
    gr.position.set(...pos);
    if (quat) gr.quaternion.copy(quat);
    else gr.rotation.y = rot;
    gr.chave = chave;
    const it = { chave, id: chave + "#" + ++cont, peca, sala: this.rd.sala_, g: gr, malhas: [], mats, mundo: new Matrix4(), exato: false };
    const pc = peca.pc ? { ...peca.pc, id: it.id } : null;
    it.pc = pc;
    it.nos = {};
    if (peca.nos) {
      for (const [k, o] of peca.nos) {
        const n = new Group();
        n.name = k;
        it.nos[k] = n;
        const pai = o.pai && peca.nos.get(o.pai);
        n.position.set(...pai ? o.p.map((x, i) => x - pai.p[i]) : o.p);
        n.pos0 = n.position.clone();
        (o.pai && it.nos[o.pai] ? it.nos[o.pai] : gr).add(n);
      }
    }
    for (const p of peca.partes) {
      const op = typeof p.mat === "string" ? mats[p.mat] || mats["*"] || { cor: "#888" } : p.mat;
      const m = op.isMaterial ? op : material(op, p.lm != null);
      const me = new Mesh(p.geo, m);
      me.renderOrder = /^viz_/.test(chave) ? 3 : /^(vaos|piso|teto|fun|dir|tras|esq|rodape)$/.test(chave) ? 2 : 0;
      me.parte = p;
      me.item = it;
      me.layers.set(p.camada || 0);
      if (op.vidro) me.renderOrder = op.ordem ?? 10;
      it.malhas.push(me);
      if (!op.vidro && !op.espelho && !op.vento && !/^cort/.test(chave)) emBlocos(me);
      if (!/^cort/.test(chave) && !peca.aoVivo) enxuga(me);
      (p.no ? it.nos[p.no] : gr).add(me);
      if (op.espelho) {
        me.layers.set(CAM.ESPELHO);
        this.rd.espelhos.push({ m: me, n: op.espelho.n || [0, 0, 1], o: op.espelho.o, plano: op.espelho.plano });
      }
    }
    for (const f of peca.filhos || []) gr.add(f);
    it.luzes = peca.luzes || [];
    if (pc) {
      this._liga(it);
    }
    this.rd.cena.add(gr);
    this.itens.set(chave, it);
    it.aoVivo = peca.aoVivo;
    for (const m of it.malhas) if (m.material.uniforms) m.material.uniforms.uMov.value = 1;
    this.rd.mudou = true;
    return it;
  }
  _liga(it) {
    const a = this.luz.aloca(it.pc);
    it.a = a;
    for (const m of it.malhas) {
      const u = m.material.uniforms;
      if (!u) continue;
      if (m.parte.lm != null) {
        const g = a.g[m.parte.lm];
        u.uLm.value.set(g.x, g.y);
        folhaLm(m, u, g);
      } else u.uR0.value = a.r0;
    }
  }
  // devolve à placa de vídeo o que nenhuma peça usa mais: sem isto o programa ia ficando pesado a cada troca. Aos poucos, para não engasgar
  _varre() {
    const V = this.velhas;
    if (!V?.size) return;
    const uso = /* @__PURE__ */ new Set();
    this.rd.cena.traverse((o) => o.geometry && uso.add(o.geometry));
    for (const it of this.itens.values()) it.g?.traverse?.((o) => o.geometry && uso.add(o.geometry));
    let n = 0;
    for (const g of V) {
      V.delete(g);
      if (!uso.has(g)) {
        g.dispose();
        if (++n >= 60) break;
      }
    }
    if (V.size) this.tVe = setTimeout(() => this._varre(), 60);
  }
  remove(it) {
    if (it.foi) return;
    it.foi = true;
    if (it.canal) this.canais.push(it.canal);
    this.rd.cena.remove(it.g);
    if (this.itens.get(it.chave) === it) this.itens.delete(it.chave);
    this.saindo.delete(it);
    this.rd.espelhos = this.rd.espelhos.filter((e) => !it.malhas.includes(e.m));
    for (const m of it.malhas) if (!this.rd.retem(m.material)) m.material.dispose();
    it.g.traverse((o) => {
      if (o.geometry) (this.velhas ||= /* @__PURE__ */ new Set()).add(o.geometry);
    });
    clearTimeout(this.tVe);
    this.tVe = setTimeout(() => this._varre(), 4e3);
    if (it.pc) this.luz.solta(it.pc.id);
    if (it.peca.solta) it.peca.solta();
    this.rd.mudou = true;
  }
  // reaproveita a mesma área de luz (pintura, troca de piso): mesma grade, outra cor
  substitui(chave, peca, mats) {
    const v = this.itens.get(chave);
    const a = v && v.a;
    const igual = a && peca.pc.grades.length === v.pc.grades.length && peca.pc.grades.every((g, i) => g.nu === v.pc.grades[i].nu && g.nv === v.pc.grades[i].nv) && (peca.pc.P?.length || 0) === (v.pc.P?.length || 0);
    const it = this.instala.call({ ...this, _liga: () => {
    }, rd: this.rd, luz: this.luz, itens: this.itens }, chave, peca, mats, { pos: v ? v.g.position.toArray() : [0, 0, 0], quat: v ? v.g.quaternion : null });
    if (igual) {
      it.id = v.id;
      it.pc = { ...peca.pc, id: v.id };
      a.pc = it.pc;
      v.pc = null;
      it.a = a;
      it.herda = true;
      for (const m of it.malhas) {
        const u = m.material.uniforms;
        if (m.parte.lm != null) {
          const g = a.g[m.parte.lm];
          u.uLm.value.set(g.x, g.y);
          folhaLm(m, u, g);
        } else u.uR0.value = a.r0;
        u.uMov.value = 0;
      }
      it.exato = true;
    } else try {
      this._liga(it);
    } catch (e) {
      this.remove(it);
      if (v) this.itens.set(chave, v);
      throw e;
    }
    return [it, v];
  }
  entradas() {
    const L = [];
    if (this.sondas) L.push({ pc: this.sondas, m: new Matrix4() });
    for (const it of this.itens.values()) {
      if (!it.pc || it.semLuz) continue;
      L.push({ pc: it.pc, m: it.alvo || (it.g.updateMatrixWorld(true), it.g.matrixWorld.clone()), it });
    }
    for (const it of this.saindo) if (it.pc) L.push({ pc: it.pc, m: (it.g.updateMatrixWorld(true), it.g.matrixWorld.clone()), it, sai: 1 });
    return L;
  }
  luzes() {
    const L = [...this.extraLuz];
    const v = new Vector3();
    for (const it of this.itens.values()) {
      if (!it.luzes.length) continue;
      const cn = this._canal(it);
      if (it.apagada && !cn) continue;
      const m = it.alvo || (it.g.updateMatrixWorld(true), it.g.matrixWorld);
      const tp = (p) => v.set(...p).applyMatrix4(m).toArray(), td = (p) => {
        const l = Math.hypot(...p);
        v.set(...p).transformDirection(m).multiplyScalar(l);
        return v.toArray();
      };
      for (const l of it.luzes) {
        const q = { ...l, p: tp(l.p), n: td(l.n || [0, -1, 0]) };
        if (cn && (l.g === 1 || l.g === 5)) {
          q.g0 = l.g;
          q.g = cn;
        } else if (it.apagada) continue;
        if (it.tom && l.g === 5) {
          const t = it.tom, b = Math.max(...l.c) || 1;
          if (t.cor) {
            const y = 0.2126 * l.c[0] * 1.55 + 0.7152 * l.c[1] * 0.95 + 0.0722 * l.c[2] * 0.42, Y = 0.2126 * t.cor[0] * 1.55 + 0.7152 * t.cor[1] * 0.95 + 0.0722 * t.cor[2] * 0.42;
            q.c = t.cor.map((x) => x * Math.min(y / Math.max(Y, 0.05), b * 2.2) * t.f);
            if (l.c2) q.c2 = q.c;
          } else {
            q.c = l.c.map((x) => x * t.f);
            if (l.c2) q.c2 = l.c2.map((x) => x * t.f);
          }
        }
        if (l.u) q.u = td(l.u);
        if (l.v) q.v = td(l.v);
        L.push(q);
      }
    }
    const tem = new Set(L.filter((l) => !l.sobra).map((l) => l.g));
    return L.filter((l) => !l.sobra || tem.has(l.g));
  }
  // pede uma nova solução de luz (junta pedidos)
  pede(q = "alta") {
    this.precisa = true;
    this.qual = q;
  }
  _resolve() {
    this.precisa = false;
    const sem = new Set([...this.mov.keys()].map((k) => this.itens.get(k)?.pc?.id).filter(Boolean));
    for (const it of this.saindo) if (it.pc) sem.add(it.pc.id);
    const E = this.entradas();
    this.pend = E.filter((e) => e.it && !e.sai).map((e) => e.it);
    this.luz.resolve(E, this.luzes(), this.qual, sem.size ? sem : null);
  }
  // luz guardada: grava e devolve a solução final, peça por peça, para qualquer posição no atlas
  guardaLuz() {
    const u = this.luz.ult, TW = this.luz.TW, I = [], dono = /* @__PURE__ */ new Map();
    for (const it of this.itens.values()) if (it.canal) dono.set(it.canal, it.chave);
    const L = [...this.itens.values()].filter((i) => i.pc && i.a).map((i) => [i.chave, i.a]);
    const s = this.luz.pecas.get("__sondas");
    if (s) L.push(["__sondas", s]);
    let T = 0;
    for (const [k, a] of L) {
      const g = a.g.map((q) => [q.w, q.h]);
      I.push([k, a.n, g]);
      T += a.n + g.reduce((s2, q) => s2 + q[0] * q[1], 0);
    }
    const G2 = u.usados.map((g) => g > 7 ? [g, dono.get(g) || ""] : [g]), E = new Uint32Array(T * G2.length), D = new Uint32Array(T * G2.length);
    let o = 0;
    const D0 = new Uint32Array(u.D.buffer, u.D.byteOffset, u.D.length);
    for (let j = 0; j < G2.length; j++) for (const [, a] of L) {
      const c = (r, n) => {
        E.set(u.E.subarray(j * u.nR + r, j * u.nR + r + n), o);
        D.set(D0.subarray(j * u.nR + r, j * u.nR + r + n), o);
        o += n;
      };
      if (a.n) c(a.r0, a.n);
      for (const g of a.g) for (let y = 0; y < g.h; y++) c((g.y + y) * TW + g.x, g.w);
    }
    return { I, G: G2, E, D };
  }
  luzPronta({ I, G: G2, E, D }) {
    const lz = this.luz;
    if (lz.erro) return false;
    const A = [], tem = /* @__PURE__ */ new Set();
    for (const [k, n, g] of I) {
      const it = k === "__sondas" ? null : this.itens.get(k);
      if (k !== "__sondas" && !it?.pc) {
        console.warn("luz guardada não serve: falta", k);
        return false;
      }
      const a = it ? it.a : lz.aloca(this.sondas);
      if (a.n !== n || a.g.length !== g.length || a.g.some((q, i) => q.w !== g[i][0] || q.h !== g[i][1])) {
        console.warn("luz guardada não serve: mudou", k, a.n, n, JSON.stringify(a.g.map((q) => [q.w, q.h])), JSON.stringify(g));
        return false;
      }
      A.push(a);
      tem.add(k);
    }
    for (const [k, it] of this.itens) {
      if (it.luzes.length) this._canal(it);
      if (it.pc && !tem.has(k)) return false;
    }
    const us = [];
    for (const [g, k] of G2) {
      const c = !k ? g : this.itens.get(k)?.canal;
      if (!c && c !== 0) {
        console.warn("luz guardada não serve: canal", g, k);
        return false;
      }
      us.push(c);
    }
    this.luzes();
    const En = this.entradas();
    this.pend = En.filter((e) => e.it && !e.sai).map((e) => e.it);
    lz.entrega(En, this.luzes(), A, us, E, D);
    return true;
  }
  // ---- movimento
  comecaMov(chave) {
    const it = this.itens.get(chave);
    if (!it || !it.pc) return;
    it.g.updateMatrixWorld(true);
    if (it.exato) this.luz.solta_(it.pc.id, it.g.matrixWorld);
    caixas(it.pc);
    this.mov.set(chave, it);
    it.exato = false;
    it.alvo = null;
    this.pede("alta");
  }
  fimMov(chave) {
    const it = this.mov.get(chave);
    if (!it) return;
    this.mov.delete(chave);
    it.voltando = true;
    this.pede("alta");
  }
  aoLuz(m, novos) {
    for (const it of this.pend || []) {
      if (this.mov.has(it.chave)) continue;
      if (!it.exato) {
        it.exato = true;
        it.voltando = false;
      }
      if (it.aoNascer) {
        const f = it.aoNascer;
        it.aoNascer = null;
        f();
      }
    }
    this.rd.fraco = true;
  }
  quadro(dt) {
    if (this.precisa && !this.segura && !this.luz.erro) this._resolve();
    for (const it of [...this.itens.values(), ...this.saindo]) {
      const alvo = it.exato && !this.mov.has(it.chave) ? 0 : 1;
      for (const me of it.malhas) {
        const u = me.material.uniforms;
        if (!u || me.parte.lm != null) continue;
        const v = u.uMov.value;
        if (v !== alvo) {
          const p = dt / (alvo ? 0.12 : 0.35);
          u.uMov.value = alvo > v ? Math.min(alvo, v + p) : Math.max(alvo, v - p);
          this.rd.mudou = true;
        }
      }
    }
    const L = [];
    for (const it of this.itens.values()) {
      if (!it.pc || !it.pc.T) continue;
      if (this.mov.has(it.chave) || it.voltando) {
        it.g.updateMatrixWorld(true);
        caixas(it.pc);
        const c = it.pc.esfera;
        const p = new Vector3(c[0], c[1], c[2]).applyMatrix4(it.g.matrixWorld);
        let E = [0, 0, 0];
        for (const n of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]]) {
          const e = this.luz.sonda([p.x, p.y, p.z], n);
          for (let i = 0; i < 3; i++) E[i] += e[i] / 5;
        }
        L.push({ id: it.pc.id, m: it.g.matrixWorld, caixas: it.pc.caixas, esfera: c, cor: it.pc.corM.map((x, i) => x * E[i] * 0.8) });
      }
    }
    if (L.length || this.luz.din.length) this.luz.movendo(L);
    let vivo = this.mov.size > 0;
    for (const a of this.anims) if (!a.quieto) {
      vivo = true;
      break;
    }
    for (const a of [...this.anims]) {
      if (a(dt) === false) this.anims.delete(a);
    }
    this.mini = [];
    this.telaNova = false;
    this.vivos = [...this.mov.values(), ...this.toques || []];
    this.toques = null;
    for (const it of this.itens.values()) {
      if (!it.aoVivo) continue;
      if (this.rd.leve?.itR && !it.peca.tela) {
        it.dtG = Math.min(0.1, (it.dtG || 0) + dt);
        continue;
      }
      const v = it.aoVivo(dt + (it.dtG || 0), it);
      it.dtG = 0;
      if (v === "mini") this.mini.push(it);
      else if (v === "tela") this.telaNova = true;
      else if (v !== false && v !== void 0) {
        vivo = true;
        this.vivos.push(it);
      }
    }
    return vivo;
  }
};
async function doAcervo(id, op = {}) {
  const a = await carrega(id);
  const m = { cor: op.cor ?? (a.cor ? [a.cor[0], a.cor[1], a.cor[2]] : "#fff"), rug: (op.rug ?? 1) * (a.rug ?? 1), met: a.met ?? 0, abo: a.tex, det: op.det, detE: op.detE, detN: op.detN, detA: op.detA, pelo: op.pelo, pernas: op.pernas, suj: op.suj, nor: op.nor, ocl: op.ocl };
  if (a.alfa !== "OPAQUE") m.folha = 1;
  return { id, pc: a.luz, partes: [{ geo: a.geo, mat: m }], luzes: op.luzes || [], dim: a.dim, nome: a.nome };
}

export {
  adianta,
  caixas,
  poeBlocos,
  blocos,
  Cena,
  doAcervo
};
