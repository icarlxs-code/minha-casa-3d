import {
  coloca
} from "./c_regras_colocar.js";
import {
  Planta,
  classe,
  cm,
  dims,
  mt
} from "./c_regras_encaixe.js";
import {
  CIRC,
  circuito
} from "./c_regras_energia.js";

// v2/js/regras/cozinha.js
var V = 127;
var num = (x, c = 1) => x.toFixed(c).replace(".", ",");
function encaixes(P, estado, add) {
  let ruins = 0;
  for (const i of P.itens) {
    if (i.real) continue;
    const t = P.testa(i);
    if (!t.ok) {
      ruins++;
      add({ id: "enc_" + i.id, parte: "encaixe", grav: "erro", titulo: (P.CAT[i.o]?.nome || i.o) + " não cabe assim", txt: t.motivos[0].txt, alvo: i.id, corrige: (e) => {
        const q = new Planta(P.p, e, P.CAT, P.ex || {}).ajusta(e.itens.find((z) => z.id === i.id), { perto: true });
        if (!q) return null;
        const { nota, porque, avisos, entra, ...n } = q;
        return { ...e, itens: e.itens.map((z) => z.id === i.id ? { ...z, ...n } : z) };
      } });
    }
  }
  return ruins;
}
function somaCircuitos(estado, CAT, proj) {
  const S = {};
  for (const i of estado.itens) {
    const c = CAT[i.o], k = c && circuito(c, proj.id);
    if (k != null) (S[k] = S[k] || []).push([c.nome, c.W || c.lm / 90 || 0]);
  }
  return S;
}
function analisa(proj, estado, CAT, ex = {}) {
  const P = new Planta(proj, estado, CAT, ex);
  P.ex = ex;
  const D = [], add = (d2) => D.push(d2), um = (...k) => P.itens.find((i) => k.includes(classe(i.o, CAT[i.o]))), todos = (...k) => P.itens.filter((i) => k.includes(classe(i.o, CAT[i.o])));
  const N = { encaixe: 100, triangulo: 100, bancada: 100, fogo: 100, energia: 100, luz: 100, guardar: 100 };
  N.encaixe -= 30 * encaixes(P, estado, add);
  const fogo = um("cooktop", "fogao"), gel = um("geladeira"), pia = P.itens.find((i) => CAT[i.o]?.agua), coifa = um("coifa") || P.itens.find((i) => /depurador/.test((CAT[i.o]?.nome || "") + (CAT[i.o]?.txt || ""))), bot = um("botijao"), aer = todos("aereo"), bal = todos("bancada");
  const d = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const poe = (o) => (e) => {
    const r = coloca(proj, e, CAT, ex, o, {});
    return r.itens ? { ...e, itens: r.itens } : null;
  };
  if (!fogo) {
    N.triangulo -= 40;
    add({ id: "semfogo", parte: "fogo", grav: "alerta", titulo: "Falta onde cozinhar", txt: "Escolha um fogão de piso ou um cooktop.", corrige: poe(bal.some((b) => CAT[b.o].cook) ? "cook4" : "fogao4") });
  }
  if (!pia) {
    N.triangulo -= 40;
    add({ id: "sempia", parte: "bancada", grav: "alerta", titulo: "Falta a pia", txt: "Sem bancada com cuba não há ponto de água.", corrige: poe("bal_117") });
  }
  if (!gel) {
    N.triangulo -= 20;
    add({ id: "semgel", parte: "triangulo", grav: "ideia", titulo: "Falta a geladeira", txt: "O canto entre a janela e a passagem é o lugar dela: não esquenta com o fogão.", corrige: poe("gel_branca") });
  }
  if (fogo && pia && gel) {
    const a = d(fogo, pia), b = d(pia, gel), c = d(gel, fogo), t = a + b + c;
    add({ id: "tri", parte: "triangulo", grav: c < 0.75 ? "alerta" : "ok", titulo: c < 0.75 ? "Geladeira perto demais do fogo" : "Pia, fogo e geladeira a um passo", txt: c < 0.75 ? `Só ${mt(c)} entre elas: o calor faz a geladeira gastar mais.` : `O caminho entre os três soma ${mt(t)}. Até 6,5 m é confortável; aqui você quase não anda.` });
    if (c < 0.75) N.triangulo -= 35;
  }
  if (gel) {
    const f = P.livreFrente(gel);
    if (f < 0.55) {
      N.triangulo -= 20;
      add({ id: "portagel", parte: "triangulo", grav: "alerta", titulo: "A geladeira abre apertada", txt: `Sobram ${cm(f)} na frente dela; com 60 cm a porta abre toda.`, alvo: gel.id });
    }
  }
  if (bal.length) {
    const b = bal[0], T = P.tampos().filter((t) => t.de === b.id), tot2 = T.reduce((s, t) => s + t.w * t.d, 0), oc = P.itens.filter((i) => i.sobre === b.id).reduce((s, i) => {
      const [w2, , z] = dims(CAT[i.o], i.pose);
      return s + w2 * z;
    }, 0), liv = Math.max(0, tot2 - oc), w = liv / 0.5;
    if (w < 0.45) {
      N.bancada -= 45;
      add({ id: "preparo", parte: "bancada", grav: "alerta", titulo: "Falta bancada livre", txt: `Sobram perto de ${cm(w)} corridos para preparar comida; o confortável começa em 60 cm. Levar o micro-ondas ou a fritadeira para um nicho resolve.`, alvo: b.id });
    } else add({ id: "preparo", parte: "bancada", grav: "ok", titulo: "Bancada boa para preparar", txt: `Ficam uns ${cm(w)} corridos livres no tampo.` });
  }
  if (fogo) {
    if (!coifa) {
      N.fogo -= 25;
      add({ id: "coifa", parte: "fogo", grav: "ideia", titulo: "Ponha uma coifa", txt: "A cozinha é aberta para a sala: sem exaustão, a gordura vai para o sofá. A parede do fogão fica a 2 m da janela, o tubo é curto.", corrige: poe("coifa60") });
    } else if (coifa.o.startsWith("coifa")) {
      const [, h] = dims(CAT[coifa.o]), v = coifa.y - (CAT[coifa.o].apoio === "teto" ? h : h / 2) - (fogo.y || 0) - dims(CAT[fogo.o])[1];
      if (v < 0.55 || v > 0.85) {
        N.fogo -= 20;
        add({ id: "alturacoifa", parte: "fogo", grav: "alerta", titulo: "Altura da coifa", txt: `Ela está a ${cm(v)} do fogo; o usual é de 65 a 75 cm.`, alvo: coifa.id, corrige: (e) => ({ ...e, itens: e.itens.map((i) => i.id === coifa.id ? { ...i, y: (fogo.y || 0) + dims(CAT[fogo.o])[1] + 0.65 + h / 2 } : i) }) });
      }
    }
    if (CAT[fogo.o].V === 220) {
      N.energia -= 30;
      add({ id: "v220", parte: "energia", grav: "alerta", titulo: "Indução pede 220 V", txt: "A sua casa é 127 V. Um eletricista precisa confirmar se chegam duas fases no quadro e puxar um circuito só para ela.", alvo: fogo.id, corrige: (e) => ({ ...e, itens: e.itens.map((i) => i.id === fogo.id ? { ...i, o: "cook4" } : i) }) });
    }
  }
  if (bot) {
    N.fogo -= 20;
    add({ id: "gas", parte: "fogo", grav: "alerta", titulo: "Botijão dentro da cozinha", txt: "O lugar mais seguro é do lado de fora, com tubo de cobre até o fogão. Se ficar dentro, longe do calor e com ventilação embaixo.", alvo: bot.id });
  } else if (bal.some((b) => /gas|158|madeira/.test(b.o))) add({ id: "gas2", parte: "fogo", grav: "ideia", titulo: "Módulo do botijão ventilado", txt: "Os rasgos na porta deixam o gás escapar se vazar. Mesmo assim, do lado de fora da casa é mais seguro." });
  const S = somaCircuitos(estado, CAT, proj);
  for (const k in S) {
    const lig = S[k].filter((q) => q[1] >= 500).sort((a, b) => b[1] - a[1]), A2 = lig.slice(0, 3).reduce((s, q) => s + q[1], 0) / V, lim = CIRC[k].In;
    if (A2 > lim) {
      N.energia -= 30;
      add({ id: "carga" + k, parte: "energia", grav: "alerta", titulo: "Não dá para ligar tudo junto", txt: `${lig.slice(0, 3).map((q) => q[0].replace(/^Sua? /, "")).join(", ")} juntos puxam ${num(A2)} A e o disjuntor “${CIRC[k].nome}” é de ${lim} A. Use dois por vez ou separe um circuito.`, contas: { A: A2, In: lim } });
    }
  }
  if (P.itens.some((i) => i.o === "at_panela" && (i.y || 0) < 0.05)) {
    N.energia -= 12;
    add({ id: "extensao", parte: "energia", grav: "alerta", titulo: "Panela elétrica no chão, na extensão", txt: "Extensão no piso molhado da cozinha é risco de choque e tropeço. Ela cabe na bancada, perto da tomada.", alvo: "panela", corrige: (e) => {
      const p = new Planta(proj, e, CAT, ex), i = e.itens.find((z) => z.o === "at_panela"), q = p.ondeCabe("at_panela", { id: i.id })?.find((z) => z.sobre && z.y > 0.8 && z.y < 1);
      if (!q) return null;
      const { nota, porque, avisos, entra, ...n } = q;
      return { ...e, itens: e.itens.map((z) => z.id === i.id ? { ...z, ...n, real: void 0 } : z) };
    } });
  }
  const lum = aer.some((a) => CAT[a.o].lm) || P.itens.some((i) => CAT[i.o]?.lm && CAT[i.o].apoio === "parede" && i.par !== "fun");
  if (!lum) {
    N.luz -= 30;
    add({ id: "luzbanc", parte: "luz", grav: "ideia", titulo: "Sua sombra cai na bancada", txt: "A lâmpada fica atrás de você quando está na pia. Um armário com LED embaixo ilumina direto a tábua.", corrige: poe(bal[0] && /152/.test(bal[0].o) ? "aer_152" : /212/.test(bal[0]?.o || "") ? "aer_212" : "aer_158") });
  } else add({ id: "luzbanc", parte: "luz", grav: "ok", titulo: "Bancada bem iluminada", txt: "O LED embaixo do armário tira a sua sombra do preparo." });
  if (estado.teto.o === "atual" && estado.luz.g[0].k > 5e3) {
    N.luz -= 8;
    add({ id: "cor", parte: "luz", grav: "ideia", titulo: "Troque a luz fria por 4.000 K", txt: "A de 6.000 K deixa a comida acinzentada. Neutra mostra as cores de verdade.", corrige: (e) => {
      const n = JSON.parse(JSON.stringify(e));
      n.luz.g[0].k = 4e3;
      return n;
    } });
  }
  if (!aer.length && !um("torre")) {
    N.guardar -= 45;
  }
  const soltos = P.itens.filter((i) => /^at_/.test(i.o) && CAT[i.o].apoio === "mesa").length;
  if (soltos > 8) {
    N.guardar -= 25;
    add({ id: "solto", parte: "guardar", grav: "ideia", titulo: `${soltos} coisas à vista`, txt: "Armário em cima da bancada e da geladeira some com quase tudo isso.", corrige: poe("aer_gel") });
  }
  const peso = { encaixe: 22, triangulo: 16, bancada: 14, fogo: 14, energia: 12, luz: 12, guardar: 10 }, tot = Object.values(peso).reduce((a, b) => a + b), bruta = Object.keys(peso).reduce((s, k) => s + peso[k] * Math.max(0, N[k]), 0) / tot, O = { erro: 0, alerta: 1, ideia: 2, ok: 3 };
  for (const d2 of D) if (d2.id === "extensao" && !d2.corrige(estado)) delete d2.corrige;
  D.sort((a, b) => O[a.grav] - O[b.grav]);
  return { nota: Math.max(0, Math.min(100, bruta)), bruta, partes: N, dicas: D };
}
function arruma(proj, estado, CAT, ex) {
  let e = estado, a = analisa(proj, e, CAT, ex);
  for (let v = 0; v < 6; v++) {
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
  encaixes,
  somaCircuitos,
  analisa,
  arruma
};
