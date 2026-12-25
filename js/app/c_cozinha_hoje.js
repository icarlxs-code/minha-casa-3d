import {
  MROT,
  M_AGUA,
  M_CHAMA,
  abraca,
  abreFecha,
  chamas,
  cilZ,
  comAguas,
  comFogo,
  comGiro,
  jato,
  rotulo,
  uvRot
} from "./c_pecas_vida.js";
import {
  assados,
  comLamp,
  fornoVivo,
  usa
} from "./c_pecas_comida.js";
import {
  amontoado,
  escreve,
  feito,
  marca,
  rotula
} from "./c_pecas_marcas.js";
import {
  MAT
} from "./c_pecas_materiais.js";
import {
  Molde,
  alea,
  furo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import {
  CatmullRomCurve3,
  Path,
  Shape,
  Vector2,
  Vector3
} from "./c_build_three.module.js";

// v2/js/cozinha/produtos_uv.js
var PUV = { "italac": [146e-5, 293e-5, 0.07202, 0.40039], "activia": [0.07642, 293e-5, 0.08521, 0.40039], "feijao": [0.16455, 293e-5, 0.13013, 0.39062], "nuggets": [0.29761, 293e-5, 0.12817, 0.35742], "uniao": [0.42871, 293e-5, 0.11523, 0.35059], "maizena": [0.54688, 293e-5, 0.0957, 0.30615], "presunto": [0.64551, 293e-5, 0.12378, 0.30176], "arroz": [0.77222, 293e-5, 0.10107, 0.2959], "pilao": [0.87622, 293e-5, 0.08423, 0.29248], "dvuva": [146e-5, 0.40918, 0.05127, 0.29248], "royal": [0.05566, 0.40918, 0.11353, 0.28711], "nescau": [0.17212, 0.40918, 0.0752, 0.28027], "guarana": [0.25024, 0.40918, 0.13159, 0.2749], "coca": [0.38477, 0.40918, 0.13159, 0.23926], "vigor": [0.51929, 0.40918, 0.08618, 0.23926], "moca": [0.6084, 0.40918, 0.0896, 0.20557], "creme": [0.70093, 0.40918, 0.0896, 0.20557], "miojo": [0.79346, 0.40918, 0.13525, 0.2002], "kibon": [146e-5, 0.70752, 0.19019, 0.19629], "kitkat": [0.19458, 0.70752, 0.13159, 0.1626], "heinz": [0.93164, 0.40918, 0.05566, 0.15234], "crystal": [0.3291, 0.70752, 0.10156, 0.14355], "qualy": [0.43359, 0.70752, 0.12769, 0.14209], "danone": [0.56421, 0.70752, 0.12354, 0.12891], "adria": [0.69067, 0.70752, 0.14819, 0.09326], "diamante": [0.8418, 0.70752, 0.14844, 0.08301], "chokito": [146e-5, 0.90967, 0.14331, 0.07666], "negresco": [0.14771, 0.90967, 0.14746, 0.05908] };

// v2/js/cozinha/produtos.js
var { PI, sin, cos, abs, pow, max, min, asin } = Math;
var DP = PI * 2;
var pw = (x, p) => pow(max(0, x), p);
var lim = (x, a = 0, b = 1) => min(b, max(a, x));
var pl = (cor, rug = 0.35, o = {}) => ({ cor, rug, det: "plastico", detE: 0.01, detA: 0.2, f0: 0.045, ...o });
var MPROD = {
  prod: { tex: "prod", esc: [1, 1], cor: "#ffffff", rug: 0.62, nor: 0, f0: 0.045 },
  prod_b: { tex: "prod", esc: [1, 1], cor: "#ffffff", rug: 0.24, nor: 0, f0: 0.05, det: "plastico", detE: 0.03, detA: 0.3 },
  q_br: pl("#f1efea"),
  q_verm: pl("#b3121c", 0.3),
  q_verde: pl("#1c7a37", 0.3),
  q_azul: pl("#1b3f86", 0.3),
  q_ciano: pl("#4fbde0", 0.3),
  q_preto: pl("#17181a", 0.35),
  q_amar: pl("#f0c419", 0.3),
  q_marrom: pl("#3b1c10", 0.3),
  q_lata: { cor: "#c9cbcd", rug: 0.25, met: 1, det: "escovado", detA: 0.2 },
  q_cola: { cor: "#1d0803", rug: 0.1, f0: 0.045 },
  q_guar: { cor: "#38200a", rug: 0.1, f0: 0.045 },
  q_agua: { cor: "#e4f1f6", rug: 0.03, vidro: 1, op: 0.22, dupla: 1 },
  q_ketch: pl("#a81414", 0.12),
  q_vid: { cor: "#e9f1f2", rug: 0.04, vidro: 1, op: 0.12, dupla: 1 },
  q_gelv: { cor: "#e0142a", rug: 0.07, f0: 0.05, emi: "#e0142a", emiI: 0.1 },
  q_geld: { cor: "#f2a010", rug: 0.07, f0: 0.05, emi: "#f2a010", emiI: 0.1 },
  q_gelg: { cor: "#35b53c", rug: 0.07, f0: 0.05, emi: "#35b53c", emiI: 0.1 },
  q_ovo: { cor: "#cf9a70", rug: 0.55, det: "cimento", detE: 4e-3, detA: 0.2 },
  q_papel: { cor: "#a9a49a", rug: 0.95, det: "cimento", detA: 0.5 },
  q_queijo: { cor: "#f3e8c4", rug: 0.35, det: "couro", detA: 0.25 },
  q_sobra: { cor: "#7a2c10", rug: 0.3, f0: 0.05 },
  q_sobra2: { cor: "#ece6d6", rug: 0.55 },
  q_gelo: { cor: "#dcebf2", rug: 0.1, vidro: 1, op: 0.5, dupla: 1 },
  q_maca: { cor: "#a3141c", rug: 0.2, f0: 0.05 },
  q_lar: { cor: "#e8790f", rug: 0.4, det: "couro", detE: 0.01, detA: 0.7 },
  q_tom: { cor: "#c22412", rug: 0.16, f0: 0.045 },
  q_folha: { cor: "#4f8f2c", rug: 0.45, dupla: 1 },
  q_cen: { cor: "#dd6a14", rug: 0.5 },
  q_pep: { cor: "#2d5c22", rug: 0.4, det: "couro", detA: 0.5 }
};
var uv = (n, { x = 0, w = 1 } = {}) => {
  const [a, b, c, d] = PUV[n];
  return { uv0: [a + c * (x + 4e-3), b + d * 0.996], esc: [c * (w - 8e-3), -d * 0.992] };
};
function saco(m, n, w, h, d, { mat = "prod_b", s = 1, deitado = false, ruga = 1 } = {}) {
  const sel = deitado ? 0.045 : 0.055, f = (u, v, k) => {
    const x = (u - 0.5) * 2, y = (v - 0.5) * 2, a = deitado ? abs(x) : abs(y), b = deitado ? abs(y) : abs(x), e = lim((1 - a) / sel - 0.35);
    const inch = pw(1 - pow(b, 2.6), 0.55) * pw(e, 0.6) * pw(1 - pow(max(0, a - 0.55) / 0.45, 2.2), 0.5), r = ruga * 16e-4 * (ruido(u * 9 + s, v * 11, s * 2) + 0.6 * ruido(u * 21, v * 25 + s, s)) * inch + (e <= 0 ? 6e-4 * sin((deitado ? v * h : u * w) * 1500) : 0);
    const ap = 1 - 0.05 * inch;
    return [x * w / 2 * (deitado ? 1 : ap), v * h * (deitado ? ap : 1) + (deitado ? h * (1 - ap) / 2 : 0), k * (d / 2 * inch + 9e-4 + r)];
  };
  m.superficie(mat, (u, v) => f(u, v, 1), { nu: deitado ? 30 : 20, nv: deitado ? 14 : 26, gi: false, ...uv(n) });
  m.superficie(mat, (u, v) => f(1 - u, v, -1), { nu: deitado ? 24 : 14, nv: deitado ? 10 : 18, gi: false, ...uv(n) });
}
function caixinha(m, n, w, h, d, lado, { topo = lado, tampa } = {}) {
  m.caixa(lado, [w, h, d], [0, h / 2, 0], { r: 16e-4, s: 1, gi: false });
  for (const s of [1, -1]) m.face("prod", s > 0 ? [-w / 2 + 8e-4, 8e-4, d / 2 + 3e-4] : [w / 2 - 8e-4, 8e-4, -d / 2 - 3e-4], [s * (w - 16e-4), 0, 0], [0, h - 16e-4, 0], { uv: uv(n).uv0, eu: uv(n).esc[0] / (w - 16e-4), ev: uv(n).esc[1] / (h - 16e-4), gi: false, nu: 1, nv: 1 });
  if (tampa) m.em(w * 0.12, h, 0, () => {
    m.cilindro(tampa, 0.0135, 0.01, { b: 1e-3, seg: 28, gi: false });
  });
  void topo;
}
var rotuloR = (m, n, r, y, h, mat = "prod") => {
  for (const s of [0, PI]) m.superficie(mat, (u, v) => {
    const a = asin(lim((u * 2 - 1) * 0.996, -1, 1)) + s, R = typeof r === "function" ? r(v) : r;
    return [sin(a) * R, y + v * h, cos(a) * R];
  }, { nu: 28, nv: typeof r === "function" ? 8 : 1, gi: false, ...uv(n) });
};
function lata(m, n, r, h, mat = "q_lata") {
  m.revolve(mat, [[0, 0], [r - 3e-3, 0], [r + 6e-4, 15e-4], [r + 6e-4, 45e-4], [r - 6e-4, 6e-3], [r - 6e-4, h - 6e-3], [r + 6e-4, h - 45e-4], [r + 6e-4, h - 1e-3], [r - 12e-4, h], [r - 3e-3, h - 35e-4], [0, h - 35e-4]], { seg: 44, gi: false });
  rotuloR(m, n, r, 6e-3, h - 0.012);
}
function pet(m, n, liq, tampa, { r = 0.054, h = 0.335, y0 = 0.15, hl = 0.092, corpo = null } = {}) {
  const P = [[0, 2e-3], [r * 0.55, 0], [r * 0.9, 8e-3], [r, 0.03], [r * 0.985, 0.07], [r * 0.93, y0 * 0.72], [r * 0.975, y0 - 6e-3], [r * 0.965, y0], [r * 0.965, y0 + hl], [r * 0.985, y0 + hl + 6e-3], [r * 0.9, h * 0.8], [r * 0.62, h * 0.885], [r * 0.3, h * 0.945], [0.0135, h * 0.955], [0.0135, h - 0.017]];
  if (corpo) m.revolve(liq, P.map(([a, b]) => [a * 0.975, b * 0.985 + 2e-3]).filter((q) => q[1] < h * 0.88).concat([[0, h * 0.88]]), { seg: 40, gi: false });
  m.revolve(corpo || liq, P, { seg: 44, gi: false });
  rotuloR(m, n, r * 0.972, y0, hl);
  m.em(0, h - 0.019, 0, () => {
    m.cilindro(tampa, 0.0148, 0.019, { b: 14e-4, seg: 36, gi: false });
    m.revolve(tampa, [[0.0158, -4e-3], [0.0158, -1e-3], [0.0145, -1e-3]], { seg: 30, gi: false });
  });
}
var potinho = (m, n, w, h, d, corpo, tampa, k = 0.86) => {
  m.superficie(corpo, (u, v) => {
    const a = u * DP, q = pow(pow(abs(cos(a)), 7) + pow(abs(sin(a)), 7), -1 / 7), e = k + (1 - k) * v;
    return [cos(a) * q * w / 2 * e, v * h, -sin(a) * q * d / 2 * e];
  }, { nu: 56, nv: 2, gi: false, ciclo: true });
  for (const s of [1, -1]) m.superficie("prod", (u, v) => {
    const e = k + (1 - k) * v;
    return [s * (u - 0.5) * w * 0.955 * e, 4e-3 + v * (h - 0.012), s * (d / 2 * e + 6e-4)];
  }, { nu: 4, nv: 2, gi: false, ...uv(n) });
  m.caixa(tampa, [w * 1.03, 0.011, d * 1.04], [0, h + 3e-3, 0], { r: 5e-3, s: 3, gi: false });
  m.caixa(tampa, [w * 0.9, 4e-3, d * 0.88], [0, h + 9e-3, 0], { r: 2e-3, s: 2, gi: false });
};
var PROD = {
  feijao: { d: [0.13, 0.195, 0.055], f: (m) => saco(m, "feijao", 0.13, 0.195, 0.055, { s: 2 }) },
  arroz: { d: [0.14, 0.205, 0.06], f: (m) => saco(m, "arroz", 0.14, 0.205, 0.06, { s: 3 }) },
  uniao: { d: [0.115, 0.175, 0.062], f: (m) => saco(m, "uniao", 0.115, 0.175, 0.062, { s: 4 }) },
  pilao: { d: [0.095, 0.165, 0.056], f: (m) => saco(m, "pilao", 0.095, 0.165, 0.056, { s: 5, ruga: 0.6 }) },
  miojo: { d: [0.135, 0.1, 0.03], f: (m) => saco(m, "miojo", 0.135, 0.1, 0.03, { s: 6, deitado: true }) },
  adria: { d: [0.27, 0.085, 0.035], f: (m) => saco(m, "adria", 0.27, 0.085, 0.035, { s: 7, deitado: true, ruga: 0.7 }) },
  negresco: { d: [0.21, 0.044, 0.042], f: (m) => saco(m, "negresco", 0.21, 0.044, 0.042, { s: 8, deitado: true, ruga: 0.4 }) },
  kitkat: { d: [0.11, 0.066, 0.012], f: (m) => saco(m, "kitkat", 0.11, 0.066, 0.012, { s: 9, deitado: true, ruga: 0.4 }) },
  chokito: { d: [0.15, 0.036, 0.02], f: (m) => saco(m, "chokito", 0.15, 0.036, 0.02, { s: 10, deitado: true, ruga: 0.4 }) },
  diamante: { d: [0.15, 0.04, 0.012], f: (m) => saco(m, "diamante", 0.15, 0.04, 0.012, { s: 11, deitado: true, ruga: 0.4 }) },
  royal: { d: [0.095, 0.12, 0.01], f: (m) => saco(m, "royal", 0.095, 0.12, 0.01, { s: 12, ruga: 0.7 }) },
  maizena: { d: [0.08, 0.128, 0.038], f: (m) => caixinha(m, "maizena", 0.08, 0.128, 0.038, "q_amar") },
  italac: { d: [0.072, 0.205, 0.072], f: (m) => caixinha(m, "italac", 0.072, 0.196, 0.072, "q_br", { tampa: "q_br" }) },
  dvuva: { d: [0.07, 0.205, 0.07], f: (m) => caixinha(m, "dvuva", 0.07, 0.196, 0.07, "q_preto", { tampa: "q_preto" }) },
  moca: { d: [0.076, 0.086, 0.076], f: (m) => lata(m, "moca", 0.0375, 0.086) },
  creme: { d: [0.076, 0.086, 0.076], f: (m) => lata(m, "creme", 0.0375, 0.086) },
  nescau: { d: [0.078, 0.148, 0.078], f: (m) => {
    lata(m, "nescau", 0.038, 0.14);
    m.em(0, 0.139, 0, () => m.cilindro("q_vid", 0.0392, 8e-3, { b: 2e-3, seg: 40, gi: false }));
  } },
  coca: { d: [0.108, 0.335, 0.108], f: (m) => pet(m, "coca", "q_cola", "q_verm", { corpo: null }) },
  guarana: { d: [0.108, 0.335, 0.108], f: (m) => pet(m, "guarana", "q_guar", "q_verm") },
  crystal: { d: [0.088, 0.315, 0.088], f: (m) => pet(m, "crystal", "q_agua", "q_azul", { r: 0.044, h: 0.315, y0: 0.165, hl: 0.056 }) },
  heinz: { d: [0.072, 0.19, 0.05], f: (m) => {
    m.em(0, 0, 0, () => {
      m.superficie("q_ketch", (u, v) => {
        const a = u * DP, q = pow(pow(abs(cos(a)), 3) + pow(abs(sin(a)), 3), -1 / 3), k = (1 - 0.1 * sin(v * PI) ** 2) * pw(1 - pow(max(0, v - 0.86) / 0.14, 2.4), 0.5);
        return [cos(a) * q * 0.036 * k, 0.032 + v * 0.158, -sin(a) * q * 0.024 * k];
      }, { nu: 44, nv: 26, gi: false, ciclo: true });
      m.caixa("q_br", [0.05, 0.034, 0.036], [0, 0.017, 0], { r: 8e-3, s: 3, gi: false });
      m.superficie("prod", (u, v) => {
        const x = (u - 0.5) * 0.058, k = 1 - 0.1 * sin((0.18 + v * 0.66) * PI) ** 2;
        return [x, 0.06 + v * 0.104, 0.0243 * k * pw(1 - pow(abs(x) / (0.036 * k), 3), 1 / 3) + 4e-4];
      }, { nu: 12, nv: 12, gi: false, ...uv("heinz") });
    });
  } },
  activia: { d: [0.082, 0.225, 0.082], f: (m) => {
    m.revolve("q_br", [[0, 0], [0.034, 0], [0.04, 6e-3], [0.04, 0.185], [0.03, 0.2], [0.018, 0.206], [0.018, 0.21]], { seg: 44, gi: false });
    rotuloR(m, "activia", (v) => 0.0404 - 4e-3 * pow(max(0, v - 0.9) / 0.1, 2), 6e-3, 0.186);
    m.em(0, 0.206, 0, () => m.cilindro("q_verde", 0.021, 0.019, { b: 2e-3, seg: 40, gi: false }));
  } },
  vigor: { d: [0.08, 0.112, 0.08], f: (m) => {
    m.revolve("q_br", [[0, 0], [0.027, 0], [0.029, 2e-3], [0.036, 0.1], [0, 0.1]], { seg: 44, gi: false });
    rotuloR(m, "vigor", (v) => 0.0294 + 68e-4 * v, 2e-3, 0.097);
    m.em(0, 0.099, 0, () => m.cilindro("q_azul", 0.0395, 0.012, { b: 3e-3, seg: 44, gi: false }));
  } },
  qualy: { d: [0.142, 0.082, 0.1], f: (m) => potinho(m, "qualy", 0.138, 0.07, 0.096, "q_br", "q_ciano") },
  kibon: { d: [0.2, 0.112, 0.125], f: (m) => potinho(m, "kibon", 0.194, 0.1, 0.12, "q_br", "q_verm", 0.92) },
  nuggets: { d: [0.165, 0.23, 0.055], f: (m) => saco(m, "nuggets", 0.165, 0.23, 0.055, { s: 13 }) },
  presunto: { d: [0.16, 0.022, 0.195], f: (m) => m.em(0, 0.011, 0.0975, () => saco(m, "presunto", 0.16, 0.195, 0.02, { s: 14, ruga: 0.3 }), [-PI / 2, 0, 0]) },
  nuggetsd: { d: [0.165, 0.045, 0.23], f: (m) => m.em(0, 0.022, 0.115, () => saco(m, "nuggets", 0.165, 0.23, 0.04, { s: 13 }), [-PI / 2, 0, 0]) },
  danone: { d: [0.215, 0.058, 0.112], f: (m) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) m.em((i - 1.5) * 0.052, 0, (j - 0.5) * 0.054, () => m.revolve("q_verm", [[0, 0], [0.015, 0], [0.018, 3e-3], [0.0225, 0.054], [0, 0.054]], { seg: 26, gi: false }));
    m.caixa("q_verm", [0.213, 16e-4, 0.11], [0, 0.0546, 0], { r: 6e-4, s: 1, gi: false });
    m.face("prod_b", [-0.106, 0.0557, 0.0545], [0.212, 0, 0], [0, 0, -0.109], { uv: uv("danone").uv0, eu: uv("danone").esc[0] / 0.212, ev: uv("danone").esc[1] / 0.109, gi: false, nu: 1, nv: 1 });
  } },
  gelatina: { d: [0.08, 0.085, 0.08], f: (m, i = 0) => {
    m.revolve("q_vid", [[0, 0], [0.026, 0], [0.027, 3e-3], [0.012, 0.012], [0.012, 0.02], [0.036, 0.04], [0.039, 0.08], [0.0378, 0.08], [0.0345, 0.042], [0, 0.025]], { seg: 40, gi: false });
    m.revolve(["q_gelv", "q_geld", "q_gelg"][i % 3], [[0, 0.0255], [0.03, 0.0415], [0.0362, 0.068], [0.0355, 0.07], [0, 0.0695]], { seg: 40, gi: false });
  } },
  sobra: { d: [0.17, 0.075, 0.12], f: (m, i = 0) => {
    m.caixa("q_vid", [0.165, 0.062, 0.115], [0, 0.031, 0], { r: 0.01, s: 3, gi: false });
    m.caixa(i % 2 ? "q_sobra" : "q_sobra2", [0.154, 0.04, 0.104], [0, 0.024, 0], { r: 8e-3, s: 3, gi: false, disp: (x, y, z) => y > 0.03 ? 4e-3 * ruido(x * 70, 1, z * 70) : 0 });
    m.caixa(i % 2 ? "q_verm" : "q_azul", [0.172, 0.012, 0.122], [0, 0.066, 0], { r: 4e-3, s: 3, gi: false });
    for (const s of [-1, 1]) m.caixa(i % 2 ? "q_verm" : "q_azul", [6e-3, 0.018, 0.05], [s * 0.0865, 0.058, 0], { r: 2e-3, s: 2, gi: false });
  } },
  ovos: { d: [0.3, 0.07, 0.105], f: (m) => {
    m.caixa("q_papel", [0.3, 0.03, 0.105], [0, 0.015, 0], { r: 8e-3, s: 3, gi: false });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) m.em((i - 2.5) * 0.048, 0.04, (j - 0.5) * 0.048, () => m.superficie("q_ovo", (u, v) => {
      const a = u * DP, b = (v - 0.5) * PI, y = sin(b), q = cos(b) * (1 - 0.13 * y);
      return [cos(a) * q * 0.0215, y * 0.0285, -sin(a) * q * 0.0215];
    }, { nu: 18, nv: 14, gi: false, ciclo: true }));
  } },
  queijo: { d: [0.13, 0.055, 0.13], f: (m) => {
    m.revolve("q_queijo", [[0, 4e-3], [0.056, 4e-3], [0.062, 0.01], [0.062, 0.046], [0.056, 0.052], [0, 0.052]], { seg: 48, gi: false });
    m.revolve("q_vid", [[0, 0], [0.06, 0], [0.066, 8e-3], [0.066, 0.05], [0.058, 0.057], [0, 0.057]], { seg: 40, gi: false });
  } },
  gelo: { d: [0.26, 0.035, 0.11], f: (m) => {
    m.caixa("q_azul", [0.26, 0.022, 0.11], [0, 0.011, 0], { r: 5e-3, s: 3, gi: false });
    for (let i = 0; i < 7; i++) for (let j = 0; j < 2; j++) m.caixa("q_gelo", [0.028, 0.018, 0.038], [(i - 3) * 0.035, 0.022, (j - 0.5) * 0.046], { r: 4e-3, s: 2, gi: false });
  } }
};
function linha(m, L, x0, x1, y, zf, { hs = 9, dp = 0.3, s = 1, dois = true, vao = 8e-3 } = {}) {
  const R = alea(s * 17 + 3);
  let x = x0;
  for (let i = 0; i < 60 && L.length; i++) {
    const k = L[i % L.length], P = PROD[k], [w, h, d] = P.d;
    if (i >= L.length * 3) break;
    if (h > hs - 6e-3 || d > dp) continue;
    if (x + w > x1) continue;
    const cx = x + w / 2, emp = /negresco|kitkat|chokito|diamante|miojo|presunto|danone|nuggetsd/.test(k) ? Math.min(3, Math.floor((hs - 0.01) / h)) : /moca|creme/.test(k) ? Math.min(2, Math.floor((hs - 0.01) / h)) : 1;
    for (let e = 0; e < emp; e++) m.em(cx + (e ? 2e-3 * (R() - 0.5) : 0), y + e * (h + 6e-4), zf - d / 2 - 6e-3 * R() - (e ? 2e-3 : 0), () => P.f(m, i + e), [0, (R() - 0.5) * 0.1, 0]);
    if (dois && d * 2 + 0.02 < dp) m.em(cx, y, zf - d * 1.5 - 0.014, () => P.f(m, i + 7), [0, (R() - 0.5) * 0.12, 0]);
    x += w + vao;
  }
  return x;
}
function hortifruti(m, x0, x1, y, z0, z1, s = 1) {
  const R = alea(s * 31), n = Math.round((x1 - x0) / 0.075);
  for (let i = 0; i < n * 2; i++) {
    const k = i % 5, x = x0 + 0.04 + (x1 - x0 - 0.08) * (i % n + 0.5) / n, z = i < n ? z0 * 0.35 + z1 * 0.65 : z0 * 0.72 + z1 * 0.28;
    m.em(x, y + 0.036, z, () => {
      if (k === 4) m.revolve("q_cen", [[0, -0.09], [6e-3, -0.085], [0.017, 0.04], [0.012, 0.055], [0, 0.057]], { seg: 20, gi: false });
      else m.superficie(["q_maca", "q_lar", "q_tom", "q_lar"][k], (u, v) => {
        const a = u * DP, b = (v - 0.5) * PI, c = cos(b);
        return [cos(a) * c * 0.035, sin(b) * 0.033 * (1 - 0.12 * Math.exp(-c * c * 14)), -sin(a) * c * 0.035];
      }, { nu: 22, nv: 16, gi: false, ciclo: true });
    }, k === 4 ? [PI / 2 - 0.1, 0, R() - 0.5] : [R() * 0.4, R() * 3, R() * 0.4]);
  }
  for (let i = 0; i < 9; i++) m.em(x0 + (x1 - x0) * (0.72 + 0.2 * R()), y + 0.075 + 0.02 * R(), (z0 + z1) / 2 + (R() - 0.5) * 0.12, () => m.superficie("q_folha", (u, v) => {
    const a = (u - 0.5) * 2, b = v * 2 - 1, w = 0.055 * pw(1 - b * b, 0.45);
    return [a * w, 0.014 * (a * a + 0.4 * sin(b * 4 + i) + 0.3 * sin(b * 12 + i) * a * a), b * 0.062];
  }, { nu: 12, nv: 16, gi: false, dupla: true }), [R() - 0.5, R() * 6, R() - 0.5]);
}
var DESPENSA = [["arroz", "feijao", "uniao", "adria", "pilao"], ["nescau", "moca", "creme", "maizena", "miojo", "negresco"], ["kitkat", "chokito", "diamante", "negresco", "royal", "miojo"], ["feijao", "arroz", "pilao", "maizena", "heinz", "creme"]];
var GELADEIRA = [["danone", "vigor", "qualy", "activia", "queijo"], ["italac", "dvuva", "gelatina", "gelatina", "gelatina", "sobra"], ["sobra", "ovos", "presunto", "vigor", "qualy"], ["italac", "queijo", "gelatina", "danone", "heinz"]];
var PORTA = [["coca", "guarana", "crystal", "italac"], ["heinz", "activia", "dvuva", "vigor"], ["vigor", "heinz", "moca", "creme"]];
var FREEZER = [["kibon", "nuggetsd", "kibon"], ["gelo", "nuggetsd", "kibon"]];
function luzPorta(p, L) {
  const a0 = p.aoVivo;
  let ant = null, ch = "";
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false, on = p.aberta?.() > 0.02, e = it.g.matrixWorld.elements, k = on ? e[12] + "," + e[14] + "," + e[0] : "";
    if (on === ant && k === ch) return o;
    ant = on;
    ch = k;
    const f = (i) => e[i] * L[0] + e[i + 4] * L[1] + e[i + 8] * L[2] + e[i + 12], x = f(0), y = f(1), z = f(2);
    for (const q of it.malhas) q.material.uniforms?.uLamp?.value.set(x, y, z, on ? -1 : 0);
    return true;
  };
  return p;
}
var naPorta = (m, A, no, pivo, o, f) => {
  m.no(no + "_v", pivo, f);
  A.push({ ...o, no: no + "_v" });
  return no + "_v";
};
var compras = (m, x0, x1, y, zf, hs, dp, i = 0) => linha(m, DESPENSA[i % DESPENSA.length], x0 + 8e-3, x1 - 6e-3, y, zf, { hs, dp, s: i + 1, dois: dp > 0.24 });
var cheio = (m) => {
  const M = {};
  for (const q of m.g.keys()) {
    const k = q.split("@")[0];
    if (MPROD[k]) M[k] = MPROD[k];
  }
  return M;
};

// v2/js/cozinha/detalhes.js
var PI2 = Math.PI;
var H2 = PI2 / 2;
var { sin: sin2, cos: cos2, max: max2, min: min2, abs: abs2, sqrt } = Math;
var M_COPO = { cop: { cor: "#e4e6e6", rug: 0.05, vidro: 1, op: 0.15, dupla: 1 }, cop2: { cor: "#e9ebea", rug: 0.1, vidro: 1, op: 0.4, dupla: 1 }, relevo: { cor: "#f2f3f2", rug: 0.18, vidro: 1, op: 0.5, dupla: 1 }, filtro: { cor: "#0e0f10", rug: 0.16, vidro: 1, op: 0.88, dupla: 1 }, vit: { cor: "#c79f67", rug: 0.25, vidro: 1, op: 0.8, dupla: 1 }, vit_t: { cor: "#dcc193", rug: 0.55, f0: 0.04, dupla: 1 }, esp: { cor: "#e8d7b2", rug: 0.8, vidro: 1, op: 0.55, dupla: 1 }, grao: { cor: "#caa88a", rug: 0.9 }, inox: MAT.inox };
function copoTurbo(m, { liquido = 0.078, vivo = false } = {}) {
  const h = 0.238, R = (y) => 0.0555 + 0.0145 * (y / h), vinco = (a, y) => {
    let k = 0;
    for (const c of [0.78, 2.36, 3.92, 5.5]) {
      let d = abs2((a - c + PI2 * 3) % (2 * PI2) - PI2);
      const t = (y - 0.04) / 0.17;
      if (t < 0 || t > 1) continue;
      const w = 0.2 * Math.pow(1 - t, 0.45) + 0.015;
      k = max2(k, 1 - (d / w) ** 2);
    }
    return max2(0, k);
  }, par = (mt, y0, y1, e, o = {}) => m.superficie(mt, (u, v) => {
    const a = u * 2 * PI2, y = y0 + (y1 - y0) * v, bico = max2(0, 1 - abs2((a - PI2 + PI2 * 3) % (2 * PI2) - PI2) / 0.34) * max2(0, (y - 0.2) / 0.038) ** 1.5, r2 = R(y) * e - vinco(a, y) * 52e-4 + bico * 0.017;
    return [cos2(a) * r2, y, -sin2(a) * r2];
  }, { nu: 160, nv: 46, gi: false, ciclo: true, dupla: true, ...o });
  par("cop", 4e-3, h, 1);
  par("cop", 0.01, h, 0.965);
  m.superficie("cop2", (u, v) => {
    const a = u * 2 * PI2, b = v * PI2, bico = max2(0, 1 - abs2((a - PI2 + PI2 * 3) % (2 * PI2) - PI2) / 0.34), r2 = R(h) * 0.983 + bico * 0.017 + cos2(b) * 16e-4;
    return [cos2(a) * r2, h + sin2(b) * 14e-4, -sin2(a) * r2];
  }, { nu: 160, nv: 5, gi: false, ciclo: true });
  for (const y of [0.206, 0.036]) m.superficie("cop2", (u, v) => {
    const a = u * 2 * PI2, r2 = R(y) * 1.004;
    return [cos2(a) * r2, y + 12e-4 * v, -sin2(a) * r2];
  }, { nu: 120, nv: 1, gi: false, ciclo: true });
  m.revolve("cop2", [[0, 3e-3], [0.05, 3e-3], [0.0555, 0], [0.0565, 5e-3]], { seg: 80, gi: false });
  m.superficie("cop2", (u, v) => {
    const a = u * 2 * PI2, r2 = R(0.04) * 0.96 * v;
    return [cos2(a) * r2, 0.04 - 6e-3 * (1 - v), -sin2(a) * r2];
  }, { nu: 70, nv: 6, gi: false, ciclo: true, dupla: true });
  m.em(0, 0.034, 0, () => {
    m.cilindro("preto_fosco", 0.017, 6e-3, { seg: 40, gi: false });
    m.cilindro("inox", 65e-4, 0.014, { y: 4e-3, seg: 26, gi: false });
  });
  m.no("lam", [0, 0.05, 0], () => {
    for (let k = 0; k < 4; k++) m.em(0, 0, 0, () => m.caixa("inox", [0.022, 11e-4, 65e-4], [0.012, 3e-3, 0], { r: 4e-4, gi: false }), [0, k * H2, k % 2 ? 0.42 : -0.22]);
  });
  for (const s of [-1, 1]) m.tubo("cop2", [[R(0.205) - 2e-3, 0.212, s * 85e-4], [0.092, 0.214, s * 85e-4], [0.11, 0.206, s * 85e-4], [0.115, 0.186, s * 85e-4], [0.113, 0.12, s * 85e-4], [0.106, 0.094, s * 85e-4], [0.08, 0.062, s * 85e-4], [R(0.052) - 2e-3, 0.044, s * 85e-4]], 36e-4, { n: 90, lados: 14 });
  m.superficie("cop", (u, v) => {
    const P = [[0.066, 0.212], [0.092, 0.214], [0.11, 0.206], [0.115, 0.186], [0.113, 0.12], [0.106, 0.094], [0.08, 0.062], [0.058, 0.044]], q = u * (P.length - 1), i = min2(P.length - 2, q | 0), f = q - i;
    return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f, (v - 0.5) * 0.017];
  }, { nu: 42, nv: 2, gi: false, dupla: true });
  const na = (a, y, f) => {
    const r2 = R(y) * 1.002;
    m.em(sin2(a) * r2, y, cos2(a) * r2, f, [0, a, 0]);
  };
  for (const [t, y] of [["mL", 0.188], ["1500", 0.157], ["1250", 0.14], ["1000", 0.122], ["750", 0.104], ["500", 0.086]]) {
    na(0, y, () => {
      m.caixa("relevo", [0.03, 88e-4, 6e-4], [0, 0, 0], { r: 2e-4, s: 1, gi: false });
      escreve(m, "cop2", t, 68e-4, [0, 0, 4e-4], { alto: 8e-4 });
    });
    for (const s of [-1, 1]) na(s * 0.34, y, () => m.caixa("relevo", [75e-4, 1e-3, 9e-4], [0, 0, 0], { r: 3e-4, s: 1, gi: false }));
  }
  for (const s of [-1, 1]) for (let k = 0; k < 11; k++) na(s * 0.36, 0.08 + k * 82e-4, () => m.caixa("relevo", [k % 2 ? 3e-3 : 5e-3, 6e-4, 6e-4], [0, 0, 0], { r: 2e-4, s: 1, gi: false }));
  na(0, 0.02, () => {
    m.extrude("relevo", retangulo(0.052, 0.0165, 3e-3), 9e-4, { b: 3e-4, s: 1, gi: false });
    escreve(m, "cop2", "TURBO", 98e-4, [0, 0, 1e-3], { alto: 9e-4, esp: 0.12 });
  });
  m.superficie("filtro", (u, v) => {
    const a = u * 2 * PI2, r2 = 0.0275 + 45e-4 * v;
    return [cos2(a) * r2, 0.06 + 0.176 * v, -sin2(a) * r2];
  }, { nu: 72, nv: 6, gi: false, ciclo: true, dupla: true });
  m.superficie("filtro", (u, v) => {
    const a = u * 2 * PI2;
    return [cos2(a) * (0.032 + 4e-3 * v), 0.236 + 2e-3 * v, -sin2(a) * (0.032 + 4e-3 * v)];
  }, { nu: 60, nv: 2, gi: false, ciclo: true, dupla: true });
  m.em(0, 0.225, 0.034, () => m.caixa("cop2", [0.022, 0.016, 1e-3], [0, 0, 0], { r: 4e-4, gi: false }));
  const corpo = (y1, f) => {
    m.superficie("vit", (u, v) => {
      const a = u * 2 * PI2, y = 0.041 + (y1 - 0.041) * v, r2 = R(y) * 0.958 - vinco(a, y) * 5e-3;
      return [cos2(a) * r2, y, -sin2(a) * r2];
    }, { nu: 110, nv: 14, gi: false, ciclo: true });
    m.superficie("vit_t", (u, v) => {
      const a = u * 2 * PI2, r2 = 0.0285 + (R(y1) * 0.955 - 0.0285) * v;
      return [cos2(a) * r2, f(a, v, y1), -sin2(a) * r2];
    }, { nu: 110, nv: 16, gi: false, ciclo: true, dupla: true });
  };
  m.no("parado", [0, 0, 0], () => {
    corpo(liquido, (a, v, y) => y + 6e-4 * ruido(cos2(a) * 3 * v, sin2(a) * 3 * v, 2));
    m.superficie("esp", (u, v) => {
      const a = u * 2 * PI2, y = liquido - 4e-3 + 0.034 * v * (1 + 0.3 * sin2(a * 3)), r2 = R(y) * 0.957;
      return [cos2(a) * r2, y, -sin2(a) * r2];
    }, { nu: 90, nv: 5, gi: false, ciclo: true });
  });
  if (vivo) m.no("vort", [0, 0, 0], () => corpo(liquido + 0.05, (a, v, y) => y - 0.036 * (1 - v) ** 1.6 + 45e-4 * sin2(a * 3 + v * 7) * (0.3 + v)));
  const r = alea(9);
  for (let i = 0; i < 46; i++) {
    const a = (r() - 0.5) * 2.2 + 0.2, y = 0.09 + 0.14 * r();
    m.em(sin2(a) * R(y) * 0.962, y, cos2(a) * R(y) * 0.962, () => m.caixa("grao", [8e-4 + 26e-4 * r() ** 3, 8e-4 + 2e-3 * r() ** 2, 8e-4], [0, 0, 0], { r: 3e-4, s: 1, gi: false }), [r(), a, r() * 3]);
  }
}
function jarraLiq() {
  const m = new Molde("jarra");
  copoTurbo(m);
  m.sombra([0.5, 0.45, 0.38], [0.055, 0.04, 0.055], [0, 0.06, 0]);
  return feito(m, M_COPO);
}
var M_BASE = { pb: { cor: "#0d0d0f", rug: 0.1, det: "polido", f0: 0.05 }, cabo: MAT.preto_fosco, pt: { cor: "#131315", rug: 0.22, det: "polido", f0: 0.05 } };
function baseLiq({ montado = false } = {}) {
  const m = new Molde("bliq");
  m.no("corpo", [0, 0, 0], () => {
    m.revolve("pb", [[0, 0], [0.066, 0], [0.072, 4e-3], [0.073, 0.02], [0.066, 0.088], [0.06, 0.1], [0.06, 0.108], [0.052, 0.112], [0.05, 0.122], [0.046, 0.124], [0, 0.124]], { seg: 88, gs: 12, L: 0.05 });
    m.em(0, 0.045, 0.0705, () => {
      m.em(0, 0, 0, () => {
        m.cilindro("pb", 0.021, 4e-3, { seg: 48, gi: false });
        m.cilindro("cromo", 0.0165, 0.012, { seg: 48, gi: false });
      }, [H2 - 0.08, 0, 0]);
      m.caixa("branco_liso", [18e-4, 0.01, 1e-3], [0, 8e-3, 0.0125], { r: 2e-4, s: 1, gi: false });
    });
    if (montado) m.em(0, 0.112, 0, () => {
      copoTurbo(m, { vivo: true });
      m.em(0, 0.2385, 0, () => {
        m.revolve("pt", [[0.03, 0], [0.06, 0], [0.067, 4e-3], [0.067, 0.012], [0.058, 0.02], [0.034, 0.022], [0.03, 0.016]], { seg: 72, gs: 12 });
        m.cilindro("pt", 0.022, 0.03, { y: 2e-3, seg: 40, gi: false, b: 3e-3 });
      });
    }, [0, 0, 0]);
  });
  if (!montado) m.no("aco", [0, 0.124, 0], () => {
    m.cilindro("preto_fosco", 0.014, 0.01, { gi: false, seg: 12 });
    for (let k = 0; k < 3; k++) m.em(0, 5e-3, 0, () => m.caixa("preto_fosco", [0.036, 9e-3, 6e-3], [0, 0, 0], { r: 1e-3, gi: false }), [0, k * PI2 / 3, 0]);
  });
  m.tubo("cabo", [[0, 0.012, -0.07], [0.02, 8e-3, -0.1], [0.07, 0, -0.1], [0.1, -0.05, -0.05], [0.09, -0.12, 0]], 33e-4, { n: 60 });
  return comGiro(feito(m, { ...M_COPO, ...M_BASE }), montado ? [{ no: "lam", v: 9 }, { no: "vort", v: 2.6 }] : [{ no: "aco", v: 9 }], { treme: 5e-4, so: ["vort"], sem: ["parado"] });
}

// v2/js/cozinha/hoje.js
var PI3 = Math.PI;
var pl2 = (cor, rug = 0.42, o = {}) => ({ cor, rug, det: "plastico", detE: 0.012, detA: 0.3, f0: 0.045, ...o });
var GRANITO = { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 };
var disco = (m, mat, r, h, o = {}) => m.cilindro(mat, r, h, { gi: false, seg: 40, b: Math.min(6e-4, h * 0.3), ...o });
function fogaoAtlas() {
  const m = new Molde("fogao"), w = 0.484, d = 0.5, r = alea(8);
  m.L = 0.12;
  const E = "esm";
  for (const s of [-1, 1]) m.caixa(E, [0.03, 0.6, d - 0.04], [s * (w / 2 - 0.018), 0.425, -0.014], { r: 4e-3, s: 3, L: 0.14 });
  m.caixa(E, [w - 0.04, 0.6, 0.016], [0, 0.425, -d / 2 + 0.014], { r: 3e-3, s: 2, L: 0.14 });
  m.caixa(E, [w - 0.04, 0.205, d - 0.046], [0, 0.2425, -0.014], { r: 3e-3, s: 2, gi: false });
  m.caixa(E, [w - 0.04, 0.058, d - 0.046], [0, 0.698, -0.014], { r: 3e-3, s: 2, gi: false });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * 0.196, 0, b * 0.2 - 0.012, () => {
    m.superficie("creme", (u, v) => {
      const t = u * 2 * PI3, k = 1 - 0.16 * (1 - v), q = 0.92;
      const c = Math.cos(t), s = Math.sin(t), R = 1 / Math.pow(Math.abs(c) ** 5 + Math.abs(s) ** 5, 0.2);
      return [c * R * 0.022 * k, 0.112 * v, -s * R * 0.026 * k];
    }, { nu: 44, nv: 8, gu: 8, gv: 2, ciclo: true, L: 0.05 });
    m.caixa("borracha", [0.04, 4e-3, 0.046], [0, 2e-3, 0], { r: 15e-4, gi: false });
  });
  m.caixa(E, [w - 4e-3, 0.205, 0.016], [0, 0.222, d / 2 - 0.024], { r: 5e-3, s: 3, L: 0.12 });
  m.caixa("fundo_preto", [w - 0.012, 5e-3, 0.01], [0, 0.3285, d / 2 - 0.026], { r: 1e-3, gi: false });
  m.no("forno", [0, 0.335, d / 2 - 0.022], () => {
    const y = 0.335, W = w - 4e-3, H = 0.352;
    m.em(0, 0, 0, () => {
      for (const s of [-1, 1]) m.caixa(E, [0.034, H, 0.02], [s * (W / 2 - 0.017), H / 2, 0], { r: 5e-3, s: 3, L: 0.1 });
      m.caixa(E, [W - 0.068, 0.018, 0.02], [0, H - 9e-3, 0], { r: 4e-3, s: 2, gi: false });
      const jw = W - 0.15, jh = 0.158, jy = 0.205, Q = (mt, a, b, cy, e, z, o) => {
        for (const s of [-1, 1]) m.caixa(mt, [(a - jw) / 2, b, e], [s * (jw / 2 + (a - jw) / 4), cy, z], o);
        const t = cy + b / 2, f = cy - b / 2;
        m.caixa(mt, [jw, t - jy - jh / 2, e], [0, (t + jy + jh / 2) / 2, z], o);
        m.caixa(mt, [jw, jy - jh / 2 - f, e], [0, (jy - jh / 2 + f) / 2, z], o);
      };
      Q("vfr", W - 0.066, H - 0.02, H / 2 - 0.01, 7e-3, 65e-4, { r: 1e-3, s: 2, L: 0.1 });
      Q("fundo_preto", W - 0.07, H - 0.03, H / 2, 4e-3, -4e-3, { r: 8e-4, s: 1, gi: false });
      m.caixa("vjan", [jw + 2e-3, jh + 2e-3, 12e-4], [0, jy, 92e-4], { r: 4e-4, s: 1, gi: false });
      m.caixa("vjan", [jw + 2e-3, jh + 2e-3, 12e-4], [0, jy, -4e-3], { r: 4e-4, s: 1, gi: false });
      m.em(0, 0.048, 0.0104, () => {
        escreve(m, "prata", "ATLAS", 0.0115, [0.01, 0, 0], { esp: 0.12 });
        m.em(-0.037, 0, 0, () => {
          for (let k = 0; k < 3; k++) m.caixa("prata", [0.01 - 2e-3 * k, 18e-4, 5e-4], [0, -38e-4 + k * 36e-4, 0], { r: 1e-4, s: 1, gi: false });
        });
      });
      m.superficie("creme", (u, v) => {
        const X = (u - 0.5) * (W - 0.068), t = v * 2 * PI3, q = Math.abs(2 * u - 1), z = 0.02 + 0.02 * (1 - q ** 2.6), a = 0.0165 * (1 - 0.15 * q ** 6);
        return [X, 0.316 - 0.016 * (1 - q ** 2) + Math.sin(t) * a, z + Math.cos(t) * 95e-4 * (1 + 0.12 * Math.sin(t))];
      }, { nu: 60, nv: 24, gu: 8, gv: 4, ciclo: false, inv: true });
      for (const s of [-1, 1]) {
        m.caixa("creme", [0.03, 0.03, 0.034], [s * (W / 2 - 0.05), 0.314, 0.016], { r: 8e-3, s: 3, gi: false });
        m.em(s * (W / 2 - 0.0345), 0.314, 0.02, () => m.esfera("creme", 0.0155, { seg: 20, gi: false }));
      }
    });
  });
  m.em(0, 0.51, 0, () => {
    const W = w - 0.068, a = -0.163, b = 0.157, z02 = -0.21, z12 = 0.205;
    m.face("forno", [-W / 2, a, z02], [W, 0, 0], [0, b - a, 0], { gi: false });
    m.face("forno", [-W / 2, a, z12], [W, 0, 0], [0, 0, z02 - z12], { gi: false });
    m.face("forno", [-W / 2, b, z02], [W, 0, 0], [0, 0, z12 - z02], { gi: false });
    m.face("forno", [-W / 2, a, z12], [0, 0, z02 - z12], [0, b - a, 0], { gi: false });
    m.face("forno", [W / 2, a, z02], [0, 0, z12 - z02], [0, b - a, 0], { gi: false });
    for (let i = 0; i < 13; i++) m.tubo("cromo", [[(i / 12 - 0.5) * (W - 0.02), -0.045, z02 + 0.01], [(i / 12 - 0.5) * (W - 0.02), -0.045, z12 - 0.03]], 18e-4, { reto: true, lados: 8 });
    for (const z of [z02 + 0.01, z12 - 0.03]) m.tubo("cromo", [[-W / 2 + 4e-3, -0.045, z], [W / 2 - 4e-3, -0.045, z]], 26e-4, { reto: true, lados: 8 });
  });
  assados(m, [0, 0.468, -2e-3], 1);
  m.em(w / 2 - 0.05, 0.628, -0.15, () => m.esfera("lampf", 0.013, { seg: 20, gi: false }));
  const LP = [0.15, 0.622, -0.14, 1, 0.72, 0.42];
  m.em(0, 0.752, d / 2 - 0.014, () => {
    m.caixa(E, [w, 0.108, 0.022], [0, 0, 0], { r: 6e-3, s: 3, L: 0.1 });
    m.caixa("fundo_preto", [w - 0.03, 4e-3, 0.012], [0, -0.055, -2e-3], { r: 1e-3, gi: false });
    const z = 0.0112;
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.0885;
      m.em(x, -6e-3, z, () => {
        m.em(0, 0, 0, () => {
          disco(m, "branco_liso", 0.0215, 4e-3);
          disco(m, "branco_liso", 0.0165, 0.016, { y: 4e-3 });
        }, [PI3 / 2, 0, 0]);
        m.em(0, 0, 0.014, () => m.superficie("branco_liso", (u, v) => {
          const t = u * 2 * PI3, k = [1, 1, 0.94, 0][Math.min(3, Math.floor(v * 3 + 1e-6))], c = Math.cos(t), s = Math.sin(t);
          const q = v > 0.99 ? 0 : k;
          return [c * 58e-4 * q * (1 + 0.3 * Math.abs(s)), s * 0.0185 * q, 0.013 * Math.min(1, v * 1.6)];
        }, { nu: 36, nv: 12, gi: false, ciclo: true }), [0, 0, i === 2 ? 0 : 0.42 * (i % 2 ? -1 : 1)]);
        m.caixa("tinta", [12e-4, 7e-3, 4e-4], [0, 0.0145, 0.0275], { r: 1e-4, s: 1, gi: false });
      });
      for (let k = 0; k < 7; k++) {
        const a = 0.5 + k * 0.36;
        m.em(x + Math.cos(a) * 0.0265, -6e-3 + Math.sin(a) * 0.0265, z, () => m.caixa("tinta", [36e-4, 7e-4 + 2e-4 * k, 3e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [0, 0, a]);
      }
      if (i !== 2) m.em(x - 0.024, 0.036, z, () => {
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) m.em(a * 62e-4, b * 62e-4, 0, () => disco(m, a + b * 2 === (i < 2 ? i : i - 1) ? "tinta" : "tinta_cl", 19e-4, 3e-4, { seg: 16 }), [PI3 / 2, 0, 0]);
      });
    }
    m.em(0.041, -0.018, z, () => {
      disco(m, "creme", 78e-4, 45e-4);
      disco(m, "creme", 62e-4, 7e-3);
    }, [PI3 / 2, 0, 0]);
    escreve(m, "tinta", "monaco", 0.0105, [-4e-3, -0.04, z], { alto: 3e-4 });
    for (const s of [-1, 1]) m.em(-0.0125 + s * 14e-4, -0.0325, z + 15e-5, () => m.caixa("tinta", [36e-4, 9e-4, 3e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [0, 0, -s * 0.7]);
    escreve(m, "tinta", "Forno", 52e-4, [-0.03, 0.04, z], { alto: 3e-4 });
  }, [-0.16, 0, 0]);
  const yt = 0.812;
  m.caixa("inox_us", [w, 0.012, d - 4e-3], [0, yt, -2e-3], { r: 5e-3, s: 3, L: 0.1 });
  for (const s of [-1, 1]) {
    m.caixa("inox_us", [0.013, 85e-4, d - 6e-3], [s * (w / 2 - 75e-4), yt + 85e-4, -2e-3], { r: 4e-3, s: 3, gi: false });
    m.caixa("inox_us", [w - 0.02, 85e-4, 0.013], [0, yt + 85e-4, s * (d / 2 - 0.0105) - 2e-3], { r: 4e-3, s: 3, gi: false });
  }
  const yq = yt + 6e-3;
  for (const [x, z, R] of [[-0.118, -0.112, 0.036], [0.118, -0.112, 0.046], [-0.118, 0.112, 0.046], [0.118, 0.112, 0.036]]) {
    m.em(x, yq, z, () => {
      m.revolve("inox_us", [[R + 0.02, 2e-4], [R + 0.012, 22e-4], [R + 4e-3, 12e-4], [R + 2e-3, 2e-4]], { seg: 52, gi: false });
      m.revolve("aluf", [[R - 6e-3, 0], [R - 4e-3, 9e-3], [R, 0.012], [R, 0.0155], [0, 0.0155]].reverse().reverse(), { seg: 64, gi: false });
      for (let k = 0; k < 36; k++) {
        const a = k / 36 * 2 * PI3;
        m.em(Math.cos(a) * (R - 3e-4), 0.0122, -Math.sin(a) * (R - 3e-4), () => m.caixa("fundo_preto", [12e-4, 46e-4, 14e-4], [0, 0, 0], { r: 2e-4, s: 1, gi: false }), [0, a, 0]);
      }
      m.revolve("esm_pt", [[R - 3e-3, 0.0155], [R - 2e-3, 0.0195], [R - 6e-3, 0.0225], [0, 0.0232]], { seg: 56, gi: false });
    });
  }
  const yg = yt + 0.036, z0 = -0.222, z1 = 0.222;
  for (const s of [-1, 1]) {
    const xa = s * 0.012, xb = s * 0.224;
    m.tubo("arame", [[xa, yg, z0], [xb, yg, z0], [xb, yg, z1], [xa, yg, z1]], 31e-4, { reto: true, fechado: true, lados: 12 });
    for (const z of [z0, 0, z1]) for (const x of [xa, xb]) m.tubo("arame", [[x, yg, z], [x, yq, z]], 3e-3, { reto: true, lados: 10 });
    m.tubo("arame", [[xa, yg, 0], [xb, yg, 0]], 3e-3, { reto: true, lados: 12 });
    for (const z of [-0.112, 0.112]) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) m.tubo("arame", [[s * 0.118 + dx * 0.105, yg, z + dz * 0.108], [s * 0.118 + dx * 0.03, yg + 15e-4, z + dz * 0.03]], 29e-4, { reto: true, lados: 10 });
  }
  for (let i = 0; i < 34; i++) {
    const e = 16e-4 + 6e-3 * r() ** 2.4;
    m.em((r() - 0.5) * (w - 0.03), 0.128 + 0.17 * r() ** 2.2, d / 2 - 0.0157, () => disco(m, "ferrugem", e, 3e-4, { seg: 9 }), [PI3 / 2, 0, r() * 3]);
  }
  for (let i = 0; i < 16; i++) {
    const e = 8e-4 + 22e-4 * r();
    m.em((r() - 0.5) * (w - 0.05), yq + 1e-4, (r() - 0.5) * (d - 0.08), () => disco(m, "ferrugem", e, 2e-4, { seg: 9 }));
  }
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) {
    const e = 1e-3 + 4e-3 * r() ** 2;
    m.em(s * (w / 2 - 28e-4), 0.14 + 0.6 * r(), d / 2 - 0.05 - 0.02 * r(), () => disco(m, "ferrugem", e, 3e-4, { seg: 9 }), [0, 0, -s * PI3 / 2]);
  }
  [[-0.118, -0.112, 0.036], [0.118, -0.112, 0.046], [-0.118, 0.112, 0.046], [0.118, 0.112, 0.036]].forEach(([x, z, R], i) => chamas(m, "fogo" + i, x, yq + 0.0135, z, R, { n: Math.round(R * 640), alt: R > 0.04 ? 0.8 : 0.72 }));
  chamas(m, "fogo4", 0, 0.362, 0, 0.092, { n: 42, alt: 0.95 });
  const p = feito(m, { ...M_CHAMA, ...comLamp(usa(m), LP), cromo: { cor: "#c9cbcd", rug: 0.25, met: 1, lampada: LP }, lampf: { cor: "#fff2dc", emi: "#ffd9a0", emiI: 0.9, rug: 0.4 }, esm: { cor: "#c3cbd0", rug: 0.3, det: "polido", detA: 0.2, f0: 0.055 }, creme: pl2("#e4dfcb", 0.38), forno: { cor: "#1c1d20", rug: 0.35, det: "polido", f0: 0.05, dupla: 1, lampada: LP }, ferrugem: { cor: "#7d4a28", rug: 0.95 }, vfr: { cor: "#15171a", rug: 0.07, f0: 0.05 }, vjan: { cor: "#1c1815", rug: 0.04, vidro: 1, op: 0.32, dupla: 1 }, prata: { cor: "#b9bcbf", rug: 0.4, met: 1 }, tinta: { cor: "#26282b", rug: 0.6 }, tinta_cl: { cor: "#8d949a", rug: 0.6 }, inox_us: { cor: "#8f8a84", rug: 0.34, met: 1, det: "escovado", detA: 0.5 }, esm_pt: { cor: "#17181a", rug: 0.36, det: "plastico", f0: 0.05 }, aluf: { cor: "#77746f", rug: 0.5, met: 1, det: "escovado" }, arame: { cor: "#1d1b1a", rug: 0.42, det: "plastico", detA: 0.4, f0: 0.05 } });
  p.fogos = [[-0.118, -0.112, 0.8512, 0.036], [0.118, -0.112, 0.8512, 0.046], [-0.118, 0.112, 0.8512, 0.046], [0.118, 0.112, 0.8512, 0.036]];
  return fornoVivo(comFogo(abreFecha(p, [{ no: "forno", e: "x", max: 1.42 }]), 5, 1), 4);
}
function botijao() {
  const m = new Molde("botijao"), R = 0.178;
  m.revolve("bot", [[0.12, 0], [0.128, 2e-3], [0.13, 0.03], [0.136, 0.034], [0.16, 0.06], [0.174, 0.095], [R, 0.135], [R, 0.205], [R + 3e-3, 0.209], [R + 3e-3, 0.219], [R, 0.223], [R - 2e-3, 0.275], [0.166, 0.33], [0.14, 0.366], [0.1, 0.388], [0.045, 0.398], [0, 0.399]], { seg: 96, gs: 16, L: 0.08 });
  const a0 = 0.108, y0 = 0.374, y1 = 0.462;
  m.superficie("bot", (u, v) => {
    const t = u * 2 * PI3;
    return [Math.cos(t) * a0, y0 + (y1 - y0) * v, -Math.sin(t) * a0];
  }, { nu: 120, nv: 10, gu: 16, gv: 2, ciclo: true, dupla: true, furo: (u, v) => {
    const q = u * 3 % 1;
    return v > 0.18 && v < 0.78 && q > 0.16 && q < 0.62;
  } });
  m.em(0, y1, 0, () => {
    const p = [];
    for (let i = 0; i < 28; i++) {
      const t = i / 28 * 2 * PI3;
      p.push([Math.cos(t) * a0, 0, Math.sin(t) * a0]);
    }
    m.tubo("bot", p, 62e-4, { fechado: true, n: 120, lados: 14 });
  });
  for (const [t, a] of [["13 kg", 0], ["LIQUIGAS", 2.2]]) for (let i = 0, W = t.length; i < W; i++) {
    const q = a + (i - (W - 1) / 2) * 0.105;
    m.em(Math.sin(q) * (R - 35e-4), 0.262, Math.cos(q) * (R - 35e-4), () => escreve(m, "bot", t[i], 0.03, [0, 0, 0], { alto: 22e-4 }), [-0.1, q, 0]);
  }
  m.em(0, 0.396, 0, () => {
    m.cilindro("latao_env", 0.016, 0.03, { gi: false, seg: 28 });
    m.cilindro("latao_env", 0.011, 0.052, { gi: false, seg: 28 });
    m.em(0, 0.06, 0, () => {
      m.revolve("reg", [[0, 0], [0.03, 1e-3], [0.034, 5e-3], [0.034, 0.013], [0.028, 0.018], [0.014, 0.021], [0.012, 0.028], [0, 0.029]], { seg: 48, gi: false });
    });
    m.em(0, 0.04, 0.018, () => {
      m.cilindro("preto_fosco", 0.02, 7e-3, { gi: false, seg: 8 });
    }, [PI3 / 2, 0, 0]);
  });
  m.tubo("mang", [[0.02, 0.462, -0.012], [0.052, 0.5, -0.03], [0.04, 0.56, -0.06], [-0.01, 0.548, -0.108], [-0.05, 0.47, -0.146], [-0.092, 0.33, -0.176], [-0.12, 0.17, -0.18]], 68e-4, { n: 110, lados: 18 });
  for (const [x, y, z] of [[0.022, 0.465, -0.013], [-0.118, 0.185, -0.18]]) m.em(x, y, z, () => disco(m, "cromo", 92e-4, 7e-3));
  m.superficie("trapo", (u, v) => {
    const a = u * 2 * PI3, b = v * PI3 / 2, q = 1 + 0.42 * ruido(Math.cos(a) * 1.9 + 3, Math.sin(a) * 1.9, v * 2.4);
    return [0.012 + Math.cos(a) * 0.062 * q * Math.cos(b) ** 0.6, 0.398 + 0.06 * Math.sin(b) * q, 0.03 - Math.sin(a) * 0.05 * q * Math.cos(b) ** 0.6];
  }, { nu: 90, nv: 40, gu: 6, gv: 3, dupla: true, ciclo: true });
  m.superficie("plas", (u, v) => {
    const a = u * 2 * PI3, b = v * PI3 / 2, q = 1 + 0.5 * ruido(Math.cos(a) * 2.6 + 9, Math.sin(a) * 2.6, v * 3);
    return [-0.052 + Math.cos(a) * 0.038 * q * Math.cos(b) ** 0.6, 0.402 + 0.058 * Math.sin(b) * q, -0.02 - Math.sin(a) * 0.044 * q * Math.cos(b) ** 0.6];
  }, { nu: 70, nv: 30, gi: false, ciclo: true });
  return feito(m, { bot: { cor: "#5d5b55", rug: 0.55, det: "cimento", detE: 0.05, detA: 0.35, f0: 0.06 }, reg: { cor: "#8b8d90", rug: 0.4, met: 1, det: "escovado" }, mang: { cor: "#d0b155", rug: 0.4, det: "linho", detE: 0.02, detA: 0.3 }, trapo: { cor: "#2f7f78", rug: 0.9, det: "linho", pelo: 0.25, dupla: 1 }, plas: { cor: "#dfe3e4", rug: 0.12, vidro: 1, op: 0.32, dupla: 1 } });
}
function cuba(m, cx, cz, w, d, y, p = 0.155, { mat = "cuba", ralo = 0.045, r = 0.055 } = {}) {
  const N = 96, f = (u, v) => {
    const t = u * 2 * PI3, q = v < 0.72 ? v / 0.72 : 1, k = v < 0.72 ? 0 : (v - 0.72) / 0.28, n = 7 - 1.5 * q, c = Math.cos(t), s = Math.sin(t), R = 1 / Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, 1 / n), e = 1 - 0.1 * q ** 1.6 - 0.02 * Math.sin(q * PI3 / 2) ** 9;
    const a = e * (1 - k * (1 - ralo / (Math.min(w, d) / 2) * (1 / 1)));
    const X = c * R * w / 2 * e * (1 - k) + c * ralo * k, Z = s * R * d / 2 * e * (1 - k) + s * ralo * k;
    const yy = -p * (1 - Math.pow(1 - q, 2.6)) - k * 6e-3;
    return [cx + X, y + yy, cz + Z];
  };
  m.superficie(mat, f, { nu: N, nv: 44, gu: 12, gv: 6, ciclo: true, dupla: true, esc: [1.2, 0.4] });
  m.em(cx, y - p - 62e-4, cz, () => {
    m.revolve("inox", [[ralo + 1e-3, 4e-4], [ralo - 4e-3, 22e-4], [ralo - 0.01, 8e-4], [ralo - 0.013, -4e-3], [ralo - 0.016, -0.01], [0, -0.011]].reverse(), { seg: 56, gi: false });
    for (let k = 0; k < 6; k++) m.em(Math.cos(k * PI3 / 3) * 0.013, -0.0105, Math.sin(k * PI3 / 3) * 0.013, () => disco(m, "fundo_preto", 4e-3, 6e-4, { seg: 16 }));
    m.cilindro("inox", 5e-3, 0.01, { y: -0.012, gi: false, seg: 18 });
  });
}
function tampoFurado(m, mat, x0, x1, z0, z1, y, t, F = []) {
  const f = retangulo(x1 - x0, z1 - z0, 2e-3);
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  for (const [x, z, w, d, r] of F) furo(f, x - cx, -(z - cz), w, d, r);
  m.em(cx, y - t, cz, () => m.extrude(mat, f, t, { b: 12e-4, s: 2, cur: 24, L: 0.1 }), [-PI3 / 2, 0, 0]);
}
function bancada() {
  const m = new Molde("bancada"), L = 1.17, d = 0.5, y = 0.89, x0 = -L / 2, x1 = L / 2;
  m.L = 0.12;
  const cx = 0.035, cz = 5e-3;
  tampoFurado(m, "gr", x0, x1, -d / 2, d / 2, y, 0.022, [[cx, cz, 0.445, 0.3, 0.05]]);
  m.caixa("gr", [L, 0.034, 0.02], [0, y - 0.039, d / 2 - 0.01], { r: 2e-3, L: 0.12 });
  m.caixa("gr", [L - 4e-3, 9e-3, 0.018], [0, y + 45e-4, d / 2 - 0.01], { r: 2e-3, s: 2, L: 0.12 });
  m.caixa("gr", [0.018, 9e-3, d - 0.02], [x1 - 0.01, y + 45e-4, -0.01], { r: 2e-3, s: 2, L: 0.12 });
  m.caixa("gr_fosco", [0.022, y - 0.022, d - 0.02], [x1 - 0.013, (y - 0.022) / 2, -0.01], { r: 2e-3, L: 0.12 });
  m.caixa("gr", [0.024, y - 0.024, 0.012], [x1 - 0.013, (y - 0.024) / 2, d / 2 - 6e-3], { r: 15e-4, L: 0.12 });
  m.caixa("metalon", [0.03, 0.03, d - 0.05], [x0 + 0.018, y - 0.04, -0.012], { r: 2e-3, gi: false });
  cuba(m, cx, cz, 0.452, 0.306, y - 3e-3);
  m.em(cx, y - 0.172, cz, () => {
    m.cilindro("preto_fosco", 0.036, 0.012, { y: -4e-3, gi: false });
    m.cilindro("pvc", 0.024, 0.055, { y: -0.058, gi: false });
    m.cilindro("pvc", 0.028, 0.016, { y: -0.072, gi: false, seg: 10 });
  });
  const P = [[cx, y - 0.24, cz], [cx, y - 0.33, cz], [cx + 6e-3, y - 0.405, cz - 0.03], [cx + 0.012, y - 0.425, cz - 0.1], [cx + 0.014, y - 0.4, cz - 0.17], [cx + 0.014, y - 0.395, -d / 2 + 4e-3]], C = new CatmullRomCurve3(P.map((p) => new Vector3(...p)));
  for (let i = 0; i < 46; i++) {
    const a = C.getPointAt(i / 46), b = C.getPointAt((i + 0.5) / 46), c = C.getPointAt((i + 1) / 46);
    m.tubo("pvc", [a.toArray(), b.toArray(), c.toArray()], i % 2 ? 0.0215 : 0.0188, { n: 3, lados: 20 });
  }
  m.em(cx + 0.014, y - 0.395, -d / 2 + 1e-3, () => disco(m, "pvc", 0.036, 5e-3), [PI3 / 2, 0, 0]);
  m.em(x1 - 0.075, y - 0.022, -0.02, () => m.tubo("pvc_v", [[0, 0, 0], [4e-3, -0.2, -0.05]], 0.019, { reto: true, lados: 22, tampa: false }));
  return feito(m, { gr: GRANITO, gr_fosco: { ...GRANITO, cor: "#8d8a86", rug: 1.7, f0: 0.035 }, cuba: { cor: "#a4a5a6", rug: 0.3, met: 1, det: "escovado", detA: 0.45, dupla: 1 }, pvc: pl2("#cfcabb", 0.5), pvc_v: pl2("#5f6a5c", 0.5), metalon: { cor: "#3c3d3e", rug: 0.6, met: 0.4 } });
}
function torneira() {
  const m = new Molde("torneira"), C = "cr";
  m.em(0, 0.062, 0, () => {
    cilZ(m, C, 0.026, 8e-3, [0, 0, 0]);
    cilZ(m, C, 0.0115, 0.055, [0, 0, 0]);
    m.em(0, 0, 0.056, () => m.esfera(C, 0.0165, { seg: 28, gi: false }));
    m.tubo(C, [[0, 0, 0.056], [0, -0.014, 0.08], [0, -0.03, 0.103]], 0.0125, { n: 16, lados: 22 });
    m.em(0, -0.036, 0.108, () => {
      disco(m, C, 0.017, 7e-3);
      for (let k = 0; k < 3; k++) m.em(0, 6e-3, 0, () => m.caixa(C, [0.04, 0.024, 0.0235], [0, 0.012, 0], { r: 7e-3, s: 4, gi: false }), [0, k * PI3 / 3, 0]);
      disco(m, "azulp", 55e-4, 8e-4, { y: 0.0302 });
    }, [1.05, 0, 0]);
    m.cilindro(C, 0.0125, 0.02, { y: 0.012, gi: false, seg: 10 });
    m.tubo(C, [[0, 0.02, 0.056], [0, 0.05, 0.056], [4e-3, 0.1, 0.06], [0.012, 0.19, 0.085], [0.018, 0.232, 0.125], [0.02, 0.24, 0.165], [0.02, 0.222, 0.205], [0.019, 0.188, 0.222], [0.019, 0.166, 0.224]].map(([x, y, z]) => [-x, y, z]), 92e-4, { n: 110, lados: 26 });
    m.em(-0.019, 0.128, 0.224, () => {
      m.cilindro(C, 0.0132, 0.012, { y: 0.026, gi: false });
      m.cilindro(C, 0.0162, 0.026, { gi: false, seg: 44 });
      m.cilindro("preto_fosco", 0.012, 1e-3, { y: -1e-3, gi: false });
    });
  });
  m.em(0.08, 0.055, 0, () => {
    cilZ(m, C, 0.0115, 0.05, [0, 0, 0]);
    m.tubo(C, [[-0.078, 6e-3, 0.05], [-0.03, 2e-3, 0.05], [0, 0, 0.05]], 0.01, { n: 16, lados: 20 });
    m.em(0, 0, 0.05, () => {
      m.cilindro(C, 0.0105, 0.03, { gi: false });
      m.revolve(C, [[0.01, 0.028], [0.013, 0.032], [0.03, 0.05], [0.033, 0.056], [0.033, 0.158], [0.036, 0.16], [0.037, 0.17], [0.036, 0.174], [0.026, 0.19], [0.01, 0.196], [9e-3, 0.218], [0, 0.219]], { seg: 64, gi: false });
      m.tubo(C, [[0, 0.21, 0], [0, 0.211, 0.03], [0, 0.206, 0.046], [0, 0.192, 0.05]], 68e-4, { n: 20, lados: 18 });
      m.em(0.03, -4e-3, 0.03, () => {
        for (let k = 0; k < 3; k++) m.em(0, 0, 0, () => m.caixa(C, [0.03, 0.026, 0.0175], [0, 0.018, 0], { r: 6e-3, s: 3, gi: false }), [0, k * PI3 / 3, 0]);
      }, [0.9, 0, -0.7]);
    });
  });
  jato(m, "ag", { p: [-0.019, 0.1265, 0.224], y1: -0.1688, r: 62e-4, bate: 0.036, q: 16 });
  jato(m, "fl", { p: [0.08, 0.246, 0.1], y1: -0.1688, r: 26e-4, vz: 0.028, bate: 0.012, q: 5 });
  return comAguas(feito(m, { ...M_AGUA, cr: { cor: "#cfd1d3", rug: 0.11, met: 1, det: "polido", detA: 0.3 }, azulp: pl2("#dfe3e6", 0.3) }), ["ag", "fl"], 1);
}
function geladeiraAtual() {
  const m = new Molde("geladeira"), w = 0.55, d = 0.61, h = 1.62;
  m.L = 0.16;
  const B = "br", zc = d / 2 - 0.065, A = [{ no: "pb", e: "y", max: 1.75 }, { no: "pa", e: "y", max: 1.55, at: 0.35 }], VP = (y0, y1) => y1 - y0 > 0.7 ? [0.115, 0.48, 0.745] : [y0 + 0.055, y0 + 0.29], LG = [0, 0.985, 0.06, 0.86, 0.95, 1.05];
  m.caixa(B, [w, h - 0.05, zc + d / 2 - 4e-3], [0, 0.045 + (h - 0.05) / 2 - 2e-3, (zc - d / 2) / 2], { r: 6e-3, s: 3, L: 0.16, faces: "xXyYz" });
  m.caixa("fundo_preto", [w - 0.03, 0.045, d - 0.12], [0, 0.024, -0.03], { r: 2e-3, gi: false });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * (w / 2 - 0.05), 0, b * (d / 2 - 0.1), () => m.cilindro("borracha", 0.018, 0.03, { gi: false }));
  m.caixa(B, [w - 0.02, 0.03, 0.02], [0, 0.046, zc + 6e-3], { r: 4e-3, gi: false });
  const Z = (x) => zc + 0.058 + 0.014 * (1 - Math.min(1, (2 * x / w) ** 2)), porta = (y0, y1) => {
    const f = (x) => Z(x);
    m.superficie(B, (u, v) => {
      const X = (u - 0.5) * w, e = 0.012, q = Math.max(0, 1 - Math.min(u, 1 - u) * w / e), r = Math.max(0, 1 - Math.min(v, 1 - v) * (y1 - y0) / 0.01);
      return [X, y0 + (y1 - y0) * v, f(X) - e * (1 - Math.sqrt(Math.max(0, 1 - q * q))) - 0.01 * (1 - Math.sqrt(Math.max(0, 1 - r * r)))];
    }, { nu: 72, nv: 44, gu: 6, gv: Math.max(4, Math.round((y1 - y0) / 0.14)), esc: [w, y1 - y0] });
    for (const s of [-1, 1]) m.caixa(B, [4e-3, y1 - y0 - 0.018, 0.048], [s * (w / 2 - 2e-3), (y0 + y1) / 2, zc + 0.024], { r: 15e-4, L: 0.16, gi: false });
    for (const y of [y0 + 2e-3, y1 - 2e-3]) m.caixa(B, [w - 4e-3, 4e-3, 0.052], [0, y, zc + 0.026], { r: 15e-4, gi: false });
    m.caixa("borr", [w - 0.024, y1 - y0 - 0.012, 0.012], [0, (y0 + y1) / 2, zc - 1e-3], { r: 4e-3, gi: false });
    m.caixa("int", [w - 0.05, y1 - y0 - 0.05, 0.01], [0, (y0 + y1) / 2, zc - 0.01], { r: 4e-3, gi: false });
    for (const y of VP(y0, y1)) {
      m.caixa("acr", [w - 0.09, 0.062, 4e-3], [0, y + 0.033, zc - 0.128], { r: 15e-4, s: 2, gi: false });
      for (const e of [-1, 1]) m.caixa("acr", [4e-3, 0.062, 0.116], [e * (w / 2 - 0.047), y + 0.033, zc - 0.07], { r: 15e-4, s: 2, gi: false });
      m.caixa("int", [w - 0.09, 7e-3, 0.118], [0, y - 4e-3, zc - 0.07], { r: 2e-3, s: 2, gi: false });
    }
  };
  const px = [-0.123, -0.118, -0.096, -0.092], al = (pts, yy) => {
    const s = new Shape();
    const n = pts.length;
    s.moveTo(pts[0][0] - pts[0][2] / 2, pts[0][1]);
    const A2 = pts.map((p2) => new Vector2(p2[0] - p2[2] / 2, p2[1])), D = pts.map((p2) => new Vector2(p2[0] + p2[2] / 2, p2[1])).reverse();
    s.splineThru(A2.slice(1));
    s.lineTo(D[0].x, D[0].y);
    s.splineThru(D.slice(1));
    s.closePath();
    m.em(0, 0, Z(-0.11) - 2e-3, () => m.extrude("ouro", s, 0.02, { b: 5e-3, s: 4, cur: 40, gi: false }));
  };
  const ys = 1.055;
  m.no("pa", [w / 2, 0, zc], () => m.em(-w / 2, 0, -zc, () => {
    porta(ys + 4e-3, h - 4e-3);
    al([[-0.148, ys + 0.268, 0.012], [-0.144, ys + 0.2, 0.017], [-0.128, ys + 0.135, 0.03], [-0.108, ys + 0.085, 0.038], [-0.104, ys + 0.04, 0.036], [-0.104, ys + 7e-3, 0.034]]);
    m.em(-0.02, ys + 0.292, Z(-0.02) + 4e-4, () => {
      m.caixa("logo", [0.03, 0.03, 24e-4], [0, 0, 0], { r: 2e-4, s: 1, gi: false });
      const a = new Shape();
      a.absarc(0, 0, 0.0115, PI3 / 2, PI3 * 1.5, false);
      a.closePath();
      const b = new Shape();
      b.moveTo(12e-4, 0.0112);
      b.quadraticCurveTo(0.0125, 0.01, 0.0112, -1e-3);
      b.closePath();
      const c = new Shape();
      c.moveTo(12e-4, -0.0112);
      c.quadraticCurveTo(0.0125, -0.01, 0.0112, 12e-4);
      c.lineTo(12e-4, -1e-3);
      c.closePath();
      const q = new Shape();
      q.moveTo(-12e-4, 95e-4);
      q.quadraticCurveTo(45e-4, 0, -12e-4, -95e-4);
      q.quadraticCurveTo(-75e-4, 0, -12e-4, 95e-4);
      const e = new Path();
      for (const f of [a, b, c]) m.em(0, 0, 11e-4, () => m.extrude("br_l", f, 4e-4, { b: 0, gi: false }));
      m.em(0, 0, 14e-4, () => m.extrude("logo", q, 4e-4, { b: 0, gi: false }));
    });
    escreve(m, "logo", "Electrolux", 0.0125, [-0.02, ys + 0.263, Z(-0.02) - 2e-4], { alto: 4e-4 });
    m.em(-0.232, ys + 0.028, Z(-0.232), () => escreve(m, "cz", "DF35A", 5e-3, [0, 0, 2e-4], { alto: 3e-4 }), [0, -0.088, 0]);
    m.em(-0.186, ys + 0.028, Z(-0.186), () => escreve(m, "cz", "FROST FREE", 45e-4, [0, 0, 2e-4], { alto: 3e-4, esp: 0.25 }), [0, -0.07, 0]);
  }));
  m.no("pb", [w / 2, 0, zc], () => m.em(-w / 2, 0, -zc, () => {
    porta(0.066, ys - 4e-3);
    al([[-0.104, ys - 7e-3, 0.034], [-0.104, ys - 0.06, 0.036], [-0.1, ys - 0.2, 0.036], [-0.11, ys - 0.25, 0.036], [-0.13, ys - 0.292, 0.026], [-0.138, ys - 0.33, 0.016], [-0.14, ys - 0.385, 0.012]]);
  }));
  m.no("dentro", [0, 0, 0], () => {
    const cav = (y0, y1) => {
      const W = w - 0.07, z0 = -d / 2 + 0.05, z1 = zc - 2e-3, y = y0, H = y1 - y0;
      m.face("int", [-W / 2, y, z0], [W, 0, 0], [0, H, 0], { gi: false });
      m.face("int", [-W / 2, y, z1], [W, 0, 0], [0, 0, z0 - z1], { gi: false });
      m.face("int", [-W / 2, y1, z0], [W, 0, 0], [0, 0, z1 - z0], { gi: false });
      m.face("int", [-W / 2, y, z1], [0, 0, z0 - z1], [0, H, 0], { gi: false });
      m.face("int", [W / 2, y, z0], [0, 0, z1 - z0], [0, H, 0], { gi: false });
      for (const s of [-1, 1]) m.caixa(B, [0.036, H + 0.02, 4e-3], [s * (w / 2 - 0.018), y + H / 2, zc - 2e-3], { r: 1e-3, gi: false });
      for (const q of [y0 - 8e-3, y1 + 8e-3]) m.caixa(B, [w, 0.018, 4e-3], [0, q, zc - 2e-3], { r: 1e-3, gi: false });
      m.caixa("luzg", [0.1, 0.014, 0.03], [0, y1 - 0.01, -0.04], { r: 4e-3, gi: false });
    };
    cav(ys + 0.03, h - 0.03);
    cav(0.1, ys - 0.03);
    const fr = 0.11, W2 = (w - 0.08) / 2;
    for (const y of [0.36, 0.59, 0.815]) {
      m.caixa("acr", [w - 0.08, 5e-3, 0.36], [0, y - 3e-3, -0.07], { r: 15e-4, gi: false });
      m.caixa("int", [w - 0.08, 0.014, 9e-3], [0, y - 3e-3, fr], { r: 3e-3, s: 3, gi: false });
    }
    m.caixa("acr", [w - 0.08, 5e-3, 0.36], [0, 1.322, -0.07], { r: 15e-4, gi: false });
    m.caixa("int", [w - 0.08, 0.014, 9e-3], [0, 1.322, fr], { r: 3e-3, s: 3, gi: false });
    const g = (y0, y1) => {
      const H = y1 - y0;
      m.caixa("gav", [w - 0.09, H, 4e-3], [0, (y0 + y1) / 2, fr - 4e-3], { r: 15e-4, s: 2, gi: false });
      for (const e of [-1, 1]) m.caixa("gav", [4e-3, H, 0.35], [e * (w / 2 - 0.047), (y0 + y1) / 2, fr - 0.18], { r: 15e-4, s: 2, gi: false });
      m.caixa("gav", [w - 0.09, 4e-3, 0.35], [0, y0 + 2e-3, fr - 0.18], { r: 15e-4, s: 2, gi: false });
      m.caixa("int", [w - 0.09, 0.018, 0.014], [0, y1 - 6e-3, fr + 1e-3], { r: 5e-3, s: 3, gi: false });
    };
    g(0.112, 0.325);
    hortifruti(m, -W2 + 0.02, W2 - 0.02, 0.118, -0.235, 0.1, 3);
    linha(m, ["sobra", "ovos", "sobra"], -W2 + 0.01, W2 - 0.01, 0.36, fr - 0.014, { hs: 0.215, dp: 0.33, s: 1 });
    linha(m, ["danone", "vigor", "qualy", "vigor"], -W2 + 0.01, W2 - 0.01, 0.59, fr - 0.014, { hs: 0.21, dp: 0.33, s: 2 });
    linha(m, ["gelatina", "gelatina", "gelatina", "queijo", "presunto"], -W2 + 0.01, W2 - 0.01, 0.815, fr - 0.014, { hs: 0.18, dp: 0.33, s: 3 });
    linha(m, ["kibon", "nuggetsd"], -W2 + 0.02, W2 - 0.02, ys + 0.038, fr - 0.014, { hs: 0.21, dp: 0.33, s: 4 });
    linha(m, ["kibon", "gelo"], -W2 + 0.01, W2 - 0.01, 1.326, fr - 0.014, { hs: 0.24, dp: 0.33, s: 5, dois: false });
  });
  const nV = [["pb", 0.066, ys - 4e-3, [["coca", "guarana", "italac", "dvuva"], ["activia", "heinz", "heinz", "activia"], ["vigor", "moca", "creme", "vigor", "moca"]]], ["pa", ys + 4e-3, h - 4e-3, [["negresco", "chokito"], ["kitkat", "diamante", "royal"]]]].map(([no, y0, y1, L]) => naPorta(m, A, no, [w / 2, 0, zc], A.find((q) => q.no === no), () => m.em(-w / 2, 0, -zc, () => VP(y0, y1).forEach((y, i, V) => m.em(0, y, zc - 0.07, () => linha(m, L[i], -w / 2 + 0.055, w / 2 - 0.055, 0, 0.054, { hs: (V[i + 1] ?? y1 - 0.03) - y - 0.012, dp: 0.112, s: i + 4, dois: false }), [0, PI3, 0])))));
  m.em(-w / 2 - 6e-4, 1.3, 0.06, () => rotulo(m, "acucar", [-0.03, -0.04, 0], [0.06, 0, 0], [0, 0.08, 0], { ins: 0.1 }), [0, -PI3 / 2, 0]);
  const p = feito(m, { ...MROT, ...comLamp({ ...cheio(m), int: { cor: "#e9ebeb", rug: 0.32, det: "polido", emi: "#eef5ff", emiI: 0.1, dupla: 1 }, acr: { cor: "#dfeaea", rug: 0.06, vidro: 1, op: 0.22 }, gav: { cor: "#dfe9e6", rug: 0.12, vidro: 1, op: 0.24 } }, LG), br: { cor: "#e4e3dc", rug: 0.2, det: "polido", detA: 0.25, f0: 0.05 }, br_l: { cor: "#ecebe6", rug: 0.4 }, logo: { cor: "#141518", rug: 0.5 }, cz: { cor: "#55585c", rug: 0.6 }, ouro: { cor: "#c2a866", rug: 0.46, met: 0.75, det: "escovado", detA: 0.25, f0: 0.3 }, borr: { cor: "#cfcdc6", rug: 0.8 }, luzg: { cor: "#fff", emi: "#f4f8ff", emiI: 4 }, verdg: { cor: "#3c6b3a", rug: 0.1, f0: 0.05 }, ambar: { cor: "#b57a22", rug: 0.12, f0: 0.05 }, tomate: { cor: "#a62a1d", rug: 0.25, f0: 0.05 }, potb: { cor: "#dbe2e2", rug: 0.25, f0: 0.05 } });
  return luzPorta(abreFecha(p, A, { so: ["dentro", ...nV], w0: 3.6 }), LG);
}
function fritadeira() {
  const m = new Molde("frit"), w = 0.268, d = 0.3, h = 0.315;
  m.L = 0.09;
  const n = 4.2, R = (t, a, b) => {
    const c = Math.cos(t), s = Math.sin(t), q = 1 / Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, 1 / n);
    return [c * q * a, s * q * b];
  };
  const casca = (y0, y1, k) => m.superficie("pt", (u, v) => {
    const t = u * 2 * PI3, e = k(v), [x, z] = R(t, w / 2 * e, d / 2 * e);
    return [x, y0 + (y1 - y0) * v, -z];
  }, { nu: 120, nv: 30, gu: 14, gv: 4, ciclo: true, esc: [1, 0.3] });
  casca(4e-3, 0.196, (v) => 0.945 + 0.055 * Math.pow(Math.min(1, v * 2.2), 0.5));
  casca(0.199, h, (v) => {
    const q = Math.max(0, (v - 0.8) / 0.2);
    return 1 - 0.03 * v - 0.16 * (1 - Math.sqrt(Math.max(0, 1 - q * q)));
  });
  m.em(0, h, 0, () => m.superficie("pt", (u, v) => {
    const t = u * 2 * PI3, [x, z] = R(t, w / 2 * 0.812 * (1 - v), d / 2 * 0.812 * (1 - v));
    return [x, -2e-3 * v, -z];
  }, { nu: 80, nv: 6, gu: 8, gv: 2, ciclo: true }));
  m.caixa("fundo_preto", [w * 0.8, 6e-3, d * 0.8], [0, 0.197, 0], { r: 2e-3, gi: false });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * 0.08, 0, b * 0.09, () => m.cilindro("borracha", 0.012, 6e-3, { gi: false }));
  const fr = (x, y, o = 0) => {
    const e = y < 0.197 ? 0.945 + 0.055 * Math.min(1, Math.sqrt(Math.max(0, (y - 4e-3) / 0.192 * 2.2))) : 1 - 0.03 * (y - 0.199) / (h - 0.199), X = Math.min(0.9999, Math.abs(x) / (w / 2 * e));
    return Math.pow(1 - X ** n, 1 / n) * d / 2 * e + o;
  };
  const chapa = (mt, X, y0, y1, rt, rb, o) => m.superficie(mt, (u, v) => {
    const y = y0 + (y1 - y0) * v, q = v > 0.5 ? Math.max(0, (y - (y1 - rt)) / rt) : Math.max(0, (y0 + rb - y) / rb), rr = v > 0.5 ? rt : rb, wx = X - rr * (1 - Math.sqrt(Math.max(0, 1 - q * q))), x = (u - 0.5) * 2 * wx;
    return [x, y, fr(x, y, o)];
  }, { nu: 60, nv: 44, gi: false, esc: [2 * X, y1 - y0] });
  chapa("prata", 0.098, 0.2, 0.297, 0.03, 6e-4, 12e-4);
  m.no("gaveta", [0, 0, 0], () => {
    chapa("prata", 0.098, 0.128, 0.1955, 6e-4, 0.03, 14e-4);
    m.superficie("fundo_preto", (u, v) => {
      const x = (u - 0.5) * 0.062 * (1 - 0.35 * (1 - v) ** 4), y = 0.155 + 0.041 * v;
      return [x, y, fr(x, y, 2e-3)];
    }, { nu: 24, nv: 12, gi: false });
    m.em(0, 0.196, d / 2 - 4e-3, () => {
      const s = retangulo(0.05, 0.18, 0.0245);
      m.em(0, -0.092, 0.03, () => m.extrude("prata", s, 0.01, { b: 3e-3, s: 4, cur: 24, gi: false }), [0.035, 0, 0]);
      m.em(0, -0.092, 0.02, () => m.extrude("preto_liso", retangulo(0.046, 0.176, 0.0225), 0.011, { b: 3e-3, s: 3, cur: 24, gi: false }), [0.035, 0, 0]);
      m.caixa("preto_liso", [0.04, 0.034, 0.044], [0, -0.022, 0.01], { r: 6e-3, s: 3, gi: false });
    });
    m.no("cesto", [0, 0, 0], () => {
      m.superficie("ces", (u, v) => {
        const [x, z] = R(u * 2 * PI3, 0.112 * (1 - 0.06 * (1 - v)), 0.118 * (1 - 0.06 * (1 - v)));
        return [x, 0.03 + 0.15 * v, -z];
      }, { nu: 60, nv: 8, gi: false, ciclo: true, dupla: true });
      m.superficie("ces", (u, v) => {
        const [x, z] = R(u * 2 * PI3, 0.106 * v, 0.112 * v);
        return [x, 0.034, z];
      }, { nu: 50, nv: 6, gi: false, ciclo: true, dupla: true });
    });
  });
  const kn = (y, ls, ro, a0, a1, sub) => {
    const z = fr(0, y, 14e-4);
    m.em(0, y, z, () => {
      m.em(0, 0, 0, () => {
        m.revolve("preto_liso", [[0.0215, 0], [0.0225, 3e-3], [0.0215, 8e-3], [0.0185, 0.01], [0.018, 6e-3]].reverse().reverse(), { seg: 64, gi: false });
        m.revolve("prata", [[0.0178, 4e-3], [0.0172, 0.014], [0.016, 0.0155], [0, 0.0158]], { seg: 56, gi: false });
        for (let k = 0; k < 44; k++) {
          const a = k / 44 * 2 * PI3;
          m.em(Math.cos(a) * 0.0218, 45e-4, Math.sin(a) * 0.0218, () => m.caixa("preto_liso", [9e-4, 6e-3, 11e-4], [0, 0, 0], { r: 3e-4, s: 1, gi: false }), [0, -a, 0]);
        }
      }, [PI3 / 2, 0, 0]);
      m.em(0, 0, 0.0157, () => m.caixa("tinta", [17e-4, 0.0145, 5e-4], [0, -75e-4, 0], { r: 2e-4, s: 1, gi: false }), [0, 0, ro]);
      const N = 24;
      for (let k = 0; k <= N; k++) {
        const a = a0 + (a1 - a0) * k / N;
        m.em(Math.cos(a) * 0.0272, Math.sin(a) * 0.0272, 4e-4, () => m.caixa("tinta", [k % 4 ? 18e-4 : 32e-4, 5e-4, 3e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [0, 0, a]);
      }
      ls.forEach(([t, a]) => escreve(m, "tinta", t, 52e-4, [Math.cos(a) * 0.0345, Math.sin(a) * 0.0345, 4e-4], { alto: 3e-4 }));
    });
  };
  kn(0.268, [["0", PI3], ["80", PI3 / 2], ["120", PI3 / 4 + 0.1], ["160", -0.42], ["200", -PI3 / 2]], 0, PI3, -PI3 / 2);
  kn(0.2255, [["0", PI3], ["5", PI3 * 0.76], ["15", PI3 * 0.27], ["20", 0], ["25", -PI3 * 0.25], ["30", -PI3 / 2]], -PI3 / 2, PI3, -PI3 / 2);
  for (const [y, t, l] of [[0.256, "Aquecendo", "ambl"], [0.246, "Ligado", "lverm"]]) {
    const z = fr(0.072, y, 14e-4);
    m.em(0.072, y, z, () => m.caixa(l, [0.0125, 4e-3, 1e-3], [0, 0, 0], { r: 12e-4, s: 2, gi: false }), [0, 0.1, 0]);
    escreve(m, "tinta", t, 4e-3, [0.052, y, fr(0.052, y, 16e-4)], { alto: 3e-4 });
  }
  m.tubo("cabo", [[0.05, 0.05, -d / 2 + 4e-3], [0.055, 0.045, -d / 2 - 0.012], [0.07, 0.01, -d / 2 - 0.014], [0.1, 5e-3, -d / 2 - 4e-3]], 32e-4, { n: 30 });
  const p = feito(m, { pt: { cor: "#0c0c0e", rug: 0.09, det: "polido", detA: 0.25, f0: 0.05 }, prata: { cor: "#b7b9bb", rug: 0.32, met: 1, det: "escovado", detA: 0.45 }, tinta: { cor: "#1b1c1e", rug: 0.6 }, ambl: { cor: "#8a3a16", rug: 0.3, emi: "#ff8a2a", emiI: 5 }, lverm: { cor: "#7a1712", rug: 0.3, emi: "#ff2a1c", emiI: 5 }, cabo: MAT.preto_fosco, ces: { cor: "#1f2022", rug: 0.5, det: "plastico", dupla: 1 } });
  return abreFecha(p, [{ no: "gaveta", e: "pz", max: 0.19 }], { so: ["cesto"] });
}
function panelaEletrica() {
  const m = new Molde("panela"), R = 0.128;
  m.L = 0.08;
  m.revolve("pt", [[0, 0], [0.1, 0], [0.114, 4e-3], [0.12, 0.014], [0.122, 0.04], [R, 0.052]], { seg: 80, gs: 14 });
  m.revolve("ino", [[R, 0.052], [R + 8e-4, 0.056], [R + 8e-4, 0.205], [R, 0.209]], { seg: 96, gs: 16 });
  m.revolve("pt", [[R, 0.209], [R + 5e-3, 0.211], [R + 7e-3, 0.218], [R + 4e-3, 0.226], [R - 4e-3, 0.229], [R - 0.012, 0.229]], { seg: 96, gs: 14, gi: false });
  const g = 0.013;
  m.em(0, 0.016, 0, () => {
    m.revolve("pt", [[R - 0.02, 0.218], [R - 4e-3, 0.219], [R + 4e-3, 0.224]], { seg: 80, gi: false });
    m.revolve("ino", [[R + 4e-3, 0.224], [R + 8e-3, 0.228], [R + 8e-3, 0.256], [R + 4e-3, 0.262]], { seg: 96, gs: 16 });
    m.revolve("pt", [[R + 4e-3, 0.262], [R - 4e-3, 0.27], [0.09, 0.28], [0.04, 0.286], [0, 0.287]], { seg: 80, gs: 12 });
    m.superficie("pt", (u, v) => {
      const a = PI3 * (0.1 + 0.8 * u), t = v * 2 * PI3, X = -Math.cos(a) * 0.112, Y = 0.262 + Math.sin(a) * 0.052, wz = 0.018, h = 85e-4;
      const nx = -Math.cos(a) * 0.8, ny = Math.sin(a);
      const c = Math.cos(t), s = Math.sin(t);
      const sq = (q) => Math.sign(q) * Math.abs(q) ** 0.6;
      return [X + nx * sq(s) * h, Y + ny * sq(s) * h, sq(c) * wz];
    }, { nu: 60, nv: 24, gu: 8, gv: 4, inv: true });
    m.em(0.045, 0.282, -0.052, () => {
      disco(m, "pt", 0.017, 0.01);
      disco(m, "pt", 0.012, 0.02);
      disco(m, "verm", 4e-3, 0.022);
    });
    m.superficie("pt", (u, v) => {
      const a = (u - 0.5) * 1.02;
      return [Math.sin(a) * (R + 0.0125), 0.218 + 0.05 * v, Math.cos(a) * (R + 0.0125)];
    }, { nu: 30, nv: 4, gi: false });
    for (const [y, h] of [[0.2215, 9e-4], [0.2645, 9e-4]]) m.superficie("prata", (u, v) => {
      const a = (u - 0.5) * 0.94;
      return [Math.sin(a) * (R + 0.013), y + h * v, Math.cos(a) * (R + 0.013)];
    }, { nu: 30, nv: 1, gi: false });
    for (const y of [0.218, 0.268]) m.superficie("pt", (u, v) => {
      const a = (u - 0.5) * 1.02;
      const r = R + 4e-3 + 85e-4 * v;
      return [Math.sin(a) * r, y, Math.cos(a) * r];
    }, { nu: 30, nv: 1, gi: false, inv: y < 0.24, dupla: true });
    m.em(0, 0.243, R + 0.0131, () => marca(m, "prata", "mondial", 0.0135, [0, 0, 0], { alto: 5e-4 }));
  });
  m.superficie("rot_br", (u, v) => {
    const a = (u - 0.5) * 1.12;
    return [Math.sin(a) * (R + 52e-4), 0.03 + 0.172 * v, Math.cos(a) * (R + 52e-4)];
  }, { nu: 36, nv: 2, gi: false, ...uvRot("painel", 0.012) });
  for (const s of [-1, 1]) m.superficie("pt", (u, v) => {
    const a = s * 0.56;
    const r = R - 2e-3 + 72e-4 * u;
    return [Math.sin(a) * r, 0.03 + 0.172 * v, Math.cos(a) * r];
  }, { nu: 1, nv: 1, gi: false, dupla: true });
  for (const y of [0.03, 0.202]) m.superficie("pt", (u, v) => {
    const a = (u - 0.5) * 1.12, r = R - 4e-3 + 92e-4 * v;
    return [Math.sin(a) * r, y, Math.cos(a) * r];
  }, { nu: 30, nv: 1, gi: false, dupla: true });
  m.em(0.0205, 0.1615, R + 5e-3, () => m.caixa("visor", [0.03, 0.0135, 4e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [0, 0.16, 0]);
  m.em(0.0205, 0.1615, R + 53e-4, () => escreve(m, "digito", "bb", 0.0105, [0, 0, 0], { alto: 2e-4, esp: 0.1 }), [0, 0.16, 0]);
  for (const s of [-1, 1]) m.em(s * (R + 6e-3), 0.214, 0, () => m.caixa("pt", [0.034, 0.012, 0.05], [0, 0, 0], { r: 5e-3, s: 3, gi: false }));
  m.tubo("cabo", [[-0.09, 0.022, -0.085], [-0.11, 0.012, -0.12], [-0.16, 5e-3, -0.14], [-0.22, 5e-3, -0.1]], 34e-4, { n: 40 });
  return feito(m, { ...MROT, pt: { cor: "#111113", rug: 0.17, det: "polido", f0: 0.05 }, ino: { cor: "#a9aaab", rug: 0.28, met: 1, det: "escovado", detA: 0.6 }, prata: { cor: "#c7c9cb", rug: 0.35, met: 1 }, verm: pl2("#a5211c", 0.4), visor: { cor: "#0a0b10", rug: 0.3 }, digito: { cor: "#cdd3ff", rug: 0.5, emi: "#aab4ff", emiI: 3 }, cabo: MAT.preto_fosco });
}
function lixeira({ l = 0.245, p = 0.2, h = 0.345, meia = true } = {}) {
  const m = new Molde("lixeira");
  m.L = 0.09;
  const f = (t) => {
    const c = Math.cos(t), s = Math.sin(t);
    if (!meia) return [c * l / 2, s * l / 2];
    const n = s > 0 ? 2.1 : 5;
    const q = 1 / Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, 1 / n);
    return [c * q * l / 2, s * q * p * (s > 0 ? 0.62 : 0.38) + p * -0.12];
  };
  const S = (mt, y0, y1, k0, k1, o = {}) => m.superficie(mt, (u, v) => {
    const [x, z] = f(-u * 2 * PI3), k = k0 + (k1 - k0) * v;
    return [x * k, y0 + (y1 - y0) * v, z * k];
  }, { nu: 96, nv: 4, gu: 14, gv: 4, ciclo: true, esc: [0.8, h], ...o });
  S("pt", 0, 0.016, 0.95, 0.985, { gi: false });
  S("ino", 0.016, h - 0.014, 0.985, 1);
  S("pt", h - 0.014, h + 4e-3, 1.035, 1.045, { gu: 12, gv: 1 });
  m.superficie("dentro", (u, v) => {
    const [x, z] = f(-u * 2 * PI3);
    return [x * 0.97, h - 2e-3 - 0.2 * v, z * 0.97];
  }, { nu: 60, nv: 2, gi: false, inv: true, ciclo: true, dupla: true });
  m.superficie("dentro", (u, v) => {
    const [x, z] = f(u * 2 * PI3);
    return [x * 0.97 * v, h - 0.2, z * 0.97 * v];
  }, { nu: 40, nv: 2, gi: false, ciclo: true, dupla: true });
  const zc = meia ? -p * 0.5 : -l / 2;
  m.no("tampa", [0, h + 4e-3, zc], () => m.em(0, -h - 4e-3, -zc, () => {
    m.superficie("pt", (u, v) => {
      const [x, z] = f(u * 2 * PI3), k = 1.045 * (1 - v), e = Math.min(1, v * 9);
      return [x * k, h + 6e-3 + 0.01 * Math.sqrt(e * (2 - e)) + 4e-3 * v, z * k];
    }, { nu: 96, nv: 22, gu: 12, gv: 3, ciclo: true, inv: true });
    S("pt", h + 45e-4, h + 65e-4, 1.045, 1.045, { gi: false });
  }));
  m.caixa("pt", [0.055, 0.012, 0.03], [0, 8e-3, (meia ? p * 0.52 : l / 2) + 4e-3], { r: 4e-3, s: 3, gi: false });
  m.em(0, h + 6e-3, zc - 6e-3, () => m.caixa("pt", [0.06, 0.018, 0.014], [0, 0, 0], { r: 4e-3, gi: false }));
  const p_ = feito(m, { pt: { cor: "#121214", rug: 0.24, det: "polido", f0: 0.05 }, ino: { cor: "#b0b1b2", rug: 0.27, met: 1, det: "escovado", detA: 0.6 }, dentro: pl2("#191a1c", 0.6, { dupla: 1 }) });
  return abreFecha(p_, [{ no: "tampa", e: "x", max: -1.28 }], { w0: 6 });
}
function interfone() {
  const m = new Molde("interf");
  m.caixa("base", [0.078, 0.15, 0.01], [0, 0.03, 5e-3], { r: 4e-3, s: 3, L: 0.05 });
  for (const [x, y] of [[-0.022, 0.086], [0.02, 0.078]]) m.em(x, y, 0.0102, () => disco(m, "furop", 28e-4, 4e-4, { seg: 18 }), [PI3 / 2, 0, 0]);
  const corpo = (w, h, x, z, pr, mt) => {
    const s = new Shape();
    s.moveTo(0, -h / 2);
    s.lineTo(pr * 0.55, -h / 2 + 4e-3);
    s.quadraticCurveTo(pr * 1.25, -h / 2 + 0.03, pr, -h / 2 + 0.055);
    s.lineTo(pr, h / 2 - 4e-3);
    s.quadraticCurveTo(pr, h / 2, pr - 4e-3, h / 2);
    s.lineTo(0, h / 2);
    s.closePath();
    m.em(x - w / 2, 0, z, () => m.em(0, 0, 0, () => m.extrude(mt, s, w, { b: 25e-4, s: 3, cur: 18, L: 0.05 }), [0, -PI3 / 2, 0]), [0, 0, 0]);
  };
  m.em(0, -0.038, 0.01, () => {
    m.em(0.036, 0, 0, () => corpo(0.036, 0.172, 0, 0, 0.03, "most"));
    m.em(0, 4e-3, 0, () => corpo(0.034, 0.16, 0, 0, 0.02, "most"));
    m.em(0.017, -0.03, 0.0302, () => {
      escreve(m, "verdt", "intelbras", 6e-3, [1e-3, 0, 2e-4], { alto: 3e-4 });
      escreve(m, "verdt", "Maxcom", 42e-4, [2e-3, -85e-4, 2e-4], { alto: 3e-4 });
      escreve(m, "verdt", "TDMI 200", 3e-3, [2e-3, -0.023, 2e-4], { alto: 3e-4 });
    });
    for (let i = 0; i < 5; i++) m.em(-95e-4, -4e-3 - i * 0.0125, 0.0205, () => {
      m.caixa("tecl", [0.01, 85e-4, 4e-3], [0, 0, 0], { r: 22e-4, s: 3, gi: false });
      escreve(m, "base", ["1", "4", "7", "+", "0"][i], 48e-4, [0, 0, 21e-4], { alto: 2e-4 });
    });
  });
  const P = [];
  for (let i = 0; i <= 520; i++) {
    const t = i / 520, a = t * 2 * PI3 * 26, y = -0.128 - 0.215 * Math.sin(t * PI3 * 0.92), x = -0.026 + 0.05 * t + 0.01 * Math.sin(t * 6);
    P.push([x + Math.cos(a) * 72e-4, y + Math.sin(a) * 35e-4, 0.014 + Math.sin(a) * 72e-4]);
  }
  m.tubo("fio", P, 16e-4, { n: 1100, lados: 8 });
  m.tubo("fio", [[4e-3, 0.065, 0.012], [0.02, 0.11, 0.016], [0.032, 0.1, 0.018], [0.024, 0.055, 0.02], [0.012, 0.04, 0.018]], 16e-4, { n: 50 });
  return feito(m, { base: pl2("#e3e1da", 0.45), most: pl2("#c08f45", 0.42), verdt: { cor: "#1f4a44", rug: 0.6 }, tecl: pl2("#23262a", 0.4), furop: { cor: "#4a4a48", rug: 0.7 }, fio: pl2("#d8d3c4", 0.5) });
}
var ganchoCromo = () => {
  const m = new Molde("gancho");
  m.em(0, 0, 0, () => {
    m.revolve("cromo", [[0, 8e-3], [0.018, 7e-3], [0.02, 3e-3], [0.021, 0]].reverse(), { seg: 44, gi: false });
  }, [PI3 / 2, 0, 0]);
  cilZ(m, "cromo", 85e-4, 0.034, [0, 0, 0]);
  m.em(0, 0, 0.036, () => {
    m.esfera("cromo", 0.0125, { seg: 26, gi: false });
    m.tubo("cromo", [[0, 0, 0], [0, -0.02, 6e-3], [0, -0.03, 0.016]], 5e-3, { n: 14 });
  });
  return feito(m);
};
var ganchoBranco = () => {
  const m = new Molde("ganchob");
  m.em(0, 0, 0, () => m.revolve("branco_liso", [[0, 0.01], [0.016, 9e-3], [0.02, 4e-3], [0.021, 0]].reverse(), { seg: 44, gi: false }), [PI3 / 2, 0, 0]);
  m.tubo("branco_liso", [[0, 2e-3, 8e-3], [0, -0.014, 0.012], [0, -0.032, 0.014], [0, -0.038, 0.024], [0, -0.028, 0.031]], 38e-4, { n: 30 });
  return feito(m);
};
function caixaCoco() {
  const m = new Molde("coco"), w = 0.072, h = 0.214, d = 0.07;
  m.caixa("azc", [w, h - 0.022, d], [0, (h - 0.022) / 2, 0], { r: 16e-4, s: 2, L: 0.06, faces: "xXyz" });
  rotulo(m, "coco", [-w / 2 + 4e-4, 8e-4, d / 2 + 2e-4], [w - 8e-4, 0, 0], [0, h - 0.0215, 0], { mat: "rot_br" });
  m.superficie("azc", (u, v) => {
    const X = (u - 0.5) * w, Z = (0.5 - v) * d;
    const q = 1 - Math.abs(2 * v - 1);
    return [X, h - 0.022 + 0.02 * q ** 0.9, Z * (1 - 0 * q)];
  }, { nu: 4, nv: 20, gi: false });
  m.caixa("azc", [w, 0.012, 16e-4], [0, h + 2e-3, 0], { r: 5e-4, gi: false });
  m.em(0, h - 6e-3, 0.012, () => {
    m.cilindro("branco_liso", 0.0155, 5e-3, { gi: false });
    m.cilindro("branco_liso", 0.0128, 0.02, { gi: false });
    for (let k = 0; k < 3; k++) m.revolve("branco_liso", [[0.0128, 8e-3 + k * 4e-3], [0.0138, 95e-4 + k * 4e-3], [0.0128, 0.011 + k * 4e-3]], { seg: 36, gi: false });
  }, [0.18, 0, 0]);
  return feito(m, { ...MROT, azc: { cor: "#16224f", rug: 0.28, f0: 0.05, det: "polido" } });
}
function copoRosa() {
  const m = new Molde("copor");
  m.revolve("rosa", [[0, 0], [0.029, 0], [0.031, 3e-3], [0.0375, 0.08], [0.0378, 0.082]], { seg: 60, gs: 12, L: 0.05 });
  m.revolve("inox", [[0.0378, 0.082], [0.0385, 0.096], [0.0376, 0.098], [0.0366, 0.096], [0.031, 0.01], [0, 8e-3]], { seg: 60, gs: 12, gi: false });
  return feito(m, { rosa: pl2("#d886b4", 0.55) });
}
function poteRoxo() {
  const m = new Molde("poter");
  m.revolve("farinha", [[0, 6e-3], [0.042, 6e-3], [0.045, 0.045], [0.03, 0.056], [0.01, 0.052], [0, 0.056]], { seg: 48, gs: 10 });
  m.revolve("acr", [[0.044, 0], [0.049, 0.1], [0.052, 0.108]], { seg: 60, gi: false });
  m.revolve("tr", [[0.05, 0.108], [0.056, 0.109], [0.057, 0.117], [0.054, 0.12], [0.05, 0.117], [0, 0.117]], { seg: 60, gs: 10 });
  m.em(0, 0.1171, 0, () => {
    escreve(m, "branco_liso", "Plasutil", 0.0105, [0, 0, 0]);
  }, [-Math.PI / 2, 0, 0]);
  return feito(m, { farinha: { cor: "#d9b45c", rug: 0.95, det: "cimento", detE: 0.03 }, acr: { cor: "#d9c6df", rug: 0.1, vidro: 1, op: 0.22, dupla: 1 }, tr: pl2("#45277f", 0.32) });
}
function poteMargarina() {
  const m = new Molde("potem");
  m.revolve("branco_liso", [[0, 0], [0.04, 0], [0.043, 4e-3], [0.05, 0.058]], { seg: 56, gs: 12 });
  m.revolve("am", [[0.05, 0.058], [0.054, 0.059], [0.054, 0.068], [0.05, 0.071], [0, 0.07]], { seg: 56, gs: 10 });
  m.superficie("vrd", (u, v) => {
    const a = (u - 0.5) * 1.3, y = 0.012 + 0.036 * v, r = 0.0432 + 7e-3 * (y / 0.058) + 4e-4;
    return [Math.sin(a) * r, y, Math.cos(a) * r];
  }, { nu: 24, nv: 2, gi: false });
  rotula(m, "branco_liso", "Qualy", 0.0145, [0.0469], 0.031, { inc: 0.15, sobe: 7e-4 });
  return feito(m, { am: pl2("#e8d565", 0.4), vrd: pl2("#4a9a45", 0.4) });
}
function frigideira() {
  const m = new Molde("frig");
  m.revolve("ext", [[0, 0.012], [0.08, 0.012], [0.094, 0.018], [0.113, 0.052], [0.115, 0.054], [0.113, 0.055], [0.092, 0.021], [0.078, 0.0155], [0, 0.0155]], { seg: 84, gs: 16, gi: true });
  m.em(0.106, 0.045, 0, () => {
    m.superficie("cab", (u, v) => {
      const t = v * 2 * PI3, x = u * 0.15, k = 0.8 + 0.35 * Math.sin(u * PI3) * 0.8 + (u > 0.7 ? 0.1 : 0), c = Math.cos(t), s = Math.sin(t), e = u > 0.965 ? Math.sqrt(Math.max(0, 1 - ((u - 0.965) / 0.035) ** 2)) : 1;
      return [x, 0.026 * Math.sin(u * 1.4) + s * 85e-4 * k * e, c * 0.0125 * k * e];
    }, { nu: 50, nv: 22, gi: false, inv: true });
  });
  m.revolve("acr", [[0.105, 1e-3], [0.11, 3e-3], [0.118, 0.012], [0.12, 0.011]], { seg: 60, gi: false });
  return feito(m, { ext: { cor: "#33241f", rug: 0.38, det: "plastico", f0: 0.05 }, cab: pl2("#1b1b1d", 0.5), acr: { cor: "#dfe5e6", rug: 0.12, vidro: 1, op: 0.25, dupla: 1 } });
}
function tabuas() {
  const m = new Molde("tabuas");
  m.em(0, 0, -0.012, () => {
    const f = retangulo(0.23, 0.33, 0.02);
    m.em(0, 0.166, 0, () => {
      m.extrude("tb", f, 0.01, { b: 2e-3, s: 3, L: 0.08 });
      m.em(0, -4e-3, 0.01, () => {
        const g = retangulo(0.206, 0.3, 0.014);
        furo(g, 0, 0, 0.192, 0.286, 0.01);
        m.extrude("tb", g, 22e-4, { b: 8e-4, gi: false });
      });
      for (let k = 0; k < 14; k++) m.caixa("tbs", [0.012, 6e-4, 4e-4], [0.086, -0.1 + k * 0.016, 0.0103], { r: 1e-4, s: 1, gi: false });
    });
  }, [-0.115, 0, 0]);
  m.em(-0.03, 0, 0.02, () => {
    const f = retangulo(0.15, 0.245, 0.014);
    furo(f, -0.035, 0.1, 0.04, 0.016, 75e-4);
    m.em(0, 0.1235, 0, () => m.extrude("tb2", f, 9e-3, { b: 2e-3, s: 3, L: 0.08 }));
  }, [-0.15, 0, 0.02]);
  return feito(m, { tb: pl2("#ecebe7", 0.45), tb2: pl2("#e4ddd2", 0.5), tbs: pl2("#c6c4be", 0.6) });
}
function copoTalheres() {
  const m = new Molde("talher");
  m.revolve("vid", [[0.03, 1e-3], [0.033, 4e-3], [0.037, 0.11], [0.0385, 0.112]], { seg: 60, gi: false });
  m.revolve("vid", [[0, 3e-3], [0.031, 3e-3]], { seg: 40, gi: false });
  m.tubo("mad", [[6e-3, 6e-3, 4e-3], [0.014, 0.115, 0.01], [0.02, 0.175, 0.012]], 88e-4, { n: 20, lados: 18 });
  m.tubo("pt", [[-0.012, 6e-3, 6e-3], [-0.02, 0.13, -4e-3], [-0.024, 0.215, -0.012]], 45e-4, { n: 24 });
  m.em(-0.026, 0.236, -0.012, () => m.superficie("pt", (u, v) => {
    const a = u * 2 * PI3, b = v * PI3 * 0.5;
    return [Math.cos(a) * 0.034 * Math.sin(b), -0.02 * Math.cos(b) + 0.018, -Math.sin(a) * 0.034 * Math.sin(b)];
  }, { nu: 40, nv: 14, gi: false, ciclo: true, dupla: true }), [1, 0.4, 0]);
  m.tubo("pt", [[0.012, 8e-3, -0.014], [0.02, 0.12, -0.018], [0.03, 0.2, -0.012], [0.034, 0.226, -2e-3]], 34e-4, { n: 30 });
  m.em(0, 0.07, 0.012, () => m.caixa("inox", [0.01, 0.15, 12e-4], [0, 0, 0], { r: 5e-4, gi: false }), [0.05, 0.3, 0.12]);
  m.em(-6e-3, 0.06, -0.012, () => m.caixa("pt", [0.013, 0.1, 7e-3], [0, 0, 0], { r: 3e-3, gi: false }), [0.02, -0.4, -0.1]);
  return feito(m, { vid: { cor: "#e3eceb", rug: 0.04, vidro: 1, op: 0.14, dupla: 1 }, mad: { cor: "#c29a63", rug: 0.6, det: "madeira" }, pt: pl2("#141416", 0.4, { dupla: 1 }) });
}
function copoAluminio() {
  const m = new Molde("copoal");
  m.revolve("aluminio", [[0, 0], [0.03, 0], [0.033, 4e-3], [0.035, 0.078], [0.034, 0.079], [0.032, 8e-3], [0, 6e-3]], { seg: 56, gs: 10 });
  return feito(m);
}
function esponjas() {
  const m = new Molde("esponja");
  for (const [y, r, x] of [[0, 0.12, 0], [0.029, -0.3, 4e-3]]) m.em(x, y, 0, () => {
    m.caixa("esp", [0.105, 0.02, 0.07], [0, 0.01, 0], { r: 4e-3, s: 3, L: 0.05 });
    m.caixa("fib", [0.105, 8e-3, 0.07], [0, 0.0245, 0], { r: 25e-4, s: 2, L: 0.05 });
  }, [0, r, 0]);
  return feito(m, { esp: { cor: "#d8c22c", rug: 0.95, det: "cimento", detE: 0.03, detA: 0.9 }, fib: { cor: "#1f5b45", rug: 1, det: "pelo", detA: 1, pelo: 0.3 } });
}
function tampaLiq() {
  const m = new Molde("tampal");
  m.revolve("pt", [[0.022, 4e-3], [0.06, 4e-3], [0.064, 8e-3], [0.066, 0.026], [0.058, 0.034], [0.04, 0.037], [0.03, 0.03], [0.024, 0.012], [0.022, 4e-3]].reverse(), { seg: 72, gs: 12 });
  for (const s of [-1, 1]) m.em(s * 0.034, 0.036, 0, () => m.caixa("pt", [0.012, 0.014, 0.06], [0, 0, 0], { r: 5e-3, s: 3, gi: false }));
  return feito(m, { pt: { cor: "#131315", rug: 0.22, det: "polido", f0: 0.05 } });
}
function rodinho() {
  const m = new Molde("rodinho");
  m.tubo("rs", [[-0.11, 0.012, 0], [0.02, 0.012, 0]], 7e-3, { reto: true, lados: 18, gi: true });
  m.em(-0.112, 0.012, 0, () => m.esfera("rs", 9e-3, { seg: 20, gi: false }));
  m.caixa("rs", [0.02, 0.014, 0.15], [0.03, 0.012, 0], { r: 5e-3, s: 3, L: 0.05 });
  m.caixa("borracha", [0.018, 3e-3, 0.146], [0.046, 8e-3, 0], { r: 1e-3, gi: false });
  return feito(m, { rs: pl2("#d9485c", 0.38) });
}
function garrafaOleo() {
  const m = new Molde("oleo"), r = 0.04;
  m.revolve("oleo", [[0, 3e-3], [0.034, 3e-3], [0.038, 8e-3], [0.038, 0.118], [0, 0.118]], { seg: 56, gs: 12, gi: true });
  m.revolve("pet", [[0.036, 0], [0.04, 6e-3], [0.0405, 0.02], [0.0385, 0.026], [0.0405, 0.032], [0.0405, 0.165], [0.036, 0.192], [0.022, 0.222], [0.0145, 0.236], [0.0145, 0.25]], { seg: 72, gi: false });
  abraca(m, "oleo", 0.0412, 0.08, 0.052, 3.6, { mat: "rot", ins: 0.01 });
  m.em(0, 0.244, 0, () => {
    m.cilindro("verm", 0.0168, 0.02, { gi: false, seg: 44 });
    for (let k = 0; k < 40; k++) {
      const a = k / 40 * 2 * PI3;
      m.em(Math.cos(a) * 0.0168, 0.01, Math.sin(a) * 0.0168, () => m.caixa("verm", [8e-4, 0.016, 9e-4], [0, 0, 0], { r: 2e-4, s: 1, gi: false }), [0, -a, 0]);
    }
  });
  return feito(m, { ...MROT, oleo: { cor: "#c79a1c", rug: 0.06, f0: 0.05, emi: "#c78f14", emiI: 0.1 }, pet: { cor: "#eef0e6", rug: 0.05, vidro: 1, op: 0.12, dupla: 1 }, verm: pl2("#c0241c", 0.34) });
}
function potePlastico() {
  const m = new Molde("potepl");
  m.revolve("pet", [[0.036, 0], [0.04, 4e-3], [0.04, 0.15], [0.034, 0.162], [0.034, 0.168]], { seg: 64, gi: false });
  m.revolve("pet", [[0, 2e-3], [0.038, 2e-3]], { seg: 40, gi: false });
  m.revolve("branco_liso", [[0.036, 0.164], [0.038, 0.166], [0.038, 0.182], [0.034, 0.186], [0, 0.186]], { seg: 60, gs: 10 });
  m.sombra([0.6, 0.6, 0.6], [0.05, 4e-3, 0.05], [0, 4e-3, 0]);
  return feito(m, { pet: { cor: "#e6ecec", rug: 0.08, vidro: 1, op: 0.22, dupla: 1 } });
}
var panoVerde = () => amontoado({ w: 0.095, d: 0.075, alt: 0.035, s: 5, id: "panov", mat: { cor: "#9fd06a", rug: 0.95, det: "linho", pelo: 0.4, dupla: 1 } });
function vidros() {
  const m = new Molde("vidros");
  m.em(-0.215, 0, 0, () => {
    m.revolve("ket", [[0, 0], [0.02, 0], [0.022, 4e-3], [0.022, 0.085], [0.014, 0.112], [0.011, 0.116]], { seg: 44, gs: 10 });
    m.revolve("am", [[0.012, 0.112], [0.0135, 0.114], [0.0135, 0.128], [6e-3, 0.134], [5e-3, 0.146], [0, 0.147]], { seg: 36, gi: false });
    m.superficie("br", (u, v) => {
      const a = (u - 0.5) * 3.6;
      return [Math.sin(a) * 0.0224, 0.022 + 0.046 * v, Math.cos(a) * 0.0224];
    }, { nu: 30, nv: 1, gi: false });
  });
  m.em(-0.16, 0, 4e-3, () => {
    m.superficie("rx", (u, v) => {
      const x = (u - 0.5) * 0.052 * (1 - 0.1 * Math.sin(v * PI3)), b = 0.013 * Math.sin(u * PI3) * (1 - v) ** 0.5;
      return [x + 3e-3 * Math.sin(v * 9), 0.112 * v, b + 4e-3 * Math.sin(u * 11 + v * 4)];
    }, { nu: 30, nv: 24, gu: 3, gv: 4, dupla: true });
    m.superficie("alho", (u, v) => {
      const x = (u - 0.5) * 0.036;
      return [x, 0.018 + 0.04 * v, 0.0135 * Math.sin((u * 0.7 + 0.15) * PI3) + 2e-3];
    }, { nu: 12, nv: 6, gi: false });
  });
  m.em(-0.085, 0, 0, () => {
    m.revolve("vin", [[0, 3e-3], [0.031, 3e-3], [0.034, 8e-3], [0.034, 0.11], [0, 0.11]], { seg: 48, gs: 12 });
    m.revolve("pet", [[0.033, 0], [0.036, 5e-3], [0.036, 0.12], [0.031, 0.15], [0.0155, 0.196], [0.0135, 0.202], [0.0135, 0.214]], { seg: 64, gi: false });
    m.superficie("rotv", (u, v) => {
      const a = (u - 0.5) * 3;
      return [Math.sin(a) * 0.0366, 0.034 + 0.062 * v, Math.cos(a) * 0.0366];
    }, { nu: 30, nv: 1, gi: false });
    m.superficie("rotv2", (u, v) => {
      const a = (u - 0.5) * 1.2;
      return [Math.sin(a) * 0.0369, 0.052 + 0.026 * v, Math.cos(a) * 0.0369];
    }, { nu: 20, nv: 1, gi: false });
    m.em(0, 0.208, 0, () => m.cilindro("vd", 0.0155, 0.019, { gi: false, seg: 40 }));
  });
  for (const [x, c] of [[-0.015, "temp"], [0.04, null]]) m.em(x, 0, 4e-3, () => {
    m.revolve("vid", [[0.018, 0], [0.0215, 3e-3], [0.0215, 0.066], [0.017, 0.074], [0.0165, 0.08]], { seg: 52, gi: false });
    m.revolve("vid", [[0, 3e-3], [0.019, 3e-3]], { seg: 30, gi: false });
    if (c) m.revolve(c, [[0, 4e-3], [0.0195, 4e-3], [0.0195, 0.052], [0, 0.056]], { seg: 40, gs: 8 });
    m.em(0, 0.076, 0, () => {
      m.cilindro("pt", 0.0195, 0.013, { gi: false, seg: 44 });
      m.cilindro("ouro", 0.0198, 25e-4, { gi: false, seg: 44 });
    });
  });
  m.em(0.108, 0, 0, () => {
    m.revolve("bege", [[0, 0], [0.026, 0], [0.028, 3e-3], [0.036, 0.098], [0.0375, 0.099], [0.036, 0.1]], { seg: 60, gs: 12 });
    m.revolve("bege", [[0.036, 0.1], [0.034, 0.098], [0.026, 8e-3], [0, 7e-3]], { seg: 50, gi: false });
    m.em(0, 0.075, 0, () => m.caixa("cartao", [0.046, 0.075, 0.022], [0, 0.02, 0], { r: 1e-3, gi: false }), [0.03, 0.1, 0.03]);
    m.em(0, 0.112, 0.0118, () => m.caixa("pt", [0.03, 7e-3, 4e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [0.03, 0.1, 0.03]);
  });
  m.em(0.19, 0, -2e-3, () => {
    m.revolve("bege", [[0, 0], [0.026, 0], [0.028, 3e-3], [0.034, 0.078], [0.0355, 0.079], [0.034, 0.08]], { seg: 60, gs: 12 });
    m.revolve("bege", [[0.034, 0.08], [0.032, 0.078], [0.026, 8e-3], [0, 7e-3]], { seg: 50, gi: false });
    m.em(-0.02, 0.082, 6e-3, () => {
      m.caixa("rs", [0.034, 0.016, 0.012], [0, 0, 0], { r: 4e-3, s: 3, gi: false });
      m.superficie("pt", (u, v) => {
        const a = u * 2 * PI3, b = v * PI3 / 2;
        return [0.018 + Math.cos(a) * 0.024 * Math.cos(b), 0.012 - 0.018 * Math.sin(b) + 0.012, -Math.sin(a) * 0.024 * Math.cos(b)];
      }, { nu: 30, nv: 10, gi: false, ciclo: true, dupla: true });
    }, [0, 0.5, 0.25]);
    m.tubo("mad", [[8e-3, 0.01, 0], [0.016, 0.08, -4e-3], [0.022, 0.118, -6e-3]], 3e-3, { n: 12 });
  });
  return feito(m, { ket: { cor: "#6f1512", rug: 0.1, f0: 0.05 }, am: pl2("#e2b81f", 0.35), br: { cor: "#e4dccb", rug: 0.5 }, rx: { cor: "#4b2a86", rug: 0.22, f0: 0.05, dupla: 1 }, alho: { cor: "#d8c89a", rug: 0.5 }, vin: { cor: "#c9b24a", rug: 0.05, f0: 0.05, emi: "#b89a2a", emiI: 0.06 }, pet: { cor: "#eef0e6", rug: 0.05, vidro: 1, op: 0.13, dupla: 1 }, rotv: { cor: "#b9c04a", rug: 0.45 }, rotv2: { cor: "#3a5c22", rug: 0.45 }, vd: pl2("#1f8a4a", 0.35), vid: { cor: "#e3eceb", rug: 0.04, vidro: 1, op: 0.15, dupla: 1 }, temp: { cor: "#8f7a45", rug: 0.95, det: "cimento", detE: 0.02 }, pt: pl2("#17181a", 0.35, { dupla: 1 }), ouro: { cor: "#b58f45", rug: 0.3, met: 1 }, bege: pl2("#e0d8c6", 0.6, { det: "cimento", detE: 0.02, detA: 0.2 }), cartao: { cor: "#d8b98a", rug: 0.75 }, rs: pl2("#e46aa6", 0.35), mad: { cor: "#c29a63", rug: 0.6 } });
}
var almofadaPacote = (m, mat, w, h, t, { uv: uv2 = null, s = 1, verso = null } = {}) => {
  const f = (q) => (u, v) => {
    const a = 2 * u - 1, b = 2 * v - 1, e = Math.max(0, (1 - a ** 4) * (1 - b ** 4)), r = 35e-4 * ruido(u * 7 + s, v * 6, s) * (0.3 + e);
    return [a * w / 2 * (1 - 0.05 * b * b), v * h, q * (t / 2 * Math.pow(e, 0.55) + r)];
  };
  m.superficie(mat, f(1), { nu: 44, nv: 44, gu: 4, gv: 4, ...uv2 || { esc: [w, h] } });
  m.superficie(verso || mat, f(-1), { nu: 30, nv: 30, gu: 4, gv: 4, inv: true, esc: uv2 ? [1e-3, 1e-3] : [w, h], uv0: uv2 ? uv2.uv0 : [0, 0] });
};
function sobreGeladeira() {
  const m = new Molde("sobreg");
  const cai = (n, w, d, x, z, r, ins, mat, yb, s) => m.em(x, yb, z, () => m.superficie(mat, (u, v) => {
    let X = (u - 0.5) * w, Z = (0.5 - v) * d;
    const y = 2e-3 + 35e-4 * Math.max(0, ruido(u * 4 + s, v * 4, s)) + 2e-3 * Math.max(0, ruido(u * 13 + s, v * 12, s));
    return [X, y, Z];
  }, { nu: 70, nv: 60, gu: 5, gv: 5, dupla: true, ...uvRot(n, ins) }), [0, r, 0]);
  cai("azulam", 0.5, 0.4, 5e-3, 0.055, 0.04, 0.14, "rot_pano", 0, 1);
  cai("flor", 0.34, 0.3, 0.085, -0.05, 0.18, 0.1, "rot_pano", 4e-3, 3);
  m.em(0.15, 6e-3, -0.11, () => almofadaPacote(m, "rot_br", 0.13, 0.19, 0.045, { uv: uvRot("farofa", 0.01), s: 2 }), [-0.16, -0.25, 0.1]);
  m.em(0.03, 0.01, -0.07, () => almofadaPacote(m, "acu", 0.12, 0.15, 0.07, { s: 5 }), [-0.9, 0.5, 0.2]);
  m.em(-0.06, 0.012, -0.02, () => almofadaPacote(m, "rot_br", 0.12, 0.13, 0.06, { uv: uvRot("acucar", 0.06), s: 7, verso: "acu" }), [-1.05, 0.35, -0.25]);
  m.em(0.06, 0.03, -0.035, () => almofadaPacote(m, "azp", 0.075, 0.17, 0.05, { s: 9 }), [-0.35, 0.2, 0.45]);
  m.em(0.08, 8e-3, 0.075, () => almofadaPacote(m, "azp2", 0.07, 0.12, 0.035, { s: 11 }), [-1.2, 0.7, 0.5]);
  m.em(0.095, 0.01, 0.03, () => almofadaPacote(m, "vmp", 0.06, 0.19, 0.03, { s: 13 }), [-0.75, 0.9, 0.1]);
  m.em(0.18, 8e-3, 0.02, () => almofadaPacote(m, "rxp", 0.11, 0.075, 0.018, { s: 15 }), [-1.3, -0.5, 0.1]);
  m.superficie("ama", (u, v) => {
    const a = (u - 0.5) * 2, b = (v - 0.5) * 2, e = Math.max(0, 1 - Math.pow(a ** 4 + b ** 4, 0.5)), r = ruido(a * 2.2, b * 2.1, 3), q = ruido(a * 4.6 + wq(b), b * 4.2, 8);
    return [-0.14 + a * 0.105 * (1 + 0.2 * r), 6e-3 + 0.075 * Math.pow(e, 0.45) * (0.55 + 0.55 * r + 0.45 * q), 0.045 - b * 0.085 * (1 + 0.2 * q)];
  }, { nu: 80, nv: 70, gu: 6, gv: 6, dupla: true, esc: [0.3, 0.25] });
  return feito(m, { ...MROT, acu: { cor: "#e9e8e6", rug: 0.3, det: "plastico", f0: 0.05 }, azp: { cor: "#1f4bb0", rug: 0.16, f0: 0.05 }, azp2: { cor: "#d9b14a", rug: 0.18, f0: 0.05 }, vmp: { cor: "#b41f2c", rug: 0.18, f0: 0.05 }, rxp: { cor: "#56308c", rug: 0.22, f0: 0.05 }, ama: { cor: "#d99a2c", rug: 0.55, det: "plastico", dupla: 1, f0: 0.045 } });
}
var wq = (x) => Math.sin(x * 3.1) * 0.4;
function panoFogao() {
  const m = new Molde("panof");
  m.superficie("rot_pano", (u, v) => {
    const X = (u - 0.5) * 0.3, Z = (0.5 - v) * 0.42, r = Math.hypot(X + 0, (Z + 0.03) * 0.9);
    const pa = Math.min(1, Math.max(0, (0.165 - r) / 0.03)), s = pa * pa * (3 - 2 * pa);
    let y = 4e-3 + 0.054 * s + 45e-4 * ruido(u * 6, v * 7, 2) + 3e-3 * ruido(u * 14, v * 13, 5);
    const cai = Math.max(0, Z - 0.15);
    if (cai > 0) y = Math.max(-0.05, y - cai * 0.45);
    const la = Math.max(0, -X - 0.1);
    y -= la * 0.5 * s;
    return [X * (1 - 0.03 * Math.sin(v * 7)), y, Z * (1 - 0.05 * s)];
  }, { nu: 110, nv: 130, gu: 6, gv: 8, dupla: true, ...uvRot("panofog", 0.03) });
  m.em(-0.02, -4e-3, -0.03, () => {
    m.revolve("pn", [[0, 0], [0.105, 0], [0.12, 8e-3], [0.128, 0.04], [0.13, 0.042], [0.127, 0.042]], { seg: 70, gs: 12 });
    m.em(-0.126, 0.03, 0.028, () => m.superficie("cab", (u, v) => {
      const t = v * 2 * PI3, x = -u * 0.15, k = 1 - 0.25 * u, e = u > 0.96 ? Math.sqrt(Math.max(0, 1 - ((u - 0.96) / 0.04) ** 2)) : 1;
      return [x, 0.018 * u + Math.sin(t) * 85e-4 * k * e, Math.cos(t) * 0.0135 * k * e];
    }, { nu: 40, nv: 20, gi: false }), [0, 0.35, 0]);
  });
  return feito(m, { ...MROT, pn: { cor: "#1a1b1d", rug: 0.4, det: "plastico", f0: 0.05 }, cab: pl2("#151517", 0.45) });
}
function tigela() {
  const m = new Molde("tigela");
  m.revolve("vid", [[0, 2e-3], [0.04, 2e-3], [0.06, 0.012], [0.078, 0.045], [0.085, 0.066], [0.086, 0.067], [0.083, 0.066], [0.075, 0.045], [0.057, 0.014], [0.038, 5e-3], [0, 5e-3]], { seg: 80, gi: false });
  m.tubo("pt", [[0.02, 0.012, 0], [0.045, 0.06, -0.01], [0.06, 0.12, -0.018]], 45e-4, { n: 16 });
  m.em(0.063, 0.128, -0.019, () => m.caixa("pt", [0.012, 0.04, 0.018], [0, 0.01, 0], { r: 4e-3, s: 3, gi: false }), [-0.1, 0, -0.2]);
  return feito(m, { vid: { cor: "#e0ecea", rug: 0.03, vidro: 1, op: 0.13, dupla: 1 }, pt: pl2("#151517", 0.45) });
}
function panoChao() {
  const m = new Molde("panoch");
  m.superficie("pn", (u, v) => {
    const a = u - 0.5, b = v - 0.5, w = 0.2 + 0.1 * v;
    const x = a * w + 0.05 * Math.sin(v * 3.1) + 0.012 * ruido(v * 4, a * 3, 1), z = b * 0.52;
    const y = 4e-3 + 0.012 * Math.max(0, ruido(u * 3 + 1, v * 5, 2)) + 0.02 * Math.exp(-(((u - 0.35 - 0.1 * Math.sin(v * 4)) / 0.1) ** 2)) * Math.max(0, 0.4 + ruido(v * 3, 2, 4));
    return [x, y, -z + 0.01 * ruido(u * 6, v * 2, 7)];
  }, { nu: 90, nv: 130, gu: 6, gv: 10, dupla: true, esc: [0.3, 0.52] });
  return feito(m, { pn: { cor: "#2b615c", rug: 0.96, det: "linho", detE: 0.05, detA: 1, pelo: 0.35, dupla: 1 } });
}
function tampaLaranja() {
  const m = new Molde("tampala");
  m.revolve("lj", [[0, 65e-4], [0.058, 65e-4], [0.061, 85e-4], [0.066, 8e-3], [0.067, 3e-3], [0.064, 0], [0.062, 3e-3]].reverse(), { seg: 72, gs: 12 });
  return feito(m, { lj: pl2("#d8661c", 0.42) });
}
function caixaPlastica() {
  const m = new Molde("caixapl");
  const S = (k0, k1, y0, y1) => m.superficie("pl", (u, v) => {
    const t = u * 2 * PI3, n = 6, c = Math.cos(t), s = Math.sin(t), R = 1 / Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, 1 / n), k = k0 + (k1 - k0) * v;
    return [c * R * 0.085 * k, y0 + (y1 - y0) * v, -s * R * 0.06 * k];
  }, { nu: 72, nv: 6, gi: false, ciclo: true, dupla: true });
  S(0.86, 1, 2e-3, 0.085);
  S(1, 1.05, 0.085, 0.087);
  m.caixa("pl", [0.14, 2e-3, 0.098], [0, 2e-3, 0], { r: 8e-4, gi: false });
  m.sombra([0.6, 0.6, 0.58], [0.13, 4e-3, 0.09], [0, 4e-3, 0]);
  return feito(m, { pl: { cor: "#e2e0d2", rug: 0.22, vidro: 1, op: 0.42, dupla: 1 } });
}
var fio = (id, mat, pts, r = 34e-4, n = 90) => {
  const m = new Molde(id);
  m.tubo(mat, pts, r, { n, lados: 12 });
  return feito(m, { creme_f: pl2("#d9d2bf", 0.5) });
};

export {
  linha,
  hortifruti,
  GELADEIRA,
  PORTA,
  FREEZER,
  luzPorta,
  naPorta,
  compras,
  cheio,
  jarraLiq,
  baseLiq,
  GRANITO,
  fogaoAtlas,
  botijao,
  cuba,
  tampoFurado,
  bancada,
  torneira,
  geladeiraAtual,
  fritadeira,
  panelaEletrica,
  lixeira,
  interfone,
  ganchoCromo,
  ganchoBranco,
  caixaCoco,
  copoRosa,
  poteRoxo,
  poteMargarina,
  frigideira,
  tabuas,
  copoTalheres,
  copoAluminio,
  esponjas,
  tampaLiq,
  rodinho,
  garrafaOleo,
  potePlastico,
  panoVerde,
  vidros,
  sobreGeladeira,
  panoFogao,
  tigela,
  panoChao,
  tampaLaranja,
  caixaPlastica,
  fio
};
