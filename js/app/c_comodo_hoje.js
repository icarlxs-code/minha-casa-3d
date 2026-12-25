import {
  esquenta
} from "./c_regras_energia.js";

// v2/js/comodo/hoje.js
var PI = Math.PI;
function montaHoje({ LISTA, PRESOS = [], FIOS = {}, N = {}, MED, amb }) {
  const CAT_ATUAL = {}, ITENS = [], FIXOS = [];
  for (const [k, f, o = {}] of LISTA) {
    const p = o.pos || [0, 0, 0], r = o.rot || 0;
    if (PRESOS.includes(k) || FIOS[k]) {
      FIXOS.push({ k, f, pos: p, rot: r, de: FIOS[k] || null });
      continue;
    }
    const n = N[k] || { nome: k }, M0 = MED[k] || [[0.1, 0.1, 0.1], [0, 0.05, 0]], M = n.c0 ? [M0[0], n.c0] : M0, solto = M[2] && !n.fixaGiro, [d, c] = solto ? [M[2], [M[3][0] * Math.cos(r) - M[3][2] * Math.sin(r), M[3][1], M[3][0] * Math.sin(r) + M[3][2] * Math.cos(r)]] : M, g = solto ? r : n.gira || 0, lado = Math.abs(Math.sin(g)) > 0.5, par = n.apoio === "parede", C = [c[0], par ? c[1] : 0, par ? 0 : c[2]];
    CAT_ATUAL["at_" + k] = { kg: 1, cat: "meus", oculto: false, amb: [amb], estilos: [], classe: "decor", apoio: "mesa", troca: "objeto", txt: "É seu, medido nas fotos.", ...n, gira: g, dim: n.dim || (lado && !solto ? [d[2], d[1], d[0]] : d), centro: C, faz: async (q2) => f(n.comPose ? q2 : void 0) };
    const s = Math.sin(r), q = Math.cos(r);
    let y = r - g;
    if (y < -PI) y += 2 * PI;
    const it = { id: k, o: "at_" + k, x: +(p[0] + C[0] * q + C[2] * s).toFixed(4), y: +(p[1] + C[1]).toFixed(4), z: +(p[2] - C[0] * s + C[2] * q).toFixed(4), r: y, real: true };
    if (o.sobre) it.sobre = o.sobre;
    if (o.ab) it.ab = o.ab;
    if (o.on === false) it.on = false;
    ITENS.push(it);
  }
  for (const i of ITENS) if (i.on == null && esquenta(CAT_ATUAL[i.o])) i.on = false;
  return { CAT_ATUAL, ITENS, FIXOS };
}
var frios = (CAT, E) => E.map((s) => ({ ...s, estado: { ...s.estado, itens: s.estado.itens.map((i) => i.on == null && esquenta(CAT[i.o]) ? { ...i, on: false } : i) } }));

export {
  montaHoje,
  frios
};
