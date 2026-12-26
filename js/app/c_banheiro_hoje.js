import {
  abreFecha
} from "./c_cozinha_movel.js";
import {
  escreve,
  feito,
  rotula
} from "./c_pecas_marcas.js";
import {
  M_AGUA,
  comAgua,
  comAguas,
  comTemp,
  descarga,
  fios,
  jato
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import {
  Path,
  Shape,
  Vector2
} from "./c_build_three.module.js";

// v2/js/banheiro/hoje.js
var PI = Math.PI;
var H2 = PI / 2;
var pl = (cor, rug = 0.4, o = {}) => ({ cor, rug, det: "plastico", detE: 0.012, detA: 0.3, f0: 0.045, ...o });
var LOUCA = { cor: "#f1f0ec", rug: 0.09, det: "polido", f0: 0.05 };
var CROMO = { cor: "#d2d4d6", rug: 0.13, met: 1, det: "polido" };
var AGUA = M_AGUA.agua;
var GOTAS = M_AGUA.gotas;
function casco(m, mat, F, { nu = 72, k = 7, gu = 16, gv = 10, x0 = 0, ...o } = {}) {
  const n = F.length - 1, t = (c, i) => {
    if (i <= 0 || i >= n) return 0;
    const a = F[i][c] - F[i - 1][c], b = F[i + 1][c] - F[i][c];
    return a * b <= 0 ? 0 : 2 * a * b / (a + b);
  };
  const em = (v) => {
    const q = Math.min(n - 1e-6, v * n), i = q | 0, s = q - i, s2 = s * s, s3 = s2 * s;
    return F[i].map((_, c) => (2 * s3 - 3 * s2 + 1) * F[i][c] + (s3 - 2 * s2 + s) * t(c, i) + (-2 * s3 + 3 * s2) * F[i + 1][c] + (s3 - s2) * t(c, i + 1));
  };
  m.superficie(mat, (u, v) => {
    const [y, w, df, db, e, z0] = em(v), a = u * PI * 2, c = Math.cos(a), s = -Math.sin(a), r = Math.pow(Math.abs(c) ** e + Math.abs(s) ** e, -1 / e);
    return [x0 + c * r * w / 2, y, z0 + s * r * (s > 0 ? df : db)];
  }, { nu, nv: n * k, gu, gv, ciclo: true, ...o });
}
function vaso() {
  const m = new Molde("vaso");
  m.L = 0.09;
  const L = "louca";
  casco(m, L, [[0, 0.235, 0.175, 0.215, 2.7, 0.02], [0.012, 0.238, 0.178, 0.217, 2.7, 0.02], [0.03, 0.222, 0.162, 0.206, 2.6, 0.02], [0.12, 0.205, 0.145, 0.2, 2.5, 0.02], [0.21, 0.235, 0.18, 0.2, 2.4, 0.03], [0.3, 0.315, 0.225, 0.2, 2.3, 0.055], [0.355, 0.355, 0.252, 0.196, 2.25, 0.062], [0.385, 0.362, 0.258, 0.198, 2.25, 0.062], [0.396, 0.352, 0.252, 0.192, 2.25, 0.062], [0.398, 0.31, 0.232, 0.17, 2.2, 0.062], [0.392, 0.262, 0.196, 0.14, 2.2, 0.062], [0.36, 0.255, 0.19, 0.135, 2.2, 0.062], [0.28, 0.215, 0.155, 0.12, 2.1, 0.055], [0.205, 0.105, 0.07, 0.075, 2, 0.035], [0.195, 0.02, 0.015, 0.015, 2, 0.03]], { nu: 88, gv: 14 });
  m.face("ag_v", [-0.052, 0.222, 0.1], [0.104, 0, 0], [0, 0, -0.115], { gi: false, nu: 1, nv: 1 });
  m.caixa(L, [0.215, 0.085, 0.17], [0, 0.352, -0.185], { r: 0.028, s: 5 });
  m.caixa(L, [0.18, 0.31, 0.15], [0, 0.155, -0.15], { r: 0.045, s: 5 });
  for (const s of [-1, 1]) m.em(s * 0.1, 0, -0.03, () => m.revolve("branco_brilho", [[0.013, 0], [0.013, 0.012], [9e-3, 0.018], [0, 0.0195]], { seg: 24, gi: false }));
  casco(m, L, [[0.392, 0.325, 0.07, 0.078, 7, -0.238], [0.4, 0.345, 0.08, 0.082, 8, -0.238], [0.56, 0.358, 0.085, 0.083, 9, -0.238], [0.722, 0.366, 0.088, 0.084, 9, -0.238], [0.728, 0.364, 0.087, 0.083, 9, -0.238]], { nu: 112, k: 4 });
  m.caixa(L, [0.35, 4e-3, 0.15], [0, 0.395, -0.238], { r: 0, s: 0, gi: false });
  casco(m, L, [[0.726, 0.372, 0.091, 0.086, 9, -0.238], [0.73, 0.38, 0.095, 0.087, 9, -0.238], [0.75, 0.382, 0.096, 0.087, 9, -0.238], [0.761, 0.374, 0.091, 0.084, 8, -0.238], [0.765, 0.3, 0.07, 0.066, 6, -0.238], [0.7655, 0.02, 0.01, 0.01, 2, -0.238]], { nu: 112, k: 4 });
  m.em(0, 0.765, -0.238, () => {
    m.revolve("cromo", [[0.026, 0], [0.026, 3e-3], [0.023, 55e-4], [0, 62e-4]], { seg: 44, gi: false });
    m.caixa("fundo_preto", [12e-4, 6e-4, 0.046], [4e-3, 63e-4, 0], { r: 0, s: 0, gi: false });
  });
  const z0 = 0.062, P = [0, 0.405, -0.108];
  m.no("assento", P, () => m.em(-P[0], -P[1], -P[2], () => {
    casco(m, "tpa", [[0.399, 0.352, 0.254, 0.15, 2.2, z0], [0.404, 0.366, 0.262, 0.154, 2.2, z0], [0.413, 0.366, 0.262, 0.154, 2.2, z0], [0.417, 0.35, 0.252, 0.148, 2.2, z0], [0.415, 0.255, 0.195, 0.115, 2.2, z0], [0.401, 0.248, 0.19, 0.112, 2.2, z0]], { nu: 88, k: 5 });
  }));
  m.no("tampa", [0, 0.416, -0.108], () => m.em(0, -0.416, 0.108, () => {
    casco(m, "tpa", [[0.4185, 0.345, 0.25, 0.158, 2.2, z0], [0.4185, 0.364, 0.262, 0.162, 2.2, z0], [0.423, 0.368, 0.264, 0.163, 2.2, z0], [0.43, 0.364, 0.261, 0.161, 2.2, z0], [0.435, 0.335, 0.238, 0.148, 2.2, z0], [0.438, 0.2, 0.14, 0.09, 2.1, z0], [0.4385, 0.01, 0.01, 0.01, 2, z0]], { nu: 88, k: 6 });
  }));
  for (const s of [-1, 1]) m.em(s * 0.075, 0.41, -0.106, () => m.cilindro("tpa", 0.011, 0.04, { y: -0.02, seg: 22, gi: false }), [0, 0, H2]);
  m.tubo("cromo", [[-0.15, 0.4, -0.25], [-0.15, 0.33, -0.262], [-0.185, 0.24, -0.285], [-0.205, 0.215, -0.322]], 55e-4, { n: 30, lados: 12 });
  m.em(-0.205, 0.215, -0.33, () => m.revolve("cromo", [[0.024, 0], [0.022, 6e-3], [0.01, 0.01], [0.01, 0.02], [0, 0.02]], { seg: 32, gi: false }), [H2, 0, 0]);
  descarga(m, "de");
  return comAguas(abreFecha(feito(m, { ...M_AGUA, louca: LOUCA, tpa: pl("#f2f1ee", 0.16), ag_v: { cor: "#dfe7e8", rug: 0.03, f0: 0.05 } }, {}), [{ no: "tampa", e: "x", max: -1.6 }], { w0: 4.4 }), ["de"]);
}
function pia() {
  const m = new Molde("pia");
  m.L = 0.08;
  const L = "louca";
  casco(m, L, [[0, 0.185, 0.092, 0.07, 2.5, -0.035], [0.012, 0.188, 0.094, 0.071, 2.5, -0.035], [0.03, 0.172, 0.084, 0.066, 2.4, -0.035], [0.14, 0.15, 0.072, 0.062, 2.3, -0.035], [0.42, 0.14, 0.068, 0.06, 2.3, -0.035], [0.6, 0.15, 0.074, 0.064, 2.3, -0.035], [0.7, 0.185, 0.092, 0.085, 2.3, -0.035]], { nu: 64, k: 5 });
  casco(m, L, [[0.655, 0.12, 0.055, 0.08, 2.2, -0.02], [0.672, 0.2, 0.095, 0.11, 2.3, -0.02], [0.71, 0.3, 0.14, 0.14, 2.4, -0.018], [0.762, 0.4, 0.182, 0.166, 2.6, -0.012], [0.795, 0.436, 0.198, 0.172, 2.8, -0.012], [0.812, 0.44, 0.2, 0.172, 2.8, -0.012], [0.82, 0.432, 0.196, 0.168, 2.8, -0.012], [0.8205, 0.372, 0.172, 0.075, 2.4, -4e-3], [0.812, 0.352, 0.162, 0.066, 2.3, -2e-3], [0.775, 0.31, 0.14, 0.058, 2.2, 0], [0.735, 0.215, 0.095, 0.05, 2.1, 4e-3], [0.716, 0.09, 0.04, 0.036, 2, 0.01], [0.713, 0.04, 0.02, 0.02, 2, 0.01]], { nu: 96, gv: 14 });
  m.caixa(L, [0.424, 0.03, 0.092], [0, 0.8055, -0.1385], { r: 0.012, s: 5 });
  m.caixa(L, [0.34, 0.1, 0.06], [0, 0.75, -0.154], { r: 0.02, s: 3, gi: false });
  m.em(0, 0.7135, 0.01, () => {
    m.revolve("cromo", [[0.0215, 0], [0.0215, 18e-4], [0.017, 26e-4], [0.0155, 6e-4]], { seg: 36, gi: false });
    m.cilindro("fundo_preto", 0.0155, 8e-4, { gi: false, seg: 28 });
    for (const a of [0, 1]) m.caixa("cromo", [0.03, 12e-4, 22e-4], [0, 14e-4, 0], { r: 0, s: 0, gi: false });
  });
  m.em(0, 0.795, -0.0745, () => m.revolve("fundo_preto", [[6e-3, 0], [0, 3e-4]], { seg: 20, gi: false }), [1.2, 0, 0]);
  m.em(0.03, 0.8203, -0.142, () => {
    m.revolve("cromo", [[0.024, 0], [0.0235, 4e-3], [0.017, 9e-3], [0.0155, 0.03], [0.0165, 0.055], [0.0165, 0.066], [0, 0.066]], { seg: 40, gi: false });
    m.tubo("cromo", [[0, 0.04, 0], [0, 0.05, 0.03], [0, 0.05, 0.07], [0, 0.04, 0.088], [0, 0.028, 0.093]], 98e-4, { n: 40, lados: 22 });
    m.em(0, 0.027, 0.0935, () => m.cilindro("cromo", 0.0112, 0.01, { seg: 28, gi: false, y: -6e-3 }));
    m.em(0, 0.066, 0, () => {
      m.revolve("cromo", [[0.014, 0], [0.018, 4e-3], [0.0195, 0.014], [0.017, 0.024], [0, 0.027]], { seg: 40, gi: false });
      m.caixa("cromo", [0.012, 8e-3, 0.034], [0, 0.02, 0.022], { r: 3e-3, s: 4, gi: false });
    });
  });
  jato(m, "ag", { p: [0.03, 0.843, -0.0485], y1: 0.728, r: 52e-4, bate: 0.034 });
  return comAgua(feito(m, { louca: LOUCA, agua: AGUA, chuva: M_AGUA.chuva, respingo: M_AGUA.respingo, gotas: GOTAS }));
}
var sabonete = () => {
  const m = new Molde("sab");
  m.L = 0.05;
  casco(m, "corpo", [[0, 0.06, 0.026, 0.026, 3, 0], [3e-3, 0.066, 0.029, 0.029, 3, 0], [0.135, 0.066, 0.029, 0.029, 3, 0], [0.15, 0.052, 0.024, 0.024, 2.6, 0], [0.157, 0.028, 0.014, 0.014, 2, 0], [0.166, 0.026, 0.013, 0.013, 2, 0]], { nu: 56, k: 4 });
  m.cilindro("tp", 0.0145, 0.018, { y: 0.165, seg: 32, gi: false });
  m.cilindro("tp", 45e-4, 0.018, { y: 0.182, seg: 16, gi: false });
  m.caixa("tp", [0.022, 0.012, 0.04], [0, 0.204, 0.01], { r: 4e-3, s: 4, gi: false });
  m.superficie("rot", (u, v) => {
    const a = (u - 0.5) * 1.9, r = Math.pow(Math.abs(Math.sin(a)) ** 3 + Math.abs(Math.cos(a)) ** 3, -1 / 3);
    return [Math.sin(a) * r * 0.0333, 0.03 + v * 0.092, Math.cos(a) * r * 0.0293];
  }, { nu: 36, nv: 2, gi: false });
  m.superficie("fx", (u, v) => {
    const a = (u - 0.5) * 1.9, r = Math.pow(Math.abs(Math.sin(a)) ** 3 + Math.abs(Math.cos(a)) ** 3, -1 / 3);
    return [Math.sin(a) * r * 0.0336, 0.094 + v * 0.018, Math.cos(a) * r * 0.0296];
  }, { nu: 36, nv: 2, gi: false });
  escreve(m, "tp", "SKALA", 0.0105, [0, 0.078, 0.03]);
  escreve(m, "tp", "condicionador", 42e-4, [0, 0.062, 0.03]);
  escreve(m, "rot", "AMARENA", 62e-4, [0, 0.103, 0.0303]);
  return feito(m, { corpo: pl("#f3e9ee", 0.28), tp: pl("#f4f2f0", 0.25), rot: pl("#d983ad", 0.3), fx: pl("#f1d21e", 0.35) });
};
var esponja = () => {
  const m = new Molde("espj");
  m.em(0, 0, 0, () => {
    m.caixa("am", [0.105, 0.02, 0.066], [0, 0.01, 0], { r: 4e-3, s: 3, L: 0.05 });
    m.caixa("ve", [0.105, 7e-3, 0.066], [0, 0.0235, 0], { r: 25e-4, s: 2, L: 0.05 });
  });
  return feito(m, { am: { cor: "#e3c21c", rug: 0.95, det: "cimento", detE: 6e-3, detA: 1.4 }, ve: { cor: "#1f5a37", rug: 0.98, det: "pelo", detA: 1 } });
};
function espelheira() {
  const m = new Molde("espel"), w = 0.305, h = 0.405, B = 0.018;
  const forma = (a, b, q) => {
    const s = new Shape(), x = a / 2, y = b / 2;
    s.moveTo(-x, -y);
    s.quadraticCurveTo(0, -y - q, x, -y);
    s.lineTo(x, y);
    s.quadraticCurveTo(0, y + q, -x, y);
    s.closePath();
    return s;
  };
  m.caixa("pla", [w - 0.016, h - 0.01, 0.072], [0, 0, 0.036], { r: 6e-3, s: 3, L: 0.1 });
  for (const y of [0.02, -0.11]) m.caixa("pla", [w - 0.03, 4e-3, 0.055], [0, y, 0.036], { r: 0, s: 0, gi: false });
  m.no("porta", [-w / 2 + 4e-3, 0, 0.074], () => m.em(w / 2 - 4e-3, 0, -0.074, () => {
    const f = forma(w, h, B), q = new Path(), x = w / 2 - 0.031, y = h / 2 - 0.03;
    q.moveTo(-x, -y);
    q.lineTo(-x, y);
    q.lineTo(x, y);
    q.lineTo(x, -y);
    q.closePath();
    f.holes.push(q);
    m.em(0, 0, 0.074, () => m.extrude("pla", f, 0.02, { b: 5e-3, s: 5, L: 0.08 }));
    m.face("espelho", [-x - 1e-3, -y - 1e-3, 0.0845], [2 * x + 2e-3, 0, 0], [0, 2 * y + 2e-3, 0], { fl: 2, nu: 2, nv: 3 });
    m.face("pla", [x, -y, 0.0755], [-2 * x, 0, 0], [0, 2 * y, 0], { gi: false });
  }));
  return abreFecha(feito(m, { pla: pl("#efeee6", 0.32) }), [{ no: "porta", e: "y", max: -1.75 }], { w0: 5 });
}
var perfuminho = () => {
  const m = new Molde("perf");
  casco(m, "v", [[0, 0.03, 0.012, 0.012, 3, 0], [2e-3, 0.034, 0.014, 0.014, 3, 0], [0.05, 0.03, 0.013, 0.013, 3, 0], [0.058, 0.014, 7e-3, 7e-3, 2, 0]], { nu: 40, k: 4, gi: false });
  rotula(m, "lt", "natura", 52e-4, [0.016, 0.0137, 3], 0.03);
  m.cilindro("t", 85e-4, 0.016, { y: 0.057, seg: 26, gi: false });
  m.cilindro("t", 55e-4, 0.01, { y: 0.073, seg: 20, gi: false });
  return feito(m, { v: pl("#f1efe9", 0.3), t: pl("#fbfaf6", 0.3), lt: pl("#8a5a2b", 0.4) });
};
function portaEscovas() {
  const m = new Molde("pesc");
  m.L = 0.06;
  m.caixa("pla", [0.205, 0.082, 0.042], [0, 0, 0.021], { r: 0.01, s: 5 });
  m.caixa("vis", [0.052, 0.036, 14e-4], [0.06, 8e-3, 0.0424], { r: 6e-4, s: 2, gi: false });
  escreve(m, "num", "08", 85e-4, [0.052, 8e-3, 0.0433]);
  escreve(m, "num", "30", 85e-4, [0.068, 8e-3, 0.0433]);
  for (const q of [-1, 1]) m.caixa("num", [13e-4, 13e-4, 2e-4], [0.06, 8e-3 + q * 21e-4, 0.0434], { r: 0, s: 0, gi: false });
  m.em(-0.08, 6e-3, 0.0422, () => m.cilindro("cz", 6e-3, 12e-4, { seg: 28, gi: false }), [H2, 0, 0]);
  for (let i = 0; i < 4; i++) {
    const x = -0.052 + i * 0.025;
    m.caixa("fundo_preto", [0.013, 0.017, 8e-4], [x, -0.02, 0.0422], { r: 2e-4, s: 1, gi: false });
    m.caixa("cz", [0.0162, 0.0202, 6e-4], [x, -0.02, 0.042], { r: 2e-4, s: 1, gi: false });
  }
  m.caixa("pla", [0.04, 0.034, 0.046], [0.128, -0.018, 0.024], { r: 7e-3, s: 4, gi: false });
  m.caixa("fundo_preto", [0.018, 4e-3, 0.016], [0.128, -0.036, 0.028], { r: 1e-3, gi: false });
  m.em(-0.062, 0.043, 0.024, () => {
    m.tubo("rs", [[-0.08, 6e-3, 0], [-0.02, 5e-3, 3e-3], [0.095, 6e-3, 0]], 42e-4, { n: 24, lados: 12 });
    m.caixa("br", [0.026, 0.01, 0.01], [-0.092, 7e-3, 0], { r: 2e-3, s: 3, gi: false });
    m.caixa("az", [0.022, 0.01, 8e-3], [-0.093, 0.015, 0], { r: 15e-4, gi: false });
  }, [0, 0, 0.05]);
  return feito(m, { pla: pl("#f0efec", 0.26), vis: { cor: "#0b0c0e", rug: 0.07, f0: 0.05 }, num: { cor: "#cfe6ff", emi: "#bfe0ff", emiI: 1.6, rug: 0.5 }, cz: pl("#8d9093", 0.4), rs: pl("#d13b78", 0.3), br: pl("#f3f2ef", 0.3), az: pl("#4c8fd0", 0.6) });
}
function boxCanto() {
  const m = new Molde("box"), X = 0.8, Z = 0.78, h = 1.9, cx = X / 2, cz = Z / 2, A = "alb";
  m.L = 0.13;
  m.em(-cx, 0, -cz, () => {
    m.caixa("granito_b", [X + 0.03, 0.038, 0.06], [(X + 0.03) / 2, 0.019, Z], { r: 4e-3, s: 3 });
    m.caixa("granito_b", [0.06, 0.038, Z - 0.03], [X, 0.019, (Z - 0.03) / 2], { r: 4e-3, s: 3 });
    const lado = (L, fn) => fn(() => {
      const ov = [];
      for (let i = 0; i <= 28; i++) {
        const a = i / 28 * 2 * PI, e = 3.2, c = Math.cos(a), s = Math.sin(a), r = Math.pow(Math.abs(c) ** e + Math.abs(s) ** e, -1 / e);
        ov.push([c * r * 0.03, h + s * r * 0.034]);
      }
      m.superficie(A, (u, v) => {
        const q = ov[Math.round(v * 28)];
        return [u * (L - 0.012), q[1], q[0]];
      }, { nu: 6, nv: 28, gu: 6, gv: 8, ciclo: false, esc: [L, 0.2] });
      m.caixa(A, [L - 0.02, 0.022, 0.036], [L / 2, 0.049, 0], { r: 3e-3, s: 3, gi: false });
      for (const z of [-0.01, 0.01]) m.caixa("esc", [L - 0.03, 0.01, 4e-3], [L / 2, 0.061, z], { r: 0, s: 0, gi: false });
      m.caixa(A, [0.022, h - 0.06, 0.03], [0.011, (h + 0.05) / 2, 0], { r: 3e-3, s: 3, L: 0.3 });
      for (const x of [0.12, 0.3]) m.caixa("esc", [0.018, 0.022, 0.01], [x, h - 0.044, 0.01], { r: 2e-3, gi: false });
    });
    const vidro = (x0, w, z) => {
      const y0 = 0.064, y1 = h - 0.03;
      m.face("vb", [x0, y0, z + 4e-3], [w, 0, 0], [0, y1 - y0, 0], { gi: false, nu: 1, nv: 1 });
      m.face("vb", [x0 + w, y0, z - 4e-3], [-w, 0, 0], [0, y1 - y0, 0], { gi: false, nu: 1, nv: 1 });
      for (const x of [x0, x0 + w]) m.caixa("vborda", [22e-4, y1 - y0, 8e-3], [x, (y0 + y1) / 2, z], { r: 4e-4, s: 1, gi: false });
    };
    const pux = (x, z) => {
      for (const s of [-1, 1]) m.em(x, 1.02, z + s * 4e-3, () => m.revolve("puxa", [[7e-3, 0], [7e-3, 0.014], [0.012, 0.018], [0.012, 0.026], [0, 0.028]], { seg: 28, gi: false }), [s * H2, 0, 0]);
    };
    lado(X, (f) => m.em(0, 0, Z, f));
    m.em(0, 0, Z, () => {
      vidro(0.022, 0.4, -0.01);
      m.no("fa", [0, 0, 0], () => {
        vidro(X - 0.415, 0.385, 0.01);
        pux(X - 0.075, 0.01);
      });
    });
    lado(Z, (f) => m.em(X, 0, 0, f, [0, -H2, 0]));
    m.em(X, 0, 0, () => {
      vidro(0.022, 0.39, 0.01);
      m.no("fb", [0, 0, 0], () => {
        vidro(Z - 0.405, 0.375, -0.01);
        pux(Z - 0.075, -0.01);
      });
    }, [0, -H2, 0]);
    m.em(X, 0, Z, () => {
      m.em(0, h, 0, () => m.revolve(A, [[0, -0.037], [0.03, -0.037], [0.036, -0.031], [0.036, 0.031], [0.03, 0.037], [0, 0.037]], { seg: 40, gi: false }));
      m.caixa(A, [0.046, 0.026, 0.046], [-4e-3, 0.051, -4e-3], { r: 4e-3, gi: false });
    });
  });
  const p = feito(m, { alb: { cor: "#d9dadb", rug: 0.36, det: "plastico", detA: 0.2, f0: 0.05, met: 0.25 }, esc: pl("#3a3c3e", 0.5), granito_b: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 }, vb: { molha: 1, cor: "#cfe3dc", rug: 0.035, vidro: 1, op: 0.075, dupla: 1 }, vborda: { cor: "#123c33", rug: 0.08, det: "polido", f0: 0.05 }, puxa: pl("#efefed", 0.25) });
  return abreFecha(p, [{ no: "fa", e: "px", max: -0.335 }, { no: "fb", e: "pz", max: -0.33, at: 0.2 }], { w0: 4.6 });
}
function chuveiro() {
  const m = new Molde("chuv");
  m.L = 0.06;
  const B = "pla";
  m.em(0, 0, 0, () => m.revolve(B, [[0.032, 0], [0.032, 4e-3], [0.026, 0.01], [0.019, 0.012]], { seg: 40, gi: false }), [H2, 0, 0]);
  m.tubo(B, [[0, 0, 4e-3], [0, 0.035, 0.08], [0, 0.08, 0.17], [0, 0.108, 0.232]], 0.0165, { n: 40, lados: 26, gi: true });
  m.em(0, 0.098, 0.27, () => {
    m.em(0, 0, 0, () => {
      m.revolve(B, [[0, -0.062], [0.054, -0.062], [0.063, -0.056], [0.066, -0.044], [0.066, -0.026], [0.061, -0.018], [0.05, -0.013], [0.047, -4e-3], [0.047, 6e-3], [0.054, 0.012], [0.057, 0.022], [0.056, 0.044], [0.05, 0.058], [0.036, 0.07], [0.018, 0.076], [0, 0.077]], { seg: 80, gs: 18 });
      m.revolve("cz", [[0.0665, -0.0275], [0.067, -0.026], [0.0665, -0.0245]], { seg: 80, gi: false });
      for (let k = 0; k < 5; k++) {
        const n = k ? k * 9 : 1, r = k * 0.0112;
        for (let i = 0; i < n; i++) {
          const a = i / n * 2 * PI + k * 0.3;
          m.em(Math.cos(a) * r, -0.062, Math.sin(a) * r, () => m.revolve("bico", [[3e-3, 0], [26e-4, -2e-3], [12e-4, -26e-4], [0, -26e-4]].reverse(), { seg: 10, gi: false }));
        }
      }
      m.no("sel", [0, 0.074, 0], () => {
        m.caixa(B, [0.016, 0.012, 0.05], [0, 4e-3, 0.016], { r: 5e-3, s: 4, gi: false });
      });
      m.em(0, 0.034, 0.0572, () => {
        escreve(m, "cz", "LORENZETTI", 68e-4, [0, 0, 0]);
      });
    });
    m.caixa("amr", [0.03, 0.011, 6e-4], [0, 0, 0.0476], { r: 2e-4, s: 1, gi: false });
  }, [0.3, 0, 0]);
  for (const [i, c] of [[0, "ver"], [1, "pre"], [2, "pre"]]) {
    const x = -0.03 - 0.012 * i;
    m.tubo(c, [[x * 0.6, 0.095 + 0.02 * i, 0], [x * 1.5, 0.115 + 0.02 * i, 0.022], [x * 1.25, 0.075 + 0.01 * i, 0.04], [-0.018, 0.06, 0.11], [-0.012, 0.108, 0.2], [-4e-3, 0.13, 0.245]], 21e-4, { n: 50, lados: 8 });
    m.em(x * 1.45, 0.108 + 0.022 * i, 0.02, () => m.caixa("pre", [0.012, 0.024, 0.01], [0, 0, 0], { r: 3e-3, gi: false }), [0, 0, 0.4 - 0.3 * i]);
  }
  m.tubo(B, [[0.012, 0.048, 0.245], [0.03, 0.012, 0.235], [0.05, -0.05, 0.2], [0.058, -0.16, 0.13], [0.05, -0.34, 0.06], [0.045, -0.7, 0.045], [0.045, -1.2, 0.05], [0.05, -1.55, 0.052]], 58e-4, { n: 90, lados: 14 });
  m.em(0.05, -1.56, 0.052, () => m.revolve(B, [[0, -0.02], [9e-3, -0.02], [0.01, 0], [7e-3, 0.022], [0, 0.022]], { seg: 22, gi: false }));
  m.em(0, 0, 0.288, () => fios(m, "ag", (i, r) => {
    const a = r() * 6.3, d = 0.044 * Math.sqrt(r());
    return [Math.cos(a) * d, Math.sin(a) * d, 0.036, -2.09, Math.cos(a) * d * 1.7, Math.sin(a) * d * 1.7 + 0.06];
  }, { q: 64, larg: 1e-3 }));
  return comTemp(comAgua(feito(m, { pla: pl("#f0efec", 0.22), cz: pl("#7b7f84", 0.4), bico: pl("#b9bbbd", 0.5), amr: pl("#e8c52c", 0.4), ver: pl("#2f8a4e", 0.45), pre: pl("#141516", 0.45), agua: AGUA, chuva: M_AGUA.chuva, respingo: M_AGUA.respingo })), { chave: "sel" });
}
function registro() {
  const m = new Molde("reg");
  m.em(0, 0, 0, () => {
    m.revolve("cromo", [[0.027, 0], [0.0265, 4e-3], [0.018, 0.01], [0.011, 0.013], [0.011, 0.03], [0.014, 0.034], [0.014, 0.04], [0, 0.042]], { seg: 44, gi: false });
  }, [H2, 0, 0]);
  m.no("man", [0, 0, 0], () => {
    for (let i = 0; i < 3; i++) m.em(0, 0, 0.036, () => {
      m.em(0, 0.018, 0, () => m.esfera("cromo", 82e-4, { seg: 22, gi: false }));
      m.em(0, 0, 0, () => m.cilindro("cromo", 52e-4, 0.02, { seg: 16, gi: false }));
    }, [0, 0, i * 2 * PI / 3 + 0.5]);
  });
  return abreFecha(feito(m), [{ no: "man", e: "z", max: 5.2 }], { w0: 3.2 });
}
function caixaTampa() {
  const m = new Molde("ctam");
  m.caixa("cz", [0.078, 0.082, 0.01], [0, 0, 5e-3], { r: 6e-3, s: 4, L: 0.05 });
  m.caixa("fundo_preto", [0.05, 0.05, 2e-3], [0, 0, 0.0102], { r: 5e-4, gi: false });
  m.caixa("vf", [0.056, 0.058, 0.012], [0, 0, 0.0165], { r: 5e-3, s: 4, gi: false });
  m.caixa("cz", [0.05, 6e-3, 0.01], [0, 0.033, 0.014], { r: 2e-3, gi: false });
  return feito(m, { cz: pl("#a9adb1", 0.4), vf: { cor: "#3a4046", rug: 0.12, vidro: 1, op: 0.6, dupla: 1 } });
}
function cantoneira() {
  const m = new Molde("cant"), w = 0.23, d = 0.105;
  const F = "pre", r = 26e-4;
  const ar = (y, q = r) => m.tubo(F, [[-w / 2, y, 4e-3], [-w / 2, y, d], [w / 2, y, d], [w / 2, y, 4e-3], [-w / 2, y, 4e-3]], q, { reto: true, lados: 10 });
  ar(0);
  ar(0.052);
  m.caixa(F, [w, 0.018, 24e-4], [0, 0.046, 2e-3], { r: 8e-4, gi: false });
  m.caixa(F, [w, 0.018, 24e-4], [0, 0.046, d], { r: 8e-4, gi: false });
  for (let i = 0; i < 9; i++) m.tubo(F, [[-w / 2 + 0.014 + i * (w - 0.028) / 8, 0, 4e-3], [-w / 2 + 0.014 + i * (w - 0.028) / 8, 0, d]], 16e-4, { reto: true, lados: 8 });
  for (const x of [-w / 2, w / 2, -w / 6, w / 6]) m.tubo(F, [[x, 0, d], [x, 0.052, d]], 18e-4, { reto: true, lados: 8 });
  return feito(m, { pre: pl("#141416", 0.42) });
}
var poteRosa = (deitado) => {
  const m = new Molde("potr");
  const f = () => {
    m.revolve("ro", [[0, 0], [0.034, 0], [0.0375, 4e-3], [0.0375, 0.066], [0.034, 0.07], [0.031, 0.072]], { seg: 52, gs: 12, L: 0.05 });
    m.superficie("rot", (u, v) => {
      const a = (u - 0.5) * 3.6;
      return [Math.sin(a) * 0.0378, 0.012 + v * 0.044, Math.cos(a) * 0.0378];
    }, { nu: 44, nv: 2, gi: false });
    escreve(m, "ro", "DELICIA", 78e-4, [0, 0.038, 0.0381]);
    escreve(m, "ro", "creme hidratante", 36e-4, [0, 0.026, 0.0381]);
    m.revolve("tp", [[0.0355, 0.07], [0.0385, 0.071], [0.0385, 0.09], [0.036, 0.0925], [0, 0.0925]], { seg: 52, gi: false });
  };
  if (deitado) m.em(-0.046, 0.0386, 0, f, [0, 0, -H2]);
  else f();
  return feito(m, { ro: pl("#e6b3b3", 0.32), rot: pl("#5b2f2e", 0.4), tp: pl("#efd0cd", 0.35) });
};
function espelhoHex() {
  const m = new Molde("hex"), W = 0.215, H = 0.3, P = [[0, -H / 2], [W / 2, -H * 0.27], [W / 2, H * 0.27], [0, H / 2], [-W / 2, H * 0.27], [-W / 2, -H * 0.27]], s = new Shape(P.map((p) => new Vector2(...p)));
  m.extrude("vidr", s, 6e-3, { b: 1e-3, L: 0.08 });
  m.face("espelho", [-W / 2 + 4e-3, -H * 0.268, 64e-4], [W - 8e-3, 0, 0], [0, H * 0.536, 0], { fl: 2, nu: 1, nv: 2 });
  for (const q of [-1, 1]) {
    const t = new Shape([[-W / 2 + 4e-3, q * H * 0.268], [W / 2 - 4e-3, q * H * 0.268], [0, q * (H / 2 - 4e-3)]].slice(0).sort((a, b) => 0).map((p) => new Vector2(...p)));
    m.extrude("espelho", t, 5e-4, { b: 0, z: 6e-3, gi: false });
  }
  const r = alea(5), dentro = (x, y) => Math.abs(x) < W / 2 - 7e-3 && Math.abs(y) < H / 2 - 0.01 - Math.abs(x) / (W / 2) * (H * 0.23), pt = [];
  for (let i = 0; i < 2600 && pt.length < 150; i++) {
    const x = (r() - 0.5) * W, y = (r() - 0.5) * H;
    if (!dentro(x, y)) continue;
    const c = Math.max(Math.abs(x) / (W * 0.3), Math.abs(y) / (H * 0.27));
    if (c < 1 || x > 0 !== y > 0 && c < 1.25) continue;
    if (pt.some((p) => Math.hypot(p[0] - x, p[1] - y) < 0.0118)) continue;
    pt.push([x, y]);
  }
  for (const [x, y] of pt) {
    const a = 52e-4 + r() * 18e-4, b = a * (0.75 + r() * 0.35), g = r() * 3;
    m.em(x, y, 64e-4, () => m.superficie("past", (u, v) => {
      const t = u * 2 * PI, q = 1 - v;
      return [Math.cos(t) * a * Math.sqrt(1 - (1 - q) ** 2), Math.sin(t) * b * Math.sqrt(1 - (1 - q) ** 2), 4e-3 * (1 - q * q)];
    }, { nu: 16, nv: 5, gi: false, ciclo: true }), [0, 0, g]);
  }
  for (const s2 of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      pts.push([s2 * (0.07 + 0.01 * Math.sin(t * 9 + s2)), (t - 0.5) * 0.17 + s2 * -0.02, 75e-4]);
    }
    m.tubo("verde", pts, 56e-4, { n: 60, lados: 14 });
  }
  return feito(m, { vidr: { cor: "#6f7d78", rug: 0.08, det: "polido", f0: 0.05 }, past: { cor: "#c9d3cd", rug: 0.06, det: "polido", f0: 0.06, met: 0.35 }, verde: { cor: "#58a516", rug: 0.1, det: "polido", f0: 0.05 } });
}
function ducha() {
  const m = new Molde("duch");
  m.em(0, 0.1, 0, () => m.revolve("cromo", [[0.026, 0], [0.025, 5e-3], [0.012, 0.01], [0.012, 0.032], [0, 0.034]], { seg: 36, gi: false }), [H2, 0, 0]);
  m.caixa("bej", [0.03, 0.036, 0.024], [0, 0.1, 0.036], { r: 6e-3, s: 4, gi: false });
  m.em(-4e-3, 0.128, 0.044, () => {
    m.revolve("bej", [[0, -0.03], [95e-4, -0.03], [0.0105, -0.01], [0.011, 0.02], [0.016, 0.036], [0.0165, 0.046], [0.013, 0.049], [0, 0.049]], { seg: 30, gi: false });
    m.caixa("cz", [0.01, 0.03, 6e-3], [0, 0.012, 0.012], { r: 2e-3, gi: false });
  }, [0.5, 0, 0.15]);
  m.tubo("cromo", [[0, 0.09, 0.044], [0.012, 0.03, 0.05], [0.024, -0.1, 0.046], [0.02, -0.24, 0.05], [2e-3, -0.33, 0.056], [-0.018, -0.27, 0.05], [-0.03, -0.2, 0.034], [-0.03, -0.17, 0.02]], 62e-4, { n: 110, lados: 12 });
  m.em(-0.03, -0.165, 0, () => {
    m.revolve("cromo", [[0.024, 0], [0.023, 6e-3], [0.011, 0.01], [0.011, 0.034], [0.015, 0.036], [0.015, 0.05], [0, 0.052]], { seg: 32, gi: false });
  }, [H2, 0, 0]);
  fios(m, "ag", (i, r) => {
    const a = r() * 6.3, d = 0.01 * Math.sqrt(r());
    return [-0.012 + Math.cos(a) * d, 0.066, 0.168 + Math.sin(a) * d, -0.6, Math.cos(a) * d * 3 - 0.02, 0.21 + Math.sin(a) * d * 3];
  }, { q: 22, larg: 9e-4 });
  return comAgua(feito(m, { agua: AGUA, chuva: M_AGUA.chuva, respingo: M_AGUA.respingo, bej: pl("#e2ddce", 0.35), cz: pl("#9b9c9b", 0.4) }));
}
function papeleira() {
  const m = new Molde("pap");
  m.em(0, 0, 0, () => m.revolve("cromo", [[0.022, 0], [0.021, 6e-3], [0.013, 0.014], [0.01, 0.03], [0, 0.034]], { seg: 40, gi: false }), [H2, 0, 0]);
  m.tubo("cromo", [[0, 0, 0.026], [0, -0.018, 0.036], [-0.012, -0.06, 0.04], [-0.02, -0.078, 0.04], [0.02, -0.086, 0.04], [0.09, -0.08, 0.04], [0.112, -0.074, 0.04], [0.116, -0.062, 0.04]], 33e-4, { n: 60, lados: 12 });
  return feito(m);
}
function rolo() {
  const m = new Molde("rolo");
  m.revolve("pap", [[0.0215, 0], [0.031, 0], [0.033, 3e-3], [0.033, 0.092], [0.031, 0.095], [0.0215, 0.095]], { seg: 60, gs: 12 });
  m.revolve("pape", [[0.0215, 0.095], [0.0205, 0.094], [0.0205, 1e-3], [0.0215, 0]], { seg: 36, gi: false, inv: true });
  m.cilindro("fundo_preto", 0.0205, 2e-3, { seg: 30, gi: false });
  return feito(m, { pap: { cor: "#f1efeb", rug: 0.95, det: "linho", detA: 0.35 }, pape: { cor: "#a98a63", rug: 0.9, dupla: 1 } });
}
function lixinho() {
  const m = new Molde("lix");
  m.L = 0.07;
  m.revolve("pre", [[0, 0], [0.075, 0], [0.08, 4e-3], [0.095, 0.23], [0.099, 0.234], [0.099, 0.24], [0.093, 0.24], [0.078, 0.012], [0, 0.01]], { seg: 64, gs: 16 });
  const r = alea(9);
  for (let i = 0; i < 11; i++) {
    const x = (r() - 0.5) * 0.11, z = (r() - 0.5) * 0.11, y = 0.19 + r() * 0.055, mt = i % 4 === 1 ? "vd" : "pp", a = 0.026 + r() * 0.02, g = i * 2.1;
    m.em(x, y, z, () => m.superficie(mt, (u, v) => {
      const t = u * 2 * PI, f = (v - 0.5) * PI, n = 1 + 0.42 * ruido(Math.cos(t) * 2 + g, Math.sin(t) * 2, v * 5 + g);
      return [Math.cos(t) * Math.cos(f) * a * n, Math.sin(f) * a * 0.7 * n, -Math.sin(t) * Math.cos(f) * a * n];
    }, { nu: 26, nv: 16, gu: 6, gv: 4, ciclo: true }), [r() * 2, r() * 6, 0]);
  }
  return feito(m, { pre: pl("#1b1c1e", 0.45), pp: { cor: "#efeeea", rug: 0.95, det: "linho", detA: 0.3 }, vd: pl("#5fb04a", 0.35) });
}
var shampoo = () => {
  const m = new Molde("sham");
  casco(m, "rs", [[0, 0.05, 0.018, 0.018, 2.6, 0], [3e-3, 0.055, 0.02, 0.02, 2.6, 0], [0.1, 0.056, 0.02, 0.02, 2.6, 0], [0.155, 0.046, 0.018, 0.018, 2.4, 0], [0.16, 0.044, 0.017, 0.017, 2.4, 0]], { nu: 52, k: 4 });
  casco(m, "rs2", [[0.16, 0.046, 0.018, 0.018, 2.4, 0], [0.185, 0.043, 0.017, 0.017, 2.4, 0], [0.188, 0.038, 0.014, 0.014, 2.3, 0], [0.1885, 0.01, 4e-3, 4e-3, 2, 0]], { nu: 48, k: 3, gi: false });
  escreve(m, "br", "Seda", 0.0125, [0, 0.112, 0.0204]);
  m.caixa("br", [0.026, 0.03, 4e-4], [0, 0.066, 0.0206], { r: 1e-4, s: 1, gi: false });
  escreve(m, "br", "SHAMPOO", 4e-3, [0, 0.093, 0.0206]);
  return feito(m, { rs: pl("#d62e86", 0.24), rs2: pl("#c4226f", 0.3), br: pl("#f7e9f0", 0.4) });
};
var poteMascara = () => {
  const m = new Molde("masc");
  m.revolve("cl", [[0, 0], [0.036, 0], [0.0395, 4e-3], [0.0395, 0.038], [0.037, 0.041]], { seg: 52, gs: 12 });
  rotula(m, "pre", "LOLA", 0.01, [0.0395], 0.024);
  rotula(m, "pre", "mascara", 42e-4, [0.0395], 0.012);
  m.revolve("pre", [[0.041, 0.038], [0.042, 0.04], [0.042, 0.062], [0.039, 0.065], [0, 0.0655]], { seg: 60, gs: 14 });
  return feito(m, { cl: pl("#d9d5cf", 0.4), pre: pl("#141415", 0.35) });
};
var felpa = (cor) => ({ cor, rug: 1, det: "veludo", detE: 4e-3, detA: 1.1, pelo: 0.55 });
var macio = (m, mat, forma, h) => {
  m.em(0, 15e-4, 0, () => m.extrude(mat, forma, h, { b: h * 0.42, s: 5, cur: 28, L: 0.12 }), [-H2, 0, 0]);
  m.em(0, 5e-4, 0, () => m.extrude("bas", forma, 14e-4, { b: 0, gi: false }), [-H2, 0, 0]);
};
function tapeteAzul() {
  const m = new Molde("tapaz");
  macio(m, "fel", retangulo(0.46, 0.58, 0.045), 0.013);
  return feito(m, { fel: felpa("#101a33"), bas: pl("#0d1222", 0.8) });
}
function tapeteVaso() {
  const m = new Molde("tapva"), w = 0.4, h = 0.36, r = 0.045, s = new Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(w / 2 - 0.075, h / 2);
  s.bezierCurveTo(w / 2 - 0.11, h / 2, 0.105, h / 2 - 0.05, 0.09, h / 2 - 0.1);
  s.bezierCurveTo(0.075, h / 2 - 0.17, -0.075, h / 2 - 0.17, -0.09, h / 2 - 0.1);
  s.bezierCurveTo(-0.105, h / 2 - 0.05, -w / 2 + 0.11, h / 2, -w / 2 + 0.075, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  macio(m, "fel", s, 0.013);
  return feito(m, { fel: felpa("#101a33"), bas: pl("#0d1222", 0.8) });
}
function tapeteOval() {
  const m = new Molde("tapov"), w = 0.58, h = 0.38;
  const s = retangulo(w, h, h / 2);
  macio(m, "bor", s, 7e-3);
  macio(m, "mei", retangulo(w - 0.045, h - 0.045, (h - 0.045) / 2), 82e-4);
  m.em(0, 0.01, 0, () => {
    const L = ["FELICIDADE E", "CANTAR NO", "CHUVEIRO"];
    L.forEach((t, i) => escreve(m, "let", t, 0.0165, [0, 0.031 - 0.031 * i, 0]));
    m.caixa("let", [35e-4, 6e-3, 2e-4], [0.0865, 0.043, 1e-4], { r: 0, s: 0, gi: false, rot: 0 });
  }, [-H2, 0, 0]);
  return feito(m, { bor: felpa("#55565a"), mei: felpa("#434447"), let: { cor: "#8e8f92", rug: 0.95 }, bas: pl("#222325", 0.8) });
}
function rodo() {
  const m = new Molde("rodo");
  m.caixa("cz", [0.3, 0.026, 0.018], [0, 0.034, 0], { r: 5e-3, s: 4, L: 0.08 });
  m.caixa("bo", [0.3, 0.026, 7e-3], [0, 0.013, 3e-3], { r: 15e-4, gi: false });
  m.em(0, 0.04, 0, () => {
    m.revolve("cz", [[0.014, 0], [0.013, 0.05], [0.01, 0.054]], { seg: 26, gi: false });
    m.tubo("vm", [[0, 0.02, 0], [0, 1.16, 0]], 0.0105, { reto: true, lados: 22, gi: true });
    m.em(0, 1.16, 0, () => m.revolve("cz2", [[0.0112, 0], [0.0112, 0.018], [7e-3, 0.026], [0, 0.027]], { seg: 22, gi: false }));
  }, [-0.135, 0, 0]);
  return feito(m, { cz: pl("#54616b", 0.42), bo: pl("#1a1b1c", 0.8), vm: pl("#a3211f", 0.35), cz2: pl("#1d1e20", 0.4) });
}
function ralo(l = 0.145) {
  return () => {
    const m = new Molde("ralo");
    m.caixa("ino", [l, 4e-3, l], [0, 12e-4, 0], { r: 12e-4, s: 2, gi: false });
    m.cilindro("ino", l * 0.41, 18e-4, { y: 3e-3, seg: 52, gi: false, b: 6e-4 });
    for (let i = 0; i < 8; i++) m.em(0, 5e-3, 0, () => {
      m.em(l * 0.24, 0, 0, () => m.extrude("fundo_preto", retangulo(l * 0.19, l * 0.045, l * 0.022), 2e-4, { b: 0, gi: false }), [-H2, 0, 0]);
    }, [0, i * PI / 4, 0]);
    m.em(0, 5e-3, 0, () => m.extrude("fundo_preto", retangulo(l * 0.16, l * 0.06, l * 0.03), 2e-4, { b: 0, gi: false }), [-H2, 0, 0.6]);
    return feito(m, { ino: { escoa: 1, cor: "#9b9c9c", rug: 0.38, met: 1, det: "escovado", detA: 0.8 } });
  };
}
function frascosJanela() {
  const m = new Molde("fjan");
  const G = (x, z, f, g = 0) => m.em(x, 0, z, f, [0, g, 0]);
  G(0.018, 6e-3, () => {
    casco(m, "azl", [[0, 0.066, 0.024, 0.024, 3, 0], [4e-3, 0.07, 0.026, 0.026, 3, 0], [0.15, 0.07, 0.026, 0.026, 3, 0], [0.18, 0.062, 0.024, 0.024, 2.6, 0], [0.196, 0.05, 0.02, 0.02, 2.4, 0], [0.214, 0.052, 0.021, 0.021, 2.4, 0], [0.226, 0.028, 0.014, 0.014, 2, 0], [0.232, 0.026, 0.013, 0.013, 2, 0]], { nu: 56, k: 4 });
    m.cilindro("vm", 0.015, 0.03, { y: 0.23, seg: 30, gi: false });
    m.cilindro("vm", 0.0105, 0.012, { y: 0.259, seg: 24, gi: false });
    escreve(m, "br", "VEJA", 0.015, [0, 0.158, 0.0265]);
    escreve(m, "br", "limpeza pesada", 42e-4, [0, 0.142, 0.0265]);
    for (let i = 0; i < 7; i++) m.caixa("br", [0.04 - 4e-3 * (i % 3), 16e-4, 3e-4], [0, 0.12 - 9e-3 * i, 0.0263], { r: 0, s: 0, gi: false });
    m.caixa("br", [0.048, 0.014, 3e-4], [0, 0.036, 0.0263], { r: 0, s: 0, gi: false });
  });
  const spray = (mt, tp, h, r, t, ct) => {
    m.revolve(mt, [[r - 3e-3, 0], [r, 3e-3], [r, h * 0.78], [r - 4e-3, h * 0.815]], { seg: 44, gs: 10, L: 0.06 });
    m.revolve(tp, [[r - 4e-3, h * 0.815], [r - 2e-3, h * 0.82], [r - 3e-3, h * 0.985], [r - 7e-3, h], [0, h]], { seg: 40, gs: 8, L: 0.06 });
    if (t) m.em(0, h * 0.42, r + 2e-4, () => escreve(m, ct, t, 0.0105, [0, 0, 0]), [0, 0, H2]);
  };
  G(-0.062, 4e-3, () => spray("pre", "pre2", 0.205, 0.0235, "Charming", "br"), 0.2);
  G(-0.026, -0.022, () => spray("pre", "pre2", 0.225, 0.02, "Rexona", "br"), 0);
  G(0.072, -0.02, () => spray("pre", "pre2", 0.262, 0.0215, "NIVEA MEN", "br"), 0);
  G(0.112, 6e-3, () => spray("vm2", "vm2", 0.19, 0.0235, "RED", "br"), -0.15);
  G(0.16, 4e-3, () => {
    casco(m, "rox", [[0, 0.04, 0.017, 0.017, 2.4, 0], [4e-3, 0.046, 0.02, 0.02, 2.4, 0], [0.04, 0.048, 0.021, 0.021, 2.3, 0], [0.066, 0.03, 0.014, 0.014, 2.1, 0], [0.072, 0.02, 0.01, 0.01, 2, 0]], { nu: 40, k: 4, gi: false });
    m.cilindro("rox2", 0.0125, 0.03, { y: 0.071, seg: 26, gi: false });
  });
  G(0.074, 0.03, () => {
    m.cilindro("pre", 0.02, 0.046, { seg: 36, gi: false });
    m.cilindro("pre2", 0.0205, 0.012, { y: 0.046, seg: 36, gi: false });
  });
  G(-0.195, -0.012, () => {
    m.revolve("cl", [[0, 0], [0.022, 0], [0.025, 4e-3], [0.026, 0.07], [0.024, 0.072]], { seg: 40, gi: false });
    rotula(m, "pre", "NOVEX", 8e-3, [0.0256], 0.042);
    rotula(m, "pre", "Embelleze", 35e-4, [0.0254], 0.03);
    m.revolve("mar", [[0.026, 0.07], [0.027, 0.074], [0.0265, 0.108], [0.022, 0.112], [0, 0.112]], { seg: 40, gi: false });
  }, 0);
  G(-0.145, 0.02, () => {
    const f = (u, v) => {
      const a = u * 2 * PI, b = v * 2 * PI, R = 0.034, r2 = 0.019 * (1 + 0.3 * Math.sin(a * 11 + Math.sin(b) * 1.2) + 0.1 * Math.sin(a * 23));
      return [Math.cos(a) * (R + r2 * Math.cos(b)), 0.021 + r2 * Math.sin(b) * 0.95, -Math.sin(a) * (R + r2 * Math.cos(b))];
    };
    m.superficie("ceti", f, { nu: 150, nv: 28, gu: 14, gv: 6, ciclo: true });
    const r = alea(12);
    for (let i = 0; i < 11; i++) {
      const u = r(), v = 0.05 + r() * 0.42, p = f(u, v), a = u * 2 * PI;
      m.em(p[0] * 1.012, p[1] + 12e-4, p[2] * 1.012, () => {
        m.caixa("br", [0.0125, 8e-4, 0.0125], [0, 0, 0], { r: 3e-4, s: 1, gi: false });
        for (const [x, z] of [[-3e-3, -3e-3], [3e-3, 3e-3], [0, 0]]) m.em(x, 5e-4, z, () => m.cilindro("pre", 13e-4, 3e-4, { seg: 10, gi: false, b: 0 }));
      }, [0, a + r(), -(H2 - v * 2 * PI) * 0.8]);
    }
  });
  G(0.205, 0.01, () => {
    for (const [x, y, z, a] of [[0, 0.016, 0, 0.016], [0.02, 0.012, 0.012, 0.012], [-0.012, 0.012, 0.018, 0.012]]) m.em(x, y, z, () => m.superficie("rosa", (u, v) => {
      const t = u * 2 * PI, f = (v - 0.5) * PI, n = 1 + 0.3 * ruido(Math.cos(t) * 3, Math.sin(t) * 3, v * 6 + x * 90);
      return [Math.cos(t) * Math.cos(f) * a * n, Math.sin(f) * a * n, -Math.sin(t) * Math.cos(f) * a * n];
    }, { nu: 28, nv: 16, gi: false, ciclo: true }));
  });
  return feito(m, { azl: pl("#1557b8", 0.26), vm: pl("#c1201c", 0.3), vm2: pl("#9d1417", 0.22), pre: pl("#141416", 0.3), pre2: pl("#0d0d0e", 0.25), br: pl("#f0efec", 0.4), cl: pl("#cfcac2", 0.4), mar: pl("#38221a", 0.35), rox: { cor: "#3b1259", rug: 0.08, det: "polido", f0: 0.05 }, rox2: { cor: "#1f0b2e", rug: 0.2 }, ceti: { cor: "#5a1426", rug: 0.42, det: "linho", detA: 0.4, pelo: 0.5, dupla: 1 }, rosa: { cor: "#e98bb0", rug: 0.8, det: "linho", detA: 0.6, dupla: 1 } });
}

export {
  pl,
  CROMO,
  AGUA,
  casco,
  vaso,
  pia,
  sabonete,
  esponja,
  espelheira,
  perfuminho,
  portaEscovas,
  boxCanto,
  chuveiro,
  registro,
  caixaTampa,
  cantoneira,
  poteRosa,
  espelhoHex,
  ducha,
  papeleira,
  rolo,
  lixinho,
  shampoo,
  poteMascara,
  tapeteAzul,
  tapeteVaso,
  tapeteOval,
  rodo,
  ralo,
  frascosJanela
};
