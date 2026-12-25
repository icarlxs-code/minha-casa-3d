import {
  corLed
} from "./c_pecas_moderno.js";
import "./c_pecas_fotos.js";
import {
  feito,
  varre
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_materiais.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import {
  Path,
  Shape
} from "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/gamer.js
var PI = Math.PI;
var H2 = PI / 2;
var lim = (x, a, b) => Math.max(a, Math.min(b, x));
var mis = (a, b, x) => {
  const t = lim((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
var curva = (P) => (v) => {
  let i = 0;
  while (i < P.length - 2 && v > P[i + 1][0]) i++;
  const g = (j) => P[lim(j, 0, P.length - 1)][1], t = lim((v - P[i][0]) / (P[i + 1][0] - P[i][0]), 0, 1), a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
  return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
};
function estofo(m, P, { esp, atras = 0.03, faixa = 0.58, bol, gomo, nv = 110, mats = ["couro", "couro", "faixa"], L = [0.5, 0.8] }) {
  const borda = (s) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s), 7)), 0.42), pt = (v) => Math.pow(Math.max(0, 1 - Math.pow(Math.abs(v * 2 - 1), 26)), 0.5);
  const alt = (s, v) => {
    const a = Math.abs(s), q = mis(faixa, faixa + 0.16, a);
    let h = esp * (0.7 + 0.3 * (1 - (a / faixa) ** 2 * (a < faixa ? 1 : 0))) + bol(v) * q * (1 - 0.35 * mis(0.86, 1, a)) + (1 - q) * gomo(s / faixa, v);
    h -= 75e-4 * Math.exp(-(((a - faixa) / 0.014) ** 2));
    h += 11e-4 * ruido(s * 9, v * 13, 2) * (q * 0.8 + 0.4);
    return h * borda(s) * pt(v);
  };
  const S = [[-1, -faixa, mats[2]], [-faixa, faixa, mats[0]], [faixa, 1, mats[2]]];
  for (const [a, b, mt] of S) {
    const lado = b - a < 1 && mt === mats[2];
    m.superficie(mt, (u, v) => {
      const s = lado ? a < 0 ? -1 + (b - a) * (1 - Math.cos(u * H2)) : b - (b - a) * Math.cos(u * H2) + 0 * (1 - u) : a + (b - a) * u;
      const ss = lado && a > 0 ? a + (b - a) * Math.sin(u * H2) : s;
      const vv = 0.5 - 0.5 * Math.cos(PI * lim(v, 0, 1)) * 0.35 - (0.5 - v) * 0.65;
      return P(ss, vv, alt(ss, vv));
    }, { nu: lado ? 26 : 64, nv, gu: lado ? 2 : 4, gv: 8, esc: [L[0] * (b - a) / 2, L[1]], off: 6e-3 });
  }
  m.superficie(mats[1], (u, v) => {
    const s = Math.cos(PI * u), vv = 0.5 - 0.5 * Math.cos(PI * v) * 0.35 - (0.5 - v) * 0.65;
    return P(s, vv, -atras * borda(s) * pt(vv));
  }, { nu: 44, nv: 60, gu: 5, gv: 8, esc: L, off: 6e-3 });
  const seg = (a, b) => m.tubo("linha", [a, a.map((x, i) => (x + b[i]) / 2 + (i === 1 ? 2e-4 : 0)), b], 55e-5, { lados: 5, n: 3 });
  const n = Math.round(L[1] / 72e-4);
  for (const l of [-1, 1]) for (const d of [-0.022, 0.022]) for (let i = 3; i < n - 3; i++) {
    const s = l * (faixa + d), v0 = i / n, v1 = (i + 0.66) / n;
    seg(P(s, v0, alt(s, v0) + 4e-4), P(s, v1, alt(s, v1) + 4e-4));
  }
  for (const l of [-1, 1]) m.tubo("vivo", Array.from({ length: 44 }, (_, i) => P(l * 0.985, 0.03 + 0.94 * i / 43, 4e-3)), 3e-3, { lados: 10, n: 120 });
  return alt;
}
function cadeiraGamer({ cor = "#17181b", faixa = "#e9e8e5", linha = null } = {}) {
  const m = new Molde("cadg");
  linha = linha || faixa;
  const W = curva([[0, 0.205], [0.1, 0.25], [0.3, 0.246], [0.46, 0.236], [0.62, 0.262], [0.73, 0.268], [0.82, 0.215], [0.9, 0.158], [1, 0.14]]), cz = curva([[0, 0.02], [0.22, 0.046], [0.45, 0.026], [0.7, 4e-3], [1, -4e-3]]), al = 12 * PI / 180, H = 0.86;
  const fim = (v) => Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, (v - 0.94) / 0.06), 2.2)), 0.5) * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, (0.05 - v) / 0.05), 2.2)), 0.5);
  const PE = (s, v, h) => {
    const y = v * H, z = cz(v) + h;
    return [s * W(v) * (0.55 + 0.45 * fim(v)), 0.505 + y * Math.cos(al) + z * Math.sin(al) * 1, -0.205 - y * Math.sin(al) + z * Math.cos(al)];
  };
  const losango = (k, ex, kv) => (s, v) => {
    const a = (s * 0.145 + v * kv) * k, b = (s * 0.145 - v * kv) * k;
    return ex * (Math.pow(Math.abs(Math.sin(a) * Math.sin(b)), 0.38) - 0.35) * (1 - mis(0.86, 1, Math.abs(s)));
  };
  const altE = estofo(m, PE, { esp: 0.05, atras: 0.034, bol: (v) => 0.044 * Math.sin(PI * lim((v - 0.02) / 0.62, 0, 1)) ** 0.7 + 0.02 * mis(0.55, 0.68, v) * (1 - mis(0.76, 0.86, v)), gomo: (s, v) => v < 0.66 ? losango(46, 0.01, H)(s, v) * (1 - mis(0.6, 0.66, v)) : 0, nv: 150, L: [0.5, H] });
  for (const l of [-1, 1]) {
    const s = l * 0.42, v = 0.775, p = PE(s, v, altE(s, v) + 1e-3);
    m.em(...p, () => {
      const f = retangulo(0.066, 0.03, 0.0145), q = retangulo(0.054, 0.018, 88e-4);
      f.holes.push(new Path(q.getPoints(10).reverse()));
      m.extrude("pla", f, 6e-3, { b: 16e-4, s: 3, z: -1e-3, gi: false });
      m.extrude("fundo", retangulo(0.056, 0.02, 95e-4), 24e-4, { b: 4e-4, z: -12e-4, gi: false });
    }, [-al, 0, l * 0.42]);
  }
  const Ws = curva([[0, 0.225], [0.2, 0.262], [0.6, 0.266], [0.9, 0.246], [1, 0.225]]), D = 0.5;
  const PS = (s, v, h) => {
    const z = 0.265 - v * D, q = Math.max(0, (0.16 - v) / 0.16);
    return [s * Ws(v) * (1 - 0.14 * mis(0, 0.07, 0.07 - v)), 0.425 + h - 0.034 * q * q + 0.012 * v, z + 0 * h];
  };
  estofo(m, PS, { esp: 0.062, atras: 0.03, bol: (v) => 0.036 * mis(0.02, 0.3, v) * (1 - 0.35 * mis(0.8, 1, v)), gomo: (s, v) => losango(46, 9e-3, D)(s, v) * mis(0.1, 0.2, v) * (1 - mis(0.8, 0.9, v)), faixa: 0.62, nv: 90, L: [0.52, D] });
  const almofada = (c, w, h, e, rx, gr) => m.em(...c, () => {
    for (const sg of [1, -1]) m.superficie("almo", (u, v) => {
      const x = u * 2 - 1, y = v * 2 - 1, k = 1 - gr * (1 - x * x), b = Math.pow(Math.max(0, (1 - Math.abs(x) ** 5) * (1 - Math.abs(y) ** 5)), 0.42);
      return [x * w / 2 * (1 - 0.05 * y * y), y * h / 2 * k * (1 - 0.06 * (1 - x * x)), sg * e / 2 * b * (1 + 0.05 * ruido(x * 5, y * 5, sg)) + 5e-4 * ruido(x * 9, y * 7, 3) * b];
    }, { nu: 52, nv: 36, gu: 4, gv: 3, inv: sg < 0, esc: [w, h] });
    m.tubo("vivo", Array.from({ length: 60 }, (_, i) => {
      const a = i / 60 * PI * 2, c0 = Math.cos(a), s0 = Math.sin(a), k = Math.pow(Math.abs(c0) ** 7 + Math.abs(s0) ** 7, -1 / 7), x = c0 * k, y = s0 * k;
      return [x * w / 2 * (1 - 0.05 * y * y), y * h / 2 * (1 - gr * (1 - x * x)) * (1 - 0.06 * (1 - x * x)), 0];
    }), 24e-4, { fechado: true, lados: 9, n: 170 });
  }, [rx, 0, 0]);
  const ca = PE(0, 0.845, 0.092), lo = PE(0, 0.17, 0.096);
  almofada(ca, 0.27, 0.15, 0.082, -al, 0.2);
  almofada(lo, 0.34, 0.185, 0.09, -al - 0.06, 0.1);
  for (const l of [-1, 1]) {
    const T = (s, v, h) => PE(s, v, altE(s, v) + h);
    m.tubo("fita", [[ca[0] + l * 0.118, ca[1] - 0.01, ca[2] - 0.02], T(l * 0.4, 0.8, 0.012), T(l * 0.42, 0.779, 3e-3)], 42e-4, { lados: 8, n: 18 });
    for (const v of [0.12, 0.22]) m.tubo("fita", [[l * 0.16, lo[1] + (v - 0.17) * 0.8, lo[2] - 0.03], T(l * 0.9, v, 0.01), PE(l * 1, v, -4e-3), PE(l * 0.8, v, -0.04), PE(0, v, -0.043)], 45e-4, { lados: 8, n: 40 });
  }
  for (const l of [-1, 1]) {
    m.em(l * 0.262, 0.5, -0.185, () => {
      m.extrude("pla", (() => {
        const s = new Shape();
        s.absellipse(0, 0, 0.052, 0.066, 0, PI * 2);
        return s;
      })(), 0.03, { b: 5e-3, s: 4, cur: 40, z: -0.015 });
      m.em(0, 0, l * 0.0155, () => m.revolve("metal", [[0, 4e-3], [0.011, 4e-3], [0.013, 2e-3], [0.013, 0]].reverse(), { seg: 36, gi: false }), [l > 0 ? H2 : -H2, 0, 0]);
    }, [0, H2, 0]);
  }
  m.tubo("pla", [[0.283, 0.475, -0.15], [0.292, 0.48, -0.09], [0.292, 0.486, -0.03]], 85e-4, { lados: 16, n: 20 });
  for (const l of [-1, 1]) m.em(l * 0.315, 0, 0, () => {
    m.caixa("metal", [0.012, 0.03, 0.15], [-l * 0.03, 0.415, -0.02], { r: 4e-3, s: 3, L: 0.1 });
    m.tubo("metal", [[-l * 0.026, 0.41, -0.02], [l * 6e-3, 0.412, -0.02], [l * 0.012, 0.45, -0.02]], 0.014, { lados: 18, n: 24 });
    m.caixa("pla", [0.046, 0.155, 0.072], [l * 0.01, 0.525, -0.02], { r: 0.012, s: 5, L: 0.08 });
    m.caixa("metal", [0.03, 0.12, 0.05], [l * 0.01, 0.62, -0.02], { r: 8e-3, s: 4, gi: false });
    m.caixa("fundo", [14e-4, 0.08, 0.016], [l * 0.0335, 0.53, -0.02], { r: 6e-4, gi: false });
    m.caixa("pla", [6e-3, 0.026, 0.016], [l * 0.035, 0.578, -0.02], { r: 2e-3, s: 3, gi: false });
    m.caixa("pla", [0.078, 0.018, 0.15], [l * 0.01, 0.69, -0.01], { r: 7e-3, s: 4, gi: false });
    m.superficie("pu", (u, v) => {
      const a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.abs(c) ** 4 + Math.abs(s) ** 4, -1 / 4), t = v < 0.5 ? v * 2 : 1;
      const R = v < 0.62 ? 1 : Math.sqrt(Math.max(0, 1 - ((v - 0.62) / 0.38) ** 2)) * 0 + Math.cos((v - 0.62) / 0.38 * H2), y = 0.699 + 0.026 * Math.sin(Math.min(1, v / 0.62) * H2) + 12e-4 * (1 - R);
      return [l * 0.01 + c * k * 0.046 * (v < 0.62 ? 0.94 + 0.06 * Math.sin(v / 0.62 * PI) : R * 0.94), y - 35e-4 * (1 - (c * k * R) ** 2) * (v > 0.62 ? 1 : 0), -0.01 - s * k * 0.128 * (v < 0.62 ? 0.98 + 0.02 * Math.sin(v / 0.62 * PI) : R * 0.98)];
    }, { nu: 72, nv: 26, gu: 8, gv: 3, ciclo: true, esc: [0.35, 0.2] });
  });
  m.caixa("pla", [0.24, 0.03, 0.26], [0, 0.383, 0], { r: 6e-3, s: 3, L: 0.12 });
  m.caixa("metal", [0.15, 0.036, 0.17], [0, 0.356, -0.01], { r: 8e-3, s: 3, gi: false });
  m.tubo("metal", [[0.07, 0.352, 0.02], [0.2, 0.35, 0.03], [0.275, 0.356, 0.035]], 55e-4, { lados: 14, n: 24 });
  m.caixa("pla", [0.055, 0.01, 0.024], [0.29, 0.357, 0.036], { r: 4e-3, s: 4, gi: false });
  m.revolve("pla", [[0.03, 0.215], [0.034, 0.22], [0.034, 0.34], [0.026, 0.345]], { seg: 48 });
  m.revolve("cromo", [[0.0145, 0.135], [0.0145, 0.23]], { seg: 40, gi: false });
  m.revolve("pla", [[0, 0.088], [0.04, 0.088], [0.044, 0.094], [0.04, 0.132], [0.03, 0.14], [0, 0.14]], { seg: 56 });
  for (let i = 0; i < 5; i++) m.em(0, 0, 0, () => {
    varre(m, "base", (v) => [0.03 + v * 0.275, 0.118 - 0.03 * v - 0.012 * v * v, 0], () => [0, 0, 1], (v) => 0.027 - 0.01 * v, (v) => 0.019 - 8e-3 * v, { nu: 28, nv: 30, gu: 5, gv: 4, n: 3.2, esc: [0.12, 0.28] });
    m.caixa("faixa_b", [0.11, 16e-4, 0.01], [0.17, 0.1165, 0], { r: 7e-4, gi: false });
    m.em(0.3, 0, 0, () => {
      m.cilindro("cromo", 55e-4, 0.03, { y: 0.056, gi: false, seg: 20 });
      m.em(0, 0, 0, () => {
        for (const l of [-1, 1]) m.em(0, 0.03, l * 0.0175, () => {
          m.revolve("roda", [[0, -0.0105], [0.022, -0.0105], [0.0275, -85e-4], [0.03, -4e-3], [0.03, 4e-3], [0.0275, 85e-4], [0.022, 0.0105], [0, 0.0105]], { seg: 52, gs: 10 });
          m.em(0, l * 0.0106, 0, () => {
            m.revolve("faixa_b", [[0.015, 0], [0.02, 0], [0.02, 8e-4], [0.015, 8e-4]].map((p) => [p[0], l * p[1]]).sort((a, b) => l * (a[1] - b[1])), { seg: 44, gi: false });
          });
        }, [H2, 0, 0]);
        m.superficie("pla", (u, v) => {
          const a = 0.12 * PI + u * 0.95 * PI, r = 0.0345;
          return [Math.cos(a) * r + 4e-3, 0.03 + Math.sin(a) * r, (v - 0.5) * 0.013];
        }, { nu: 26, nv: 4, gi: false, dupla: true });
        m.caixa("pla", [0.022, 0.03, 0.011], [2e-3, 0.05, 0], { r: 4e-3, s: 3, gi: false });
      }, [0, 1.1 * i + 0.4, 0]);
    });
  }, [0, i / 5 * PI * 2 + 0.31, 0]);
  const C = (c) => ({ cor: c, rug: 0.56, det: "couro", detE: 0.034, detN: 0.75, detA: 0.45, f0: 0.045 });
  return feito(m, { couro: C(cor), faixa: C(faixa), almo: C(cor), vivo: C(faixa), linha: { cor: linha, rug: 0.75 }, pu: { cor: "#141517", rug: 0.55, det: "couro", detE: 0.02, detN: 0.5 }, pla: { cor: "#121315", rug: 0.5, det: "plastico" }, fundo: { cor: "#050506", rug: 0.9 }, metal: { cor: "#2a2b2e", met: 0.9, rug: 0.42, det: "pintura", detE: 0.03 }, cromo: { cor: "#d8dadd", met: 1, rug: 0.12 }, base: { cor: "#1a1b1d", rug: 0.42, det: "plastico" }, faixa_b: { cor: faixa, rug: 0.5 }, fita: { cor: "#151617", rug: 0.9, det: "linho", detE: 0.01 }, roda: { cor: "#17181a", rug: 0.45, det: "plastico" } }, { dim: [0.7, 1.33, 0.68], assento: 0.48, kg: 21 });
}
function mesaGamer({ w = 1.29, d = 0.6, rgb = "#38b6ff", tampo = "preto" } = {}) {
  const m = new Molde("mesag"), h = 0.74, e = 0.022;
  const f = new Shape(), W = w / 2, Q = d / 2, r = 0.035, c = 0.055;
  f.moveTo(-W + r, -Q);
  f.lineTo(W - r, -Q);
  f.quadraticCurveTo(W, -Q, W, -Q + r);
  f.lineTo(W, Q - r);
  f.quadraticCurveTo(W, Q, W - r, Q);
  f.lineTo(W * 0.62, Q);
  f.bezierCurveTo(W * 0.46, Q, W * 0.42, Q - c, W * 0.24, Q - c);
  f.lineTo(-W * 0.24, Q - c);
  f.bezierCurveTo(-W * 0.42, Q - c, -W * 0.46, Q, -W * 0.62, Q);
  f.lineTo(-W + r, Q);
  f.quadraticCurveTo(-W, Q, -W, Q - r);
  f.lineTo(-W, -Q + r);
  f.quadraticCurveTo(-W, -Q, -W + r, -Q);
  const furo = new Path();
  furo.absarc(W - 0.1, -Q + 0.075, 0.03, 0, PI * 2, true);
  f.holes.push(furo);
  m.em(0, h, 0, () => m.extrude("tampo", f, e, { b: 28e-4, s: 4, cur: 28, L: 0.1 }), [H2, 0, 0]);
  m.em(W - 0.1, h - 4e-3, -Q + 0.075, () => {
    m.revolve("pla", [[0.0245, -0.012], [0.03, -0.012], [0.03, 35e-4], [0.0335, 4e-3], [0.0335, 52e-4], [0.0315, 6e-3], [0.0245, 55e-4]], { seg: 56, gi: false });
    for (let i = 0; i < 18; i++) m.em(0, 35e-4, 0, () => m.caixa("pla", [0.0225, 8e-4, 62e-4], [0.0128, 0, 0], { r: 2e-4, s: 1, gi: false }), [0, i / 18 * PI * 2, 0]);
  });
  for (const s of [-1, 1]) m.caixa("perfil", [6e-3, 0.012, d - 0.09], [s * (W + 24e-4), h - 0.0125, 0], { r: 15e-4, s: 2, gi: false });
  for (const s of [-1, 1]) m.caixa("luz", [16e-4, 48e-4, d - 0.11], [s * (W + 6e-3), h - 0.0125, 0], { r: 6e-4, gi: false });
  m.luz({ tipo: 3, g: 5, p: [-W + 0.05, h - 0.05, -Q + 0.02], u: [w - 0.1, 0, 0], n: [0, -0.5, -1], a: 1, c: corLed(rgb, 0.55), area: w, r: 4e-3, b: 0.02 });
  m.caixa("luz", [w - 0.12, 4e-3, 6e-3], [0, h - e - 3e-3, -Q + 0.018], { r: 1e-3, gi: false });
  for (const s of [-1, 1]) {
    const x = s * (W - 0.115);
    m.tubo("aco", [[x, h - e - 0.022, Q - 0.075], [x, h - e - 0.022, -Q + 0.06]], 0.0215, { reto: true, lados: 4, gi: true });
    m.tubo("aco", [[x, 0.036, Q - 0.03], [x, 0.036, -Q + 0.03]], 0.0215, { reto: true, lados: 4, gi: true });
    m.tubo("aco", [[x, 0.05, Q - 0.1], [x, h - e - 0.03, -Q + 0.12]], 0.024, { reto: true, lados: 4, gi: true });
    m.em(x, 0.36, 0.04, () => m.caixa("perfil", [12e-4, 0.03, 0.21], [s * 0.0195, 0, 0], { r: 4e-4, gi: false }), [1, 0, 0]);
    for (const z of [-Q + 0.05, Q - 0.05]) m.em(x, 0, z, () => {
      m.cilindro("pla", 0.019, 0.01, { seg: 36, gi: false });
      m.cilindro("perfil", 6e-3, 0.022, { y: 8e-3, seg: 20, gi: false });
    });
    for (const z of [-Q + 0.1, Q - 0.12]) m.em(x, h - e - 75e-4, z, () => m.cilindro("perfil", 65e-4, 3e-3, { seg: 24, gi: false }));
  }
  m.caixa("aco", [w - 0.27, 0.052, 0.022], [0, h - e - 0.055, -Q + 0.1], { r: 3e-3, s: 3, L: 0.14 });
  m.caixa("aco", [w - 0.3, 4e-3, 0.105], [0, h - 0.19, -Q + 0.085], { r: 15e-4, L: 0.14 });
  m.caixa("aco", [w - 0.3, 0.045, 4e-3], [0, h - 0.168, -Q + 0.137], { r: 15e-4, L: 0.14 });
  m.tubo("aco", [[W - 0.03, h - e - 2e-3, Q - 0.12], [W - 0.03, h - e - 0.034, Q - 0.12], [W - 0.02, h - e - 0.052, Q - 0.12], [W - 4e-3, h - e - 0.04, Q - 0.12]], 42e-4, { lados: 12, n: 30 });
  return feito(m, { tampo: { tex: tampo, esc: [1.1, 1.1], rug: 0.86, nor: 1.1, f0: 0.045, det: "madeira", detA: 0.35 }, perfil: { cor: "#5a5d62", met: 1, rug: 0.32, det: "escovado", detE: 0.05 }, aco: { cor: "#17181a", rug: 0.46, det: "pintura", detE: 0.02, detN: 0.7 }, pla: { cor: "#111214", rug: 0.55, det: "plastico" }, luz: { cor: "#fff", rug: 0.5, emi: corLed(rgb, 1), emiI: 1.6, grupo: 5 } }, { dim: [w, h, d], kg: 27, on: 1 });
}
export {
  cadeiraGamer,
  mesaGamer
};
