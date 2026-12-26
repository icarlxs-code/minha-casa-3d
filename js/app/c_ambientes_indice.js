import {
  tipo
} from "./c_casa_imovel.js";
import {
  marcaTipo,
  poeCirc
} from "./c_regras_energia.js";

// v2/js/ambientes/indice.js
var MEUS = [{ id: "sala", nome: "Sala", abre: () => import("./sala.js") }, { id: "cozinha", nome: "Cozinha", abre: () => import("./cozinhax.js") }, { id: "banheiro", nome: "Banheiro", abre: () => import("./banheirox.js") }, { id: "quarto", nome: "Quarto", abre: () => import("./quartox.js") }, { id: "lavanderia", nome: "Lavanderia", abre: () => import("./lavanderia.js") }, { id: "corredor", nome: "Corredor", abre: () => import("./corredor.js") }];
var COMODOS = [...MEUS];
var ABERTO = { im: null, ver: null };
var pronto = /* @__PURE__ */ new Map();
function usaImovel(im, ver = null) {
  for (const k of [...pronto.keys()]) if (k.includes(".")) pronto.delete(k);
  ABERTO.im = im;
  ABERTO.ver = ver;
  if (!im) {
    COMODOS.splice(0, COMODOS.length, ...MEUS);
    poeCirc(null);
    return;
  }
  const vale = {};
  for (const c of im.comodos) {
    const b = tipo(c).base;
    marcaTipo(im.id + "." + c.id, b);
    vale[im.id + "." + c.id] = im.papel?.vale?.[c.id] ?? 1;
  }
  poeCirc((im.circuitos || []).map((c) => ({ nome: c.nome, In: c.In, o: c.o, certo: im.circAuto === false })), { ...im.papel, vale });
  COMODOS.splice(0, COMODOS.length, ...im.comodos.map((c) => ({ id: im.id + "." + c.id, nome: c.nome, tipo: c.tipo, abre: async () => ({ default: await (await import("./gerado.js")).geraAmb(im, c, { ver: ABERTO.ver }) }) })));
}
var carrega = (id) => {
  if (!pronto.has(id)) pronto.set(id, (COMODOS.find((c) => c.id === id) || COMODOS[0]).abre().then((m) => m.default));
  return pronto.get(id);
};

export {
  COMODOS,
  ABERTO,
  usaImovel,
  carrega
};
