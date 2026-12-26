import {
  PEDRAS,
  frente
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
import "./c_pecas_vida.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import {
  Shape
} from "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/jantar.js
var { PI, sin, cos, abs, max, min } = Math;
var S = (x, p) => Math.sign(x) * abs(x) ** p;
var MADEIRA = (c, o) => c === "#70503a" ? F.nogueira(null, o) : c === "#c8a77c" ? F.carvalho(null, o) : frente(c);
var PRETO = { cor: "#1b1c1e", rug: 0.44, det: "escovado", f0: 0.05 };
var TEC = (c) => ({ cor: c, rug: 0.93, det: "linho", detA: 1.1, pelo: 0.4 });
var tampo = (m, mat, w, d, y, r = 0.03, e = 0.032) => {
  const s = new Shape(), a = w / 2, b = d / 2;
  s.moveTo(-a + r, -b);
  s.lineTo(a - r, -b);
  s.quadraticCurveTo(a, -b, a, -b + r);
  s.lineTo(a, b - r);
  s.quadraticCurveTo(a, b, a - r, b);
  s.lineTo(-a + r, b);
  s.quadraticCurveTo(-a, b, -a, b - r);
  s.lineTo(-a, -b + r);
  s.quadraticCurveTo(-a, -b, -a + r, -b);
  m.em(0, y, 0, () => m.extrude(mat, s, e, { b: 4e-3, s: 4, cur: 20, z: 0 }), [PI / 2, 0, 0]);
};
function mesaJantar({ w = 1.6, d = 0.9, cor = "#70503a", pedra = null } = {}) {
  const m = new Molde("mesajantar"), h = 0.75;
  m.L = 0.12;
  tampo(m, "tp", w, d, h);
  const x0 = w / 2 - 0.24;
  for (const s of [-1, 1]) {
    for (const q of [-1, 1]) m.em(s * x0, 0, q * (d / 2 - 0.2), () => m.caixa("pe", [0.08, h - 0.045, 0.03], [0, (h - 0.045) / 2 + 6e-3, 0], { r: 6e-3, s: 4, veio: "y", L: 0.12 }), [q * -0.11, 0, 0]);
    m.caixa("pe", [0.08, 0.026, d - 0.2], [s * x0, 0.019, 0], { r: 6e-3, s: 4, veio: "z", L: 0.12 });
    for (const q of [-1, 1]) m.em(s * x0, 0, q * (d / 2 - 0.16), () => m.cilindro("felt", 0.018, 6e-3, { seg: 24, gi: false }));
  }
  m.caixa("pe", [2 * x0, 0.04, 0.05], [0, h - 0.055, 0], { r: 4e-3, s: 3, veio: "x", gi: false });
  const mad = MADEIRA(cor, {});
  return feito(m, { tp: pedra ? (PEDRAS[pedra] || PEDRAS.quartzo).m : mad, pe: pedra ? PRETO : mad, felt: { cor: "#2a2a2a", rug: 1 } });
}
function mesaRedonda({ w = 1.2, cor = "#70503a", pedra = null } = {}) {
  const m = new Molde("mesaredonda"), h = 0.75, R = w / 2;
  m.L = 0.12;
  m.revolve("tp", [[0, h - 0.034], [R - 0.045, h - 0.034], [R - 0.01, h - 0.016], [R - 15e-4, h - 9e-3], [R, h - 5e-3], [R - 15e-4, h - 15e-4], [R - 6e-3, h]], { seg: 120, gs: 20 });
  m.superficie("tp", (u, v) => {
    const a = u * 2 * PI, r = (R - 6e-3) * v;
    return [cos(a) * r, h, -sin(a) * r];
  }, { nu: 120, nv: 6, gu: 16, gv: 5, ciclo: true, inv: true, uvp: (p) => [p[0], p[2]] });
  const n = 36;
  m.superficie("pe", (u, v) => {
    const a = u * 2 * PI, q = 1 - v, r = 0.115 + 0.15 * q ** 3.2 + 0.05 * v ** 7, k = 1 - 0.03 * abs(sin(a * n / 2));
    return [cos(a) * r * k, 0.012 + v * (h - 0.048), -sin(a) * r * k];
  }, { nu: n * 8, nv: 40, gu: 18, gv: 6, ciclo: true, uvp: (p) => [p[1], abs(Math.atan2(p[2], p[0])) * 0.17] });
  m.revolve("base", [[0, 0], [0.244, 0], [0.248, 4e-3], [0.248, 0.013], [0, 0.013]], { seg: 96, gi: false });
  const mad = MADEIRA(cor, {});
  return feito(m, { tp: pedra ? (PEDRAS[pedra] || PEDRAS.quartzo).m : MADEIRA(cor, {}), pe: pedra ? { cor: "#e6e1d8", rug: 0.7, det: "pintura" } : mad, base: PRETO });
}
function cadeiraJantar({ cor = "#cfc3ad", mad = "#70503a" } = {}) {
  const m = new Molde("cadjantar"), w = 0.5, a0 = 0.46;
  m.L = 0.1;
  m.em(0, 0, 0.01, () => m.superficie("tec", (u, v) => {
    const a = u * 2 * PI, b = (v - 0.5) * PI, cb = S(cos(b), 0.32), sb = S(sin(b), 0.62);
    return [S(cos(a), 0.62) * 0.232 * cb, a0 - 0.045 + sb * 0.045 + 8e-3 * cos(b) * (1 - abs(cos(a))), -S(sin(a), 0.62) * 0.225 * cb];
  }, { nu: 96, nv: 30, gu: 10, gv: 5, ciclo: true, esc: [1.6, 0.4] }));
  m.tubo("vivo", Array.from({ length: 49 }, (_, i) => {
    const a = i / 48 * 2 * PI;
    return [S(cos(a), 0.62) * 0.2335, a0 - 0.046, 0.01 - S(sin(a), 0.62) * 0.2265];
  }), 32e-4, { n: 180, lados: 7, fechado: false });
  m.superficie("tec", (u, v) => {
    const t = u * 2 * PI, q = v, alt = 0.405 * (1 - 0.1 * 0), fr = cos(t), lado = S(sin(t), 0.9);
    const ang = lado * 1.02 * (1 - 0.16 * q * q), esp = 0.021 * (1 - 0.35 * q) * S(fr, 0.35) * min(1, (1 - q) * 9 + 0.05) ** 0.5, R = 0.262 + 0.02 * q;
    const topo = 0.03 * (1 - lado * lado);
    return [sin(ang) * (R - esp) * 0.98, a0 - 0.055 + q * alt + topo * q, 0.045 - cos(ang) * (R - esp) * 1.02 - 0.05 * q * q];
  }, { nu: 140, nv: 44, gu: 14, gv: 7, ciclo: true, inv: false, dupla: true, esc: [1.2, 0.45] });
  for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) m.em(x * 0.168, 0, 0.01 + z * 0.16, () => {
    m.revolve("mad", [[0, 0], [85e-4, 0], [0.01, 3e-3], [0.0165, 0.375], [0.0165, 0.395], [0, 0.395]], { seg: 28, gs: 6 });
    m.cilindro("felt", 82e-4, 3e-3, { seg: 16, gi: false });
  }, [z * -0.11, 0, x * 0.11]);
  return feito(m, { tec: TEC(cor), vivo: { ...TEC(cor), cor }, mad: MADEIRA(mad, { veio: "y" }), felt: { cor: "#222", rug: 1 } });
}
function bancoJantar({ w = 1.4, cor = "#70503a" } = {}) {
  const m = new Molde("bancojantar"), h = 0.45, d = 0.36;
  m.L = 0.12;
  tampo(m, "tp", w, d, h, 0.02, 0.034);
  for (const s of [-1, 1]) {
    m.caixa("tp", [0.034, h - 0.036, d - 0.05], [s * (w / 2 - 0.17), (h - 0.036) / 2 + 2e-3, 0], { r: 5e-3, s: 3, veio: "y" });
  }
  m.caixa("tp", [w - 0.36, 0.07, 0.022], [0, h - 0.09, 0], { r: 3e-3, s: 3, veio: "x" });
  return feito(m, { tp: MADEIRA(cor, {}) });
}
export {
  bancoJantar,
  cadeiraJantar,
  mesaJantar,
  mesaRedonda
};
