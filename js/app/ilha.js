import {
  PEDRAS,
  frente,
  perfilLed
} from "./c_cozinha_marcenaria.js";
import "./c_cozinha_hoje.js";
import "./c_cozinha_movel.js";
import "./c_pecas_comida.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  MAT
} from "./c_pecas_vida.js";
import "./c_nucleo_shader.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/cozinha/ilha.js
var PI = Math.PI;
var ripa = (c) => {
  if (c === "#70503a") return F.nogueira(null, { veio: "y" });
  const n = parseInt(c.slice(1), 16), l = (n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11;
  return c === "#c8a77c" || l > 172 ? F.carvalho(null, { veio: "y" }) : frente(c);
};
var mats = (o, x = {}) => ({ pedra: (PEDRAS[o.pedra] || PEDRAS.quartzo).m, fr: frente(o.cor || "#eceae5"), mad: ripa(o.cor || "#eceae5"), cal: MAT.branco, rod: { cor: "#1b1c1d", rug: 0.55, det: "plastico" }, perf: { cor: "#1b1c1e", rug: 0.42, det: "escovado", f0: 0.05 }, acin: { cor: "#b9bbbd", rug: 0.3, met: 1, det: "escovado" }, led_b: { cor: "#fff", rug: 0.6, emi: "#ffd9ad", emiI: 9, grupo: 4 }, ...x });
var tampo = (m, w, d, y, z = 0) => {
  m.caixa("pedra", [w, 0.03, d], [0, y - 0.015, z], { r: 25e-4, s: 3, L: 0.09 });
  m.caixa("pedra", [w - 4e-3, 0.012, 0.018], [0, y - 0.036, z + d / 2 - 0.012], { r: 1e-3, s: 2, gi: false });
  m.caixa("pedra", [w - 4e-3, 0.012, 0.018], [0, y - 0.036, z - d / 2 + 0.012], { r: 1e-3, s: 2, gi: false });
};
function meiaParede({ w = 1.4, h = 1.05, pedra = "quartzo", cor } = {}) {
  const m = new Molde("meiaparede"), e = 0.14, z0 = -0.11;
  m.L = 0.14;
  m.caixa("cal", [w - 0.02, h - 0.032, e], [0, (h - 0.032) / 2, z0], { r: 4e-3, s: 3, L: 0.12 });
  for (const s of [-1, 1]) m.caixa("rod", [w - 0.02, 0.07, 0.01], [0, 0.035, z0 + s * (e / 2 + 5e-3)], { r: 2e-3, gi: false });
  const n = Math.floor((w - 0.06) / 0.034);
  for (let i = 0; i < n; i++) m.caixa("mad", [0.02, h - 0.13, 0.016], [(i - (n - 1) / 2) * 0.034, 0.075 + (h - 0.13) / 2, z0 + e / 2 + 8e-3], { r: 15e-4, s: 2, L: 0.2, veio: "y", faces: "xXyYZ" });
  tampo(m, w, 0.42, h, 0.03);
  for (const s of [-1, 1]) for (const k of [w / 2 - 0.14]) m.caixa("perf", [0.03, 6e-3, 0.27], [s * k, h - 0.046, 0.08], { r: 1e-3, gi: false });
  perfilLed(m, -w / 2 + 0.06, w / 2 - 0.06, h - 0.044, 0.205, { lm: 260, mat: "led_b" });
  return feito(m, mats({ pedra, cor }));
}
function ilha({ w = 1.6, h = 0.92, pedra = "quartzo", cor } = {}) {
  const m = new Molde("ilha"), d = 0.56, z0 = -0.15;
  m.L = 0.14;
  const zf = z0 - d / 2, zt = z0 + d / 2;
  m.caixa("rod", [w - 0.05, 0.09, d - 0.08], [0, 0.045, z0], { r: 2e-3, L: 0.2 });
  m.caixa("fr", [w - 0.036, h - 0.13, d - 0.024], [0, 0.092 + (h - 0.13) / 2, z0 + 0.01], { r: 2e-3, s: 2, L: 0.13 });
  for (const s of [-1, 1]) m.caixa("fr", [0.018, h - 0.034, d], [s * (w / 2 - 9e-3), (h - 0.034) / 2, z0], { r: 15e-4, s: 2, L: 0.13 });
  const n = Math.max(2, Math.round(w / 0.55)), q = (w - 0.04) / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.02 + q * (i + 0.5), g = i === 0;
    const L = g ? [[0.1, 0.3], [0.403, 0.3], [0.706, 0.134]] : [[0.1, 0.74]];
    for (const [y, k2] of L) m.caixa("fr", [q - 3e-3, k2 - 3e-3, 0.018], [x, y + k2 / 2, zf - 1e-3], { r: 14e-4, s: 3, L: 0.12 });
    m.caixa("acin", [q - 0.012, 0.016, 0.02], [x, h - 0.045, zf + 6e-3], { r: 2e-3, gi: false });
    if (g) for (const y of [0.401, 0.704]) m.caixa("acin", [q - 0.012, 4e-3, 0.012], [x, y, zf - 4e-3], { r: 1e-3, gi: false });
  }
  const k = Math.floor((w - 0.05) / 0.036);
  for (let i = 0; i < k; i++) m.caixa("mad", [0.021, h - 0.14, 0.016], [(i - (k - 1) / 2) * 0.036, 0.095 + (h - 0.14) / 2, zt + 8e-3], { r: 15e-4, s: 2, L: 0.2, veio: "y", faces: "xXyYZ" });
  tampo(m, w + 0.02, 0.88, h);
  perfilLed(m, -w / 2 + 0.05, w / 2 - 0.05, h - 0.044, zt + 0.05, { lm: 320, mat: "led_b" });
  m.caixa("acin", [0.1, 3e-3, 0.1], [w / 2 - 0.16, h + 12e-4, -0.26], { r: 4e-3, s: 3, gi: false });
  m.em(w / 2 - 0.16, h + 28e-4, -0.26, () => m.cilindro("rod", 0.034, 12e-4, { seg: 48, gi: false }));
  return feito(m, mats({ pedra, cor }));
}
function bar({ w = 1.4, h = 1.05, pedra = "calacatta", cor } = {}) {
  const m = new Molde("bar"), t = 0.04, d = 0.46;
  m.L = 0.13;
  m.caixa("pedra", [w, t, d], [0, h - t / 2, 0], { r: 3e-3, s: 3, L: 0.09 });
  for (const s of [-1, 1]) m.caixa("pedra", [t, h - t + 1e-3, d], [s * (w / 2 - t / 2), (h - t) / 2, 0], { r: 3e-3, s: 3, L: 0.09, veio: "y" });
  m.caixa("fr", [w - 2 * t - 4e-3, 0.24, 0.03], [0, h - t - 0.121, -0.1], { r: 2e-3, s: 2, L: 0.13 });
  m.caixa("perf", [w - 2 * t, 0.03, 0.03], [0, 0.2, 0.05], { r: 3e-3, s: 3, gi: false });
  perfilLed(m, -w / 2 + t + 0.01, w / 2 - t - 0.01, h - t - 2e-3, 0.02, { lm: 300, mat: "led_b" });
  return feito(m, mats({ pedra, cor }));
}
function banqueta({ h = 0.66, cor = "#8d8c89", metal = "#1b1c1e" } = {}) {
  const m = new Molde("banqueta"), w = 0.42;
  m.L = 0.11;
  const N = (x, p) => Math.sign(x) * Math.abs(x) ** p;
  m.superficie("est", (u, v) => {
    const a = -PI / 2 + PI * v, b = -u * 2 * PI, c = Math.cos(a) ** 0.42, x = N(Math.cos(b), 0.62) * c * w / 2, z = N(Math.sin(b), 0.62) * c * 0.2, y2 = h - 0.045 + N(Math.sin(a), 0.5) * 0.045;
    const r = Math.min(1, Math.hypot(x / (w / 2), z / 0.2));
    return [x, y2 - (a > 0 ? 0.014 * (1 - r * r) : 0), z];
  }, { nu: 64, nv: 26, esc: [4, 2], ciclo: true });
  m.superficie("est", (u, v) => {
    const t = (u - 0.5) * 2.5, k = Math.sin(PI * Math.min(1, Math.max(0, v))) ** 0.4, al = 0.17, q = v < 0.5 ? v * 2 : 2 - v * 2, rr = v < 0.5 ? 0.222 : 0.198;
    const y2 = h + 0.01 + al * Math.min(1, q * 1.12) * (1 - 0.12 * Math.abs(t) ** 2);
    void k;
    return [Math.sin(t) * rr * 0.98, y2, -Math.cos(t) * rr * 0.98 + 0.02];
  }, { nu: 48, nv: 28, esc: [3, 1.5], dupla: true });
  for (const s of [-1, 1]) m.tubo("est", [[s * Math.sin(1.25) * 0.206, h - 0.02, -Math.cos(1.25) * 0.206 + 0.02], [s * Math.sin(1.25) * 0.206, h + 0.13, -Math.cos(1.25) * 0.206 + 0.02]], 0.012, { lados: 16, n: 10 });
  const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]], pe = (a, b, y2) => {
    const k = 1 - y2 / (h - 0.09);
    return [a * (0.135 + 0.055 * k), y2, b * (0.125 + 0.055 * k)];
  };
  for (const [a, b] of P) m.tubo("mtl", [pe(a, b, 6e-3), pe(a, b, h - 0.09)], 95e-4, { lados: 18, n: 8, reto: true });
  const y = 0.24, C = P.map(([a, b]) => pe(a, b, y));
  for (let i = 0; i < 4; i++) m.tubo("mtl", [C[i], C[(i + 1) % 4]], 75e-4, { lados: 16, n: 6, reto: true });
  m.caixa("mtl", [0.3, 0.01, 0.28], [0, h - 0.092, 0], { r: 3e-3, gi: false });
  for (const [a, b] of P) {
    const q = pe(a, b, 0);
    m.em(q[0], 0, q[2], () => m.cilindro("rod", 0.012, 8e-3, { seg: 24, gi: false }));
  }
  return feito(m, { est: { cor, rug: 0.92, det: "linho", detE: 4e-3, detA: 0.55, pelo: 0.25, f0: 0.03, dupla: 1 }, mtl: { cor: metal, rug: 0.4, det: "escovado", f0: 0.05, ...metal === "#1b1c1e" ? {} : { met: 1, rug: 0.28 } }, rod: { cor: "#141414", rug: 0.7, det: "plastico" } });
}
export {
  banqueta,
  bar,
  ilha,
  meiaParede
};
