import {
  aquario,
  aquarioMar,
  aquarioRio
} from "./c_pecas_aquario.js";
import {
  FOLHAS,
  lamina
} from "./c_pecas_plantas.js";
import {
  foto,
  pele,
  reais
} from "./c_pecas_reais.js";
import {
  frente
} from "./c_cozinha_marcenaria.js";
import "./c_cozinha_hoje.js";
import {
  abreFecha
} from "./c_cozinha_movel.js";
import "./c_pecas_comida.js";
import "./c_nucleo_acervo.js";
import {
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_fotos.js";
import {
  M_AGUA,
  comAguas
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  furo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/natureza.js
var { PI, sin, cos, sqrt, abs, max, min, floor, round } = Math;
var E = PI / 2;
var metal = (cor, rug = 0.3) => ({ cor, rug, met: 1, f0: 0.6 });
var pl = (cor, rug = 0.45) => ({ cor, rug, f0: 0.045 });
var VERDES = { folha: FOLHAS.lisa, longa: FOLHAS.longa, dief: FOLHAS.dief, croton: FOLHAS.croton, clara: { cor: "#7f9f4c", rug: 0.42, det: "couro", dupla: 1 }, escura: { cor: "#2f5a34", rug: 0.4, det: "couro", dupla: 1 }, prata: { cor: "#8d9c80", rug: 0.62, det: "couro", dupla: 1 }, roxa: { cor: "#5d3550", rug: 0.42, det: "couro", dupla: 1 }, talo: { cor: "#6a8848", rug: 0.55 }, terra: { cor: "#2b1d14", rug: 0.98, det: "cimento", detA: 1 } };
function tufo(m, r, { n = 9, L = 0.12, W = 0.045, mat = "folha", arco = 1.2, abre = 0.9, cai = 0, nu = 5, nv = 9 } = {}) {
  for (let i = 0; i < n; i++) {
    const q = i / n, a = i * 2.399 + r() * 0.5, l = L * (0.72 + 0.5 * r());
    m.em(cos(a) * 6e-3, 0, sin(a) * 6e-3, () => lamina(m, mat, { L: l, W: W * (0.8 + 0.4 * r()), f: (v) => sin(PI * min(1, v ** 0.85 * 0.97 + 0.03)) ** 0.75, arco: arco * (0.7 + 0.5 * r()), concha: 0.3, onda: 0.05, fase: i, nu, nv, torce: (r() - 0.5) * 0.5 }), [-(0.25 + abre * (1 - q)) + cai, E - a, (r() - 0.5) * 0.4]);
  }
}
function pende(m, r, { n = 5, L = 0.42, mat = "clara", W = 0.03, fora = 0.06 } = {}) {
  for (let i = 0; i < n; i++) {
    const a = (i / n - 0.5) * 2.4 + r() * 0.3, l = L * (0.6 + 0.6 * r()), f = (t) => [sin(a) * (fora * min(1, t * 3) + 0.02 * t), 0.03 * sin(min(1, t * 3) * PI) * 0.6 - max(0, t - 0.16) * l, cos(a) * (fora * min(1, t * 3)) + 8e-3 * sin(t * 9 + i)];
    m.tubo("talo", [0, 0.15, 0.4, 0.7, 1].map(f), 14e-4, { n: 16, lados: 5, gi: false });
    const N = round(l / 0.034);
    for (let k = 1; k <= N; k++) {
      const p = f(k / N), s = k % 2 ? 1 : -1;
      m.em(...p, () => lamina(m, mat, { L: W * (1.1 + 0.3 * r()), W, f: (v) => sin(PI * min(1, v ** 0.7 * 0.96 + 0.04)), arco: 0.5, concha: 0.3, nu: 4, nv: 6 }), [0.9, a + s * 1, 0]);
    }
  }
}
async function paredeVerde({ w = 1.6, h = 2.2, mold = "#17181a" } = {}) {
  const Q = await reais("r_samamb_a", "r_cala_c", "r_antur_e", "r_arbu_c", "r_rosca_a", "r_rosca_d"), m = new Molde("pverde" + round(w * 100) + round(h * 100)), r = alea(33), d = 0.048;
  m.L = 0.16;
  const f = retangulo(w, h, 4e-3);
  furo(f, 0, 0, w - 0.036, h - 0.036, 2e-3);
  m.extrude("mold", f, 0.095, { b: 12e-4, L: 0.2 });
  m.superficie("fundo", (u, v) => {
    const x = (u - 0.5) * (w - 0.03), y = (v - 0.5) * (h - 0.03);
    return [x, y, 0.02 + 0.024 * max(0, ruido(x * 9, y * 9, 1) + 0.4)];
  }, { nu: round(w * 36), nv: round(h * 36), gu: round(w * 9), gv: round(h * 9), esc: [w, h] });
  const Y = [];
  for (let y = h / 2 - 0.1; y > -h / 2 + 0.06; y -= 0.1) Y.push(y);
  const ESP = [["r_samamb_a", ["v1", "v1b"], 0.34, 0.8], ["r_antur_e", ["v3", "v3b"], 0.27, 1], ["r_cala_c", ["v2", "v2b"], 0.27, 1.05], ["r_arbu_c", ["v4", "v4b"], 0.21, 0.95], ["r_rosca_a", ["v5", "v6"], 0.25, 2.1]];
  Y.forEach((y, j) => {
    for (let x = -w / 2 + 0.09 + (j % 2 ? 0.075 : 0); x < w / 2 - 0.05; x += 0.138) {
      const X = x + (r() - 0.5) * 0.045, Z = y + (r() - 0.5) * 0.045, q = ruido(X * 1.35 + Z * 0.55, Z * 1.1 - X * 0.4, 7) + 0.12 * (r() - 0.5), e = q < -0.2 ? 0 : q < -0.05 ? 2 : q < 0.08 ? 4 : q < 0.22 ? 1 : 3, [k, mt, l, al] = ESP[e], a = Q[k], g = a.geo.boundingBox, s = l * (0.8 + 0.45 * r()) / max(g.max.x - g.min.x, g.max.z - g.min.z), b = min(w / 2 - abs(X), h / 2 - abs(Z)), z = b < 0.1 ? 0.75 : 1;
      m.em(X, Z, d, () => m.em(0, 0, 0, () => m.real(mt[r() > 0.5 ? 1 : 0], a, { gi: false }), [0, r() * 6.28, 0], [s * z, s * z * al, s * z]), [1.05 + 0.25 * r(), 0, (r() - 0.5) * 0.35]);
      if (e === 3) {
        const a1 = Q.r_samamb_a, g1 = a1.geo.boundingBox, s1 = 0.19 * (0.85 + 0.3 * r()) / max(g1.max.x - g1.min.x, g1.max.z - g1.min.z);
        m.em(min(w / 2 - 0.1, max(-w / 2 + 0.1, X + 0.05)), min(h / 2 - 0.1, max(-h / 2 + 0.1, Z - 0.04)), d - 0.012, () => m.em(0, 0, 0, () => m.real("v1", a1, { gi: false }), [0, r() * 6.28, 0], [s1, s1 * 0.6, s1]), [1.25, 0, 0]);
      }
    }
  });
  m.caixa("led_v", [w - 0.08, 6e-3, 0.012], [0, h / 2 - 0.022, 0.086], { r: 1e-3, gi: false });
  m.luz({ tipo: 3, g: 5, p: [-w / 2 + 0.05, h / 2 - 0.026, 0.12], u: [w - 0.1, 0, 0], n: [0, -0.97, -0.05], a: 1, c: [0.8, 0.78, 0.71], area: w - 0.1, r: 6e-3, b: 0.014 });
  const V = (k, c, f2 = 0.55) => pele(Q[k], { tinge: c, f: f2, rug: 0.9 });
  return feito(m, { ...VERDES, mold: pl(mold, 0.5), fundo: foto("n_terra", "#1f2a14", 0.5), v1: V("r_samamb_a", "#4f7a30"), v1b: V("r_samamb_a", "#6d9440"), v2: V("r_cala_c", "#4c7440"), v2b: V("r_cala_c", "#6a9358"), v3: V("r_antur_e", "#2f5a2c"), v3b: V("r_antur_e", "#3f7034"), v4: V("r_arbu_c", "#5f8a38"), v4b: V("r_arbu_c", "#86a048"), v5: V("r_rosca_a", "#587f34"), v6: V("r_rosca_a", "#6b3040", 0.8), led_v: { cor: "#fff", rug: 0.6, emi: "#fff6e6", emiI: 4.5, grupo: 5 } }, { dim: [w, h, 0.24], kg: round(w * h * 32) });
}
function paredeAgua({ w = 1, h = 2.2, pedra = "#3a3d40" } = {}) {
  const m = new Molde("pagua" + round(w * 100)), d = 0.32, hb = 0.26;
  m.L = 0.14;
  m.caixa("mov", [w, hb, 0.018], [0, hb / 2, d / 2 - 9e-3], { r: 2e-3, s: 3 });
  for (const s of [-1, 1]) m.caixa("mov", [0.018, hb, d - 0.018], [s * (w / 2 - 9e-3), hb / 2, -9e-3], { r: 2e-3, s: 3 });
  m.caixa("mov", [w - 0.036, 0.02, d - 0.03], [0, 0.1, 0], { r: 1e-3 });
  const zf = -d / 2 + 0.075, al = 0.3;
  {
    const R0 = alea(77);
    let y = hb - 0.06;
    const ym = h - 0.075;
    let j = 0;
    while (y < ym - 0.012) {
      const al_ = Math.min(ym - y, 0.03 + 0.034 * R0());
      let x = -w / 2 + 0.01 - 0.12 * R0();
      while (x < w / 2 - 0.01) {
        const c = 0.13 + 0.26 * R0(), a0 = max(x, -w / 2 + 0.01), b0 = min(x + c, w / 2 - 0.01);
        x += c;
        if (b0 - a0 < 0.02) continue;
        const s_ = 4e-3 + 0.026 * R0() ** 1.6, wd = b0 - a0 - 16e-4, hd = al_ - 16e-4, ou = R0() * 3, ov = R0() * 3, sd = j * 7.1 + R0() * 40;
        j++;
        const X0 = (a0 + b0) / 2, Y0 = y + al_ / 2;
        m.superficie("pedra", (u, v) => {
          const p2 = (u - 0.5) * wd, q = (v - 0.5) * hd, bd = min(1, min(wd / 2 - abs(p2), hd / 2 - abs(q)) / 55e-4), B = Math.sqrt(max(0, 1 - (1 - bd) ** 2));
          return [X0 + p2, Y0 + q, zf - 6e-3 + (s_ + 45e-4 * ruido(p2 * 14, q * 22, sd) + 22e-4 * ruido(p2 * 48, q * 62, sd)) * B];
        }, { nu: max(6, round(wd * 62)), nv: 6, gu: max(1, round(wd / 0.13)), gv: 1, uvp: (p2, u, v) => [ou + u * wd, ov + v * hd] });
      }
      y += al_;
    }
  }
  void al;
  m.caixa("mov", [w, 0.07, 0.13], [0, h - 0.035, -d / 2 + 0.065], { r: 3e-3, s: 3 });
  for (const s of [-1, 1]) m.caixa("mov", [0.022, h - hb, 0.085], [s * (w / 2 - 0.011), (h + hb) / 2, -d / 2 + 0.0425], { r: 2e-3, s: 2, veio: "y" });
  m.caixa("mov", [w - 0.04, h - 0.1, 0.012], [0, h / 2, -d / 2 + 6e-3], { r: 0, s: 0 });
  m.caixa("led_v", [w - 0.08, 5e-3, 0.01], [0, h - 0.0725, -d / 2 + 0.112], { r: 1e-3, gi: false });
  const r = alea(12);
  for (let i = 0; i < w * 230; i++) {
    const x = (r() - 0.5) * (w - 0.09), z = -d / 2 + 0.1 + (d - 0.145) * r(), q = 0.012 + 0.014 * r();
    m.em(x, 0.155 + 0.028 * r(), z, () => seixo(m, ["sa", "sb", "sc"][i % 3], q, i), [r() * 0.4, r() * 3, 0]);
  }
  m.superficie("esp", (u, v) => {
    const x = (u - 0.5) * (w - 0.038), z = d / 2 - 0.019 - v * (d - 0.1);
    return [x, 0.205 + 12e-4 * sin(x * 60 + z * 30) * exp_(-(z + d / 2 - 0.08) * 6) + 6e-4 * ruido(x * 40, z * 40, 2), z];
  }, { nu: 70, nv: 26, gi: false, dupla: true });
  for (let k = 0; k < 4; k++) m.no("la" + k, [0, 0, 0], () => {
    const f = k * E, y1 = 0.205, L = h - 0.085 - y1;
    m.superficie("agua", (u, v) => {
      const x = (u - 0.5) * (w - 0.05), y = y1 + L * (1 - v), bo = min(1, min(u, 1 - u) * (w - 0.05) / 0.02), fr = 1e-3 + bo * (22e-4 * abs(ruido(x * 13, y * 2.2 + k * 0.33, 4)) + 16e-4 * sin(y * 46 + f + 3 * ruido(x * 7, y * 2, 1)) + 9e-4 * sin(y * 118 + 2 * f + x * 30));
      return [x, y, zf + 0.0265 + max(0, fr)];
    }, { nu: round(w * 110), nv: 150, gi: false, inv: false });
    const R = alea(60 + k);
    for (let i = 0; i < w * 46; i++) {
      const x = (R() - 0.5) * (w - 0.06), t = R();
      m.em(x, y1 + 3e-3 + 0.022 * 4 * t * (1 - t) * R(), zf + 0.03 + 0.045 * t * R(), () => m.esfera("gotas", 9e-4 + 13e-4 * R(), { seg: 8, gi: false }));
    }
    for (let i = 0; i < w * 16; i++) {
      const x = (R() - 0.5) * (w - 0.08), e = 0.01 + 0.014 * R();
      m.superficie("agua", (u, v) => {
        const a = u * 2 * PI, b = v * PI;
        return [x + cos(a) * (e + cos(b) * 18e-4), y1 + 1e-3 + sin(b) * 12e-4, zf + 0.026 - sin(a) * (e * 0.6 + cos(b) * 18e-4)];
      }, { nu: 24, nv: 4, gi: false, ciclo: true });
    }
  });
  m.luz({ tipo: 3, g: 5, p: [-w / 2 + 0.05, h - 0.078, -d / 2 + 0.112], u: [w - 0.1, 0, 0], n: [0, -0.97, -0.22], a: 1, c: [7.2, 6.3, 4.8], area: w - 0.1, r: 6e-3, b: 0.012 });
  m.luz({ tipo: 3, g: 5, p: [-w / 2 + 0.05, 0.275, d / 2 - 0.05], u: [w - 0.1, 0, 0], n: [0, 0.72, -0.7], a: 1, c: [1.7, 1.45, 1.05], area: w - 0.1, r: 6e-3, b: 0.012 });
  const p = comAguas(feito(m, { ...M_AGUA, agua: { ...M_AGUA.agua, op: 0.26 }, mov: pl("#1b1c1e", 0.42), pedra: foto("n_rocha", pedra, [0.55, 0.55], { rug: 0.55, nor: 1.5, f0: 0.05 }), led_v: { cor: "#fff", rug: 0.6, emi: "#fff0d6", emiI: 5, grupo: 5 }, sa: foto("n_rocha", "#cfc9bd", 0.16, { rug: 0.5 }), sb: foto("n_rocha", "#5f5e5b", 0.16, { rug: 0.45 }), sc: foto("n_rocha", "#9a8a72", 0.16, { rug: 0.5 }), esp: { cor: "#cfe0e2", rug: 0.02, vidro: 1, op: 0.2, dupla: 1 } }, { dim: [w, h, d], kg: round(w * 110) }), ["la"], 1);
  return p;
}
function exp_(x) {
  return Math.exp(x);
}
function seixo(m, mt, q, i) {
  m.superficie(mt, (u, v) => {
    const a = u * 2 * PI, b = (v - 0.5) * PI, X = cos(a) * cos(b), Y = sin(b), Z = -sin(a) * cos(b), k = q * (1 + 0.16 * ruido(X * 1.3 + i, Y * 1.3, Z * 1.3 + i * 3) + 0.03 * ruido(X * 4 + i, Y * 4, Z * 4));
    return [X * k * 1.2, Y * k * (0.52 + 0.16 * (i * 7 % 5) / 5), Z * k * 0.88];
  }, { nu: 18, nv: 10, gi: false, ciclo: true, uvp: (p, u, v) => [u * q * 5 + i * 0.37, v * q * 2.6 + i * 0.61] });
}
async function canteiro({ w = 1.2, d = 0.34, h = 0.34, cor = "#46494d" } = {}) {
  const Q = await reais("r_samamb_b", "r_samamb_a", "r_cala_a", "r_antur_c", "r_arbu_a", "r_rosca_d"), m = new Molde("cant" + round(w * 100)), r = alea(17), y = h - 0.045;
  m.L = 0.13;
  for (const s of [-1, 1]) {
    m.caixa("cx", [w, h - 0.03, 0.022], [0, 0.03 + (h - 0.03) / 2, s * (d / 2 - 0.011)], { r: 4e-3, s: 3 });
    m.caixa("cx", [0.022, h - 0.03, d - 0.044], [s * (w / 2 - 0.011), 0.03 + (h - 0.03) / 2, 0], { r: 3e-3, s: 3 });
  }
  m.caixa("pe", [w - 0.1, 0.03, d - 0.1], [0, 0.015, 0], { r: 2e-3, gi: false });
  m.caixa("led_v", [w - 0.12, 4e-3, 8e-3], [0, 0.027, d / 2 - 0.045], { r: 1e-3, gi: false });
  const ch = (x, z) => y + 0.012 * ruido(x * 7, z * 9, 2) + 4e-3 * ruido(x * 40, z * 40, 1);
  m.superficie("terra", (u, v) => {
    const x = (u - 0.5) * (w - 0.044), z = (0.5 - v) * (d - 0.044);
    return [x, ch(x, z), z];
  }, { nu: 70, nv: 20, gu: round(w * 16), gv: 6, esc: [w, d] });
  for (let i = 0; i < w * 70; i++) {
    const x = (r() - 0.5) * (w - 0.08), z = (r() - 0.5) * (d - 0.08), q = 0.01 + 0.012 * r();
    m.em(x, ch(x, z) + q * 0.25, z, () => seixo(m, i % 3 ? "sa" : "sb", q, i), [r() * 0.4, r() * 3, 0]);
  }
  const L = [["r_arbu_a", "c4", 0.5, 1.25, 0], ["r_cala_a", "c2", 0.5, 1.15, 0.02], ["r_samamb_b", "c1", 0.62, 1, -0.01], ["r_antur_c", "c3", 0.52, 1.25, 0], ["r_samamb_b", "c1b", 0.52, 1.05, 0.02], ["r_cala_a", "c2b", 0.42, 1.2, -0.02], ["r_arbu_a", "c4", 0.42, 1.15, 0.02]], n = max(3, round(w / 0.23)), pq = (k, mt, x, z, l, al, gi) => {
    const a = Q[k], g = a.geo.boundingBox, s = l / max(g.max.x - g.min.x, g.max.z - g.min.z, k === "r_arbu_a" ? g.max.y : 0);
    m.em(x, ch(x, z) - 6e-3, z, () => m.real(mt, a, { gi }), [0, r() * 6.28, 0], [s, s * al, s]);
  };
  for (let i = 0; i < n; i++) {
    const [k, mt, l, al, dz] = L[i % L.length], x = -w / 2 + w * (i + 0.5) / n;
    pq(k, mt, x, dz, l, al, true);
    if (k === "r_arbu_a") for (const q of [-0.06, 0.05]) pq(k, mt, x + q, dz - q * 0.6, l * 0.8, al, false);
  }
  for (let i = 0; i < w * 13; i++) pq("r_rosca_d", "c5", (r() - 0.5) * (w - 0.1), (r() > 0.5 ? 1 : -1) * d * (0.22 + 0.14 * r()), 0.085 + 0.05 * r(), 1.5, false);
  m.luz({ tipo: 3, g: 5, p: [-w / 2 + 0.07, 0.022, d / 2 - 0.045], u: [w - 0.14, 0, 0], n: [0, -0.6, 0.8], a: 1, c: [1.3, 1.05, 0.7], area: w - 0.14, r: 6e-3, b: 0.012 });
  const V = (k, c, f = 0.45) => pele(Q[k], { tinge: c, f, rug: 0.9 });
  return feito(m, { ...VERDES, terra: foto("n_terra", "#2c2016", 0.55), c1: V("r_samamb_b", "#4f7a30"), c1b: V("r_samamb_b", "#6d9440"), c2: V("r_cala_a", "#4c7440"), c2b: V("r_cala_a", "#5f8a50"), c3: V("r_antur_c", "#35602e"), c4: V("r_arbu_a", "#5f8a38"), c5: V("r_rosca_d", "#6f9a3a"), cx: cor === "concreto" ? { tex: "concreto", esc: [1, 1], rug: 1.1, det: "cimento" } : frente(cor), pe: pl("#121314", 0.6), sa: foto("n_rocha", "#cfc9bd", 0.16, { rug: 0.7 }), sb: foto("n_rocha", "#857d70", 0.16, { rug: 0.7 }), led_v: { cor: "#fff", rug: 0.6, emi: "#ffd9a0", emiI: 4, grupo: 5 } }, { dim: [w, h + 0.55, d + 0.1], kg: round(w * 70) });
}
function oliveira({ alt = 1.95, vaso = "#d8ccb4" } = {}) {
  const m = new Molde("oliv"), r = alea(29);
  m.L = 0.13;
  m.revolve("vaso", [[0, 0], [0.13, 0], [0.165, 0.02], [0.215, 0.16], [0.222, 0.28], [0.205, 0.37], [0.195, 0.385], [0.182, 0.38], [0.186, 0.33]], { seg: 80, gs: 18 });
  m.superficie("terra", (u, v) => {
    const a = u * 2 * PI, q = v * 0.187;
    return [cos(a) * q, 0.335 + 6e-3 * ruido(cos(a) * q * 40, sin(a) * q * 40), -sin(a) * q];
  }, { nu: 48, nv: 10, ciclo: true });
  for (let i = 0; i < 60; i++) {
    const a = r() * 6.28, q = 0.17 * sqrt(r());
    m.em(cos(a) * q, 0.343, sin(a) * q, () => seixo(m, i % 4 ? "sa" : "sb", 0.01 + 9e-3 * r(), i), [r() * 0.4, r() * 3, 0]);
  }
  const y0 = 0.32, yt = y0 + (alt - 0.32) * 0.42, fim = [];
  m.tubo("casca", [[0.02, y0, 0], [-0.03, y0 + 0.18, 0.02], [0.025, y0 + 0.38, -0.015], [0, yt, 0]], (t) => (0.036 - 0.012 * t) * (1 + 0.14 * sin(t * 13) + 0.07 * sin(t * 29)) + 0.022 * exp_(-t * 16), { n: 70, lados: 26, gi: true });
  const ramo = (p, v, l, e, g) => {
    const q = [p[0] + v[0] * l, p[1] + v[1] * l, p[2] + v[2] * l], c = [(p[0] + q[0]) / 2 + (r() - 0.5) * l * 0.22, (p[1] + q[1]) / 2 + l * 0.05, (p[2] + q[2]) / 2 + (r() - 0.5) * l * 0.22];
    m.tubo("casca", [p, c, q], (t) => e * (1 - 0.45 * t), { n: 12, lados: 9, gi: false });
    if (g) for (let i = 0; i < (g > 1 ? 3 : 2); i++) {
      const a = r() * 6.28, s = 0.55 + 0.4 * r(), w = [v[0] * 0.7 + cos(a) * s, v[1] * 0.7 + 0.22, v[2] * 0.7 + sin(a) * s], L = Math.hypot(...w);
      ramo(q, w.map((x) => x / L), l * (0.68 + 0.12 * r()), e * 0.58, g - 1);
    }
    if (g < 2) fim.push([p, c, q]);
  };
  const R = (alt - yt) * 0.4;
  for (let i = 0; i < 7; i++) {
    const a = i * 2.399 + r() * 0.4, ab = 0.35 + 0.45 * (i % 3) / 2, v = [cos(a) * ab, 0.85, sin(a) * ab], L = Math.hypot(...v);
    ramo([0, yt - 0.02, 0], v.map((x) => x / L), R * (0.62 + 0.3 * r()), 0.015, 3);
  }
  for (const [a, b, c] of fim) for (let k = 0; k < 15; k++) {
    const t = 0.1 + 0.9 * (k + r() * 0.6) / 15, q = (1 - t) ** 2, s = 2 * t * (1 - t), z = t * t, p = [0, 1, 2].map((i) => a[i] * q + b[i] * s + c[i] * z), g = r() * 6.28;
    m.em(...p, () => lamina(m, k % 3 ? "escura" : "prata", { L: 0.05 + 0.026 * r(), W: 0.0135, f: (v) => sin(PI * min(1, v * 0.95 + 0.05)) ** 0.6, arco: 0.3, concha: 0.3, nu: 2, nv: 5 }), [-0.3 + 1.1 * (r() - 0.5), g, r() - 0.5]);
  }
  for (let i = 0; i < 26; i++) {
    const [, b, c] = fim[floor(r() * fim.length)];
    m.em(b[0] * 0.4 + c[0] * 0.6, b[1] * 0.4 + c[1] * 0.6 - 0.02, b[2] * 0.4 + c[2] * 0.6, () => m.esfera("azei", 85e-4, { seg: 12, gi: false }), 0, [0.85, 1.25, 0.85]);
  }
  return feito(m, { ...VERDES, escura: { cor: "#5d6f4a", rug: 0.5, det: "couro", dupla: 1 }, terra: foto("n_terra", "#2c2016", 0.5), casca: foto("n_casca", "#85786a", [0.42, 0.3], { nor: 1.4, veio: "y" }), vaso: { tex: "travertino", cor: vaso, esc: [0.9, 0.9], rug: 1, det: "cimento", detA: 0.7 }, sa: foto("n_rocha", "#cfc9bd", 0.16, { rug: 0.7 }), sb: foto("n_rocha", "#8d8372", 0.16, { rug: 0.7 }), azei: { cor: "#3c4228", rug: 0.3, f0: 0.05 } }, { dim: [0.95, alt, 0.95], kg: 38 });
}
async function horta({ w = 0.6, h = 1.8, d = 0.4, cor = "#1c1d1f" } = {}) {
  const Q = await reais("r_rosca_a", "r_rosca_d", "r_samamb_a", "r_cala_c"), m = new Molde("horta"), r = alea(44);
  m.L = 0.14;
  const n = 4, e = 0.022, y0 = 0.16, ha = (h - y0 - 0.06) / n;
  for (const s of [-1, 1]) m.caixa("fr", [e, h, d - 0.03], [s * (w / 2 - e / 2), h / 2, -0.015], { r: 3e-3, s: 3, veio: "y" });
  m.caixa("fr", [w - 2 * e, h, 0.012], [0, h / 2, -d / 2 + 6e-3], { r: 0, s: 0 });
  m.caixa("fr", [w - 2 * e, 0.05, d - 0.03], [0, h - 0.025, -0.015], { r: 2e-3 });
  m.caixa("fr", [w - 2 * e, y0, d - 0.03], [0, y0 / 2, -0.015], { r: 2e-3 });
  m.caixa("br", [w - 2 * e - 2e-3, h - y0 - 0.06, 3e-3], [0, y0 + (h - y0 - 0.06) / 2, -d / 2 + 0.014], { r: 0, s: 0, L: 0.12 });
  for (let j = 0; j < n; j++) {
    const y = y0 + j * ha;
    m.caixa("br", [w - 2 * e, 0.055, d - 0.07], [0, y + 0.0275, -0.02], { r: 4e-3, s: 3, L: 0.12 });
    for (let i = 0; i < 8; i++) {
      const x = (i % 4 - 1.5) * 0.125, z = -0.02 + (i < 4 ? -0.075 : 0.075);
      m.em(x, y + 0.055, z, () => {
        m.cilindro("copo", 0.024, 6e-3, { gi: false, seg: 24 });
        const k = (i + j * 3) % 4;
        const [q, mt, l, al] = j === 3 || k === 3 ? ["r_samamb_a", "ho3", 0.15, 1] : k === 0 ? ["r_rosca_d", "ho1", 0.15, 1.35] : k === 1 ? ["r_rosca_d", "ho2", 0.14, 1.35] : ["r_cala_c", "ho4", 0.125, 1.1], a = Q[q], g = a.geo.boundingBox, s = l * (0.85 + 0.3 * r()) / max(g.max.x - g.min.x, g.max.z - g.min.z);
        for (const o of q === "r_rosca_d" ? [0, 2.1] : [0, 1.7, 3.3]) m.em(o ? 0.012 * cos(o) : 0, 0, o ? 0.012 * sin(o) : 0, () => m.real(mt, a, { gi: false }), [0, r() * 6.28 + o, 0], [s * (o ? 0.75 : 1), s * al * (o ? 1.25 : 1), s * (o ? 0.75 : 1)]);
      });
    }
    const yl = y + ha - 0.01;
    m.caixa("led_h", [w - 2 * e - 0.04, 6e-3, 0.03], [0, yl, -0.02], { r: 1e-3, gi: false });
    m.luz({ tipo: 0, g: 5, p: [0, yl - 5e-3, -0.02], u: [w / 2 - 0.05, 0, 0], v: [0, 0, 0.03], n: [0, -1, 0], c: [4.6, 3.7, 4.5], area: (w - 0.1) * 0.06, r: 6e-3 });
  }
  m.no("porta", [-w / 2 + 4e-3, h / 2, d / 2 - 0.022], () => m.em(w / 2 - 4e-3, 0, 0, () => {
    const H = h - 0.02, f = retangulo(w - 8e-3, H, 4e-3);
    furo(f, 0, (y0 - 0.06) / 2, w - 0.07, H - y0 + 0.01, 3e-3);
    m.extrude("fr", f, 0.018, { b: 1e-3, L: 0.16 });
    m.caixa("vidro", [w - 0.066, H - y0 + 0.014, 5e-3], [0, (y0 - 0.06) / 2, 9e-3], { r: 5e-4, s: 1, gi: false });
    m.caixa("perf", [0.012, 0.36, 0.02], [w / 2 - 0.03, 0.05, 0.03], { r: 4e-3, s: 4, gi: false });
  }));
  m.em(w * 0.27, 0.105, d / 2 + 5e-4, () => {
    m.caixa("tela", [0.06, 0.018, 8e-4], [0, 0, 0], { r: 2e-4, gi: false });
  });
  const p = feito(m, { ...VERDES, fr: frente(cor), br: pl("#e9ebea", 0.35), copo: pl("#2a2c2e", 0.5), ho1: pele(Q.r_rosca_d, { tinge: "#8fbf45", f: 0.75, rug: 0.9 }), ho2: pele(Q.r_rosca_d, { tinge: "#6e2f3c", f: 0.8, rug: 0.9 }), ho3: pele(Q.r_samamb_a, { tinge: "#6fa53a", f: 0.5, rug: 0.9 }), ho4: pele(Q.r_cala_c, { tinge: "#3f8a34", f: 0.6, rug: 0.9 }), alface: { cor: "#86b84a", rug: 0.42, det: "couro", dupla: 1, emi: "#5b8a2a", emiI: 0.05, grupo: 5 }, alfr: { cor: "#7a3a46", rug: 0.42, det: "couro", dupla: 1 }, led_h: { cor: "#fff", rug: 0.6, emi: "#ffe9fb", emiI: 5, grupo: 5 }, vidro: { cor: "#eef6f4", rug: 0.012, vidro: 1, op: 0.06 }, perf: metal("#2a2b2d", 0.35), tela: { cor: "#05080a", rug: 0.05, emi: "#7fe0b0", emiI: 0.8, grupo: 5 } }, { dim: [w, h, d], kg: 48 });
  return abreFecha(p, [{ no: "porta", e: "y", max: -1.75 }]);
}
async function jardimSuspenso({ w = 1.4, d = 0.36, desce = 0.72, cor = "#1b1c1e" } = {}) {
  const Q = await reais("r_samamb_a", "r_samamb_b", "r_cala_c"), m = new Molde("jsus" + round(w * 100)), r = alea(51), y = -desce;
  m.L = 0.14;
  for (const s of [-1, 1]) for (const q of [-1, 1]) m.tubo("mt", [[s * (w / 2 - 0.02), 0, q * (d / 2 - 0.015)], [s * (w / 2 - 0.02), y, q * (d / 2 - 0.015)]], 6e-3, { reto: true, lados: 12, gi: false });
  for (const s of [-1, 1]) {
    m.caixa("mt", [w, 0.025, 0.014], [0, y, s * (d / 2 - 7e-3)], { r: 2e-3, s: 2 });
    m.caixa("mt", [0.014, 0.025, d - 0.028], [s * (w / 2 - 7e-3), y, 0], { r: 2e-3, s: 2 });
  }
  for (let i = 1; i < 9; i++) m.caixa("mt", [6e-3, 6e-3, d - 0.028], [-w / 2 + w * i / 9, y - 6e-3, 0], { r: 1e-3, gi: false });
  m.caixa("mad", [w - 0.03, 0.018, d - 0.03], [0, y + 6e-3, 0], { r: 2e-3, s: 2, veio: "x" });
  m.caixa("perfl", [w - 0.12, 0.018, 0.03], [0, y - 0.018, 0], { r: 2e-3, gi: false });
  m.caixa("led_v", [w - 0.13, 3e-3, 0.02], [0, y - 0.0275, 0], { r: 1e-3, gi: false });
  const n = round(w / 0.23);
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + w * (i + 0.5) / n, z = (i % 2 ? 1 : -1) * 0.055;
    m.em(x, y + 0.015, z, () => {
      const R = 0.06 + 0.01 * r();
      m.revolve(i % 3 === 1 ? "vb" : "vt", [[0, 0], [R * 0.72, 0], [R * 0.95, 0.075], [R, 0.085], [R * 0.97, 0.092], [R * 0.88, 0.09], [R * 0.86, 0.08]], { seg: 40, gs: 8 });
      m.cilindro("terra", R * 0.86, 4e-3, { y: 0.076, gi: false });
      m.em(0, 0.082, 0, () => {
        const k = i % 3;
        if (k === 0) {
          pende(m, r, { n: 5, L: 0.46, mat: "clara", W: 0.034, fora: 0.1 });
          m.em(0, 0, 0, () => pende(m, r, { n: 5, L: 0.4, mat: "folha", W: 0.034, fora: 0.1 }), [0, PI, 0]);
          tufo(m, r, { n: 7, L: 0.09, W: 0.05, mat: "clara" });
        } else {
          const a = Q[k === 1 ? "r_samamb_b" : "r_cala_c"], g = a.geo.boundingBox, s = (k === 1 ? 0.52 : 0.34) / (g.max.x - g.min.x);
          m.em(0, -0.012, 0, () => m.real(k === 1 ? "c1" : "c2", a, { gi: false }), [0, r() * 6.28, 0], [s, s * (k === 1 ? 0.9 : 1.1), s]);
        }
      });
    });
  }
  m.luz({ tipo: 0, g: 5, p: [0, y - 0.031, 0], u: [w / 2 - 0.07, 0, 0], v: [0, 0, 0.02], n: [0, -1, 0], c: [13, 11, 8], area: (w - 0.14) * 0.04, r: 6e-3 });
  return feito(m, { ...VERDES, mt: pl(cor, 0.4), c1: pele(Q.r_samamb_b, { tinge: "#557f34", f: 0.45, rug: 0.9 }), c2: pele(Q.r_cala_c, { tinge: "#4c7440", f: 0.45, rug: 0.9 }), terra: foto("n_terra", "#2c2016", 0.4), mad: { tex: "nogueira", esc: [1.2, 0.6], rug: 1, det: "madeira" }, perfl: pl(cor, 0.4), led_v: { cor: "#fff", rug: 0.6, emi: "#ffe2b4", emiI: 5, grupo: 5 }, vt: { tex: "concreto", cor: "#c07a52", esc: [0.5, 0.5], rug: 1.1, det: "cimento", detA: 0.8 }, vb: { tex: "granilite", cor: "#f2efe8", esc: [0.5, 0.5], rug: 0.9 } }, { dim: [w, desce + 0.24, d + 0.16], kg: 16 });
}
function adega({ w = 0.6, h = 1.8, d = 0.56, cor = "#1c1d1f" } = {}) {
  const m = new Molde("adega" + round(h * 100)), r = alea(3), e = 0.024;
  m.L = 0.14;
  for (const s of [-1, 1]) m.caixa("fr", [e, h, d - 0.04], [s * (w / 2 - e / 2), h / 2, -0.02], { r: 3e-3, s: 3, veio: "y" });
  m.caixa("int", [w - 2 * e, h, 0.014], [0, h / 2, -d / 2 + 7e-3], { r: 0, s: 0 });
  for (const [y, q] of [[h - 0.03, 0.06], [0.05, 0.1]]) m.caixa("fr", [w - 2 * e, q, d - 0.04], [0, y, -0.02], { r: 2e-3 });
  for (const s of [-1, 1]) m.caixa("int", [4e-3, h - 0.16, d - 0.07], [s * (w / 2 - e - 2e-3), h / 2 + 0.02, -0.02], { r: 0, s: 0, L: 0.14 });
  const n = floor((h - 0.24) / 0.145), R = 0.0375, JP = floor(n / 2) + 1;
  for (let j = 0; j < n; j++) {
    const y = 0.135 + j * 0.145;
    if (j > JP && j < JP + 3) continue;
    if (j === JP) {
      m.caixa("ripa", [w - 2 * e - 8e-3, 0.018, d - 0.1], [0, y + 9e-3, -0.01], { r: 2e-3, s: 3, veio: "x", L: 0.1 });
      for (const [i, x] of [-0.2, -0.1, 0, 0.1, 0.2].entries()) {
        const k = ["gv", "gb", "gv", "gr", "gb"][i], a0 = (r() - 0.5) * 0.5;
        m.em(x, y + 0.018, 0.13, () => {
          m.revolve(k, [[0, 6e-3], [R * 0.8, 0], [R * 0.96, 4e-3], [R, 0.014], [R, 0.185], [R * 0.86, 0.215], [0.015, 0.255], [0.0142, 0.3], [0.0155, 0.301], [0.0155, 0.312], [0, 0.313]], { seg: 44, gs: 8, L: 0.08 });
          m.revolve(["c1", "c2", "c3"][i % 3], [[0.0152, 0.252], [0.0148, 0.3], [0.0163, 0.301], [0.0163, 0.313], [0, 0.3138]], { seg: 32, gi: false });
          m.superficie("rot", (u, v) => {
            const a = E + (0.5 - u) * 2.1;
            return [cos(a) * (R + 4e-4), 0.055 + 0.098 * v, sin(a) * (R + 4e-4)];
          }, { nu: 18, nv: 2, gi: false, uvp: (_, u, v) => [(i % 4 + 0.02 + 0.96 * u) / 4, 1 - v] });
        }, [0, a0, 0]);
        m.em(x + 0.03, y + 0.018, -0.05, () => {
          m.revolve(k, [[0, 0], [R, 4e-3], [R, 0.185], [R * 0.86, 0.215], [0.015, 0.255], [0.0155, 0.312], [0, 0.313]], { seg: 28, gi: false });
        }, 0);
      }
      continue;
    }
    for (const z of [-0.18, -0.02, 0.16]) m.caixa("ripa", [w - 2 * e - 8e-3, 0.014, 0.026], [0, y, z], { r: 3e-3, s: 3, veio: "x", L: 0.2 });
    m.caixa("ripa", [w - 2 * e - 8e-3, 0.026, 0.016], [0, y, d / 2 - 0.075], { r: 3e-3, s: 3, veio: "x" });
    for (let i = 0; i < 5; i++) {
      if (r() < 0.12) continue;
      const x = (i - 2) * 0.104, k = ["gv", "gv", "gb", "gr"][floor(r() * 4)];
      m.em(x, y + 7e-3 + R, d / 2 - 0.065, () => {
        m.revolve(k, [[0, -0.3], [R * 0.93, -0.3], [R, -0.29], [R, -0.115], [R * 0.86, -0.085], [0.015, -0.045], [0.0142, 0], [0.0155, 1e-3], [0.0155, 0.012], [0.0135, 0.013], [0, 0.013]], { seg: 32, gi: false });
        m.revolve(["c1", "c2", "c3"][floor(r() * 3)], [[0.0152, -0.046], [0.0148, 5e-4], [0.0163, 1e-3], [0.0163, 0.013], [0, 0.0138]], { seg: 28, gi: false });
      }, [E, 0, 0]);
    }
  }
  for (const s of [-1, 1]) {
    m.caixa("led_v", [4e-3, h - 0.24, 8e-3], [s * (w / 2 - e - 7e-3), h / 2 + 0.02, d / 2 - 0.062], { r: 1e-3, gi: false });
    m.luz({ tipo: 3, g: 5, p: [s * (w / 2 - e - 0.012), 0.16, d / 2 - 0.066], u: [0, h - 0.26, 0], n: [-s * 0.8, 0, -0.6], a: 1, c: [0.62, 0.48, 0.32], area: h - 0.26, r: 5e-3, b: 0.012 });
  }
  m.no("porta", [-w / 2 + 4e-3, h / 2, d / 2 - 0.032], () => m.em(w / 2 - 4e-3, 0, 0, () => {
    const H = h - 0.012, f = retangulo(w - 6e-3, H, 4e-3);
    furo(f, 0, 0.015, w - 0.086, H - 0.12, 3e-3);
    m.extrude("fr", f, 0.022, { b: 1e-3, L: 0.16 });
    m.caixa("fume", [w - 0.08, H - 0.114, 6e-3], [0, 0.015, 0.012], { r: 5e-4, s: 1, gi: false });
    m.caixa("perf", [0.014, h * 0.42, 0.022], [w / 2 - 0.026, 0, 0.036], { r: 5e-3, s: 4, gi: false });
    m.caixa("tela", [0.054, 0.02, 1e-3], [0, H / 2 - 0.024, 0.0228], { r: 2e-4, gi: false });
  }));
  const p = feito(m, { fr: frente(cor), int: pl("#101113", 0.5), ripa: { tex: "nogueira", esc: [1.2, 0.6], rug: 1, det: "madeira" }, gv: { cor: "#10180f", rug: 0.07, f0: 0.06 }, gb: { cor: "#8a9a52", rug: 0.08, f0: 0.06 }, gr: { cor: "#160c0c", rug: 0.07, f0: 0.06 }, rot: { tex: "vinhos", cor: "#fff", esc: [1, 1], rug: 0.7 }, c1: metal("#7c1f2a", 0.38), c2: metal("#b8935a", 0.35), c3: metal("#1d1e20", 0.4), led_v: { cor: "#fff", rug: 0.6, emi: "#ffd9a0", emiI: 4, grupo: 5 }, fume: { cor: "#8f969a", rug: 0.012, vidro: 1, op: 0.1 }, perf: metal("#a9abad", 0.3), tela: { cor: "#030507", rug: 0.05, emi: "#a8d8ff", emiI: 0.9, grupo: 5 } }, { dim: [w, h, d], kg: 58 });
  return abreFecha(p, [{ no: "porta", e: "y", max: -1.7 }]);
}
function painelTV({ w = 2.4, h = 2.35, cor = "#c8a77c", cor2 = "#46494d", lados = true } = {}) {
  const m = new Molde("ptv" + round(w * 100)), d = 0.045, A = [], y1 = h;
  m.L = 0.16;
  const wl = lados ? min(0.46, w * 0.19) : 0, xi = w / 2 - wl;
  m.caixa("md2", [2 * xi, h - 0, 0.022], [0, h / 2, 0.011 + 0.018], { r: 1e-3, L: 0.2, veio: "x" });
  for (const s of lados ? [-1, 1] : []) {
    const n = round(wl / 0.034);
    m.caixa("fun", [wl, h, 0.012], [s * (xi + wl / 2), h / 2, 6e-3], { r: 0, s: 0, L: 0.2 });
    for (let i = 0; i < n; i++) m.caixa("md", [0.021, h, 0.028], [s * (xi + 0.017 + i * (wl - 0.034 + 0.013) / (n - 1)), h / 2, 0.026], { r: 15e-4, s: 2, L: 0.3, veio: "y", faces: "xXyYZ" });
    m.caixa("led_v", [6e-3, h - 0.04, 6e-3], [s * (xi + 1e-3), h / 2, 0.016], { r: 1e-3, gi: false });
    m.luz({ tipo: 3, g: 4, p: [s * (xi + 4e-3), 0.03, 0.02], u: [0, h - 0.06, 0], n: [s * 0.75, 0, 0.66], a: 1, c: [0.85, 0.68, 0.45], area: h - 0.06, r: 6e-3, b: 0.012 });
  }
  const yb = 0.24, hg = 0.3, dg = 0.36, q = (w - 0.03) / 3;
  m.caixa("md", [w, 0.02, dg], [0, yb + hg - 0.01, 0.04 + dg / 2], { r: 15e-4, s: 3, L: 0.12, veio: "x" });
  m.caixa("md", [w, 0.018, dg], [0, yb + 9e-3, 0.04 + dg / 2], { r: 15e-4, s: 3, L: 0.12, veio: "x" });
  for (const s of [-1, 1]) m.caixa("md", [0.018, hg - 0.036, dg], [s * (w / 2 - 9e-3), yb + hg / 2, 0.04 + dg / 2], { r: 15e-4, s: 2, L: 0.12, veio: "y" });
  m.caixa("fun", [w - 0.036, hg - 0.036, 0.01], [0, yb + hg / 2, 0.045], { r: 0, s: 0 });
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * q;
    m.no("g" + i, [x, yb + hg / 2, 0.04 + dg - 0.012], () => {
      m.caixa("md", [q - 5e-3, hg - 0.044, 0.019], [0, 0, 0], { r: 14e-4, s: 3, L: 0.12, veio: "x" });
      m.caixa("fun", [q - 0.05, 0.1, 8e-3], [0, -0.06, -0.29], { r: 1e-3, gi: false });
      for (const s of [-1, 1]) m.caixa("fun", [8e-3, 0.12, 0.29], [s * (q / 2 - 0.03), -0.05, -0.15], { r: 1e-3, gi: false });
      m.caixa("fun", [q - 0.06, 6e-3, 0.29], [0, -0.11, -0.15], { r: 1e-3, gi: false });
    });
    A.push({ no: "g" + i, e: "pz", at: 0.12 * i, max: 0.26 });
  }
  m.caixa("led_v", [w - 0.1, 4e-3, 8e-3], [0, yb - 2e-3, 0.1], { r: 1e-3, gi: false });
  m.luz({ tipo: 3, g: 4, p: [-w / 2 + 0.06, yb - 6e-3, 0.1], u: [w - 0.12, 0, 0], n: [0, -0.9, -0.3], a: 1, c: [1.2, 0.96, 0.64], area: w - 0.12, r: 6e-3, b: 0.012 });
  void d;
  void y1;
  return abreFecha(feito(m, { md: frente(cor), md2: frente(cor2), fun: pl("#141516", 0.7), led_v: { cor: "#fff", rug: 0.6, emi: "#ffd9a0", emiI: 4.4, grupo: 4 } }, { dim: [w, h, 0.4], kg: round(w * 32) }), A);
}
async function pachira({ alt = 1.9, vaso = "#8d8a84" } = {}) {
  const Q = await reais("r_pachira_t", "r_pachira_f"), m = new Molde("pachi" + round(alt * 100)), r = alea(9), hv = 0.36, R = 0.2, s = (alt - hv + 0.05) / 1.886;
  m.L = 0.13;
  m.superficie("vaso", (u, v) => {
    const a = u * 2 * PI, k = R * (0.8 + 0.2 * v), n = 5, q = (abs(cos(a)) ** n + abs(sin(a)) ** n) ** (-1 / n);
    return [cos(a) * q * k, hv * v, -sin(a) * q * k];
  }, { nu: 80, nv: 12, gu: 16, gv: 4, ciclo: true, esc: [1.4, hv] });
  m.superficie("vaso", (u, v) => {
    const a = u * 2 * PI, k = R * (1 - 0.09 * min(1, v * 3)), n = 5, q = (abs(cos(a)) ** n + abs(sin(a)) ** n) ** (-1 / n);
    return [cos(a) * q * k, hv + 4e-3 * sin(min(1, v * 3) * PI) - 0.05 * max(0, v - 0.33) / 0.67, -sin(a) * q * k];
  }, { nu: 80, nv: 9, gi: false, ciclo: true });
  m.superficie("terra", (u, v) => {
    const a = u * 2 * PI, n = 5, q = (abs(cos(a)) ** n + abs(sin(a)) ** n) ** (-1 / n) * v * R * 0.9;
    return [cos(a) * q, hv - 0.038 + 6e-3 * ruido(cos(a) * q * 30, sin(a) * q * 30), -sin(a) * q];
  }, { nu: 48, nv: 10, ciclo: true });
  for (let i = 0; i < 70; i++) {
    const x = (r() - 0.5) * R * 1.7, z = (r() - 0.5) * R * 1.7;
    if (abs(x) + abs(z) < 0.05) continue;
    m.em(x, hv - 0.034, z, () => seixo(m, i % 4 ? "sa" : "sb", 0.01 + 9e-3 * r(), i), [r() * 0.4, r() * 3, 0]);
  }
  m.em(-0.03 * s, hv - 0.045, 0.06 * s, () => {
    m.em(0.0627 * s, 0, -0.093 * s, () => m.real("tronco", Q.r_pachira_t), 0, [s, s, s]);
    m.em(0.0327 * s, 0.2533 * s, -0.0924 * s, () => m.real("folhas", Q.r_pachira_f), 0, [s, s, s]);
  });
  return feito(m, { tronco: pele(Q.r_pachira_t), folhas: pele(Q.r_pachira_f, { tinge: "#4f7a34", f: 0.35, rug: 0.9, dupla: 1 }), terra: foto("n_terra", "#2c2016", 0.4), vaso: { tex: "concreto", cor: vaso, esc: [0.8, 0.8], rug: 1.1, det: "cimento" }, sa: foto("n_rocha", "#cfc9bd", 0.16, { rug: 0.7 }), sb: foto("n_rocha", "#8d8372", 0.16, { rug: 0.7 }) }, { dim: [1.05 * s, alt, 1 * s], kg: 34 });
}
export {
  adega,
  aquario,
  aquarioMar,
  aquarioRio,
  canteiro,
  horta,
  jardimSuspenso,
  oliveira,
  pachira,
  painelTV,
  paredeAgua,
  paredeVerde
};
