import {
  VAIDADE,
  fileira
} from "./c_pecas_frascos.js";
import {
  ARMARIO,
  Armario,
  gavetaIntima,
  penduradas,
  pilhaDe
} from "./c_pecas_roupas.js";
import {
  frente
} from "./c_cozinha_marcenaria.js";
import "./c_cozinha_hoje.js";
import {
  abreFecha
} from "./c_cozinha_movel.js";
import "./c_pecas_comida.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  feito,
  tenisEm
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  MAT
} from "./c_pecas_vida.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  alea,
  ruido
} from "./c_nucleo_malha.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/quarto/moveis.js
var ruido2 = (...a) => ruido(...a) * 0.5 + 0.5;
var PI = Math.PI;
var E = PI / 2;
var lim = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
var MET = (c = "#1a1b1c") => c === "#b8935a" || c === "#b87a5c" || c === "#d2d4d6" ? { cor: c, rug: 0.28, met: 1, det: "escovado", detA: 0.4 } : { cor: c, rug: 0.46, det: "plastico", detE: 0.012, f0: 0.05 };
var LED = { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 26, grupo: 4 };
var pan = (c, o = {}) => ({ cor: c, rug: 0.93, det: "linho", detE: 0.02, detA: 0.6, pelo: 0.25, dupla: 1, ...o });
var ROUPA = { branco: ["Branca com manta bege", ["#ebe8e1", "#f0eee8", "#b9a586", "#9a8a70"]], areia: ["Linho areia", ["#cfc3ae", "#e6dfd1", "#8d7a5f", "#6f5b45"]], verde: ["Verde-sálvia", ["#8f9a85", "#e8e5dc", "#55624f", "#c9bfa8"]], azul: ["Azul-marinho", ["#2d3d55", "#dfe1e2", "#8a94a3", "#c8b48c"]], terracota: ["Terracota", ["#b0714f", "#ece2d4", "#7a4632", "#dcc7a6"]], grafite: ["Grafite", ["#4b4e53", "#c9c9c6", "#232528", "#8d8f92"]] };
function led(m, a, u, n, lm = 420, { vis = true, l = 7e-3 } = {}) {
  const L = Math.hypot(...u), t = u.map((x) => x / L), I = lm / PI / 100;
  m.luz({ tipo: 3, g: 4, p: a.map((x, i) => x + n[i] * 6e-3), u, n, a: 1, c: [I, I, I], area: L, r: 5e-3, b: 0.014 });
  if (vis) {
    const w = [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]].map((x) => x * l);
    m.face("led_q", a.map((x, i) => x - w[i] / 2 + n[i] * 6e-4), u, w, { gi: false, nu: 1, nv: 1 });
  }
}
function travesseiro(m, mat, [w, h, t], [x, y, z], [rx, ry, rz] = [0, 0, 0], s = 1, aba = 0) {
  m.em(x, y, z, () => {
    for (const q of [-1, 1]) m.superficie(mat, (u, v) => {
      const a = (u - 0.5) * 2, b = (v - 0.5) * 2, A = Math.abs(a), B = Math.abs(b), ch = Math.max(0, (1 - A ** 3.2) * (1 - B ** 3.2)) ** 0.46;
      const enc = 1 - 0.055 * (1 - Math.abs(a * b)) * (A > B ? A : B) ** 4;
      const rg = (ruido2(a * 3 + s, b * 3, s * 2) - 0.5) * 0.2 + (ruido2(a * 8, b * 8 + s, s) - 0.5) * 0.07 * (0.4 + A * B);
      return [a * w / 2 * (1 - 0.045 * (1 - B * B) * A ** 6), b * h / 2 * (1 - 0.055 * (1 - A * A) * B ** 6) * enc / enc, q * (t / 2 * ch * (1 + rg) + 15e-4)];
    }, { nu: 56, nv: 40, gu: 8, gv: 6, inv: q < 0, esc: [w, h] });
    if (aba) m.caixa(mat, [w + aba * 2, h + aba * 2, 4e-3], [0, 0, 0], { r: 2e-3, s: 2, gi: false });
  }, [rx, ry, rz]);
}
function edredom(m, mat, { w, l, y, cai = 0.24, z0 = 0.52, s = 1, fofo = 0.03 }) {
  const r = 0.055, W2 = w / 2, arco = r * E, S = W2 - r + arco + cai, L = l / 2 - r + arco + cai;
  const H = (q, M) => {
    const a = Math.abs(q), g = Math.sign(q), b = M - r;
    if (a <= b) return [q, 0];
    if (a <= b + arco) {
      const t = (a - b) / r;
      return [g * (b + Math.sin(t) * r), r - Math.cos(t) * r];
    }
    return [g * M, r + a - b - arco];
  };
  m.superficie(mat, (u, v) => {
    const s0 = (u - 0.5) * 2 * S, t0 = -l / 2 + z0 + v * (L - (-l / 2 + z0)), [x, dx] = H(s0, W2), [zz, dz] = t0 > 0 ? H(t0, l / 2) : [t0, 0];
    const d = Math.max(dx, dz), q = lim(d / cai), lado = dx > dz;
    const m1 = (ruido2(s0 * 2.1 + s, t0 * 2.1, s) - 0.5) * 2, m2 = 1 - Math.abs(ruido2(s0 * 4.3 + t0 * 1.5 + s, t0 * 3.1, s + 4) * 2 - 1), m3 = ruido2(s0 * 11, t0 * 11 + s, s) - 0.5;
    const ini = lim(v / 0.1), topo = (0.01 + Math.max(7e-3, fofo * (1 + 0.45 * lim(m1, -1, 1)) + 0.016 * lim(m2) ** 4 + 4e-3 * m3 - 0.01) * ini * ini * (3 - 2 * ini)) * (1 - q * 0.4);
    const pg = q * q * (0.018 * Math.sin((lado ? t0 : s0) * 17 + 3 * ruido2((lado ? t0 : s0) * 3, s) * 2) + 0.014 * m1);
    const X = x + (dx > 0.02 ? Math.sign(s0) * (fofo * 0.55 + pg * (lado ? 1 : 0.2)) : 0), Z = zz + (dz > 0.02 ? fofo * 0.55 + pg * (lado ? 0.2 : 1) : 0);
    return [X, y + topo * (1 - lim(d / r) * 0.75) - d, Z];
  }, { nu: 170, nv: 150, gu: 22, gv: 18, dupla: true, inv: true, esc: [S * 2, L * 1.7] });
  const zb = -l / 2 + z0;
  m.superficie(mat, (u, v) => {
    const s0 = (u - 0.5) * 2 * (S - 4e-3), [x, dx] = H(s0, W2), g = Math.sign(s0), k = lim(Math.abs(Math.abs(s0) - (W2 - r)) / arco) * (Math.abs(s0) > W2 - r ? 1 : 0), nx = g * Math.sin(k * E), ny = Math.cos(k * E), a = v * PI * 2, rg = (lim(ruido2(s0 * 5, v * 2 + s, s)) - 0.5) * 8e-3, al = 0.02 + Math.sin(a) * (0.022 + rg);
    return [x + nx * al, y - dx + ny * al, zb + 0.034 + Math.cos(a) * (0.055 + rg * 2)];
  }, { nu: 140, nv: 18, gu: 14, gv: 3, dupla: true, esc: [S * 2, 0.35] });
}
function manta(m, mat, { w, l, y, s = 2, larg = 0.46, cai = 0.3 }) {
  const S = w / 2 + cai + 0.02, r = 0.075, arco = r * E, M = w / 2 + 0.022;
  m.superficie(mat, (u, v) => {
    const s0 = (u - 0.5) * 2 * S, a = Math.abs(s0), g = Math.sign(s0), b = M - r;
    let x, dx;
    if (a <= b) {
      x = s0;
      dx = 0;
    } else if (a <= b + arco) {
      const t = (a - b) / r;
      x = g * (b + Math.sin(t) * r);
      dx = r - Math.cos(t) * r;
    } else {
      x = g * M;
      dx = r + a - b - arco;
    }
    const z = l / 2 - 0.3 + (v - 0.5) * larg + 0.05 * (ruido2(s0 * 1.4, s) - 0.5) * 2 + 0.1 * s0 / w * 0.4;
    const d = 1 - Math.abs(ruido2(s0 * 3 + z * 4, z * 7 + s, s) * 2 - 1);
    return [x + (dx > 0.03 ? g * (0.01 + 0.01 * Math.sin(z * 30 + s0 * 3)) : 0), y + 0.046 + 0.016 * lim(d) ** 3 + 6e-3 * (ruido2(s0 * 9, z * 9) - 0.5) - dx, z];
  }, { nu: 110, nv: 36, gu: 16, gv: 6, dupla: true, inv: true, esc: [S * 2, larg] });
}
function camaNova({ w = 1.38, l = 1.88, tipo = "estofada", cor = null, roupa = "branco", mtl = "#1a1b1c" } = {}) {
  const m = new Molde("cama_" + tipo), R = (ROUPA[roupa] || ROUPA.branco)[1], bx = w + 0.06, bl = l + 0.08, A = [];
  m.L = 0.11;
  const baixa = tipo === "baixa", hb = baixa ? 0.2 : tipo === "bau" ? 0.36 : 0.31, yc = hb, hc = 0.24, yt = yc + hc, z0 = 0.045;
  const esp = tipo === "palha" ? 0.05 : 0.09, zc = -(bl + esp) / 2, hh = tipo === "canelada" ? 1.22 : tipo === "ripada" || tipo === "painel" ? 1.1 : tipo === "baixa" ? 0.72 : 1.08, larg = tipo === "painel" ? bx + 0 : bx;
  const Zm = zc + esp + bl / 2;
  if (tipo === "estofada") {
    m.caixa("cab", [larg, hh, esp - 0.03], [0, hh / 2, zc + (esp - 0.03) / 2], { r: 0.012, s: 4, L: 0.14 });
    const n2 = 3, g = larg / n2;
    for (let i = 0; i < n2; i++) m.caixa("cab", [g - 6e-3, hh - 0.36, 0.055], [-larg / 2 + g * (i + 0.5), 0.36 + (hh - 0.36) / 2 - 5e-3, zc + esp - 0.022], { r: 0.024, s: 6, L: 0.12 });
  } else if (tipo === "canelada") {
    m.caixa("cab", [larg, hh, 0.05], [0, hh / 2, zc + 0.025], { r: 0.012, s: 4, L: 0.14 });
    const n2 = Math.round(larg / 0.092), g = larg / n2;
    for (let i = 0; i < n2; i++) m.superficie("cab", (u, v) => {
      const a = u * PI, k = Math.min(1, (1 - v) * (hh - 0.02) / 0.046), q = Math.sqrt(lim(1 - (1 - k) ** 2));
      return [-larg / 2 + g * (i + 0.5) - Math.cos(a) * g / 2 * 0.985 * (0.55 + 0.45 * q), 0.26 + v * (hh - 0.262), zc + 0.046 + Math.sin(a) * 0.042 * q];
    }, { nu: 14, nv: 26, gu: 3, gv: 8, esc: [0.14, hh] });
  } else if (tipo === "ripada") {
    m.caixa("md", [larg, hh, 0.018], [0, hh / 2, zc + 9e-3], { r: 1e-3, s: 2, veio: "y", L: 0.14 });
    const n2 = Math.round(larg / 0.042), g = larg / n2;
    for (let i = 0; i < n2; i++) m.caixa("md", [g * 0.58, hh - 0.02, 0.026], [-larg / 2 + g * (i + 0.5), hh / 2, zc + 0.031], { r: 2e-3, s: 2, veio: "y", L: 0.2, gi: i % 3 === 0 });
    m.caixa("md", [larg, 0.022, esp], [0, hh + 0.011, zc + esp / 2], { r: 15e-4, s: 2, veio: "x" });
    led(m, [-larg / 2 + 0.04, hh - 4e-3, zc + 0.062], [larg - 0.08, 0, 0], [0, -0.92, 0.38], 520);
  } else if (tipo === "palha") {
    const q = 0.045;
    for (const s of [-1, 1]) m.caixa("md", [q, hh, 0.036], [s * (larg / 2 - q / 2), hh / 2, zc + 0.025], { r: 6e-3, s: 3, veio: "y" });
    for (const y of [hh - q / 2, 0.46]) m.caixa("md", [larg - 2 * q + 2e-3, q, 0.032], [0, y, zc + 0.025], { r: 4e-3, s: 3, veio: "x" });
    for (const x of [-0.17, 0.17]) m.caixa("md", [0.03, hh - 0.46 - q, 0.03], [x * larg, (hh + 0.46) / 2, zc + 0.025], { r: 3e-3, s: 3, veio: "y" });
    const y0 = 0.46 + q / 2, h0 = hh - q - y0, w0 = larg - 2 * q, p2 = 0.0135, cx = Math.round(w0 / p2), cy = Math.round(h0 / p2);
    m.superficie("pal", (u, v) => [(u - 0.5) * w0, y0 + v * h0, zc + 0.025 + 9e-4 * Math.sin(u * cx * PI) * Math.sin(v * cy * PI)], { nu: cx * 4, nv: cy * 4, gu: 10, gv: 5, dupla: true, esc: [w0, h0], furo: (u, v) => {
      const a = u * cx % 1 - 0.5, b = v * cy % 1 - 0.5;
      return Math.abs(a) + Math.abs(b) < 0.3;
    } });
  } else if (tipo === "baixa") {
    m.caixa("md", [larg + 0, hh - 0.02, 0.03], [0, (hh - 0.02) / 2 + 0.02, zc + 0.016], { r: 2e-3, s: 3, veio: "x" });
    travesseiroCab(m, larg, hh, zc);
  } else if (tipo === "led" || tipo === "bau") {
    m.caixa(tipo === "led" ? "fr" : "cab", [larg, hh, esp - 0.02], [0, hh / 2, zc + (esp - 0.02) / 2], { r: tipo === "led" ? 2e-3 : 0.02, s: 4, L: 0.14 });
    if (tipo === "led") {
      m.caixa("md", [larg - 0.02, 0.3, 0.018], [0, hh - 0.17, zc + esp - 0.012], { r: 1e-3, s: 2, veio: "x" });
      led(m, [-larg / 2 + 0.03, hh - 0.335, zc + esp - 6e-3], [larg - 0.06, 0, 0], [0, -0.95, 0.31], 480);
    }
  } else if (tipo === "painel") {
    m.caixa("md", [larg, hh, 0.022], [0, hh / 2, zc + 0.011], { r: 15e-4, s: 2, veio: "x" });
    for (let i = 0; i < 3; i++) m.caixa("md", [larg - 4e-3, (hh - 0.33) / 3 - 6e-3, 0.02], [0, 0.33 + (hh - 0.33) / 3 * (i + 0.5), zc + 0.034], { r: 15e-4, s: 2, veio: "x" });
  }
  const mb = tipo === "palha" || tipo === "ripada" || tipo === "painel" || baixa ? "md" : tipo === "led" ? "fr" : "cab";
  if (tipo === "bau") {
    const zb = Zm;
    m.caixa("cab", [bx, 0.035, bl], [0, hb - 0.0175, zb], { r: 8e-3, s: 3, L: 0.14 });
    m.caixa("fundo_preto", [bx - 0.04, hb - 0.06, bl - 0.02], [0, 0.025 + (hb - 0.06) / 2, zb], { r: 2e-3, gi: false });
    m.caixa("cab", [0.03, hb - 0.03, bl], [-bx / 2 + 0.015, 0.02 + (hb - 0.03) / 2, zb], { r: 4e-3, s: 3 });
    m.caixa("cab", [bx, hb - 0.03, 0.03], [0, 0.02 + (hb - 0.03) / 2, zb + bl / 2 - 0.015], { r: 4e-3, s: 3 });
    for (const [i, z] of [[0, zb - bl / 4], [1, zb + bl / 4]]) {
      m.no("g" + i, [0, 0, 0], () => {
        m.caixa("cab", [0.022, hb - 0.062, bl / 2 - 0.01], [bx / 2 - 0.011, 0.026 + (hb - 0.062) / 2, z], { r: 4e-3, s: 3, L: 0.14 });
        m.caixa("mtl", [0.012, 0.01, 0.22], [bx / 2 + 6e-3, hb * 0.7, z], { r: 3e-3, s: 3, gi: false });
        m.caixa("int", [0.5, 0.01, bl / 2 - 0.06], [bx / 2 - 0.27, 0.045, z], { r: 1e-3, gi: false });
        for (const q of [-1, 1]) m.caixa("int", [0.5, 0.17, 0.012], [bx / 2 - 0.27, 0.125, z + q * (bl / 4 - 0.036)], { r: 1e-3, gi: false });
        m.caixa("len", [0.36, 0.09, bl / 2 - 0.2], [bx / 2 - 0.27, 0.1, z], { r: 0.03, s: 4, gi: false });
      });
      A.push({ no: "g" + i, e: "px", max: 0.42, at: i * 0.25 });
    }
  } else if (baixa) {
    m.caixa("md", [bx + 0.18, 0.05, bl + 0.12], [0, 0.115, Zm + 0.02], { r: 4e-3, s: 3, veio: "x", L: 0.14 });
    m.caixa("fundo_preto", [bx - 0.1, 0.09, bl - 0.2], [0, 0.045, Zm], { r: 2e-3 });
    m.caixa("md", [bx - 0.02, hb - 0.14, bl - 0.02], [0, 0.14 + (hb - 0.14) / 2, Zm], { r: 2e-3, veio: "x" });
  } else if (tipo === "led") {
    m.caixa("fr", [bx, 0.17, bl], [0, hb - 0.085, Zm], { r: 4e-3, s: 3, L: 0.14 });
    m.caixa("fundo_preto", [bx - 0.34, hb - 0.17, bl - 0.3], [0, (hb - 0.17) / 2, Zm], { r: 2e-3 });
    led(m, [bx / 2 - 0.05, hb - 0.172, Zm - bl / 2 + 0.08], [0, 0, bl - 0.16], [0.25, -0.97, 0], 330);
    led(m, [-bx / 2 + 0.05, hb - 0.172, Zm + bl / 2 - 0.05], [bx - 0.1, 0, 0], [0, -0.97, 0.25], 330);
  } else {
    m.caixa(mb, [bx, 0.15, bl], [0, hb - 0.075, Zm], { r: mb === "cab" ? 0.018 : 3e-3, s: 4, veio: "z", L: 0.14 });
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * (bx / 2 - 0.09), 0, Zm + b * (bl / 2 - 0.1), () => m.revolve("pe", [[0, 0], [0.016, 0], [0.018, 4e-3], [0.024, hb - 0.15]], { seg: 26 }));
  }
  m.superficie("len", (u, v) => {
    const a = u * PI * 2, ca = Math.cos(a), sa = Math.sin(a), e = 12, q = Math.pow(Math.abs(ca) ** e + Math.abs(sa) ** e, -1 / e), k = v < 0.75 ? 0 : (v - 0.75) / 0.25, c = Math.sqrt(lim(1 - k * k)), rg = (ruido2(ca * q * 4, sa * q * 5, 2) - 0.5) * 4e-3;
    const r = 0.05;
    return [ca * q * (w / 2 - r * (1 - c)), yc + (v < 0.75 ? v / 0.75 * (hc - r) : hc - r + r * k) + rg * k, Zm - sa * q * (l / 2 - r * (1 - c))];
  }, { nu: 130, nv: 16, gu: 16, gv: 3, ciclo: true, esc: [w * 4, hc] });
  m.superficie("len", (u, v) => [(u - 0.5) * (w - 0.1), yt + (ruido2(u * 9, v * 12) - 0.5) * 5e-3, Zm + (0.5 - v) * (l - 0.1)], { nu: 60, nv: 70, gu: 8, gv: 10, esc: [w, l] });
  m.em(0, 0, Zm, () => {
    edredom(m, "edr", { w: w + 0.012, l: l + 6e-3, y: yt + 4e-3, cai: baixa ? 0.17 : tipo === "bau" ? 0.19 : 0.25 });
    manta(m, "man", { w: w + 0.07, l, y: yt + 4e-3 });
  });
  const n = w > 1 ? 2 : 1, pw = Math.min(0.66, w / n - 0.05), px = n > 1 ? [-w / 4, w / 4] : [0], zp = Zm - l / 2;
  for (const x of px) {
    travesseiro(m, "tra", [pw, 0.46, 0.15], [x, yt + 0.105, zp + 0.205], [-E + 0.3, 0, 0], 2 + x);
    travesseiro(m, "edr", [pw - 0.02, 0.44, 0.15], [x + 0.01, yt + 0.235, zp + 0.205], [-0.62, 0, 0.02 * Math.sign(x)], 4 + x);
  }
  travesseiro(m, "alm", [0.46, 0.3, 0.13], [w > 1 ? 0.05 : 0, yt + 0.165, zp + 0.385], [-0.55, 0.06, 0], 7);
  const mad = !cor || cor === "#c8a77c" ? F.carvalho(null) : cor === "#70503a" ? F.nogueira(null) : frente(cor), tec = F.linho(cor || "#b9ae9f");
  const MM = { cab: tipo === "bau" ? F.linho(cor || "#8d8c89") : tipo === "canelada" ? F.veludo(cor || "#6c7a6a") : tec, md: mad, fr: frente(cor || "#eceae5"), pal: { cor: "#c9a86f", rug: 0.75, det: "linho", dupla: 1 }, pe: MET(mtl), mtl: MET(mtl), int: { cor: "#d9d3c7", rug: 0.7, det: "plastico" }, len: pan("#efede7", { pelo: 0.1 }), edr: pan(R[0]), tra: pan(R[1], { pelo: 0.1 }), man: pan(R[2], { det: "laco", detE: 0.02, pelo: 0.6 }), alm: { ...F.canelado(R[3]), dupla: 1 }, led_q: LED };
  const p = feito(m, MM);
  return A.length ? abreFecha(p, A, { w0: 4.4 }) : p;
}
function travesseiroCab(m, l, h, z) {
  for (const s of [-1, 1]) m.caixa("cab", [l / 2 - 0.03, h - 0.36, 0.07], [s * l / 4, 0.34 + (h - 0.36) / 2, z + 0.062], { r: 0.03, s: 6, L: 0.12 });
}
var CALC = [{ k: "t1", cor: "#e9e7e2", sola: "#f2f0ea" }, { k: "t2", cor: "#1b1c20", sola: "#e8e6e0" }, { k: "t3", cor: "#8a6a4c", sola: "#3a2a20" }];
var PILHAS = [[["jeans", { c: "#46597a" }], ["jeans", { c: "#2b3346" }], ["jeans", { c: "#8c9199" }]], [["camiseta", { c: "#e8e6e0" }], ["camiseta", { c: "#8fa3b5" }], ["camiseta", { c: "#1a1c20" }], ["camiseta", { c: "#6d7a5c" }], ["camiseta", { c: "#7c2f38" }]], [["moletom", { c: "#7d8187" }], ["moletom", { c: "#29323f" }]], [["social", { c: "#dfe6ee" }], ["social", { c: "#9db4cf" }], ["social", { xad: "azul" }], ["social", { c: "#f1efe9" }]], [["trico", { c: "#cdbfa6" }], ["trico", { c: "#5a3a34" }], ["trico", { c: "#39424d" }]], [["polo", { c: "#23364f" }], ["polo", { c: "#efece5" }], ["polo", { c: "#3f5a45" }], ["camiseta", { c: "#23262c" }]]];
var pilhaN = (m, A, k, x, y, z, s, det = true) => pilhaDe(m, A, PILHAS[(k % 6 + 6) % 6], [x, y, z], { s, det });
function guardaRoupa({ l = 1.98, h = 2.4, d = 0.55, portas = "correr", cor = "#eceae5", cor2 = null, mtl = "#1a1b1c", luz = true } = {}) {
  const m = new Molde("gr_" + portas), R0 = new Armario(), VID = {}, A = [], so = [], e = 0.018, x0 = -l / 2, zt = -d / 2, zf = d / 2 - (portas === "abrir" || portas === "aberto" ? 0.02 : 0.075), yb = 0.07;
  m.L = 0.15;
  for (const s of [-1, 1]) m.caixa("fr", [e, h, d - (portas === "abrir" ? 0.02 : 0)], [s * (l / 2 - e / 2), h / 2, portas === "abrir" ? -0.01 : 0], { r: 1e-3, s: 2, veio: "y" });
  m.caixa("fr", [l, e, d - (portas === "abrir" ? 0.02 : 0)], [0, h - e / 2, portas === "abrir" ? -0.01 : 0], { r: 1e-3, s: 2, veio: "x" });
  m.caixa("fr", [l - 2 * e, yb, 0.016], [0, yb / 2, zf - 0.03], { r: 1e-3, s: 2, veio: "x" });
  m.caixa("int", [l - 2 * e, e, d - 0.08], [0, yb + e / 2, -0.04], { r: 1e-3, veio: "x" });
  m.face("int", [x0 + e, yb, zt + 6e-3], [l - 2 * e, 0, 0], [0, h - yb - e, 0], { L: 0.18 });
  const n = Math.max(2, Math.round(l / 0.8)), g = (l - 2 * e) / n, di = zf - zt - 0.02, zm = zt + di / 2 + 4e-3, Y0 = yb + e, C = [];
  for (let i = 1; i < n; i++) m.caixa("int", [e, h - Y0 - e, di], [x0 + e + g * i, (Y0 + h - e) / 2, zm], { r: 1e-3, veio: "y" });
  for (let i = 0; i < n; i++) {
    const a = x0 + e + g * i + (i ? e / 2 : 0), b = x0 + e + g * (i + 1) - (i < n - 1 ? e / 2 : 0), c = (a + b) / 2, w = b - a, ym = h - 0.42;
    m.caixa("int", [w, e, di], [c, ym, zm], { r: 1e-3, veio: "x" });
    if (luz) led(m, [a + 0.03, ym - e / 2 - 1e-3, zf - 0.05], [w - 0.06, 0, 0], [0, -0.8, -0.6], 260);
    C.push(() => {
      pilhaN(m, R0, 4 + i, c - w * 0.24, ym + e / 2, zf - 0.215, i + 3, false);
      pilhaN(m, R0, 2 + i * 3, c + w * 0.24, ym + e / 2, zf - 0.215, i + 8, false);
    });
    if (i === 0 || i === 2) {
      const yg = Y0 + 0.62;
      C.push(() => penduradas(m, R0, a, b, ym - 0.075, zm, { itens: [...ARMARIO.slice(i * 2), ...ARMARIO.slice(0, i * 2)], s: i + 1, fundo: di - 0.02 }));
      for (let k = 0; k < 3; k++) {
        const y = Y0 + k * 0.2;
        const gv = () => {
          const fr = portas === "aberto" ? "fr2" : "int2", dg = di - 0.075, zg = zf - 0.054 - dg / 2;
          m.caixa(fr, [w - 4e-3, 0.194, 0.018], [c, y + 0.098, zf - 0.045], { r: 1e-3, s: 2, veio: "x" });
          m.caixa("mtl", [w * 0.4, 0.01, 0.012], [c, y + 0.155, zf - 0.03], { r: 3e-3, s: 3, gi: false });
          for (const q of [-1, 1]) m.caixa("int", [0.012, 0.13, dg], [c + q * (w / 2 - 0.02), y + 0.085, zg], { r: 1e-3, s: 1, veio: "z", gi: false });
          m.caixa("int", [w - 0.052, 0.13, 0.012], [c, y + 0.085, zg - dg / 2 + 6e-3], { r: 1e-3, s: 1, gi: false });
          m.caixa("int", [w - 0.052, 8e-3, dg], [c, y + 0.024, zg], { r: 5e-4, s: 1, L: 0.12 });
          m.no("gc" + i + k, [0, 0, 0], () => {
            if (k === 2) gavetaIntima(m, R0, [c, y + 0.0285, zg], [w - 0.056, 0.075, dg - 0.026], { s: i + 1 });
            else {
              pilhaN(m, R0, k === 1 ? 1 : 3, c - w * 0.235, y + 0.028, zg + 0.01, i + k + 5, false);
              pilhaN(m, R0, k === 1 ? 5 : 1, c + w * 0.235, y + 0.028, zg + 0.01, i + k + 9, false);
            }
          });
          so.push("gc" + i + k);
        };
        m.no("gv" + i + k, [0, 0, 0], gv);
        A.push({ no: "gv" + i + k, e: "pz", max: k === 2 && i === 0 ? 0.3 : portas === "aberto" && k === 1 && i === 0 ? 0.1 : 0, at: portas === "aberto" ? 0 : 0.9 });
      }
      if (i === 0 || n < 3) {
        C.push(() => fileira(m, VID, c - w / 2 + 0.03, c + w / 2 - 0.03, yg + 1e-3 - 0.01 + e / 2 + 1e-3, zf - 0.1, { itens: VAIDADE, s: i + 1 }));
      }
      m.caixa("int", [w, e, di - 0.02], [c, yg - 0.01, zm], { r: 1e-3, veio: "x" });
    } else {
      for (let k = 0; k < 4; k++) {
        const y = Y0 + 0.33 + k * 0.355;
        if (y > ym - 0.2) break;
        m.caixa("int", [w, e, di], [c, y, zm], { r: 1e-3, veio: "x" });
        C.push(() => {
          pilhaN(m, R0, i * 2 + k * 2, c - w * 0.24, y + e / 2, zf - 0.195, i * 5 + k, k < 3);
          pilhaN(m, R0, i * 2 + k * 2 + 1, c + w * 0.24, y + e / 2, zf - 0.195, i * 7 + k, k < 3);
        });
        if (luz && portas !== "correr" && portas !== "abrir") led(m, [a + 0.03, y - e / 2 - 1e-3, zf - 0.05], [w - 0.06, 0, 0], [0, -0.8, -0.6], 120);
      }
      C.push(() => {
        for (const s of [-1, 0, 1]) for (const q of [-1, 1]) tenisEm(m, VID, [c + s * w * 0.29 + q * 0.052, Y0 + 1e-3, zm + 0.06], { lado: q, ...CALC[s + 1] });
      });
    }
  }
  const enche = () => C.forEach((f) => f());
  if (portas === "vidro" || portas === "aberto") enche();
  else {
    m.no("dentro", [0, 0, 0], enche);
    so.push("dentro");
  }
  const hp = h - yb - 0.012 - e, cy = yb + 6e-3 + hp / 2;
  if (portas === "correr" || portas === "espelho" || portas === "vidro") {
    const np = l > 1.5 ? l > 2.2 ? 3 : 2 : 2, wp = (l - 2 * e) / np + 0.012;
    m.caixa("mtl", [l - 2 * e, 0.03, 0.066], [0, h - e - 0.015, zf + 0.036], { r: 1e-3, gi: false });
    m.caixa("mtl", [l - 2 * e, 6e-3, 0.066], [0, yb + 3e-3, zf + 0.036], { r: 1e-3, gi: false });
    for (let i = 0; i < np; i++) {
      const x = x0 + e + (l - 2 * e) / np * (i + 0.5), z = zf + 0.018 + i % 2 * 0.03;
      m.no("p" + i, [0, 0, 0], () => {
        const B = (mt, W = wp) => m.caixa(mt, [W, hp, 0.018], [x, cy, z], { r: 1e-3, s: 2, veio: "y" });
        if (portas === "correr") {
          B("fr");
          for (const s of [-1, 1]) m.caixa("mtl", [0.018, hp, 0.024], [x + s * (wp / 2 - 9e-3), cy, z + 1e-3], { r: 2e-3, s: 2, gi: false });
        } else if (portas === "espelho") {
          m.caixa("fr", [wp, hp, 0.012], [x, cy, z - 4e-3], { r: 1e-3, s: 2 });
          m.face("espelho", [x - wp / 2 + 0.016, cy - hp / 2 + 0.016, z + 32e-4], [wp - 0.032, 0, 0], [0, hp - 0.032, 0], { L: 0.18 });
          for (const s of [-1, 1]) m.caixa("mtl", [0.018, hp, 0.022], [x + s * (wp / 2 - 9e-3), cy, z + 1e-3], { r: 2e-3, s: 2, gi: false });
          for (const s of [-1, 1]) m.caixa("mtl", [wp - 0.03, 0.018, 0.02], [x, cy + s * (hp / 2 - 9e-3), z], { r: 2e-3, s: 2, gi: false });
        } else {
          const k = Math.round((wp - 0.04) / 0.018);
          m.superficie("vcan", (u, v) => [x - wp / 2 + 0.02 + u * (wp - 0.04), cy - hp / 2 + 0.02 + v * (hp - 0.04), z + 28e-4 * Math.abs(Math.sin(u * k * PI))], { nu: k * 10, nv: 1, gi: false });
          for (const s of [-1, 1]) m.caixa("mtl", [0.022, hp, 0.022], [x + s * (wp / 2 - 0.011), cy, z], { r: 2e-3, s: 2, gi: false });
          for (const s of [-1, 1]) m.caixa("mtl", [wp - 0.04, 0.022, 0.02], [x, cy + s * (hp / 2 - 0.011), z], { r: 2e-3, s: 2, gi: false });
        }
      });
    }
    A.push({ no: "p0", e: "px", max: (l - 2 * e) / np * 0.94 });
    if (np === 3) A.push({ no: "p2", e: "px", max: -(l - 2 * e) / np * 0.02 });
  } else if (portas === "abrir") {
    const np = n * 2, wp = (l - 2e-3) / np;
    for (let i = 0; i < np; i++) {
      const esq = i % 2 === 0, x = x0 + 1e-3 + wp * (esq ? i : i + 1);
      m.no("p" + i, [x, 0, d / 2 - 0.02], () => {
        const s = esq ? 1 : -1;
        m.caixa("fr", [wp - 3e-3, hp + yb - 0.06, 0.019], [s * wp / 2, cy + 4e-3, 95e-4], { r: 12e-4, s: 2, veio: "y", L: 0.16 });
        m.caixa("mtl", [0.01, 0.42, 0.018], [s * (wp - 0.04), 1.12, 0.028], { r: 3e-3, s: 3, gi: false });
      });
      A.push({ no: "p" + i, e: "y", max: esq ? -1.75 : 1.75, at: i % 3 * 0.12 });
    }
  }
  const mad = (c) => c === "#c8a77c" ? F.carvalho(null, { veio: "y" }) : c === "#70503a" ? F.nogueira(null, { veio: "y" }) : frente(c);
  const p = feito(m, { ...R0.M, ...VID, fr: mad(cor), fr2: mad(cor2 || cor), int: F.laminado("#e9dcc6"), int2: F.laminado("#dccdb4"), mtl: MET(mtl), espelho: MAT.espelho, vcan: { cor: "#6f6a62", rug: 0.1, vidro: 1, op: 0.42, dupla: 1 }, led_q: LED });
  return A.length ? abreFecha(p, A, { so, w0: 3.6 }) : p;
}
function ponte({ l = 1.44, h = 0.52, d = 0.36, cor = "#eceae5", mtl = "#1a1b1c" } = {}) {
  const m = new Molde("ponte"), A = [], n = 3, g = l / n;
  m.L = 0.13;
  m.caixa("fr", [l, h, d - 0.021], [0, 0, (d - 0.021) / 2], { r: 12e-4, s: 2, veio: "x" });
  for (let i = 0; i < n; i++) {
    m.no("p" + i, [0, h / 2, d - 0.02], () => m.caixa("fr", [g - 3e-3, h - 4e-3, 0.019], [-l / 2 + g * (i + 0.5), -h / 2, 95e-4], { r: 12e-4, s: 2, veio: "y" }));
    A.push({ no: "p" + i, e: "x", max: -1.35, at: i * 0.15 });
  }
  m.caixa("mtl", [l, 6e-3, 0.02], [0, -h / 2 - 3e-3, d - 0.04], { r: 1e-3, gi: false });
  led(m, [-l / 2 + 0.03, -h / 2 - 6e-3, d - 0.055], [l - 0.06, 0, 0], [0, -0.96, -0.28], 520);
  return abreFecha(feito(m, { fr: frente(cor), mtl: MET(mtl), led_q: LED }), A, { w0: 4.6 });
}
function criado({ tipo = "gavetas", w = 0.42, cor = "#eceae5", mtl = "#1a1b1c" } = {}) {
  const m = new Molde("cri_" + tipo), R0 = new Armario(), VID = {}, A = [];
  m.L = 0.08;
  const d = 0.34;
  if (tipo === "suspenso" || tipo === "gavetas") {
    const sus = tipo === "suspenso", h = sus ? 0.24 : 0.46, y0 = sus ? -0.12 : 0, yp = sus ? 0 : 0.08, n = sus ? 1 : 2, g = (h - yp - 0.02) / n;
    m.caixa("fr", [w, 0.02, d], [0, y0 + h - 0.01, d / 2], { r: 15e-4, s: 3, veio: "x" });
    m.caixa("fr", [w, h - yp - 0.02, d - 0.022], [0, y0 + yp + (h - yp - 0.02) / 2, (d - 0.022) / 2], { r: 1e-3, s: 2, veio: "x" });
    if (!sus) for (const x of [-1, 1]) for (const z of [0.03, d - 0.03]) m.caixa("mtl", [0.018, yp, 0.018], [x * (w / 2 - 0.02), yp / 2, z], { r: 2e-3, s: 2, gi: false });
    for (let i = 0; i < n; i++) {
      m.no("g" + i, [0, 0, 0], () => {
        m.caixa("fr", [w - 4e-3, g - 4e-3, 0.018], [0, y0 + yp + g * (i + 0.5), d - 0.011], { r: 12e-4, s: 2, veio: "x" });
        m.caixa("mtl", [0.13, 0.01, 0.016], [0, y0 + yp + g * (i + 0.5) + g * 0.22, d + 6e-3], { r: 3e-3, s: 3, gi: false });
        m.caixa("int", [w - 0.06, g * 0.6, d - 0.08], [0, y0 + yp + g * (i + 0.45), d / 2 - 0.01], { r: 2e-3, gi: false });
      });
      A.push({ no: "g" + i, e: "pz", max: 0.2, at: i * 0.2 });
    }
    if (sus) led(m, [-w / 2 + 0.03, y0 - 1e-3, 0.05], [w - 0.06, 0, 0], [0, -0.95, -0.3], 160);
  } else if (tipo === "redondo") {
    m.em(0, 0, d / 2, () => {
      m.revolve("fr", [[0, 0], [0.12, 0], [0.125, 6e-3], [0.125, 0.012], [0.018, 0.02], [0.018, 0.47], [0.18, 0.478], [0.19, 0.484], [0.19, 0.496], [0.186, 0.5], [0, 0.5]], { seg: 72 });
    });
  } else {
    const h = 0.5;
    for (const s of [-1, 1]) m.caixa("fr", [0.02, h, d], [s * (w / 2 - 0.01), h / 2, d / 2], { r: 15e-4, s: 3, veio: "y" });
    for (const y of [0.01, h - 0.01, 0.27]) m.caixa("fr", [w - 0.04, 0.02, d - 2e-3], [0, y, d / 2], { r: 15e-4, s: 3, veio: "x" });
    m.caixa("fr", [w - 0.04, h - 0.04, 0.01], [0, h / 2, 6e-3], { r: 1e-3, veio: "y" });
    led(m, [-w / 2 + 0.03, h - 0.022, d - 0.03], [w - 0.06, 0, 0], [0, -0.9, -0.43], 150);
    pilhaDe(m, R0, PILHAS[1].slice(0, 3).map(([q, o]) => [q, { ...o, w: 0.24, d: 0.27 }]), [0, 0.281, d / 2], { s: 4 });
  }
  const mad = (c) => c === "#c8a77c" ? F.carvalho(null) : c === "#70503a" ? F.nogueira(null) : frente(c);
  const p = feito(m, { ...R0.M, ...VID, fr: mad(cor), mtl: MET(mtl), int: { cor: "#d9d3c7", rug: 0.7 }, led_q: LED });
  return A.length ? abreFecha(p, A, { w0: 5.4 }) : p;
}
function painelCab({ l = 2, h = 1.2, tipo = "ripado", cor = "#c8a77c", luz = true } = {}) {
  const m = new Molde("pcab_" + tipo), t = 0.034;
  m.L = 0.15;
  m.caixa("md", [l, h, 0.012], [0, 0, 7e-3], { r: 1e-3, s: 2, veio: "y" });
  if (tipo === "ripado") {
    const n = Math.round(l / 0.04), g = l / n;
    for (let i = 0; i < n; i++) m.caixa("md", [g * 0.6, h, 0.02], [-l / 2 + g * (i + 0.5), 0, 0.023], { r: 18e-4, s: 2, veio: "y", L: 0.22, gi: i % 3 === 0 });
  } else {
    const nx = Math.round(l / 0.42), ny = Math.round(h / 0.4);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) m.caixa("est", [l / nx - 4e-3, h / ny - 4e-3, 0.045], [-l / 2 + l / nx * (i + 0.5), -h / 2 + h / ny * (j + 0.5), 0.032], { r: 0.02, s: 6, L: 0.12 });
  }
  if (luz) {
    m.caixa("md", [l, 0.02, 0.075], [0, h / 2 + 0.01, 0.038], { r: 15e-4, s: 3, veio: "x" });
    led(m, [-l / 2 + 0.03, h / 2 + 0.0205, 0.03], [l - 0.06, 0, 0], [0, 1, 0], 900);
    led(m, [-l / 2 + 0.03, h / 2 - 1e-3, 0.058], [l - 0.06, 0, 0], [0, -1, 0], 380);
  }
  void t;
  const mad = (c) => c === "#c8a77c" ? F.carvalho(null, { veio: "y" }) : c === "#70503a" ? F.nogueira(null, { veio: "y" }) : frente(c);
  return feito(m, { md: mad(cor), est: F.linho(cor), led_q: LED });
}
function bancada({ w = 0.95, d = 0.42, cor = "#c8a77c", cor2 = "#eceae5", mtl = "#1a1b1c", espelho = false } = {}) {
  const m = new Molde("banc"), A = [], h = 0.75;
  m.L = 0.11;
  m.caixa("md", [w, 0.03, d], [0, h - 0.015, 0], { r: 2e-3, s: 3, veio: "x" });
  for (const s of [-1, 1]) {
    m.caixa("mtl", [0.03, h - 0.03, 0.03], [s * (w / 2 - 0.03), (h - 0.03) / 2, d / 2 - 0.03], { r: 2e-3, s: 2 });
    m.caixa("mtl", [0.03, h - 0.03, 0.03], [s * (w / 2 - 0.03), (h - 0.03) / 2, -d / 2 + 0.03], { r: 2e-3, s: 2 });
    m.caixa("mtl", [0.026, 0.026, d - 0.09], [s * (w / 2 - 0.03), 0.12, 0], { r: 2e-3, s: 2, gi: false });
  }
  m.caixa("fundo_preto", [w - 0.12, 0.085, d - 0.06], [0, h - 0.076, -0.01], { r: 1e-3, gi: false });
  m.no("g0", [0, 0, 0], () => {
    m.caixa("fr", [w - 0.1, 0.095, 0.018], [0, h - 0.081, d / 2 - 0.015], { r: 12e-4, s: 2, veio: "x" });
    m.caixa("mtl", [0.16, 0.01, 0.014], [0, h - 0.07, d / 2 + 1e-3], { r: 3e-3, s: 3, gi: false });
    m.caixa("int", [w - 0.16, 0.05, d - 0.1], [0, h - 0.095, -0.01], { r: 1e-3, gi: false });
  });
  A.push({ no: "g0", e: "pz", max: 0.24 });
  if (espelho) {
    const r = 0.3;
    m.em(0, 1.22, -d / 2 + 0.018, () => {
      m.em(0, 0, 0, () => m.cilindro("mtl", r, 0.02, { seg: 96, b: 2e-3 }), [E, 0, 0]);
      m.em(0, 0, 0.0212, () => m.revolve("espelho", [[r - 0.012, 0], [0, 0]], { seg: 80 }), [E, 0, 0]);
      for (let i = 0; i < 24; i++) {
        const a = i / 24 * PI * 2, b = (i + 1) / 24 * PI * 2, p = [Math.cos(a) * (r - 6e-3), Math.sin(a) * (r - 6e-3), 0.0218], u = [(Math.cos(b) - Math.cos(a)) * (r - 6e-3), (Math.sin(b) - Math.sin(a)) * (r - 6e-3), 0];
        m.face("led_q", p, u, [Math.cos((a + b) / 2) * 8e-3, Math.sin((a + b) / 2) * 8e-3, 0], { gi: false, nu: 1, nv: 1, fl: 0 });
        if (i % 4 === 0) m.luz({ tipo: 3, g: 4, p: [p[0], p[1], 0.03], u: [u[0] * 4, u[1] * 4, 0], n: [0, 0, 1], a: 1, c: [2.2, 2.2, 2.2], area: 0.3, r: 5e-3, b: 0.014 });
      }
    });
    for (const [x, mt, hh, rr] of [[-0.3, "vd", 0.12, 0.018], [-0.25, "dour", 0.09, 0.015], [0.3, "dour", 0.14, 0.013]]) m.em(x, h, -0.1, () => m.revolve(mt, [[0, 0], [rr, 0], [rr + 2e-3, 4e-3], [rr + 2e-3, hh * 0.7], [rr * 0.5, hh * 0.78], [rr * 0.5, hh], [0, hh]], { seg: 32, gi: false }));
  }
  const mad = (c) => c === "#c8a77c" ? F.carvalho(null) : c === "#70503a" ? F.nogueira(null) : frente(c);
  return abreFecha(feito(m, { md: mad(cor), fr: mad(cor2), mtl: MET(mtl), int: { cor: "#d9d3c7", rug: 0.7 }, espelho: MAT.espelho, led_q: LED, vd: { cor: "#7f8f7a", rug: 0.2 }, dour: MET("#b8935a") }), A, { w0: 5.4 });
}
function nichosParede({ l = 0.95, cor = "#c8a77c", mtl = "#1a1b1c" } = {}) {
  const m = new Molde("nicp"), d = 0.2;
  m.L = 0.1;
  for (const [x2, y, w] of [[-0.1, -0.17, l - 0.2], [0.1, 0.17, l - 0.2]]) {
    m.caixa("md", [w, 0.026, d], [x2, y, d / 2], { r: 2e-3, s: 3, veio: "x" });
    for (const s of [-1, 1]) m.caixa("mtl", [6e-3, 0.05, d - 0.02], [x2 + s * (w / 2 - 0.07), y - 0.03, d / 2], { r: 1e-3, gi: false });
    led(m, [x2 - w / 2 + 0.04, y - 0.0135, d - 0.04], [w - 0.08, 0, 0], [0, -0.95, -0.3], 200);
  }
  const r = alea(6);
  let x = -l / 2 + 0.06;
  for (let i = 0; i < 9; i++) {
    const w = 0.016 + 0.016 * r(), h = 0.17 + 0.06 * r();
    m.caixa(["ra", "rb", "rc", "rd", "re"][i % 5], [w, h, 0.13], [x + w / 2, -0.157 + h / 2, 0.09], { r: 15e-4, s: 2, gi: i % 3 === 0 });
    x += w + 1e-3;
  }
  m.em(0.26, -0.157, 0.1, () => m.revolve("cer", [[0, 0], [0.04, 0], [0.055, 0.03], [0.05, 0.085], [0.026, 0.12], [0.03, 0.14], [0.026, 0.14], [0.022, 0.12], [0, 0.12]], { seg: 48 }));
  m.em(-0.16, 0.183, 0.1, () => m.revolve("cer", [[0, 0], [0.045, 0], [0.05, 0.07], [0.046, 0.07], [0.042, 0.012], [0, 0.012]], { seg: 44 }));
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4, q = 0.03 + 0.05 * r();
    m.tubo("fol", [[-0.16, 0.24, 0.1], [-0.16 + Math.cos(a) * q, 0.3 + 0.05 * r(), 0.1 + Math.sin(a) * q], [-0.16 + Math.cos(a) * q * 1.9, 0.29 + 0.05 * r(), 0.1 + Math.sin(a) * q * 1.5]], 45e-4, { n: 10, lados: 5, gi: false });
  }
  const mad = (c) => c === "#c8a77c" ? F.carvalho(null) : c === "#70503a" ? F.nogueira(null) : frente(c), liv = (c) => ({ cor: c, rug: 0.55, det: "linho", detA: 0.4 });
  return feito(m, { md: mad(cor), mtl: MET(mtl), led_q: LED, ra: liv("#d9d4c8"), rb: liv("#2b3038"), rc: liv("#a65a3e"), rd: liv("#7d8a80"), re: liv("#c9b48a"), cer: { cor: "#d8d1c4", rug: 0.55, det: "cimento", detA: 0.4 }, fol: { cor: "#4f6b43", rug: 0.5, det: "plastico", dupla: 1 } });
}
function leaoParede() {
  const m = new Molde("leaop"), W = 0.9, H = 0.6;
  m.L = 0.2;
  m.caixa("lat", [W, H, 0.022], [0, 0, 0.012], { r: 15e-4, s: 2, faces: "xXyYz" });
  m.face("foto", [-W / 2, -H / 2, 0.0232], [W, 0, 0], [0, H, 0], { L: 0.2, uv: [0, 0] });
  m.sombra([0.05, 0.08, 0.05], [W - 0.02, H - 0.02, 0.02], [0, 0, 0.012]);
  const p = feito(m, { lat: { cor: "#121213", rug: 0.6, det: "linho" }, foto: { tex: "leao", cor: "#ffffff", esc: [W, H], rug: 0.55, f0: 0.045, det: "polido", detA: 0.1 } });
  const g = p.partes.find((q2) => q2.mat === "foto").geo, uv = g.attributes.uv, q = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, W / 2 + q.getX(i), H / 2 - q.getY(i));
  uv.needsUpdate = true;
  return p;
}
export {
  ROUPA,
  bancada,
  camaNova,
  criado,
  guardaRoupa,
  leaoParede,
  nichosParede,
  painelCab,
  ponte,
  travesseiro
};
