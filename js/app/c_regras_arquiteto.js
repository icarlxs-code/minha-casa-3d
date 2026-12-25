import {
  NOMEP,
  Planta,
  SOFA,
  classe,
  cm,
  dims,
  estaAberto,
  mt,
  pTom,
  passaNaPorta,
  sem
} from "./c_regras_encaixe.js";

// v2/js/regras/tomadas.js
var TIP = { tv: [120, 1.5], console: [200, 1.5], soundbar: [50, 1.5], sub: [80, 1.5], assistente: [15, 1.5], umidificador: [25, 1.5], ventilador: [120, 1.5], projetor: [250, 1.8], monitor: [40, 1.5], pc: [450, 1.5], robo: [30, 1.5], aquecedor: [1500, 1.2], ar: [820, 1.2] };
var ELETRO = /* @__PURE__ */ new Set(["tv", "console", "soundbar", "sub", "assistente", "projetor", "monitor", "pc", "umidificador", "luminaria", "robo", "ventilador"]);
var num = (x, c = 1) => x.toFixed(c).replace(".", ",");
function aparelho(it, CAT, V = 127) {
  const e = CAT[it.o];
  if (!e) return null;
  const k = classe(it.o, e), t = TIP[k];
  if (e.bocas === 0 || e.fixo || !t && !e.plug && !e.W) return null;
  if (e.apoio === "teto" && k !== "projetor") return null;
  if (!e.plug && !t && k !== "luminaria") return null;
  const W = e.W ?? (t ? t[0] : 20), A = W / V / 0.92;
  return { id: it.id, o: it.o, nome: e.nome || it.o, k, W, A, plug: A > 10 ? 20 : e.plug || 10, bocas: e.bocas || 1, cabo: e.cabo ?? (t ? t[1] : 1.5), hdmi: e.hdmi || 0, rede: e.rede || 0, exclusivo: A > 10 || k === "ar" || k === "aquecedor", item: it };
}
function tomadasDe(proj, estado) {
  const E = estado.eletrica || {};
  return [...proj.tomadas || [], ...E.novas || []].map((t) => {
    const r = E.reguas && E.reguas[t.id];
    return { ...t, A: t.A || 10, bocasReal: t.bocas || 0, bocas: t.ok === false ? 0 : (t.bocas || 0) + (r && t.bocas ? r - 1 : 0), regua: r || 0 };
  });
}
var per = (par, x, z, W, D) => par === "fun" ? x : par === "dir" ? W + z : par === "tras" ? W + D + (W - x) : 2 * W + D + (D - z);
var vem = (s, W, D) => {
  const T = 2 * (W + D);
  s = (s % T + T) % T;
  return s <= W ? [s, 0] : s <= W + D ? [W, s - W] : s <= 2 * W + D ? [W - (s - W - D), D] : [0, D - (s - 2 * W - D)];
};
function rota(P, it, t) {
  const { W, D } = P, T = 2 * (W + D), e = P.CAT[it.o], [w, h, d] = dims(e, it.pose), par = e.apoio === "parede" || it.sobre === "painel" ? e.apoio === "parede" ? P.parede(it) : "fun" : null;
  const y = e.apoio === "parede" ? it.y : e.apoio === "teto" ? P.teto : (it.y || 0) + Math.min(0.1, h / 2);
  const s = Math.sin(it.r || 0), c = Math.cos(it.r || 0), bx = e.apoio === "parede" ? it.x : it.x - s * d / 2, bz = e.apoio === "parede" ? it.z : it.z - c * d / 2;
  const [tx, tz] = pTom(t, P), st = per(t.parede, tx, tz, W, D);
  let melhor = null;
  for (const [q, dist] of [["fun", bz], ["tras", D - bz], ["esq", bx], ["dir", W - bx]]) {
    if (par && q !== par) continue;
    const s0 = per(q, bx, bz, W, D);
    for (const dir of [1, -1]) {
      let L = ((st - s0) * dir % T + T) % T;
      if (par === q && t.parede === q && L > T / 2) continue;
      let cruza = null;
      for (const f of P.furos) {
        if (f.tipo === "janela") continue;
        const a = per(f.parede, f.a, f.a, W, D), b = per(f.parede, f.b, f.b, W, D), lo = Math.min(a, b), hi = Math.max(a, b);
        for (const m2 of [lo + 0.02, hi - 0.02]) {
          const k = ((m2 - s0) * dir % T + T) % T;
          if (k < L) cruza = f;
        }
      }
      const comp = Math.max(0, dist) + L + Math.abs(y - t.y) + 0.1;
      const nota = comp + (cruza ? 50 : 0);
      if (!melhor || nota < melhor.nota) melhor = { nota, comp, cruza, q, s0, dir, L, y, b: [bx, bz] };
    }
  }
  if (!melhor) return { comp: 99, cruza: null, pts: [] };
  const m = melhor, pts = [[m.b[0], m.y, m.b[1]]], q0 = vem(m.s0, W, D);
  pts.push([q0[0], m.y, q0[1]], [q0[0], t.y, q0[1]]);
  for (const k of [W, W + D, 2 * W + D, T]) {
    const u = ((k - m.s0) * m.dir % T + T) % T;
    if (u > 1e-3 && u < m.L) pts.push([...[0, 1].map((i) => vem(k, W, D)[i])].flatMap((v, i) => i ? [t.y, v] : [v]).concat(u));
  }
  const cant = pts.splice(3).sort((a, b) => a[3] - b[3]).map((p) => p.slice(0, 3));
  pts.push(...cant, [tx, t.y, tz]);
  return { comp: m.comp, cruza: m.cruza, pts };
}
function avalia(proj, estado, CAT, extras = {}) {
  const P = extras.planta || new Planta(proj, estado, CAT, extras), V = proj.tensao || 127, TT = tomadasDe(proj, estado), AP = P.itens.map((i) => aparelho(i, CAT, V)).filter(Boolean);
  const op = /* @__PURE__ */ new Map();
  for (const a of AP) {
    const L = [];
    for (const t of TT) {
      if (!t.bocas) continue;
      const r = rota(P, a.item, t);
      const motivo = r.cruza ? "o cabo cruzaria a " + (r.cruza.nome || "porta") : a.plug > t.A ? "o plugue de 20 A não entra em tomada de 10 A" : a.exclusivo && (t.regua || false) ? "não pode ir em régua" : r.comp > a.cabo ? "faltam " + cm(r.comp - a.cabo) + " de cabo" : "";
      L.push({ t, r, ok: !motivo, motivo });
    }
    L.sort((x, y) => y.ok - x.ok || x.r.comp - y.r.comp);
    op.set(a.id, L);
  }
  const uso = new Map(TT.map((t) => [t.id, []])), lig = /* @__PURE__ */ new Map(), ord = [...AP].sort((a, b) => op.get(a.id).filter((o) => o.ok).length - op.get(b.id).filter((o) => o.ok).length || b.W - a.W);
  const poe = (a, vis) => {
    for (const o of op.get(a.id)) {
      if (!o.ok || vis.has(o.t.id)) continue;
      vis.add(o.t.id);
      const u = uso.get(o.t.id), n = u.reduce((s, b) => s + b.bocas, 0);
      if (n + a.bocas <= o.t.bocas) {
        u.push(a);
        lig.set(a.id, o);
        return true;
      }
      for (const b of [...u]) {
        if (b.bocas < a.bocas) continue;
        u.splice(u.indexOf(b), 1);
        const ant = lig.get(b.id);
        if (poe(b, vis)) {
          u.push(a);
          lig.set(a.id, o);
          return true;
        }
        u.push(b);
        lig.set(b.id, ant);
      }
    }
    return false;
  };
  for (const a of ord) poe(a, /* @__PURE__ */ new Set());
  const ligacoes = [], faltam = [];
  for (const a of AP) {
    const o = lig.get(a.id), L = op.get(a.id);
    if (o) ligacoes.push({ item: a.id, nome: a.nome, tomada: o.t.id, nomeTomada: o.t.nome || "tomada", rota: o.r.pts, comp: o.r.comp, cabo: a.cabo, sobra: a.cabo - o.r.comp, regua: !!o.t.regua, ok: true, W: a.W, A: a.A });
    else {
      const perto = L[0], livre = L.find((x) => x.ok);
      const motivo = !L.length ? "não há tomada funcionando" : livre ? "as " + livre.t.bocas + " bocas da " + (livre.t.nome || "tomada") + " já estão ocupadas" : perto.motivo;
      ligacoes.push({ item: a.id, nome: a.nome, tomada: null, rota: perto ? perto.r.pts : [], comp: perto ? perto.r.comp : null, cabo: a.cabo, ok: false, motivo, W: a.W, A: a.A });
      faltam.push({ ...a, item: a.id, motivo, cheia: livre ? livre.t.id : null, perto: perto ? perto.t.id : null });
    }
  }
  const cargas = TT.filter((t) => t.bocas).map((t) => {
    const u = uso.get(t.id), W = u.reduce((s, a) => s + a.W, 0);
    return { id: t.id, nome: t.nome || t.id, bocas: t.bocas, usadas: u.reduce((s, a) => s + a.bocas, 0), W, A: W / V / 0.92, limite: t.regua ? Math.min(10, t.A) : t.A * Math.max(1, t.bocasReal), regua: t.regua, circ: t.circ || "?", itens: u.map((a) => a.id) };
  });
  const C = {};
  for (const c of cargas) {
    const k = C[c.circ] || (C[c.circ] = { id: c.circ, W: 0, A: 0, tomadas: [], itens: [] });
    k.W += c.W;
    k.A += c.A;
    k.tomadas.push(c.id);
    k.itens.push(...c.itens);
  }
  const circuitos = Object.values(C).map((c) => {
    const t = TT.find((x) => x.circ === c.id), ref = t && t.disj || 16;
    return { ...c, ref, folga: ref * 0.8 - c.A, ok: c.A <= ref * 0.8, estimado: !(t && t.disj) };
  });
  const res = { ligacoes, faltam, cargas, circuitos, tensao: V, tensaoCerta: !!proj.tensao, bocas: TT.reduce((s, t) => s + t.bocas, 0), usadas: AP.reduce((s, a) => s + a.bocas, 0), aparelhos: AP, dicas: [] };
  res.dicas = dicas(P, proj, estado, CAT, res, TT, extras);
  return res;
}
function troca(Q, it, L) {
  const { nota, porque, avisos, entra, ...n } = L, b = { ...it };
  delete b.sobre;
  delete b.par;
  delete b.pose;
  return { ...Q.e, itens: Q.aplica({ ...b, ...n, id: it.id }) };
}
function vao(P, a, b) {
  const A = P.envolve(a), B = P.envolve(b), g = (p, q, r, s) => Math.max(0, p - s, r - q);
  return Math.hypot(g(A.x0, A.x1, B.x0, B.x1), g(A.y0, A.y1, B.y0, B.y1), g(A.z0, A.z1, B.z0, B.z1));
}
var muda = (e, f) => {
  const n = { ...e, eletrica: { reguas: { ...e.eletrica && e.eletrica.reguas }, novas: [...e.eletrica && e.eletrica.novas || []] } };
  f(n.eletrica);
  return n;
};
function pontoNovo(P, it, a) {
  const e = P.CAT[it.o], par = e.apoio === "parede" ? P.parede(it) : it.sobre === "painel" ? "fun" : P._perto(it.x, it.z)[0][0], lat = par === "fun" || par === "tras", u0 = lat ? it.x : it.z, Lg = lat ? P.W : P.D;
  const k = a.k;
  const y = k === "ar" ? Math.max(1.9, it.y - 0.05) : e.apoio === "parede" || k === "projetor" ? k === "tv" ? it.y : Math.max(0.3, Math.min(2.2, it.y || 0.3)) : it.sobre === "painel" && P.painel ? Math.max(1, it.y + 0.12) : 0.3;
  for (let s = 0; s < 3; s += 0.05) for (const q of s ? [1, -1] : [1]) {
    const u = u0 + q * s;
    if (u < 0.1 || u > Lg - 0.1) continue;
    if (P.furos.some((f) => f.parede === par && u > f.a - 0.12 && u < f.b + 0.12 && y > (f.y0 ?? 0) - 0.1 && y < (f.y1 ?? 2.1) + 0.1)) continue;
    const Q = P.quadroLuz();
    if (Q && Q.par === par && Math.abs(u - Q.u) < Q.w / 2 + 0.1) continue;
    return { id: "nova_" + it.id, nome: "tomada nova (" + a.nome + ")", parede: par, x: par === "esq" ? 0 : par === "dir" ? P.W : u, z: par === "fun" ? 0 : par === "tras" ? P.D : u, y, bocas: a.exclusivo ? 1 : 2, A: a.plug, circ: a.exclusivo ? "exclusivo_" + it.id : "novo", ok: true, certeza: "proposta" };
  }
  return null;
}
function dicas(P, proj, estado, CAT, R, TT, ex) {
  const D = [], V = R.tensao, porId = new Map(P.itens.map((i) => [i.id, i])), add = (id, grav, titulo, txt, contas = [], o = {}) => D.push({ id: "tom_" + id, parte: "tomadas", grav, titulo, txt, contas, ...o });
  const cheias = {};
  for (const f of R.faltam) if (f.cheia) (cheias[f.cheia] = cheias[f.cheia] || []).push(f);
  for (const [tid, L] of Object.entries(cheias)) {
    const t = TT.find((x) => x.id === tid), c = R.cargas.find((x) => x.id === tid);
    const todos = [...c.itens.map((i) => R.aparelhos.find((a) => a.id === i)), ...L], W = todos.reduce((s, a) => s + a.W, 0), A = W / V / 0.92, eletro = todos.every((a) => ELETRO.has(a.k) && !a.exclusivo), n = todos.reduce((s, a) => s + a.bocas, 0);
    const contas = [`${n} plugues para ${t.bocas} bocas: ${n - t.bocas === 1 ? "falta 1" : "faltam " + (n - t.bocas)}`, `Soma: ${Math.round(W)} W ÷ ${V} V ≈ ${num(A)} A${R.tensaoCerta ? "" : " (127 V é o pior caso; falta confirmar a tensão)"}`];
    const nomes = L.map((a) => a.nome).join(", ");
    if (eletro && A <= 8 && !t.regua) {
      const q = Math.min(6, Math.max(4, n - t.bocas + 2));
      add("cheia_" + tid, "erro", "Faltam bocas de tomada", `A ${t.nome || "tomada"} tem ${t.bocas} bocas e fica sem lugar para: ${nomes}. Como são só eletrônicos leves, resolve com um filtro de linha de ${q} saídas com proteção e selo do Inmetro. Nunca use benjamim (T).`, [...contas, `Limite de um filtro de linha: 10 A. Uso previsto: ${num(A)} A`], { alvo: L[0].id, corrige: (e) => muda(e, (x) => {
        x.reguas[tid] = q;
      }) });
    } else {
      const a = L[0];
      add("cheia_" + tid, "erro", "Faltam bocas de tomada", `Não cabe na ${t.nome || "tomada"}: ${nomes}. ${eletro ? "A soma passa do que um filtro de linha aguenta com folga" : "Tem aparelho forte no meio, que não pode ir em régua"}. O certo é um ponto novo de tomada, com fio de 2,5 mm² e terra, feito por eletricista.`, contas, { alvo: a.id, corrige: (e) => {
        const p = pontoNovo(P, porId.get(a.id), a);
        return p ? muda(e, (x) => {
          x.novas = x.novas.filter((n2) => n2.id !== p.id);
          x.novas.push(p);
        }) : e;
      } });
    }
  }
  for (const a of R.faltam) {
    if (a.cheia) continue;
    const it = porId.get(a.id);
    if (a.exclusivo) {
      add("excl_" + a.id, "erro", a.nome + " precisa de tomada só dele", `Puxa ${num(a.A)} A. Precisa de um circuito exclusivo que sai direto do quadro, com disjuntor próprio, e tomada ${a.plug === 20 ? "de 20 A" : "perto dele"}. Nunca em extensão ou régua.`, [`${a.W} W ÷ ${V} V ≈ ${num(a.A)} A`], { alvo: a.id, corrige: (e) => {
        const p = pontoNovo(P, it, a);
        return p ? muda(e, (x) => {
          x.novas = x.novas.filter((n) => n.id !== p.id);
          x.novas.push(p);
        }) : e;
      } });
      continue;
    }
    const l = R.ligacoes.find((x) => x.item === a.id);
    add("cabo_" + a.id, "erro", "O cabo não chega: " + a.nome, `Não liga na tomada mais perto porque ${a.motivo}. Ou muda o aparelho de lugar, ou faz um ponto novo de tomada perto dele. Extensão fixa atravessando a sala não é solução.`, [l.comp < 90 ? `Caminho pela parede: ${mt(l.comp)}. Cabo de fábrica: ${mt(a.cabo)}` : "Sem caminho pela parede"], { alvo: a.id, corrige: (e) => {
      const p = pontoNovo(P, it, a);
      return p ? muda(e, (x) => {
        x.novas = x.novas.filter((n) => n.id !== p.id);
        x.novas.push(p);
      }) : e;
    } });
  }
  for (const c of R.cargas) {
    const ex2 = c.itens.map((i) => R.aparelhos.find((a) => a.id === i)).filter((a) => a.exclusivo);
    if (ex2.length && !String(c.circ).startsWith("exclusivo")) {
      const a = ex2[0];
      add("misto_" + a.id, "alerta", a.nome + " pede circuito próprio", `Está ligado numa tomada comum. ${a.k === "ar" ? "Ar-condicionado" : "Aparelho forte"} precisa de circuito só dele, saindo do quadro.`, [`${a.W} W ÷ ${V} V ≈ ${num(a.A)} A`], { alvo: a.id, corrige: (e) => {
        const p = pontoNovo(P, porId.get(a.id), a);
        return p ? muda(e, (x) => {
          x.novas = x.novas.filter((n) => n.id !== p.id);
          x.novas.push(p);
        }) : e;
      } });
    }
    if (c.A > (c.regua ? 8 : c.limite * 0.9)) add("forte_" + c.id, "erro", "Tomada carregada demais", `A ${c.nome} ficaria com ${num(c.A)} A.`, [`${Math.round(c.W)} W ÷ ${V} V ≈ ${num(c.A)} A; limite com folga: ${num(c.regua ? 8 : c.limite * 0.9)} A`], { alvo: c.itens[0] });
  }
  for (const c of R.circuitos) if (!c.ok) add("circ_" + c.id, "alerta", "Um circuito fica perto do limite", `Tudo que está nesse circuito soma ${num(c.A)} A. Vale dividir em dois circuitos no quadro.`, [`Folga recomendada: até 80% do disjuntor (${num(c.ref * 0.8)} A${c.estimado ? ", supondo disjuntor de 16 A" : ""})`]);
  const eletr = R.aparelhos.filter((a) => !["umidificador", "ventilador", "luminaria", "robo"].includes(a.k)), tp = P.tampos();
  for (const a of R.aparelhos) {
    const it = porId.get(a.id), e = CAT[it.o], [w, h, d] = dims(e, it.pose);
    const t = it.sobre ? tp.find((t2) => t2.de === it.sobre && Math.abs(t2.y - it.y) < 0.02) : null;
    const move = (filtro) => (e2) => {
      const Q = new Planta(proj, e2, CAT, ex), L = Q.ondeCabe(it.o, { id: it.id, max: 20 }).filter(filtro || (() => true));
      if (!L.length) return e2;
      return troca(Q, it, L[0]);
    };
    if (["soundbar", "assistente", "sub"].includes(a.k) && (t && t.fechado || a.k === "soundbar" && it.sobre !== "painel" && (it.y || 0) < 0.2 && !e.apoio.startsWith("p"))) add("abafa_" + a.id, "alerta", "O som vai sair abafado: " + a.nome, `Dentro do nicho o som bate nas paredes da caixa: o grave embola e a voz perde clareza. Coloque em cima da bancada, com a frente alinhada na borda.`, ["Cada superfície encostada reforça o grave em até 3 dB, por isso ele “embola”"], { alvo: a.id, corrige: move((n) => !(P.tampos().find((t2) => t2.de === n.sobre && Math.abs(t2.y - n.y) < 0.02) || {}).fechado) });
    if ((a.k === "console" || a.k === "pc") && t && t.fechado) {
      const f = t.livre - h;
      add("quente_" + a.id, f < 0.05 ? "alerta" : "ideia", a.nome + " precisa respirar", `No nicho sobram ${cm(f)} em cima. O ideal são 10 cm livres atrás e nos lados. Deixe as costas do nicho abertas ou passe para a bancada.`, [`Altura do nicho ${cm(t.livre)} − aparelho ${cm(h)} = ${cm(f)}`], { alvo: a.id, corrige: move((n) => !(P.tampos().find((t2) => t2.de === n.sobre && Math.abs(t2.y - n.y) < 0.02) || {}).fechado) });
    }
    if (a.k === "umidificador") {
      let m = 9, q = null;
      for (const b of eletr) {
        const j = porId.get(b.id), k = vao(P, it, j);
        if (k < m) {
          m = k;
          q = b;
        }
      }
      if (m < 1) add("umido_" + a.id, "alerta", "Umidificador perto demais dos eletrônicos", `Está a ${cm(m)} de “${q.nome}”. A névoa molha e deixa pó branco nos aparelhos. Deixe a 1 m ou mais, e longe das tomadas e do MDF.`, [`Distância: ${mt(m)}; recomendado: 1 m`], { alvo: a.id, corrige: move((n) => eletr.every((b) => vao(P, n, porId.get(b.id)) >= 1)) });
    }
  }
  const tela = R.aparelhos.find((a) => a.k === "tv") || R.aparelhos.find((a) => a.k === "projetor");
  if (tela) {
    const T = porId.get(tela.id);
    for (const a of R.aparelhos) if (a.hdmi && a.k !== "monitor" && a !== tela) {
      const j = porId.get(a.id);
      if (a.k === "pc") continue;
      const L = Math.abs(j.x - T.x) + Math.abs((j.y || 0) - T.y) + Math.abs(j.z - T.z) + 0.5;
      if (L > 5) add("hdmi_" + a.id, "alerta", "Cabo HDMI longo demais", `De “${a.nome}” até a tela dá ${mt(L)}. Em 4K a 120 quadros o cabo comum só é confiável até uns 3 a 5 m. Aproxime ou use cabo óptico.`, [`Caminho: ${mt(L)}`], { alvo: a.id });
    }
  }
  if (!D.some((d) => d.grav === "erro") && R.aparelhos.length) {
    const liv = R.bocas - R.usadas;
    add("ok", "ok", "Tudo tem onde ligar", `${R.usadas} ${R.usadas === 1 ? "plugue" : "plugues"} e ${liv} ${liv === 1 ? "boca livre" : "bocas livres"}. Todos os cabos alcançam sem cruzar porta.`, []);
  }
  return D;
}

// v2/js/regras/luminotecnica.js
var PI = Math.PI;
var clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function rgb(c) {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c || "");
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.replace(/./g, "$&$&");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}
function lrv(c, pad = 50) {
  const v = rgb(c);
  if (!v) return pad;
  const l = v.map((x) => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  return 100 * (0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]);
}
function hsl(c) {
  const v = rgb(c);
  if (!v) return { h: 0, s: 0, l: 0.5 };
  const [r, g, b] = v, M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m;
  if (!d) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = 60 * (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4);
  return { h, s, l, croma: d };
}
var grupo = (e, i) => {
  const g = e.luz && e.luz.g && e.luz.g[i];
  if (!g) return { f: i === 0 ? 1 : 0, k: null };
  return { f: g.on === false || g.on === 0 ? 0 : g.int ?? 1, k: g.k ?? null };
};
var LAMPADA_HOJE = { x: 1.279, z: 1.526, lm: 1e3, K: 6500, g: 0 };
function fontes(proj, estado, CAT, extras = {}) {
  const F = [], T = (extras.TETOS || {})[estado.teto && estado.teto.o], reb = T && +T.rebaixo || 0, yT = proj.H - reb;
  const L = T && T.luzes || [{ ...LAMPADA_HOJE, ...proj.lampada || {} }];
  L.forEach((l, n) => {
    const g = l.g ?? 0, s = grupo(estado, g);
    F.push({ id: "teto:" + n, x: l.x, z: l.z, y: l.y ?? yT - 0.02, lm: (l.lm || 0) * s.f, cheio: l.lm || 0, K: s.k || l.K || 4e3, ang: l.ang, g, ind: g === 2 || g === 3 || !!l.indireta, tipo: l.ang ? "spot" : "teto" });
  });
  for (const i of estado.itens || []) {
    const e = CAT[i.o];
    if (!e || !e.lm) continue;
    const s = grupo(estado, 5), on = i.on === void 0 ? 1 : +i.on, h = (e.dim || [0, 0.3, 0])[1];
    const y = e.apoio === "teto" ? (i.y ?? yT) - h * 0.8 : e.apoio === "parede" ? i.y ?? 1.6 : (i.y || 0) + h * 0.85;
    F.push({ id: i.id, item: 1, nome: e.nome, x: i.x, z: i.z, y, lm: e.lm * s.f * on, cheio: e.lm, K: i.k || e.K || 3e3, ang: e.ang, g: 5, ind: !!e.indireta, difusa: e.apoio !== "teto", tipo: "peça" });
  }
  return F;
}
function superficies(proj, estado, extras = {}) {
  const { W, D } = proj, H = proj.H, S = [];
  const furo = (par) => (proj.furos || []).filter((f) => f.parede === par).reduce((s, f) => s + (f.b - f.a) * ((f.y1 ?? 2.1) - (f.y0 ?? 0)), 0);
  const T = extras;
  const val = (tab, x, pad) => {
    const q = x && tab && tab[x.o];
    return x && x.c ? lrv(x.c, pad) : q && q.lrv != null ? q.lrv <= 1 ? q.lrv * 100 : q.lrv : q && q.cores && q.cores[0] ? lrv(q.cores[0].c, pad) : pad;
  };
  S.push({ id: "piso", nome: "piso", a: W * D, r: val(T.PISOS, estado.piso, 35), c: estado.piso && estado.piso.c }, { id: "teto", nome: "teto", a: W * D, r: val(T.TETOS, estado.teto, 85), c: estado.teto && estado.teto.c });
  const NP = { fun: "parede do painel", dir: "parede direita", tras: "parede da janela", esq: "parede esquerda" };
  for (const p of proj.paredes || Object.keys(NP)) {
    const lat = p === "fun" || p === "tras";
    let a = (lat ? W : D) * H - furo(p);
    if (p === "fun" && estado.painel && !/^(sem|nada)/.test(estado.painel.o || "sem")) {
      const w = proj.painel && proj.painel.w || 1.8, h = proj.painel && proj.painel.y1 ? proj.painel.y1 - proj.painel.y0 : 1.2;
      a -= w * h;
      S.push({ id: "painel", nome: "painel", a: w * h, r: val(T.PAINEIS, estado.painel, 8), c: estado.painel.c || "#141414" });
    }
    if (p === "tras" && estado.cortina && !/^(sem|nada)/.test(estado.cortina.o || "sem")) {
      const f = (1 - (estado.cortina.abre ?? 0)) * 0.9 + 0.1, k = (lat ? W : D) * H * f * 0.95;
      a = Math.max(0, a - k * 0.7);
      S.push({ id: "cortina", nome: "cortina", a: k, r: val(T.CORTINAS, estado.cortina, 45), c: estado.cortina.c });
    }
    S.push({ id: "parede:" + p, nome: NP[p], a: Math.max(0, a), r: val(T.PAREDES, estado.paredes && estado.paredes[p], 70), c: estado.paredes && estado.paredes[p] && estado.paredes[p].c });
  }
  return S;
}
function direta(F, x, y, z) {
  let E = 0;
  for (const f of F) {
    if (!f.lm || f.ind) continue;
    const dy = f.y - y;
    if (dy <= 0.02) continue;
    const d2 = (f.x - x) ** 2 + dy * dy + (f.z - z) ** 2, c = dy / Math.sqrt(d2);
    let I;
    if (f.ang) {
      const m = Math.log(0.5) / Math.log(Math.cos(Math.min(80, f.ang / 2) * PI / 180));
      I = f.lm * (m + 1) / (2 * PI) * c ** m;
    } else I = f.difusa ? f.lm / (4 * PI) : f.lm / PI * c;
    E += I * c / d2;
  }
  return E;
}
function calcula(proj, estado, CAT, extras = {}, op = {}) {
  const F = op.fontes || fontes(proj, estado, CAT, extras), S = op.sup || superficies(proj, estado, extras);
  let A = 0, R = 0;
  for (const s of S) {
    A += s.a;
    R += s.a * s.r / 100;
  }
  const lm = F.reduce((s, f) => s + f.lm, 0), perda = 0.8;
  const aberto = (proj.furos || []).filter((f) => f.tipo === "vao").reduce((s, f) => s + (f.b - f.a) * f.y1, 0);
  const At = A + aberto, rm = clamp(R / At, 0.05, 0.88);
  const r1 = F.reduce((s, f) => s + f.lm * (f.ind ? 0.8 : f.difusa ? rm : 0.6 * (S[0].r / 100) + 0.4 * rm), 0);
  const ind = r1 / (At * (1 - rm)) * perda;
  const G = op.n || 6, P = [];
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) P.push(direta(F, (i + 0.5) / G * proj.W, 0.75, (j + 0.5) / G * proj.D) * perda + ind);
  const med = P.reduce((a, b) => a + b, 0) / P.length, min = Math.min(...P);
  const k = F.filter((f) => f.lm > 0);
  const K = k.length ? k.reduce((s, f) => s + f.K * f.lm, 0) / lm : 0, kv = k.map((f) => f.K);
  return { lux: med, min, unif: med ? min / med : 0, indireta: ind, lm, K, kdif: kv.length ? Math.max(...kv) - Math.min(...kv) : 0, reflet: rm, camadas: new Set(k.map((f) => f.tipo === "peça" ? "p" + (f.y < 1.2 ? "b" : "a") : f.g)).size, fontes: F, sup: S, em: (x, y, z) => direta(F, x, y, z) * perda + ind };
}
var lumensPara = (c, alvo) => c.lux > 0 ? c.lm * alvo / c.lux : null;

// v2/js/regras/ambientes.js
var AMBIENTES = { sala: {
  nome: "Sala de estar",
  zonas: ["assistir", "conversar", "passar", "trabalhar ou jogar"],
  folgas: [{ id: "passagem", min: 0.6, ideal: 0.8, txt: "Corredor entre móveis", certeza: "pratica" }, { id: "sofa_centro", min: 0.35, ideal: 0.45, txt: "Entre o sofá e a mesa de centro", certeza: "pratica" }, { id: "cadeira", min: 0.6, ideal: 0.8, txt: "Atrás da mesa para puxar a cadeira", certeza: "pratica" }, { id: "acessivel", min: 0.9, ideal: 0.9, txt: "Largura para cadeira de rodas", certeza: "norma", norma: "NBR 9050" }, { id: "giro", min: 1.5, ideal: 1.5, txt: "Círculo livre para dar a volta completa com cadeira de rodas", certeza: "norma", norma: "NBR 9050" }],
  luz: { geral: [100, 200], leitura: [300, 500], K: [2700, 3500], irc: 80, certeza: "pratica", nota: "Faixa da antiga NBR 5413, cancelada; a norma atual (NBR ISO/CIE 8995-1) é para locais de trabalho." },
  tv: { distancia: [1.2, 1.9], alturaOlho: 1.1, anguloMaxV: 15, certeza: "pratica" },
  eletrica: { tomadaPorPerimetro: 5, certeza: "norma", norma: "NBR 5410" },
  ar: { btuM2: 600, btuPessoa: 600, certeza: "estimativa" },
  som: { rt60: [0.3, 0.6], certeza: "pratica" },
  cats: ["sofa", "sofacama", "poltrona", "puff", "tv", "rack", "console", "soundbar", "sub", "assistente", "centro", "lateral", "tapete", "cadeira", "mesa", "monitor", "pc", "luminaria", "pendente", "arandela", "quadro", "espelho", "planta", "ar", "ventilador", "umidificador", "robo", "projetor", "tela", "caixateto"],
  olhar: ["Paredes: comprimento, altura e onde há porta, janela e passagem", "Lado e sentido em que cada porta abre", "Tomadas: quantas bocas e altura; caixas quebradas", "Quadro de luz: precisa ficar livre", "Teto: gesso, laje, altura e onde está a lâmpada", "Janela: de que lado entra a luz do dia", "Sofá e TV: distância e altura dos olhos", "Reflexos na TV: lâmpada e janela em frente", "Piso: tamanho da peça e sentido das juntas", "Sinais de umidade perto de banheiro e cozinha"]
} };
var perfil = (t) => AMBIENTES[t] || AMBIENTES.sala;

// v2/js/regras/arquiteto.js
var PI2 = Math.PI;
var clamp2 = (x, a, b) => Math.max(a, Math.min(b, x));
var num2 = (x, c = 1) => x.toFixed(c).replace(".", ",");
var pct = (x) => Math.round(x * 100) + "%";
var faixa = (x, a, b, qa, qb) => x < a ? 100 * clamp2(1 - (a - x) / qa, 0, 1) : x > b ? 100 * clamp2(1 - (x - b) / qb, 0, 1) : 100;
var PESO = { encaixe: 18, circulacao: 16, tv: 15, luz: 13, tomadas: 12, cores: 9, conforto: 9, clima: 8 };
var NOMES = { encaixe: "Encaixe", circulacao: "Passagem livre", tv: "TV e reflexos", luz: "Iluminação", tomadas: "Tomadas e cabos", cores: "Cores", conforto: "Aconchego e som", clima: "Ar e frescor" };
var LIVRE = (e) => e.apoio === "chao" || e.apoio === "mesa" || !e.apoio;
function base(proj, estado, CAT, ex) {
  const P = new Planta(proj, estado, CAT, ex), por = {};
  for (const i of P.itens) {
    const k = classe(i.o, CAT[i.o]);
    (por[k] = por[k] || []).push(i);
  }
  const um = (...k) => {
    for (const x of k) if (por[x]) return por[x][0];
    return null;
  };
  const sofa = um("sofa", "sofacama") || um("poltrona"), tv = um("tv", "tela"), B = { P, proj, estado, CAT, ex, por, um, sofa, tv, L: calcula(proj, estado, CAT, ex) };
  if (sofa) {
    const e = CAT[sofa.o], a = e.assento || 0.43;
    B.olho = { x: sofa.x, y: a + 0.68, z: sofa.z };
  }
  return B;
}
function telaDe(P, it) {
  const e = P.CAT[it.o], [w, h, d] = dims(e, it.pose), n = [Math.sin(it.r || 0), Math.cos(it.r || 0)];
  let W = w * 0.985, Hh = h * 0.96;
  const y = e.apoio === "parede" ? it.y : (it.y || 0) + h / 2;
  const pol = e.pol || Math.hypot(W, Hh) / 0.0254;
  return { x: it.x + n[0] * d, z: it.z + n[1] * d, y, w: W, h: Hh, n, pol, diag: pol * 0.0254 };
}
function reflexo(T, olho, f) {
  const [nx, nz] = T.n, dO = (olho.x - T.x) * nx + (olho.z - T.z) * nz, dF = (f.x - T.x) * nx + (f.z - T.z) * nz;
  if (dO <= 0.02 || dF <= 0.02) return null;
  const t = dO / (dO + dF), ex = olho.x - 2 * dO * nx, ez = olho.z - 2 * dO * nz;
  const E = { x: olho.x + (f.x - olho.x) * 0, y: 0 };
  const px = ex + (f.x - ex) * t, py = olho.y + (f.y - olho.y) * t, pz = ez + (f.z - ez) * t;
  const u = (px - T.x) * nz - (pz - T.z) * nx, v = py - T.y;
  const m = 0.03;
  return Math.abs(u) <= T.w / 2 + m && Math.abs(v) <= T.h / 2 + m ? { u, v } : null;
}
function pTV(B, D) {
  const { P, tv, sofa, olho, CAT, proj, estado } = B;
  if (!tv || !olho) return tv || sofa ? 70 : 60;
  const T = telaDe(P, tv), e = CAT[tv.o], k = classe(tv.o, e), dx = olho.x - T.x, dz = olho.z - T.z, dist = Math.abs(dx * T.n[0] + dz * T.n[1]), reta = Math.hypot(dx, dz), r = reta / T.diag;
  let n = 100;
  const [a, b] = perfil(proj.tipo).tv.distancia;
  const pMin = reta / b / 0.0254, pMax = reta / a / 0.0254, nd = faixa(r, a, b, 0.5, 1.6);
  n -= (100 - nd) * 0.4;
  const contas = [`Do sofá até a tela: ${mt(reta)}`, `Diagonal de ${Math.round(T.pol)}": ${mt(T.diag)}`, `Conforto em 4K: ${num2(a)} a ${num2(b)} vezes a diagonal → ${Math.round(pMin)}" a ${Math.round(pMax)}"`];
  if (r < a - 0.02) D.push({ id: "tv_perto", parte: "tv", grav: r < 0.95 ? "alerta" : "ideia", titulo: "TV grande para essa distância", txt: `Você senta a ${mt(reta)} de uma tela de ${Math.round(T.pol)}". Vai ter que mexer a cabeça para ver os cantos. Para esse lugar, até ${Math.round(pMax)}" fica confortável.`, contas, alvo: tv.id, corrige: trocaTam(B, tv, pMax, pMin) });
  else if (r > b + 0.05) D.push({ id: "tv_longe", parte: "tv", grav: "ideia", titulo: "Cabe uma TV maior aí", txt: `A ${mt(reta)} dá para subir para ${Math.round(pMin)}" ou mais e ganhar imersão de cinema sem cansar.`, contas, alvo: tv.id, corrige: trocaTam(B, tv, pMax, pMin) });
  else D.push({ id: "tv_dist", parte: "tv", grav: "ok", titulo: "Distância da TV está boa", txt: `${Math.round(T.pol)}" a ${mt(reta)} é confortável.`, contas });
  const angV = Math.atan2(T.y - olho.y, dist || 0.01) * 180 / PI2, lim = 15;
  n -= (100 - faixa(angV, -10, lim, 15, 15)) * 0.2;
  const yB = olho.y + Math.tan(8 * PI2 / 180) * dist;
  if (angV > lim) D.push({ id: "tv_alta", parte: "tv", grav: "alerta", titulo: "TV alta demais", txt: `O centro da tela está ${cm(T.y - olho.y)} acima dos seus olhos. Isso cansa o pescoço. Baixe o centro para perto de ${mt(yB)}.`, contas: [`Olho sentado: ${mt(olho.y)} · centro da tela: ${mt(T.y)}`, `Ângulo para cima: ${Math.round(angV)}° (até ${lim}° é confortável)`], alvo: tv.id, corrige: (e2) => {
    const Q = B.P, h = dims(CAT[tv.o], tv.pose)[1];
    for (let y = Math.max(h / 2 + 0.3, yB); y < tv.y; y += 0.04) {
      const m = Q.naParede({ ...tv }, Q.parede(tv), ["fun", "tras"].includes(Q.parede(tv)) ? tv.x : tv.z, y);
      if (m.y < tv.y - 0.02 && Q.testa(m).ok) return { ...e2, itens: e2.itens.map((i) => i.id === tv.id ? m : i) };
    }
    return e2;
  } });
  const lado = Math.atan2(Math.abs(dx * T.n[1] - dz * T.n[0]), dist || 0.01) * 180 / PI2, s = [Math.sin(sofa.r || 0), Math.cos(sofa.r || 0)], vira = Math.acos(clamp2((-dx * s[0] - dz * s[1]) / (reta || 1), -1, 1)) * 180 / PI2, ruim = Math.max(lado, vira);
  n -= (100 - faixa(ruim, 0, 20, 1, 50)) * 0.25;
  if (ruim > 30) D.push({ id: "tv_lado", parte: "tv", grav: "alerta", titulo: vira > 30 ? "O sofá não olha para a TV" : "Você vê a TV muito de lado", txt: `São ${Math.round(ruim)}° de giro. Até 30° é confortável. Alinhe o centro do sofá com o centro da tela.`, contas: [`Ângulo da tela: ${Math.round(lado)}° · giro do pescoço: ${Math.round(vira)}°`], alvo: sofa.id, corrige: mover(B, sofa, (q) => {
    const x = q.x - T.x, z = q.z - T.z, R2 = Math.hypot(x, z);
    const f = Math.acos(clamp2((-x * Math.sin(q.r) - z * Math.cos(q.r)) / R2, -1, 1)) * 180 / PI2, l = Math.atan2(Math.abs(x * T.n[1] - z * T.n[0]), Math.abs(x * T.n[0] + z * T.n[1])) * 180 / PI2;
    return Math.max(f, l) <= 30 ? -Math.max(f, l) - 20 * Math.abs(R2 / T.diag - 1.5) : null;
  }) });
  const R = [];
  if (k !== "tela") {
    for (const f of B.L.fontes) if (f.lm > 0 && !f.ind) {
      const q = reflexo(T, olho, f);
      if (q) R.push({ f, q });
    }
    for (const f of proj.furos || []) {
      if (!(f.tipo === "janela" || f.ext)) continue;
      const ab = estado.cortina && !/^(sem|nada)/.test(sem(estado.cortina.o || "sem")) ? estado.cortina.abre ?? 1 : 1;
      if (ab < 0.15) continue;
      let hit = 0;
      for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
        const u = f.a + (f.b - f.a) * (i + 0.5) / 5, y = (f.y0 || 0) + ((f.y1 || 2.1) - (f.y0 || 0)) * (j + 0.5) / 4, p = f.parede === "fun" ? [u, 0] : f.parede === "tras" ? [u, proj.D] : f.parede === "esq" ? [0, u] : [proj.W, u];
        if (reflexo(T, olho, { x: p[0], y, z: p[1] })) hit++;
      }
      if (hit) R.push({ jan: f, hit: hit / 20 });
    }
  }
  const lam = R.filter((r2) => r2.f), jan = R.filter((r2) => r2.jan);
  if (lam.length) {
    n -= Math.min(18, 9 * lam.length);
    const gs = [...new Set(lam.filter((r2) => !r2.f.item).map((r2) => r2.f.g))], it = lam.filter((r2) => r2.f.item).map((r2) => r2.f.id);
    D.push({ id: "reflexo_luz", parte: "tv", grav: "alerta", titulo: "A lâmpada aparece refletida na TV", txt: `Do sofá, ${lam.length === 1 ? "a luz “" + (lam[0].f.nome || "lâmpada do teto") + "” reflete" : lam.length + " luzes refletem"} na tela. Na hora do filme use só luz indireta, ou apague ${lam.length === 1 ? "essa" : "essas"}.`, contas: [`Reflexo a ${cm(Math.abs(lam[0].q.u))} do centro da tela, na horizontal`], alvo: tv.id, corrige: (e2) => ({ ...e2, luz: { ...e2.luz, g: e2.luz.g.map((g, i) => gs.includes(i) ? { ...g, on: 0 } : i === 2 || i === 4 ? { ...g, on: 1, int: Math.max(0.4, g.int ?? 0.4) } : g) }, itens: e2.itens.map((i) => it.includes(i.id) ? { ...i, on: 0 } : i) }) });
  }
  if (jan.length) {
    n -= Math.min(14, 6 + 10 * jan[0].hit);
    D.push({ id: "reflexo_janela", parte: "tv", grav: "alerta", titulo: "De dia, a janela reflete na TV", txt: `A claridade da ${jan.map((j) => j.jan.nome || "janela").join(" e da ")} bate na tela e volta para o seu olho. Feche a cortina na hora de assistir ou use tecido que escurece.`, contas: [`Cerca de ${pct(jan[0].hit)} da abertura aparece na tela`], alvo: tv.id, corrige: estado.cortina && !/^(sem|nada)/.test(sem(estado.cortina.o || "sem")) ? (e2) => ({ ...e2, cortina: { ...e2.cortina, abre: 0 } }) : void 0 });
  }
  if (!R.length && k !== "tela") D.push({ id: "reflexo_ok", parte: "tv", grav: "ok", titulo: "Nenhum reflexo na tela", txt: "Do sofá, nenhuma lâmpada acesa nem a janela aparece espelhada na TV.", contas: [] });
  if (e.apoio === "parede" && e.kg >= 12 && k === "tv") {
    const pp = P.painel && P.parede(tv) === "fun" && Math.abs(tv.z - P.painel.esp) < 0.03 ? P.painel : null, max = pp ? pp.kgMax ?? 30 : 40, ref = pp && pp.reforcado;
    if (e.kg > max && !ref) {
      n -= pp ? 22 : 8;
      D.push({ id: "tv_peso", parte: "tv", grav: pp ? "erro" : "alerta", titulo: pp ? "Esse painel não segura essa TV" : "TV pesada para tijolo furado", txt: pp ? `A TV pesa ${num2(e.kg, 0)} kg e o painel aguenta com segurança até ${max} kg. Use painel reforçado: compensado naval ou MDF de 18 mm preso em perfis de metal, com o suporte parafusado na estrutura e não só na chapa.` : `São ${num2(e.kg, 0)} kg. A parede é de tijolo furado: use bucha química ou bucha própria para tijolo furado, em pelo menos 6 pontos, ou uma chapa de compensado de 18 mm atrás para dividir o peso.`, contas: [`Peso da TV: ${num2(e.kg, 0)} kg; com folga de 2×: ${num2(e.kg * 2, 0)} kg no suporte`, "Limites do painel e da parede são estimados: confirme com o fabricante do suporte"], alvo: tv.id, corrige: pp ? painelForte(B, e) : void 0 });
    }
  }
  return clamp2(n, 0, 100);
}
var painelForte = (B, e) => {
  const Q = Object.entries(B.ex.PAINEIS || {}).filter(([, p]) => p.reforcado || (p.kgMax || 0) >= e.kg);
  if (!Q.length) return void 0;
  return (s) => ({ ...s, painel: { ...s.painel, o: Q[0][0] } });
};
function trocaTam(B, tv, pMax, pMin) {
  const { CAT, P } = B, alvo = Math.sqrt(pMax * pMin);
  const L = Object.entries(CAT).filter(([k, e]) => classe(k, e) === classe(tv.o, CAT[tv.o]) && e.pol && k !== tv.o && e.pol <= pMax + 1 && e.pol >= pMin - 1).sort((a, b) => Math.abs(a[1].pol - alvo) - Math.abs(b[1].pol - alvo));
  for (const [k] of L) {
    const n = P.ajusta({ ...tv, o: k }, { perto: tv });
    if (n && Math.hypot(n.x - tv.x, n.z - tv.z) < 0.5) return (e) => ({ ...e, itens: e.itens.map((i) => i.id === tv.id ? n : i) });
  }
  return void 0;
}
function mover(B, it, nota) {
  return (e) => {
    const Q = new Planta(B.proj, e, B.CAT, B.ex), C = [], E = B.CAT[it.o];
    const p = (o) => {
      const n = { ...it, ...o };
      const s = nota(n);
      if (s != null) C.push([s - 0.35 * Math.hypot(n.x - it.x, n.z - it.z), n]);
    };
    for (let x = 0.2; x < Q.W; x += 0.1) for (let z = 0.2; z < Q.D; z += 0.1) for (const r of [it.r || 0, 0, PI2 / 2, PI2, -PI2 / 2]) p({ x, z, r });
    C.sort((a, b) => b[0] - a[0]);
    const ok = Q._okCom(it);
    let v = 0;
    for (const [, n] of C) {
      if (v++ > 4e3) break;
      if (ok(n)) return { ...e, itens: Q.aplica(n) };
    }
    return e;
  };
}
function pCirc(B, D) {
  const { P, sofa, CAT, proj } = B, F = perfil(proj.tipo).folgas[0], c = P.circula();
  B.circ = c;
  let n = 100;
  if (c.pior) {
    const l = c.pior.larg;
    n = faixa(l, F.ideal - 0.1, 9, F.ideal - 0.15, 1);
    const nome = `${c.pior.deNome} → ${c.pior.nome}`;
    if (l < F.min - 0.02) D.push({ id: "passagem", parte: "circulacao", grav: l < 0.45 ? "erro" : "alerta", titulo: "Passagem apertada", txt: `No caminho ${nome} o ponto mais estreito tem ${cm(l)}. Para andar sem virar de lado são ${cm(F.min)}, e ${cm(F.ideal)} é confortável.`, contas: c.pares.map((p) => `${p.nome}: ${cm(p.larg)}`), corrige: abre(B) });
    else D.push({ id: "passagem_ok", parte: "circulacao", grav: "ok", titulo: "Dá para andar bem", txt: c.pior.limite ? "Os móveis não estreitam nenhum caminho entre as portas." : `O ponto mais estreito entre os móveis tem ${cm(l)}.`, contas: c.pares.map((p) => `${p.nome}: ${cm(p.larg)}`) });
  }
  if (c.sofa && c.sofa.larg < 0.33) {
    n -= 12;
    D.push({ id: "chegar_sofa", parte: "circulacao", grav: "alerta", titulo: "Difícil chegar no sofá", txt: `O melhor caminho até “${c.sofa.nome}” tem ${cm(c.sofa.larg)}. Deixe pelo menos 35 cm entre ele e o que está na frente.`, contas: [], alvo: c.sofa.para });
  }
  if (sofa) {
    const e = CAT[sofa.o];
    if (e.abre && e.abre.extra && !estaAberto(sofa)) {
      const t = P.testa({ ...sofa, aberto: 1 }), a = P.circula({ aberto: sofa.id }), l = a.pior ? a.pior.larg : 9;
      const bate = t.motivos.find((m) => m.cod === "colide" || m.cod === "fora" || m.cod === "painel");
      if (bate) {
        n -= 15;
        D.push({ id: "sofa_abre", parte: "circulacao", grav: "alerta", titulo: "O sofá não abre inteiro", txt: `Aberto ele avança ${cm(e.abre.extra)}. ${bate.txt} Afaste o que está na frente ou escolha um sofá sem retrátil.`, contas: [`Fundo fechado ${cm(dims(e, sofa.pose)[2])} + abertura ${cm(e.abre.extra)}`], alvo: sofa.id });
      } else if (l < 0.55) {
        n -= 6;
        D.push({ id: "sofa_abre", parte: "circulacao", grav: "ideia", titulo: "Sofá aberto fecha a passagem", txt: `Aberto, sobram ${cm(l)} para passar. Serve para a hora do filme, mas no dia a dia deixe fechado.`, contas: [`Passagem fechado: ${cm(c.pior.larg)} · aberto: ${cm(l)}`], alvo: sofa.id });
      }
    }
    const ce = B.um("centro");
    if (ce) {
      const g = vao(P, sofa, ce);
      if (g < 0.33 && g >= 0) {
        n -= 8;
        D.push({ id: "centro_perto", parte: "circulacao", grav: "alerta", titulo: "Mesa de centro colada no sofá", txt: `São ${cm(g)} entre os dois. O bom é de 35 a 45 cm: dá para passar a perna e ainda alcançar o copo.`, contas: [], alvo: ce.id, corrige: mover(B, ce, (q) => {
          const v = vao(P, sofa, q);
          return v >= 0.35 && v <= 0.6 ? -Math.abs(v - 0.42) * 4 : null;
        }) });
      }
    }
  }
  for (const m of P.itens) {
    const e = CAT[m.o];
    if (classe(m.o, e) !== "mesa" || dims(e, m.pose)[1] < 0.6) continue;
    const f = P.livreFrente({ ...m });
    const cad = P.itens.some((i) => ["cadeira", "banqueta"].includes(classe(i.o, CAT[i.o])) && Math.hypot(i.x - m.x, i.z - m.z) < 1);
    if (!cad && f < 0.6) {
      n -= 6;
      D.push({ id: "mesa_frente_" + m.id, parte: "circulacao", grav: "alerta", titulo: "Falta espaço para a cadeira", txt: `Na frente de “${e.nome}” há ${cm(f)}. Precisa de 60 cm para sentar e 80 cm para levantar com folga.`, contas: [], alvo: m.id });
    }
  }
  return clamp2(n, 0, 100);
}
function abre(B) {
  return (e) => {
    let Q = new Planta(B.proj, e, B.CAT, B.ex), l = Q.circula().pior.larg, melhor = null;
    const M = Q.itens.filter((i) => (B.CAT[i.o].apoio || "chao") === "chao" && !i.fixo);
    for (const it of M) {
      const ok = Q._okCom(it);
      for (let x = 0.25; x < Q.W; x += 0.25) for (let z = 0.25; z < Q.D; z += 0.25) {
        const n2 = { ...it, x, z };
        if (!ok(n2)) continue;
        const it2 = Q.aplica(n2), v = new Planta(B.proj, { ...e, itens: it2 }, B.CAT, B.ex).circula({ q: 0.1 }).pior.larg - 0.12 * Math.hypot(x - it.x, z - it.z);
        if (v > l + 0.04 && (!melhor || v > melhor.v)) melhor = { v, itens: it2 };
      }
    }
    if (!melhor) return e;
    const n = { ...e, itens: melhor.itens };
    return new Planta(B.proj, n, B.CAT, B.ex).circula().pior.larg > l ? n : e;
  };
}
function pLuz(B, D) {
  const { L, estado, proj, sofa } = B, p = perfil(proj.tipo).luz, [a, b] = p.geral;
  let n = faixa(L.lux, a, b * 1.8, a * 1.1, b * 3) * 0.55;
  const contas = [`${Math.round(L.lm)} lumens em ${num2(proj.W * proj.D)} m²`, `Média na altura da mesa: ${Math.round(L.lux)} lux (faixa boa: ${a} a ${b}; para ler, ${p.leitura[0]})`, "Faixa usada como prática em casa, da antiga NBR 5413"];
  const g = estado.luz && estado.luz.g || [];
  if (L.lux < a * 0.9) {
    const ap = L.fontes.filter((f2) => f2.lm < f2.cheio * 0.98), cheio = ap.length ? calcula(proj, B.cheio || (B.cheio = { ...estado, luz: { ...estado.luz, g: g.map((x) => ({ ...x, on: 1, int: 1 })) }, itens: (estado.itens || []).map((i) => B.CAT[i.o] && B.CAT[i.o].lm ? { ...i, on: 1 } : i) }), B.CAT, B.ex).lux : L.lux;
    const f = lumensPara(L, (a + b) / 2), dá = cheio > L.lux * 1.1;
    D.push({ id: "pouca_luz", parte: "luz", grav: L.lux < a * 0.5 && !dá ? "alerta" : "ideia", titulo: dá ? "A luz está baixa agora" : "Pouca luz para a sala", txt: dá ? `Está com ${Math.round(L.lux)} lux. Com tudo aceso chega a ${Math.round(cheio)} lux.` : `Mesmo com tudo aceso são ${Math.round(L.lux)} lux.${f ? ` Para ficar claro de verdade precisa de uns ${Math.round(f / 100) * 100} lumens no total: ` : " "}some sanca de LED, spots ou uma luminária de piso.`, contas, corrige: dá ? (e) => ({ ...e, luz: { ...e.luz, g: e.luz.g.map((x, i) => L.fontes.some((q) => q.g === i) ? { ...x, on: 1, int: 1 } : x) }, itens: e.itens.map((i) => B.CAT[i.o] && B.CAT[i.o].lm ? { ...i, on: 1 } : i) }) : void 0 });
  } else D.push({ id: "luz_ok", parte: "luz", grav: "ok", titulo: "Boa quantidade de luz", txt: `${Math.round(L.lux)} lux em média.`, contas });
  const c = L.camadas;
  n += c >= 3 ? 20 : c === 2 ? 14 : c === 1 ? 5 : 0;
  if (c < 2) D.push({ id: "camadas", parte: "luz", grav: "ideia", titulo: "Só um ponto de luz deixa a sala chapada", txt: "Sala bonita tem três camadas: luz geral, luz indireta (sanca ou fita de LED) e luz de canto (abajur, arandela). Cada uma num botão.", contas: [`Camadas acesas agora: ${c}`] });
  if (L.lm > 0) {
    const k = L.K;
    n += faixa(k, p.K[0] - 100, p.K[1] + 500, 700, 2500) * 0.15;
    if (k > 4600) D.push({ id: "luz_fria", parte: "luz", grav: "ideia", titulo: "Luz branca demais para relaxar", txt: `A luz está em ${Math.round(k / 100) * 100} K, tom de escritório. Para a noite, 2.700 a 3.000 K aconchega; 4.000 K serve para jogar ou trabalhar.`, contas: [], corrige: (e) => ({ ...e, luz: { ...e.luz, g: e.luz.g.map((x, i) => i === 7 || i === 6 ? x : { ...x, k: 3e3 }) } }) });
    if (L.kdif > 1300) {
      n -= 5;
      D.push({ id: "mistura_k", parte: "luz", grav: "ideia", titulo: "Tons de luz misturados", txt: `Há ${Math.round(L.kdif / 100) * 100} K de diferença entre as luzes acesas. Deixe todas no mesmo tom e a sala parece mais cara.`, contas: [], corrige: (e) => ({ ...e, luz: { ...e.luz, g: e.luz.g.map((x, i) => i === 7 || i === 6 ? x : { ...x, k: 3e3 }) }, itens: e.itens.map((i) => i.k ? { ...i, k: 3e3 } : i) }) });
    }
  }
  n += faixa(L.unif, 0.35, 1, 0.35, 1) * 0.1;
  return clamp2(n, 0, 100);
}
function corDaPeca(it, e) {
  return it.c || e.cores && e.cores[0] && (e.cores[0].c || e.cores[0]) || null;
}
function pCor(B, D) {
  const { L, P, CAT, estado, proj } = B, S = L.sup.filter((s) => s.a > 0.05).map((s) => ({ ...s }));
  for (const i of P.itens) {
    const c = corDaPeca(i, CAT[i.o]);
    if (typeof c !== "string") continue;
    const [w, h, d] = dims(CAT[i.o], i.pose), k = classe(i.o, CAT[i.o]);
    S.push({ id: i.id, nome: CAT[i.o].nome, a: k === "tapete" ? w * d : CAT[i.o].apoio === "parede" ? w * h : (w * h + d * h) * 0.7, r: lrv(c), c, it: i });
  }
  let n = 100;
  const A = S.reduce((s, x) => s + x.a, 0), cor = (x) => {
    if (!x.c) return "neutro";
    const q = hsl(x.c);
    if (q.croma < 0.1 || q.l < 0.08 || q.l > 0.95) return x.r > 55 ? "neutro claro" : x.r < 18 ? "neutro escuro" : "neutro médio";
    return "tom " + Math.round(q.h / 45) % 8 + (q.l < 0.35 ? "e" : q.l > 0.72 ? "c" : "");
  };
  const G = {};
  for (const s of S) {
    const k = cor(s);
    G[k] = (G[k] || 0) + s.a;
  }
  const O = Object.entries(G).sort((a, b) => b[1] - a[1]), p = O.map((o) => o[1] / A), vivas = Object.keys(G).filter((k) => k.startsWith("tom") && G[k] / A > 0.015);
  const contas = [`Divisão hoje: ${p.slice(0, 3).map(pct).join(" / ")} (o clássico é 60 / 30 / 10)`];
  B.pal = O;
  if (vivas.length > 4) {
    n -= 18;
    D.push({ id: "muitas_cores", parte: "cores", grav: "ideia", titulo: "Cores demais competindo", txt: `São ${vivas.length} famílias de cor. Fique com uma base neutra, uma segunda cor e só um destaque em almofada, quadro ou LED.`, contas });
  }
  if (!vivas.length && p[0] > 0.82) {
    n -= 10;
    D.push({ id: "sem_destaque", parte: "cores", grav: "ideia", titulo: "Falta um destaque", txt: "Está tudo no mesmo tom. Uma cor em uns 10% da sala (almofadas, quadro, planta) já dá vida.", contas });
  }
  const teto = S.find((s) => s.id === "teto"), piso = S.find((s) => s.id === "piso"), pw = S.filter((s) => s.id.startsWith("parede:") || s.id === "cortina"), mw = pw.reduce((s, x) => s + x.a * x.r, 0) / (pw.reduce((s, x) => s + x.a, 0) || 1), area = proj.W * proj.D;
  if (teto && teto.r < mw - 8 && proj.H < 2.6) {
    n -= 16;
    D.push({ id: "teto_escuro", parte: "cores", grav: "ideia", titulo: "Teto escuro abaixa a sala", txt: `Com ${mt(P.teto)} de altura, teto mais escuro que as paredes dá sensação de aperto. Teto branco fosco levanta o ambiente.`, contas: [`Claridade do teto: ${Math.round(teto.r)}% · paredes: ${Math.round(mw)}%`], corrige: (e) => ({ ...e, teto: { ...e.teto, c: "#f7f6f2" } }) });
  }
  if (mw < 38 && area < 14) {
    n -= 14;
    D.push({ id: "parede_escura", parte: "cores", grav: "ideia", titulo: "Paredes escuras num espaço pequeno", txt: `Em ${num2(area)} m², escuro nas quatro paredes encolhe a sala e pede mais lâmpada. Deixe o escuro só na parede da TV, que ainda ajuda a imagem.`, contas: [`Claridade média das paredes: ${Math.round(mw)}%`], corrige: (e) => {
      const q = { ...e.paredes };
      for (const k of Object.keys(q)) if (k !== "fun") q[k] = { ...q[k], c: "#ece9e2" };
      return { ...e, paredes: q };
    } });
  }
  const f = S.find((s) => s.id === "painel") || S.find((s) => s.id === "parede:fun");
  if (B.tv && P.parede(B.tv) === "fun" && f && f.r > 65) {
    n -= 8;
    D.push({ id: "fundo_claro", parte: "cores", grav: "ideia", titulo: "Fundo claro atrás da TV cansa a vista", txt: "Atrás da tela prefira tom médio ou escuro fosco, com uma fita de LED fraca atrás. O preto da imagem parece mais preto.", contas: [`Claridade do fundo: ${Math.round(f.r)}%`] });
  }
  const sof = B.sofa && S.find((s) => s.id === B.sofa.id);
  if (sof && piso) {
    const c = Math.abs(sof.r - piso.r), tap = B.um("tapete");
    if (c < 6 && !tap) {
      n -= 6;
      D.push({ id: "some_no_piso", parte: "cores", grav: "ideia", titulo: "O sofá some no piso", txt: "Os dois têm quase a mesma claridade. Um tapete entre eles separa e valoriza.", contas: [`Sofá ${Math.round(sof.r)}% · piso ${Math.round(piso.r)}%`] });
    }
  }
  if (!D.some((d) => d.parte === "cores")) D.push({ id: "cores_ok", parte: "cores", grav: "ok", titulo: "Cores equilibradas", txt: "Base neutra, segunda cor e destaque na medida.", contas });
  return clamp2(n, 0, 100);
}
function rt60(B) {
  const { P, CAT, proj, L } = B, V = proj.W * proj.D * proj.H, al = { piso: 0.02, teto: 0.05, painel: 0.12, cortina: 0.45 };
  let A = 0;
  const cont = [];
  for (const s of L.sup) {
    const a = s.a * (al[s.id] ?? 0.03);
    A += a;
  }
  for (const f of proj.furos || []) if (f.tipo === "vao") A += (f.b - f.a) * f.y1 * 0.8;
  for (const f of proj.furos || []) if (f.tipo !== "vao") A += (f.b - f.a) * ((f.y1 || 2.1) - (f.y0 || 0)) * 0.08;
  for (const i of P.itens) {
    const e = CAT[i.o], k = classe(i.o, e), [w, h, d] = dims(e, i.pose);
    const v = k === "tapete" ? w * d * (h > 0.02 ? 0.35 : 0.2) : SOFA.has(k) ? w * d * 0.55 + w * h * 0.4 : k === "poltrona" || k === "puff" ? 0.5 : k === "cadeira" ? 0.2 : k === "almofada" ? 0.05 : k === "planta" ? 0.08 : k === "estante" ? w * h * 0.25 : 0;
    A += v;
    if (v > 0.3) cont.push([e.nome, v]);
  }
  return { t: 0.161 * V / A, V, A, cont };
}
function pConf(B, D) {
  const { P, CAT, por, sofa, tv, proj } = B;
  let n = 45;
  const r = rt60(B);
  B.rt = r;
  n += faixa(r.t, 0.25, 0.6, 0.2, 0.7) * 0.2;
  if (r.t > 0.7) D.push({ id: "eco", parte: "conforto", grav: "ideia", titulo: "A sala está com eco", txt: `O som demora ${num2(r.t)} s para sumir. Para ouvir bem a voz da TV, o bom é de 0,3 a 0,6 s. ${por.tapete ? "Cortina de tecido grosso e almofadas ajudam." : "Um tapete grosso na frente do sofá é o que mais ajuda."}`, contas: [`Volume ${num2(r.V)} m³ · absorção ${num2(r.A)} m² (conta de Sabine, estimativa)`], corrige: !por.tapete ? por_(B, "tapete") : void 0 });
  const tem = (k) => !!por[k];
  const it = [["tapete", 9, "tapete"], ["planta", 7, "planta de verdade ou artificial"], ["almofada", 4, "almofadas"], ["quadro", 5, "quadro"], ["luminaria", 5, "luz de canto"]];
  const falta = [];
  for (const [k, p, nm] of it) if (tem(k) || k === "luminaria" && (tem("arandela") || tem("pendente")) || k === "almofada" && !sofa) n += p;
  else falta.push(nm);
  if (sofa) n += 5;
  if (falta.length >= 3) D.push({ id: "aconchego", parte: "conforto", grav: "ideia", titulo: "Falta aconchego", txt: `Para ficar com cara de casa, acrescente: ${falta.slice(0, 3).join(", ")}.`, contas: [], corrige: !tem("tapete") ? por_(B, "tapete") : !tem("planta") ? por_(B, "planta") : void 0 });
  const chao = P.itens.filter((i) => !i.sobre && (CAT[i.o].apoio || "chao") === "chao"), oc = chao.reduce((s, i) => {
    const [w, , d] = dims(CAT[i.o], i.pose);
    return s + w * d;
  }, 0) / (proj.W * proj.D);
  if (oc > 0.45) {
    n -= (oc - 0.45) * 90;
    D.push({ id: "cheia", parte: "conforto", grav: "ideia", titulo: "Muita coisa no chão", txt: `Os móveis ocupam ${pct(oc)} do piso. Até uns 40% a sala respira. Prenda na parede o que der: rack suspenso, prateleira, TV.`, contas: [] });
  }
  if (por.tapete && sofa) {
    const t = por.tapete[0], [w, , d] = dims(CAT[t.o], t.pose), lt = Math.abs(Math.cos((t.r || 0) - (sofa.r || 0))) > 0.7 ? w : d, sw = dims(CAT[sofa.o], sofa.pose)[0];
    if (lt < sw - 0.1) {
      n -= 4;
      D.push({ id: "tapete_peq", parte: "conforto", grav: "ideia", titulo: "Tapete pequeno para o sofá", txt: `O tapete tem ${mt(lt)} e o sofá ${mt(sw)}. O bom é o tapete passar uns 15 cm de cada lado e entrar embaixo dos pés do sofá.`, contas: [], alvo: t.id });
    }
  }
  const sb = B.um("soundbar");
  if (sb && tv) {
    const f = Math.abs(sb.x - tv.x) * Math.abs(Math.cos(tv.r || 0)) + Math.abs(sb.z - tv.z) * Math.abs(Math.sin(tv.r || 0));
    if (f > 0.25) D.push({ id: "soundbar_centro", parte: "conforto", grav: "ideia", titulo: "Centralize a soundbar", txt: `Ela está ${cm(f)} para o lado. A voz parece sair de fora da tela.`, contas: [], alvo: sb.id, corrige: mover0(B, sb, tv) });
  }
  const ct = por.caixateto || [];
  if (ct.length === 1 && sofa) D.push({ id: "cx_par", parte: "conforto", grav: "ideia", titulo: "Caixa de teto rende em par", txt: "Com duas, uma de cada lado do sofá e um pouco atrás da cabeça, o som fica em volta de você.", contas: [], alvo: ct[0].id });
  if (tv && sofa && !sb && !ct.length) D.push({ id: "som_ideia", parte: "conforto", grav: "ideia", titulo: "Som de cinema sem ocupar espaço", txt: "O alto-falante da TV fina é fraco. Uma soundbar na bancada, com a frente na borda, já muda tudo; um subwoofer vai no chão, perto do canto.", contas: [], corrige: por_(B, "soundbar") });
  return clamp2(n, 0, 100);
}
var mover0 = (B, a, tv) => (e) => {
  const Q = new Planta(B.proj, e, B.CAT, B.ex), n = Q._pousa(a, tv.x, a.y, a.z);
  return n && Math.hypot(n.x - tv.x, n.z - tv.z) < Math.hypot(a.x - tv.x, a.z - tv.z) - 0.05 ? { ...e, itens: Q.aplica(n) } : e;
};
function por_(B, k) {
  const L = Object.entries(B.CAT).filter(([c, e]) => classe(c, e) === k);
  if (!L.length) return void 0;
  return (e) => {
    const Q = new Planta(B.proj, e, B.CAT, B.ex), n0 = avalia(B.proj, e, B.CAT, { ...B.ex, planta: Q }).faltam.length;
    let id = k, i = 1;
    while (e.itens.some((x) => x.id === id)) id = k + ++i;
    const T = [];
    for (const [c, q] of L.slice(0, 8)) {
      const w = Q.ondeCabe(c, { max: 3, id });
      if (w[0]) T.push([w[0].nota + (k === "tapete" ? q.dim[0] * q.dim[2] * 0.3 : 0), w]);
    }
    T.sort((a, b) => b[0] - a[0]);
    for (const [, w] of T) for (const l of w) {
      const { nota, porque, avisos, entra, ...n } = l, m = { ...e, itens: [...e.itens, n] };
      if (avalia(B.proj, m, B.CAT, B.ex).faltam.length <= n0) return m;
    }
    return e;
  };
}
function pClima(B, D) {
  const { P, CAT, proj, estado, por } = B, area = proj.W * proj.D, pes = proj.pessoas || 3, el = P.itens.reduce((s, i) => s + (["tv", "console", "pc", "monitor"].includes(classe(i.o, CAT[i.o])) ? CAT[i.o].W || 100 : 0), 0), btu = area * 600 + (pes - 1) * 600 + el * 3.41;
  const M = [7e3, 9e3, 12e3, 18e3, 24e3], ide = M.find((m) => m >= btu * 0.95) || 24e3;
  let n = 60;
  const ar = por.ar && por.ar[0], vt = por.ventteto || por.ventilador;
  const contas = [`${num2(area)} m² × 600 = ${Math.round(area * 600)}`, `${pes - 1} pessoas a mais × 600 = ${(pes - 1) * 600}`, `Eletrônicos ${Math.round(el)} W × 3,41 = ${Math.round(el * 3.41)}`, `Total ≈ ${Math.round(btu / 100) * 100} BTU/h → aparelho de ${ide.toLocaleString("pt-BR")}`];
  if (ar) {
    const e = CAT[ar.o], q2 = e.btu || +((/(\d{1,2})[.\s]?000/.exec(e.nome || "") || [])[1] || 0) * 1e3;
    n = 95;
    if (q2 && q2 < btu * 0.85) {
      n = 65;
      D.push({ id: "btu", parte: "clima", grav: "alerta", titulo: "Ar-condicionado fraco para a sala", txt: `Ele tem ${q2.toLocaleString("pt-BR")} BTU e a conta pede ${ide.toLocaleString("pt-BR")}. Vai trabalhar sem parar e gastar mais.`, contas, alvo: ar.id });
    } else if (q2 > btu * 1.7) {
      n = 80;
      D.push({ id: "btu", parte: "clima", grav: "ideia", titulo: "Ar-condicionado maior que o preciso", txt: "Gela rápido, mas liga e desliga toda hora e não seca o ar. Um modelo menor é mais barato e confortável.", contas, alvo: ar.id });
    }
    if (B.sofa && B.olho) {
      const f = [Math.sin(ar.r || 0), Math.cos(ar.r || 0)], dx = B.olho.x - ar.x, dz = B.olho.z - ar.z, R = Math.hypot(dx, dz);
      if (R < 2.2 && (dx * f[0] + dz * f[1]) / R > 0.9) {
        n -= 8;
        D.push({ id: "vento_cara", parte: "clima", grav: "ideia", titulo: "O ar sopra direto em quem senta", txt: `O sofá está bem na frente do aparelho, a ${mt(R)}. Vire a aleta para cima ou coloque o ar na parede ao lado.`, contas: [], alvo: ar.id });
      }
    }
    const v = (proj.furos || []).find((f) => f.tipo === "vao");
    if (v) D.push({ id: "ar_foge", parte: "clima", grav: "ideia", titulo: "O frio foge pela " + (v.nome || "passagem"), txt: `Ela tem ${cm(v.b - v.a)} de largura e não tem porta. Uma porta de correr ou um painel ripado de correr segura o ar e economiza energia.`, contas: [] });
  } else {
    if (vt) n += 15;
    D.push({ id: "btu", parte: "clima", grav: "ideia", titulo: `Se for pôr ar-condicionado: ${ide.toLocaleString("pt-BR")} BTU`, txt: "Modelo inverter, no alto, longe do sofá e em circuito só dele, com dreno para fora.", contas, corrige: por_(B, "ar") });
  }
  const J = (proj.furos || []).filter((f) => f.ext || f.tipo === "janela"), ab = (f) => {
    const v = estado.portas && (estado.portas[f.id] ?? estado.portas[f.id === "jan" ? "jan" : f.id]);
    return v == null ? 0 : +v;
  };
  const O = (proj.furos || []).filter((f) => !J.includes(f) && f.tipo !== "janela" && J.some((j) => j.parede !== f.parede));
  if (J.length && O.length) {
    const aj = J.some((j) => ab(j) > 0.2);
    if (aj) {
      n += 12;
      D.push({ id: "vento", parte: "clima", grav: "ok", titulo: "Vento cruzado funcionando", txt: "Com a abertura para fora e a passagem do outro lado, o ar atravessa a sala.", contas: [] });
    } else D.push({ id: "vento", parte: "clima", grav: "ideia", titulo: "Abra dois lados para o vento cruzar", txt: `${J.map((j) => j.nome || "janela").join(" ou ")} aberta junto com ${O[0].nome || "outra passagem"} faz o ar atravessar. Vento de 1 m/s dá sensação de uns 2 a 3 °C a menos, sem gastar quase nada.`, contas: ["Efeito no corpo; o termômetro não muda. Só vale quando fora está mais fresco"], corrige: (e) => ({ ...e, portas: { ...e.portas, [J[0].id]: 1 } }) });
  }
  const q = B.L.sup.filter((s) => s.c).reduce((s, x) => {
    const h = hsl(x.c);
    return h.croma > 0.08 && (h.h < 60 || h.h > 320) ? s + x.a : s;
  }, 0) / (B.L.sup.reduce((s, x) => s + x.a, 0) || 1);
  if (q > 0.4) D.push({ id: "cor_quente", parte: "clima", grav: "ideia", titulo: "Tons quentes parecem mais abafados", txt: "Cores frias e claras dão sensação de frescor. É só sensação: pintar por dentro não baixa os graus. O que baixa é sombra na janela, vento e ar-condicionado.", contas: [`Superfície em tom quente: ${pct(q)}`] });
  return clamp2(n, 0, 100);
}
function pEnc(B, D) {
  const { P, CAT, proj } = B;
  let n = 100;
  for (const i of P.itens) {
    const t = P.testa(i);
    B.val = B.val || {};
    B.val[i.id] = t.ok;
    if (t.ok) continue;
    if (i.fixo || i.real) {
      n -= 3;
      continue;
    }
    n -= 20;
    const e = CAT[i.o];
    D.push({ id: "encaixe_" + i.id, parte: "encaixe", grav: "erro", titulo: "Não cabe assim: " + (e.nome || i.o), txt: t.motivos[0].txt, contas: t.motivos.slice(1).map((m) => m.txt), alvo: i.id, corrige: (s) => {
      const Q = new Planta(proj, s, CAT, B.ex), m = Q.ajusta(i, { perto: i });
      return m ? troca(Q, i, m) : s;
    } });
  }
  const ent = (proj.furos || []).filter((f) => f.tipo !== "janela").sort((a, b) => (b.entrada ? 1 : 0) - (a.entrada ? 1 : 0) || b.b - b.a - (a.b - a.a))[0];
  if (ent) {
    const l = ent.b - ent.a;
    for (const i of P.itens) {
      const e = CAT[i.o];
      if (i.real || i.fixo) continue;
      const dm = e.dim;
      if (Math.min(...dm) < 0.45) continue;
      const p = passaNaPorta(dm, l, ent.y1 || 2.05);
      if (!p.ok) {
        n -= 5;
        D.push({ id: "entrega_" + i.id, parte: "encaixe", grav: "alerta", titulo: "Pode não passar pela porta: " + e.nome, txt: `O menor lado tem ${cm(p.menor)} e a passagem mais larga (${ent.nome || "porta"}) tem ${cm(l)}. Peça o modelo que vem desmontado ou com braço que sai, ou confira se dá para tirar a porta.`, contas: [`Precisa de 4 cm de folga: faltam ${cm(-p.folga)}`], alvo: i.id });
      }
    }
  }
  const rb = B.um("robo");
  if (rb) for (const i of P.itens) {
    const e = CAT[i.o];
    if ((SOFA.has(classe(i.o, e)) || classe(i.o, e) === "rack") && e.vaoPiso > 0 && e.vaoPiso < 0.105) {
      D.push({ id: "robo_" + i.id, parte: "encaixe", grav: "ideia", titulo: "O robô não entra embaixo: " + e.nome, txt: `O vão é de ${cm(e.vaoPiso)} e ele precisa de 10,5 cm.`, contas: [], alvo: i.id });
    }
  }
  if (!D.some((d) => d.parte === "encaixe")) D.push({ id: "encaixe_ok", parte: "encaixe", grav: "ok", titulo: "Tudo cabe", txt: "Nada atravessa parede, porta, painel ou outro móvel.", contas: [] });
  if (P.teto < 2.3) D.push({ id: "pe_direito", parte: "luz", grav: "alerta", titulo: "Rebaixo deixou o teto baixo", txt: `Sobram ${mt(P.teto)}. Abaixo de 2,30 m a sala aperta e fica quente. Use rebaixo só na borda (sanca) e deixe o meio alto.`, contas: [`Altura de hoje ${mt(proj.H)} − rebaixo ${cm(proj.H - P.teto)}`, "O mínimo legal muda conforme o código de obras da cidade"] });
  return clamp2(n, 0, 100);
}
var ORD = { erro: 0, alerta: 1, ideia: 2, ok: 3 };
function analisa(proj, estado, CAT, ex = {}) {
  const B = base(proj, estado, CAT, ex), D = [], n = {};
  n.encaixe = pEnc(B, D);
  n.circulacao = pCirc(B, D);
  n.tv = pTV(B, D);
  n.luz = pLuz(B, D);
  const R = avalia(proj, estado, CAT, { ...ex, planta: B.P });
  for (const d of R.dicas) D.push(d);
  n.tomadas = clamp2(100 - R.dicas.reduce((s2, d) => s2 + { erro: 28, alerta: 12, ideia: 3, ok: 0 }[d.grav], 0), 0, 100);
  n.cores = pCor(B, D);
  n.conforto = pConf(B, D);
  n.clima = pClima(B, D);
  let s = 0, w = 0;
  const partes = Object.keys(PESO).map((id) => {
    s += n[id] * PESO[id];
    w += PESO[id];
    return { id, nome: NOMES[id], nota: Math.round(n[id]) };
  });
  D.sort((a, b) => ORD[a.grav] - ORD[b.grav] || (PESO[b.parte] || 0) - (PESO[a.parte] || 0));
  const bruta = s / w;
  return { nota: Math.round(bruta), bruta, partes, dicas: D.map((d) => {
    if (!d.corrige) delete d.corrige;
    return d;
  }), tomadas: R, numeros: { lux: B.L.lux, K: B.L.K, passagem: B.circ && B.circ.pior && B.circ.pior.larg, rt60: B.rt.t, energia: energia(proj, estado, CAT) } };
}
var rapida = (proj, e, CAT, ex) => analisa(proj, e, CAT, ex).bruta;
function arruma(proj, estado, CAT, ex = {}, op = {}) {
  const ms = op.ms ?? 1500, voltas = op.voltas ?? 220, agora = () => (globalThis.performance || Date).now(), t0 = agora();
  let sd = op.semente ?? 11;
  const rnd = () => {
    sd |= 0;
    sd = sd + 1831565813 | 0;
    let t = Math.imul(sd ^ sd >>> 15, 1 | sd);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const maus = (e2) => {
    const P = new Planta(proj, e2, CAT, ex);
    return new Set(P.itens.filter((i) => !P.testa(i).ok).map((i) => i.id));
  };
  let e = estado, m0 = maus(e), nota = rapida(proj, e, CAT, ex);
  const tenta = (n) => {
    if (!n || n === e) return false;
    const m = maus(n);
    for (const x of m) if (!m0.has(x)) return false;
    const v = rapida(proj, n, CAT, ex);
    if (v > nota + 0.05) {
      e = n;
      nota = v;
      m0 = m;
      return true;
    }
    return false;
  };
  const corrige = () => {
    for (let k = 0; k < 6; k++) {
      let mudou = false;
      for (const d of analisa(proj, e, CAT, ex).dicas) {
        if (!d.corrige || /^(aconchego|som_ideia|btu|eco|tom_|vento$|tv_longe)/.test(d.id) && !/tom_(abafa|quente|umido)/.test(d.id) || agora() - t0 > ms * 0.5) continue;
        if (tenta(d.corrige(e))) {
          mudou = true;
          break;
        }
      }
      if (!mudou) break;
    }
  };
  corrige();
  const mv = (e.itens || []).filter((i) => CAT[i.o] && !i.fixo && LIVRE(CAT[i.o]) && !i.sobre);
  for (let k = 0; k < voltas && mv.length && agora() - t0 < ms; k++) {
    const P = new Planta(proj, e, CAT, ex), id = mv[rnd() * mv.length | 0].id, it = e.itens.find((i) => i.id === id);
    if (!it) continue;
    const g = k < voltas * 0.5 ? 1.2 : 0.3, r = rnd() < 0.3 ? (it.r || 0) + [PI2 / 2, -PI2 / 2, PI2][rnd() * 3 | 0] : it.r || 0, n = P.arrasta({ ...it, r }, it.x + (rnd() - 0.5) * 2 * g, it.y || 0, it.z + (rnd() - 0.5) * 2 * g);
    if (P.testa(n, { rapido: 1 }).ok || n.x !== it.x) tenta({ ...e, itens: P.aplica(n) });
  }
  corrige();
  return e;
}
var USO = { tv: 5, console: 2, soundbar: 4, sub: 3, assistente: 24, umidificador: 6, ventilador: 8, ventteto: 8, projetor: 3, monitor: 5, pc: 4, robo: 1, aquecedor: 2, ar: 8, luminaria: 4, pendente: 4, arandela: 4, plafon: 5 };
function energia(proj, estado, CAT) {
  const L = [];
  for (const i of estado.itens || []) {
    const e = CAT[i.o];
    if (!e || !e.W) continue;
    const k = classe(i.o, e), h = USO[k] ?? 3, f = k === "ar" ? 0.6 : k === "robo" ? 0.8 : 1;
    L.push({ id: i.id, nome: e.nome, W: e.W, horas: h, kwh: e.W * h * 30 * f / 1e3 });
  }
  const lm = (estado.luz && estado.luz.g || []).slice(0, 5).filter((g) => g && g.on).length;
  L.push({ id: "luz", nome: "Luzes do teto", W: 12 * lm, horas: 5, kwh: 12 * lm * 5 * 30 / 1e3 });
  const kwh = L.reduce((s, x) => s + x.kwh, 0);
  return { kwh, itens: L.sort((a, b) => b.kwh - a.kwh), nota: "Estimativa por horas típicas de uso. Multiplique pelo preço do kWh da sua conta de luz." };
}
var difere = (a, b) => JSON.stringify(a || null) !== JSON.stringify(b || null);
function compras(proj, antes, depois, CAT, ex = {}) {
  const L = [], A = new Set((antes && antes.itens || []).map((i) => i.id + "|" + i.o));
  for (const i of depois.itens || []) {
    const e = CAT[i.o];
    if (!e || A.has(i.id + "|" + i.o)) continue;
    const x = L.find((l) => l.o === i.o && l.cor === i.c);
    if (x) x.qtd++;
    else L.push({ o: i.o, nome: e.nome, qtd: 1, un: "un", cor: i.c, medida: e.dim.map(cm).join(" × ") });
  }
  const S = calcula(proj, depois, CAT, ex).sup, ar = (id) => S.find((s) => s.id === id)?.a || 0, nm = (t, o) => ex[t] && ex[t][o] && ex[t][o].nome || o;
  if (difere(antes && antes.piso, depois.piso)) L.push({ nome: "Piso: " + nm("PISOS", depois.piso.o), qtd: +(proj.W * proj.D * 1.12).toFixed(1), un: "m²", obs: "já com 12% de sobra para corte" });
  for (const p of Object.keys(depois.paredes || {})) if (difere(antes && antes.paredes && antes.paredes[p], depois.paredes[p])) L.push({ nome: nm("PAREDES", depois.paredes[p].o) + " na " + NOMEP[p], qtd: +ar("parede:" + p).toFixed(1), un: "m²", cor: depois.paredes[p].c, obs: "tinta: 2 demãos, cerca de " + num2(ar("parede:" + p) * 2 / 10) + " L (10 m² por litro por demão)" });
  if (difere(antes && antes.teto, depois.teto)) L.push({ nome: "Teto: " + nm("TETOS", depois.teto.o), qtd: +(proj.W * (proj.corte || proj.D)).toFixed(1), un: "m²", cor: depois.teto.c });
  if (difere(antes && antes.rodape, depois.rodape)) {
    const per2 = 2 * (proj.W + proj.D) - (proj.furos || []).filter((f) => f.tipo !== "janela").reduce((s, f) => s + f.b - f.a, 0);
    L.push({ nome: "Rodapé: " + nm("RODAPES", depois.rodape.o), qtd: +(per2 * 1.1).toFixed(1), un: "m", obs: "já com 10% de sobra" });
  }
  if (difere(antes && antes.painel, depois.painel)) L.push({ nome: "Painel: " + nm("PAINEIS", depois.painel.o), qtd: 1, un: "un", cor: depois.painel.c });
  if (difere(antes && antes.cortina && antes.cortina.o, depois.cortina && depois.cortina.o)) L.push({ nome: "Cortina: " + nm("CORTINAS", depois.cortina.o), qtd: +(proj.W * 2).toFixed(1), un: "m de tecido", obs: "2 vezes a largura, para ficar cheia" });
  const E = depois.eletrica;
  if (E) {
    for (const [t, b] of Object.entries(E.reguas || {})) if (!(antes && antes.eletrica && antes.eletrica.reguas && antes.eletrica.reguas[t])) L.push({ nome: `Filtro de linha com proteção, ${b} saídas, 10 A`, qtd: 1, un: "un" });
    for (const n of E.novas || []) L.push({ nome: `${n.nome}: tomada ${n.A || 10} A com terra, a ${mt(n.y)} do piso`, qtd: 1, un: "ponto", obs: "eletricista" });
  }
  return L;
}
function obra(proj, antes, depois, CAT, ex = {}) {
  const L = [], add = (t2, txt, quem) => L.push({ n: L.length + 1, titulo: t2, txt, quem }), E = depois.eletrica, t = difere(antes && antes.teto && antes.teto.o, depois.teto && depois.teto.o), pi = difere(antes && antes.piso, depois.piso), pa = difere(antes && antes.paredes, depois.paredes), pn = difere(antes && antes.painel && antes.painel.o, depois.painel && depois.painel.o), tem = (k) => (depois.itens || []).some((i) => classe(i.o, CAT[i.o]) === k && !(antes && antes.itens || []).some((j) => j.id === i.id));
  add("Medir de novo e fechar o projeto", "Confira no local cada medida antes de comprar.", "você");
  if (t || pi || pa || pn || E) add("Esvaziar e proteger", "Tire os móveis, cubra o que fica e desligue o disjuntor da sala.", "você");
  if (E && E.novas && E.novas.length || tem("ar") || t) add("Elétrica embutida", "Quebra, eletroduto, caixas e fios antes de fechar parede e teto. Deixe já os pontos de LED, som e rede.", "eletricista");
  if (tem("ar")) add("Infra do ar-condicionado", "Tubo de cobre, dreno com caimento e circuito próprio.", "técnico de ar");
  if (t) add("Forro e sanca", "Estrutura, placas, massa e lixa. Seca antes da pintura.", "gesseiro");
  if (pa) add("Massa e primeira demão", "Corrija trincas e umidade antes de pintar.", "pintor");
  if (pi) add("Piso", "Depois do pó do gesso e da massa. Proteja com papelão.", "assentador");
  if (difere(antes && antes.rodape, depois.rodape)) add("Rodapé", "Depois do piso.", "assentador ou marceneiro");
  if (pa || t) add("Última demão", "Com piso protegido.", "pintor");
  if (pn) add("Painel e marcenaria", "Com reforço e furos dos cabos prontos.", "marceneiro");
  add("Luzes, tomadas e aparelhos", "Instale, teste cada circuito e o DR.", "eletricista");
  add("Móveis, tapete e decoração", "Do maior para o menor.", "você");
  return L.map((x, i) => ({ ...x, n: i + 1 }));
}

export {
  NOMES,
  telaDe,
  reflexo,
  corDaPeca,
  rt60,
  analisa,
  arruma,
  energia,
  compras,
  obra
};
