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
  CIRC
} from "./c_regras_energia.js";

// v2/js/regras/quarto.js
var V = 127;
var num = (x, c = 1) => x.toFixed(c).replace(".", ",");
var clona = (e) => JSON.parse(JSON.stringify(e));
function analisa(proj, estado, CAT, ex = {}) {
  const P = new Planta(proj, estado, CAT, ex);
  P.ex = ex;
  const D = [], add = (d) => D.push(d), todos = (...k) => P.itens.filter((i) => k.includes(classe(i.o, CAT[i.o]))), um = (...k) => todos(...k)[0], tem = (o) => P.itens.some((i) => i.o === o);
  const N = { encaixe: 100, uso: 100, conforto: 100, energia: 100, luz: 100, guardar: 100, parede: 100 };
  N.encaixe -= 30 * encaixes(P, estado, add);
  const poe = (o, op = {}) => (e) => {
    const r = coloca(proj, e, CAT, ex, o, op);
    return r.itens ? { ...e, itens: r.itens } : null;
  }, tira = (f) => (e) => ({ ...e, itens: e.itens.filter((i) => !f(i)) });
  const cama = um("cama"), gr = todos("guardaroupa"), ar = um("ar"), vent = um("ventilador", "ventteto"), novoGR = gr.find((i) => CAT[i.o].lugares), criado = um("criado", "lateral");
  if (!cama) {
    N.uso -= 45;
    add({ id: "semcama", parte: "uso", grav: "alerta", titulo: "Falta a cama", txt: "Uma de casal cabe encostada no canto azul, com corredor do lado da porta.", corrige: poe("cam_estof") });
  } else {
    const b = P.envolve(cama);
    let sobra = proj.D - b.z1, quem = "a parede da porta";
    for (const i of P.itens) {
      if (i.id === cama.id || i.sobre) continue;
      const e = CAT[i.o];
      if (/^(tapete|criado|lateral|fio|cadeira|puff|banqueta|pufe)$/.test(classe(i.o, e)) || e.apoio === "parede" || e.apoio === "teto") continue;
      const v = P.envolve(i);
      if (v.x1 > b.x0 + 0.25 && v.x0 < b.x1 - 0.45 && v.z0 > b.z1 - 0.02 && v.z0 - b.z1 < sobra) {
        sobra = v.z0 - b.z1;
        quem = "“" + e.nome + "”";
      }
    }
    if (sobra < 0.45) {
      N.uso -= 28;
      add({ id: "lado", parte: "uso", grav: "alerta", titulo: "Passagem apertada ao lado da cama", txt: `Sobram ${cm(sobra)} entre a cama e ${quem}. Com 50 cm já dá para passar de frente e arrumar a cama.`, alvo: cama.id });
    } else add({ id: "lado", parte: "uso", grav: "ok", titulo: "Dá para passar ao lado da cama", txt: `Ficam ${cm(sobra)} entre a cama e ${quem}.` + (sobra < 0.6 ? " O ideal é 60 cm; aqui porta de correr compensa." : "") });
    const pe = b.x0;
    if (proj.furos[1] && pe < 0.75 && b.z0 < proj.furos[1].b) {
      N.uso -= 12;
      add({ id: "pe", parte: "uso", grav: "ideia", titulo: "A cama aperta a saída para a lavanderia", txt: `Sobram ${cm(pe)} no pé da cama e a folha tem 66 cm. Inverta a dobradiça para a porta abrir para o lado da lavanderia${pe < 0.5 ? " e troque por uma cama de 2,05 m: a sua mede 2,22" : ""}.`, alvo: cama.id });
    }
    if (!criado) {
      N.uso -= 12;
      add({ id: "criado", parte: "uso", grav: "ideia", titulo: "O celular fica no chão à noite", txt: "A tomada da cabeceira está a 80 cm do chão. Um criado de 42 cm cabe entre a cama e o guarda-roupa.", corrige: (e) => poe("cri_susp")(e) || poe("cri_gav")(e) });
    }
  }
  const giro = P.itens.filter((i) => P.testa(i).colide?.some((q) => /^giro/.test(q)));
  if (giro.length) {
    N.uso -= 16;
    add({ id: "giro", parte: "uso", grav: "alerta", titulo: "Uma porta bate ao abrir", txt: `“${CAT[giro[0].o].nome}” está no giro da porta.`, alvo: giro[0].id });
  }
  const sala = P.itens.filter((i) => CAT[i.o].tapaInterruptor);
  if (sala.length) {
    N.uso -= 6;
    add({ id: "interruptor", parte: "uso", grav: "ideia", titulo: "O armário tapa o interruptor", txt: "Ele fica a 1 m do canto. Mude para o lado da outra porta ou use o armário de 1,78 m, que deixa ele livre.", alvo: sala[0].id, corrige: poe("gr_liso", { velho: sala[0] }) });
  }
  if (tem("at_arpe") || tem("at_rasgo")) {
    N.conforto -= 22;
    add({ id: "ar", parte: "conforto", grav: "alerta", titulo: "O ar está no chão e o corte ficou aberto", txt: "O cano já tem caminho na parede azul, em cima da porta de alumínio. Falta instalar a máquina, ligar no disjuntor de 20 A que é só do ar e fechar o corte.", alvo: "arpe", corrige: (e) => {
      const r = poe("split_lg")(tira((i) => /^at_(arpe|rasgo)$/.test(i.o))(e));
      return r;
    } });
  } else if (!ar && !vent) {
    N.conforto -= 26;
    add({ id: "semar", parte: "conforto", grav: "ideia", titulo: "Quarto sem janela esquenta", txt: "São 7,5 m². Um ar de 9.000 BTU sobra; um ventilador já ajuda.", corrige: poe("split_lg") });
  } else if (ar) add({ id: "ar", parte: "conforto", grav: "ok", titulo: "Ar do tamanho certo", txt: "9.000 BTU para 7,5 m², em disjuntor só dele, longe do rosto de quem dorme." });
  const pl = estado.modelos?.PL?.o || "atual";
  if (pl !== "atual") {
    N.conforto -= 14;
    add({ id: "ventila", parte: "conforto", grav: "ideia", titulo: "Porta sem fresta corta o ar novo", txt: "O quarto não tem janela: o ar entra pela veneziana da lavanderia. Com porta fechada lisa, peça uma grade embaixo.", corrige: (e) => {
      const n = clona(e);
      n.modelos.PL = { o: "atual", c: null };
      return n;
    } });
  } else add({ id: "ventila", parte: "conforto", grav: "ideia", titulo: "A veneziana é a sua janela", txt: "É por ela que entra ar novo. Se a máquina de lavar incomodar, use só a parte de cima vazada." });
  const azul = [["fun", "do fundo"], ["dir", "da cabeceira"]].filter(([k]) => estado.paredes[k]?.o === "atual");
  if (azul.length) {
    N.parede -= 22 * azul.length;
    add({ id: "umidade", parte: "parede", grav: "alerta", titulo: "Mancha clara na parede azul é sinal de umidade", txt: "Ela aparece perto do canto e da tomada. Ache a origem antes de pintar (cano, parede externa ou falta de ventilação); tinta por cima solta de novo em meses.", corrige: (e) => {
      const n = clona(e);
      for (const [k] of azul) n.paredes[k] = { o: "azul", c: "#2f4257" };
      return n;
    } });
  } else {
    add({ id: "umidade", parte: "parede", grav: "ideia", titulo: "Antes de pintar, resolva a umidade", txt: "As manchas do canto azul voltam se a origem não for tratada. Peça para um pedreiro medir." });
  }
  if (gr.length || todos("cama").length) {
    const enc = gr.find((i) => CAT[i.o].lugares);
    if (enc) add({ id: "respiro", parte: "parede", grav: "ideia", titulo: "Deixe 1 cm atrás do armário", txt: "Em casa com umidade, o respiro atrás evita mofo na roupa.", alvo: enc.id });
  }
  if (todos("fio").length) {
    N.energia -= 24;
    add({ id: "ext", parte: "energia", grav: "alerta", titulo: "Extensão solta no meio do piso", txt: "É onde se pisa ao sair da cama. O quarto tem três tomadas; com cama e mesa no lugar certo ela não faz falta.", alvo: "ext", corrige: tira((i) => classe(i.o, CAT[i.o]) === "fio") });
  }
  const S = somaCircuitos(estado, CAT, proj);
  for (const k in S) {
    const A = S[k].reduce((s, q) => s + q[1], 0) / V, lim = CIRC[k]?.In;
    if (lim && A > lim) {
      N.energia -= 25;
      add({ id: "carga" + k, parte: "energia", grav: "alerta", titulo: "Muita coisa no mesmo disjuntor", txt: `Somam ${num(A)} A e o disjuntor é de ${lim} A.` });
    }
  }
  add({ id: "c7", parte: "energia", grav: "ideia", titulo: "O quarto divide o disjuntor com a máquina de lavar", txt: "São 20 A em 127 V, cerca de 2.500 W para os dois. Secador de cabelo junto com a máquina pode desarmar." });
  N.energia -= 3;
  const quente = estado.luz.g[0].k <= 4e3, cab = P.itens.some((i) => CAT[i.o].lm && (/arandela|abajur|criado|painelcab|aereo|^cama$|pend/.test(classe(i.o, CAT[i.o])) || /^(pend|aran|abajur)/.test(i.o)));
  if (!quente) {
    N.luz -= 22;
    add({ id: "cor", parte: "luz", grav: "ideia", titulo: "Luz branca atrapalha o sono", txt: "A sua é de cerca de 5.600 K, cor de meio-dia. Entre 2.700 e 3.000 K o quarto acalma e o azul fica mais bonito.", corrige: (e) => {
      const n = clona(e);
      n.luz.g.forEach((g, i) => {
        if (i < 6) g.k = 3e3;
      });
      return n;
    } });
  } else add({ id: "cor", parte: "luz", grav: "ok", titulo: "Luz quente, boa para dormir", txt: `Está em ${num(estado.luz.g[0].k / 1e3, 1)} mil K.` });
  if (!cab) {
    N.luz -= 26;
    add({ id: "leitura", parte: "luz", grav: "ideia", titulo: "Falta luz perto da cama", txt: "Hoje é preciso levantar para apagar. Uma luz na cabeceira resolve leitura e madrugada.", corrige: (e) => poe("pc_ripa")(e) || poe("aran_disco")(e) || poe("cri_nicho")(e) });
  } else add({ id: "leitura", parte: "luz", grav: "ok", titulo: "Tem luz na cabeceira", txt: "Dá para apagar tudo sem sair da cama." });
  const solto = todos("bagunca", "roupa").length + (tem("at_monte") ? 1 : 0) + (tem("at_rtorre") ? 1 : 0);
  if (!novoGR) {
    N.guardar -= 34;
    add({ id: "gr", parte: "guardar", grav: "ideia", titulo: "Um armário só resolve quatro móveis", txt: "Arara, armário de tecido, torre e prateleiras guardam menos que 1,78 m de guarda-roupa com porta de correr.", corrige: (e) => poe("gr_espelho")(tira((i) => /^at_(monte|rtorre|torre|escr|sacv|baixo|gtec|arara|camisetas|rato|palhaco|almr|roda|cadeira|moch|manta|mesac)$/.test(i.o))(e)) });
  } else add({ id: "gr", parte: "guardar", grav: "ok", titulo: "Roupa atrás da porta", txt: `${num(dims(CAT[novoGR.o], novoGR.pose)[0], 2)} m de armário com cabide, prateleira e gaveta.` });
  if (solto) {
    N.guardar -= Math.min(34, solto * 8);
    add({ id: "solto", parte: "guardar", grav: "ideia", titulo: "Roupa e bolsa fora do lugar", txt: `São ${solto} pontos de roupa ou mochila à vista. Tirar isso muda o quarto antes de qualquer compra.`, corrige: novoGR ? tira((i) => /bagunca|roupa/.test(classe(i.o, CAT[i.o])) || /^at_(monte|rtorre)$/.test(i.o)) : void 0 });
  }
  if (cama && !CAT[cama.o].guarda && CAT[cama.o].lugares) add({ id: "bau", parte: "guardar", grav: "ideia", titulo: "Tem espaço vazio embaixo da cama", txt: "A cama com gavetões guarda roupa de cama e casaco no mesmo lugar.", alvo: cama.id, corrige: poe("cam_bau", { velho: cama }) });
  const peso = { encaixe: 18, uso: 20, conforto: 14, energia: 10, luz: 14, guardar: 16, parede: 8 }, tot = Object.values(peso).reduce((a, b) => a + b), bruta = Object.keys(peso).reduce((s, k) => s + peso[k] * Math.max(0, N[k]), 0) / tot, O = { erro: 0, alerta: 1, ideia: 2, ok: 3 };
  D.sort((a, b) => O[a.grav] - O[b.grav]);
  return { nota: Math.max(0, Math.min(100, bruta)), bruta, partes: N, dicas: D };
}
function arruma(proj, estado, CAT, ex) {
  let e = estado, a = analisa(proj, e, CAT, ex);
  for (let v = 0; v < 9; v++) {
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
