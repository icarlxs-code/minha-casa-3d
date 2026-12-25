import {
  GRANITO,
  cheio,
  compras,
  cuba,
  tampoFurado
} from "./c_cozinha_hoje.js";
import {
  abreFecha
} from "./c_pecas_vida.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  feito,
  marca
} from "./c_pecas_marcas.js";
import {
  MAT
} from "./c_pecas_materiais.js";
import {
  Molde,
  alea
} from "./c_nucleo_malha.js";

// v2/js/cozinha/marcenaria.js
var PI = Math.PI;
var GAP = 15e-4;
var E = 0.018;
var laca = (c) => ({ cor: c, rug: 0.46, det: "plastico", detE: 0.01, detA: 0.25, f0: 0.045 });
var FRENTES = { branco: { n: "Branco fosco", c: "#eceae5", m: () => laca("#eceae5") }, off: { n: "Off-white", c: "#ddd6c8", m: () => laca("#ddd6c8") }, greige: { n: "Greige", c: "#b9ae9f", m: () => laca("#b9ae9f") }, verde: { n: "Verde sálvia", c: "#8b9883", m: () => laca("#8b9883") }, floresta: { n: "Verde floresta", c: "#35483d", m: () => laca("#35483d") }, azul: { n: "Azul-petróleo", c: "#2f4a57", m: () => laca("#2f4a57") }, grafite: { n: "Grafite", c: "#46494d", m: () => laca("#46494d") }, preto: { n: "Preto fosco", c: "#1c1d1f", m: () => laca("#1c1d1f") }, terracota: { n: "Terracota", c: "#a9694b", m: () => laca("#a9694b") }, carvalho: { n: "Carvalho", c: "#c8a77c", m: () => F.carvalho(null, { veio: "y" }) }, nogueira: { n: "Nogueira", c: "#70503a", m: () => F.nogueira(null, { veio: "y" }) } };
var CORES_F = Object.values(FRENTES).map((f) => ({ n: f.n, c: f.c }));
var frente = (c) => {
  const f = Object.values(FRENTES).find((q) => q.c === c) || FRENTES[c];
  return f ? f.m() : laca(c || "#eceae5");
};
var PEDRAS = { quartzo: { n: "Quartzo branco", m: { tex: "f_argila", esc: [1.7, 1.7], cor: [1.25, 1.24, 1.22], rug: 0.42, nor: 0.04, f0: 0.05, det: "polido", detA: 0.1 } }, calacatta: { n: "Calacatta", m: { ...MAT.calacatta, rug: 0.9 } }, nero: { n: "Preto São Gabriel", m: { ...MAT.nero } }, cinza: { n: "Cinza concreto", m: { tex: "f_reboco", esc: [2.1, 2.1], cor: "#b9babc", rug: 0.6, nor: 0.15, f0: 0.05, det: "cimento", detA: 0.12 } }, travertino: { n: "Travertino", m: { ...MAT.travertino, rug: 0.7 } }, granilite: { n: "Granilite", m: { tex: "granilite", esc: [1.2, 1.2], rug: 0.7, f0: 0.05, det: "polido", detA: 0.1 } }, granito: { n: "Granito de hoje", m: GRANITO } };
var base0 = (o) => ({ fr: frente(o.cor), fr2: frente(o.cor2 || o.cor), cx: { ...laca("#e3e1db"), dentro: 1 }, pedra: (PEDRAS[o.pedra] || PEDRAS.quartzo).m, rod: { dentro: 1, cor: "#1b1c1d", rug: 0.55, det: "plastico" }, perf: { cor: o.metal || "#1b1c1e", rug: 0.42, det: "escovado", f0: 0.05, ...o.metal ? { met: 1, rug: 0.32 } : {} }, led_b: { cor: "#fff", rug: 0.6, emi: "#ffffff", emiI: 9, grupo: 4 }, cubam: { dentro: 1, cor: o.cubaPreta ? "#222325" : "#b0b2b4", rug: o.cubaPreta ? 0.5 : 0.28, met: o.cubaPreta ? 0 : 1, det: "escovado", detA: 0.4, dupla: 1, f0: 0.05 }, acin: { dentro: 1, cor: "#b9bbbd", rug: 0.3, met: 1, det: "escovado" }, vfum: { cor: "#24282b", rug: 0.05, vidro: 1, op: 0.45, dupla: 1 }, vcan: { cor: "#dfe9e6", rug: 0.1, vidro: 1, op: 0.3, dupla: 1 }, louca: { dentro: 1, cor: "#e8e6e0", rug: 0.14, det: "polido", f0: 0.05 }, louca2: { dentro: 1, cor: "#8b9883", rug: 0.4, det: "polido", f0: 0.045 }, grao: { cor: "#c9a86a", rug: 0.9, det: "cimento", detE: 0.02 }, cafe: { cor: "#3b2418", rug: 0.8, det: "cimento", detE: 0.02 }, vp: { cor: "#e6eeec", rug: 0.05, vidro: 1, op: 0.16, dupla: 1 }, mad: { ...MAT.carvalho, dentro: 1 }, visor: { cor: "#0a0b0c", rug: 0.06, f0: 0.05 }, luzv: { cor: "#cfe6ff", emi: "#bfe0ff", emiI: 2.4, rug: 0.5 } });
function pilhaPratos(m, x, y, z, n = 5, r = 0.1) {
  for (let i = 0; i < n; i++) m.em(x, y + i * 0.012, z, () => m.revolve("louca", [[0, 2e-3], [r * 0.55, 2e-3], [r * 0.62, 45e-4], [r, 0.016], [r + 15e-4, 0.0175], [r - 2e-3, 0.0178], [r * 0.6, 75e-4], [0, 55e-4]], { seg: 56, gi: false }));
}
function copos(m, x, y, z, n = 3, p = 0.075) {
  for (let i = 0; i < n; i++) m.em(x + i * p, y, z, () => m.revolve("vp", [[0, 4e-3], [0.028, 4e-3], [0.03, 0], [0.034, 0.11], [0.0325, 0.11], [0.029, 8e-3]], { seg: 40, gi: false }));
}
function pote(m, x, y, z, mt = "grao", h = 0.14, r = 0.045) {
  m.em(x, y, z, () => {
    m.revolve(mt, [[0, 4e-3], [r - 4e-3, 4e-3], [r - 4e-3, h * 0.72], [0, h * 0.76]], { seg: 40, gi: false });
    m.revolve("vp", [[r - 4e-3, 0], [r, 4e-3], [r, h], [r - 4e-3, h + 4e-3]], { seg: 48, gi: false });
    m.em(0, h + 2e-3, 0, () => m.cilindro("mad", r - 2e-3, 0.018, { seg: 44, gi: false, b: 2e-3 }));
  });
}
function tigelas(m, x, y, z, n = 3) {
  for (let i = 0; i < n; i++) m.em(x, y + i * 0.022, z, () => m.revolve(i % 2 ? "louca2" : "louca", [[0, 2e-3], [0.03, 2e-3], [0.034, 0], [0.06, 0.032], [0.071, 0.06], [0.0695, 0.0605], [0.056, 0.034], [0.03, 6e-3], [0, 6e-3]], { seg: 56, gi: false }));
}
function panelas(m, x, y, z) {
  m.em(x, y, z, () => {
    m.revolve("perf", [[0, 0], [0.095, 0], [0.102, 6e-3], [0.104, 0.095], [0.1015, 0.095], [0.098, 8e-3], [0, 6e-3]], { seg: 64, gi: false });
    m.revolve("vp", [[0, 0.112], [0.05, 0.109], [0.102, 0.096]].reverse(), { seg: 56, gi: false });
    m.em(0, 0.112, 0, () => m.cilindro("perf", 0.016, 0.02, { seg: 30, gi: false }));
    for (const s of [-1, 1]) m.tubo("perf", [[s * 0.1, 0.075, -0.03], [s * 0.132, 0.078, -0.022], [s * 0.132, 0.078, 0.022], [s * 0.1, 0.075, 0.03]], 55e-4, { n: 24, lados: 12 });
  });
}
function corpo(m, x0, x1, y0, y1, z0, z1, { mat = "fr", int = "cx", prat = 0, topo = true } = {}) {
  const w = x1 - x0, h = y1 - y0, d = z1 - z0, cz = (z0 + z1) / 2;
  for (const s of [0, 1]) m.caixa(mat, [E, h, d], [s ? x1 - E / 2 : x0 + E / 2, (y0 + y1) / 2, cz], { r: 8e-4, L: 0.16, veio: "y" });
  for (const y of topo ? [y0 + E / 2, y1 - E / 2] : [y0 + E / 2]) m.caixa(int, [w - 2 * E, E, d], [(x0 + x1) / 2, y, cz], { r: 0, s: 0, L: 0.2 });
  m.caixa(int, [w - 2 * E, h - 2 * E, 6e-3], [(x0 + x1) / 2, (y0 + y1) / 2, z0 + 6e-3], { r: 0, s: 0, L: 0.2 });
  for (let i = 1; i <= prat; i++) m.caixa(int, [w - 2 * E - 2e-3, E, d - 0.03], [(x0 + x1) / 2, y0 + h * i / (prat + 1), cz - 0.012], { r: 0, s: 0, L: 0.2 });
}
function porta(m, A, n, x0, x1, y0, y1, z, ab, { mat = "fr", pux = "cava", vidro = null, fundo = 0.4, at = 0 } = {}) {
  const w = x1 - x0 - 2 * GAP, h = y1 - y0 - 2 * GAP, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, no = n;
  const face = () => {
    if (vidro) {
      const b = 0.022;
      for (const s2 of [-1, 1]) m.caixa("perf", [b, h, 0.02], [s2 * (w / 2 - b / 2), 0, 0.01], { r: 15e-4, L: 0.16 });
      for (const s2 of [-1, 1]) m.caixa("perf", [w - 2 * b, b, 0.02], [0, s2 * (h / 2 - b / 2), 0.01], { r: 15e-4, L: 0.16 });
      if (vidro === "vcan") {
        const g = w - 2 * b, k = Math.round(g / 0.0125);
        m.superficie("vcan", (u, v) => [(u - 0.5) * g, (v - 0.5) * (h - 2 * b), 0.01 + 2e-3 * Math.abs(Math.sin(u * k * PI))], { nu: k * 8, nv: 1, gi: false, esc: [g, h] });
      } else m.face(vidro, [-w / 2 + b, -h / 2 + b, 0.01], [w - 2 * b, 0, 0], [0, h - 2 * b, 0], { gi: false, nu: 1, nv: 1 });
    } else m.caixa(mat, [w, h, E], [0, 0, E / 2], { r: 14e-4, s: 3, L: 0.14, veio: "y" });
    const hor = ab === "g" || ab === "c" || ab === "b", pz = E + 2e-4;
    if (pux === "perfil") {
      if (hor) m.caixa("perf", [w - 2e-3, 0.018, 0.012], [0, (ab === "c" ? -1 : 1) * (h / 2 - 9e-3), pz + 4e-3], { r: 2e-3, s: 3, gi: false });
      else m.caixa("perf", [0.014, Math.min(h - 4e-3, 0.9), 0.012], [(ab === "e" ? 1 : -1) * (w / 2 - 7e-3), 0, pz + 4e-3], { r: 2e-3, s: 3, gi: false });
    } else if (pux === "barra") {
      const l = Math.min(0.32, (hor ? w : h) * 0.55), y = hor ? ab === "c" ? -h / 2 + 0.045 : h / 2 - 0.045 : y0 > 1.2 ? -h / 2 + l / 2 + 0.05 : h / 2 - l / 2 - 0.05, x = hor ? 0 : (ab === "e" ? 1 : -1) * (w / 2 - 0.032);
      m.em(x, y, pz, () => {
        for (const s2 of [-1, 1]) m.em(hor ? s2 * (l / 2 - 0.02) : 0, hor ? 0 : s2 * (l / 2 - 0.02), 0, () => m.cilindro("perf", 45e-4, 0.026, { gi: false, seg: 18 }), [PI / 2, 0, 0]);
        m.caixa("perf", hor ? [l, 0.01, 0.01] : [0.01, l, 0.01], [0, 0, 0.03], { r: 3e-3, s: 3, gi: false });
      });
    } else if (pux === "cava") {
      if (hor) m.caixa("rod", [w - 4e-3, 35e-4, 4e-3], [0, (ab === "c" ? -1 : 1) * (h / 2 + 12e-4), 0.01], { r: 5e-4, s: 1, gi: false });
    }
  };
  if (ab === "g") {
    m.no(no, [cx, cy, z], () => {
      face();
      const gw = w - 0.05, gh = Math.min(h - 0.05, 0.16), g0 = -h / 2 + 0.022;
      for (const s2 of [-1, 1]) m.caixa("acin", [0.012, gh, fundo], [s2 * gw / 2, g0 + gh / 2, -fundo / 2], { r: 2e-3, gi: false });
      m.caixa("cx", [gw, 0.012, fundo], [0, g0 + 6e-3, -fundo / 2], { r: 0, s: 0, gi: false });
      m.caixa("cx", [gw, gh, 0.012], [0, g0 + gh / 2, -fundo + 6e-3], { r: 0, s: 0, gi: false });
      if (h < 0.2) {
        for (let i = 0; i < 4; i++) m.caixa("mad", [6e-3, 0.045, fundo - 0.02], [-gw / 2 + gw * (i + 1) / 5, g0 + 0.034, -fundo / 2], { r: 1e-3, gi: false });
        const R = alea(cx * 100 | 0);
        for (let i = 0; i < 9; i++) m.caixa("acin", [0.01, 2e-3, 0.17], [-gw / 2 + 0.03 + (gw - 0.06) * i / 8, g0 + 0.018, -fundo * 0.42 - R() * 0.05], { r: 8e-4, gi: false });
      } else {
        pilhaPratos(m, -gw / 4, g0 + 0.013, -fundo * 0.35, 4, Math.min(0.1, gw * 0.23));
        tigelas(m, gw / 4, g0 + 0.013, -fundo * 0.35, 2);
      }
    });
    A.push({ no, e: "pz", max: fundo * 0.82, at });
    return;
  }
  if (ab === "c") {
    m.no(no, [cx, y1 - GAP, z], () => m.em(0, -h / 2, 0, face));
    A.push({ no, e: "x", max: -1.45, at });
    return;
  }
  if (ab === "b") {
    m.no(no, [cx, y0 + GAP, z], () => m.em(0, h / 2, 0, face));
    A.push({ no, e: "x", max: 1.45, at });
    return;
  }
  const s = ab === "e" ? -1 : 1;
  m.no(no, [cx + s * w / 2, cy, z], () => m.em(-s * w / 2, 0, 0, face));
  A.push({ no, e: "y", max: s * 1.72, at });
}
var torneiraNova = (m, x, y, z, mt) => m.em(x, y, z, () => {
  m.cilindro(mt, 0.026, 6e-3, { gi: false, seg: 48, b: 15e-4 });
  m.cilindro(mt, 0.0205, 0.115, { gi: false, seg: 40, b: 2e-3 });
  m.tubo(mt, [[0, 0.1, 0], [0, 0.24, 0], [0, 0.315, 0.025], [0, 0.345, 0.085], [0, 0.315, 0.145], [0, 0.262, 0.158]], 0.0115, { n: 90, lados: 24 });
  m.em(0, 0.262, 0.158, () => m.cilindro(mt, 0.0148, 0.052, { y: -0.05, gi: false, seg: 36 }), [-0.12, 0, 0]);
  m.em(0.0205, 0.085, 0, () => {
    m.em(0, 0, 0, () => m.cilindro(mt, 0.012, 0.022, { gi: false, seg: 30 }), [0, 0, -PI / 2]);
    m.caixa(mt, [7e-3, 0.075, 0.012], [0.02, 0.035, 0], { r: 3e-3, s: 3, gi: false });
  });
});
function fornoEmb(m, A, n, x0, x1, y0, y1, z, { nome = "", abre = "b" } = {}) {
  const w = x1 - x0 - 4e-3, h = y1 - y0 - 4e-3, cx = (x0 + x1) / 2, pn = Math.min(0.095, h * 0.24);
  m.em(cx, y1 - 2e-3 - pn / 2, z, () => {
    m.caixa("visor", [w, pn - 3e-3, 0.02], [0, 0, 0.01], { r: 2e-3, s: 3, L: 0.14 });
    m.caixa("luzv", [0.052, 0.015, 4e-4], [0, 0, 0.0203], { r: 1e-4, s: 1, gi: false });
    for (const s of [-1, 1]) m.em(s * w * 0.32, 0, 0.02, () => {
      m.cilindro("acin", 0.017, 0.02, { gi: false, seg: 48, b: 15e-4 });
      m.caixa("visor", [2e-3, 4e-4, 0.012], [0, 0.0202, -8e-3], { r: 1e-4, s: 1, gi: false });
    }, [PI / 2, 0, 0]);
    if (nome) marca(m, "acin", nome, 0.01, [w * 0.17, -2e-3, 0.0204], {});
  });
  const ph = h - pn;
  m.no(n, [cx, y0 + 2e-3, z], () => {
    m.caixa("visor", [w, ph - 2e-3, 0.022], [0, ph / 2, 0.011], { r: 3e-3, s: 3, L: 0.14 });
    m.caixa("fundo_preto", [w - 0.13, ph - 0.15, 6e-4], [0, ph * 0.47, 0.0222], { r: 2e-4, s: 1, gi: false });
    m.em(0, ph - 0.045, 0.022, () => {
      for (const s of [-1, 1]) m.em(s * (w / 2 - 0.05), 0, 0, () => m.cilindro("acin", 6e-3, 0.03, { gi: false, seg: 20 }), [PI / 2, 0, 0]);
      m.em(-w / 2 + 0.03, 0, 0.034, () => m.cilindro("acin", 8e-3, w - 0.06, { gi: false, seg: 28 }), [0, 0, -PI / 2]);
    });
  });
  A.push({ no: n, e: "x", max: 1.35 });
}
var ventilada = (m, w, h) => {
  for (let i = 0; i < 9; i++) m.caixa("rod", [w * 0.6, 6e-3, 12e-4], [0, -h / 2 + 0.05 + i * 0.016, E + 2e-4], { r: 4e-4, s: 1, gi: false });
};
function balcao({ l = 1.17, d = 0.5, h = 0.9, mods, cor = "branco", cor2, pedra = "quartzo", pux = "cava", cubaX = null, cubaW = 0.42, metal, preto = true, ret = true, lados = "", nome, cubaPreta } = {}) {
  const m = new Molde("balcao"), A = [];
  m.L = 0.14;
  const x0 = -l / 2, zf = d / 2 - 0.024, zt = -d / 2 + 2e-3, yb = 0.1, yt = h - 0.022, tt = 0.02;
  const sw = mods.reduce((s, q) => s + q.w, 0), k = l / sw;
  tampoFurado(m, "pedra", x0, x0 + l, -d / 2, d / 2, h, tt, cubaX != null ? [[cubaX, 0.012, cubaW, 0.315, 0.03]] : []);
  m.caixa("pedra", [l, 0.028, 0.016], [0, h - 0.03, d / 2 - 8e-3], { r: 12e-4, L: 0.2 });
  if (ret) m.caixa("pedra", [l, 0.1, 0.014], [0, h + 0.05, -d / 2 + 7e-3], { r: 12e-4, L: 0.2 });
  if (cubaX != null) {
    cuba(m, cubaX, 0.012, cubaW + 8e-3, 0.322, h - 3e-3, 0.17, { mat: "cubam", ralo: 0.045 });
    torneiraNova(m, cubaX, h, -d / 2 + 0.052, "torn");
  }
  m.caixa("rod", [l - 0.02, yb - 0.012, 0.014], [0, (yb - 0.012) / 2, zf - 0.05], { r: 1e-3, L: 0.2 });
  for (const s of [-1, 1]) if (!lados || lados.includes(s < 0 ? "e" : "d")) m.caixa("fr", [E, h - tt - 4e-3, d - 0.032], [s * (l / 2 - E / 2), (h - tt - 4e-3) / 2, -4e-3], { r: 8e-4, L: 0.16, veio: "y" });
  let x = x0, i = 0;
  for (const q of mods) {
    const w = q.w * k, a = x, b = x + w, cx = (a + b) / 2;
    x = b;
    i++;
    const no = "p" + i, op = { pux, fundo: d - 0.09 };
    const F2 = (n, ...r) => porta(m, A, n, ...r);
    if (q.t === "vazio") continue;
    if (q.t === "lava") {
      corpo(m, a, b, yb, yt, zt, zf, {});
      F2(no, a, b, yb, yt, zf, "b", op);
      continue;
    }
    corpo(m, a, b, yb, yt, zt, zf, { prat: /^p|aberto/.test(q.t) && !(cubaX != null && Math.abs(cx - cubaX) < w / 2) ? 1 : 0, topo: !(cubaX != null && Math.abs(cx - cubaX) < w / 2 + cubaW / 2) });
    if (q.t === "aberto") {
      for (const y of [yb + E, yb + (yt - yb) / 2 + E / 2]) {
        if (y < 0.3) panelas(m, cx, y, 0);
        else {
          pilhaPratos(m, cx - w * 0.18, y, 0, 6, Math.min(0.1, w * 0.2));
        }
      }
      continue;
    }
    if (q.t === "forno") {
      const fh = Math.min(0.46, yt - yb - 0.12);
      if (yt - yb - fh > 0.1) {
        F2(no + "g", a, b, yb, yt - fh, zf, "g", op);
      }
      fornoEmb(m, A, no, a + 3e-3, b - 3e-3, yt - fh, yt - 2e-3, zf, { nome: q.nome });
      continue;
    }
    if (q.t === "g3") {
      const H = yt - yb;
      const L = [[0, 0.4], [0.4, 0.76], [0.76, 1]];
      L.forEach(([u, v], j) => F2(no + j, a, b, yb + H * u, yb + H * v, zf, "g", { ...op, at: 0.3 * (2 - j) }));
      continue;
    }
    if (q.t === "g2p") {
      const H = yt - yb;
      F2(no + "g", a, b, yt - H * 0.22, yt, zf, "g", op);
      F2(no, a, b, yb, yt - H * 0.22, zf, "e", op);
      m.em(cx, yb + E, -0.02, () => panelas(m, 0, 0, 0));
      continue;
    }
    if (q.t === "gas") {
      porta(m, A, no, a, b, yb, yt, zf, "d", op);
      m.no(no, [cx + (w - 2 * GAP) / 2, (yb + yt) / 2, zf], () => m.em(-(w - 2 * GAP) / 2, 0, 0, () => ventilada(m, w, yt - yb)));
      m.em(cx, yb + E, -0.01, () => {
        m.revolve("acin", [[0, 0], [0.13, 0], [0.165, 0.05], [0.172, 0.09], [0.172, 0.27], [0.14, 0.34], [0.06, 0.38], [0, 0.385]], { seg: 52, gi: false });
        m.cilindro("acin", 0.02, 0.08, { y: 0.38, gi: false, seg: 24 });
      });
      continue;
    }
    if (q.t === "lixo") {
      porta(m, A, no, a, b, yb, yt, zf, "g", { ...op, fundo: 0.36 });
      m.no(no, [cx, (yb + yt) / 2, zf], () => {
        for (const s of w > 0.32 ? [-1, 1] : [0]) m.caixa(s > 0 ? "fr2" : "rod", [w > 0.32 ? w / 2 - 0.05 : w - 0.07, 0.3, 0.28], [s * (w / 4 - 0.01), -0.02, -0.18], { r: 0.012, s: 3, gi: false });
      });
      continue;
    }
    const pia = cubaX != null && Math.abs(cx - cubaX) < w / 2;
    if (!pia) {
      const ym = yb + (yt - yb) / 2 + E / 2;
      m.no("viv", [0, 0, 0], () => {
        compras(m, a + E, b - E, yb + E, zf - 0.05, ym - yb - 2 * E, d - 0.12, i);
        compras(m, a + E, b - E, ym, zf - 0.05, yt - ym - E - 0.02, d - 0.12, i + 1);
      });
    } else {
      m.em(cx, yb + E, 0.02, () => {
        m.revolve("louca2", [[0, 0], [0.04, 0], [0.042, 0.12], [0.02, 0.16], [0.016, 0.2], [0, 0.2]], { seg: 36, gi: false });
      });
    }
    if (q.t === "p2") {
      F2(no + "a", a, cx, yb, yt, zf, "e", op);
      F2(no + "b", cx, b, yb, yt, zf, "d", op);
    } else F2(no, a, b, yb, yt, zf, q.t === "p1d" ? "d" : "e", op);
  }
  const p = feito(m, { ...base0({ cor, cor2, pedra, metal, cubaPreta }), ...cheio(m), torn: preto ? { cor: "#1a1b1c", rug: 0.4, det: "plastico", detE: 0.01, f0: 0.05 } : { cor: "#cfd1d3", rug: 0.14, met: 1, det: "polido" } });
  return abreFecha(p, A, { w0: 4.6, so: ["viv"] });
}
function aereo({ l = 1.17, h = 0.6, d = 0.33, mods, cor = "branco", cor2, pux = "cava", led = true, metal } = {}) {
  const m = new Molde("aereo"), A = [];
  m.L = 0.14;
  const x0 = -l / 2, y0 = -h / 2, y1 = h / 2, zf = d - E;
  const k = l / mods.reduce((s, q) => s + q.w, 0);
  let x = x0, i = 0;
  for (const q of mods) {
    const w = q.w * k, a = x, b = x + w, cx = (a + b) / 2;
    x = b;
    i++;
    const no = "a" + i, b0 = q.t === "micro" ? y0 + 0.33 : q.t === "coifa" ? y0 + 0.155 : y0, op = { pux, at: 0.12 * i }, pr = y1 - b0 > 0.5 ? 1 : 0;
    corpo(m, a, b, b0, y1, 2e-3, zf, { mat: q.t === "aberto" ? "fr2" : "fr", int: q.t === "aberto" || q.t === "vidro" ? "fr2" : "cx", prat: pr });
    const ps = [b0 + E, ...pr ? [b0 + (y1 - b0) / 2 + E / 2] : []];
    ps.forEach((y, j) => {
      const fechado = !/aberto|vidro|canel/.test(q.p || q.t);
      if (fechado && (ps.length < 2 || (i + j) % 2 === 0)) {
        m.no("viv", [0, 0, 0], () => compras(m, a + E, b - E, y, zf - 0.03, (ps[j + 1] ?? y1) - y - 2 * E, zf - 0.05, i + j));
      } else if ((i + j) % 2) {
        pilhaPratos(m, cx - w * 0.18, y, d * 0.46, 6, Math.min(0.105, w * 0.22, d * 0.3));
        tigelas(m, cx + w * 0.24, y, d * 0.46, Math.min(4, 3));
      } else if (w > 0.3) {
        copos(m, cx - w * 0.3, y, d * 0.42, Math.max(2, Math.floor(w * 0.6 / 0.075)));
      } else pote(m, cx, y, d * 0.45, "cafe", 0.13, 0.04);
    });
    if (q.t === "aberto") continue;
    if (q.t === "micro") microNicho(m, A, no, a, b, y0, b0, d);
    if (q.t === "coifa") depurador(m, a, b, y0, b0, d);
    const t = q.p || q.t;
    if (t === "basc" || q.t === "coifa" && !q.p) porta(m, A, no + "c", a, b, b0, y1, zf, "c", op);
    else if (t === "vidro" || t === "canel") {
      const v = t === "canel" ? "vcan" : "vfum";
      if (w > 0.5) {
        porta(m, A, no + "a", a, cx, b0, y1, zf, "e", { ...op, vidro: v });
        porta(m, A, no + "b", cx, b, b0, y1, zf, "d", { ...op, vidro: v });
      } else porta(m, A, no, a, b, b0, y1, zf, "e", { ...op, vidro: v });
    } else if (t === "p2" || w > 0.52) {
      porta(m, A, no + "a", a, cx, b0, y1, zf, "e", op);
      porta(m, A, no + "b", cx, b, b0, y1, zf, "d", op);
    } else porta(m, A, no, a, b, b0, y1, zf, t === "p1d" ? "d" : "e", op);
    if (led && q.t !== "coifa" && q.t !== "micro") perfilLed(m, a + 0.02, b - 0.02, y0, d * 0.62);
  }
  const p = feito(m, { ...base0({ cor, cor2, metal }), ...cheio(m) });
  return abreFecha(p, A, { w0: 4.6, so: ["viv"] });
}
function perfilLed(m, a, b, y, z, { lm = 620, g = 4, mat = "led_b" } = {}) {
  m.caixa("acin", [b - a, 4e-3, 0.018], [(a + b) / 2, y - 12e-4, z], { r: 6e-4, gi: false });
  m.face(mat, [a + 4e-3, y - 36e-4, z - 6e-3], [b - a - 8e-3, 0, 0], [0, 0, 0.012], { gi: false, nu: 1, nv: 1 });
  const I = lm / PI / 100;
  m.luz({ tipo: 3, g, p: [a, y - 0.01, z], u: [b - a, 0, 0], n: [0, -1, 0], a: 1, c: [I, I, I], area: b - a, r: 5e-3, b: 0.016 });
}
function depurador(m, a, b, y0, y1, d) {
  const w = b - a, cx = (a + b) / 2, z = d * 0.5 + 0.075;
  m.caixa("acin", [w - 4e-3, 0.055, d + 0.15], [cx, y0 + 0.0275, z], { r: 4e-3, s: 3, L: 0.14 });
  m.caixa("acin", [w - 4e-3, y1 - y0 - 0.056, d - 0.01], [cx, (y0 + 0.055 + y1) / 2, d / 2 - 5e-3], { r: 2e-3, L: 0.14 });
  for (let i = 0; i < 4; i++) m.em(cx + (i - 1.5) * 0.045, y0 + 0.03, d + 0.15, () => m.cilindro("perf", 6e-3, 3e-3, { gi: false, seg: 24 }), [PI / 2, 0, 0]);
  for (const s of [-1, 1]) m.caixa("perf", [w * 0.4, 3e-3, d * 0.62], [cx + s * w * 0.22, y0 - 8e-4, z - 0.02], { r: 6e-4, gi: false });
  m.caixa("led_b", [w * 0.5, 2e-3, 0.02], [cx, y0 - 8e-4, d + 0.105], { r: 4e-4, gi: false });
  m.luz({ tipo: 3, g: 4, p: [a + w * 0.25, y0 - 6e-3, d + 0.105], u: [w * 0.5, 0, 0], n: [0, -1, -0.1], a: 1, c: [1.7, 1.7, 1.7], area: w * 0.5, r: 5e-3, b: 0.016 });
}
function microNicho(m, A, no, a, b, y0, y1, d) {
  const w = b - a - 0.036;
  corpo(m, a, b, y0, y1 + E, 2e-3, d - 2e-3, { int: "fr2" });
  m.em((a + b) / 2, y0 + E, d * 0.5, () => microCorpo(m, A, no + "m", Math.min(w - 0.02, 0.46), 0.262, d + 0.02));
}
function microCorpo(m, A, no, w, h, d, { cor = "visor", marcaN = "lg" } = {}) {
  m.caixa("perf", [w, h - 0.01, d - 0.022], [0, h / 2 + 5e-3, -0.011], { r: 6e-3, s: 3, L: 0.12 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * (w / 2 - 0.04), 0, b * (d / 2 - 0.04), () => m.cilindro("borracha", 0.011, 0.012, { gi: false, seg: 20 }));
  const pw = w * 0.245, zf = d / 2 - 0.022;
  m.em(w / 2 - pw / 2, h / 2 + 5e-3, zf, () => {
    m.caixa(cor, [pw - 1e-3, h - 0.012, 0.022], [0, 0, 0.011], { r: 3e-3, s: 3, L: 0.12 });
    m.caixa("luzv", [pw * 0.62, 0.014, 4e-4], [0, h * 0.33, 0.0222], { r: 1e-4, s: 1, gi: false });
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) m.caixa("perf", [pw * 0.17, 0.01, 6e-4], [(j - 1) * pw * 0.26, h * 0.14 - i * 0.026, 0.0222], { r: 2e-4, s: 1, gi: false });
    m.caixa("acin", [pw * 0.6, 0.018, 3e-3], [0, -h * 0.36, 0.0225], { r: 1e-3, gi: false });
  });
  const dw = w - pw;
  m.no(no, [-w / 2, h / 2 + 5e-3, zf], () => {
    m.caixa(cor, [dw - 2e-3, h - 0.012, 0.022], [dw / 2, 0, 0.011], { r: 3e-3, s: 3, L: 0.12 });
    m.caixa("fundo_preto", [dw - 0.1, h - 0.085, 5e-4], [dw / 2 - 0.01, 6e-3, 0.0222], { r: 2e-4, s: 1, gi: false });
    m.caixa("acin", [0.01, h * 0.66, 0.012], [dw - 0.022, 0, 0.03], { r: 3e-3, s: 3, gi: false });
    for (const s of [-1, 1]) m.caixa("acin", [0.01, 0.01, 0.012], [dw - 0.022, s * h * 0.29, 0.024], { r: 2e-3, gi: false });
    if (marcaN) marca(m, "acin", marcaN, 0.01, [dw / 2, -h / 2 + 0.022, 0.0223], {});
  });
  A.push({ no, e: "y", max: -1.6 });
}
function torre({ l = 0.6, d = 0.55, h = 2.2, mods, cor = "branco", cor2, pux = "cava", metal } = {}) {
  const m = new Molde("torre"), A = [];
  m.L = 0.16;
  const zf = d / 2 - 0.022, zt = -d / 2 + 2e-3, yb = 0.1;
  m.caixa("rod", [l - 0.02, yb - 0.012, 0.014], [0, (yb - 0.012) / 2, zf - 0.05], { r: 1e-3, L: 0.2 });
  for (const s of [-1, 1]) m.caixa("fr", [E, h, d - 0.022], [s * (l / 2 - E / 2), h / 2, -0.011], { r: 8e-4, L: 0.16, veio: "y" });
  const k = (h - yb) / mods.reduce((s, q) => s + q.h, 0);
  let y = yb, i = 0;
  for (const q of mods) {
    const a = y, b = y + q.h * k, no = "t" + ++i, op = { pux, fundo: d - 0.1, at: 0.1 * i };
    y = b;
    const pr = q.prat ?? (b - a > 0.9 ? 3 : b - a > 0.5 ? 1 : 0);
    corpo(m, -l / 2, l / 2, a, b, zt, zf, { prat: /forno|^g$/.test(q.t) ? 0 : pr, int: q.t === "aberto" || q.t === "micro" ? "fr2" : "cx" });
    if (q.t === "forno") {
      fornoEmb(m, A, no, -l / 2 + 4e-3, l / 2 - 4e-3, a + 2e-3, b - 2e-3, zf, { nome: q.nome });
      continue;
    }
    if (q.t === "micro") {
      m.em(0, a + E, zf - 0.17, () => microCorpo(m, A, no, Math.min(l - 0.06, 0.48), 0.27, 0.35));
      continue;
    }
    if (q.t === "g") {
      porta(m, A, no, -l / 2, l / 2, a, b, zf, "g", op);
      continue;
    }
    for (let j = 0; j <= pr; j++) {
      const Y = a + (b - a) * j / (pr + 1) + (j ? E / 2 : E);
      if (q.t !== "aberto") {
        m.no("viv", [0, 0, 0], () => compras(m, -l / 2 + E, l / 2 - E, Y, zf - 0.03, (b - a) / (pr + 1) - 2 * E, d - 0.1, i + j));
      } else if (j % 2) {
        pote(m, -l * 0.22, Y, 0, "grao", 0.16, 0.05);
        pote(m, 0, Y, 0, "cafe", 0.13, 0.045);
        if (l > 0.45) pote(m, l * 0.22, Y, 0, "grao", 0.13, 0.045);
      } else {
        pilhaPratos(m, -l * 0.16, Y, 0, 5, Math.min(0.11, l * 0.2));
        tigelas(m, l * 0.2, Y, 0, 3);
      }
    }
    if (q.t === "aberto") continue;
    if (q.t === "basc") porta(m, A, no, -l / 2, l / 2, a, b, zf, "c", op);
    else if (q.t === "p2" || l > 0.55 && q.t !== "p1") {
      porta(m, A, no + "a", -l / 2, 0, a, b, zf, "e", op);
      porta(m, A, no + "b", 0, l / 2, a, b, zf, "d", op);
    } else porta(m, A, no, -l / 2, l / 2, a, b, zf, q.lado || "e", op);
  }
  const p = feito(m, { ...base0({ cor, cor2, metal }), ...cheio(m) });
  return abreFecha(p, A, { w0: 4.4, so: ["viv"] });
}
function prateleiraLed({ l = 0.9, d = 0.2, mad = "nogueira", n = 1, vao = 0.32, led = true } = {}) {
  const m = new Molde("pratl");
  for (let i = 0; i < n; i++) {
    const y = (i - (n - 1) / 2) * vao;
    m.caixa("md", [l, 0.03, d], [0, y, d / 2], { r: 2e-3, s: 3, L: 0.14, veio: "x" });
    if (led) perfilLed(m, -l / 2 + 0.02, l / 2 - 0.02, y - 0.015, d * 0.5, { lm: 380 });
  }
  return feito(m, { ...base0({}), md: F[mad]() });
}
function barraGanchos({ l = 0.6, metal = null } = {}) {
  const m = new Molde("barra");
  m.em(-l / 2, 0, 0.045, () => m.cilindro("perf", 75e-4, l, { seg: 28, gi: false }), [0, 0, -PI / 2]);
  for (const s of [-1, 1]) m.em(s * (l / 2 - 0.03), 0, 0, () => m.cilindro("perf", 0.01, 0.046, { seg: 24, gi: false }), [PI / 2, 0, 0]);
  const n = Math.round(l / 0.1);
  for (let i = 0; i < n; i++) {
    const x = -l / 2 + l * (i + 0.5) / n;
    m.tubo("perf", [[x, 0.01, 0.045], [x, 4e-3, 0.055], [x, -0.03, 0.052], [x, -0.045, 0.058], [x, -0.036, 0.068]], 22e-4, { n: 26 });
    if (i % 2 === 0 && i < n - 0) m.em(x, -0.045, 0.06, () => {
      m.caixa("mad", [0.016, 0.13, 0.01], [0, -0.075, 0], { r: 4e-3, s: 3, gi: false });
      m.superficie(i % 4 ? "acin" : "mad", (u, v) => {
        const a = u * 2 * PI, b = v * PI / 2;
        return [Math.cos(a) * 0.03 * Math.sin(b), -0.185 - 0.035 * Math.cos(b) + 0.02, -Math.sin(a) * 0.012 * Math.sin(b)];
      }, { nu: 34, nv: 12, gi: false, dupla: true, ciclo: true });
    });
  }
  return feito(m, base0({ metal }));
}

export {
  FRENTES,
  CORES_F,
  frente,
  PEDRAS,
  pilhaPratos,
  copos,
  pote,
  tigelas,
  panelas,
  balcao,
  aereo,
  perfilLed,
  microCorpo,
  torre,
  prateleiraLed,
  barraGanchos
};
