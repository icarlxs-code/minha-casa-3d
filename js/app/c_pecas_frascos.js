import {
  escreve,
  feito,
  rotula
} from "./c_pecas_marcas.js";
import {
  Molde
} from "./c_nucleo_malha.js";

// v2/js/pecas/frascos.js
var { PI, sin, cos, abs, pow, max, min, sqrt } = Math;
var E = PI / 2;
var sg = Math.sign;
var pl = (cor, rug = 0.35, o = {}) => ({ cor, rug, det: "plastico", detE: 0.012, detA: 0.25, f0: 0.045, ...o });
var vid = (cor, op = 0.2, o = {}) => ({ cor, rug: 0.04, vidro: 1, op, dupla: 1, ...o });
var mt = (cor, rug = 0.24, o = {}) => ({ cor, rug, met: 1, ...o });
var FM = {
  fv_claro: vid("#eef2f4", 0.14),
  fv_malbec: vid("#241015", 0.86),
  fv_sauv: vid("#0d1522", 0.9),
  fv_lemale: vid("#4f9fb4", 0.62),
  fv_good: vid("#0d1838", 0.93),
  fv_lily: vid("#f3e6dc", 0.3),
  fl_rosa: vid("#e9b9a8", 0.62),
  fl_ouro: vid("#d9a65a", 0.62),
  f_preto: pl("#141416", 0.34),
  f_pretob: pl("#0f1012", 0.12),
  f_branco: pl("#f3f3f1", 0.26),
  f_azulnivea: pl("#0a2c78", 0.3),
  f_rexona: pl("#e9ecee", 0.26),
  f_azulrex: pl("#1b63b0", 0.28),
  f_prata: mt("#c7cacd", 0.26),
  f_ouro: mt("#caa054", 0.22),
  f_cobre: mt("#a9693f", 0.28),
  f_madeira: { cor: "#6d4630", rug: 0.6 },
  f_rot: pl("#17120f", 0.5),
  f_creme: pl("#efe6d6", 0.5),
  f_salon: pl("#f0a11c", 0.32),
  f_roxo: pl("#6a2b86", 0.32),
  f_eud: pl("#2c1a33", 0.3),
  ft_br: pl("#f4f4f2", 0.4),
  ft_pr: pl("#141416", 0.4),
  ft_ou: mt("#d6ad62", 0.24),
  ft_az: pl("#12357f", 0.4),
  ft_ro: pl("#7a2f8d", 0.4),
  ft_prata: mt("#d4d7da", 0.22)
};
function corpo(m, mat, P, { n = 2, nu = 72, gi = false, tampa = true } = {}) {
  const N = P.length - 1, S = [];
  for (let i = 0; i <= N; i++) S.push(P[i]);
  const cheio = tampa ? [[2e-4, 2e-4, P[0][2]], ...P, [2e-4, 2e-4, P[N][2]]] : P, K = cheio.length - 1;
  m.superficie(mat, (u, v) => {
    const a = u * PI * 2, c = cos(a), s = sin(a), q = v * K, i = min(K - 1, q | 0), f = q - i, A = cheio[i], B = cheio[i + 1], k = pow(pow(abs(c), n) + pow(abs(s), n), -1 / n);
    return [c * k * (A[0] + (B[0] - A[0]) * f), A[2] + (B[2] - A[2]) * f, -s * k * (A[1] + (B[1] - A[1]) * f)];
  }, { nu, nv: K * 2, gi, gu: 8, gv: 4, ciclo: true, esc: [0.2, 0.1] });
}
var nome = (m, mat, t, h, p, o = {}) => escreve(m, mat, t, h, p, { alto: 16e-5, ...o });
var macio = (P, n = 6) => {
  const R = [], N = P.length;
  for (let i = 0; i < N - 1; i++) {
    const a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(N - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, q = t * t, w = q * t;
      R.push(b.map((_, j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * q + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * w)));
    }
  }
  R.push(P[N - 1]);
  return R;
};
var FRASCO = {
  // O Boticário Malbec 100 ml: vidro bordô quase preto, ombro de garrafa de vinho, rolha escura
  malbec(m) {
    m.revolve("fv_malbec", [[0, 0], [0.0265, 0], [0.029, 25e-4], [0.0292, 0.082], [0.028, 0.092], [0.022, 0.101], [0.014, 0.1065], [0.012, 0.112], [0.012, 0.118], [0, 0.118]], { seg: 64, gs: 10 });
    m.revolve("f_cobre", [[0.0128, 0.112], [0.0142, 0.1125], [0.0142, 0.1175], [0.0128, 0.118]], { seg: 48, gi: false });
    m.cilindro("f_madeira", 0.0136, 0.03, { y: 0.118, b: 16e-4, seg: 48, gi: false });
    m.superficie("f_rot", (u, v) => {
      const a = (u - 0.5) * 2.3;
      return [sin(a) * 0.0295, 0.022 + v * 0.046, cos(a) * 0.0295];
    }, { nu: 40, nv: 2, gi: false });
    rotula(m, "ft_ou", "MALBEC", 85e-4, [0.0296], 0.05);
    rotula(m, "ft_ou", "O BOTICARIO", 32e-4, [0.0296], 0.034);
    rotula(m, "ft_ou", "DESODORANTE COLONIA", 17e-4, [0.0296], 0.028);
  },
  // Lily eau de parfum: pote de vidro leitoso, tampa redonda grande
  lily(m) {
    corpo(m, "fv_lily", macio([[0.02, 0.02, 0], [0.03, 0.03, 3e-3], [0.036, 0.036, 0.014], [0.037, 0.037, 0.026], [0.032, 0.032, 0.04], [0.02, 0.02, 0.049], [0.012, 0.012, 0.053]]), { n: 2, gi: true });
    corpo(m, "fl_rosa", macio([[0.018, 0.018, 3e-3], [0.028, 0.028, 6e-3], [0.0335, 0.0335, 0.015], [0.0342, 0.0342, 0.026], [0.03, 0.03, 0.035]]), { n: 2 });
    m.cilindro("f_ouro", 0.0125, 6e-3, { y: 0.052, b: 1e-3, seg: 48, gi: false });
    m.revolve("f_branco", Array.from({ length: 25 }, (_, i) => {
      const a = -E * 0.8 + E * 1.8 * i / 24;
      return [max(0, cos(a) * 0.0178), 0.0755 + sin(a) * 0.0172];
    }), { seg: 56, gi: false });
    rotula(m, "ft_ou", "LILY", 85e-4, [0.0372], 0.024);
    rotula(m, "ft_ou", "O BOTICARIO", 26e-4, [0.0372], 0.0155);
  },
  // Dior Sauvage: cilindro que vai do preto ao azul fundo, tampa preta magnética
  sauvage(m) {
    m.revolve("fv_sauv", [[0, 0], [0.03, 0], [0.0322, 2e-3], [0.0325, 0.076], [0.0305, 0.081], [0.018, 0.083], [0, 0.083]], { seg: 72, gs: 10 });
    m.cilindro("f_prata", 0.0176, 4e-3, { y: 0.083, b: 8e-4, seg: 56, gi: false });
    m.cilindro("f_pretob", 0.0186, 0.034, { y: 0.087, b: 12e-4, seg: 64, gi: false });
    rotula(m, "ft_prata", "SAUVAGE", 62e-4, [0.0326], 0.046);
    rotula(m, "ft_prata", "DIOR", 45e-4, [0.0326], 0.022);
  },
  // Carolina Herrera Good Girl: o sapato de salto, azul-noite com salto dourado
  goodgirl(m) {
    const S = macio([[-0.056, 15e-4, 4e-3, 4e-3], [-0.048, 12e-4, 0.012, 0.013], [-0.036, 14e-4, 0.0172, 0.018], [-0.022, 6e-3, 0.018, 0.0185], [-6e-3, 0.0195, 0.0152, 0.0185], [0.01, 0.0365, 0.013, 0.019], [0.026, 0.051, 0.014, 0.0215], [0.04, 0.0575, 0.014, 0.024], [0.05, 0.0585, 85e-4, 0.0215]], 8), K = S.length - 1;
    m.superficie("fv_good", (u, v) => {
      const q = v * K, i = min(K - 1, q | 0), f = q - i, A = S[i], B = S[i + 1], g = (j) => A[j] + (B[j] - A[j]) * f, fim = v < 0.02 ? v / 0.02 : v > 0.97 ? (1 - v) / 0.03 : 1, a = u * PI * 2, s = sin(a), c = cos(a), h = g(3) * sqrt(max(0, fim)), w = g(2) * sqrt(max(0, fim));
      return [g(0), g(1) + (s > 0 ? pow(s, 0.75) * h : s * 12e-4), sg(c) * pow(abs(c), 0.8) * w * (s > 0 ? 1 - 0.35 * pow(s, 2) : 1)];
    }, { nu: 64, nv: 90, gu: 8, gv: 8, ciclo: true, esc: [0.1, 0.1] });
    m.tubo("f_ouro", [[0.044, 0.0575, 0], [0.0465, 0.04, 0], [0.0475, 0.018, 0], [0.0478, 12e-4, 0]], 19e-4, { n: 40, lados: 16, gi: false });
    m.em(0.0478, 0, 0, () => m.cilindro("f_ouro", 33e-4, 16e-4, { b: 4e-4, seg: 24, gi: false }));
    m.em(-0.029, 85e-4, 0.0176, () => nome(m, "ft_ou", "GOOD GIRL", 36e-4, [0, 0, 0]), [-0.25, 0.06, 0.2]);
  },
  // Jean Paul Gaultier Le Male: tronco azul com listras de marinheiro
  lemale(m) {
    const P = macio([[0.0225, 0.0165, 0], [0.0245, 0.018, 3e-3], [0.0235, 0.0172, 0.02], [0.0215, 0.0158, 0.034], [0.0255, 0.0178, 0.052], [0.0305, 0.0192, 0.07], [0.033, 0.019, 0.08], [0.0315, 0.0165, 0.088], [0.019, 0.013, 0.0945], [0.01, 0.01, 0.0985], [95e-4, 95e-4, 0.103]], 5);
    corpo(m, "fv_lemale", P, { n: 2.3, gi: true });
    for (let i = 0; i < 9; i++) {
      const y = 0.04 + i * 52e-4;
      let k = 0;
      while (k < P.length - 2 && P[k + 1][2] < y) k++;
      const f = (y - P[k][2]) / (P[k + 1][2] - P[k][2]), rx = P[k][0] + (P[k + 1][0] - P[k][0]) * f + 3e-4, rz = P[k][1] + (P[k + 1][1] - P[k][1]) * f + 3e-4;
      m.superficie("ft_br", (u, v) => {
        const a = u * PI * 2, c = cos(a), s = sin(a), n = 2.3, q = pow(pow(abs(c), n) + pow(abs(s), n), -1 / n);
        return [c * q * rx, y + (v - 0.5) * 2e-3, -s * q * rz];
      }, { nu: 72, nv: 1, gi: false, ciclo: true });
    }
    m.cilindro("f_prata", 0.0105, 0.012, { y: 0.103, b: 1e-3, seg: 44, gi: false });
    m.revolve("f_prata", [[0, 0.115], [55e-4, 0.115], [55e-4, 0.119], [0, 0.12]], { seg: 28, gi: false });
    rotula(m, "ft_br", "LE MALE", 4e-3, [0.0246, 0.0181, 2.3], 0.012);
  },
  // desodorante aerossol de 150 ml: lata, cúpula e tampa
  aerossol(m, { corpo: c = "f_rexona", tampa = "f_azulrex", txt = "REXONA", cor = "ft_az", sub = "CLINICAL", faixa = "f_azulrex" } = {}) {
    const r = 0.0225;
    m.revolve(c, [[0, 0], [r - 2e-3, 0], [r, 22e-4], [r, 0.122], [r - 5e-4, 0.124]], { seg: 64, gs: 10 });
    m.revolve("f_prata", [[r - 6e-4, 0.1235], [r + 4e-4, 0.1245], [r - 1e-3, 0.1262], [r - 4e-3, 0.128]], { seg: 64, gi: false });
    m.revolve(tampa, [[r - 22e-4, 0.1262], [r - 14e-4, 0.1275], [r - 14e-4, 0.152], [r - 3e-3, 0.1575], [r - 9e-3, 0.16], [0, 0.1605]], { seg: 64, gi: false });
    m.superficie(faixa, (u, v) => {
      const a = u * PI * 2;
      return [sin(a) * (r + 2e-4), 0.028 + v * 0.018 + 0.01 * sin(a + 0.6) * v, cos(a) * (r + 2e-4)];
    }, { nu: 64, nv: 3, gi: false, ciclo: true });
    rotula(m, cor, txt, 88e-4, [r + 3e-4], 0.082);
    rotula(m, cor, sub, 36e-4, [r + 3e-4], 0.068);
    rotula(m, cor, "48H", 5e-3, [r + 3e-4], 0.058);
    rotula(m, "ft_br", "150ML", 26e-4, [r + 4e-4], 0.0335);
  },
  // rolinho Nivea 50 ml
  rolon(m, { txt = "NIVEA", sub = "MEN" } = {}) {
    corpo(m, "f_branco", [[0.0165, 0.012, 0], [0.0185, 0.0135, 2e-3], [0.02, 0.0145, 0.03], [0.0185, 0.014, 0.052], [0.0165, 0.014, 0.056]], { n: 2.6, gi: true });
    corpo(m, "f_azulnivea", [[0.0168, 0.0145, 0.0565], [0.0175, 0.0152, 0.058], [0.0165, 0.0145, 0.084], [0.014, 0.0125, 0.0885]], { n: 2.4 });
    rotula(m, "ft_az", txt, 72e-4, [0.0199, 0.0145, 2.6], 0.03);
    rotula(m, "ft_az", sub, 36e-4, [0.0193, 0.0142, 2.6], 0.021);
  },
  // Nivea Creme, lata azul
  niveaCreme(m) {
    m.cilindro("f_azulnivea", 0.04, 0.0125, { b: 12e-4, seg: 80, L: 0.03 });
    m.cilindro("f_azulnivea", 0.0412, 0.01, { y: 0.0125, b: 18e-4, seg: 80, gi: false });
    m.em(0, 0.0226, 0, () => {
      nome(m, "ft_br", "NIVEA", 0.0125, [0, 25e-4, 0]);
      nome(m, "ft_br", "CREME", 52e-4, [0, -0.0105, 0]);
    }, [-E, 0, 0]);
  },
  // Salon Line, creme de pentear em pote de 1 kg
  salon(m, { cor = "f_salon", txt = "#TODECACHO" } = {}) {
    m.revolve(cor, [[0, 0], [0.046, 0], [0.0485, 3e-3], [0.05, 0.092], [0.0485, 0.095], [0, 0.095]], { seg: 80, gs: 12 });
    m.revolve("f_preto", [[0.048, 0.0945], [0.0522, 0.0955], [0.0522, 0.1115], [0.0505, 0.1135], [0, 0.1135]], { seg: 80, gi: false });
    rotula(m, "ft_br", "SALON LINE", 9e-3, [0.0502], 0.066);
    rotula(m, "ft_pr", txt.replace("#", ""), 72e-4, [0.0502], 0.048);
    rotula(m, "ft_br", "CREME DE PENTEAR", 4e-3, [0.0502], 0.034);
    rotula(m, "ft_br", "1KG", 5e-3, [0.0502], 0.018);
  },
  // Eudora Siàge, frasco alto
  siage(m) {
    corpo(m, "f_eud", [[0.0245, 0.0165, 0], [0.0262, 0.018, 2e-3], [0.0262, 0.018, 0.14], [0.024, 0.0165, 0.146], [0.0125, 0.0125, 0.149]], { n: 4, gi: true });
    m.cilindro("f_ouro", 0.013, 0.024, { y: 0.149, b: 1e-3, seg: 44, gi: false });
    nome(m, "ft_ou", "SIAGE", 9e-3, [0, 0.098, 0.0182]);
    nome(m, "ft_ou", "EUDORA", 4e-3, [0, 0.082, 0.0182]);
    nome(m, "ft_br", "SHAMPOO 250ML", 26e-4, [0, 0.03, 0.0182]);
  }
};
var VAIDADE = [["malbec", 0.034], ["lily", 0.04], ["sauvage", 0.036], ["aerossol", 0.027], ["rolon", 0.024], ["niveaCreme", 0.046], ["lemale", 0.037], ["goodgirl", 0.052], ["aerossol", 0.027, { corpo: "f_azulnivea", tampa: "f_branco", txt: "NIVEA", cor: "ft_br", sub: "MEN", faixa: "f_prata" }]];
function fileira(m, M, x0, x1, y, z, { itens = VAIDADE, s = 1 } = {}) {
  Object.assign(M, FM);
  let x = x0;
  itens.forEach(([k, r, o], i) => {
    if (x + 2 * r > x1) return;
    x += r;
    m.em(x, y, z + ((i * 7 + s) % 5 - 2) * 5e-3, () => FRASCO[k](m, o), [0, ((i * 5 + s) % 7 - 3) * 0.05, 0]);
    x += r + 7e-3;
  });
  return m;
}
function frascos({ itens = VAIDADE, w = 0.8 } = {}) {
  const m = new Molde("frascos"), M = {};
  m.L = 0.03;
  fileira(m, M, -w / 2, w / 2, 0, 0, { itens });
  return feito(m, M);
}

export {
  FM,
  corpo,
  nome,
  macio,
  FRASCO,
  VAIDADE,
  fileira,
  frascos
};
