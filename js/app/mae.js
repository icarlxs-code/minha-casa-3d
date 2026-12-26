import {
  montaHoje
} from "./c_comodo_hoje.js";
import {
  fechaCom
} from "./c_comodo_casca.js";
import {
  liquidificador
} from "./c_cozinha_aparelhos.js";
import "./c_cozinha_marcenaria.js";
import {
  MPROD,
  PROD,
  cuba,
  tampoFurado
} from "./c_cozinha_hoje.js";
import {
  abreFecha
} from "./c_cozinha_movel.js";
import "./c_pecas_comida.js";
import "./c_luz_motor.js";
import {
  cadeiraPlastica,
  escreve,
  feito,
  marca,
  rotula,
  tomada,
  ventilador
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_fotos.js";
import {
  MAT,
  M_AGUA,
  M_CHAMA,
  chamas,
  comAguas,
  comFogo,
  jato
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import {
  MEDIA
} from "./c_nucleo_shader.js";
import {
  CatmullRomCurve3,
  Path,
  Shape,
  Vector3
} from "./c_build_three.module.js";
import "./c_luz_wasm.js";
import "./c_regras_energia.js";
import "./c_luz_vizinhas.js";
import {
  __export
} from "./c_chunk-DHKZ6NEG.js";

// v2/js/casas/mae_mat.js
Object.assign(MEDIA, { mae_azul: [216, 210, 201], mae_piso: [171, 157, 133], mae_cinza: [158, 159, 159], mae_lajota: [146, 68, 48], mae_cereja: [222, 216, 207], mae_preto: [29, 30, 32], mae_galo: [172, 163, 155], mae_cortina: [203, 167, 162], mae_tap_g: [120, 87, 94], mae_tap_p: [124, 91, 98], mae_rot: [120, 115, 108] });
var pl = (cor, rug = 0.42, o = {}) => ({ cor, rug, det: "plastico", detE: 0.012, detA: 0.3, f0: 0.045, ...o });
var metal = (cor, rug = 0.3, o = {}) => ({ cor, rug, met: 1, det: "escovado", detA: 0.45, ...o });
var AZ = [0.341, 0.572];
var M = {
  azul: { tex: "mae_azul", esc: AZ, rug: 1, nor: 1, f0: 0.05, suj: 0.1 },
  // nas peças, sem o rejunte
  AZULEJO: { tex: "mae_azul", esc: AZ, rug: 1, nor: 1, f0: 0.05, suj: 0.22, piso: { l: AZ, o: [0, 0.1], tipo: 0, rejunte: 42e-4, cor: "#2b211f", varia: 0.02, pedra: 0, parede: 1 } },
  PISO: { tex: "mae_piso", cor: "#c9c2b2", esc: [1.2, 1.2], rug: 1, f0: 0.055, det: "polido", detA: 0.12, planar: 1, suj: 0.4, piso: { l: [0.6, 0.6], o: [0.1, 0.13], tipo: 0, rejunte: 45e-4, cor: "#41332a", varia: 0.035, pedra: 2 } },
  rodape: { tex: "mae_piso", cor: "#e6dcc9", esc: [1.2, 1.2], rug: 1, f0: 0.05, det: "polido", detA: 0.1 },
  reboco: { cor: "#e9e2d2", rug: 0.82, det: "pintura", detA: 0.7 },
  creme: { cor: "#ddd0ab", rug: 0.4, det: "pintura", detE: 0.05, detA: 0.22, f0: 0.045, suj: 0.2 },
  creme2: { cor: "#e3cd93", rug: 0.42, det: "pintura", detE: 0.05, detA: 0.22, f0: 0.045, suj: 0.2 },
  arm_br: { cor: "#dcdcd6", rug: 0.42, det: "plastico", detA: 0.2, f0: 0.045, suj: 0.15 },
  mdf: { tex: "dono_mdf", cor: "#c9a27c", esc: [0.4, 0.4], rug: 1 },
  cinza: { tex: "mae_cinza", esc: [0.2, 0.145], rug: 1, f0: 0.045, det: "polido", detA: 0.1 },
  preto_g: { tex: "mae_preto", esc: [0.5, 0.5], rug: 1, f0: 0.05, det: "polido", detA: 0.12 },
  cereja: { tex: "mae_cereja", esc: [0.52, 0.0995], rug: 1, nor: 1, f0: 0.05 },
  cromo_v: { cor: "#c6c6c4", rug: 0.17, met: 1, det: "polido", detA: 0.4 },
  inox_u: metal("#a7a5a1", 0.32, { detA: 0.55 }),
  cimento: { tex: "concreto", cor: "#c9c0ae", esc: [1.1, 1.1], rug: 1.15, det: "cimento", detA: 0.9 },
  caiado: { tex: "chapisco", cor: "#dcd8cc", esc: [0.7, 0.7], rug: 1, nor: 0.7, det: "cimento", detA: 0.8 },
  caiado_r: { tex: "chapisco", cor: "#d9cbb2", esc: [0.55, 0.55], rug: 1, nor: 1, det: "cimento", detA: 0.9 },
  bruto: { tex: "concreto", cor: "#8f8574", esc: [0.8, 0.8], rug: 1.3, det: "cimento", detA: 1 },
  lajota: { tex: "mae_lajota", esc: [0.76, 0.53], rug: 1, nor: 0.8, f0: 0.04 },
  vigota: { tex: "chapisco", cor: "#cfcdc6", esc: [0.5, 0.5], rug: 1, nor: 0.6, det: "cimento", detA: 0.8 },
  tijolo: { tex: "f_tijolo", cor: "#c98a70", esc: [1.1, 1.1], rug: 1, nor: 1 },
  rot: { tex: "mae_rot", esc: [1, 1], rug: 0.5, nor: 0, f0: 0.045 },
  rot_br: { tex: "mae_rot", esc: [1, 1], rug: 0.2, nor: 0, f0: 0.05 },
  mad_v: { tex: "dono_ambar", cor: "#a97a58", esc: [0.6, 0.6], rug: 1, det: "madeira", detA: 0.7 },
  mad_e: { tex: "dono_porta", cor: "#8c7568", esc: [0.6, 0.6], rug: 1, det: "madeira", detA: 0.7 }
};

// v2/js/casas/mae_moveis.js
var PI = Math.PI;
var H = PI / 2;
var disco = (m, mat, r, h, o = {}) => m.cilindro(mat, r, h, { gi: false, seg: 36, b: Math.min(6e-4, h * 0.3), ...o });
function arco(w2, h, ar, K = Shape, cx = 0, y0 = 0) {
  const s = new K(), a = w2 / 2, X = (x) => cx + x, Y = (y) => y0 + y;
  s.moveTo(X(-a), Y(0));
  s.lineTo(X(a), Y(0));
  if (!ar) {
    s.lineTo(X(a), Y(h));
    s.lineTo(X(-a), Y(h));
  } else {
    const y = h - ar, o = Math.min(0.022, a * 0.22);
    s.lineTo(X(a), Y(y));
    s.quadraticCurveTo(X(a - o * 0.4), Y(y + 4e-3), X(a - o), Y(y + 3e-3));
    s.bezierCurveTo(X(a - o - 6e-3), Y(y + ar * 0.72), X(a * 0.42), Y(h), X(0), Y(h));
    s.bezierCurveTo(X(-a * 0.42), Y(h), X(-a + o + 6e-3), Y(y + ar * 0.72), X(-a + o), Y(y + 3e-3));
    s.quadraticCurveTo(X(-a + o * 0.4), Y(y + 4e-3), X(-a), Y(y));
  }
  s.closePath();
  return s;
}
function puxador(m, x, y, z, g = 0, l = 0.092) {
  m.em(x, y, z, () => {
    m.superficie("cromo_v", (u, v) => {
      const t = (v - 0.5) * 2, a = u * 2 * PI, r = 21e-4 + 4e-3 * Math.pow(1 - t * t, 0.55);
      return [Math.cos(a) * r * 1.15, t * l / 2, 45e-4 + 0.0205 * (1 - t * t) ** 0.8 + Math.sin(a) * r * 0.8];
    }, { nu: 18, nv: 34, gi: false, ciclo: true, inv: true });
    for (const s of [-1, 1]) m.em(0, s * l * 0.455, 0, () => m.caixa("cromo_v", [85e-4, 0.012, 0.01], [0, 0, 4e-3], { r: 32e-4, s: 3, gi: false }));
  }, [0, 0, g]);
}
function folha(m, w2, h, { ar = 0.045, vidro = false, mat = "creme", px = 0, py = 0.1, g = 0 } = {}) {
  const e = 0.018, b = Math.min(0.058, w2 * 0.18);
  if (vidro) {
    const s = retangulo(w2, h, 3e-3);
    const q2 = new Shape(s.getPoints(10));
    const hp = arco(w2 - 2 * b, h - 2 * b, ar, Path, 0, -h / 2 + b);
    q2.holes.push(hp);
    m.em(0, h / 2, 0, () => {
      m.extrude(mat, q2, e, { b: 25e-4, s: 3, cur: 28, L: 0.12 });
      const a2 = new Shape(arco(w2 - 2 * b + 0.012, h - 2 * b + 0.012, ar).getPoints(26)), i2 = arco(w2 - 2 * b, h - 2 * b, ar, Path, 0, 6e-3);
      a2.holes.push(i2);
      m.em(0, -h / 2 + b - 6e-3, e - 2e-3, () => m.extrude(mat, a2, 5e-3, { b: 18e-4, s: 2, cur: 26, gi: false }));
    });
    m.caixa(mat, [0.014, h - 2 * b, 0.012], [0, h / 2, e * 0.55], { r: 25e-4, s: 2, gi: false });
    for (const k of [1, 2]) m.caixa(mat, [w2 - 2 * b, 0.014, 0.012], [0, b + (h - 2 * b - ar * 0.4) * k / 3, e * 0.55], { r: 25e-4, s: 2, gi: false });
  } else {
    m.caixa(mat, [w2, h, e], [0, h / 2, e / 2], { r: 28e-4, s: 3, L: 0.14 });
    const wi = w2 - 2 * b, hi = h - 2 * b;
    if (wi > 0.05 && hi > 0.03) {
      const a2 = arco(wi, hi, ar);
      a2.holes.push(new Path(arco(wi - 0.018, hi - 0.018, ar, Shape, 0, 9e-3).getPoints(24)));
      m.em(0, b, e - 12e-4, () => {
        m.extrude(mat, a2, 44e-4, { b: 19e-4, s: 3, cur: 24, gi: false });
        m.em(0, 0.017, 0, () => m.extrude(mat, arco(wi - 0.034, hi - 0.034, ar), 42e-4, { b: 28e-4, s: 3, cur: 24, gi: false }));
      });
    }
  }
  if (px !== null) puxador(m, px, py, e, g);
}
function aereo() {
  const m = new Molde("mae_aereo"), A = "arm_br", y0 = 1.38, y1 = 2.27, h = y1 - y0, d = 0.31, X = 1.455, Z = 0.74, e = 0.016;
  m.L = 0.17;
  const S = [];
  m.caixa(A, [d, h, e], [d / 2, y0 + h / 2, Z - e / 2], { r: 1e-3 });
  m.caixa(A, [X, h, 6e-3], [X / 2, y0 + h / 2, 4e-3], { r: 5e-4, s: 1 });
  m.caixa(A, [6e-3, h, Z], [4e-3, y0 + h / 2, Z / 2], { r: 5e-4, s: 1 });
  m.caixa(A, [e, h, d], [X - e / 2, y0 + h / 2, d / 2], { r: 1e-3 });
  for (const y of [y0 + e / 2, y1 - e / 2]) {
    m.caixa(A, [X, e, d], [X / 2, y, d / 2], { r: 1e-3 });
    m.caixa(A, [d, e, Z - d], [d / 2, y, (Z + d) / 2], { r: 1e-3 });
  }
  for (const y of [y0 + 0.3, y0 + 0.585]) {
    m.caixa(A, [X - 0.02, e * 0.8, d - 0.03], [X / 2, y, d / 2 - 0.01], { r: 1e-3 });
    m.caixa(A, [d - 0.03, e * 0.8, Z - d - 0.01], [d / 2 - 0.01, y, (Z + d) / 2 - 5e-3], { r: 1e-3, gi: false });
  }
  m.caixa("creme", [0.028, h, 0.028], [d + 0.01, y0 + h / 2, d + 0.01], { r: 4e-3, s: 3 });
  const P2 = [[0.375, 0.5, -1], [0.503, 0.973, 1], [0.977, 1.445, 1]];
  m.no("p1", [d, 0, Z - 4e-3], () => m.em(0, y0 + 3e-3, -(Z - 0.33) / 2, () => folha(m, Z - 0.345, h - 6e-3, { px: -(Z - 0.345) / 2 + 0.03, py: 0.115 }), [0, H, 0]));
  S.push({ no: "p1", e: "y", max: -1.6 });
  P2.forEach(([a, b, l], i) => {
    const w2 = b - a;
    const x0 = l > 0 ? b : a;
    m.no("v" + i, [x0, 0, d], () => m.em(l > 0 ? -w2 / 2 : w2 / 2, y0 + 3e-3, 0, () => folha(m, w2, h - 6e-3, { vidro: true, ar: i ? 0.05 : 0.03, px: l > 0 ? -w2 / 2 + 0.022 : w2 / 2 - 0.016, py: 0.115 })));
    S.push({ no: "v" + i, e: "y", max: l > 0 ? 1.6 : -1.6, at: i * 0.15 });
  });
  return abreFecha(feito(m, { arm_br: M.arm_br, creme: M.creme, cromo_v: M.cromo_v }), S);
}
function paneleiro() {
  const m = new Molde("mae_panel"), A = "arm_br", w2 = 0.8, d = 0.33, y0 = 0.385, ym = 1.362, y1 = 2.29, e = 0.016;
  m.L = 0.18;
  const S = [];
  for (const s of [-1, 1]) m.caixa(A, [e, y1 - y0, d], [s * (w2 / 2 - e / 2), (y0 + y1) / 2, d / 2], { r: 1e-3 });
  m.caixa(A, [w2, y1 - y0, 6e-3], [0, (y0 + y1) / 2, 4e-3], { r: 5e-4, s: 1 });
  for (const y of [y0 + e / 2, ym - 0.012, ym + 0.012, y1 - e / 2]) m.caixa(A, [w2 - 4e-3, e, d], [0, y, d / 2], { r: 1e-3 });
  for (const y of [0.72, 1.04, 1.66, 1.97]) m.caixa(A, [w2 - 2 * e, e * 0.8, d - 0.03], [0, y, d / 2 - 0.012], { r: 1e-3, gi: false });
  m.caixa("mdf", [4e-3, 0.62, 6e-3], [w2 / 2 + 1e-3, 0.86, d - 4e-3], { r: 5e-4, s: 1, gi: false });
  [[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(([s, k], i) => {
    const a = k ? ym + 6e-3 : y0 + 4e-3, b = k ? y1 - 3e-3 : ym - 6e-3, W3 = w2 / 2 - 3e-3;
    m.no("p" + i, [s * w2 / 2, 0, d], () => m.em(-s * (W3 / 2 + 1e-3), a, 0, () => folha(m, W3, b - a, { px: -s * (W3 / 2 - 0.034), py: k ? 0.115 : b - a - 0.115 })));
    S.push({ no: "p" + i, e: "y", max: -s * 1.7, at: i * 0.12 });
  });
  return abreFecha(feito(m, { arm_br: M.arm_br, creme: M.creme, mdf: M.mdf, cromo_v: M.cromo_v }), S);
}
function armarinho() {
  const m = new Molde("mae_arm2"), A = "arm_br", w2 = 0.86, h = 0.42, d = 0.29, e = 0.016;
  m.L = 0.15;
  const S = [];
  for (const s of [-1, 1]) m.caixa(A, [e, h, d], [s * (w2 / 2 - e / 2), h / 2, d / 2], { r: 1e-3 });
  m.caixa(A, [w2, h, 6e-3], [0, h / 2, 4e-3], { r: 5e-4, s: 1 });
  for (const y of [e / 2, h * 0.52, h - e / 2]) m.caixa(A, [w2 - 4e-3, e, d - (y > 0.1 && y < 0.3 ? 0.03 : 0)], [0, y, d / 2], { r: 1e-3 });
  for (const s of [-1, 1]) {
    const W3 = w2 / 2 - 3e-3;
    m.no("p" + (s > 0 ? 1 : 0), [s * w2 / 2, 0, d], () => m.em(-s * (W3 / 2 + 1e-3), 3e-3, 0, () => folha(m, W3, h - 6e-3, { ar: 0.055, px: -s * (W3 / 2 - 0.032), py: 0.16 })));
    S.push({ no: "p" + (s > 0 ? 1 : 0), e: "y", max: -s * 1.7, at: s > 0 ? 0.15 : 0 });
  }
  return abreFecha(feito(m, { arm_br: M.arm_br, creme: M.creme, cromo_v: M.cromo_v }), S);
}
function balcao() {
  const m = new Molde("mae_balcao"), A = "arm_br", X = 1.455, Z = 0.755, d = 0.475, y0 = 0.125, y1 = 0.862, h = y1 - y0, e = 0.016, ch2 = "creme2";
  m.L = 0.16;
  const S = [];
  m.caixa(A, [d, h, e], [d / 2, y0 + h / 2, Z - e / 2], { r: 1e-3 });
  m.caixa(A, [e, h, d], [X - e / 2, y0 + h / 2, d / 2], { r: 1e-3 });
  m.caixa(A, [X, h, 6e-3], [X / 2, y0 + h / 2, 4e-3], { r: 5e-4, s: 1 });
  m.caixa(A, [6e-3, h, Z], [4e-3, y0 + h / 2, Z / 2], { r: 5e-4, s: 1 });
  m.caixa("mdf", [X, e, d], [X / 2, y0 + e / 2, d / 2], { r: 1e-3 });
  m.caixa("mdf", [d, e, Z - d], [d / 2, y0 + e / 2, (Z + d) / 2], { r: 1e-3 });
  for (const x of [0.52, 1.1]) m.caixa(A, [e, h - 0.03, d - 0.02], [x, y0 + h / 2, d / 2 - 0.01], { r: 1e-3, gi: false });
  m.caixa(A, [0.55, e * 0.8, d - 0.06], [0.8, y0 + 0.36, d / 2 - 0.02], { r: 1e-3, gi: false });
  m.caixa("creme2", [0.03, h, 0.03], [d + 8e-3, y0 + h / 2, d + 8e-3], { r: 3e-3, s: 3 });
  for (const [x, z, g] of [[0.1, 0.68, 0.2], [0.4, 0.66, -0.1], [0.42, 0.4, 0.3], [1.38, 0.4, 0.1], [1.36, 0.08, 0], [0.1, 0.08, 0.1]]) m.em(x, 0.0625, z, () => m.caixa("toco", [0.075, 0.125, 0.105], [0, 0, 0], { r: 4e-3, s: 2, L: 0.1 }), [0, g, 0]);
  m.no("c", [d, 0, Z - 4e-3], () => m.em(0, y0 + 4e-3, -(Z - 0.51) / 2 - 2e-3, () => folha(m, Z - 0.515, h - 8e-3, { mat: ch2, px: -(Z - 0.515) / 2 + 0.026, py: h - 0.15 }), [0, H, 0]));
  S.push({ no: "c", e: "y", max: -1.5 });
  for (const [i, a, b, s] of [[0, 0.506, 0.806, -1], [1, 0.812, 1.106, 1]]) {
    const w2 = b - a;
    m.no("p" + i, [s > 0 ? b : a, 0, d], () => m.em(-s * w2 / 2, y0 + 4e-3, 0, () => folha(m, w2, h - 8e-3, { mat: i ? ch2 : "creme", px: -s * (w2 / 2 - 0.026), py: h - 0.13 })));
    S.push({ no: "p" + i, e: "y", max: s * 1.6 + (s < 0 ? 0 : 0), at: 0.1 * i });
  }
  const gh = [0.205, 0.165, 0.165, 0.185];
  let y = y1 - 4e-3;
  gh.forEach((g, i) => {
    y -= g;
    const yy = y;
    m.no("g" + i, [1.28, 0, d], () => {
      m.em(0, yy + 2e-3, 0, () => {
        folha(m, 0.336, g - 6e-3, { mat: ch2, ar: i === 0 ? 0.02 : 0, px: 0, py: (g - 6e-3) / 2, g: H });
        if (i === 2) {
          const s = new Shape();
          [[-0.044, 0.03], [-0.036, 0.05], [6e-3, 0.044], [0.03, 0.052], [0.052, 0.04], [0.04, 0.016], [0.052, -4e-3], [0.018, -0.012], [4e-3, -0.052], [-0.014, -0.046], [-0.01, -6e-3], [-0.03, -2e-3]].forEach((p, k) => k ? s.lineTo(...p) : s.moveTo(...p));
          s.closePath();
          m.em(-0.012, (g - 6e-3) / 2 + 6e-3, 0.0225, () => m.extrude("lasca", s, 8e-4, { b: 0, gi: false }));
        }
      });
      m.caixa(A, [0.3, g - 0.05, 6e-3], [0, yy + g / 2 - 0.01, -0.4], { r: 1e-3, gi: false });
      for (const s of [-1, 1]) m.caixa(A, [0.01, g - 0.05, 0.4], [s * 0.146, yy + g / 2 - 0.01, -0.2], { r: 1e-3, gi: false });
      m.caixa(A, [0.3, 6e-3, 0.4], [0, yy + 0.022, -0.2], { r: 1e-3, gi: false });
    });
    S.push({ no: "g" + i, e: "pz", max: 0.3 - 0.05 * i, at: 0.12 * i });
  });
  const t = 0.03, T2 = y1 + t, q2 = d + 0.035;
  const B2 = (L, f, o = {}) => m.superficie("cinza", (u, v) => {
    const s = v < 0.5 ? 0 : (v - 0.5) * 2, a = s * PI, k = f(u, v < 0.5 ? v * 2 : 1);
    return [k[0] + k[2] * Math.sin(a) * t / 2, T2 - t / 2 + Math.cos(a) * t / 2, k[1] + k[3] * Math.sin(a) * t / 2];
  }, { nu: Math.ceil(L * 14), nv: 22, gu: Math.ceil(L * 7), gv: 8, uvp: (p) => [p[0] + 0.3 * p[1], p[2] - p[1]], ...o });
  B2(X - q2, (u, v) => [q2 + (X - q2) * u, q2 - 0.015 - (q2 - 0.015) * (1 - v), 0, 1], { inv: true });
  B2(Z - q2 + 0.02, (u, v) => [(q2 - 0.015) * v, q2 + (Z + 0.012 - q2) * u, 1, 0], {});
  m.face("cinza", [0, T2, q2], [q2, 0, 0], [0, 0, -q2], { L: 0.12 });
  m.caixa("cinza", [X - 0.012, t, 4e-3], [X / 2, T2 - t / 2, q2 - 0.03], { r: 1e-3, gi: false });
  m.face("cinza", [0, T2 - t, Z + 0.012], [q2, 0, 0], [0, t, 0], { gi: false });
  m.face("mdf", [X, T2 - t, q2 - 4e-3], [0, 0, -(q2 - 4e-3)], [0, t, 0], { gi: false });
  m.caixa("cinza", [X, 0.05, 0.018], [X / 2, T2 + 0.024, 9e-3], { r: 6e-3, s: 3 });
  m.caixa("cinza", [0.018, 0.05, Z], [9e-3, T2 + 0.024, Z / 2], { r: 6e-3, s: 3 });
  return abreFecha(feito(m, { arm_br: M.arm_br, creme: M.creme, creme2: M.creme2, mdf: M.mdf, cinza: M.cinza, cromo_v: M.cromo_v, toco: { tex: "dono_ambar", cor: "#6b4a35", esc: [0.4, 0.4], rug: 1.2, det: "madeira" }, lasca: { tex: "dono_ambar", cor: "#7a5636", esc: [0.25, 0.25], rug: 1.2, det: "madeira" } }), S);
}
var PIA = { l: 1.99, p: 0.49, h: 1.01, cx: 0.115, cz: 0.262 };
function bancada() {
  const m = new Molde("mae_pia"), { l, p, h, cx, cz } = PIA, x0 = -l / 2, x1 = l / 2, t = 0.032;
  m.L = 0.13;
  const G = "preto_g", A = "azul", R2 = "rejunte";
  tampoFurado(m, G, x0, x1, 0, p, h, t, [[cx, cz, 0.5, 0.35, 0.055]]);
  m.caixa(G, [l, 0.052, 0.02], [0, h - 0.024, p - 9e-3], { r: 4e-3, s: 3, L: 0.14 });
  m.caixa(G, [0.02, 0.052, p], [x1 - 0.01, h - 0.024, p / 2], { r: 4e-3, s: 3, L: 0.14 });
  m.caixa(G, [0.02, 0.052, p], [x0 + 0.01, h - 0.024, p / 2], { r: 4e-3, s: 3, L: 0.14 });
  m.caixa(G, [l, 0.066, 0.02], [0, h + 0.032, 0.01], { r: 2e-3, L: 0.14 });
  for (const s of [-1, 1]) m.caixa(G, [0.016, 7e-3, p - 0.02], [s * (l / 2 - 8e-3), h + 28e-4, p / 2], { r: 2e-3, s: 2, gi: false });
  m.caixa(G, [l - 0.01, 7e-3, 0.016], [0, h + 28e-4, p - 9e-3], { r: 2e-3, s: 2, gi: false });
  cuba(m, cx, cz, 0.51, 0.36, h - 4e-3, 0.165, { mat: "cuba", ralo: 0.04, r: 0.055 });
  const wl = 0.135, wr = 0.15, hc = h - 0.05, uv = (ox, oy) => [ox, oy];
  for (const [xa2, w2, k] of [[x0 + 4e-3, wl, 0], [x1 - wr - 4e-3, wr, 1]]) {
    m.caixa(A, [w2, hc, p - 0.02], [xa2 + w2 / 2, hc / 2, p / 2 - 6e-3], { r: 25e-4, s: 2, veio: "x", uvz: [k * 0.11 + 0.02, 0.04] });
    for (const y of [0.1, 0.572 + 0 + 0]) m.caixa(R2, [w2 + 16e-4, 32e-4, p - 0.0184], [xa2 + w2 / 2, k ? y * 0.98 - 0.02 : y + 0.02, p / 2 - 6e-3], { r: 4e-4, s: 1, gi: false });
  }
  const xa = x0 + wl + 4e-3, xb = x1 - wr - 4e-3, W3 = xb - xa, xm = (xa + xb) / 2, yf = 0.205;
  m.caixa(A, [W3, yf - 2e-3, p - 0.055], [xm, yf / 2, (p - 0.055) / 2], { r: 2e-3, veio: "x", uvz: [0.05, 0.21] });
  for (const x of [xa + 0.36, xa + 0.7, xa + 1.04, xa + 1.38]) m.caixa(R2, [32e-4, 1e-3, p - 0.056], [x, yf - 5e-4, (p - 0.055) / 2], { r: 3e-4, s: 1, gi: false });
  m.caixa("bruto", [W3, 0.115, 0.014], [xm, 0.0575, p - 0.052], { r: 4e-3, s: 2, disp: (x, y, z) => 6e-3 * ruido(x * 16, y * 18, 3) + 3e-3 * ruido(x * 46, y * 44, 5), Ld: 0.02 });
  {
    const s = new Shape();
    [[xa + 0.21, 0.198], [xa + 0.22, 0.15], [xa + 0.205, 0.118], [xa + 0.24, 0.03], [xa + 0.93, 0.02], [xa + 0.93, 0.198]].forEach((q2, k) => k ? s.lineTo(...q2) : s.moveTo(...q2));
    s.closePath();
    m.em(0, 0, p - 0.046, () => m.superficie(A, (u, v) => {
      const q2 = 0.205 + 0.03 * (1 - v) * 0;
      const X = xa + q2 + u * (0.93 - q2) - (1 - u) * 0.012 * Math.sin(v * 9) * (1 - v * 0.3);
      return [X, 0.022 + v * 0.176, 5e-4];
    }, { nu: 40, nv: 14, gu: 6, gv: 2, esc: [0.725, 0.176] }));
    m.caixa(R2, [32e-4, 0.172, 2e-3], [xa + 0.545, 0.11, p - 0.045], { r: 4e-4, s: 1, gi: false });
  }
  m.superficie("bruto", (u, v) => {
    const X = xa + u * 0.215, Y = 0.205 * v;
    return [X, Y, p - 0.047 + 9e-3 * ruido(X * 30, Y * 28, 1) + 4e-3 * ruido(X * 80, Y * 70, 2)];
  }, { nu: 50, nv: 40, gu: 3, gv: 2, esc: [0.215, 0.2] });
  m.superficie("bruto", (u, v) => {
    const X = xb - (1 - u) * 0.62, Y = 0.15 * v;
    return [X, Y, p - 0.044 + 0.012 * ruido(X * 24, Y * 24, 7) + 5e-3 * ruido(X * 70, Y * 60, 8)];
  }, { nu: 90, nv: 30, gu: 5, gv: 2, esc: [0.62, 0.15] });
  m.superficie("bruto", (u, v) => {
    const X = xb - (1 - u) * 0.62, Z = p - 0.052 - 0.1 * v;
    return [X, 0.15 + 0.01 * ruido(X * 20, Z * 20, 9), Z + 6e-3];
  }, { nu: 60, nv: 10, gi: false, esc: [0.62, 0.1] });
  m.face("cereja", [xa - 4e-3, h - 0.052 - 0.086, p - 0.0155], [0.535, 0, 0], [0, 0.086, 0], { uv: [0, 0.0995], eu: 0.52 / 0.535, ev: -0.0995 / 0.086, L: 0.12 });
  m.caixa("bruto", [0.535, 0.086, 0.018], [xa + 0.263, h - 0.052 - 0.043, p - 0.026], { r: 1e-3, s: 1, gi: false });
  m.caixa("bruto", [W3 - 0.53, 0.04, 0.02], [xb - (W3 - 0.53) / 2, h - 0.052 - 0.018, p - 0.036], { r: 4e-3, gi: false });
  m.tubo("pvc", [[cx, h - 0.19, cz], [cx, h - 0.34, cz], [cx + 0.03, h - 0.42, cz - 0.05], [cx + 0.05, h - 0.34, cz - 0.12], [cx + 0.05, h - 0.36, 0.01]], 0.02, { n: 40, lados: 18 });
  m.tubo("arame", [[xa + 0.34, h - 0.07, p - 0.012], [xm + 0.1, h - 0.082, p - 0.01], [xb + 0.01, h - 0.068, p - 0.012]], 16e-4, { n: 30, lados: 6 });
  const cx0 = xa + 0.345, cL = xb - 5e-3 - cx0, on = (x) => 5e-3 * Math.sin(x * 41) + 4e-3 * Math.sin(x * 67 + 1) + 24e-4 * Math.sin(x * 113 + 2);
  m.no("cortina", [0, 0, 0], () => m.superficie("pano", (u, v) => {
    const X = cx0 + u * cL, q2 = 1 - v, top = h - 0.071 - 0.012 * Math.sin(u * PI), bot = 0.15 - 0.028 * Math.sin(u * PI * 1.05) - 0.01 * Math.sin(u * 7);
    const y = bot + (top - bot) * v;
    const amp = 0.45 + 0.9 * q2;
    return [X + 0.01 * q2 * Math.sin(u * 9) * (1 - u), y, p - 4e-3 + on(X) * amp * 1.25 + 0.01 * q2 * (1 - q2) * Math.sin(u * PI * 3) + 25e-4 * Math.sin(v * 22 + X * 9) * (1 - v)];
  }, { nu: 260, nv: 60, gu: 16, gv: 9, dupla: true, uvp: (P2) => {
    const s = Math.max(0, Math.min(1, (P2[0] - cx0) / cL)) * 1.32, k = s < 0.66 ? s : 1.32 - s;
    return [P2[1] + 0.02, 1.0197 / 2.176 * 0.9 - k + 0];
  } }));
  const Pz = feito(m, { preto_g: M.preto_g, azul: M.azul, rejunte: { cor: "#2f2522", rug: 0.9 }, cuba: { cor: "#a7a6a4", rug: 0.27, met: 1, det: "escovado", detA: 0.5, dupla: 1 }, bruto: M.bruto, cereja: M.cereja, pvc: pl("#cfcabb", 0.5), pano: { tex: "mae_cortina", esc: [0.424, 0.9], rug: 1, nor: 0.8, pelo: 0.25, dupla: 1 }, arame: metal("#8f8f8c", 0.4) });
  return Pz;
}
function fogao() {
  const m = new Molde("mae_fogao"), w2 = 0.76, d = 0.6, r = alea(5), I = "inox_u", yt2 = 0.845;
  m.L = 0.14;
  for (const s of [-1, 1]) m.caixa("lat", [0.012, 0.7, d - 0.05], [s * (w2 / 2 - 6e-3), 0.47, -0.01], { r: 3e-3, s: 2 });
  m.caixa("lat", [w2 - 0.02, 0.7, 0.012], [0, 0.47, -d / 2 + 0.012], { r: 2e-3 });
  m.caixa("fundo_preto", [w2 - 0.03, 0.1, d - 0.08], [0, 0.17, -0.02], { r: 2e-3, gi: false });
  m.caixa("fundo_preto", [w2 - 0.03, 0.05, d - 0.08], [0, 0.745, -0.02], { r: 2e-3, gi: false });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * (w2 / 2 - 0.055), 0, b * (d / 2 - 0.07), () => {
    m.superficie("pre", (u, v) => {
      const t = u * 2 * PI, k = 0.75 + 0.25 * v, c = Math.cos(t), s = Math.sin(t), R2 = 1 / Math.pow(c ** 4 + s ** 4, 0.25);
      return [c * R2 * 0.036 * k, 0.115 * v, -s * R2 * 0.03 * k];
    }, { nu: 30, nv: 6, gu: 6, gv: 2, ciclo: true });
  });
  m.no("gav", [0, 0, 0], () => {
    m.caixa("esmp", [w2 - 0.03, 0.13, 0.022], [0, 0.182, d / 2 - 0.026], { r: 8e-3, s: 4, L: 0.12 });
    m.caixa("pre", [w2 - 0.05, 0.012, 0.02], [0, 0.246, d / 2 - 0.022], { r: 5e-3, s: 3, gi: false });
  });
  for (const s of [-1, 1]) m.caixa(I, [0.03, 0.15, 0.026], [s * (w2 / 2 - 0.015), 0.18, d / 2 - 0.026], { r: 4e-3, s: 3, L: 0.12 });
  m.no("forno", [0, 0.262, d / 2 - 0.026], () => {
    const Hh = 0.432, jw = 0.47, jh = 0.25, jy = 0.205;
    for (const s of [-1, 1]) {
      m.caixa(I, [0.02, Hh, 0.03], [s * (w2 / 2 - 0.011), Hh / 2, 0], { r: 4e-3, s: 3, L: 0.12 });
    }
    const Q = (mt, a, b, cy, e, z, o) => {
      for (const s of [-1, 1]) m.caixa(mt, [(a - jw) / 2, b, e], [s * (jw / 2 + (a - jw) / 4), cy, z], o);
      const t = cy + b / 2, f = cy - b / 2;
      m.caixa(mt, [jw, t - jy - jh / 2, e], [0, (t + jy + jh / 2) / 2, z], o);
      m.caixa(mt, [jw, jy - jh / 2 - f, e], [0, (jy - jh / 2 + f) / 2, z], o);
    };
    Q("vfr", w2 - 0.046, Hh - 6e-3, Hh / 2, 8e-3, 0.012, { r: 15e-4, s: 2, L: 0.12 });
    Q("fundo_preto", w2 - 0.05, Hh - 0.02, Hh / 2, 6e-3, -8e-3, { r: 1e-3, s: 1, gi: false });
    for (const z of [0.0145, -6e-3]) m.caixa("vjan", [jw + 2e-3, jh + 2e-3, 14e-4], [0, jy, z], { r: 4e-4, s: 1, gi: false });
    for (const s of [-1, 1]) for (let k = 0; k < 11; k++) m.caixa("fundo_preto", [22e-4, 0.215, 22e-4], [s * (w2 / 2 - 0.06 - (k - 5) * 62e-4), jy + 4e-3, 0.0166], { r: 6e-4, s: 1, gi: false });
    for (const s of [-1, 1]) m.caixa("pre", [0.074, 0.232, 25e-4], [s * (w2 / 2 - 0.06), jy + 4e-3, 0.0162], { r: 8e-4, s: 1, gi: false });
    m.em(0.155, 0.046, 0.0162, () => {
      escreve(m, "prata", "Continental", 0.0125, [0, 0, 0], { alto: 3e-4 });
      m.em(-0.072, 0, 0, () => m.caixa("prata", [0.022, 85e-4, 4e-4], [0, 0, 0], { r: 4e-3, s: 2, gi: false }));
    });
    m.superficie("pux", (u, v) => {
      const q2 = Math.abs(2 * u - 1), a = v * 2 * PI, X = (u - 0.5) * (w2 - 0.052), z = 0.03 + 0.03 * (1 - q2 ** 2.4), y = 0.404 - 0.018 * (1 - q2 ** 2);
      return [X, y + Math.sin(a) * 0.015, z + Math.cos(a) * 85e-4 * (1 + 0.2 * Math.sin(a))];
    }, { nu: 60, nv: 22, gu: 9, gv: 4, ciclo: false });
    for (const s of [-1, 1]) m.caixa("pux", [0.026, 0.03, 0.044], [s * (w2 / 2 - 0.04), 0.403, 0.02], { r: 7e-3, s: 3, gi: false });
  });
  m.em(0, 0.47, 0, () => {
    const W3 = w2 - 0.13, a = -0.19, b = 0.19, z0 = -0.24, z1 = 0.255;
    m.face("forno", [-W3 / 2, a, z0], [W3, 0, 0], [0, b - a, 0], { gi: false });
    m.face("forno", [-W3 / 2, a, z1], [W3, 0, 0], [0, 0, z0 - z1], { gi: false });
    m.face("forno", [-W3 / 2, b, z0], [W3, 0, 0], [0, 0, z1 - z0], { gi: false });
    m.face("forno", [-W3 / 2, a, z1], [0, 0, z0 - z1], [0, b - a, 0], { gi: false });
    m.face("forno", [W3 / 2, a, z0], [0, 0, z1 - z0], [0, b - a, 0], { gi: false });
    for (let i = 0; i < 17; i++) m.tubo("arame_c", [[(i / 16 - 0.5) * (W3 - 0.02), -0.02, z0 + 0.01], [(i / 16 - 0.5) * (W3 - 0.02), -0.02, z1 - 0.03]], 18e-4, { reto: true, lados: 8 });
    for (const z of [z0 + 0.01, 0, z1 - 0.03]) m.tubo("arame_c", [[-W3 / 2 + 4e-3, -0.021, z], [W3 / 2 - 4e-3, -0.021, z]], 26e-4, { reto: true, lados: 8 });
  });
  m.em(0, 0.77, d / 2 - 0.016, () => {
    m.caixa(I, [w2, 0.136, 0.03], [0, 0, 0], { r: 0.01, s: 5, L: 0.12 });
    const kn = (x, g, R2 = 0.0225) => m.em(x, -4e-3, 0.015, () => {
      m.em(0, 0, 0, () => {
        m.revolve("pre_b", [[R2 + 25e-4, 0], [R2 + 22e-4, 4e-3], [R2, 6e-3], [R2 * 0.93, 0.02], [R2 * 0.86, 0.0235], [0, 0.0245]], { seg: 40, gi: false });
        for (let k = 0; k < 26; k++) {
          const a = k / 26 * 2 * PI;
          m.em(Math.cos(a) * (R2 * 0.965), 0.013, Math.sin(a) * (R2 * 0.965), () => m.caixa("pre_b", [16e-4, 0.013, 16e-4], [0, 0, 0], { r: 5e-4, s: 1, gi: false }), [0, -a, 0]);
        }
      }, [H, 0, 0]);
      m.em(0, 0, 0.024, () => m.caixa("pre_b", [75e-4, 0.034, 9e-3], [0, 0, 2e-3], { r: 28e-4, s: 3, gi: false }), [0, 0, g]);
      m.caixa("tinta", [8e-4, 7e-3, 3e-4], [0, R2 + 75e-4, 2e-4], { r: 1e-4, s: 1, gi: false });
      for (let k = 0; k < 4; k++) m.em((k % 2 - 0.5) * 7e-3, R2 + 0.018 + (k > 1 ? 7e-3 : 0), 2e-4, () => disco(m, k === ((x * 50 | 0) & 3) ? "tinta" : "tinta_c", 21e-4, 3e-4, { seg: 14 }), [H, 0, 0]);
    });
    [-0.3, -0.205, -0.11].forEach((x, i) => kn(x, 0.2 * (i - 1)));
    kn(0.065, 0);
    [0.205, 0.262, 0.319].forEach((x, i) => kn(x, 0.15 * (1 - i)));
    m.em(-0.02, 4e-3, 0.015, () => {
      disco(m, "pre_b", 0.0125, 6e-3);
      disco(m, "tinta_c", 85e-4, 8e-3);
    }, [H, 0, 0]);
  });
  m.caixa(I, [w2, 0.014, d - 0.01], [0, yt2 - 0.012, -2e-3], { r: 6e-3, s: 4, L: 0.1 });
  for (const s of [-1, 1]) m.caixa(I, [0.016, 0.012, d - 0.014], [s * (w2 / 2 - 9e-3), yt2 - 4e-3, -2e-3], { r: 5e-3, s: 4, gi: false });
  for (const s of [-1, 1]) m.caixa(I, [w2 - 0.02, 0.012, 0.016], [0, yt2 - 4e-3, s * (d / 2 - 0.015) - 2e-3], { r: 5e-3, s: 4, gi: false });
  m.caixa(I, [w2 - 0.02, 0.016, 0.03], [0, yt2 + 4e-3, -d / 2 + 0.022], { r: 6e-3, s: 4, gi: false });
  for (let k = 0; k < 9; k++) m.caixa("fundo_preto", [0.02, 6e-4, 6e-3], [(k - 4) * 0.03, yt2 + 0.0122, -d / 2 + 0.022], { r: 2e-4, s: 1, gi: false });
  const yq = yt2 - 5e-3, B2 = [[-0.25, -0.125, 0.036], [-0.25, 0.125, 0.045], [0, -0.125, 0.045], [0, 0.125, 0.036], [0.25, -0.125, 0.036], [0.25, 0.125, 0.045]];
  for (const [x, z, R2] of B2) m.em(x, yq, z, () => {
    m.revolve(I, [[R2 + 0.026, 2e-4], [R2 + 0.018, 24e-4], [R2 + 8e-3, 8e-4], [R2 + 6e-3, 2e-4]], { seg: 48, gi: false });
    m.revolve("alub", [[R2 - 4e-3, 0], [R2 - 2e-3, 0.01], [R2 + 2e-3, 0.013], [R2 + 2e-3, 0.0165], [0, 0.0165]], { seg: 56, gi: false });
    for (let k = 0; k < 30; k++) {
      const a = k / 30 * 2 * PI;
      m.em(Math.cos(a) * (R2 + 17e-4), 0.0135, -Math.sin(a) * (R2 + 17e-4), () => m.caixa("fundo_preto", [12e-4, 44e-4, 14e-4], [0, 0, 0], { r: 2e-4, s: 1, gi: false }), [0, a, 0]);
    }
    m.revolve("esmp", [[R2 - 1e-3, 0.0165], [R2, 0.0205], [R2 - 5e-3, 0.024], [0, 0.0246]], { seg: 48, gi: false });
  });
  const yg = yt2 + 0.034;
  for (const c of [-0.25, 0, 0.25]) {
    const a = c - 0.12, b = c + 0.12, z0 = -0.25, z1 = 0.25;
    m.tubo("arame", [[a, yg, z0], [b, yg, z0], [b, yg, z1], [a, yg, z1]], 36e-4, { reto: true, fechado: true, lados: 12 });
    for (const z of [z0 + 6e-3, 0, z1 - 6e-3]) for (const x of [a, b]) m.tubo("arame", [[x, yg, z], [x, yq, z]], 34e-4, { reto: true, lados: 10 });
    for (const z of [-0.175, -0.125, -0.075, 0.075, 0.125, 0.175]) {
      const f = Math.abs(Math.abs(z) - 0.125) < 0.01 ? 0.03 : 0.118;
      for (const s of [-1, 1]) if (f < 0.1) m.tubo("arame", [[c + s * 0.12, yg, z], [c + s * f, yg + 2e-3, z]], 32e-4, { reto: true, lados: 10 });
      else if (s > 0) m.tubo("arame", [[a, yg, z], [b, yg, z]], 32e-4, { reto: true, lados: 10 });
    }
    m.tubo("arame", [[a, yg, 0], [b, yg, 0]], 32e-4, { reto: true, lados: 12 });
  }
  for (let i = 0; i < 46; i++) {
    const e = 1e-3 + 3e-3 * r() ** 2;
    m.em((r() - 0.5) * (w2 - 0.06), yq + 22e-4, (r() - 0.5) * (d - 0.1), () => disco(m, "queim", e, 2e-4, { seg: 8 }));
  }
  for (let i = 0; i < 20; i++) m.em((r() - 0.5) * (w2 - 0.05), 0.712 + 0.02 * r(), d / 2 - 8e-4, () => disco(m, "queim", 8e-4 + 22e-4 * r() ** 2, 3e-4, { seg: 8 }), [H, 0, 0]);
  B2.forEach(([x, z, R2], i) => chamas(m, "fogo" + i, x, yq + 0.0145, z, R2 + 2e-3, { n: Math.round(R2 * 640), alt: 0.75 }));
  const p = feito(m, { ...M_CHAMA, inox_u: M.inox_u, lat: pl("#c9c6bd", 0.4), pre: pl("#17181a", 0.5), pre_b: pl("#141416", 0.34), esmp: { cor: "#121316", rug: 0.22, det: "polido", f0: 0.05 }, vfr: { cor: "#0e0f11", rug: 0.09, f0: 0.05 }, vjan: { cor: "#1c1a18", rug: 0.05, vidro: 1, op: 0.42, dupla: 1 }, prata: { cor: "#a9abad", rug: 0.4, met: 1 }, pux: metal("#b9b4a6", 0.36), forno: { cor: "#1a1b1d", rug: 0.4, det: "polido", f0: 0.05, dupla: 1 }, arame: { cor: "#17171a", rug: 0.4, det: "plastico", detA: 0.4, f0: 0.05 }, arame_c: metal("#a5a6a8", 0.3), alub: metal("#807c74", 0.5), tinta: { cor: "#26282b", rug: 0.6 }, tinta_c: { cor: "#7d8286", rug: 0.5 }, queim: { cor: "#4a2f1c", rug: 0.85 } });
  p.fogos = B2.map(([x, z, R2]) => [x, z, yt2 + 0.04, R2]);
  return comFogo(abreFecha(p, [{ no: "forno", e: "x", max: 1.45 }, { no: "gav", e: "pz", max: 0.22, at: 0.6 }]), 6, 1);
}
function geladeira() {
  const m = new Molde("mae_gela"), w2 = 0.66, d = 0.64, h = 1.68, B2 = "bege", zc = d / 2 - 0.075;
  m.L = 0.17;
  const A = [{ no: "pb", e: "y", max: 1.75 }, { no: "pa", e: "y", max: 1.55, at: 0.35 }];
  for (const s of [-1, 1]) m.caixa(B2, [0.03, h - 0.08, zc + d / 2], [s * (w2 / 2 - 0.015), 0.06 + (h - 0.08) / 2, (zc - d / 2) / 2], { r: 6e-3, s: 3 });
  m.caixa(B2, [w2, 0.03, zc + d / 2], [0, h - 0.015, (zc - d / 2) / 2], { r: 8e-3, s: 3 });
  m.caixa(B2, [w2 - 0.02, h - 0.08, 0.02], [0, 0.06 + (h - 0.08) / 2, -d / 2 + 0.012], { r: 3e-3 });
  m.caixa("fundo_preto", [w2 - 0.04, 0.05, d - 0.14], [0, 0.045, -0.03], { r: 3e-3, gi: false });
  m.caixa(B2, [w2 - 0.06, 0.05, zc + d / 2 - 0.03], [0, 1.18, (zc - d / 2) / 2], { r: 3e-3, gi: false });
  m.caixa("int", [w2 - 0.06, 0.05, zc + d / 2 - 0.03], [0, 0.105, (zc - d / 2) / 2], { r: 3e-3, gi: false });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * (w2 / 2 - 0.07), 0, b * (d / 2 - 0.11), () => {
    m.cilindro("rod", 0.055, 0.016, { y: 0.012, gs: 10, seg: 44 });
    m.cilindro("rod", 0.03, 0.04, { y: 0.024, gi: false });
    m.em(0.03 * a, 0.011, 0, () => m.esfera("rod", 0.011, { seg: 16, gi: false }));
    m.em(-0.03 * a, 0.011, 0.02, () => m.esfera("rod", 0.011, { seg: 16, gi: false }));
  });
  const Z = (x) => zc + 0.062 + 0.012 * (1 - Math.min(1, (2 * x / w2) ** 2)), porta = (y0, y1, dob) => {
    m.superficie(B2, (u, v) => {
      const X = (u - 0.5) * w2, e = 0.016, q2 = Math.max(0, 1 - Math.min(u, 1 - u) * w2 / e), hh = y1 - y0, rr = Math.max(0, 1 - Math.min(v, 1 - v) * hh / 0.014), y = y0 + hh * v;
      let z = Z(X) - e * (1 - Math.sqrt(Math.max(0, 1 - q2 * q2))) - 0.012 * (1 - Math.sqrt(Math.max(0, 1 - rr * rr)));
      if (dob) {
        const k = (y - dob - 0.022 * (1 - (2 * X / w2) ** 2) + 0.011) / 0.01;
        z += k < 0 ? -6e-3 : k < 1 ? -6e-3 * (1 - k * k * (3 - 2 * k)) : 0;
      }
      return [X, y, z];
    }, { nu: 72, nv: 110, gu: 7, gv: Math.max(4, Math.round((y1 - y0) / 0.13)), esc: [w2, y1 - y0] });
    for (const s of [-1, 1]) m.caixa(B2, [5e-3, y1 - y0 - 0.018, 0.05], [s * (w2 / 2 - 25e-4), (y0 + y1) / 2, zc + 0.026], { r: 2e-3, gi: false });
    for (const y of [y0 + 3e-3, y1 - 3e-3]) m.caixa(B2, [w2 - 6e-3, 5e-3, 0.05], [0, y, zc + 0.028], { r: 2e-3, gi: false });
    m.caixa("borr", [w2 - 0.024, y1 - y0 - 0.014, 0.012], [0, (y0 + y1) / 2, zc - 1e-3], { r: 4e-3, gi: false });
    m.caixa("int", [w2 - 0.06, y1 - y0 - 0.05, 0.01], [0, (y0 + y1) / 2, zc - 0.01], { r: 4e-3, gi: false });
    for (const y of y1 - y0 > 0.7 ? [0.16, 0.5, 0.8] : [y0 + 0.06, y0 + 0.25]) {
      m.caixa("acr", [w2 - 0.1, 0.06, 4e-3], [0, y + 0.032, zc - 0.11], { r: 15e-4, s: 2, gi: false });
      m.caixa("int", [w2 - 0.1, 7e-3, 0.1], [0, y - 4e-3, zc - 0.062], { r: 2e-3, s: 2, gi: false });
    }
  };
  const cabo = (y0, y1) => {
    m.caixa("cabo_b", [0.036, y1 - y0 + 0.02, 0.012], [-w2 / 2 + 0.026, (y0 + y1) / 2, Z(-w2 / 2 + 0.03) - 4e-3], { r: 55e-4, s: 4, gi: false });
    m.caixa("pre", [0.024, y1 - y0, 0.02], [-w2 / 2 + 0.026, (y0 + y1) / 2, Z(-w2 / 2 + 0.03) + 2e-3], { r: 75e-4, s: 4, gi: false });
  };
  const ys = 1.192;
  m.no("pa", [w2 / 2, 0, zc], () => m.em(-w2 / 2, 0, -zc, () => {
    porta(ys + 4e-3, h - 0.01, ys + 0.105);
    cabo(ys + 0.13, ys + 0.31);
    const y = h - 0.052;
    m.caixa("pre", [w2 * 0.72, 0.026, 6e-3], [0.02, y, Z(0) - 15e-4], { r: 25e-4, s: 3, gi: false });
    escreve(m, "prata", "Zyrium", 95e-4, [-w2 * 0.29 + 0.02, y, Z(-0.18) + 4e-3], { alto: 3e-4 });
    escreve(m, "prata", "TWO DOOR 440", 5e-3, [w2 * 0.26 + 0.02, y, Z(0.17) + 4e-3], { alto: 3e-4 });
    m.caixa("prata", [0.028, 0.016, 14e-4], [0.02, y, Z(0) + 22e-4], { r: 3e-3, s: 3, gi: false });
  }));
  m.no("pb", [w2 / 2, 0, zc], () => m.em(-w2 / 2, 0, -zc, () => {
    porta(0.085, ys - 4e-3);
    cabo(ys - 0.34, ys - 0.055);
    m.caixa("prata", [0.052, 0.01, 2e-3], [0, ys - 0.03, Z(0) - 3e-3], { r: 2e-3, s: 3, gi: false });
  }));
  m.no("dentro", [0, 0, 0], () => {
    const W3 = w2 - 0.07, z0 = -d / 2 + 0.05, z1 = zc - 4e-3;
    for (const [y0, y1] of [[0.13, 1.155], [1.205, h - 0.034]]) {
      const HH = y1 - y0;
      m.face("int", [-W3 / 2, y0, z0], [W3, 0, 0], [0, HH, 0], { gi: false });
      m.face("int", [-W3 / 2, y0, z1], [W3, 0, 0], [0, 0, z0 - z1], { gi: false });
      m.face("int", [-W3 / 2, y1, z0], [W3, 0, 0], [0, 0, z1 - z0], { gi: false });
      m.face("int", [-W3 / 2, y0, z1], [0, 0, z0 - z1], [0, HH, 0], { gi: false });
      m.face("int", [W3 / 2, y0, z0], [0, 0, z1 - z0], [0, HH, 0], { gi: false });
      m.caixa("luzg", [0.1, 0.014, 0.03], [0, y1 - 0.01, -0.04], { r: 4e-3, gi: false });
    }
    for (const y of [0.42, 0.66, 0.9, 1.43]) {
      m.caixa("acr", [W3, 5e-3, 0.4], [0, y, -0.055], { r: 15e-4, gi: false });
      m.caixa("int", [W3, 0.014, 9e-3], [0, y, 0.147], { r: 3e-3, s: 3, gi: false });
    }
    m.caixa("gav", [W3 - 0.02, 0.24, 5e-3], [0, 0.27, 0.14], { r: 2e-3, s: 2, gi: false });
    m.caixa("int", [W3 - 0.02, 0.018, 0.014], [0, 0.385, 0.144], { r: 5e-3, s: 3, gi: false });
    const pote = (x, y, z, r0, hh, c) => m.em(x, y, z, () => {
      m.revolve(c, [[0, 0], [r0 * 0.9, 0], [r0, 6e-3], [r0, hh]], { seg: 40, gi: false });
      m.cilindro("tam", r0 + 3e-3, 0.012, { y: hh, gi: false, seg: 40 });
    });
    pote(-0.18, 0.424, 0, 0.06, 0.09, "potb");
    pote(-0.03, 0.424, -0.02, 0.055, 0.11, "potb");
    pote(0.15, 0.424, 0, 0.07, 0.075, "potv");
    m.em(-0.16, 0.664, 0.02, () => m.revolve("verdg", [[0, 0], [0.036, 0], [0.038, 6e-3], [0.038, 0.14], [0.014, 0.2], [0.014, 0.24], [0, 0.24]], { seg: 36, gi: false }));
    m.em(0.02, 0.664, 0, () => m.caixa("leite", [0.07, 0.19, 0.07], [0, 0.095, 0], { r: 3e-3, gi: false }));
    pote(0.17, 0.664, 0, 0.065, 0.06, "potb");
    for (let i = 0; i < 5; i++) m.em(-0.15 + i * 0.075, 0.944, -0.02 + 0.05 * (i % 2), () => m.esfera(i % 2 ? "tomate" : "verdf", 0.036, { seg: 24, gi: false }));
    m.caixa("leite", [0.2, 0.07, 0.15], [-0.12, 1.245, -0.04], { r: 8e-3, gi: false });
    m.caixa("potv", [0.16, 0.09, 0.14], [0.13, 1.255, -0.04], { r: 0.01, gi: false });
  });
  const p = feito(m, { bege: { cor: "#bba27a", rug: 0.24, det: "pintura", detA: 0.12, f0: 0.05, met: 0.12, suj: 0.1 }, cabo_b: { cor: "#a28c69", rug: 0.35, f0: 0.05 }, pre: pl("#131315", 0.36), prata: { cor: "#c8c6bf", rug: 0.35, met: 1 }, borr: { cor: "#b9b2a4", rug: 0.8 }, rod: pl("#1a1b1d", 0.55), int: { cor: "#e6e8e6", rug: 0.34, det: "polido", emi: "#eef5ff", emiI: 0.03, dupla: 1 }, acr: { cor: "#dfeaea", rug: 0.06, vidro: 1, op: 0.22 }, gav: { cor: "#dfe9e6", rug: 0.12, vidro: 1, op: 0.26 }, luzg: { cor: "#fff", emi: "#fff3de", emiI: 4 }, potb: pl("#d7dedd", 0.25), potv: pl("#a7c6b6", 0.3), tam: pl("#4f7fae", 0.35), verdg: { cor: "#1f5b34", rug: 0.1, f0: 0.05 }, leite: pl("#eceae2", 0.4), tomate: { cor: "#a62a1d", rug: 0.25, f0: 0.05 }, verdf: { cor: "#6f9a3a", rug: 0.4 } });
  return abreFecha(p, A, { so: ["dentro"], w0: 3.6 });
}

// v2/js/casas/mae_rot.js
var ROT = { "forno": [195e-5, 781e-5, 0.17969, 0.98438], "pressao": [0.1875, 781e-5, 0.29297, 0.70312], "presmarca": [0.1875, 0.72656, 0.29297, 0.1582], "genius": [0.48828, 781e-5, 0.21484, 0.58594], "feijao": [0.48828, 0.60938, 0.27344, 0.36914], "tampafl": [0.71094, 781e-5, 0.21484, 0.42969] };

// v2/js/casas/mae_itens.js
var { PI: PI2, sin, cos, abs, max, min, pow } = Math;
var H2 = PI2 / 2;
var disco2 = (m, mat, r, h, o = {}) => m.cilindro(mat, r, h, { gi: false, seg: 36, b: min(6e-4, h * 0.3), ...o });
var uvR = (n, i = 0) => {
  const [x, y, w2, h] = ROT[n];
  return { uv0: [x + w2 * i, y + h * (1 - i)], esc: [w2 * (1 - 2 * i), -h * (1 - 2 * i)] };
};
var rot = (m, n, o, u, v, { mat = "rot", ins = 0 } = {}) => {
  const q2 = uvR(n, ins);
  m.face(mat, o, u, v, { uv: q2.uv0, eu: q2.esc[0] / Math.hypot(...u), ev: q2.esc[1] / Math.hypot(...v), gi: false, nu: 1, nv: 1 });
};
var abr = (m, n, r, h, y, a, { mat = "rot", ins = 0 } = {}) => m.superficie(mat, (u, v) => {
  const t = (u - 0.5) * a, R2 = typeof r === "function" ? r(y + v * h) : r;
  return [sin(t) * R2, y + v * h, cos(t) * R2];
}, { nu: 36, nv: 10, gi: false, ...uvR(n, ins) });
var sq = (a, n) => {
  const c = cos(a), s = sin(a), q2 = pow(pow(abs(c), n) + pow(abs(s), n), -1 / n);
  return [c * q2, s * q2];
};
var PT = { cor: "#0f0f11", rug: 0.17, det: "polido", detA: 0.3, f0: 0.05, suj: 0.25 };
var GR = { cor: "#c9c6c0", rug: 0.34, met: 1, det: "escovado", detA: 0.6, suj: 0.3 };
var FIO = { cor: "#141416", rug: 0.45, det: "plastico" };
var fioCabo = (m, pts, r = 34e-4) => m.tubo("fio", pts, r, { n: 70, lados: 10 });
function chaleira() {
  const m = new Molde("mae_chal");
  m.L = 0.06;
  m.revolve("pt", [[0, 0], [0.086, 0], [0.09, 4e-3], [0.09, 0.016], [0.08, 0.026], [0.074, 0.034]], { seg: 72, gs: 14 });
  const F = (y) => 0.074 + 0.01 * sin(min(1, (y - 0.034) / 0.16) * PI2 * 0.9) - 0.012 * max(0, (y - 0.12) / 0.1);
  m.superficie("pt", (u, v) => {
    const a = u * 2 * PI2, y = 0.034 + 0.176 * v, r = F(y);
    return [cos(a) * r, y, -sin(a) * r];
  }, { nu: 90, nv: 30, gu: 14, gv: 5, ciclo: true });
  m.revolve("pt", [[F(0.21), 0.21], [F(0.21) + 2e-3, 0.213], [F(0.21) - 4e-3, 0.226], [0.052, 0.246], [0.03, 0.256], [0, 0.259]], { seg: 72, gs: 12 });
  m.superficie("pt", (u, v) => {
    const a = (u - 0.5) * 1.25, k = cos(a / 1.25 * PI2), y = 0.12 + 0.092 * v;
    return [-cos(a) * (F(y) + 0.02 * k * v ** 1.6), y, sin(a) * F(y)];
  }, { nu: 30, nv: 16, gi: false, dupla: true });
  m.superficie("pt", (u, v) => {
    const P2 = [[0.058, 0.214], [0.095, 0.222], [0.128, 0.196], [0.136, 0.15], [0.122, 0.1], [0.096, 0.066], [0.07, 0.052]], C = new CatmullRomCurve3(P2.map((p2) => new Vector3(p2[0], p2[1], 0))), p = C.getPoint(v), t = C.getTangent(v), a = u * 2 * PI2, w2 = 0.0165, h = 0.0115;
    return [p.x - t.y * cos(a) * h, p.y + t.x * cos(a) * h, sin(a) * w2];
  }, { nu: 28, nv: 60, gu: 6, gv: 8, ciclo: true, dupla: true });
  m.em(0.112, 0.219, 0, () => m.caixa("cinza_cl", [0.04, 6e-3, 0.02], [0, 0, 0], { r: 28e-4, s: 3, gi: false }), [0, 0, -0.55]);
  const na = (a, y, f, k = 0) => m.em(sin(a) * (F(y) + k), y, cos(a) * (F(y) + k), f, [0, a, 0]);
  for (const a of [0.42, PI2 - 0.42]) {
    na(a, 0.122, () => m.extrude("pt2", retangulo(0.022, 0.115, 0.0108), 3e-3, { b: 12e-4, s: 2, gi: false }));
    na(a, 0.122, () => m.extrude("visor", retangulo(0.014, 0.105, 68e-4), 12e-4, { b: 4e-4, s: 1, z: 22e-4, gi: false }));
  }
  na(-0.3, 0.088, () => marca(m, "prata", "arno", 0.0105, [0, 0, 2e-4], { alto: 3e-4 }));
  rotula(m, "prata", "GAÚCHA", 58e-4, [F(0.076), F(0.076), 2], 0.076, { g: -0.22 });
  na(-0.62, 0.048, () => {
    m.em(0, 0, 0, () => m.revolve("cinza_cl", [[0.018, 0], [0.019, 3e-3], [0.012, 5e-3], [0, 5e-3]], { seg: 36, gi: false }), [H2, 0, 0]);
    m.caixa("cinza_cl", [9e-3, 0.022, 0.012], [2e-3, -4e-3, 8e-3], { r: 3e-3, s: 3, gi: false });
  });
  fioCabo(m, [[-0.03, 8e-3, -0.085], [-0.05, 6e-3, -0.12], [-0.02, 5e-3, -0.15], [0.03, 5e-3, -0.16]]);
  return feito(m, { pt: PT, pt2: pl("#1a1a1c", 0.3), visor: { cor: "#a9b0b2", rug: 0.18, f0: 0.05 }, prata: { cor: "#d3d4d3", rug: 0.4 }, cinza_cl: pl("#b1ada2", 0.35), fio: FIO });
}
function airfryer() {
  const m = new Molde("mae_air"), w2 = 0.3, d = 0.33, h = 0.33, n = 3.6;
  m.L = 0.09;
  const R2 = (a, x, z) => {
    const q2 = sq(a, n);
    return [q2[0] * x, q2[1] * z];
  };
  const larg = (y) => y < 0.185 ? 0.9 + 0.1 * pow(min(1, y / 0.1), 0.6) : 1 - 0.03 * (y - 0.185) / 0.145 - 0.3 * (1 - Math.sqrt(max(0, 1 - pow(max(0, (y - 0.215) / 0.115), 2.4))));
  const casca = (y0, y1) => m.superficie("pt", (u, v) => {
    const y = y0 + (y1 - y0) * v, k = larg(y), [x, z] = R2(u * 2 * PI2, w2 / 2 * k, d / 2 * k);
    return [x, y, -z];
  }, { nu: 120, nv: 34, gu: 14, gv: 5, ciclo: true });
  casca(6e-3, 0.19);
  casca(0.194, h - 2e-3);
  m.superficie("pt", (u, v) => {
    const k = larg(h - 2e-3) * (1 - v), [x, z] = R2(u * 2 * PI2, w2 / 2 * k, d / 2 * k);
    return [x, h - 2e-3 + 0.01 * sin(v * H2), -z];
  }, { nu: 80, nv: 8, gu: 8, gv: 2, ciclo: true });
  m.caixa("fundo_preto", [w2 * 0.8, 6e-3, d * 0.8], [0, 0.192, 0], { r: 2e-3, gi: false });
  const fr = (x, y, o = 0) => {
    const k = larg(y), X = min(0.9999, abs(x) / (w2 / 2 * k));
    return pow(1 - X ** n, 1 / n) * d / 2 * k + o;
  };
  m.superficie("inoxf", (u, v) => {
    const y = 0.2 + 0.124 * v, W3 = 0.066 + 0.05 * pow(v, 0.7), x = (u - 0.5) * 2 * W3;
    return [x, y, fr(x, y, 12e-4)];
  }, { nu: 50, nv: 40, gi: false, esc: [0.2, 0.13] });
  m.superficie("inoxf", (u, v) => {
    const y = 0.327 + 6e-3 * v, x = (u - 0.5) * 2 * 0.108 * (1 - v * 0.5);
    return [x, y, fr(x, 0.324, 0) * (1 - 0.35 * v)];
  }, { nu: 30, nv: 8, gi: false });
  const kn = (y, r) => {
    const z = fr(0, y, 1e-3), in_ = -(fr(0, y + 0.01) - fr(0, y - 0.01)) / 0.02;
    m.em(0, y, z, () => {
      m.em(0, 0, 0, () => {
        m.revolve("pt", [[r + 7e-3, 0], [r + 7e-3, 4e-3], [r + 1e-3, 7e-3], [r, 9e-3], [r - 1e-3, 0.026], [r - 5e-3, 0.028], [0, 0.028]], { seg: 52, gi: false });
        m.revolve("inoxf", [[r - 4e-3, 0.0275], [r - 7e-3, 0.0295], [0, 0.0296]], { seg: 44, gi: false });
      }, [H2, 0, 0]);
      m.caixa("pt", [2e-3, r * 0.8, 1e-3], [0, r * 0.45, 0.0295], { r: 3e-4, s: 1, gi: false });
    }, [-Math.atan(in_) * 0 - 0.18 * (y > 0.28 ? 2.2 : 1), 0, 0]);
  };
  kn(0.294, 0.0195);
  kn(0.246, 0.0215);
  for (let k = 0; k < 11; k++) {
    const a = PI2 * (0.05 + k * 0.09);
    m.em(cos(a + PI2) * 0.0335, 0.246 + sin(a + PI2) * 0.0335, fr(0, 0.246, 22e-4), () => m.caixa("tinta", [k % 2 ? 22e-4 : 4e-3, 6e-4, 4e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [-0.18, 0, a + PI2]);
  }
  for (const s of [-1, 1]) m.em(s * 0.052, 0.3, fr(0.052, 0.3, 16e-4), () => m.caixa(s < 0 ? "led" : "pt2", [0.013, 5e-3, 1e-3], [0, 0, 0], { r: 18e-4, s: 2, gi: false }), [-0.4, 0, 0]);
  escreve(m, "tinta", "Temp °C".replace("°", ""), 56e-4, [0, 0.2075, fr(0, 0.2075, 16e-4)], { alto: 2e-4 });
  m.no("gaveta", [0, 0, 0], () => {
    for (const s of [-1, 1]) m.superficie("inoxf", (u, v) => {
      const x = s * (0.016 + 0.05 * u * (1 - v * 0.55)), y = 0.189 - 0.052 * v * (1 - 0.5 * u * u);
      return [x, y, fr(x, y, 3e-3)];
    }, { nu: 18, nv: 18, gi: false, dupla: true, inv: s < 0 });
    m.em(0, 0.196, d / 2 - 4e-3, () => {
      m.em(0, -0.098, 0.034, () => m.extrude("pt", retangulo(0.05, 0.198, 0.0245), 0.014, { b: 5e-3, s: 4, cur: 22, gi: false }), [0.02, 0, 0]);
      m.em(0, -0.098, 0.0475, () => m.extrude("inoxf", retangulo(0.04, 0.186, 0.0195), 2e-3, { b: 8e-4, s: 2, cur: 22, gi: false }), [0.02, 0, 0]);
      m.caixa("pt", [0.044, 0.04, 0.05], [0, -0.026, 0.012], { r: 8e-3, s: 3, gi: false });
    });
    {
      const gi = (x) => Math.atan((fr(x - 0.012, 0.052) - fr(x + 0.012, 0.052)) / 0.024), poe = (x, f) => m.em(x, 0.052, fr(x, 0.052, 22e-4), f, [0, gi(x), 0]);
      poe(-0.078, () => marca(m, "prata", "mondial", 95e-4, [0, 0, 0], { alto: 4e-4 }));
      poe(0.066, () => escreve(m, "prata", "Grand Family", 58e-4, [0, 0, 0], { alto: 4e-4 }));
      poe(0.113, () => escreve(m, "prata", "INOX 5,5L", 5e-3, [0, 0, 0], { alto: 4e-4 }));
    }
    m.no("cesto", [0, 0, 0], () => {
      m.superficie("ces", (u, v) => {
        const [x, z] = R2(u * 2 * PI2, 0.122 * (0.94 + 0.06 * v), 0.132 * (0.94 + 0.06 * v));
        return [x, 0.03 + 0.145 * v, -z];
      }, { nu: 60, nv: 8, gi: false, ciclo: true, dupla: true });
      m.superficie("ces", (u, v) => {
        const [x, z] = R2(u * 2 * PI2, 0.116 * v, 0.126 * v);
        return [x, 0.034, z];
      }, { nu: 50, nv: 6, gi: false, ciclo: true, dupla: true });
    });
  });
  fioCabo(m, [[-0.1, 0.06, -d / 2 + 0.01], [-0.13, 0.03, -d / 2 - 0.02], [-0.15, 0.12, -d / 2 - 0.012], [-0.155, 0.3, -d / 2 - 0.01], [-0.15, 0.4, -d / 2 - 8e-3]]);
  return abreFecha(feito(m, { pt: PT, pt2: pl("#8a867c", 0.4), inoxf: GR, prata: { cor: "#dcdcda", rug: 0.45 }, tinta: { cor: "#2a2a2c", rug: 0.6 }, led: { cor: "#8a867c", rug: 0.4 }, ces: { cor: "#1c1d1f", rug: 0.5, det: "plastico", dupla: 1 }, fio: FIO }), [{ no: "gaveta", e: "pz", max: 0.21 }], { so: ["cesto"] });
}
function pressao() {
  const m = new Molde("mae_press"), R2 = 0.142;
  m.L = 0.08;
  const F = (y) => y < 0.03 ? R2 - 0.026 + 0.022 * Math.sqrt(y / 0.03) : R2 - 4e-3 + 6e-3 * (y - 0.03) / 0.18;
  m.superficie("pt", (u, v) => {
    const a = u * 2 * PI2, y = 4e-3 + 0.216 * v, r = F(y);
    return [cos(a) * r, y, -sin(a) * r];
  }, { nu: 96, nv: 24, gu: 16, gv: 5, ciclo: true });
  m.revolve("pt", [[R2 + 2e-3, 0.22], [R2 + 6e-3, 0.222], [R2 + 6e-3, 0.226], [R2, 0.228]], { seg: 90, gi: false });
  m.revolve("pt", [[R2, 0.228], [R2 + 6e-3, 0.23], [R2 + 7e-3, 0.272], [R2 + 2e-3, 0.28]], { seg: 96, gs: 16 });
  m.revolve("inoxf", [[R2 + 2e-3, 0.28], [R2 - 2e-3, 0.286], [R2 - 0.016, 0.29], [0.11, 0.292]], { seg: 90, gs: 12 });
  m.revolve("pt", [[0.112, 0.291], [0.09, 0.3], [0.045, 0.307], [0, 0.309]], { seg: 80, gs: 10 });
  abr(m, "pressao", (y) => F(y) + 22e-4, 0.182, 0.03, 1.14, { mat: "rot_br", ins: 4e-3 });
  m.superficie("pt", (u, v) => {
    const a = (u - 0.5) * 1.24;
    const r = R2 + 0.0105;
    return [sin(a) * r, 0.224 + 0.056 * v, cos(a) * r];
  }, { nu: 36, nv: 3, gi: false });
  for (const y of [0.224, 0.28]) m.superficie("pt", (u, v) => {
    const a = (u - 0.5) * 1.24, r = R2 + 2e-3 + 85e-4 * v;
    return [sin(a) * r, y, cos(a) * r];
  }, { nu: 30, nv: 1, gi: false, dupla: true });
  abr(m, "presmarca", R2 + 0.0108, 0.044, 0.23, 1.14, { mat: "rot_br", ins: 4e-3 });
  m.superficie("pt", (u, v) => {
    const a = PI2 * (0.07 + 0.86 * u), t = v * 2 * PI2, X = -cos(a) * 0.128, Y = 0.262 + sin(a) * 0.078, q2 = (x) => Math.sign(x) * abs(x) ** 0.6;
    return [X - cos(a) * 0.8 * q2(sin(t)) * 85e-4, Y + sin(a) * q2(sin(t)) * 85e-4, q2(cos(t)) * 0.02];
  }, { nu: 60, nv: 24, gu: 8, gv: 4, inv: true });
  m.em(0.055, 0.3, -0.06, () => {
    disco2(m, "pt", 0.018, 0.014);
    disco2(m, "pt2", 0.011, 0.022);
  });
  for (const s of [-1, 1]) m.em(s * (R2 + 0.016), 0.212, 0, () => m.caixa("pt", [0.044, 0.013, 0.07], [0, 0, 0], { r: 6e-3, s: 3, gi: false }));
  m.em(-0.118, 0.252, 0.104, () => {
    m.em(0, 0, 0, () => disco2(m, "inoxf", 0.011, 6e-3), [H2, 0, 0]);
  }, [0, -0.85, 0]);
  fioCabo(m, [[0.02, 0.02, -R2 + 0.01], [0.08, 8e-3, -R2 - 0.02], [0.16, 6e-3, -0.08], [0.17, 6e-3, 0.05], [0.1, 7e-3, 0.165], [0.02, 0.01, 0.185], [-0.02, 0.012, 0.18]], 42e-4);
  m.em(-0.045, 0.014, 0.176, () => {
    m.caixa("fio", [0.062, 0.024, 0.026], [0, 0, 0], { r: 8e-3, s: 3, gi: false });
  }, [0, 0.3, 0]);
  return feito(m, { rot_br: M.rot_br, pt: PT, pt2: pl("#2a2a2c", 0.4), inoxf: GR, fio: FIO });
}
function termica() {
  const m = new Molde("mae_term");
  m.L = 0.07;
  m.revolve("az", [[0, 0], [0.054, 0], [0.058, 5e-3], [0.058, 0.15], [0.055, 0.162], [0.05, 0.17]], { seg: 64, gs: 14 });
  m.revolve("pr", [[0.05, 0.17], [0.053, 0.172], [0.053, 0.186], [0.046, 0.192]], { seg: 64, gi: false });
  m.revolve("pt", [[0.046, 0.19], [0.046, 0.236], [0.043, 0.248], [0.03, 0.254], [0, 0.256]], { seg: 56, gs: 12 });
  for (let k = 0; k < 8; k++) {
    const a = k * PI2 / 4;
    m.em(sin(a) * 0.0462, 0.215, cos(a) * 0.0462, () => m.caixa("pt", [0.01, 0.04, 2e-3], [0, 0, 0], { r: 9e-4, s: 2, gi: false }), [0, a, 0]);
  }
  rotula(m, "prata", "Aladdin", 0.015, [0.0582, 0.0582, 2], 0.14, {});
  m.superficie("etq", (u, v) => {
    const a = (u - 0.5) * 1.5 + 0.1;
    const y = 0.145 + 0.024 * v + 4e-3 * ruido(u * 9, v * 4, 2);
    return [sin(a) * 0.0584, y, cos(a) * 0.0584];
  }, { nu: 30, nv: 5, gi: false });
  return feito(m, { az: pl("#161f33", 0.32), pt: PT, pr: pl("#1b1d22", 0.4), prata: { cor: "#cfcdc4", rug: 0.5 }, etq: { cor: "#b5ab94", rug: 0.9 } });
}
function poteBiscuit({ k = 1, nome = true } = {}) {
  const m = new Molde("mae_pote" + (nome ? 1 : 2));
  const r = 0.062 * k, h = 0.15 * k;
  m.L = 0.06;
  const P2 = [[0, 2e-3], [r * 0.8, 1e-3], [r * 0.96, 6e-3], [r, 0.018], [r, h * 0.72], [r * 0.86, h * 0.92], [r * 0.8, h]];
  m.revolve("vid", P2, { seg: 72, gi: false });
  m.revolve("vid", P2.map(([a, b]) => [a * 0.965, b + 2e-3]), { seg: 72, gi: false });
  m.superficie("far", (u, v) => {
    const a = u * 2 * PI2, q3 = v * r * 0.95;
    return [cos(a) * q3, 0.018 + 0.014 * v * (1 + 0.5 * sin(a + 1)) + 3e-3 * ruido(cos(a) * q3 * 60, sin(a) * q3 * 60), -sin(a) * q3];
  }, { nu: 50, nv: 12, gi: false, ciclo: true });
  m.superficie("far", (u, v) => {
    const a = u * 2 * PI2;
    return [cos(a) * r * 0.955, 4e-3 + (0.028 + 7e-3 * sin(a + 1)) * v, -sin(a) * r * 0.955];
  }, { nu: 50, nv: 3, gi: false, ciclo: true });
  const T2 = h;
  m.superficie("bis", (u, v) => {
    const a = u * 2 * PI2, q3 = v, R2 = r * (0.3 + 0.88 * q3) * (1 + 0.045 * sin(a * 18) * max(0, q3 - 0.72) / 0.28);
    const y = T2 + 0.03 * (1 - pow(q3, 3)) - (q3 > 0.72 ? 0.03 * (q3 - 0.72) / 0.28 : 0) + 12e-4 * sin(a * 60) * q3;
    return [cos(a) * R2, y, -sin(a) * R2];
  }, { nu: 200, nv: 34, gu: 12, gv: 5, ciclo: true, dupla: true, inv: true });
  m.revolve("bis", [[0, T2 + 0.031], [r * 0.31, T2 + 0.03]].reverse(), { seg: 40, gi: false });
  {
    const p = [];
    for (let i = 0; i < 200; i++) {
      const a = i / 200 * 2 * PI2;
      p.push([cos(a) * (r * 0.97 + 16e-4 * sin(a * 44)), T2 + 0.014 + 16e-4 * cos(a * 44), sin(a) * (r * 0.97 + 16e-4 * sin(a * 44))]);
    }
    m.tubo("bis2", p, 36e-4, { fechado: true, n: 300, lados: 8 });
  }
  const q2 = alea(nome ? 3 : 8);
  for (let i = 0; i < 26; i++) {
    const a = q2() * 2 * PI2, R2 = q2() * r * 0.52;
    m.em(cos(a) * R2, T2 + 0.035 + 0.012 * q2(), sin(a) * R2, () => m.esfera(["gp", "gb", "gm", "gp", "gv"][i % 5], 38e-4 + 18e-4 * q2(), { seg: 14, gi: false }), [0, 0, 0]);
  }
  m.em(r * 0.3, T2 + 0.041, 6e-3, () => m.superficie("milho", (u, v) => {
    const a = u * 2 * PI2, x = (v - 0.5) * 0.044, R2 = 92e-4 * Math.sqrt(max(0, 1 - pow(abs(v * 2 - 1), 3))) * (1 + 0.09 * sin(a * 11) * sin(v * 70));
    return [x, cos(a) * R2, sin(a) * R2];
  }, { nu: 66, nv: 50, gi: false, ciclo: true }), [0, 0.4, 0.2]);
  for (const s of [-1, 1]) m.superficie("gv", (u, v) => {
    const x = s * (4e-3 + u * 0.034), w2 = 8e-3 * sin(u * PI2);
    return [x, T2 + 0.034 + 3e-3 * sin(u * PI2), 0.016 + (v - 0.5) * 2 * w2];
  }, { nu: 20, nv: 8, gi: false, dupla: true, inv: true });
  m.em(-r * 0.92, T2 + 0.012, r * 0.45, () => {
    for (let k2 = 0; k2 < 3; k2++) m.em(0, 0, 1e-3 * k2, () => m.tubo("bis2", Array.from({ length: 14 }, (_, i) => {
      const a = i / 14 * 2 * PI2, R2 = 36e-4 + k2 * 32e-4;
      return [cos(a) * R2, sin(a) * R2, 2e-3 * (2 - k2)];
    }), 2e-3, { fechado: true, n: 30, lados: 7 }));
  }, [0, -0.9, 0]);
  if (nome) {
    const W3 = 0.104, Hh = 0.07, F = (a) => 1 - 0.05 * abs(sin(a * 9)) - 0.1 * max(0, cos(a - 0.55)) + 0.02 * sin(a * 2);
    const [ux, uy, uw, uh] = ROT.feijao;
    m.superficie("rotb", (u, v) => {
      const a = u * 2 * PI2, x = cos(a) * W3 / 2 * v * F(a), y = 0.062 + sin(a) * Hh / 2 * v * F(a), t = x / (r + 2e-3);
      return [sin(t) * (r + 3e-3 + 15e-4 * (1 - v)), y, cos(t) * (r + 3e-3 + 15e-4 * (1 - v))];
    }, { nu: 72, nv: 12, gi: false, ciclo: true, inv: true, uvp: (p) => {
      const x = Math.atan2(p[0], p[2]) * (r + 2e-3) / W3 + 0.485, y = (p[1] - 0.062) / Hh + 0.5;
      return [ux + uw * min(0.99, max(0.01, x)), uy + uh * (1 - min(0.985, max(0.015, y)))];
    } });
  }
  return feito(m, { rotb: { tex: "mae_rot", esc: [1, 1], rug: 0.75, nor: 0 }, vid: { cor: "#e4e9e4", rug: 0.05, vidro: 1, op: 0.13, dupla: 1 }, far: { cor: "#e9e2d2", rug: 0.95, det: "cimento" }, bis: { cor: "#d8a53a", rug: 0.72, det: "linho", detE: 0.02, detA: 0.7, dupla: 1 }, bis2: { cor: "#d99a2b", rug: 0.7 }, gp: pl("#17181a", 0.3), gb: pl("#ddd3bb", 0.4), gm: pl("#5a3a24", 0.4), gv: pl("#7d8a45", 0.5), milho: { cor: "#c98a3a", rug: 0.5 } });
}
function forno() {
  const m = new Molde("mae_forno"), w2 = 0.52, d = 0.385, h = 0.31;
  m.L = 0.11;
  const P2 = "pt", y0 = 0.012;
  m.caixa("ch", [w2 - 0.012, h - 0.03, d - 0.03], [0, y0 + (h - 0.012) / 2, -0.018], { r: 8e-3, s: 3, faces: "xXYz" });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * 0.21, 0, b * 0.14, () => m.cilindro("borracha", 0.014, 0.014, { gi: false }));
  for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) m.caixa("fundo_preto", [12e-4, 32e-4, 0.022], [-w2 / 2 + 56e-4, 0.09 + j * 0.05, -0.13 + i * 0.03], { r: 4e-4, s: 1, gi: false });
  m.caixa(P2, [w2, 0.026, 0.05], [0, y0 + h - 0.019, d / 2 - 0.03], { r: 9e-3, s: 4 });
  m.caixa(P2, [w2, 0.026, 0.05], [0, y0 + 0.01, d / 2 - 0.03], { r: 9e-3, s: 4 });
  for (const x of [-w2 / 2 + 0.011, w2 / 2 - 9e-3]) m.caixa(P2, [0.022, h - 0.03, 0.05], [x, y0 + h / 2 - 6e-3, d / 2 - 0.03], { r: 6e-3, s: 3 });
  const px = w2 / 2 - 0.018 - 0.062;
  m.caixa(P2, [0.128, h - 0.045, 0.03], [px, y0 + h / 2 - 6e-3, d / 2 - 0.026], { r: 4e-3, gi: false });
  rot(m, "forno", [px - 0.0605, y0 + 0.024, d / 2 - 0.0102], [0.121, 0, 0], [0, 0.252, 0], {});
  for (const [y, g] of [[0.2, 0.3], [0.137, -0.4], [0.077, 0.1]]) m.em(px - 7e-3, y0 + y, d / 2 - 0.01, () => {
    m.em(0, 0, 0, () => {
      m.revolve("pt", [[0.0235, 0], [0.023, 7e-3], [0.0205, 0.012], [0.0195, 0.016]], { seg: 48, gi: false });
      m.revolve("pratb", [[0.0195, 0.012], [0.0188, 0.027], [0.0165, 0.0295], [0.012, 0.0285], [0, 0.0285]], { seg: 48, gi: false });
    }, [H2, 0, 0]);
    m.em(0, 0, 0.0292, () => m.caixa("fundo_preto", [14e-4, 8e-3, 6e-4], [0, 0.012, 0], { r: 2e-4, s: 1, gi: false }), [0, 0, g]);
  });
  const W3 = 0.352, cx = -w2 / 2 + 0.022 + W3 / 2 + 2e-3, Hh = 0.248;
  m.no("porta", [cx, y0 + 0.024, d / 2 - 0.016], () => {
    const j = 0.03;
    m.caixa("inoxf", [W3, j, 0.014], [0, Hh - j / 2, 0], { r: 3e-3, s: 2 });
    m.caixa("inoxf", [W3, j, 0.014], [0, j / 2, 0], { r: 3e-3, s: 2 });
    for (const s of [-1, 1]) m.caixa("pt", [0.01, Hh - 2 * j + 2e-3, 0.014], [s * (W3 / 2 - 5e-3), Hh / 2, 0], { r: 2e-3, s: 2, gi: false });
    m.caixa("vj", [W3 - 0.018, Hh - 2 * j + 2e-3, 4e-3], [0, Hh / 2, 4e-3], { r: 6e-4, s: 1, gi: false });
    m.superficie("pux", (u, v) => {
      const q2 = abs(2 * u - 1), a = v * 2 * PI2;
      return [(u - 0.5) * (W3 - 0.02), Hh - 0.02 - 4e-3 * (1 - q2 * q2) + sin(a) * 0.0125 * (1 - 0.3 * q2 ** 5), 0.014 + 0.03 * (1 - q2 ** 3.2) + cos(a) * 8e-3];
    }, { nu: 50, nv: 20, gu: 6, gv: 4 });
    for (const s of [-1, 1]) m.em(s * (W3 / 2 - 0.013), Hh - 0.02, 0.012, () => m.esfera("pux", 0.0125, { seg: 18, gi: false }));
    m.em(0.02, 0.062, 64e-4, () => {
      const t = new Shape();
      t.moveTo(-0.014, -0.01);
      t.lineTo(0.014, -0.01);
      t.lineTo(0, 0.014);
      t.closePath();
      m.extrude("tq", t, 2e-4, { b: 0, gi: false });
    });
    ["CUIDADO", "SUPERFICIE", "QUENTE"].forEach((t, i) => escreve(m, "tq", t, 5e-3, [0.02, 0.044 - i * 85e-4, 64e-4], { alto: 1e-4, esp: 0.12 }));
  });
  const z0 = -d / 2 + 0.05, z1 = d / 2 - 0.032, x0 = cx - W3 / 2, yb2 = y0 + 0.03, yt2 = y0 + h - 0.04;
  m.face("dent", [x0, yb2, z0], [W3, 0, 0], [0, yt2 - yb2, 0], { gi: false });
  m.face("dent", [x0, yb2, z1], [W3, 0, 0], [0, 0, z0 - z1], { gi: false });
  m.face("dent", [x0, yt2, z0], [W3, 0, 0], [0, 0, z1 - z0], { gi: false });
  m.face("dent", [x0, yb2, z1], [0, 0, z0 - z1], [0, yt2 - yb2, 0], { gi: false });
  m.face("dent", [x0 + W3, yb2, z0], [0, 0, z1 - z0], [0, yt2 - yb2, 0], { gi: false });
  for (let i = 0; i < 13; i++) m.tubo("gra", [[x0 + 0.02 + i / 12 * (W3 - 0.04), y0 + 0.115, z0 + 0.01], [x0 + 0.02 + i / 12 * (W3 - 0.04), y0 + 0.115, z1 - 0.01]], 16e-4, { reto: true, lados: 7 });
  for (const z of [z0 + 0.01, z1 - 0.01]) m.tubo("gra", [[x0 + 6e-3, y0 + 0.115, z], [x0 + W3 - 6e-3, y0 + 0.115, z]], 24e-4, { reto: true, lados: 8 });
  for (const y of [yb2 + 0.014, yt2 - 0.014]) for (const z of [-0.08, 0.06]) m.tubo("res", [[x0 + 0.01, y, z], [x0 + W3 - 0.01, y, z]], 4e-3, { reto: true, lados: 12 });
  fioCabo(m, [[0.2, 0.06, -d / 2 + 6e-3], [0.23, 0.03, -d / 2 - 0.02], [0.27, 0.02, -d / 2 - 0.01]]);
  return abreFecha(feito(m, { rot: { ...M.rot, rug: 0.36 }, pt: { ...PT, rug: 0.34 }, ch: { cor: "#a7a69f", rug: 0.45, det: "pintura", detA: 0.3, suj: 0.2 }, inoxf: GR, pratb: { cor: "#d9d8d4", rug: 0.24, met: 1 }, pux: pl("#cfccc3", 0.32), vj: { cor: "#2a2a28", rug: 0.05, vidro: 1, op: 0.34, dupla: 1 }, tq: { cor: "#4a4a46", rug: 0.6 }, dent: { cor: "#74736d", rug: 0.45, met: 0.6, dupla: 1 }, gra: metal("#b9b9b6", 0.3), res: { cor: "#4a4642", rug: 0.5 }, fio: FIO }), [{ no: "porta", e: "x", max: 1.45 }]);
}
function renda() {
  const m = new Molde("mae_renda"), w2 = 0.4, d = 0.4;
  m.superficie("ren", (u, v) => {
    const x = (u - 0.5) * w2, z = (v - 0.5) * d, e = min(u, 1 - u, v, 1 - v);
    const q2 = max(0, z - 0.175);
    return [x + 4e-3 * sin(v * 30), 24e-4 + 14e-4 * abs(ruido(x * 18, z * 18, 2)) - (q2 > 0 ? q2 * 0.75 : 0), z - (q2 > 0 ? q2 * 0.75 : 0)];
  }, { nu: 90, nv: 90, gu: 6, gv: 6, dupla: true, inv: true, esc: [w2, d], furo: (u, v) => {
    const e = min(u, 1 - u, v, 1 - v) * w2;
    if (e > 0.045 || e < 4e-3) return false;
    const t = (abs(u - 0.5) > abs(v - 0.5) ? v : u) * w2 / 0.012;
    return (t - Math.floor(t) - 0.5) ** 2 + ((e - 0.024) / 0.016) ** 2 * 0.25 < 0.09 && (Math.floor(t) + Math.floor(e / 0.013)) % 2 === 0;
  } });
  for (let i = 0; i < 34; i++) for (const s of [0, 1]) {
    const t = (i + 0.5) / 34 - 0.5;
    m.em(s ? t * w2 : -w2 / 2 - 4e-3, 24e-4, s ? -d / 2 - 4e-3 : t * d, () => disco2(m, "ren", 62e-4, 1e-3, { seg: 14 }));
  }
  return feito(m, { ren: { cor: "#e3ddcc", rug: 0.98, det: "linho", detA: 0.9, detE: 0.03, pelo: 0.4, dupla: 1 } });
}
function grill() {
  const m = new Molde("mae_grill"), w2 = 0.245, d = 0.225;
  m.L = 0.07;
  m.caixa("pt", [w2, 0.034, d], [0, 0.026, 0], { r: 0.012, s: 4 });
  for (let i = 0; i < 13; i++) m.caixa("pt2", [6e-3, 6e-3, d - 0.05], [-w2 / 2 + 0.03 + i * (w2 - 0.06) / 12, 0.045, 0], { r: 25e-4, s: 2, gi: false });
  m.em(0, 0.05, -d / 2 + 0.012, () => {
    m.caixa("pt", [w2, 0.03, d], [0, 0.014, d / 2 - 0.012], { r: 0.012, s: 4 });
    for (let i = 0; i < 15; i++) m.caixa("pt2", [5e-3, 5e-3, d - 0.06], [-w2 / 2 + 0.03 + i * (w2 - 0.06) / 14, 0.03, d / 2 - 0.012], { r: 2e-3, s: 2, gi: false });
    m.tubo("inoxf", [[-w2 / 2 + 0.012, 0.016, d - 0.03], [-w2 / 2 + 0.018, 0.022, d + 0.012], [0, 0.024, d + 0.022], [w2 / 2 - 0.018, 0.022, d + 0.012], [w2 / 2 - 0.012, 0.016, d - 0.03]], 7e-3, { n: 50, lados: 16 });
  }, [-0.05, 0, 0]);
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * 0.1, 0, b * 0.085, () => m.cilindro("borracha", 0.01, 0.01, { gi: false }));
  fioCabo(m, [[0.09, 0.03, -d / 2], [0.13, 0.02, -d / 2 - 0.02], [0.165, 0.01, -0.05], [0.15, 6e-3, 0.06], [0.1, 6e-3, 0.135], [0.09, -0.02, 0.17], [0.085, -0.09, 0.178], [0.085, -0.12, 0.176]], 36e-4);
  m.em(0.085, -0.135, 0.176, () => m.revolve("fio", [[7e-3, 0], [0.012, 4e-3], [0.012, 0.026], [7e-3, 0.04], [5e-3, 0.044]], { seg: 20, gi: false }));
  return feito(m, { pt: { ...PT, rug: 0.42 }, pt2: pl("#1d1d1f", 0.5), inoxf: GR, fio: FIO });
}
function arrozeira() {
  const m = new Molde("mae_arroz"), R2 = 0.132;
  m.L = 0.08;
  m.em(0, 0, 0, () => {
    m.revolve("pt", [[0, 0], [0.104, 0], [0.11, 4e-3], [R2 - 4e-3, 0.03], [R2 + 3e-3, 0.04], [R2 + 3e-3, 0.046]], { seg: 88, gs: 16 });
    m.superficie("inoxf", (u, v) => {
      const a = u * 2 * PI2, y = 0.045 + 0.14 * v, r = R2 + 1e-3 * sin(v * PI2);
      return [cos(a) * r, y, -sin(a) * r];
    }, { nu: 96, nv: 8, gu: 16, gv: 4, ciclo: true, esc: [0.83, 0.14] });
    m.revolve("pt", [[R2, 0.185], [R2 + 5e-3, 0.188], [R2 + 5e-3, 0.205], [R2 - 4e-3, 0.222], [R2 - 0.03, 0.238], [0.06, 0.248], [0, 0.251]], { seg: 90, gs: 14 });
    m.superficie("pt", (u, v) => {
      const a = (u - 0.5) * 0.9, b = v * PI2;
      return [sin(a) * (0.095 + 6e-3 * cos(b)), 0.236 + 0.012 * sin(b), cos(a) * (0.1 + 0.02 * cos(b)) - 0.03];
    }, { nu: 20, nv: 10, gi: false });
    abr(m, "genius", R2 + 34e-4, 0.112, 0.056, 0.66, { mat: "rot_br", ins: 4e-3 });
    for (const s of [-0.33, 0.33]) m.superficie("inoxf", (u, v) => {
      const r = R2 - 2e-3 + 56e-4 * u;
      return [sin(s) * r, 0.056 + 0.112 * v, cos(s) * r];
    }, { nu: 1, nv: 4, gi: false, dupla: true });
    for (const s of [-1, 1]) m.em(s * (R2 + 0.01), 0.158, 0, () => {
      m.caixa("pt", [0.026, 0.04, 0.058], [0, 0, 0], { r: 8e-3, s: 3, gi: false });
      m.caixa("inoxf", [12e-4, 0.026, 0.04], [s * 0.0134, 0, 0], { r: 4e-4, s: 1, gi: false });
    });
  }, 0, [0.92, 0.92, 0.92]);
  return feito(m, { rot_br: M.rot_br, pt: PT, inoxf: GR });
}
function caixas() {
  const m = new Molde("mae_caixas");
  m.L = 0.1;
  let y = 0;
  [[0.36, 0.27, 0.105, "tv"], [0.38, 0.28, 0.12, "tv"], [0.36, 0.27, 0.15, "tb"]].forEach(([w2, d, h, t], i) => {
    m.em(i === 1 ? 6e-3 : -4e-3 * i, y, 4e-3 * i, () => {
      m.superficie("cx", (u, v) => {
        const q2 = sq(u * 2 * PI2, 9), k = 0.9 + 0.1 * v;
        return [q2[0] * w2 / 2 * k * 0.97, h * v, -q2[1] * d / 2 * k * 0.97];
      }, { nu: 80, nv: 4, gu: 12, gv: 2, ciclo: true, dupla: true });
      m.superficie("cx", (u, v) => {
        const q2 = sq(u * 2 * PI2, 9);
        return [q2[0] * w2 / 2 * 0.87 * v, 2e-3, q2[1] * d / 2 * 0.87 * v];
      }, { nu: 60, nv: 3, gi: false, ciclo: true });
      m.caixa(t, [w2, 0.014, d], [0, h + 4e-3, 0], { r: 6e-3, s: 4 });
      m.caixa(t, [w2 - 0.05, 6e-3, d - 0.05], [0, h + 0.012, 0], { r: 3e-3, s: 2, gi: false });
      for (const s of [-1, 1]) m.caixa(t, [0.018, 0.034, 0.07], [s * (w2 / 2 - 2e-3), h - 6e-3, 0], { r: 6e-3, s: 3, gi: false });
      m.em(w2 * 0.16, h * 0.5, d / 2 * 0.925, () => {
        m.caixa("etq", [0.085, 0.048, 6e-4], [0, 0, 0], { r: 2e-4, s: 1, gi: false });
        m.caixa("etqv", [0.085, 0.013, 8e-4], [0, 0.0175, 0], { r: 2e-4, s: 1, gi: false });
        m.caixa("etqr", [0.03, 0.018, 8e-4], [0.02, -0.01, 0], { r: 2e-4, s: 1, gi: false });
      });
      const r = alea(i + 3);
      for (let k = 0; k < 7; k++) m.em((r() - 0.5) * (w2 - 0.14), 0.012 + 0.028 * r(), (r() - 0.5) * (d - 0.12), () => m.caixa(["rb", "rc", "rd", "rc"][k % 4], [0.07 + 0.05 * r(), 0.03 + 0.03 * r(), 0.06 + 0.05 * r()], [0, 0.018, 0], { r: 0.01, s: 3, gi: false }), [0, r() * 3, 0]);
    });
    y += h + 0.017;
  });
  m.sombra([0.6, 0.62, 0.6], [0.3, 0.3, 0.2], [0, 0.2, 0]);
  return feito(m, { cx: { cor: "#dfe6e2", rug: 0.22, vidro: 1, op: 0.4, dupla: 1 }, tv: pl("#4f9a3c", 0.38), tb: pl("#dcdcd6", 0.4), etq: { cor: "#e7e6e0", rug: 0.6 }, etqv: { cor: "#2f8a4a", rug: 0.6 }, etqr: { cor: "#c65a26", rug: 0.6 }, rb: { cor: "#d8d4ca", rug: 0.9 }, rc: { cor: "#bfc2bf", rug: 0.8 }, rd: { cor: "#b98f74", rug: 0.8 } });
}
function loucas() {
  const m = new Molde("mae_loucas");
  const Y = [0.018, 0.312, 0.598];
  const taca = (x, y, z, k = 1) => m.em(x, y, z, () => {
    m.revolve("vid", [[0.03 * k, 0], [0.029 * k, 2e-3], [4e-3, 6e-3], [35e-4, 0.06 * k], [0.018 * k, 0.07 * k], [0.032 * k, 0.095 * k], [0.031 * k, 0.145 * k]], { seg: 36, gi: false });
  }), copo = (x, y, z, r, h, c = "vid") => m.em(x, y, z, () => {
    m.revolve(c, [[0, 1e-3], [r * 0.84, 1e-3], [r, h]], { seg: 32, gi: false });
    m.revolve(c, [[0, 6e-3], [r * 0.78, 6e-3], [r * 0.95, h]], { seg: 32, gi: false });
  }), prato = (x, y, z, r, c) => m.em(x, y, z, () => m.revolve(c, [[0, 4e-3], [r * 0.55, 4e-3], [r * 0.7, 8e-3], [r, 0.018], [r, 0.0205], [r * 0.68, 0.012], [0, 8e-3]], { seg: 52, gi: false }));
  for (let i = 0; i < 4; i++) copo(0.6 + 0.055 * (i % 2) + 0.1 * (i > 1), Y[0], 0.1 + 0.09 * (i % 2), 0.028, 0.11, i < 2 ? "amb" : "vid");
  taca(0.86, Y[0], 0.18);
  taca(0.9, Y[0], 0.1);
  copo(0.82, Y[0], 0.09, 0.034, 0.14);
  m.em(0.62, Y[1], 0.17, () => {
    m.cilindro("verm", 0.037, 0.215, { seg: 40, gi: false });
    m.cilindro("branco_liso", 0.0385, 0.014, { y: 0.212, seg: 40, gi: false });
    m.superficie("creme_e", (u, v) => {
      const a = (u - 0.5) * 1.6;
      return [sin(a) * 0.0374, 0.07 + 0.075 * v * (0.6 + 0.4 * sin(u * PI2)), cos(a) * 0.0374];
    }, { nu: 16, nv: 3, gi: false });
  });
  taca(0.73, Y[1], 0.16, 1.15);
  m.em(0.86, Y[1], 0.15, () => {
    m.revolve("vid", [[0.055, 0], [0.058, 0.012], [0.058, 0.12], [0.046, 0.15], [0.02, 0.165], [8e-3, 0.185], [0, 0.187]], { seg: 44, gi: false });
    disco2(m, "inox", 0.06, 0.01);
  });
  m.em(0.44, Y[1], 0.15, () => {
    m.cilindro("branco_liso", 0.045, 0.15, { seg: 40, gi: false });
    m.cilindro("preto_liso", 0.046, 0.02, { y: 0.148, seg: 40, gi: false });
    for (const [y, h] of [[0.09, 0.034], [0.05, 0.014]]) m.superficie("preto_liso", (u, v) => {
      const a = (u - 0.5) * 1.7;
      return [sin(a) * 0.0453, y + h * v, cos(a) * 0.0453];
    }, { nu: 16, nv: 1, gi: false });
  });
  copo(0.43, Y[0], 0.13, 0.036, 0.1, "gre");
  for (let i = 0; i < 4; i++) prato(1.2, Y[0] + i * 7e-3, 0.16, 0.108 - 4e-3 * i, i % 2 ? "gre" : "pra");
  m.em(1.2, Y[0] + 0.036, 0.16, () => m.superficie("amb", (u, v) => {
    const a = u * 2 * PI2, r = 0.03 + 0.055 * sin(v * H2);
    return [cos(a) * r, 0.055 * (1 - cos(v * H2)) + 2e-3, -sin(a) * r];
  }, { nu: 52, nv: 14, gi: false, ciclo: true, dupla: true }));
  m.em(1.33, Y[0] + 0.1, 0.035, () => m.revolve("ama", [[0, 0], [0.095, 2e-3], [0.1, 8e-3], [0, 6e-3]], { seg: 52, gi: false }), [H2 - 0.16, 0, 0]);
  m.em(1.13, Y[1], 0.17, () => {
    m.caixa("branco_liso", [0.16, 0.055, 0.075], [0, 0.0275, 0], { r: 7e-3, s: 3, gi: false });
    m.caixa("preto_liso", [0.06, 0.03, 2e-3], [-0.03, 0.03, 0.038], { r: 3e-3, gi: false });
    for (let k = 0; k < 4; k++) m.em(0.022 + k * 0.014, 0.03, 0.038, () => disco2(m, "cinza_med", 45e-4, 3e-3), [H2, 0, 0]);
  });
  m.em(1.31, Y[1], 0.15, () => {
    m.revolve("preto_brilho", [[0, 0], [0.03, 0], [0.034, 6e-3], [0.03, 0.03], [0.044, 0.13], [0.043, 0.132], [0.028, 0.034], [0, 0.03]], { seg: 40, gi: false });
  });
  copo(1.4, Y[1], 0.1, 0.03, 0.12);
  for (let i = 0; i < 4; i++) copo(0.58 + 0.075 * i, Y[2], 0.12 + 0.05 * (i % 2), 0.034, 0.13);
  prato(1.22, Y[2], 0.15, 0.115, "pra");
  prato(1.22, Y[2] + 8e-3, 0.15, 0.112, "pra");
  m.em(1.22, Y[2] + 0.02, 0.15, () => m.revolve("vid", [[0, 2e-3], [0.05, 2e-3], [0.085, 0.05], [0.083, 0.05], [0.048, 8e-3], [0, 8e-3]], { seg: 48, gi: false }));
  m.sombra([0.4, 0.38, 0.34], [0.9, 0.4, 0.1], [0.95, 0.35, 0.15]);
  return feito(m, { vid: { cor: "#e3eae8", rug: 0.04, vidro: 1, op: 0.13, dupla: 1 }, gre: { cor: "#cfe0da", rug: 0.05, vidro: 1, op: 0.22, dupla: 1 }, amb: { cor: "#a8560f", rug: 0.05, vidro: 1, op: 0.62, dupla: 1 }, pra: { cor: "#e6e4de", rug: 0.14, det: "polido", f0: 0.05, dupla: 1 }, ama: pl("#dba51f", 0.35, { dupla: 1 }), verm: pl("#b0171c", 0.3), creme_e: { cor: "#ead9ac", rug: 0.4 } });
}
function papelRolo() {
  const m = new Molde("mae_papel");
  m.L = 0.06;
  m.em(0, 0.056, 0, () => {
    m.revolve("papel", [[0.02, -0.115], [0.055, -0.114], [0.056, -0.11], [0.056, 0.11], [0.055, 0.114], [0.02, 0.115]], { seg: 64, gs: 14 });
    m.revolve("tubo", [[0.02, 0.114], [0.02, -0.114]], { seg: 36, gi: false });
  }, [0, 0, H2]);
  m.superficie("papel", (u, v) => [(u - 0.5) * 0.215, 0.112 - 4e-3 * v + 0.01 * sin(v * 2.2), -4e-3 - 0.055 * v], { nu: 16, nv: 10, gi: false, dupla: true });
  return feito(m, { papel: { cor: "#e4e4e0", rug: 0.95, det: "linho", detE: 0.01, detA: 0.5, dupla: 1 }, tubo: { cor: "#a98558", rug: 0.9, dupla: 1 } });
}
function garrafaCroche() {
  const m = new Molde("mae_croche");
  m.L = 0.06;
  const F = (y) => y < 0.115 ? 0.05 : 0.05 - 0.033 * Math.min(1, (y - 0.115) / 0.1) ** 0.7;
  m.superficie("cr2", (u, v) => {
    const a = u * 2 * PI2, y = 2e-3 + 0.118 * v, r = F(y) * (1 + 0.04 * abs(sin(a * 7 + v * 8)) * abs(sin(v * 20)));
    return [cos(a) * r, y, -sin(a) * r];
  }, { nu: 130, nv: 60, gu: 10, gv: 4, ciclo: true });
  m.superficie("cr1", (u, v) => {
    const a = u * 2 * PI2, y = 0.118 + 0.135 * v, r = F(y) * (1 + 0.05 * sin(a * 16) * sin(v * 60) + 0.03) + 15e-4;
    return [cos(a) * r, y, -sin(a) * r];
  }, { nu: 130, nv: 60, gu: 10, gv: 4, ciclo: true });
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * 2 * PI2;
    m.em(cos(a) * 0.05, 0.12, sin(a) * 0.05, () => m.esfera("cr1", 85e-4, { seg: 12, gi: false }), 0, [1, 0.7, 1]);
  }
  m.revolve("pr", [[0.0165, 0.252], [0.0175, 0.255], [0.0175, 0.278], [0.015, 0.282], [0, 0.283]], { seg: 36, gi: false });
  m.tubo("cr1", [[0.018, 0.246, 0.01], [0.04, 0.22, 0.028], [0.06, 0.12, 0.03], [0.068, 0.02, 0.034], [0.08, 3e-3, 0.05]], 28e-4, { n: 40, lados: 8 });
  return feito(m, { cr1: { cor: "#ded6c6", rug: 0.95, det: "linho", detA: 0.9, pelo: 0.3 }, cr2: { cor: "#c98a35", rug: 0.95, det: "linho", detA: 0.9, pelo: 0.3 }, pr: metal("#c4c4c2", 0.3) });
}
function calha() {
  const m = new Molde("mae_calha"), w2 = 0.72;
  m.superficie("al", (u, v) => {
    const a = v * H2 * 1.15;
    return [(u - 0.5) * w2, 6e-3 + 0.075 * (1 - cos(a)) * 1, 4e-3 + 0.052 * sin(a)];
  }, { nu: 20, nv: 18, gu: 6, gv: 2, dupla: true, esc: [w2, 0.1] });
  m.caixa("al", [w2, 0.012, 2e-3], [0, 0.088, 0.052], { r: 6e-4, s: 1, gi: false });
  for (const s of [-1, 1]) {
    m.superficie("al", (u, v) => {
      const a = u * H2 * 1.15;
      return [s * w2 / 2, 6e-3 + 0.075 * (1 - cos(a)) * v, 4e-3 + 0.052 * sin(a) * v];
    }, { nu: 12, nv: 3, gi: false, dupla: true });
    m.em(s * (w2 / 2 - 0.03), 0.01, 6e-3, () => disco2(m, "inox", 4e-3, 2e-3), [H2, 0, 0]);
  }
  return feito(m, { al: metal("#a9a596", 0.42, { dupla: 1, suj: 0.4 }) });
}
function gas() {
  const m = new Molde("mae_gas"), R2 = 0.18;
  m.revolve("bot", [[0.12, 0], [0.128, 2e-3], [0.13, 0.03], [0.16, 0.06], [0.174, 0.095], [R2, 0.135], [R2, 0.215], [R2 + 3e-3, 0.219], [R2 + 3e-3, 0.227], [R2, 0.231], [R2 - 2e-3, 0.285], [0.166, 0.34], [0.14, 0.376], [0.1, 0.398], [0.045, 0.408], [0, 0.409]], { seg: 88, gs: 16, L: 0.08 });
  m.superficie("bot", (u, v) => {
    const t = u * 2 * PI2;
    return [cos(t) * 0.108, 0.384 + 0.088 * v, -sin(t) * 0.108];
  }, { nu: 120, nv: 10, gu: 16, gv: 2, ciclo: true, dupla: true, furo: (u, v) => {
    const q2 = u * 3 % 1;
    return v > 0.18 && v < 0.78 && q2 > 0.16 && q2 < 0.62;
  } });
  m.tubo("bot", Array.from({ length: 28 }, (_, i) => {
    const t = i / 28 * 2 * PI2;
    return [cos(t) * 0.108, 0.472, sin(t) * 0.108];
  }), 62e-4, { fechado: true, n: 120, lados: 14 });
  m.em(0, 0.406, 0, () => {
    m.cilindro("latao_env", 0.016, 0.034, { gi: false });
    m.em(0, 0.05, 0, () => m.revolve("reg", [[0, 0], [0.03, 1e-3], [0.034, 5e-3], [0.034, 0.013], [0.014, 0.021], [0, 0.029]], { seg: 40, gi: false }));
  });
  m.tubo("mang", [[0, 0.462, 0.02], [-0.03, 0.56, 0.02], [-0.1, 0.66, -0.05], [-0.2, 0.7, -0.13], [-0.34, 0.66, -0.17]], 7e-3, { n: 90, lados: 16 });
  return feito(m, { bot: { cor: "#7c7a72", rug: 0.6, det: "cimento", detE: 0.05, detA: 0.4, f0: 0.06 }, reg: metal("#8b8d90", 0.4), mang: { cor: "#d0b155", rug: 0.4 } });
}
function pratosAlto() {
  const m = new Molde("mae_pratos");
  for (let i = 0; i < 4; i++) m.em(-0.17 + 2e-3 * i, i * 9e-3, 0, () => m.revolve("pra", [[0, 4e-3], [0.055, 4e-3], [0.075, 8e-3], [0.108, 0.018], [0.108, 0.0205], [0.072, 0.012], [0, 8e-3]], { seg: 56, gs: 10, gi: i === 3 }));
  const a0 = 0.02, a1 = 0.33;
  for (const y of [4e-3, 0.085]) m.tubo("ar", [[a0, y, -0.1], [a1, y, -0.1], [a1, y, 0.1], [a0, y, 0.1]], 32e-4, { reto: true, fechado: true, lados: 10 });
  for (let i = 0; i <= 9; i++) {
    const x = a0 + (a1 - a0) * i / 9;
    m.tubo("ar", [[x, 0.085, -0.1], [x, 4e-3, -0.1], [x, 4e-3, 0.1], [x, 0.085, 0.1]], 18e-4, { reto: true, lados: 7 });
  }
  return feito(m, { pra: { cor: "#e6e4de", rug: 0.14, f0: 0.05, dupla: 1 }, ar: { cor: "#c9c7bf", rug: 0.35, met: 0.6 } });
}
function canecaPano() {
  const m = new Molde("mae_caneca");
  for (let k = 0; k < 3; k++) m.em(8e-3 * k - 0.01, 16e-4 + 42e-4 * k, -6e-3 * k, () => m.superficie("pn", (u, v) => {
    const x = (u - 0.5) * (0.185 - 0.012 * k), z = (v - 0.5) * (0.15 - 0.01 * k);
    return [x, 16e-4 + 22e-4 * abs(ruido(x * 26 + k, z * 26, k)) + 3e-3 * pow(abs(u * 2 - 1), 6), z];
  }, { nu: 40, nv: 34, gu: 4, gv: 3, dupla: true, inv: true, esc: [0.185, 0.15] }), [0, 0.1 * k - 0.12, 0]);
  m.em(0.012, 0.014, 0, () => {
    m.revolve("ix", [[0, 0], [0.034, 0], [0.037, 3e-3], [0.038, 0.066], [0.0395, 0.068], [0.037, 0.068], [0.0355, 6e-3], [0, 5e-3]], { seg: 60, gs: 12 });
    m.tubo("ix", [[0.037, 0.058, 0], [0.058, 0.056, 0], [0.063, 0.036, 0], [0.054, 0.016, 0], [0.037, 0.012, 0]], 36e-4, { n: 40, lados: 12 });
  });
  return feito(m, { pn: { cor: "#c9c3b3", rug: 0.96, det: "linho", detA: 0.9, pelo: 0.3, dupla: 1 }, ix: metal("#b5b4b0", 0.26) });
}
function isqueiroAzul() {
  const m = new Molde("mae_isq");
  m.em(0, 62e-4, 0, () => {
    m.superficie("azt", (u, v) => {
      const a = u * 2 * PI2;
      return [-0.032 + 0.056 * v, sin(a) * 61e-4, cos(a) * 0.0118];
    }, { nu: 40, nv: 6, gi: false, ciclo: true, inv: true });
    m.superficie("azt", (u, v) => {
      const a = u * 2 * PI2;
      return [-0.032 - 16e-4 * sin(v * H2), sin(a) * 61e-4 * (1 - v), cos(a) * 0.0118 * (1 - v)];
    }, { nu: 40, nv: 4, gi: false, ciclo: true, dupla: true });
    m.caixa("inox", [0.014, 0.0118, 0.0215], [0.032, 0, 0], { r: 22e-4, s: 3, gi: false });
    m.caixa("azc", [0.01, 5e-3, 0.014], [0.042, 4e-3, 0], { r: 2e-3, s: 2, gi: false });
  });
  return feito(m, { azt: { cor: "#1779b8", rug: 0.1, f0: 0.05, vidro: 1, op: 0.85 }, azc: pl("#1779b8", 0.3) });
}
function afiador() {
  const m = new Molde("mae_afia");
  m.caixa("md", [0.105, 0.022, 0.055], [0, 0.011, 0], { r: 3e-3, s: 2 });
  m.caixa("md", [0.052, 0.03, 0.05], [0.022, 0.037, 0], { r: 3e-3, s: 2 });
  m.caixa("fundo_preto", [0.02, 0.016, 0.051], [0.022, 0.04, 1e-3], { r: 1e-3, gi: false });
  m.em(-0.03, 0.026, 0, () => m.caixa("md2", [0.05, 7e-3, 0.04], [0, 0, 0], { r: 2e-3, gi: false }), [0, 0.2, 0.12]);
  return feito(m, { md: { tex: "dono_ambar", cor: "#6e4a34", esc: [0.2, 0.2], rug: 1.1, det: "madeira" }, md2: { tex: "dono_ambar", cor: "#54382a", esc: [0.2, 0.2], rug: 1.1 } });
}
function galinha() {
  const m = new Molde("mae_galinha");
  m.L = 0.05;
  m.superficie("lo", (u, v) => {
    const a = u * 2 * PI2, y = 0.158 * v, q2 = v < 0.55 ? Math.sqrt(max(0, 1 - ((v - 0.4) / 0.46) ** 2)) : Math.sqrt(max(0, 1 - ((v - 0.4) / 0.46) ** 2)) + 0.05 * (v - 0.55);
    const r = max(1e-4, 0.066 * (v < 0.02 ? 0.55 + v * 22 : q2) * (v > 0.86 ? 0 + Math.sqrt(max(0, (1 - v) / 0.14)) : 1));
    return [cos(a) * r * 1.02, y, -sin(a) * r];
  }, { nu: 80, nv: 50, gu: 10, gv: 6, ciclo: true });
  m.em(0.02, 0.112, 0.052, () => m.em(0, 0, 0, () => disco2(m, "fundo_preto", 0.0125, 15e-4), [H2 - 0.45, 0.35, 0]));
  for (const s of [-1, 1]) m.em(s * 0.028, 2e-3, 0.044, () => m.esfera("lar", 0.011, { seg: 16, gi: false }), 0, [1.2, 0.5, 1.4]);
  m.superficie("cou", (u, v) => {
    const a = u * 2 * PI2, q2 = v, r = 0.018 + 0.052 * q2, y = 0.17 - 0.03 * q2 * q2 + 0.01 * sin(a * 2 + 0.6) * q2 + (q2 > 0.55 ? -0.012 * (q2 - 0.55) + 7e-3 * cos(a) * q2 : 0) + 4e-3 * ruido(cos(a) * q2 * 4, sin(a) * q2 * 4, 3);
    return [cos(a) * r * 1.12 + 0.01, y, -sin(a) * r + 4e-3];
  }, { nu: 70, nv: 26, gu: 6, gv: 3, ciclo: true, dupla: true, inv: true });
  m.superficie("cou", (u, v) => {
    const a = u * 2 * PI2, r = 0.04 * cos(v * H2);
    return [cos(a) * r * 1.05 + 6e-3, 0.16 + 0.032 * sin(v * H2) - 8e-3 * Math.exp(-((cos(a) * r / 0.01) ** 2)), -sin(a) * r];
  }, { nu: 50, nv: 16, gi: false, ciclo: true });
  return feito(m, { lo: { cor: "#e9e7e1", rug: 0.1, det: "polido", f0: 0.05 }, lar: pl("#c98a3a", 0.4), cou: { cor: "#6b4a2f", rug: 0.85, det: "couro", detA: 0.8, dupla: 1 } });
}
var garrafa = (id, { liq = "agua_g", nivel = 0.62, tampa = "q_verm" } = {}) => {
  const m = new Molde(id);
  PROD.coca.f({ revolve: (...a) => m.revolve(...a), superficie: (...a) => m.superficie(...a), em: (...a) => m.em(...a), cilindro: (...a) => m.cilindro(...a) });
  if (nivel) m.revolve(liq, [[0, 6e-3], [0.044, 6e-3], [0.05, 0.03], [0.05, 0.075], [0.047, 0.11], [0.0495, 0.144], [0.0495, 0.335 * nivel], [0, 0.335 * nivel]], { seg: 40, gi: false });
  m.sombra([0.5, 0.5, 0.5], [0.08, 0.3, 0.08], [0, 0.16, 0]);
  return feito(m, { ...MPROD, q_cola: { cor: "#e9f0f1", rug: 0.05, vidro: 1, op: 0.13, dupla: 1 }, agua_g: { cor: "#e6eef1", rug: 0.35, vidro: 1, op: 0.5 }, q_verm: pl(tampa === "q_verm" ? "#b3121c" : tampa, 0.3) });
};
var coca = () => garrafa("mae_coca");
var cocaVazia = () => garrafa("mae_coca2", { nivel: 0, tampa: "#5aa9d6" });
function jarra() {
  const m = new Molde("mae_jarra");
  const P2 = [[0, 2e-3], [0.045, 1e-3], [0.052, 6e-3], [0.056, 0.03], [0.066, 0.09], [0.068, 0.12], [0.06, 0.158], [0.046, 0.186], [0.044, 0.2], [0.05, 0.214]];
  m.revolve("vid", P2, { seg: 72, gi: false });
  m.revolve("vid", P2.map(([a, b]) => [a * 0.965, b * 0.99 + 3e-3]), { seg: 72, gi: false });
  m.revolve("lei", [[0, 6e-3], [0.044, 6e-3], [0.052, 0.012], [0.0545, 0.03], [0, 0.03]], { seg: 50, gi: false });
  m.tubo("vid2", [[0.044, 0.196, 0], [0.08, 0.196, 0], [0.104, 0.17, 0], [0.102, 0.11, 0], [0.082, 0.062, 0], [0.058, 0.05, 0]], 75e-4, { n: 60, lados: 16 });
  m.superficie("etq", (u, v) => {
    const a = (u - 0.5) * 1.25, q2 = (1 - abs(u * 2 - 1) ** 2.4) ** 0.5, y = 0.092 + (v - 0.5) * 0.074 * q2, r = 0.0668;
    return [sin(a) * r, y, cos(a) * r];
  }, { nu: 30, nv: 10, gi: false, dupla: true });
  rotula(m, "etv", "Jarra Luna", 95e-4, [0.0672, 0.0672, 2], 0.104, {});
  for (const [x, y] of [[-0.022, 0.078], [0.026, 0.112], [0.02, 0.07]]) m.em(x, y, 0.064, () => disco2(m, "etv", 52e-4, 4e-4), [H2, 0, 0]);
  m.sombra([0.6, 0.6, 0.55], [0.09, 0.16, 0.09], [0, 0.1, 0]);
  return feito(m, { vid: { cor: "#e6ece8", rug: 0.04, vidro: 1, op: 0.13, dupla: 1 }, vid2: { cor: "#e6ece8", rug: 0.05, vidro: 1, op: 0.28, dupla: 1 }, lei: { cor: "#e6e2cc", rug: 0.4 }, etq: { cor: "#d8dcb4", rug: 0.5, dupla: 1 }, etv: { cor: "#4d7a35", rug: 0.5 } });
}
function margarina() {
  const m = new Molde("mae_marg");
  m.superficie("am", (u, v) => {
    const q2 = sq(u * 2 * PI2, 4);
    const k = 0.82 + 0.18 * v;
    return [q2[0] * 0.055 * k, 0.062 * v, -q2[1] * 0.044 * k];
  }, { nu: 60, nv: 6, gu: 8, gv: 2, ciclo: true, dupla: true });
  m.superficie("am", (u, v) => {
    const q2 = sq(u * 2 * PI2, 4);
    return [q2[0] * 0.045 * v, 3e-3, q2[1] * 0.036 * v];
  }, { nu: 40, nv: 2, gi: false, ciclo: true });
  m.superficie("vm", (u, v) => {
    const a = -PI2 / 2 + (u - 0.5) * 1.5, q2 = sq(a, 4), y = 0.018 + 0.03 * v, k = 0.82 + 0.18 * y / 0.062;
    return [q2[0] * 0.0554 * k, y, -q2[1] * 0.0444 * k];
  }, { nu: 24, nv: 2, gi: false });
  m.em(0, 0.062, 0.046, () => 0);
  m.em(4e-3, 0.05, 0, () => {
    m.caixa("esp", [0.1, 0.06, 0.024], [0, 0.034, 0], { r: 4e-3, s: 3, L: 0.04, disp: (x, y, z) => 12e-4 * ruido(x * 160, y * 160, z * 160) });
    m.caixa("fib", [0.1, 0.06, 8e-3], [0, 0.034, -0.015], { r: 25e-4, s: 2, gi: false });
  }, [-0.24, 0.1, 0.14]);
  return feito(m, { am: pl("#e4b816", 0.3, { dupla: 1 }), vm: { cor: "#a31a1a", rug: 0.35 }, esp: { cor: "#e0c21d", rug: 0.95, det: "cimento", detE: 0.03, detA: 0.9 }, fib: { cor: "#c9b01c", rug: 1, det: "pelo" } });
}
function garrafaCoco() {
  const m = new Molde("mae_coco");
  PROD.crystal.f({ revolve: (...a) => m.revolve(...a), superficie: () => 0, em: (...a) => m.em(...a), cilindro: (...a) => m.cilindro(...a) });
  for (const [y, h, c] of [[0.165, 0.056, "et1"], [0.196, 0.016, "et2"]]) m.superficie(c, (u, v) => {
    const a = u * 2 * PI2, r = 0.0432 + (c === "et2" ? 3e-4 : 0);
    return [sin(a) * r, y + h * v, cos(a) * r];
  }, { nu: 48, nv: 1, gi: false, ciclo: true });
  rotula(m, "branco_liso", "coco", 0.019, [0.0438, 0.0438, 2], 0.178, {});
  rotula(m, "branco_liso", "ÁGUA DE COCO", 46e-4, [0.0438, 0.0438, 2], 0.2035, {});
  m.sombra([0.6, 0.6, 0.6], [0.07, 0.25, 0.07], [0, 0.14, 0]);
  return feito(m, { ...MPROD, et1: { cor: "#2a5fae", rug: 0.35 }, et2: { cor: "#15305e", rug: 0.35 } });
}
function vidroTampa() {
  const m = new Molde("mae_vt");
  const P2 = [[0, 2e-3], [0.026, 1e-3], [0.031, 6e-3], [0.032, 0.09], [0.028, 0.112], [0.022, 0.12]];
  m.revolve("vid", P2, { seg: 52, gi: false });
  m.revolve("ag", P2.slice(0, 4).map(([a, b], i) => [a * 0.95, i === 3 ? 0.058 : b + 2e-3]).concat([[0, 0.058]]), { seg: 44, gi: false });
  m.revolve("pt", [[0.0245, 0.118], [0.026, 0.121], [0.026, 0.15], [0.0235, 0.154], [0, 0.155]], { seg: 44, gi: false });
  m.sombra([0.6, 0.62, 0.62], [0.05, 0.13, 0.05], [0, 0.07, 0]);
  return feito(m, { vid: { cor: "#e0ebe9", rug: 0.05, vidro: 1, op: 0.16, dupla: 1 }, ag: { cor: "#d5e6e6", rug: 0.05, vidro: 1, op: 0.25 }, pt: pl("#1a1b1d", 0.3) });
}
function torneira() {
  const m = new Molde("mae_torn");
  m.L = 0.06;
  m.revolve("br", [[0, 0], [0.036, 0], [0.038, 4e-3], [0.036, 0.012], [0.03, 0.02], [0.029, 0.03], [0.03, 0.12], [0.031, 0.2], [0.029, 0.226], [0.022, 0.24], [0, 0.246]], { seg: 56, gs: 12 });
  m.superficie("br", (u, v) => {
    const C = new CatmullRomCurve3([[0, 0.2, 0], [0, 0.262, 0.018], [0, 0.292, 0.07], [0, 0.282, 0.128], [0, 0.24, 0.16], [0, 0.212, 0.166]].map((p2) => new Vector3(...p2))), p = C.getPoint(v), t = C.getTangent(v), a = u * 2 * PI2, w2 = 0.0215 - 4e-3 * v, h = 0.0165 - 3e-3 * v;
    return [sin(a) * w2, p.y + t.z * cos(a) * h, p.z - t.y * cos(a) * h];
  }, { nu: 30, nv: 70, gu: 8, gv: 10, ciclo: true, inv: true });
  m.em(0, 0.196, 0.166, () => {
    m.cilindro("cz", 0.0165, 0.02, { seg: 44, gi: false });
    m.cilindro("fundo_preto", 0.0125, 1e-3, { y: -1e-3, seg: 30, gi: false });
  });
  m.caixa("cz", [0.018, 0.06, 4e-3], [0, 0.11, 0.0295], { r: 18e-4, s: 2, gi: false });
  m.em(0.026, 0.032, 0, () => {
    m.caixa("br", [0.066, 0.016, 0.02], [0.03, 0, 0], { r: 7e-3, s: 4, gi: false });
    m.em(0.064, 0, 0, () => m.esfera("br", 0.0135, { seg: 20, gi: false }));
  }, [0, -0.35, 0.1]);
  m.em(4e-3, 0.03, 0.0292, () => disco2(m, "azp", 45e-4, 1e-3), [H2, 0, 0]);
  escreve(m, "azp", "elétrica", 52e-4, [0, 0.158, 0.031], { alto: 2e-4 });
  jato(m, "ag", { p: [0, 0.194, 0.166], y1: -0.16, r: 6e-3, bate: 0.032, q: 14 });
  return comAguas(feito(m, { ...M_AGUA, br: pl("#dfe1df", 0.24, { suj: 0.2 }), cz: pl("#b8bbb9", 0.35), azp: pl("#44699c", 0.4) }), ["ag"], 1);
}
function toalhaPia() {
  const m = new Molde("mae_toa");
  m.superficie("to", (u, v) => {
    const x = (u - 0.5) * 0.3 + 0.02 * sin(v * 5), z = (v - 0.5) * 0.46;
    const q2 = max(0, z - 0.105), ca = min(1, q2 / 0.03);
    const y = 6e-3 + 0.01 * abs(ruido(u * 4, v * 6, 1)) + 7e-3 * abs(ruido(u * 9, v * 11, 4)) - (q2 > 0 ? q2 - 0.012 * ca : 0);
    return [x * (1 - 0.12 * v) + 6e-3 * ruido(v * 7, u * 3, 2), y, z - (q2 > 0 ? q2 * 0.92 : 0) + 0.01 * ca * ruido(u * 6, v * 3, 8)];
  }, { nu: 80, nv: 110, gu: 6, gv: 9, dupla: true, inv: true, esc: [0.3, 0.46] });
  return feito(m, { to: { ...MAT.toalha, cor: "#27333f", dupla: 1, rug: 1, pelo: 0.5, det: "pelo", detA: 1.1 }, to2: { cor: "#161d27", rug: 0.9, det: "linho", dupla: 1 } });
}
function naCuba() {
  const m = new Molde("mae_cuba");
  m.em(0.055, 0, 5e-3, () => {
    m.revolve("pn", [[0, 2e-3], [0.095, 1e-3], [0.108, 6e-3], [0.116, 0.05], [0.113, 0.05], [0.104, 0.01], [0, 8e-3]], { seg: 64, gs: 12 });
    m.em(0, 0.04, 0, () => m.tubo("pn", [[-0.09, 0, 0.075], [-0.15, 0.03, 0.11], [-0.18, 0.045, 0.125]], 85e-4, { n: 20, lados: 14 }));
    m.em(6e-3, 0.016, -4e-3, () => {
      m.superficie("azb", (u, v) => {
        const q2 = sq(u * 2 * PI2, 5), k = 0.62 + 0.38 * v;
        return [q2[0] * 0.098 * k, 0.055 * v, -q2[1] * 0.092 * k];
      }, { nu: 60, nv: 8, gu: 8, gv: 2, ciclo: true, dupla: true, inv: true });
      m.superficie("azb", (u, v) => {
        const q2 = sq(u * 2 * PI2, 5);
        return [q2[0] * 0.061 * v, 2e-3, q2[1] * 0.057 * v];
      }, { nu: 40, nv: 2, gi: false, ciclo: true });
      m.em(0, 0.06, 4e-3, () => {
        const [ux, uy, uw, uh] = ROT.tampafl, R2 = 0.082;
        m.superficie("rtf", (u, v) => {
          const a = u * 2 * PI2, r = R2 * v;
          return [cos(a) * r, 0.012 * (1 - v * v), -sin(a) * r];
        }, { nu: 64, nv: 14, gi: false, ciclo: true, inv: true, uvp: (p) => [ux + uw * (0.5 + p[0] / R2 * 0.465), uy + uh * (0.5 + p[2] / R2 * 0.465)] });
        m.revolve("esb", [[R2, 0], [R2 + 3e-3, -2e-3], [R2 + 2e-3, -5e-3], [R2 - 4e-3, -4e-3]], { seg: 64, gi: false });
        m.revolve("pn", [[6e-3, 0.011], [6e-3, 0.018], [0.013, 0.024], [0.012, 0.03], [0, 0.032]], { seg: 30, gi: false });
      }, [0.12, 0.5, 0.06]);
    });
  });
  m.em(-0.14, 4e-3, -0.02, () => {
    m.superficie("co", (u, v) => {
      const a = u * 2 * PI2, r = v;
      return [cos(a) * 0.03 * r, 0.012 - 0.012 * (1 - r * r), -sin(a) * 0.042 * r];
    }, { nu: 36, nv: 8, gi: false, ciclo: true, dupla: true, inv: true });
    m.tubo("co", [[0, 0.012, 0.038], [0.012, 0.018, 0.09], [0.03, 0.02, 0.15]], 6e-3, { n: 20, lados: 12 });
  }, [0, 0.35, 0]);
  for (const [x, z, g] of [[0.02, 0.1, 0.4], [0.105, 0.12, -0.15]]) m.em(x, 0.06, z, () => m.tubo("ma", [[0, 0, -0.1], [0, 0.03, 0.02], [0, 0.052, 0.1]], 58e-4, { n: 14, lados: 12 }), [0, g, 0]);
  return feito(m, { rtf: { tex: "mae_rot", esc: [1, 1], rug: 0.16, nor: 0, f0: 0.05 }, esb: { cor: "#d9dad6", rug: 0.2 }, pn: { cor: "#1a1a1c", rug: 0.42, det: "plastico", f0: 0.05, dupla: 1 }, azb: pl("#1258a8", 0.28, { dupla: 1 }), co: pl("#c8431d", 0.35, { dupla: 1 }), ma: { tex: "dono_ambar", cor: "#b18a62", esc: [0.3, 0.3], rug: 1.1, det: "madeira" } });
}
function tabuaR() {
  const m = new Molde("mae_tab");
  m.revolve("tb", [[0, 0], [0.15, 0], [0.156, 3e-3], [0.157, 0.01], [0.154, 0.014], [0, 0.0145]], { seg: 80, gs: 14 });
  return feito(m, { tb: { cor: "#d3c7a6", rug: 0.55, det: "cimento", detE: 0.05, detA: 0.5, suj: 0.4 } });
}
function som() {
  const m = new Molde("mae_som"), w2 = 0.4, R2 = 0.066;
  m.L = 0.09;
  const y = 0.078;
  m.superficie("vm", (u, v) => {
    const a = u * 2 * PI2, x = (v - 0.5) * w2, e = min(1, (1 - abs(v * 2 - 1)) / 0.05), k = 1 - 0.1 * (1 - Math.sqrt(max(0, 1 - (1 - e) ** 2)));
    return [x, y + sin(a) * R2 * k * (1 - 0 * abs(x)), cos(a) * R2 * k * 1.12];
  }, { nu: 72, nv: 40, gu: 12, gv: 6, ciclo: true, inv: true });
  for (const s of [-1, 1]) {
    m.em(s * w2 / 2 * 0.995, y, 0, () => m.em(0, 0, 0, () => {
      m.superficie("vm", (u, v) => {
        const a = u * 2 * PI2, r = R2 * 0.9 * (1 - v);
        return [cos(a) * r, 4e-3 * v, -sin(a) * r * 1.12];
      }, { nu: 50, nv: 4, gi: false, ciclo: true });
    }, [0, 0, -s * H2]));
    m.em(s * 0.128, y + 2e-3, R2 * 1.12 + 0.0135, () => m.em(0, 0, 0, () => {
      m.revolve("pr", [[0.036, 4e-3], [0.041, 0.014], [0.05, 0.016], [0.0555, 8e-3], [0.056, -0.02]].reverse(), { seg: 64, gi: false });
      m.revolve("pt", [[0.04, 0.01], [0.034, 3e-3], [0.02, -0.01], [0.017, -0.011]], { seg: 56, gi: false });
      m.revolve("fo", [[0.018, -0.01], [0.013, -2e-3], [0, 15e-4]].reverse().reverse(), { seg: 44, gi: false });
      m.revolve("fo2", [[0.036, 45e-4], [0.031, 65e-4], [0.027, 5e-4]], { seg: 56, gi: false });
    }, [H2, 0, 0]));
  }
  m.caixa("vm", [0.2, 0.1, 0.1], [0, y, 0.02], { r: 0.018, s: 5 });
  m.em(0, y + 0.026, R2 * 1.12 - 2e-3, () => {
    m.caixa("pr", [0.098, 0.036, 0.01], [0, 0, 0], { r: 4e-3, s: 3, gi: false });
    m.caixa("lcd", [0.066, 0.022, 2e-3], [0, 1e-3, 55e-4], { r: 1e-3, s: 1, gi: false });
    escreve(m, "dig", "99.9", 0.0125, [0, 1e-3, 66e-4], { alto: 2e-4, esp: 0.12 });
  }, [-0.1, 0, 0]);
  m.em(0, y - 0.016, R2 * 1.12 + 1e-3, () => {
    m.em(0, 0, 0, () => {
      m.revolve("pr", [[0.016, 0], [0.016, 6e-3], [0.013, 9e-3], [0, 95e-4]], { seg: 44, gi: false });
    }, [H2, 0, 0]);
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) m.caixa("pr", [0.026, 72e-4, 5e-3], [s * 0.04, 0.012 - k * 0.0115, 1e-3], { r: 18e-4, s: 2, gi: false });
  });
  m.em(0, y + 0.052, -4e-3, () => {
    m.superficie("vm", (u, v) => {
      const q2 = sq(u * 2 * PI2, 4);
      return [q2[0] * 0.088 * (1 - v * 0) * Math.sqrt(max(0, 1 - v * v * 0.999)), 0.012 * v + 1e-3, -q2[1] * 0.05 * Math.sqrt(max(0, 1 - v * v * 0.999))];
    }, { nu: 56, nv: 10, gu: 8, gv: 2, ciclo: true });
    m.extrude("vis", retangulo(0.03, 0.014, 65e-4), 1e-3, { b: 2e-4, gi: false });
  }, [-0, 0, 0]);
  m.em(0, y + 0.066, 0.012, () => m.em(0, 0, 0, () => escreve(m, "pt", "PHILCO", 75e-4, [0, 0.018, 0], { alto: 3e-4 }), [-H2, 0, 0]));
  m.superficie("pr", (u, v) => {
    const x = (u - 0.5) * 0.27, a = v * 2 * PI2, q2 = abs(2 * u - 1);
    return [x, y + 0.048 + 0.03 * (1 - q2 ** 5) + cos(a) * 45e-4, -0.052 + sin(a) * 0.0105];
  }, { nu: 44, nv: 14, gi: false, ciclo: false });
  for (const s of [-1, 1]) m.caixa("pt", [0.045, 0.016, 0.09], [s * 0.12, 8e-3, 0], { r: 5e-3, s: 3, gi: false });
  m.tubo("ant", [[0.11, y + 0.045, -0.066], [0.155, 0.47, -0.075]], 21e-4, { reto: true, lados: 10 });
  m.tubo("fio", [[0.2, 0.05, -0.05], [0.225, 0.02, -0.05], [0.235, 4e-3, 0.02], [0.232, 2e-3, 0.08]], 28e-4, { n: 40, lados: 10 });
  return feito(m, { vm: { cor: "#a81219", rug: 0.16, det: "polido", detA: 0.3, f0: 0.05, suj: 0.2 }, pr: { cor: "#b9b9b8", rug: 0.34, met: 0.8, det: "plastico" }, pt: pl("#141416", 0.4), fo: { cor: "#b9bcbc", rug: 0.3, met: 0.6, dupla: 1 }, fo2: pl("#17181a", 0.6), lcd: { cor: "#8f9c86", rug: 0.25 }, dig: { cor: "#2a3028", rug: 0.5 }, vis: { cor: "#2b2d2f", rug: 0.08, f0: 0.05 }, ant: metal("#c9c9c8", 0.2), fio: FIO }, { on: false });
}
function banana() {
  const m = new Molde("mae_banana");
  m.L = 0.05;
  for (const [g, l, k] of [[0.2, 0.13, 0], [1.5, 0.11, 1], [2.7, 0.12, 2]]) m.em(0, 4e-3, 0, () => m.superficie("ban", (u, v) => {
    const x = v * l, w2 = 0.017 * Math.sqrt(max(0.02, 1 - (v * 2 - 1) ** 4)) * (1 - 0.5 * v), y = 6e-3 + 0.026 * (1 - v) ** 2.2 + 6e-3 * sin(v * 4 + k);
    return [x, y + 6e-3 * (1 - (u * 2 - 1) ** 2), (u - 0.5) * 2 * w2 + 0.012 * sin(v * 3 + k)];
  }, { nu: 14, nv: 34, gu: 3, gv: 4, dupla: true }), [0, g, 0]);
  m.em(0, 0.03, 0, () => m.tubo("bam", [[0, -0.012, 0], [2e-3, 8e-3, 2e-3], [0.01, 0.028, 4e-3]], 62e-4, { n: 12, lados: 10 }));
  return feito(m, { ban: { cor: "#c39a34", rug: 0.62, det: "couro", detA: 0.5, dupla: 1 }, bam: { cor: "#4a3319", rug: 0.8 } });
}
function cadeado() {
  const m = new Molde("mae_cad");
  m.em(0, 9e-3, 0, () => {
    m.caixa("lat", [0.044, 0.016, 0.036], [0, 0, 0.012], { r: 3e-3, s: 3 });
    m.tubo("cromo_v", [[-0.013, 0, -5e-3], [-0.013, 0, -0.026], [-6e-3, 0, -0.036], [6e-3, 0, -0.036], [0.013, 0, -0.026], [0.013, 0, -5e-3]], 4e-3, { n: 40, lados: 14 });
    m.em(0, 81e-4, 0.014, () => m.em(0, 0, 0, () => escreve(m, "esc", "PAPAIZ", 52e-4, [0, 0, 0], { alto: 2e-4 }), [-H2, 0, 0]));
  });
  m.em(0.04, 0.018, 0.048, () => {
    const r = alea(6);
    m.esfera("pom", 0.019, { seg: 28 });
    for (let i = 0; i < 420; i++) {
      const a = r() * 2 * PI2, b = Math.acos(2 * r() - 1), l = 0.021 + 5e-3 * r();
      m.tubo("pom", [[0, 0, 0], [sin(b) * cos(a) * l, cos(b) * l, sin(b) * sin(a) * l]], 42e-5, { reto: true, lados: 3, tampa: false });
    }
  });
  for (const [x, z, c] of [[0.018, 0.052, "ct"], [0.03, 0.074, "cl"], [0.046, 0.08, "cb"]]) m.em(x, 75e-4, z, () => m.esfera(c, 75e-4, { seg: 18, gi: false }));
  m.tubo("cro2", Array.from({ length: 18 }, (_, i) => {
    const a = i / 18 * 2 * PI2;
    return [0.018 + cos(a) * 0.011, 6e-3, 0.034 + sin(a) * 0.011];
  }), 11e-4, { fechado: true, n: 40, lados: 8 });
  return feito(m, { lat: metal("#b99a4e", 0.34), cromo_v: M.cromo_v, cro2: metal("#c9c9c8", 0.2), esc: { cor: "#6e5a2a", rug: 0.6 }, pom: { cor: "#a98a74", rug: 1, pelo: 0.8, det: "pelo" }, ct: pl("#b58a62", 0.4), cl: pl("#c9743a", 0.35), cb: pl("#cdb79a", 0.4) });
}
function oculos() {
  const m = new Molde("mae_ocu");
  m.em(0, 0.018, 0, () => {
    for (const s of [-1, 1]) {
      m.tubo("pt", Array.from({ length: 20 }, (_, i) => {
        const q2 = sq(i / 20 * 2 * PI2, 3);
        return [s * 0.032 + q2[0] * 0.026, q2[1] * 0.017, 0];
      }), 16e-4, { fechado: true, n: 60, lados: 8 });
      m.tubo("pt", [[s * 0.058, 8e-3, 0], [s * 0.06, 6e-3, -0.05], [s * 0.056, -4e-3, -0.1], [s * 0.052, -0.014, -0.13]], 17e-4, { n: 26, lados: 8 });
      m.em(s * 0.032, 0, 0, () => m.superficie("len", (u, v) => {
        const q2 = sq(u * 2 * PI2, 3);
        return [q2[0] * 0.026 * v, q2[1] * 0.017 * v, 8e-4 * (1 - v)];
      }, { nu: 30, nv: 3, gi: false, ciclo: true, dupla: true }));
    }
    m.tubo("pt", [[-7e-3, 4e-3, 0], [0, 7e-3, 1e-3], [7e-3, 4e-3, 0]], 16e-4, { n: 8, lados: 8 });
  });
  return feito(m, { pt: pl("#121214", 0.3), len: { cor: "#e4ebea", rug: 0.03, vidro: 1, op: 0.08, dupla: 1 } });
}
function garrafaoLaranja() {
  const m = new Molde("mae_laranja"), R2 = 0.15;
  m.L = 0.09;
  m.revolve("pt", [[0, 0], [R2 - 0.01, 0], [R2 - 4e-3, 4e-3], [R2 - 2e-3, 0.022], [R2 - 6e-3, 0.026]], { seg: 80, gs: 14 });
  m.revolve("la", [[R2 - 4e-3, 0.024], [R2, 0.03], [R2 + 1e-3, 0.25], [R2 - 4e-3, 0.3], [R2 - 0.022, 0.326], [R2 - 0.05, 0.34], [0.07, 0.346]], { seg: 90, gs: 16 });
  m.revolve("pt", [[0.074, 0.34], [0.076, 0.344], [0.076, 0.366], [0.07, 0.374], [0.03, 0.38], [0, 0.381]], { seg: 64, gs: 12 });
  m.tubo("pt", [[-R2 + 4e-3, 0.292, 0], [-R2 - 0.026, 0.3, 0], [-R2 - 0.022, 0.35, 0], [-0.07, 0.408, 0], [0.02, 0.42, 0], [0.1, 0.386, 0], [R2 - 0.02, 0.33, 0], [R2 + 8e-3, 0.292, 0]], 68e-4, { n: 90, lados: 14 });
  for (const s of [-1, 1]) m.em(s * (R2 + 2e-3), 0.29, 0, () => disco2(m, "pt", 0.014, 8e-3), [0, 0, -s * H2]);
  m.em(0, 0.05, R2 - 4e-3, () => {
    m.caixa("la2", [0.05, 0.056, 0.014], [0, 4e-3, 0], { r: 6e-3, s: 3, gi: false });
    m.em(0, 0, 8e-3, () => {
      m.em(0, 0, 0, () => m.cilindro("pt", 0.01, 0.026, { gi: false }), [H2, 0, 0]);
      m.caixa("pt", [0.018, 0.03, 0.012], [0, -6e-3, 0.02], { r: 4e-3, s: 3, gi: false });
      m.caixa("pt", [0.03, 8e-3, 0.014], [0, 0.016, 0.018], { r: 3e-3, s: 3, gi: false });
    });
  });
  return feito(m, { la: pl("#d0611b", 0.42, { suj: 0.3 }), la2: pl("#b9521a", 0.45), pt: pl("#161618", 0.4) });
}
function galao() {
  const m = new Molde("mae_galao"), R2 = 0.136;
  m.L = 0.09;
  const P2 = [[0, 4e-3], [R2 - 0.02, 2e-3], [R2 - 3e-3, 0.012], [R2, 0.04], [R2, 0.1], [R2 - 6e-3, 0.108], [R2 - 6e-3, 0.122], [R2, 0.13], [R2, 0.2], [R2 - 6e-3, 0.208], [R2 - 6e-3, 0.222], [R2, 0.23], [R2, 0.3], [R2 - 0.01, 0.34], [0.08, 0.398], [0.034, 0.42], [0.028, 0.434], [0.028, 0.478]];
  m.revolve("ga", P2, { seg: 80, gs: 14 });
  m.revolve("ga2", P2.map(([a, b]) => [a * 0.97, b + 2e-3]).slice(0, -1), { seg: 60, gi: false });
  m.revolve("br", [[0.03, 0.448], [0.032, 0.45], [0.032, 0.482], [0.029, 0.488], [0, 0.489]], { seg: 40, gi: false });
  return feito(m, { ga: { cor: "#3f97ab", rug: 0.1, vidro: 1, op: 0.45, dupla: 1 }, ga2: { cor: "#2a7f95", rug: 0.2, vidro: 1, op: 0.35 }, br: pl("#dfe3e3", 0.35) });
}
function caixaVerm() {
  const m = new Molde("mae_cxv");
  m.caixa("vm", [0.1, 0.24, 0.13], [0, 0.12, 0], { r: 2e-3, s: 1 });
  m.face("vb", [-0.045, 0.12, 0.0652], [0.09, 0, 0], [0, 0.045, 0], { gi: false });
  m.face("vv", [-0.045, 0.19, 0.0652], [0.04, 0, 0], [0, 0.035, 0], { gi: false });
  return feito(m, { vm: { cor: "#a8161c", rug: 0.45, det: "plastico" }, vb: { cor: "#e6e4de", rug: 0.5 }, vv: { cor: "#6aa032", rug: 0.5 } });
}
function macacos() {
  const m = new Molde("mae_mac");
  m.L = 0.04;
  for (let k = 0; k < 3; k++) m.em((k - 1) * 0.034, 0, 0, () => {
    m.em(0, 0.013, 0, () => m.esfera("mc", 0.0145, { seg: 22 }), 0, [1, 0.95, 0.9]);
    m.em(0, 0.034, 2e-3, () => m.esfera("mc", 0.0115, { seg: 22, gi: false }));
    m.em(0, 0.032, 85e-4, () => m.esfera("mc2", 68e-4, { seg: 16, gi: false }));
    for (const s of [-1, 1]) {
      m.em(s * 0.0115, 0.036, 0, () => m.esfera("mc", 42e-4, { seg: 12, gi: false }));
      m.tubo("mc", [[s * 0.012, 0.018, 4e-3], [s * 0.016, 0.024, 0.01], k === 0 ? [s * 6e-3, 0.037, 0.014] : k === 1 ? [s * 0.012, 0.035, 6e-3] : [s * 2e-3, 0.029, 0.015]], 36e-4, { n: 14, lados: 9 });
      m.em(s * 8e-3, 4e-3, 0.01, () => m.esfera("mc", 62e-4, { seg: 12, gi: false }));
    }
  });
  return feito(m, { mc: { cor: "#a5804f", rug: 0.55, det: "cimento", detE: 0.01, detA: 0.4 }, mc2: { cor: "#d4bb8d", rug: 0.6 } });
}
function bandejaVerde() {
  const m = new Molde("mae_ban");
  m.L = 0.07;
  const R2 = 0.185, borda = (a) => R2 * (1 - 0.03 * max(0, ruido(a * 2.2, 3, 1) - 0.15) - 0.16 * Math.exp(-(((a - 2) / 0.16) ** 2)) - 0.1 * Math.exp(-(((a - 0.9) / 0.12) ** 2)));
  for (const i of [0, 1]) m.superficie("vd", (u, v) => {
    const a = u * 2 * PI2, r = borda(a) * v, q2 = max(0, (v - 0.8) / 0.2);
    return [cos(a) * r, R2 * 0.98 + sin(a) * r, (i ? -15e-4 : 15e-4) + 0.018 * q2 * q2 * (3 - 2 * q2)];
  }, { nu: 150, nv: 30, gu: 12, gv: 4, ciclo: true, inv: !i });
  return feito(m, { vd: pl("#1f8a3a", 0.3, { dupla: 1, emi: "#1f9a3a", emiI: 0.05 }) });
}
function cortinas({ w: w2 = 2.32, h = 1.42 } = {}) {
  const m = new Molde("mae_cort");
  m.tubo("va", [[-w2 / 2, 0, 0.055], [w2 / 2, 0, 0.055]], 95e-4, { reto: true, lados: 18 });
  for (const s of [-1, 1]) {
    m.em(s * w2 / 2, 0, 0.055, () => m.em(0, 0, 0, () => m.revolve("va", [[0, -4e-3], [0.013, 0], [0.015, 0.012], [0.01, 0.024], [0, 0.03]], { seg: 28, gi: false }), [0, 0, -s * H2]));
    m.tubo("va", [[s * (w2 / 2 - 0.1), 0, 0.055], [s * (w2 / 2 - 0.1), -0.01, 0.028], [s * (w2 / 2 - 0.1), -0.012, 0]], 5e-3, { n: 12, lados: 10 });
  }
  const P2 = [[-0.93, -0.34, 0.62, 0], [0.6, 0.98, 0.5, 1]];
  P2.forEach(([a, b, Lp, k]) => m.no("c" + k, [k ? b : a, 0, 0.055], () => m.em(-(k ? b : a), 0, -0.055, () => {
    const L = b - a, n = k ? 5 : 7;
    m.superficie("pa", (u, v) => {
      const q2 = 1 - v, x0 = a + L * u, f = u * n * 2 * PI2, am = 0.019 + 0.012 * q2, ab = (k ? -1 : 1) * 0.035 * q2 * (1 - u * (k ? -1 : 1)) * 0.6;
      const y = 0.045 - (h + 0.02) * q2 + 0.01 * sin(u * 7 + k) * q2;
      const X = x0 + 0.01 * sin(f * 2 + 1) * q2 + ab + (k ? 0 : 0.05 * q2 * q2 * (u - 0.3)), Z = 0.055 + sin(f + 0.5 * sin(u * 9)) * am + 0.01 * q2 * ruido(u * 8, q2 * 3, k + 2);
      return [X, y, Z];
    }, { nu: n * 30, nv: 50, gu: n * 2, gv: 9, dupla: true, esc: [Lp * 1.36, -(h + 0.02)], uv0: [k * 0.21, 0.42] });
    for (let i = 0; i < n * 2; i++) {
      const u = (i + 0.5) / (n * 2);
      m.em(a + L * u, 0, 0.055, () => m.em(0, 0, 0, () => m.tubo("va", Array.from({ length: 14 }, (_, j) => {
        const t = j / 14 * 2 * PI2;
        return [0, cos(t) * 0.017, sin(t) * 0.017];
      }), 22e-4, { fechado: true, n: 30, lados: 8 }), [0, i % 2 ? 0.5 : -0.5, 0]));
    }
  })));
  return feito(m, { va: metal("#b3afa4", 0.35), pa: { tex: "mae_cortina", esc: [0.424, 0.9], rug: 1, nor: 0.8, pelo: 0.25, dupla: 1, trans: 0.5 } });
}
var tap = (id, tex, w2, d) => {
  const m = new Molde(id);
  m.superficie("tp", (u, v) => {
    const x = (u - 0.5) * w2, z = (0.5 - v) * d;
    return [x, 62e-4 + 8e-4 * ruido(x * 9, z * 9, 2), z];
  }, { nu: 40, nv: 20, gu: 8, gv: 4, uvp: (p) => [p[0] / w2 + 0.5, p[2] / d + 0.5] });
  for (const [a, b, g] of [[w2, d / 2, 0], [w2, -d / 2, 0], [d, w2 / 2, 1], [d, -w2 / 2, 1]]) m.em(g ? b : 0, 3e-3, g ? 0 : b, () => m.caixa("bo", [a, 62e-4, 6e-3], [0, 0, 0], { r: 25e-4, s: 3, gi: false }), [0, g ? H2 : 0, 0]);
  return feito(m, { tp: { tex, esc: [1, 1], rug: 1, nor: 1, pelo: 0.35 }, bo: { cor: "#1b1418", rug: 0.95, det: "linho" } });
};
var tapeteG = () => tap("mae_tg", "mae_tap_g", 1.2, 0.45);
var tapeteP = () => tap("mae_tp", "mae_tap_p", 0.6, 0.4);
function panoChao() {
  const m = new Molde("mae_pc"), w2 = 0.62, d = 0.46;
  m.superficie("pn", (u, v) => {
    const x = (u - 0.5) * w2, z = (0.5 - v) * d;
    return [x + 0.012 * ruido(v * 4, 2, 1), 36e-4 + 45e-4 * pow(abs(ruido(x * 5, z * 5, 3)), 1.3) + 2e-3 * pow(abs(u * 2 - 1), 8), z + 0.012 * ruido(u * 4, 7, 1)];
  }, { nu: 70, nv: 56, gu: 8, gv: 6, esc: [w2, d] });
  return feito(m, { pn: { cor: "#b7ad97", rug: 0.97, det: "linho", detE: 0.05, detA: 1, pelo: 0.4, dupla: 1, suj: 0.4 } });
}
function lixeira() {
  const m = new Molde("mae_lix"), h = 0.44;
  m.L = 0.09;
  const R2 = (v) => 0.108 + 0.022 * v;
  m.superficie("ba", (u, v) => {
    const a = u * 2 * PI2, r = R2(v);
    return [cos(a) * r, 4e-3 + (h - 4e-3) * v, -sin(a) * r];
  }, { nu: 72, nv: 8, gu: 14, gv: 5, ciclo: true, dupla: true });
  m.revolve("ba", [[0, 6e-3], [0.106, 4e-3]].reverse(), { seg: 60, gi: false });
  m.superficie("sa", (u, v) => {
    const a = u * 2 * PI2, r = R2(1) + 4e-3 - 2e-3 * v;
    return [cos(a) * r, h - 0.02 - 0.05 * v - 0.018 * v * abs(sin(a * 7 + 1)), -sin(a) * r];
  }, { nu: 110, nv: 6, gi: false, ciclo: true, dupla: true });
  const D3 = (u, v) => {
    const a = u * 2 * PI2, b = v * H2, r = (R2(1) + 4e-3) * cos(b);
    return [cos(a) * r, h - 4e-3 + 0.13 * sin(b), -sin(a) * r];
  };
  m.superficie("ba", D3, { nu: 110, nv: 44, gu: 14, gv: 4, ciclo: true, dupla: true, furo: (u, v) => {
    const a = u * 2 * PI2 - 1.5 * PI2;
    return abs(Math.atan2(sin(a), cos(a))) < 1.05 * (1 - v * 0.2) && v > 0.1 && v < 0.66;
  } });
  m.superficie("sa2", (u, v) => {
    const a = u * 2 * PI2, r = 0.112 * v;
    return [cos(a) * r, h - 0.1 + 0.05 * v + 0.014 * ruido(cos(a) * v * 4, sin(a) * v * 4, 1), -sin(a) * r];
  }, { nu: 50, nv: 12, gi: false, ciclo: true, dupla: true });
  return feito(m, { ba: pl("#22242a", 0.42, { dupla: 1, suj: 0.3 }), sa: { cor: "#1c7a4a", rug: 0.25, vidro: 1, op: 0.75, dupla: 1 }, sa2: { cor: "#12402b", rug: 0.3, dupla: 1 } });
}
function mesa({ w: w2 = 1.18, d = 0.78, h = 0.74 } = {}) {
  const m = new Molde("mae_mesa");
  m.L = 0.13;
  m.em(0, h - 0.028, 0, () => m.extrude("tampo", retangulo(w2, d, 0.05), 0.028, { b: 4e-3, s: 3, cur: 12 }), [-H2, 0, 0]);
  m.caixa("tampo", [0.3, h - 0.06, 0.16], [0, (h - 0.06) / 2 + 0.02, 0], { r: 0.012, s: 3 });
  m.caixa("tampo", [0.56, 0.045, 0.4], [0, 0.0225, 0], { r: 0.01, s: 3 });
  const W3 = w2 + 0.4, D3 = d + 0.4;
  const g = (u, v) => {
    let x = (u - 0.5) * W3, z = (0.5 - v) * D3;
    const a = w2 / 2 + 4e-3, b = d / 2 + 4e-3, ox = max(0, abs(x) - a), oz = max(0, abs(z) - b), sx = Math.sign(x), sz = Math.sign(z), s = max(ox, oz), f = ox > 0 && oz > 0 ? min(ox, oz) : 0;
    let X = sx * min(abs(x), a), Z = sz * min(abs(z), b);
    const t = ox > oz ? z : x, on = min(1, s / 0.12);
    const pr = 0.01 * sin(t * 17 + sx + sz) + 6e-3 * sin(t * 31 + 2);
    const fo = 6e-3 + 0.02 * on * 0.6 + pr * on + f * 0.55;
    if (ox > oz) {
      X += sx * fo;
      Z += sz * oz * 0.35;
    } else if (oz > 0) {
      Z += sz * fo;
      X += sx * ox * 0.35;
    }
    let y = h + 22e-4 - (s > 0 ? s - 4e-3 * min(1, s / 0.01) : 0) + 1e-3 * ruido(x * 7, z * 7, 2) * (s > 0 ? 0 : 1) - f * 0.18;
    return [X, y, Z];
  };
  m.superficie("gal", g, { nu: 170, nv: 130, gu: 18, gv: 14, dupla: true, esc: [W3, D3] });
  return feito(m, { tampo: { tex: "calacatta", cor: "#b9b0a4", esc: [1.2, 1.2], rug: 1, f0: 0.05, det: "polido" }, gal: { tex: "mae_galo", esc: [0.84, 0.84], rug: 1, nor: 0.8, pelo: 0.2, dupla: 1 } }, { apoios: [{ y: h + 4e-3, x0: -w2 / 2, x1: w2 / 2, z0: -d / 2, z1: d / 2, livre: 1.6, carga: 25, nome: "mesa" }] });
}
var cadeira = () => cadeiraPlastica({ mat: { cor: "#31482f", rug: 0.38, det: "plastico", detA: 0.4, suj: 0.3 } });
var ventil = () => ventilador({ d: 0.44, h: 0.56, id: "mae_vent", cor: { cor: "#111113", rug: 0.24, det: "polido", f0: 0.05 }, marcaN: "mondial" });
function mochila() {
  const m = new Molde("mae_moch"), T2 = "no";
  m.L = 0.08;
  const c = (u, v, k = 1) => {
    const a = u * 2 * PI2, q2 = sq(a, 3.2), t = v, e = Math.sqrt(max(0, 1 - pow(abs(t * 2 - 1), 3.6)));
    return [q2[0] * 0.158 * k * (0.8 + 0.2 * e), 0, q2[1] * 0.225 * k * (0.8 + 0.2 * e), e];
  };
  m.superficie(T2, (u, v) => {
    const p = c(u, v, v < 0.02 || v > 0.98 ? 0 : 1), y = 0.17 * v + 0.01 * sin(p[2] * 9) * v + 4e-3 * ruido(p[0] * 16, p[2] * 16, v * 3);
    return [p[0] * (v < 0.02 || v > 0.98 ? 0 : 1), y, -p[2] * (v < 0.02 || v > 0.98 ? 0 : 1)];
  }, { nu: 100, nv: 50, gu: 12, gv: 6, ciclo: true });
  m.em(0, 0.15, 0.045, () => m.superficie(T2, (u, v) => {
    const a = u * 2 * PI2, q2 = sq(a, 3.6), r = Math.cos(v * H2);
    return [q2[0] * 0.122 * Math.pow(r, 0.3), 0.034 * sin(v * H2), -q2[1] * 0.12 * Math.pow(r, 0.3)];
  }, { nu: 70, nv: 16, gu: 8, gv: 3, ciclo: true }));
  m.caixa("co", [0.245, 5e-3, 0.045], [0, 0.186, -0.06], { r: 2e-3, s: 2, gi: false });
  m.tubo("zi", [[-0.12, 0.172, -0.07], [-0.05, 0.182, -0.076], [0.05, 0.182, -0.076], [0.12, 0.172, -0.07]], 3e-3, { n: 30, lados: 8 });
  m.tubo("zi", [[-0.15, 0.11, -0.12], [-0.146, 0.112, 0.02], [-0.12, 0.118, 0.17], [0, 0.128, 0.205], [0.12, 0.118, 0.17], [0.146, 0.112, 0.02], [0.15, 0.11, -0.12]], 36e-4, { n: 90, lados: 8 });
  for (const x of [-0.05, 0.06]) m.em(x, 0.178, -0.082, () => m.caixa("pr", [7e-3, 3e-3, 0.026], [0, 0, 0], { r: 12e-4, gi: false }), [0, 0.5, 0]);
  m.em(0.055, 0.187, 0.11, () => {
    m.caixa("pr", [0.034, 24e-4, 0.04], [0, 0, 0], { r: 1e-3, gi: false });
    m.caixa("ve", [0.03, 28e-4, 6e-3], [0, 2e-4, 0.012], { r: 5e-4, gi: false });
  }, [0, 0.05, 0]);
  m.tubo(T2, [[-0.03, 0.15, -0.215], [-0.03, 0.185, -0.262], [0.03, 0.185, -0.262], [0.03, 0.15, -0.215]], 85e-4, { n: 30, lados: 12 });
  for (const s of [-1, 1]) m.superficie("al", (u, v) => {
    const P2 = [[s * 0.09, 0.03, 0.21], [s * 0.13, 0.01, 0.28], [s * 0.2, 6e-3, 0.26], [s * 0.225, 7e-3, 0.12], [s * 0.18, 8e-3, -0.02]], C = new CatmullRomCurve3(P2.map((p2) => new Vector3(...p2))), p = C.getPoint(v);
    return [p.x + (u - 0.5) * 0.034, p.y + 4e-3 * sin(u * PI2) + 4e-3 * sin(v * 9), p.z];
  }, { nu: 8, nv: 40, gi: false, dupla: true });
  return feito(m, { no: { cor: "#141416", rug: 0.85, det: "tela", detE: 0.02, detA: 0.7, pelo: 0.15 }, co: { cor: "#111113", rug: 0.45, det: "couro" }, zi: pl("#26282b", 0.4), pr: metal("#b5b5b3", 0.3), ve: pl("#a3141c", 0.4), al: { cor: "#17171a", rug: 0.85, det: "tela", dupla: 1 } });
}
function copoAlto() {
  const m = new Molde("mae_ca");
  const F = (a, y) => (0.03 + 6e-3 * y / 0.17) * (1 + 0.012 * cos(a * 10));
  m.superficie("vid", (u, v) => {
    const a = u * 2 * PI2, y = 2e-3 + 0.168 * v, r = F(a, y);
    return [cos(a) * r, y, -sin(a) * r];
  }, { nu: 100, nv: 12, gi: false, ciclo: true, dupla: true });
  m.revolve("vid", [[0, 0.012], [0.026, 0.012], [0.033, 0.17], [0.036, 0.171]], { seg: 60, gi: false });
  m.revolve("vid", [[0, 2e-3], [0.03, 2e-3]].reverse(), { seg: 40, gi: false });
  m.sombra([0.6, 0.62, 0.62], [0.05, 0.15, 0.05], [0, 0.08, 0]);
  return feito(m, { vid: { cor: "#e4ecea", rug: 0.04, vidro: 1, op: 0.13, dupla: 1 } });
}
function canecaBranca() {
  const m = new Molde("mae_cb");
  m.revolve("lo", [[0, 0.09], [0.024, 0.09], [0.036, 0.088], [0.04, 0.082], [0.04, 2e-3], [0.0385, 0], [0.0365, 2e-3], [0.036, 0.08], [0, 0.084]].reverse(), { seg: 60, gs: 12 });
  m.tubo("lo", [[0.039, 0.072, 0], [0.062, 0.07, 0], [0.067, 0.045, 0], [0.058, 0.02, 0], [0.039, 0.018, 0]], 55e-4, { n: 40, lados: 12 });
  for (const a of [0.6, 1.1]) m.superficie("az", (u, v) => {
    const t = a + (u - 0.5) * 0.4;
    return [sin(t) * 0.0404, 0.03 + 0.03 * v, cos(t) * 0.0404];
  }, { nu: 8, nv: 1, gi: false });
  return feito(m, { lo: { cor: "#e8e6e0", rug: 0.12, det: "polido", f0: 0.05 }, az: { cor: "#2a3f74", rug: 0.3 } });
}
function copoPreto() {
  const m = new Molde("mae_cp");
  m.revolve("pt", [[0, 2e-3], [0.026, 0], [0.03, 4e-3], [0.041, 0.15], [0.0395, 0.151], [0.028, 8e-3], [0, 7e-3]], { seg: 64, gs: 12 });
  ["PADRE", "FALA", "DEUS"].forEach((t, i) => 0);
  for (let i = 0; i < 6; i++) m.em(0, 0.03 + i * 0.016, 0.0325 + i * 13e-4, () => m.caixa("br", [0.014 - 3e-3 * (i % 2), 35e-4, 6e-4], [6e-3 * (i % 2), 0, 0], { r: 2e-4, s: 1, gi: false }), [-0.08, 0.25, 0]);
  return feito(m, { pt: pl("#141416", 0.42, { dupla: 1 }), br: { cor: "#d9d9d6", rug: 0.5 } });
}
function panoXadrez() {
  const m = new Molde("mae_px"), w2 = 0.4, d = 0.17;
  for (let k = 0; k < 3; k++) m.em(6e-3 * k, 3e-3 + 8e-3 * k, -4e-3 * k, () => m.superficie("px", (u, v) => {
    const x = (u - 0.5) * w2 * (1 - 0.03 * k), z = (0.5 - v) * d * (1 - 0.05 * k), e = max(abs(u * 2 - 1), abs(v * 2 - 1));
    return [x + 8e-3 * ruido(v * 5, k, 1), 0.01 * Math.sqrt(max(0, 1 - pow(e, 8))) + 4e-3 * ruido(x * 12, z * 12, k) - (1 - Math.sqrt(max(0, 1 - pow(e, 8)))) * 4e-3, z + 0.01 * ruido(u * 5, k, 3)];
  }, { nu: 70, nv: 36, gu: 7, gv: 4, dupla: true, esc: [w2, d], uv0: [0.01, 0.47] }), [0, 0.06 * k - 0.05, 0]);
  return feito(m, { px: { tex: "mae_cortina", esc: [0.424, 0.9], rug: 1, nor: 0.8, pelo: 0.3, dupla: 1 } });
}
function potes() {
  const m = new Molde("mae_potes");
  m.revolve("pp", [[0, 2e-3], [0.05, 1e-3], [0.056, 6e-3], [0.066, 0.056], [0.07, 0.057]], { seg: 64, gi: false });
  m.revolve("pp", [[0, 5e-3], [0.048, 5e-3], [0.063, 0.056]], { seg: 64, gi: false });
  m.em(0.135, 2e-3, -0.01, () => m.revolve("ta", [[0, 4e-3], [0.052, 4e-3], [0.056, 7e-3], [0.064, 7e-3], [0.066, 2e-3], [0.064, 0]].reverse(), { seg: 64, gs: 10 }));
  return feito(m, { pp: { cor: "#e2e8e6", rug: 0.18, vidro: 1, op: 0.28, dupla: 1 }, ta: pl("#5b7f96", 0.35) });
}
function cupula() {
  const m = new Molde("mae_cup");
  const F = (v) => v < 0.72 ? [0.108 - 0.012 * v / 0.72, 0.085 * v / 0.72] : [0.096 * Math.cos((v - 0.72) / 0.28 * H2 * 0.98), 0.085 + 0.012 * sin((v - 0.72) / 0.28 * H2)];
  for (const k of [1, 0.985]) m.superficie("pl", (u, v) => {
    const a = u * 2 * PI2, [r, y] = F(v);
    return [cos(a) * r * k * (1 + 6e-3 * cos(a * 30)), y * k, -sin(a) * r * k];
  }, { nu: 120, nv: 40, gi: false, ciclo: true, dupla: true });
  m.revolve("pl", [[0.108, 0], [0.118, 1e-3], [0.119, 4e-3]], { seg: 80, gi: false });
  m.em(-0.075, 0.055, 0.078, () => m.caixa("et", [0.05, 0.034, 5e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [-0.12, -0.75, 0.1]);
  return feito(m, { pl: { cor: "#e9eeee", rug: 0.05, vidro: 1, op: 0.13, dupla: 1 }, et: { cor: "#e4e2da", rug: 0.6 } });
}
function pratoBiscoito() {
  const m = new Molde("mae_pb");
  m.L = 0.06;
  m.superficie("pt", (u, v) => {
    const a = u * 2 * PI2, r = v < 0.62 ? 0.092 * v / 0.62 : 0.092 + 0.04 * (v - 0.62) / 0.38, y = v < 0.62 ? 4e-3 : 4e-3 + 0.026 * pow((v - 0.62) / 0.38, 1.3) + 16e-4 * sin(a * 70) * (v - 0.62) / 0.38;
    return [cos(a) * r, y, -sin(a) * r];
  }, { nu: 210, nv: 26, gu: 14, gv: 4, ciclo: true, dupla: true, inv: true });
  const S = 0.062;
  [[-0.035, 0, 0.03, 0.1, 0.05], [0.028, 0, 0.025, -0.1, 0.02], [-0.01, 7e-3, -0.03, 0.6, -0.08], [0.04, 7e-3, -0.01, 0.25, 0.1], [-0.012, 0.01, 0.022, 0.8, 0.1]].forEach(([x, y, z, g, i], k) => m.em(x, 0.01 + y, z, () => {
    m.caixa("bi", [S, 55e-4, S], [0, 0, 0], { r: 24e-4, s: 3, L: 0.04, disp: (X, Y, Z) => 7e-4 * ruido(X * 60 + k, Z * 60, 1) });
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) m.em((a - 1.5) * 0.0145, 27e-4, (b - 1.5) * 0.0145, () => disco2(m, "bf", 11e-4, 4e-4, { seg: 8 }));
    for (let a = 0; a < 4; a++) m.em((a - 1.5) * 0.015, 24e-4, S / 2 - 3e-3, () => m.esfera("bt", 28e-4, { seg: 8, gi: false }), 0, [1.4, 0.35, 0.8]);
  }, [i, g, i * 0.6]));
  m.superficie("pl", (u, v) => {
    const a = (u - 0.5) * 2, b = (v - 0.5) * 2;
    return [-0.03 + a * 0.065 + 0.01 * ruido(b * 3, 1), 0.02 + 0.04 * Math.sqrt(max(0, 1 - a * a * 0.9)) * (1 - b * b * 0.6) + 0.012 * ruido(a * 4, b * 4, 3), -0.055 + b * 0.05];
  }, { nu: 50, nv: 40, gi: false, dupla: true });
  return feito(m, { pt: pl("#121214", 0.32, { dupla: 1 }), bi: { cor: "#d3a868", rug: 0.8, det: "cimento", detE: 0.02, detA: 0.5 }, bt: { cor: "#a8743a", rug: 0.8 }, bf: { cor: "#7d5a34", rug: 0.9 }, pl: { cor: "#e9eeee", rug: 0.1, vidro: 1, op: 0.16, dupla: 1 } });
}
function bacia() {
  const m = new Molde("mae_bac");
  m.L = 0.08;
  m.superficie("vm", (u, v) => {
    const a = u * 2 * PI2, q2 = v < 0.55 ? v / 0.55 : 1, r = v < 0.55 ? 0.15 * q2 : 0.15 + 0.055 * ((v - 0.55) / 0.45), y = v < 0.55 ? 4e-3 : 4e-3 + 0.072 * pow((v - 0.55) / 0.45, 0.8);
    return [cos(a) * r * 1.06, y, -sin(a) * r * 0.98];
  }, { nu: 90, nv: 26, gu: 14, gv: 5, ciclo: true, dupla: true, inv: true });
  m.tubo("vm", Array.from({ length: 40 }, (_, i) => {
    const a = i / 40 * 2 * PI2;
    return [cos(a) * 0.2175, 0.076, sin(a) * 0.201];
  }), 42e-4, { fechado: true, n: 120, lados: 10 });
  for (const [x, z, r, g] of [[-0.085, 0.03, 0.042, 0], [-0.045, -0.055, 0.04, 1], [-0.105, -0.03, 0.038, 2]]) m.em(x, 0.035, z, () => m.superficie("pao", (u, v) => {
    const a = u * 2 * PI2, b = (v - 0.5) * PI2;
    return [cos(a) * cos(b) * r * 1.25, sin(b) * r * 0.72 + 4e-3 * ruido(cos(a) * 3, b * 3, g), -sin(a) * cos(b) * r];
  }, { nu: 36, nv: 22, gu: 5, gv: 3, ciclo: true }), [0, g * 0.7, 0.1]);
  m.em(0.06, 0.032, 0.075, () => {
    m.em(0, 0, 0, () => {
      m.revolve("vid", [[0, 0], [0.029, 0], [0.032, 4e-3], [0.032, 0.105], [0.026, 0.118]], { seg: 40, gi: false });
      m.revolve("caf", [[0, 4e-3], [0.029, 4e-3], [0.029, 0.034], [0, 0.03]], { seg: 36, gi: false });
      m.revolve("ou", [[0.028, 0.116], [0.029, 0.118], [0.029, 0.138], [0, 0.14]], { seg: 40, gi: false });
      m.superficie("etq", (u, v) => {
        const a = (u - 0.5) * 2.4;
        return [sin(a) * 0.0325, 0.045 + 0.045 * v, cos(a) * 0.0325];
      }, { nu: 20, nv: 1, gi: false });
    }, [0, 0, -H2 + 0.12]);
  }, [0, 0.25, 0]);
  m.em(0.02, 0.05, -0.04, () => m.superficie("tb", (u, v) => {
    const a = (u - 0.5) * 2, b = (v - 0.5) * 2, e = min(1, (1 - max(abs(a), abs(b))) * 3);
    const r1 = 1 - Math.sqrt((ruido(a * 2.1 + 1, b * 2.6, 2) * 1.6) ** 2 + 0.03), r2 = 1 - Math.sqrt((ruido(a * 3.9, b * 3.4, 5) * 1.7) ** 2 + 0.05);
    return [a * 0.15 * (0.9 + 0.2 * ruido(b * 3, 1)) - 0.02, 0.01 + 0.115 * pow(max(0, e), 0.6) * (0.22 + 0.6 * max(0, r1) ** 1.6 + 0.25 * max(0, r2) ** 2) - 0.02 * (1 - e), -b * 0.105 * (0.9 + 0.2 * ruido(a * 3, 4))];
  }, { nu: 110, nv: 90, gu: 8, gv: 7, dupla: true, esc: [0.4, 0.3] }));
  return feito(m, { vm: pl("#b01c1f", 0.28, { dupla: 1 }), pao: { cor: "#c98f4a", rug: 0.7, det: "cimento", detE: 0.03, detA: 0.4 }, vid: { cor: "#e4ebe8", rug: 0.05, vidro: 1, op: 0.16, dupla: 1 }, caf: { cor: "#4a2a17", rug: 0.9, det: "cimento" }, ou: pl("#b8952e", 0.3), etq: { cor: "#e4dcd2", rug: 0.5 }, tb: { cor: "#dcdbd5", rug: 0.96, det: "linho", detA: 0.9, pelo: 0.4, dupla: 1 } });
}
function raquete() {
  const m = new Molde("mae_raq");
  m.em(-0.1, 0, 0.022, () => {
    m.superficie("pt", (u, v) => {
      const a = u * 2 * PI2, x = 0.21 * v, r = 0.0145 * (1 - 0.25 * sin(v * PI2)) + 2e-3 * (v > 0.9 ? 1 : 0);
      return [x, sin(a) * r, cos(a) * r * 0.85];
    }, { nu: 28, nv: 24, gu: 6, gv: 4, ciclo: true, inv: true });
    m.superficie("az", (u, v) => {
      const a = u * 2 * PI2, x = 0.205 + 0.07 * v, r = 0.012 + 0.02 * v * v;
      return [x, sin(a) * r, cos(a) * 0.0105];
    }, { nu: 28, nv: 10, gi: false, ciclo: true, inv: true });
    m.em(0.372, 0, 0, () => {
      m.tubo("az", Array.from({ length: 48 }, (_, i) => {
        const a = i / 48 * 2 * PI2;
        return [cos(a) * 0.108, sin(a) * 0.1, 0];
      }), 95e-4, { fechado: true, n: 140, lados: 14 });
      for (let i = -9; i <= 9; i++) {
        const q2 = i / 9.6, x = q2 * 0.108, y = Math.sqrt(1 - q2 * q2) * 0.1;
        m.tubo("te", [[x, -y, 0], [x, y, 0]], 55e-5, { reto: true, lados: 4, tampa: false });
        m.tubo("te", [[-Math.sqrt(1 - q2 * q2) * 0.108, q2 * 0.1, 2e-3], [Math.sqrt(1 - q2 * q2) * 0.108, q2 * 0.1, 2e-3]], 55e-5, { reto: true, lados: 4, tampa: false });
      }
      for (let k = 0; k < 4; k++) m.tubo("az", [[(k - 1.5) * 0.045, -0.085 * Math.cos((k - 1.5) * 0.42), 3e-3], [(k - 1.5) * 0.052 + 0.012, 0, 4e-3], [(k - 1.5) * 0.045, 0.085 * Math.cos((k - 1.5) * 0.42), 3e-3]], 22e-4, { n: 16, lados: 7 });
    });
  });
  return feito(m, { az: pl("#1a73ac", 0.3), pt: pl("#161618", 0.45), te: metal("#b9babb", 0.35) });
}
function caixaAberta({ pend: pend2 = false } = {}) {
  const m = new Molde("mae_cxa" + (pend2 ? 1 : 0));
  const w2 = 0.052, h = 0.096, p = 0.042;
  m.face("fu", [-w2 / 2, -h / 2, 12e-4], [w2, 0, 0], [0, h, 0], { gi: false, nu: 1, nv: 1 });
  for (const s of [-1, 1]) m.caixa("cz", [4e-3, h, 6e-3], [s * w2 / 2, 0, 2e-3], { r: 1e-3, gi: false });
  for (const s of [-1, 1]) m.caixa("cz", [w2, 4e-3, 6e-3], [0, s * h / 2, 2e-3], { r: 1e-3, gi: false });
  const r = alea(3);
  for (let k = 0; k < 4; k++) m.tubo(["f1", "f2", "f3", "f1"][k], [[-0.014 + 9e-3 * k, 0.03, 3e-3], [-0.01 + 8e-3 * k, 0.012, 0.012 + 6e-3 * r()], [-4e-3 + 4e-3 * k, -0.012 - 0.01 * r(), 0.01 + 0.01 * r()], [2e-3 * k, pend2 ? -0.046 : 4e-3, pend2 ? 0.018 : 4e-3]], 14e-4, { n: 18, lados: 7 });
  if (pend2) m.em(4e-3, -0.064, 0.016, () => {
    m.caixa("br", [0.026, 0.046, 0.022], [0, 0, 0], { r: 3e-3, s: 2, gi: false });
    m.caixa("br", [0.018, 0.03, 4e-3], [0, 0, 0.012], { r: 2e-3, s: 2, gi: false });
  }, [0.2, 0.1, 0.35]);
  return feito(m, { fu: { cor: "#1f1d1b", rug: 0.95 }, cz: { cor: "#6a6258", rug: 0.9 }, f1: pl("#1c5f3a", 0.4), f2: pl("#17181a", 0.4), f3: pl("#b32a22", 0.4), br: pl("#d9d8d2", 0.35) });
}
var H22 = Math.PI / 2;
function banquinho() {
  const m = new Molde("mae_banq"), h = 0.47;
  m.L = 0.09;
  m.revolve("ass", [[0, h - 0.03], [0.14, h - 0.03], [0.15, h - 0.024], [0.153, h - 0.012], [0.148, h - 1e-3], [0.12, h + 4e-3], [0, h - 2e-3]], { seg: 72, gs: 14 });
  m.revolve("cro", [[0.151, h - 0.032], [0.1565, h - 0.03], [0.1575, h - 0.018], [0.1545, h - 0.01], [0.152, h - 0.016]], { seg: 72, gi: false });
  for (let i = 0; i < 4; i++) {
    const a = i * H22 + 0.6, c = cos(a), s = sin(a);
    m.tubo("cro", [[c * 0.115, h - 0.034, s * 0.115], [c * 0.135, h * 0.5, s * 0.135], [c * 0.178, 0.014, s * 0.178]], 95e-4, { n: 26, lados: 14 });
    m.em(c * 0.178, 0, s * 0.178, () => m.cilindro("bor", 0.013, 0.02, { gi: false, seg: 18 }));
  }
  m.tubo("cro", Array.from({ length: 36 }, (_, i) => {
    const a = i / 36 * 2 * PI2;
    return [cos(a) * 0.142, h * 0.4, sin(a) * 0.142];
  }), 65e-4, { fechado: true, n: 90, lados: 10 });
  return feito(m, { ass: { cor: "#8f1f28", rug: 0.38, det: "couro", f0: 0.05 }, cro: metal("#8f8f8e", 0.32), bor: pl("#151515", 0.7) });
}
var ventilPe = () => ventilador({ d: 0.5, h: 0.56, coluna: 0.6, id: "mae_ventpe", cor: { cor: "#121214", rug: 0.35, det: "plastico", f0: 0.05 }, marcaN: "mondial" });
function potePlastico() {
  const m = new Molde("mae_pp");
  m.L = 0.08;
  m.caixa("pl", [0.225, 0.17, 0.165], [0, 0.086, 0], { r: 0.022, s: 6 });
  m.caixa("pl", [0.24, 0.02, 0.18], [0, 0.176, 0], { r: 8e-3, s: 4 });
  m.caixa("pl", [0.205, 6e-3, 0.145], [0, 0.188, 0], { r: 3e-3, s: 3 });
  return feito(m, { pl: pl("#e4dfd4", 0.38) });
}
function panelaArroz() {
  const m = new Molde("mae_pan");
  m.L = 0.08;
  m.revolve("al", [[0, 0], [0.098, 1e-3], [0.106, 8e-3], [0.108, 0.092], [0.112, 0.095], [0.11, 0.097], [0.105, 0.094], [0.103, 0.01], [0, 8e-3]], { seg: 72, gs: 12, gi: true });
  m.superficie("arr", (u, v) => {
    const a = u * 2 * PI2, r2 = 0.103 * v;
    return [cos(a) * r2, 0.07 + 0.012 * (1 - v * v) + 4e-3 * ruido(cos(a) * r2 * 60, sin(a) * r2 * 60) + 2e-3 * ruido(cos(a) * r2 * 210, sin(a) * r2 * 210), -sin(a) * r2];
  }, { nu: 160, nv: 50, gu: 10, gv: 3, ciclo: true, inv: true });
  const r = alea(5);
  for (let i = 0; i < 260; i++) {
    const a = r() * 6.28, q2 = 0.098 * Math.sqrt(r());
    m.em(cos(a) * q2, 0.076 + 0.01 * (1 - (q2 / 0.1) ** 2) + 2e-3 * r(), sin(a) * q2, () => m.esfera("arr", 17e-4, { seg: 6, gi: false }), [r() * 0.8, r() * 3, 0], [2.4, 0.8, 0.8]);
  }
  for (const s of [-1, 1]) m.em(s * 0.118, 0.078, 0, () => m.caixa("cabo", [0.045, 0.022, 0.034], [0, 0, 0], { r: 8e-3, s: 4, gi: false }));
  return feito(m, { al: metal("#b9b9b6", 0.34), arr: { cor: "#e9e4d4", rug: 0.7 }, cabo: pl("#141414", 0.5) });
}
function placaCega() {
  const m = new Molde("mae_cega");
  m.caixa("b", [0.077, 0.117, 6e-3], [0, 0, 3e-3], { r: 25e-4, s: 3, L: 0.06 });
  for (const y of [-0.041, 0.041]) m.em(0, y, 6e-3, () => m.cilindro("p", 32e-4, 12e-4, { gi: false, seg: 16 }), [H22, 0, 0]);
  return feito(m, { b: { cor: "#d9d5ca", rug: 0.6, det: "pintura", suj: 0.4 }, p: pl("#6a6862", 0.5) });
}
function carregador() {
  const m = new Molde("mae_carr");
  m.caixa("b", [0.026, 0.028, 0.04], [0, 0, 0.034], { r: 5e-3, s: 4, gi: false });
  m.tubo("b", [[0, -4e-3, 0.054], [6e-3, -0.01, 0.09], [0.03, -0.075, 0.12], [0.055, -0.15, 0.15], [0.02, -0.205, 0.165], [-0.03, -0.19, 0.16], [-0.02, -0.15, 0.15]], 19e-4, { n: 110, lados: 8 });
  return feito(m, { b: pl("#e6e4dc", 0.4) });
}

// v2/js/casas/mae_casa.js
var mae_casa_exports = {};
__export(mae_casa_exports, {
  D: () => D,
  E: () => E,
  ESC: () => ESC,
  H: () => H3,
  LAMP: () => LAMP,
  POCO: () => POCO,
  VIGA: () => VIGA,
  W: () => W,
  cortinaNo: () => cortinaNo,
  escada: () => escada,
  fechoForro: () => fechoForro,
  fora: () => fora,
  poco: () => poco,
  quartinho: () => quartinho,
  quarto: () => quarto,
  rebocoCanto: () => rebocoCanto,
  teto: () => teto,
  vaos: () => vaos
});
var { PI: PI3, sin: sin2, cos: cos2, abs: abs2, max: max2, min: min2 } = Math;
var H23 = PI3 / 2;
var W = 4.69;
var D = 4.93;
var H3 = 2.86;
var E = 0.14;
var VIGA = { z: 2.39, l: 0.17, y: 2.56 };
var POCO = { x: 2.67, z: 1.04 };
var ESC = { x: 3.33, l: 0.78, n: 14 };
var LAMP = [{ x: 4, z: 4.05, on: 1 }, { x: 3.55, z: 1.22, on: 1 }, { x: 1.5, z: 3.72, on: 0 }];
function ponto(m, x, z, { on = 0, solto = true, s = 1 } = {}) {
  const r = alea(s * 13 + 5);
  m.em(x, H3, z, () => {
    m.caixa("grade", [0.375, 4e-3, 0.105], [0, -1e-3, 0], { r: 1e-3, gi: false });
    for (let i = 0; i < 22; i++) m.caixa("grade2", [35e-4, 4e-3, 0.1], [-0.18 + i * 0.0172, -4e-3, 0], { r: 5e-4, s: 1, gi: false });
    m.em(0, -65e-4, 0, () => m.cilindro("buraco", 0.036, 2e-3, { gi: false, seg: 24 }));
    for (let k = 0; k < 7; k++) {
      const p = [], a0 = r() * 6.28, q2 = 0.05 + 0.05 * r();
      for (let i = 0; i < 9; i++) {
        const t = i / 8, a = a0 + t * (5 + 4 * r());
        p.push([cos2(a) * q2 * sin2(t * PI3) * (0.6 + 0.6 * r()), -4e-3 - sin2(t * PI3) * (0.05 + 0.09 * r()), sin2(a) * q2 * sin2(t * PI3) * 0.8]);
      }
      m.tubo(["fp", "fb", "fa", "fb"][k % 4], p, 16e-4, { n: 50, lados: 6 });
    }
    if (!solto) return;
    const L = on ? 0.2 : 0.27;
    for (const a of [-1, 1]) m.tubo("fp", [[a * 0.012, -0.02, 0], [a * 0.03 + 0.01, -0.09, 0.01], [-a * 0.012, -0.15, 4e-3], [a * 4e-3, -L, 0]], 17e-4, { n: 36, lados: 6 });
    m.em(0, -L - 0.052, 0, () => {
      m.revolve("soq", [[0, 0.056], [0.013, 0.055], [0.0165, 0.048], [0.0175, 4e-3], [0.0165, 0]].reverse(), { seg: 30, gi: false });
      m.revolve(on ? "bulbo" : "bulbo0", [[0, -0.094], [0.014, -0.0915], [0.0255, -0.08], [0.03, -0.062], [0.029, -0.046], [0.0225, -0.024], [0.0165, -6e-3], [0.016, 2e-3]], { seg: 40, gi: false });
    });
    if (on) m.luz({ tipo: 1, g: 0, p: [0, -L - 0.115, 0], n: [0, -1, 0], a: -0.985, b: -0.8, c: [0.72, 0.72, 0.72], r: 0.03 });
  }, [0, H23 * 0, 0]);
}
var LUZM = { grade: { cor: "#1b1b1a", rug: 0.7, det: "cimento" }, grade2: pl("#232322", 0.6), buraco: { cor: "#050505", rug: 1 }, fp: pl("#141414", 0.45), fb: pl("#c9bd98", 0.5), fa: pl("#6a5a34", 0.5), soq: pl("#c9c4b4", 0.5), bulbo0: { cor: "#e2e2de", rug: 0.35 }, bulbo: { cor: "#fff", emi: "#ffffff", emiI: 9 } };
function teto() {
  const m = new Molde("teto");
  m.L = 0.17;
  const lv = 0.112, pas = 0.492, x0 = 0.175, J = [];
  for (let k = 0; k < 10; k++) J.push(x0 + k * pas);
  const fx = (a2, b, i) => {
    const z0 = a2 < POCO.x - 0.02 ? POCO.z : 0;
    const w2 = b - a2;
    m.face("lajota", [b, H3, z0], [0, 0, D - z0], [-w2, 0, 0], { uv: [i * 0.37 % 1, 4e-3], ev: 0.522 / w2, L: 0.17, nv: 2 });
  };
  let a = 0;
  J.forEach((j, i) => {
    const z0 = j < POCO.x - 0.02 ? POCO.z : 0;
    if (j - lv / 2 - a > 0.02) {
      if (a < POCO.x && j - lv / 2 > POCO.x + 0.02) {
        fx(a, POCO.x, i);
        fx(POCO.x, j - lv / 2, i + 20);
      } else fx(a, j - lv / 2, i);
    }
    m.caixa("vigota", [lv, 0.014, D - z0], [j, H3 - 1e-3, (D + z0) / 2], { r: 3e-3, s: 2, faces: "xXy", L: 0.17, disp: (x, y, z) => 12e-4 * ruido(x * 30, z * 14, i) });
    a = j + lv / 2;
  });
  if (W - a > 0.01) fx(a, W, 11);
  m.caixa("viga", [W, H3 - VIGA.y, VIGA.l], [W / 2, (H3 + VIGA.y) / 2, VIGA.z], { r: 0.012, s: 2, faces: "yZz", veio: "x", L: 0.15, disp: (x, y, z) => 6e-3 * ruido(x * 7, y * 11, z * 9 + 2) + 25e-4 * ruido(x * 26, y * 24, z * 22) });
  LAMP.forEach((l, i) => ponto(m, l.x, l.z, { on: l.on, s: i + 1 }));
  ponto(m, 1.23, 1.52, { solto: false, s: 7 });
  return fechaCom(m, { lajota: { ...M.lajota, esc: [0.6, 0.53] }, vigota: M.vigota, viga: M.caiado_r, ...LUZM });
}
var fechoForro = (m, h) => {
  const { x: X, z: Z } = POCO, y1 = H3 + 2.12, g = "gesso";
  m.face(g, [X - 0.022, h, Z - 0.022], [0.022 - X, 0, 0], [0, y1 - h, 0], { L: 0.2 });
  m.face(g, [X - 0.022, h, 0], [0, 0, Z], [0, y1 - h, 0], { L: 0.2 });
  m.face(g, [X, h, Z], [0, 0, -0.022], [-X, 0, 0], { L: 0.2 });
  m.face(g, [X, h, 0], [0, 0, Z], [-0.022, 0, 0], { L: 0.2, nu: 1 });
  m.face(g, [0, 2.44, 0.02], [X, 0, 0], [0, y1 - 2.44, 0], { L: 0.2 });
  m.face(g, [0, 2.44, 0], [X, 0, 0], [0, 0, 0.02], { L: 0.2, nv: 1 });
  const { x: Xs, l, n } = ESC, a = H3 / n, p = Xs / n;
  for (let i = 0; i < n - 1; i++) {
    const x = Xs - i * p, y2 = (i + 1) * a;
    m.caixa("carvalho", [p + 0.03, 0.034, l + 0.012], [x - p / 2 + 0.015, y2 + 0.017, l / 2 + 7e-3], { r: 4e-3, s: 3, veio: "z", L: 0.12 });
    m.face(g, [x + 0.0105, y2 - a + (i ? 0.034 : 0), l + 2e-3], [0, 0, -l], [0, a - (i ? 0.034 : 0), 0], { L: 0.2, nv: 1 });
  }
  const y = (t) => (Xs - t) / p * a + a * 0.6, z = l - 0.028, P2 = (t) => [t, y(t) + 0.9, z], b = 0.32;
  m.tubo("preto_liso", [P2(Xs - 0.08), P2(b)], 0.017, { reto: true, lados: 16, n: 4 });
  for (let i = 0; i < n - 1; i++) {
    const t = Xs - (i + 0.5) * p;
    if (t < b) break;
    const yb2 = (i + 1) * a + 0.034;
    m.tubo("preto_liso", [[t, yb2, z], [t, y(t) + 0.89, z]], 65e-4, { reto: true, lados: 10 });
    m.em(t, yb2, z, () => m.cilindro("preto_liso", 0.016, 4e-3, { gi: false, seg: 20 }));
  }
};
var TIJ = { ...M.tijolo, cor: "#b9826b", esc: [2.3, 2.3] };
var CINZ = { tex: "concreto", cor: "#8d9296", esc: [0.9, 0.9], rug: 1.2, det: "cimento", detA: 1 };
function poco() {
  const m = new Molde("mae_poco"), { x: X, z: Z } = POCO, c = 0.42, y0 = H3 + c, y1 = H3 + 2.15, Xe = -2.6;
  m.L = 0.22;
  const cinta = (p, u, L, s) => m.superficie("cinz", (a, v) => {
    const q2 = a * L, k = 6e-3 * ruido(q2 * 4, v * 3, s) + 25e-4 * ruido(q2 * 19, v * 14, s);
    return [p[0] + u[0] * q2 - u[2] * k, H3 + v * c + (v > 0.99 ? 0.012 * ruido(q2 * 8, s) : 0), p[2] + u[2] * q2 + u[0] * k];
  }, { nu: 90, nv: 14, gu: 10, gv: 2, esc: [L, c] });
  cinta([X, 0, Z], [-1, 0, 0], X, 2);
  cinta([X, 0, 0], [0, 0, 1], Z, 5);
  m.face("tij", [X, y0, Z], [-X, 0, 0], [0, y1 - y0, 0], {});
  m.face("tij", [X, y0, 0], [0, 0, Z], [0, y1 - y0, 0], {});
  m.superficie("alu", (u, v) => {
    const z = 0.6 + 0.235 * u + 6e-3 * ruido(v * 5, 1), y = H3 + 0.06 + 0.135 * v + 0.01 * ruido(u * 4, 3);
    return [X - 0.01 - 35e-4 * abs2(ruido(u * 13, v * 11, 4)), y, z];
  }, { nu: 60, nv: 44, gi: false, dupla: true });
  const bei = (x) => 2.6 + 0.045 * ruido(x * 2.6, 1) + 0.022 * ruido(x * 9, 4) + 8e-3 * ruido(x * 31, 6) - 0.1 * Math.exp(-((x - 2.25) ** 2) / 0.05);
  m.superficie("tij", (u, v) => {
    const x = 2e-3 + u * (X + 0.05), b = bei(x);
    return [x, b + (H3 + 2e-3 - b) * v, 5e-3];
  }, { nu: 280, nv: 8, gu: 14, gv: 2, uvp: (p) => [p[0], p[1]] });
  m.superficie("mas", (u, v) => {
    const x = 2e-3 + u * (X + 0.05), b = bei(x), k = 0.018 + 0.03 * abs2(ruido(x * 7, 9));
    return [x, b - 0.014 + (k + 0.014) * v, 62e-4 + 5e-3 * sin2(v * PI3) + 15e-4 * ruido(x * 40, v * 4)];
  }, { nu: 320, nv: 8, gi: false, esc: [X, 0.05] });
  m.superficie("cinz", (u, v) => {
    const b = 2.52 + 0.03 * ruido(u * 3, 7), x = 2.1 + 0.34 * u + 0.01 * ruido(v * 5, u > 0.5 ? 2 : 3) * (u < 0.05 || u > 0.95 ? 1 : 0);
    return [x, b + (H3 + c - b) * v, 85e-4 + 3e-3 * ruido(u * 9, v * 11)];
  }, { nu: 40, nv: 50, gu: 3, gv: 3, esc: [0.34, 0.7] });
  m.face("tij", [Xe, H3, -1e-3], [X - Xe, 0, 0], [0, y1 - H3, 0], {});
  m.face("bruto", [Xe, H3 - 2e-3, Z + 0.6], [-0.02 - Xe, 0, 0], [0, 0, -Z - 0.6], {});
  m.face("reb", [Xe, H3, Z + 0.6], [0, 0, -Z - 0.6], [0, 0.95, 0], {});
  m.face("reb", [-1.1, H3, Z + 0.02], [-1.5, 0, 0], [0, 0.9, 0], {});
  m.em(-1.45, H3, 0.34, () => {
    for (const q2 of [0, 1]) {
      m.caixa("pla", [0.045, 0.72, 0.62], [-q2 * 0.1, 0.4, 0], { r: 0.012, s: 4, gi: false });
      for (const z of [-1, 1]) m.em(-q2 * 0.1 + 0.04, 0.4, 0, () => m.caixa("pla", [0.022, 0.74, 0.04], [0, 0, 0], { r: 6e-3, s: 3, gi: false }), [z * 0.62, 0, 0]);
    }
  });
  const ty = (x) => y1 - 0.05 - 0.1 * (X - x);
  m.superficie("fib", (u, v) => {
    const x = Xe - 0.3 + (X + 0.1 - Xe + 0.3) * u, z = -0.05 + (Z + 0.75) * v;
    return [x, ty(x) + 0.024 * sin2(z * 2 * PI3 / 0.177), z];
  }, { nu: 30, nv: 150, gu: 14, gv: 5, dupla: true, esc: [X - Xe, Z] });
  for (let i = 0; i < 5; i++) {
    const x = X - 0.35 - i * 1.05;
    m.caixa("ripa", [0.055, 0.075, Z + 0.7], [x, ty(x) - 0.066, (Z + 0.7) / 2], { r: 4e-3, s: 2, veio: "z", L: 0.3 });
  }
  m.face("ceu", [Xe - 1.2, H3 - 0.4, Z + 1.5], [0, 0, -Z - 3], [0, 3.2, 0], { gi: false, nu: 1, nv: 1 });
  m.luz({ tipo: 0, g: 7, p: [Xe + 0.25, H3 + 1.35, 0.55], u: [0, 0, 0.5], v: [0, 0.45, 0], n: [0.92, -0.39, 0], c: [13, 13.6, 14.6], area: 0.9, r: 0.05 });
  m.luz({ tipo: 0, g: 7, p: [0.9, y1 - 0.42, 0.52], u: [1.5, 0, 0], v: [0, 0, 0.42], n: [0, -1, 0], c: [0.55, 0.52, 0.46], area: 2.5, r: 0.05 });
  return fechaCom(m, { bruto: M.bruto, tij: TIJ, mas: { cor: "#a59f94", rug: 0.95, det: "cimento", detA: 1 }, cinz: CINZ, alu: { cor: "#cfd3d8", rug: 0.24, met: 1, dupla: 1 }, reb: { cor: "#c9b58f", rug: 0.95, det: "cimento", detA: 1, suj: 0.4 }, pla: pl("#e8e8e6", 0.4), fib: { cor: "#b7ad97", rug: 0.92, det: "cimento", detA: 0.8, dupla: 1 }, ripa: { tex: "dono_ambar", cor: "#a5673f", esc: [0.7, 0.7], rug: 1, det: "madeira" }, ceu: { cor: "#000", rug: 1, emi: "#e6f1fb", emiI: 3, grupo: 7 } });
}
function escada() {
  const m = new Molde("mae_escada"), { x: X, l, n } = ESC, h = H3 / n, p = X / n, w2 = 0.15, s = new Shape();
  m.L = 0.16;
  const k = h / p, q2 = w2 * Math.hypot(1, k);
  s.moveTo(X, 0);
  s.lineTo(X, h);
  for (let i = 1; i < n; i++) {
    s.lineTo(X - i * p, i * h);
    s.lineTo(X - i * p, (i + 1) * h);
  }
  s.lineTo(2e-3, H3);
  s.lineTo(2e-3, H3 - q2 - 0.02);
  s.lineTo(X - q2 / k - 0.02, 0);
  s.closePath();
  m.extrude("cal", s, l - 4e-3, { b: 4e-3, s: 2, L: 0.16, z: 2e-3 });
  const r = alea(8);
  for (let i = 0; i < n - 1; i++) {
    const a = X - i * p, b = a - p, y = (i + 1) * h;
    m.superficie("piso", (u, v) => {
      const x = a + 3e-3 - u * (p + 1e-3), z = 6e-3 + (l - 0.01) * v;
      return [x, y + 45e-4 + 22e-4 * ruido(x * 22, z * 18, i) - 5e-3 * max2(0, 0.1 - u) * 10 * abs2(ruido(z * 14, i)), z];
    }, { nu: 14, nv: 36, gu: 2, gv: 5, inv: true, esc: [p, l] });
    m.superficie("esp", (u, v) => {
      const y0 = y - h + 4e-3, z = 8e-3 + (l - 0.014) * u;
      return [a + 62e-4 + 2e-3 * ruido(z * 17, (y0 + v * h) * 19, i + 5), y0 + v * (h - 2e-3), z];
    }, { nu: 30, nv: 9, gu: 5, gv: 2, inv: true, esc: [l, h] });
  }
  for (let i = 0; i < 7; i++) m.em(X + 0.01 + 0.05 * r(), 0, 0.08 + 0.62 * r(), () => m.esfera("cal", 0.01 + 0.016 * r(), { seg: 10, gi: false }), [0, r() * 3, 0], [1.5, 0.4, 1]);
  const p_ = fechaCom(m, { cal: M.caiado_r, piso: { ...M.vigota, cor: "#bdb6ad", suj: 0.3 }, esp: { ...M.vigota, cor: "#d3d3cd", suj: 0.25 } });
  return p_;
}
function vaos(C0, furos) {
  const m = new Molde("vaos");
  m.L = 0.15;
  for (const f of furos) C0.noVao(m, f, (w2, h) => {
    const e = E;
    if (f.tipo === "janela") {
      C0.requadro(m, w2, h, { par: "azul", es: e });
      m.caixa("marm", [w2 + 0.03, 0.02, e + 0.03], [0, 2e-3, -e / 2 + 0.014], { r: 4e-3, s: 3 });
    } else if (f.parede === "esq") {
      const b = 0.036, p = e + 0.02;
      for (const s of [-1, 1]) {
        m.caixa("mad", [b, h - 4e-3, p], [s * (w2 / 2 - b / 2), h / 2 - 2e-3, -p / 2 + 0.01], { r: 5e-3, s: 3, L: 0.2, veio: "y", disp: (x, y, z) => 16e-4 * ruido(y * 7, x * 40, s) });
        m.caixa("mad", [0.014, h - 0.05, 0.03], [s * (w2 / 2 - b - 6e-3), (h - 0.05) / 2, -0.075], { r: 3e-3, s: 2, gi: false, veio: "y" });
      }
      m.caixa("mad", [w2 - 2 * b + 4e-3, b, p], [0, h - b / 2, -p / 2 + 0.01], { r: 5e-3, s: 3, veio: "x" });
      m.caixa("soleira", [w2, 0.012, e + 0.01], [0, 0, -e / 2], { r: 2e-3 });
      for (const s of [-1, 1]) m.superficie("falha", (u, v) => {
        const y = v * (h + 0.02), k = 0.012 + 0.012 * abs2(ruido(y * 6, s, 2)) + 8e-3 * abs2(ruido(y * 21, s, 5));
        return [s * (w2 / 2 - 4e-3 + k * u), y, 16e-4 * (1 - u) + 4e-4];
      }, { nu: 3, nv: 120, gi: false, inv: s < 0 });
    } else {
      C0.requadro(m, w2, h, { par: "gesso", es: e });
      m.superficie("gesso", (u, v) => {
        const y = v * (h + 0.012);
        return [-w2 / 2 - 4e-3 - 0.01 * u - 6e-3 * ruido(y * 9, 2) * u, y, 3e-3 * (1 - u)];
      }, { nu: 3, nv: 90, gi: false, inv: false, dupla: true });
      m.caixa("soleira", [w2, 0.012, e + 0.01], [0, 0, -e / 2], { r: 2e-3 });
    }
  });
  return fechaCom(m, { azul: { ...M.azul }, gesso: { cor: "#e9e6dd", rug: 0.86, det: "cimento", detA: 0.5, suj: 0.3 }, marm: { tex: "calacatta", cor: "#d2ccc0", esc: [0.8, 0.8], rug: 1, f0: 0.05, det: "polido" }, mad: M.mad_v, soleira: M.rodape, falha: { cor: "#b7a98f", rug: 0.95, det: "cimento", detA: 1 } });
}
function fora(J) {
  const m = new Molde("fora_tras"), w2 = J.b - J.a, cx = (J.a + J.b) / 2, z0 = D + E, zf = z0 + 1.75, X0 = 1.62, X1 = 7.2;
  m.L = 0.5;
  for (let i = 0; i < 8; i++) {
    const x = J.a + w2 * (i + 0.5) / 8;
    m.tubo("gra", [[x, J.y0 - 0.02, z0 - 0.012], [x, J.y1 + 0.02, z0 - 0.012]], 75e-4, { reto: true, lados: 10 });
  }
  for (const y of [J.y0 + 0.42]) m.caixa("gra", [w2 + 0.04, 0.024, 6e-3], [cx, y, z0 - 0.012], { r: 1e-3, gi: false });
  m.face("parV", [X1, -0.6, zf], [X0 - X1, 0, 0], [0, 2.62, 0], { L: 0.4 });
  for (let i = 0; i < 3; i++) m.caixa("risco", [4e-3, 1.2 + 0.3 * i, 2e-3], [2.35 + i * 0.55, 1.2, zf - 1e-3], { r: 5e-4, s: 1, gi: false });
  m.superficie("telha", (u, v) => {
    const x = X1 - (X1 - X0) * u, z = zf - 0.22 + 0.9 * v;
    return [x, 2.02 + 0.3 * v + 0.022 * sin2(x * 36), z];
  }, { nu: 420, nv: 3, gu: 12, gv: 2, dupla: true });
  m.caixa("beiral", [X1 - X0, 0.09, 0.03], [(X0 + X1) / 2, 1.99, zf - 0.17], { r: 4e-3, L: 0.4 });
  m.face("chao", [X0, -0.6, z0], [0, 0, 1.75], [X1 - X0, 0, 0], {});
  m.face("parL", [X0, -0.6, z0], [0, 0, 1.75], [0, 3.2, 0], {});
  m.face("parL", [X1, -0.6, zf], [0, 0, -1.75], [0, 3.2, 0], {});
  m.face("ceu", [X1 + 4, 1, zf + 3], [X0 - X1 - 8, 0, 0], [0, 6, 0], { gi: false, nu: 1, nv: 1 });
  m.face("ceu2", [X0 - 4, 7, z0 - 0.1], [0, 0, 5], [X1 - X0 + 8, 0, 0], { gi: false, nu: 1, nv: 1 });
  m.luz({ tipo: 0, g: 7, p: [(X0 + X1) / 2, 4.6, z0 + 0.95], u: [(X1 - X0) / 2, 0, 0], v: [0, 0, 0.9], n: [0, -1, 0], c: [6.6, 6.9, 7.2], area: (X1 - X0) * 1.8, r: 0.05 });
  m.luz({ tipo: 0, g: 7, p: [cx, (J.y0 + J.y1) / 2, z0 + 0.1], u: [w2 / 2, 0, 0], v: [0, (J.y1 - J.y0) / 2, 0], n: [0, -0.22, -0.975], c: [4, 4.1, 4.15], area: w2 * (J.y1 - J.y0), r: 0.02 });
  return fechaCom(m, { gra: pl("#e4e3df", 0.4), parV: { cor: "#dba27a", rug: 0.9, det: "cimento", detA: 0.8, suj: 0.4 }, risco: { cor: "#8a5f45", rug: 1 }, telha: { cor: "#8f8a83", rug: 0.9, det: "cimento", dupla: 1 }, beiral: { cor: "#cfc4b4", rug: 0.9, det: "cimento" }, chao: { cor: "#9b978e", rug: 0.95, det: "cimento" }, parL: { cor: "#d9d2c6", rug: 0.9, det: "cimento" }, ceu: { cor: "#000", rug: 1, emi: "#dcebf8", emiI: 2.8, grupo: 7 }, ceu2: { cor: "#000", rug: 1, emi: "#9cc4ec", emiI: 2.3, grupo: 7 } });
}
var TETOQ = (m, x0, x1, z0, z1, h, eixo) => {
  const ao = eixo === "x", a0 = ao ? z0 : x0, a1 = ao ? z1 : x1;
  for (let a = a0; a < a1 - 0.02; a += 0.49) {
    const b = min2(a1, a + 0.4), c = min2(a1, a + 0.49);
    if (ao) {
      m.face("lajota", [x0, h, a], [x1 - x0, 0, 0], [0, 0, b - a], { uv: [a * 0.37 % 1, 4e-3], ev: 0.522 / (b - a) });
      if (c > b) m.caixa("vigota", [x1 - x0, 0.02, c - b], [(x0 + x1) / 2, h, (b + c) / 2], { r: 3e-3, faces: "yZz" });
    } else {
      m.face("lajota", [b, h, z0], [0, 0, z1 - z0], [a - b, 0, 0], { uv: [a * 0.37 % 1, 4e-3], ev: 0.522 / (b - a) });
      if (c > b) m.caixa("vigota", [c - b, 0.02, z1 - z0], [(b + c) / 2, h, (z0 + z1) / 2], { r: 3e-3, faces: "yXx" });
    }
  }
};
function quartinho(V) {
  const m = new Molde("viz_q"), z0 = D + E, xl = V.b + 0.015, xm = V.a - 0.01, X0 = -2.35, z1 = z0 + 2.05, zb = z1 + 0.1, h = 2.72, r = alea(9);
  m.L = 0.24;
  const pd = [0.5, 1.24], hp = 2.06;
  m.face("piso", [xm, 0, z1], [xl - xm, 0, 0], [0, 0, z0 - z1], {});
  m.face("porc", [X0, 0, z1], [xm - X0, 0, 0], [0, 0, z0 - z1], {});
  m.face("par", [xl, 0, z1], [0, 0, z0 - z1], [0, h, 0].map((v) => v), {});
  m.face("par", [xl, 0, z0], [0, 0, z1 - z0], [0, h, 0], {});
  TETOQ(m, xm, xl, z0, z1, h, "x");
  m.face("azulado", [X0, h, z0], [xm - X0, 0, 0], [0, 0, z1 - z0], {});
  m.caixa("vig", [0.13, 0.24, z1 - z0], [xm, h - 0.1, (z0 + z1) / 2], { r: 0.01, L: 0.2 });
  m.face("azulado", [X0, 0, z1], [0, 0, z0 - z1], [0, h, 0], {});
  const pb = [-1.92, -1.18];
  m.plano("par", [xl, 0, z1], [X0 - xl, 0, 0], [0, h, 0], { res: 0.1, furos: [[xl - pd[1], 0, xl - pd[0], hp], [xl - pb[1], 0, xl - pb[0], 2.08]] });
  m.plano("par", [X0, 0, z0], [xl - X0, 0, 0], [0, h, 0], { res: 0.1, furos: [[V.a - X0, 0, V.b - X0, V.y1]] });
  for (const [a, b, k] of [[...pd, "mad"], [...pb, "mog"]]) {
    for (const x of [a, b]) m.caixa(k, [0.045, hp, 0.13], [x + (x === a ? 0 : 0), hp / 2, z1 + 0.045], { r: 4e-3, s: 2, veio: "y" });
    m.caixa(k, [b - a + 0.045, 0.045, 0.13], [(a + b) / 2, hp + 0, z1 + 0.045], { r: 4e-3, s: 2, veio: "x" });
  }
  m.em(pd[0] + 0.02, 0, z1 - 0.01, () => {
    m.caixa("porta", [0.034, 2.03, 0.7], [0, 1.025, -0.35], { r: 3e-3, s: 2, veio: "y" });
    for (const f of [-1, 1]) m.caixa("ferro", [4e-3, 0.13, 0.022], [f * 0.018, 1.02, -0.655], { r: 1e-3, gi: false });
  }, [0, 0.1, 0]);
  m.em((pd[0] + pd[1]) / 2 - 0.02, 2.24, z1 - 8e-3, () => {
    for (const s of [-1, 1]) for (const [a, l, w2] of [[0.55, 0.085, 0.046], [-0.45, 0.065, 0.04]]) m.em(s * 0.04, sin2(a) * 0.038, 0, () => m.esfera("mad", 0.05, { seg: 18, gi: false }), [0, 0, s * a], [l / 0.05 * 0.62, w2 / 0.05 * 0.62, 0.12]);
    m.caixa("mad", [0.01, 0.075, 0.01], [0, 0, 0], { r: 3e-3, gi: false });
  });
  m.tubo("fio", [[0.86, h, z0 + 1.3], [0.88, h - 0.12, z0 + 1.31], [0.86, h - 0.24, z0 + 1.3]], 22e-4, { lados: 6 });
  m.em(0.86, h - 0.29, z0 + 1.3, () => {
    m.cilindro("fio", 0.016, 0.05, { gi: false });
    m.em(0, -0.045, 0, () => m.esfera("lamp", 0.027, { seg: 20, gi: false }));
  });
  const zf = zb + 1.25;
  m.face("cim", [-0.3, 0, zf], [2, 0, 0], [0, 0, zb - zf], {});
  m.face("tij", [1.7, 0, zf], [-2, 0, 0], [0, h, 0], {});
  m.face("cim", [1.34, 0, zb], [0, 0, zf - zb], [0, h, 0], {});
  m.face("tij", [-0.3, 0, zf], [0, 0, zb - zf], [0, h, 0], {});
  m.superficie("mas", (u, v) => [1.33 - 0.17 * u * (1 + 0.5 * ruido(v * 5, u * 2)), v * h, zf - 4e-3 - 4e-3 * ruido(u * 4, v * 9)], { nu: 16, nv: 80, gi: false, dupla: true });
  for (let i = 0; i < 9; i++) m.em(0.2 + r() * 1, 0.35 + r() * 1.7, zf - 4e-3, () => m.esfera("mas", 0.03, { seg: 12, gi: false }), [0, 0, r() * 3], [1 + 1.6 * r(), 0.4 + 0.5 * r(), 0.14]);
  m.tubo("ferro", [[0.35, 1.92, zf - 0.01], [0.62, 1.88, zf - 0.3]], 5e-3, { reto: true, lados: 8 });
  m.superficie("pano", (u, v) => [0.56 + 0.62 * u + 0.01 * sin2(v * 9), 7e-3 + 4e-3 * ruido(u * 7, v * 5), z1 - 0.05 - 0.42 * v + 0.01 * ruido(u * 4, 2)], { nu: 50, nv: 34, gu: 4, gv: 3, dupla: true });
  const vaso = (x, z, R3) => m.em(x, 0, z, () => {
    m.revolve("vaso", [[0, 4e-3], [R3 * 0.72, 0], [R3, R3 * 1.5], [R3 * 1.06, R3 * 1.52], [R3 * 0.98, R3 * 1.6], [R3 * 0.9, R3 * 1.45], [0, R3 * 1.35]], { seg: 32 });
    for (let i = 0; i < 26; i++) {
      const a = r() * 6.28, l = R3 * (1.3 + 1.4 * r()), y = R3 * 1.4;
      m.tubo("folha", [[0, y, 0], [cos2(a) * l * 0.45, y + l * 0.55, sin2(a) * l * 0.45], [cos2(a) * l, y + l * (0.15 + 0.3 * r()), sin2(a) * l]], 22e-4, { lados: 5, n: 10 });
    }
  });
  vaso(0.62, z1 - 0.22, 0.07);
  vaso(0.66, zb + 0.55, 0.085);
  const tenis = (k, x, z, g) => m.em(x, 0, z, () => {
    for (const s of [-1, 1]) m.em(s * 0.055, 0, 0, () => {
      m.superficie("sola", (u, v) => {
        const a = u * 2 * PI3;
        return [cos2(a) * (0.04 + 6e-3 * sin2(a)), 4e-3 + 0.022 * v, sin2(a) * 0.135];
      }, { nu: 36, nv: 3, gi: false, ciclo: true, inv: true });
      m.superficie(k, (u, v) => {
        const a = u * 2 * PI3, q2 = 1 - v, z2 = sin2(a), al = 0.03 + (z2 < 0 ? 0.075 : 0.075 - 0.05 * z2) * sin2(v * H23);
        return [cos2(a) * 0.04 * (q2 ** 0.45 * 0.9 + 0.1), al, z2 * 0.132 * (q2 ** 0.35 * 0.9 + 0.1) - 0.02 * v];
      }, { nu: 36, nv: 16, gi: false, ciclo: true, inv: true });
    });
  }, [0, g, 0]);
  tenis("t1", 1.08, zb + 0.3, 0.2);
  tenis("t2", 0.86, zb + 0.26, -0.3);
  const ya2 = 2, za = z1 - 0.42, xa = -1.02, xb = 0.18;
  m.tubo("ferro", [[xa, ya2, za], [xb, ya2, za]], 0.013, { reto: true, lados: 12 });
  for (const x of [xa, xb]) m.tubo("ferro", [[x, ya2, za], [x, 0, za]], 0.012, { reto: true, lados: 12 });
  const co = ["r1", "r3", "rf", "r1", "r0", "r6", "r5", "rf", "r3", "r1", "r4", "r5", "r6", "rf", "r0", "r1"];
  for (let i = 0; i < 16; i++) {
    const x = xb - 0.05 - i * 0.074, L = 0.8 + 0.62 * r();
    m.superficie(co[i], (u, v) => {
      const a = u * 2 * PI3, w_ = 0.21 * (0.5 + 0.5 * min2(1, v * 6)) * (1 + 0.06 * sin2(a * 5 + i) * v), t = 0.026 * (1 + 0.5 * sin2(a * 4 + i) * v);
      return [x + cos2(a) * t + 0.012 * sin2(v * 3 + i), ya2 - 0.05 - v * L, za + sin2(a) * w_];
    }, { nu: 52, nv: 22, gu: 4, gv: 4, ciclo: true, inv: true, dupla: true, esc: [0.7, L] });
    m.tubo("fio", [[x, ya2 + 0.014, za], [x, ya2 - 0.05, za]], 2e-3, { reto: true, lados: 6 });
    m.tubo("fio", [[x, ya2 - 0.1, za - 0.17], [x, ya2 - 0.045, za], [x, ya2 - 0.1, za + 0.17]], 4e-3, { lados: 6 });
  }
  m.em(pb[1] - 0.02, 0, z1 - 0.01, () => {
    m.caixa("mog", [0.034, 2.04, 0.7], [0, 1.03, -0.35], { r: 3e-3, s: 2, veio: "y" });
    for (const f of [-1, 1]) {
      m.caixa("inoxd", [4e-3, 0.16, 0.034], [f * 0.019, 1.02, -0.63], { r: 2e-3, gi: false });
      m.tubo("inoxd", [[f * 0.02, 1.05, -0.63], [f * 0.045, 1.05, -0.63], [f * 0.047, 1.05, -0.54]], 7e-3, { lados: 10, gi: false });
    }
  }, [0, -0.55, 0]);
  const zB = zb + 1.6;
  m.face("porc", [X0, 0, zB], [pb[1] + 0.3 - X0, 0, 0], [0, 0, zb - zB], {});
  m.face("azb", [pb[1] + 0.3, 0, zB], [X0 - pb[1] - 0.3, 0, 0], [0, h, 0], {});
  m.face("azb", [pb[1] + 0.3, 0, zb], [0, 0, zB - zb], [0, h, 0].map((v) => v), {});
  m.face("azb", [X0, 0, zB], [0, 0, zb - zB], [0, h, 0], {});
  m.face("azulado", [X0, h, zb], [pb[1] + 0.3 - X0, 0, 0], [0, 0, zB - zb], {});
  m.face("claro", [-1.35, 1.35, zB - 6e-3], [-0.62, 0, 0], [0, 0.72, 0], { gi: false, nu: 1, nv: 1 });
  for (const x of [-1.35, -1.66, -1.97]) m.caixa("inoxd", [0.03, 0.74, 0.02], [x, 1.71, zB - 0.012], { r: 2e-3, gi: false });
  m.caixa("past", [0.95, 0.84, 0.055], [-0.44, 0.42, z0 + 0.535], { r: 2e-3, L: 0.15 });
  m.caixa("past", [0.055, 0.84, 0.54], [0.03, 0.42, z0 + 0.28], { r: 2e-3, L: 0.15 });
  m.caixa("inoxd", [1, 0.03, 0.58], [-0.44, 0.856, z0 + 0.29], { r: 4e-3, s: 3 });
  m.luz({ tipo: 0, g: 7, p: [-1.66, 1.7, zB - 0.05], u: [0.3, 0, 0], v: [0, 0.35, 0], n: [0, -0.1, -0.99], c: [9, 9.4, 9.8], area: 0.42, r: 0.03 });
  m.luz({ tipo: 0, g: 7, p: [0.7, h - 0.04, zb + 0.6], u: [0.45, 0, 0], v: [0, 0, 0.4], n: [0, -1, 0], c: [2.3, 2, 1.55], area: 0.72, r: 0.03 });
  m.luz({ tipo: 0, g: 7, p: [-0.9, h - 0.04, z0 + 1], u: [0.5, 0, 0], v: [0, 0, 0.4], n: [0, -1, 0], c: [0.55, 0.58, 0.62], area: 0.8, r: 0.03 });
  const R2 = (c, x) => ({ cor: c, rug: 0.92, det: "linho", pelo: 0.3, dupla: 1, ...x }), P6 = { piso: { l: [0.6, 0.6], o: [0.05, 0.05], tipo: 0, rejunte: 3e-3, cor: "#8d8d8a", varia: 0.02 } };
  return fechaCom(m, { piso: { ...M.PISO, planar: 0 }, porc: { tex: "calacatta", cor: "#dfe2e4", esc: [1.2, 1.2], rug: 1, f0: 0.05, det: "polido", ...P6 }, par: { cor: "#dedad0", rug: 0.88, det: "cimento", detA: 0.6, suj: 0.3 }, azulado: { cor: "#ccd6dc", rug: 0.88, det: "pintura" }, vig: M.caiado_r, lajota: { ...M.lajota, esc: [0.6, 0.53] }, vigota: M.vigota, mad: M.mad_v, mog: { ...M.mad_v, cor: "#5a2a20" }, porta: { tex: "dono_mdf", cor: "#b98f4f", esc: [0.9, 0.9], rug: 1, det: "madeira", suj: 0.4 }, ferro: pl("#2a2622", 0.6), fio: pl("#17181a", 0.5), lamp: { cor: "#e6e6e2", rug: 0.3 }, cim: { ...M.bruto, cor: "#8d877c" }, tij: TIJ, mas: { cor: "#a79c8a", rug: 0.95, det: "cimento", detA: 1, dupla: 1 }, pano: R2("#d6d1c6"), vaso: pl("#1c1b1a", 0.7), folha: { cor: "#4f6a35", rug: 0.6 }, sola: pl("#d9d6ce", 0.6), t1: R2("#cfcac0"), t2: R2("#26262a"), r0: R2("#2b2b31"), r1: R2("#e4e0d6"), rf: { tex: "flor", cor: "#e8d6d2", esc: [0.5, 0.5], rug: 0.92, det: "linho", dupla: 1 }, r3: R2("#3f6f9e"), r4: R2("#1f3f7a"), r5: R2("#cdbf83"), r6: R2("#5f8f8c"), inoxd: metal("#c4c6c7", 0.3), azb: { tex: "calacatta", cor: "#eef1f3", esc: [1.2, 1.2], rug: 1, f0: 0.05, det: "polido", ...P6 }, claro: { cor: "#000", rug: 1, emi: "#e8f4fb", emiI: 2.6, grupo: 7 }, past: { cor: "#8b9096", rug: 0.25, f0: 0.05, piso: { l: [0.03, 0.03], o: [0, 0], tipo: 0, rejunte: 2e-3, cor: "#d9d9d6", varia: 0.55, parede: 1 } } });
}
function quarto(V) {
  const m = new Molde("viz_c"), x1 = -E, X0 = -3.45, z0 = 2.35, z1 = D + 0.05, h = 2.76;
  m.L = 0.3;
  m.face("piso", [X0, 0, z1], [x1 - X0, 0, 0], [0, 0, z0 - z1], {});
  TETOQ(m, X0, x1, z0, z1, h, "x");
  m.face("par", [X0, 0, z0], [x1 - X0, 0, 0], [0, h, 0], {});
  m.face("par", [x1, 0, z1], [X0 - x1, 0, 0], [0, h, 0], {});
  m.plano("par", [x1, 0, z0], [0, 0, z1 - z0], [0, h, 0], { res: 0.1, furos: [[V.a - z0, 0, V.b - z0, V.y1]] });
  const J = [2.72, 3.86, 1.12, 2.28];
  m.plano("par", [X0, 0, z1], [0, 0, z0 - z1], [0, h, 0], { res: 0.1, furos: [[z1 - J[1], J[2], z1 - J[0], J[3]]] });
  const mancha = (k, cx, cy, rx, ry, q2, s) => m.superficie(k, (u, v) => {
    const a = u * 2 * PI3, w2 = v * (1 + 0.3 * ruido(cos2(a) * 1.3, sin2(a) * 1.3, s) + 0.07 * ruido(cos2(a) * 3.2, sin2(a) * 3.2, s + 3) + 0.022 * ruido(cos2(a) * 9, sin2(a) * 9, s + 5));
    return [cx - cos2(a) * rx * w2, max2(0.02, cy + sin2(a) * ry * w2), z1 - q2];
  }, { nu: 260, nv: 4, gi: false, ciclo: true, dupla: true, esc: [rx * 2, ry * 2] });
  mancha("um", x1 - 1.15, 0.66, 0.72, 0.62, 1e-3, 1);
  mancha("ci", x1 - 1.28, 0.8, 0.4, 0.42, 18e-4, 4);
  mancha("ci", x1 - 0.62, 0.3, 0.3, 0.26, 18e-4, 8);
  mancha("cl", x1 - 1.18, 0.95, 0.16, 0.2, 24e-4, 6);
  m.em(X0 + 0.012, 1.62, z1 - 0.24, () => {
    m.caixa("pt", [0.02, 0.15, 0.22], [0, 0, 0], { r: 3e-3, gi: false });
    for (let i = 0; i < 7; i++) m.caixa("dj", [0.016, 0.075, 0.0165], [0.014, 0, -0.06 + i * 0.0178], { r: 15e-4, gi: false });
    for (let i = 0; i < 5; i++) m.tubo("pt", [[0.012, -0.07, -0.04 + i * 0.02], [0.03, -0.13, -0.02 + i * 0.012], [0.012, -0.17 - 0.02 * i, -0.03 + i * 0.01]], 22e-4, { lados: 6 });
  }, [0.06, 0, 0]);
  const zc = (J[0] + J[1]) / 2, wj = J[1] - J[0], yb2 = J[3] - 0.3;
  for (const y of [J[2], yb2, J[3]]) m.caixa("br", [0.05, 0.035, wj], [X0 - 0.03, y, zc], { r: 3e-3, gi: false });
  for (const z of [J[0], zc, J[1]]) m.caixa("br", [0.05, J[3] - J[2], 0.035], [X0 - 0.03, (J[2] + J[3]) / 2, z], { r: 3e-3, gi: false });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) {
    const cy = J[2] + 0.12 + i * 0.25, cz = J[0] + 0.14 + j * 0.285;
    for (let k = 0; k < 4; k++) {
      const a = k * H23 + PI3 / 4;
      m.tubo("pt", Array.from({ length: 14 }, (_, t) => {
        const q2 = t / 13, R2 = 0.13 * (1 - q2 * 0.8), b = a + q2 * 4.4;
        return [X0 - 0.075, cy + sin2(a) * 0.02 + sin2(b) * R2 * 0.62, cz + cos2(a) * 0.02 + cos2(b) * R2 * 0.62];
      }), 35e-4, { n: 30, lados: 6 });
    }
  }
  m.face("ceu", [X0 - 2.2, -0.5, z1 + 1.6], [0, 0, -6], [0, 4.8, 0], { gi: false, nu: 1, nv: 1 });
  m.face("vizp", [X0 - 1.7, -0.5, z1 + 0.8], [0, 0, -4], [0, 2, 0], {});
  m.face("telh", [X0 - 1.7, 1.5, z1 + 0.8], [0, 0, -4], [-0.5, 0.3, 0], {});
  m.tubo("inoxd", [[X0 + 0.07, 2.4, J[0] - 0.15], [X0 + 0.07, 2.4, J[1] + 0.45]], 0.011, { reto: true, lados: 12 });
  m.superficie("cort", (u, v) => {
    const z = J[1] - 0.16 + 0.56 * u, q2 = 1 - v;
    return [X0 + 0.07 + 0.034 * sin2(u * PI3 * 11) * (0.8 + 0.3 * q2) + 0.01 * sin2(u * 37), 2.44 - q2 * 2.1, z + 0.02 * q2 * sin2(u * 9)];
  }, { nu: 200, nv: 26, gu: 12, gv: 8, dupla: true, esc: [0.9, 2.1] });
  m.em(X0 + 0.78, 0, z1 - 1.02, () => {
    const w2 = 1.4, l = 1.92;
    m.caixa("box", [w2, 0.3, l], [0, 0.19, 0], { r: 0.02, s: 3, L: 0.2 });
    m.superficie("saia", (u, v) => {
      const a = u * 2 * PI3, k = 1 / max2(abs2(cos2(a)), abs2(sin2(a))), x = cos2(a) * k, z = -sin2(a) * k, o = 0.01 * sin2(u * 170) * (1 - v);
      return [x * (w2 / 2 + 0.014) + o * x, 0.24 + 0.17 * v + 0.05 * ruido(u * 9, 1) * (1 - v), z * (l / 2 + 0.014) + o * z];
    }, { nu: 400, nv: 8, gu: 24, gv: 2, ciclo: true, dupla: true });
    m.caixa("col", [w2 + 0.03, 0.24, l + 0.03], [0, 0.46, 0], { r: 0.055, s: 6, L: 0.16, disp: (x, y, z) => 0.012 * ruido(x * 4, y * 3, z * 4) + 5e-3 * ruido(x * 13, z * 13, 2) });
    m.superficie("col", (u, v) => {
      const x = w2 / 2 + 0.018 + 0.01 * ruido(u * 8, v * 3), z = (u - 0.5) * (l + 0.02);
      return [x + 6e-3 * sin2(u * 60) * (1 - v), 0.36 + 0.2 * v - 0.03 * ruido(u * 5, 3) * (1 - v), z];
    }, { nu: 120, nv: 12, gu: 9, gv: 2, inv: true, dupla: true, esc: [l, 0.22] });
    for (const [k, x, z, y, g] of [["fron", -0.32, 0.62, 0.63, 0.1], ["fron", 0.3, 0.66, 0.62, -0.15], ["azu", 0.22, 0.8, 0.72, 0.2]]) m.em(x, y, z, () => m.superficie(k, (u, v) => {
      const a = u * 2 * PI3, b = (v - 0.5) * PI3, q2 = abs2(cos2(b)) ** 0.5;
      return [Math.sign(cos2(a)) * abs2(cos2(a)) ** 0.6 * 0.3 * q2, sin2(b) * 0.075 * (1 + 0.25 * ruido(cos2(a) * 3, sin2(a) * 3, x * 9)), -Math.sign(sin2(a)) * abs2(sin2(a)) ** 0.6 * 0.2 * q2];
    }, { nu: 60, nv: 26, gu: 7, gv: 4, ciclo: true }), [-0.12, g, 0]);
  });
  m.tubo("br", Array.from({ length: 26 }, (_, i) => {
    const t = i / 25;
    return [-0.9 - 1 * t + 0.22 * sin2(t * 11), 6e-3, 4.35 - 0.9 * t + 0.24 * cos2(t * 13)];
  }), 35e-4, { n: 160, lados: 6 });
  m.luz({ tipo: 0, g: 7, p: [X0 + 0.05, (J[2] + J[3]) / 2, zc], u: [0, 0, wj / 2], v: [0, (J[3] - J[2]) / 2, 0], n: [0.985, -0.17, 0], c: [7.4, 7.6, 7.9], area: wj * (J[3] - J[2]), r: 0.03 });
  return fechaCom(m, { piso: { ...M.PISO, planar: 0 }, lajota: { ...M.lajota, esc: [0.6, 0.53] }, vigota: M.vigota, par: { cor: "#e4e0d6", rug: 0.88, det: "pintura", detA: 1, suj: 0.5 }, um: { tex: "concreto", cor: "#d3cdc1", esc: [1.1, 1.1], rug: 1.2, det: "cimento", dupla: 1 }, ci: { tex: "concreto", cor: "#a7a49d", esc: [0.6, 0.6], rug: 1.3, det: "cimento", detA: 1, dupla: 1 }, cl: { cor: "#d8e0e2", rug: 0.9, det: "cimento", dupla: 1 }, pt: pl("#1a1a1b", 0.5), dj: pl("#d6d4cd", 0.4), br: pl("#e6e6e2", 0.4), ceu: { cor: "#000", rug: 1, emi: "#e9f2fa", emiI: 3, grupo: 7 }, vizp: { cor: "#b98a68", rug: 0.95, det: "cimento" }, telh: { cor: "#c9c6bf", rug: 0.95, det: "cimento" }, inoxd: metal("#a9abad", 0.35), cort: { cor: "#9c1f22", rug: 0.93, det: "linho", pelo: 0.4, dupla: 1 }, box: { cor: "#1c1c1f", rug: 0.7, det: "linho" }, saia: { cor: "#6b1526", rug: 0.9, det: "linho", dupla: 1 }, col: { tex: "flor", cor: "#efe9dc", esc: [0.9, 0.9], rug: 0.95, det: "linho", pelo: 0.3, dupla: 1 }, fron: { tex: "flor", cor: "#dccbbb", esc: [0.5, 0.5], rug: 0.95, det: "linho", pelo: 0.3 }, azu: { cor: "#1f3f8a", rug: 0.95, det: "linho", pelo: 0.6 } });
}
function cortinaNo() {
  const m = new Molde("mae_no"), yn = -0.66;
  const cai = (x) => {
    const q2 = (x + 1) / 2 * 3 % 1, k = abs2(x) > 0.999 ? 0 : sin2(q2 * PI3);
    return -0.1 * k ** 0.8 * (abs2(x) < 0.34 ? 1.5 : 0.75);
  };
  const pano2 = (k, x0, x1, dz, nu) => m.superficie(k, (u, v) => {
    const q2 = 1 - v, x = x0 + (x1 - x0) * u, s = q2 ** 0.8, w2 = 0.415 * (1 - s) + 0.036 * s;
    return [x * w2, cai(x) * (1 - q2) + yn * q2 - 0.05 * sin2(q2 * PI3) * abs2(x) ** 1.5, 0.016 + dz + (0.01 * sin2(x * 34) * (0.4 + q2) + 5e-3 * sin2(x * 71 + 1)) + 0.03 * q2 * (1 - x * x)];
  }, { nu, nv: 60, gu: 8, gv: 7, dupla: true, esc: [0.42 * (x1 - x0), 0.66] });
  pano2("ren", -1, 1, 4e-3, 220);
  pano2("lar", -0.62, -0.1, -6e-3, 60);
  pano2("lar", 0.1, 0.62, -6e-3, 60);
  for (const x of [-1, -1 / 3, 1 / 3, 1]) m.em(x * 0.415, 0.012, 0.012, () => m.superficie("lis", (u, v) => {
    const a = u * 2 * PI3;
    return [(v - 0.5) * 0.056, sin2(a) * 0.019, cos2(a) * 0.015];
  }, { nu: 22, nv: 4, gi: false, ciclo: true, dupla: true }), [0, 0, x * 0.5]);
  m.em(4e-3, yn - 0.055, 0.05, () => m.superficie("lis", (u, v) => {
    const a = u * 2 * PI3, t = v - 0.5, R2 = 0.058 + 0.016 * Math.cos(t * PI3) - 22e-4 * sin2(v * 17 + a) + 6e-3 * ruido(cos2(a) * 3, sin2(a) * 3, v * 4);
    return [cos2(a) * R2 * 1.12, t * 0.15 + cos2(a) * 0.022, sin2(a) * R2 * 0.68];
  }, { nu: 70, nv: 44, gu: 7, gv: 4, ciclo: true, inv: true, esc: [0.4, 0.17] }), [0, 0, -0.45]);
  m.superficie("lis", (u, v) => {
    const q2 = 1 - v, x = (u - 0.5) * 2, w2 = 0.03 + 0.068 * min2(1, q2 * 2.6) - 4e-3 * q2;
    return [x * w2 + 0.018 * q2, yn - 0.1 - 0.6 * q2 + (0.045 * x + 0.02) * q2, 0.044 + 0.016 * sin2(x * 8) * (0.5 + q2) + 7e-3 * sin2(x * 21) - 0.012 * x * x];
  }, { nu: 110, nv: 44, gu: 4, gv: 7, dupla: true, esc: [0.25, 0.6] });
  return feito(m, { ren: { cor: "#cdb995", rug: 0.95, det: "tela", detE: 0.022, detA: 1, pelo: 0.3, dupla: 1, vidro: 1, op: 0.8 }, lar: { cor: "#d08a4e", rug: 0.95, det: "linho", pelo: 0.3, dupla: 1 }, lis: { cor: "#a87a4c", rug: 0.95, det: "linho", pelo: 0.35, dupla: 1 } });
}
function rebocoCanto() {
  const m = new Molde("mae_reb");
  m.L = 0.2;
  m.caixa("reb", [0.942, H3 - 4e-3, 35e-4], [0.471, H3 / 2 - 1e-3, 175e-5], { r: 8e-4, s: 1, L: 0.2 });
  return feito(m, { reb: M.reboco });
}

// v2/js/casas/mae_med.js
var MED = {
  "reboco": [[0.942, 2.856, 35e-4], [0.471, 1.429, 18e-4], [35e-4, 2.856, 0.942], [-18e-4, 1.429, 0.471]],
  "balcao": [[1.455, 0.941, 0.767], [0.7275, 0.4705, 0.3835], [0.767, 0.941, 1.455], [-0.3835, 0.4705, 0.7275]],
  "aereo": [[1.455, 0.89, 0.74], [0.7275, 1.825, 0.37], [0.74, 0.89, 1.455], [-0.37, 1.825, 0.7275]],
  "loucas": [[1.036, 0.71, 0.2462], [0.912, 0.373, 0.1449], [0.2462, 0.71, 1.036], [-0.1449, 0.373, 0.912]],
  "caixas": [[0.398, 0.424, 0.28], [4e-3, 0.212, 4e-3], [0.3994, 0.424, 0.2909], [42e-4, 0.212, 38e-4]],
  "paneleiro": [[0.803, 1.905, 0.3778], [15e-4, 1.3375, 0.1889], [0.3778, 1.905, 0.803], [-0.1889, 1.3375, 15e-4]],
  "geladeira": [[0.66, 1.68, 0.6419], [0, 0.84, 1e-3], [0.6419, 1.68, 0.66], [-1e-3, 0.84, 0]],
  "liquid": [[0.2049, 0.378, 0.181], [0.0145, 0.189, 25e-4], [0.181, 0.378, 0.2049], [-25e-4, 0.189, 0.0145]],
  "papel": [[0.23, 0.1193, 0.115], [0, 0.0596, -15e-4], [0.1559, 0.1193, 0.2453], [12e-4, 0.0596, 0]],
  "croche": [[0.141, 0.282, 0.117], [0.012, 0.142, 0], [0.1168, 0.282, 0.1531], [0, 0.142, 0.0181]],
  "fogao": [[0.76, 0.8842, 0.6396], [0, 0.4421, 0.0228], [0.6396, 0.8842, 0.76], [-0.0228, 0.4421, 0]],
  "calha": [[0.72, 0.0925, 0.052], [0, 0.0523, 0.03], [0.052, 0.0925, 0.72], [-0.03, 0.0523, 0]],
  "gas": [[0.5256, 0.7069, 0.366], [-0.0798, 0.3535, 0], [0.366, 0.7069, 0.5609], [0, 0.3535, 0.0974]],
  "armarinho": [[0.86, 0.42, 0.3378], [0, 0.21, 0.1689], [0.3378, 0.42, 0.86], [-0.1689, 0.21, 0]],
  "pratos": [[0.6098, 0.0874, 0.216], [0.0269, 0.0445, 0], [0.216, 0.0874, 0.6098], [0, 0.0445, 0.0269]],
  "chaleira": [[0.2377, 0.259, 0.2532], [0.0288, 0.1295, -0.0366], [0.237, 0.259, 0.2553], [0.0285, 0.1295, -0.0377]],
  "airfryer": [[0.3083, 0.4014, 0.4016], [-41e-4, 0.1995, 0.0116], [0.3675, 0.4014, 0.4206], [0, 0.1995, -0.0266]],
  "termica": [[0.116, 0.256, 0.1168], [0, 0.128, 4e-4], [0.117, 0.256, 0.116], [-5e-4, 0.128, 0]],
  "pressao": [[0.36, 0.3469, 0.3632], [0, 0.1751, 0.0139], [0.3632, 0.3469, 0.36], [-0.0139, 0.1751, 0]],
  "feijao": [[0.1522, 0.2013, 0.1522], [0, 0.1017, 0], [0.152, 0.2013, 0.1526], [0, 0.1017, 0]],
  "forno": [[0.5311, 0.316, 0.4449], [55e-4, 0.158, 61e-4], [0.4449, 0.316, 0.5311], [-61e-4, 0.158, 55e-4]],
  "renda": [[0.4142, 0.0201, 0.4102], [-31e-4, -63e-4, -49e-4], [0.4335, 0.0201, 0.4345], [46e-4, -63e-4, -42e-4]],
  "grill": [[0.2919, 0.2282, 0.3266], [0.0234, -0.0209, 0.0247], [0.328, 0.2282, 0.2952], [-0.0195, -0.0209, 0.0202]],
  "arrozeira": [[0.287, 0.2309, 0.2519], [0, 0.1155, 0], [0.2521, 0.2309, 0.2885], [0, 0.1155, 0]],
  "bancada": [[1.99, 1.0809, 0.506], [0, 0.5346, 0.253], [1.99, 1.0809, 0.506], [0, 0.5346, -0.253]],
  "torneira": [[0.1373, 0.3083, 0.2205], [0.0306, 0.1541, 0.0723], [0.1373, 0.3083, 0.2205], [-0.0306, 0.1541, -0.0723]],
  "nacuba": [[0.3426, 0.1166, 0.3316], [-3e-4, 0.0593, 0.0548], [0.3426, 0.1166, 0.3316], [3e-4, 0.0593, -0.0548]],
  "caneca": [[0.2023, 0.0788, 0.1711], [-97e-4, 0.0426, 0], [0.2019, 0.0788, 0.1736], [36e-4, 0.0426, 76e-4]],
  "isqueiro": [[0.0806, 0.0126, 0.0236], [67e-4, 64e-4, 0], [0.0776, 0.0126, 0.0536], [51e-4, 64e-4, -11e-4]],
  "afiador": [[0.1106, 0.052, 0.055], [-28e-4, 0.026, 0], [0.1112, 0.052, 0.0646], [9e-4, 0.026, 0]],
  "galinha": [[0.1568, 0.1923, 0.1399], [0.01, 0.0926, 4e-3], [0.1557, 0.1923, 0.1429], [-87e-4, 0.0926, -54e-4]],
  "coca": [[0.108, 0.335, 0.108], [0, 0.1675, 0], [0.1079, 0.335, 0.1079], [0, 0.1675, 0]],
  "jarra": [[0.1814, 0.2139, 0.136], [0.0227, 0.1079, 0], [0.175, 0.2139, 0.1378], [-0.0195, 0.1079, -9e-4]],
  "margarina": [[0.1117, 0.1199, 0.088], [-8e-4, 0.0599, 0], [0.1148, 0.1199, 0.0963], [0, 0.0599, 0]],
  "agcoco": [[0.088, 0.315, 0.0888], [0, 0.1575, 4e-4], [0.0879, 0.315, 0.0883], [0, 0.1575, -2e-4]],
  "vidro": [[0.064, 0.154, 0.064], [0, 0.078, 0], [0.064, 0.154, 0.064], [0, 0.078, 0]],
  "toalha": [[0.3223, 0.1277, 0.3542], [57e-4, -0.0423, -0.0529], [0.3223, 0.1277, 0.3542], [-57e-4, -0.0423, 0.0529]],
  "tabuar": [[0.314, 0.0145, 0.314], [0, 72e-4, 0], [0.314, 0.0145, 0.314], [0, 72e-4, 0]],
  "som": [[0.441, 0.471, 0.1804], [0.0175, 0.2348, 0.0132], [0.4398, 0.471, 0.1991], [-0.0163, 0.2348, -0.0144]],
  "cadeado": [[0.0868, 0.0506, 0.1285], [0.0214, 0.0174, 0.0231], [0.069, 0.0506, 0.1381], [-19e-4, 0.0174, -0.0307]],
  "banana": [[0.2419, 0.0562, 0.1261], [7e-3, 0.0322, -0.0474], [0.2097, 0.0562, 0.1291], [-0.012, 0.0322, -0.0284]],
  "oculos": [[0.1235, 0.0372, 0.1331], [0, 0.018, -0.064], [0.137, 0.0372, 0.1516], [0.01, 0.018, 0.0627]],
  "laranja": [[0.3526, 0.4281, 0.3309], [-0.0128, 0.214, 0.0145], [0.3526, 0.4281, 0.3309], [0.0128, 0.214, -0.0145]],
  "cocav": [[0.108, 0.335, 0.108], [0, 0.1675, 0], [0.108, 0.335, 0.108], [0, 0.1675, 0]],
  "galao": [[0.272, 0.487, 0.272], [0, 0.2455, 0], [0.272, 0.487, 0.272], [0, 0.2455, 0]],
  "caixav": [[0.1, 0.24, 0.1302], [0, 0.12, 1e-4], [0.1328, 0.24, 0.1526], [0, 0.12, 0]],
  "cortinas": [[2.38, 1.45, 0.089], [0, -0.68, 0.0441], [2.38, 1.45, 0.089], [0, -0.68, -0.0441]],
  "bandeja": [[0.3669, 0.3665, 0.021], [1e-3, 0.1796, 9e-3], [0.3669, 0.3665, 0.021], [-1e-3, 0.1796, -9e-3]],
  "macacos": [[0.1076, 0.0477, 0.0313], [1e-4, 0.0216, 27e-4], [0.1076, 0.0477, 0.0313], [-1e-4, 0.0216, -27e-4]],
  "tomp1": [[0.056, 0.1403, 0.0337], [0, -0.0202, 0.0159], [0.056, 0.1403, 0.0337], [0, -0.0202, -0.0159]],
  "tomp2": [[0.056, 0.1, 0.02], [0, 0, 9e-3], [0.056, 0.1, 0.02], [0, 0, -9e-3]],
  "lixeira": [[0.268, 0.562, 0.2679], [0, 0.285, 0], [0.2679, 0.562, 0.268], [0, 0.285, 0]],
  "tapp": [[0.606, 71e-4, 0.406], [0, 34e-4, 0], [0.606, 71e-4, 0.406], [0, 34e-4, 0]],
  "tapg": [[1.206, 71e-4, 0.456], [0, 34e-4, 0], [0.456, 71e-4, 1.206], [0, 34e-4, 0]],
  "panoch": [[0.6306, 42e-4, 0.4829], [-54e-4, 57e-4, -3e-4], [0.6904, 42e-4, 0.5578], [-46e-4, 57e-4, 59e-4]],
  "cortno": [[0.8972, 1.4269, 0.1117], [0, -0.6715, 0.0509], [0.1117, 1.4269, 0.8972], [0.0509, -0.6715, 0]],
  "ventpe": [[0.5, 1.1611, 0.3556], [0, 0.5805, 0.0202], [0.3737, 1.1611, 0.4072], [-0.0127, 0.5805, 0.0113]],
  "pote": [[0.24, 0.19, 0.18], [0, 0.096, 0], [0.24, 0.19, 0.18], [0, 0.096, 0]],
  "panela": [[0.281, 0.097, 0.224], [0, 0.0485, 0], [0.2239, 0.097, 0.2671], [0, 0.0485, 0]],
  "cega": [[0.077, 0.117, 72e-4], [0, 0, 36e-4], [0.077, 0.117, 72e-4], [0, 0, 36e-4]],
  "carr": [[0.0906, 0.2228, 0.1533], [0.0116, -0.0974, 0.0906], [0.0906, 0.2228, 0.1533], [0.0116, -0.0974, 0.0906]],
  "raquete": [[0.4895, 0.219, 0.028], [0.1447, 0, 0.022], [0.4895, 0.219, 0.028], [0.1447, 0, 0.022]],
  "mesa": [[1.4439, 0.7432, 1.0617], [-1e-3, 0.3716, -24e-4], [1.0617, 0.7432, 1.4439], [-24e-4, 0.3716, 1e-3]],
  "cad1": [[0.6724, 0.8744, 0.628], [0, 0.4372, -0.013], [0.7534, 0.8744, 0.7281], [-9e-3, 0.4372, 0.0108]],
  "banq": [[0.3198, 0.474, 0.3194], [0, 0.237, 0], [0.3661, 0.474, 0.3659], [0, 0.237, 0]],
  "cad2": [[0.6724, 0.8744, 0.628], [0, 0.4372, -0.013], [0.6822, 0.8744, 0.6833], [-87e-4, 0.4372, 0.0115]],
  "cad3": [[0.6724, 0.8744, 0.628], [0, 0.4372, -0.013], [0.6791, 0.8744, 0.6727], [73e-4, 0.4372, -0.0118]],
  "cad4": [[0.6724, 0.8744, 0.628], [0, 0.4372, -0.013], [0.6905, 0.8744, 0.7084], [0.0121, 0.4372, -0.0107]],
  "ventil": [[0.44, 0.5613, 0.3319], [0, 0.2806, 83e-4], [0.4371, 0.5613, 0.3287], [-45e-4, 0.2806, 69e-4]],
  "mochila": [[0.4855, 0.2018, 0.5587], [0, 0.0969, 3e-3], [0.4904, 0.2018, 0.5909], [0.0519, 0.0969, 0.0299]],
  "bacia": [[0.443, 0.1528, 0.41], [0, 0.0771, 0], [0.41, 0.1528, 0.443], [0, 0.0771, 0]],
  "pratob": [[0.264, 0.0649, 0.264], [0, 0.0365, 0], [0.264, 0.0649, 0.264], [0, 0.0365, 0]],
  "cupula": [[0.238, 0.097, 0.238], [0, 0.0485, 0], [0.238, 0.097, 0.238], [0, 0.0485, 0]],
  "copoa": [[0.0729, 0.169, 0.072], [0, 0.0865, 0], [0.0729, 0.169, 0.072], [0, 0.0865, 0]],
  "canecab": [[0.1127, 0.09, 0.08], [0.0163, 0.045, 0], [0.08, 0.09, 0.109], [0, 0.045, -0.0145]],
  "copop": [[0.082, 0.151, 0.082], [0, 0.0755, 0], [0.082, 0.151, 0.082], [0, 0.0755, 0]],
  "panox": [[0.4171, 0.0356, 0.1921], [-34e-4, 0.0133, 7e-4], [0.2141, 0.0356, 0.4218], [-28e-4, 0.0133, 7e-4]],
  "potes": [[0.271, 0.056, 0.146], [0.0655, 0.029, -3e-3], [0.146, 0.056, 0.271], [3e-3, 0.029, 0.0655]]
};

// v2/js/casas/mae_projetos.js
var PI4 = Math.PI;
var E2 = PI4 / 2;
var LZ = (l, k = 3e3, led = null, x = {}) => ({ exp: x.exp || 0, g: [[l, k], [Math.min(1, l + 0.1), k], [0.9, k], [0.7, Math.min(3e3, k)], [1, k, led], [1, x.dec || 3e3], [1, 6500], [1, 4e3]].map(([int, k2, cor = null]) => ({ on: true, int, k: k2, cor })) });
var P = (fun, dir, tras, esq) => ({ fun: w(fun), dir: w(dir), tras: w(tras), esq: w(esq) });
var w = (v) => Array.isArray(v) ? { o: v[0], c: v[1] } : { o: v, c: null };
var loc = (x, z, r, a, b) => ({ x: +(x + a * Math.cos(r) + b * Math.sin(r)).toFixed(3), z: +(z - a * Math.sin(r) + b * Math.cos(r)).toFixed(3) });
var banq = (k, c, x, z, r, w2, n) => Array.from({ length: n }, (_, i) => [k, c, null, { ...loc(x, z, r, ((i + 0.5) / n - 0.5) * w2, 0.68), r: r + PI4 }]);
var cad = (c, x, z, r, w2, n, lados = [1, -1], d = 0.62) => lados.flatMap((s) => Array.from({ length: n }, (_, i) => ["cad_jantar", c, null, { ...loc(x, z, r, ((i + 0.5) / n - 0.5) * w2, s * d), r: s > 0 ? r + PI4 : r }]));
var roda = (c, x, z, n, g = PI4 / 4, R2 = 0.72) => Array.from({ length: n }, (_, i) => {
  const a = g + i * 2 * PI4 / n;
  return ["cad_jantar", c, null, { x: +(x + Math.sin(a) * R2).toFixed(3), z: +(z + Math.cos(a) * R2).toFixed(3), r: a + PI4 }];
});
var pend = (k, x, z, r, w2, n, c = null) => Array.from({ length: n }, (_, i) => [k, c, null, { teto: 1, ...loc(x, z, r, ((i + 0.5) / n - 0.5) * w2, 0), r }]);
var q = (q2, u, y) => ({ q: q2, u, y });
var PROJETOS = [
  {
    id: "mae_recife",
    nome: "O recife no meio da casa",
    frase: "Um aquário de coral de 1,60 m separa a cozinha da sala. Quem cozinha e quem está no sofá veem os mesmos peixes.",
    cor: ["#2f4a57", "#e9e4da", "#c8a77c"],
    piso: w("madeira_clara"),
    paredes: P(["cinza", "#d9d6cf"], "marmore", ["cinza", "#d9d6cf"], ["azul", "#33505f"]),
    teto: w("sanca_aberta"),
    rodape: w("branco10"),
    luz: LZ(0.62, 3e3, null, { dec: 4e3 }),
    layout: [
      ["sob_escada", "#ece8df", null, { x: 1.545, z: 0.812, r: 0 }],
      ["gel_preta", null, null, q("dir", 0.36)],
      ["torre_forno", "#2f4a57", null, q("dir", 1)],
      ["bal_212@3.60+cook+lixo", "#2f4a57", "quartzo", { ...q("dir", 3.105), id: "bal" }],
      ["cook4", null, null, { cook: "bal" }],
      ["aer_212@3.60x0.80+coifa+vidro", "#c8a77c", null, { acima: "bal", y: 1.95 }],
      ["aqua_ilha", "#2f4a57", null, { x: 2.42, z: 2.42, r: E2 }],
      ["sofa_nuvem", null, null, q("esq", 2.42)],
      ["tapete_liso", "#cfc8bb", null, { x: 1.35, z: 2.42, r: E2 }],
      ["lat_pedestal", "#e6e1d7", null, { x: 0.27, z: 3.62 }],
      ["planta_mesa", null, null, { em: "lat_pedestal" }],
      ["banc_est@1.90", "#c8a77c", null, { ...q("tras", 2.42), id: "mesinha" }],
      ["cad_jantar", "#8d8c89", null, { x: 1.98, z: 4.18, r: 0 }],
      ["cad_jantar", "#8d8c89", null, { x: 2.86, z: 4.18, r: 0 }],
      ["pend_globo", null, null, { teto: 1, x: 2.42, z: 4.55 }],
      ["cafeteira", "#17181a", null, { em: "bal", x: -1.55, z: -0.02 }],
      ["fruteira", null, null, { em: "bal", x: -1.22 }],
      ["ervas", null, null, { em: "mesinha", x: 0.55 }],
      ["planta_espada", "#e6e3dc", null, { x: 0.25, z: 1.06 }]
    ]
  },
  {
    id: "mae_mata",
    nome: "Mata dentro de casa",
    frase: "Uma parede inteira de plantas vivas de frente para a porta. A pia vai para baixo da janela e o fogo para a ilha.",
    cor: ["#35483d", "#70503a", "#e8e2d3"],
    piso: w(["madeira_carvalho", "#83705d"]),
    paredes: P(["branco", "#ece7da"], ["verde", "#3a4a3c"], "travertino", ["branco", "#ece7da"]),
    teto: w("ripado"),
    rodape: w("nogueira"),
    luz: LZ(0.6, 3e3, null, { dec: 4e3 }),
    layout: [
      ["sob_escada", "#35483d", null, { x: 1.545, z: 0.812, r: 0 }],
      ["gel_inox", null, null, q("fun", 3.67)],
      ["torre_forno", "#35483d", null, q("fun", 4.3)],
      ["bal_212@3.10+lixo+aberto", "#35483d", "travertino", { ...q("tras", 3.1), id: "pia" }],
      ["pen_ilha@1.90+cook", "#70503a", "travertino", { x: 2.92, z: 2.62, r: -E2, id: "ilha" }],
      ["cook4", null, null, { cook: "ilha" }],
      ["coifa_ilha", "#1b1c1e", null, { teto: 1, x: 3.07, z: 2.62, r: E2 }],
      ["verde_240", "#17181a", null, q("dir", 2.45, 1.24)],
      ...banq("banq_alta", "#5c6b58", 2.92, 2.62, -E2, 1.9, 3),
      ["mesa_jantar", "#70503a", "madeira", { x: 0.94, z: 2.4, r: E2, id: "mesa" }],
      ["banco_jantar", "#70503a", null, { x: 0.24, z: 2.4, r: E2 }],
      ["pend_tecido", null, null, { teto: 1, x: 0.94, z: 2.4 }],
      ["q_floresta", null, null, q("esq", 2.4, 1.55)],
      ["fruteira", null, null, { em: "mesa", x: 0.1 }],
      ["ervas", null, null, { em: "pia", x: -1.2, z: -0.08 }],
      ["purificador", null, null, { em: "pia", x: 1.3 }],
      ["pachira", "#8d8a84", null, { x: 0.48, z: 1.3 }]
    ]
  },
  {
    id: "mae_cinema",
    nome: "Cinema com cozinha",
    frase: "TV de 75 polegadas num painel ripado de ponta a ponta, sofá no centro e a cozinha escondida atrás, tudo na mesma parede.",
    cor: ["#1c1d1f", "#70503a", "#8a8178"],
    piso: w("espinha"),
    paredes: P(["grafite", "#46413c"], "nero", ["grafite", "#46413c"], ["grafite", "#46413c"]),
    teto: w("cinema"),
    rodape: w("preto7"),
    cortina: { o: "blackout", c: "#2a2b2d", abre: 0.5 },
    luz: LZ(0.55, 2700, null),
    layout: [
      ["sob_escada", "#1c1d1f", null, { x: 1.545, z: 0.812, r: 0 }],
      ["bal_212@3.62+cook+lixo", "#1c1d1f", "nero", { ...q("dir", 1.84), id: "bal" }],
      ["cook4", null, null, { cook: "bal" }],
      ["aer_212@3.62x0.80+coifa", "#70503a", null, { acima: "bal", y: 1.95 }],
      ["torre_forno", "#1c1d1f", null, q("dir", 3.95)],
      ["gel_preta", null, null, q("dir", 4.57)],
      ["painel_tv30", "#70503a", null, { ...q("esq", 2.4), id: "pn" }],
      ["tv75", null, null, q("esq", 2.4, 1.42)],
      ["ps5", null, null, { em: "pn", x: -0.75 }],
      ["soundbar95", null, null, { em: "pn", x: 0 }],
      ["sofa_couro", "#7b4a2d", null, { x: 2.72, z: 2.4, r: -E2, id: "sofa" }],
      ["tapete_grande", "#8f9194", null, { x: 1.35, z: 2.4, r: E2 }],
      ["centro_preta", null, null, { x: 1.45, z: 2.4 }],
      ["planta_monstera", "#2a2b2d", null, { x: 2.55, z: 4.32 }],
      ["cafeteira", "#17181a", null, { em: "bal", x: -1.55 }],
      ["micro", null, null, { em: "bal", x: -1.2 }]
    ]
  },
  {
    id: "mae_conectada",
    nome: "Casa conectada",
    frase: "Horta que se cuida sozinha, luz que muda de cor, robô, assistente e TV. A cozinha inteira passa para a parede da esquerda.",
    cor: ["#1c1d1f", "#5f8dff", "#d8dadc"],
    piso: w("cimento"),
    paredes: P(["grafite", "#4a4d51"], ["cimento", "#8c8f92"], ["cinza", "#c9cbcd"], "nero"),
    teto: w("linhas"),
    rodape: w("aluminio"),
    luz: LZ(0.6, 4e3, "#4f7dff", { dec: 4e3 }),
    layout: [
      ["sob_escada", "#46494d", null, { x: 1.545, z: 0.812, r: 0 }],
      ["gel_inox", null, null, q("esq", 1.16)],
      ["torre_forno", "#1c1d1f", null, q("esq", 1.79)],
      ["bal_212@1.84+cook+lixo+meio", "#1c1d1f", "nero", { ...q("esq", 3.02), id: "bal" }],
      ["cook4", null, null, { cook: "bal" }],
      ["aer_212@1.84x0.80+coifa", "#1c1d1f", null, { acima: "bal", y: 1.95 }],
      ["pen_ilha@2.20", "#46494d", "cinza", { x: 2.25, z: 2.45, r: E2, id: "ilha" }],
      ...banq("banq_alta", "#1d1e20", 2.25, 2.45, E2, 2.2, 3),
      ["tv65", null, null, q("dir", 2.6, 1.5)],
      ["rack_flutuante", "#1c1d1f", null, { ...q("dir", 2.6, 0.5), id: "rk" }],
      ["philco_torre", null, null, { em: "rk", x: 0.62 }],
      ["assistente", null, null, { em: "rk", x: -0.6 }],
      ["horta", "#1c1d1f", null, q("fun", 3.68)],
      ["horta", "#1c1d1f", null, q("fun", 4.31)],
      ["hexagonos", "#5f8dff", null, q("dir", 4.05, 1.6)],
      ["robo_torre", null, null, q("dir", 4.35)],
      ["aqua_mesa", null, null, { em: "ilha", x: 0.6, z: 0.02 }],
      ["banc_est@1.60", "#1c1d1f", null, { ...q("tras", 3), id: "bt" }],
      ["gamer_branca", "#1f5fbf", null, { x: 3, z: 3.98, r: 0 }],
      ["pc_gamer", "#38b6ff", null, { x: 2.02, z: 4.66, r: PI4 }],
      ["monitor34", null, null, { em: "bt", x: -0.1, z: -0.06 }],
      ["teclado", null, null, { em: "bt", x: -0.1, z: 0.12 }]
    ]
  },
  {
    id: "mae_mediterraneo",
    nome: "Mediterrâneo moderno",
    frase: "Oliveira de verdade, travertino e curvas claras. A cozinha faz um L na janela, com a mesa redonda no centro.",
    cor: ["#d8ccb4", "#a9694b", "#8b9883"],
    piso: w("porc_claro"),
    paredes: P(["textura", "#ece3d2"], "travertino", "travertino", ["terracota", "#c08e6e"]),
    teto: w("tabica"),
    rodape: w("cor_parede"),
    cortina: { o: "linho_trilho", c: "#e9dfcb", abre: 0.7 },
    luz: LZ(0.66, 3e3, null, { exp: 0.45 }),
    layout: [
      ["sob_escada", "#ddd6c8", null, { x: 1.545, z: 0.812, r: 0 }],
      ["torre_forno", "#ddd6c8", null, q("dir", 1.3)],
      ["gel_branca", null, null, q("dir", 1.9)],
      ["bal_212@2.70+cook+seco+meio", "#ddd6c8", "travertino", { ...q("dir", 3.565), id: "fogo" }],
      ["cook4", null, null, { cook: "fogo" }],
      ["aer_212@2.70x0.70+coifa", "#ddd6c8", null, { acima: "fogo", y: 1.95 }],
      ["bal_212@2.66+lixo+aberto", "#c8a77c", "travertino", { ...q("tras", 2.79), id: "pia" }],
      ["oliveira", "#d8ccb4", null, { x: 4.1, z: 0.52 }],
      ["mesa_redonda", "#c8a77c", "travertino", { x: 1.62, z: 2.42, id: "mesa" }],
      ...roda("#cfc3ad", 1.62, 2.42, 4),
      ["pend_tecido", null, null, { teto: 1, x: 1.62, z: 2.42 }],
      ["canteiro_180", "#a9694b", null, { x: 1.1, z: 1.03 }],
      ["estante_exib", null, null, q("esq", 2.45)],
      ["vaso_ceramica", null, null, { em: "mesa" }],
      ["ervas", null, null, { em: "pia", x: 1, z: -0.06 }],
      ["facas", null, null, q("dir", 2.6, 1.3)],
      ["chaleira", null, null, { em: "fogo", x: -1.1 }]
    ]
  },
  {
    id: "mae_cascata",
    nome: "Cascata de pedra",
    frase: "A água desce pela pedra num nicho iluminado, de frente para a ilha. A geladeira troca de lado e o canto vira sala de estar.",
    cor: ["#3a3d40", "#b9ae9f", "#e2b27a"],
    piso: w("porc_grafite"),
    paredes: P(["cimento", "#a09c95"], ["greige", "#b9ae9f"], "calacatta", ["greige", "#b9ae9f"]),
    teto: w("sanca_aberta"),
    rodape: w("grafite10"),
    luz: LZ(0.58, 3e3, null, { exp: 0.35 }),
    layout: [
      ["sob_escada", "#b9ae9f", null, { x: 1.545, z: 0.812, r: 0 }],
      ["agua_130", "#3a3d40", null, q("fun", 4.01)],
      ["gel_inox", null, null, q("esq", 1.16)],
      ["torre_forno", "#46494d", null, q("esq", 1.79)],
      ["torre_despensa", "#46494d", null, q("esq", 2.25)],
      ["bal_212@1.50+seco", "#46494d", "calacatta", { ...q("esq", 3.18), id: "cafe" }],
      ["aer_canelado", "#46494d", null, q("esq", 3.18, 1.75)],
      ["bal_212@3.20+lixo", "#b9ae9f", "calacatta", { ...q("tras", 3.06), id: "pia" }],
      ["pen_ilha@2.20+cook", "#46494d", "calacatta", { x: 2.55, z: 3.02, r: PI4, id: "ilha" }],
      ["cook4", null, null, { cook: "ilha" }],
      ["coifa_ilha", "#1b1c1e", null, { teto: 1, x: 2.55, z: 3.17, r: 0 }],
      ...banq("banq_alta", "#cfc3ad", 2.55, 3.02, PI4, 2.2, 4),
      ["polt_giro_creme", null, null, { x: 2.08, z: 1.38, r: E2 - 0.2 }],
      ["polt_giro_creme", null, null, { x: 4.1, z: 1.62, r: -E2 - 0.3 }],
      ["centro_marm", null, null, { x: 3.08, z: 1.38 }],
      ["tapete_redondo", "#8f9194", null, { x: 3.2, z: 1.55 }],
      ["cafeteira", "#17181a", null, { em: "cafe", x: 0.4 }],
      ["purificador", null, null, { em: "cafe", x: -0.5 }],
      ["ervas2", null, null, { em: "pia", x: 1.3 }]
    ]
  },
  {
    id: "mae_chef",
    nome: "A ilha do chef",
    frase: "Fogo e coifa no meio, numa ilha de 2,60 m, com a família em volta. A parede inteira vira torre: geladeira, forno, despensa e adega.",
    cor: ["#eceae5", "#1c1d1f", "#a9694b"],
    piso: w("madeira_carvalho"),
    paredes: P(["branco", "#f0ede6"], ["branco", "#f0ede6"], "metro", ["branco", "#f0ede6"]),
    teto: w("trilho"),
    rodape: w("branco15"),
    luz: LZ(0.72, 3500),
    layout: [
      ["sob_escada", "#eceae5", null, { x: 1.545, z: 0.812, r: 0 }],
      ["torre_despensa", "#eceae5", null, q("dir", 1.16)],
      ["gel_inox", null, null, q("dir", 1.63)],
      ["torre_forno", "#eceae5", null, q("dir", 2.25)],
      ["adega", "#1c1d1f", null, q("dir", 2.86)],
      ["bal_212@1.72+seco+aberto", "#eceae5", "quartzo", { ...q("dir", 4.055), id: "canto" }],
      ["bal_212@2.60+lixo", "#eceae5", "quartzo", { ...q("tras", 2.8), id: "pia" }],
      ["pen_ilha@2.60+cook", "#1c1d1f", "quartzo", { x: 2.35, z: 2.35, r: -E2, id: "ilha" }],
      ["cook4", null, null, { cook: "ilha" }],
      ["coifa_ilha", "#a9694b", null, { teto: 1, x: 2.5, z: 2.35, r: E2 }],
      ...banq("banq_alta", "#a3694c", 2.35, 2.35, -E2, 2.6, 4),
      ["pend_globo", null, null, { teto: 1, x: 2.2, z: 1.45 }],
      ["pend_globo", null, null, { teto: 1, x: 2.2, z: 3.25 }],
      ["ganchos", null, null, q("dir", 4.05, 1.55)],
      ["prat_nog", null, null, q("dir", 4.05, 1.95)],
      ["rack_nog", null, null, { ...q("esq", 2.4), id: "ap" }],
      ["arte_formas", "#ebe9e4", null, q("esq", 2.05, 1.55)],
      ["arte_arcos", "#ebe9e4", null, q("esq", 2.75, 1.55)],
      ["vaso_trio", null, null, { em: "ap", x: 0.4 }],
      ["airfryer", null, null, { em: "canto", x: 0.3 }],
      ["liquidificador", null, null, { em: "canto", x: -0.55 }],
      ["oliveira", "#e6e3dc", null, { x: 4.1, z: 0.52 }]
    ]
  },
  {
    id: "mae_japandi",
    nome: "Japandi com jardim",
    frase: "A cozinha encosta na escada e libera a janela. Um jardim baixo corre ao lado da mesa comprida.",
    cor: ["#c8a77c", "#e8e2d6", "#5d6a58"],
    piso: w("madeira_clara"),
    paredes: P(["branco", "#ede7da"], ["branco", "#ede7da"], "porcelanato", ["branco", "#ede7da"]),
    teto: w("madeira_ilha"),
    rodape: w("madeira"),
    cortina: { o: "voal", c: "#f3efe6", abre: 0.55 },
    luz: LZ(0.64, 3e3, null, { exp: 0.25 }),
    layout: [
      ["sob_escada", "#c8a77c", null, { x: 1.545, z: 0.812, r: 0 }],
      ["torre_despensa", "#c8a77c", null, q("dir", 0.2)],
      ["gel_branca", null, null, q("dir", 0.66)],
      ["torre_forno", "#c8a77c", null, q("dir", 1.26)],
      ["bal_212@3.22+cook+lixo", "#c8a77c", "quartzo", { ...q("tras", 3.065), id: "bal" }],
      ["cook4", null, null, { cook: "bal" }],
      ["coifa60", null, null, q("tras", 1.755, 2.06)],
      ["mesa_jantar", "#c8a77c", "madeira", { x: 2.3, z: 2.35, r: 0, id: "mesa" }],
      ["banco_jantar", "#c8a77c", null, { x: 2.3, z: 3.08, r: PI4 }],
      ...cad("#cfc3ad", 2.3, 2.35, 0, 1.6, 3, [-1]),
      ["pend_tecido", null, null, { teto: 1, x: 1.9, z: 2.35 }],
      ["pend_tecido", null, null, { teto: 1, x: 2.7, z: 2.35 }],
      ["canteiro_180", "#9a978f", null, { x: 4.44, z: 2.55, r: -E2 }],
      ["pachira", "#e6e3dc", null, { x: 0.48, z: 1.3 }],
      ["banc_est@1.60", "#c8a77c", null, { ...q("esq", 2.75), id: "ap" }],
      ["esp_organico", null, null, q("esq", 2.75, 1.6)],
      ["planta_mesa", null, null, { em: "ap", x: -0.4 }],
      ["vaso_ceramica", null, null, { em: "mesa" }],
      ["chaleira", null, null, { em: "bal", x: 0.42 }]
    ]
  },
  {
    id: "mae_horta",
    nome: "Horta viva em U",
    frase: "Bancada em U com península, jardim suspenso em cima dela e duas hortas iluminadas de frente para a mesa.",
    cor: ["#8b9883", "#eceae5", "#c8a77c"],
    piso: w("porc_claro"),
    paredes: P(["branco", "#efece3"], "metro_verde", "metro_verde", ["branco", "#efece3"]),
    teto: w("sanca_aberta"),
    rodape: w("branco10"),
    luz: LZ(0.68, 3500, null, { dec: 4e3 }),
    layout: [
      ["sob_escada", "#8b9883", null, { x: 1.545, z: 0.812, r: 0 }],
      ["gel_branca", null, null, q("fun", 3.65)],
      ["torre_forno", "#8b9883", null, q("fun", 4.27)],
      ["bal_212@3.10+cook+seco+meio", "#8b9883", "quartzo", { ...q("dir", 3.365), id: "fogo" }],
      ["cook4", null, null, { cook: "fogo" }],
      ["aer_212@3.10x0.70+coifa", "#eceae5", null, { acima: "fogo", y: 1.95 }],
      ["bal_212@1.32+lixo", "#8b9883", "quartzo", { ...q("tras", 3.46), id: "pia" }],
      ["pen_ilha@1.80", "#8b9883", "quartzo", { x: 2.34, z: 4.02, r: -E2, id: "pen" }],
      ...banq("banq_alta", "#cfc3ad", 2.34, 3.8, -E2, 1.4, 2),
      ["jardim_susp", "#1b1c1e", null, { teto: 1, x: 2.34, z: 3.95, r: E2 }],
      ["horta", "#eceae5", null, q("esq", 1.14)],
      ["horta", "#eceae5", null, q("esq", 1.76)],
      ["mesa_redonda", "#c8a77c", "madeira", { x: 1.22, z: 2.62, id: "mesa" }],
      ...roda("#8d8c89", 1.22, 2.62, 2, E2),
      ["pend_globo", null, null, { teto: 1, x: 1.22, z: 2.62 }],
      ["com_salada", null, null, { em: "mesa" }],
      ["liquidificador", null, null, { em: "fogo", x: -1.2 }],
      ["fruteira", null, null, { em: "pen", x: 0.5 }]
    ]
  },
  {
    id: "mae_adega",
    nome: "Adega e bar",
    frase: "Duas adegas acesas, balcão de pedra e poltronas de couro. Cozinha de um lado, bar do outro.",
    cor: ["#4a1f26", "#70503a", "#b8935a"],
    piso: w(["madeira_carvalho", "#83705d"]),
    paredes: P(["grafite", "#3c3a39"], "marmore", ["greige", "#a89b8b"], ["terracota", "#5a2a30"]),
    teto: w("sanca_aberta"),
    rodape: w("nogueira"),
    cortina: { o: "veludo", c: "#5a2a30", abre: 0.7 },
    luz: LZ(0.52, 2700),
    layout: [
      ["sob_escada", "#70503a", null, { x: 1.545, z: 0.812, r: 0 }],
      ["torre_forno", "#70503a", null, q("dir", 0.34)],
      ["bal_212@2.60+cook+lixo+meio", "#1c1d1f", "calacatta", { ...q("dir", 1.95), id: "bal" }],
      ["cook4", null, null, { cook: "bal" }],
      ["aer_212@2.60x0.80+coifa+vidro", "#70503a", null, { acima: "bal", y: 1.95 }],
      ["torre_despensa", "#70503a", null, q("dir", 3.42)],
      ["gel_preta", null, null, q("dir", 3.9)],
      ["adega", "#1c1d1f", null, q("esq", 1.14)],
      ["adega", "#1c1d1f", null, q("esq", 1.76)],
      ["bal_212@1.75+seco", "#1c1d1f", "calacatta", { ...q("esq", 2.95), id: "bar" }],
      ["prateleira_led", "#70503a", null, q("esq", 2.535, 1.5)],
      ["prateleira_led", "#70503a", null, q("esq", 3.46, 1.5)],
      ["pen_bar@2.20", "#1c1d1f", "nero", { x: 2.25, z: 2.1, r: -E2, id: "balcao" }],
      ...Array.from({ length: 3 }, (_, i) => ["banq_bar", "#a3694c", null, { x: 1.72, z: 1.4 + 0.7 * i, r: E2 }]),
      ...pend("pend_cilindro", 2.25, 2.1, E2, 1.9, 3),
      ["polt_lounge", null, null, { x: 1.85, z: 4.38, r: PI4 + 0.4 }],
      ["polt_lounge", null, null, { x: 2.92, z: 4.38, r: PI4 - 0.4 }],
      ["tapete_redondo", "#a4664a", null, { x: 2.4, z: 3.75 }],
      ["cafeteira", "#17181a", null, { em: "bar", x: 0.6 }],
      ["vaso_trio", null, null, { em: "balcao", x: -0.7 }]
    ]
  },
  {
    id: "mae_familia",
    nome: "Mesa grande de família",
    frase: "A mesa vai para o centro, com seis lugares. Fogo de um lado, pia na janela e um aquário plantado enchendo o nicho.",
    cor: ["#a9694b", "#c8a77c", "#eee6d6"],
    piso: w("porc_claro"),
    paredes: P(["branco", "#f0e9db"], ["branco", "#f0e9db"], "granilite", "granilite"),
    teto: w("tabica"),
    rodape: w("madeira"),
    luz: LZ(0.68, 3e3, null, { exp: 0.45, dec: 4e3 }),
    layout: [
      ["sob_escada", "#ece6da", null, { x: 1.545, z: 0.812, r: 0 }],
      ["aqua_nicho_rio", "#a9694b", null, q("fun", 4)],
      ["bal_212@3.10+cook+seco+lixo+forno+meio", "#a9694b", "granilite", { ...q("esq", 2.41), id: "fogo" }],
      ["cook4", null, null, { cook: "fogo" }],
      ["aer_212@3.02x0.70+coifa+micro", "#eceae5", null, { acima: "fogo", y: 1.95 }],
      ["bal_212@2.45+aberto", "#c8a77c", "granilite", { ...q("tras", 2.75), id: "pia" }],
      ["gel_inox", null, null, q("dir", 4.02)],
      ["torre_despensa", "#a9694b", null, q("dir", 4.49)],
      ["mesa_jantar", "#c8a77c", "madeira", { x: 2.55, z: 2.45, r: E2, id: "mesa" }],
      ...cad("#cfc3ad", 2.55, 2.45, E2, 1.6, 3),
      ["pend_tecido", null, null, { teto: 1, x: 2.55, z: 2.05 }],
      ["pend_tecido", null, null, { teto: 1, x: 2.55, z: 2.85 }],
      ["almoco", null, null, { em: "mesa" }],
      ["armario_baixo", null, null, { ...q("dir", 2.3), id: "ap" }],
      ["q_montanha", null, null, q("dir", 2.3, 1.55)],
      ["fonte_mesa", null, null, { em: "ap", x: 0.8 }],
      ["vaso_trio", null, null, { em: "ap", x: -0.7 }],
      ["ervas", null, null, { em: "pia", x: -0.9, z: -0.06 }]
    ]
  },
  {
    id: "mae_praia",
    nome: "Casa de praia",
    frase: "Areia, azul e muita luz. Sofá embaixo da janela, recife ao lado da mesa e cozinha curta com península.",
    cor: ["#7fa3b5", "#f2ede1", "#d2b98f"],
    piso: w("madeira_clara"),
    paredes: P(["azul", "#9fbccb"], "kitkat", ["branco", "#f3efe4"], ["branco", "#f3efe4"]),
    teto: w("madeira_ilha"),
    rodape: w("branco15"),
    cortina: { o: "linho_trilho", c: "#f5f0e4", abre: 0.75 },
    luz: LZ(0.7, 3500, null, { dec: 4e3 }),
    layout: [
      ["sob_escada", "#eceae5", null, { x: 1.545, z: 0.812, r: 0 }],
      ["gel_branca", null, null, q("fun", 3.65)],
      ["torre_forno", "#eceae5", null, q("fun", 4.27)],
      ["bal_212@2.40+cook+lixo", "#eceae5", "quartzo", { ...q("dir", 1.98), id: "bal" }],
      ["cook4", null, null, { cook: "bal" }],
      ["aer_212@2.40x0.70+coifa", "#eceae5", null, { acima: "bal", y: 1.95 }],
      ["sofa_cyprus", null, null, { x: 2.9, z: 4.42, r: PI4 }],
      ["tapete_onda", null, null, { x: 2.75, z: 3.55, r: 0 }],
      ["centro_organica", "#ece8e0", null, { x: 2.8, z: 3.45 }],
      ["aqua_mar", "#7fa3b5", null, q("esq", 1.62)],
      ["banc_est@1.40", "#c8a77c", null, { ...q("esq", 3.18), id: "ap" }],
      ["q_ondas", null, null, q("esq", 3.18, 1.55)],
      ["mesa_redonda", "#eceae5", "madeira", { x: 2.15, z: 2.05, id: "mesa" }],
      ...roda("#cfc3ad", 2.15, 2.05, 3, E2 * 1),
      ["pend_tecido", null, null, { teto: 1, x: 2.15, z: 2.05 }],
      ["com_frutas", null, null, { em: "mesa" }],
      ["planta_alta", null, null, { x: 4.32, z: 4.52 }],
      ["vaso_branco", null, null, { em: "ap", x: 0.4 }]
    ]
  }
];

// v2/js/casas/mae.js
var PI5 = Math.PI;
var H24 = PI5 / 2;
var { W: W2, D: D2, H: H4 } = mae_casa_exports;
var T = "bancada";
var B = "balcao";
var yp = PIA.h + 5e-4;
var yb = 0.8925;
var ya = 1.445;
var yt = 0.7475;
var pia = (x, p, rot2 = PI5) => ({ pos: [x, yp, D2 - p], rot: rot2, sobre: T });
var bal = (d, z, rot2, y = yb, s = B) => ({ pos: [W2 - d, y, z], rot: rot2, sobre: s });
var me = (x, z, rot2 = 0) => ({ pos: [x, yt, z], rot: rot2, sobre: "mesa" });
var LISTA = [
  ["reboco", rebocoCanto, { pos: [W2, 0, 0], rot: -H24 }],
  ["balcao", balcao, { pos: [W2, 0, 0], rot: -H24 }],
  ["aereo", aereo, { pos: [W2, ya - 1.38, 0], rot: -H24 }],
  ["loucas", loucas, { pos: [W2, ya, 0], rot: -H24, sobre: "aereo" }],
  ["caixas", caixas, { pos: [W2 - 0.52, ya + 0.89, 0.16], rot: 0.03, sobre: "aereo" }],
  ["paneleiro", paneleiro, { pos: [W2, 0, 1.866], rot: -H24 }],
  ["geladeira", geladeira, { pos: [W2 - 0.4, 0, 2.89], rot: -H24 }],
  ["liquid", liquidificador, { ...bal(0.34, 3.035, -H24, 1.681, "geladeira") }],
  ["papel", papelRolo, { ...bal(0.42, 2.715, -H24 + 0.2, 1.681, "geladeira") }],
  ["croche", garrafaCroche, { ...bal(0.22, 2.835, -1.2, 1.681, "geladeira") }],
  ["fogao", fogao, { pos: [W2 - 0.345, 0, 3.895], rot: -H24 }],
  ["calha", calha, { pos: [W2, 1.27, 4.03], rot: -H24 }],
  ["gas", gas, { pos: [W2 - 0.215, 0, 4.7], rot: 2.2 }],
  ["armarinho", armarinho, { pos: [W2, 1.85, 4.35], rot: -H24 }],
  ["pratos", pratosAlto, { ...bal(0.15, 4.33, -H24, 2.2705, "armarinho") }],
  ["chaleira", chaleira, bal(0.6, 0.235, 0.1)],
  ["airfryer", airfryer, bal(0.262, 0.268, -PI5 / 4)],
  ["termica", termica, bal(0.085, 0.462, -H24 + 0.5)],
  ["pressao", pressao, bal(0.262, 0.668, -H24)],
  ["feijao", poteBiscuit, bal(0.425, 0.822, -H24 + 0.2)],
  ["forno", forno, bal(0.25, 1.15, -H24)],
  ["renda", renda, bal(0.232, 1.08, -H24 + 0.06, 1.2095, "forno")],
  ["grill", grill, bal(0.225, 0.995, -H24 + 0.05, 1.2135, "forno")],
  ["arrozeira", arrozeira, bal(0.225, 1.268, -H24 - 0.05, 1.211, "forno")],
  ["bancada", bancada, { pos: [2.595, 0, D2], rot: PI5 }],
  ["torneira", torneira, pia(2.48, 0.05)],
  ["nacuba", naCuba, { pos: [2.48, PIA.h - 0.167, D2 - 0.262], rot: PI5, sobre: T }],
  ["caneca", canecaPano, pia(3.455, 0.215, PI5 + 0.15)],
  ["isqueiro", isqueiroAzul, pia(3.33, 0.33, 0.5)],
  ["afiador", afiador, pia(3.3, 0.13, PI5 - 0.1)],
  ["galinha", galinha, pia(3.14, 0.15, PI5 - 0.25)],
  ["coca", coca, pia(3.01, 0.12, PI5 + 0.1)],
  ["jarra", jarra, pia(2.865, 0.13, PI5 + 0.35)],
  ["margarina", margarina, pia(2.79, 0.375, PI5 - 0.2)],
  ["agcoco", garrafaCoco, pia(2.72, 0.075, PI5 + 0.2)],
  ["vidro", vidroTampa, pia(2.33, 0.05, PI5)],
  ["toalha", toalhaPia, pia(2.085, 0.385, PI5)],
  ["tabuar", tabuaR, pia(1.83, 0.215, PI5)],
  ["som", som, { pos: [1.825, yp + 0.0147, D2 - 0.205], rot: PI5 - 0.06, sobre: "tabuar" }],
  ["cadeado", cadeado, pia(1.7, 0.43, PI5 - 0.5)],
  ["banana", banana, pia(3.01, 0.36, 0.6)],
  ["oculos", oculos, pia(2.3, 0.455, PI5 + 0.2)],
  ["laranja", garrafaoLaranja, { pos: [3.265, 0.2055, D2 - 0.215], rot: PI5, sobre: T }],
  ["cocav", cocaVazia, { pos: [3.055, 0.2055, D2 - 0.33], rot: PI5 - 0.4, sobre: T }],
  ["galao", galao, { pos: [2.88, 0.2055, D2 - 0.18], rot: PI5, sobre: T }],
  ["caixav", caixaVerm, { pos: [2.66, 0.2055, D2 - 0.24], rot: PI5 + 0.3, sobre: T }],
  ["cortinas", cortinas, { pos: [2.995, 2.555, D2], rot: PI5 }],
  ["bandeja", bandejaVerde, { pos: [3.115, 1.2325, D2 + 0.018], rot: PI5, sobre: "casa" }],
  ["macacos", macacos, { pos: [2.33, 1.2325, D2 + 0.012], rot: PI5, sobre: "casa" }],
  ["tomp1", () => caixaAberta({ pend: true }), { pos: [1.955, 1.27, D2], rot: PI5 }],
  ["tomp2", () => caixaAberta(), { pos: [1.7, 1.27, D2], rot: PI5 }],
  ["lixeira", lixeira, { pos: [1.44, 0, D2 - 0.165], rot: PI5 - 0.2 }],
  ["tapp", tapeteP, { pos: [2.5, 0, 4.175], rot: PI5 }],
  ["tapg", tapeteG, { pos: [3.56, 0, 2.88], rot: -H24 }],
  ["panoch", panoChao, { pos: [3.69, 0, 1.19], rot: 0.15 }],
  ["cortno", cortinaNo, { pos: [-0.03, 2.085, 4.405], rot: H24 }],
  ["ventpe", ventilPe, { pos: [0.33, 0, 4.56], rot: 2.3 }],
  ["pote", potePlastico, pia(2.11, 0.12, PI5)],
  ["panela", panelaArroz, { pos: [W2 - 0.42, 0.8795, 4.08], rot: -H24 + 0.4, sobre: "fogao" }],
  ["cega", placaCega, { pos: [3.31, 1.3, 0], rot: 0 }],
  ["carr", carregador, { pos: [4.475, 1.33, 0.012], rot: 0 }],
  ["raquete", raquete, { pos: [3.4, 1.3, 0], rot: 0 }],
  ["mesa", mesa, { pos: [0.505, 0, 2.15], rot: H24 }],
  ["cad1", cadeira, { pos: [0.42, 0, 0.46], rot: H24 - 0.25 }],
  ["banq", banquinho, { pos: [1.255, 0, 1.95], rot: 0.3 }],
  ["cad2", cadeira, { pos: [0.54, 0, 3.08], rot: PI5 + 0.1 }],
  ["cad3", cadeira, { pos: [0.56, 0, 1.235], rot: 0.08 }],
  ["cad4", cadeira, { pos: [1.23, 0, 0.47], rot: 0.15 }],
  ["ventil", ventil, { pos: [1.23, 0.43, 0.46], rot: 0.25, sobre: "cad4" }],
  ["mochila", mochila, me(0.44, 2.44, 0.35)],
  ["bacia", bacia, me(0.38, 1.83, H24)],
  ["pratob", pratoBiscoito, me(0.695, 2.115, H24)],
  ["cupula", cupula, me(0.26, 2.12, H24)],
  ["copoa", copoAlto, me(0.76, 1.69)],
  ["canecab", canecaBranca, me(0.81, 2.33, 1.9)],
  ["copop", copoPreto, me(0.7, 2.3, 1.2)],
  ["panox", panoXadrez, me(0.755, 1.89, H24 + 0.1)],
  ["potes", potes, me(0.735, 2.53, -H24)]
];
var el = (nome, classe, Wt, x = {}) => ({ nome, classe, apoio: "mesa", troca: "preparo", W: Wt, plug: 10, bocas: 1, cabo: 1, ...x });
var ob = (nome, x = {}) => ({ nome, ...x });
var ch = (nome, classe, x = {}) => ({ nome, classe, apoio: "chao", ...x });
var N = {
  reboco: ob("Trecho sem azulejo no canto", { apoio: "parede", fixaGiro: 1 }),
  balcao: ch("Balcão de canto com tampo cinza", "bancada", { troca: "balcao", abrivel: "portas", fixaGiro: 1, caixas: [{ c: [0.7275, 0.875, 0.255], d: [1.455, 0.034, 0.51] }, { c: [0.255, 0.875, 0.62], d: [0.51, 0.034, 0.29] }, { c: [0.7275, 0.49, 0.2375], d: [1.455, 0.74, 0.475] }, { c: [0.2375, 0.49, 0.61], d: [0.475, 0.74, 0.28] }], tampos: [{ y: 0.892, x: 0, z: -0.13, w: 1.44, d: 0.48 }] }),
  aereo: ob("Armário de cima em L, com portas de vidro", { classe: "armario", apoio: "parede", troca: "aereo", abrivel: "portas", fixaGiro: 1, caixas: [{ c: [0.7275, 1.825, 0.155], d: [1.455, 0.89, 0.31] }, { c: [0.155, 1.825, 0.52], d: [0.31, 0.89, 0.44] }], tampos: [{ y: 2.27, w: 1.4, d: 0.3 }] }),
  loucas: ob("Copos e louças do armário", { fixaGiro: 1 }),
  caixas: ob("Caixas organizadoras"),
  paneleiro: ob("Paneleiro de quatro portas", { classe: "armario", apoio: "parede", troca: "torre", abrivel: "portas", fixaGiro: 1 }),
  geladeira: ch("Geladeira de duas portas", "geladeira", { troca: "geladeira", frente: 0.7, W: 150, plug: 10, bocas: 1, cabo: 1.5, abrivel: "portas", fixaGiro: 1, dim: [0.66, 1.68, 0.66], tampos: [{ y: 1.68, w: 0.62, d: 0.56 }] }),
  liquid: el("Liquidificador Arno", "liquidificador", 500),
  papel: ob("Rolo de papel-toalha"),
  croche: ob("Garrafa enfeitada de crochê"),
  fogao: ch("Fogão Continental de 6 bocas", "fogao", { troca: "fogao", frente: 0.8, W: 35, plug: 10, bocas: 1, cabo: 1.2, gas: 1, fixaGiro: 1, partes: ["Boca de trás, esquerda", "Boca da frente, esquerda", "Boca do meio, trás", "Boca do meio, frente", "Boca de trás, direita", "Boca da frente, direita"], pt0: 8, abrivel: "forno", dim: [0.76, 0.852, 0.62], tampos: [{ y: 0.879, w: 0.72, d: 0.52 }] }),
  calha: ob("Calha de alumínio", { apoio: "parede" }),
  gas: ch("Botijão de gás", "botijao", { troca: "fogao", dim: [0.36, 0.48, 0.36] }),
  armarinho: ob("Armarinho em cima do fogão", { classe: "armario", apoio: "parede", troca: "aereo", abrivel: "portas", fixaGiro: 1, tampos: [{ y: 0.42, w: 0.84, d: 0.28 }] }),
  pratos: ob("Pratos e escorredor"),
  chaleira: el("Chaleira elétrica Arno Gaúcha", "chaleira", 1200),
  airfryer: el("Fritadeira Mondial Grand Family 5,5 L", "fritadeira", 1900, { abrivel: "gaveta" }),
  termica: ob("Garrafa térmica azul"),
  pressao: el("Panela de pressão elétrica Philco", "panela", 900),
  feijao: ob("Pote de feijão com tampa de biscuit"),
  forno: el("Forno elétrico Philco 45 L", "forno", 1800, { abrivel: "porta", tampos: [{ y: 0.316, w: 0.5, d: 0.36 }] }),
  renda: ob("Paninho de renda", { macio: true }),
  grill: el("Sanduicheira", "sanduicheira", 750),
  arrozeira: el("Panela de arroz Genius Cook", "panela", 700),
  bancada: ch("Bancada da pia com azulejo e cortininha", "bancada", { troca: "bancada", agua: 1, fixaGiro: 1, caixas: [{ c: [0, 0.985, 0.245], d: [1.99, 0.05, 0.49] }, { c: [-0.92, 0.48, 0.235], d: [0.14, 0.96, 0.46] }, { c: [0.915, 0.48, 0.235], d: [0.15, 0.96, 0.46] }], tampos: [{ y: 1.0105, x: -0.565, w: 0.84, d: 0.45 }, { y: 1.0105, x: 0.685, w: 0.6, d: 0.45 }] }),
  torneira: ob("Torneira elétrica", { classe: "torneira", apoio: "mesa", troca: "cuba", preso: "bancada", liga: ["Abrir a água", "Fechar a água"] }),
  nacuba: ob("Louça na pia"),
  caneca: ob("Caneca de inox no paninho"),
  isqueiro: ob("Isqueiro azul"),
  afiador: ob("Afiador de facas"),
  galinha: ob("Galinha de louça com chapéu"),
  coca: ob("Coca-Cola 2 L"),
  jarra: ob("Jarra de vidro"),
  margarina: ob("Pote amarelo com esponja"),
  agcoco: ob("Garrafa de água de coco"),
  vidro: ob("Vidro de tampa preta"),
  toalha: ob("Toalha azul-escura", { macio: true }),
  tabuar: ob("Tábua redonda", { tampos: [{ y: 0.0146, w: 0.24, d: 0.24 }] }),
  som: el("Som Philco vermelho", "som", 30, { troca: "objeto" }),
  cadeado: ob("Cadeado com chaveiro"),
  banana: ob("Casca de banana"),
  oculos: ob("Óculos"),
  laranja: ob("Garrafão térmico laranja"),
  cocav: ob("Garrafa de Coca vazia"),
  galao: ob("Galão de água 20 L"),
  caixav: ob("Caixa vermelha"),
  cortinas: ob("Cortinas da janela", { classe: "cortina", apoio: "parede", macio: true, fixaGiro: 1 }),
  bandeja: ob("Bandeja verde"),
  macacos: ob("Três macaquinhos"),
  lixeira: ch("Lixeira", "lixeira", { troca: "lixo" }),
  tapp: ob("Tapete da pia", { classe: "tapete", apoio: "tapete", troca: "tapete" }),
  tapg: ob("Tapete comprido", { classe: "tapete", apoio: "tapete", troca: "tapete" }),
  panoch: ob("Pano de chão", { classe: "tapete", apoio: "tapete", troca: "tapete" }),
  cortno: ob("Cortina com nó da porta", { classe: "cortina", apoio: "parede", macio: true }),
  raquete: ob("Raquete elétrica", { apoio: "parede" }),
  mesa: ch("Mesa com toalha dos galos", "mesa", { troca: "mesa", fixaGiro: 1, dim: [1.22, 0.7475, 0.82], tampos: [{ y: 0.7475, w: 1.16, d: 0.76 }] }),
  ...Object.fromEntries([1, 2, 3, 4].map((i) => ["cad" + i, ch("Cadeira de plástico verde", "cadeira", { troca: "cadeira", tampos: [{ y: 0.43, w: 0.36, d: 0.36 }] })])),
  ventil: el("Ventilador", "ventilador", 126, { troca: "clima" }),
  banq: ch("Banquinho vermelho", "banqueta", { troca: "cadeira", tampos: [{ y: 0.4745, w: 0.2, d: 0.2 }] }),
  ventpe: ch("Ventilador de pé", "ventilador", { W: 126, plug: 10, bocas: 1, cabo: 1.6, troca: "clima" }),
  pote: ob("Pote de plástico"),
  panela: ob("Panela de arroz pronto"),
  mochila: ob("Mochila", { macio: true }),
  bacia: ob("Bacia com pão e café"),
  pratob: ob("Prato de biscoito"),
  cupula: ob("Tampa de bolo"),
  copoa: ob("Copo de vidro"),
  canecab: ob("Caneca branca"),
  copop: ob("Copo preto"),
  panox: ob("Pano xadrez", { macio: true }),
  potes: ob("Pote com tampa")
};
var PRESOS = ["tomp1", "tomp2", "cega", "carr"];
var R = montaHoje({ LISTA, PRESOS, N, MED, amb: "cozinha" });
var CAT_ATUAL = R.CAT_ATUAL;
var ITENS = R.ITENS;
var serve = (c, furos) => Math.abs(c.W - W2) < 2e-3 && Math.abs(c.D - D2) < 2e-3 && !c.zonas && furos.length === 3 && furos.some((f) => f.parede === "esq") && furos.some((f) => f.tipo === "janela");
function monta({ furos }) {
  const J = furos.find((f) => f.tipo === "janela"), Q = furos.find((f) => f.parede === "esq"), V = furos.find((f) => f.parede === "tras" && f !== J), az = () => ({ ...M.AZULEJO }), rb = () => ({ ...M.reboco });
  return {
    CAT_ATUAL,
    ITENS,
    projetos: PROJETOS,
    FIXOS: [...R.FIXOS.map((f) => /^(tomp|cega|carr)/.test(f.k) ? { ...f, par: /^tomp/.test(f.k) ? "tras" : "fun" } : f), ...[[1.955, 1.27], [1.7, 1.27]].map(([x, y], i) => ({ k: "tomn" + i, f: () => tomada({ mods: i ? ["T"] : ["T", "T"] }), pos: [x, y, D2], rot: PI5, de: null, par: "tras", novo: 1 })), { k: "escada", f: escada, pos: [0, 0, 0], rot: 0, de: null }, { k: "poco", f: poco, pos: [0, 0, 0], rot: 0, de: null }],
    vaos: (C0) => vaos(C0, furos),
    viz: [["fora_tras", () => fora(J)], ["q", () => quartinho(V)], ["c", () => quarto(Q)]],
    teto: { nome: "Como é hoje", txt: "Laje de lajota à vista, com vigotas caiadas e as lâmpadas no fio.", rebaixo: 0, luzes: LAMP.filter((l) => l.on).map((l) => ({ x: l.x, z: l.z, lm: 810, K: 6500, g: 0 })), f: () => teto() },
    piso: { nome: "Como é hoje", txt: "Porcelanato que imita pedra, 60 x 60.", mat: (c) => ({ ...M.PISO, ...c ? { cor: c } : {} }) },
    parede: { fun: { ...M.reboco, cor: "#ebe8e0" }, dir: az(), tras: az(), esq: { ...M.reboco, cor: "#e8ddc2" } },
    rodape: { nome: "Como é hoje", op: () => ({ h: 0.1, e: 0.012, mats: { rodape: { ...M.rodape } }, sem: ["tras", "dir"] }) },
    // o que os projetos novos precisam respeitar: a escada fica, a viga some acima do forro
    modelos: { [J.id]: { o: "atual", c: "#e6e6e2" } },
    escada: { x0: 0, x1: ESC.x, z0: 0, z1: ESC.l + 0.02 },
    poco: { x0: 0, x1: POCO.x, z0: 0, z1: POCO.z },
    desce: H4 - VIGA.y + 0.02,
    fecho: fechoForro,
    K: 6500
  };
}
export {
  CAT_ATUAL,
  ITENS,
  LISTA,
  monta,
  serve
};
