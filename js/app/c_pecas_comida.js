import {
  feito
} from "./c_pecas_marcas.js";
import {
  Molde,
  alea,
  ruido
} from "./c_nucleo_malha.js";
import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace
} from "./c_build_three.module.js";

// v2/js/nucleo/argila.js
var { min, max, abs, sqrt, hypot } = Math;
var junta = (a, b, k) => {
  const h = max(k - abs(a - b), 0) / k;
  return min(a, b) - h * h * k * 0.25;
};
var ovo = (x, y, z, c, r) => {
  const X = (x - c[0]) / r[0], Y = (y - c[1]) / r[1], Z = (z - c[2]) / r[2], k = hypot(X, Y, Z), q = hypot(X / r[0], Y / r[1], Z / r[2]);
  return q > 1e-9 ? k * (k - 1) / q : -min(...r);
};
var osso = (x, y, z, a, b, ra, rb) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], t = max(0, min(1, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / l));
  return hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - (ra + (rb - ra) * t);
};
function esculpe(m, mat, f, A, B, h, uv = (x, y, z) => [x * 4, z * 4 + y * 2]) {
  if (m.oco) return m;
  m._ini();
  const n = [0, 1, 2].map((i) => Math.ceil((B[i] - A[i]) / h) + 1), [X, Y, Z] = n, V = new Float32Array(X * Y * Z);
  let q = 0;
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) V[q++] = f(A[0] + i * h, A[1] + j * h, A[2] + k * h);
  const g = m.grupo(mat), id = new Int32Array(X * Y * Z).fill(-1), at = (i, j, k) => i + X * (j + Y * k), C = [0, 1, X, X + 1, X * Y, X * Y + 1, X * Y + X, X * Y + X + 1], AR = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], e = h * 0.5;
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) {
    const o = at(i, j, k);
    let mk = 0;
    for (let c = 0; c < 8; c++) if (V[o + C[c]] < 0) mk |= 1 << c;
    if (mk === 0 || mk === 255) continue;
    let x = 0, y = 0, z = 0, t = 0;
    for (const [a, b] of AR) {
      if ((mk >> a & 1) === (mk >> b & 1)) continue;
      const va = V[o + C[a]], vb = V[o + C[b]], s = va / (va - vb);
      x += (a & 1) + ((b & 1) - (a & 1)) * s;
      y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * s;
      z += (a >> 2) + ((b >> 2) - (a >> 2)) * s;
      t++;
    }
    let px = A[0] + (i + x / t) * h, py = A[1] + (j + y / t) * h, pz = A[2] + (k + z / t) * h, N;
    for (let r = 0; r < 2; r++) {
      const d = f(px, py, pz);
      N = [f(px + e, py, pz) - f(px - e, py, pz), f(px, py + e, pz) - f(px, py - e, pz), f(px, py, pz + e) - f(px, py, pz - e)];
      const l = hypot(...N) || 1;
      N = N.map((v) => v / l);
      if (!r) {
        const s = max(-h * 0.5, min(h * 0.5, d));
        px -= N[0] * s;
        py -= N[1] * s;
        pz -= N[2] * s;
      }
    }
    const w = uv(px, py, pz, N);
    id[o] = m._vd(g, [px, py, pz], N, w[0], w[1], null);
  }
  const passo = [1, X, X * Y];
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) {
    const o = at(i, j, k), d = V[o] < 0;
    for (let a = 0; a < 3; a++) {
      const o2 = o + passo[a];
      if (V[o2] < 0 === d) continue;
      const u = passo[(a + 1) % 3], v = passo[(a + 2) % 3], q2 = [id[o - u - v], id[o - v], id[o], id[o - u]];
      if (q2.some((t) => t < 0)) continue;
      if (d) g.I.push(q2[0], q2[1], q2[2], q2[0], q2[2], q2[3]);
      else g.I.push(q2[0], q2[2], q2[1], q2[0], q2[3], q2[2]);
    }
  }
  return m;
}

// v2/js/pecas/comida.js
var { PI, sin, cos, abs: abs2, pow, max: max2, min: min2, sqrt: sqrt2 } = Math;
var DP = PI * 2;
var E = PI / 2;
var hyp = Math.hypot;
var lim = (x, a = 0, b = 1) => min2(b, max2(a, x));
var mix = (a, b, t) => a + (b - a) * t;
var liso = (t) => {
  t = lim(t);
  return t * t * (3 - 2 * t);
};
var hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
var CACHE = /* @__PURE__ */ new Map();
function pinta(id, n, f) {
  if (CACHE.has(id)) return CACHE.get(id);
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const x = c.getContext("2d"), g = x.createImageData(n, n), D = g.data;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = f(i / n, j / n), k = (j * n + i) * 4;
    D[k] = q[0];
    D[k + 1] = q[1];
    D[k + 2] = q[2];
    D[k + 3] = 255;
  }
  x.putImageData(g, 0, 0);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.anisotropy = Math.min(8, globalThis.ANISO || 16);
  t.flipY = false;
  CACHE.set(id, t);
  return t;
}
var R3 = (u, v, f, s = 0) => {
  const a = u * DP, b = v * DP;
  return ruido(cos(a) * f * 0.3 + s, sin(a) * f * 0.3 + cos(b) * f * 0.3, sin(b) * f * 0.3 + s * 1.7);
};
var cor3 = (L, t) => {
  t = lim(t) * (L.length - 1);
  const i = min2(L.length - 2, t | 0), f = t - i;
  return L[i].map((q, k) => q + (L[i + 1][k] - q) * f);
};
var tons = (id, cores, { f = 8, s = 1, n = 256, det = 0.5, cont = 1 } = {}) => () => {
  const L = cores.map(hex);
  return pinta(id, n, (u, v) => cor3(L, 0.5 + cont * (0.75 * R3(u, v, f, s) + det * 0.5 * R3(u, v, f * 3.3, s + 4) + det * 0.3 * R3(u, v, f * 9, s + 8))));
};
var mp = (tx, o = {}) => ({ mapa: tx(), cor: "#ffffff", rug: 0.6, f0: 0.04, ...o });
var pl = (cor, rug = 0.4, o = {}) => ({ cor, rug, det: "plastico", detE: 0.012, detA: 0.25, f0: 0.045, ...o });
var vd = (cor, op = 0.14, o = {}) => ({ cor, rug: 0.04, vidro: 1, op, dupla: 1, ...o });
var MC = {
  // de baixo para cima na pintura: quanto mais alto, mais tostado
  pele: () => ({ mapa: pinta("pele", 512, (u, v) => {
    const a = R3(u, v * 0.5, 26, 2), b = R3(u, v * 0.5, 70, 5), q = v + 0.05 * a + 0.035 * b;
    return cor3([[228, 176, 104], [219, 152, 72], [203, 122, 44], [178, 90, 24], [143, 62, 14], [96, 36, 9]], q).map((x) => x * (1 + 0.05 * b));
  }), cor: "#ffffff", rug: 0.3, det: "couro", detE: 0.011, detA: 0.55, f0: 0.05 }),
  ossinho: () => ({ cor: "#e6d6bd", rug: 0.55 }),
  tender: () => mp(tons("tender", ["#7a2a12", "#b14a20", "#d2703a", "#e39a5c"], { f: 5, s: 5 }), { rug: 0.24, f0: 0.05 }),
  batata: () => mp(tons("batata", ["#a8691c", "#d79a34", "#ecc261", "#f3d88a"], { f: 6, s: 3 }), { rug: 0.42 }),
  queijo: () => mp(tons("queijo", ["#7a3510", "#c9772a", "#f0c069", "#f6dc9c", "#d8893a"], { f: 9, s: 7, cont: 1.2 }), { rug: 0.32, f0: 0.05, det: "couro", detE: 0.02, detA: 0.3 }),
  massa: () => mp(tons("massa", ["#c98a3e", "#e2b26a", "#efd29a"], { f: 6, s: 9 }), { rug: 0.75 }),
  molho: () => pl("#8e1f0c", 0.22),
  arroz: () => ({ cor: "#f2ede0", rug: 0.42, f0: 0.045 }),
  feijao: () => ({ cor: "#6a2c14", rug: 0.2, f0: 0.05 }),
  caldo: () => ({ cor: "#1d0a04", rug: 0.09, f0: 0.05, dupla: 1 }),
  agua_p: () => ({ cor: "#aebfc4", rug: 0.05, f0: 0.05, vidro: 1, op: 0.45, dupla: 1 }),
  farofa: () => mp(tons("farofa", ["#b97c2c", "#d9a451", "#ecc77e", "#8a5a22"], { f: 24, s: 3, det: 1.2 }), { rug: 0.9 }),
  gema: () => pl("#f2a413", 0.18),
  clara: () => ({ cor: "#fbf8ef", rug: 0.3, f0: 0.045 }),
  choc: () => pl("#2a130a", 0.16),
  bolo: () => mp(tons("bolo", ["#8a4a1c", "#b9702e", "#d59a50"], { f: 16, s: 6, det: 1 }), { rug: 0.85 }),
  caram: () => ({ cor: "#6a2604", rug: 0.08, f0: 0.05 }),
  pudim: () => ({ cor: "#e9b75a", rug: 0.2, f0: 0.045 }),
  folha: () => ({ cor: "#4f8a2c", rug: 0.4, dupla: 1, f0: 0.045 }),
  folha2: () => ({ cor: "#8dbb4b", rug: 0.42, dupla: 1, f0: 0.045 }),
  tomate: () => pl("#c8230f", 0.16),
  pepino: () => pl("#b9cf7e", 0.35),
  ervas: () => ({ cor: "#2f5a22", rug: 0.6, dupla: 1 }),
  calab: () => mp(tons("calab", ["#7a1c10", "#b13a22", "#d0694a"], { f: 18, s: 4, det: 1 }), { rug: 0.35 }),
  oliva: () => pl("#1d1a1c", 0.22),
  cebola: () => pl("#e9d6dc", 0.3),
  canela: () => mp(tons("canela", ["#6a3412", "#a8662a", "#d49a54", "#ecd0a0"], { f: 14, s: 2, det: 1 }), { rug: 0.85 }),
  panet: () => mp(tons("panet", ["#6d3410", "#9a5420", "#c07a34"], { f: 5, s: 11 }), { rug: 0.55 }),
  miolo: () => mp(tons("miolo", ["#d9a648", "#eec879", "#f5dda0"], { f: 20, s: 8, det: 1.2 }), { rug: 0.9 }),
  fruta1: () => pl("#b31a24", 0.25),
  fruta2: () => pl("#3c7a2e", 0.25),
  passas: () => pl("#2a1712", 0.5),
  uva: () => ({ cor: "#5a1838", rug: 0.22, f0: 0.045, pelo: 0.25 }),
  uvav: () => ({ cor: "#a9bf5a", rug: 0.18, f0: 0.045 }),
  maca: () => mp(tons("maca", ["#7a0f14", "#b3151d", "#d6452c", "#e8a04a"], { f: 4, s: 3 }), { rug: 0.18, f0: 0.05 }),
  laranja: () => ({ cor: "#ea7a10", rug: 0.38, det: "couro", detE: 0.01, detA: 0.7, f0: 0.045 }),
  banana: () => mp(tons("banana", ["#c99a1c", "#ecc62f", "#f3d75a"], { f: 5, s: 2 }), { rug: 0.45 }),
  talo: () => ({ cor: "#5a4326", rug: 0.9 }),
  noz: () => mp(tons("noz", ["#7a4d26", "#a8743f", "#c99a63"], { f: 10, s: 2 }), { rug: 0.7, det: "couro", detA: 0.8, detE: 0.012 }),
  louca: () => ({ cor: "#f4f3ef", rug: 0.14, f0: 0.05, dupla: 1 }),
  vidroc: () => vd("#eaf2f2", 0.07),
  inoxc: () => ({ cor: "#dcdddf", rug: 0.26, met: 0.85, det: "escovado", detA: 0.25, dupla: 1 }),
  alum: () => ({ cor: "#b9bbbd", rug: 0.34, met: 1, det: "escovado", detA: 0.5, dupla: 1 }),
  teflon: () => ({ cor: "#1a1a1b", rug: 0.42, det: "plastico", detA: 0.5, f0: 0.045, dupla: 1 }),
  baq: () => pl("#141415", 0.38),
  verm: () => pl("#a3141b", 0.16),
  pau: () => ({ cor: "#a8743f", rug: 0.6 }),
  ouro: () => ({ cor: "#d2a550", rug: 0.2, met: 1 }),
  guard: () => ({ cor: "#8e1420", rug: 0.95, det: "linho", detA: 0.8, pelo: 0.3, dupla: 1 }),
  toalha: () => ({ cor: "#f3efe6", rug: 0.95, det: "linho", detA: 0.9, pelo: 0.2, dupla: 1 }),
  vela: () => ({ cor: "#f4ead6", rug: 0.45 }),
  vinho: () => ({ cor: "#3a0612", rug: 0.04, vidro: 1, op: 0.86, dupla: 1 }),
  espum: () => ({ cor: "#ecd28a", rug: 0.04, vidro: 1, op: 0.45, dupla: 1 }),
  refri: () => ({ cor: "#1c0803", rug: 0.4, f0: 0.02 }),
  pinho: () => ({ cor: "#2c5228", rug: 0.6, dupla: 1 }),
  chama_v: () => ({ cor: "#000", emi: "#ffb45a", emiI: 7, rug: 1, f0: 0, vidro: 1, op: 0.25, dupla: 1 })
};
function usa(m) {
  const M = {};
  for (const q of m.g.keys()) {
    const k = q.split("@")[0];
    if (MC[k]) M[k] = MC[k]();
  }
  return M;
}
var bola = (m, mat, [x, y, z], [a, b, c], { s = 1, am = 0.06, f = 3, rot = [0, 0, 0], nu = 22, nv = 14, esc = [0.12, 0.08], ...o } = {}) => m.em(x, y, z, () => m.superficie(mat, (u, v) => {
  const A = u * DP, B = (v - 0.5) * PI, X = cos(B) * cos(A), Y = sin(B), Z = -cos(B) * sin(A), k = 1 + am * ruido(X * f + s * 3.1, Y * f + s, Z * f + s * 1.3);
  return [X * a * k, Y * b * k, Z * c * k];
}, { nu, nv, gi: false, ciclo: true, esc: [1, 1], uv0: [s * 0.37 % 1, s * 0.61 % 1], ...o }), rot);
var prato = (m, x, y, z, r = 0.132, mat = "louca") => m.em(x, y, z, () => m.revolve(mat, [[0, 4e-3], [r * 0.6, 4e-3], [r * 0.66, 7e-3], [r * 0.97, 0.019], [r, 0.0205], [r * 0.995, 0.0222], [r * 0.66, 98e-4], [r * 0.6, 72e-4], [0, 7e-3]], { seg: 72, gs: 10, L: 0.05 }));
var travessa = (m, x, y, z, a, b, mat = "louca") => m.em(x, y, z, () => m.superficie(mat, (u, v) => {
  const t = u * DP, k = v < 0.55 ? v / 0.55 * 0.72 : 0.72 + (v - 0.55) / 0.45 * 0.28, h = v < 0.55 ? 6e-3 : 6e-3 + 0.018 * pow((v - 0.55) / 0.45, 1.4);
  return [cos(t) * a * k, h, -sin(t) * b * k];
}, { nu: 80, nv: 18, gu: 12, gv: 3, ciclo: true, inv: true, dupla: true }));
var tigela = (m, x, y, z, r, h, mat = "louca") => m.em(x, y, z, () => m.revolve(mat, [[r * 0.45, 0], [r * 0.48, 3e-3], [r * 0.8, h * 0.35], [r * 0.97, h * 0.8], [r, h], [r * 0.975, h], [r * 0.94, h * 0.8], [r * 0.77, h * 0.36], [r * 0.45, 7e-3], [0, 7e-3]], { seg: 72, gs: 12, L: 0.05 }));
var grao = (m, mat, x, y, z, a, b, rot, o = {}) => m.em(x, y, z, () => m.superficie(mat, (u, v) => {
  const A = u * DP, B = (v - 0.5) * PI;
  return [sin(B) * a, cos(B) * cos(A) * b, cos(B) * sin(A) * b * (o.ach || 1) + (o.curva || 0) * cos(B)];
}, { nu: o.nu || 8, nv: o.nv || 5, gi: false, ciclo: true }), rot);
function monte(m, mat, x, y, z, r, h, { n = 520, a = 36e-4, b = 105e-5, s = 1, base = mat, extra = null } = {}) {
  const R = alea(s * 13 + 1), H = (q) => h * pow(max2(0, 1 - q * q), 0.75);
  m.em(x, y, z, () => {
    m.superficie(base, (u, v) => {
      const t = u * DP, q = v * r;
      return [cos(t) * q, H(v) * (1 + 0.05 * ruido(cos(t) * v * 4, sin(t) * v * 4, s)) - 6e-4, -sin(t) * q];
    }, { nu: 44, nv: 14, gu: 8, gv: 3, ciclo: true, inv: true });
    for (let i = 0; i < n; i++) {
      const t = R() * DP, q = sqrt2(R()) * 0.985;
      grao(m, mat, cos(t) * q * r, H(q) + 4e-4 + 1e-3 * R(), sin(t) * q * r, a * (0.8 + 0.4 * R()), b * (0.85 + 0.3 * R()), [(R() - 0.5) * 1.1, R() * DP, (R() - 0.5) * 1.1]);
    }
    if (extra) extra(R, (q, t) => [cos(t) * q * r, H(q) + 12e-4, sin(t) * q * r]);
  });
}
var raminho = (m, x, y, z, l = 0.05, g = 0, s = 1) => m.em(x, y, z, () => {
  const R = alea(s * 7 + 2);
  m.tubo("ervas", [[0, 0, 0], [l * 0.5, 4e-3, 3e-3], [l, 2e-3, 0]], 8e-4, { n: 12, lados: 5, gi: false });
  for (let i = 0; i < 22; i++) {
    const t = i / 22, a = (i % 2 ? 1 : -1) * (0.7 + 0.4 * R());
    m.em(l * t, 3e-3 * sin(t * PI) + 1e-3, 2e-3 * sin(t * 3), () => m.superficie("ervas", (u, v) => [v * 0.011 * (1 - t * 0.5), 6e-4 + 2e-3 * v, (u - 0.5) * 16e-4 * sin(v * PI * 0.9 + 0.2)], { nu: 2, nv: 4, gi: false, dupla: true }), [0, a, 0.3 * R()]);
  }
}, [0, g, 0]);
var folhas = (m, mat, n, r, h, s, w = 0.045) => {
  const R = alea(s * 11 + 3);
  for (let i = 0; i < n; i++) {
    const t = R() * DP, q = sqrt2(R()) * r, g = R() * DP, k = 0.7 + 0.5 * R();
    m.em(cos(t) * q, h * (0.55 + 0.6 * R()) * (1 - 0.5 * q / r), sin(t) * q, () => m.superficie(mat, (u, v) => {
      const a = (u - 0.5) * 2, b = v * 2 - 1, w2 = w * k * pow(max2(0, 1 - b * b), 0.45);
      return [a * w2 * 0.8, 0.01 * k * (a * a * 0.8 + 0.35 * sin(b * 3 + i) + 0.22 * sin(b * 11 + i) * a * a), b * w * k];
    }, { nu: 16, nv: 22, gi: false, dupla: true }), [(R() - 0.5) * 1.5, g, (R() - 0.5) * 1.5]);
  }
};
function ave(m, S = 1) {
  const f = (x, y, z) => {
    const Z = abs2(z);
    let d = ovo(x, y, z, [4e-3, 0.04, 0], [0.078, 0.036, 0.05]);
    d = junta(d, ovo(x, y, Z, [0.026, 0.06, 0.021], [0.052, 0.03, 0.028]), 0.012);
    d = junta(d, ovo(x, y, z, [0.076, 0.044, 0], [0.02, 0.017, 0.02]), 0.014);
    d = junta(d, ovo(x, y, Z, [-0.034, 0.034, 0.049], [0.04, 0.028, 0.024]), 0.01);
    d = junta(d, osso(x, y, Z, [-0.052, 0.044, 0.056], [-0.102, 0.06, 0.026], 0.0205, 88e-4), 8e-3);
    d = junta(d, ovo(x, y, Z, [-0.106, 0.0615, 0.0235], [95e-4, 85e-4, 85e-4]), 5e-3);
    d = junta(d, osso(x, y, Z, [0.052, 0.046, 0.044], [0.018, 0.03, 0.069], 0.0125, 0.0105), 7e-3);
    d = junta(d, osso(x, y, Z, [0.018, 0.03, 0.069], [0.062, 0.026, 0.066], 0.01, 82e-4), 5e-3);
    d = junta(d, osso(x, y, Z, [0.062, 0.026, 0.066], [0.084, 0.024, 0.05], 7e-3, 35e-4), 5e-3);
    d += 35e-4 * Math.exp(-z * z * 9e3) * lim((y - 0.06) * 40) * lim((x + 0.03) * 30);
    return d + 11e-4 * ruido(x * 62, y * 62, z * 62) + 5e-4 * ruido(x * 170, y * 170, z * 170) + 8e-4 * max2(0, ruido(x * 40, y * 150, z * 40));
  };
  const uv = (x, y, z, n) => {
    const q = 0.36 + 3.2 * (y - 0.045) + 0.2 * n[1] + 0.2 * ruido(x * 24, y * 24, z * 24) + 0.13 * ruido(x * 70, y * 70, z * 70) + 0.2 * lim((-0.07 - x) * 22);
    return [x * 7 + z * 9, lim(q, 0.03, 0.97)];
  };
  if (S === 1) esculpe(m, "pele", f, [-0.126, -6e-3, -0.092], [0.106, 0.104, 0.092], 21e-4, uv);
  else esculpe(m, "pele", (x, y, z) => f(x / S, y / S, z / S) * S, [-0.126 * S, -6e-3 * S, -0.092 * S], [0.106 * S, 0.104 * S, 0.092 * S], 23e-4, (x, y, z, n) => uv(x / S, y / S, z / S, n));
  for (const q of [-1, 1]) m.em(-0.114 * S, 0.063 * S, q * 0.0215 * S, () => {
    m.em(0, 25e-4 * S, q * 26e-4 * S, () => m.esfera("ossinho", 46e-4 * S, { seg: 16, gi: false }));
    m.em(-5e-4 * S, -2e-3 * S, -q * 24e-4 * S, () => m.esfera("ossinho", 44e-4 * S, { seg: 16, gi: false }));
  });
}
var PRATO = {
  frango(m, { e = 1, cama = "assadeira" } = {}) {
    m.em(0, 0, 0, () => {
      if (cama === "assadeira") {
        m.superficie("alum", (u, v) => {
          const t = u * DP, c = cos(t), s = sin(t), k = pow(pow(abs2(c), 6) + pow(abs2(s), 6), -1 / 6), q = v < 0.5 ? v * 2 : 1, h = v < 0.5 ? 2e-3 : 2e-3 + 0.042 * (v - 0.5) * 2;
          return [c * k * (0.15 * q * (v > 0.5 ? 1 + 0.05 * (v - 0.5) * 2 : 1)), h, -s * k * (0.11 * q * (v > 0.5 ? 1 + 0.06 * (v - 0.5) * 2 : 1))];
        }, { nu: 88, nv: 16, gu: 12, gv: 3, ciclo: true, dupla: true });
      } else travessa(m, 0, 0, 0, 0.19 * e, 0.135 * e);
      m.em(0, 6e-3, 0, () => {
        const S = e;
        ave(m, S);
      });
      const R = alea(5);
      for (let i = 0; i < 13; i++) {
        const t = i / 13 * DP + 0.2, a = (cama === "assadeira" ? 0.118 : 0.15) * e, b = (cama === "assadeira" ? 0.084 : 0.1) * e;
        bola(m, "batata", [cos(t) * a, 0.018, sin(t) * b], [0.021 + 6e-3 * R(), 0.016, 0.017], { s: i + 1, am: 0.1, f: 2, rot: [0, R() * 3, 0], nu: 40, nv: 28, esc: [0.5, 0.35] });
      }
      for (let i = 0; i < 5; i++) raminho(m, cos(i * 1.9 + 0.6) * 0.11 * e, 0.03, sin(i * 1.9 + 0.6) * 0.078 * e, 0.05, i * 1.3, i + 2);
    });
  },
  lasanha(m) {
    const w = 0.255, d = 0.175, h = 0.058;
    for (const [a, b, c, p] of [[w, 6e-3, d, [0, 3e-3, 0]]]) m.caixa("vidroc", [a, b, c], p, { r: 3e-3, s: 2, gi: false });
    for (const s of [-1, 1]) {
      m.caixa("vidroc", [w, h, 5e-3], [0, h / 2, s * (d / 2 - 25e-4)], { r: 22e-4, s: 2, gi: false });
      m.caixa("vidroc", [5e-3, h, d], [s * (w / 2 - 25e-4), h / 2, 0], { r: 22e-4, s: 2, gi: false });
      m.caixa("vidroc", [0.034, 7e-3, 0.075], [s * (w / 2 + 0.013), h - 4e-3, 0], { r: 3e-3, s: 3, gi: false });
    }
    const W = w - 0.012, D = d - 0.012;
    for (let i = 0; i < 4; i++) {
      m.caixa("molho", [W, 62e-4, D], [0, 95e-4 + i * 0.0112, 0], { r: 2e-3, s: 2, gi: false });
      m.caixa(i % 2 ? "massa" : "clara", [W - 1e-3, 42e-4, D - 1e-3], [0, 0.015 + i * 0.0112, 0], { r: 15e-4, s: 2, gi: false });
    }
    m.superficie("queijo", (u, v) => {
      const x = (u - 0.5) * W, z = (0.5 - v) * D, b = min2(u, 1 - u, v, 1 - v);
      return [x, 0.051 + 45e-4 * ruido(x * 34, z * 34, 2) + 22e-4 * ruido(x * 90, z * 90, 5) - 4e-3 * pow(1 - lim(b * 12), 2), z];
    }, { nu: 70, nv: 50, gu: 7, gv: 5 });
  },
  bolo(m) {
    travessa(m, 0, 0, 0, 0.135, 0.135);
    const N = 14, f = (u, v, k = 0) => {
      const a = u * DP, b = v * DP, g = 1 + 0.05 * abs2(sin(a * N / 2)) ** 0.7 * max2(0, cos(b)) - 0.02, R = 0.073, r = 0.04 + k;
      return [cos(a) * (R + cos(b) * r) * g, 0.047 + sin(b) * (0.04 + k) * (sin(b) > 0 ? 1.02 : 0.98) * (0.98 + 0.03 * g), -sin(a) * (R + cos(b) * r) * g];
    };
    m.superficie("bolo", (u, v) => f(u, v), { nu: 140, nv: 40, gu: 16, gv: 8, ciclo: true, esc: [3, 1] });
    m.superficie("choc", (u, v) => {
      const a = u * DP, pin = 0.1 + 0.1 * pow(max2(0, sin(a * 9 + 2 * sin(a * 2))), 2) + 0.05 * sin(a * 5 + 1), v0 = 0.25 - pin - 0.09, v1 = 0.25 + 0.155 + 0.05 * sin(a * 7);
      const p = f(u, mix(v0, v1, v), 12e-4 + 22e-4 * pow(sin(v * PI), 0.35));
      return p;
    }, { nu: 200, nv: 26, gi: false, ciclo: true });
  },
  pizza(m) {
    const r = 0.15;
    m.revolve("teflon", [[r + 0.012, 0.012], [r + 8e-3, 3e-3], [0, 2e-3]], { seg: 80, gi: false });
    m.superficie("massa", (u, v) => {
      const a = u * DP, k = v * r, b = pow(lim((v - 0.86) / 0.14), 1) * PI;
      return [cos(a) * k, 55e-4 + 0.011 * sin(b) * (1 + 0.35 * ruido(cos(a) * 5, sin(a) * 5, 2)), -sin(a) * k];
    }, { nu: 110, nv: 40, gu: 14, gv: 4, ciclo: true, esc: [3, 1], inv: true });
    m.superficie("queijo", (u, v) => {
      const a = u * DP, k = v * r * (0.875 + 0.012 * sin(a * 13)), x = cos(a) * k, z = -sin(a) * k;
      return [x, 85e-4 + 22e-4 * ruido(x * 42, z * 42, 3) - 2e-3 * pow(v, 8), z];
    }, { nu: 110, nv: 30, gi: false, ciclo: true, esc: [2, 1], inv: true });
    const R = alea(3);
    for (let i = 0; i < 17; i++) {
      const q = i < 5 ? 0.045 : 0.102, t = i < 5 ? i / 5 * DP : (i - 5) / 12 * DP + 0.2;
      m.em(cos(t) * q, 98e-4, sin(t) * q, () => m.revolve("calab", [[0, 22e-4], [0.013, 26e-4], [0.0165, 36e-4], [0.017, 14e-4], [0.016, 0]].reverse(), { seg: 30, gi: false }), [(R() - 0.5) * 0.2, 0, (R() - 0.5) * 0.2]);
    }
    for (let i = 0; i < 9; i++) {
      const q = 0.03 + 0.095 * R(), t = R() * DP;
      m.em(cos(t) * q, 0.015, sin(t) * q, () => bola(m, "oliva", [0, 0, 0], [65e-4, 5e-3, 65e-4], { am: 0, nu: 16, nv: 10 }));
    }
    for (let i = 0; i < 14; i++) {
      const q = 0.02 + 0.1 * R(), t = R() * DP;
      m.em(cos(t) * q, 0.0118, sin(t) * q, () => m.tubo("cebola", Array.from({ length: 9 }, (_, k) => [cos(k / 8 * 2.6) * 0.014, 8e-4 * sin(k), sin(k / 8 * 2.6) * 0.014]), 11e-4, { n: 18, lados: 6, gi: false }), [0, R() * DP, 0]);
    }
  },
  pudim(m) {
    travessa(m, 0, 0, 0, 0.125, 0.125);
    m.superficie("pudim", (u, v) => {
      const a = u * DP, b = v * DP, R = 0.052, r = 0.03;
      return [cos(a) * (R + (r - 6e-3 * sin(b)) * cos(b) * 1), 8e-3 + 0.026 + 0.026 * abs2(sin(b)) ** 0.75 * Math.sign(sin(b)), -sin(a) * (R + (r - 6e-3 * sin(b)) * cos(b))];
    }, { nu: 90, nv: 40, gu: 12, gv: 6, ciclo: true });
    m.superficie("caram", (u, v) => {
      const a = u * DP, L = 0.55 + 0.35 * pow(max2(0, sin(a * 6 + sin(a * 3))), 2), b = mix(E - 0.95 - L, E + 1, v), R = 0.052, r = 0.0312;
      return [cos(a) * (R + (r - 6e-3 * sin(b)) * cos(b)), 8e-3 + 0.026 + 0.0272 * abs2(sin(b)) ** 0.75 * Math.sign(sin(b)), -sin(a) * (R + (r - 6e-3 * sin(b)) * cos(b))];
    }, { nu: 150, nv: 24, gi: false, ciclo: true });
    m.superficie("caram", (u, v) => {
      const a = u * DP, k = 0.095 * v * (1 + 0.04 * sin(a * 5));
      return [cos(a) * k, 72e-4 + 8e-4 * (1 - pow(v, 8)), -sin(a) * k];
    }, { nu: 80, nv: 8, gi: false, ciclo: true, inv: true });
  },
  tender(m) {
    travessa(m, 0, 0, 0, 0.17, 0.12);
    m.em(0, 0.06, 0, () => {
      const cr = (x, z) => {
        const a = (x + z) * 62, b = (x - z) * 62, q = (v) => Math.exp(-pow(abs2(v - Math.round(v)), 2) * 130);
        return max2(q(a), q(b));
      }, base = (x, y, z) => junta(ovo(x, y, z, [0, 0, 0], [0.088, 0.052, 0.06]), ovo(x, y, z, [-0.045, -4e-3, 6e-3], [0.045, 0.046, 0.05]), 0.02);
      esculpe(m, "pele", (x, y, z) => base(x, y, z) + 32e-4 * cr(x, z) * lim((y + 5e-3) * 50) + 7e-4 * ruido(x * 70, y * 70, z * 70), [-0.098, -0.058, -0.068], [0.096, 0.06, 0.068], 19e-4, (x, y, z) => [x * 7 + z * 9, lim(0.42 + 3.4 * y + 0.3 * cr(x, z) * lim((y + 5e-3) * 50) + 0.14 * ruido(x * 26, y * 26, z * 26), 0.03, 0.97)]);
      for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) {
        const A = (a + 0.5) / 62, B = (b + 0.5) / 62, x = (A + B) / 2, z = (A - B) / 2;
        let y = 0.056;
        while (y > 0.012 && base(x, y, z) > 0) y -= 5e-4;
        if (y > 0.016) m.em(x, y + 6e-4, z, () => {
          m.esfera("passas", 17e-4, { seg: 10, gi: false });
          m.cilindro("passas", 6e-4, 3e-3, { seg: 8, gi: false, y: -3e-3 });
        });
      }
    });
    for (let i = 0; i < 8; i++) {
      const t = i / 8 * DP;
      m.em(cos(t) * 0.125, 0.012, sin(t) * 0.082, () => {
        m.revolve("uvav", [[7e-3, -4e-3], [0.022, -4e-3], [0.024, 0], [0.022, 4e-3], [7e-3, 4e-3]], { seg: 30, gi: false });
        m.em(0, 7e-3, 0, () => m.esfera("fruta1", 72e-4, { seg: 18, gi: false }));
      });
    }
  },
  arrozPassas(m) {
    tigela(m, 0, 0, 0, 0.11, 0.06);
    monte(m, "arroz", 0, 0.042, 0, 0.102, 0.03, { n: 900, s: 3, extra: (R, P) => {
      for (let i = 0; i < 40; i++) {
        const p = P(sqrt2(R()) * 0.92, R() * DP);
        bola(m, "passas", p, [5e-3, 34e-4, 36e-4], { s: i + 1, am: 0.25, f: 5, nu: 14, nv: 9, rot: [R(), R() * 3, 0] });
      }
      for (let i = 0; i < 26; i++) {
        const p = P(sqrt2(R()) * 0.92, R() * DP);
        m.em(p[0], p[1] + 1e-3, p[2], () => m.caixa(i % 2 ? "laranja" : "fruta2", [42e-4, 4e-3, 42e-4], [0, 0, 0], { r: 8e-4, s: 1, gi: false }), [R(), R(), R()]);
      }
    } });
  },
  arroz(m) {
    tigela(m, 0, 0, 0, 0.105, 0.058);
    monte(m, "arroz", 0, 0.04, 0, 0.097, 0.028, { n: 1e3, s: 5 });
    raminho(m, -0.01, 0.069, 0, 0.034, 0.6, 3);
  },
  farofa(m) {
    tigela(m, 0, 0, 0, 0.095, 0.05);
    monte(m, "farofa", 0, 0.036, 0, 0.087, 0.024, { n: 520, a: 2e-3, b: 14e-4, s: 8, extra: (R, P) => {
      for (let i = 0; i < 34; i++) {
        const p = P(sqrt2(R()) * 0.9, R() * DP);
        m.em(...p, () => m.caixa(["calab", "ervas", "passas"][i % 3], [6e-3, 36e-4, 5e-3], [0, 0, 0], { r: 8e-4, s: 1, gi: false }), [R(), R() * 3, R()]);
      }
    } });
  },
  feijaoTig(m) {
    tigela(m, 0, 0, 0, 0.1, 0.058);
    feijoada(m, 0.04, 0.09, 120, 7, "caldo", "feijao");
  },
  salada(m) {
    tigela(m, 0, 0, 0, 0.125, 0.07, "vidroc");
    m.em(0, 0.028, 0, () => {
      folhas(m, "folha", 46, 0.066, 0.04, 2, 0.036);
      folhas(m, "folha2", 36, 0.068, 0.046, 5, 0.032);
      const R = alea(6);
      for (let i = 0; i < 15; i++) {
        const t = R() * DP, q = 0.085 * sqrt2(R());
        bola(m, "tomate", [cos(t) * q, 0.05 - 0.02 * q / 0.085, sin(t) * q], [0.0125, 0.0125, 0.0125], { am: 0, nu: 20, nv: 12 });
      }
      for (let i = 0; i < 14; i++) {
        const t = R() * DP, q = 0.085 * sqrt2(R());
        m.em(cos(t) * q, 0.05, sin(t) * q, () => m.cilindro("pepino", 0.0165, 26e-4, { b: 6e-4, seg: 30, gi: false }), [R() - 0.5, 0, R() - 0.5]);
      }
    });
  },
  salpicao(m) {
    tigela(m, 0, 0, 0, 0.11, 0.058, "vidroc");
    m.superficie("clara", (u, v) => {
      const a = u * DP, k = v * 0.1, x = cos(a) * k, z = -sin(a) * k;
      return [x, 0.036 + 0.02 * (1 - v * v) + 4e-3 * ruido(x * 60, z * 60, 2) + 2e-3 * ruido(x * 150, z * 150, 3), z];
    }, { nu: 80, nv: 26, gu: 8, gv: 3, ciclo: true, inv: true });
    const R = alea(9);
    for (let i = 0; i < 150; i++) {
      const t = R() * DP, q = sqrt2(R()) * 0.094;
      m.em(cos(t) * q, 0.0385 + 0.02 * (1 - pow(q / 0.1, 2)), sin(t) * q, () => m.tubo("batata", [[-0.01, 0, 0], [0, 25e-4, 0], [0.01, 5e-4, 2e-3]], 85e-5, { n: 6, lados: 4, gi: false }), [R() - 0.5, R() * DP, R() - 0.5]);
    }
  },
  rabanada(m) {
    travessa(m, 0, 0, 0, 0.15, 0.105);
    const R = alea(4);
    for (let i = 0; i < 11; i++) {
      const c = i < 7;
      m.em(c ? (i % 4 - 1.5) * 0.054 : (i - 8.5) * 0.056, c ? 0.018 : 0.04, c ? i < 4 ? -0.034 : 0.036 : 2e-3, () => m.caixa("canela", [0.05, 0.02, 0.062], [0, 0, 0], { r: 85e-4, s: 4, gi: false, disp: (x, y, z) => 12e-4 * ruido(x * 80 + i, y * 80, z * 80) }), [(R() - 0.5) * 0.18, (R() - 0.5) * 0.5, (R() - 0.5) * 0.18]);
    }
  },
  panetone(m) {
    travessa(m, 0, 0, 0, 0.13, 0.13);
    const r = 0.074, h = 0.07;
    const fatia = 0.85;
    m.superficie("talo", (u, v) => {
      const a = fatia / 2 + u * (DP - fatia);
      return [cos(a) * (r + 12e-4 * sin(a * 46)), 6e-3 + v * h, -sin(a) * (r + 12e-4 * sin(a * 46))];
    }, { nu: 220, nv: 3, gi: false, dupla: true });
    {
      const D = (x, y, z) => {
        const a = Math.atan2(-z, x), q = hyp(x, z), cu = max2(ovo(x, y, z, [0, h, 0], [r * 1.055, 0.04, r * 1.055]) + 16e-4 * ruido(x * 50, y * 50, z * 50) + 24e-4 * Math.exp(-pow(min2(abs2(x + z * 0.2), abs2(z - x * 0.2)) * 240, 2)) * lim((y - h - 0.018) * 90), h - 4e-3 - y);
        return max2(cu, (fatia / 2 - abs2(a)) * q * 0.99);
      };
      m.em(0, 6e-3, 0, () => esculpe(m, "pele", D, [-0.082, h - 0.01, -0.082], [0.082, h + 0.046, 0.082], 21e-4, (x, y, z) => [x * 7 + z * 9, lim(0.52 + 7 * (y - h) + 0.16 * ruido(x * 24, y * 24, z * 24) - 0.5 * Math.exp(-pow(min2(abs2(x + z * 0.2), abs2(z - x * 0.2)) * 200, 2)) * lim((y - h - 0.018) * 60), 0.05, 0.93)]));
    }
    for (const s of [-1, 1]) {
      const a = s * fatia / 2;
      m.superficie("miolo", (u, v) => {
        const k = u * r * 0.985, y = v * (h + 0.034 * pow(max2(0, 1 - u * u), 0.6));
        return [cos(a) * k, 6e-3 + y, -sin(a) * k];
      }, { nu: 22, nv: 24, gi: false, dupla: true });
      const R = alea(5 + s);
      for (let i = 0; i < 16; i++) {
        const k = r * (0.12 + 0.8 * R()), y = 0.012 + (h + 0.012) * R();
        bola(m, ["fruta1", "fruta2", "passas"][i % 3], [cos(a) * k, y, -sin(a) * k], [34e-4, 3e-3, 34e-4], { am: 0.2, nu: 14, nv: 9 });
      }
    }
  },
  frutas(m) {
    tigela(m, 0, 0, 0, 0.135, 0.06);
    const R = alea(11);
    for (const [x, z, k] of [[-0.06, -0.04, "maca"], [0.01, -0.075, "maca"], [-0.075, 0.035, "laranja"], [0.06, -0.03, "laranja"], [-5e-3, -5e-3, "laranja"], [-0.01, 0.07, "maca"]]) m.em(x, 0.068 + 0.012 * (k === "laranja" ? 1 : 0) + (x * x + z * z < 1e-3 ? 0.026 : 0), z, () => {
      m.superficie(k, (u, v) => {
        const a = u * DP, b = (v - 0.5) * PI, q = cos(b), r = 0.036 * (1 + (k === "maca" ? 0.05 * sin(b) : 0));
        const cv = k === "maca" ? -0.012 * Math.exp(-q * q * 16) : -2e-3 * Math.exp(-q * q * 60);
        return [cos(a) * q * r, sin(b) * r * 0.94 + (b > 0 ? cv : -cv * 0.7), -sin(a) * q * r];
      }, { nu: 36, nv: 26, gi: false, ciclo: true });
      if (k === "maca") m.tubo("talo", [[0, 0.022, 0], [1e-3, 0.034, 1e-3], [5e-3, 0.044, 2e-3]], 11e-4, { n: 8, lados: 6, gi: false });
    });
    for (const [cx, cz, mt] of [[0.075, 0.045, "uva"], [0.03, 0.095, "uvav"]]) for (let i = 0; i < 44; i++) {
      const t = i / 44, a = i * 2.4, q = 0.032 * sqrt2(1 - t * 0.75);
      m.em(cx + cos(a) * q + 0.03 * t, 0.078 + 0.018 * cos(a * 1.7) - 0.03 * t, cz + sin(a) * q, () => m.esfera(mt, 88e-4 + 12e-4 * R(), { seg: 14, gi: false }));
    }
    for (let i = 0; i < 3; i++) m.em(-0.03 + i * 0.019, 0.108 - 4e-3 * i, -0.02 + 0.02 * i, () => {
      const c = (t) => [(t - 0.5) * 0.165, 0.034 * (1 - pow((t - 0.5) * 2, 2)), 0];
      m.superficie("banana", (u, v) => {
        const q = c(v), e = 0.0165 * pow(max2(0, sin(PI * lim(0.035 + v * 0.93))), 0.42) * (v > 0.9 ? 1 - 0.55 * liso((v - 0.9) / 0.08) : 1) * (v < 0.06 ? 0.55 + 7.5 * v : 1), A = u * DP, k = 1 - 0.055 * pow(abs2(sin(A * 2.5)), 6), T = -(v - 0.5) * 0.82 * 2 * 0.41;
        return [q[0] + cos(A) * e * k * sin(T) * -1, q[1] + cos(A) * e * k * cos(T), sin(A) * e * k];
      }, { nu: 40, nv: 48, gi: false, ciclo: true, esc: [0.4, 0.8] });
      m.em(c(1)[0] - 3e-3, c(1)[1] + 1e-3, 0, () => m.esfera("talo", 52e-4, { seg: 14, gi: false }));
      m.em(c(0)[0] + 1e-3, c(0)[1], 0, () => m.esfera("talo", 5e-3, { seg: 14, gi: false }));
    }, [0, 0.4 + i * 0.16, 0]);
  },
  nozes(m) {
    tigela(m, 0, 0, 0, 0.075, 0.036);
    const R = alea(8);
    for (let i = 0; i < 17; i++) {
      const t = i * 2.4, q = 0.052 * sqrt2(i / 17);
      bola(m, "noz", [cos(t) * q, 0.036 + 0.012 * (1 - i / 17), sin(t) * q], [0.0155, 0.0135, 0.0135], { s: i + 1, am: 0.1, f: 9, nu: 24, nv: 16, rot: [R() * 3, R() * 3, 0] });
    }
  },
  ovo(m) {
    m.superficie("clara", (u, v) => {
      const a = u * DP, k = v * (0.048 + 8e-3 * sin(a * 3 + 1) + 5e-3 * sin(a * 7));
      return [cos(a) * k, 35e-4 + 3e-3 * pow(max2(0, 1 - pow(v, 5)), 0.5) + 12e-4 * ruido(cos(a) * v * 9, sin(a) * v * 9, 2), -sin(a) * k];
    }, { nu: 60, nv: 12, gi: false, ciclo: true, inv: true });
    bola(m, "gema", [4e-3, 68e-4, 2e-3], [0.0185, 0.0105, 0.0185], { am: 0.01, nu: 36, nv: 18 });
  }
};
function feijoada(m, y, r, n, s, cal, gr) {
  const R = alea(s);
  m.superficie(cal, (u, v) => {
    const a = u * DP, k = v * r;
    return [cos(a) * k, y, -sin(a) * k];
  }, { nu: 72, nv: 24, gu: 8, gv: 3, ciclo: true, inv: true });
  for (let i = 0; i < n; i++) {
    const t = R() * DP, q = sqrt2(R()) * r * 0.95;
    grao(m, gr, cos(t) * q, y - 1e-3 + 3e-3 * R() * R() * 2, sin(t) * q, 68e-4 * (0.85 + 0.3 * R()), 42e-4 * (0.9 + 0.2 * R()), [R() * 1.2, R() * DP, R() * 0.6], { nu: 12, nv: 8, curva: 16e-4, ach: 0.85 });
  }
}
function corpoPanela(m, { r = 0.1, h = 0.105, mat = "alum", cabo = "alca" } = {}) {
  m.revolve(mat, [[0, 0], [r - 0.01, 0], [r - 3e-3, 3e-3], [r, 0.01], [r, h], [r + 35e-4, h + 18e-4], [r + 35e-4, h + 34e-4], [r - 22e-4, h + 3e-3], [r - 22e-4, 0.011], [r - 0.01, 4e-3], [0, 36e-4]], { seg: 96, gs: 14, L: 0.05 });
  if (cabo === "alca") for (const s of [-1, 1]) {
    m.tubo("baq", [[s * (r + 1e-3), h - 0.018, -0.032], [s * (r + 0.026), h - 0.014, -0.03], [s * (r + 0.036), h - 0.012, -0.012], [s * (r + 0.036), h - 0.012, 0.012], [s * (r + 0.026), h - 0.014, 0.03], [s * (r + 1e-3), h - 0.018, 0.032]], 62e-4, { n: 40, lados: 14, gi: false });
    for (const z of [-0.032, 0.032]) m.em(s * (r + 5e-4), h - 0.018, z, () => m.esfera("inoxc", 58e-4, { seg: 16, gi: false }));
  }
  else {
    m.tubo("baq", [[r + 4e-3, h - 8e-3, 0], [r + 0.045, h + 4e-3, 0], [r + 0.12, h + 0.016, 0], [r + 0.178, h + 0.02, 0]], 92e-4, { n: 44, lados: 16, gi: false });
    m.em(r + 0.183, h + 0.0205, 0, () => m.esfera("baq", 94e-4, { seg: 18, gi: false }));
    m.caixa("inoxc", [0.02, 0.014, 0.02], [r + 6e-3, h - 0.01, 0], { r: 3e-3, s: 3, gi: false });
  }
}
var FV = { caldo: 52, agua_p: 60 };
function panela({ tipo = "feijao" } = {}) {
  const m = new Molde("pan_" + tipo);
  m.L = 0.05;
  let y = 0.07, al = 0.14;
  if (tipo === "feijao") {
    corpoPanela(m, { r: 0.102, h: 0.108, mat: "alum" });
    feijoada(m, 0.078, 0.0995, 560, 4, "caldo", "feijao");
    for (const [x, z, s] of [[-0.03, 0.02, 1], [0.045, -0.03, 2], [0.01, 0.055, 3]]) bola(m, "calab", [x, 0.08, z], [0.016, 7e-3, 0.016], { s, am: 0.05, nu: 24, nv: 10 });
    const R = alea(3);
    for (let i = 0; i < 2; i++) m.em(-0.045 + i * 0.07, 0.0845, -0.045 + i * 0.02, () => m.superficie("ervas", (u, v) => [(v - 0.5) * 0.062, 1e-3 + 3e-3 * sin(v * 4), (u - 0.5) * 0.026 * sin(v * PI)], { nu: 8, nv: 14, gi: false, dupla: true }), [0, R() * 3, 0]);
    m.tubo("pau", [[-0.02, 0.06, 0.01], [0.05, 0.115, 0.03], [0.145, 0.185, 0.075]], 52e-4, { n: 30, lados: 12, gi: false });
  } else if (tipo === "arroz") {
    corpoPanela(m, { r: 0.092, h: 0.088, mat: "verm" });
    m.superficie("agua_p", (u, v) => {
      const a = u * DP, k2 = v * 0.0895;
      return [cos(a) * k2, 0.0605, -sin(a) * k2];
    }, { nu: 60, nv: 16, gi: false, ciclo: true, inv: true });
    monte(m, "arroz", 0, 0.052, 0, 0.0895, 0.0125, { n: 1300, s: 2 });
  } else if (tipo === "macarrao") {
    corpoPanela(m, { r: 0.108, h: 0.13, mat: "inoxc" });
    m.superficie("agua_p", (u, v) => {
      const a = u * DP, k2 = v * 0.1055;
      return [cos(a) * k2, 0.098, -sin(a) * k2];
    }, { nu: 72, nv: 20, gu: 8, gv: 3, ciclo: true, inv: true });
    const R = alea(6);
    for (let i = 0; i < 120; i++) {
      const t = R() * DP, q = R() * 0.05, g = R() * DP;
      m.em(cos(t) * q, 0.0965 - 4e-3 * R(), sin(t) * q, () => m.tubo("batata", [[-0.045, -4e-3, 0], [-0.02, 8e-4, 0.01 * (R() - 0.5)], [0.015, 1e-3, 0.012 * (R() - 0.5)], [0.045, -4e-3, 4e-3]], 105e-5, { n: 14, lados: 5, gi: false }), [0, g, 0]);
    }
    y = 0.1;
  } else {
    corpoPanela(m, { r: 0.118, h: 0.042, mat: "teflon", cabo: "reto" });
    m.superficie("batata", (u, v) => {
      const a = u * DP, k2 = v * 0.108;
      return [cos(a) * k2, 52e-4, -sin(a) * k2];
    }, { nu: 48, nv: 8, gi: false, ciclo: true, inv: true });
    m.em(-0.038, 45e-4, -0.022, () => PRATO.ovo(m));
    m.em(0.04, 45e-4, 0.026, () => PRATO.ovo(m), [0, 1.9, 0]);
    y = 0.02;
    al = 0.07;
  }
  const M = usa(m);
  for (const k2 of ["caldo", "agua_p"]) if (M[k2]) M[k2].ferve = FV[k2];
  for (const k2 of ["feijao", "arroz", "calab", "clara", "gema"]) if (M[k2]) M[k2].ferve = 0;
  if (tipo === "ovo") {
    M.batata = { cor: "#c9921c", rug: 0.06, f0: 0.05, vidro: 1, op: 0.35, dupla: 1, ferve: 150 };
    M.clara.ferve = 0;
  } else if (M.batata) M.batata.ferve = 0;
  const p = feito(m, M, { quente: false, fumo: [0, y + 0.03, 0, al] });
  let k = 0;
  p.fervura = () => k;
  p.aoVivo = (dt, it) => {
    const al2 = p.quente ? 1 : 0, a = al2 - k;
    if (abs2(a) < 2e-3 && !al2) {
      if (k !== 0) {
        k = 0;
        poe(it);
        return true;
      }
      return false;
    }
    k += a * min2(1, dt * (al2 ? 0.35 : 0.5));
    poe(it);
    return "mini";
  };
  const poe = (it) => {
    for (const q of it.malhas) if (q.material.uniforms?.uFv) q.material.uniforms.uFv.value = pow(k, 1.6);
  };
  return p;
}
var ASSADOS = { frango: "Frango assado", lasanha: "Lasanha", bolo: "Bolo de chocolate", pizza: "Pizza de calabresa" };
function assados(m, [x, y, z], e = 1) {
  for (const k in ASSADOS) m.no("as_" + k, [0, 0, 0], () => m.em(x, y, z, () => PRATO[k](m)));
}
function fornoVivo(p, bitForno) {
  p.assado = null;
  p.fl = false;
  const a0 = p.aoVivo;
  let L = 0, ant = "?", est = null;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false;
    if (ant !== p.assado) {
      ant = p.assado;
      for (const k in ASSADOS) {
        const n = it.nos["as_" + k];
        if (n) n.visible = k === p.assado;
      }
      est = 1;
    }
    const on = p.on && p.bits >> bitForno & 1, al = on ? 1 : p.fl || p.aberta?.() > 0.02 ? 0.75 : 0;
    if (abs2(al - L) > 4e-3 || est) {
      L += (al - L) * min2(1, dt * 4);
      if (abs2(al - L) <= 4e-3) L = al;
      est = 0;
      for (const q of it.malhas) if (q.material.uniforms?.uLamp) q.material.uniforms.uLamp.value.w = L;
      return true;
    }
    return o;
  };
  return p;
}
var comLamp = (M, l) => Object.fromEntries(Object.entries(M).map(([k, o]) => [k, { ...o, lampada: l }]));
function pratoSo({ qual = "frango", o = {} } = {}) {
  const m = new Molde("com_" + qual);
  m.L = 0.05;
  PRATO[qual](m, o);
  return feito(m, usa(m));
}
function vitrine({ L = ["lasanha", "bolo", "pizza", "pudim", "tender", "arrozPassas"], n = 3 } = {}) {
  const m = new Molde("vit");
  m.L = 0.08;
  L.forEach((k, i) => m.em((i % n - (n - 1) / 2) * 0.36, 0, ((i / n | 0) - 0.5) * 0.31, () => PRATO[k](m)));
  return feito(m, usa(m));
}
var lugarPosto = (m, x, z, g, o) => m.em(x, 22e-4, z, () => {
  prato(m, 0, 0, 0, 0.135);
  prato(m, 0, 95e-4, 0, 0.102);
  const T = (px, w, f) => m.em(px, 12e-4, 0, f);
  T(-0.158, 0, () => {
    m.superficie("inoxc", (u, v) => {
      const l = (v - 0.5) * 0.196, q = lim((v - 0.55) / 0.12) * (1 - lim((v - 0.8) / 0.02) * 0), w = mix(36e-4, 0.0118, liso(q)) * (v > 0.985 ? 0.7 : 1);
      return [(u - 0.5) * 2 * w, 14e-4 + 18e-4 * sin(v * PI * 1.6) * (v > 0.4 ? 1 : 0.4), -l];
    }, { nu: 8, nv: 44, gi: false, dupla: true });
    for (let i = 0; i < 4; i++) m.caixa("inoxc", [22e-4, 16e-4, 0.044], [(i - 1.5) * 6e-3, 24e-4, -0.112], { r: 7e-4, s: 2, gi: false });
  });
  T(0.158, 0, () => {
    m.caixa("inoxc", [0.013, 34e-4, 0.092], [0, 12e-4, 0.06], { r: 16e-4, s: 3, gi: false });
    m.superficie("inoxc", (u, v) => {
      const w = 98e-4 * pow(sin(min2(1, v * 0.93 + 0.1) * PI * 0.93), 0.35);
      return [(u - 0.45) * 2 * w, 16e-4 + 6e-4 * (u - 0.5), 0.016 - v * 0.128];
    }, { nu: 6, nv: 30, gi: false, dupla: true });
  });
  m.em(0.146, 0, o.dz ?? -0.102, () => taca(m, o.cheia));
  m.em(0.222, 0, (o.dz ?? -0.102) + 0.012, () => copo(m, "refri"));
  m.em(-0.2, 2e-3, -0.01, () => m.superficie("guard", (u, v) => [(u - 0.5) * 0.056, 4e-3 + 22e-4 * sin(u * PI) + 1e-3 * sin(v * 22 + u * 4), (0.5 - v) * 0.15], { nu: 14, nv: 20, gi: false, dupla: true }));
}, [0, g, 0]);
var taca = (m, cheia = "vinho") => {
  m.revolve("cristal", [[0, 0], [0.034, 0], [0.0345, 12e-4], [0.02, 3e-3], [5e-3, 75e-4], [36e-4, 0.016], [36e-4, 0.082], [75e-4, 0.09], [0.026, 0.104], [0.0375, 0.128], [0.039, 0.15], [0.035, 0.186], [0.0325, 0.202], [0.0318, 0.2025], [0.034, 0.186], [0.0379, 0.15], [0.0364, 0.128], [0.025, 0.1055], [0, 0.0935]], { seg: 56, gi: false });
  if (cheia) m.revolve(cheia, [[0, 0.094], [0.0245, 0.106], [0.0358, 0.128], [0.0372, 0.146], [0, 0.146]], { seg: 48, gi: false });
};
var copo = (m, mt) => {
  m.revolve("cristal", [[0, 0], [0.028, 0], [0.03, 2e-3], [0.0345, 0.128], [0.0338, 0.1288], [0.0292, 8e-3], [0, 8e-3]], { seg: 48, gi: false });
  if (mt) {
    m.revolve(mt, [[0, 85e-4], [0.0288, 85e-4], [0.0325, 0.1], [0, 0.1]], { seg: 40, gi: false });
    const R = alea(4);
    for (let i = 0; i < 3; i++) m.em((R() - 0.5) * 0.022, 0.094 + 4e-3 * R(), (R() - 0.5) * 0.022, () => m.caixa("gelo", [0.018, 0.017, 0.018], [0, 0, 0], { r: 3e-3, s: 3, gi: false }), [R(), R(), R()]);
  }
};
var vela = (m, x, z, h) => m.em(x, 0, z, () => {
  m.revolve("ouro", [[0, 0], [0.036, 0], [0.037, 3e-3], [0.012, 8e-3], [8e-3, 0.016], [8e-3, 0.046], [0.015, 0.052], [0.015, 0.066], [0.0112, 0.066], [0.0112, 0.054], [0, 0.054]], { seg: 48, gi: false });
  m.revolve("vela", [[0, 0.054], [0.0108, 0.054], [0.0104, 0.054 + h], [92e-4, 0.055 + h], [0, 0.0525 + h]], { seg: 32, gi: false });
  m.tubo("oliva", [[0, 0.052 + h, 0], [6e-4, 0.062 + h, 0]], 7e-4, { n: 4, lados: 6, gi: false });
});
function ceia({ tipo = "ceia" } = {}) {
  const C = tipo === "ceia", W = C ? 1.56 : 1.3, m = new Molde("ceia"), R = alea(21);
  m.L = 0.09;
  m.superficie(C ? "guard" : "toalha", (u, v) => [(u - 0.5) * W, 14e-4 + 9e-4 * ruido(u * 14, v * 5, 1), (0.5 - v) * 0.3], { nu: 80, nv: 20, gu: 14, gv: 4, dupla: true });
  m.superficie("ouro", (u, v) => [(u - 0.5) * W, 3e-3 + 9e-4 * ruido(u * 14, 0.02, 1), 0.146 - v * 5e-3], { nu: 80, nv: 1, gi: false, dupla: true });
  m.superficie("ouro", (u, v) => [(u - 0.5) * W, 3e-3 + 9e-4 * ruido(u * 14, 0.98, 1), -0.141 - v * 5e-3], { nu: 80, nv: 1, gi: false, dupla: true });
  const P = (k, x, z, g = 0, o) => m.em(x, 3e-3, z, () => PRATO[k](m, o), [0, g, 0]);
  if (C) {
    P("frango", 0, 0, 0, { e: 1.16, cama: "louca" });
    P("tender", -0.445, 0, 0.12);
    P("arrozPassas", 0.375, -0.01);
    P("salpicao", 0.62, 0.01);
    P("farofa", 0.64, -0.275);
    P("rabanada", -0.635, 0.29, 0.05);
    P("panetone", 0.64, 0.285);
    P("frutas", -0.64, -0.27);
    vela(m, -0.232, -0.118, 0.19);
    vela(m, 0.222, 0.118, 0.19);
    for (const [x, z, g] of [[-0.24, 0.3, 0], [0.24, 0.3, 0], [-0.24, -0.3, PI], [0.24, -0.3, PI]]) lugarPosto(m, x, z, g, { cheia: "espum" });
    for (let i = 0; i < 16; i++) {
      const t = i / 16 * DP;
      if (abs2(sin(t)) > 0.9) continue;
      m.em(cos(t) * 0.238, 6e-3, sin(t) * 0.15, () => raminho(m, 0, 0, 0, 0.05, -t + 1.3, i), [0, 0, 0]);
      if (i % 3 === 0) m.em(cos(t) * 0.27, 0.013, sin(t) * 0.18, () => m.esfera(i % 2 ? "ouro" : "verm", 0.0115, { seg: 24, gi: false }));
    }
  } else {
    P("frango", 0, -0.01);
    P("arroz", -0.285, 0);
    P("feijaoTig", 0.285, 0);
    P("salada", -0.525, 0);
    P("farofa", 0.495, 0);
    for (const [x, z, g] of [[-0.25, 0.245, 0], [0.25, 0.245, 0], [-0.25, -0.245, PI], [0.25, -0.245, PI]]) lugarPosto(m, x, z, g, { cheia: null, dz: -0.08 });
  }
  void R;
  const M = usa(m);
  M.cristal = vd("#f3f8f8", 0.1);
  M.gelo = vd("#e8f2f5", 0.35);
  for (const k of ["vinho", "espum", "refri"]) if ([...m.g.keys()].some((q) => q.split("@")[0] === k)) M[k] = MC[k]();
  return feito(m, M);
}

export {
  pinta,
  tons,
  mp,
  pl,
  vd,
  MC,
  usa,
  bola,
  prato,
  travessa,
  tigela,
  monte,
  raminho,
  folhas,
  PRATO,
  panela,
  ASSADOS,
  assados,
  fornoVivo,
  comLamp,
  pratoSo,
  vitrine,
  ceia
};
