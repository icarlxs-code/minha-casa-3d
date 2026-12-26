import {
  FOLHAS
} from "./c_pecas_plantas.js";
import {
  Relevo,
  foto,
  pele,
  reais
} from "./c_pecas_reais.js";
import {
  PEDRAS,
  frente
} from "./c_cozinha_marcenaria.js";
import {
  feito
} from "./c_pecas_marcas.js";
import {
  Molde,
  alea,
  ruido
} from "./c_nucleo_malha.js";

// v2/js/pecas/aquario.js
var { PI, sin, cos, sqrt, abs, max, min, round, floor } = Math;
var E = PI / 2;
var metal = (cor, rug = 0.3) => ({ cor, rug, met: 1, f0: 0.6 });
var pl = (cor, rug = 0.45) => ({ cor, rug, f0: 0.045 });
var ss = (a, b, t) => {
  t = max(0, min(1, (t - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
var PEIXES = { neon: { L: 0.036, alt: 0.27, esp: 0.15, n: 0, dor: 0.42, cau: [0.2, 0.95, 0.55], v: 1.5 }, disco: { L: 0.115, alt: 0.88, esp: 0.15, n: 1, dor: 0.3, longa: 1, cau: [0.17, 0.36, 0.05], v: 0.5 }, palhaco: { L: 0.072, alt: 0.46, esp: 0.24, n: 2, dor: 0.36, longa: 1, cau: [0.2, 0.8, 0], v: 0.9 }, tang: { L: 0.105, alt: 0.56, esp: 0.15, n: 3, dor: 0.24, longa: 1, cau: [0.17, 0.8, 0.35], v: 0.8 }, donzela: { L: 0.056, alt: 0.5, esp: 0.2, n: 4, dor: 0.36, longa: 1, cau: [0.21, 0.8, 0.35], v: 1.2 }, guppy: { L: 0.044, alt: 0.28, esp: 0.18, n: 5, dor: 0.55, cau: [0.5, 2.2, -0.12], v: 1.1 }, anthias: { L: 0.075, alt: 0.38, esp: 0.19, n: 6, dor: 0.34, longa: 1, cau: [0.27, 0.95, 0.75], v: 1.1 }, amarelo: { L: 0.1, alt: 0.74, esp: 0.13, n: 7, dor: 0.34, longa: 1, cau: [0.16, 0.62, 0.15], v: 0.8 } };
function peixe(m, t, no) {
  const { L, alt, esp, n, dor, longa, cau } = PEIXES[t], H = L * alt / 2, Z = L * esp / 2, V = (q) => (n + 0.012 + 0.976 * q) / 8, mt = "peixe";
  const f = (v) => {
    const a = v < 0.4 ? sin(min(1, v / 0.4) * E) ** 0.62 : 1, b = v >= 0.4 ? 0.17 + 0.83 * cos(min(1, (v - 0.4) / 0.6) * E) ** 1.12 : 1;
    return max(6e-4, a * b);
  }, g = (v) => max(6e-4, v < 0.34 ? sin(v / 0.34 * E) ** 0.7 : 0.07 + 0.93 * cos((v - 0.34) / 0.66 * E) ** 1.25);
  const X = (s) => L * (0.5 - s * 0.82);
  m.superficie(mt, (u, v) => {
    const s = v, q = u * 2 * PI, S = sin(q), C = cos(q);
    return [X(s), S * H * f(s) * (S > 0 ? 1.02 : 0.98) + H * 0.06 * (1 - s) * 0, C * Z * g(s) * (1 - 0.18 * abs(S) ** 3)];
  }, { nu: 36, nv: 34, gi: false, ciclo: true, dupla: true, uvp: (_, u, v) => [v * 0.6615 + 6e-4, V((1 - sin(u * 2 * PI)) / 2)] });
  const UV = (u, v) => [0.688 + 0.305 * v, V(u)];
  for (const s of [1, -1]) {
    const a = longa ? s > 0 ? 0.26 : 0.5 : s > 0 ? 0.42 : 0.58, b = longa ? 0.93 : s > 0 ? 0.62 : 0.84, P = (u, v) => {
      const x = a + (b - a) * u, h = H * dor * (s > 0 ? 1 : 0.82) * sin(PI * min(1, u * 0.86 + 0.12)) ** 0.55 * (1 + 0.05 * abs(sin(u * PI * (longa ? 11 : 6))));
      return [X(x) - L * 0.075 * v, s * (H * f(x) * 0.95 + h * v), 4e-4 * sin(u * 40) * v];
    };
    sup(m, mt, P, longa ? 33 : 14, 4, UV);
  }
  for (const s of [-1, 1]) sup(m, mt, (u, v) => {
    const q = (u - 0.5) * 2, w = q * (0.16 + 0.4 * v ** 0.8), x = 0.33;
    return [X(x) - L * 0.15 * v * (1 - 0.35 * q * q), -H * 0.22 - w * H * 0.62 - H * 0.05 * v, s * (Z * g(x) * 0.93 + L * 0.085 * v)];
  }, 8, 4, UV);
  if (t !== "disco") for (const s of [-1, 1]) sup(m, mt, (u, v) => [X(0.42) - L * 0.12 * v - L * 0.05 * u, -H * f(0.42) * 0.93 - H * 0.34 * v * (1 - 0.5 * u), s * (Z * 0.25 + L * 0.02 * v)], 6, 3, UV);
  m.no(no, [X(0.965), 0, 0], () => {
    const [cl, ab, fd] = cau;
    sup(m, mt, (u, v) => {
      const q = (u - 0.5) * 2, l = L * cl * (1 - fd * (1 - abs(q) ** 1.3) * v) * (1 + 0.025 * sin(u * PI * 18) * v);
      return [L * 0.012 - l * v, q * H * (0.17 + (ab - 0.17) * v ** 0.8), 4e-4 * sin(u * 36) * v];
    }, 26, 7, UV);
  });
}
var sup = (m, mt, P, nu, nv, UV) => m.superficie(mt, P, { nu, nv, gi: false, dupla: true, uvp: (_, u, v) => UV(u, v) });
async function aquario({ w = 1.2, h = 0.55, d = 0.42, movel = 0.78, cor = "#2f4a57", tema = "doce", dois = false, peixes = null } = {}) {
  const mar = tema === "mar", Q = await (mar ? reais("r_pedra_b", "c_rocha", "c_cerebro", "c_couve", "c_chifre", "c_leque", "c_ramos", "c_dedo", "c_alface", "c_estrela", "c_meandro", "r_concha") : reais("r_raiz", "r_galho", "r_pedra_a", "r_pedra_b", "r_pedra_c", "r_samamb_a", "r_cala_c", "r_rosca_a", "r_rosca_d"));
  const m = new Molde("aqua" + tema + round(w * 100) + round(movel * 100) + (dois ? "d" : "")), y0 = movel, e = 0.01, r = alea(mar ? 21 : 8);
  m.L = 0.13;
  if (movel > 0.01) {
    const n = max(2, round(w / 0.6)), q = (w - 0.036) / n;
    m.caixa("rod", [w - 0.03, 0.08, d - 0.06], [0, 0.04, -0.01], { r: 2e-3, L: 0.2 });
    m.caixa("fr", [w, movel - 0.08 - 0.024, d - 0.024], [0, 0.08 + (movel - 0.104) / 2, -0.012], { r: 2e-3, s: 2, L: 0.12 });
    m.caixa("pedra", [w + 0.02, 0.024, d + 0.02], [0, movel - 0.012, 0], { r: 3e-3, s: 3, L: 0.1 });
    for (const lado of dois ? [1, -1] : [1]) for (let i = 0; i < n; i++) {
      const x = -w / 2 + 0.018 + q * (i + 0.5);
      m.caixa("fr", [q - 4e-3, movel - 0.125, 0.018], [x, 0.082 + (movel - 0.125) / 2, lado * (d / 2 - 0.012)], { r: 16e-4, s: 3, L: 0.12 });
      m.caixa("perf", [q - 0.02, 0.012, 0.01], [x, movel - 0.034, lado * (d / 2 - 0.01)], { r: 1e-3, gi: false });
    }
  }
  const W = w - 0.02, D = d - 0.02, hv = h - 0.035, ya = hv - 0.03, mats = {};
  m.em(0, y0, 0, () => {
    m.caixa("borda", [W + 0.012, 0.012, D + 0.012], [0, 6e-3, 0], { r: 2e-3, s: 2, gi: false });
    if (!dois) m.face("fundo", [-W / 2 + e, 0.012, -D / 2 + e + 1e-3], [W - 2 * e, 0, 0], [0, hv - 0.012, 0], { L: 0.1 });
    const duna = (x, z) => 0.03 + 0.02 * (ruido(x * 3.1, z * 4, 3) + 0.5) + (dois ? 0.01 : 0.055 * ss(0.35, -0.5, z / D)) + 22e-4 * sin(z * 110 + 7 * ruido(x * 5, z * 6, 2) + x * 9) * (mar ? 1 : 0.35) + 14e-4 * ruido(x * 60, z * 60, 1), R = new Relevo(W - 2 * e, D - 2 * e, duna);
    m.superficie("areia", (u, v) => {
      const x = (u - 0.5) * (W - 2 * e), z = (0.5 - v) * (D - 2 * e);
      return [x, duna(x, z), z];
    }, { nu: round(W * 110), nv: 44, gu: round(W / 0.034), gv: round(D / 0.034), esc: [W, D] });
    m.frente = [0, 1, 0];
    for (const s of dois ? [1, -1] : [1]) m.superficie("areiac", (u, v) => {
      const x = (u - 0.5) * (W - 2 * e) * s, z = s * (D / 2 - e - 6e-4);
      return [x, 0.012 + (duna(x, z) - 0.012) * v, z];
    }, { nu: round(W * 110), nv: 2, gi: false, uvp: (p2) => [p2[0], p2[1]] });
    for (const s of [-1, 1]) m.superficie("areiac", (u, v) => {
      const z = (0.5 - u) * (D - 2 * e) * s, x = s * (W / 2 - e - 6e-4);
      return [x, 0.012 + (duna(x, z) - 0.012) * v, z];
    }, { nu: 40, nv: 2, gi: false, uvp: (p2) => [p2[2], p2[1]] });
    m.frente = null;
    const poe = (k2, mt, x, z, l, { ry = r() * 6.28, rx = 0, rz = 0, fun = 0.012, alt = 1, rel = false, gi = true, y = null } = {}) => {
      const a = Q[k2], g = a.geo.boundingBox, s = l / max(g.max.x - g.min.x, g.max.z - g.min.z), Y = y ?? R.em(x, z, 0.02) - fun;
      mats[mt] ||= null;
      m.em(x, Y, z, () => m.real(mt, a, { gi }), [rx, ry, rz], [s, s * alt, s]);
      if (rel) R.soma(a, [s, s * alt, s], [x, Y, z], ry);
      return Y;
    };
    if (mar) {
      const base = dois ? 0 : -D * 0.14, Y = D / 0.43;
      const X = W / 1.48;
      for (const [k2, x, z, l, al, ry] of [["r_pedra_b", -0.4, 0, 0.36, 0.95, 0.9], ["c_rocha", -0.56, 0.02, 0.25, 1, 2.1], ["r_pedra_b", -0.22, 0.03, 0.27, 0.9, 2.6], ["c_rocha", -0.4, 0.05, 0.24, 1.35, 0.4], ["r_pedra_b", 0.42, 0, 0.33, 0.85, 2.2], ["c_rocha", 0.56, 0.03, 0.22, 1.1, 1.2], ["r_pedra_b", 0.28, 0.05, 0.2, 0.8, 0.3], ["c_rocha", 0.05, 0.09, 0.11, 0.7, 0.8]]) poe(k2, k2 === "c_rocha" ? "viva2" : "viva", x * X, base + z * Y, l * min(1, X * 1.05), { ry, alt: al, rel: true, fun: 0.022 });
      const top = (x) => R.em(x * X, base, 0.02) > 0.1;
      void top;
      for (const [k2, mt, x, z, l, o] of [["c_chifre", "k_chifre", -0.5, -0.03, 0.2, { ry: 0.4 }], ["c_couve", "k_couve", -0.33, -0.02, 0.19, { ry: 1.2 }], ["c_leque", "k_leque", -0.2, -0.05, 0.13, { ry: 0.25 }], ["c_alface", "k_alface", -0.6, 0.07, 0.13, { ry: 2 }], ["c_meandro", "k_meandro", -0.42, 0.1, 0.11, { ry: 1 }], ["c_dedo", "k_dedo", -0.27, 0.09, 0.09, { ry: 0.5 }], ["c_cerebro", "k_cerebro", -0.13, 0.12, 0.105, { ry: 2.2 }], ["c_ramos", "k_ramos", 0.44, -0.05, 0.3, { ry: 0.15 }], ["c_couve", "k_couve2", 0.3, 0, 0.13, { ry: 2.8 }], ["c_estrela", "k_estrela", 0.52, 0.09, 0.1, { ry: 0.4 }], ["c_dedo", "k_dedo", 0.6, -0.02, 0.11, { ry: 3 }], ["c_chifre", "k_chifre2", 0.37, 0.06, 0.12, { ry: 2 }], ["c_cerebro", "k_cerebro2", 0.17, 0.13, 0.075, { ry: 1 }], ["c_alface", "k_alface2", 0.47, 0.02, 0.12, { ry: 0.9 }], ["c_leque", "k_leque2", 0.62, -0.06, 0.11, { ry: -0.3 }], ["c_ramos", "k_ramos2", -0.56, -0.09, 0.2, { ry: 0.5 }], ["c_couve", "k_couve2", -0.5, 0.09, 0.1, { ry: 2 }], ["c_alface", "k_alface2", -0.24, 0.02, 0.11, { ry: 0.2 }], ["c_estrela", "k_estrela", -0.34, 0.13, 0.07, { ry: 1 }], ["c_dedo", "k_dedo", 0.22, 0.05, 0.075, { ry: 1.1 }], ["c_chifre", "k_chifre", 0.5, -0.02, 0.13, { ry: 0.9 }], ["c_meandro", "k_meandro", 0.38, 0.12, 0.08, { ry: 2.6 }], ["c_cerebro", "k_cerebro", 0.05, 0.1, 0.07, { ry: 0.3 }], ["c_rocha", "viva2", -0.08, 0.05, 0.13, { ry: 1.7, fun: 0.03 }], ["c_leque", "k_leque", 0.06, 0.045, 0.1, { ry: -0.2 }], ["c_couve", "k_couve", -0.07, 0.05, 0.09, { ry: 0.9 }], ["c_alface", "k_alface", 0.33, -0.06, 0.13, { ry: 1.4 }], ["r_concha", "concha", 0.02, 0.155, 0.055, { ry: 0.7, fun: 4e-3, rx: 0.1 }]]) {
        if (abs(x * X) > W / 2 - e - l * 0.42) continue;
        poe(k2, mt, x * X, base + z * Y, l * min(1, X * 1.05), { fun: 0.014, ...o });
      }
      const xa = 0.29 * X, za = base + 0.125 * Y, yb = R.em(xa, za, 0.02) - 6e-3;
      m.em(xa, yb, za, () => {
        m.superficie("anem", (u, v) => {
          const a = u * 2 * PI, q = 0.03 * (0.72 + 0.45 * v) * (1 + 0.05 * sin(a * 7));
          return [cos(a) * q, 0.03 * v, -sin(a) * q];
        }, { nu: 40, nv: 6, gi: false, ciclo: true, dupla: true });
        for (let i = 0; i < 72; i++) {
          const a = i * 2.399, q = 0.033 * sqrt(i / 72), l = 0.036 + 0.02 * r(), k2 = q / 0.033, b2 = a + (r() - 0.5) * 0.8, dx = 0.55 * k2 + 0.12;
          m.tubo(i % 5 ? "anem" : "anemp", [[cos(a) * q, 0.026, sin(a) * q], [cos(a) * q + cos(b2) * l * dx * 0.35, 0.026 + l * 0.55, sin(a) * q + sin(b2) * l * dx * 0.35], [cos(a) * q + cos(b2 + 0.4) * l * dx, 0.026 + l * (1 - 0.45 * k2), sin(a) * q + sin(b2 + 0.4) * l * dx]], (t2) => 26e-4 - 9e-4 * t2 + 5e-4 * ss(0.8, 1, t2), { n: 10, lados: 7, gi: false });
        }
      });
    } else {
      const X = W / 1.18, zb = dois ? 0 : -D * 0.1, Y = D / 0.4;
      for (const [k2, mt, x, z, l, al, ry] of [["r_pedra_b", "rio", -0.26, 0.02, 0.26, 1.15, 0.7], ["r_pedra_b", "rio", -0.12, 0.05, 0.15, 1, 2.2], ["r_pedra_a", "rio2", -0.38, 0.09, 0.11, 1.2, 1], ["r_pedra_b", "rio", 0.33, 0, 0.17, 1, 2.9], ["r_pedra_a", "rio2", 0.23, 0.08, 0.085, 1.1, 0.3], ["r_pedra_c", "rio2", 0.02, 0.11, 0.07, 1.1, 2], ["r_pedra_a", "rio2", 0.45, 0.09, 0.06, 1, 1.4]]) poe(k2, mt, x * X, zb + z * Y, l * min(1, X * 1.05), { ry, alt: al, rel: true, fun: 0.018 });
      const raiz = (x, z, l, ry, rz, y) => {
        const a = Q.r_raiz, s = l / 1.836;
        m.em(x, y, z, () => m.real("tronco", a, { gi: false }), [0, ry, rz], [s * 1.15, s * 1.5, s]);
      };
      raiz(-0.02 * X, zb - 0.01, 0.66 * X, E + 0.12, 0, 0.055 + 0.05);
      m.em(-0.06 * X, 0.075, zb + 0.01, () => m.real("tronco", Q.r_raiz, { gi: false }), [-0.62, E - 0.2, 0.2], [0.36 * X, 0.5 * X, 0.36 * X]);
      m.em(-0.2 * X, 0.13, zb, () => m.real("galho", Q.r_galho, { gi: false }), [0.25, 1.1, -0.35], [0.62, 0.62 * min(1.1, ya / 0.45), 0.62]);
      m.em(-0.16 * X, 0.12, zb - 0.03, () => m.real("galho", Q.r_galho, { gi: false }), [-0.2, 3.6, 0.55], [0.55, 0.55, 0.55]);
      for (let i = 0; i < 150; i++) {
        const g = i % 3, x = g === 0 ? -W * 0.46 + 0.17 * W * r() : g === 1 ? W * 0.27 + W * 0.19 * r() : (r() - 0.5) * W * 0.92, z = dois ? (r() - 0.5) * D * 0.42 : -D / 2 + 0.028 + 0.075 * r(), l = (ya - 0.1) * (g === 2 ? 0.35 + 0.3 * r() : 0.62 + 0.42 * r()), y = duna(x, z), b2 = 5e-3 + 3e-3 * r(), fs = r() * 3, gi = (r() - 0.5) * 2;
        m.superficie("capim", (u, v) => {
          const q = (u - 0.5) * 2 * b2 * (1 - 0.75 * v ** 3), t2 = gi * (0.4 + v);
          return [x + cos(t2) * q + 0.034 * sin(v * 2.6 + x * 7) * v + 6e-3 * sin(v * 9 + fs), y + l * v, z + sin(t2) * q + 0.014 * sin(v * 3 + i) * v];
        }, { nu: 2, nv: 12, gi: false, dupla: true, esc: [1, 1] });
      }
      const pl_ = (k2, mt, x, z, l, y, o = {}) => poe(k2, mt, x * X, zb + z * Y, l, { y: y == null ? null : y, fun: 6e-3, gi: false, ...o });
      for (const [x, z, l, y] of [[-0.16, 0.03, 0.17, 0.155], [-0.02, 0.02, 0.14, 0.12], [0.1, 0.02, 0.13, 0.1], [-0.3, 0.02, 0.17, 0.17]]) pl_("r_samamb_a", "samamb", x, z, l, y, { alt: 1.1 });
      for (const [x, z, l, y] of [[-0.22, 0.07, 0.12, 0.115], [0.05, 0.05, 0.11, 0.085], [-0.42, 0.04, 0.14, null], [0.42, 0.05, 0.16, null], [0.3, 0.07, 0.11, null]]) pl_("r_cala_c", "anub", x, z, l, y, { alt: 1.05 });
      for (const [x, z, l] of [[0.36, -0.05, 0.17], [0.44, -0.03, 0.15], [-0.48, 0, 0.15], [0.27, -0.04, 0.13]]) pl_("r_rosca_a", "verm", x, z, l, null, { alt: 2.6 });
      for (let i = 0; i < 30; i++) {
        const x = (r() - 0.5) * (W - 0.09) / X, z = (D * 0.44 - 4e-3 - D * 0.2 * r() ** 1.4) / Y - zb / Y;
        if (abs(x - 0.08) < 0.07 || dois && i % 2) continue;
        pl_("r_rosca_d", "tapete", x, z, 0.05 + 0.022 * r(), null, { alt: 1.5, fun: 2e-3 });
      }
    }
    const LP = peixes || (mar ? ["tang", "amarelo", "palhaco", "palhaco", "donzela", "anthias", "donzela", "anthias", "donzela", "anthias", "palhaco"] : ["disco", "disco", "neon", "neon", "neon", "neon", "neon", "neon", "neon", "neon", "neon", "neon", "guppy", "guppy", "guppy", "disco"]), NP = W < 0.9 ? LP.filter((_, i) => i % 2 === 0 || !["disco", "tang", "amarelo"].includes(LP[i])) : LP;
    m.px = NP;
    NP.forEach((t2, i) => m.no("px" + i, [0, hv * 0.62, 0], () => peixe(m, t2, "pc" + i)));
    for (let k2 = 0; k2 < 4; k2++) m.no("bo" + k2, [0, 0, 0], () => {
      const B = alea(40 + k2);
      for (let i = 0; i < 20; i++) {
        const t2 = (i + k2 / 4) / 20 % 1;
        m.em(W * 0.44 + 7e-3 * sin(t2 * 21 + k2), 0.06 + (ya - 0.065) * t2, -D * 0.34 + 6e-3 * cos(t2 * 17), () => m.esfera("bolha", 8e-4 + 14e-4 * B() + 9e-4 * t2, { seg: 10, gi: false }));
      }
    });
    m.superficie("lamina", (u, v) => {
      const x = (u - 0.5) * (W - 2 * e), z = (0.5 - v) * (D - 2 * e);
      return [x, ya + 1e-3 * ruido(x * 22, z * 22, 3) + 6e-4 * ruido(x * 60, z * 60, 1), z];
    }, { nu: 70, nv: 26, gi: false, dupla: true });
    for (const s of [-1, 1]) {
      if (s > 0 || dois) m.caixa("vidro", [W, hv, e], [0, hv / 2, s * (D / 2 - e / 2)], { r: 1e-3, s: 1, gi: false });
      m.caixa("vidro", [e, hv, D - 2 * e], [s * (W / 2 - e / 2), hv / 2, 0], { r: 1e-3, s: 1, gi: false });
      for (const q of dois ? [1, -1] : [1]) m.caixa("sil", [22e-4, hv - 0.01, 22e-4], [s * (W / 2 - e - 1e-3), hv / 2, q * (D / 2 - e - 1e-3)], { r: 5e-4, gi: false });
    }
    if (!dois) m.caixa("fundo", [W, hv, 6e-3], [0, hv / 2, -D / 2 + 3e-3], { r: 1e-3, L: 0.14, faces: "xXyYz" });
    if (dois) for (const q of [1, -1]) m.face("massa", q > 0 ? [-W / 2 + e, 4e-3, D / 2 - e - 15e-4] : [W / 2 - e, 4e-3, -D / 2 + e + 15e-4], [q * (W - 2 * e), 0, 0], [0, ya - 6e-3, 0], { gi: false });
    m.caixa("tampa", [w, 0.032, d], [0, h - 0.016, 0], { r: 4e-3, s: 3, L: 0.12 });
    m.caixa("led_a", [W - 0.1, 4e-3, 0.05], [0, h - 0.0335, 0.02], { r: 1e-3, gi: false });
    m.luz({ tipo: 0, g: 5, p: [0, h - 0.036, 0.02], u: [W / 2 - 0.06, 0, 0], v: [0, 0, 0.06], n: [0, -1, 0], c: (mar ? [7.6, 10, 13] : [10, 11, 9.4]).map((x) => x * (dois ? 1.7 : 1.25)), area: (W - 0.12) * 0.12, r: 0.01 });
    for (const s of dois ? [1, -1] : [1]) m.luz({ tipo: 0, g: 5, p: [0, hv * 0.52, s * (D / 2 + 4e-3)], u: [W / 2 - 0.04, 0, 0], v: [0, hv * 0.4, 0], n: [0, 0, s], c: (mar ? [0.16, 0.34, 0.62] : [0.24, 0.36, 0.3]).map((x) => x * 1.6), area: (W - 0.08) * hv * 0.8, r: 0.02 });
  });
  const N = { fr: frente(cor), rod: pl("#141516", 0.6), perf: metal("#8f9194", 0.35), pedra: (PEDRAS.nero || PEDRAS.quartzo).m, borda: pl("#121314", 0.4), fundo: { cor: mar ? "#031230" : "#0a1719", rug: 0.9, emi: mar ? "#0a3a86" : "#12363a", emiI: mar ? 0.42 : 0.3, grupo: 5 }, massa: { cor: mar ? "#2f86b8" : "#4f8f86", rug: 0.6, f0: 1e-3, fino: 1, vidro: 1, op: mar ? 0.07 : 0.08, emi: mar ? "#1c6ea8" : "#2f6f62", emiI: mar ? 0.05 : 0.05, grupo: 5 }, areia: foto("n_cascalho", mar ? "#ddd3c0" : "#a8926e", mar ? 0.55 : 0.62, { rug: 1, nor: mar ? 0.7 : 1 }), areiac: ((q) => ({ ...q, cor: q.cor.map((x) => x * 1.7) }))(foto("n_cascalho", mar ? "#ddd3c0" : "#a8926e", mar ? 0.55 : 0.62, { nor: 0.8 })), peixe: { tex: "peixes", cor: "#fff", esc: [1, 1], rug: 0.62, f0: 0.06, nor: 0.8, emi: "#ffffff", emiI: 0.1, grupo: 5, dupla: 1 }, bolha: { cor: "#f2fbff", rug: 0.03, vidro: 1, op: 0.45, dupla: 1 }, lamina: { cor: mar ? "#bfe4ff" : "#d6f0ea", rug: 0.03, vidro: 1, op: 0.16, dupla: 1 }, vidro: { cor: mar ? "#dff1ff" : "#e4f4ee", rug: 0.012, f0: 0.014, vidro: 1, op: 0.03 }, sil: { cor: "#dfeaea", rug: 0.2, vidro: 1, op: 0.4 }, tampa: pl("#17181a", 0.35), led_a: { cor: "#fff", rug: 0.5, emi: mar ? "#a8d4ff" : "#f2fff4", emiI: 5, grupo: 5 } };
  if (mar) Object.assign(N, { viva: pele(Q.r_pedra_b, { tinge: "#6f5a66", f: 0.8, rug: 1 }), viva2: pele(Q.c_rocha, { tinge: "#7d6474", f: 0.85 }), k_chifre: pele(Q.c_chifre, { tinge: "#3f7fd0", f: 0.9 }), k_chifre2: pele(Q.c_chifre, { tinge: "#6aa83a", f: 0.9 }), k_couve: pele(Q.c_couve, { tinge: "#c43f78", f: 0.9 }), k_couve2: pele(Q.c_couve, { tinge: "#b88a1c", f: 0.85 }), k_leque: pele(Q.c_leque, { tinge: "#c8323a", f: 0.7 }), k_leque2: pele(Q.c_leque, { tinge: "#9a4fc4", f: 0.9 }), k_alface: pele(Q.c_alface, { tinge: "#3f9460", f: 0.85 }), k_alface2: pele(Q.c_alface, { tinge: "#c07a4a", f: 0.85 }), k_meandro: pele(Q.c_meandro, { tinge: "#6f45b0", f: 0.85 }), k_dedo: pele(Q.c_dedo, { tinge: "#dc6a1c", f: 0.7 }), k_cerebro: pele(Q.c_cerebro, { tinge: "#4a8a3a", f: 0.85 }), k_cerebro2: pele(Q.c_cerebro, { tinge: "#b0486a", f: 0.8 }), k_ramos: pele(Q.c_ramos, { tinge: "#d9861c", f: 0.6 }), k_ramos2: pele(Q.c_ramos, { tinge: "#b8468a", f: 0.9 }), k_estrela: pele(Q.c_estrela, { tinge: "#2f9080", f: 0.85 }), concha: pele(Q.r_concha), anem: { cor: "#a9886a", rug: 0.45, f0: 0.05, emi: "#6a4a38", emiI: 0.1, grupo: 5, dupla: 1 }, anemp: { cor: "#d8c49a", rug: 0.45, f0: 0.05, emi: "#a08a5a", emiI: 0.14, grupo: 5 } });
  else Object.assign(N, { rio: pele(Q.r_pedra_b, { tinge: "#6f6c66", f: 0.7 }), rio2: pele(Q.r_pedra_a, { tinge: "#7a756c", f: 0.6 }), tronco: pele(Q.r_raiz, { tinge: "#5c4029", f: 0.6 }), galho: pele(Q.r_galho, { tinge: "#6a4a30", f: 0.6 }), capim: { ...FOLHAS.longa, rug: 0.5 }, samamb: pele(Q.r_samamb_a, { tinge: "#4d7a34", f: 0.5 }), anub: pele(Q.r_cala_c, { tinge: "#3f6a34", f: 0.5 }), verm: pele(Q.r_rosca_a, { tinge: "#8a3a2a", f: 0.85 }), tapete: pele(Q.r_rosca_d, { tinge: "#6f9a3a", f: 0.6 }) });
  const p = feito(m, N, { dim: [w + 0.02, movel + h, d + 0.02], kg: round(w * h * d * 1e3 + movel * 60) });
  const RR = alea(5), NPX = m.px.map((t2, i) => ({ v: PEIXES[t2].v * (0.75 + 0.5 * RR()), f: RR() * 6.28, y: t2 === "neon" ? 0.5 + 0.1 * RR() : t2 === "palhaco" ? 0.34 + 0.14 * RR() : 0.36 + 0.42 * RR(), z: (RR() - 0.5) * 0.35, g: t2 === "neon" ? 1.2 + i * 0.1 : RR() * 6.28, L: PEIXES[t2].L, c: t2 === "neon" }));
  let t = 0, b = 0, k = 0;
  const passo = (it) => {
    NPX.forEach((q, i) => {
      const n = it.nos["px" + i];
      if (!n) return;
      const s = q.c ? t * 0.2 + q.g * 0.35 : t * 0.13 * q.v + q.g, ax = W / 2 - 0.05 - q.L * 0.6, x = ax * (q.c ? 0.82 : 0.92) * sin(s), zA = (D / 2 - 0.03 - q.L * 0.32) * 0.72, z = zA * sin(s * 2 + q.f * 0.5) * 0.8 + q.z * D * 0.3 * (1 - abs(sin(s))) + (dois ? 0 : D * 0.06), dx = cos(s) * ax, dz = zA * cos(s * 2 + q.f * 0.5) * 1.6, bt = t * (6 + 5 * q.v) + q.f;
      n.position.x = n.pos0.x + x;
      n.position.y = y0 + hv * q.y + hv * 0.07 * sin(t * 0.37 * q.v + q.f);
      n.position.z = n.pos0.z + max(-zA * 1.25, min(zA * 1.25, z));
      n.rotation.y = Math.atan2(-dz, dx) + 0.07 * sin(bt);
      n.rotation.z = 0.1 * cos(t * 0.37 * q.v + q.f) * (dx > 0 ? 1 : -1);
      const c = it.nos["pc" + i];
      if (c) c.rotation.y = 0.42 * sin(bt - 1.1);
    });
    for (let i = 0; i < 4; i++) if (it.nos["bo" + i]) it.nos["bo" + i].visible = i === k;
  };
  const a0 = p.aoVivo;
  p.on = true;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false;
    t += min(dt, 0.06);
    b += dt;
    if (b > 0.11) {
      b = 0;
      k = (k + 1) % 4;
    }
    passo(it);
    return o || "mini";
  };
  p.anima = 1;
  void floor;
  return p;
}
var aquarioMar = () => aquario({ w: 1.5, h: 0.62, d: 0.45, movel: 1e-4, tema: "mar" });
var aquarioRio = () => aquario({ w: 1.2, h: 0.55, d: 0.42, movel: 1e-4, tema: "doce" });

export {
  aquario,
  aquarioMar,
  aquarioRio
};
