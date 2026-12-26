import {
  feito
} from "./c_pecas_marcas.js";
import {
  Molde,
  alea,
  ruido
} from "./c_nucleo_malha.js";
import {
  MEDIA
} from "./c_nucleo_shader.js";

// v2/js/pecas/plantas.js
Object.assign(MEDIA, { pl_dief: [122, 153, 84], pl_croton: [91, 121, 38], pl_longa: [70, 119, 45], pl_espada: [102, 123, 76], pl_leque: [82, 135, 49], pl_lisa: [59, 117, 53] });
var { PI, sin, cos, max, min, abs } = Math;
var fo = (t, o = {}) => ({ tex: "pl_" + t, esc: [1, 1], rug: 1, nor: 0.8, f0: 0.045, dupla: 1, ...o });
var FOLHAS = { dief: fo("dief"), croton: fo("croton"), longa: fo("longa"), espada: fo("espada"), leque: fo("leque"), lisa: fo("lisa") };
var BASE = { caule: { cor: "#6f7d4c", rug: 0.6, det: "cimento", detA: 0.4 }, pau: { cor: "#9a8468", rug: 0.85, det: "cimento", detE: 0.05, detA: 1 }, talo: { cor: "#7d9a5c", rug: 0.5 }, terra: { cor: "#2b1d14", rug: 0.98, det: "cimento", detA: 1 }, casca: { cor: "#6b4a33", rug: 0.95, det: "madeira", detA: 1 } };
var vasos = { branco: ["#e4e0d6", 0.45, "plastico"], terracota: ["#b98a6c", 0.9, "cimento"], preto: ["#232323", 0.5, "plastico"], cinza: ["#a8a59d", 0.8, "cimento"], creme: ["#d8ccb4", 0.6, "plastico"] };
function vasoP(m, { tipo = "redondo", r = 0.15, h = 0.26, prato = true } = {}) {
  if (tipo === "quadrado") {
    const f = (y2, q2) => r * (0.72 + 0.28 * y2 / h) * q2;
    m.superficie("vaso", (u, v) => {
      const a = u * 2 * PI, k = 4.6, c = cos(a), s = sin(a), q2 = (abs(c) ** k + abs(s) ** k) ** (-1 / k), y2 = v * h, R2 = f(y2, q2);
      return [c * R2, y2, -s * R2];
    }, { nu: 72, nv: 10, ciclo: true });
    m.em(0, h, 0, () => {
      for (const [x, z, w, d] of [[0, r - 4e-3, 2 * r + 0.012, 0.02], [0, -r + 4e-3, 2 * r + 0.012, 0.02], [r - 4e-3, 0, 0.02, 2 * r - 0.01], [-r + 4e-3, 0, 0.02, 2 * r - 0.01]]) m.caixa("vaso", [w, 0.04, d], [x, -0.016, z], { r: 5e-3, s: 3 });
    });
    if (prato) m.caixa("prato", [r * 1.9, 0.026, r * 1.9], [0, -1e-3, 0], { r: 0.01, s: 3, base: true });
  } else if (tipo === "esfera") m.revolve("vaso", [[0, 0], [r * 0.55, 0], [r * 0.62, 8e-3], [r * 0.9, h * 0.3], [r, h * 0.58], [r * 0.94, h * 0.86], [r * 0.8, h], [r * 0.74, h], [r * 0.72, h * 0.94]], { seg: 72, gs: 16 });
  else if (tipo === "bacia") {
    m.revolve("vaso", [[0, 0], [r * 0.7, 0], [r * 0.72, 0.02], [r * 0.7, 0.035], [r * 0.9, h * 0.72], [r * 0.97, h * 0.76], [r * 0.97, h * 0.82], [r * 1.04, h * 0.9], [r * 1.04, h], [r * 0.93, h], [r * 0.9, h * 0.86]], { seg: 72, gs: 16 });
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * 2 * PI;
      m.em(cos(a) * r * 0.81, h * 0.42, -sin(a) * r * 0.81, () => {
        m.superficie("vaso", (u, v) => {
          const t = u * 2 * PI, q2 = v * (0.03 + 6e-3 * cos(3 * t));
          return [cos(t) * q2, sin(t) * q2 * 1.5, 0.01 * (1 - v * v)];
        }, { nu: 20, nv: 5, ciclo: true, gi: false });
      }, [-0.12, a + PI / 2, 0]);
    }
  } else m.revolve("vaso", [[0, 0], [r * 0.7, 0], [r * 0.76, 6e-3], [r * 0.95, h * 0.88], [r, h * 0.89], [r * 1.03, h * 0.99], [r * 0.99, h], [r * 0.93, h * 0.985], [r * 0.9, h * 0.86]], { seg: 64, gs: 14 });
  if (prato && tipo !== "quadrado") m.revolve("prato", [[0, 1e-3], [r * 0.84, 1e-3], [r * 0.98, 0.022], [r * 1, 0.024], [r * 0.96, 0.025], [r * 0.8, 0.01]], { seg: 56 });
  const R = r * (tipo === "esfera" ? 0.74 : tipo === "quadrado" ? 0.94 : 0.91), y = h * (tipo === "esfera" ? 0.94 : 0.88), q = tipo === "quadrado";
  m.superficie("terra", (u, v) => {
    const a = u * 2 * PI, k = q ? (abs(cos(a)) ** 4.6 + abs(sin(a)) ** 4.6) ** (-1 / 4.6) : 1, s = v * R * k, x = cos(a) * s, z = -sin(a) * s;
    return [x, y + 0.01 * ruido(x * 46, z * 46, 2) - 4e-3, z];
  }, { nu: 48, nv: 14, ciclo: true });
  const e = alea(9);
  for (let i = 0; i < 26; i++) {
    const a = e() * 6.28, s = R * 0.92 * Math.sqrt(e());
    m.em(cos(a) * s, y + 6e-3, sin(a) * s, () => m.caixa("casca", [0.018 + e() * 0.02, 6e-3, 0.01 + e() * 0.01], [0, 0, 0], { r: 2e-3, gi: false }), [(e() - 0.5) * 0.8, e() * 3, (e() - 0.5) * 0.8]);
  }
  return y;
}
function lamina(m, mat, { L, W, f = (v) => sin(PI * min(1, v * 0.97 + 0.03)) ** 0.8, arco = 0.5, concha = 0.25, onda = 0, nu = 10, nv = 20, torce = 0, fase = 0 } = {}) {
  m.superficie(mat, (u, v) => {
    const t = (u - 0.5) * 2, w = W / 2 * max(2e-3, f(v)), x = t * w, ang = arco * v, z = arco > 0.01 ? L * sin(ang) / arco : L * v, y = arco > 0.01 ? -L * (1 - cos(ang)) / arco : 0, g = torce * v, c = concha * abs(x) * (1 - 0.4 * v) + onda * w * sin(v * 23 + fase + t * 2) * t * t;
    return [x * cos(g) - c * sin(g), y + c * cos(g) + x * sin(g), z];
  }, { nu, nv, gu: 2, gv: 4, dupla: true });
}
var fecha = (m, k, vaso = "branco", o = {}) => {
  const [cor, rug, det] = vasos[vaso] || [vaso, 0.5, "plastico"], p = { cor, rug, det, detA: 0.6 };
  return feito(m, { ...BASE, folha: FOLHAS[k], vaso: p, prato: p, ...o });
};
function dieffenbachia({ alt = 1.35, n = 22, seed = 5, vaso = "branco" } = {}) {
  const m = new Molde("dief" + seed + n), r = alea(seed), y0 = vasoP(m, { r: 0.155, h: 0.25 });
  for (const [dx, dz, h] of [[-0.03, 0.02, alt - 0.46], [0.045, -0.02, alt - 0.7]]) m.tubo("caule", [[dx, y0 - 0.02, dz], [dx * 1.7, y0 + h * 0.5, dz * 1.4], [dx * 2.4, y0 + h, dz * 1.8]], (t) => 0.016 - 6e-3 * t + 12e-4 * sin(t * 70), { n: 40, lados: 14 });
  for (let i = 0; i < n; i++) {
    const q = i / (n - 1), a = i * 2.399 + r() * 0.5, L = 0.34 - 0.1 * q * q + r() * 0.06, cima = 0.18 + 1 * q ** 1.5 + r() * 0.18, y = y0 + 0.16 + q * (alt - 0.62), b = 0.13 - 0.04 * q, c = cos(a), s = sin(a), x = (q > 0.5 ? -0.05 : 0.07) * q, tx = x + c * b, tz = s * b, ty = y + 0.1 + 0.05 * q;
    m.tubo("talo", [[x + c * 0.01, y, s * 0.01], [x + c * b * 0.45, y + 0.08, s * b * 0.45], [tx, ty, tz]], (t) => 66e-4 - 3e-3 * t, { n: 12, lados: 9 });
    m.em(tx, ty, tz, () => lamina(m, "folha", { L, W: L * 0.5, f: (v) => sin(PI * min(1, v ** 0.86 * 0.985 + 0.015)) ** 0.72, arco: 1.25 - 0.55 * q + r() * 0.25, concha: 0.3, onda: 0.05, fase: i, nu: 12, nv: 24, torce: (r() - 0.5) * 0.4 }), [-cima + 0.2, PI / 2 - a, (r() - 0.5) * 0.4]);
  }
  return fecha(m, "dief", vaso);
}
function dracena({ alt = 1.75, seed = 3, vaso = "creme" } = {}) {
  const m = new Molde("drac" + seed), r = alea(seed), y0 = vasoP(m, { tipo: "quadrado", r: 0.17, h: 0.42 });
  for (const [dx, dz, h, N] of [[0.03, 0.02, alt - 0.62, 34], [-0.05, -0.03, alt - 1, 24], [0.05, -0.05, alt - 1.28, 14]]) {
    const x1 = dx * 2.2, z1 = dz * 2, t = y0 + h;
    m.tubo("pau", [[dx, y0 - 0.03, dz], [dx * 1.4, y0 + h * 0.5, dz * 1.3], [x1, t, z1]], (q) => 0.022 - 4e-3 * q + 14e-4 * abs(sin(q * 46)), { n: 60, lados: 18 });
    for (let i = 0; i < N; i++) {
      const q = i / N, a = i * 2.399 + r() * 0.4, L = (0.46 + 0.1 * r()) * (1 - 0.42 * q ** 2), y = t - 0.1 + q * 0.17;
      m.em(x1 + cos(a) * 0.012, y, z1 - sin(a) * 0.012, () => lamina(m, "folha", { L, W: 0.062 + 0.012 * r(), f: (v) => min(1, 0.55 + v * 2.2) * (1 - max(0, v - 0.45) / 0.55) ** 0.62, arco: 2.15 - 1.55 * q + r() * 0.3, concha: 0.45, onda: 0.06, fase: i * 2, nu: 6, nv: 26, torce: (r() - 0.5) * 0.9 }), [-(0.3 + 1.05 * q), PI / 2 + a, 0]);
    }
  }
  return fecha(m, "longa", vaso);
}
function croton({ alt = 0.95, seed = 8, vaso = "branco" } = {}) {
  const m = new Molde("crot" + seed), r = alea(seed), y0 = vasoP(m, { tipo: "esfera", r: 0.17, h: 0.26, prato: false });
  for (let g = 0; g < 7; g++) {
    const a0 = g * 0.9 + r() * 0.4, ab = g ? 0.1 + 0.1 * r() : 0, h = (alt - 0.36) * (g ? 0.62 + 0.34 * r() : 1), px = cos(a0) * ab * 1.6, pz = sin(a0) * ab * 1.6;
    m.tubo("casca", [[cos(a0) * 0.015, y0 - 0.02, sin(a0) * 0.015], [px * 0.7, y0 + h * 0.55, pz * 0.7], [px, y0 + h, pz]], (t) => 75e-4 - 4e-3 * t, { n: 22, lados: 9 });
    for (let i = 0; i < 20; i++) {
      const q = i / 19, a = i * 2.399 + r() * 0.5, L = 0.15 + 0.05 * r() - 0.03 * q;
      m.em(px * (0.72 + 0.28 * q), y0 + h * (0.46 + 0.56 * q), pz * (0.72 + 0.28 * q), () => lamina(m, "folha", { L, W: L * 0.36, f: (v) => sin(PI * min(1, v ** 0.9 * 0.97 + 0.03)) ** 0.7, arco: 0.95 - 0.6 * q + r() * 0.3, concha: 0.35, onda: 0.12, fase: i, nu: 6, nv: 14, torce: (r() - 0.5) * 0.6 }), [-(0.15 + 1.1 * q), a, (r() - 0.5) * 0.4]);
    }
  }
  return fecha(m, "croton", vaso);
}
function leque({ alt = 1.05, n = 11, seed = 4, vaso = "terracota" } = {}) {
  const m = new Molde("lequ" + seed), r = alea(seed), y0 = vasoP(m, { tipo: "bacia", r: 0.24, h: 0.34, prato: false });
  for (let i = 0; i < n; i++) {
    const q = i / (n - 1), a = i * 2.399 + r() * 0.4, h = (alt - 0.42) * (0.45 + 0.55 * q), b = 0.34 * (1 - 0.62 * q), c = cos(a), s = sin(a), R = 0.21 + 0.05 * r(), X = c * b, Z = s * b, Y = y0 + h;
    m.tubo("talo", [[c * 0.02, y0 - 0.02, s * 0.02], [X * 0.45, y0 + h * 0.62, Z * 0.45], [X, Y, Z]], (t) => 6e-3 - 22e-4 * t, { n: 22, lados: 9 });
    m.em(X, Y, Z, () => m.superficie("folha", (u, v) => {
      const g = (u - 0.5) * 5.5, k = 1 - 0.07 * abs(sin(u * 22 * PI)), e = v * R * k * (1 - 0.1 * abs(u - 0.5)), z = cos(g) * e, x = sin(g) * e;
      return [x, 0.01 * v * (abs(u * 22 % 1 - 0.5) * 4 - 1) - 1.1 * e * e + 0.02 * v, z + R * 0.18];
    }, { nu: 132, nv: 9, gu: 6, gv: 2, dupla: true }), [-0.35 - 0.45 * q, PI / 2 - a, 0]);
  }
  return fecha(m, "leque", vaso);
}
function espada({ alt = 0.85, n = 15, seed = 6, vaso = "creme", r0 = 0.15, h0 = 0.26 } = {}) {
  const m = new Molde("espa" + seed + n), r = alea(seed), y0 = vasoP(m, { r: r0, h: h0 });
  for (let i = 0; i < n; i++) {
    const q = i / n, a = i * 2.399, b = r0 * 0.62 * Math.sqrt(q + 0.05), L = (alt - h0) * (1 - 0.38 * q) * (0.86 + 0.2 * r());
    m.em(cos(a) * b, y0 - 0.01, sin(a) * b, () => m.superficie("folha", (u, v) => {
      const t = (u - 0.5) * 2, w = 0.03 * min(1, 0.62 + v * 1.5) * (1 - max(0, v - 0.55) / 0.45) ** 0.75 + 6e-4, g = (0.25 + 1.5 * q) * v * (i % 2 ? 1 : -1), x = t * w, z = 0.55 * abs(x) * (1 - 0.5 * v), y = v * L, d = (0.05 + 0.34 * q) * y * y / L;
      return [x * cos(g) - z * sin(g), y, x * sin(g) + z * cos(g) + d];
    }, { nu: 8, nv: 26, gu: 2, gv: 4, dupla: true }), [0.05 + 0.1 * q, PI / 2 - a, 0]);
  }
  return fecha(m, "espada", vaso);
}
function floreira({ w = 0.8, seed = 2 } = {}) {
  const m = new Molde("flor" + seed), r = alea(seed), h = 0.17, d = 0.22;
  for (const s of [-1, 1]) {
    m.caixa("vaso", [w, h, 0.026], [0, h / 2, s * (d / 2 - 0.013)], { r: 6e-3, s: 3 });
    m.caixa("vaso", [0.026, h, d - 0.04], [s * (w / 2 - 0.013), h / 2, 0], { r: 6e-3, s: 3 });
    m.caixa("vaso", [w + 0.02, 0.022, 0.036], [0, h - 4e-3, s * (d / 2 - 0.012)], { r: 7e-3, s: 3 });
    for (let i = 0; i < 9; i++) m.em(-w / 2 + 0.06 + i * (w - 0.12) / 8, h * 0.45, s * (d / 2 + 1e-3), () => m.esfera("vaso", 0.014, { seg: 16, gi: false }));
  }
  m.superficie("terra", (u, v) => {
    const x = (u - 0.5) * (w - 0.05), z = (0.5 - v) * (d - 0.05);
    return [x, h * 0.8 + 0.01 * ruido(x * 30, z * 30, 1), z];
  }, { nu: 60, nv: 16 });
  for (let k = 0; k < 13; k++) {
    const x = -w / 2 + 0.07 + k * (w - 0.14) / 12, z = (r() - 0.5) * 0.09, R = 0.045 + 0.03 * r(), mt = k % 3 === 1 ? "folha2" : "folha";
    m.em(x, h * 0.82, z, () => {
      for (let i = 0; i < 20; i++) {
        const q = i / 20, a = i * 2.399;
        m.em(0, 4e-3 + 0.03 * q, 0, () => lamina(m, mt, { L: R * (1 - 0.6 * q), W: R * 0.55 * (1 - 0.4 * q), f: (v) => min(1, 0.6 + v) * (1 - max(0, v - 0.6) / 0.4) ** 0.5, arco: -0.5, concha: 0.7, nu: 5, nv: 7 }), [-(0.12 + 1.25 * q), a, 0]);
      }
    });
  }
  return fecha(m, "lisa", "cinza", { folha2: { ...FOLHAS.lisa, cor: "#c9a3a0" } });
}
var VASOS = Object.keys(vasos);

export {
  FOLHAS,
  lamina,
  dieffenbachia,
  dracena,
  croton,
  leque,
  espada,
  floreira
};
