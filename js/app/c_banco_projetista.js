import {
  quadroVivo
} from "./c_pecas_quadro.js";
import {
  frios
} from "./c_comodo_hoje.js";
import {
  ALUMINIOS,
  AberturasLivre,
  PORTAS,
  TODAS,
  basculante,
  catalogo,
  criaTeto,
  criaTetos
} from "./c_js_catalogo.js";
import {
  receitas
} from "./c_banco_receitas.js";
import {
  criaCasca,
  fechaCom
} from "./c_comodo_casca.js";
import {
  PAREDES,
  PISOS,
  REVESTIMENTOS,
  RODAPES,
  criaCortinas,
  criaPaineis
} from "./c_js_superficies.js";
import {
  paredes
} from "./c_regras_parede.js";
import {
  copia,
  vazio
} from "./c_app_estado.js";
import {
  Planta,
  classe,
  dims
} from "./c_regras_encaixe.js";
import {
  feito,
  tomada
} from "./c_pecas_marcas.js";
import {
  MAT
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  ruido
} from "./c_nucleo_malha.js";
import {
  comodo,
  gBloco,
  gParede,
  gPonto,
  gVao,
  lat,
  tipo,
  trecho,
  vaosDe
} from "./c_casa_imovel.js";

// v2/js/banco/paleta.js
var TOMS = { branco: "#ebe9e4", greige: "#cfc6b8", cinza: "#a9abad", grafite: "#46484c", preto: "#232427", verde: "#5d6f5b", azul: "#2f4a57", terracota: "#b0704f", cimento: "#a7a8a8", cimenticio: "#a7a8a8", concreto: "#9a9b9b", textura: "#e4dfd5", tijolo: "#9a5a42", tijolo_branco: "#e5e1da", marmore: "#e6e4e0", metro: "#eeece7", metro_verde: "#6f8a78", kitkat: "#dfe3df", quadrado: "#eeece7", porcelanato: "#dcdad5", calacatta: "#e9e7e3", nero: "#2a2b2e", travertino: "#d6c7ae", granilite: "#dcd9d2", porc_claro: "#d9d7d2", porc_cinza: "#a3a4a4", porc_grafite: "#4b4d50", marmore_calacatta: "#e6e4e0", madeira_carvalho: "#a8794f", madeira_clara: "#c8a77c", madeira_nogueira: "#6d4a33", madeira_cinza: "#8d857b", espinha: "#a97c50", epoxi_preto: "#1f2022", carpete: "#8b8580" };
var paleta = (r, CAT) => {
  if (r.layout && r.cor) return [...r.cor, r.paredes?.dir?.c || TOMS[r.paredes?.dir?.o] || "#e4e1da"];
  const t = (v) => v?.c || TOMS[v?.o] || "#e4e1da", m = (r.pecas || []).map((q) => [q[0], q[1] || CAT[q[0]]?.cores?.[0]?.c]).filter((q) => /^#/.test(q[1] || "")), g = m.find((q) => /^(sofa|cam|cama|coz|gab|mesa|tq|rack|gr)/.test(q[0])) || m[0], d = m.find((q) => q !== g);
  return [t(r.paredes?.fun), t(r.piso), g?.[1] || "#8d8a84", d?.[1] || t(r.paredes?.dir)];
};

// v2/js/comodo/vaos.js
var PI = Math.PI;
var corAlu = (c) => c ? { cor: c, rug: 0.5, det: "plastico", detE: 0.012, f0: 0.05 } : { cor: "#a9abad", rug: 0.42, met: 1, det: "escovado", detA: 0.5 };
function esquadria({ w, h, cor = null, folhas = 2, fixa = false, porta = false } = {}) {
  const m = new Molde("esq"), A = "alu", mq = 0.034, pf = folhas > 2 ? 0.078 : 0.066, w1 = w - 6e-3, h1 = h - 6e-3;
  m.L = 0.12;
  for (const s of [-1, 1]) m.caixa(A, [mq, h1, pf], [s * (w1 / 2 - mq / 2), h1 / 2 + 3e-3, 0], { r: 2e-3, s: 3, veio: "y", L: 0.2 });
  for (const y of [porta ? 0.011 : mq / 2 + 3e-3, h1 - mq / 2 + 3e-3]) m.caixa(A, [w1 - 2 * mq + 2e-3, porta && y < 0.02 ? 0.018 : mq, pf], [0, y, 0], { r: 2e-3, s: 3, veio: "x", L: 0.2 });
  const vx = w1 - 2 * mq, y0 = porta ? 0.022 : mq + 4e-3, y1 = h1 - mq + 2e-3, hh = y1 - y0;
  if (fixa) {
    const n2 = Math.max(1, Math.round(vx / 1.35)), q = vx / n2;
    for (let i = 1; i < n2; i++) m.caixa(A, [0.04, hh, pf - 0.012], [-vx / 2 + q * i, y0 + hh / 2, 0], { r: 2e-3, s: 3, veio: "y", L: 0.2 });
    for (let i = 0; i < n2; i++) {
      const x = -vx / 2 + q * (i + 0.5);
      m.face("vidro", [x - q / 2 + 4e-3, y0, 0], [q - 8e-3, 0, 0], [0, hh, 0], { gi: false, nu: 1, nv: 1 });
      for (const s of [-1, 1]) m.caixa("vedacao", [q - 0.03, 4e-3, 0.01], [x, s > 0 ? y1 - 2e-3 : y0 + 2e-3, 0], { r: 8e-4, gi: false });
    }
    return { p: feito(m, { alu: corAlu(cor), vidro: VID, vedacao: VED }), n: 0 };
  }
  for (const y of [y0, y1 - 6e-3]) for (const z of [-0.014, 0.014]) m.caixa(A, [vx, 6e-3, 3e-3], [0, y + 3e-3, z], { r: 8e-4, gi: false });
  const n = folhas, L = (vx + (n - 1) * 0.04) / n, b = porta ? 0.052 : 0.038;
  for (let i = 0; i < n; i++) {
    const x = -vx / 2 + L / 2 + i * (L - 0.04), z = (i % 2 ? 1 : -1) * 0.0145;
    m.no("f" + i, [x, 0, z], () => {
      for (const s2 of [-1, 1]) m.caixa(A, [b, hh - 8e-3, 0.024], [s2 * (L / 2 - b / 2), y0 + hh / 2, 0], { r: 22e-4, s: 3, veio: "y", L: 0.25 });
      for (const [y, q] of [[y0 + (porta ? 0.045 : 0.022), porta ? 0.08 : 0.04], [y1 - 0.022, 0.04]]) m.caixa(A, [L - 2 * b + 2e-3, q, 0.024], [0, y, 0], { r: 22e-4, s: 3, veio: "x", L: 0.25 });
      m.face("vidro", [-L / 2 + b - 4e-3, y0 + (porta ? 0.082 : 0.04), 0], [L - 2 * b + 8e-3, 0, 0], [0, hh - (porta ? 0.122 : 0.08), 0], { gi: false, nu: 1, nv: 1 });
      const s = i < n / 2 ? -1 : 1, yp = porta ? 1.02 : y0 + hh * 0.5;
      m.caixa("puxa", [0.016, porta ? 0.24 : 0.1, 4e-3], [s * (L / 2 - b / 2), yp, 0.0125], { r: 15e-4, s: 3, gi: false });
      m.caixa("puxa", [9e-3, porta ? 0.05 : 0.028, 9e-3], [s * (L / 2 - b / 2), yp, 0.016], { r: 2e-3, s: 3, gi: false });
      for (const q of [-1, 1]) m.em(q * (L / 2 - 0.1), y0 + 4e-3, 0, () => m.cilindro("puxa", 9e-3, 8e-3, { gi: false, seg: 20 }), [PI / 2, 0, 0]);
    });
  }
  return { p: feito(m, { alu: corAlu(cor), vidro: VID, puxa: MAT.preto_fosco }), n, passo: L - 0.04 };
}
var VID = { cor: "#e9f2f0", rug: 0.03, vidro: 1, op: 0.06, dupla: 1 };
var VED = { cor: "#1b1c1e", rug: 0.8 };
var correm = (n, passo) => (v) => n === 2 ? [0, -v * passo] : Array.from({ length: n }, (_, i) => i < n / 2 ? i === 0 ? 0 : -v * passo * (i === n / 2 - 1 || i === 1 ? 1 : 0) : i === n - 1 ? 0 : v * passo * (i === n / 2 ? 1 : 0));

// v2/js/comodo/fora.js
function fora(S, q, V, { andar = 0, laje = 2.75, seed = 1, rua = false } = {}) {
  const m = new Molde("fora_" + q), { W, D, e = 0.14 } = S, L = q === "fun" || q === "tras" ? W : D, G = { tras: [[0, 0, D], 0], esq: [[0, 0, 0], -Math.PI / 2], fun: [[W, 0, 0], Math.PI], dir: [[W, 0, D], Math.PI / 2] }[q], vira = q === "fun" || q === "dir";
  const r = alea(seed * 7 + 3);
  const loc = (u) => vira ? L - u : u;
  m.L = 0.6;
  const chao = andar > 0 ? -Math.max(1, andar) * 2.9 : -0.12, ab = [-7, L + 7], fz = andar > 0 ? 26 : rua ? 9.5 : 4.2;
  m.em(...G[0], () => {
    const alto = andar > 0 ? 24 : 11, ys = andar > 0 ? [chao - 2, 2, 9, alto] : [1.9, 4.2, 7, alto], X0 = andar > 0 ? -34 : -16, X1 = andar > 0 ? L + 34 : L + 16, zz = andar > 0 ? 46 : fz + 7;
    for (let i = 0; i < 3; i++) m.face("ceu" + i, [X1, ys[i], zz], [X0 - X1, 0, 0], [0, ys[i + 1] - ys[i], 0], { gi: false, nu: 1, nv: 1 });
    m.face("ceu2", [X0, alto, e + 0.02], [0, 0, zz - e], [X1 - X0, 0, 0], { gi: false, nu: 1, nv: 1 });
    for (const [x, s] of [[X0, 1], [X1, -1]]) m.face("ceu1", s > 0 ? [x, ys[0], zz] : [x, ys[0], e], [0, 0, s > 0 ? e - zz : zz - e], [0, alto - ys[0], 0], { gi: false, nu: 1, nv: 1 });
    if (andar <= 0) {
      m.face(rua ? "calcada" : "piso_f", [ab[0], chao, e], [0, 0, rua ? 2.4 : fz - e], [ab[1] - ab[0], 0, 0], { L: 0.5 });
      if (rua) {
        m.face("asfalto", [ab[0] - 6, chao - 0.12, 2.4 + e], [0, 0, fz - 2.4], [ab[1] - ab[0] + 12, 0, 0], { L: 0.7 });
        m.caixa("guia", [ab[1] - ab[0] + 12, 0.14, 0.14], [L / 2, chao - 0.06, 2.4 + e + 0.05], { r: 0.012, s: 3, L: 0.6 });
        for (let i = 0; i < 9; i++) m.caixa("faixa", [1.4, 4e-3, 0.1], [ab[0] - 4 + i * 3, chao - 0.118, (2.4 + fz) / 2 + 0.4], { r: 1e-3, gi: false });
      }
      if (!rua) {
        m.caixa("muro", [ab[1] - ab[0], 2.4, 0.16], [L / 2, chao + 1.2, fz], { r: 6e-3, L: 0.4 });
        m.caixa("pinga", [ab[1] - ab[0], 0.045, 0.24], [L / 2, chao + 2.42, fz], { r: 6e-3, s: 3, L: 0.5 });
      } else {
        let x = ab[0] - 7, i = 0;
        while (x < ab[1] + 7) {
          const w = 4.2 + r() * 3.4, h = 3.2 + r() * 3.6, c2 = "casa" + i % 4;
          m.caixa(c2, [w - 0.02, h, 0.5], [x + w / 2, chao + h / 2, fz + 0.7], { r: 0.01, L: 0.6 });
          const nj = Math.max(1, Math.floor(w / 2.1)), an = Math.max(1, Math.floor(h / 2.9));
          for (let a = 0; a < an; a++) for (let j = 0; j < nj; j++) {
            const jx = x + w * (j + 0.5) / nj, jy = chao + 1.7 + a * 2.9;
            m.caixa("moldura", [1.16, 1.16, 0.05], [jx, jy, fz + 0.44], { r: 4e-3, gi: false });
            m.caixa("janela_f", [1.04, 1.04, 0.02], [jx, jy, fz + 0.412], { r: 2e-3, gi: false });
            m.caixa("moldura", [0.03, 1.04, 0.03], [jx, jy, fz + 0.405], { r: 2e-3, gi: false });
          }
          m.caixa("pinga", [w + 0.1, 0.08, 0.62], [x + w / 2, chao + h + 0.03, fz + 0.68], { r: 8e-3, s: 3, gi: false });
          x += w;
          i++;
        }
      }
      if (!rua) for (let i = 0, x = ab[0] + 0.4; x < ab[1] - 0.3; i++) {
        const R = 0.38 + r() * 0.3, al = 0.9 + r() * 1;
        arbusto(m, x + R, chao, fz - 0.45 - r() * 0.15, R, al, i + seed, r);
        x += R * (1.35 + r() * 0.5);
      }
    } else {
      for (let k = 0; k < 3; k++) {
        const zp = [40, 30, fz - 4][k];
        let x = -30 + k * 3;
        while (x < L + 30) {
          const w = 5 + r() * 6, gap = 1.5 + r() * (k === 2 ? 9 : 4), h = (k === 2 ? 0.35 : 0.55 + r() * 0.75) * Math.max(14, -chao + 6 + r() * 14), c2 = "casa" + Math.floor(r() * 4);
          m.caixa(c2, [w, h, 4], [x + w / 2, chao + h / 2, zp], { r: 0.02, gi: false });
          const an = Math.floor(h / 2.9), nj = Math.max(2, Math.floor(w / 1.9));
          for (let a = 1; a < an; a++) for (let j = 0; j < nj; j++) {
            const y = chao + a * 2.9 + 1.2;
            if (y < -9) continue;
            m.face(r() < 0.16 ? "janela_a" : "janela_f", [x + w * (j + 0.5) / nj + 0.55, y - 0.6, zp - 2.02], [-1.1, 0, 0], [0, 1.25, 0], { gi: false, nu: 1, nv: 1 });
          }
          x += w + gap;
        }
      }
      m.face("piso_f", [-34, chao, e], [0, 0, 46], [L + 68, 0, 0], { gi: false, nu: 1, nv: 1 });
    }
    if (andar <= 0) m.luz({ tipo: 0, g: 7, p: [L / 2, chao + 7, e + fz * 0.55], u: [(ab[1] - ab[0]) / 2, 0, 0], v: [0, 0, fz * 0.45], n: [0, -1, 0], c: [4.4, 4.9, 5.6], area: (ab[1] - ab[0]) * fz * 0.9, r: 0.05 });
    for (const f of V) {
      const a = loc(f.a), b = loc(f.b), w = Math.abs(b - a), h = f.y1 - (f.y0 || 0), k = Math.min(1, 1.9 / Math.sqrt(Math.max(0.4, w * h))) ** 0.6 * 3.1;
      m.luz({ tipo: 0, g: 7, p: [(a + b) / 2, (f.y0 || 0) + h / 2, e + 0.1], u: [w / 2, 0, 0], v: [0, h / 2, 0], n: [0, -0.1, -0.995], c: [k * 0.93, k, k * 1.1], area: w * h, r: 0.02 });
    }
  }, [0, G[1], 0]);
  const c = (cor, o = {}) => ({ cor, rug: 0.9, det: "pintura", ...o }), emi = (cor, i) => ({ cor: "#000", rug: 1, emi: cor, emiI: i, grupo: 7 });
  return fechaCom(m, { ceu0: emi("#e9f0f6", 2.6), ceu1: emi("#c3daf0", 2.3), ceu2: emi("#8fb8e4", 2), piso_f: c("#a8a49b", { det: "cimento" }), calcada: c("#b1ada5", { det: "cimento" }), asfalto: c("#4a4b4d", { det: "cimento" }), guia: c("#c2beb5", { det: "cimento" }), faixa: c("#d8d4c4"), muro: c("#d9d4c9", { det: "cimento" }), pinga: c("#c9c5bb", { det: "cimento" }), casa0: c("#d6cfc2"), casa1: c("#b9c0c2"), casa2: c("#c9b7a0"), casa3: c("#e2dfd8"), moldura: c("#ece9e2"), janela_f: { cor: "#3c4a56", rug: 0.12, f0: 0.06, det: "polido" }, janela_a: { cor: "#e7c98d", rug: 0.4 }, folha_a: { cor: "#4f7a3a", rug: 0.55, f0: 0.04, dupla: 1 }, folha_b: { cor: "#6a9447", rug: 0.55, f0: 0.04, dupla: 1 }, folha_c: { cor: "#345a2e", rug: 0.6, f0: 0.04, dupla: 1 }, tronco: c("#5b4632", { det: "madeira" }) });
}
function arbusto(m, x, y, z, R, h, s, r) {
  for (let i = 0; i < 5; i++) {
    const a = r() * 6.28;
    m.tubo("tronco", [[x, y, z], [x + Math.cos(a) * R * 0.25, y + h * 0.4, z + Math.sin(a) * R * 0.2], [x + Math.cos(a) * R * 0.5, y + h * 0.8, z + Math.sin(a) * R * 0.4]], 8e-3, { n: 8, lados: 5, gi: false });
  }
  m.sombra([0.1, 0.16, 0.07], [R * 1.3, h * 0.8, R * 1], [x, y + h * 0.52, z]);
  const n = Math.round(230 * R / 0.5);
  for (let i = 0; i < n; i++) {
    const a = r() * 6.283, b = Math.acos(1 - 2 * r()), q = 0.62 + 0.38 * Math.cbrt(r()), f = 1 + 0.22 * ruido(a * 1.4 + s, b * 2, s), px = x + Math.sin(b) * Math.cos(a) * R * q * f, pz = z + Math.sin(b) * Math.sin(a) * R * 0.82 * q * f, py = y + h * 0.52 + Math.cos(b) * h * 0.5 * q * f, l = 0.055 + r() * 0.05, g = ["folha_a", "folha_b", "folha_c"][i % 3];
    m.em(px, py, pz, () => m.superficie(g, (u, v) => {
      const w = Math.sin(Math.min(1, v * 1.02) * Math.PI) ** 0.8 * l * 0.3;
      return [(u - 0.5) * 2 * w, v * l, Math.abs(u - 0.5) * w * 0.7 - v * v * l * 0.35];
    }, { nu: 2, nv: 4, gi: false, dupla: true }), [(r() - 0.3) * 1.7, a, (r() - 0.5) * 1.4]);
  }
}

// v2/js/banco/projetista.js
var lat2 = (q) => q === "fun" || q === "tras";
var PI2 = Math.PI;
var E = PI2 / 2;
var GIRO = { fun: 0, esq: E, tras: PI2, dir: -E };
var OP = { fun: "tras", tras: "fun", esq: "dir", dir: "esq" };
var QS = ["fun", "dir", "tras", "esq"];
var lim = (v, a, b) => Math.max(a, Math.min(b, v));
var copia2 = (o) => JSON.parse(JSON.stringify(o));
var f2 = (x) => (Math.floor(x * 100 + 1e-6) / 100).toFixed(2);
var limpa = ({ nota, porque, avisos, entra, v, ...n }) => n;
var Obra = class _Obra {
  constructor(proj, estado, CAT, EX, dica = {}) {
    Object.assign(this, { proj, CAT, EX, dica });
    this.e = { ...estado, itens: [] };
    this.fora = [];
    this.n = 0;
    this.P = this.planta();
  }
  planta(it = this.e.itens) {
    const P = new Planta(this.proj, { ...this.e, itens: it }, this.CAT, this.EX);
    P.ex = this.EX;
    return P;
  }
  copia() {
    const o = Object.create(_Obra.prototype);
    Object.assign(o, this, { e: { ...this.e, itens: [...this.e.itens] }, fora: [...this.fora] });
    o.P = o.planta();
    return o;
  }
  L(q) {
    return q === "fun" || q === "tras" ? this.proj.W : this.proj.D;
  }
  id(o) {
    const b = o.split("@")[0];
    let k = b, i = 2;
    while (this.e.itens.some((q) => q.id === k)) k = b + "_" + i++;
    return k;
  }
  base([o, c = null, pose = null]) {
    const e = this.CAT[o];
    if (!e) return null;
    const n = { id: this.id(o), o, c, r: 0 };
    if (pose && e.poses?.[pose]) n.pose = pose;
    else if (e.pose0) n.pose = e.pose0;
    if (e.desl) n.on = false;
    return n;
  }
  // dentro do box só entra o que é de banho
  ok(n, rap = 1) {
    if (n.sobre) {
      const d = this.e.itens.find((i) => i.id === n.sobre), k = d && classe(d.o, this.CAT[d.o]) + " " + d.o, est = /sofa|cama|cam_|polt|puff|bean|chaise/.test(k || ""), mole = this.CAT[n.o].macio || /almof|manta|cobert/.test(classe(n.o, this.CAT[n.o]));
      if (mole !== est) return false;
    }
    const vs = this.visao;
    if (vs) {
      const c = this.CAT[n.o], [w, h, d] = dims(c, n.pose);
      if (c.apoio === "chao" && h > 0.62 && !/^(rack|armario|sofa|estante)/.test(n.o)) {
        const v = Math.abs(Math.sin(n.r || 0)) > 0.5, a = (v ? d : w) / 2, b = (v ? w : d) / 2;
        if (n.x + a > vs.x0 && n.x - a < vs.x1 && n.z + b > vs.z0 && n.z - b < vs.z1) return false;
      }
    }
    const z = this.zona;
    if (z && !/^(duc_|nicho_box|box_|plafon|spot|pend)/.test(n.o)) {
      const v = this.P.envolve(n);
      if (v.x0 < z.x1 - 0.02 && v.x1 > z.x0 + 0.02 && v.z0 < z.z1 - 0.02 && v.z1 > z.z0 + 0.02) return false;
    }
    return this.P.testa(n, { rapido: rap }).ok;
  }
  poe(n) {
    this.e.itens.push(limpa(n));
    this.P = this.planta();
    if (/^box_/.test(n.o)) {
      const [w, , d] = dims(this.CAT[n.o]), v = Math.abs(Math.sin(n.r)) > 0.5;
      this.zona = { x0: n.x - (v ? d : w) / 2, x1: n.x + (v ? d : w) / 2, z0: n.z - (v ? w : d) / 2, z1: n.z + (v ? w : d) / 2 };
    }
    return n;
  }
  acha(...k) {
    return this.e.itens.find((i) => k.includes(classe(i.o, this.CAT[i.o])));
  }
  // costas na parede q, com o meio em u
  contra(n, q, u, y) {
    const e = this.CAT[n.o];
    if (e.apoio === "parede") return this.P.naParede(n, q, u, y ?? e.y0 ?? 1.5);
    const m = { ...this.P.naParede({ ...n }, q, u), y: 0 };
    delete m.par;
    const v = this.P.envolve(m), s = { fun: -v.z0, tras: v.z1 - this.proj.D, esq: -v.x0, dir: v.x1 - this.proj.W }[q] + 3e-3;
    if (s > 0) {
      if (q === "fun") m.z += s;
      else if (q === "tras") m.z -= s;
      else if (q === "esq") m.x += s;
      else m.x -= s;
    }
    return m;
  }
  // faixas livres de uma parede entre alturas: tira vãos, blocos e quadro de luz
  faixas(q, y0 = 0, y1 = 2.2, folga = 0.02) {
    const L = this.L(q), R = [], lat3 = q === "fun" || q === "tras";
    for (const f of this.proj.furos) if (f.parede === q && (f.y1 ?? 2.1) > y0 + 0.03 && (f.y0 || 0) < y1 - 0.03) R.push([f.a - (f.tipo === "janela" ? folga : 0.07), f.b + (f.tipo === "janela" ? folga : 0.07)]);
    for (const b of this.P.fixos) if (b.bloco) for (const c of b.cx) {
      const x = [Math.abs(c.c) * c.hx + Math.abs(c.s) * c.hz, Math.abs(c.s) * c.hx + Math.abs(c.c) * c.hz], d = { fun: c.z - x[1], tras: this.proj.D - c.z - x[1], esq: c.x - x[0], dir: this.proj.W - c.x - x[0] }[q];
      if (d < 0.5) {
        const m = lat3 ? c.x : c.z, h = lat3 ? x[0] : x[1];
        R.push([m - h - 0.01, m + h + 0.01]);
      }
    }
    const g = this.P.quadroLuz();
    if (g && g.par === q && g.y + g.h / 2 > y0 && g.y - g.h / 2 < y1) R.push([g.u - g.w / 2 - 0.03, g.u + g.w / 2 + 0.03]);
    R.sort((a, b) => a[0] - b[0]);
    const S = [];
    let u = 4e-3;
    for (const [a, b] of [...R, [L - 4e-3, L]]) {
      if (a - u > 0.05) S.push([u, a]);
      u = Math.max(u, b);
    }
    return S;
  }
  // melhor lugar na parede (ou no chão) mais perto de um ponto
  perto(p, x, z, { y, max = 9, quais = QS, passo = 0.06, nota = () => 0 } = {}) {
    const n = this.base(p);
    if (!n) return null;
    const e = this.CAT[n.o], w = dims(e, n.pose)[0];
    let m = null;
    for (const q of quais) {
      const L = this.L(q);
      for (let u = w / 2 + 4e-3; u <= L - w / 2; u += passo) {
        const c = this.contra(n, q, u, y), d = Math.hypot(c.x - x, c.z - z);
        if (d > max) continue;
        const v = nota(c, q, u) - d;
        if (m && v <= m.v) continue;
        if (this.ok(c)) m = { ...c, v };
      }
    }
    return m;
  }
  // em cima de um móvel
  sobre(p, quem, { x, z } = {}) {
    const n = this.base(p);
    if (!n) return null;
    let m = null;
    for (const t of this.P.tampos(n.id)) {
      if (quem && t.de !== quem || t.macio && !this.CAT[n.o].macio) continue;
      const dono = this.e.itens.find((i) => i.id === t.de);
      if (dono && /^(fogao|cooktop|forno)/.test(classe(dono.o, this.CAT[dono.o])) && !/^(panela|chaleira)/.test(n.o)) continue;
      for (const u of [0, -0.25, 0.25, -0.42, 0.42]) {
        const px = t.x + u * t.w * Math.cos(t.r), pz = t.z - u * t.w * Math.sin(t.r), c = this.P._pousa({ ...n, r: t.r }, px, t.y, pz);
        if (!c?.sobre || Math.abs(c.y - t.y) > 0.01 || !this.ok(c, 0)) continue;
        if (this.fogo && c.y > 0.6 && Math.hypot(c.x - this.fogo.x, c.z - this.fogo.z) < this.fogo.r + Math.max(...[0, 2].map((k) => dims(this.CAT[n.o], c.pose)[k])) / 2) continue;
        const v = -(x != null ? Math.hypot(c.x - x, c.z - z) : Math.abs(u)) + (t.y > 0.6 && t.y < 1.15 ? 0.3 : 0);
        if (!m || v > m.v) m = { ...c, v };
      }
    }
    return m;
  }
  passa() {
    const c = this.P.circula();
    return c.pior ? Math.min(1, (c.pior.larg ?? 1) / 0.6) : 1;
  }
  livre(it) {
    return this.P.livreFrente(it);
  }
  // peça qualquer: ar e quadros pela regra das paredes; o resto onde couber melhor
  solto(p) {
    const n = this.base(p);
    if (!n) return false;
    const e = this.CAT[n.o];
    let m = null;
    if (e.apoio === "parede") {
      const r = paredes(this.P, { ...n, x: this.proj.W / 2, z: this.proj.D / 2 }).filter((q) => q.item).sort((a, b) => a.v - b.v)[0];
      m = r?.item;
      if (m && !this.ok(m)) m = null;
    } else if (e.apoio === "mesa") m = this.sobre(p) || this.P.ondeCabe(n.o, { max: 6, id: n.id, pose: n.pose }).find((q) => (q.sobre || classe(q.o, e) !== "almofada") && this.ok(q, 0));
    else m = this.P.ondeCabe(n.o, { max: 6, id: n.id, pose: n.pose }).find((q) => this.ok(q));
    if (!m) {
      this.fora.push(n.o);
      return false;
    }
    this.poe({ ...m, ...n, r: m.r });
    return true;
  }
};
var troca = (p, o) => [o, ...p.slice(1)];
var k0 = (p) => p[0].split("@")[0];
function quarto(O, pecas) {
  const pc = [...pecas], tira = (f) => {
    const i = pc.findIndex(f);
    return i < 0 ? null : pc.splice(i, 1)[0];
  }, { proj, CAT } = O, H = proj.H, area = proj.W * proj.D;
  let cama = tira((p) => /^cam_/.test(p[0])), gr = tira((p) => /^gr_/.test(p[0]));
  if (cama && area > 10.5 && /^cam_solt/.test(cama[0])) cama = troca(cama, cama[0] === "cam_solt" ? "cam_led" : "cam_bau");
  const portas = proj.furos.filter((f) => f.tipo !== "janela"), pt = (f) => ({ fun: [(f.a + f.b) / 2, 0], tras: [(f.a + f.b) / 2, proj.D], esq: [0, (f.a + f.b) / 2], dir: [proj.W, (f.a + f.b) / 2] })[f.parede];
  const camas = (p) => {
    const n = O.base(p), [w] = dims(CAT[n.o], n.pose), R = [];
    for (const q of QS) {
      const L = O.L(q), jan = proj.furos.some((f) => f.parede === q && f.tipo === "janela"), por = portas.some((f) => f.parede === q), us = /* @__PURE__ */ new Set([w / 2 + 4e-3, L - w / 2 - 4e-3, L / 2]);
      for (let u = w / 2 + 0.1; u < L - w / 2; u += 0.15) us.add(+u.toFixed(3));
      for (const u of us) {
        if (u < w / 2 || u > L - w / 2) continue;
        const c = O.contra(n, q, u);
        if (!O.ok(c)) continue;
        const a = u - w / 2, b = L - u - w / 2, larga = w > 1.2, s2 = larga ? Math.min(a, 0.6) + Math.min(b, 0.6) - (Math.max(a, b) < 0.45 ? 1.5 : 0) + (Math.min(a, b) > 0.5 ? 0.5 : 0) : Math.min(Math.max(a, b), 0.8) - Math.min(a, b) * 0.5;
        const pe = O.livre(c), d = Math.min(...portas.map((f) => Math.hypot(c.x - pt(f)[0], c.z - pt(f)[1])), 4);
        R.push({ c, v: s2 + Math.min(pe, 0.9) * 0.9 - (jan ? 0.45 : 0) - (por ? 0.5 : 0) + d * 0.12 - (Math.abs(a - b) < 0.02 ? 0 : 0.05) });
      }
    }
    return R.sort((a, b) => b.v - a.v);
  };
  const altura = Math.min(2.6, H - 0.03), armario = (O2, p) => {
    const R = [], b = k0(p);
    for (const q of QS) for (const [a, z] of O2.faixas(q, 0, Math.min(2.2, altura))) {
      const S = z - a;
      for (const w of /* @__PURE__ */ new Set([Math.min(S - 0.01, 3), 2.7, 2.4, 2.04, 1.78, 1.5, 1.18, 0.98])) {
        if (w > S || w < 0.95) continue;
        for (const u of [a + w / 2 + 4e-3, z - w / 2 - 4e-3]) {
          const o = `${b}@${f2(w)}x${f2(altura)}`, n = O2.base(troca(p, o)), c = O2.contra(n, q, u);
          if (!O2.ok(c)) continue;
          const f = O2.livre(c);
          if (f < 0.42) continue;
          const sob = Math.min(a > 0.02 ? 1 : u - w / 2 - a, z - u - w / 2);
          R.push({ c, v: Math.min(w, 1.2 + area * 0.09) * 1.15 + Math.min(f, 0.8) * 0.8 - (sob > 0.06 && sob < 0.5 ? 0.15 : 0) });
        }
      }
    }
    return R.sort((a, b2) => b2.v - a.v);
  };
  let melhor = null;
  const tenta = (cp, gp) => {
    const C = cp ? camas(cp) : [null], vistos = [];
    for (const c of C) {
      if (vistos.length >= 7) break;
      if (c && vistos.some((v2) => Math.hypot(v2.c.x - c.c.x, v2.c.z - c.c.z) < 0.25 && v2.c.r === c.c.r)) continue;
      if (c) vistos.push(c);
      const A = O.copia();
      if (c) A.poe(c.c);
      let v = c ? c.v : 0;
      if (gp) {
        const G = armario(A, gp).slice(0, 4);
        let mg = null;
        for (const g of G) {
          const B = A.copia();
          B.poe(g.c);
          const p = B.passa(), w = g.v + (p < 0.85 ? -(1 - p) * 4 : 0);
          if (!mg || w > mg.w) mg = { w, B };
        }
        if (mg) {
          v += mg.w;
          const M = mg.B;
          if (!melhor || v > melhor.v) melhor = { v, O: M, g: 1 };
          continue;
        }
        v -= 2.5;
      } else v += A.passa() < 0.85 ? -2 : 0;
      if (!melhor || v > melhor.v) melhor = { v, O: A };
      if (!cp) break;
    }
  };
  tenta(cama, gr);
  if ((!melhor || !melhor.g || melhor.v < 1.4) && cama && !/solt/.test(cama[0])) tenta(troca(cama, /bau/.test(cama[0]) ? "cam_soltbau" : "cam_solt"), gr);
  if (melhor) O = melhor.O;
  const cm = O.acha("cama");
  if (!cm && cama) O.fora.push(cama[0]);
  if (gr && !O.acha("guardaroupa")) O.fora.push(gr[0]);
  const s = Math.sin(cm?.r || 0), k = Math.cos(cm?.r || 0), [cw, , cd] = cm ? dims(CAT[cm.o], cm.pose) : [1.5, 1, 2], loc = (x, z) => cm ? [cm.x + x * k + z * s, cm.z - x * s + z * k] : [proj.W / 2, proj.D / 2], cab = cm ? O.P.parede(cm) : "fun", mao = () => {
    const [a, b] = loc(cw / 2 + 0.3, -cd / 2 + 0.2), [c, d] = loc(-cw / 2 - 0.3, -cd / 2 + 0.2), dn = (x, z) => Math.min(x, z, proj.W - x, proj.D - z);
    return dn(a, b) >= dn(c, d) ? 1 : -1;
  };
  const ord = { painelcab: 0, aereo: 0, criado: 1, mesa: 2, cadeira: 3, puff: 3, ar: 4, tv: 5, arandela: 6, luz: 6, espelho: 7, quadro: 8, prateleira: 8, tapete: 9 };
  pc.sort((a, b) => (ord[classe(a[0], CAT[a[0]])] ?? 6) - (ord[classe(b[0], CAT[b[0]])] ?? 6));
  for (const p of pc) {
    const c = CAT[p[0]];
    if (!c) continue;
    const t = classe(p[0], c);
    let m = null;
    if (t === "painelcab" && cm) {
      const u = cab === "fun" || cab === "tras" ? cm.x : cm.z, F = O.faixas(cab, 1.3, 2.2).find(([a, b]) => a <= u && b >= u);
      if (F) for (const w of [Math.min(k0(p) === "pc_ripa_c" ? cw : F[1] - F[0] - 0.01, 2.8), cw, cw - 0.1]) {
        if (w < 0.9 || w > F[1] - F[0]) continue;
        const h = dims(CAT[cm.o], cm.pose)[1], n = O.contra(O.base(troca(p, `${k0(p)}@${f2(w)}`)), cab, lim(u, F[0] + w / 2, F[1] - w / 2), Math.min(H - 0.56, h + 0.62));
        if (O.ok(n)) {
          m = n;
          break;
        }
      }
    } else if (t === "aereo" && cm) {
      const u = cab === "fun" || cab === "tras" ? cm.x : cm.z;
      m = [2, Math.min(2.05, H - 0.3), 1.95].map((y) => O.contra(O.base(p), cab, u, y)).find((n) => O.ok(n)) || null;
    } else if (t === "criado" && cm) {
      const g = mao(), w = dims(c)[0] / 2, h = c.apoio === "parede" ? 0.47 : void 0;
      for (const l of [g, -g]) {
        const [x, z] = loc(l * (cw / 2 + w + 0.02), -cd / 2 + 0.15), n = O.perto(p, x, z, { y: h, max: 0.32, quais: [cab], passo: 0.03 });
        if (n) O.poe(n);
      }
      if (!O.acha("criado")) O.fora.push(p[0]);
      continue;
    } else if (t === "mesa" && /^banc_/.test(p[0])) {
      let v = -9;
      for (const q of QS) for (const [a, b] of O.faixas(q, 0, p[0] === "banc_esp" ? 1.5 : 0.8)) for (const w of [Math.min(b - a - 0.01, 1.6), 1.2, 0.95, 0.8]) {
        if (w < 0.75 || w > b - a) continue;
        for (const u of [a + w / 2 + 4e-3, b - w / 2 - 4e-3]) {
          const n = O.contra(O.base(troca(p, `${k0(p)}@${f2(w)}`)), q, u);
          if (!O.ok(n)) continue;
          const f = O.livre(n);
          if (f < 0.6) continue;
          const nv = w + Math.min(f, 1) * 0.6;
          if (nv > v) {
            v = nv;
            m = n;
          }
        }
      }
    } else if (t === "tv" && cm) {
      const [x, z] = loc(0, cd / 2 + 2);
      m = O.perto(p, lim(x, 0, proj.W), lim(z, 0, proj.D), { y: 1.35, max: 1.6, quais: [OP[cab]] }) || O.perto(p, ...loc(0, cd / 2 + 0.6), { y: 1.35, quais: QS.filter((q) => q !== cab), max: 2.4 });
    } else if (t === "arandela" && cm) {
      const g = mao();
      for (const l of [g, -g]) {
        const [x, z] = loc(l * (cw / 2 + 0.2), -cd / 2), n = O.perto(p, x, z, { y: 1.42, max: 0.5, quais: [cab] });
        if (n) O.poe(n);
      }
      if (O.e.itens.some((i) => i.o === p[0])) continue;
    } else if (t === "tapete" && cm) {
      const n = O.base(p), [w, , d] = dims(c), [x, z] = loc(0, cd / 2 - 0.35), r = cm.r || 0, R = Math.abs(k) > 0.5 ? [w / 2, d / 2] : [d / 2, w / 2];
      n.r = r;
      m = { ...n, y: 0, x: lim(x, Math.min(R[0], proj.W / 2), Math.max(proj.W - R[0], proj.W / 2)), z: lim(z, Math.min(R[1], proj.D / 2), Math.max(proj.D - R[1], proj.D / 2)) };
      if (!O.ok(m)) m = null;
    } else if (/^pend/.test(p[0])) {
      const h = dims(c)[1], n = O.base(p);
      const [x, z] = O.acha("criado") ? [O.acha("criado").x, O.acha("criado").z] : [proj.W / 2, proj.D / 2];
      m = { ...n, x: lim(x, 0.25, proj.W - 0.25), z: lim(z, 0.25, proj.D - 0.25), y: O.P.tetoEm(z) };
      void h;
      if (!O.ok(m)) m = null;
    } else if (t === "quadro" && cm && !O.acha("painelcab", "aereo")) {
      const u = cab === "fun" || cab === "tras" ? cm.x : cm.z, n = O.contra(O.base(p), cab, u, 1.62 + dims(c)[1] * 0.12);
      if (O.ok(n)) m = n;
    }
    if (m) O.poe(m);
    else O.solto(p);
  }
  return O;
}
function cozinha(O, pecas) {
  const pc = [...pecas], tira = (f) => {
    const i = pc.findIndex(f);
    return i < 0 ? null : pc.splice(i, 1)[0];
  }, { proj, CAT } = O, H = proj.H, agua = O.dica.agua;
  const bal = tira((p) => /^bal_/.test(p[0])) || ["bal_212"], aer = tira((p) => /^aer_(?!gel)/.test(p[0])), gel = tira((p) => /^gel_/.test(p[0])), fog = tira((p) => /^fogao/.test(p[0])), coi = tira((p) => /^coifa/.test(p[0])), tor = tira((p) => p[0] === "torre_forno"), ag = tira((p) => p[0] === "aer_gel");
  const dB = CAT[bal[0]].dim[2], wF = fog ? dims(CAT[fog[0]])[0] + 0.012 : 0, wG = gel ? dims(CAT[gel[0]])[0] + 0.05 : 0, wT = tor ? 0.6 : 0;
  const alvo = (n, q2, u) => O.contra(n, q2, u);
  let M = [];
  for (const q2 of QS) for (const [a, b] of O.faixas(q2, 0, 0.95)) {
    const S = b - a;
    for (const [cT, cF, cG] of [[1, 1, 1], [0, 1, 1], [1, 1, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]]) {
      const ex = (cT ? wT : 0) + (cF ? wF : 0) + (cG ? wG : 0);
      if (cT && !wT || cF && !wF && (cT || cG) === 0 && ex === 0 && cF) continue;
      const w = Math.min(S - ex - 0.012, 4.2);
      if (w < 1) continue;
      for (const lado of [1, -1]) {
        const P = [];
        let u = lado > 0 ? a : b;
        const vai = (t, l) => {
          P.push([t, u + lado * l / 2]);
          u += lado * l;
        };
        if (cG && wG) vai("g", wG);
        vai("b", w + 4e-3);
        if (cF && wF) vai("f", wF);
        if (cT && wT) vai("t", wT);
        const A2 = O.copia(), pos = Object.fromEntries(P);
        let ok = true;
        const op = [!fog && "cook", "lixo", /gas/.test(bal[0]) && "gas", /madeira/.test(bal[0]) && "aberto", !tor && !fog && "forno"].filter(Boolean).join("+"), nb = O.base(troca(bal, `${k0(bal)}@${f2(w)}+${op}`)), cb2 = alvo(nb, q2, pos.b);
        if (!A2.ok(cb2)) continue;
        A2.poe(cb2);
        for (const [t, p] of [["f", fog], ["t", tor], ["g", gel]]) if (pos[t] != null) {
          const c = alvo(A2.base(p), q2, pos[t]);
          if (!A2.ok(c)) {
            ok = false;
            break;
          }
          A2.poe(c);
        }
        if (!ok) continue;
        const pf = (t, p, L) => {
          if (!p || pos[t] != null) return 0;
          const bx = cb2.x, bz = cb2.z, m = A2.perto(p, bx, bz, { passo: 0.1, nota: (c, qq, uu) => {
            const L2 = A2.L(qq), wd = dims(CAT[c.o], c.pose)[0] / 2, canto = Math.min(uu - wd, L2 - uu - wd);
            return (canto < 0.12 ? 0.5 : 0) + Math.min(A2.livre(c), 0.9) * 0.6;
          } });
          if (m) A2.poe(m);
          else return -L;
          return 0;
        };
        let v = Math.min(w, 3.2) * 1.3 + pf("f", fog, 2.5) + pf("t", tor, 0.8) + pf("g", gel, 2.2);
        if (agua) {
          if (agua.parede === q2) v += 2.2 - Math.min(1.5, Math.abs(agua.u - pos.b) * 0.3);
        }
        const fr = A2.livre(cb2);
        v += Math.min(fr, 1.1) * 1.6;
        const jan = proj.furos.some((f) => f.parede === q2 && f.tipo === "janela");
        if (jan) {
          for (const f of proj.furos) if (f.parede === q2 && f.tipo === "janela") v -= 0.3 + 1.1 * Math.max(0, Math.min(f.b, pos.b + w / 2) - Math.max(f.a, pos.b - w / 2));
        }
        if (cG) v += 0.25;
        const pa = A2.passa();
        if (pa < 0.95) v -= (1 - pa) * 5;
        if (!A2.acha("fogao", "cooktop") && fog) v -= 1;
        M.push({ v, A: A2, q: q2, cb: cb2, w });
      }
    }
  }
  M.sort((a, b) => b.v - a.v);
  if (!M.length) {
    for (const p of [bal, aer, gel, fog, coi, tor, ag, ...pc]) if (p) O.solto(p);
    return O;
  }
  const { A, q, cb } = M[0];
  O = A;
  const lat3 = q === "fun" || q === "tras", ub = lat3 ? cb.x : cb.z, inv = q === "tras" || q === "dir" ? -1 : 1, bc = CAT[cb.o], wB = dims(bc)[0], uDe = (x) => ub + inv * x * (q === "esq" ? -1 : q === "dir" ? 1 : 1) * (q === "dir" ? -1 : 1);
  const uL = (x) => {
    const s = Math.sin(cb.r), k = Math.cos(cb.r);
    return lat3 ? cb.x + x * k : cb.z - x * s;
  };
  void uDe;
  if (!fog) {
    const n = O.base(["cook4"]);
    if (n && bc.cook) {
      const [cx, cz] = bc.cook, s = Math.sin(cb.r), k = Math.cos(cb.r), m = { ...n, x: cb.x + cx * k + cz * s, z: cb.z - cx * s + cz * k, y: bc.tampos[0].y, r: cb.r, sobre: cb.id };
      if (O.ok(m)) O.poe(m);
    }
  }
  const fg = O.acha("fogao", "cooktop"), uF = fg ? lat3 ? fg.x : fg.z : null, mesma = fg && O.P.parede(fg) === q;
  if (coi && fg) {
    const qf = O.P.parede(fg), m = O.contra(O.base(coi), qf, qf === "fun" || qf === "tras" ? fg.x : fg.z, Math.min(1.98, H - 0.42));
    if (O.ok(m)) O.poe(m);
    else O.fora.push(coi[0]);
  }
  if (aer) {
    let r0 = uL(-wB / 2), r1 = uL(wB / 2);
    if (r0 > r1) [r0, r1] = [r1, r0];
    const h = lim(H - 1.62, 0.45, 0.8), y = Math.min(1.55 + h / 2, H - 0.06 - h / 2);
    let n = 0;
    for (const [a, b] of O.faixas(q, 1.5, 2.3)) {
      let i = Math.max(a, r0), j = Math.min(b, r1);
      if (coi && mesma && uF > r0 - 0.4 && uF < r1 + 0.4) {
        const k = O.acha("coifa"), uC = k ? lat3 ? k.x : k.z : uF;
        if (uC < (i + j) / 2) i = Math.max(i, uC + 0.31);
        else j = Math.min(j, uC - 0.31);
      }
      const w = j - i - 8e-3;
      if (w < 0.42 || n > 1) continue;
      const mid = (i + j) / 2;
      let op = "";
      if (!coi && mesma && uF > i + 0.25 && uF < j - 0.25 && !n) {
        const s = Math.sin(cb.r), k = Math.cos(cb.r), l = (uF - mid) * (lat3 ? Math.sign(k) : -Math.sign(s));
        op += "+coifa:" + l.toFixed(2);
      }
      if (/vidro/.test(aer[0])) op += "+vidro";
      if (/micro/.test(aer[0])) op += "+micro";
      const m = O.contra(O.base(troca(aer, `${k0(aer)}@${f2(w)}x${f2(/micro/.test(aer[0]) ? Math.max(h, 0.7) : h)}${op}`)), q, mid, y);
      if (O.ok(m)) {
        O.poe(m);
        n++;
      }
    }
    if (!n) O.fora.push(aer[0]);
  }
  const g = O.acha("geladeira");
  if (ag && g) {
    const qg = O.P.parede(g), hg = dims(CAT[g.o])[1], y = hg + 0.05 + 0.23;
    if (y + 0.23 < H - 0.02) {
      const m = O.contra(O.base(ag), qg, qg === "fun" || qg === "tras" ? g.x : g.z, y);
      if (O.ok(m)) O.poe(m);
    }
  }
  if (fg) {
    const [w] = dims(CAT[fg.o], fg.pose);
    O.fogo = { x: fg.x, z: fg.z, r: w / 2 + 0.06 };
  }
  for (const p of pc) {
    const c = CAT[p[0]];
    if (!c) continue;
    const t = classe(p[0], c);
    let m = null;
    if (c.apoio === "mesa") {
      const s = O.P.furos.find((f) => f.tipo === "janela");
      m = /^ervas/.test(p[0]) && s ? O.sobre(p, null, { x: s.parede === "dir" ? proj.W : s.parede === "esq" ? 0 : (s.a + s.b) / 2, z: s.parede === "tras" ? proj.D : s.parede === "fun" ? 0 : (s.a + s.b) / 2 }) : O.sobre(p, cb.id);
    } else if (t === "tapete") {
      const s = Math.sin(cb.r), k = Math.cos(cb.r), x = bc.cubaX || 0, z = dB / 2 + 0.36, n = O.base(p);
      m = { ...n, y: 0, r: cb.r + E, x: cb.x + x * k + z * s, z: cb.z - x * s + z * k };
      if (!O.ok(m)) m = null;
    } else if (c.apoio === "parede") {
      const s = Math.sin(cb.r), k = Math.cos(cb.r);
      m = O.perto(p, cb.x, cb.z, { y: c.y0, quais: t === "prateleira" ? QS : [q, ...QS.filter((z) => z !== q && z !== OP[q])], max: 3 });
      void s;
      void k;
    } else m = O.perto(p, cb.x, cb.z, { passo: 0.12 });
    if (m) O.poe(m);
    else O.solto(p);
  }
  return O.dica.ampla ? copa(O, cb) : O;
}
function copa(O, cb) {
  const { proj, CAT } = O, { W, D } = proj, A0 = W * D, cor = cb.c || "#eceae5", claro = (c) => {
    const n = parseInt(c.slice(1), 16);
    return (n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11 > 150;
  }, mad = claro(cor) && cor !== "#c8a77c" ? "#c8a77c" : "#70503a", tec = { "#8b9883": "#cfc3ad", "#35483d": "#a3694c", "#2f4a57": "#cfc3ad", "#46494d": "#cfc3ad", "#1c1d1f": "#8d8c89", "#a9694b": "#cfc3ad", "#c8a77c": "#5c6b58", "#70503a": "#cfc3ad" }[cor] || "#8d8c89";
  const [bw, , bd] = dims(CAT[cb.o], cb.pose), loc = (a, x, z) => {
    const s = Math.sin(a.r || 0), k = Math.cos(a.r || 0);
    return [a.x + x * k + z * s, a.z - x * s + z * k];
  }, assenta = (n, ex = []) => {
    if (!O.ok(n)) return null;
    const A = O.copia();
    A.poe(n);
    for (const q of ex) if (O.ok(q)) A.poe(q);
    return { A, pa: A.passa() };
  };
  let ilha = null;
  if (CAT.pen_ilha && A0 >= 15) {
    let b2 = null;
    for (const w of [2.4, 2.1, 1.8, 1.5]) for (const g of [1.05, 0.98, 1.15, 1.25]) for (let u = -bw / 2 + w / 2; u <= bw / 2 - w / 2 + 0.01; u += 0.15) {
      const [x, z] = loc(cb, u, bd / 2 + g + 0.44), n = { ...O.base([`pen_ilha@${f2(w)}`, cor, cb.pose]), x, z, y: 0, r: cb.r };
      if (n.pose && !CAT.pen_ilha.poses[n.pose]) delete n.pose;
      const t = assenta(n);
      if (!t || t.pa < 0.99) continue;
      const v = w * 1.2 - Math.abs(u) * 0.35 - Math.abs(g - 1.05);
      if (!b2 || v > b2.v) b2 = { v, n, w };
    }
    if (b2) {
      O.poe(b2.n);
      ilha = O.e.itens.at(-1);
      const nb = Math.floor((b2.w - 0.1) / 0.56), co = O.copia();
      for (let i = 0; i < nb; i++) {
        const [x, z] = loc(ilha, (i - (nb - 1) / 2) * (b2.w / nb), 0.44 + 0.225), q = { ...O.base(["banq_alta", tec]), x, z, y: 0, r: ilha.r + PI2 };
        if (!O.ok(q)) continue;
        const A = O.copia();
        A.poe(q);
        if (A.passa() > 0.9) O = A;
      }
      void co;
      for (let i = 0; i < (b2.w > 2 ? 3 : 2); i++) {
        const nP = b2.w > 2 ? 3 : 2, [x, z] = loc(ilha, (i - (nP - 1) / 2) * (b2.w / nP) * 0.8, 0), q = { ...O.base(["pend_globo"]), x, z, y: O.P.tetoEm(z) };
        if (CAT.pend_globo && O.ok(q)) O.poe(q);
      }
      const f = O.sobre(["com_frutas"], ilha.id) || O.sobre(["fruteira"], ilha.id);
      if (f && !O.e.itens.some((i) => /^fruteira|^com_frutas/.test(i.o))) O.poe(f);
    }
  }
  let b = null;
  const cads = (o, x, z, r) => {
    const L = o === "mesa_redonda" ? [0, 1, 2, 3].map((i) => [Math.sin(i * E + E / 2) * 0.7, Math.cos(i * E + E / 2) * 0.7, i * E + E / 2 + PI2]) : [[-0.4, 0.6, PI2], [0.4, 0.6, PI2], [-0.4, -0.6, 0], [0.4, -0.6, 0], ...A0 > 21 ? [[-0.92, 0, E], [0.92, 0, -E]] : []];
    return L.map(([a, c, g]) => {
      const [X, Z] = loc({ x, z, r }, a, c);
      return { ...O.base(["cad_jantar", tec]), x: X, z: Z, y: 0, r: r + g };
    });
  };
  if (CAT.mesa_jantar) for (const o of ["mesa_jantar", "mesa_redonda"]) for (const r of o === "mesa_redonda" ? [0] : [0, E]) for (let x = 0.9; x <= W - 0.9; x += 0.2) for (let z = 0.9; z <= D - 0.9; z += 0.2) {
    const n = { ...O.base([o, mad]), x, z, y: 0, r };
    if (!O.ok(n)) continue;
    const C = O.copia();
    C.poe(n);
    let k = 0;
    const T = cads(o, x, z, r);
    for (const q of T) {
      q.id = C.id("cad_jantar");
      if (C.ok(q)) {
        C.poe(q);
        k++;
      }
    }
    if (k < 4) continue;
    const jan = proj.furos.find((f) => f.tipo === "janela"), px = jan ? { fun: [(jan.a + jan.b) / 2, 0], tras: [(jan.a + jan.b) / 2, D], esq: [0, (jan.a + jan.b) / 2], dir: [W, (jan.a + jan.b) / 2] }[jan.parede] : [W / 2, D / 2], [dx, dz] = [x - cb.x, z - cb.z], v = k * 0.5 + Math.min(Math.hypot(dx, dz), 3) * 0.35 - Math.hypot(x - px[0], z - px[1]) * 0.12 + (o === "mesa_jantar" ? 0.3 : 0);
    if (b && v <= b.v) continue;
    if (C.passa() < 0.95) continue;
    b = { v, C, n };
  }
  if (b) {
    O = b.C;
    const ms = O.e.itens.find((i) => /^mesa_(jantar|redonda)/.test(i.o)), q = { ...O.base(["pend_tecido"]), x: ms.x, z: ms.z, y: O.P.tetoEm(ms.z) };
    if (CAT.pend_tecido && O.ok(q)) O.poe(q);
    for (const p of [["planta_mesa"], ["vela"]]) if (CAT[p[0]]) {
      const m = O.sobre(p, ms.id);
      if (m) O.poe(m);
    }
  }
  if (CAT.planta_costela || CAT.planta_espada) {
    const pl = CAT.planta_costela ? "planta_costela" : "planta_espada";
    O.solto([pl]);
  }
  return O;
}
function banheiro(O, pecas) {
  const { proj, CAT } = O, { W, D } = proj, H = proj.H, pc = [...pecas], tira = (f) => {
    const i = pc.findIndex(f);
    return i < 0 ? null : pc.splice(i, 1)[0];
  };
  const bx = tira((p) => /^box_/.test(p[0])), du = tira((p) => /^duc_/.test(p[0])), gb = tira((p) => /^(gab_|lav_)/.test(p[0])), bc = tira((p) => /^bacia/.test(p[0])), es = tira((p) => /^(esp_|arm_esp)/.test(p[0]));
  let M = null;
  const B = [];
  if (bx) {
    const T = [[Math.min(1.4, W * 0.5), Math.min(1.1, D * 0.6)], [1.2, 0.9], [1, 0.9], [0.9, 0.9], [0.9, 0.8], [0.8, 0.8], [0.75, 0.7]].filter(([a, b]) => a <= W - 0.02 && b <= D - 0.02);
    for (const [X, Z] of T) for (const r of [0, E, PI2, -E]) for (const [x, z] of X === Z ? [[X, Z]] : [[X, Z], [Z, X]]) {
      const v2 = Math.abs(Math.sin(r)) > 0.5, lx = v2 ? z : x, lz = v2 ? x : z, cx2 = r === 0 || r === E ? lx / 2 + 4e-3 : W - lx / 2 - 4e-3, cz = r === 0 || r === -E ? lz / 2 + 4e-3 : D - lz / 2 - 4e-3;
      if (lx > W - 0.03 || lz > D - 0.03) continue;
      const n = O.base(troca(bx, `${k0(bx)}@${f2(x)}x${f2(z)}`)), c = { ...n, x: cx2, z: cz, y: 0, r };
      if (!O.ok(c)) continue;
      const jan = proj.furos.some((f) => f.tipo === "janela" && (f.parede === "fun" && cz < D / 2 || f.parede === "tras" && cz > D / 2 || f.parede === "esq" && cx2 < W / 2 || f.parede === "dir" && cx2 > W / 2));
      const ag = O.dica.agua?.chuveiro;
      let v22 = Math.min(x * z, 0.27 * W * D, 1.45) * 2.2 + (jan ? 0.25 : 0);
      const pt = proj.furos.find((f) => f.tipo !== "janela");
      if (pt) {
        const p = { fun: [(pt.a + pt.b) / 2, 0], tras: [(pt.a + pt.b) / 2, D], esq: [0, (pt.a + pt.b) / 2], dir: [W, (pt.a + pt.b) / 2] }[pt.parede];
        v22 += Math.hypot(cx2 - p[0], cz - p[1]) * 0.45;
      }
      if (ag) {
        const p = { fun: [ag.u, 0], tras: [ag.u, D], esq: [0, ag.u], dir: [W, ag.u] }[ag.parede];
        v22 -= Math.hypot(cx2 - p[0], cz - p[1]) * 1.6;
      }
      B.push({ c, v: v22 });
    }
  }
  B.sort((a, b) => b.v - a.v);
  const V = [];
  for (const b of B) {
    if (V.length >= 16) break;
    if (V.filter((q) => q.c.o === b.c.o).length >= 3) continue;
    V.push(b);
  }
  if (!V.length) V.push({ c: null, v: -3 });
  const livreEm = (A, p, nota) => {
    const n = A.base(p), w = dims(CAT[n.o], n.pose)[0], R = [];
    for (const q of QS) {
      const L = A.L(q);
      for (let u = w / 2 + 0.01; u <= L - w / 2; u += 0.08) {
        const c = A.contra(n, q, u);
        if (!A.ok(c)) continue;
        const f = A.livre(c);
        if (f < 0.4) continue;
        R.push({ c, v: Math.min(f, 0.75) * 2 + nota(c, q, u, w) });
      }
    }
    return R.sort((a, b) => b.v - a.v);
  };
  const ev = O.dica.agua?.vaso, ep = O.dica.agua?.pia, dist = (a, c) => {
    const p = { fun: [a.u, 0], tras: [a.u, D], esq: [0, a.u], dir: [W, a.u] }[a.parede];
    return Math.hypot(c.x - p[0], c.z - p[1]);
  };
  for (const b of V) {
    const A = O.copia();
    if (b.c) A.poe(b.c);
    const G = gb ? [.../^gab_/.test(gb[0]) && Math.max(W, D) > 2.1 ? [1.2, 1, 0.86].map((w) => troca(gb, `${gb[0]}@${f2(w)}`)) : [], gb, ...["gab_60", "gab_50", "lav_piso"].filter((k) => k !== gb[0] && CAT[k].dim[0] < CAT[gb[0]].dim[0]).map((k) => k === "lav_piso" ? [k] : troca(gb, k))] : [];
    for (const [ig, gp] of G.entries()) {
      const R = livreEm(A, gp, (c, q, u, w) => {
        const L = A.L(q), k = Math.min(u - w / 2, L - u - w / 2);
        return (k < 0.05 ? 0.25 : k < 0.2 ? -0.1 : 0) - (proj.furos.some((f) => f.parede === q && f.tipo === "janela" && f.a < u + w / 2 && f.b > u - w / 2) ? 0.8 : 0) - (ep ? dist(ep, c) * 0.9 : 0);
      }).slice(0, 5);
      let achou = false;
      for (const g2 of R) {
        const C = A.copia();
        C.poe(g2.c);
        const S = bc ? livreEm(C, bc, (c, q, u, w) => {
          const L = C.L(q), k = Math.min(u - w / 2, L - u - w / 2);
          return -(k < 0.15 ? 0.4 : 0) - (ev ? dist(ev, c) * 1.6 : 0);
        })[0] : null;
        if (bc && !S) continue;
        if (S) C.poe(S.c);
        const pa = C.passa(), v2 = b.v + g2.v + (S?.v || 0) - ig * 0.35 - (pa < 0.9 ? (1 - pa) * 4 : 0);
        achou = true;
        if (!M || v2 > M.v) M = { v: v2, O: C };
      }
      if (achou) break;
    }
  }
  if (!M) {
    for (const p of [bx, bc, gb, du, es, ...pc]) if (p) O.solto(p);
    return O;
  }
  O = M.O;
  const cx = O.acha("box"), g = O.acha("lavatorio"), v = O.acha("bacia");
  const loc = (a, x, z) => {
    const s = Math.sin(a.r), k = Math.cos(a.r);
    return [a.x + x * k + z * s, a.z - x * s + z * k];
  }, par = (a, r) => {
    const t = Math.atan2(Math.sin(a.r + r), Math.cos(a.r + r));
    return QS.find((q) => Math.cos(GIRO[q] - t) > 0.9);
  };
  if (du) {
    let m = null;
    if (cx) {
      const [w, , d] = dims(CAT[cx.o]);
      for (const [x, z, r] of [[-w / 2, 0, E], [0, -d / 2, 0]]) {
        const q = par(cx, r), [px, pz] = loc(cx, x, z), n = O.contra(O.base(du), q, q === "fun" || q === "tras" ? px : pz, Math.min(2.05, H - 0.12));
        if (O.ok(n)) {
          m = n;
          break;
        }
      }
    }
    if (m) O.poe(m);
    else O.solto(du);
  }
  const nich = tira((p) => p[0] === "nicho_box");
  if (nich && cx) {
    const d = dims(CAT[cx.o])[2], q = par(cx, 0), [px, pz] = loc(cx, 0, -d / 2);
    let ok = false;
    for (const y of [1.3, 1.2, 1.05]) {
      const n = O.contra(O.base(nich), q, q === "fun" || q === "tras" ? px : pz, y);
      if (O.ok(n)) {
        O.poe(n);
        ok = true;
        break;
      }
    }
    if (!ok) O.fora.push(nich[0]);
  }
  if (es && g) {
    const q = O.P.parede(g), h = dims(CAT[es[0]])[1], top = dims(CAT[g.o], g.pose)[1];
    let ok = false;
    for (const y of [Math.max(1.72, top + 0.12 + h / 2), top + 0.06 + h / 2, H - 0.06 - h / 2]) {
      if (y + h / 2 > H - 0.02) continue;
      const n = O.contra(O.base(es), q, q === "fun" || q === "tras" ? g.x : g.z, y);
      if (O.ok(n)) {
        O.poe(n);
        ok = true;
        break;
      }
    }
    if (!ok) O.solto(es);
  }
  for (const p of pc) {
    const c = CAT[p[0]];
    if (!c) continue;
    const t = classe(p[0], c);
    let m = null;
    if (p[0] === "pap_nova" && v) m = O.perto(p, ...loc(v, 0.45, 0.1), { y: 0.7, max: 1 });
    else if (p[0] === "duchinha" && v) m = O.perto(p, ...loc(v, -0.3, -0.3), { y: 0.62, max: 1 });
    else if ((p[0] === "arm_alto" || t === "lixeira" || p[0] === "prat_vaso") && v) m = p[0] === "prat_vaso" ? O.perto(p, v.x, v.z, { y: 1.35, max: 1 }) : O.perto(p, ...loc(v, 0.33, -0.2), { max: 1.6, passo: 0.03 });
    else if (t === "tapete") {
      const a = cx || g;
      if (a) {
        const n = O.base(p), [, , d] = dims(CAT[a.o]);
        for (const [x, z, r] of [[0, d / 2 + 0.26, 0], [dims(CAT[a.o])[0] / 2 + 0.26, 0, E]]) {
          const [px, pz] = loc(a, x, z), q = { ...n, y: 0, x: px, z: pz, r: a.r + r };
          if (O.ok(q) && !O.P.itens.some((i) => i.id !== n.id && Math.hypot(i.x - px, i.z - pz) < 0.3)) {
            m = q;
            break;
          }
        }
      }
    } else if (p[0] === "kit_pia" && g) m = O.sobre(p, g.id);
    else if (t === "arandela" && g) {
      const w = dims(CAT[g.o])[0];
      for (const l of [1, -1]) {
        const n = O.perto(p, ...loc(g, l * (w / 2 + 0.08), -0.2), { y: 1.75, max: 0.4, quais: [O.P.parede(g)], passo: 0.02 });
        if (n) O.poe(n);
      }
      if (O.e.itens.some((i) => i.o === p[0])) continue;
    }
    if (m) O.poe(m);
    else if (p[0] !== "kit_pia") O.solto(p);
  }
  return O;
}
var SOFAS = /^(sofa|cama_|polt_concha)/;
var TVS = ["tv43", "tv50", "tv55", "tv65", "tv75", "tv85", "tv98"];
function sala(O, pecas) {
  const { proj, CAT } = O, { W, D, H } = proj, pc = [...pecas], tira = (f) => {
    const i = pc.findIndex(f);
    return i < 0 ? null : pc.splice(i, 1)[0];
  };
  let tv = tira((p) => /^tv\d+$/.test(p[0])), sf = tira((p) => SOFAS.test(p[0])), mg = tira((p) => p[0] === "mesa_gamer" || /^mesa_(branca|nogueira|oak)$/.test(p[0]));
  const pt = (f) => ({ fun: [(f.a + f.b) / 2, 0], tras: [(f.a + f.b) / 2, D], esq: [0, (f.a + f.b) / 2], dir: [W, (f.a + f.b) / 2] })[f.parede], portas = proj.furos.filter((f) => f.tipo !== "janela"), lat3 = (q) => q === "fun" || q === "tras", PN = proj.painel;
  const mesa = (A) => {
    if (!mg) return 0;
    const n = A.base(mg), w = dims(CAT[n.o])[0];
    let m = null;
    for (const q of QS) for (const [a, b] of A.faixas(q, 0, 1.4)) {
      if (b - a < w) continue;
      for (let u = a + w / 2; u <= b - w / 2 + 1e-3; u += 0.12) {
        const c = A.contra(n, q, u);
        if (!A.ok(c)) continue;
        const f = A.livre(c);
        if (f < 0.7) continue;
        const k = Math.min(u - w / 2, A.L(q) - u - w / 2), v = Math.min(f, 1.2) + (k < 0.12 ? 0.4 : 0) + (k > 0.12 && k < 0.5 ? -0.2 : 0);
        if (!m || v > m.v) m = { ...c, v };
      }
    }
    if (!m) return -3;
    A.poe(m);
    return m.v * 0.6;
  };
  let best = null;
  if (sf || tv) {
    for (const q of QS) {
      const L = O.L(q), F = PN && q === "fun" && O.e.painel?.o && O.e.painel.o !== "sem" ? [[PN.x - PN.w / 2, PN.x + PN.w / 2]] : O.faixas(q, 0.9, 2), op = OP[q], prof = lat3(q) ? D : W, jan = proj.furos.some((f) => f.parede === q && f.tipo === "janela"), janO = proj.furos.some((f) => f.parede === op && f.ext);
      if (!F.length) continue;
      for (const [a, b] of F) for (const u of /* @__PURE__ */ new Set([(a + b) / 2, L / 2, a + (b - a) * 0.3, a + (b - a) * 0.7, ...PN && q === "fun" ? [PN.x, PN.x + 0.12, PN.x - 0.12, PN.x - 0.24] : []])) {
        if (u == null || u < a + 0.3 || u > b - 0.3) continue;
        const larg = 2 * Math.min(u - a, b - u);
        const pos = [];
        if (sf) {
          const s0 = O.base(sf), [sw2, , sd2] = dims(CAT[s0.o], s0.pose), uu = lim(u, sw2 / 2 + 0.01, L - sw2 / 2 - 0.01);
          const ds = [prof - sd2 / 2 - 0.02];
          if (op === "tras" && proj.cortina) for (const g of [0.1, 0.17, 0.24, 0.32]) ds.push(prof - sd2 / 2 - g);
          const nE = ds.length;
          for (const d of [2.4, 2.8, 3.2, 3.7]) if (d + sd2 / 2 < prof - 0.75) ds.push(d + sd2 / 2 * 0);
          for (const d of ds) pos.push({ ...s0, y: 0, r: GIRO[op], ...lat3(q) ? { x: uu, z: q === "fun" ? d : D - d } : { x: q === "esq" ? d : W - d, z: uu }, d, enc: ds.indexOf(d) < nE });
        } else pos.push(null);
        for (const s2 of pos) {
          if (s2 && !O.ok(s2)) continue;
          const A = O.copia();
          let v = 0;
          const dist = s2 ? s2.d - 0.1 : prof * 0.7;
          let tn = null;
          if (tv) {
            const ideal = dist / 1.25 / 0.0254 / 1.05 / 2;
            let i = TVS.findIndex((k) => +k.slice(2) >= Math.min(ideal, 85));
            if (i < 0) i = 5;
            i = lim(i, Math.max(0, TVS.indexOf(tv[0]) - 1), TVS.indexOf(tv[0]) + 1);
            while (i > 0 && dims(CAT[TVS[i]])[0] > larg - 0.04) i--;
            const n = A.base(troca(tv, TVS[i]));
            let c = null;
            for (const y of [1.25, 1.45, 1.6]) {
              const z = A.contra(n, q, u, y);
              if (A.ok(z)) {
                c = z;
                break;
              }
            }
            if (!c) continue;
            A.poe(c);
            tn = c;
            v += dims(CAT[n.o])[0] * 0.8;
          }
          if (s2) {
            const { d, enc, ...n } = s2;
            A.poe(n);
            const f = Math.hypot(...[0, 1].map((i) => 0));
            void f;
            v += (dist < 1.7 ? -(1.7 - dist) * 3 : dist > 4.2 ? -(dist - 4.2) * 1.2 : 0) + (enc ? 0.7 : Math.min(W, D) > 4.3 ? 0.75 : -0.5) - Math.abs((lat3(q) ? n.x : n.z) - u) * 1.2;
            const at2 = portas.some((f3) => f3.parede === op);
            if (enc && at2) v -= 0.3;
          }
          v += (jan ? -1.6 : 0) + (janO ? -0.15 : 0.1) + (PN && q === "fun" ? 3 - Math.abs(u - PN.x) * 5 : 0) - Math.abs(u - L / 2) * 0.12 - (portas.some((f) => f.parede === q) ? 0.25 : 0);
          v += mesa(A);
          const pa = A.passa();
          if (pa < 0.95) v -= (1 - pa) * 5;
          if (!best || v > best.v) best = { v, A, q, u, tn: !!tn };
        }
      }
    }
  }
  if (best) O = best.A;
  else {
    if (mg) mesa(O);
    if (tv) O.solto(tv);
    if (sf) O.solto(sf);
  }
  const qt = best?.q || "fun", u0 = best?.u ?? O.L(qt) / 2, s = O.e.itens.find((i) => SOFAS.test(i.o)), t = O.acha("tv"), m0 = O.acha("mesa"), loc = (a, x, z) => {
    const k = Math.cos(a.r || 0), n = Math.sin(a.r || 0);
    return [a.x + x * k + z * n, a.z - x * n + z * k];
  };
  const [sw, , sd] = s ? dims(CAT[s.o], s.pose) : [1.8, 0.8, 0.9];
  if (t && best) {
    const tw = dims(CAT[t.o])[0] / 2 + 0.38, pf = lat3(qt) ? D : W, dd = Math.min(pf - 0.9, s ? { fun: s.z, tras: D - s.z, esq: s.x, dir: W - s.x }[qt] : pf * 0.7), R = { fun: [u0 - tw, u0 + tw, 0, dd], tras: [u0 - tw, u0 + tw, D - dd, D], esq: [0, dd, u0 - tw, u0 + tw], dir: [W - dd, W, u0 - tw, u0 + tw] }[qt];
    O.visao = { x0: R[0], x1: R[1], z0: R[2], z1: R[3] };
  }
  const apoia = pc.some((p) => /^(soundbar|ps5|robo|subwoofer)/.test(p[0]));
  if (t && !PN && !pc.some((p) => /^rack|armario_baixo/.test(p[0])) && (apoia || O.L(qt) > 3)) {
    const est = O.e.estilo || "", R = /loft|japandi|verde|flex|hotel/.test(est) ? ["rack_oak", "rack_nog", "rack_flutuante"] : /claro|tech/.test(est) ? ["rack_branco", "rack_flutuante", "rack_oak"] : ["rack_preto", "rack_nog", "rack_flutuante"];
    for (const r of R) {
      if (!CAT[r]) continue;
      const n = O.contra(O.base([r]), qt, u0, CAT[r].y0 ?? 0.42);
      if (O.ok(n)) {
        O.poe(n);
        break;
      }
    }
  }
  const rk = O.e.itens.find((i) => /^rack|armario_baixo/.test(i.o)), faz = [];
  const ord = (p) => /^rack|armario_baixo|estante/.test(p[0]) ? 0 : /^(monitor|pc_gamer)/.test(p[0]) ? 1 : /^(teclado|mouse|gamer_|esc_)/.test(p[0]) ? 2 : /^(centro|lat_|mesa_c)/.test(p[0]) ? 3 : /^(split|soundbar|ps5)/.test(p[0]) ? 4 : /^tap/.test(p[0]) ? 9 : 6;
  pc.sort((a, b) => ord(a) - ord(b));
  void faz;
  for (const p of pc) {
    const c = CAT[p[0]];
    if (!c) continue;
    const k = classe(p[0], c);
    let m = null;
    if (/^tap/.test(p[0])) {
      const n = O.base(p), a = s || m0, [w, , d] = dims(c);
      if (a) {
        const [x, z] = s ? loc(s, 0, sd / 2 + d / 2 - 0.45) : loc(m0, 0, 0.6), r = a.r, v = Math.abs(Math.sin(r)) > 0.5, ex = (v ? d : w) / 2, ez = (v ? w : d) / 2;
        m = { ...n, y: 0, r, x: lim(x, Math.min(ex, W / 2), Math.max(W - ex, W / 2)), z: lim(z, Math.min(ez, D / 2), Math.max(D - ez, D / 2)) };
        if (!O.ok(m)) m = null;
      }
    } else if (/^centro/.test(p[0]) && s) {
      const [w, , d] = dims(c);
      for (const g of [0.42, 0.36, 0.5, 0.3]) {
        const [x, z] = loc(s, 0, sd / 2 + g + Math.min(w, d) / 2), n = { ...O.base(p), x, z, y: 0, r: s.r + (d > w ? E : 0) };
        if (O.ok(n)) {
          const A = O.copia();
          A.poe(n);
          if (A.passa() >= Math.min(0.95, O.passa() - 0.02)) {
            m = n;
            break;
          }
        }
      }
      if (!m) {
        O.fora.push(p[0]);
        continue;
      }
    } else if (/^(lat_|mesa_c|piso_)/.test(p[0]) && (s || m0)) {
      const a = s || m0, [aw, , ad] = dims(CAT[a.o], a.pose), [w, , d] = dims(c);
      let b = null;
      for (const l of [1, -1]) for (const f of [0, 0.12, -0.1, 0.25]) {
        const [x, z] = loc(a, l * (aw / 2 + w / 2 + 0.03), -ad / 2 + d / 2 + 0.03 + f), n = { ...O.base(p), x, z, y: 0, r: a.r };
        if (!O.ok(n)) continue;
        const e = Math.min(x, z, W - x, D - z);
        if (!b || e > b.e + 0.1) {
          b = { n, e };
        }
      }
      m = b?.n || null;
    } else if (/^monitor/.test(p[0]) && m0) m = O.sobre(p, m0.id);
    else if (/^(teclado|mouse|luz_monitor|mousepad)/.test(p[0]) && m0) {
      const [x, z] = loc(m0, 0, 0.18);
      m = O.sobre(p, m0.id, { x, z });
    } else if (/^(soundbar|ps5)/.test(p[0]) && rk) {
      m = O.sobre(p, rk.id);
    } else if (/^aran/.test(p[0]) && t) {
      m = O.perto(p, s ? s.x : W / 2, s ? s.z : D / 2, { quais: QS.filter((q) => q !== qt) });
    } else if (k === "quadro" || k === "espelho") {
      const q = s ? O.P.parede(s) : OP[qt], u = s ? lat3(q) ? s.x : s.z : O.L(q) / 2, h = dims(c)[1], y = h > 1.5 ? h / 2 + 0.1 : Math.min(1.62, H - 0.1 - h / 2), n = O.contra(O.base(p), q, u, Math.max(y, h < 1.4 ? 1.05 + h / 2 : 0));
      if (s && { fun: s.z, tras: D - s.z, esq: s.x, dir: W - s.x }[q] < sd / 2 + 0.2 && O.ok(n)) m = n;
    } else if (k === "planta" && dims(c)[1] > 0.8) {
      const [w, , d] = dims(c);
      let b = null;
      for (const x of [w / 2 + 0.05, W - w / 2 - 0.05]) for (const z of [d / 2 + 0.05, D - d / 2 - 0.05]) {
        const n = { ...O.base(p), x, z, y: 0 };
        if (!O.ok(n)) continue;
        const jj = proj.furos.filter((f) => f.tipo === "janela").map((f) => Math.hypot(x - pt(f)[0], z - pt(f)[1])), v = -(jj.length ? Math.min(...jj) : 0);
        const A = O.copia();
        A.poe(n);
        if (A.passa() < 0.9) continue;
        if (!b || v > b.v) b = { n, v };
      }
      m = b?.n;
    } else if (/^(subwoofer|pc_gamer)/.test(p[0]) && (t || m0)) {
      const a = /^pc/.test(p[0]) && m0 || t || m0;
      m = O.perto(p, a.x, a.z, { max: 2 });
    } else if (k === "poltrona" || /^(polt|bean|puff)/.test(p[0])) {
      let b = null;
      const [cx, cz] = s ? loc(s, 0, sd / 2 + 0.9) : [W / 2, D / 2];
      for (let i = 0; i < 16; i++) for (const rr of [1.2, 1.6]) {
        const a = i / 16 * 2 * PI2, x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr, n = { ...O.base(p), x, z, y: 0, r: Math.atan2(cx - x, cz - z) };
        if (!O.ok(n)) continue;
        const A = O.copia();
        A.poe(n);
        const pa = A.passa();
        if (pa < 0.9) continue;
        const v = t ? -Math.abs(Math.hypot(x - t.x, z - t.z) - 2) * 0.3 + Math.min(x, W - x, z, D - z) * -0.2 : 0;
        if (!b || v > b.v) b = { n, v };
      }
      m = b?.n;
    }
    if (m) O.poe(m);
    else if (c.apoio === "mesa" && !/planta/.test(k)) {
      const L = [rk, O.e.itens.find((i) => /^lat_/.test(i.o)), O.e.itens.find((i) => /^centro/.test(i.o)), m0].filter(Boolean), o = /^(abajur|assist|umid|relogio)/.test(p[0]) ? [L.find((i) => /^lat_/.test(i.o)), rk, ...L] : L;
      let ok = false;
      for (const a of o) {
        if (!a) continue;
        const n = O.sobre(p, a.id);
        if (n) {
          O.poe(n);
          ok = true;
          break;
        }
      }
      if (!ok) O.solto(p);
    } else O.solto(p);
  }
  return O;
}
function corredor(O, pecas) {
  const { proj, CAT } = O, { W, D, H } = proj, lon = W >= D, Q = lon ? ["fun", "tras"] : ["esq", "dir"], L = lon ? W : D, livreDe = (q2) => L - proj.furos.filter((f) => f.parede === q2).reduce((s, f) => s + f.b - f.a, 0), q = Q.sort((a, b) => livreDe(b) - livreDe(a))[0];
  const cl = (p) => CAT[p[0]] ? classe(p[0], CAT[p[0]]) : null, ps = pecas.filter((p) => CAT[p[0]]), chao = ps.filter((p) => /^(rack|puff|estante|mesa|armario)/.test(p[0])), tap = ps.filter((p) => /^(tap|passadeira)/.test(p[0])), arte = ps.filter((p) => /quadro|espelho/.test(cl(p)) || /^(arte_|q_|esp_|musgo|relogio)/.test(p[0])), aran = ps.filter((p) => /^aran/.test(p[0])), pl = ps.filter((p) => /^planta/.test(p[0])), resto = ps.filter((p) => ![chao, tap, arte, aran, pl].some((g) => g.includes(p)));
  const us = [];
  let cm = null;
  for (const p of chao) {
    const n = O.base(p), c = CAT[n.o];
    for (const d of [0, 0.4, -0.4, 0.9, -0.9, 1.4, -1.4]) {
      const k = O.contra(n, q, L * 0.5 + d, c.apoio === "parede" ? c.y0 ?? 0.42 : void 0);
      if (O.ok(k)) {
        const A = O.copia();
        A.poe(k);
        if (A.passa() < 0.72) continue;
        O.poe(k);
        us.push([lon ? k.x : k.z, dims(c)[0] / 2]);
        cm = k;
        break;
      }
    }
  }
  const passo = 1.35, nq = arte.length ? Math.max(arte.length, Math.min(6, Math.floor((L - 0.8) / passo))) : 0;
  for (let i = 0; i < nq; i++) {
    const p = arte[i % arte.length];
    if (i >= arte.length && /^(musgo|relogio|esp_corpo|esp_alto|esp_pilula)/.test(p[0])) continue;
    const n = O.base(p), [, h] = dims(CAT[n.o]), u = L / 2 + (i - (nq - 1) / 2) * Math.min(passo, (L - 0.8) / nq), y = h > 1.5 ? h / 2 + 0.12 : Math.min(1.58, H - 0.35 - h / 2);
    for (const d of [0, 0.15, -0.15, 0.3, -0.3]) {
      const k = O.contra({ ...n, id: n.id + (i >= arte.length ? "_" + i : "") }, q, u + d, y);
      if (O.ok(k)) {
        O.poe(k);
        break;
      }
    }
  }
  if (aran.length) {
    const na = Math.max(2, Math.min(5, nq ? nq - 1 : Math.floor(L / 1.6)));
    for (let i = 0; i < na; i++) {
      const n = O.base(aran[i % aran.length]), u = L / 2 + (i - (na - 1) / 2) * Math.min(passo, (L - 0.8) / Math.max(1, nq));
      for (const d of [0, 0.1, -0.1, 0.2, -0.2]) {
        const k = O.contra({ ...n, id: n.id + "_" + i }, q, u + d, 1.72);
        if (O.ok(k)) {
          O.poe(k);
          break;
        }
      }
    }
  }
  for (const p of tap) {
    const n = O.base(p), [w, , d] = dims(CAT[n.o]), lg = Math.max(w, d), la = Math.min(w, d), r = w >= d === lon ? 0 : E, nt = Math.max(1, Math.min(3, Math.floor((L - 1.2) / (lg + 0.5))));
    if (la > (lon ? D : W) - 0.2) continue;
    for (let i = 0; i < nt; i++) {
      const u = L / 2 + (i - (nt - 1) / 2) * (lg + 0.45), k = { ...n, id: n.id + (i ? "_" + i : ""), r, y: 0, x: lon ? u : W / 2, z: lon ? D / 2 : u };
      if (O.ok(k)) O.poe(k);
    }
  }
  for (const p of pl) {
    const n = O.base(p), c = CAT[n.o], [w, h, d] = dims(c);
    if (h < 0.6 && cm) {
      const s = O.sobre(p, cm.id);
      if (s) {
        O.poe(s);
        continue;
      }
    }
    let m = null;
    for (const u of [L - Math.max(w, d) / 2 - 0.06, Math.max(w, d) / 2 + 0.06]) for (const v of [0.03, (lon ? D : W) - Math.min(w, d) - 0.03]) {
      const k = { ...n, y: 0, x: lon ? u : v + w / 2, z: lon ? v + d / 2 : u };
      if (!O.ok(k)) continue;
      const A = O.copia();
      A.poe(k);
      if (A.passa() < 0.62) continue;
      m = k;
      break;
    }
    if (m) O.poe(m);
    else O.solto(p);
  }
  for (const p of resto) {
    const s = cm && CAT[p[0]].apoio === "mesa" && O.sobre(p, cm.id);
    if (s) O.poe(s);
    else O.solto(p);
  }
  return O;
}
function lavanderia(O, pecas) {
  const { proj, CAT } = O, H = proj.H, pc = [...pecas], tira = (f) => {
    const i = pc.findIndex(f);
    return i < 0 ? null : pc.splice(i, 1)[0];
  }, tq = tira((p) => /^tq_/.test(p[0])), mq = tira((p) => /^ls_/.test(p[0])), bc = tira((p) => p[0] === "bc_maq"), ar = tira((p) => /^ar_\d/.test(p[0])), vr = tira((p) => /^vr_/.test(p[0])), ag = O.dica.agua?.tanque || O.dica.agua?.pia;
  let M = null;
  const wt = dims(CAT[tq[0]])[0], wm = mq ? dims(CAT[mq[0]])[0] + 0.1 : 0;
  for (const q2 of QS) for (const [a, b] of O.faixas(q2, 0, 1)) for (const lado of [1, -1]) for (const par of [1, 0]) {
    const L = wt + (par ? wm : 0) + 0.02;
    if (b - a < L) continue;
    for (const u0 of [a + 4e-3, (a + b - L) / 2, b - L - 4e-3]) {
      const ut = lado > 0 ? u0 + wt / 2 : u0 + L - wt / 2, um = lado > 0 ? u0 + wt + 0.02 + wm / 2 : u0 + wm / 2, A = O.copia(), n = A.contra(A.base(tq), q2, ut);
      if (!A.ok(n)) continue;
      A.poe(n);
      let v = Math.min(A.livre(n), 1) * 2;
      if (mq) {
        let m = null;
        if (par) {
          m = A.contra(A.base(mq), q2, um);
          if (!A.ok(m)) continue;
        } else m = A.perto(mq, n.x, n.z, { passo: 0.08, nota: (c) => Math.min(A.livre(c), 1) });
        if (m) {
          A.poe(m);
          v += par ? 1.6 : 0.6;
          v += Math.min(A.livre(m), 0.9);
          if (bc) {
            const p = A.P.parede(m), g = A.contra(A.base(bc), p, p === "fun" || p === "tras" ? m.x : m.z);
            if (A.ok(g)) A.poe(g);
          }
        } else v -= 3;
      }
      const jan = proj.furos.some((f) => f.parede === q2 && f.tipo === "janela" && f.a < ut + 0.4 && f.b > ut - 0.4);
      v += jan ? 0.15 : 0;
      if (ag) {
        const p = { fun: [ag.u, 0], tras: [ag.u, proj.D], esq: [0, ag.u], dir: [proj.W, ag.u] }[ag.parede];
        v -= Math.hypot(n.x - p[0], n.z - p[1]) * 0.9;
      }
      v += A.passa() * 2;
      if (!M || v > M.v) M = { v, A, q: q2, n };
    }
  }
  if (!M) {
    for (const p of [tq, mq, ar, vr, ...pc]) if (p) O.solto(p);
    return O;
  }
  O = M.O || M.A;
  const k = O.acha("maquina") || M.n, q = O.P.parede(k);
  if (ar) {
    const h = dims(CAT[ar[0]])[1];
    let m = null;
    for (const [p, g] of [[q, k], [M.q, M.n]]) for (const d of [0, 0.1, -0.1, 0.25, -0.25, 0.4, -0.4]) for (const y of [1.45 + h / 2, 1.6 + h / 2, H - 0.05 - h / 2]) {
      if (m || y + h / 2 > H - 0.03) continue;
      const u = (p === "fun" || p === "tras" ? g.x : g.z) + d, L = O.L(p), w = dims(CAT[ar[0]])[0], n = O.contra(O.base(ar), p, lim(u, w / 2 + 4e-3, L - w / 2 - 4e-3), y);
      if (O.ok(n)) m = n;
    }
    if (m) O.poe(m);
    else O.solto(ar);
  }
  if (vr) {
    const n = O.base(vr);
    if (CAT[n.o].apoio === "teto") {
      let m = null;
      for (const r of [0, E]) for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) {
        const [w, , d] = dims(CAT[n.o]), X = r ? d / 2 : w / 2, Z = r ? w / 2 : d / 2;
        if (2 * X > proj.W - 0.05 || 2 * Z > proj.D - 0.05) continue;
        const x = X + 0.03 + (proj.W - 2 * X - 0.06) * i / 8, z = Z + 0.03 + (proj.D - 2 * Z - 0.06) * j / 8, c = { ...n, r, x, z, y: O.P.tetoEm(z) };
        if (!O.ok(c)) continue;
        const v = Math.hypot(x - k.x, z - k.z) - Math.abs(x - proj.W / 2) * 0.3;
        if (!m || v > m.v) m = { v, c };
      }
      if (m) O.poe(m.c);
    } else O.solto(vr);
  }
  for (const p of pc) if (CAT[p[0]]) O.solto(p);
  return O;
}
var TIPO = { corredor, quarto, cozinha, banheiro, sala, lavanderia };
function pedaco(proj, z, juntas) {
  const W = z.x1 - z.x0, D = z.z1 - z.z0, F = [], perto = (a, b2) => Math.abs(a - b2) < 0.05;
  for (const f of proj.furos) {
    const c = f.rec || 0, q = f.parede, la = lat2(q), v = q === "fun" ? c : q === "tras" ? proj.D - c : q === "esq" ? c : proj.W - c, m = (f.a + f.b) / 2, [l0, l1] = la ? [z.x0, z.x1] : [z.z0, z.z1];
    if (!perto(v, { fun: z.z0, tras: z.z1, esq: z.x0, dir: z.x1 }[q]) || m < l0 || m > l1) continue;
    const { rec, ...g } = f;
    void rec;
    F.push({ ...g, a: f.a - l0, b: f.b - l0 });
  }
  juntas.forEach((j, i) => {
    const p = perto(j.x1, z.x0) ? "esq" : perto(j.x0, z.x1) ? "dir" : perto(j.z1, z.z0) ? "fun" : perto(j.z0, z.z1) ? "tras" : null;
    if (!p) return;
    const la = lat2(p), l0 = la ? z.x0 : z.z0, L = la ? W : D, a = Math.max(0, (la ? j.x0 : j.z0) - l0), b2 = Math.min(L, (la ? j.x1 : j.z1) - l0);
    if (b2 - a > 0.3) F.push({ id: "junta" + i, nome: "abertura", parede: p, tipo: "vao", a, b: b2, y0: 0, y1: 9, passa: 0.45, junta: 1 });
  });
  if (!F.some((f) => f.entrada)) {
    const v = F.find((f) => f.tipo !== "janela");
    if (v) v.entrada = true;
  }
  const cobre = (q) => ({ fun: z.z0 < 0.03, tras: z.z1 > proj.D - 0.03, esq: z.x0 < 0.03, dir: z.x1 > proj.W - 0.03 })[q], pn = proj.painel && cobre("fun") && proj.painel.x - proj.painel.w / 2 > z.x0 - 0.02 && proj.painel.x + proj.painel.w / 2 < z.x1 + 0.02 ? { ...proj.painel, x: proj.painel.x - z.x0 } : null, cort = proj.cortina && cobre("tras") ? { x0: 0, x1: W, prof: proj.cortina.prof } : null, qd = proj.quadro, temQ = qd && qd.x >= z.x0 - 0.05 && qd.x <= z.x1 + 0.05 && qd.z >= z.z0 - 0.05 && qd.z <= z.z1 + 0.05;
  const b = {};
  for (const k of Object.keys(proj)) if (!/^(inicial|vistas|primeiro)$/.test(k)) b[k] = proj[k];
  return { ...b, W, D, corte: cort ? D - cort.prof : D, blocos: [], furos: F, painel: pn, cortina: cort, quadro: temQ ? { ...qd, x: qd.x - z.x0, z: qd.z - z.z0 } : null, tomadas: (proj.tomadas || []).filter((t) => t.x >= z.x0 - 0.03 && t.x <= z.x1 + 0.03 && t.z >= z.z0 - 0.03 && t.z <= z.z1 + 0.03).map((t) => ({ ...t, x: t.x - z.x0, z: t.z - z.z0 })), zonas: null, juntas: null, cobre };
}
function separa(O, proj, rec, CAT, fora2) {
  const obst = [];
  for (const j of proj.juntas) {
    if (!j.op || j.op === "livre" || !rec.balcao) continue;
    const [o0, c, pose] = rec.balcao[j.op] || rec.balcao, vz = j.x1 - j.x0 < j.z1 - j.z0, L = vz ? j.z1 - j.z0 : j.x1 - j.x0, cx = (j.x0 + j.x1) / 2, cz = (j.z0 + j.z1) / 2, cozi = proj.zonas.find((z) => z.tipo === "cozinha"), k = cozi ? vz ? (cozi.x0 + cozi.x1) / 2 < cx : (cozi.z0 + cozi.z1) / 2 < cz : true, r = vz ? k ? E : -E : k ? 0 : PI2;
    let m = null;
    for (const o of j.op === "meia" ? ["pen_meia", "pen_bar"] : [.../* @__PURE__ */ new Set([o0, "pen_ilha", "pen_bar", "pen_meia"])]) {
      if (m) break;
      for (const w of [2.2, 1.9, 1.6, 1.4, 1.2, 1]) {
        if (m || w > L - 0.6) continue;
        const n = O.base([`${o}@${f2(w)}`, c, pose]);
        if (!n) break;
        n.r = r;
        n.y = 0;
        for (const s of [0, 0.12, 0.24, 0.36, 0.48]) for (let u = w / 2 + 4e-3; u <= L - w / 2; u += 0.09) {
          const p = { ...n, x: vz ? cx + (k ? s : -s) : j.x0 + u, z: vz ? j.z0 + u : cz + (k ? s : -s) };
          if (!O.ok(p)) continue;
          const A = O.copia();
          A.poe(p);
          const pa = Math.min(A.passa(), 1), pt = Math.min(u - w / 2, L - u - w / 2), v = pa * 4 - (pt > 0.03 && pt < 0.6 ? 2 : 0) - s * 2;
          if (pa > 0.93 && (!m || v > m.v)) m = { v, p, w, o };
        }
      }
    }
    if (!m) {
      fora2.push(o0);
      continue;
    }
    O.poe(m.p);
    const d = dims(CAT[m.p.o])[2], nb = Math.min(4, Math.floor(m.w / 0.52)), bq = [m.o === "pen_ilha" ? "banq_alta" : "banq_bar", rec.banqueta?.[1]];
    for (let i = 0; i < nb; i++) {
      const lx = (i - (nb - 1) / 2) * (m.w / nb), lz = d / 2 + 0.13, sn = Math.sin(r), cs = Math.cos(r), q2 = { ...O.base(bq), r: r + PI2, y: 0, x: m.p.x + lx * cs + lz * sn, z: m.p.z - lx * sn + lz * cs };
      if (O.ok(q2)) {
        const A = O.copia();
        A.poe(q2);
        if (A.passa() > 0.9) O.poe(q2);
      }
    }
    const a = d / 2, b = d / 2 + 0.42, q = (x, z) => vz ? [m.p.x + (k ? z : -z), m.p.z + x] : [m.p.x + x, m.p.z + (k ? z : -z)], [x0, z0] = q(-m.w / 2, -a), [x1, z1] = q(m.w / 2, b);
    obst.push({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1), h: 1.1, nome: "balcão" });
  }
  return obst;
}
function junto(a, rec, ini) {
  const { proj, CAT, EX, analisa, arruma } = a, e = projeta({ ...a, base: "sala" }, { ...rec, pecas: [] }, ini).estado, fora2 = [], ord = { cozinha: 0, quarto: 1, sala: 2 };
  e.itens = [];
  const O = new Obra(proj, e, CAT, EX, {}), usados = /* @__PURE__ */ new Set();
  let obst = null;
  for (const z of [...proj.zonas].sort((p, q) => (ord[p.tipo] ?? 3) - (ord[q.tipo] ?? 3))) {
    if (z.tipo !== "cozinha" && !obst) {
      O.e = e;
      O.P = O.planta();
      obst = separa(O, proj, rec, CAT, fora2);
      e.itens = O.e.itens;
      for (const i of e.itens) usados.add(i.id);
    }
    const pc = rec.zonas?.[z.tipo];
    if (!pc) continue;
    const zp = pedaco(proj, z, proj.juntas);
    if (z.tipo !== "cozinha") zp.blocos = (obst || []).map((b) => ({ ...b, x0: b.x0 - z.x0, x1: b.x1 - z.x0, z0: b.z0 - z.z0, z1: b.z1 - z.z0 })).filter((b) => b.x1 > 0.03 && b.z1 > 0.03 && b.x0 < zp.W - 0.03 && b.z0 < zp.D - 0.03);
    const r = projeta({ proj: zp, CAT, EX, base: z.tipo, dica: z.pia ? { agua: z.pia } : {}, analisa, arruma: z.tipo === "sala" ? arruma : null }, { ...rec, zonas: null, pecas: pc }, e), nm = {};
    for (const i of r.estado.itens) {
      let k = i.id, n = 2;
      while (usados.has(k)) k = i.id + "_" + n++;
      usados.add(k);
      nm[i.id] = k;
    }
    for (const i of r.estado.itens) e.itens.push({ ...i, id: nm[i.id], x: i.x + z.x0, z: i.z + z.z0, ...i.sobre && nm[i.sobre] ? { sobre: nm[i.sobre] } : {} });
    fora2.push(...r.fora);
    if (z.tipo === "cozinha" && rec.revest && EX.PAREDES[rec.revest.o]) {
      const b = r.estado.itens.find((i) => /^bal_/.test(i.o));
      if (b) {
        const q = QS.find((q2) => Math.cos(GIRO[q2] - b.r) > 0.9), sala2 = proj.zonas.some((y) => y !== z && { fun: y.z0 < 0.05, tras: y.z1 > proj.D - 0.05, esq: y.x0 < 0.05, dir: y.x1 > proj.W - 0.05 }[q]);
        if (q && zp.cobre(q) && !sala2) e.paredes[q] = { ...rec.revest };
      }
    }
  }
  O.e = e;
  O.P = O.planta();
  for (const i of [...O.e.itens]) {
    if (/^(pen_|banq_)/.test(i.o) || !O.e.itens.includes(i)) continue;
    const P = O.planta(O.e.itens.filter((q) => q.id !== i.id && q.sobre !== i.id)), t = P.testa(i);
    if (!t.ok && t.motivos?.some?.((m) => /^(vao|bloco|giro|item|semapoio|quadro|porta|cortina|fora)/.test(m.cod || ""))) {
      fora2.push(i.o);
      O.e.itens = O.e.itens.filter((q) => q.id !== i.id && q.sobre !== i.id);
    }
  }
  return { estado: O.e, fora: fora2 };
}
function desenhada(O, L) {
  const { CAT } = O, local = (b, x, z) => {
    const s = Math.sin(b.r || 0), k = Math.cos(b.r || 0);
    return [b.x + x * k + z * s, b.z - x * s + z * k];
  }, de = (id) => O.e.itens.find((i) => i.id === id), costas = (n0, q, u, y) => {
    const n = O.contra(n0, q, u, y), v = O.P.envolve(n), rc = O.P.recuo(q, u), { W, D } = O.proj, g = rc - { fun: v.z0, tras: D - v.z1, esq: v.x0, dir: W - v.x1 }[q];
    if (rc > 0 && g > 0) {
      if (q === "fun") n.z += g;
      else if (q === "tras") n.z -= g;
      else if (q === "esq") n.x += g;
      else n.x -= g;
    }
    return n;
  };
  for (const [o0, c, pose, l] of L) {
    let o = o0, n = null, b = null;
    if (l.acima) {
      b = de(l.acima);
      const k = CAT[b?.o]?.cook;
      if (/\+coifa$/.test(o) && k) o += ":" + (k[0] - (l.du || 0)).toFixed(2);
    }
    n = O.base([o, c, pose]);
    if (!n) {
      O.fora.push(o + " (não existe)");
      continue;
    }
    if (l.id) n.id = l.id;
    if (l.cook) {
      b = de(l.cook);
      const k = CAT[b?.o]?.cook;
      if (!k) {
        O.fora.push(o + " (sem ponto de fogo)");
        continue;
      }
      const [x, z] = local(b, k[0], k[1]);
      n = { ...n, x, z, y: CAT[b.o].tampos[0].y + (b.y || 0), r: (b.r || 0) + (k[2] || 0), sobre: b.id };
    } else if (l.acima) {
      const q = O.P.parede(b), u = (q === "fun" || q === "tras" ? b.x : b.z) + (l.du || 0) * (q === "dir" || q === "fun" ? 1 : -1);
      n = costas(n, q, u, l.y);
    } else if (l.q) n = costas(n, l.q, l.u, l.y);
    else if (l.em) {
      b = de(l.em);
      const T = O.P.tampos(n.id).filter((t3) => t3.de === l.em);
      if (!T.length) {
        O.fora.push(o + " (sem apoio)");
        continue;
      }
      const s = Math.sin(b.r || 0), k = Math.cos(b.r || 0), ux = (t3) => (t3.x - b.x) * k - (t3.z - b.z) * s, lx = l.x ?? ux(T[0]), t2 = l.t != null ? T[l.t] : T.reduce((a, t3) => Math.abs(lx - ux(t3)) - t3.w / 2 < Math.abs(lx - ux(a)) - a.w / 2 - 1e-3 ? t3 : a), d = lx - ux(t2), z = l.z || 0;
      n = { ...n, x: t2.x + d * k + z * s, z: t2.z - d * s + z * k, y: t2.y, r: (b.r || 0) + (l.r || 0), sobre: b.id };
    } else n = { ...n, x: l.x, z: l.z, r: l.r || 0, y: l.teto ? O.P.tetoEm(l.z) : l.y || 0 };
    const t = O.P.testa(n, {});
    if (!t.ok) {
      O.fora.push(o + ": " + t.motivos.map((m) => m.txt).join(" ") + " " + t.colide.join(","));
      if (!globalThis.FORCA) continue;
    }
    O.poe(n);
    if (l.on != null) O.e.itens.at(-1).on = l.on;
    else if (/^(aqua_|agua_|fonte_|pc_gamer)/.test(o)) O.e.itens.at(-1).on = true;
  }
  return O;
}
function projeta({ proj, CAT, EX, base = "sala", dica = {}, analisa, arruma }, rec, ini) {
  if (base === "integrada") {
    const r = junto({ proj, CAT, EX, dica, analisa, arruma }, rec, ini);
    r.estado.estilo = rec.id;
    return r;
  }
  const e0 = copia2(ini);
  const T = EX.TETOS || {}, R = (v, at2) => v || at2, G = rec.luz && (Array.isArray(rec.luz) ? rec.luz : rec.luz.g), luz = G ? { ...e0.luz, exp: rec.luz.exp ?? e0.luz.exp, g: G.map((g, i) => Array.isArray(g) ? { on: !!g[0], int: g[1], k: g[2], cor: g[3] || null } : { ...e0.luz.g[i], ...g }) } : e0.luz;
  for (let i = luz.g.length; i < 8; i++) luz.g.push(e0.luz.g[i]);
  const teto = rec.teto && T[rec.teto.o] ? rec.teto : { o: "liso", c: null };
  const e = { ...e0, estilo: rec.id, piso: R(rec.piso, e0.piso), paredes: { ...e0.paredes, ...rec.paredes || {} }, teto: T[teto.o] ? teto : e0.teto, rodape: R(rec.rodape, e0.rodape), painel: proj.painel && rec.painel ? { ...rec.painel, led: null } : e0.painel, cortina: proj.cortina && rec.cortina ? { ...rec.cortina, abre: 0.25 } : e0.cortina, luz, itens: [] };
  if (rec.cortina && rec.cortina.abre != null && proj.cortina) e.cortina.abre = rec.cortina.abre;
  let O = rec.layout ? desenhada(new Obra(proj, e, CAT, EX, dica), rec.layout) : (TIPO[base] || sala)(new Obra(proj, e, CAT, EX, dica), rec.pecas, { analisa });
  if (arruma && base === "sala" && !rec.layout) {
    try {
      const V = O.visao, tapam = (I) => V ? I.filter((i) => {
        const c = CAT[i.o];
        if (c?.apoio !== "chao" || /^(rack|armario|sofa|estante)/.test(i.o)) return false;
        const [w, h, d] = dims(c, i.pose);
        return h > 0.62 && i.x + w / 2 > V.x0 && i.x - w / 2 < V.x1 && i.z + d / 2 > V.z0 && i.z - d / 2 < V.z1;
      }) : [];
      const nota = (e2) => analisa(proj, e2, CAT, EX).bruta - tapam(e2.itens).length * 30;
      let melhor = O.e, a0 = nota(O.e);
      const N = O.e.itens.length, n = arruma(proj, O.e, CAT, EX, { ms: 900 }), opc = [n];
      const T2 = tapam(n.itens);
      if (T2.length) {
        const Q = O.copia();
        Q.visao = V;
        Q.fora = [];
        Q.e = { ...n, itens: n.itens.filter((i) => !T2.includes(i)) };
        Q.P = Q.planta();
        for (const i of T2) Q.solto([i.o, i.c || null, i.pose]);
        opc.push(Q.e);
      }
      for (const x of opc) if (x.itens.length >= N && nota(x) > a0 + 0.5) {
        a0 = nota(x);
        melhor = x;
      }
      O.e = melhor;
    } catch (_) {
    }
  }
  if (!rec.zonas && !rec.layout && /^(cozinha|banheiro|lavanderia)$/.test(base) && rec.paredes?.fun) {
    const F = rec.paredes.fun, B = [rec.paredes.tras, rec.paredes.esq, rec.paredes.dir].find((q) => q && q.o !== F.o);
    if (B) {
      const de = (r) => QS.reduce((a, q) => Math.cos(GIRO[q] - r) > Math.cos(GIRO[a] - r) ? q : a), M = /* @__PURE__ */ new Set(), z = O.zona, { W, D } = proj;
      for (const i of O.e.itens) if (base === "cozinha" ? /^(bal_|coz_|gab_|cook)/.test(i.o) : base === "lavanderia" ? /^tq_/.test(i.o) : /^gab_/.test(i.o)) M.add(de(i.r || 0));
      if (base === "banheiro" && z) {
        if (z.x0 < 0.12) M.add("esq");
        if (z.x1 > W - 0.12) M.add("dir");
        if (z.z0 < 0.12) M.add("fun");
        if (z.z1 > D - 0.12) M.add("tras");
      }
      if (base === "lavanderia") {
        for (const i of O.e.itens) if (/^tq_/.test(i.o)) M.add(i.x < W / 2 ? "esq" : "dir");
      }
      if (M.size) for (const q of QS) O.e.paredes[q] = { ...M.has(q) ? F : B };
    }
  }
  O.e.itens = O.e.itens.map((i) => {
    const q = { ...i };
    for (const k of "xyzr") if (q[k] != null) q[k] = +q[k].toFixed(4);
    return q;
  });
  for (const i of O.e.itens) {
    if (CAT[i.o]?.apoio !== "chao") continue;
    let P = O.planta();
    if (P.testa(i).ok) continue;
    const x0 = i.x, z0 = i.z;
    let ok = false;
    for (const d of [4e-3, 0.01, 0.02, 0.03]) {
      for (let k = 0; k < 8 && !ok; k++) {
        i.x = +(x0 + Math.cos(k * Math.PI / 4) * d).toFixed(4);
        i.z = +(z0 + Math.sin(k * Math.PI / 4) * d).toFixed(4);
        P = O.planta();
        ok = P.testa(i).ok;
      }
      if (ok) break;
    }
    if (!ok) {
      i.x = x0;
      i.z = z0;
    }
  }
  return { estado: O.e, fora: O.fora };
}
function comoEstava({ proj, CAT, EX, hoje }, inicial) {
  const e = copia2(inicial);
  if (hoje.piso && EX.PISOS[hoje.piso.o]) e.piso = { ...hoje.piso };
  for (const q in hoje.paredes || {}) {
    const p = hoje.paredes[q];
    e.paredes[q] = EX.PAREDES[p.o] ? { ...p } : { o: "branco" in EX.PAREDES ? "branco" : "atual", c: p.c };
  }
  const o = new Obra(proj, e, CAT, EX), fora2 = [], peso = (m) => {
    const c = CAT[m.o];
    return c?.apoio === "teto" ? 0 : c?.apoio === "chao" || !c?.apoio ? 1 : c.apoio === "parede" ? 2 : 3;
  };
  for (const m of [...hoje.moveis].sort((a, b) => peso(a) - peso(b))) {
    const c = CAT[m.o], n0 = c && o.base([m.o, c.cores?.length ? m.c : null]);
    if (!n0) {
      fora2.push(m.nome || m.o);
      continue;
    }
    let n;
    if (m.parede) n = o.contra(n0, m.parede, m.u, c.apoio === "parede" ? m.y ?? c.y0 : void 0);
    else n = { ...n0, x: m.x, z: m.z, y: c.apoio === "teto" ? o.P.tetoEm?.(m.z) ?? proj.H : 0 };
    let ok = null;
    try {
      ok = o.ok(n) ? n : o.P.ajusta(n, { perto: n });
    } catch {
    }
    if (ok && (m.parede || c.apoio === "mesa" || Math.hypot(ok.x - n.x, ok.z - n.z) < 1.2)) o.poe(ok);
    else fora2.push(c.nome);
  }
  return { estado: { ...o.e, estilo: "atual" }, fora: fora2 };
}

// v2/js/comodo/gerado.js
var PI3 = Math.PI;
var E2 = PI3 / 2;
var GIRO2 = { fun: 0, dir: -E2, tras: PI3, esq: E2 };
var ALFA = { tras: 0, dir: E2, fun: PI3, esq: -E2 };
var REGRAS = { quarto: () => import("./quarto.js"), cozinha: () => import("./cozinha.js"), banheiro: () => import("./banheiro.js"), lavanderia: () => import("./lavanderiax.js"), sala: () => import("./arquiteto.js") };
var FEITAS = { mae: () => import("./mae.js") };
var at = { nome: "Como é hoje" };
var sem = (o, L) => Object.fromEntries(Object.entries(o).filter(([k]) => !L.includes(k)));
var JAN = /^(janela|basculante|fixa)$/;
function giroDe(im, c0) {
  const V = vaosDe(im, c0);
  const jan = V.filter((f) => !f.para && !f.rec && (JAN.test(f.tipo) || f.tipo === "correr")).sort((a, b) => (b.b - b.a) * (b.y1 - b.y0) - (a.b - a.a) * (a.y1 - a.y0))[0];
  let g = jan ? { tras: 0, dir: 1, fun: 2, esq: 3 }[jan.parede] : 0;
  if (!jan && !/^(quarto|cozinha|banheiro|lavanderia)$/.test(tipo(c0).base)) {
    const l = (q2) => {
      const n = V.filter((f) => f.parede === q2 && !f.rec).reduce((s, f) => s + f.b - f.a + 0.2, 0);
      return (lat(q2) ? c0.W : c0.D) - n;
    };
    const q = ["fun", "dir", "tras", "esq"].reduce((a, b) => l(b) > l(a) + 0.05 ? b : a);
    g = { fun: 0, dir: 3, tras: 2, esq: 1 }[q];
  }
  return g;
}
async function geraAmb(im, c0, { ver = null } = {}) {
  const T = tipo(c0), base = T.base, pr = REGRAS[base] ? base : "sala", R = await REGRAS[pr](), V0 = vaosDe(im, c0), H = c0.H || im.pe || 2.6, e = im.e || 0.14;
  const g = giroDe(im, c0);
  const W = g % 2 ? c0.D : c0.W, D = g % 2 ? c0.W : c0.D, pt = (X, Z) => gPonto(X - c0.x, Z - c0.z, c0.W, c0.D, g);
  const verV = (o) => {
    const s = ver?.(im.id + "." + o.id);
    if (!s?.itens) return null;
    const g2 = giroDe(im, o), w = g2 % 2 ? o.D : o.W, d = g2 % 2 ? o.W : o.D, B = tipo(o).base;
    const pz = PISOS[s.piso?.o] || PISOS.porc_claro, pa = s.paredes?.fun, pp2 = PAREDES[pa?.o] || (tipo(o).molhado ? REVESTIMENTOS[pa?.o] : null);
    let piso = null, parede = null;
    try {
      piso = { ...pz.mat(s.piso?.c || null), planar: 0 };
      if (pp2?.mat) parede = { ...pp2.mat(pa.c || null), planar: 0 };
    } catch {
    }
    return { itens: s.itens, CAT: catalogo(B).CAT, piso, parede, plano: (x, z) => {
      const [a, b] = gPonto(x, z, w, d, (4 - g2) % 4);
      return [a + o.x, b + o.z];
    }, giro: -g2 * E2, meu: -g * E2 };
  };
  const volta = (q) => ["fun", "dir", "tras", "esq"].find((p) => gParede(p, g) === q);
  const furos = V0.map((f) => {
    const v = gVao(f.parede, f.a, f.b, c0.W, c0.D, g);
    let lado = f.lado || "a";
    {
      let q = f.parede, w = c0.W, d = c0.D, inv = false;
      for (let i = 0; i < g; i++) {
        if (!lat(q)) inv = !inv;
        q = gParede(q, 1);
        [w, d] = [d, w];
      }
      if (inv) lado = lado === "a" ? "b" : "a";
    }
    return { ...f, ...v, lado, para: f.para || null };
  });
  const blocos = (c0.blocos || []).map((b) => gBloco(b, c0.W, c0.D, g)), lampada = (c0.luzes?.length ? c0.luzes : [{ x: c0.W / 2, z: c0.D / 2 }]).map((l) => gPonto(l.x, l.z, c0.W, c0.D, g)), [lx, lz] = lampada[0];
  const seco = !T.molhado && !T.aberto, temCort = furos.some((f) => f.parede === "tras" && !f.rec && !f.para && f.tipo !== "basculante" && (JAN.test(f.tipo) || f.tipo === "correr")) && seco, corte = temCort ? D - 0.16 : D;
  let painel = null;
  if (pr === "sala" && seco && /^(sala|quarto|integrada)$/.test(base)) {
    const O = [...furos.filter((f) => f.parede === "fun" && !f.rec).map((f) => [f.a - 0.08, f.b + 0.08]), ...blocos.map((b) => trecho({ W, D }, b, "fun")).filter(Boolean)].sort((a, b) => a[0] - b[0]);
    let u = 0, m = null;
    for (const [a, b] of [...O, [W, W]]) {
      if (!m || a - u > m[1] - m[0]) m = [u, a];
      u = Math.max(u, b);
    }
    if (m[1] - m[0] >= 2.05) painel = { x: +((m[0] + m[1]) / 2).toFixed(3), y0: 0.75, y1: 1.96, w: 1.8 };
  }
  const id = im.id + "." + c0.id, S = { W, D, H, HL: H, e, corte, desl: [0, 0], semRodape: T.molhado && base !== "cozinha" ? [] : [], guarn: 0.05, mold: [0.055, 0.06], luz: { x: lx, z: lz, l: 0.3, giro: 0 }, furos, blocos, ...painel ? { painel } : {} };
  const wJ = furos.find((f) => f.parede === "tras" && !f.rec && JAN.test(f.tipo));
  if (wJ) S.J = { a: wJ.a, b: wJ.b, y0: wJ.y0, y1: wJ.y1 };
  const C0 = criaCasca(S);
  function vaos() {
    const m = new Molde("vaos");
    m.L = 0.15;
    let algum = false;
    for (const f of furos) {
      algum = true;
      const es = f.esp || e;
      C0.noVao(m, f, (w, h) => {
        if (f.tipo === "porta") {
          const b = 0.03, p = es + 0.012;
          for (const s of [-1, 1]) {
            m.caixa("bat", [b, h - 2e-3, p], [s * (w / 2 - b / 2 + 1e-3), h / 2, -p / 2 + 6e-3], { r: 3e-3, s: 3, L: 0.2 });
            m.caixa("bat", [0.055, h + 0.055, 0.014], [s * (w / 2 + 0.024), (h + 0.055) / 2, 7e-3], { r: 35e-4, s: 3, L: 0.2 });
            m.caixa("bat", [0.012, h - 0.03, 0.02], [s * (w / 2 - b - 4e-3), (h - 0.03) / 2, f.abre === "dentro" ? -0.05 : -es + 0.052], { r: 2e-3, gi: false });
          }
          m.caixa("bat", [w - 2 * b + 2e-3, b, p], [0, h - b / 2, -p / 2 + 6e-3], { r: 3e-3, s: 3 });
          m.caixa("bat", [w - 4e-3, 0.055, 0.014], [0, h + 0.0275, 7e-3], { r: 35e-4, s: 3 });
          m.caixa("soleira", [w, 0.014, es + 0.01], [0, 2e-3, -es / 2], { r: 2e-3 });
        } else if (JAN.test(f.tipo)) {
          C0.requadro(m, w, h, { par: "cal", es });
          m.caixa("soleira", [w + 0.05, 0.022, es + 0.035], [0, 1e-3, -es / 2 + 0.016], { r: 3e-3, s: 3 });
        } else C0.requadro(m, w, h, { par: "cal", es, baixo: "soleira" });
      });
    }
    if (!algum) m.face("cal", [0, -0.02, 0], [0.01, 0, 0], [0, 5e-3, 0], { nu: 1, nv: 1 });
    return fechaCom(m, { cal: MAT.branco, bat: { cor: "#efede8", rug: 0.42, det: "plastico", detE: 0.01, detA: 0.25, f0: 0.045 }, soleira: { tex: "dono_granito", cor: "#e9e6e2", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 } });
  }
  let FT = null;
  if (FEITAS[c0.feito] && !g) {
    const q = await FEITAS[c0.feito]();
    if (q.serve(c0, furos)) FT = q.monta({ furos });
  }
  const casca = { ...C0, vaos: FT ? () => FT.vaos(C0) : vaos };
  const nomeV = /* @__PURE__ */ new Map(), conta = {};
  for (const f of furos) {
    const v = f.para && comodo(im, f.para), n = f.entrada ? "Entrada" : JAN.test(f.tipo) ? "Janela" : v ? v.nome : "Porta de fora";
    conta[n] = (conta[n] || 0) + 1;
    nomeV.set(f.id, n + (conta[n] > 1 ? " " + conta[n] : ""));
  }
  const defs = [], portas = {};
  const luzDoVidro = {};
  void luzDoVidro;
  for (const f of furos) {
    const w = f.b - f.a, h = f.y1 - (f.y0 || 0), k = f.id, es = f.esp || e, rc = f.rec || 0, cen = lat(f.parede) ? [(f.a + f.b) / 2, f.y0 || 0, f.parede === "fun" ? rc - es / 2 : D - rc + es / 2] : [f.parede === "esq" ? rc - es / 2 : W - rc + es / 2, f.y0 || 0, (f.a + f.b) / 2], n = nomeV.get(k);
    if (f.tipo === "vao") continue;
    if (f.tipo === "porta") {
      const duas = w > 1.12, ini2 = [["a", f.lado], ["b", null]];
      void ini2;
      const lados = duas ? ["a", "b"] : [f.lado], pecas = {}, itens = [];
      const poe = [];
      for (const l of lados) {
        const kk = "f_" + k + (duas ? l : ""), natural = (f.parede === "tras" || f.parede === "esq") === (l === "a"), wf = duas ? w / 2 + 0.024 : w, al = ALFA[f.parede], den = f.abre === "dentro", u = l === "a" ? f.a + 0.026 : f.b - 0.026, t = 0.035, pr_ = den ? 0 : es - 4e-3, P = f.parede === "tras" ? [u, D - rc + pr_] : f.parede === "fun" ? [u, rc - pr_] : f.parede === "esq" ? [rc - pr_, u] : [W - rc + pr_, u];
        const pose = (v) => {
          const th = v * 1.56, fi = den ? natural ? al + th : al + PI3 - th : natural ? al - th : al + PI3 + th, zp = den === natural ? 0 : t;
          return { x: P[0] - zp * Math.sin(fi), z: P[1] - zp * Math.cos(fi), r: fi };
        };
        const p0 = pose(0);
        pecas[kk] = { faz: (M) => (PT[M.o] || PT.atual).faz({ w: wf, h: h - 0.03, c: M.c }), pos: [p0.x, 0, p0.z], rot: p0.r };
        itens.push(kk);
        poe.push([kk, pose]);
      }
      defs.push({ k, vento: f.para ? 0.15 : 0.4, pecas, itens, move: (v, G) => {
        for (const [kk, pose] of poe) {
          const b = G(kk);
          if (!b) continue;
          const q = pose(v);
          b.g.position.x = q.x;
          b.g.position.z = q.z;
          b.g.rotation.y = q.r;
        }
      } });
      portas[k] = { nome: f.entrada ? "Porta de entrada" : f.para ? "Porta: " + n : n, curto: n, T: "PORTAS", item: itens[0], toca: itens };
    } else if (f.tipo === "basculante") {
      const kk = "j_" + k;
      defs.push({ k, vento: 0.3, w0: 6, pecas: { [kk]: { faz: (M) => basculante(M.c || ALUMINIOS[M.o]?.c, { a: 0, b: w, y0: 0, y1: h }), pos: [cen[0], cen[1], cen[2]], rot: GIRO2[f.parede] } }, itens: [kk], move: (v, G) => {
        const it2 = G(kk);
        if (!it2?.nos) return;
        for (let i = 0; i < 4; i++) if (it2.nos["v" + i]) it2.nos["v" + i].rotation.x = v * 1.15;
        if (it2.nos.alav) it2.nos.alav.rotation.x = -0.5 + v * 1.3;
      } });
      portas[k] = { nome: n, curto: n, T: "ALUMINIOS", item: kk, toca: [kk] };
    } else {
      const kk = "j_" + k, fixa = f.tipo === "fixa", porta = (f.y0 || 0) < 0.05, nf = w > 2.3 || c0.feito && w > 1.6 ? 4 : 2, anda = esqAnda(w, nf);
      defs.push({ k, vento: fixa ? 0 : 0.4, w0: 3.4, pecas: { [kk]: { faz: (M) => esquadria({ w, h, cor: M.c || ALUMINIOS[M.o]?.c, folhas: nf, fixa, porta }).p, pos: cen, rot: GIRO2[f.parede] } }, itens: [kk], move: (v, G) => {
        const it2 = G(kk);
        if (!it2?.nos || fixa) return;
        const d = anda(v);
        for (let i = 0; i < nf; i++) {
          const q = it2.nos["f" + i];
          if (q) q.position.x = q.pos0.x + d[i];
        }
      } });
      portas[k] = { nome: porta ? "Porta de vidro: " + n : n, curto: n, T: "ALUMINIOS", item: kk, toca: [kk], fixa };
    }
  }
  const viz = [], saidas = {}, entradas = {};
  const alvo = (f, d) => {
    const u = (f.a + f.b) / 2;
    d += f.rec || 0;
    return f.parede === "fun" ? [u, d] : f.parede === "tras" ? [u, D - d] : f.parede === "esq" ? [d, u] : [W - d, u];
  };
  for (const o of new Set(furos.map((f) => f.para).filter(Boolean))) {
    const F = furos.filter((f3) => f3.para === o), oc = comodo(im, o);
    viz.push([o, () => vizinhoV(S, im, oc, F, pt, H, verV(oc))]);
    const f = F.find((f3) => f3.tipo !== "fixa" && !JAN.test(f3.tipo)) || F[0], p = alvo(f, 0.9), a = alvo(f, -1.4), q = alvo(f, 0.32), m = alvo(f, 1.9);
    saidas[o] = { p: [p[0], 1.58, p[1]], a: [a[0], 1.35, a[1]], ...f.tipo === "vao" ? {} : { porta: f.id } };
    entradas[o] = { p: [lim2(q[0], 0.25, W - 0.25), 1.62, lim2(q[1], 0.25, D - 0.25)], a: [(m[0] + W / 2) / 2, 1, (m[1] + D / 2) / 2] };
  }
  for (const q of ["fun", "dir", "tras", "esq"]) {
    const F = furos.filter((f) => f.parede === q && !f.para);
    if (F.length) viz.push(["fora_" + q, () => fora(S, q, F, { andar: im.andar || 0, seed: semente(im.id + c0.id + q), rua: F.some((f) => f.entrada || f.tipo === "fixa") })]);
  }
  if (FT) viz.splice(0, viz.length, ...FT.viz);
  const pp = (q, u, y) => {
    const v = gVao(q, u, u, c0.W, c0.D, g);
    const p = v.parede === "fun" ? [v.a, y, 0] : v.parede === "tras" ? [v.a, y, D] : v.parede === "esq" ? [0, y, v.a] : [W, y, v.a];
    return { parede: v.parede, u: v.a, pos: p, rot: GIRO2[v.parede] };
  };
  const vale = im.papel?.vale?.[c0.id], TOM = (c0.tomadas || []).map((t) => {
    const p = pp(t.parede, t.u, t.y);
    return { id: t.id, nome: t.nome || "tomada " + (t.y > 1.6 ? "alta" : t.y > 0.8 ? "a meia altura" : "baixa") + " da " + nomeP(volta(p.parede)), parede: p.parede, x: p.pos[0], y: t.y, z: p.pos[2], bocas: t.bocas, ok: true, circ: vale != null ? String(vale) : void 0, disj: im.circuitos?.[vale]?.In };
  });
  const FIXOS = TOM.map((t) => ({ k: "tom_" + t.id, f: () => tomada({ cols: t.bocas > 2 ? 2 : 1, mods: Array(Math.min(4, t.bocas)).fill("T") }), pos: [t.x, t.y, t.z], rot: GIRO2[t.parede], de: null }));
  const it = c0.interruptor && pp(c0.interruptor.parede, c0.interruptor.u, c0.interruptor.y);
  if (it) FIXOS.push({ k: "interruptor", f: () => tomada({ mods: ["I"] }), pos: it.pos, rot: it.rot, de: null });
  const qd = !FT && im.quadro?.comodo === c0.id ? pp(im.quadro.parede, im.quadro.u, im.quadro.y) : null;
  if (qd) {
    S.quadro = { parede: qd.parede, x: qd.pos[0], y: qd.pos[1], z: qd.pos[2], w: 0.42, h: 0.46 };
    FIXOS.push({ k: "quadro", f: () => quadroVivo(vivos(im)), pos: qd.pos, rot: qd.rot, de: null });
  }
  if (FT) FIXOS.push(...FT.FIXOS);
  const bT = FT ? [...blocos, FT.poco] : blocos, desce = FT ? FT.desce : 0.1, fino_ = FT ? FT.desce : 0.045, livres = retangulos(W, D, bT), RP = bT.length ? maiorLivre(W, D, bT, temCort) : { x0: 0, x1: W, z0: 0, z1: D }, sobra = bT.length ? retangulos(W, D, [...bT, RP]) : [];
  const lp = lampada.find(([x, z]) => x > RP.x0 + 0.2 && x < RP.x1 - 0.2 && z > RP.z0 + 0.2 && z < RP.z1 - 0.2) || [(RP.x0 + RP.x1) / 2, (RP.z0 + RP.z1) / 2], St = { ...S, W: RP.x1 - RP.x0, D: RP.z1 - RP.z0, corte: temCort && RP.z1 > D - 0.02 ? corte - RP.z0 : RP.z1 - RP.z0, luz: { ...S.luz, x: lp[0] - RP.x0, z: lp[1] - RP.z0 } };
  const spS = sobra.flatMap((r) => {
    const w = r.x1 - r.x0, d = r.z1 - r.z0;
    if (Math.min(w, d) < 0.5 || w * d < 0.7) return [];
    const nx = Math.max(1, Math.round(w / 1.3)), nz = Math.max(1, Math.round(d / 1.3));
    return Array.from({ length: nx * nz }, (_, i) => [r.x0 + w * (i % nx + 0.5) / nx, r.z0 + d * (Math.floor(i / nx) + 0.5) / nz]);
  });
  const emL = (K, h) => !sobra.length ? K : { ...K, luzes: [...(K.luzes || []).map((l) => ({ ...l, x: l.x + RP.x0, z: l.z + RP.z0 })), ...spS.map(([x, z]) => ({ x, z, lm: 560, K: 3e3, g: 1 }))], f: (o) => {
    Molde.origem = [RP.x0, 0, RP.z0];
    Molde.antes = (m) => {
      FT?.fecho(m, h);
      for (const r of sobra) TT.plano(m, "gesso", r.x0, r.z0, r.x1, r.z1, h);
      for (const [x, z] of spS) TT.spot(m, x, z, { y: h, lm: 560, ang: 58 });
    };
    try {
      return K.f(o);
    } finally {
      Molde.origem = Molde.antes = null;
    }
  } };
  const Sb = { ...St, H: H - desce, HL: H }, Sl = { ...St, H: H - fino_, HL: H }, TT = criaTeto(S), A = criaTetos(Sb), Al = criaTetos(Sl);
  const TETOS = { atual: { nome: "Como é hoje", txt: "Teto liso na altura medida, com luz central.", rebaixo: 0, luzes: lampada.map(([x, z]) => ({ x, z, lm: 2100, K: 4e3, g: 0 })), f({ c } = {}) {
    const m = new Molde("teto");
    for (const r of livres) TT.plano(m, "gesso", r.x0, r.z0, r.x1, r.z1, H);
    const n = lampada.length > 1 ? lampada : pontos(W, D, lampada[0]);
    for (const [x, z] of n) TT.luzQuadrada(m, x, z, 0.3, n.length > 3 ? 1700 : 2100, { emb: false });
    return fechaCom(m, c ? { gesso: { ...MAT.gesso, cor: c } } : {});
  } } };
  if (FT) TETOS.atual = FT.teto;
  const baixo = H - 0.12 < 2.28;
  for (const k in A) {
    if (k === "atual" || k === "moldura_spots" || k === "som_projetor" && (!painel || W < 2.8 || D < 3) || k === "trilho" && W < 2.6 || k === "madeira_ilha" && (W < 2.2 || D < 2.4) || k === "sanca_aberta" && Math.min(W, D) < 1.6 || k === "ilha" && Math.min(W, D) < 1.5 || T.molhado && /cinema|som_|trilho/.test(k)) continue;
    const fino = !temCort && !A[k].rebaixo, K = fino ? Al[k] : A[k];
    if (baixo && !fino) continue;
    TETOS[k] = { ...emL(K, fino ? H - fino_ : H - desce), rebaixo: fino ? fino_ : Math.max(desce, A[k].rebaixo || 0) };
  }
  const CV = furos.filter((f) => f.parede === "tras" && !f.rec && !f.para && f.tipo !== "basculante" && (JAN.test(f.tipo) || f.tipo === "correr")).map((f) => ({ x: (f.a + f.b) / 2, w: Math.min(f.b - f.a + 0.14, 2 * Math.min((f.a + f.b) / 2, W - (f.a + f.b) / 2) - 0.02), y0: (f.y0 || 0) < 0.05 ? 0.03 : f.y0 - 0.1, y1: Math.min(H - 0.13, f.y1 + 0.14) }));
  const LV = (() => {
    const L = livres.filter((r) => r.z1 > D - 0.02).sort((p, q) => p.x0 - q.x0), J = [];
    for (const r of L) {
      const u = J.at(-1);
      if (u && r.x0 - u[1] < 0.01) u[1] = r.x1;
      else J.push([r.x0, r.x1]);
    }
    const n = ([a, b]) => CV.filter((v) => v.x > a && v.x < b).length;
    return J.sort((p, q) => n(q) - n(p) || q[1] - q[0] - (p[1] - p[0]))[0] || [0, W];
  })(), xa = LV[0] + 0.04, xb = LV[1] - 0.04, LL = xb - xa;
  const PD = furos.filter((f) => f.parede === "tras" && f.tipo === "porta" && f.abre === "dentro").map((f) => [f.a - 0.03, f.b + 0.03]);
  const junta_ = (q) => {
    const n = q.dobras * 0.055 * 0.62 + 0.06, C = [];
    for (let x2 = xa; x2 + n <= xb + 1e-6; x2 += 0.02) if (!PD.some(([a, b]) => x2 < b && x2 + n > a)) C.push(x2);
    if (!C.length || !PD.length) return q;
    const al = q.lado > 0 ? q.b - n : q.a, x = C.sort((a, b) => Math.abs(a - al) - Math.abs(b - al))[0];
    return { ...q, ap: [x, x + n] };
  };
  const CORT = temCort ? criaCortinas({ ...S, H: H - 0.1, HL: H }, { vaos: CV, ondas: LL < 1.42 ? [{ a: xa, b: xb, lado: 1, larg: LL * 1.85, dobras: Math.max(3, Math.round(LL * 4)), seed: 3 }].map(junta_) : [{ a: xa + LL / 2, b: xb, lado: 1, larg: LL * 0.95, dobras: Math.max(4, Math.round(LL * 2.1)), seed: 4 }, { a: xa, b: xa + LL / 2, lado: -1, larg: LL * 0.95, dobras: Math.max(4, Math.round(LL * 2.1)), seed: 9 }].map(junta_) }) : null;
  const CORTINAS = CORT ? { atual: { ...CORT.sem, nome: "Como é hoje", txt: "Janela livre." }, ...sem(CORT, ["atual", "sem", "linho_varao"]) } : { atual: { nome: "Sem nada" } };
  const PT = { atual: { ...PORTAS.lisa, nome: "Branca lisa", txt: "Folha lisa branca, a mais comum em obra nova." }, ...sem(PORTAS, ["atual", "lisa"]) };
  const AL = { ...ALUMINIOS, atual: { ...ALUMINIOS.atual, nome: "Alumínio natural", txt: "O acabamento de fábrica." } };
  const cat = catalogo(base), PISOS2 = { atual: { ...at, mat: (c) => ({ ...PISOS.porc_claro.mat(c) }) }, ...seco && !c0.zonas?.length ? PISOS : sem(PISOS, ["carpete"]) }, branco = { ...MAT.branco };
  const PAREDES2 = { atual: { ...PAREDES.atual, nome: "Como é hoje", txt: "Pintura branca." }, ...T.molhado || c0.zonas?.length ? REVESTIMENTOS : {}, ...sem(PAREDES, ["atual"]) };
  if (FT) {
    Object.assign(cat.CAT, FT.CAT_ATUAL);
    PISOS2.atual = FT.piso;
    PAREDES2.atual = { ...PAREDES2.atual, txt: "Azulejo florido e reboco, como nas fotos." };
    if (!cat.CATS.some((q) => q.id === "meus")) cat.CATS.push({ id: "meus", nome: "Os de hoje" });
  }
  const gz = (z) => {
    const b = gBloco(z, c0.W, c0.D, g);
    if (z.pia) {
      const w = z.x1 - z.x0, d = z.z1 - z.z0, v = gVao(z.pia.parede, z.pia.u, z.pia.u, w, d, g);
      b.pia = { parede: v.parede, u: v.a };
    }
    return b;
  }, zonas = (c0.zonas || []).map(gz), juntas = (c0.juntas || []).map(gz);
  const proj = {
    id,
    nome: c0.nome,
    tipo: pr,
    W,
    D,
    H,
    HL: H,
    corte,
    paredes: ["fun", "dir", "tras", "esq"],
    tensao: im.tensao || 127,
    blocos: FT ? [...blocos, FT.escada] : blocos,
    furos: furos.map((f) => ({ id: f.id, nome: (JAN.test(f.tipo) ? "janela" : f.tipo === "vao" ? "passagem: " : "porta: ") + (JAN.test(f.tipo) ? "" : nomeV.get(f.id).toLowerCase()), parede: f.parede, tipo: JAN.test(f.tipo) ? "janela" : f.tipo === "vao" ? "vao" : "porta", a: f.a, b: f.b, y0: f.y0 || 0, y1: f.y1, ...f.rec ? { rec: f.rec } : {}, ...f.para ? {} : { ext: true }, ...f.tipo === "porta" ? { passa: Math.min(0.6, f.b - f.a - 0.06), abre: { para: f.abre, lado: f.lado, raio: f.b - f.a > 1.12 ? (f.b - f.a) / 2 : f.b - f.a - 0.05 } } : {} })),
    ...zonas.length ? { zonas, juntas } : {},
    tomadas: TOM,
    quadro: qd ? { parede: qd.parede, x: qd.pos[0], z: qd.pos[2], y: qd.pos[1], w: 0.42, h: 0.46 } : null,
    painel,
    cortina: temCort ? { x0: LV[0], x1: LV[1], prof: 0.16 } : null,
    lampada: { x: lx, z: lz },
    apoios: []
  };
  {
    const P = proj.furos.filter((f) => f.tipo !== "janela"), k = furos.findIndex((f) => f.entrada), e0 = k >= 0 ? proj.furos[k] : P.sort((a, b) => b.b - b.a - (a.b - a.a))[0];
    if (e0) e0.entrada = true;
  }
  const dica = { agua: aguaDe(c0, base, g), ampla: base === "cozinha" && !zonas.length && W * D >= 12.5 }, EX = { PISOS: PISOS2, PAREDES: PAREDES2, TETOS, CORTINAS, PAINEIS: painel ? criaPaineis(H) : null, RODAPES };
  if (!EX.PAINEIS) delete EX.PAINEIS;
  const vz = vazio(id);
  vz.portas = Object.fromEntries(defs.map((d) => [d.k, 0]));
  vz.modelos = Object.fromEntries(defs.map((d) => [d.k, { o: "atual", c: null }]));
  vz.painel = { o: painel ? "atual" : "sem", c: null, led: null };
  vz.luz.g[0].k = 4e3;
  vz.luz.g[7] = { on: true, int: 1, k: 6500, cor: null };
  vz.disj = (im.circuitos || []).map(() => 1);
  vz.geo = marcaGeo(im, c0);
  const RC = FT?.projetos ? Object.assign([...FT.projetos, ...receitas(base, c0).map((r) => ({ ...r, oculto: 1 }))], {}) : receitas(base, c0), pronto = /* @__PURE__ */ new Map();
  if (FT?.projetos) for (const r of FT.projetos) for (const [o] of r.layout) {
    const b = o.split("@")[0];
    if (!cat.CAT[b] && TODAS[b]) cat.CAT[b] = TODAS[b];
  }
  const faz = (r) => {
    if (!pronto.has(r.id)) {
      const { estado: e1, fora: f } = projeta({ proj, CAT: cat.CAT, EX, base: RC.modo || (zonas.length ? "integrada" : base === "closet" ? "quarto" : base === "corredor" ? "corredor" : pr), dica, analisa: R.analisa, arruma: R.arruma }, r, vz);
      e1.estilo = r.id;
      e1.luz.g[7] = { on: true, int: 1, k: r.layout ? 5e3 : 6500, cor: null };
      if (temCort && (!r.cortina || !CORTINAS[r.cortina.o])) e1.cortina = { o: pr === "quarto" ? "linho_trilho" : "rolo_claro", c: null, abre: 0.6 };
      else if (temCort) e1.cortina = { ...r.cortina, abre: 0.6 };
      if (f.length) (geraAmb.fora ||= {})[id + "/" + r.id] = f;
      pronto.set(r.id, frios(cat.CAT, [{ estado: e1 }])[0].estado);
    }
    return copia(pronto.get(r.id));
  };
  const estiloDe = (r) => ({ id: r.id, nome: r.nome, frase: r.frase, min: r.min || (r.col ? base + "/estilo_" + r.id : null), col: r.col, oculto: r.oculto, pal: paleta(r, cat.CAT), get estado() {
    return faz(r);
  } });
  const ESTILOS = RC.map(estiloDe);
  const PEDACOS = RC.tipos && RC.tipos.length > 1 ? { tipos: RC.tipos, partes: RC.partes, opcoes: (t) => RC.opcoes(t).map((r) => ({ id: r.id, nome: r.nome, frase: r.frase, min: (t === "sala" && !r.col ? "" : t + "/") + "estilo_" + r.id, pal: paleta(r, cat.CAT) })), troca: (at2, t, id2) => estiloDe(RC.mistura({ ...RC.partes(at2), [t]: id2 })) } : null;
  const hj = c0.hoje && { ...c0.hoje, paredes: Object.fromEntries(Object.entries(c0.hoje.paredes || {}).map(([q, v]) => [gParede(q, g), v])), moveis: (c0.hoje.moveis || []).map((m) => {
    if (m.parede) {
      const v = gVao(m.parede, m.u, m.u, c0.W, c0.D, g);
      return { ...m, parede: v.parede, u: v.a };
    }
    const [x, z] = gPonto(m.x, m.z, c0.W, c0.D, g);
    return { ...m, x, z };
  }) }, temHoje = !!FT || !!hj && (hj.moveis.length > 0 || !!hj.piso);
  if (temHoje) ESTILOS.unshift({ id: "atual", nome: "Como está hoje", min: FT && /^casa-da-mae/.test(im.id || id) ? "cozinha/estilo_atual_mae" : null, frase: "O cômodo como apareceu nas fotos.", get estado() {
    return copia(proj.inicial);
  } });
  let ini = null, vis = null;
  Object.defineProperty(proj, "inicial", { enumerable: true, get: () => {
    if (ini) return ini;
    ini = copia(vz);
    if (FT) {
      ini.itens = copia(FT.ITENS);
      ini.luz.g[0].k = FT.K;
      ini.estilo = "atual";
      for (const k in FT.modelos || {}) if (ini.modelos[k]) ini.modelos[k] = copia(FT.modelos[k]);
    } else if (temHoje) try {
      const r = comoEstava({ proj, CAT: cat.CAT, EX, hoje: hj }, vz);
      ini = frios(cat.CAT, [{ estado: r.estado }])[0].estado;
      (geraAmb.fora ||= {})[id + "/atual"] = r.fora;
    } catch (e2) {
      console.warn("hoje", e2.message);
    }
    return ini;
  } });
  proj.temHoje = temHoje;
  const RC0 = RC.find((r) => r.id === c0.estilo) || RC[0];
  proj.primeiro = () => temHoje && !c0.estilo ? copia(proj.inicial) : RC0 ? faz(RC0) : copia(vz);
  Object.defineProperty(proj, "vistas", { enumerable: true, get: () => vis ||= vistasDe(proj, furos, proj.blocos, ver?.(id)?.itens || (RC0 ? faz(RC0).itens : []), cat.CAT) });
  const nm = {};
  for (const q of ["fun", "dir", "tras", "esq"]) nm[q] = nomeP(volta(q));
  const NP = { fun: "De cima, na planta", dir: "Da direita", tras: "De baixo, na planta", esq: "Da esquerda" };
  const paredes2 = Object.fromEntries(["fun", "dir", "tras", "esq"].map((q) => {
    const F = furos.filter((f) => f.parede === q), e1 = F.find((f) => f.entrada), j = F.find((f) => JAN.test(f.tipo));
    return [q, e1 ? "Da entrada" : j ? "Da janela" : F[0]?.para ? "Da porta: " + nomeV.get(F[0].id) : NP[volta(q)]];
  }));
  return {
    id,
    nome: c0.nome,
    base: pr,
    tipoC: c0.tipo,
    gerado: true,
    imovel: im.id,
    comodo: c0.id,
    giro: g,
    proj,
    S,
    casca,
    vizinhos: viz,
    aberturas: (cena) => new AberturasLivre(cena, defs),
    atrasCortina: temCort ? furos.filter((f) => f.parede === "tras" && f.tipo === "porta" && f.abre === "dentro").map((f) => f.id) : [],
    parAtual: FT ? FT.parede : { fun: branco, dir: branco, tras: branco, esq: branco },
    cortina: () => [],
    abas: ["estilos", "pecas", ...painel ? ["painel"] : [], "teto", "paredes", "piso", ...temCort ? ["cortina"] : [], ...Object.keys(portas).length ? ["portas"] : [], "luz", "energia", "dicas"],
    nomesAbas: { estilos: "Projetos prontos" },
    paredes: paredes2,
    nomesP: nm,
    portas,
    iguais: [],
    comodoEm: (k) => {
      const o = k.replace(/^viz_/, "");
      return k.startsWith("viz_") && saidas[o] ? im.id + "." + o : null;
    },
    saidas: Object.fromEntries(Object.entries(saidas).map(([k, v]) => [im.id + "." + k, v])),
    entradas: Object.fromEntries(Object.entries(entradas).map(([k, v]) => [im.id + "." + k, v])),
    analisa: R.analisa,
    arruma: R.arruma,
    raiox: () => import("./raiox_geral.js").then((m) => {
      const Q = im.quadro && comodo(im, im.quadro.comodo), d = im.quadro && planoDe(Q, im.quadro), p = d && pt(d[0], d[1]);
      return m.raioxDe(proj, [0, 0], { quadro: p ? [p[0], im.quadro.y, p[1]] : [0, 1.6, 0], interruptor: it ? { parede: it.parede, y: it.pos[1], x: it.pos[0], z: it.pos[2] } : null, agua: [] });
    }),
    mini: { parede: MAT.branco },
    gruposFixos: [0, 7],
    grupos: base === "cozinha" ? { 4: { nome: "Luz da bancada", txt: "LED embaixo dos armários" } } : base === "banheiro" ? { 4: { nome: "Luz do espelho", txt: "LED do espelho e do gabinete" } } : pr === "quarto" ? { 4: { nome: "Luz da cabeceira", txt: "LED da cabeceira e dos armários" } } : {},
    lib: { CAT: cat.CAT, FIXOS, ITENS0: [], CATS: cat.CATS, PISOS: PISOS2, PAREDES: PAREDES2, RODAPES: { atual: FT ? FT.rodape : at, ...RODAPES }, CORTINAS, PORTAS: PT, ALUMINIOS: AL, ...painel ? { PAINEIS: { ...sem(EX.PAINEIS, ["atual"]), atual: { ...EX.PAINEIS.sem, nome: "Sem painel" } } } : {}, TETOS, ESTILOS, PEDACOS }
  };
}
function retangulos(W, D, B) {
  const X = [...new Set([0, W, ...B.flatMap((b) => b.canto || b.h ? [] : [b.x0, b.x1])].map((x) => +lim2(x, 0, W).toFixed(4)))].sort((a, b) => a - b), Z = [...new Set([0, D, ...B.flatMap((b) => b.canto || b.h ? [] : [b.z0, b.z1])].map((z) => +lim2(z, 0, D).toFixed(4)))].sort((a, b) => a - b), L = [];
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) {
    const x = (X[i] + X[i + 1]) / 2, z = (Z[j] + Z[j + 1]) / 2;
    if (B.some((b) => !b.canto && !b.h && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1)) continue;
    const u = L.find((r) => r.x0 === X[i] && r.x1 === X[i + 1] && r.z1 === Z[j]);
    if (u) u.z1 = Z[j + 1];
    else L.push({ x0: X[i], x1: X[i + 1], z0: Z[j], z1: Z[j + 1] });
  }
  for (let k = 0; k < L.length; k++) for (let q = 0; q < L.length; q++) {
    const a = L[k], b = L[q];
    if (a && b && a !== b && a.x1 === b.x0 && a.z0 === b.z0 && a.z1 === b.z1) {
      a.x1 = b.x1;
      L.splice(q, 1);
      k = -1;
      break;
    }
  }
  return L;
}
function maiorLivre(W, D, B, fundo) {
  const X = [0, W, ...B.flatMap((b) => b.canto || b.h ? [] : [b.x0, b.x1])], Z = [0, D, ...B.flatMap((b) => b.canto || b.h ? [] : [b.z0, b.z1])];
  let m = null, mv = 0;
  for (const x0 of X) for (const x1 of X) for (const z0 of Z) for (const z1 of Z) {
    if (x1 - x0 < 0.8 || z1 - z0 < 0.8 || B.some((b) => !b.canto && !b.h && b.x0 < x1 - 4e-3 && b.x1 > x0 + 4e-3 && b.z0 < z1 - 4e-3 && b.z1 > z0 + 4e-3)) continue;
    const v = (x1 - x0) * (z1 - z0) * (fundo && z1 > D - 0.02 ? 1.35 : 1);
    if (v > mv) {
      mv = v;
      m = { x0, x1, z0, z1 };
    }
  }
  return m || { x0: 0, x1: W, z0: 0, z1: D };
}
var lim2 = (x, a, b) => Math.max(a, Math.min(b, x));
var nomeP = (q) => ({ fun: "parede de cima da planta", dir: "parede da direita", tras: "parede de baixo da planta", esq: "parede da esquerda" })[q];
var semente = (s) => {
  let h = 7;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return h % 997;
};
var marcaGeo = (im, c) => semente(JSON.stringify([c.W, c.D, c.H || im.pe, c.blocos, vaosDe(im, c).map((f) => [f.parede, f.a, f.b, f.y0, f.y1, f.tipo]), c.estilo, c.zonas, c.juntas])) + 1;
var esqAnda = (w, n) => {
  const vx = w - 6e-3 - 2 * 0.034, L = (vx + (n - 1) * 0.04) / n;
  return correm(n, L - 0.04);
};
var pontos = (W, D, c) => {
  if (W * D < 13) return [c];
  const nx = Math.max(1, Math.round(W / 3)), nz = Math.max(1, Math.round(D / 3)), L = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) L.push([W * (i + 0.5) / nx, D * (j + 0.5) / nz]);
  return L;
};
var planoDe = (c, q) => q.parede === "fun" ? [c.x + q.u, c.z] : q.parede === "tras" ? [c.x + q.u, c.z + c.D] : q.parede === "esq" ? [c.x, c.z + q.u] : [c.x + c.W, c.z + q.u];
var vivos = (im) => {
  const L = im.circuitos || [], V = im.tensao > 200, ped = L.map((c) => c.papel === "geral" ? 2 : c.papel === "chuveiro" && V ? 2 : 1);
  while (ped.reduce((a, b) => a + b, 0) > 12) {
    const i = ped.indexOf(2);
    if (i < 0) break;
    ped[i] = 1;
  }
  return L.slice(0, 12).map((c, i) => ({ n: ped[i], cor: { geral: "dpreta", chuveiro: "dpreta", ar: "dcinza", bancada: "damar" }[c.papel] || "dazul", ic: { geral: "casa", luz: "lamp", chuveiro: "chuva", bancada: "micro", ar: null }[c.papel] === void 0 ? "plug" : { geral: "casa", luz: "lamp", chuveiro: "chuva", bancada: "micro", ar: null }[c.papel], t: "C" + c.In, nome: c.nome }));
};
function aguaDe(c, base, g) {
  const v = (p) => {
    if (!p) return null;
    const q = gVao(p.parede, p.u, p.u, c.W, c.D, g);
    return { parede: q.parede, u: q.a };
  };
  const a = c.agua;
  if (!a) return void 0;
  if (base === "cozinha") return a.pia ? v(a.pia) : a.parede ? v(a) : void 0;
  return { pia: v(a.pia), chuveiro: v(a.chuveiro), vaso: v(a.vaso) };
}
function vistasDe(proj, furos, blocos, itens, CAT) {
  const { W, D, H } = proj, B = itens.map((i) => {
    const c = CAT[i.o];
    if (!c) return null;
    const [w, h, d] = c.poses?.[i.pose]?.dim || c.dim, k = Math.abs(Math.cos(i.r || 0)), s = Math.abs(Math.sin(i.r || 0)), a = (w * k + d * s) / 2, b = (w * s + d * k) / 2, y = c.apoio === "parede" ? i.y - h / 2 : i.y || 0;
    return { x0: i.x - a - 0.28, x1: i.x + a + 0.28, z0: i.z - b - 0.28, z1: i.z + b + 0.28, y0: y, y1: y + h };
  }).filter(Boolean), mau = (x, z) => B.some((b) => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && b.y1 > 1.15 && b.y0 < 1.8) || blocos.some((b) => !b.canto && !(b.h < 1.2) && x > b.x0 - 0.2 && x < b.x1 + 0.2 && z > b.z0 - 0.2 && z < b.z1 + 0.2);
  const L = [], m = Math.min(0.34, W / 2 - 0.05, D / 2 - 0.05), cx = W / 2, cz = D / 2;
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) {
    if (i > 0 && i < 10 && j > 0 && j < 10) continue;
    let x = m + (W - 2 * m) * i / 10, z = m + (D - 2 * m) * j / 10, n = 0;
    while (mau(x, z) && n++ < 8) {
      x += (cx - x) * 0.12;
      z += (cz - z) * 0.12;
    }
    if (mau(x, z)) continue;
    L.push({ x, z, v: Math.hypot(x - cx, z - cz) });
  }
  if (!L.length) L.push({ x: cx, z: Math.max(0.3, D * 0.8), v: 0 });
  L.sort((a, b) => b.v - a.v);
  const sel = [];
  for (const p of L) {
    if (sel.every((q) => Math.hypot(p.x - q.x, p.z - q.z) > Math.min(W, D) * 0.75)) sel.push(p);
    if (sel.length >= 3) break;
  }
  const ent = furos.find((f) => f.entrada) || furos.find((f) => !JAN.test(f.tipo));
  if (ent) {
    const u = (ent.a + ent.b) / 2, e = ent.parede === "fun" ? [u, 0] : ent.parede === "tras" ? [u, D] : ent.parede === "esq" ? [0, u] : [W, u];
    sel.sort((a, b) => Math.hypot(a.x - e[0], a.z - e[1]) - Math.hypot(b.x - e[0], b.z - e[1]));
  }
  const olha = (p) => {
    const dx = cx - p.x, dz = cz - p.z, l = Math.hypot(dx, dz) || 1, k = Math.min(1.6, l + 0.6);
    return [p.x + dx / l * k * 1.6, 0.78, p.z + dz / l * k * 1.6];
  };
  const N = ["Da entrada", "Do outro canto", "De lado"];
  const pes = { sofa: 3, tv: 2, bancada: 3, cozinha: 3, cama: 3, mesa: 1.5, ilha: 2, geladeira: 1, fogao: 1 }, I = itens.map((i) => {
    const c = CAT[i.o];
    return c && { x: i.x, z: i.z, k: /^(bal|pen)_/.test(i.o) ? 3 : pes[c.classe] || pes[c.cat] || 0.25 };
  }).filter(Boolean);
  let ge = null;
  const reta = (p, q) => !blocos.some((b) => {
    if (b.canto || b.h < 1.2) return false;
    for (let t = 0.05; t < 0.97; t += 0.06) {
      const x = p.x + (q.x - p.x) * t, z = p.z + (q.z - p.z) * t;
      if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1) return true;
    }
    return false;
  });
  if (I.length) for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12; j++) {
    const p = { x: m + (W - 2 * m) * i / 12, z: m + (D - 2 * m) * j / 12 };
    if (mau(p.x, p.z) || B.some((b) => p.x > b.x0 && p.x < b.x1 && p.z > b.z0 && p.z < b.z1 && b.y1 > 0.75 && b.y1 <= 1.15)) continue;
    for (let a = 0; a < 24; a++) {
      const g = a / 24 * Math.PI * 2, dx = Math.sin(g), dz = Math.cos(g);
      let v = 0, far = 0;
      for (const q of I) {
        const x = q.x - p.x, z = q.z - p.z, l = Math.hypot(x, z);
        if (l < 0.9) continue;
        const co = (x * dx + z * dz) / l;
        if (co < 0.82 || !reta(p, q)) continue;
        v += q.k * (co - 0.62) * Math.min(1, l / 2);
        far = Math.max(far, l * co);
      }
      for (const b of B) {
        const fx = p.x + dx * 0.55, fz = p.z + dz * 0.55;
        if (b.y1 > 1.1 && fx > b.x0 + 0.2 && fx < b.x1 - 0.2 && fz > b.z0 + 0.2 && fz < b.z1 - 0.2) v -= 6;
      }
      v += Math.min(far, 4) * 0.5;
      if (!ge || v > ge.v) ge = { v, p, dx, dz };
    }
  }
  if (ge && W * D > 5) return [{ nome: "Visão geral", p: [+ge.p.x.toFixed(3), 1.55, +ge.p.z.toFixed(3)], a: [+(ge.p.x + ge.dx * 2.2).toFixed(3), 0.95, +(ge.p.z + ge.dz * 2.2).toFixed(3)] }, ...sel.slice(0, 2).map((p, i) => ({ nome: N[i], p: [+p.x.toFixed(3), 1.52, +p.z.toFixed(3)], a: olha(p).map((x) => +x.toFixed(3)) })), { nome: "Vista de cima", p: [W / 2, H + Math.max(W, D) * 1.12, D / 2 + 0.02], a: [W / 2, 0, D / 2] }];
  return [...sel.map((p, i) => ({ nome: N[i], p: [+p.x.toFixed(3), 1.52, +p.z.toFixed(3)], a: olha(p).map((x) => +x.toFixed(3)) })), { nome: "Vista de cima", p: [W / 2, H + Math.max(W, D) * 1.12, D / 2 + 0.02], a: [W / 2, 0, D / 2] }];
}
function vizinhoV(S, im, o, F, pt, Hd, est) {
  const m = new Molde("viz"), h = o.H || im.pe || Hd, [ax, az] = pt(o.x, o.z), [bx, bz] = pt(o.x + o.W, o.z + o.D), x0 = Math.min(ax, bx), x1 = Math.max(ax, bx), z0 = Math.min(az, bz), z1 = Math.max(az, bz), L = { L: 0.35 }, FT = { xa: [], xb: [], za: [], zb: [] };
  for (const f of F) FT[{ fun: "zb", tras: "za", esq: "xb", dir: "xa" }[f.parede]].push(f);
  const par = (k, o0, u, len, cd) => m.plano("par", o0, u, [0, h, 0], { res: 0.12, furos: FT[k].map((f) => {
    const [a, b] = cd(f);
    return [Math.max(0, Math.min(a, b)), f.y0 || 0, Math.min(len, Math.max(a, b)), f.y1];
  }) });
  const BL = (o.blocos || []).filter((b) => !b.canto).map((b) => {
    const [p, q] = pt(o.x + b.x0, o.z + b.z0), [r, s] = pt(o.x + b.x1, o.z + b.z1);
    return { x0: Math.min(p, r), x1: Math.max(p, r), z0: Math.min(q, s), z1: Math.max(q, s), h: b.h };
  }), BI = BL.filter((b) => !b.h);
  if (BI.length) {
    const w = x1 - x0, d = z1 - z0;
    m.plano("piso", [x0, 0, z1], [w, 0, 0], [0, 0, -d], { res: 0.12, furos: BI.map((b) => [b.x0 - x0, z1 - b.z1, b.x1 - x0, z1 - b.z0]) });
    m.plano("teto", [x0, h, z0], [w, 0, 0], [0, 0, d], { res: 0.12, furos: BI.map((b) => [b.x0 - x0, b.z0 - z0, b.x1 - x0, b.z1 - z0]) });
    const V = [];
    for (const [k, f] of Object.entries(FT).flatMap(([k2, L2]) => L2.map((f3) => [k2, f3]))) V.push([k, f]);
    const tem = (k, f) => {
      const S_ = Math.abs;
      const v = f.parede === "fun" ? (f.rec || 0) - (f.esp || S.e) : f.parede === "tras" ? S.D - (f.rec || 0) + (f.esp || S.e) : f.parede === "esq" ? (f.rec || 0) - (f.esp || S.e) : S.W - (f.rec || 0) + (f.esp || S.e);
      void S_;
      return v;
    };
    const E1 = 0.012, lado = (k, v, a, b, tapa) => {
      const F2 = V.filter((q) => q[0] === k && Math.abs(tem(k, q[1]) - v) < 0.06).map((q) => [q[1].a, q[1].y0 || 0, q[1].b, q[1].y1]), L0 = b - a;
      if (L0 < 0.02) return;
      const inv = k === "zb" || k === "xa", cd = ([p, y, q, Y]) => {
        const [r, s] = inv ? [b - q, b - p] : [p - a, q - a];
        return [Math.max(0, r), y, Math.min(L0, s), Y];
      };
      const [o0, u] = k === "za" ? [[a, 0, v], [L0, 0, 0]] : k === "zb" ? [[b, 0, v], [-L0, 0, 0]] : k === "xa" ? [[v, 0, b], [0, 0, -L0]] : [[v, 0, a], [0, 0, L0]];
      m.plano("par", o0, u, [0, h, 0], { res: 0.12, furos: [...F2, ...tapa.map(([p, q]) => [p, 0, q, h])].map(cd).filter((f) => f[2] - f[0] > 0.01) });
    };
    lado("za", z0, x0, x1, BI.filter((b) => b.z0 < z0 + E1).map((b) => [b.x0, b.x1]));
    lado("zb", z1, x0, x1, BI.filter((b) => b.z1 > z1 - E1).map((b) => [b.x0, b.x1]));
    lado("xa", x0, z0, z1, BI.filter((b) => b.x0 < x0 + E1).map((b) => [b.z0, b.z1]));
    lado("xb", x1, z0, z1, BI.filter((b) => b.x1 > x1 - E1).map((b) => [b.z0, b.z1]));
    for (const b of BI) {
      if (b.z1 < z1 - E1) lado("za", b.z1, b.x0, b.x1, []);
      if (b.z0 > z0 + E1) lado("zb", b.z0, b.x0, b.x1, []);
      if (b.x1 < x1 - E1) lado("xa", b.x1, b.z0, b.z1, []);
      if (b.x0 > x0 + E1) lado("xb", b.x0, b.z0, b.z1, []);
    }
  } else {
    m.face("piso", [x0, 0, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], L);
    m.face("teto", [x0, h, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], L);
    par("za", [x0, 0, z0], [x1 - x0, 0, 0], x1 - x0, (f) => [f.a - x0, f.b - x0]);
    par("zb", [x1, 0, z1], [x0 - x1, 0, 0], x1 - x0, (f) => [x1 - f.a, x1 - f.b]);
    par("xa", [x0, 0, z1], [0, 0, z0 - z1], z1 - z0, (f) => [z1 - f.a, z1 - f.b]);
    par("xb", [x1, 0, z0], [0, 0, z1 - z0], z1 - z0, (f) => [f.a - z0, f.b - z0]);
  }
  if (!BI.length) for (const [p, d] of [[[(x0 + x1) / 2, 0.04, z0 + 6e-3], [x1 - x0, 0.08, 0.012]], [[(x0 + x1) / 2, 0.04, z1 - 6e-3], [x1 - x0, 0.08, 0.012]], [[x0 + 6e-3, 0.04, (z0 + z1) / 2], [0.012, 0.08, z1 - z0]], [[x1 - 6e-3, 0.04, (z0 + z1) / 2], [0.012, 0.08, z1 - z0]]]) {
    const q = F.some((f) => {
      const v = { fun: Math.abs(p[2] - z1) < 0.02, tras: Math.abs(p[2] - z0) < 0.02, esq: Math.abs(p[0] - x1) < 0.02, dir: Math.abs(p[0] - x0) < 0.02 }[f.parede];
      return v;
    });
    if (!q) m.caixa("rod", d, p, { r: 2e-3, gi: false });
  }
  const mats = {}, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  (est?.itens || []).map((i) => ({ i, c: est.CAT[i.o] })).filter((q) => q.c && q.c.apoio !== "teto").map((q) => ({ ...q, v: q.c.dim[0] * q.c.dim[1] * q.c.dim[2] })).sort((a, b) => b.v - a.v).slice(0, 9).forEach(({ i, c }, n2) => {
    const [w, al, d] = c.poses?.[i.pose]?.dim || c.dim, [px, pz] = est.plano(i.x, i.z), [qx, qz] = pt(px, pz), cor = typeof i.c === "string" && /^#/.test(i.c) ? i.c : c.cores?.[0]?.c || "#9a958c", k = "v" + n2;
    mats[k] = { cor, rug: 0.8, det: /sofa|cama|polt/.test(i.o) ? "linho" : "pintura" };
    const y = c.apoio === "parede" ? i.y - al / 2 : i.y || 0, r = (i.r || 0) + est.giro - est.meu;
    m.em(qx, y, qz, () => {
      if (/^(sofa|polt)/.test(i.o)) {
        m.caixa(k, [w, al * 0.48, d], [0, al * 0.26, 0], { r: 0.05, s: 4, L: 0.25 });
        m.caixa(k, [w, al * 0.55, d * 0.26], [0, al * 0.7, -d * 0.36], { r: 0.07, s: 4, L: 0.25 });
        for (const s of [-1, 1]) m.caixa(k, [w * 0.09, al * 0.62, d * 0.94], [s * w * 0.455, al * 0.36, 0], { r: 0.05, s: 4, L: 0.25 });
      } else m.caixa(k, [w, al, Math.max(0.012, d)], [0, al / 2, c.apoio === "parede" ? d / 2 : 0], { r: Math.min(0.03, al * 0.2, d * 0.2), s: 3, L: 0.25 });
    }, [0, r, 0]);
  });
  const LZ = BI.length && o.zonas?.length ? o.zonas.map((z) => pt(o.x + (z.x0 + z.x1) / 2, o.z + (z.z0 + z.z1) / 2)) : null, n = LZ ? LZ.length : Math.max(1, Math.round(o.W * o.D / 12)), lg = x1 - x0 > z1 - z0;
  for (let i = 0; i < n; i++) {
    const x = LZ ? LZ[i][0] : lg ? x0 + (x1 - x0) * (i + 0.5) / n : cx, z = LZ ? LZ[i][1] : lg ? cz : z0 + (z1 - z0) * (i + 0.5) / n;
    m.luz({ tipo: 0, g: 7, p: [x, h - 0.02, z], u: [0.15, 0, 0], v: [0, 0, 0.15], n: [0, -1, 0], c: [22, 22.4, 22.8], area: 0.09, r: 0.01 });
    m.caixa("lamp", [0.3, 0.012, 0.3], [x, h - 8e-3, z], { r: 3e-3, gi: false });
  }
  return fechaCom(m, { piso: est?.piso || { ...PISOS.porc_claro.mat(null), planar: 0 }, par: est?.parede || MAT.branco, teto: MAT.gesso, rod: MAT.branco_fosco, lamp: { cor: "#fff", rug: 0.6, emi: "#ffffff", emiI: 12, grupo: 7 }, ...mats });
}

export {
  giroDe,
  geraAmb,
  marcaGeo,
  vivos
};
