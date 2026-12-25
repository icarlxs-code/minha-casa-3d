import {
  pulso
} from "./c_app_pulso.js";
import {
  corLed
} from "./c_pecas_moderno.js";
import "./c_pecas_fotos.js";
import {
  TR,
  escreve,
  feito,
  marca
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_materiais.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  retangulo
} from "./c_nucleo_malha.js";
import {
  Path
} from "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/caixas.js
function bate(p, n, k = 6e-3) {
  p.on = true;
  p.aoVivo = (dt, it) => {
    if (!it.nos) return false;
    const v = p.on && it.tocaAqui ? pulso.v : 0;
    p._b = (p._b || 0) + (v - (p._b || 0)) * Math.min(1, (dt || 0.016) * 38);
    if (p._b < 4e-3 && p._z) {
      return false;
    }
    p._z = p._b < 4e-3;
    for (let i = 0; i < n; i++) {
      const o = it.nos["cone" + i];
      if (o) o.position.z = o.pos0.z + p._b * k;
    }
    return true;
  };
  return p;
}
var PI = Math.PI;
var H2 = PI / 2;
var TELA = (c) => ({ cor: c, rug: 0.95, det: "linho", detA: 1.2, detE: 0.5 });
var BORR = (c) => ({ cor: c, rug: 0.72, det: "plastico" });
function rolo(m, mat, L, h, d, y, { n = 2.3, rec = 0.012 } = {}) {
  m.superficie(mat, (u, v) => {
    const a = -u * 2 * PI, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), n) + Math.pow(Math.abs(s), n), -1 / n), e = Math.min(v, 1 - v) * L, q = e < rec ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - e / rec, 2))) * 0.1 + 0.9 : 1;
    return [(v - 0.5) * L, y + s * k * h / 2 * q, c * k * d / 2 * q];
  }, { nu: 96, nv: 64, gu: 14, gv: 8, ciclo: true, esc: [PI * (h + d) / 2, L] });
}
function ponta(m, L, r, y, { anel = "anel", cone = "cone", led = 0 } = {}) {
  for (const s of [-1, 1]) m.em(s * (L / 2 - 1e-3), y, 0, () => {
    m.revolve("borr", [[0, 0], [r, 0], [r, -4e-3]].reverse(), { seg: 64, gi: false });
    m.revolve(anel, [[r * 0.93, 2e-4], [r * 0.92, 32e-4], [r * 0.86, 34e-4], [r * 0.84, 4e-4]].reverse(), { seg: 72, gi: false });
    m.revolve("borr", [[r * 0.84, 6e-4], [r * 0.76, 28e-4], [r * 0.66, 8e-4], [r * 0.62, 4e-4]].reverse(), { seg: 64, gi: false, suave: 60 });
    m.revolve(cone, [[r * 0.62, 4e-4], [r * 0.6, 22e-4], [r * 0.2, 3e-3], [0, 32e-4]].reverse(), { seg: 64, gi: false });
    if (led) m.revolve("led", [[r * 0.99, 4e-4], [r * 0.98, 3e-3], [r * 0.945, 3e-3], [r * 0.94, 4e-4]].reverse(), { seg: 72, gi: false });
  }, [0, 0, s > 0 ? -H2 : H2]);
}
var placaJBL = (m, h, p, rot) => m.em(...p, () => {
  m.caixa("verm", [h * 2.3, h * 1.42, 16e-4], [0, 0, 8e-4], { r: 6e-4, gi: false });
  escreve(m, "branco", "JBL", h * 0.86, [0, 0, 17e-4], { esp: 0.05, alto: 3e-4 });
}, rot);
function jblCharge({ cor = "#17181a" } = {}) {
  const L = 0.223, h = 0.0965, d = 0.094, m = new Molde("jblc");
  rolo(m, "tela", L, h, d, h / 2);
  ponta(m, L, 0.041, h / 2);
  m.caixa("borr", [0.15, 6e-3, 0.045], [0, 3e-3, 0], { r: 25e-4, gi: false });
  placaJBL(m, 0.026, [0, h / 2, d / 2 - 4e-4]);
  for (let i = 0; i < 5; i++) m.em((i - 2) * 0.022, h - 8e-4, -4e-3, () => m.caixa("borr", [0.013, 2e-3, 0.01], [0, 0, 0], { r: 1e-3, gi: false }));
  m.em(0, 0.016, d / 2 - 85e-4, () => m.caixa("branco", [0.022, 14e-4, 1e-3], [0, 0, 0], { r: 4e-4, gi: false }), [-0.62, 0, 0]);
  return feito(m, { tela: TELA(cor), borr: BORR("#141517"), anel: { cor: "#9b9da0", rug: 0.28, met: 1, det: "escovado" }, cone: { cor: "#26272a", rug: 0.35, met: 0.6 }, verm: { cor: "#d8401c", rug: 0.4, det: "plastico" }, branco: { cor: "#f2f1ee", rug: 0.4 } }, { dim: [L, h, d], kg: 0.96 });
}
function jblBoombox() {
  const L = 0.481, H = 0.257, d = 0.2, hb = 0.185, m = new Molde("jblb");
  rolo(m, "tela", L - 0.012, hb, d, hb / 2 + 8e-3, { n: 2.6, rec: 0.02 });
  ponta(m, L - 0.012, 0.078, hb / 2 + 8e-3);
  const P = [];
  for (let i = 0; i <= 30; i++) {
    const t = i / 30, a = PI * t;
    P.push([-Math.cos(a) * (L / 2 - 0.028) * (1 - 0.1 * Math.pow(Math.sin(a), 6)), hb * 0.86 + Math.pow(Math.sin(a), 0.42) * (H - hb * 0.86 - 0.012), 0]);
  }
  m.tubo("alca", P, 0.0118, { n: 120, lados: 20 });
  m.tubo("lar", P.slice(9, 22).map(([x, y]) => [x, y - 2e-4, 0]), 0.0126, { n: 70, lados: 20 });
  for (const s of [-1, 1]) m.caixa("borr", [0.05, 0.012, 0.12], [s * 0.13, 6e-3, 0], { r: 5e-3, gi: false });
  placaJBL(m, 0.052, [0, hb / 2 + 8e-3, d / 2 - 4e-4]);
  for (let i = 0; i < 5; i++) m.caixa("borr", [0.018, 3e-3, 0.014], [(i - 2) * 0.032, hb + 78e-4, 0.02], { r: 14e-4, gi: false });
  return feito(m, { tela: TELA("#191a1c"), borr: BORR("#121315"), alca: { cor: "#2b2c2f", rug: 0.42, met: 0.7 }, lar: { cor: "#d8541c", rug: 0.6, det: "plastico" }, anel: { cor: "#d8541c", rug: 0.35, met: 0.4 }, cone: { cor: "#232427", rug: 0.35, met: 0.6 }, verm: { cor: "#d8401c", rug: 0.4 }, branco: { cor: "#f2f1ee", rug: 0.4 } }, { dim: [L, H, d], kg: 6.7 });
}
function lgXboom({ luz = "#7a4bff" } = {}) {
  const L = 0.261, h = 0.098, d = 0.095, m = new Molde("lgx");
  rolo(m, "tela", L - 8e-3, h, d, h / 2, { n: 2.9, rec: 0.01 });
  ponta(m, L - 8e-3, 0.044, h / 2, { led: 1 });
  m.caixa("borr", [0.17, 5e-3, 0.05], [0, 25e-4, 0], { r: 2e-3, gi: false });
  m.caixa("borr", [0.17, 35e-4, 0.026], [0, h - 12e-4, 0], { r: 16e-4, gi: false });
  for (let i = 0; i < 6; i++) m.caixa("risca", [0.011, 8e-4, 14e-4], [(i - 2.5) * 0.024, h + 8e-4, 0], { gi: false, r: 2e-4 });
  marca(m, "branco", "lg", 0.017, [-0.022, h / 2, d / 2 + 2e-4]);
  escreve(m, "branco", "XBOOM", 95e-4, [0.034, h / 2, d / 2 + 2e-4], { esp: 0.12 });
  for (const s of [-1, 1]) m.luz({ tipo: 2, g: 5, p: [s * (L / 2 + 0.012), h / 2, 0], c: corLed(luz, 0.01), r: 0.03 });
  return feito(m, { tela: TELA("#18191b"), borr: BORR("#101113"), risca: { cor: "#c9cacc", rug: 0.5 }, anel: { cor: "#3b3c40", rug: 0.3, met: 0.8 }, cone: { cor: "#1d1e21", rug: 0.35, met: 0.6 }, branco: { cor: "#dfe0e2", rug: 0.35, met: 0.4 }, led: { cor: "#fff", rug: 0.5, emi: corLed(luz), emiI: 5, grupo: 5 } }, { dim: [L, h, d], kg: 1.1 });
}
function torre({ w, h, d, falantes, nome, luz, peso, tw = 0.03 }) {
  const m = new Molde("tor_" + nome);
  m.caixa("corpo", [w, h - 0.012, d - 0.02], [0, h / 2 + 6e-3, -0.01], { r: 0.022, s: 5, L: 0.12 });
  const fg = retangulo(w - 0.034, h - 0.075, 0.01), cy = h / 2 - 8e-3;
  for (const [y, r] of [...falantes.map(([y2, r2]) => [y2, r2 + 0.0105]), [h - 0.078, tw + 1e-3]]) {
    const b = new Path();
    b.absarc(0, y - cy, r, 0, PI * 2, true);
    fg.holes.push(b);
  }
  m.em(0, cy, d / 2 - 0.0205, () => m.extrude("grade", fg, 85e-4, { b: 8e-4, gi: false }));
  for (const x of [-1, 1]) for (const z of [-1, 1]) m.em(x * (w / 2 - 0.035), 0, z * (d / 2 - 0.045), () => m.cilindro("borr", 0.013, 0.012, { gi: false, seg: 24 }));
  falantes.forEach(([y, r], i) => {
    m.em(0, y, d / 2 - 0.0125, () => m.revolve("led", [[r + 0.01, 0], [r + 9e-3, 14e-4], [r + 2e-3, 14e-4], [r + 1e-3, 0]], { seg: 80, gi: false }), [H2, 0, 0]);
    m.no("cone" + i, [0, y, d / 2 - 0.0125], () => m.em(0, 0, 0, () => m.revolve("cone", [[r, 5e-4], [r - 4e-3, 4e-3], [r * 0.86, 42e-4], [r * 0.8, 2e-4], [r * 0.34, -62e-4], [r * 0.3, -52e-4], [r * 0.16, 4e-4], [0, 16e-4]], { seg: 80, gi: false, suave: 40 }), [H2, 0, 0]));
  });
  m.em(0, h - 0.078, d / 2 - 0.0125, () => m.revolve("cone", [[tw, 0], [tw - 3e-3, 4e-3], [tw * 0.5, -3e-3], [tw * 0.34, 1e-3], [0, 3e-3]], { seg: 48, gi: false }), [H2, 0, 0]);
  m.caixa("borr", [w - 0.05, 4e-3, d * 0.55], [0, h + 6e-4, -0.012], { r: 18e-4, gi: false });
  for (let i = 0; i < 4; i++) m.em((i - 1.5) * 0.034, h + 2e-3, 0.012, () => m.cilindro(i === 1 ? "led" : "risca", 85e-4, 18e-4, { gi: false, seg: 28 }));
  m.em(w * 0.27, h + 2e-3, -0.05, () => m.cilindro("risca", 0.017, 0.01, { gi: false, seg: 40, b: 1e-3 }));
  for (const s of [-1, 1]) m.caixa("borr", [6e-3, 0.03, 0.095], [s * (w / 2), h * 0.86, -0.01], { r: 3e-3, gi: false });
  const y0 = 0.03;
  if (TR[nome]) marca(m, "risca", nome, 0.013, [0, y0, d / 2 - 0.0115]);
  else escreve(m, "risca", nome.toUpperCase(), 0.013, [0, y0, d / 2 - 0.0115], { esp: 0.14 });
  for (const [y, r] of falantes) m.luz({ tipo: 2, g: 5, p: [0, y, d / 2 + 0.17], c: corLed(luz, 0.016 + r * 0.1), r: 0.09 });
  return bate(feito(m, { corpo: { cor: "#151618", rug: 0.55, det: "plastico" }, grade: { cor: "#0c0d0e", rug: 0.85, det: "linho", detA: 1.4 }, borr: BORR("#0e0f10"), cone: { cor: "#202124", rug: 0.5, det: "plastico" }, risca: { cor: "#cfd0d2", rug: 0.3, met: 0.7 }, led: { cor: "#fff", rug: 0.5, emi: corLed(luz), emiI: 5, grupo: 5 } }, { dim: [w, h, d], kg: peso }), falantes.length);
}
var philcoTorre = ({ luz = "#ff2e7a" } = {}) => torre({ w: 0.21, h: 0.37, d: 0.143, falantes: [[0.165, 0.07]], nome: "philco", luz, peso: 2.6 });
var samsungTorre = ({ luz = "#22a8ff" } = {}) => torre({ w: 0.282, h: 0.561, d: 0.257, falantes: [[0.155, 0.085], [0.35, 0.085]], nome: "samsung", luz, peso: 9.2, tw: 0.026 });
export {
  jblBoombox,
  jblCharge,
  lgXboom,
  philcoTorre,
  samsungTorre
};
