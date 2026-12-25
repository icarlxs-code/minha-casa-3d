import {
  MAT,
  comMats
} from "./c_pecas_materiais.js";
import {
  CAM
} from "./c_luz_motor.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import {
  __export
} from "./c_chunk-DHKZ6NEG.js";

// v2/js/sala/casca.js
var casca_exports = {};
__export(casca_exports, {
  FUROS: () => FUROS,
  MOLD: () => MOLD,
  P3M: () => P3M,
  PAREDES: () => PAREDES,
  S: () => S,
  TOMADAS: () => TOMADAS,
  fechaCom: () => fechaCom,
  folhaMadeira: () => folhaMadeira,
  janelaFolha: () => janelaFolha,
  janelaM: () => janelaM,
  janelaQuadro: () => janelaQuadro,
  moldura: () => moldura,
  p3Folha: () => p3Folha,
  p3Postigo: () => p3Postigo,
  p3Quadro: () => p3Quadro,
  parede: () => parede,
  piso: () => piso,
  rodape: () => rodape,
  vaos: () => vaos
});
var D0 = 3.3;
var S = { sancaAm: 1, W: 3.04, D: D0, H: 2.509, HL: 2.66, e: 0.132, corte: D0 - 0.263, mold: [0.042, 0.053], P1: { a: 0.219, b: 0.96, h: 2.137 }, P2: { a: 0.066, b: 0.66, h: 2.15 }, C: { a: 1.032, b: 1.836, h: 2.134 }, P3: { a: 0.085, b: 0.915, h: 2.17 }, J: { a: 1.29, b: 2.51, y0: 1.13, y1: 2.08 }, painel: { x: 2, w: 1.8, y0: 0.755, y1: 2.008, yj: 1.406 }, quadro: { z: 2.669, y: 1.81, w: 0.376, h: 0.362 }, interruptor: { x: 1.114, y: 1.289 }, luz: { x: 1.325, z: 1.553, l: 0.182, giro: 0.055 } };
var TOMADAS = [{ id: "painel", nome: "tomada embaixo do painel", parede: "fun", x: 1.75, y: 0.424, z: 0, bocas: 4, ok: true }, { id: "quebrada", nome: "caixa aberta à esquerda do painel", parede: "fun", x: 1.212, y: 0.432, z: 0, bocas: 0, ok: false }, { id: "mesa", nome: "caixa sem tampa atrás da mesa: fios soltos e 2 cabos de rede", parede: "dir", x: S.W, y: 0.4, z: 2.98, bocas: 0, ok: false }, { id: "janela", nome: "tomada embaixo da janela", parede: "tras", x: 2.03, y: 0.3, z: S.D, bocas: 1, ok: true }];
var { W, D, H, HL, e } = S;
var PAREDES = { fun: { o: [0, 0, 0], u: [W, 0, 0], n: [0, 0, 1], l: W }, dir: { o: [W, 0, 0], u: [0, 0, D], n: [-1, 0, 0], l: D }, tras: { o: [W, 0, D], u: [-W, 0, 0], n: [0, 0, -1], l: W }, esq: { o: [0, 0, D], u: [0, 0, -D], n: [1, 0, 0], l: D } };
var FUROS = { fun: [[S.P1.a, 0, S.P1.b, S.P1.h]], dir: [], tras: [[W - S.P3.b, 0, W - S.P3.a, S.P3.h], [W - S.J.b, S.J.y0, W - S.J.a, S.J.y1]], esq: [[D - S.P2.b, 0, D - S.P2.a, S.P2.h], [D - S.C.b, 0, D - S.C.a, S.C.h], [D - S.quadro.z - S.quadro.w / 2 + 0.018, S.quadro.y - S.quadro.h / 2 + 0.018, D - S.quadro.z + S.quadro.w / 2 - 0.018, S.quadro.y + S.quadro.h / 2 - 0.018]] };
var fechaCom = (m, mats) => {
  const c = comMats(mats);
  const p = m.fecha(c.cores);
  p.mats = c.mats;
  return p;
};
function parede(q, mat, op = {}) {
  const P = PAREDES[q], m = new Molde("par_" + q);
  const uvm = P.n[0] ? (p) => [p[2] + (P.n[0] > 0 ? 0.7 : 1.9), -p[1] + 2.6] : (p) => [p[0] + (P.n[2] > 0 ? 0 : 2.2), -p[1] + 2.6];
  m.plano("t", P.o, P.u, [0, H, 0], { res: 0.036, furos: FUROS[q], uvm });
  m.plano("t", [P.o[0], H, P.o[2]], P.u, [0, HL - H, 0], { res: 0.05, uvm });
  return fechaCom(m, { t: mat || MAT.branco, ...op });
}
function piso(mat) {
  const m = new Molde("piso");
  m.plano("t", [0, 0, D], [W, 0, 0], [0, 0, -D], { res: 0.026, camada: CAM.PISO, uvm: (p) => [p[0], p[2]] });
  return fechaCom(m, { t: mat || MAT.piso });
}
function rodape(o = {}) {
  const { h = 0.09, e: es = 0.01, mat = "rodape", fun = null, tipo = "reto" } = o;
  const m = new Molde("rodape");
  if (tipo === "sem" || h <= 0) {
    m.face(mat, [0, -0.02, 0], [0.01, 0, 0], [0, 5e-3, 0], { nu: 1, nv: 1 });
    return fechaCom(m, o.mats || {});
  }
  const pf = tipo === "reto" ? [[es, 0], [es, h - 2e-3], [es - 2e-3, h], [0, h]] : tipo === "frisado" ? [[es, 0], [es, h * 0.62], [es - 3e-3, h * 0.64], [es - 3e-3, h * 0.7], [es, h * 0.72], [es, h * 0.88], [es - 4e-3, h * 0.95], [es - 8e-3, h], [0, h]] : [[es, 0], [es, h * 0.8], [es - 2e-3, h * 0.88], [es - 6e-3, h * 0.95], [es - 0.01, h], [0, h]];
  const g = [[es, 0], [es, h], [0, h]];
  const t = (a, b, mt = mat) => m.perfil(mt, pf, [a, b], 0, { pg: g, L: 0.2 });
  const f = fun || mat;
  t([0, 0], [S.P1.a - 0.045, 0], f);
  t([S.P1.b + 0.045, 0], [W, 0], f);
  t([W, 0], [W, D]);
  t([W, D], [S.P3.b, D]);
  t([S.P3.a, D], [0, D]);
  t([0, D], [0, S.C.b]);
  t([0, S.C.b], [-e, S.C.b]);
  t([-e, S.C.a], [0, S.C.a]);
  t([0, S.C.a], [0, S.P2.b + 0.045]);
  return fechaCom(m, o.mats || {});
}
var MOLD = [[0, -1], [0.1, -1], [0.1, -0.83], [0.21, -0.8], [0.27, -0.64], [0.42, -0.61], [0.48, -0.43], [0.67, -0.4], [0.76, -0.22], [0.97, -0.18], [1, 0]].map(([a, b]) => [a * S.mold[1], b * S.mold[0]]);
function moldura(o = {}) {
  const m = new Molde("moldura");
  const k = MOLD;
  const z1 = S.corte;
  m.perfil("gesso", k, [[0, z1], [0, 0], [W, 0], [W, z1]].reverse().map((p) => p).reverse(), H, { pg: [[0, -S.mold[0]], [S.mold[1], 0]], L: 0.16, suave: 20 });
  return fechaCom(m, o.mats || {});
}
function vaos(o = {}) {
  const m = new Molde("vaos");
  const b = 0.05;
  const J = S.J, F = "batente";
  const bat = (w, h, I) => {
    for (const x of [-w / 2 - b / 2 + 0.012, w / 2 + b / 2 - 0.012]) m.caixa(F, [b, h + b - 0.012, 0.014], [x, (h + b - 0.012) / 2, 6e-3], { r: 3e-3, veio: "y" });
    m.caixa(F, [w - 0.024, b, 0.014], [0, h + b / 2 - 0.012, 6e-3], { r: 3e-3, veio: "x" });
    for (const x of [-w / 2 + 0.011, w / 2 - 0.011]) m.caixa(I, [0.024, h, e + 2e-3], [x, h / 2, -e / 2], { r: 2e-3, veio: "y", L: 0.2 });
    m.caixa(I, [w - 0.046, 0.024, e + 2e-3], [0, h - 0.012, -e / 2], { r: 2e-3, veio: "x", L: 0.2 });
    for (const x of [-w / 2 + 0.029, w / 2 - 0.029]) m.caixa(I, [0.012, h - 0.024, 0.05], [x, (h - 0.024) / 2, -0.055], { r: 2e-3, veio: "y", gi: false });
    m.caixa("granito", [w - 0.04, 0.012, e + 0.03], [0, 3e-3, -e / 2], { r: 2e-3 });
  };
  const w1 = S.P1.b - S.P1.a, w2 = S.P2.b - S.P2.a, w3 = S.P3.b - S.P3.a, wc = S.C.b - S.C.a;
  m.em((S.P1.a + S.P1.b) / 2, 0, 0, () => bat(w1, S.P1.h, "batente_q"));
  m.em(0, 0, (S.P2.a + S.P2.b) / 2, () => bat(w2, S.P2.h, "batente_in"), [0, Math.PI / 2, 0]);
  const requadro = (w, h, sol = true, par = "branco") => {
    m.face(par, [-w / 2, 0, 0], [0, 0, -e], [0, h, 0], { L: 0.3 });
    m.face(par, [w / 2, 0, -e], [0, 0, e], [0, h, 0], { L: 0.3 });
    m.face(par, [-w / 2, h, 0], [0, 0, -e], [w, 0, 0], { L: 0.3 });
    if (sol) m.caixa("granito", [w, 0.012, e + 0.02], [0, 4e-3, -e / 2 + 4e-3], { r: 2e-3 });
  };
  m.em(0, 0, (S.C.a + S.C.b) / 2, () => requadro(wc, S.C.h), [0, Math.PI / 2, 0]);
  m.em((S.P3.a + S.P3.b) / 2, 0, D, () => requadro(w3, S.P3.h), [0, Math.PI, 0]);
  const wj = J.b - J.a, hj = J.y1 - J.y0;
  m.em((J.a + J.b) / 2, J.y0, D, () => {
    requadro(wj, hj, false);
    m.caixa("granito", [wj + 0.05, 0.025, e + 0.05], [0, -0, -e / 2 + 0.012], { r: 4e-3 });
  }, [0, Math.PI, 0]);
  return fechaCom(m, o.mats || {});
}
function folhaMadeira(w, { mat = "porta", friso = "porta_friso", topo = "porta_topo", liso = false, mats = {}, h = S.P1.h - 0.03 } = {}) {
  const m = new Molde("folha" + w);
  const t = 0.035, W0 = w - 0.052;
  m.em(0, 0, t, () => {
    m.caixa(friso, [W0 - 2e-3, h - 2e-3, t - 7e-3], [W0 / 2, h / 2 + 0.01, -t / 2], { r: 1e-3, veio: "y", L: 0.3, gi: false });
    for (const x of [-2e-4, W0 + 2e-4]) m.caixa(topo, [16e-4, h, t - 1e-3], [x, h / 2 + 0.01, -t / 2], { r: 6e-4, veio: "y", gi: false });
    m.sombra([0.06, 0.06, 0.06], [W0 - 0.02, h - 0.02, t - 0.012], [W0 / 2, h / 2 + 0.01, -t / 2]);
    const nl = liso ? 1 : 7, xs = liso ? [0, W0] : [0, W0 * 0.7, W0], gp = 42e-4;
    for (const s of [1, -1]) for (let j = 0; j < nl; j++) for (let i = 0; i < xs.length - 1; i++) {
      const x0 = xs[i] + (i ? gp / 2 : 0), x1 = xs[i + 1] - (i < xs.length - 2 ? gp / 2 : 0), y0 = 0.01 + h * j / nl + (j ? gp / 2 : 0), y1 = 0.01 + h * (j + 1) / nl - (j < nl - 1 ? gp / 2 : 0);
      m.caixa(mat, [x1 - x0, y1 - y0, 45e-4], [(x0 + x1) / 2, (y0 + y1) / 2, s > 0 ? -22e-4 : -t + 22e-4], { r: 16e-4, s: 1, veio: "y", L: 0.26, faces: s > 0 ? "xXyYZ" : "xXyYz" });
    }
    for (const s of [0, -t]) {
      const z = s === 0 ? 4e-3 : -t - 4e-3, q = s === 0 ? 1 : -1;
      m.em(W0 - 0.055, 1, z, () => {
        m.caixa("latao_env", [0.038, 0.2, 6e-3], [0, 0, 0], { r: 28e-4, gi: false });
        m.tubo("latao_env", [[0, 0.035, 0], [0, 0.035, 0.045 * q], [-0.02, 0.035, 0.05 * q], [-0.115, 0.032, 0.05 * q]], 85e-4, { n: 30 });
        m.em(0, -0.045, 35e-4 * q, () => m.cilindro("preto_fosco", 4e-3, 1e-3, { gi: false }), [Math.PI / 2, 0, 0]);
      });
    }
    for (const y of [0.24, 1.02, 1.86]) m.em(-4e-3, y, -2e-3, () => {
      m.cilindro("latao_env", 65e-4, 0.085, { y: -0.04, gi: false });
      m.caixa("latao_env", [0.03, 0.085, 16e-4], [0.016, 0, 6e-4], { r: 4e-4, gi: false });
    });
  });
  return fechaCom(m, { ...mats });
}
var P3w = S.P3.b - S.P3.a - 0.012;
var P3h = S.P3.h - 0.02;
var P3l = P3w - 0.068;
var P3y = [0.03, P3h - 0.02];
var P3q = 0.055;
var P3M = { lw: P3l, q: P3q, y0: P3y[0] + 1.025, y1: P3y[1] - 0.06 };
function p3Quadro(A = "alum_nat", mats = {}) {
  const m = new Molde("p3q");
  const w = P3w, h = P3h;
  m.caixa(A, [0.03, h + 0.01, 0.06], [-w / 2 + 0.015, h / 2 + 0.01, 0], { r: 2e-3, veio: "y" });
  m.caixa(A, [0.03, h + 0.01, 0.06], [w / 2 - 0.015, h / 2 + 0.01, 0], { r: 2e-3, veio: "y" });
  m.caixa(A, [w - 0.06, 0.03, 0.06], [0, h + 0, 0], { r: 2e-3 });
  return fechaCom(m, mats);
}
function p3Folha(A = "alum_nat", mats = {}) {
  const m = new Molde("p3f");
  const lw = P3l, q = P3q, t = 0.032, [y0, y1] = P3y;
  m.em(lw / 2 + 4e-3, 0, t / 2, () => {
    for (const s of [-1, 1]) m.caixa(A, [q, y1 - y0, t], [s * (lw / 2 - q / 2), (y0 + y1) / 2, 0], { r: 3e-3, veio: "y" });
    m.caixa(A, [lw - 2 * q, 0.11, t], [0, y0 + 0.055, 0], { r: 3e-3 });
    m.caixa(A, [lw - 2 * q, 0.045, t], [0, y0 + 0.27, 0], { r: 3e-3 });
    m.caixa(A, [lw - 2 * q, 0.07, t], [0, y0 + 0.99, 0], { r: 3e-3 });
    m.caixa(A, [lw - 2 * q, 0.06, t], [0, y1 - 0.03, 0], { r: 3e-3 });
    for (let i = 0; i < 8; i++) m.em(0, y0 + 0.122 + i * 0.0165, 0, () => m.caixa(A, [lw - 2 * q, 0.013, 0.012], [0, 0, 0], { r: 2e-3, gi: i % 3 === 0 }), [-0.5, 0, 0]);
    const a = y0 + 0.292, b = y0 + 0.955;
    m.face("vidro", [-(lw / 2 - q), a, 2e-3], [lw - 2 * q, 0, 0], [0, b - a, 0], { gi: false, nu: 1, nv: 1 });
    for (const [a2, b2] of [[y0 + 0.292, y0 + 0.955], [y0 + 1.025, y1 - 0.06]]) for (let i = 0; i < 4; i++) {
      const x = (-0.5 + (i + 1) / 5) * (lw - 2 * q);
      m.caixa(A, [0.014, b2 - a2, 0.01], [x, (a2 + b2) / 2, 0.013], { r: 2e-3, veio: "y", s: 1 });
    }
    for (const z of [t / 2, -t / 2]) {
      const k = z > 0 ? 1 : -1;
      m.em(lw / 2 - q / 2, y0 + 1, z, () => {
        m.caixa("cromo", [0.036, 0.17, 5e-3], [0, -0.01, 2e-3 * k], { r: 24e-4, gi: false });
        m.tubo("cromo", [[0, 0.02, 0], [0, 0.02, 0.04 * k], [-0.015, 0.02, 0.046 * k], [-0.105, 0.018, 0.046 * k]], 8e-3, { n: 28 });
      });
    }
    for (const y of [0.3, 1.05, 1.85]) m.em(-lw / 2 - 4e-3, y, -t / 2, () => m.cilindro(A, 8e-3, 0.08, { gi: false }));
  });
  return fechaCom(m, mats);
}
function p3Postigo(A = "alum_nat", mats = {}) {
  const m = new Molde("p3v");
  const w = P3l - 2 * P3q - 6e-3, h = P3M.y1 - P3M.y0 - 6e-3, b = 0.022;
  for (const x of [b / 2, w - b / 2]) m.caixa(A, [b, h, 0.016], [x, h / 2, 0], { r: 2e-3, veio: "y" });
  for (const y of [b / 2, h - b / 2]) m.caixa(A, [w - 2 * b, b, 0.016], [w / 2, y, 0], { r: 2e-3 });
  m.face("vidro", [b, b, 1e-3], [w - 2 * b, 0, 0], [0, h - 2 * b, 0], { gi: false, nu: 1, nv: 1 });
  m.em(w - b / 2, h * 0.5, 9e-3, () => {
    m.caixa("preto_fosco", [0.018, 0.055, 8e-3], [0, 0, 0], { r: 3e-3, gi: false });
    m.caixa("preto_fosco", [0.01, 0.022, 0.016], [0, 4e-3, 6e-3], { r: 3e-3, gi: false });
  });
  return fechaCom(m, mats);
}
var JM = { w: S.J.b - S.J.a - 6e-3, h: S.J.y1 - S.J.y0 - 0.016 };
var janelaM = { ...JM, fw: JM.w / 2 + 0.01, curso: JM.w / 2 - 0.05 };
function janelaQuadro(A = "alum_nat", mats = {}) {
  const { w, h } = JM, m = new Molde("janq");
  m.caixa(A, [w, 0.03, 0.07], [0, 0.027, 0], { r: 2e-3 });
  m.caixa(A, [w, 0.03, 0.07], [0, h - 5e-3, 0], { r: 2e-3 });
  for (const s of [-1, 1]) m.caixa(A, [0.028, h - 0.05, 0.07], [s * (w / 2 - 0.014), h / 2 + 0.01, 0], { r: 2e-3, veio: "y" });
  for (const z of [-0.02, 0, 0.02]) m.caixa(A, [w - 0.06, 8e-3, 4e-3], [0, 0.045, z], { r: 1e-3, gi: false });
  return fechaCom(m, mats);
}
function janelaFolha(A = "alum_nat", mats = {}, trinco = false) {
  const { h } = JM, fw = janelaM.fw, m = new Molde("janf");
  const y0 = 0.045, y1 = h - 0.02;
  for (const s of [-1, 1]) m.caixa(A, [0.035, y1 - y0, 0.022], [s * (fw / 2 - 0.0175), (y0 + y1) / 2, 0], { r: 2e-3, veio: "y" });
  for (const y of [y0 + 0.02, y1 - 0.02]) m.caixa(A, [fw - 0.07, 0.04, 0.022], [0, y, 0], { r: 2e-3 });
  m.face("vidro", [-fw / 2 + 0.03, y0 + 0.03, 0], [fw - 0.06, 0, 0], [0, y1 - y0 - 0.06, 0], { gi: false, nu: 1, nv: 1 });
  if (trinco) m.em(-fw / 2 + 0.018, h * 0.55, 0.014, () => m.caixa("preto_fosco", [0.018, 0.05, 8e-3], [0, 0, 0], { r: 3e-3, gi: false }));
  return fechaCom(m, mats);
}

export {
  S,
  TOMADAS,
  fechaCom,
  MOLD,
  folhaMadeira,
  P3M,
  p3Quadro,
  p3Folha,
  p3Postigo,
  janelaM,
  janelaQuadro,
  janelaFolha,
  casca_exports
};
