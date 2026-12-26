import {
  PAPEL
} from "./c_regras_energia.js";

// v2/js/casa/planta.js
var QUADRO = [0, 1.81, 2.669];
var LAJE = 2.62;
var CENTRO = [-0.35, 1, 1, 9.4];
var laje = LAJE;
var CASA = [
  { id: "sala", nome: "Sala", x: 0, z: 0, W: 3.04, D: 3.3, luz: [1.32, 1.55], t: [[1.73, 0.38, 0, 4, "abaixo do painel"], [3.04, 0.38, 1.17, 4, "atrás do espelho"], [2.68, 0.38, 3.3, 4, "embaixo da mesa"], [1.9, 0.3, 3.3, 4, "atrás da cortina"], [3.04, 2.17, 0.65, 3, "ar-condicionado"]], vaos: [["f", 0.219, 0.96], ["e", 1.03, 1.84], ["t", 0.085, 0.915]] },
  { id: "cozinha", nome: "Cozinha", x: -1.687, z: 0.88, W: 1.55, D: 2.12, luz: [0.775, 1.06], t: [[0, 0.55, 0.3, 6, "atrás do fogão"], [1.15, 0.38, 0, 6, "perto da lixeira"], [0, 1.05, 1, 5, "bancada"], [0, 1.2, 1.93, 5, "perto das louças"], [1.55, 0.12, 1.42, 6, "atrás da geladeira"]], vaos: [["d", 0.155, 0.955]] },
  { id: "banheiro", nome: "Banheiro", x: -1.802, z: -0.77, W: 1.67, D: 1.52, luz: [0.83, 0.76], t: [[0, 1.6, 0.98, 8, "na espelheira"], [1.3, 2.15, 0, 1, "chuveiro"]], vaos: [["d", 0.83, 1.43]] },
  { id: "quarto", nome: "Quarto", x: 0.17, z: -3.032, W: 2.96, D: 2.9, luz: [1.48, 1.45], t: [[2.71, 0.8, 0, 7, "ao lado da cama"], [2.96, 0.8, 0.25, 7, "na cabeceira"], [0, 1.8, 1.78, 7, "alta, perto da porta"], [2.96, 0.445, 2.53, 7, "embaixo do nicho"]], vaos: [["t", 0.05, 0.79], ["e", 0.14, 0.84]] },
  { id: "lavanderia", nome: "Lavanderia", x: -1.56, z: -2.92, W: 1.6, D: 1.55, luz: [1.05, 0.98], t: [[0.98, 0.72, 1.55, 7, "da máquina de lavar"]], vaos: [["d", 0.028, 0.728]] },
  { id: "corredor", nome: "Corredor", x: -4.35, z: 3.432, W: 7.52, D: 1.55, luz: [1.55, 0.775], t: [], vaos: [["f", 4.435, 5.265], ["e", 0, 1.55]] }
];
var CORES_CIRC = ["#ffffff", "#ff5a4d", "#ffd84d", "#59d5ff", "#ff9a3d", "#7ddc6f", "#c792ff", "#ff7ac2", "#5fe3c0", "#b8e986", "#8fa8ff", "#ffb3a7"];
var MINHA_ = JSON.parse(JSON.stringify(CASA));
function usaPlanta(im, vaosDe) {
  if (!im) {
    CASA.splice(0, CASA.length, ...MINHA_);
    QUADRO.splice(0, 3, 0, 1.81, 2.669);
    CENTRO.splice(0, 4, -0.35, 1, 1, 9.4);
    laje = LAJE;
    return;
  }
  const Q = { fun: "f", tras: "t", esq: "e", dir: "d" }, V = im.papel?.vale || {};
  laje = im.pe + 0.02;
  const no = (c, p, u) => p === "fun" ? [u, 0] : p === "tras" ? [u, c.D] : p === "esq" ? [0, u] : [c.W, u];
  CASA.splice(0, CASA.length, ...im.comodos.map((c) => ({ id: im.id + "." + c.id, nome: c.nome, x: c.x, z: c.z, W: c.W, D: c.D, luz: c.luzes?.[0] ? [c.luzes[0].x, c.luzes[0].z] : [c.W / 2, c.D / 2], t: (c.tomadas || []).map((t) => {
    const [x, z] = no(c, t.parede, t.u), ar = t.y > 1.9, ch = /chuveiro/.test(t.nome || "");
    return [x, t.y, z, ch ? im.papel.chuveiro : ar ? im.papel.ar : c.tipo === "cozinha" && t.y > 0.8 ? im.papel.bancada : V[c.id] ?? 1, t.nome || ""];
  }), vaos: vaosDe(im, c).filter((f2) => f2.y1 > 1.7 && (f2.y0 || 0) < 0.1).map((f2) => [Q[f2.parede], f2.a, f2.b, f2.rec || 0]) })));
  const q = im.quadro, k = q && im.comodos.find((c) => c.id === q.comodo);
  if (k) {
    const [x, z] = no(k, q.parede, q.u);
    QUADRO.splice(0, 3, k.x + x, q.y, k.z + z);
  }
  const X = im.comodos.flatMap((c) => [c.x, c.x + c.W]), Z = im.comodos.flatMap((c) => [c.z, c.z + c.D]), a = Math.min(...X), b = Math.max(...X), e = Math.min(...Z), f = Math.max(...Z);
  CENTRO.splice(0, 4, (a + b) / 2, 1, (e + f) / 2, Math.max(4, Math.hypot(b - a, f - e) * 1.06));
}
function caminhos() {
  const L = [], n = {};
  for (const c of CASA) {
    const poe = (X, y, Z, i, nome) => {
      n[i] = (n[i] || 0) + 1;
      const s = (i - 4.5) * 0.035, l = laje + i * 0.016, q = [QUADRO[0] - 0.05, QUADRO[1], QUADRO[2] + s];
      L.push({ i, comodo: c.id, nome, fim: [X, y, Z], pts: [q, [q[0], l, q[2]], [X + s * 0.6, l, q[2]], [X + s * 0.6, l, Z], [X, y, Z]] });
    };
    poe(c.x + c.luz[0], laje - 0.14, c.z + c.luz[1], PAPEL.luz, "luz");
    for (const [x, y, z, i, nm] of c.t) poe(c.x + x, y, c.z + z, i, nm);
  }
  return L;
}

export {
  QUADRO,
  LAJE,
  CENTRO,
  CASA,
  CORES_CIRC,
  MINHA_,
  usaPlanta,
  caminhos
};
