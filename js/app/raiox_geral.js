import {
  MATS,
  dobra
} from "./c_regras_eletrica.js";
import "./c_sala_casca.js";
import "./c_luz_motor.js";
import {
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_vida.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_luz_wasm.js";
import {
  QUADRO
} from "./c_casa_planta.js";
import {
  CIRC,
  PAPEL
} from "./c_regras_energia.js";
import "./c_luz_vizinhas.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/raiox_geral.js
var E = 0.055;
var num = (x) => String(x).replace(".", ",");
var raioxDe = (proj, desl, extra = {}) => () => {
  const QUADRO2 = extra.quadro || QUADRO, m = new Molde("raiox"), info = [], trajetos = [], W = proj.W, D = proj.D, H = proj.HL || proj.H, laje = H + 0.1, G = { gi: false, reto: true }, q = [QUADRO2[0] - desl[0], QUADRO2[1], QUADRO2[2] - desl[1]], usa = /* @__PURE__ */ new Set();
  const liga = (id, i, S, pts0, txt, ret) => {
    usa.add(i);
    const pts = dobra(pts0);
    m.tubo("rx_existe", pts, 0.0125, { ...G, lados: 12, tampa: false });
    trajetos.push({ id, circ: "D" + i, fios: (ret ? ["fase", "retorno", "neutro"] : ["fase", "neutro", "terra"]).map((f, k) => {
      const a = k / 3 * Math.PI * 2, o = 52e-4, p = pts.map((p2) => [p2[0] + Math.cos(a) * o, p2[1] + Math.cos(a) * o * 0.3, p2[2] + Math.sin(a) * o]);
      m.tubo("rx_" + f, p, S > 2 ? 21e-4 : 16e-4, { ...G, lados: 6 });
      return { cor: f, pts: p };
    }) });
    info.push({ id, p: pts[pts.length >> 1], certeza: "DEDUZIDO", txt: `${txt}. ${CIRC[i].nome}, disjuntor de ${CIRC[i].In} A, ${num(S)} mm²` });
  };
  const lim = (v, a, b) => Math.max(a, Math.min(b, v)), ex = lim(q[0], -0.25, W + 0.25), ez = lim(q[2], -0.25, D + 0.25), caixas = [];
  let n = 0;
  for (const t of proj.tomadas) {
    const i = t.ci ?? +t.circ, s = (n++ - 2) * 0.045, lat = t.parede === "fun" || t.parede === "tras", P = t.parede === "fun" ? [t.x, t.y, -E] : t.parede === "tras" ? [t.x, t.y, D + E] : t.parede === "dir" ? [W + E, t.y, t.z] : [-E, t.y, t.z], A = [ex, laje + n * 4e-3, ez + s];
    liga("t" + t.id, i, t.S || (CIRC[i].In > 20 ? 4 : 2.5), lat ? [A, [ex, A[1], P[2]], [P[0], A[1], P[2]], P] : [A, [P[0], A[1], A[2]], [P[0], A[1], P[2]], P], "Alimenta a " + t.nome);
    const c = lat ? [0.055, 0.1, 0.045] : [0.045, 0.1, 0.055], B = P.map((v, k) => k === 1 ? v : v);
    m.caixa("rx_cx", c, B, { gi: false, r: 4e-3 });
    caixas.push({ id: t.id, p: P, bocas: t.bocas || 1, circ: "D" + i });
    info.push({ id: t.id, p: P, certeza: "VISTO", txt: t.nome[0].toUpperCase() + t.nome.slice(1) + `, ${t.bocas || 1} ${t.bocas > 1 ? "bocas" : "boca"}, 127 V, direto do quadro` });
  }
  const L = proj.lampada;
  if (L) {
    liga("luz", PAPEL.luz, 1.5, [[ex, laje + 0.03, ez - 0.16], [L.x, laje + 0.03, ez - 0.16], [L.x, laje + 0.03, L.z], [L.x, H + 0.01, L.z]], "Luz do teto");
    const it = extra.interruptor;
    if (it) {
      const P = it.parede === "dir" ? [W + E, it.y, it.z] : it.parede === "esq" ? [-E, it.y, it.z] : it.parede === "fun" ? [it.x, it.y, -E] : [it.x, it.y, D + E];
      liga("int", PAPEL.luz, 1.5, [[L.x, laje + 0.03, L.z], /dir|esq/.test(it.parede) ? [P[0], laje + 0.03, L.z] : [L.x, laje + 0.03, P[2]], [P[0], laje + 0.03, P[2]], P], "Descida do interruptor", true);
      m.caixa("rx_cx", /dir|esq/.test(it.parede) ? [0.045, 0.1, 0.055] : [0.055, 0.1, 0.045], P, { gi: false, r: 4e-3 });
    }
  }
  const canos = [];
  for (const a of extra.agua || []) {
    canos.push({ tipo: a.tipo, de: a.de || [], pts: dobra(a.pts, 0.05) });
    m.tubo(a.tipo === "esgoto" ? "rx_esgoto" : a.tipo === "gas" ? "rx_amarela" : "rx_agua", dobra(a.pts, 0.05), a.d / 2, { ...G, lados: 14 });
    info.push({ id: a.id, p: a.pts[0], certeza: a.certeza || "DEDUZIDO", txt: a.txt });
  }
  const disj = Object.fromEntries([...usa].sort((a, b) => a - b).map((i) => ["D" + i, { In: CIRC[i].In, i, nome: i === PAPEL.luz ? "Luz" : CIRC[i].o[0].toUpperCase() + CIRC[i].o.slice(1) }]));
  return feito(m, MATS, { info, trajetos, caixas, canos, disj, aviso: "Caminho mais provável dos fios. Toque em um fio, caixa ou cano." });
};
export {
  raioxDe
};
