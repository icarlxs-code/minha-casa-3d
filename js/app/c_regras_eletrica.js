import {
  S,
  TOMADAS
} from "./c_sala_casca.js";
import {
  feito
} from "./c_pecas_marcas.js";
import {
  Molde
} from "./c_nucleo_malha.js";

// v2/js/regras/eletrica.js
var MEDIDO = { L: 3.04, C: 3.3, fonte: "medido pelo dono no app do iPhone" };
var IZ = {
  2: { 1.5: 17.5, 2.5: 24, 4: 32, 6: 41, 10: 57, 16: 76, 25: 101 },
  3: { 1.5: 15.5, 2.5: 21, 4: 28, 6: 36, 10: 50, 16: 68, 25: 89 }
};
var SECOES = [1.5, 2.5, 4, 6, 10, 16, 25];
var DISJ = [6, 10, 13, 16, 20, 25, 32, 40, 50, 63];
var OHM_KM = { 1.5: 14.5, 2.5: 8.87, 4: 5.52, 6: 3.69, 10: 2.19, 16: 1.38, 25: 0.87 };
var DIAM = { 1.5: 3, 2.5: 3.5, 4: 4.2, 6: 4.7, 10: 6, 16: 7, 25: 8.7 };
var DUTOS = [{ pol: '1/2"', dn: 20, int: 16 }, { pol: '3/4"', dn: 25, int: 21 }, { pol: '1"', dn: 32, int: 26.4 }, { pol: '1.1/4"', dn: 40, int: 34 }];
var fAgrup = (n) => n <= 1 ? 1 : { 2: 0.8, 3: 0.7, 4: 0.65, 5: 0.6, 6: 0.57, 7: 0.54, 8: 0.52 }[n] ?? (n <= 11 ? 0.5 : n <= 15 ? 0.45 : n <= 19 ? 0.41 : 0.38);
var fTemp = (t) => t <= 25 ? 1.06 : t <= 30 ? 1 : t <= 35 ? 0.94 : t <= 40 ? 0.87 : t <= 45 ? 0.79 : 0.71;
function luzVA(area) {
  return area <= 6 ? 100 : 100 + 60 * Math.floor((area - 6) / 4 + 1e-9);
}
function tugMin(tipo, area, per) {
  if (tipo === "banheiro") return { n: 1, va: 600, regra: "1 ponto junto ao lavatório" };
  if (tipo === "cozinha") {
    const n2 = Math.max(2, Math.ceil(per / 3.5 - 1e-9));
    return { n: n2, va: Math.min(n2, 3) * 600 + Math.max(0, n2 - 3) * 100, regra: "1 a cada 3,5 m ou fração; 2 tomadas acima da bancada" };
  }
  if (tipo === "externa") return { n: 1, va: 100, regra: "1 ponto" };
  if (area <= 6) return { n: 1, va: 100, regra: "1 ponto até 6 m²" };
  const n = Math.ceil(per / 5 - 1e-9);
  return { n, va: n * 100, regra: "1 a cada 5 m ou fração" };
}
function comodo(c) {
  const area = c.L * c.C, per = 2 * (c.L + c.C);
  return { ...c, area, per, luz: luzVA(area), tug: tugMin(c.tipo, area, per) };
}
var corrente = (va, V, tri) => va / (tri ? V * Math.sqrt(3) : V);
var quedaPct = (I, L, S2, V, tri) => (tri ? Math.sqrt(3) : 2) * I * L * OHM_KM[S2] / 1e3 / V * 100;
function dimensiona({ va, V, L, uso, agr = 1, temp = 35, tri = false, inMin = 0, quedaMax = 3 }) {
  const IB = corrente(va, V, tri), fa = fAgrup(agr), ft = fTemp(temp), smin = uso === "luz" ? 1.5 : 2.5;
  const In = DISJ.find((d) => d >= Math.max(IB, inMin) - 1e-9);
  if (!In) return { ok: false, erro: "carga acima da faixa de disjuntores previstos" };
  for (const S2 of SECOES) {
    if (S2 < smin) continue;
    const Iz = IZ[tri ? 3 : 2][S2] * fa * ft, dv = quedaPct(IB, L, S2, V, tri);
    if (In <= Iz && dv <= quedaMax) return { ok: true, IB, In, S: S2, IzTab: IZ[tri ? 3 : 2][S2], fa, ft, Iz, I2: 1.45 * In, limI2: 1.45 * Iz, dv, PE: S2 <= 16 ? S2 : 16 };
  }
  return { ok: false, erro: "nenhuma seção até 25 mm² atende" };
}
var confere = (r) => !!r.ok && r.IB <= r.In && r.In <= r.Iz && r.I2 <= r.limI2 + 1e-9;
function eletroduto(secoes) {
  const area = secoes.reduce((s, x) => s + Math.PI * DIAM[x] ** 2 / 4, 0), n = secoes.length, lim = n === 1 ? 0.53 : n === 2 ? 0.31 : 0.4;
  const d = DUTOS.find((d2) => area <= lim * Math.PI * d2.int ** 2 / 4);
  return d ? { ...d, n, area, lim, taxa: area / (Math.PI * d.int ** 2 / 4) } : { n, area, lim, erro: "dividir em dois eletrodutos" };
}
var reserva = (n) => n <= 6 ? 2 : n <= 12 ? 3 : n <= 30 ? 4 : Math.ceil(0.15 * n);
function equilibra(circ) {
  const ord = [...circ].sort((a, b) => b.va - a.va), op = (c) => c.polos === 1 ? [[0], [1], [2]] : [[0, 1], [1, 2], [0, 2]];
  let melhor = null;
  const vai = (i, f, esc) => {
    if (melhor && Math.max(...f) > melhor.max + 1e-6) return;
    if (i === ord.length) {
      const max = Math.max(...f), dif = max - Math.min(...f);
      if (!melhor || max < melhor.max - 1e-6 || dif < melhor.dif - 1e-6) melhor = { max, dif, f: [...f], esc: [...esc] };
      return;
    }
    for (const o of op(ord[i])) {
      const g = [...f];
      o.forEach((k) => g[k] += ord[i].va / o.length);
      esc.push(o);
      vai(i + 1, g, esc);
      esc.pop();
    }
  };
  vai(0, [0, 0, 0], []);
  const fase = {};
  ord.forEach((c, i) => fase[c.id] = melhor.esc[i].map((k) => "ABC"[k]).join("+"));
  return { fase, va: melhor.f, desvio: melhor.dif / melhor.max };
}
var demTUG = (va) => {
  const t = [0.86, 0.75, 0.66, 0.59, 0.52, 0.45, 0.4, 0.35, 0.31, 0.27];
  return va > 1e4 ? 0.24 : t[Math.max(0, Math.ceil(va / 1e3) - 1)];
};
var demTUE = (n) => [1, 1, 1, 0.84, 0.76, 0.7, 0.65, 0.6, 0.57, 0.54, 0.52][Math.min(n, 10)];
function projeta(casa) {
  const V1 = casa.sistema.fn, V2 = casa.sistema.ff, por220 = V1 === 220, temp = casa.temp ?? 35;
  const comodos = casa.comodos.map(comodo);
  const circuitos = casa.circuitos.map((c) => {
    const polos = c.v === "FF" && !por220 ? 2 : 1, V = polos === 2 ? V2 : V1;
    const d = dimensiona({ va: c.va, V, L: c.L, uso: c.uso, agr: c.agr ?? 2, temp, inMin: c.inMin ?? 0 });
    return { ...c, V, polos, ...d, confere: confere(d) };
  });
  const eq = equilibra(circuitos);
  circuitos.forEach((c) => c.fase = eq.fase[c.id]);
  const soma = (l) => l.reduce((s, c) => s + c.va, 0), tues = circuitos.filter((c) => c.tue), luzTug = soma(circuitos.filter((c) => !c.tue)), tue = soma(tues);
  const fd1 = demTUG(luzTug), fd2 = demTUE(tues.length), dem = luzTug * fd1 + tue * fd2, Idem = dem / (3 * V1);
  const Ifase = Math.max(...eq.va) / V1;
  const geral = casa.geral ?? DISJ.find((d) => d >= Math.max(40, Ifase)), sg = SECOES.find((S2) => IZ[3][S2] * fTemp(temp) >= geral);
  const mods = [{ nome: "Disjuntor geral", tipo: `C${geral} tripolar`, m: 3 }, { nome: "DPS", tipo: `4 × classe II, Uc ${por220 ? 275 : 175} V`, m: 4 }];
  for (const g of casa.drs) {
    const polos = por220 && g.polos === 2 ? 2 : g.polos;
    mods.push({ nome: g.nome, tipo: `IDR ${polos}P ${g.In} A, 30 mA, tipo A`, m: polos, dr: g.id });
    circuitos.filter((c) => c.dr === g.id).forEach((c) => mods.push({ nome: `${c.id} ${c.nome}`, tipo: `${c.curva}${c.In} ${c.polos === 2 ? "bipolar" : "monopolar"}`, m: c.polos, circ: c.id, dr: g.id }));
  }
  const usados = mods.reduce((s, m) => s + m.m, 0), res = reserva(circuitos.length);
  const avisos = circuitos.filter((c) => !c.confere).map((c) => `${c.id}: ${c.erro ?? "não atende IB ≤ In ≤ Iz"}`);
  if (Ifase > geral) avisos.push("Demanda acima do disjuntor geral");
  for (const p of casa.pontos.filter((p2) => p2.risco)) avisos.unshift(`RISCO IMEDIATO ${p.id}: ${p.txt}`);
  return { comodos, circuitos, fases: eq, pontos: casa.pontos, demanda: { luzTug, fd1, tue, fd2, total: luzTug + tue, dem, Idem, Ifase }, entrada: { tipo: "trifásico", geral, S: sg }, qdc: { mods, usados, reserva: res, min: usados + res }, avisos, falta: casa.falta ?? [] };
}
var P = (id, tipo, parede, p, y, certeza, txt, x = {}) => ({ id, tipo, parede, p, y, certeza, txt, ...x });
var tm = (id) => TOMADAS.find((t) => t.id === id);
var [t1, t2, t5] = ["painel", "quebrada", "janela"].map(tm);
var r2 = (v) => Math.round(v * 1e3) / 1e3;
var PONTOS = [
  P("S1", "tug", "fun", t1.x, t1.y, "VISTO", "Placa com 4 tomadas, sob o painel, 2 em uso", { bocas: 4, uso: 2, circ: "C3", ea: 0.01 }),
  P("S2", "caixa", "fun", t2.x, t2.y, "VISTO", "Tampa cega furada, eletroduto amarelo aparente", { bocas: 0, circ: "C3", ea: 0.01 }),
  P("S3", "inter", "tras", S.interruptor.x, S.interruptor.y, "VISTO", "Interruptor com placa de 3 módulos", { circ: "C1", ea: 0.02 }),
  // caixa aberta atrás da mesa: posição tirada das fotos novas pelo rodapé (9,4 cm) e pelo canto. Era S4 (tomada dita) + S6 (cabos soltos)
  P("S4", "caixa", "dir", r2(S.D - 0.33), 0.45, "VISTO", "Caixa 4x2 sem tampa, 3 pontas de cobre exposto e 2 cabos de rede juntos. Não tocar", {
    bocas: 0,
    circ: "C4",
    ea: 0.05,
    tam: "4x2",
    risco: "imediato",
    acao: ["Desligar o disjuntor geral", "Não tocar nos fios nem usar a mesa ali", "Eletricista mede, isola cada ponta com conector e fecha com tampa cega", "Rede sai para caixa e eletroduto próprios"],
    fios: [{ cor: "amarelo", ponta: "cobre exposto" }, { cor: "verde", ponta: "cobre exposto, fita velha" }, { cor: "branco ou transparente", ponta: "cobre exposto, fita velha" }],
    rede: 2
  }),
  P("S5", "tug", "tras", t5.x, t5.y, "DITO", "Tomada sob a janela, atrás da cortina", { bocas: 2, circ: "C4", ea: 0.3 }),
  P("S7", "luz", "teto", S.luz.x, S.H, "VISTO", "Luminária LED quadrada de 17,4 cm", { z: S.luz.z, circ: "C1", ea: 0.01 }),
  P("R1", "tug", "fun", S.painel.x, 1.3, "RECOMENDADO", "Placa 4x4 atrás da TV", { bocas: 4, circ: "C3" }),
  P("R2", "tug", "esq", r2(S.C.b + 0.25), 0.3, "RECOMENDADO", "Tomada dupla ao lado do sofá", { bocas: 2, circ: "C4" }),
  P("R3", "tug", "dir", r2(S.D - 0.33), 1.1, "RECOMENDADO", "Tomada dupla acima da mesa", { bocas: 2, circ: "C4" }),
  P("R4", "tug", "dir", 1, 0.3, "RECOMENDADO", "Tomada dupla no meio da parede do espelho", { bocas: 2, circ: "C4" }),
  P("R5", "tug", "tras", r2(S.W - 0.2), 2.2, "RECOMENDADO", "Tomada alta para cortina motorizada e fita de LED", { bocas: 2, circ: "C4" }),
  P("R6", "tue", "dir", 1.55, 2.15, "RECOMENDADO", "Ponto do ar-condicionado", { bocas: 1, circ: "C5" }),
  P("R8", "sinal", "dir", r2(S.D - 0.48), 0.45, "RECOMENDADO", "Caixa só de rede, com 2 RJ45 e eletroduto próprio", {}),
  P("R7", "inter", "esq", r2(S.C.b + 0.14), 1.1, "RECOMENDADO", "Interruptor paralelo junto à passagem da cozinha", { circ: "C1" })
];
var CASA = {
  sistema: { fn: 127, ff: 220, certeza: "INFORMADO PELO DONO", nota: "casa toda em 127 V; número de fases a medir" },
  temp: 35,
  comodos: [{ id: "sala", nome: "Sala", tipo: "sala", L: MEDIDO.L, C: MEDIDO.C, certeza: MEDIDO.fonte }],
  circuitos: [
    { id: "C1", nome: "Luz da sala e da área externa", uso: "luz", va: 260, L: 12, curva: "B", dr: "DR1", v: "FN", inMin: 10, sala: true },
    { id: "C2", nome: "Luz dos outros cômodos", uso: "luz", va: 300, L: 14, curva: "B", dr: "DR2", v: "FN", inMin: 10, prelim: true },
    { id: "C3", nome: "Tomadas do painel de TV", uso: "tug", va: 1e3, L: 10, curva: "C", dr: "DR1", v: "FN", inMin: 16, sala: true },
    { id: "C4", nome: "Demais tomadas da sala", uso: "tug", va: 600, L: 14, curva: "C", dr: "DR1", v: "FN", inMin: 16, sala: true },
    { id: "C5", nome: "Ar-condicionado da sala", uso: "tue", tue: true, va: 1e3, L: 10, curva: "C", dr: "DR1", v: "FN", inMin: 10, sala: true },
    { id: "C6", nome: "Tomadas do quarto", uso: "tug", va: 800, L: 14, curva: "C", dr: "DR1", v: "FN", inMin: 16, prelim: true },
    { id: "C7", nome: "Tomadas da cozinha", uso: "tug", va: 1800, L: 10, curva: "C", dr: "DR2", v: "FN", inMin: 16, prelim: true },
    { id: "C8", nome: "Micro-ondas", uso: "tue", tue: true, va: 1500, L: 11, curva: "C", dr: "DR2", v: "FN", inMin: 16, prelim: true },
    { id: "C9", nome: "Tomada do banheiro", uso: "tug", va: 600, L: 10, curva: "C", dr: "DR2", v: "FN", inMin: 16, prelim: true },
    { id: "C10", nome: "Circuito bipolar sem etiqueta", uso: "tue", tue: true, va: 1e3, L: 12, curva: "C", dr: "DR2", v: "FN", medir: true, inMin: 10, prelim: true },
    { id: "C11", nome: "Chuveiro", uso: "tue", tue: true, va: 5500, L: 10, curva: "B", dr: "DR3", v: "FN", agr: 1, inMin: 32, prelim: true, medir: true }
  ],
  drs: [{ id: "DR1", nome: "DR 1: sala e quarto", polos: 4, In: 63 }, { id: "DR2", nome: "DR 2: cozinha, banheiro e C10", polos: 4, In: 63 }, { id: "DR3", nome: "DR 3: chuveiro", polos: 2, In: 63 }],
  pontos: PONTOS
};
var QUADRO_ATUAL = { vias: 24, livres: 12, z: [S.quadro.z - S.quadro.w / 2, S.quadro.z + S.quadro.w / 2], y: [S.quadro.y - S.quadro.h / 2, S.quadro.y + S.quadro.h / 2], mods: [
  { m: [1, 2, 3], rot: "Geral", In: 40, polos: 3, marca: "Alumbra", cor: "preta", f: "R+S+T", fio: "vermelho, preto e branco" },
  { m: [4], rot: "Chuveiro", In: null, polos: 1, marca: "Alumbra", cor: "preta", f: "R", fio: "preto grosso", obs: "32 ou 40 A; ler o valor" },
  { m: [5], rot: "Iluminação", In: 20, polos: 1, marca: "Alumbra", cor: "azul", f: "S", fio: "vermelho fino" },
  { m: [6, 7], rot: "", In: 10, polos: 2, marca: "Eletromar", cor: "cinza", f: "T+R", fio: "dois brancos finos", medir: "bipolar entre duas fases daria 220 V; não combina com os 127 V informados" },
  { m: [8], rot: "Tomada", In: 20, polos: 1, marca: "Alumbra", cor: "azul", f: "S", fio: "preto grosso" },
  { m: [9], rot: "Micro-ondas", In: 25, polos: 1, marca: "Alumbra", cor: "amarela", f: "T", fio: "dois vermelhos no mesmo terminal" },
  { m: [10], rot: "Tomada", In: 20, polos: 1, marca: "Alumbra", cor: "azul", f: "R", fio: "branco fino" },
  { m: [11], rot: "", In: 20, polos: 1, marca: "Alumbra", cor: "azul", f: "S", fio: "creme" },
  { m: [12], rot: "Tomada", In: 20, polos: 1, marca: "Alumbra", cor: "azul", f: "T", fio: "creme" }
] };

// v2/js/regras/raiox_dados.js
var E = 0.055;
function local(pt, { W, D, yT }, prof = 0) {
  const { parede: q, p, y } = pt;
  return q === "fun" ? [p, y, -prof] : q === "tras" ? [p, y, D + prof] : q === "dir" ? [W + prof, y, p] : q === "esq" ? [-prof, y, p] : [p, yT, pt.z];
}
function comprimento(pts) {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += Math.hypot(...pts[i].map((v, k) => v - pts[i - 1][k]));
  return s;
}
function curvas(pts) {
  let n = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i].map((v, k) => v - pts[i - 1][k]), b = pts[i + 1].map((v, k) => v - pts[i][k]);
    const c = a.reduce((s, v, k) => s + v * b[k], 0) / (Math.hypot(...a) * Math.hypot(...b));
    if (c < 0.9) n++;
  }
  return n;
}
var F = { tug: ["fase", "neutro", "terra"], luz: ["fase", "neutro", "terra"], ret: ["fase", "retorno", "retorno"] };
function raioxDados({ W = S.W, D = S.D, H = S.H, laje = Math.max(2.56, S.H + 0.09) } = {}) {
  const dim = { W, D, yT: H }, pt = (id) => local(PONTOS.find((p) => p.id === id), dim, E), zq = S.quadro.z;
  const quadro = (dz) => [[-E, QUADRO_ATUAL.y[1], zq + dz], [-E, laje, zq + dz]];
  const s1 = pt("S1"), s2 = pt("S2"), s3 = pt("S3"), s4 = pt("S4"), s5 = pt("S5"), lz = pt("S7"), r = Object.fromEntries(["R1", "R2", "R3", "R4", "R5", "R6", "R7"].map((k) => [k, pt(k)]));
  const T = (id, certeza, circ, S2, fios, dn, pts, txt) => {
    const sec = fios.map(() => S2), el = eletroduto(sec);
    return { id, certeza, circ, S: S2, fios, dn, pts, txt, comp: comprimento(pts), curvas: curvas(pts), taxa: el.area / (Math.PI * { 20: 16, 25: 21, 32: 26.4 }[dn] ** 2 / 4) };
  };
  const cs = [lz[0], laje, lz[2]];
  const cp2 = [W + E, laje, zq + 0.05];
  const eletrodutos = [
    T("e1", "DEDUZIDO", "C1", 1.5, F.luz, 20, [...quadro(-0.1), [cs[0], laje, zq - 0.1], cs, [cs[0], H + 0.02, cs[2]]], "Alimentação da luminária do teto"),
    T("e2", "DEDUZIDO", "C1", 1.5, F.ret, 20, [cs, [s3[0], laje, cs[2]], [s3[0], laje, s3[2]], s3], "Descida do interruptor"),
    T("e3", "DEDUZIDO", "C3", 2.5, F.tug, 25, [cs, [s1[0], laje, cs[2]], [s1[0], laje, s1[2]], s1], "Tomada sob o painel de TV"),
    T("e4", "DEDUZIDO", "C3", 2.5, F.tug, 25, [s1, [s2[0], s1[1], s1[2]], s2], "Ligação entre a tomada e a caixa aberta. O eletroduto amarelo aparece no furo; o caminho dele não"),
    T("e5", "DEDUZIDO", "C4", 2.5, F.tug, 25, [...quadro(0.05), cp2], "Do quadro à caixa de passagem da parede direita"),
    T("e7", "DEDUZIDO", "C4", 2.5, F.tug, 25, [cp2, [W + E, laje, s4[2]], s4], "Descida até a caixa aberta atrás da mesa. A caixa e os fios foram vistos; o caminho não"),
    T("e6", "DEDUZIDO", "C4", 2.5, F.tug, 25, [s4, [W + E, s4[1], D + E], [s5[0], s4[1], D + E], s5], "Tomada sob a janela"),
    T("p1", "RECOMENDADO", "C3", 2.5, F.tug, 25, [s1, [r.R1[0], s1[1], s1[2]], r.R1], "Subida até a tomada atrás da TV"),
    T("p2", "RECOMENDADO", "C4", 2.5, F.tug, 25, [[-E, QUADRO_ATUAL.y[0], zq - 0.12], [-E, r.R2[1], zq - 0.12], r.R2], "Descida do quadro até a tomada do sofá"),
    T("p3", "RECOMENDADO", "C4", 2.5, F.tug, 25, [s4, [W + E, s4[1], r.R3[2]], r.R3], "Tomada acima da mesa"),
    T("p4", "RECOMENDADO", "C4", 2.5, F.tug, 25, [s4, [W + E, r.R4[1], s4[2]], r.R4], "Tomada na parede do espelho"),
    T("p5", "RECOMENDADO", "C4", 2.5, F.tug, 25, [cp2, [W + E, laje, D + E], [r.R5[0], laje, D + E], r.R5], "Tomada alta no cortineiro"),
    T("p6", "RECOMENDADO", "C5", 2.5, F.tug, 25, [...quadro(-0.03), [W + E, laje, zq - 0.03], [W + E, laje, r.R6[2]], r.R6], "Circuito exclusivo do ar-condicionado, 127 V"),
    T("p7", "RECOMENDADO", "C1", 1.5, F.ret, 20, [cs, [-E, laje, cs[2]], [-E, laje, r.R7[2]], r.R7], "Interruptor paralelo")
  ];
  const caixas = PONTOS.filter((p) => p.tipo !== "luz").map((p) => ({ id: p.id, p: local(p, dim, 0.025), parede: p.parede, tipo: p.tipo, tam: p.tam ? p.tam : p.bocas === 4 || p.tipo === "caixa" ? "4x4" : "4x2", certeza: p.certeza, circ: p.circ, bocas: p.bocas, risco: p.risco, txt: p.txt }));
  caixas.push({ id: "CP", p: cs, parede: "laje", tipo: "passagem", tam: "octogonal", certeza: "DEDUZIDO", circ: "C1", txt: "Caixa de passagem na laje, sobre a luminária" });
  caixas.push({ id: "CP2", p: cp2, parede: "laje", tipo: "passagem", tam: "octogonal", certeza: "DEDUZIDO", circ: "C4", txt: "Caixa de passagem no alto da parede direita, necessária para respeitar o limite de curvas" });
  const agua = [
    { id: "a1", certeza: "DEDUZIDO", tipo: "agua", d: 0.025, pts: [[-1.7, laje, 2.35], [-1.7, 1.1, 2.35]], txt: "Água da pia da cozinha. A torneira aparece na foto; o cano não" },
    { id: "a2", certeza: "DEDUZIDO", tipo: "agua", d: 0.025, pts: [[-1.76, laje, 0.2], [-1.76, 0.6, 0.2]], txt: "Água do lavatório do banheiro. O lavatório aparece; o cano não" },
    { id: "a3", certeza: "DEDUZIDO", tipo: "esgoto", d: 0.05, pts: [[-1.7, 0.5, 2.35], [-1.7, -0.12, 2.35], [-1.7, -0.16, 0.2]], txt: "Esgoto da pia, por baixo do piso" },
    { id: "a4", certeza: "DEDUZIDO", tipo: "esgoto", d: 0.04, pts: [[-1.7, 0.45, 0.2], [-1.7, -0.16, 0.2]], txt: "Esgoto do lavatório" }
  ];
  const e = 0.129, m = e / 2, estrutura = [
    ...[[-m, -m], [W + m, -m], [-m, D + m], [W + m, D + m]].map(([x, z], i) => ({ id: "pilar" + (i + 1), certeza: "DEDUZIDO", tipo: "pilar", c: [x, 1.3, z], d: [e, 2.6, e], txt: "Pilar provável no canto. Nenhuma foto mostra concreto ou ferragem" })),
    ...[[[W / 2, 2.68, -m], [W, 0.16, e]], [[W / 2, 2.68, D + m], [W, 0.16, e]], [[-m, 2.68, D / 2], [e, 0.16, D]], [[W + m, 2.68, D / 2], [e, 0.16, D]]].map(([c, d], i) => ({ id: "viga" + (i + 1), certeza: "DEDUZIDO", tipo: "viga", c, d, txt: "Viga ou cinta provável no topo da parede" })),
    { id: "verga", certeza: "DEDUZIDO", tipo: "verga", c: [(S.J.a + S.J.b) / 2, S.J.y1 + 0.06, D + m], d: [S.J.b - S.J.a + 0.3, 0.1, e], txt: "Verga provável sobre a janela" }
  ];
  const riscos = caixas.filter((c) => c.risco);
  return {
    riscos,
    dim: { W, D, H, laje },
    eletrodutos,
    caixas,
    agua,
    estrutura,
    quadro: QUADRO_ATUAL,
    projeto: projeta({ ...CASA, comodos: CASA.comodos }),
    aviso: "Raio-X calculado por fotos. Antes de furar, passe um detector de cabos e canos: nenhum trajeto dentro da parede foi visto."
  };
}

// v2/js/pecas/raiox.js
var pl = (cor, x = {}) => ({ cor, rug: 0.5, det: "plastico", ...x });
var MATS = {
  rx_existe: { cor: "#f0b51c", rug: 0.3, det: null, vidro: 1, op: 0.38 },
  rx_novo: { cor: "#2f8df0", rug: 0.3, det: null, vidro: 1, op: 0.38 },
  rx_fase: pl("#c5201c"),
  rx_fase2: pl("#1b1b1d"),
  rx_neutro: pl("#5fb4ec"),
  rx_terra: pl("#1f9a45"),
  rx_retorno: pl("#8d9094"),
  rx_cx: pl("#e8a512"),
  rx_cxn: pl("#2f7fd6"),
  rx_risco: pl("#e01b1b"),
  rx_agua: pl("#3f9bd8"),
  rx_esgoto: pl("#8a6a4a"),
  rx_conc: { cor: "#a9a8a4", rug: 0.9, det: "cimento", vidro: 1, op: 0.35 },
  rx_aco: pl("#8a4b2c", { met: 0.6 }),
  rx_branco: pl("#ecebe6"),
  rx_trilho: { cor: "#b9bcc0", rug: 0.35, met: 1, det: "escovado" },
  rx_cobre: { cor: "#c77a45", rug: 0.3, met: 1, det: "polido" },
  rx_azul: pl("#2357b8"),
  rx_cinza: pl("#8b8e92"),
  rx_preta: pl("#1a1a1c"),
  rx_amarela: pl("#e8bf1e")
};
for (const k in MATS) if (/existe|novo|fase|neutro|terra|retorno|cx|risco|agua|esgoto/.test(k)) Object.assign(MATS[k], { emi: MATS[k].cor, emiI: 0.35 });
var R = { 1.5: 15e-4, 2.5: 175e-5, 4: 21e-4, 10: 3e-3 };
function dobra(pts, r = 0.07) {
  const o = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]], la = Math.hypot(...a.map((v, k) => v - b[k])), lc = Math.hypot(...c.map((v, k) => v - b[k]));
    if (la < 1e-4 || lc < 1e-4) continue;
    const q = Math.min(r, la * 0.45, lc * 0.45), A = b.map((v, k) => v + (a[k] - v) * q / la), C = b.map((v, k) => v + (c[k] - v) * q / lc);
    for (let j = 0; j <= 5; j++) {
      const t = j / 5;
      o.push(b.map((v, k) => (1 - t) ** 2 * A[k] + 2 * t * (1 - t) * v + t * t * C[k]));
    }
  }
  o.push(pts.at(-1));
  return o.filter((p, i) => !i || Math.hypot(...p.map((v, k) => v - o[i - 1][k])) > 1e-4);
}
function quadroDentro(m, q) {
  const zc = (q.z[0] + q.z[1]) / 2, yc = (q.y[0] + q.y[1]) / 2, w = q.z[1] - q.z[0], h = q.y[1] - q.y[0], u = 0.0178, X = -0.045, z0 = zc + 6 * u;
  m.caixa("rx_branco", [4e-3, h, w], [-0.085, yc, zc], { gi: false });
  for (const s of [-1, 1]) {
    m.caixa("rx_branco", [0.08, h, 4e-3], [-0.045, yc, zc + s * w / 2], { gi: false });
    m.caixa("rx_branco", [0.08, 4e-3, w], [-0.045, yc + s * h / 2, zc], { gi: false });
  }
  for (const dy of [0.075, -0.075]) m.caixa("rx_trilho", [7e-3, 0.035, w * 0.8], [-0.072, yc + dy, zc], { gi: false, r: 1e-3 });
  const y = yc + 0.075;
  for (const d of q.mods) {
    const n = d.polos, z = z0 - (d.m[0] - 1 + n / 2) * u, k = { preta: "rx_preta", azul: "rx_azul", cinza: "rx_cinza", amarela: "rx_amarela" }[d.cor];
    m.caixa("rx_branco", [0.045, 0.082, n * u - 6e-4], [X, y, z], { gi: false, r: 1e-3 });
    m.caixa("rx_branco", [0.02, 0.045, n * u - 6e-4], [X + 0.03, y, z], { gi: false, r: 1e-3 });
    for (let i = 0; i < n; i++) m.caixa(k, [0.012, 0.016, 9e-3], [X + 0.043, y + 6e-3, z + (i - (n - 1) / 2) * u], { gi: false, r: 1e-3 });
  }
  m.caixa("rx_cobre", [4e-3, 8e-3, 12 * u], [X + 5e-3, y + 0.047, z0 - 6 * u], { gi: false, r: 1e-3 });
  for (const [s, k] of [[1, "rx_neutro"], [-1, "rx_terra"]]) {
    m.caixa(k, [0.012, 0.12, 0.012], [-0.06, yc - 0.075, zc + s * w * 0.43], { gi: false });
    m.caixa("rx_cobre", [6e-3, 0.11, 7e-3], [-0.051, yc - 0.075, zc + s * w * 0.43], { gi: false });
  }
}
function raiox(op = {}) {
  const d = op.dados || raioxDados(op), c = { eletrica: true, proposta: true, agua: true, estrutura: false, ...op.camadas || {} }, m = new Molde("raiox"), info = [], trajetos = [];
  const G = { gi: false, reto: true }, ver = (q) => q === "RECOMENDADO" ? c.proposta : c.eletrica;
  for (const e of d.eletrodutos) {
    if (!ver(e.certeza)) continue;
    const pts = dobra(e.pts), r = e.dn / 2e3;
    m.tubo(e.certeza === "RECOMENDADO" ? "rx_novo" : "rx_existe", pts, r, { ...G, lados: 12, tampa: false });
    trajetos.push({ id: e.id, circ: e.circ, fios: e.fios.map((f, i) => {
      const a = i / e.fios.length * Math.PI * 2, o = r * 0.42, q = pts.map((p) => [p[0] + Math.cos(a) * o, p[1] + Math.cos(a) * o * 0.3, p[2] + Math.sin(a) * o]);
      m.tubo("rx_" + f, q, R[e.S], { ...G, lados: 6 });
      return { cor: f, pts: q };
    }) });
    info.push({ id: e.id, p: pts[pts.length >> 1], certeza: e.certeza, txt: `${e.txt}. Circuito ${e.circ}, ${String(e.S).replace(".", ",")} mm²` });
  }
  for (const b of d.caixas) {
    if (!ver(b.certeza) || b.tipo === "sinal") continue;
    const l = b.tam === "4x4" ? 0.1 : 0.055, a = 0.1, p = 0.045, q = b.parede;
    const s = q === "laje" ? [0.1, 0.05, 0.1] : q === "fun" || q === "tras" ? [l, a, p] : [p, a, l];
    m.caixa(b.risco ? "rx_risco" : b.certeza === "RECOMENDADO" ? "rx_cxn" : "rx_cx", s, b.p, { gi: false, r: 4e-3 });
    info.push({ id: b.id, p: b.p, certeza: b.certeza, risco: b.risco, txt: b.txt });
  }
  if (c.eletrica) {
    if (op.quadro) quadroDentro(m, d.quadro);
    info.push({ id: "quadro", p: [0, (d.quadro.y[0] + d.quadro.y[1]) / 2, (d.quadro.z[0] + d.quadro.z[1]) / 2], certeza: "VISTO", txt: "Quadro com 12 módulos ocupados, sem DR e sem DPS" });
  }
  if (c.agua) for (const a of d.agua) {
    m.tubo(a.tipo === "agua" ? "rx_agua" : "rx_esgoto", dobra(a.pts, 0.05), a.d / 2, { ...G, lados: 14 });
    info.push({ id: a.id, p: a.pts[0], certeza: a.certeza, txt: a.txt });
  }
  if (c.estrutura) for (const s of d.estrutura) {
    m.caixa("rx_conc", s.d, s.c, { gi: false, r: 4e-3 });
    info.push({ id: s.id, p: s.c, certeza: s.certeza, txt: s.txt });
  }
  return feito(m, MATS, { info, trajetos, caixas: d.caixas, aviso: d.aviso });
}
async function monta({ poe, cena, S: S2, q }) {
  poe("raiox", raiox({ D: S2.D, camadas: { estrutura: q.get("est") === "1" } }), { pos: [0, 0, 0] });
  for (const k of ["fun", "dir", "tras", "esq", "teto", "painel"]) for (const m of cena.itens.get(k)?.malhas || []) if (m.material.uniforms) m.material.uniforms.uDit.value = 0.72;
}

export {
  MATS,
  dobra,
  raiox,
  monta
};
