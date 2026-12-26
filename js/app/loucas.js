import {
  AGUA,
  CROMO,
  casco,
  pl
} from "./c_banheiro_hoje.js";
import {
  FM,
  FRASCO,
  corpo,
  macio,
  nome
} from "./c_pecas_frascos.js";
import {
  PEDRAS,
  frente,
  perfilLed
} from "./c_cozinha_marcenaria.js";
import "./c_cozinha_hoje.js";
import {
  abreFecha,
  cilX,
  cilZ
} from "./c_cozinha_movel.js";
import "./c_pecas_comida.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  escreve,
  feito,
  rotula
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  MAT,
  M_AGUA,
  comAgua,
  comAguas,
  comTemp,
  descarga,
  fios
} from "./c_pecas_vida.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  alea,
  furo,
  retangulo
} from "./c_nucleo_malha.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/higiene.js
var { PI, sin, cos, pow, abs } = Math;
var E = PI / 2;
var pl2 = (cor, rug = 0.35, o = {}) => ({ cor, rug, det: "plastico", detE: 0.012, detA: 0.25, f0: 0.045, ...o });
var mt = (cor, rug = 0.24) => ({ cor, rug, met: 1 });
var vid = (cor, op = 0.2, o = {}) => ({ cor, rug: 0.05, vidro: 1, op, dupla: 1, ...o });
var HM = {
  ...FM,
  h_colg: pl2("#c8161d", 0.3),
  h_bco: pl2("#f2f2f0", 0.3),
  h_colgf: pl2("#d9dde2", 0.24),
  h_azul: pl2("#1546a0", 0.3),
  h_azulc: pl2("#5fa8dc", 0.3),
  h_preto: pl2("#17181a", 0.34),
  h_verde: pl2("#0f7a5a", 0.3),
  h_verdec: pl2("#7fc6a4", 0.34),
  h_rosa: pl2("#e58fa8", 0.36),
  h_dour: mt("#c99a4a", 0.28),
  h_doup: pl2("#d8a44c", 0.3),
  h_verm: pl2("#b3202a", 0.28),
  h_cinza: pl2("#8b9096", 0.42),
  h_aco: mt("#c9cccf", 0.18),
  h_borr: { cor: "#1d2226", rug: 0.8, det: "plastico" },
  h_cerda: { cor: "#e9f1f7", rug: 0.7, det: "linho", detE: 4e-3, detA: 1 },
  h_cerda2: { cor: "#2f7fd0", rug: 0.7, det: "linho", detE: 4e-3, detA: 1 },
  h_ment: vid("#1f9e86", 0.62),
  h_menta: vid("#2fb79a", 0.8),
  h_clar: vid("#eef3f4", 0.16),
  h_alg: { cor: "#fbfaf7", rug: 1, det: "linho", detA: 0.6, pelo: 0.6 },
  h_pant: pl2("#f5efe2", 0.22),
  h_dove: pl2("#f4f5f6", 0.34),
  h_seda: pl2("#d9418f", 0.3),
  h_else: pl2("#d5a13b", 0.24),
  h_hs: pl2("#f0f3f6", 0.24),
  h_lata: pl2("#e9e1c9", 0.5),
  hp_br: pl2("#f6f6f4", 0.45),
  hp_pr: pl2("#16171a", 0.45),
  hp_az: pl2("#123f94", 0.45),
  hp_vm: pl2("#c4161c", 0.45),
  hp_vd: pl2("#0b5b43", 0.45),
  hp_do: mt("#b98a3c", 0.3)
};
function xampu(m, { c = "h_dove", t = "h_azul", h = 0.185, rx = 0.032, rz = 0.019, n = 2.4, txt = "DOVE", ct = "hp_az", ht = 92e-4, sub = "shampoo", sub2 = "", faixa = null, inv = 0, ouro = null } = {}) {
  const hc = inv ? 0.026 : 0.028, hb = h - hc, y0 = inv ? hc : 0;
  corpo(m, c, macio(inv ? [[rx * 0.8, rz * 0.86, y0], [rx * 0.9, rz * 0.93, y0 + 4e-3], [rx * 0.97, rz * 0.98, y0 + hb * 0.3], [rx, rz, y0 + hb * 0.62], [rx * 0.985, rz * 0.98, y0 + hb * 0.9], [rx * 0.9, rz * 0.88, y0 + hb - 3e-3], [rx * 0.8, rz * 0.76, y0 + hb]] : [[rx * 0.86, rz * 0.84, 0], [rx * 0.96, rz * 0.96, 3e-3], [rx, rz, hb * 0.12], [rx, rz, hb * 0.55], [rx * 0.95, rz * 0.98, hb * 0.8], [rx * 0.72, rz * 0.9, hb * 0.95], [rx * 0.55, rz * 0.78, hb]]), { n, gi: true });
  if (inv) corpo(m, t, [[rx * 0.79, rz * 0.85, 0], [rx * 0.815, rz * 0.875, 15e-4], [rx * 0.815, rz * 0.875, hc - 15e-4], [rx * 0.8, rz * 0.86, hc - 4e-4]], { n });
  else {
    corpo(m, t, [[rx * 0.56, rz * 0.8, hb + 4e-4], [rx * 0.575, rz * 0.82, hb + 2e-3], [rx * 0.56, rz * 0.8, h - 3e-3], [rx * 0.5, rz * 0.72, h]], { n });
    m.caixa("h_preto", [rx * 0.5, 8e-4, 6e-4], [0, h - 0.01, rz * 0.812], { r: 0, s: 0, gi: false });
  }
  const yb = y0 + hb * 0.5;
  if (faixa) m.superficie(faixa, (u, v) => {
    const a = (u - 0.5) * PI * 0.93, cc = cos(a), s = sin(a), k = pow(pow(abs(cc), n) + pow(abs(s), n), -1 / n), r = 1.006;
    return [s * k * rx * r, yb - hb * 0.24 + hb * 0.44 * v, cc * k * rz * r];
  }, { nu: 48, nv: 3, gi: false });
  const L = [rx * 1.012, rz * 1.012, n];
  rotula(m, ct, txt, ht, L, yb + hb * 0.08);
  rotula(m, ct, sub, 43e-4, L, yb - hb * 0.06);
  if (sub2) rotula(m, ouro || ct, sub2, 34e-4, L, yb - hb * 0.14);
  rotula(m, ct, inv ? "200ml" : "325ml", 26e-4, L, y0 + hb * 0.15);
}
var HIG = {
  ...FRASCO,
  // creme dental em pé sobre a tampa
  pasta(m, { c = "h_colg", txt = "Colgate", sub = "Total 12", ct = "hp_br", t = "h_bco" } = {}) {
    const a = 0.02, h = 0.158, w = 0.05;
    m.revolve(t, [[0, 0], [0.015, 0], [0.0162, 14e-4], [0.0158, a], [0, a]], { seg: 48, gi: false });
    for (let i = 0; i < 26; i++) m.em(0, 3e-3, 0, () => m.caixa(t, [8e-4, 0.013, 8e-4], [0.0161, 65e-4, 0], { r: 0, s: 0, gi: false }), [0, i * PI / 13, 0]);
    m.superficie(c, (u, v) => {
      const q = u * PI * 2, k = pow(v, 1.2), rx = 0.019 + (w / 2 - 0.019) * k, rz = 0.019 * (1 - k) + 1e-3;
      return [cos(q) * rx, a + 4e-4 + v * (h - a), -sin(q) * rz];
    }, { nu: 64, nv: 36, gu: 8, gv: 4, ciclo: true });
    m.caixa(c, [w, 0.01, 2e-3], [0, h - 3e-3, 0], { r: 5e-4, gi: false });
    const S = (y) => {
      const k = pow((y - a) / (h - a), 1.2);
      return [0.019 + (w / 2 - 0.019) * k + 2e-4, 0.019 * (1 - k) + 13e-4];
    };
    rotula(m, ct, txt, 98e-4, S(0.098), 0.098, { inc: -0.13 });
    rotula(m, ct, sub, 5e-3, S(0.082), 0.082, { inc: -0.13 });
    rotula(m, ct, "180g", 28e-4, S(0.045), 0.045, { inc: -0.13 });
  },
  // copo com duas escovas
  escovas(m, { cores = ["h_azul", "h_verdec"] } = {}) {
    m.revolve("h_clar", [[0, 0], [0.0285, 0], [0.031, 3e-3], [0.0335, 0.092], [0.032, 0.093], [0.0295, 55e-4], [0, 55e-4]], { seg: 64, gi: false });
    cores.forEach((c, i) => m.em(i ? 0.012 : -0.012, 7e-3, i ? 4e-3 : -4e-3, () => {
      m.tubo(c, [[0, 0, 0], [0, 0.045, 12e-4], [0, 0.09, -6e-4], [0, 0.125, 2e-4], [0, 0.15, 2e-3]], 36e-4, { n: 40, lados: 16 });
      m.tubo("h_borr", [[0, 0.012, 18e-4], [0, 0.045, 32e-4], [0, 0.078, 16e-4]], 29e-4, { n: 18, lados: 10 });
      m.caixa(c, [0.01, 0.026, 46e-4], [0, 0.161, 22e-4], { r: 22e-4, s: 4, gi: false });
      m.caixa("h_cerda", [88e-4, 0.023, 95e-4], [0, 0.161, 92e-4], { r: 8e-4, gi: false });
      m.caixa("h_cerda2", [89e-4, 7e-3, 0.0104], [0, 0.166, 93e-4], { r: 8e-4, gi: false });
    }, [i ? 0.05 : -0.05, i ? -0.5 : 0.6, i ? -0.16 : 0.17]));
  },
  // Gillette Mach3 deitado no suporte
  barbeador(m) {
    m.caixa("h_preto", [0.034, 7e-3, 0.03], [0, 35e-4, 0], { r: 3e-3, s: 4, gi: false });
    m.tubo("h_aco", [[0, 6e-3, -2e-3], [0, 0.05, -4e-3], [0, 0.09, 1e-3], [0, 0.118, 0.01]], 5e-3, { n: 36, lados: 20 });
    m.tubo("h_borr", [[0, 0.02, 12e-4], [0, 0.05, 2e-4], [0, 0.082, 4e-3]], 4e-3, { n: 20, lados: 12 });
    for (let i = 0; i < 7; i++) m.caixa("h_azulc", [7e-3, 12e-4, 1e-3], [0, 0.03 + i * 75e-4, 46e-4 + (i > 4 ? 12e-4 * (i - 4) : 0)], { r: 3e-4, gi: false });
    m.em(0, 0.123, 0.015, () => {
      m.caixa("h_azul", [0.04, 0.0115, 5e-3], [0, 0, 0], { r: 16e-4, s: 3, gi: false });
      m.caixa("h_verdec", [0.036, 22e-4, 1e-3], [0, 4e-3, 26e-4], { r: 3e-4, gi: false });
      for (let i = 0; i < 3; i++) m.caixa("h_aco", [0.035, 7e-4, 8e-4], [0, 16e-4 - i * 21e-4, 28e-4], { r: 0, s: 0, gi: false });
      m.caixa("h_borr", [0.036, 18e-4, 1e-3], [0, -48e-4, 26e-4], { r: 3e-4, gi: false });
    }, [-0.55, 0, 0]);
  },
  // espuma de barbear em lata
  espuma(m, { c = "h_azul", txt = "BOZZANO", sub = "espuma de barbear", t = "h_bco" } = {}) {
    const r = 0.0245;
    m.revolve("f_prata", [[r - 3e-3, 0], [r + 4e-4, 6e-4], [r + 4e-4, 24e-4], [r - 6e-4, 3e-3]], { seg: 64, gi: false });
    m.revolve(c, [[r - 4e-4, 28e-4], [r, 4e-3], [r, 0.118], [r - 8e-4, 0.1205]], { seg: 64, gs: 10 });
    m.revolve("f_prata", [[r - 8e-4, 0.1205], [r + 2e-4, 0.1215], [r - 15e-4, 0.1235]], { seg: 64, gi: false });
    m.revolve(t, [[r - 2e-3, 0.1225], [r - 12e-4, 0.1236], [r - 12e-4, 0.15], [r - 4e-3, 0.1545], [0, 0.1555]], { seg: 64, gi: false });
    m.superficie("f_prata", (u, v) => {
      const a = u * PI * 2;
      return [sin(a) * (r + 2e-4), 0.046 + v * 0.01 + 7e-3 * sin(a), cos(a) * (r + 2e-4)];
    }, { nu: 64, nv: 2, gi: false, ciclo: true });
    rotula(m, "hp_br", txt, 86e-4, [r + 3e-4], 0.088);
    rotula(m, "hp_br", sub, 34e-4, [r + 3e-4], 0.076);
    rotula(m, "hp_br", "pele sensível", 3e-3, [r + 3e-4], 0.069);
    rotula(m, "hp_br", "190g", 3e-3, [r + 3e-4], 0.018);
  },
  xampu,
  // Listerine 500 ml: garrafa quase quadrada, líquido verde, tampa preta
  enxaguante(m) {
    corpo(m, "h_clar", macio([[0.03, 0.021, 0], [0.0335, 0.0245, 3e-3], [0.034, 0.025, 0.018], [0.034, 0.025, 0.105], [0.031, 0.0235, 0.12], [0.017, 0.016, 0.132], [0.015, 0.015, 0.137]]), { n: 4, gi: false });
    corpo(m, "h_ment", macio([[0.029, 0.02, 3e-3], [0.0322, 0.0232, 5e-3], [0.0325, 0.0236, 0.018], [0.0325, 0.0236, 0.104], [0.03, 0.022, 0.1185]]), { n: 4, gi: true });
    m.revolve("h_preto", [[0.0162, 0.135], [0.0168, 0.1365], [0.0164, 0.158], [0.015, 0.16], [0, 0.16]], { seg: 48, gi: false });
    m.superficie("h_bco", (u, v) => {
      const a = (u - 0.5) * PI * 0.62, c = cos(a), s = sin(a), n = 4, k = pow(pow(abs(c), n) + pow(abs(s), n), -1 / n);
      return [s * k * 0.0344, 0.03 + v * 0.062, c * k * 0.0254];
    }, { nu: 36, nv: 2, gi: false });
    const L = [0.0346, 0.0256, 4];
    rotula(m, "hp_vd", "LISTERINE", 62e-4, L, 0.074);
    rotula(m, "hp_vd", "cool mint", 45e-4, L, 0.06);
    rotula(m, "hp_vd", "500ml", 3e-3, L, 0.04);
  },
  // cotonetes em pote redondo transparente
  cotonetes(m) {
    m.revolve("h_clar", [[0, 0], [0.0315, 0], [0.033, 2e-3], [0.033, 0.074], [0.0318, 0.075], [0.0316, 4e-3], [0, 4e-3]], { seg: 64, gi: false });
    m.revolve("h_azulc", [[0.0325, 0.0745], [0.0342, 0.0755], [0.0342, 0.086], [0.0325, 0.088], [0, 0.0885]], { seg: 64, gi: false });
    for (let i = 0; i < 46; i++) {
      const a = i * 2.39996, r = 0.0275 * Math.sqrt((i + 0.5) / 46), i2 = 0.05 * sin(i * 7);
      m.em(cos(a) * r, 45e-4, sin(a) * r, () => {
        m.cilindro("h_bco", 11e-4, 0.066, { seg: 8, gi: false });
        for (const y of [2e-3, 0.058]) m.revolve("h_alg", [[0, y], [2e-3, y + 14e-4], [24e-4, y + 5e-3], [19e-4, y + 9e-3], [0, y + 0.0105]], { seg: 12, gi: false });
      }, [i2, 0, -i2]);
    }
    rotula(m, "hp_az", "Cotonetes", 7e-3, [0.0333], 0.044);
    rotula(m, "hp_az", "Johnson's", 42e-4, [0.0333], 0.032);
  },
  // polvilho antisséptico em lata estreita
  polvilho(m) {
    corpo(m, "h_lata", [[0.022, 0.0135, 0], [0.0232, 0.0145, 12e-4], [0.0232, 0.0145, 0.094], [0.022, 0.0135, 0.096]], { n: 4, gi: true });
    m.cilindro("h_dour", 95e-4, 0.01, { y: 0.096, b: 1e-3, seg: 40, gi: false });
    const L = [0.0234, 0.0147, 4];
    rotula(m, "hp_vd", "GRANADO", 52e-4, L, 0.07);
    rotula(m, "hp_vm", "polvilho", 46e-4, L, 0.056);
    rotula(m, "hp_vd", "antisséptico", 34e-4, L, 0.048);
    rotula(m, "hp_vd", "100g", 26e-4, L, 0.018);
  },
  // fio dental
  fio(m) {
    m.caixa("h_bco", [0.046, 0.052, 0.018], [0, 0.026, 0], { r: 7e-3, s: 5, gi: false });
    m.caixa("h_verdec", [0.0462, 0.012, 0.0182], [0, 0.046, 0], { r: 6e-3, s: 4, gi: false });
    nome(m, "hp_az", "Oral-B", 7e-3, [0, 0.028, 91e-4]);
    nome(m, "hp_vd", "menta 50m", 3e-3, [0, 0.018, 91e-4]);
  }
};
var X = (o) => ["xampu", (o.rx || 0.032) + 2e-3, o];
var SHAMPOOS = [X({}), X({ inv: 1, sub: "condicionador", h: 0.175 }), X({ c: "h_pant", t: "h_dour", txt: "PANTENE", ct: "hp_pr", ht: 72e-4, sub: "shampoo", sub2: "restauração", ouro: "hp_do" }), X({ c: "h_pant", t: "h_dour", txt: "PANTENE", ct: "hp_pr", ht: 72e-4, sub: "condicionador", sub2: "restauração", ouro: "hp_do", inv: 1, h: 0.172 }), X({ c: "h_seda", t: "h_bco", txt: "SEDA", ct: "hp_br", ht: 0.011, sub: "shampoo", sub2: "cachos definidos" }), X({ c: "h_hs", t: "h_azul", txt: "head & shoulders", ct: "hp_az", ht: 5e-3, sub: "shampoo", sub2: "anticaspa", n: 3 }), X({ c: "h_else", t: "h_verm", txt: "ELSEVE", ct: "hp_br", ht: 85e-4, sub: "óleo extraordinário", sub2: "" })];
var PRATELEIRAS = [SHAMPOOS, [["enxaguante", 0.036], ["espuma", 0.027], ["escovas", 0.036], ["barbeador", 0.022], ["aerossol", 0.025], ["pasta", 0.027], ["pasta", 0.027, { c: "h_bco", txt: "Sensodyne", sub: "repair", ct: "hp_az", t: "h_azul" }]], [["pasta", 0.027], ["cotonetes", 0.036], ["polvilho", 0.026], ["rolon", 0.022], ["fio", 0.026], ["escovas", 0.036]], [["niveaCreme", 0.043], ["fio", 0.026], ["cotonetes", 0.036], ["rolon", 0.022, { sub: "WOMEN" }], ["polvilho", 0.026]]];
function prateleira(m, x0, x1, y, z, itens, s = 1) {
  let x = x0;
  const L = [];
  for (const q of itens) {
    if (x + 2 * q[1] > x1) break;
    L.push(q);
    x += 2 * q[1] + 6e-3;
  }
  const folga = Math.max(0, x1 - x) / (L.length + 1);
  x = x0 + folga;
  L.forEach(([k, r, o], i) => {
    x += r;
    m.em(x, y, z + ((i * 7 + s) % 5 - 2) * 25e-4, () => HIG[k](m, o), [0, ((i * 5 + s) % 7 - 3) * 0.045, 0]);
    x += r + 6e-3 + folga;
  });
}

// v2/js/banheiro/loucas.js
var PI2 = Math.PI;
var H2 = PI2 / 2;
var E2 = 0.018;
var METAIS = { cromo: { n: "Cromado", c: "#d2d4d6", m: CROMO }, preto: { n: "Preto fosco", c: "#1a1b1c", m: { cor: "#1a1b1c", rug: 0.46, det: "plastico", detE: 8e-3, detA: 0.2, f0: 0.05 } }, dourado: { n: "Dourado escovado", c: "#b8935a", m: { cor: "#c19c62", rug: 0.3, met: 1, det: "escovado", detA: 0.5 } }, rose: { n: "Cobre", c: "#b87a5c", m: { cor: "#bd8166", rug: 0.3, met: 1, det: "escovado", detA: 0.5 } } };
var metal = (c) => (Object.values(METAIS).find((q) => q.c === c) || METAIS[c] || METAIS.cromo).m;
var LB = { cor: "#f3f2ee", rug: 0.1, det: "polido", f0: 0.05 };
var louca = (c) => c && c !== "#f3f2ee" ? { cor: c, rug: 0.46, det: "plastico", detE: 6e-3, detA: 0.15, f0: 0.05 } : LB;
var COM = { cxi: { ...frente("branco"), dentro: 1 }, acin: { cor: "#b9bbbd", rug: 0.3, met: 1, dentro: 1 }, vz: { cor: "#e4ecea", rug: 0.05, vidro: 1, op: 0.16, dupla: 1 }, agua: AGUA, led_b: { cor: "#fff", rug: 0.6, emi: "#ffffff", emiI: 8, grupo: 4 }, toa: { cor: "#e6e1d8", rug: 1, det: "linho", detA: 1, pelo: 0.6 }, toa2: { cor: "#8f9a8c", rug: 1, det: "linho", detA: 1, pelo: 0.6 } };
var mk = (m, mats, ex) => feito(m, { ...COM, ...mats }, ex);
function toalhas(m, x, y, z, n = 3, [w, h, d] = [0.24, 0.045, 0.17], mt2 = ["toa", "toa2"]) {
  for (let i = 0; i < n; i++) for (const s of [0, 1]) m.caixa(mt2[i % mt2.length], [w - 4e-3 * s, h / 2 - 1e-3, d - 4e-3 * s], [x, y + i * h + h * (0.25 + 0.5 * s), z], { r: h * 0.23, s: 5, gi: s === 0, L: 0.1 });
}
function rolinhos(m, x, y, z, n = 3, r = 0.03, l = 0.16) {
  for (let i = 0; i < n; i++) {
    const k = i < 2 ? 0 : 1;
    m.em(x + (i % 2 + (k ? 0.5 : 0)) * r * 2, y + r + k * r * 1.7, z - l / 2, () => {
      m.revolve(i % 2 ? "toa2" : "toa", [[0, 0], [r * 0.35, 1e-3], [r * 0.4, -1e-3], [r * 0.75, 1e-3], [r * 0.8, -1e-3], [r, 4e-3], [r, l - 4e-3], [r * 0.8, l], [0, l]], { seg: 36, gi: false });
    }, [H2, 0, 0]);
  }
}
var frasco = (m, x, y, z, mt2, h = 0.15, r = 0.028, pump = true) => m.em(x, y, z, () => {
  m.revolve(mt2, [[0, 0], [r - 3e-3, 0], [r, 3e-3], [r, h - 0.012], [r - 6e-3, h], [9e-3, h + 2e-3], [9e-3, h + 8e-3], [0, h + 8e-3]], { seg: 48, gi: false });
  if (pump) {
    m.cilindro("mtl", 45e-4, 0.026, { y: h + 6e-3, seg: 16, gi: false });
    m.caixa("mtl", [0.012, 8e-3, 0.04], [0, h + 0.034, 0.01], { r: 3e-3, s: 4, gi: false });
  }
});
function torneira(m, { h = 0.05, al = 0.105, alta = 0 } = {}) {
  const y = h + alta;
  m.revolve("mtl", [[0.0245, 0], [0.0245, 4e-3], [0.019, 7e-3]], { seg: 44, gi: false });
  m.cilindro("mtl", 0.0175, y + 0.022, { seg: 44, gi: false, b: 15e-4 });
  m.em(0, y, 0.01, () => m.cilindro("mtl", 0.0105, al, { seg: 32, gi: false, b: 1e-3 }), [H2, 0, 0]);
  m.em(0, y - 8e-3, al + 0, () => m.cilindro("mtl", 88e-4, 0.01, { seg: 26, gi: false, y: -6e-3 }));
  m.caixa("mtl", [85e-4, 55e-4, 0.07], [0, y + 0.027, -0.012], { r: 24e-4, s: 4, gi: false });
  rotula(m, "print_c", "DOCOL", 42e-4, [0.0175], Math.max(0.018, y - 0.024));
}
var corre = (m, z, y0, y1) => fios(m, "ag", (i, r) => {
  const a = r() * 6.3, d = 36e-4 * Math.sqrt(r());
  return [Math.cos(a) * d, z + Math.sin(a) * d, y0, y1];
}, { q: 16, larg: 12e-4 });
function gabinete({ l = 0.6, d = 0.42, h = 0.46, y0 = 0.4, cor = "#eceae5", pedra = "quartzo", cuba = "esculpida", gav = 2, nicho = 0, mtl = "#d2d4d6", led = true, cx = 0, pes = false } = {}) {
  const m = new Molde("gab"), A = [];
  m.L = 0.12;
  const yt = y0 + h, zf = d / 2 - 0.022, zt = -d / 2 + 2e-3, tt = 0.03, x0 = -l / 2, lu = l - nicho;
  for (const x of nicho ? [x0 + E2 / 2, x0 + lu - E2 / 2, l / 2 - E2 / 2] : [x0 + E2 / 2, l / 2 - E2 / 2]) m.caixa("fr", [E2, h, zf - zt], [x, y0 + h / 2, (zf + zt) / 2], { r: 8e-4, L: 0.14, veio: "y" });
  m.caixa("fr", [l - 2 * E2, E2, zf - zt - 2e-3], [0, y0 + E2 / 2, (zf + zt) / 2], { r: 6e-4, s: 1, L: 0.14 });
  m.caixa("cxi", [l - 2 * E2, h - E2, 6e-3], [0, y0 + h / 2, zt + 4e-3], { r: 0, s: 0 });
  if (nicho) {
    const xn = l / 2 - nicho / 2;
    for (let i = 0; i < 2; i++) m.caixa("fr2", [nicho - 2 * E2, E2, zf - zt - 0.01], [xn, y0 + 0.02 + h * (0.36 + 0.32 * i), (zf + zt) / 2], { r: 6e-4, gi: false, veio: "x" });
    toalhas(m, xn, y0 + E2, 0.02, 2, [nicho - 0.06, 0.05, 0.22]);
    rolinhos(m, xn - 0.03, y0 + 0.02 + h * 0.36 + E2 / 2, 0.12, 2, 0.03, 0.18);
    frasco(m, xn, y0 + 0.02 + h * 0.68 + E2 / 2, 0.06, "amb", 0.085, 0.024, false);
  }
  const gx = x0 + lu / 2, gw = lu - 4e-3, gh = (h - 4e-3) / gav;
  for (let i = 0; i < gav; i++) {
    const y = y0 + 2e-3 + gh * (i + 0.5);
    m.no("g" + i, [gx, y, zf], () => {
      m.caixa("fr", [gw, gh - 4e-3, E2], [0, 0, 0.011], { r: 12e-4, s: 2, L: 0.14, veio: "x" });
      m.caixa("cava", [gw - 4e-3, 0.012, 0.012], [0, gh / 2 - 6e-3, 4e-3], { r: 0, s: 0, gi: false });
      const p2 = zf - zt - 0.05, sif = i === gav - 1 ? 0.2 : 0;
      for (const s of [-1, 1]) m.caixa("cxi", [0.012, gh * 0.55, p2], [s * (gw / 2 - 0.03), -gh * 0.14, -p2 / 2], { r: 0, s: 0, gi: false });
      m.caixa("cxi", [gw - 0.06, 0.01, p2], [0, -gh * 0.4, -p2 / 2], { r: 0, s: 0, gi: false });
      m.caixa("cxi", [gw - 0.06, gh * 0.55, 0.012], [0, -gh * 0.14, -p2 + 6e-3], { r: 0, s: 0, gi: false });
      if (i === 0) {
        toalhas(m, -gw * 0.24, -gh * 0.39, -p2 * 0.45, 2, [Math.min(0.22, gw * 0.4), 0.04, 0.16]);
        rolinhos(m, gw * 0.12, -gh * 0.39, -p2 * 0.35, 2, 0.028, 0.15);
      } else {
        for (let k = 0; k < 4; k++) frasco(m, -gw * 0.36 + k * gw * 0.1, -gh * 0.39, -0.07 - k % 2 * 0.05, ["amb", "bco", "vdc", "bco"][k], 0.075 + 0.012 * (k % 3), 0.017, false);
        m.caixa("bco", [0.07, 0.04, 0.12], [gw * 0.32, -gh * 0.39 + 0.022, -0.1], { r: 4e-3, gi: false });
      }
    });
    A.push({ no: "g" + i, e: "pz", max: Math.min(0.3, d - 0.12), at: i * 0.25 });
  }
  const zc = 0.012;
  cx = nicho ? -nicho / 2 : cx;
  const cw = Math.min(0.4, lu - 0.12), cd = d - 0.17;
  if (cuba === "apoio") {
    m.caixa("pedra", [l, tt, d], [0, yt + tt / 2, 0], { r: 2e-3, s: 3, L: 0.12 });
    const y = yt + tt;
    m.em(cx, 0, 0, () => casco(m, "cub", [[y + 5e-4, cw * 0.62, cd * 0.34, cd * 0.34, 3, zc], [y + 0.012, cw * 0.8, cd * 0.44, cd * 0.44, 3.2, zc], [y + 0.075, cw * 0.97, cd * 0.54, cd * 0.54, 3.6, zc], [y + 0.118, cw, cd * 0.56, cd * 0.56, 3.8, zc], [y + 0.1205, cw - 6e-3, cd * 0.56 - 3e-3, cd * 0.56 - 3e-3, 3.8, zc], [y + 0.118, cw - 0.013, cd * 0.56 - 7e-3, cd * 0.56 - 7e-3, 3.8, zc], [y + 0.06, cw * 0.88, cd * 0.48, cd * 0.48, 3.4, zc], [y + 0.022, cw * 0.55, cd * 0.3, cd * 0.3, 2.8, zc], [y + 0.018, 0.04, 0.02, 0.02, 2, zc]], { nu: 96, gv: 12 }));
    m.em(cx, y + 0.019, zc, () => m.cilindro("mtl", 0.02, 25e-4, { seg: 36, gi: false }));
  } else {
    const f = retangulo(l, d, 2e-3), mt2 = cuba === "esculpida" ? "pedra" : "cub";
    furo(f, cx, -zc, cw, cd, 0.035);
    m.em(0, yt, 0, () => m.extrude("pedra", f, tt, { b: 12e-4, L: 0.1 }), [-H2, 0, 0]);
    if (cuba === "esculpida") m.caixa("pedra", [l, 0.05, 0.022], [0, yt - 0.02, d / 2 - 0.0112], { r: 15e-4, s: 2, L: 0.12 });
    const Y = yt + tt;
    m.em(cx, 0, 0, () => casco(m, mt2, [[Y - 3e-3, cw + 4e-3, cd / 2 + 2e-3, cd / 2 + 2e-3, 9, zc], [Y - 0.02, cw, cd / 2, cd / 2, 8, zc], [Y - 0.085, cw - 0.02, cd / 2 - 0.012, cd / 2 - 0.012, 7, zc], [Y - 0.112, cw - 0.06, cd / 2 - 0.035, cd / 2 - 0.035, 5, zc], [Y - 0.118, cw * 0.4, cd * 0.2, cd * 0.2, 3, zc], [Y - 0.12, 0.03, 0.015, 0.015, 2, zc]], { nu: 112, gv: 9 }));
    m.em(cx, Y - 0.12, zc, () => {
      m.cilindro("mtl", 0.02, 3e-3, { seg: 36, gi: false });
    });
  }
  const ty = yt + tt, alta = cuba === "apoio" ? 0.105 : 0;
  m.em(cx, ty, -d / 2 + 0.05, () => torneira(m, { al: zc + d / 2 - 0.05 + 4e-3, h: 0.075, alta }));
  m.em(cx, 0, 0, () => corre(m, zc, ty + 0.066 + alta, cuba === "apoio" ? ty + 0.022 : ty - 0.117));
  m.caixa("pedra", [l, 0.085, 0.012], [0, ty + 0.0425, -d / 2 + 7e-3], { r: 15e-4, s: 2, L: 0.12 });
  if (led && !pes) perfilLed(m, -l / 2 + 0.03, l / 2 - 0.03, y0 - 1e-3, -0.02, { lm: 320 });
  if (pes) for (const a of [-1, 1]) for (const b of [-1, 1]) m.caixa("mtl", [0.022, y0, 0.022], [a * (l / 2 - 0.02), y0 / 2, b * (d / 2 - 0.04)], { r: 2e-3 });
  const p = mk(m, { fr: frente(cor), fr2: F.nogueira(null, { veio: "y" }), cava: { cor: "#26272a", rug: 0.7 }, pedra: (PEDRAS[pedra] || PEDRAS.quartzo).m, cub: LB, mtl: metal(mtl), amb: { cor: "#5b2e12", rug: 0.12, f0: 0.05 }, bco: pl("#f0eeea", 0.35), vdc: pl("#8b9883", 0.4) });
  return comAgua(abreFecha(p, A, { w0: 5 }));
}
function lavatorioPiso({ cor = "#f3f2ee", mtl } = {}) {
  const m = new Molde("lavp");
  m.L = 0.09;
  casco(m, "cub", [[0, 0.36, 0.18, 0.18, 2, 0], [6e-3, 0.366, 0.183, 0.183, 2, 0], [0.45, 0.38, 0.19, 0.19, 2, 0], [0.842, 0.4, 0.2, 0.2, 2, 0], [0.85, 0.394, 0.197, 0.197, 2, 0], [0.848, 0.372, 0.186, 0.186, 2, 0], [0.8, 0.35, 0.175, 0.175, 2, 0], [0.745, 0.22, 0.11, 0.11, 2, 0], [0.735, 0.03, 0.015, 0.015, 2, 0]], { nu: 96, gv: 14 });
  m.em(0, 0.735, 0, () => m.cilindro("mtl", 0.021, 3e-3, { seg: 36, gi: false }));
  m.em(0, 1.02, -0.2, () => {
    m.em(0, 0, 0, () => m.cilindro("mtl", 0.026, 6e-3, { seg: 44, gi: false }), [H2, 0, 0]);
    m.em(0, 0, 0, () => m.cilindro("mtl", 0.0105, 0.195, { seg: 30, gi: false }), [H2, 0, 0]);
    m.em(0, 0, 0.186, () => m.cilindro("mtl", 98e-4, 0.016, { seg: 26, gi: false, y: -0.018 }));
    m.em(0.085, 0, 0, () => {
      m.cilindro("mtl", 0.024, 6e-3, { seg: 44, gi: false });
      m.cilindro("mtl", 0.013, 0.04, { seg: 30, gi: false });
      m.caixa("mtl", [6e-3, 0.034, 0.044], [0, 0.034, 0.018], { r: 2e-3, gi: false });
    }, [H2, 0, 0]);
  });
  corre(m, -0.014, 1, 0.74);
  return comAgua(mk(m, { cub: louca(cor), mtl: metal(mtl) }));
}
function bacia({ tipo = "mono", cor = "#f3f2ee", mtl = "#d2d4d6" } = {}) {
  const m = new Molde("bacia");
  m.L = 0.09;
  const L = "lou", sus = tipo === "suspenso", zb = sus ? -0.27 : -0.33, z0 = 0.045, y0 = sus ? 0.075 : 0;
  if (sus) {
    casco(m, L, [[0.075, 0.12, 0.06, 0.1, 2.6, -0.11], [0.085, 0.2, 0.12, 0.17, 2.8, -0.09], [0.17, 0.3, 0.2, 0.24, 3, -0.03], [0.28, 0.35, 0.245, 0.27, 3, 0], [0.352, 0.362, 0.262, 0.27, 3, 0], [0.366, 0.356, 0.258, 0.265, 3, 0], [0.367, 0.31, 0.232, 0.18, 2.5, 0.01], [0.33, 0.255, 0.195, 0.15, 2.3, 0.012], [0.24, 0.19, 0.14, 0.12, 2.1, 0.01], [0.17, 0.09, 0.06, 0.06, 2, 0], [0.165, 0.02, 0.01, 0.01, 2, 0]], { nu: 96, gv: 14 });
    m.caixa(L, [0.3, 0.27, 0.1], [0, 0.225, -0.22], { r: 0.03, s: 5 });
    m.face("ag_v", [-0.05, 0.19, 0.05], [0.1, 0, 0], [0, 0, -0.1], { gi: false, nu: 1, nv: 1 });
    m.caixa(L, [0.4, 0.86, 0.012], [0, 0.55, -0.264], { r: 2e-3, L: 0.2 });
    m.em(0, 0.88, -0.258, () => {
      m.caixa("mtl", [0.246, 0.164, 8e-3], [0, 0, 4e-3], { r: 4e-3, s: 4, gi: false });
      for (const [x, w] of [[-0.05, 0.105], [0.062, 0.08]]) m.caixa("mtl", [w, 0.118, 5e-3], [x, 0, 95e-4], { r: 4e-3, s: 4, gi: false });
    });
  } else {
    casco(m, L, [[0, 0.3, 0.205, 0.3, 4.5, -0.02], [8e-3, 0.306, 0.208, 0.303, 4.5, -0.02], [0.2, 0.318, 0.225, 0.303, 4.2, -0.02], [0.33, 0.345, 0.262, 0.306, 3.6, -0.01], [0.385, 0.362, 0.285, 0.31, 3.2, -5e-3], [0.398, 0.356, 0.28, 0.306, 3.2, -5e-3], [0.4, 0.312, 0.25, 0.15, 2.4, 0.03], [0.36, 0.258, 0.205, 0.135, 2.3, 0.03], [0.27, 0.2, 0.15, 0.12, 2.1, 0.03], [0.2, 0.09, 0.06, 0.06, 2, 0.02], [0.195, 0.02, 0.01, 0.01, 2, 0.02]], { nu: 104, gv: 14 });
    m.face("ag_v", [-0.052, 0.222, 0.07], [0.104, 0, 0], [0, 0, -0.11], { gi: false, nu: 1, nv: 1 });
    const w = tipo === "mono" ? 0.362 : 0.375, hT = tipo === "mono" ? 0.665 : 0.775;
    casco(m, L, [[0.385, w - 4e-3, 0.085, 0.08, 9, -0.235], [0.4, w, 0.087, 0.083, 9, -0.235], [hT - 0.036, w, 0.087, 0.083, 9, -0.235], [hT - 0.032, w - 4e-3, 0.085, 0.081, 9, -0.235]], { nu: 112, k: 4 });
    casco(m, L, [[hT - 0.032, w - 4e-3, 0.085, 0.081, 9, -0.235], [hT - 0.028, w + 4e-3, 0.09, 0.085, 9, -0.235], [hT - 4e-3, w + 4e-3, 0.09, 0.085, 9, -0.235], [hT, w - 6e-3, 0.085, 0.08, 8, -0.235], [hT + 8e-4, 0.02, 0.01, 0.01, 2, -0.235]], { nu: 112, k: 4 });
    m.em(0, hT, -0.235, () => {
      for (const s of [-1, 1]) m.caixa("mtl", [0.024, 5e-3, 0.036], [s * 0.0128, 2e-3, 0], { r: 2e-3, s: 3, gi: false });
    });
  }
  if (!sus) escreve(m, cor === "#26272a" ? "print_b" : "print_c", "Deca", 0.011, [0, (tipo === "mono" ? 0.665 : 0.775) - 0.062, -0.1479], { alto: 3e-4 });
  descarga(m, "de", sus ? { z: 6e-3, y0: 0.352, y1: 0.182, rx: 0.124, rf: 0.19, rb: 0.146, zf: 0 } : { z: 0.03, y0: 0.388, y1: 0.215, rx: 0.126, rf: 0.202, rb: 0.132, zf: 0.02 });
  const yA = sus ? 0.369 : 0.402, z = sus ? 0 : 0.03, a = sus ? 0.262 : 0.254, b = sus ? 0.17 : 0.165, P = [0, yA + 6e-3, z - b + 0.012];
  m.no("assento", P, () => m.em(-P[0], -P[1], -P[2], () => casco(m, "tpa", [[yA, 0.35, a - 4e-3, b, 2.7, z], [yA + 4e-3, 0.362, a, b, 2.7, z], [yA + 0.013, 0.362, a, b, 2.7, z], [yA + 0.016, 0.35, a - 6e-3, b - 4e-3, 2.7, z], [yA + 0.014, 0.255, 0.19, 0.115, 2.3, z], [yA + 1e-3, 0.248, 0.186, 0.112, 2.3, z]], { nu: 96, k: 5 })));
  m.no("tampa", [0, yA + 0.017, P[2]], () => m.em(0, -yA - 0.017, -P[2], () => casco(m, "tpa", [[yA + 0.0175, 0.35, a - 6e-3, b + 2e-3, 2.7, z], [yA + 0.019, 0.364, a + 1e-3, b + 6e-3, 2.7, z], [yA + 0.03, 0.364, a + 1e-3, b + 6e-3, 2.7, z], [yA + 0.0345, 0.354, a - 5e-3, b + 1e-3, 2.7, z], [yA + 0.0355, 0.2, 0.14, 0.09, 2.3, z], [yA + 0.0357, 0.01, 0.01, 0.01, 2, z]], { nu: 96, k: 6 })));
  return comAguas(abreFecha(mk(m, { lou: louca(cor), tpa: cor && cor !== "#f3f2ee" ? louca(cor) : pl("#f4f3f0", 0.16), mtl: metal(mtl), ag_v: { cor: "#dfe7e8", rug: 0.03, f0: 0.05 }, ...M_AGUA }), [{ no: "tampa", e: "x", max: -1.55 }], { w0: 3.2 }), ["de"]);
}
var VID = { claro: { molha: 1, cor: "#dbe8e4", rug: 0.03, vidro: 1, op: 0.06, dupla: 1 }, fume: { molha: 1, cor: "#24282b", rug: 0.04, vidro: 1, op: 0.46, dupla: 1 }, canelado: { molha: 1, cor: "#dfe9e6", rug: 0.1, vidro: 1, op: 0.3, dupla: 1 } };
function boxNovo({ tipo = "canto", X: X2 = 0.8, Z = 0.78, h = 1.95, mtl = "#1a1b1c", vidro = "claro" } = {}) {
  const m = new Molde("boxn"), A = [], M = "mtl", ca = vidro === "canelado";
  m.L = 0.14;
  const placa = (x0, w, y0, y1, z) => {
    if (ca) {
      const k = Math.round(w / 0.016);
      m.superficie("vb", (u, v) => [x0 + u * w, y0 + v * (y1 - y0), z + 26e-4 * Math.abs(Math.sin(u * k * PI2))], { nu: k * 10, nv: 1, gi: false });
    } else for (const s of [-1, 1]) m.face("vb", s > 0 ? [x0, y0, z + 4e-3] : [x0 + w, y0, z - 4e-3], [s * w, 0, 0], [0, y1 - y0, 0], { gi: false, nu: 1, nv: 1 });
    for (const x of [x0, x0 + w]) m.caixa("vborda", [16e-4, y1 - y0, 8e-3], [x, (y0 + y1) / 2, z], { r: 0, s: 0, gi: false });
    m.caixa("vborda", [w, 16e-4, 8e-3], [x0 + w / 2, y1, z], { r: 0, s: 0, gi: false });
  };
  const pux = (x, z, y = 1.02, hh = 0.42) => {
    for (const s of [-1, 1]) {
      m.em(x, y - hh / 2, z + s * 0.03, () => m.cilindro(M, 65e-4, hh, { seg: 24, gi: false }));
      for (const q of [-1, 1]) cilZ(m, M, 55e-4, 0.03, [x, y + q * (hh / 2 - 0.03), s > 0 ? z : z - 0.03]);
    }
  };
  m.em(-X2 / 2, 0, -Z / 2, () => {
    const base = (L) => {
      m.caixa("base", [L, 0.014, 0.05], [L / 2, 7e-3, 0], { r: 3e-3, s: 3 });
      m.caixa(M, [L, 0.012, 0.03], [L / 2, 0.02, 0], { r: 15e-4, gi: false });
      m.caixa(M, [0.016, h - 0.02, 0.028], [8e-3, h / 2 + 0.01, 0], { r: 15e-4, L: 0.3 });
    }, lados = [[X2, (f) => m.em(0, 0, Z, f), "a"], [Z, (f) => m.em(X2, 0, 0, f, [0, -H2, 0]), "b"]];
    if (tipo === "canto") lados.forEach(([L, lado, n], i) => lado(() => {
      base(L);
      m.em(0, h, 0, () => cilX(m, M, 0.0125, L, [0, 0, 0], { seg: 28 }));
      placa(0.018, L / 2, 0.028, h - 0.03, -0.012);
      const s = i ? -1 : 1;
      m.no("f" + n, [0, 0, 0], () => {
        placa(L / 2 - 0.02, L / 2, 0.03, h - 0.05, 0.012 * 1);
        pux(L - 0.07, 0.012);
        for (const x of [L / 2 + 0.05, L - 0.07]) m.em(x, h, 0, () => {
          m.em(0, 0, 4e-3, () => m.cilindro(M, 0.026, 0.014, { seg: 40, gi: false }), [H2, 0, 0]);
          m.caixa(M, [0.016, 0.07, 5e-3], [0, -0.04, 0.018], { r: 15e-4, gi: false });
        });
      });
      A.push({ no: "f" + n, e: i ? "pz" : "px", max: -(L / 2 - 0.06), at: i * 0.2 });
      void s;
    }));
    else if (tipo === "pivo") {
      lados[1][1](() => {
        base(Z);
        placa(0.016, Z - 0.02, 0.028, h, 0);
      });
      lados[0][1](() => {
        m.caixa("base", [X2, 0.014, 0.05], [X2 / 2, 7e-3, 0], { r: 3e-3, s: 3 });
        m.caixa(M, [0.016, h - 0.02, 0.028], [8e-3, h / 2 + 0.01, 0], { r: 15e-4, L: 0.3 });
        m.caixa(M, [X2, 0.014, 0.02], [X2 / 2, h + 4e-3, 0], { r: 15e-4, gi: false });
        placa(0.016, 0.17, 0.02, h, 0);
        m.no("p", [0.19, 0, 0], () => {
          placa(4e-3, X2 - 0.2, 0.022, h - 0.012, 0);
          for (const y of [0.28, h - 0.28]) m.caixa(M, [0.06, 0.054, 0.024], [0.014, y, 0], { r: 3e-3, s: 3, gi: false });
          pux(X2 - 0.26, 0);
        });
      });
      A.push({ no: "p", e: "y", max: -1.45 });
    } else if (tipo === "walkin") {
      lados[0][1](() => {
        m.caixa(M, [X2, 0.012, 0.026], [X2 / 2, 6e-3, 0], { r: 15e-4, gi: false });
        m.caixa(M, [0.014, h, 0.026], [7e-3, h / 2, 0], { r: 15e-4, L: 0.3 });
        placa(0.012, X2 - 0.012, 0.01, h, 0);
      });
      m.em(X2 - 0.03, h - 0.02, 0, () => {
        cilZ(m, M, 85e-4, Z, [0, 0, 0]);
        cilZ(m, M, 0.02, 6e-3, [0, 0, 0]);
        m.caixa(M, [0.034, 0.04, 0.036], [0, -4e-3, Z], { r: 3e-3, gi: false });
      });
    } else {
      const R = 0.52, x1 = X2 - R, z1 = Z - R, arco = (a, r) => [x1 + Math.cos(a) * r, z1 + Math.sin(a) * r];
      const cam = [];
      cam.push([0, Z]);
      for (let i = 0; i <= 28; i++) cam.push(arco(H2 - i / 28 * H2, R));
      cam.push([X2, 0]);
      for (const [y, hh, ww, mt2] of [[0, 0.014, 0.05, "base"], [0.014, 0.014, 0.03, M], [h - 0.016, 0.032, 0.034, M]]) {
        const q = ww / 2;
        m.perfil(mt2, [[-q, 0], [q, 0], [q, hh], [-q, hh], [-q, 0]], cam.slice().reverse(), y, { L: 0.12 });
      }
      const curva = (a0, a1, r, n, mt2 = "vb") => m.superficie(mt2, (u, v) => {
        const p2 = arco(a0 + (a1 - a0) * u, r);
        return [p2[0], 0.028 + v * (h - 0.045), p2[1]];
      }, { nu: 40, nv: 1, gi: false });
      m.face("vb", [0, 0.028, Z], [x1, 0, 0], [0, h - 0.045, 0], { gi: false, nu: 1, nv: 1 });
      m.face("vb", [X2, 0.028, z1], [0, 0, -z1], [0, h - 0.045, 0], { gi: false, nu: 1, nv: 1 });
      curva(H2, PI2 * 0.36, R - 6e-3);
      curva(PI2 * 0.14, 0, R - 6e-3);
      m.no("arco", [x1, 0, z1], () => m.em(-x1, 0, -z1, () => {
        curva(PI2 * 0.37, PI2 * 0.13, R + 0.01);
        for (const a of [PI2 * 0.37, PI2 * 0.13]) {
          const p3 = arco(a, R + 0.01);
          m.caixa("vborda", [4e-3, h - 0.045, 6e-3], [p3[0], h / 2 + 5e-3, p3[1]], { r: 0, s: 0, gi: false });
        }
        const p2 = arco(PI2 * 0.33, R + 0.034);
        m.em(p2[0], 0.82, p2[1], () => m.cilindro(M, 65e-4, 0.42, { seg: 24, gi: false }));
      }));
      A.push({ no: "arco", e: "y", max: -0.66 });
      for (const [x, z] of [[7e-3, Z], [X2, 7e-3]]) m.caixa(M, [0.016, h, 0.028], [x, h / 2, z], { r: 15e-4, L: 0.3 });
    }
  });
  const p = mk(m, { mtl: metal(mtl), base: { cor: "#d8d5cf", rug: 0.35, det: "polido", f0: 0.05 }, vb: VID[vidro], vborda: { cor: vidro === "fume" ? "#0c0e0f" : "#2f5a50", rug: 0.1, f0: 0.05 } });
  return A.length ? abreFecha(p, A, { w0: 4.4 }) : p;
}
function duchaNova({ tipo = "quadrada", mtl = "#1a1b1c" } = {}) {
  const m = new Molde("duc");
  m.L = 0.07;
  const M = "mtl";
  const chuva = (w, y, z, q = 80, fim = -2.05) => fios(m, "ag", (i, r) => {
    const x = (r() - 0.5) * w, zz = (r() - 0.5) * w;
    return [x, z + zz, y, fim, x * 0.25, zz * 0.25];
  }, { q, larg: 7e-4 });
  if (tipo === "eletronica") {
    m.em(0, 0, 0, () => m.cilindro(M, 0.03, 6e-3, { seg: 44, gi: false }), [H2, 0, 0]);
    m.em(0, 0, 0, () => m.caixa(M, [0.04, 0.022, 0.17], [0, 0, 0.085], { r: 7e-3, s: 5, L: 0.08 }));
    m.caixa(M, [0.215, 0.04, 0.215], [0, 2e-3, 0.262], { r: 0.018, s: 7, L: 0.08 });
    m.caixa("bra", [0.19, 4e-3, 0.19], [0, -0.019, 0.262], { r: 2e-3, gi: false });
    for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) m.em(i * 0.0165, -0.0225, 0.262 + j * 0.0165, () => m.cilindro("bic", 2e-3, 2e-3, { seg: 8, gi: false, b: 3e-4 }));
    m.caixa("vis", [0.104, 0.019, 5e-3], [0, 2e-3, 0.3682], { r: 8e-4, s: 2, gi: false });
    escreve(m, "print_c", "LORENZETTI", 52e-4, [-0.027, 2e-3, 0.3708], { alto: 2e-4 });
    for (let i = 0; i < 2; i++) for (let d = 0; d < 10; d++) if (i || d > 1 && d < 5) m.no("v" + i + d, [0, 0, 0], () => escreve(m, "num", String(d), 0.0135, [0.011 + i * 92e-4, -22e-4, 0.3708]));
    m.no("vg", [0, 0, 0], () => escreve(m, "num", "°C", 95e-4, [0.0355, -8e-4, 0.3708]));
    chuva(0.17, -0.024, 0.262);
  } else if (tipo === "coluna") {
    for (const y of [-0.92, -0.05]) m.em(0, y, 0, () => m.cilindro(M, 0.022, 0.045, { seg: 36, gi: false }), [H2, 0, 0]);
    m.em(0, -1.02, 0.045, () => m.cilindro(M, 0.0115, 1.16, { seg: 32, gi: false }));
    m.tubo(M, [[0, 0.13, 0.045], [0, 0.165, 0.055], [0, 0.18, 0.09], [0, 0.18, 0.3]], 0.0115, { n: 40, lados: 24 });
    m.em(0, 0.18, 0.31, () => {
      m.cilindro(M, 0.012, 0.036, { y: -0.034, seg: 28, gi: false });
      m.revolve(M, [[0, -0.044], [0.108, -0.044], [0.112, -0.041], [0.112, -0.037], [0.108, -0.034], [0.03, -0.031], [0, -0.03]], { seg: 88, gs: 20 });
      for (let k = 1; k < 9; k++) for (let i = 0; i < k * 7; i++) {
        const a = i / (k * 7) * 2 * PI2;
        m.em(Math.cos(a) * k * 0.0122, -0.0445, Math.sin(a) * k * 0.0122, () => m.cilindro("bic", 17e-4, 16e-4, { seg: 7, gi: false, b: 2e-4, y: -12e-4 }));
      }
    });
    m.em(0, -0.95, 0.045, () => {
      m.em(-0.13, 0, 0, () => cilX(m, M, 0.024, 0.26, [0, 0, 0], { seg: 40 }));
      for (const s of [-1, 1]) m.em(s * 0.13, 0, 0, () => cilX(m, M, 0.027, 0.034, [s > 0 ? 0 : -0.034, 0, 0], { seg: 40 }));
    });
    m.em(0, -0.36, 0.075, () => {
      m.caixa(M, [0.03, 0.034, 0.05], [0, 0, -0.012], { r: 5e-3, s: 4, gi: false });
      m.em(0, 0.02, 0.022, () => {
        m.cilindro(M, 0.01, 0.19, { y: -0.15, seg: 26, gi: false });
        m.em(0, 0.06, 0.012, () => m.cilindro(M, 0.045, 0.016, { seg: 60, gi: false }), [H2 + 0.1, 0, 0]);
      }, [0.3, 0, 0]);
    });
    m.tubo("fle", [[0, -0.49, 0.06], [0.03, -0.7, 0.1], [0.1, -1.12, 0.12], [0.09, -1.28, 0.1], [0.03, -1.2, 0.07], [0, -0.99, 0.05]], 62e-4, { n: 110, lados: 12 });
    chuva(0.19, 0.135, 0.31, 90);
  } else {
    m.em(0, 0, 0, () => m.caixa(M, [0.058, 0.058, 8e-3], [0, 0, 4e-3], { r: 2e-3, gi: false }));
    m.caixa(M, [0.024, 0.016, 0.33], [0, 0, 0.17], { r: 18e-4, gi: false });
    m.caixa(M, [0.022, 0.03, 0.022], [0, -0.018, 0.322], { r: 2e-3, gi: false });
    m.caixa(M, [0.25, 9e-3, 0.25], [0, -0.034, 0.322], { r: 2e-3, s: 3, L: 0.08 });
    for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) m.em(i * 0.0175, -0.04, 0.322 + j * 0.0175, () => m.cilindro("bic", 18e-4, 2e-3, { seg: 7, gi: false, b: 2e-4 }));
    chuva(0.215, -0.041, 0.322, 90);
  }
  return comTemp(comAgua(mk(m, { mtl: metal(mtl), bra: pl("#e9e8e4", 0.35), bic: pl("#6f7376", 0.6), vis: { cor: "#08090a", rug: 0.06, f0: 0.05 }, num: { cor: "#cfe6ff", emi: "#bfe0ff", emiI: 2, rug: 0.5 }, fle: { cor: "#a9abad", rug: 0.28, met: 1, det: "escovado" } })), { visor: tipo === "eletronica" ? "v" : null });
}
function espelhoRet({ w = 0.6, h = 0.8, led = true, mtl, orla = 0 } = {}) {
  const m = new Molde("espr"), r = 0.012;
  m.caixa("cxi", [w - 0.1, h - 0.1, 0.022], [0, 0, 0.011], { r: 2e-3, gi: false });
  m.em(0, 0, 0, () => m.extrude("espelho", retangulo(w, h, r), 5e-3, { b: 6e-4, s: 1, z: 0.024, L: 0.2 }));
  if (mtl) {
    const f = retangulo(w + 0.016, h + 0.016, r + 6e-3);
    furo(f, 0, 0, w - 2e-3, h - 2e-3, r);
    m.extrude("mtl", f, 0.03, { b: 15e-4, L: 0.2 });
  }
  if (led) {
    const q = 0.03;
    for (const [p, u, n] of [[[-w / 2 + q, h / 2 - q, 0.018], [w - 2 * q, 0, 0], [0, 0.9, -0.4]], [[-w / 2 + q, -h / 2 + q, 0.018], [w - 2 * q, 0, 0], [0, -0.9, -0.4]], [[-w / 2 + q, -h / 2 + q, 0.018], [0, h - 2 * q, 0], [-0.9, 0, -0.4]], [[w / 2 - q, -h / 2 + q, 0.018], [0, h - 2 * q, 0], [0.9, 0, -0.4]]]) m.luz({ tipo: 3, g: 4, p, u, n, a: 0.8, c: [1.9, 1.9, 1.9], area: Math.hypot(...u), r: 5e-3, b: 0.012 });
    for (const s of [-1, 1]) m.caixa("led_b", [0.012, h - 0.16, 8e-4], [s * (w / 2 - 0.045), 0, 0.0296], { r: 0, s: 0, gi: false });
    m.luz({ tipo: 3, g: 4, p: [-w / 2 + 0.045, -h / 2 + 0.08, 0.034], u: [0, h - 0.16, 0], n: [0, 0, 1], a: 1, c: [1.7, 1.7, 1.7], area: h - 0.16, r: 5e-3, b: 0.012 });
    m.luz({ tipo: 3, g: 4, p: [w / 2 - 0.045, -h / 2 + 0.08, 0.034], u: [0, h - 0.16, 0], n: [0, 0, 1], a: 1, c: [1.7, 1.7, 1.7], area: h - 0.16, r: 5e-3, b: 0.012 });
    m.caixa("tq", [0.012, 0.012, 8e-4], [0, -h / 2 + 0.035, 0.0294], { r: 0, s: 0, gi: false });
  }
  void orla;
  return mk(m, { mtl: metal(mtl), tq: { cor: "#bfe0ff", emi: "#9fd0ff", emiI: 1.5 } });
}
function armarioEspelho({ l = 0.7, h = 0.72, d = 0.13, n = 2, cor = "#eceae5" } = {}) {
  const m = new Molde("arme"), A = [];
  m.L = 0.13;
  for (const s of [-1, 1]) m.caixa("fr", [E2, h, d - 0.02], [s * (l / 2 - E2 / 2), 0, (d - 0.02) / 2], { r: 8e-4 });
  for (const s of [-1, 1]) m.caixa("fr", [l - 2 * E2, E2, d - 0.02], [0, s * (h / 2 - E2 / 2), (d - 0.02) / 2], { r: 8e-4 });
  m.caixa("cxi", [l - 2 * E2, h - 2 * E2, 6e-3], [0, 0, 4e-3], { r: 0, s: 0 });
  const Y = [-h / 2 + E2, ...[0.3, 0.55, 0.775].map((k) => -h / 2 + h * k)];
  for (const y of Y.slice(1)) {
    m.caixa("vz", [l - 2 * E2 - 2e-3, 6e-3, d - 0.045], [0, y, (d - 0.03) / 2], { r: 0, s: 0, gi: false });
    m.caixa("acin", [l - 2 * E2 - 2e-3, 62e-4, 12e-4], [0, y, d - 0.0365], { r: 0, s: 0, gi: false });
  }
  Y.forEach((y, i) => prateleira(m, -l / 2 + E2 + 6e-3, l / 2 - E2 - 6e-3, y + (i ? 32e-4 : 4e-4), 0.052, PRATELEIRAS[i], i + 1));
  const w = l / n;
  for (let i = 0; i < n; i++) {
    const s = i < n / 2 ? -1 : 1, xh = s < 0 ? -l / 2 + w * i : -l / 2 + w * (i + 1);
    m.no("p" + i, [xh, 0, d - 0.019], () => {
      m.caixa("fr", [w - 3e-3, h, 0.014], [-s * w / 2, 0, 7e-3], { r: 1e-3, gi: false });
      m.face("espelho", [-s * w / 2 - w / 2 + 25e-4, -h / 2 + 1e-3, 0.0145], [w - 5e-3, 0, 0], [0, h - 2e-3, 0], { gi: false, nu: 2, nv: 3 });
    });
    A.push({ no: "p" + i, e: "y", max: s * 1.65 * (s < 0 ? 1 : 1), at: i * 0.12 });
  }
  for (const s of [-1, 1]) m.luz({ tipo: 3, g: 4, p: [-l / 2 + 0.02, s * (h / 2 + 6e-3), d * 0.5], u: [l - 0.04, 0, 0], n: [0, s * 0.75, 0.66], a: 0.8, c: [2.6, 2.6, 2.6], area: l - 0.04, r: 5e-3, b: 0.012 });
  for (const s of [-1, 1]) m.face("led_b", s > 0 ? [-l / 2 + 0.02, h / 2 + 6e-4, d * 0.5 + 6e-3] : [-l / 2 + 0.02, -h / 2 - 6e-4, d * 0.5 - 6e-3], [l - 0.04, 0, 0], [0, 0, -s * 0.012], { gi: false, nu: 1, nv: 1 });
  return abreFecha(mk(m, { ...HM, fr: frente(cor), mtl: metal("cromo") }), A.map((a) => ({ ...a, max: -Math.sign(a.max) * -1 * Math.abs(a.max) })), { w0: 5 });
}
function armarioAlto({ l = 0.24, d = 0.28, h = 1.75, cor = "#eceae5", abertos = 1, mtl } = {}) {
  const m = new Molde("alto"), A = [], y0 = 0.1;
  m.L = 0.15;
  const zf = d / 2 - 0.02, zt = -d / 2 + 2e-3;
  for (const s of [-1, 1]) m.caixa("fr", [E2, h, zf - zt], [s * (l / 2 - E2 / 2), y0 + h / 2, (zf + zt) / 2], { r: 8e-4, veio: "y" });
  for (const y of [y0 + E2 / 2, y0 + h - E2 / 2]) m.caixa("fr", [l - 2 * E2, E2, zf - zt], [0, y, (zf + zt) / 2], { r: 6e-4, s: 1 });
  m.caixa("cxi", [l - 2 * E2, h - 2 * E2, 6e-3], [0, y0 + h / 2, zt + 4e-3], { r: 0, s: 0 });
  const na = 6, ya = y0 + h * 0.42, yb = y0 + h * 0.62;
  for (let i = 1; i < na; i++) {
    const y = y0 + h * i / na;
    if (y > ya + 0.01 && y < yb - 0.01) continue;
    m.caixa("cxi", [l - 2 * E2 - 2e-3, E2, zf - zt - 0.03], [0, y, (zf + zt) / 2 - 0.01], { r: 0, s: 0 });
  }
  for (const y of [ya, yb]) m.caixa("fr2", [l - 2 * E2, E2, zf - zt], [0, y, (zf + zt) / 2], { r: 6e-4, s: 1, veio: "x" });
  toalhas(m, 0, ya + E2 / 2, 0, 3, [l - 0.07, 0.045, d - 0.09]);
  frasco(m, 0, yb + E2 / 2, 0.02, "bco", 0.09, 0.024);
  toalhas(m, 0, y0 + E2, 0, 2, [l - 0.07, 0.05, d - 0.09]);
  perfilLed(m, -l / 2 + 0.03, l / 2 - 0.03, yb - E2 / 2 - 1e-3, 0.04, { lm: 120 });
  for (const [i, a, b] of [[0, y0 + 2e-3, ya - 2e-3], [1, yb + 2e-3, y0 + h - 2e-3]]) m.no("p" + i, [-l / 2 + 1e-3, 0, zf], () => {
    m.caixa("fr", [l - 4e-3, b - a, E2], [l / 2 - 1e-3, (a + b) / 2, 0.01], { r: 12e-4, s: 2, veio: "y", L: 0.15 });
    m.caixa("mtl", [8e-3, 0.16, 0.016], [l - 0.03, i ? a + 0.13 : b - 0.13, 0.026], { r: 2e-3, s: 3, gi: false });
  });
  A.push({ no: "p0", e: "y", max: -1.6 }, { no: "p1", e: "y", max: -1.6, at: 0.2 });
  void abertos;
  return abreFecha(mk(m, { fr: frente(cor), fr2: F.nogueira(null, { veio: "y" }), mtl: metal(mtl || "#1a1b1c"), bco: pl("#f0eeea", 0.35) }), A, { w0: 5 });
}
function prateleiras({ l = 0.52, d = 0.14, n = 2, vao = 0.27, mad = "nogueira", mtl } = {}) {
  const m = new Molde("prb");
  for (let i = 0; i < n; i++) {
    const y = (i - (n - 1) / 2) * vao;
    m.caixa("md", [l, 0.024, d], [0, y, d / 2], { r: 2e-3, s: 3, veio: "x", L: 0.13 });
    for (const s of [-1, 1]) m.caixa("mtl", [6e-3, 0.034, d - 0.01], [s * (l / 2 - 0.05), y - 0.018, d / 2], { r: 1e-3, gi: false });
    const t = y + 0.0122;
    if (i === 0) {
      toalhas(m, -l * 0.24, t, d / 2, 3, [0.2, 0.04, d - 0.02]);
      frasco(m, l * 0.1, t, d / 2, "amb", 0.12, 0.027);
      frasco(m, l * 0.24, t, d / 2, "amb", 0.12, 0.027);
    } else {
      rolinhos(m, -l * 0.32, t, d / 2, 3, 0.028, d - 0.02);
      m.em(l * 0.12, t, d / 2, () => m.revolve("bco", [[0, 0], [0.033, 0], [0.036, 4e-3], [0.036, 0.07], [0.033, 0.072], [0.031, 0.058], [0, 0.057]], { seg: 44, gi: false }));
      m.em(l * 0.32, t, d / 2, () => {
        m.revolve("bar", [[0, 0], [0.026, 0], [0.036, 0.05], [0.034, 0.052], [0.03, 0.046], [0, 0.045]], { seg: 44, gi: false });
        const r = alea(4);
        for (let k = 0; k < 26; k++) {
          const a = k * 2.4, q = 0.012 + r() * 0.03, hh = 0.05 + r() * 0.05;
          m.superficie("fol", (u, v) => {
            const w = (u - 0.5) * 0.014 * Math.sin(v * PI2) ** 0.7, L = q * v;
            return [Math.cos(a) * L - Math.sin(a) * w, 0.045 + hh * Math.sin(v * 1.9), -Math.sin(a) * L - Math.cos(a) * w];
          }, { nu: 4, nv: 9, gi: false, dupla: true });
        }
      });
    }
  }
  return mk(m, { md: mad === "carvalho" ? F.carvalho(null, { veio: "x" }) : mad === "branco" ? frente("branco") : F.nogueira(null, { veio: "x" }), mtl: metal(mtl || "#1a1b1c"), amb: { cor: "#5b2e12", rug: 0.12, f0: 0.05 }, bco: pl("#ece7dd", 0.45), bar: { cor: "#d9d3c7", rug: 0.7, det: "cimento" }, fol: { cor: "#4c7a35", rug: 0.55, dupla: 1 } });
}
function nichoLed({ l = 0.6, h = 0.3, pedra = "quartzo" } = {}) {
  const m = new Molde("nic"), d = 0.09, b = 0.016;
  for (const s of [-1, 1]) {
    m.caixa("pedra", [l, b, d], [0, s * (h / 2 - b / 2), d / 2], { r: 1e-3 });
    m.caixa("pedra", [b, h - 2 * b, d], [s * (l / 2 - b / 2), 0, d / 2], { r: 1e-3 });
  }
  m.caixa("pedra", [l - 2 * b, h - 2 * b, 6e-3], [0, 0, 3e-3], { r: 0, s: 0 });
  perfilLed(m, -l / 2 + 0.03, l / 2 - 0.03, h / 2 - b - 1e-3, 0.025, { lm: 260 });
  const y = -h / 2 + b;
  prateleira(m, -l * 0.46, l * 0.02, y, 0.048, SHAMPOOS.slice(2), 2);
  m.caixa("sab", [0.075, 0.026, 0.05], [l * 0.12, y + 0.022, 0.045], { r: 0.01, s: 5, gi: false });
  m.caixa("mad", [0.1, 0.01, 0.066], [l * 0.12, y + 5e-3, 0.045], { r: 2e-3, gi: false });
  m.em(l * 0.33, y + 0.05, 0.045, () => m.superficie("buc", (u, v) => {
    const a = u * 2 * PI2, f = (v - 0.5) * PI2, r = 0.046 * (1 + 0.05 * Math.sin(a * 17 + v * 9) + 0.04 * Math.sin(f * 21));
    return [Math.cos(a) * Math.cos(f) * r, Math.sin(f) * r, -Math.sin(a) * Math.cos(f) * r];
  }, { nu: 90, nv: 44, gi: false, ciclo: true }));
  return mk(m, { ...HM, pedra: (PEDRAS[pedra] || PEDRAS.quartzo).m, mtl: metal("preto"), sab: { cor: "#e9dfc8", rug: 0.4, det: "polido" }, mad: MAT.carvalho, buc: { cor: "#d9c9a4", rug: 1, det: "laco", detA: 0.8, pelo: 0.5 } });
}
function toalheiro({ l = 0.5, mtl, cor = "#e6e1d8", barra = true } = {}) {
  const m = new Molde("toal");
  for (const s of [-1, 1]) {
    m.em(s * (l / 2 - 0.012), 0, 0, () => {
      m.cilindro("mtl", 0.021, 6e-3, { seg: 36, gi: false });
      m.cilindro("mtl", 85e-4, 0.064, { seg: 24, gi: false });
    }, [H2, 0, 0]);
  }
  cilX(m, "mtl", 85e-4, l, [-l / 2, 0, 0.062], { seg: 28 });
  if (barra) {
    const w = l * 0.72, q = (z, h, o) => m.superficie("tl", (u, v) => {
      const x = (u - 0.5) * w, o2 = 22e-4 * Math.sin(u * 26 + o) + 15e-4 * Math.sin(u * 47 + v * 5);
      return [x, -4e-3 - h * v, z + o2 * (0.3 + v)];
    }, { nu: 90, nv: 36, gu: 6, gv: 6, dupla: true, inv: z > 0.06, esc: [w, h] });
    m.superficie("tl", (u, v) => {
      const a = v * PI2;
      return [(u - 0.5) * w, 0.0115 * Math.sin(a) - 2e-3, 0.062 + 0.0125 * Math.cos(a)];
    }, { nu: 60, nv: 14, gi: false, dupla: true });
    q(0.0745, 0.46, 0);
    q(0.0495, 0.4, 2);
    for (const y of [-0.36, -0.375]) m.superficie("tl2", (u, v) => [(u - 0.5) * w, y - 8e-3 * v, 0.075 + 22e-4 * Math.sin(u * 26) * (0.3 - y / 0.46) + 15e-4 * Math.sin(u * 47 - y * 11)], { nu: 90, nv: 2, gi: false, dupla: true });
  }
  return mk(m, { mtl: metal(mtl), tl: { cor, rug: 1, det: "linho", detA: 1.1, pelo: 0.65, dupla: 1 }, tl2: { cor: "#b9b09f", rug: 0.9, det: "linho", dupla: 1 } });
}
function toalheiroTermico({ h = 0.78, l = 0.45, mtl = "#1a1b1c" } = {}) {
  const m = new Molde("term");
  for (const s of [-1, 1]) m.em(s * (l / 2 - 0.011), -h / 2, 0.06, () => m.cilindro("mtl", 0.011, h, { seg: 28 }));
  const n = 9;
  for (let i = 0; i < n; i++) cilX(m, "mtl", 8e-3, l - 0.022, [-l / 2 + 0.011, -h / 2 + 0.05 + i * (h - 0.1) / (n - 1), 0.06], { seg: 22 });
  for (const s of [-1, 1]) for (const y of [-1, 1]) m.em(s * (l / 2 - 0.011), y * (h / 2 - 0.08), 0, () => m.cilindro("mtl", 9e-3, 0.055, { seg: 20, gi: false }), [H2, 0, 0]);
  m.caixa("mtl", [0.03, 0.06, 0.024], [l / 2 - 0.011, -h / 2 - 0.02, 0.06], { r: 4e-3, gi: false });
  m.caixa("luzt", [6e-3, 6e-3, 1e-3], [l / 2 - 0.011, -h / 2 - 5e-3, 0.0724], { r: 0, s: 0, gi: false });
  m.superficie("tl", (u, v) => [(u - 0.5) * 0.36, h / 2 - 0.05 - v * 0.42, 0.0712 + 2e-3 * Math.sin(u * 24) * v], { nu: 80, nv: 30, gu: 6, gv: 5, dupla: true, inv: true, esc: [0.36, 0.42] });
  m.superficie("tl", (u, v) => {
    const a = v * PI2;
    return [(u - 0.5) * 0.36, h / 2 - 0.05 + 0.01 * Math.sin(a), 0.06 + 0.0112 * Math.cos(a)];
  }, { nu: 50, nv: 12, gi: false, dupla: true });
  return mk(m, { mtl: metal(mtl), luzt: { cor: "#ff8040", emi: "#ff6a20", emiI: 2 }, tl: { cor: "#e6e1d8", rug: 1, det: "linho", detA: 1.1, pelo: 0.65, dupla: 1 } });
}
function papeleiraNova({ mtl } = {}) {
  const m = new Molde("papn");
  m.caixa("mtl", [0.17, 6e-3, 0.09], [0, 0.075, 0.045], { r: 15e-4, gi: false });
  m.caixa("mtl", [0.17, 0.034, 5e-3], [0, 0.06, 3e-3], { r: 1e-3, gi: false });
  m.tubo("mtl", [[-0.075, 0.072, 0.055], [-0.075, 0.01, 0.055], [-0.06, 0, 0.055], [0.075, 0, 0.055]], 48e-4, { n: 40, lados: 16 });
  m.em(-0.052, 0, 0.055, () => m.em(0, 0, 0, () => {
    m.revolve("pp", [[0.0205, 0], [0.05, 0], [0.052, 2e-3], [0.052, 0.098], [0.05, 0.1], [0.0205, 0.1]], { seg: 64, gs: 12, L: 0.05 });
    m.revolve("pe", [[0.0205, 0.1], [0.0195, 0.05], [0.0205, 0]], { seg: 36, gi: false, inv: true });
  }, [0, 0, -H2]));
  m.superficie("pp", (u, v) => [-0.052 + u * 0.1, -2e-3 - v * 0.085, 0.1068 + 4e-3 * Math.sin(v * 2)], { nu: 4, nv: 14, gi: false, dupla: true });
  return mk(m, { mtl: metal(mtl), pp: { cor: "#f1efeb", rug: 0.95, det: "linho", detA: 0.35, dupla: 1 }, pe: { cor: "#a98a63", rug: 0.9, dupla: 1 } });
}
function ganchos({ mtl, n = 2 } = {}) {
  const m = new Molde("gan");
  for (let i = 0; i < n; i++) m.em((i - (n - 1) / 2) * 0.09, 0, 0, () => {
    m.em(0, 0, 0, () => {
      m.cilindro("mtl", 0.018, 6e-3, { seg: 36, gi: false });
      m.cilindro("mtl", 8e-3, 0.042, { seg: 24, gi: false });
      m.em(0, 0.04, 0, () => m.cilindro("mtl", 0.013, 0.01, { seg: 32, gi: false }));
    }, [H2, 0, 0]);
  });
  return mk(m, { mtl: metal(mtl) });
}
function lixeiraPedal({ cor = "#1a1b1c", h = 0.265 } = {}) {
  const m = new Molde("lixp");
  m.L = 0.07;
  const r = 0.085;
  m.cilindro("pr", r + 2e-3, 0.014, { seg: 64 });
  m.revolve("mtl", [[r, 0.014], [r, h - 0.012]], { seg: 80, gs: 16 });
  m.revolve("pr", [[r, h - 0.012], [r + 2e-3, h - 0.011], [r + 2e-3, h - 4e-3], [r - 2e-3, h - 3e-3]], { seg: 80, gi: false });
  m.revolve("pr", [[r - 4e-3, h - 4e-3], [r - 6e-3, 0.03], [0, 0.03]], { seg: 50, gi: false, inv: false });
  m.no("tampa", [0, h - 2e-3, -r], () => m.em(0, -h + 2e-3, r, () => {
    m.revolve("mtl", [[r + 1e-3, h - 2e-3], [r + 15e-4, h + 4e-3], [r - 0.012, h + 0.018], [r * 0.5, h + 0.026], [0, h + 0.028]], { seg: 80, gs: 14 });
  }));
  m.caixa("pr", [0.04, 0.01, 0.036], [0, 0.014, r + 0.012], { r: 3e-3, gi: false });
  return abreFecha(mk(m, { mtl: cor === "#d2d4d6" ? { cor: "#bfc1c3", rug: 0.34, met: 1, det: "escovado", detA: 0.5 } : metal(cor), pr: pl("#17181a", 0.5) }), [{ no: "tampa", e: "x", max: -1.25 }], { w0: 6 });
}
function cestoRoupa({ cor = "#c9b28c" } = {}) {
  const m = new Molde("cest");
  const w = 0.3, h = 0.48;
  casco(m, "pal", [[0, w - 0.03, 0.115, 0.115, 5, 0], [6e-3, w - 0.02, 0.12, 0.12, 5, 0], [h - 0.03, w, 0.13, 0.13, 5, 0], [h - 0.02, w + 6e-3, 0.133, 0.133, 5, 0], [h, w + 6e-3, 0.133, 0.133, 5, 0], [h, w - 0.012, 0.124, 0.124, 5, 0]], { nu: 160, k: 10, esc: [1.1, 0.5] });
  casco(m, "pano", [[h - 0.012, w - 0.012, 0.124, 0.124, 5, 0], [h + 0.012, w - 0.05, 0.105, 0.105, 4, 0], [h + 0.03, w - 0.13, 0.06, 0.06, 3, 0], [h + 0.036, 0.02, 0.01, 0.01, 2, 0]], { nu: 80, k: 5 });
  for (const s of [-1, 1]) m.tubo("cou", [[s * (w / 2 + 2e-3), h - 0.12, -0.035], [s * (w / 2 + 0.02), h - 0.075, -0.03], [s * (w / 2 + 0.02), h - 0.075, 0.03], [s * (w / 2 + 2e-3), h - 0.12, 0.035]], 55e-4, { n: 30, lados: 12 });
  return mk(m, { pal: { cor, rug: 0.95, det: "laco", detE: 0.02, detA: 1.1 }, pano: { cor: "#e7e2d8", rug: 1, det: "linho", detA: 0.8, pelo: 0.4 }, cou: MAT.couro_caramelo });
}
function kitPia({ mtl, cor = "#5b2e12" } = {}) {
  const m = new Molde("kit");
  m.caixa("band", [0.21, 0.01, 0.085], [0, 5e-3, 0], { r: 4e-3, s: 4, L: 0.06 });
  frasco(m, -0.066, 0.01, 0, "fr1", 0.115, 0.027);
  rotula(m, "print_b", "GRANADO", 56e-4, [0.027], 0.072, { cx: -0.066 });
  rotula(m, "print_b", "sabonete", 4e-3, [0.027], 0.06, { cx: -0.066 });
  m.em(-0, 0.01, 0, () => {
    m.revolve("cop", [[0, 0], [0.028, 0], [0.03, 3e-3], [0.03, 0.086], [0.0275, 0.088], [0.027, 6e-3], [0, 6e-3]], { seg: 48, gi: false });
    for (const [a, c] of [[0.16, "esc1"], [-0.2, "esc2"]]) m.em(a * 0.05, 0.012, a * 0.03, () => {
      m.tubo(c, [[0, 0, 0], [1e-3, 0.09, 0], [0, 0.165, 0]], 34e-4, { n: 16, lados: 12 });
      m.caixa("bco", [95e-4, 0.022, 0.01], [0, 0.158, 8e-3], { r: 2e-3, gi: false });
    }, [a * 0.6, 0, -a]);
  });
  m.em(0.066, 0.01, 0, () => {
    m.revolve("bar", [[0, 0], [0.024, 0], [0.03, 0.04], [0.028, 0.042], [0.025, 0.038], [0, 0.037]], { seg: 44, gi: false });
    for (let k = 0; k < 14; k++) {
      const a = k * 2.4, q = 0.01 + 16e-4 * k;
      m.superficie("fol", (u, v) => {
        const w = (u - 0.5) * 0.012 * Math.sin(v * PI2) ** 0.6, L = q * v * 1.7;
        return [Math.cos(a) * L - Math.sin(a) * w, 0.036 + (0.055 - 2e-3 * k) * Math.sin(v * 1.7), -Math.sin(a) * L - Math.cos(a) * w];
      }, { nu: 4, nv: 10, gi: false, dupla: true });
    }
  });
  return mk(m, { band: MAT.nogueira, fr1: { cor, rug: 0.12, f0: 0.05 }, mtl: metal(mtl || "#1a1b1c"), cop: pl("#ddd6c9", 0.5), esc1: MAT.carvalho, esc2: pl("#2a2b2d", 0.4), bco: pl("#f3f2ef", 0.6), bar: { cor: "#cfc8bb", rug: 0.7, det: "cimento" }, fol: { cor: "#557f45", rug: 0.5, dupla: 1 } });
}
function banquinho() {
  const m = new Molde("banq");
  m.caixa("md", [0.34, 0.03, 0.26], [0, 0.405, 0], { r: 6e-3, s: 4, veio: "x" });
  for (const s of [-1, 1]) m.caixa("md", [0.026, 0.392, 0.24], [s * 0.145, 0.196, 0], { r: 4e-3, s: 3, veio: "y" });
  m.caixa("md", [0.264, 0.026, 0.05], [0, 0.16, 0], { r: 3e-3, veio: "x" });
  toalhas(m, 0, 0.42, 0, 2, [0.24, 0.042, 0.18]);
  return mk(m, { md: F.carvalho(null, { veio: "x" }) });
}
function tapeteBanho({ w = 0.6, d = 0.42, cor = "#8f8a80", tipo = "felpa" } = {}) {
  const m = new Molde("tapb");
  if (tipo === "madeira") {
    const n = 9, p = d / n;
    for (let i = 0; i < n; i++) m.caixa("md", [w, 0.016, p - 0.012], [0, 0.018, -d / 2 + p * (i + 0.5)], { r: 3e-3, s: 3, L: 0.12, veio: "x" });
    for (const s of [-1, 0, 1]) m.caixa("md", [0.03, 0.01, d - 0.03], [s * w * 0.36, 5e-3, 0], { r: 2e-3, veio: "z" });
  } else {
    m.em(0, 15e-4, 0, () => m.extrude("fel", retangulo(w, d, 0.02), 0.015, { b: 6e-3, s: 5, L: 0.12 }), [-H2, 0, 0]);
    for (let i = 0; i < Math.round(d / 0.028) - 1; i++) m.caixa("fel", [w - 0.05, 45e-4, 0.016], [0, 0.0165, -d / 2 + 0.03 + i * 0.028], { r: 2e-3, s: 4, gi: false });
  }
  return mk(m, { md: F.nogueira(null, { veio: "x" }), fel: { cor, rug: 1, det: "linho", detE: 6e-3, detA: 1.2, pelo: 0.6 } });
}
function duchinha({ mtl } = {}) {
  const m = new Molde("dchn");
  m.em(0, 0.1, 0, () => {
    m.cilindro("mtl", 0.022, 6e-3, { seg: 36, gi: false });
    m.cilindro("mtl", 0.011, 0.036, { seg: 26, gi: false });
  }, [H2, 0, 0]);
  m.em(0, 0.095, 0.042, () => {
    m.cilindro("mtl", 0.0105, 0.11, { y: -0.03, seg: 28, gi: false });
    m.em(0, 0.078, 0.012, () => m.cilindro("mtl", 0.0135, 0.018, { seg: 30, gi: false }), [H2, 0, 0]);
    m.caixa("mtl", [8e-3, 0.04, 6e-3], [0, 0.035, 0.014], { r: 2e-3, gi: false });
  }, [0.18, 0, 0]);
  m.tubo("mtl", [[0, 0.062, 0.04], [0.012, -0.03, 0.048], [0.024, -0.16, 0.046], [0.01, -0.32, 0.055], [-0.016, -0.3, 0.05], [-0.03, -0.21, 0.03], [-0.03, -0.17, 0.022]], 58e-4, { n: 110, lados: 12 });
  m.em(-0.03, -0.165, 0, () => {
    m.cilindro("mtl", 0.022, 6e-3, { seg: 36, gi: false });
    m.cilindro("mtl", 0.012, 0.045, { seg: 28, gi: false });
  }, [H2, 0, 0]);
  return mk(m, { mtl: metal(mtl) });
}
export {
  METAIS,
  armarioAlto,
  armarioEspelho,
  bacia,
  banquinho,
  boxNovo,
  cestoRoupa,
  duchaNova,
  duchinha,
  espelhoRet,
  frasco,
  gabinete,
  ganchos,
  kitPia,
  lavatorioPiso,
  lixeiraPedal,
  metal,
  nichoLed,
  papeleiraNova,
  prateleiras,
  rolinhos,
  tapeteBanho,
  toalhas,
  toalheiro,
  toalheiroTermico,
  torneira
};
