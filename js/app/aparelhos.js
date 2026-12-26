import {
  copos,
  microCorpo,
  pilhaPratos
} from "./c_cozinha_marcenaria.js";
import {
  FORRO,
  FREEZER,
  GELADEIRA,
  PORTA,
  cheio,
  forro,
  hortifruti,
  linha,
  luzPorta,
  naPorta
} from "./c_cozinha_hoje.js";
import {
  abreFecha,
  cilX,
  cilZ
} from "./c_cozinha_movel.js";
import {
  assados,
  comLamp,
  fornoVivo,
  usa
} from "./c_pecas_comida.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  TR,
  escreve,
  feito,
  marca,
  rotula
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  MAT,
  M_CHAMA,
  chamas,
  comFogo
} from "./c_pecas_vida.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  alea,
  furo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/cozinha/aparelhos.js
var PI = Math.PI;
var H2 = PI / 2;
var inox = { cor: "#c9cbcd", rug: 0.4, met: 0.72, det: "escovado", detA: 0.18 };
var pre = { cor: "#17181a", rug: 0.42, det: "plastico", detE: 0.01, detA: 0.25, f0: 0.05 };
var bra = { cor: "#eeedea", rug: 0.3, det: "plastico", detE: 0.01, detA: 0.2, f0: 0.05 };
var CORPO = { inox, preta: { cor: "#26282a", rug: 0.36, met: 0.85, det: "escovado", detA: 0.15 }, branca: bra, preto: pre, branco: bra };
var COM = {
  vid: { cor: "#0a0b0c", rug: 0.05, f0: 0.05 },
  vz: { cor: "#e4ecea", rug: 0.05, vidro: 1, op: 0.16, dupla: 1 },
  vf: { cor: "#1d2123", rug: 0.04, vidro: 1, op: 0.45, dupla: 1 },
  ino: inox,
  pre,
  int: { dentro: 1, cor: "#eef0f1", rug: 0.35, det: "plastico", f0: 0.045 },
  gelo: { cor: "#dfe9ee", rug: 0.12, vidro: 1, op: 0.3, dupla: 1 },
  luzi: { cor: "#fff", emi: "#ffffff", emiI: 3.2, rug: 0.6 },
  luzv: { cor: "#cfe6ff", emi: "#bfe0ff", emiI: 2.4, rug: 0.5 },
  ferro: { cor: "#1b1b1c", rug: 0.68, det: "cimento", detE: 4e-3, detA: 0.4, f0: 0.05 },
  queim: { cor: "#35363a", rug: 0.5, met: 0.6 },
  ...M_CHAMA,
  verde1: { cor: "#4f8a3c", rug: 0.6 },
  verm: { cor: "#b3261e", rug: 0.35, det: "polido" },
  lar: { cor: "#d97a16", rug: 0.62, det: "cimento", detE: 3e-3, detA: 0.5 },
  leite: { cor: "#f3f1ea", rug: 0.35 },
  azul: { cor: "#2d5d9a", rug: 0.4 },
  ovo: { cor: "#d9a77c", rug: 0.6 },
  plan: MAT.carvalho,
  terra: { cor: "#2a1c13", rug: 0.95 },
  folha: { cor: "#4c7a35", rug: 0.55, dupla: 1 },
  folha2: { cor: "#6d9a4a", rug: 0.55, dupla: 1 },
  barro: { cor: "#e4dfd4", rug: 0.7, det: "cimento" },
  cafe: { cor: "#24140c", rug: 0.4 },
  fruta: { cor: "#e6c02e", rug: 0.45 },
  maca: { cor: "#a3241d", rug: 0.46, det: "cimento", detE: 6e-3, detA: 0.15 }
};
var mk = (m, mats, ex) => feito(m, { ...COM, ...mats }, ex);
function geladeiraNova({ w = 0.6, h = 1.76, d = 0.65, cor = "inox", tipo = "inverse", logo = "samsung", lado = 1, visor = true } = {}) {
  const m = new Molde("gel"), A = [];
  m.L = 0.13;
  const E = 0.045, pd = 0.062, zf = d / 2 - pd, y0 = 0.045, cut = tipo === "uma" ? h : tipo === "duplex" ? h * 0.7 : h * 0.36;
  for (const s of [-1, 1]) m.caixa("lat", [E, h - y0, d - pd], [s * (w / 2 - E / 2), (h + y0) / 2, -pd / 2], { r: 4e-3, s: 3 });
  m.caixa("lat", [w - 2 * E + 2e-3, E, d - pd], [0, h - E / 2, -pd / 2], { r: 4e-3, s: 3 });
  m.caixa("lat", [w - 2 * E, h - y0, E], [0, (h + y0) / 2, -d / 2 + E / 2], { r: 2e-3 });
  m.caixa("lat", [w - 2 * E + 2e-3, E, d - pd], [0, y0 + E / 2, -pd / 2], { r: 2e-3 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * (w / 2 - 0.05), 0, b * (d / 2 - 0.1), () => m.cilindro("pre", 0.018, 0.046, { seg: 22, gi: false }));
  m.caixa("pre", [w - 0.03, 0.034, 0.012], [0, 0.026, zf - 0.03], { r: 2e-3, gi: false });
  const so = [];
  let LG = [0, h - 0.12, 0.05, 1.1, 1, 0.86];
  const V = tipo === "uma" ? [[y0, h, "a"]] : [[y0, cut, "b"], [cut, h, "a"]];
  const iw = w - 2 * E;
  for (const [a, b, n] of V) {
    const frio = tipo === "uma" ? false : tipo === "duplex" === (n === "a");
    const ya = a === y0 ? y0 + E : a + 0.022, yb = b === h ? h - E : b - 0.022;
    if (b !== h) m.caixa("lat", [iw + 2e-3, 0.044, d - pd - 0.01], [0, b, -pd / 2], { r: 2e-3 });
    for (const s2 of [-1, 1]) m.face("int", s2 < 0 ? [-iw / 2 + 1e-3, ya, zf] : [iw / 2 - 1e-3, ya, -d / 2 + E], [0, 0, s2 < 0 ? -(d - pd - E) : d - pd - E], [0, yb - ya, 0], { gi: false });
    m.face("int", [-iw / 2, ya, -d / 2 + E + 1e-3], [iw, 0, 0], [0, yb - ya, 0], { gi: false });
    m.face("int", [-iw / 2, ya + 1e-3, zf], [iw, 0, 0], [0, 0, -(d - pd - E)], { gi: false });
    m.face("int", [-iw / 2, yb - 12e-4, -d / 2 + E], [iw, 0, 0], [0, 0, d - pd - E], { gi: false });
    const zc = -0.078, dp = d - pd - E - 0.135, fr = zc + dp / 2;
    if (!frio) LG = [0, yb - 0.03, fr - 0.02, 1.1, 1, 0.86];
    if (frio) {
      const n2 = tipo === "inverse" ? 2 : 1;
      for (let i = 0; i < n2; i++) {
        const q = (yb - ya) / n2, Y = ya + i * q;
        m.caixa("gelo", [iw - 0.01, q * 0.62, dp], [0, Y + q * 0.34, zc + 0.02], { r: 6e-3, s: 2, gi: false });
        m.no("viv", [0, 0, 0], () => linha(m, FREEZER[i % 2], -iw / 2 + 0.02, iw / 2 - 0.02, Y + q * 0.045, fr - 0.012, { hs: q * 0.6, dp: dp - 0.03, s: i + 2, dois: false }));
      }
      if (tipo === "duplex") m.no("viv", [0, 0, 0], () => linha(m, ["nuggetsd", "nuggetsd"], -iw / 2 + 0.03, iw / 2 - 0.03, ya + (yb - ya) * 0.66, fr - 0.02, { hs: 0.12, dp: dp - 0.02, s: 5, dois: false }));
    } else {
      const H = yb - ya, gv = 0.2;
      {
        const n2 = Math.max(2, Math.round((H - gv) / 0.27));
        forro(m, iw, ya, yb, -d / 2 + E + 2e-3, zf, { trilhos: Array.from({ length: n2 - 1 }, (_, i) => ya + gv + 8e-3 + (H - gv) * (i + 1) / n2) });
      }
      m.caixa("gelo", [iw - 0.01, gv - 0.02, dp], [0, ya + gv / 2, zc + 0.02], { r: 8e-3, s: 2, gi: false });
      m.no("viv", [0, 0, 0], () => hortifruti(m, -iw / 2 + 0.02, iw / 2 - 0.02, ya + 0.02, zc - dp / 2 + 0.03, zc + dp / 2 - 0.02));
      m.caixa("gelo", [iw - 4e-3, 6e-3, dp], [0, ya + gv + 4e-3, zc], { r: 1e-3, gi: false });
      const ns = Math.max(2, Math.round((H - gv) / 0.27));
      for (let i = 0; i < ns; i++) {
        const Y = ya + gv + 8e-3 + (H - gv) * i / ns;
        if (i) {
          m.caixa("vz", [iw - 6e-3, 5e-3, dp], [0, Y - 3e-3, zc], { r: 1e-3, gi: false });
          m.caixa("int", [iw - 6e-3, 0.014, 0.01], [0, Y - 3e-3, zc + dp / 2], { r: 3e-3, gi: false });
        }
        m.no("viv", [0, 0, 0], () => linha(m, GELADEIRA[(i + (ns - i > 2 ? 0 : 0)) % 4], -iw / 2 + 0.012, iw / 2 - 0.012, Y, fr - 0.012, { hs: (H - gv) / ns - 0.012, dp: dp - 0.02, s: i + 3 }));
      }
      m.caixa("luzi", [iw * 0.55, 6e-3, 0.05], [0, yb - 4e-3, zc + 0.1], { r: 2e-3, gi: false });
    }
    const no = "p" + n, ha = b - a - (b === h ? 0 : 3e-3) - (a === y0 ? 0 : 3e-3), yc = (a + b) / 2, s = lado;
    m.no(no, [s * w / 2, yc, zf], () => m.em(-s * w / 2, 0, 0, () => {
      m.caixa("corpo", [w - 2e-3, ha, pd - 0.012], [0, 0, 0.012 + (pd - 0.012) / 2], { r: 7e-3, s: 5, L: 0.13, veio: "y" });
      m.caixa("borr", [w - 0.035, ha - 0.03, 0.012], [0, 0, 6e-3], { r: 3e-3, gi: false });
      m.caixa("int", [w - 0.1, ha - 0.09, 0.01], [0, 0, -4e-3], { r: 4e-3, gi: false });
      if (!frio) for (const [i, q] of [0, 0.365, 0.62, 0.85].entries()) {
        const Y = -ha / 2 + 0.075 + q;
        if (Y > ha / 2 - 0.14) break;
        m.caixa("gelo", [w - 0.13, 0.07, 4e-3], [0, Y + 0.033, -0.124], { r: 15e-4, s: 2, gi: false });
        for (const e of [-1, 1]) m.caixa("gelo", [4e-3, 0.07, 0.116], [e * (w / 2 - 0.067), Y + 0.033, -0.066], { r: 15e-4, s: 2, gi: false });
        m.caixa("int", [w - 0.13, 7e-3, 0.118], [0, Y - 4e-3, -0.066], { r: 2e-3, s: 2, gi: false });
      }
    }));
    if (!frio) so.push(naPorta(m, A, no, [s * w / 2, yc, zf], { e: "y", max: s * 1.75, at: n === "b" ? 0.2 : 0 }, () => m.em(-s * w / 2, 0, 0, () => {
      const Q = [0, 0.365, 0.62, 0.85];
      for (const [i, q] of Q.entries()) {
        const Y = -ha / 2 + 0.075 + q;
        if (Y > ha / 2 - 0.14) break;
        const hs = Math.min((Q[i + 1] ?? 9) - q, ha / 2 - 0.05 - Y) - 0.012;
        m.em(0, Y, -0.066, () => linha(m, PORTA[i % 3], -w / 2 + 0.075, w / 2 - 0.075, 0, 0.054, { hs, dp: 0.112, s: i + 7, dois: false }), [0, PI, 0]);
      }
    })));
    m.no(no, [s * w / 2, yc, zf], () => m.em(-s * w / 2, 0, 0, () => {
      const hl = Math.min(ha * 0.62, 0.62), hx = -s * (w / 2 - 0.045), hy = n === "a" ? tipo === "uma" ? 0 : -ha / 2 + hl / 2 + 0.05 : ha / 2 - hl / 2 - 0.05;
      if (cor === "branca" || cor === "branco") {
        m.caixa("sulco", [0.02, hl, 4e-3], [hx, hy, pd - 5e-4], { r: 1e-3, gi: false });
        m.caixa("corpo", [0.01, hl, 0.01], [hx + s * 0.01, hy, pd + 2e-3], { r: 3e-3, s: 3, gi: false });
      } else {
        for (const t of [-1, 1]) cilZ(m, "pux", 6e-3, 0.03, [hx, hy + t * (hl / 2 - 0.03), pd]);
        m.caixa("pux", [0.014, hl, 0.014], [hx, hy, pd + 0.034], { r: 4e-3, s: 4, gi: false });
      }
      if (n === "a") {
        if (visor) {
          m.caixa("vid", [0.17, 0.055, 6e-4], [0, Math.min(ha / 2 - 0.12, 0.42), pd + 2e-4], { r: 2e-4, s: 1, gi: false });
          const yv = Math.min(ha / 2 - 0.12, 0.42);
          for (const [x, t, q] of [[-0.043, "3°C", "Geladeira"], [0.043, "-18°C", "Freezer"]]) {
            escreve(m, "luzv", t, 0.016, [x, yv - 4e-3, pd + 8e-4]);
            escreve(m, "luzv", q, 62e-4, [x, yv - 0.02, pd + 8e-4]);
          }
        }
        if (logo) TR[logo] ? marca(m, "mar", logo, 0.015, [0, ha / 2 - 0.045, pd + 6e-4], {}) : escreve(m, "mar", logo, 0.0165, [0, ha / 2 - 0.045, pd + 6e-4], { alto: 6e-4 });
      }
    }));
    A.push({ no, e: "y", max: s * 1.75, at: n === "b" ? 0.2 : 0 });
  }
  const p = mk(m, { lat: cor === "branca" ? bra : { cor: cor === "inox" ? "#8b8d8f" : "#232527", rug: 0.5, det: "plastico", f0: 0.05 }, corpo: CORPO[cor], pux: cor === "inox" ? inox : { cor: "#1c1d1f", rug: 0.4, met: 0.5 }, borr: { cor: "#9a9b9c", rug: 0.8 }, sulco: { cor: "#8e8d8a", rug: 0.7 }, mar: cor === "branca" ? { cor: "#3a3c3f", rug: 0.4 } : { cor: "#dfe1e3", rug: 0.3, met: 0.4 }, ...comLamp({ ...cheio(m), ...FORRO, int: { cor: "#e9ebeb", rug: 0.32, det: "polido", dupla: 1, emi: "#eef5ff", emiI: 0.035 }, gelo: COM.gelo, vz: COM.vz }, LG) }, { dim: [w, h, d + (cor === "branca" ? 0 : 0.04)], kg: 62 });
  return luzPorta(abreFecha(p, A, { w0: 4, so: ["viv", ...so] }), LG);
}
function boca(m, x, z, y, r, { chama = true } = {}) {
  m.em(x, y, z, () => {
    m.revolve("ino", [[0, 1e-3], [r + 0.018, 1e-3], [r + 0.02, 0]], { seg: 48, gi: false });
    m.revolve("queim", [[r - 4e-3, 0], [r - 2e-3, 0.01], [r, 0.013], [r - 2e-3, 0.016], [0, 0.0165]], { seg: 56, gi: false });
    m.revolve("ferro", [[r - 6e-3, 0.0165], [r - 4e-3, 0.018], [r - 5e-3, 0.022], [r - 9e-3, 0.024], [0, 0.0245]], { seg: 56, gi: false });
    for (let i = 0; i < 24; i++) {
      const a = i * PI / 12;
      m.caixa("ferro", [15e-4, 7e-3, 15e-4], [Math.cos(a) * (r - 22e-4), 85e-4, Math.sin(a) * (r - 22e-4)], { r: 3e-4, s: 1, gi: false });
    }
  });
  if (chama) {
    const k = m.nFogo = (m.nFogo ?? -1) + 1;
    chamas(m, "fogo" + k, x, y + 0.011, z, r, { n: Math.round(r * 640), alt: r > 0.05 ? 0.92 : 0.8 });
    (m.fogos ||= []).push([x, z, y + 0.0418, r]);
  }
}
var trempe = (m, x, z, w, d, y) => m.em(x, y, z, () => {
  for (const s of [-1, 1]) {
    m.caixa("ferro", [w, 0.01, 0.01], [0, 0.034, s * (d / 2 - 5e-3)], { r: 3e-3, s: 3, gi: false });
    m.caixa("ferro", [0.01, 0.01, d], [s * (w / 2 - 5e-3), 0.034, 0], { r: 3e-3, s: 3, gi: false });
    for (const t of [-1, 1]) m.caixa("ferro", [0.012, 0.034, 0.012], [s * (w / 2 - 6e-3), 0.017, t * (d / 2 - 6e-3)], { r: 3e-3, gi: false });
  }
});
var dedos = (m, x, z, y, R) => m.em(x, y, z, () => {
  for (let i = 0; i < 4; i++) m.em(0, 0, 0, () => m.caixa("ferro", [R * 0.72, 0.011, 8e-3], [R * 0.64, 0.036, 0], { r: 2e-3, s: 3, gi: false }), [0, i * H2, 0]);
});
var mesa = (m, L, w, d, y, o = {}) => {
  for (const [x, z, r] of L) boca(m, x, z, y, r, o);
};
var comFogo2 = (p, m, x = 0) => {
  const n = (m.nFogo ?? -1) + 1 + x;
  if (n) {
    p.fogos = m.fogos || [];
    return comFogo(p, n, 1);
  }
  p.on = false;
  p.fogos = m.fogos || [];
  const a0 = p.aoVivo;
  let ant = null;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false, N = it.nos.fogo;
    if (N && ant !== p.on) {
      ant = p.on;
      N.visible = !!p.on;
      return true;
    }
    return o;
  };
  return p;
};
var botao = (m, x, y, z, mt = "ino") => m.em(x, y, z, () => m.em(0, 0, 0, () => {
  m.cilindro("pre", 0.0215, 3e-3, { seg: 48, gi: false });
  m.revolve(mt, [[0.0185, 3e-3], [0.0175, 0.02], [0.0165, 0.0225], [0, 0.023]], { seg: 48, gi: false });
  m.caixa("pre", [22e-4, 6e-4, 0.013], [0, 0.0232, -9e-3], { r: 2e-4, s: 1, gi: false });
}, [H2, 0, 0]));
function fogaoNovo({ w = 0.51, d = 0.6, h = 0.93, bocas = 4, cor = "inox", logo = "brastemp" } = {}) {
  const m = new Molde("fog"), A = [];
  m.L = 0.12;
  const zf = d / 2 - 0.045, yt = h - 0.045;
  for (const s of [-1, 1]) m.caixa("lat", [0.012, yt - 0.06, d - 0.06], [s * (w / 2 - 6e-3), (yt + 0.06) / 2, -0.015], { r: 2e-3 });
  m.caixa("lat", [w - 0.02, yt - 0.06, 0.012], [0, (yt + 0.06) / 2, -d / 2 + 0.024], { r: 2e-3 });
  m.caixa("lat", [w - 0.02, 0.012, d - 0.07], [0, 0.066, -0.015], { r: 2e-3 });
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * (w / 2 - 0.045), 0, b * (d / 2 - 0.09), () => m.cilindro("pre", 0.017, 0.062, { seg: 24, gi: false }));
  m.caixa("mesa", [w, 0.016, d - 0.01], [0, yt + 8e-3, -2e-3], { r: 4e-3, s: 4 });
  const y = yt + 0.016, g = (d - 0.1) / 2;
  const L = bocas === 5 ? [[-w * 0.33, -0.115, 0.03], [-w * 0.33, 0.115, 0.038], [w * 0.33, -0.115, 0.038], [w * 0.33, 0.115, 0.03], [0, 0, 0.056]] : [[-w * 0.24, -0.12, 0.03], [-w * 0.24, 0.12, 0.04], [w * 0.24, -0.12, 0.04], [w * 0.24, 0.12, 0.03]];
  mesa(m, L, w, d, y);
  const k = bocas === 5 ? 3 : 2, tw = (w - 0.05) / k;
  for (let i = 0; i < k; i++) trempe(m, -w / 2 + 0.025 + tw * (i + 0.5), -4e-3, tw - 6e-3, d - 0.085, y);
  for (const [x, z, r] of L) dedos(m, x, z, y, bocas === 5 && x === 0 ? 0.1 : 0.105);
  m.caixa("corpo", [w, 0.105, 0.03], [0, yt - 0.0535, zf + 5e-3], { r: 4e-3, s: 4 });
  const nb = bocas + 1;
  for (let i = 0; i < nb; i++) botao(m, -w * 0.4 + w * 0.8 * i / (nb - 1), yt - 0.053, zf + 0.02);
  const yb = 0.2, ph = yt - 0.11 - yb;
  m.caixa("corpo", [w - 4e-3, yb - 0.075, 0.028], [0, (yb + 0.07) / 2, zf + 4e-3], { r: 4e-3, s: 3 });
  const iw = w - 0.09, ih = ph - 0.06, id = d - 0.15;
  for (const s of [-1, 1]) m.face("esm", s < 0 ? [-iw / 2, yb + 0.02, zf - 0.012] : [iw / 2, yb + 0.02, zf - 0.012 - id], [0, 0, s < 0 ? -id : id], [0, ih, 0], { gi: false });
  m.face("esm", [-iw / 2, yb + 0.02, zf - 0.012 - id], [iw, 0, 0], [0, ih, 0], { gi: false });
  m.face("esm", [-iw / 2, yb + 0.02, zf - 0.012], [iw, 0, 0], [0, 0, -id], { gi: false });
  m.face("esm", [-iw / 2, yb + 0.02 + ih, zf - 0.012 - id], [iw, 0, 0], [0, 0, id], { gi: false });
  m.caixa("esm", [w - 0.03, 0.02, 0.01], [0, yb + 0.01, zf - 0.016], { r: 1e-3, gi: false });
  for (const q of [0.35, 0.65]) {
    for (let i = 0; i < 11; i++) m.em(-iw / 2 + 0.02 + (iw - 0.04) * i / 10, yb + 0.02 + ih * q, zf - 0.03, () => m.cilindro("ino", 2e-3, id - 0.05, { gi: false, seg: 10 }), [-H2, 0, 0]);
    cilX(m, "ino", 28e-4, iw - 4e-3, [-iw / 2 + 2e-3, yb + 0.02 + ih * q, zf - 0.03]);
  }
  m.no("forno", [0, yb + 1e-3, zf - 0.01], () => {
    const vw = w - 0.075, vh = ph - 0.13, vy = ph * 0.45, jw = vw - 0.09, jh = vh - 0.1, H = ph - 3e-3, W = w - 4e-3;
    for (const s of [-1, 1]) m.caixa("corpo", [(W - jw) / 2, H, 0.026], [s * (jw / 2 + (W - jw) / 4), H / 2, 0.016], { r: 3e-3, s: 3, L: 0.13 });
    m.caixa("corpo", [jw, H - vy - jh / 2, 0.026], [0, (H + vy + jh / 2) / 2, 0.016], { r: 3e-3, s: 3, gi: false });
    m.caixa("corpo", [jw, vy - jh / 2, 0.026], [0, (vy - jh / 2) / 2, 0.016], { r: 3e-3, s: 3, gi: false });
    for (const s of [-1, 1]) {
      m.caixa("vid", [(vw - jw) / 2, vh, 12e-4], [s * (jw / 2 + (vw - jw) / 4), vy, 0.0292], { r: 5e-4, s: 1, gi: false });
      m.caixa("vid", [jw, (vh - jh) / 2, 12e-4], [0, vy + s * (jh / 2 + (vh - jh) / 4), 0.0292], { r: 5e-4, s: 1, gi: false });
    }
    m.caixa("vj", [jw + 2e-3, jh + 2e-3, 1e-3], [0, vy, 0.0291], { r: 4e-4, s: 1, gi: false });
    m.caixa("vj", [jw + 2e-3, jh + 2e-3, 1e-3], [0, vy, 6e-3], { r: 4e-4, s: 1, gi: false });
    m.em(0, ph - 0.04, 0.029, () => {
      for (const s of [-1, 1]) cilZ(m, "ino", 65e-4, 0.036, [s * (w / 2 - 0.055), 0, 0], { seg: 24 });
      cilX(m, "ino", 95e-4, w - 0.07, [-(w - 0.07) / 2, 0, 0.04], { seg: 32 });
    });
    escreve(m, "mar", logo.toUpperCase(), 85e-4, [0, 0.03, 0.0294], { alto: 3e-4 });
  });
  A.push({ no: "forno", e: "x", max: 1.4 });
  const nB = (m.nFogo ?? -1) + 1, zc = zf - 0.012 - id / 2, gy = yb + 0.02 + ih * 0.35;
  chamas(m, "fogo" + nB, 0, yb + 0.034, zc, 0.095, { n: 44, alt: 0.95 });
  assados(m, [0, gy + 4e-3, zc], 1);
  const LP = [iw * 0.36, yb + 0.02 + ih * 0.86, zc - id * 0.36, 1, 0.72, 0.42];
  m.em(iw / 2 - 0.012, LP[1], LP[2], () => m.esfera("lampf", 0.014, { seg: 20, gi: false }));
  const p = mk(m, { ...comLamp(usa(m), LP), lampf: { cor: "#fff2dc", emi: "#ffd9a0", emiI: 0.9, rug: 0.4 }, vj: { cor: "#1a1512", rug: 0.04, vidro: 1, op: 0.34, dupla: 1 }, lat: { cor: "#8f9193", rug: 0.5, met: 0.6, det: "escovado" }, mesa: cor === "preto" ? COM.vid : cor === "branco" ? bra : inox, corpo: CORPO[cor] || inox, esm: { cor: "#2c2d30", rug: 0.4, det: "polido", f0: 0.05, dupla: 1, lampada: LP }, ino: { ...inox, lampada: LP }, mar: { cor: cor === "branco" ? "#5b5d60" : "#d6d8da", rug: 0.35, met: 0.5 } }, { dim: [w, h, d], kg: 36 });
  return fornoVivo(comFogo2(abreFecha(p, A, { w0: 4.4 }), m, 1), nB);
}
function cooktop({ w = 0.58, d = 0.48, bocas = 4, tipo = "gas" } = {}) {
  const m = new Molde("cook");
  m.L = 0.12;
  m.caixa("vid", [w, 7e-3, d], [0, 35e-4, 0], { r: 25e-4, s: 3 });
  m.caixa("ino", [w + 2e-3, 2e-3, d + 2e-3], [0, 1e-3, 0], { r: 6e-4, gi: false });
  m.em(tipo === "inducao" ? w * 0.38 : w * 0.42, 71e-4, d / 2 - 0.016, () => escreve(m, "print_b", tipo === "inducao" ? "TRAMONTINA" : "Fischer", 6e-3, [0, 0, 0]), [-H2, 0, 0]);
  if (tipo === "inducao") {
    for (const [x, z, r] of [[-w * 0.25, -0.1, 0.075], [-w * 0.25, 0.1, 0.095], [w * 0.25, -0.1, 0.095], [w * 0.25, 0.08, 0.075]]) {
      m.em(x, 71e-4, z, () => m.revolve("risco", [[r - 12e-4, 1e-4], [r, 1e-4]].reverse(), { seg: 96, gi: false }));
      for (const a of [0, H2]) m.em(x, 72e-4, z, () => m.caixa("risco", [0.03, 2e-4, 12e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }), [0, a, 0]);
    }
    for (let i = 0; i < 7; i++) m.em(-w * 0.24 + i * w * 0.08, 72e-4, d / 2 - 0.03, () => m.caixa("risco", [0.012, 2e-4, 16e-4], [0, 0, 0], { r: 1e-4, s: 1, gi: false }));
    m.fogos = [[-w * 0.25, 0.1, 85e-4, 0.095]];
    m.no("fogo", [0, 0, 0], () => {
      for (const [x, z] of [[-w * 0.25, 0.1]]) m.em(x, 74e-4, z, () => m.revolve("brasa", [[0.08, 1e-4], [0.088, 1e-4]].reverse(), { seg: 96, gi: false }));
      m.caixa("luzv", [0.022, 4e-4, 9e-3], [0, 75e-4, d / 2 - 0.03], { r: 1e-4, s: 1, gi: false });
    });
  } else {
    const y = 7e-3, L = bocas === 5 ? [[-w * 0.33, -0.115, 0.03], [-w * 0.33, 0.085, 0.038], [w * 0.33, -0.115, 0.038], [w * 0.33, 0.085, 0.03], [0, -0.01, 0.056]] : [[-w * 0.25, -0.115, 0.03], [-w * 0.25, 0.085, 0.04], [w * 0.25, -0.115, 0.04], [w * 0.25, 0.085, 0.03]];
    mesa(m, L, w, d, y);
    for (const [x, z, r] of L) {
      const q = bocas === 5 ? x === 0 ? 0.185 : 0.165 : 0.185;
      trempe(m, x, z, q, q, y);
      dedos(m, x, z, y, q * 0.55);
    }
    const nb = bocas;
    for (let i = 0; i < nb; i++) m.em(-w * 0.3 + w * 0.6 * i / (nb - 1), 7e-3, d / 2 - 0.032, () => {
      m.revolve("ino", [[0.0165, 0], [0.0155, 0.019], [0.0145, 0.021], [0, 0.0214]], { seg: 44, gi: false });
      m.caixa("pre", [2e-3, 5e-4, 0.012], [0, 0.0216, 8e-3], { r: 2e-4, s: 1, gi: false });
    });
  }
  return comFogo2(mk(m, { risco: { cor: "#b9bcbf", rug: 0.4 }, brasa: { cor: "#ff5a2a", emi: "#ff4a1c", emiI: 2, rug: 0.6 } }, { dim: [w, 0.05, d], kg: 9 }), m);
}
function coifa({ w = 0.6, h = 0.8, d = 0.48, cor = "inox", vidro = false } = {}) {
  const m = new Molde("coifa"), y0 = -h / 2;
  m.L = 0.14;
  m.caixa("corpo", [0.22, h - 0.07, 0.22], [0, y0 + 0.07 + (h - 0.07) / 2, 0.112], { r: 2e-3, s: 3 });
  if (vidro) {
    m.superficie("vz", (u, v) => [(u - 0.5) * w, y0 + 0.052 - Math.pow(Math.abs(u - 0.5) * 2, 2) * 0.03, v * d], { nu: 40, nv: 3, gi: false, dupla: true });
    m.caixa("corpo", [w * 0.62, 0.05, d * 0.72], [0, y0 + 0.03, d * 0.38], { r: 3e-3, s: 3 });
  } else m.caixa("corpo", [w, 0.055, d], [0, y0 + 0.0275, d / 2 + 1e-3], { r: 2e-3, s: 3 });
  for (const s of [-1, 1]) m.caixa("filt", [w * (vidro ? 0.26 : 0.4), 3e-3, d * 0.6], [s * w * (vidro ? 0.14 : 0.22), y0 + (vidro ? 45e-4 : -5e-4), d * 0.42], { r: 6e-4, gi: false });
  for (let i = 0; i < 5; i++) cilZ(m, "pre", 55e-4, 22e-4, [(i - 2) * 0.032, y0 + 0.03, vidro ? d * 0.74 : d + 8e-4], { seg: 22 });
  const zl = d * 0.8, yl = y0 - 1e-3 + (vidro ? 5e-3 : 0);
  m.caixa("led_c", [w * 0.5, 2e-3, 0.018], [0, yl, vidro ? d * 0.68 : zl], { r: 4e-4, gi: false });
  m.luz({ tipo: 3, g: 4, p: [-w * 0.25, yl - 6e-3, vidro ? d * 0.68 : zl], u: [w * 0.5, 0, 0], n: [0, -1, 0], a: 1, c: [1.9, 1.9, 1.9], area: w * 0.5, r: 5e-3, b: 0.016 });
  if (!vidro) escreve(m, cor === "preto" || cor === "preta" ? "print_b" : "print_p", "TRAMONTINA", 85e-4, [-w * 0.36, y0 + 0.0275, d + 12e-4]);
  return mk(m, { corpo: CORPO[cor] || inox, filt: { cor: "#8d8f92", rug: 0.42, met: 1, det: "tela", detA: 0.6 }, led_c: { cor: "#fff", emi: "#ffffff", emiI: 9, rug: 0.6, grupo: 4 } }, { dim: [w, h, d], kg: 13 });
}
function microondas({ cor = "inox", w = 0.46, h = 0.27, d = 0.35 } = {}) {
  const m = new Molde("mo"), A = [];
  m.L = 0.1;
  microCorpo(m, A, "porta", w, h, d, { cor: "frm" });
  return abreFecha(mk(m, { frm: cor === "inox" ? { ...inox, rug: 0.28 } : cor === "branco" ? bra : COM.vid, perf: pre, acin: inox, visor: COM.vid }, { dim: [w, h, d + 0.03], kg: 12 }), A);
}
function airfryer({ cor = "preto" } = {}) {
  const m = new Molde("air"), A = [], w = 0.275, d = 0.3, h = 0.31;
  m.L = 0.09;
  const n = 3.4, R = (t, a, b) => {
    const c = Math.cos(t), s = Math.sin(t), q = 1 / Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, 1 / n);
    return [c * q * a, s * q * b];
  };
  const P = [[0.86, 0], [0.96, 6e-3], [1, 0.03], [1, 0.2], [0.985, 0.262], [0.94, 0.292], [0.84, 0.306], [0.4, 0.31], [0, 0.31]];
  const S = (v) => {
    const q = v * (P.length - 1), i = Math.min(P.length - 2, q | 0), f = q - i, s = f * f * (3 - 2 * f);
    return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
  };
  m.superficie("corpo", (u, v) => {
    const [k, y] = S(v), [x, z] = R(-u * 2 * PI, w / 2 * k, d / 2 * k);
    return [x, y, z];
  }, { nu: 120, nv: 64, gu: 12, gv: 6, ciclo: true });
  m.em(0, 0.226, d / 2 - 45e-4, () => {
    m.caixa("vid", [0.15, 0.056, 0.016], [0, 0, 0], { r: 6e-3, s: 3, gi: false });
    m.caixa("luzv", [0.046, 0.02, 4e-4], [0, 4e-3, 83e-4], { r: 1e-4, s: 1, gi: false });
    for (const s of [-2, -1, 1, 2]) m.caixa("luzv", [7e-3, 7e-3, 4e-4], [s * 0.03, -6e-3, 83e-4], { r: 1e-4, s: 1, gi: false });
  });
  m.no("gav", [0, 0.105, d / 2], () => {
    m.caixa("corpo", [0.232, 0.15, 0.012], [0, 0, 2e-3], { r: 5e-3, s: 4, gi: false });
    marca(m, cor === "preto" ? "print_b" : "print_p", "mondial", 95e-4, [0, -0.05, 82e-4], {});
    m.caixa("ino", [0.2, 35e-4, 12e-4], [0, 0.06, 84e-4], { r: 5e-4, gi: false });
    m.em(0, 0.012, 8e-3, () => {
      m.caixa("pre", [0.036, 0.04, 0.055], [0, 0, 0.026], { r: 8e-3, s: 4, gi: false });
      m.caixa("pre", [0.034, 0.03, 0.05], [0, 5e-3, 0.072], { r: 0.01, s: 4, gi: false });
      m.caixa("ino", [0.03, 3e-3, 0.075], [0, 0.0215, 0.055], { r: 1e-3, gi: false });
    });
    for (const s of [-1, 1]) m.caixa("pre", [4e-3, 0.11, 0.205], [s * 0.105, -0.01, -0.105], { r: 1e-3, gi: false });
    m.caixa("pre", [0.212, 4e-3, 0.205], [0, -0.064, -0.105], { r: 1e-3, gi: false });
    m.caixa("pre", [0.212, 0.11, 4e-3], [0, -0.01, -0.207], { r: 1e-3, gi: false });
    const Rr = alea(4);
    for (let i = 0; i < 26; i++) m.em(-0.055 + Rr() * 0.11, -0.05 + Rr() * 0.03, -0.155 + Rr() * 0.1, () => m.caixa("fruta", [9e-3, 9e-3, 0.06 + Rr() * 0.02], [0, 0, 0], { r: 2e-3, gi: false }), [Rr() * 0.5, Rr() * 3, 0]);
  });
  A.push({ no: "gav", e: "pz", max: 0.19 });
  return abreFecha(mk(m, { corpo: cor === "branco" ? bra : cor === "inox" ? inox : pre }, { dim: [w, h, d + 0.06], kg: 5 }), A);
}
function cafeteira({ cor = "#17181a" } = {}) {
  const m = new Molde("cafet");
  escreve(m, cor === "#dcd3c0" ? "print_p" : "print_b", "TRES", 0.0105, [0, 0.236, 0.0984], { alto: 4e-4 });
  m.L = 0.08;
  m.caixa("corpo", [0.115, 0.022, 0.3], [0, 0.011, 0.01], { r: 8e-3, s: 4 });
  m.caixa("corpo", [0.115, 0.24, 0.13], [0, 0.132, -0.075], { r: 0.018, s: 6 });
  m.caixa("corpo", [0.112, 0.075, 0.22], [0, 0.222, -0.012], { r: 0.02, s: 6 });
  m.caixa("ino", [0.096, 4e-3, 0.095], [0, 0.0235, 0.085], { r: 2e-3, gi: false });
  for (let i = 0; i < 7; i++) m.caixa("pre", [0.08, 6e-4, 4e-3], [0, 0.0258, 0.05 + i * 0.0115], { r: 2e-4, s: 1, gi: false });
  m.em(0, 0.188, 0.065, () => {
    m.cilindro("ino", 0.012, 0.018, { y: -0.018, gi: false, seg: 30 });
  });
  m.caixa("ino", [0.06, 0.01, 0.1], [0, 0.262, 0.015], { r: 4e-3, s: 4, gi: false });
  m.em(0, 0.262, -0.115, () => m.caixa("vf", [0.095, 0.18, 0.05], [0, -0.02, 0], { r: 0.01, s: 3, gi: false }));
  m.em(0, 0.0257, 0.085, () => {
    m.revolve("vz", [[0, 3e-3], [0.022, 3e-3], [0.024, 0], [0.03, 0.058], [0.0285, 0.058], [0.023, 6e-3]], { seg: 44, gi: false });
    m.revolve("cafe", [[0.0228, 6e-3], [0.0268, 0.036], [0, 0.036]], { seg: 36, gi: false });
  });
  for (const s of [-1, 1]) m.em(s * 0.022, 0.2605, 0.055, () => m.cilindro("luzv", 5e-3, 6e-4, { gi: false, seg: 20 }));
  return mk(m, { corpo: { cor, rug: 0.22, det: "polido", f0: 0.05 } }, { dim: [0.115, 0.29, 0.32], kg: 3 });
}
function liquidificador({ cor = "#17181a" } = {}) {
  const m = new Molde("liq");
  m.L = 0.07;
  m.revolve("corpo", [[0.082, 0], [0.088, 4e-3], [0.088, 0.02], [0.074, 0.08], [0.066, 0.118], [0.06, 0.126], [0, 0.126]], { seg: 80, gs: 14 });
  m.em(0, 0.05, 0.077, () => {
    m.em(0, 0, 0, () => {
      m.cilindro("ino", 0.021, 0.012, { seg: 52, gi: false, b: 15e-4 });
    }, [H2 - 0.22, 0, 0]);
  });
  marca(m, "print_b", "arno", 0.012, [0, 0.088, 0.0735], { rot: [-0.22, 0, 0] });
  m.cilindro("pre", 0.056, 0.026, { y: 0.126, seg: 60, gi: false });
  m.superficie("vz", (u, v) => {
    const a = u * 2 * PI, r = 0.048 + v * 0.02, b = 1 + 0.03 * Math.cos(a * 4);
    return [Math.cos(a) * r * b, 0.15 + v * 0.185, -Math.sin(a) * r * b];
  }, { nu: 96, nv: 14, gi: false, ciclo: true });
  m.revolve("pre", [[0.071, 0.333], [0.073, 0.337], [0.072, 0.35], [0.05, 0.356], [0, 0.357]], { seg: 64, gi: false });
  m.cilindro("vz", 0.022, 0.022, { y: 0.356, seg: 36, gi: false });
  m.tubo("vz", [[0.062, 0.32, 0], [0.1, 0.315, 0], [0.108, 0.29, 0], [0.102, 0.205, 0], [0.058, 0.185, 0]], 85e-4, { n: 60, lados: 16, gi: false });
  for (let i = 0; i < 4; i++) m.em(0, 0.16, 0, () => m.caixa("ino", [0.03, 15e-4, 8e-3], [0.016, 4e-3, 0], { r: 5e-4, gi: false }), [0, i * H2, 0.25]);
  return mk(m, { corpo: { cor, rug: 0.24, det: "polido", f0: 0.05 } }, { dim: [0.19, 0.38, 0.18], kg: 2.6 });
}
function chaleira({ cor = "#1c1d1f" } = {}) {
  const m = new Molde("chal");
  m.L = 0.07;
  m.revolve("corpo", [[0.07, 0], [0.075, 4e-3], [0.075, 0.018], [0.07, 0.022], [0, 0.022]], { seg: 64, gi: false });
  m.revolve("corpo", [[0.066, 0.024], [0.074, 0.03], [0.072, 0.1], [0.058, 0.17], [0.05, 0.188], [0.046, 0.192], [0, 0.2]], { seg: 88, gs: 14 });
  m.esfera("ino", 9e-3, { y: 0.206, seg: 26, gi: false });
  m.tubo("corpo", [[0.06, 0.06, 0], [0.105, 0.085, 0], [0.115, 0.135, 0], [0.135, 0.185, 0], [0.16, 0.192, 0]], 62e-4, { n: 70, lados: 18, gi: false });
  m.tubo("pre", [[-0.052, 0.172, 0], [-0.085, 0.182, 0], [-0.112, 0.16, 0], [-0.112, 0.09, 0], [-0.098, 0.062, 0]], 85e-4, { n: 60, lados: 18, gi: false });
  return mk(m, { corpo: { cor, rug: 0.45, det: "plastico", f0: 0.05 } }, { dim: [0.28, 0.215, 0.15], kg: 1.2 });
}
function torradeira({ cor = "inox" } = {}) {
  const m = new Molde("torr");
  m.L = 0.07;
  const f = retangulo(0.27, 0.155, 0.03);
  for (const s of [-1, 1]) furo(f, 0, s * 0.034, 0.2, 0.026, 6e-3);
  m.caixa("pre", [0.262, 0.03, 0.147], [0, 0.015, 0], { r: 0.01, s: 4 });
  m.em(0, 0.028, 0, () => m.extrude("corpo", f, 0.15, { b: 6e-3, s: 4, cur: 22 }), [-H2, 0, 0]);
  escreve(m, "print_p", "BRITANIA", 9e-3, [0, 0.06, 0.084], { alto: 4e-4 });
  for (const s of [-1, 1]) m.caixa("ferro", [0.198, 2e-3, 0.024], [0, 0.1, s * 0.034], { r: 5e-4, gi: false });
  for (const s of [-1, 1]) m.em(0, 0.158, s * 0.034, () => m.caixa("ovo", [0.105, 0.1, 0.013], [0, -0.012, 0], { r: 6e-3, s: 4, gi: false }));
  m.caixa("pre", [0.01, 0.07, 0.014], [0.137, 0.1, 0], { r: 2e-3, gi: false });
  m.caixa("pre", [0.028, 0.012, 0.034], [0.15, 0.125, 0], { r: 4e-3, s: 3, gi: false });
  m.em(0.137, 0.055, 0.03, () => m.cilindro("ino", 0.012, 0.012, { seg: 36, gi: false }), [0, 0, -H2]);
  return mk(m, { corpo: CORPO[cor] || inox }, { dim: [0.33, 0.21, 0.155], kg: 1.5 });
}
function purificador({ cor = "branco" } = {}) {
  const m = new Molde("puri");
  m.L = 0.09;
  m.caixa("corpo", [0.2, 0.38, 0.24], [0, 0.19, -0.04], { r: 0.018, s: 6 });
  m.caixa("corpo", [0.2, 0.03, 0.36], [0, 0.015, 0.02], { r: 0.012, s: 4 });
  m.caixa("corpo", [0.2, 0.085, 0.34], [0, 0.338, 0.01], { r: 0.018, s: 6 });
  m.caixa("vid", [0.15, 0.04, 8e-4], [0, 0.345, 0.1802], { r: 3e-4, s: 1, gi: false });
  for (let i = 0; i < 3; i++) m.caixa("luzv", [0.012, 0.012, 4e-4], [(i - 1) * 0.042, 0.345, 0.1808], { r: 1e-4, s: 1, gi: false });
  escreve(m, cor === "preto" ? "print_b" : "print_p", "electrolux", 9e-3, [0, 0.314, 0.1801], { alto: 4e-4 });
  m.em(0, 0.3, 0.1, () => m.cilindro("ino", 0.01, 0.022, { y: -0.018, seg: 28, gi: false }));
  m.caixa("ino", [0.15, 3e-3, 0.12], [0, 0.0312, 0.12], { r: 1e-3, gi: false });
  m.em(0, 0.033, 0.115, () => copos(m, 0, 0, 0, 1));
  return mk(m, { corpo: CORPO[cor], vp: COM.vz }, { dim: [0.2, 0.38, 0.36], kg: 4 });
}
function lixeiraSensor({ w = 0.24, d = 0.33, h = 0.62, cor = "inox" } = {}) {
  const m = new Molde("lxs");
  m.L = 0.1;
  const n = 5, R = (t, a, b) => {
    const c = Math.cos(t), s = Math.sin(t), q = 1 / Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, 1 / n);
    return [c * q * a, s * q * b];
  };
  m.superficie("corpo", (u, v) => {
    const [x, z] = R(-u * 2 * PI, w / 2 - 3e-3, d / 2 - 3e-3);
    return [x, 0.02 + v * (h - 0.09), z];
  }, { nu: 120, nv: 6, gu: 10, gv: 4, ciclo: true, dupla: true });
  m.caixa("pre", [w - 4e-3, 0.024, d - 4e-3], [0, 0.012, 0], { r: 0.01, s: 4, gi: false });
  m.caixa("pre", [w, 0.03, d], [0, h - 0.06, 0], { r: 0.012, s: 4 });
  m.caixa("saco", [w - 0.04, 4e-3, d - 0.05], [0, h - 0.0448, 0], { r: 1e-3, gi: false });
  m.em(0, h - 0.055, d / 2, () => {
    m.caixa("vid", [0.075, 0.02, 3e-3], [0, 0, 6e-4], { r: 1e-3, gi: false });
    m.em(0, -0.06, 0, () => escreve(m, cor === "preto" ? "print_b" : "print_p", "TRAMONTINA", 7e-3, [0, 0, -26e-4], { alto: 4e-4 }));
    m.caixa("luzv", [4e-3, 4e-3, 6e-4], [0.024, 0, 24e-4], { r: 1e-4, s: 1, gi: false });
  });
  m.no("tampa", [0, h - 0.044, -d / 2 + 0.03], () => {
    m.caixa("pre", [w - 0.01, 0.036, d - 0.045], [0, 0.02, d / 2 - 0.028], { r: 0.012, s: 5 });
    m.caixa("corpo", [w - 0.05, 2e-3, d - 0.09], [0, 0.0385, d / 2 - 0.028], { r: 8e-4, gi: false });
  });
  return abreFecha(mk(m, { corpo: cor === "branco" ? { ...bra, dupla: 1 } : cor === "preto" ? { ...pre, dupla: 1 } : { ...inox, dupla: 1 }, saco: { cor: "#0c0c0d", rug: 0.5 } }, { dim: [w, h, d], kg: 3.4 }), [{ no: "tampa", e: "x", max: -1.35 }], { w0: 6 });
}
function lixeiraDupla() {
  const m = new Molde("lxd"), w = 0.4, d = 0.3, h = 0.5;
  m.L = 0.1;
  m.caixa("pre", [w, 0.04, d], [0, 0.02, 0], { r: 0.01, s: 4 });
  for (const s of [-1, 1]) {
    m.caixa("corpo", [w / 2 - 3e-3, h - 0.09, d - 4e-3], [s * w / 4, 0.04 + (h - 0.09) / 2, 0], { r: 0.012, s: 4 });
    m.caixa(s < 0 ? "verd" : "azu", [0.05, 0.05, 1e-3], [s * w / 4, h * 0.62, d / 2 - 1e-3], { r: 4e-3, gi: false });
    m.caixa("pre", [0.07, 0.012, 0.045], [s * w / 4, 0.02, d / 2 + 0.02], { r: 4e-3, s: 3, gi: false });
    m.no("t" + (s < 0 ? 0 : 1), [s * w / 4, h - 0.048, -d / 2 + 0.02], () => m.caixa("pre", [w / 2 - 6e-3, 0.03, d - 0.02], [0, 0.014, d / 2 - 0.02], { r: 0.01, s: 4 }));
  }
  return abreFecha(mk(m, { corpo: { ...inox }, verd: { cor: "#2f7d46", rug: 0.5 }, azu: { cor: "#2b5fa8", rug: 0.5 } }, { dim: [w, h, d], kg: 5 }), [{ no: "t0", e: "x", max: -1.3 }, { no: "t1", e: "x", max: -1.3, at: 0.4 }], { w0: 6 });
}
function escorredor() {
  const m = new Molde("esc"), w = 0.42, d = 0.26;
  m.L = 0.12;
  const f = (p, r = 32e-4) => m.tubo("arame", p, r, { reto: true, lados: 12, gi: false });
  for (const y of [0.03, 0.12]) {
    f([[-w / 2, y, -d / 2], [w / 2, y, -d / 2], [w / 2, y, d / 2], [-w / 2, y, d / 2], [-w / 2, y, -d / 2]], 4e-3);
  }
  for (let i = 0; i <= 14; i++) {
    const x = -w / 2 + w * i / 14;
    f([[x, 0.12, -d / 2], [x, 0.03, -d / 2], [x, 0.03, d / 2], [x, 0.12, d / 2]], 22e-4);
  }
  for (const a of [-1, 1]) for (const b of [-1, 1]) f([[a * w / 2, 0, b * d / 2], [a * w / 2, 0.12, b * d / 2]], 45e-4);
  m.caixa("pre", [w - 0.02, 6e-3, d + 0.02], [0, 6e-3, 0], { r: 2e-3, s: 3 });
  for (let i = 0; i < 5; i++) m.em(-w / 2 + 0.05 + i * 0.045, 0.145, -0.02, () => m.em(0, 0, 0, () => pilhaPratos(m, 0, 0, 0, 1, 0.105), [0, 0, H2 - 0.13]));
  copos(m, w / 2 - 0.12, 0.036, 0.02, 2, 0.075);
  return mk(m, { arame: pre, vp: COM.vz, louca: { cor: "#e8e6e0", rug: 0.14, det: "polido", f0: 0.05 } }, { dim: [w, 0.25, d + 0.02], kg: 2 });
}
function temperos({ l = 0.36 } = {}) {
  const m = new Molde("temp");
  m.L = 0.1;
  m.caixa("plan", [l, 0.016, 0.085], [0, -0.06, 0.0435], { r: 2e-3, s: 3, veio: "x" });
  m.caixa("plan", [l, 0.1, 0.012], [0, -0.01, 6e-3], { r: 2e-3, s: 3, veio: "x" });
  const C = ["#8a3a18", "#c79a2c", "#5d6b33", "#2c211a", "#b5532a", "#d8cdb4"];
  const n = Math.floor(l / 0.056);
  for (let i = 0; i < n; i++) m.em(-l / 2 + l * (i + 0.5) / n, -0.052, 0.044, () => {
    m.cilindro("t" + i % 6, 0.0195, 0.052, { gi: false, seg: 32, b: 2e-3 });
    rotula(m, "print_b", "Kitano", 56e-4, [0.0215], 0.045);
    m.revolve("vz", [[0.0205, 0], [0.0215, 3e-3], [0.0215, 0.07], [0.018, 0.076]], { seg: 36, gi: false });
    m.cilindro("pre", 0.0195, 0.018, { y: 0.074, gi: false, seg: 36 });
  });
  return mk(m, Object.fromEntries(C.map((c, i) => ["t" + i, { cor: c, rug: 0.9, det: "cimento", detE: 0.01 }])), { dim: [l, 0.16, 0.09], kg: 1.2 });
}
function facas() {
  const m = new Molde("facas");
  m.L = 0.08;
  m.caixa("plan", [0.38, 0.045, 0.02], [0, 0, 0.01], { r: 3e-3, s: 4, veio: "x" });
  const T = [[0.2, 0.034], [0.18, 0.024], [0.16, 0.04], [0.12, 0.02], [0.1, 0.018]];
  T.forEach(([l, w], i) => m.em(-0.15 + i * 0.075, 0, 0.021, () => {
    m.superficie("ino", (u, v) => [(u - 0.5) * w * (v > 0.75 ? 1 - (v - 0.75) * 2.6 * u : 1), 0.055 + v * -l, 1e-3 * (1 - Math.abs(u - 0.5) * 2)], { nu: 10, nv: 24, gi: false, dupla: true });
    m.caixa("pre", [0.022, 0.115, 0.014], [0, 0.112, 2e-3], { r: 5e-3, s: 4, gi: false });
    for (const q of [0.08, 0.112, 0.144]) cilZ(m, "ino", 28e-4, 6e-4, [0, q, 9e-3], { seg: 14 });
  }));
  return mk(m, {}, { dim: [0.38, 0.33, 0.03], kg: 1.3 });
}
function fruteira() {
  const m = new Molde("fruta");
  m.L = 0.08;
  m.revolve("barro", [[0, 4e-3], [0.05, 4e-3], [0.056, 0], [0.062, 6e-3], [0.105, 0.04], [0.128, 0.072], [0.1265, 0.0735], [0.102, 0.046], [0.055, 0.014], [0, 0.012]], { seg: 88, gs: 12 });
  const R = alea(9);
  [[0, 0.055, 0], [0.062, 0.062, 0.01], [-0.055, 0.062, 0.03], [0.01, 0.062, -0.06], [0.02, 0.06, 0.062], [0, 0.105, 5e-3], [-0.045, 0.066, -0.045]].forEach(([x, y, z], i) => m.em(x, y, z, () => {
    const r = 0.029 + R() * 3e-3, mt = ["maca", "lar", "lar", "maca", "verde1", "lar", "maca"][i];
    m.superficie(mt, (u, v) => {
      const a = u * 2 * PI, b = v * PI, q = r * (1 - 0.12 * Math.pow(Math.abs(Math.cos(b)), 6));
      return [Math.sin(b) * Math.cos(a) * r, Math.cos(b) * q, -Math.sin(b) * Math.sin(a) * r];
    }, { nu: 40, nv: 26, gi: false, ciclo: true });
    m.tubo("terra", [[0, r * 0.86, 0], [2e-3, r * 1.2, 2e-3]], 12e-4, { n: 4, lados: 6, gi: false });
  }));
  return mk(m, {}, { dim: [0.256, 0.145, 0.256], kg: 1.4 });
}
function ervas({ n = 3 } = {}) {
  const m = new Molde("ervas");
  m.L = 0.1;
  const R = alea(12);
  for (let i = 0; i < n; i++) m.em((i - (n - 1) / 2) * 0.135, 0, 0, () => {
    m.revolve("barro", [[0, 4e-3], [0.038, 4e-3], [0.042, 0], [0.054, 0.095], [0.0555, 0.097], [0.052, 0.098], [0.05, 0.086]], { seg: 60, gs: 10 });
    m.revolve("terra", [[0.05, 0.086], [0, 0.088]], { seg: 30, gi: false });
    const mt = i % 2 ? "folha2" : "folha";
    for (let j = 0; j < 34; j++) {
      const a = R() * 2 * PI, r0 = R() * 0.032, h = 0.07 + R() * 0.1, q = 0.02 + R() * 0.055, x0 = Math.cos(a) * r0, z0 = Math.sin(a) * r0, x1 = x0 + Math.cos(a) * q, z1 = z0 + Math.sin(a) * q;
      m.tubo(mt, [[x0, 0.086, z0], [(x0 + x1) / 2, 0.086 + h * 0.6, (z0 + z1) / 2], [x1, 0.086 + h, z1]], 9e-4, { n: 14, lados: 6, gi: false });
      for (let k = 0; k < 3; k++) {
        const t = 0.55 + k * 0.22, px = x0 + (x1 - x0) * t, pz = z0 + (z1 - z0) * t, py = 0.086 + h * t, b = a + (k - 1) * 1.7 + R(), L = 0.02 + R() * 0.014, W = L * 0.36, up = 0.2 + R() * 0.5;
        m.superficie(mt, (u, v) => {
          const w = Math.sin(Math.min(1, v) * PI) * W * (u - 0.5) * 2;
          return [px + Math.cos(b) * L * v - Math.sin(b) * w, py + L * v * up - v * v * 0.01 + Math.abs(u - 0.5) * 4e-3, pz + Math.sin(b) * L * v + Math.cos(b) * w];
        }, { nu: 4, nv: 6, gi: false, dupla: true });
      }
    }
  });
  return mk(m, {}, { dim: [0.135 * n + 0.04, 0.26, 0.16], kg: 1.4 * n });
}
function passadeira({ w = 0.5, l = 1.3, cor = "#8f8a80" } = {}) {
  const m = new Molde("passad");
  m.superficie("tec", (u, v) => {
    const x = (u - 0.5) * w, z = (v - 0.5) * l, b = Math.min(1, Math.min(0.5 - Math.abs(u - 0.5), (0.5 - Math.abs(v - 0.5)) * l / w) * 24);
    return [x, 2e-3 + 55e-4 * b + ruido(u * 5, v * 9, 2) * 8e-4, z];
  }, { nu: 40, nv: 80, gu: 5, gv: 9, inv: true });
  m.caixa("bor", [w + 4e-3, 4e-3, l + 4e-3], [0, 2e-3, 0], { r: 15e-4, gi: false });
  return mk(m, { tec: { ...F.tecido(cor), pelo: 0.4, det: "linho", detA: 0.8 }, bor: { cor, rug: 0.95, det: "linho" } }, { dim: [w, 8e-3, l], kg: 1.2 });
}
function suporteToalha() {
  const m = new Molde("ptoa");
  m.L = 0.08;
  m.cilindro("pre", 0.075, 0.01, { seg: 60 });
  m.cilindro("pre", 6e-3, 0.3, { y: 0.01, seg: 24, gi: false });
  m.revolve("pap", [[0.02, 0.012], [0.058, 0.012], [0.059, 0.016], [0.059, 0.228], [0.058, 0.232], [0.02, 0.232]], { seg: 72, gs: 14 });
  m.esfera("pre", 0.01, { y: 0.316, seg: 26, gi: false });
  return mk(m, { pap: { cor: "#f0eee9", rug: 0.95, det: "cimento", detE: 0.012, detA: 0.4 } }, { dim: [0.15, 0.326, 0.15], kg: 0.8 });
}
export {
  airfryer,
  cafeteira,
  chaleira,
  coifa,
  cooktop,
  ervas,
  escorredor,
  facas,
  fogaoNovo,
  fruteira,
  geladeiraNova,
  liquidificador,
  lixeiraDupla,
  lixeiraSensor,
  microondas,
  passadeira,
  purificador,
  suporteToalha,
  temperos,
  torradeira
};
