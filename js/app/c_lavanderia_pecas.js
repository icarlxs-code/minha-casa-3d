import {
  Armario,
  DOBRA,
  balanca,
  penduradas,
  pilhaDe
} from "./c_pecas_roupas.js";
import {
  abreFecha
} from "./c_cozinha_movel.js";
import {
  escreve,
  feito,
  marca
} from "./c_pecas_marcas.js";
import {
  M_AGUA,
  jato
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  ruido
} from "./c_nucleo_malha.js";

// v2/js/lavanderia/pecas.js
var PI = Math.PI;
var H2 = PI / 2;
var { cos, sin, abs, pow, max, min } = Math;
var M_LAV = { louca: { cor: "#f1efe9", rug: 0.1, f0: 0.05, det: "polido", detA: 0.15 }, cr: { cor: "#d2d5d8", rug: 0.14, met: 1, det: "polido" }, ferro_br: { cor: "#e9e9e6", rug: 0.36, det: "pintura", detA: 0.5 }, ponta: { cor: "#1d1e20", rug: 0.7, det: "plastico" }, verde_ag: { cor: "#4fa39a", rug: 0.95, det: "linho", pelo: 0.4, dupla: 1 }, esp_am: { cor: "#e3b32a", rug: 0.95, det: "cimento" }, esp_vd: { cor: "#1f6a45", rug: 0.98, det: "laco", pelo: 0.4 }, ...M_AGUA };
var anel = (m, mat, N, o = {}) => m.superficie(mat, (u, v) => {
  const t = u * 2 * PI, k = v * (N.length - 1), i = min(N.length - 2, Math.floor(k)), f = k - i, p = N[i].map((x, j) => x + (N[i + 1][j] - x) * f), c = cos(t), s = sin(t), r = pow(pow(abs(c), p[3]) + pow(abs(s), p[3]), -1 / p[3]);
  return [c * r * p[0], p[2], -s * r * p[1] + (p[4] || 0)];
}, { nu: 96, nv: (N.length - 1) * (o.q || 4), gu: o.gu || 16, gv: o.gv || 10, ciclo: true, ...o });
function tanque({ w = 0.52, d = 0.44, h = 0.86, cor = "#f1efe9", coluna = true, torneira = true, cozinha = null, mtl = null, gab = null } = {}) {
  const m = new Molde("tanque"), a = w / 2, b = d / 2, Y = h, f = h - 0.255;
  m.L = 0.1;
  anel(m, "louca", [[0.05, 0.05, f - 0.03, 2.4, -0.02], [a * 0.55, b * 0.55, f - 0.03, 3, -0.02], [a * 0.7, b * 0.7, f - 5e-3, 4, -0.01], [a * 0.84, b * 0.84, f + 0.09, 5, 0], [a * 0.95, b * 0.95, Y - 0.075, 7, 0], [a - 3e-3, b - 3e-3, Y - 0.05, 9, 0], [a, b, Y - 0.036, 9, 0], [a, b, Y - 8e-3, 9, 0], [a - 4e-3, b - 4e-3, Y, 9, 0], [a - 0.02, b - 0.02, Y + 1e-3, 8, 0], [a - 0.034, b - 0.052, Y - 4e-3, 7, 0.016], [a - 0.046, b - 0.066, Y - 0.03, 6, 0.018], [a - 0.06, b - 0.08, Y - 0.12, 5, 0.014], [a - 0.085, b - 0.1, f + 0.05, 4.2, 8e-3], [a - 0.13, b - 0.135, f + 0.026, 3.4, 0], [0.03, 0.03, f + 0.018, 2.2, -0.02]], { q: 5 });
  m.superficie("louca", (u, v) => {
    const x = (u - 0.5) * (w - 0.2), k = 0.5 + 0.5 * cos(v * 11 * 2 * PI), y = Y - 0.04 - v * 0.145;
    return [x, y, b - 0.078 - v * 0.06 - 0 + 45e-4 * k * sin(min(1, u * 14, (1 - u) * 14) * H2) - 4e-3];
  }, { nu: 20, nv: 150, gu: 6, gv: 5, inv: true });
  m.em(0, f + 0.0195, -0.02, () => {
    m.revolve("cr", [[0.026, 0], [0.028, 2e-3], [0.026, 4e-3], [0.01, 25e-4]], { seg: 44, gi: false });
    m.cilindro("furo", 0.01, 28e-4, { seg: 28, gi: false });
  });
  if (gab) {
    const g = gab, W = w - 0.03, Dg = d - 0.05, H = Y - 0.095;
    m.caixa("corpo", [W, H - 0.1, Dg], [0, 0.1 + (H - 0.1) / 2, -0.012], { r: 2e-3, L: 0.12 });
    m.caixa("pe_g", [W - 0.06, 0.1, Dg - 0.06], [0, 0.05, -0.02], { r: 2e-3 });
    for (const s of [-1, 1]) m.no("p" + (s < 0 ? "e" : "d"), [s * W / 2, 0.115 + (H - 0.13) / 2, Dg / 2 - 0.012], () => {
      m.caixa("porta", [W / 2 - 4e-3, H - 0.13, 0.018], [-s * (W / 4), 0, 0.0105], { r: 15e-4, s: 3, L: 0.12 });
      m.caixa("pux", [0.01, 0.16, 0.016], [-s * (W / 2 - 0.035), (H - 0.13) / 2 - 0.13, 0.027], { r: 3e-3, gi: false });
    });
    m.g_ = g;
  } else if (coluna) anel(m, "louca", [[0.02, 0.02, 0, 2.2, -0.05], [0.105, 0.092, 0, 3, -0.05], [0.108, 0.095, 0.01, 3, -0.05], [0.092, 0.082, 0.1, 2.8, -0.05], [0.08, 0.074, 0.34, 2.6, -0.05], [0.092, 0.086, f - 0.1, 2.6, -0.045], [0.125, 0.115, f - 0.02, 2.8, -0.035], [0.135, 0.12, f + 0.01, 3, -0.03]], { q: 6 });
  if (torneira) {
    const y = Y + 0.27, zp = -b;
    m.em(0, y, zp, () => {
      m.em(0, 0, 0, () => m.revolve("cr", [[0.03, 0], [0.03, 4e-3], [0.02, 9e-3], [0.0125, 0.01]], { seg: 48, gi: false }), [H2, 0, 0]);
      m.tubo("cr", [[0, 0, 6e-3], [0, 0, 0.075], [0, 1e-3, 0.105], [0, -0.012, 0.128], [0, -0.042, 0.134]], (t) => 0.0125 - 2e-3 * t, { n: 60, lados: 30, gi: false });
      m.em(0, 0, 0.062, () => {
        m.revolve("cr", [[0.0165, -0.016], [0.0175, -0.012], [0.0175, 0.012], [0.013, 0.02], [85e-4, 0.03], [85e-4, 0.044]], { seg: 40, gi: false });
        for (let i = 0; i < 4; i++) m.em(0, 0.046, 0, () => m.tubo("cr", [[0, 0, 0], [0.03, 4e-3, 0]], (t) => 5e-3 + 22e-4 * t, { n: 8, lados: 16, gi: false }), [0, i * H2, 0]);
      });
    });
    jato(m, "ag", { p: [0, y - 0.043, zp + 0.134], y1: f + 0.024, r: 55e-4, bate: 0.035, q: 16 });
  }
  const p = feito(m, { ...M_LAV, louca: { ...M_LAV.louca, cor }, furo: { cor: "#0c0d0e", rug: 0.8 }, ...mtl ? { cr: { cor: mtl, rug: 0.35, met: /^#1/.test(mtl) ? 0.2 : 1, det: "polido" } } : {}, ...gab ? { corpo: { cor: gab, rug: 0.5, det: "pintura" }, porta: { cor: gab, rug: 0.46, det: "pintura" }, pe_g: { cor: "#1c1d1f", rug: 0.7 }, pux: { cor: mtl || "#1a1b1c", rug: 0.4, met: 0.3 } } : {} }, { dim: [w, Y + (torneira ? 0.33 : 0), d], kg: 22 });
  if (gab) abreFecha(p, [{ no: "pe", e: "y", max: -1.7 }, { no: "pd", e: "y", max: 1.7 }]);
  return torneira ? comAgua0(p) : p;
}
var comAgua0 = (p) => {
  p.on = false;
  const a0 = p.aoVivo;
  let ant = -1, t = 0, u = 0;
  p.agua = 1;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false, ve = () => {
      for (let k = 0; k < 4; k++) if (it.nos["ag" + k]) it.nos["ag" + k].visible = !!p.on && k === u;
    };
    if (ant !== p.on) {
      ant = p.on;
      ve();
      return true;
    }
    if (!p.on) return o;
    t += dt;
    if (t > 0.042) {
      t = 0;
      u = (u + 1) % 4;
      ve();
      return o || "mini";
    }
    return o;
  };
  return p;
};
function lavaSeca({ marca: M = "samsung", cor = "#eceded", w = 0.6, h = 0.85, d = 0.58 } = {}) {
  const m = new Molde("lava_" + M), esc = /^#[0-4]/.test(cor), zf = d / 2 - 0.035, cy = 0.4, R = 0.235;
  m.L = 0.11;
  m.caixa("corpo", [w, h - 0.016, d - 0.075], [0, 0.016 + (h - 0.016) / 2, -0.0375], { r: 6e-3, s: 3 });
  for (const x of [-1, 1]) for (const z of [-1, 1]) m.cilindro("pre", 0.022, 0.018, { seg: 24, gi: false, b: 1e-3, y: 0 }), m.em(x * (w / 2 - 0.05), 0, z * (d / 2 - 0.09), () => m.cilindro("pre", 0.022, 0.018, { seg: 24, gi: false }));
  m.em(0, 0, zf - 0.032, () => {
    const n = 96;
    m.superficie("corpo", (u, v2) => {
      const t2 = u * 2 * PI, c = cos(t2), s = sin(t2), q = 1 / max(abs(c) / (w / 2), abs(s) / (s > 0 ? h - 0.125 - cy : cy - 0.016)), r = R - 6e-3 + (q - (R - 6e-3)) * v2;
      return [c * r, cy + s * r, 0.032];
    }, { nu: n, nv: 6, gu: 24, gv: 4, ciclo: true });
    for (const [a, b, c, e] of [[[-w / 2, 0.016, 0], [0, 0, 0.032], [0, h - 0.141, 0]], [[w / 2, 0.016, 0.032], [0, 0, -0.032], [0, h - 0.141, 0]]]) m.face("corpo", a, b, c, {});
  });
  m.caixa("painel", [w, 0.112, 0.034], [0, h - 0.069, zf - 0.017], { r: 5e-3, s: 4 });
  m.caixa("corpo", [w, 0.012, d - 0.04], [0, h - 6e-3, -0.018], { r: 4e-3, s: 3 });
  m.no("gav", [0, 0, 0], () => {
    m.caixa("painel", [0.165, 0.086, 0.012], [-w / 2 + 0.1, h - 0.069, zf + 3e-3], { r: 3e-3, s: 3 });
    m.caixa("pre", [0.1, 0.01, 4e-3], [-w / 2 + 0.1, h - 0.104, zf + 8e-3], { r: 1e-3, gi: false });
    marca(m, "log", M, M === "lg" ? 0.02 : 0.013, [-w / 2 + 0.1, h - 0.06, zf + 92e-4]);
  });
  m.no("bot", [0, h - 0.069, zf], () => {
    m.em(0, 0, 0, () => m.revolve("metal_b", [[0.036, 0], [0.036, 0.01], [0.034, 0.022], [0.031, 0.026], [0, 0.0265]], { seg: 80, gs: 20 }), [H2, 0, 0]);
    m.caixa("pre", [25e-4, 0.012, 8e-4], [0, 0.022, 0.027], { r: 2e-4, gi: false });
  });
  for (let i = 0; i < 12; i++) {
    const a = i * PI / 6;
    m.caixa(esc ? "tx_b" : "tx_p", [15e-4, 5e-3, 4e-4], [sin(a) * 0.045, h - 0.069 + cos(a) * 0.045, zf + 2e-4], { r: 1e-4, gi: false });
  }
  m.caixa("visor", [0.15, 0.052, 22e-4], [w / 2 - 0.125, h - 0.069, zf + 8e-4], { r: 1e-3, gi: false });
  m.em(w / 2 - 0.125, h - 0.069, zf + 22e-4, () => {
    escreve(m, "num", "1:28", 0.02, [-0.034, 2e-3, 0]);
    escreve(m, "num", "40", 0.01, [0.02, 0.01, 0]);
    escreve(m, "num", "1400", 8e-3, [0.05, 0.01, 0]);
    for (let i = 0; i < 5; i++) m.caixa("num", [0.012, 14e-4, 3e-4], [0 + i * 0.0155, -0.012, 0], { r: 1e-4, gi: false });
  });
  m.superficie("borr", (u, v2) => {
    const t2 = u * 2 * PI, r = R - 0.012 - 0.03 * sin(v2 * PI) * (1 + 0), z = zf - 4e-3 - v2 * 0.07;
    return [cos(t2) * r, cy + sin(t2) * r, z];
  }, { nu: 80, nv: 14, gu: 14, gv: 4, ciclo: true, inv: true });
  m.no("tam", [0, cy, 0], () => {
    const r = 0.232, z0 = zf - 0.07, z1 = -d / 2 + 0.1;
    m.superficie("tamb", (u, v2) => {
      const t2 = u * 2 * PI, k = r * (1 + 0.012 * cos(t2 * 24) * cos(v2 * 40));
      return [cos(t2) * k, sin(t2) * k, z0 + (z1 - z0) * v2];
    }, { nu: 144, nv: 40, gu: 16, gv: 6, ciclo: true, inv: true, dupla: true });
    m.em(0, 0, z1, () => m.superficie("tamb", (u, v2) => {
      const t2 = u * 2 * PI, q = r * (1 - v2);
      return [cos(t2) * q, sin(t2) * q, 0.012 * cos(t2 * 3) * sin(v2 * PI)];
    }, { nu: 72, nv: 10, gu: 12, gv: 4, ciclo: true }));
    for (let i = 0; i < 3; i++) m.em(0, 0, (z0 + z1) / 2, () => m.superficie("tamb", (u, v2) => {
      const a = (u - 0.5) * 0.4, q = r - 0.045 * pow(cos((u - 0.5) * PI), 0.8);
      return [sin(a) * q, -cos(a) * q, (v2 - 0.5) * 0.26];
    }, { nu: 20, nv: 10, gu: 4, gv: 4, dupla: true }), [0, 0, i * 2 * PI / 3]);
    const rr = alea(12);
    [["p1", 0.115, -0.07, 0.03], ["p2", 0.105, 0.06, -0.02], ["p3", 0.095, 0, 0.06], ["p4", 0.08, -0.02, -0.06], ["p1", 0.07, 0.11, 0.05]].forEach(([mt, s, x, z], k) => m.superficie(mt, (u, v2) => {
      const a = u * 2 * PI, b = (v2 - 0.5) * PI, n = 1 + 0.42 * (ruido(cos(a) * cos(b) * 2.1 + k * 7, sin(b) * 2.1, sin(a) * cos(b) * 2.1) - 0.5) + 0.17 * (ruido(cos(a) * cos(b) * 6 + k * 3, sin(b) * 6, sin(a) * cos(b) * 6) - 0.5);
      return [x + cos(a) * cos(b) * s * n * 1.2, -0.145 + k % 2 * 0.045 + sin(b) * s * n * 0.72, (z0 + z1) / 2 + z - sin(a) * cos(b) * s * n];
    }, { nu: 52, nv: 30, gu: 8, gv: 5, ciclo: true, esc: [0.5, 0.25] }));
    void rr;
  });
  m.no("porta", [-R - 0.012, cy, zf], () => m.em(R + 0.012, 0, 0, () => {
    m.em(0, 0, 0, () => {
      m.revolve(esc ? "pre_b" : "aro", [[R - 0.055, 4e-3], [R + 0.01, 4e-3], [R + 0.022, 0.01], [R + 0.022, 0.026], [R + 0.012, 0.038], [R - 0.02, 0.043], [R - 0.052, 0.036], [R - 0.058, 0.024], [R - 0.055, 4e-3]], { seg: 120, gs: 24 });
      m.revolve("vid_l", [[R - 0.054, 0.026], [R - 0.085, 0.03], [0.1, 0.036], [0, 0.037]], { seg: 96, gs: 16, gi: false });
      m.revolve("vid_l", [[0, -0.052], [0.11, -0.05], [R - 0.085, -0.03], [R - 0.066, 4e-3]], { seg: 96, gs: 16, gi: false });
    }, [H2, 0, 0]);
    m.caixa("pre", [0.012, 0.13, 0.01], [R - 6e-3, 0, 0.041], { r: 4e-3, s: 4, gi: false });
  }));
  const p = feito(m, { corpo: { cor, rug: 0.34, det: "pintura", detA: 0.4, f0: 0.05 }, painel: { cor, rug: 0.26, det: "polido", f0: 0.05 }, pre: { cor: "#141517", rug: 0.5, det: "plastico" }, pre_b: { cor: "#101113", rug: 0.1, det: "polido", f0: 0.05 }, aro: { cor: "#c9cccf", rug: 0.16, met: 1, det: "polido" }, metal_b: { cor: esc ? "#8e9296" : "#d6d8da", rug: 0.22, met: 1, det: "escovado" }, visor: { cor: "#060708", rug: 0.06, det: "polido", f0: 0.05 }, num: { cor: "#dfefff", rug: 0.6, emi: "#cfe6ff", emiI: 2.6, grupo: 6 }, log: { cor: esc ? "#d8dadc" : "#3b3e42", rug: 0.4 }, tx_b: { cor: "#d6d8da", rug: 0.5 }, tx_p: { cor: "#55585c", rug: 0.5 }, borr: { cor: "#3e4144", rug: 0.72, det: "plastico" }, tamb: { cor: "#b9bcbf", rug: 0.26, met: 1, det: "tela", detE: 0.02, dupla: 1 }, vid_l: { cor: "#cfd8dc", rug: 0.03, vidro: 1, op: 0.13 }, p1: { tex: "r_malha", esc: [0.12, 0.12], cor: "#27405f", rug: 1, pelo: 0.3 }, p2: { tex: "r_malha", esc: [0.12, 0.12], cor: "#e7e4dd", rug: 1, pelo: 0.3 }, p3: { tex: "r_jeans", esc: [0.12, 0.12], cor: "#5a7390", rug: 1 }, p4: { tex: "r_trico", esc: [0.1, 0.1], cor: "#a34a3c", rug: 1, pelo: 0.4 } }, { dim: [w, h, d], kg: 68 });
  abreFecha(p, [{ no: "porta", e: "y", max: -2.1 }]);
  const a0 = p.aoVivo;
  let v = 0, t = 0, ang = 0;
  p.on = false;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false;
    dt = min(dt, 0.05);
    t += dt;
    const c = t % 14, al = p.on ? c < 6 ? 1 : c < 7 ? 0 : c < 13 ? -1 : 0 : 0;
    v += (al - v) * min(1, dt * 2.4);
    if (!p.on && abs(v) < 0.01) return o;
    ang += v * dt * 5;
    if (it.nos.tam) it.nos.tam.rotation.z = ang;
    if (it.nos.tam) {
      it.nos.tam.position.x = it.nos.tam.pos0.x + sin(t * 90) * 4e-4 * abs(v);
    }
    return o || "mini";
  };
  return p;
}
function varalX({ w = 1.16, d = 0.52, h = 0.93, cheio = true } = {}) {
  const m = new Molde("varalx"), A = new Armario(), r = 85e-4;
  m.L = 0.12;
  for (const s of [-1, 1]) {
    m.tubo("ferro_br", [[-w / 2 + 0.02, 4e-3, s * d / 2], [w / 2 - 0.05, h, s * (d / 2 - 0.02)]], r, { reto: true, lados: 20 });
    m.tubo("ferro_br", [[w / 2 - 0.02, 4e-3, s * (d / 2 - 0.025)], [-w / 2 + 0.05, h, s * (d / 2 - 0.02)]], r, { reto: true, lados: 20 });
    for (const x of [-w / 2 + 0.02, w / 2 - 0.02]) m.em(x, 0.012, s * (x < 0 ? d / 2 : d / 2 - 0.025), () => m.esfera("ponta", 0.013, { seg: 18, gi: false }));
  }
  for (const x of [-w / 2 + 0.02, w / 2 - 0.02]) m.tubo("ferro_br", [[x, 0.022, -d / 2 + 0.02], [x, 0.022, d / 2 - 0.02]], r * 0.9, { reto: true, lados: 18 });
  const y = h + 6e-3;
  for (const x of [-w / 2 + 0.02, w / 2 - 0.02]) m.tubo("ferro_br", [[x, y, -d / 2], [x, y, d / 2]], r, { reto: true, lados: 18 });
  for (const z of [-d / 2, d / 2]) m.tubo("ferro_br", [[-w / 2 + 0.02, y, z], [w / 2 - 0.02, y, z]], r, { reto: true, lados: 18 });
  for (let i = 1; i < 9; i++) {
    const z = -d / 2 + d * i / 9;
    m.tubo("ferro_br", [[-w / 2 + 0.02, y + 4e-3, z], [w / 2 - 0.02, y + 4e-3, z]], 28e-4, { reto: true, lados: 12, gi: false });
  }
  const M = {};
  if (cheio) {
    const R = alea(6), C = ["pv", "pp", "pb", "pv", "pp", "pg", "pb", "pv"];
    C.forEach((c, i) => {
      const z = -d / 2 + d * (1 + i) / 9, x = -w / 2 + 0.16 + i * 0.37 % 1 * (w - 0.42), l = 0.13 + 0.1 * R(), a = 0.16 + 0.16 * R(), b = a * (0.7 + 0.25 * R()), f = R() * 9;
      m.superficie("t_" + c, (u, v) => {
        const q = (v - 0.45) * 2, s = q < 0 ? -1 : 1, g = q < 0 ? a * -q / 0.9 : b * q / 1.1, X = x + (u - 0.5) * l * (1 - 0.1 * min(1, g * 3)) + 6e-3 * sin(g * 26 + f), o = 0.01 * sin(u * 9 + f) * min(1, g * 9) + 6e-3 * sin(u * 21 + f * 2) * min(1, g * 6);
        return [X, y + 0.01 - g + 4e-3 * (1 - min(1, g * 40)), z + s * (4e-3 + 0.01 * min(1, g * 12)) + o];
      }, { nu: 34, nv: 46, gu: 6, gv: 8, dupla: true, esc: [l, a + b] });
    });
    Object.assign(M, { t_pv: { tex: "r_malha", esc: [0.12, 0.12], cor: "#7d1538", rug: 1, pelo: 0.2, dupla: 1, sopro: [0.05, h, h - 0.34] }, t_pp: { tex: "r_malha", esc: [0.12, 0.12], cor: "#1b1c1f", rug: 1, pelo: 0.2, dupla: 1, sopro: [0.05, h, h - 0.34] }, t_pb: { tex: "r_xad_v", esc: [0.2, 0.2], cor: "#ffffff", rug: 1, dupla: 1, sopro: [0.05, h, h - 0.34] }, t_pg: { tex: "r_malha", esc: [0.12, 0.12], cor: "#9b9da0", rug: 1, pelo: 0.2, dupla: 1, sopro: [0.05, h, h - 0.34] } });
  }
  void A;
  return feito(m, { ...M_LAV, ...M }, { dim: [w, h + 0.02, d], kg: 2.6 });
}
function varalTeto({ w = 1.2, cor = "#1a1b1c", cheio = true, desce = 0.42 } = {}) {
  const m = new Molde("varalt"), n = 6, dp = 0.5, A = new Armario();
  m.L = 0.12;
  for (const s of [-1, 1]) {
    m.caixa("mtl", [0.02, 0.03, dp], [s * (w / 2 - 0.1), -0.015, 0], { r: 3e-3, s: 3 });
    for (let i = 0; i < n; i++) m.em(s * (w / 2 - 0.1), -0.034, -dp / 2 + 0.045 + i * (dp - 0.09) / (n - 1), () => m.em(0, 0, 0, () => m.revolve("ponta", [[9e-3, -4e-3], [9e-3, 4e-3], [6e-3, 45e-4]], { seg: 20, gi: false }), [0, 0, H2]));
  }
  const bx = (i) => i === 1 || i === 4 ? desce : i === 2 ? desce * 0.55 : 0.05;
  for (let i = 0; i < n; i++) {
    const z = -dp / 2 + 0.045 + i * (dp - 0.09) / (n - 1), y = -0.034 - bx(i);
    m.tubo("vara", [[-w / 2, y, z], [w / 2, y, z]], 75e-4, { reto: true, lados: 20 });
    for (const s of [-1, 1]) {
      m.tubo("corda", [[s * (w / 2 - 0.1), -0.034, z], [s * (w / 2 - 0.1), y, z]], 11e-4, { reto: true, lados: 8, gi: false });
      m.em(s * w / 2, y, z, () => m.esfera("ponta", 95e-4, { seg: 16, gi: false }));
    }
  }
  const M = {};
  if (cheio) {
    const z = (i) => -dp / 2 + 0.045 + i * (dp - 0.09) / (n - 1);
    penduradas(m, A, -w / 2 + 0.14, w / 2 - 0.14, -0.034 - desce, z(4), { itens: [["social", { c: "#e6ebf1" }], ["camiseta", { c: "#27405f" }], ["social", { c: "#9db4cf" }], ["camiseta", { c: "#e8e6e0" }]], s: 3, barra: "vara" });
    Object.assign(M, balanca(A, -0.1 - desce, -0.95 - desce, 0.05));
    m.superficie("toalha_v", (u, v) => {
      const q = (v - 0.5) * 2, g = abs(q) * 0.4;
      return [-0.16 + (u - 0.5) * 0.46 + 4e-3 * sin(g * 20), -0.026 - desce - g + 4e-3, z(1) + (q < 0 ? -1 : 1) * (6e-3 + 8e-3 * min(1, g * 9)) + 7e-3 * sin(u * 11) * min(1, g * 6)];
    }, { nu: 40, nv: 60, gu: 6, gv: 8, dupla: true, esc: [0.46, 0.8] });
    M.toalha_v = { cor: "#c9b7a0", rug: 0.96, det: "laco", pelo: 0.8, dupla: 1, sopro: [0.05, -desce, -desce - 0.45] };
  }
  return feito(m, { ...M_LAV, ...M, mtl: { cor, rug: 0.42, det: "plastico", met: 0.15 }, vara: { cor: /^#1/.test(cor) ? "#2a2b2d" : "#d9dbdd", rug: 0.3, met: 1, det: "escovado" }, corda: { cor: "#d9d6ce", rug: 0.9 } }, { dim: [w, 0.05 + desce, dp], kg: 4 });
}
function mureta({ tipo = "hoje", cor = "#e9e6df", w = 0.62, d = 0.6, h = 0.92, e = 0.115 } = {}) {
  const m = new Molde("mureta_" + tipo);
  m.L = 0.1;
  const X = -w / 2, Z = -d / 2;
  if (tipo === "hoje") {
    const irr = (x, y, z) => 6e-3 * (ruido(x * 9, y * 9, z * 9) - 0.5) + 3e-3 * (ruido(x * 31, y * 31, z * 31) - 0.5);
    const par = (o, u, n) => {
      const l = Math.hypot(...u);
      m.superficie("muro", (a, b) => {
        const p2 = [o[0] + u[0] * a, b * h, o[2] + u[2] * a], k = irr(...p2) * min(1, b * 20);
        return [p2[0] + n[0] * k, p2[1], p2[2] + n[2] * k];
      }, { nu: Math.round(l * 60), nv: 56, gu: 8, gv: 12, esc: [l, h] });
    };
    par([X, 0, Z + d], [w, 0, 0], [0, 0, 1]);
    par([X + w, 0, Z + d], [0, 0, -d], [1, 0, 0]);
    par([X + w - e, 0, Z + d - e], [-(w - e), 0, 0], [0, 0, -1]);
    par([X + w - e, 0, Z], [0, 0, d - e], [-1, 0, 0]);
    m.superficie("muro", (a, b) => [X + a * w, h + irr(X + a * w, h, b), Z + d - b * e], { nu: 40, nv: 10, gu: 8, gv: 2, esc: [w, e] });
    m.superficie("muro", (a, b) => [X + w - e + a * e, h + irr(a, h, Z + b), Z + d - e - b * (d - e)], { nu: 10, nv: 34, gu: 2, gv: 8, esc: [e, d - e] });
    m.face("fundo_p", [X, 0.02, Z + d - e], [w - e, 0, 0], [0, 0, -(d - e)], { L: 0.1 });
    m.superficie("sacola", (u, v) => {
      const a = u * 2 * PI, b = (v - 0.5) * PI, q = 1 + 0.5 * (ruido(cos(a) * cos(b) * 2.4, sin(b) * 2.4, sin(a) * cos(b) * 2.4) - 0.5) + 0.12 * (ruido(cos(a) * 9, sin(b) * 9, sin(a) * 9) - 0.5);
      return [X + 0.27 + cos(a) * cos(b) * 0.15 * q, 0.14 + sin(b) * 0.13 * q, Z + 0.26 - sin(a) * cos(b) * 0.14 * q];
    }, { nu: 60, nv: 34, gu: 8, gv: 5, ciclo: true });
    m.em(X + 0.17, 0.3, Z + 0.16, () => m.caixa("cx_br", [0.11, 0.3, 0.05], [0, 0, 0], { r: 2e-3 }), [0.35, 0.4, 0.2]);
    m.tubo("pvc", [[X + 0.34, h - 0.06, Z + 0.03], [X + 0.2, h - 0.1, Z + 0.03], [X + 0.1, h - 0.05, Z + 0.035], [X + 0.05, h + 0.08, Z + 0.035], [X + 0.045, h + 0.6, Z + 0.035], [X + 0.045, 2.7, Z + 0.035]], 0.0125, { n: 120, lados: 24 });
  } else {
    const T = tipo === "armario" ? h : h;
    for (const [o, u] of [[[X, 0, Z + d], [w, 0, 0]], [[X + w, 0, Z + d], [0, 0, -d]]]) m.face("face", o, u, [0, T, 0], { L: 0.1, uv: [0, 0] });
    m.caixa("tampo", [w + 0.012, 0.03, d + 0.012], [0, T + 0.015, 0], { r: 3e-3, s: 3, L: 0.12 });
    if (tipo === "armario") {
      m.no("pt", [-w / 2 + 0.012, T / 2 + 0.02, d / 2], () => {
        m.caixa("porta", [w - 0.024, T - 0.1, 0.018], [w / 2 - 0.012, 0, 0.01], { r: 15e-4, s: 3 });
        m.caixa("pux", [0.01, 0.18, 0.016], [w - 0.075, 0.12, 0.027], { r: 3e-3, gi: false });
      });
      m.caixa("pre", [w - 0.05, 0.05, 0.01], [0, 0.025, d / 2 + 1e-3], { r: 1e-3 });
    } else m.em(0, T + 0.0305, 0, () => {
      m.caixa("tampo", [0.34, 4e-3, 0.34], [0, 2e-3, 0], { r: 1e-3, gi: false });
      m.caixa("pux", [0.09, 6e-3, 0.014], [0, 6e-3, 0.12], { r: 2e-3, gi: false });
    });
    m.tubo("pvc2", [[X + 0.045, T + 0.03, Z + 0.035], [X + 0.045, 2.7, Z + 0.035]], 0.0125, { reto: true, lados: 22 });
  }
  const p = feito(m, { muro: { tex: "lav_mureta", esc: [0.62, 0.23], cor: "#ffffff", rug: 0.95, nor: 1.3, f0: 0.035 }, fundo_p: { cor: "#4b463f", rug: 0.95, det: "cimento" }, sacola: { cor: "#8a1f5c", rug: 0.28, det: "plastico", f0: 0.05 }, cx_br: { cor: "#e6e6e3", rug: 0.7 }, pvc: { cor: "#e4e5e4", rug: 0.35, det: "plastico" }, pvc2: { cor, rug: 0.4, det: "plastico" }, face: tipo === "armario" ? { cor, rug: 0.5, det: "pintura" } : { cor, rug: 0.18, f0: 0.05, det: "polido", piso: null }, porta: { cor, rug: 0.46, det: "pintura" }, tampo: { tex: "granito", cor: "#8d8a88", esc: [0.24, 0.24], rug: 1, f0: 0.05, det: "polido" }, pux: { cor: "#1a1b1c", rug: 0.4, met: 0.3 }, pre: { cor: "#1a1b1c", rug: 0.7 } }, { dim: [w, h, d], kg: 300 });
  if (tipo === "armario") abreFecha(p, [{ no: "pt", e: "y", max: -1.7 }]);
  return p;
}
function bancada({ w = 0.7, d = 0.62, h = 0.9, pedra = "granito" } = {}) {
  const m = new Molde("banc_lav");
  m.caixa("tampo", [w, 0.03, d], [0, h - 0.015, 0], { r: 3e-3, s: 3, L: 0.12 });
  m.caixa("tampo", [w, 0.08, 0.018], [0, h + 0.04, -d / 2 + 9e-3], { r: 2e-3, s: 3 });
  for (const s of [-1, 1]) m.caixa("lado", [0.018, h - 0.03, d - 0.03], [s * (w / 2 - 9e-3), (h - 0.03) / 2, -0.01], { r: 15e-4, L: 0.14 });
  const P = { granito: { tex: "granito", cor: "#8d8a88", esc: [0.24, 0.24], rug: 1, f0: 0.05, det: "polido" }, quartzo: { cor: "#eceae5", rug: 0.16, f0: 0.05, det: "polido" }, madeira: { tex: "nogueira", esc: [2, 1], rug: 0.9, det: "madeira" } };
  return feito(m, { tampo: P[pedra] || P.granito, lado: { cor: "#e9e7e1", rug: 0.5, det: "pintura" } }, { dim: [w, h + 0.08, d], kg: 28 });
}
function armario({ w = 0.9, h = 0.6, d = 0.34, cor = "#eceae5", mtl = "#1a1b1c", nicho = false } = {}) {
  const m = new Molde("arm_lav"), e = 0.018;
  m.L = 0.12;
  const H = nicho ? h - 0.22 : h, y0 = nicho ? 0.22 : 0, n = max(2, Math.round(w / 0.42)), l = w / n;
  for (const s of [-1, 1]) m.caixa("corpo", [e, h, d - 0.02], [s * (w / 2 - e / 2), h / 2, (d - 0.02) / 2], { r: 12e-4 });
  for (const y of [e / 2 + y0, h - e / 2, y0 + H / 2]) m.caixa("corpo", [w - 2 * e, e, d - 0.024], [0, y, (d - 0.02) / 2], { r: 12e-4 });
  if (nicho) m.caixa("corpo", [w - 2 * e, e, d - 0.02], [0, e / 2, (d - 0.02) / 2], { r: 12e-4 });
  m.caixa("corpo", [w - 2 * e, h - 0.01, 6e-3], [0, h / 2, 6e-3], { r: 1e-3 });
  for (let i = 0; i < n; i++) {
    const s = i % 2 ? 1 : -1, x0 = -w / 2 + (i + (s > 0 ? 1 : 0)) * l;
    m.no("p" + i, [x0, y0 + H / 2, d - 0.02], () => {
      m.caixa("porta", [l - 4e-3, H - 4e-3, 0.018], [-s * l / 2, 0, 0.01], { r: 15e-4, s: 3 });
      m.caixa("pux", [0.01, 0.12, 0.015], [-s * (l - 0.035), -H / 2 + 0.09, 0.026], { r: 3e-3, gi: false });
    });
  }
  const A = new Armario();
  pilhaDe(m, A, [["toalha", { c: "#e8e2d6" }], ["toalha", { c: "#9fb0a4" }], ["toalha", { c: "#c9b7a0" }]].filter(([t]) => DOBRA[t]), [-w / 4, y0 + e, d * 0.46], { s: 4 });
  const p = feito(m, { ...A.M, corpo: { cor, rug: 0.5, det: "pintura" }, porta: { cor, rug: 0.44, det: "pintura" }, pux: { cor: mtl, rug: 0.4, met: 0.3 } }, { dim: [w, h, d], kg: 16 + w * 12 });
  return abreFecha(p, Array.from({ length: n }, (_, i) => ({ no: "p" + i, e: "y", max: (i % 2 ? 1 : -1) * 1.75 })));
}
function cesto({ cor = "#c9b28c", h = 0.55 } = {}) {
  const m = new Molde("cesto_r"), R = (t) => 0.165 + 0.035 * t;
  m.L = 0.1;
  m.superficie("vime", (u, v) => {
    const a = u * 2 * PI, r = R(v) + 35e-4 * sin(a * 30 + Math.floor(v * 46) % 2 * PI) * (1 - abs(v * 46 % 1 - 0.5) * 1.2);
    return [cos(a) * r, v * h, -sin(a) * r];
  }, { nu: 240, nv: 138, gu: 14, gv: 8, ciclo: true, esc: [1.2, h] });
  m.superficie("forro", (u, v) => {
    const a = u * 2 * PI, k = v * 0.3, r = R(1) + 6e-3 - 0.012 * v;
    return [cos(a) * r * (1 + 6e-3 * sin(a * 17)), h + 0.012 * sin(v * 0 + PI * (1 - v) * 0) + 4e-3 - k * 0.36, sin(a) * r * (1 + 6e-3 * sin(a * 17))];
  }, { nu: 120, nv: 16, gu: 12, gv: 3, ciclo: true, dupla: true });
  [["c1", -0.04, 0.03, 0.12], ["c2", 0.06, -0.04, 0.11], ["c3", 0, 0.05, 0.1]].forEach(([c, x, z, s], k) => m.superficie(c, (u, v) => {
    const a = u * 2 * PI, b = (v - 0.5) * PI, n = 1 + 0.5 * (ruido(cos(a) * cos(b) * 2 + k * 5, sin(b) * 2, sin(a) * cos(b) * 2) - 0.5) + 0.2 * (ruido(cos(a) * cos(b) * 6 + k * 5, sin(b) * 6, sin(a) * cos(b) * 6) - 0.5);
    return [x + cos(a) * cos(b) * s * n, h - 0.035 + sin(b) * s * 0.5 * n + k * 0.012, z - sin(a) * cos(b) * s * n];
  }, { nu: 52, nv: 28, gu: 8, gv: 5, ciclo: true, esc: [0.5, 0.25] }));
  return feito(m, { vime: { cor, rug: 0.82, det: "madeira", detA: 0.7 }, forro: { cor: "#e9e3d7", rug: 0.95, det: "linho", dupla: 1 }, c1: { tex: "r_malha", esc: [0.12, 0.12], cor: "#e8e6e0", rug: 1, pelo: 0.3 }, c2: { tex: "r_jeans", esc: [0.12, 0.12], cor: "#4a6384", rug: 1 }, c3: { tex: "r_malha", esc: [0.12, 0.12], cor: "#7a3b3f", rug: 1, pelo: 0.3 } }, { dim: [0.4, h + 0.05, 0.4], kg: 4 });
}
function pano() {
  const m = new Molde("pano_t");
  m.superficie("verde_ag", (u, v) => {
    const x = (u - 0.5) * 0.15, z = (v - 0.5) * 0.11;
    return [x + 6e-3 * sin(z * 50), 0.01 + 0.016 * ruido(u * 5 + 3, v * 5, 1) + 6e-3 * sin(u * 15 + v * 9), z + 5e-3 * sin(x * 60)];
  }, { nu: 44, nv: 36, gu: 4, gv: 4, dupla: true, esc: [0.15, 0.11] });
  return feito(m, M_LAV);
}
function esponja() {
  const m = new Molde("esp_t");
  m.caixa("esp_am", [0.105, 0.02, 0.066], [0, 0.01, 0], { r: 5e-3, s: 4 });
  m.caixa("esp_vd", [0.105, 7e-3, 0.066], [0, 0.0235, 0], { r: 2e-3, s: 2 });
  return feito(m, M_LAV);
}
function escovao() {
  const m = new Molde("escovao"), r = alea(4);
  m.superficie("mad_l", (u, v) => {
    const a = u * 2 * PI, b = (v - 0.5) * PI, c = pow(cos(b), 0.6);
    return [cos(a) * c * 0.062, 0.034 + sin(b) * 0.012, -sin(a) * c * 0.026];
  }, { nu: 48, nv: 16, gu: 6, gv: 3, ciclo: true });
  for (let i = 0; i < 90; i++) {
    const x = (r() - 0.5) * 0.1, z = (r() - 0.5) * 0.036;
    m.tubo("cerda", [[x, 0.026, z], [x * 1.05, 2e-3, z * 1.12]], 11e-4, { reto: true, lados: 5, gi: false });
  }
  return feito(m, { mad_l: { cor: "#c77a2a", rug: 0.6, det: "madeira" }, cerda: { cor: "#d9c48f", rug: 0.8 } });
}
function caboSolto() {
  const m = new Molde("cabo_l"), P = [];
  for (let i = 0; i <= 46; i++) {
    const t = i / 46, a = t * 2.6 * 2 * PI, r = 0.15 + 0.1 * sin(t * 5) + 0.03 * cos(a * 0.7);
    P.push([0.25 * sin(t * 3) + cos(a) * r, 5e-3 + 4e-3 * (i % 3), sin(a) * r * 1.05]);
  }
  m.tubo("preto_f", P, 42e-4, { n: 420, lados: 10, gi: false });
  return feito(m, { preto_f: { cor: "#1a1b1d", rug: 0.55, det: "plastico" } });
}
function cordaVerde() {
  const m = new Molde("corda_v");
  for (const f of [0, PI]) m.tubo("corda_g", Array.from({ length: 60 }, (_, i) => {
    const t = i / 59, a = t * 60 + f;
    return [45e-4 * cos(a) + 0.02 * sin(t * 3), -t * 1.15, 0.012 + 45e-4 * sin(a)];
  }), 52e-4, { n: 420, lados: 10, gi: false });
  return feito(m, { corda_g: { cor: "#13704a", rug: 0.8, det: "linho" } });
}
function frascos() {
  const m = new Molde("fr_lav"), g = (x, mat, h, r, tp, z = 0) => m.em(x, 0, z, () => {
    m.revolve(mat, [[0, 0], [r - 3e-3, 0], [r, 4e-3], [r, h * 0.62], [r * 0.92, h * 0.72], [r * 0.42, h * 0.82], [r * 0.4, h * 0.86]], { seg: 48, gs: 10 });
    m.revolve(tp, [[r * 0.44, h * 0.85], [r * 0.46, h * 0.86], [r * 0.46, h], [0, h + 1e-3]], { seg: 36, gi: false });
  });
  g(-0.12, "fv", 0.2, 0.03, "fb");
  g(0, "fa", 0.24, 0.036, "fv", -0.01);
  g(0.1, "fe", 0.19, 0.027, "fb", 5e-3);
  return feito(m, { fv: { cor: "#b3201f", rug: 0.3, det: "plastico" }, fa: { cor: "#1f4fa3", rug: 0.28, det: "plastico" }, fe: { cor: "#26313c", rug: 0.3, det: "plastico" }, fb: { cor: "#ecebe7", rug: 0.4, det: "plastico" } });
}
function ralo() {
  const m = new Molde("ralo_l");
  m.caixa("ino", [0.1, 4e-3, 0.1], [0, 2e-3, 0], { r: 1e-3 });
  for (let i = 0; i < 6; i++) m.caixa("fu", [0.072, 6e-4, 5e-3], [0, 42e-4, -0.03 + i * 0.012], { r: 2e-4, gi: false });
  return feito(m, { ino: { escoa: 1, cor: "#b4b5b6", rug: 0.35, met: 1, det: "escovado" }, fu: { cor: "#0c0d0e", rug: 0.9 } });
}

export {
  M_LAV,
  tanque,
  lavaSeca,
  varalX,
  varalTeto,
  mureta,
  bancada,
  armario,
  cesto,
  pano,
  esponja,
  escovao,
  caboSolto,
  cordaVerde,
  frascos,
  ralo
};
