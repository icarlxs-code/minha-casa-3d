// v2/js/casa/tipos.js
var M = /* @__PURE__ */ new Map();
var marcaTipo = (id, t) => M.set(id, t);
var tipoDe = (id) => M.get(id) || id;

// v2/js/regras/agua.js
var REGISTROS = {
  caixa: { nome: "Registro geral", txt: "na saída da caixa d’água, corta a casa inteira", de: null, comodo: null, certo: false },
  coz: { nome: "Registro da cozinha", txt: "no alto da parede da pia", de: "caixa", comodo: "cozinha", certo: true },
  ban: { nome: "Registro do banheiro", txt: "no alto do box, corta chuveiro, pia, vaso e ducha", de: "caixa", comodo: "banheiro", certo: true },
  vaso: { nome: "Registro do vaso", txt: "na parede, atrás da caixa acoplada", de: "ban", comodo: "banheiro", certo: true },
  duc: { nome: "Registro da ducha higiênica", txt: "na parede da janela", de: "ban", comodo: "banheiro", certo: true },
  lav: { nome: "Registro da lavanderia", txt: "no cano do poço de luz", de: "caixa", comodo: "lavanderia", certo: true }
};
var VAZAO = { torneira: 6, filtro: 1.2, lavatorio: 5, chuveiro: 4, duchinha: 4, bacia: 6, tanque: 8, maquina: 9, purificador: 0.8, bancada: 6 };
var registroDe = (c, comodo) => {
  const k = c?.classe;
  if (!k || !VAZAO[k]) return null;
  if (k === "bacia") return "vaso";
  if (k === "duchinha") return "duc";
  return { cozinha: "coz", banheiro: "ban", lavanderia: "lav" }[tipoDe(comodo)] || null;
};
var temAgua = (reg, k) => {
  for (; k; k = REGISTROS[k]?.de) if (reg && reg[k] === 0) return false;
  return true;
};
var quemFechou = (reg, k) => {
  for (; k; k = REGISTROS[k]?.de) if (reg && reg[k] === 0) return REGISTROS[k].nome.toLowerCase();
  return "";
};
function comAguaDe(e, CAT) {
  const R = e.reg;
  if (!R || Object.values(R).every((x) => x !== 0)) return e;
  return { ...e, itens: e.itens.map((i) => {
    const k = registroDe(CAT[i.o], e.proj);
    return !k || temAgua(R, k) ? i : { ...i, on: false, seco: k };
  }) };
}

// v2/js/regras/energia.js
var CIRC = [
  { nome: "Geral", In: 40, o: "a casa inteira", certo: true },
  { nome: "Chuveiro", In: 32, o: "o chuveiro do banheiro", certo: true },
  { nome: "Iluminação", In: 20, o: "as lâmpadas da casa", certo: true },
  { nome: "Sem etiqueta (C10)", In: 10, o: "o ar-condicionado", certo: false },
  { nome: "Tomada", In: 20, o: "as tomadas da sala", certo: false },
  { nome: "Micro-ondas", In: 25, o: "a bancada da cozinha", certo: false },
  { nome: "Tomada", In: 20, o: "geladeira e fogão", certo: false },
  { nome: "Sem etiqueta (C20)", In: 20, o: "as tomadas do quarto e da lavanderia", certo: false },
  { nome: "Tomada", In: 20, o: "as tomadas do banheiro", certo: false }
];
var esquenta = (c) => !!c && (!!c.liga || c.classe === "fogao" || c.classe === "cooktop" || c.W >= 500 && !c.lm && c.classe !== "ar" && c.classe !== "geladeira");
var MEUS = CIRC.map((c) => ({ ...c }));
var PAPEL = { chuveiro: 1, luz: 2, ar: 3, bancada: 5, forte: 6, vale: null };
var poeCirc = (L, papel) => {
  CIRC.splice(0, CIRC.length, ...(L || MEUS).map((c) => ({ ...c })));
  Object.assign(PAPEL, { chuveiro: 1, luz: 2, ar: 3, bancada: 5, forte: 6, vale: null }, papel || {});
};
var TOM = { sala: 4, cozinha: 6, quarto: 7, banheiro: 8, lavanderia: 7 };
var ligado = (e, i) => e.disj?.[0] !== 0 && e.disj?.[i] !== 0;
function circuito(c, comodo = "sala") {
  if (!c || !(c.W || c.lm || /^(tv|monitor|ledtv|ar)$/.test(c.classe || "")) || c.pilha) return null;
  const V = PAPEL.vale;
  if (c.circ != null) {
    const k = +c.circ;
    return V ? { 1: PAPEL.chuveiro, 2: PAPEL.luz, 3: PAPEL.ar, 5: PAPEL.bancada, 6: PAPEL.forte }[k] ?? V[comodo] ?? 1 : k;
  }
  if (c.classe === "ar" && c.apoio === "parede") return PAPEL.ar;
  if (c.apoio === "teto") return PAPEL.luz;
  return V ? V[comodo] ?? 1 : TOM[tipoDe(comodo)] ?? 4;
}
var motivo = (e, i) => e.disj?.[0] === 0 ? "o disjuntor geral está desligado" : `o disjuntor ${CIRC[i].nome.toLowerCase()} está desligado`;
function comEnergia(e0, CAT) {
  const e = comAguaDe(e0, CAT), D = e.disj;
  if (!D || D.every((x) => x !== 0)) return e;
  const luz = ligado(e, PAPEL.luz), aqui = e.proj || "sala", V = PAPEL.vale, tom = ligado(e, V ? V[aqui] ?? 1 : tipoDe(aqui) === "cozinha" ? 5 : TOM[tipoDe(aqui)] ?? 4);
  return { ...e, luz: { ...e.luz, g: e.luz.g.map((g, i) => i <= 3 && !luz || i === 4 && !tom ? { ...g, on: false } : g) }, itens: e.itens.map((i) => {
    const k = circuito(CAT[i.o], aqui);
    return k == null || ligado(e, k) ? i : CAT[i.o].classe === "chuveiro" ? { ...i, sem: k, frio: 1 } : { ...i, on: false, luz: false, sem: k };
  }) };
}

export {
  marcaTipo,
  REGISTROS,
  registroDe,
  temAgua,
  quemFechou,
  CIRC,
  esquenta,
  PAPEL,
  poeCirc,
  ligado,
  circuito,
  motivo,
  comEnergia
};
