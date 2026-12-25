import {
  encaixes,
  somaCircuitos
} from "./c_regras_cozinha.js";
import {
  coloca
} from "./c_regras_colocar.js";
import {
  Planta,
  classe,
  cm
} from "./c_regras_encaixe.js";
import {
  CIRC
} from "./c_regras_energia.js";

// v2/js/regras/circ.js
var circ = (k) => CIRC[k]?.In;

// v2/js/regras/lavanderia.js
function analisa(proj, estado, CAT, ex = {}) {
  const P = new Planta(proj, estado, CAT, ex);
  P.ex = ex;
  const D = [], add = (d) => D.push(d), todos = (...k) => P.itens.filter((i) => k.includes(classe(i.o, CAT[i.o]))), um = (...k) => todos(...k)[0], N = { encaixe: 100, uso: 100, umidade: 100, energia: 100, luz: 100, guardar: 100 };
  N.encaixe -= 30 * encaixes(P, estado, add);
  const poe = (o, op = {}) => (e) => {
    const r = coloca(proj, e, CAT, ex, o, op);
    return r.itens ? { ...e, itens: r.itens } : null;
  }, troca = (id, o, c) => (e) => ({ ...e, itens: e.itens.map((i) => i.id === id ? { ...i, o, c: c || null, pose: null, real: void 0 } : i) });
  const t = um("tanque"), m = um("maquina"), v = um("varal"), mu = um("mureta"), va = proj.V || 127;
  if (!t) {
    N.uso -= 35;
    add({ id: "semtq", parte: "uso", grav: "alerta", titulo: "Falta o tanque", txt: "A água e o esgoto estão no canto do azulejo.", corrige: poe("tq_coluna") });
  } else {
    const f = P.livreFrente(t);
    if (f < 0.45) {
      N.uso -= 14;
      add({ id: "ftq", parte: "uso", grav: "ideia", titulo: "Pouco espaço na frente do tanque", txt: `Sobram ${cm(f)}. Com 55 cm dá para esfregar sem bater o cotovelo.`, alvo: t.id });
    }
  }
  if (!m) {
    N.uso -= 22;
    add({ id: "semmaq", parte: "uso", grav: "ideia", titulo: "Cabe uma lava e seca", txt: "Entre o tanque e a parede sobram 1,04 m e a tomada já está ali. Uma de 60 cm entra com folga.", corrige: poe("ls_samsung") });
  }
  if (v && /^(at_varal|vr_chao)$/.test(v.o)) {
    N.uso -= 16;
    add({ id: "varal", parte: "uso", grav: "ideia", titulo: "O varal toma o chão", txt: "No teto ele seca igual, embaixo da claraboia, e a passagem volta.", alvo: v.id, corrige: (e) => ({ ...e, itens: [...e.itens.filter((i) => i.id !== v.id), { id: "varal", o: "vr_teto", x: 0.93, y: proj.H, z: 0.86, r: 0 }] }) });
  }
  if (mu?.o === "at_mureta") {
    N.umidade -= 30;
    add({ id: "poco", parte: "umidade", grav: "alerta", titulo: "O poço de luz junta água e sujeira", txt: "O reboco da mureta está soltando, sinal de umidade. Limpe, passe impermeabilizante e feche com tampo que deixe uma porta para o registro.", alvo: mu.id, corrige: troca(mu.id, "mu_reves") });
  }
  if (estado.teto.o === "atual") {
    N.umidade -= 22;
    N.luz -= 38;
    add({ id: "clarab", parte: "umidade", grav: "alerta", titulo: "Entra chuva pela claraboia", txt: "Há um pedaço sem telha. Vidro laminado ou policarbonato com caimento de 5% fecha a água e mantém o sol.", corrige: (e) => ({ ...e, teto: { o: "painel", c: null } }) });
    add({ id: "semluz", parte: "luz", grav: "alerta", titulo: "Ponto de luz sem lâmpada", txt: "À noite não há luz nenhuma aqui. Um painel de 1.800 lúmens resolve os 2,5 m²." });
  }
  if ((estado.portas.bas || 0) < 0.2) {
    N.umidade -= 8;
    add({ id: "bas", parte: "umidade", grav: "ideia", titulo: "Deixe o basculante aberto", txt: "Ele cruza o ar com o banheiro e a roupa seca mais rápido.", corrige: (e) => ({ ...e, portas: { ...e.portas, bas: 0.8 } }) });
  }
  if (P.itens.some((i) => i.o === "at_cabo")) {
    N.energia -= 22;
    add({ id: "fio", parte: "energia", grav: "alerta", titulo: "Cabo solto em piso que molha", txt: "Risco de choque e de tropeço. Desligue, enrole ou passe por eletroduto na parede.", alvo: "cabo", corrige: (e) => ({ ...e, itens: e.itens.filter((i) => i.o !== "at_cabo") }) });
  }
  add({ id: "dr", parte: "energia", grav: "ideia", titulo: "Área molhada pede DR", txt: "A NBR 5410 pede dispositivo DR de 30 mA nos circuitos de lavanderia. No seu quadro não vi um; confirme com o eletricista." });
  const Sm = somaCircuitos(estado, CAT, proj);
  for (const k in Sm) {
    const A = Sm[k].reduce((s, q) => s + q[1], 0) / (proj.tensao || 127), l = circ(k);
    if (l && A > l) {
      N.energia -= 20;
      add({ id: "carga" + k, parte: "energia", grav: "alerta", titulo: "Muita coisa no mesmo disjuntor", txt: `Somam ${A.toFixed(1).replace(".", ",")} A e o disjuntor é de ${l} A.` });
    }
  }
  void va;
  const gd = P.itens.filter((i) => CAT[i.o].guarda);
  if (!gd.length) {
    N.guardar -= 40;
    add({ id: "guarda", parte: "guardar", grav: "ideia", titulo: "Produto de limpeza sem armário", txt: "Hoje eles ficam na janela, ao sol. Um armário alto tira do alcance de criança.", corrige: poe("ar_90") });
  }
  const peso = { encaixe: 20, uso: 26, umidade: 20, energia: 12, luz: 12, guardar: 10 }, tot = 100, bruta = Object.keys(peso).reduce((s, k) => s + peso[k] * Math.max(0, N[k]), 0) / tot, O = { erro: 0, alerta: 1, ideia: 2, ok: 3 };
  D.sort((a, b) => O[a.grav] - O[b.grav]);
  return { nota: Math.max(0, Math.min(100, bruta)), bruta, partes: N, dicas: D };
}
function arruma(proj, estado, CAT, ex) {
  let e = estado, a = analisa(proj, e, CAT, ex);
  for (let v = 0; v < 8; v++) {
    let m = null;
    for (const d of a.dicas) {
      if (!d.corrige) continue;
      let n = null;
      try {
        n = d.corrige(e);
      } catch (_) {
      }
      if (!n) continue;
      const b = analisa(proj, n, CAT, ex);
      if (b.bruta > a.bruta + 0.3 && (!m || b.bruta > m.b.bruta)) m = { n, b };
    }
    if (!m) break;
    e = m.n;
    a = m.b;
  }
  return e;
}

export {
  analisa,
  arruma
};
