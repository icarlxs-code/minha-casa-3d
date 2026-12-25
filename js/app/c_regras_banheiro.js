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
  cm,
  dims
} from "./c_regras_encaixe.js";
import {
  CIRC,
  circuito
} from "./c_regras_energia.js";

// v2/js/regras/banheiro.js
var V = 127;
var num = (x, c = 1) => x.toFixed(c).replace(".", ",");
function analisa(proj, estado, CAT, ex = {}) {
  const P = new Planta(proj, estado, CAT, ex);
  P.ex = ex;
  const D = [], add = (d) => D.push(d), um = (...k) => P.itens.find((i) => k.includes(classe(i.o, CAT[i.o]))), todos = (...k) => P.itens.filter((i) => k.includes(classe(i.o, CAT[i.o])));
  const N = { encaixe: 100, uso: 100, agua: 100, energia: 100, luz: 100, guardar: 100, piso: 100 };
  N.encaixe -= 30 * encaixes(P, estado, add);
  const poe = (o, op = {}) => (e) => {
    const r = coloca(proj, e, CAT, ex, o, op);
    return r.itens ? { ...e, itens: r.itens } : null;
  };
  const pia = um("lavatorio"), vaso = um("bacia"), box = um("box"), duc = um("chuveiro"), esp = todos("espelho"), gd = P.itens.filter((i) => CAT[i.o].guarda || /^gab_/.test(i.o));
  if (!pia) {
    N.uso -= 35;
    add({ id: "sempia", parte: "uso", grav: "alerta", titulo: "Falta a pia", txt: "O ponto de água fica na parede ao lado do box.", corrige: poe("gab_60") });
  }
  if (!vaso) {
    N.uso -= 40;
    add({ id: "semvaso", parte: "uso", grav: "alerta", titulo: "Falta o vaso", txt: "O esgoto de 100 mm fica embaixo da janela.", corrige: poe("bacia_mono") });
  }
  if (vaso) {
    const f = P.livreFrente(vaso);
    if (f < 0.5) {
      N.uso -= 25;
      add({ id: "frentevaso", parte: "uso", grav: "alerta", titulo: "Pouco espaço na frente do vaso", txt: `Sobram ${cm(f)}. Abaixo de 50 cm o joelho encosta.`, alvo: vaso.id });
    } else add({ id: "frentevaso", parte: "uso", grav: "ok", titulo: "Vaso com folga na frente", txt: `Ficam ${cm(f)} livres; 60 cm já é confortável.` });
  }
  if (pia) {
    const q = dims(CAT[pia.o], pia.pose)[2] / 2, sn = Math.sin(pia.r || 0), cs = Math.cos(pia.r || 0), f = Math.min(...[-0.12, 0, 0.12].map((u) => P.raio(pia.x + u * cs + q * sn, pia.z - u * sn + q * cs, sn, cs, { y0: 0.12, y1: 1.1, menos: pia.id })));
    if (f < 0.55) {
      N.uso -= 20;
      add({ id: "frentepia", parte: "uso", grav: "alerta", titulo: "Pouco espaço na frente da pia", txt: `Sobram ${cm(f)} para se inclinar e lavar o rosto.`, alvo: pia.id });
    }
  }
  if (!box) {
    N.agua -= 40;
    add({ id: "sembox", parte: "agua", grav: "alerta", titulo: "Sem box, a água toma o piso", txt: "O vaso e a pia ficam a menos de 1 m do chuveiro.", corrige: poe("box_canto") });
  } else if (box.o === "box_walkin") {
    N.agua -= 10;
    add({ id: "walk", parte: "agua", grav: "ideia", titulo: "Vidro fixo respinga em banheiro pequeno", txt: "Com 78 cm de fundo, um pouco de água chega na frente do vaso. O box curvo segura tudo e também libera a passagem.", alvo: box.id, corrige: poe("box_curvo") });
  }
  if (!duc) {
    N.agua -= 25;
    add({ id: "semducha", parte: "agua", grav: "alerta", titulo: "Falta o chuveiro", txt: "A ligação está na parede da pia, dentro do box.", corrige: poe("duc_eletr") });
  } else if (CAT[duc.o].frio) {
    N.agua -= 18;
    add({ id: "frio", parte: "agua", grav: "alerta", titulo: "Esse chuveiro não esquenta", txt: "Precisa de aquecedor a gás ou boiler e de um cano de água quente na parede. Sem isso, use a ducha eletrônica.", alvo: duc.id, corrige: poe("duc_eletr") });
  } else {
    const w = CAT[duc.o].W, A = w / V, lim = CIRC[1].In;
    if (A > lim) {
      N.energia -= 25;
      add({ id: "amp", parte: "energia", grav: "alerta", titulo: "Chuveiro no limite do disjuntor", txt: `${num(w / 1e3)} kW em 127 V puxam ${num(A, 0)} A no modo mais quente e o disjuntor é de ${lim} A. Use no morno, ou peça a um eletricista para ver se o fio aceita um disjuntor maior.`, contas: { A, In: lim }, alvo: duc.id });
    } else add({ id: "amp", parte: "energia", grav: "ideia", titulo: "Confira a potência na etiqueta da ducha", txt: `Contei ${num(w / 1e3)} kW (posição morno). Na posição mais quente uma ducha de 5,5 kW puxa 43 A em 127 V, acima dos ${lim} A do disjuntor.` });
  }
  add({ id: "caixabox", parte: "energia", grav: "alerta", titulo: "Caixa elétrica dentro do box", txt: "Há uma caixa com tampa a 1,56 m, na área que molha. A norma de instalações (NBR 5410) não aceita tomada dentro do box. Se ela tiver energia, peça para desligar e fechar com tampa cega." });
  N.energia -= 8;
  const S = somaCircuitos(estado, CAT, proj);
  for (const k in S) {
    if (k === "1") continue;
    const A = S[k].reduce((s, q) => s + q[1], 0) / V, lim = CIRC[k].In;
    if (A > lim) {
      N.energia -= 25;
      add({ id: "carga" + k, parte: "energia", grav: "alerta", titulo: "Muita coisa no mesmo disjuntor", txt: `Somam ${num(A)} A e o disjuntor é de ${lim} A.` });
    }
  }
  const le = P.itens.some((i) => CAT[i.o].lm && /espelho|arandela/.test(CAT[i.o].classe || ""));
  if (!le) {
    N.luz -= 32;
    add({ id: "rosto", parte: "luz", grav: "ideia", titulo: "A luz do teto faz sombra no rosto", txt: "Luz na altura dos olhos, dos dois lados do espelho, é a que serve para barba e maquiagem.", corrige: poe("esp_led60") });
  } else add({ id: "rosto", parte: "luz", grav: "ok", titulo: "Rosto bem iluminado", txt: "A luz vem da frente, sem sombra embaixo dos olhos." });
  if (estado.teto.o === "atual" && estado.luz.g[0].k > 5e3) {
    N.luz -= 8;
    add({ id: "cor", parte: "luz", grav: "ideia", titulo: "Troque a luz fria por 4.000 K", txt: "A de 6.000 K deixa a pele pálida no espelho.", corrige: (e) => {
      const n = JSON.parse(JSON.stringify(e));
      n.luz.g[0].k = 4e3;
      return n;
    } });
  }
  if (!esp.length) {
    N.luz -= 15;
    add({ id: "semesp", parte: "luz", grav: "ideia", titulo: "Falta um espelho em cima da pia", txt: "De frente para a porta não: aqui ele fica de lado e reflete a janela.", corrige: poe("arm_esp60") });
  }
  if (!gd.length) {
    N.guardar -= 50;
    add({ id: "guardar", parte: "guardar", grav: "ideia", titulo: "Nada tem onde ficar", txt: "Frascos na janela, no vaso e na pia. Um gabinete de 68 cm e um armário de 24 cm ao lado do vaso cabem sem perder passagem.", corrige: poe("gab_68") });
  } else if (gd.length < 2) {
    N.guardar -= 18;
    add({ id: "guardar2", parte: "guardar", grav: "ideia", titulo: "Use o vão ao lado do vaso", txt: "São 25 cm que hoje só têm o cesto de lixo: cabe um armário até 1,85 m.", corrige: poe("arm_alto") });
  }
  if (P.itens.some((i) => i.o === "at_janela")) {
    N.guardar -= 20;
    add({ id: "janela", parte: "guardar", grav: "ideia", titulo: "Frascos tapam a janela", txt: "Ela é a única saída do vapor. Livre, o teto mofa menos.", alvo: "janela", corrige: (e) => ({ ...e, itens: e.itens.filter((i) => i.o !== "at_janela") }) });
  }
  if ((estado.portas.bas || 0) < 0.2) {
    N.agua -= 6;
    add({ id: "vapor", parte: "agua", grav: "ideia", titulo: "Janela fechada segura o vapor", txt: "Deixe o basculante aberto no banho e meia hora depois.", corrige: (e) => ({ ...e, portas: { ...e.portas, bas: 0.8 } }) });
  }
  const t = todos("tapete");
  if (t.length > 2) {
    N.piso -= 22;
    add({ id: "tapetes", parte: "piso", grav: "alerta", titulo: `${t.length} tapetes em 2,5 m²`, txt: "Tapete solto em piso molhado escorrega. Um só, com base de borracha, na saída do box resolve.", corrige: (e) => ({ ...e, itens: e.itens.filter((i) => !t.slice(0, -1).some((q) => q.id === i.id) && !(i.o === "at_tapvaso")) }) });
  }
  const giro = P.itens.filter((i) => {
    const v = P.testa(i);
    return v.colide?.includes("giro:C");
  });
  if (giro.length) {
    N.uso -= 15;
    add({ id: "giro", parte: "uso", grav: "alerta", titulo: "A porta bate em alguma coisa", txt: "Ela abre para dentro e precisa do canto livre.", alvo: giro[0].id });
  }
  const peso = { encaixe: 20, uso: 18, agua: 15, energia: 12, luz: 14, guardar: 14, piso: 7 }, tot = Object.values(peso).reduce((a, b) => a + b), bruta = Object.keys(peso).reduce((s, k) => s + peso[k] * Math.max(0, N[k]), 0) / tot, O = { erro: 0, alerta: 1, ideia: 2, ok: 3 };
  D.sort((a, b) => O[a.grav] - O[b.grav]);
  void circuito;
  return { nota: Math.max(0, Math.min(100, bruta)), bruta, partes: N, dicas: D };
}
function arruma(proj, estado, CAT, ex) {
  let e = estado, a = analisa(proj, e, CAT, ex);
  for (let v = 0; v < 7; v++) {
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
