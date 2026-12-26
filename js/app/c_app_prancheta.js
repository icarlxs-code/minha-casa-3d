import {
  el
} from "./c_app_ui.js";
import {
  MINHA_
} from "./c_casa_planta.js";
import {
  MINHA,
  MODELOS,
  OPOSTA,
  PAREDES,
  TIPOS,
  apaga,
  area,
  comodo,
  comp,
  completa,
  confere,
  cria,
  duplica,
  gBloco,
  gParede,
  gPonto,
  gVao,
  guarda,
  lat,
  ligaTudo,
  linha,
  lista,
  livreNa,
  novo,
  tipo,
  valida,
  vaosDe,
  vizinho
} from "./c_casa_imovel.js";

// v2/js/casa/leitura.js
var lim = (x, a, b) => Math.max(a, Math.min(b, x));
var r2 = (x) => Math.round(x * 1e3) / 1e3;
var num = (x, d) => {
  const v = typeof x === "string" ? parseFloat(x.replace(",", ".")) : +x;
  return Number.isFinite(v) ? v : d;
};
var LADO = { frente: "fun", direita: "dir", tras: "tras", trás: "tras", fundo: "tras", esquerda: "esq" };
var cor = (c) => /^#[0-9a-f]{6}$/i.test(c || "") ? c : null;
var texto = ({ nome, tipo: t, casa, outros, medidas, obs, cat, pisos, paredes, licoes: licoes2, n }) => `Você é arquiteto e perito em medir ambientes por foto. Estas ${n} fotos mostram UM cômodo de um imóvel no Brasil: "${nome}" (${TIPOS[t]?.nome || t}), em ${casa}. Outros cômodos do imóvel: ${outros.join(", ") || "nenhum"}.
Reconstrua o cômodo em medidas reais. Cada imóvel é único: não use medidas "de costume" quando a foto mostra outra coisa.
${medidas ? `MEDIDAS DADAS PELO DONO (valem mais que qualquer estimativa, use exatamente): ${medidas}
` : ""}${obs ? `OBSERVAÇÕES DO DONO: ${obs}
` : ""}
COMO MEDIR. Ache referências de tamanho conhecido e cruze pelo menos três: folha de porta 2,10 m de altura por 0,70 a 0,80 m; placa de tomada 4x2 com 7 x 12 cm; interruptor a cerca de 1,10 m; peças de piso ou azulejo (conte as peças e use o rejunte); bancada a 0,90 m; bloco de tijolo 19 cm; colchão de casal 1,38 m; geladeira perto de 0,60 a 0,70 m; TV pela polegada. Corrija a perspectiva e a grande-angular do celular. Junte as fotos: o mesmo objeto em duas fotos diz a posição da câmera.
PAREDES. "frente" é a parede vista de frente na foto 1 (ou a maior que aparece nela). Girando para a direita: "direita", depois "tras", depois "esquerda". "largura" é a medida da parede da frente, de canto a canto; "profundidade" é a da direita.
POSIÇÃO "x". Sempre em metros a partir do canto ESQUERDO daquela parede, olhando para ela de dentro do cômodo, até o MEIO do elemento.
${licoes2 ? `APRENDIZADO. Em leituras anteriores o dono corrigiu isto; não repita o erro:
${licoes2}
` : ""}
Responda SOMENTE com um objeto JSON, nesta ordem:
{"referencias":["o que você usou para medir e o tamanho que supôs"],
"largura":m,"profundidade":m,"altura":m,"certeza":0 a 1,
"vaos":[{"parede":"frente|direita|tras|esquerda","tipo":"porta|vao|correr|janela|basculante|fixa","x":m,"largura":m,"base":m do chão,"topo":m do chão,"leva_para":"nome exato de um dos outros cômodos, ou rua, ou null","abre":"dentro|fora","dobradica":"esquerda|direita","entrada":true só se for a porta de entrada do imóvel}],
"recortes":[{"parede":"...","x":m,"largura":m,"fundura":m,"altura":m ou null se vai até o teto,"nome":"pilar, mureta, shaft..."}],
"tomadas":[{"parede":"...","x":m,"altura":m,"bocas":1 a 4,"nome":"onde fica"}],
"interruptor":{"parede":"...","x":m,"altura":m} ou null,
"quadro_luz":{"parede":"...","x":m,"altura":m} ou null,
"luzes":[{"x":m da parede esquerda,"z":m da parede da frente}],
"piso":{"id":"um da lista","cor":"#rrggbb ou null"},
"paredes":{"frente":{"id":"um da lista","cor":"#rrggbb"},"direita":{},"tras":{},"esquerda":{}},
"moveis":[{"id":"o mais parecido do acervo","nome":"o que é, com marca e modelo se der para ler","parede":"em qual encosta, ou null se fica solto","x":m até o meio,"distancia":m do meio até a parede da frente se fica solto,"altura":m do meio se fica pendurado,"cor":"#rrggbb"}],
"agua":{"pia":{"parede":"...","x":m},"vaso":{"parede":"...","x":m},"chuveiro":{"parede":"...","x":m}} só em cozinha, banheiro e lavanderia, senão null,
"duvidas":["até 4 frases curtas, em português simples, dizendo o que não deu para ver e qual medida ou foto resolveria"]}
Só descreva o que aparece nas fotos. Vão ou tomada que não aparece fica de fora. Não descreva pessoas, documentos, cartões, remédios nem textos com dados pessoais.
PISOS: ${pisos}
PAREDES: ${paredes}
ACERVO DE MÓVEIS (id=nome, largura x fundura x altura em cm): ${cat}`;
function paraComodo(R, { id, tipo: t, nome, W: Wm, D: Dm, H: Hm } = {}) {
  const W = r2(lim(Wm || num(R.largura, TIPOS[t].W), 0.6, 60)), D = r2(lim(Dm || num(R.profundidade, TIPOS[t].D), 0.6, 60)), H = Hm || num(R.altura, 0);
  const c = { id: id || novo("c"), tipo: t, nome, x: 0, z: 0, W, D, ...H > 1.9 && H < 9 ? { H: r2(H) } : {}, blocos: [], tomadas: [], luzes: null, interruptor: null };
  const ex = Wm && num(R.largura, 0) > 0.5 ? Wm / num(R.largura, 1) : 1, ez = Dm && num(R.profundidade, 0) > 0.5 ? Dm / num(R.profundidade, 1) : 1, q = (s) => LADO[String(s || "").toLowerCase()] || null;
  const u = (p, x) => {
    const L = comp(c, p), v = num(x, L / 2) * (lat(p) ? ex : ez);
    return p === "fun" || p === "dir" ? v : L - v;
  }, topo = c.H || 2.6;
  const V = [];
  for (const f of [].concat(R.vaos || []).slice(0, 14)) {
    const p = q(f?.parede);
    if (!p) continue;
    const tp = ["porta", "vao", "correr", "janela", "basculante", "fixa"].includes(f.tipo) ? f.tipo : "porta", L = comp(c, p), w = lim(num(f.largura, 0.8) * (tp === "porta" ? 1 : lat(p) ? ex : ez), 0.3, L - 0.02), m = lim(u(p, f.x), w / 2 + 5e-3, L - w / 2 - 5e-3), pt = /porta|vao/.test(tp), y0 = pt ? 0 : lim(num(f.base, tp === "correr" ? 0 : 1), 0, topo - 0.4), y1 = lim(num(f.topo, 2.1), y0 + 0.25, topo - 0.02), esq = f.dobradica !== "direita";
    if (V.some((o) => o.parede === p && m - w / 2 < o.b - 0.03 && m + w / 2 > o.a + 0.03)) continue;
    V.push({ id: novo(pt ? "p" : "j"), comodo: c.id, parede: p, a: r2(m - w / 2), b: r2(m + w / 2), y0: r2(y0 < 0.06 ? 0 : y0), y1: r2(y1), tipo: tp, abre: f.abre === "fora" ? "fora" : "dentro", lado: (p === "fun" || p === "dir") === esq ? "a" : "b", ...f.entrada === true ? { entrada: true } : {}, vai: f.leva_para ? String(f.leva_para).slice(0, 60) : null });
  }
  for (const b of [].concat(R.recortes || []).slice(0, 6)) {
    const p = q(b?.parede);
    if (!p) continue;
    const L = comp(c, p), w = lim(num(b.largura, 0.3), 0.05, L * 0.8), m = lim(u(p, b.x), w / 2, L - w / 2), d = lim(num(b.fundura, 0.2), 0.03, (lat(p) ? D : W) * 0.6), h = num(b.altura, 0), a = r2(m - w / 2), e = r2(m + w / 2);
    if (V.some((f) => f.parede === p && a < f.b - 0.02 && e > f.a + 0.02)) continue;
    c.blocos.push({ ...p === "fun" ? { x0: a, x1: e, z0: 0, z1: r2(d) } : p === "tras" ? { x0: a, x1: e, z0: r2(D - d), z1: D } : p === "esq" ? { x0: 0, x1: r2(d), z0: a, z1: e } : { x0: r2(W - d), x1: W, z0: a, z1: e }, ...h > 0.1 && h < topo - 0.1 ? { h: r2(h) } : {}, nome: String(b.nome || "pilar").slice(0, 30) });
  }
  const ponto = (o, y) => {
    const p = q(o?.parede);
    if (!p) return null;
    const L = comp(c, p);
    return { parede: p, u: r2(lim(u(p, o.x), 0.06, L - 0.06)), y: r2(lim(num(o.altura, y), 0.05, topo - 0.1)) };
  }, cai = (p) => V.some((f) => f.parede === p.parede && p.u > f.a - 0.05 && p.u < f.b + 0.05 && p.y > f.y0 - 0.04 && p.y < f.y1 + 0.04);
  for (const o of [].concat(R.tomadas || []).slice(0, 24)) {
    const p = ponto(o, 0.3);
    if (p && !cai(p) && !c.tomadas.some((k) => k.parede === p.parede && Math.hypot(k.u - p.u, k.y - p.y) < 0.12)) c.tomadas.push({ id: "t" + c.tomadas.length, ...p, bocas: Math.round(lim(num(o.bocas, 2), 1, 4)), nome: String(o.nome || "").slice(0, 60) });
  }
  {
    const p = R.interruptor && ponto(R.interruptor, 1.1);
    if (p && !cai(p)) c.interruptor = p;
  }
  const quadro = R.quadro_luz && ponto(R.quadro_luz, 1.6);
  const lz = [].concat(R.luzes || []).slice(0, 12).map((l) => ({ x: r2(lim(num(l?.x, W / 2) * ex, 0.12, W - 0.12)), z: r2(lim(num(l?.z, D / 2) * ez, 0.12, D - 0.12)) }));
  if (lz.length) c.luzes = lz;
  if (R.agua && typeof R.agua === "object") {
    const a = {};
    for (const k of ["pia", "vaso", "chuveiro"]) {
      const p = R.agua[k] && ponto(R.agua[k], 0.6);
      if (p) a[k] = { parede: p.parede, u: p.u };
    }
    if (Object.keys(a).length) c.agua = a;
  }
  const pr = R.paredes || {}, M = [];
  for (const o of [].concat(R.moveis || []).slice(0, 40)) {
    if (!o?.id) continue;
    const p = q(o.parede), m = { o: String(o.id).slice(0, 40), nome: String(o.nome || "").slice(0, 60), c: cor(o.cor) };
    if (p) {
      m.parede = p;
      m.u = r2(lim(u(p, o.x), 0, comp(c, p)));
      if (o.altura != null) m.y = r2(lim(num(o.altura, 1.4), 0.05, topo));
    } else {
      m.x = r2(lim(num(o.x, W / 2) * ex, 0.05, W - 0.05));
      m.z = r2(lim(num(o.distancia, D / 2) * ez, 0.05, D - 0.05));
    }
    M.push(m);
  }
  c.hoje = { piso: R.piso?.id ? { o: String(R.piso.id).slice(0, 30), c: cor(R.piso.cor) } : null, paredes: Object.fromEntries(Object.entries({ frente: "fun", direita: "dir", tras: "tras", esquerda: "esq" }).filter(([k]) => pr[k]?.id || cor(pr[k]?.cor)).map(([k, p]) => [p, { o: String(pr[k].id || "branco").slice(0, 30), c: cor(pr[k].cor) }])), moveis: M };
  c.lido = { W, D, H: c.H || null, certeza: lim(num(R.certeza, 0.5), 0, 1), duvidas: [].concat(R.duvidas || []).filter((x) => typeof x === "string").slice(0, 4).map((s) => s.slice(0, 220)), ref: [].concat(R.referencias || []).filter((x) => typeof x === "string").slice(0, 6).map((s) => s.slice(0, 160)) };
  return { c, V, quadro };
}
var chata = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
function giraComodo(c, V, Q, n) {
  if (!n) return { c, V, Q };
  const { W, D } = c, w = n % 2 ? D : W, d = n % 2 ? W : D, g = (p) => {
    const v = gVao(p.parede, p.u, p.u, W, D, n);
    return { ...p, parede: v.parede, u: r2(v.a) };
  }, inv = (p) => {
    let q = p, i = false;
    for (let k2 = 0; k2 < n; k2++) {
      if (!lat(q)) i = !i;
      q = gParede(q, 1);
    }
    return i;
  };
  const pt = (x, z) => gPonto(x, z, W, D, n).map(r2);
  const k = { ...c, W: w, D: d, blocos: c.blocos.map((b) => gBloco(b, W, D, n)), tomadas: c.tomadas.map(g), interruptor: c.interruptor && g(c.interruptor), luzes: c.luzes && c.luzes.map((l) => {
    const [x, z] = pt(l.x, l.z);
    return { x, z };
  }) };
  if (c.agua) k.agua = Object.fromEntries(Object.entries(c.agua).map(([q, p]) => [q, p?.parede ? g(p) : p]));
  if (c.hoje) k.hoje = { ...c.hoje, paredes: Object.fromEntries(Object.entries(c.hoje.paredes || {}).map(([q, v]) => [gParede(q, n), v])), moveis: (c.hoje.moveis || []).map((m) => {
    if (m.parede) return g(m);
    const [x, z] = pt(m.x, m.z);
    return { ...m, x, z };
  }) };
  if (c.lido) k.lido = { ...c.lido, W: n % 2 ? c.lido.D : c.lido.W, D: n % 2 ? c.lido.W : c.lido.D };
  return { c: k, V: V.map((f) => {
    const v = gVao(f.parede, f.a, f.b, W, D, n);
    return { ...f, parede: v.parede, a: r2(v.a), b: r2(v.b), lado: inv(f.parede) ? f.lado === "a" ? "b" : "a" : f.lado };
  }), Q: Q && g(Q) };
}
var bate = (a, b) => Math.max(0, Math.min(a.x + a.W, b.x + b.W) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.z + a.D, b.z + b.D) - Math.max(a.z, b.z));
function encosta(a, c, q, u, v, e) {
  const l = linha(a, q);
  if (q === "fun") return { x: l.a + u - v, z: a.z - e - c.D };
  if (q === "tras") return { x: l.a + u - v, z: a.z + a.D + e };
  if (q === "esq") return { x: a.x - e - c.W, z: l.a + u - v };
  return { x: a.x + a.W + e, z: l.a + u - v };
}
function encaixa(L, { e = 0.14 } = {}) {
  L = L.map((o) => ({ ...o }));
  const acha = (s, eu) => {
    const k = chata(s);
    if (!k) return null;
    return L.find((o) => o !== eu && chata(o.c.nome) === k) || L.find((o) => o !== eu && (k.includes(chata(o.c.nome)) || chata(o.c.nome).includes(k))) || null;
  };
  for (const o of L) for (const f of o.V) f.alvo = acha(f.vai, o)?.c.id || null;
  const liga = (o) => o.V.filter((f) => f.alvo).length + L.filter((p) => p.V.some((f) => f.alvo === o.c.id)).length, falta = new Set(L), posto = [], P = (o) => {
    posto.push(o);
    falta.delete(o);
  };
  const raiz = [...L].sort((a, b) => liga(b) - liga(a) || b.c.W * b.c.D - a.c.W * a.c.D)[0];
  P(raiz);
  const soma = (c) => posto.reduce((s, p) => s + bate(p.c, c), 0);
  const perto = (c) => {
    let s = 0;
    for (const { c: p } of posto) {
      const dx = Math.max(p.x - (c.x + c.W), c.x - (p.x + p.W)), dz = Math.max(p.z - (c.z + c.D), c.z - (p.z + p.D));
      if (dx < 0.2 && dz < -0.3) s -= dz;
      if (dz < 0.2 && dx < -0.3) s -= dx;
    }
    return s;
  };
  while (falta.size) {
    let m = null;
    const tenta = (o2, g, a, q, u, v, peso) => {
      const k2 = giraComodo(o2.c, o2.V, o2.quadro, g), c = k2.c;
      const p = encosta(a.c, c, q, u, v(k2), e);
      const n2 = { ...c, x: r2(p.x), z: r2(p.z) };
      const val = soma(n2) * 40 + peso - perto(n2) * 0.02;
      if (!m || val < m.val) m = { val, o: o2, k: k2, n: n2, a };
    };
    for (const o2 of falta) for (const a of posto) {
      const A = a.V.filter((f) => f.alvo === o2.c.id), B = o2.V.filter((f) => f.alvo === a.c.id);
      if (A.length && B.length) {
        for (const f of A) for (const b of B) for (let g = 0; g < 4; g++) if (gParede(b.parede, g) === OPOSTA[f.parede]) tenta(o2, g, a, f.parede, (f.a + f.b) / 2, (k2) => {
          const q = k2.V.find((z) => z.id === b.id);
          return (q.a + q.b) / 2;
        }, 0);
      }
      if (A.length && !B.length) for (const f of A) for (let g = 0; g < 4; g++) for (const s of [0.12, 0.3, 0.5, 0.7, 0.88]) tenta(o2, g, a, f.parede, (f.a + f.b) / 2, (k2) => {
        const l = comp(k2.c, OPOSTA[f.parede]), w = (f.b - f.a) / 2 + 0.06;
        return lim(l * s, Math.min(w, l / 2), Math.max(l - w, l / 2));
      }, 0.6 + (g % 2 ? 0.05 : 0));
      if (!A.length && B.length) for (const b of B) for (let g = 0; g < 4; g++) {
        const q = OPOSTA[gParede(b.parede, g)];
        for (const s of [0.12, 0.3, 0.5, 0.7, 0.88]) {
          const l = comp(a.c, q), w = (b.b - b.a) / 2 + 0.06;
          tenta(o2, g, a, q, lim(l * s, Math.min(w, l / 2), Math.max(l - w, l / 2)), (k2) => {
            const z = k2.V.find((z2) => z2.id === b.id);
            return (z.a + z.b) / 2;
          }, 0.6);
        }
      }
    }
    if (!m) for (const o2 of falta) {
      for (const a of posto) for (const q of PAREDES) for (let g = 0; g < 4; g++) for (const s of [0, 1]) tenta(o2, g, a, q, s * comp(a.c, q), (k2) => s * comp(k2.c, q), 3 + (a.c.tipo === "corredor" ? -0.5 : 0) + (tipo(a.c).base === "sala" ? -0.3 : 0));
      break;
    }
    const { o, k, n } = m;
    Object.assign(o, { c: n, V: k.V, quadro: k.Q });
    P(o);
  }
  const vaos = [];
  for (const o of posto) for (const f of o.V) {
    const v = f.alvo && vaos.find((g) => g.comodo === f.alvo && g.alvo === o.c.id);
    if (v) {
      if (!v.par) {
        v.par = 1;
        continue;
      }
    }
    vaos.push({ ...f, comodo: o.c.id });
  }
  const x0 = Math.min(...posto.map((o) => o.c.x)), z0 = Math.min(...posto.map((o) => o.c.z));
  const comodos = L.map((o) => {
    const { c } = posto.find((p) => p === o);
    return { ...c, x: r2(c.x - x0), z: r2(c.z - z0) };
  });
  const qd = posto.find((o) => o.quadro);
  return { comodos, vaos: vaos.map(({ vai, alvo, par, ...f }) => f), quadro: qd ? { comodo: qd.c.id, ...qd.quadro } : null };
}
function montaLido(leituras, { nome, modelo, tensao = 127, pe = null, andar = 0 }) {
  const Q = encaixa(leituras), hs = Q.comodos.map((c) => c.H).filter(Boolean).sort((a, b) => a - b);
  const im = { v: 1, id: novo("m"), nome, tipo: modelo, tensao, pe: pe || hs[hs.length >> 1] || 2.6, e: 0.14, andar, ...Q, circuitos: null, fotos: true };
  if (pe) {
    for (const c of im.comodos) if (!c.Hdono) delete c.H;
  }
  const r = completa(im, { janelas: false });
  r.avisos = confere(r);
  return r;
}
var CH = "leitura-licoes";
var licoes = () => {
  try {
    return JSON.parse(localStorage.getItem(CH) || "[]");
  } catch {
    return [];
  }
};
function aprende(im) {
  const N2 = [];
  for (const c of im.comodos) {
    if (!c.lido) continue;
    for (const [k, t] of [["W", "largura"], ["D", "profundidade"], ["H", "altura"]]) {
      const a = c.lido[k], b = k === "H" ? c.H || im.pe : c[k];
      if (a && b && Math.abs(a - b) > 0.04) N2.push({ t: c.tipo, k: t, lido: a, certo: b, q: Date.now() });
    }
    for (const c1 of [c]) c1.lido = { ...c1.lido, W: c1.W, D: c1.D, H: c1.H || null };
  }
  if (N2.length) try {
    localStorage.setItem(CH, JSON.stringify([...N2, ...licoes()].slice(0, 60)));
  } catch {
  }
  return N2.length;
}
function textoLicoes(L = licoes()) {
  if (!L.length) return "";
  const m = (x) => x.toFixed(2).replace(".", ","), G = {};
  for (const l of L) (G[l.k] ||= []).push(l.certo / l.lido);
  const T = Object.entries(G).filter(([, v]) => v.length > 1).map(([k, v]) => {
    const r = v.reduce((a, b) => a + b, 0) / v.length;
    return Math.abs(r - 1) < 0.02 ? null : `- Em média você leu a ${k} ${Math.round(Math.abs(1 - 1 / r) * 100)}% ${r > 1 ? "menor" : "maior"} do que é.`;
  }).filter(Boolean);
  return [...T, ...L.slice(0, 8).map((l) => `- ${TIPOS[l.t]?.nome || l.t}: ${l.k} lida ${m(l.lido)} m, certa ${m(l.certo)} m.`)].join("\n");
}

// v2/js/app/prancheta.js
var r22 = (x) => Math.round(x * 100) / 100;
var lim2 = (x, a, b) => Math.max(a, Math.min(b, x));
var m2 = (x) => x.toFixed(2).replace(".", ",");
var copia = (o) => JSON.parse(JSON.stringify(o));
var NP = { fun: "de cima", dir: "da direita", tras: "de baixo", esq: "da esquerda" };
var VAO = { porta: { n: "Porta", w: 0.8, y0: 0, y1: 2.1 }, vao: { n: "Passagem sem porta", w: 0.9, y0: 0, y1: 2.1 }, correr: { n: "Porta de vidro de correr", w: 1.6, y0: 0, y1: 2.1 }, janela: { n: "Janela", w: 1.4, y0: 1, y1: 2.1 }, basculante: { n: "Janela basculante", w: 0.6, y0: 1.6, y1: 2.1 }, fixa: { n: "Vitrine ou vidro fixo", w: 2, y0: 0.4, y1: 2.3 } };
var ABAS = [["medidas", "Medidas"], ["vaos", "Portas e janelas"], ["luz", "Elétrica"], ["forma", "Formato"]];
var Prancheta = class {
  constructor(im, { avisa, comodo: comodo2 = null, lida = false } = {}) {
    Object.assign(this, { im, avisa, lida });
    im.vaos ||= [];
    this.sel = im.comodos.some((c) => c.id === comodo2) ? comodo2 : im.comodos[0].id;
    this.aba = "medidas";
    this.item = null;
    this.voltas = [];
    this.mudou = false;
    this.e = im.e ||= 0.14;
    this.svg = sv("svg", { class: "pl-svg", role: "img", "aria-label": "Planta do imóvel. Arraste um cômodo para mudar de lugar." });
    this.lado = el("div", { class: "pl-p" });
    this.bV = el("button", { class: "pl-v", textContent: "Desfazer", disabled: true, onclick: () => this.desfaz() });
    this.raiz = el("div", { class: "pl" }, el("div", { class: "pl-d" }, this.svg, this.bV, el("button", { class: "pl-m", textContent: "Novo cômodo", onclick: () => this.novo() })), this.lado);
    this._gestos();
  }
  get c() {
    return comodo(this.im, this.sel) || this.im.comodos[0];
  }
  monta() {
    this.ro = new ResizeObserver(() => this.desenha());
    this.ro.observe(this.svg);
    this.pinta();
  }
  solta() {
    this.ro?.disconnect();
  }
  // muda guardando um passo para desfazer
  faz(f, j = null) {
    const a = JSON.stringify(this.im);
    f(this.im);
    if (JSON.stringify(this.im) === a) return;
    if (!(j && j === this.j && Date.now() - this.q < 1500)) {
      this.voltas.push(a);
      if (this.voltas.length > 60) this.voltas.shift();
    }
    this.j = j;
    this.q = Date.now();
    this.mudou = true;
    this.bV.disabled = false;
  }
  desfaz() {
    const a = this.voltas.pop();
    if (!a) return;
    for (const k in this.im) delete this.im[k];
    Object.assign(this.im, JSON.parse(a));
    if (!comodo(this.im, this.sel)) this.sel = this.im.comodos[0].id;
    this.item = null;
    this.bV.disabled = !this.voltas.length;
    this.pinta();
  }
  grave() {
    return confere(this.im).find((a) => a.grave)?.txt || null;
  }
  fecha() {
    aprende(this.im);
    const n = ligaTudo(this.im);
    delete n.avisos;
    return copia(n);
  }
  pinta() {
    this.desenha();
    this.painel();
  }
  // ---------- desenho
  _caixa() {
    const C = this.im.comodos, x0 = Math.min(...C.map((c) => c.x)), z0 = Math.min(...C.map((c) => c.z)), x1 = Math.max(...C.map((c) => c.x + c.W)), z1 = Math.max(...C.map((c) => c.z + c.D));
    return { x0, z0, x1, z1 };
  }
  _vista() {
    const r = this.svg.getBoundingClientRect(), W = Math.max(50, r.width), H = Math.max(50, r.height), b = this.trava || this._caixa(), f = 34, k = Math.min((W - 2 * f) / (b.x1 - b.x0), (H - 2 * f - 46) / (b.z1 - b.z0));
    return { k, ox: W / 2 - (b.x0 + b.x1) / 2 * k, oz: (H - 46) / 2 + 4 - (b.z0 + b.z1) / 2 * k, W, H };
  }
  desenha() {
    const v = this.v = this._vista(), { k } = v, X = (x) => v.ox + x * k, Z = (z) => v.oz + z * k, s = this.svg, im = this.im, e = this.e * k, G = [], L = [], T = [];
    s.setAttribute("viewBox", `0 0 ${v.W} ${v.H}`);
    for (const c2 of im.comodos) {
      const on = c2.id === this.sel;
      G.push(sv("rect", { class: "pl-w", x: X(c2.x) - e / 2, y: Z(c2.z) - e / 2, width: c2.W * k + e, height: c2.D * k + e, "stroke-width": e }));
      L.push(sv("rect", { class: "pl-c" + (on ? " on" : ""), "data-c": c2.id, x: X(c2.x), y: Z(c2.z), width: c2.W * k, height: c2.D * k }));
      for (const b of c2.blocos || []) {
        const P2 = b.canto ? { fe: [[0, 0], [b.a, 0], [0, b.b]], fd: [[c2.W, 0], [c2.W - b.a, 0], [c2.W, b.b]], td: [[c2.W, c2.D], [c2.W - b.a, c2.D], [c2.W, c2.D - b.b]], te: [[0, c2.D], [b.a, c2.D], [0, c2.D - b.b]] }[b.canto] : [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]];
        L.push(sv("polygon", { class: "pl-b" + (b.h ? " baixo" : ""), points: P2.map((p) => X(c2.x + p[0]) + "," + Z(c2.z + p[1])).join(" ") }));
      }
      const w = c2.W * k, h = c2.D * k, em = w < 70 && h > w * 1.3;
      T.push(sv("text", { class: "pl-t" + (on ? " on" : ""), x: X(c2.x + c2.W / 2), y: Z(c2.z + c2.D / 2) - (h > 40 ? 6 : -4), ...em ? { transform: `rotate(-90 ${X(c2.x + c2.W / 2)} ${Z(c2.z + c2.D / 2)})` } : {}, textContent: c2.nome }));
      if (h > 40 && w > 40 || em && h > 70) T.push(sv("text", { class: "pl-n", x: X(c2.x + c2.W / 2), y: Z(c2.z + c2.D / 2) + 12, ...em ? { transform: `rotate(-90 ${X(c2.x + c2.W / 2)} ${Z(c2.z + c2.D / 2)})` } : {}, textContent: `${m2(c2.W)} × ${m2(c2.D)}` }));
    }
    const P = (c2, q, u, d = 0) => q === "fun" ? [X(c2.x + u), Z(c2.z) - d] : q === "tras" ? [X(c2.x + u), Z(c2.z + c2.D) + d] : q === "esq" ? [X(c2.x) - d, Z(c2.z + u)] : [X(c2.x + c2.W) + d, Z(c2.z + u)];
    for (const f of im.vaos) {
      const c2 = comodo(im, f.comodo);
      if (!c2) continue;
      const on = this.item === f.id, a = P(c2, f.parede, f.a, e / 2), b = P(c2, f.parede, f.b, e / 2), g = sv("g", { class: "pl-f " + f.tipo + (on ? " on" : ""), "data-f": f.id });
      g.append(sv("line", { class: "fu", x1: a[0], y1: a[1], x2: b[0], y2: b[1], "stroke-width": e + 2 }));
      if (/janela|basculante|fixa|correr/.test(f.tipo)) g.append(sv("line", { class: "vi", x1: a[0], y1: a[1], x2: b[0], y2: b[1] }));
      if (f.tipo === "porta") {
        const w = (f.b - f.a) * k, h = f.lado === "b" ? b : a, o = f.lado === "b" ? a : b, n = { fun: [0, 1], tras: [0, -1], esq: [1, 0], dir: [-1, 0] }[f.parede], s0 = f.abre === "fora" ? -1 : 1, t = [h[0] + n[0] * w * s0, h[1] + n[1] * w * s0], cr = (o[0] - h[0]) * (t[1] - h[1]) - (o[1] - h[1]) * (t[0] - h[0]);
        g.append(sv("path", { class: "ar", d: `M${h[0]} ${h[1]}L${t[0]} ${t[1]}A${w} ${w} 0 0 ${cr > 0 ? 0 : 1} ${o[0]} ${o[1]}` }));
      }
      if (f.entrada) {
        const m = P(c2, f.parede, (f.a + f.b) / 2, e + 13);
        g.append(sv("text", { class: "pl-n en", x: m[0], y: m[1] + 4, textContent: "entrada" }));
      }
      g.append(sv("line", { class: "to", x1: a[0], y1: a[1], x2: b[0], y2: b[1] }));
      L.push(g);
    }
    if (this.aba === "luz") {
      for (const c3 of im.comodos) {
        for (const [i, t] of (c3.tomadas || []).entries()) {
          const p = P(c3, t.parede, t.u, -7), id = c3.id + ":t" + i;
          L.push(sv("g", { class: "pl-e to" + (this.item === id ? " on" : ""), "data-e": id }, sv("circle", { cx: p[0], cy: p[1], r: 6 }), sv("circle", { class: "alvo", cx: p[0], cy: p[1], r: 17 })));
        }
        if (c3.interruptor) {
          const p = P(c3, c3.interruptor.parede, c3.interruptor.u, -7), id = c3.id + ":i";
          L.push(sv("g", { class: "pl-e in" + (this.item === id ? " on" : ""), "data-e": id }, sv("rect", { x: p[0] - 5, y: p[1] - 5, width: 10, height: 10, rx: 2 }), sv("circle", { class: "alvo", cx: p[0], cy: p[1], r: 17 })));
        }
        for (const [i, l] of (c3.luzes || [{ x: c3.W / 2, z: c3.D / 2 }]).entries()) {
          const id = c3.id + ":l" + i, x = X(c3.x + l.x), y = Z(c3.z + l.z) + (c3.D * k > 60 ? 26 : 0);
          L.push(sv("g", { class: "pl-e lu" + (this.item === id ? " on" : ""), "data-e": id }, sv("circle", { cx: x, cy: y, r: 7 }), sv("path", { d: `M${x - 4.5} ${y - 4.5}l9 9m0-9l-9 9` }), sv("circle", { class: "alvo", cx: x, cy: y, r: 17 })));
        }
      }
      const q = im.quadro, c2 = q && comodo(im, q.comodo);
      if (c2) {
        const p = P(c2, q.parede, q.u, -9);
        L.push(sv("g", { class: "pl-e qu" + (this.item === "quadro" ? " on" : ""), "data-e": "quadro" }, sv("rect", { x: p[0] - 8, y: p[1] - 8, width: 16, height: 16, rx: 3 }), sv("path", { d: `M${p[0] + 1.5} ${p[1] - 5}l-4.5 6h3l-1.5 5 5-6.500h-3z` }), sv("circle", { class: "alvo", cx: p[0], cy: p[1], r: 18 })));
      }
    }
    const c = this.c, A = [];
    if (this.aba === "medidas") for (const q of PAREDES) {
      const p = P(c, q, comp(c, q) / 2, e / 2);
      A.push(sv("g", { class: "pl-h " + (lat(q) ? "v" : "h"), "data-h": q }, sv("rect", { x: p[0] - (lat(q) ? 15 : 4), y: p[1] - (lat(q) ? 4 : 15), width: lat(q) ? 30 : 8, height: lat(q) ? 8 : 30, rx: 4 }), sv("circle", { class: "alvo", cx: p[0], cy: p[1], r: 20 })));
    }
    s.replaceChildren(...G, ...L, ...T, ...A);
  }
  _m(ev) {
    const r = this.svg.getBoundingClientRect(), v = this.v;
    return [(ev.clientX - r.left - v.ox) / v.k, (ev.clientY - r.top - v.oz) / v.k];
  }
  _gestos() {
    const s = this.svg;
    let g = null;
    s.addEventListener("pointerdown", (ev) => {
      const t = ev.target.closest?.("[data-h],[data-e],[data-f],[data-c]");
      if (!t) return;
      s.setPointerCapture(ev.pointerId);
      const [x, z] = this._m(ev);
      this.trava = this._caixa();
      const d = t.dataset;
      g = { x, z, t, cx: ev.clientX, cy: ev.clientY, h: d.h, e: d.e, f: d.f, c: d.c, j: "g" + Date.now() };
      if (d.f) {
        this.item = d.f;
        this.sel = comodo(this.im, this.im.vaos.find((f) => f.id === d.f).comodo).id;
        this.aba = "vaos";
      } else if (d.e) {
        this.item = d.e;
        if (d.e !== "quadro") this.sel = d.e.split(":")[0];
        else this.sel = this.im.quadro.comodo;
      } else if (d.c) {
        this.sel = d.c;
        this.item = null;
      }
      g.era = copia(this.c);
      if (d.f) g.vao = copia(this.im.vaos.find((f) => f.id === d.f));
      this.pinta();
    });
    s.addEventListener("pointermove", (ev) => {
      if (!g) return;
      if (!g.on && Math.hypot(ev.clientX - g.cx, ev.clientY - g.cy) < 5) return;
      g.on = true;
      const [x, z] = this._m(ev), dx = x - g.x, dz = z - g.z;
      if (g.h) this._puxa(g, dx, dz);
      else if (g.f) this._corre(g, x, z);
      else if (g.e) this._ponto(g, x, z);
      else this._leva(g, dx, dz);
      this.j = g.j;
      this.desenha();
    });
    const fim = () => {
      if (!g) return;
      const on = g.on;
      g = null;
      this.trava = null;
      if (on) this.pinta();
      else this.desenha();
    };
    s.addEventListener("pointerup", fim);
    s.addEventListener("pointercancel", fim);
  }
  // encosta sozinho nas paredes dos vizinhos quando chega perto
  _ima(v, L, r = 0.14) {
    let m = null;
    for (const a of L) {
      const d = Math.abs(v - a);
      if (d < r && (m == null || d < m.d)) m = { d, a };
    }
    return m ? m.a : v;
  }
  _leva(g, dx, dz) {
    this.faz((im) => {
      const c = this.c, O = im.comodos.filter((o) => o !== c), e = this.e;
      let x = g.era.x + dx, z = g.era.z + dz;
      const X = O.flatMap((o) => [o.x, o.x + o.W - c.W, o.x + o.W + e, o.x - c.W - e]), Z = O.flatMap((o) => [o.z, o.z + o.D - c.D, o.z + o.D + e, o.z - c.D - e]);
      c.x = r22(this._ima(x, X));
      c.z = r22(this._ima(z, Z));
    }, g.j);
  }
  _puxa(g, dx, dz) {
    this.faz((im) => {
      const c = this.c, E = g.era, q = g.h, e = this.e, O = im.comodos.filter((o) => o !== c);
      if (q === "dir") {
        const v = this._ima(E.x + E.W + dx, O.flatMap((o) => [o.x - e, o.x + o.W]), 0.08);
        this._mede(c, E, { W: Math.max(0.6, r22(v - E.x)) });
      } else if (q === "tras") {
        const v = this._ima(E.z + E.D + dz, O.flatMap((o) => [o.z - e, o.z + o.D]), 0.08);
        this._mede(c, E, { D: Math.max(0.6, r22(v - E.z)) });
      } else if (q === "esq") {
        const v = Math.min(E.x + E.W - 0.6, this._ima(E.x + dx, O.flatMap((o) => [o.x, o.x + o.W + e]), 0.08));
        this._mede(c, E, { W: r22(E.x + E.W - v) });
        c.x = r22(v);
      } else {
        const v = Math.min(E.z + E.D - 0.6, this._ima(E.z + dz, O.flatMap((o) => [o.z, o.z + o.D + e]), 0.08));
        this._mede(c, E, { D: r22(E.z + E.D - v) });
        c.z = r22(v);
      }
    }, g.j);
  }
  // mudou a medida: vãos, tomadas, luz e recortes continuam dentro da parede
  _mede(c, E, { W = c.W, D = c.D }) {
    const w0 = c.W, d0 = c.D;
    c.W = W;
    c.D = D;
    const kx = W / w0, kz = D / d0;
    for (const f of this.im.vaos) if (f.comodo === c.id) {
      const L = comp(c, f.parede), w = Math.min(f.b - f.a, L - 0.02), m = lim2((f.a + f.b) / 2, w / 2, L - w / 2);
      f.a = r22(m - w / 2);
      f.b = r22(m + w / 2);
    }
    for (const t of [...c.tomadas || [], c.interruptor, this.im.quadro?.comodo === c.id ? this.im.quadro : null].filter(Boolean)) t.u = r22(lim2(t.u, 0.05, comp(c, t.parede) - 0.05));
    for (const l of c.luzes || []) {
      l.x = r22(l.x * kx);
      l.z = r22(l.z * kz);
    }
    for (const b of c.blocos || []) if (!b.canto) {
      const bw = Math.min(b.x1 - b.x0, W * 0.8), bd = Math.min(b.z1 - b.z0, D * 0.8);
      if (b.x1 > w0 - 0.02) {
        b.x1 = W;
        b.x0 = r22(W - bw);
      } else {
        b.x0 = lim2(b.x0, 0, W - bw);
        b.x1 = r22(b.x0 + bw);
      }
      if (b.z1 > d0 - 0.02) {
        b.z1 = D;
        b.z0 = r22(D - bd);
      } else {
        b.z0 = lim2(b.z0, 0, D - bd);
        b.z1 = r22(b.z0 + bd);
      }
    }
  }
  // parede do cômodo mais perto do dedo
  _parede(c, x, z) {
    const a = x - c.x, b = z - c.z, L = [["fun", Math.abs(b), a], ["tras", Math.abs(b - c.D), a], ["esq", Math.abs(a), b], ["dir", Math.abs(a - c.W), b]].sort((p, q) => p[1] - q[1]);
    return { q: L[0][0], u: L[0][2] };
  }
  _corre(g, x, z) {
    this.faz((im) => {
      const f = im.vaos.find((f2) => f2.id === g.f), c = this.c, { q, u } = this._parede(c, x, z), L = comp(c, q), w = Math.min(g.vao.b - g.vao.a, L - 0.02), m = lim2(u, w / 2, L - w / 2);
      if (im.vaos.some((o) => o !== f && o.comodo === c.id && o.parede === q && m - w / 2 < o.b && m + w / 2 > o.a)) return;
      f.parede = q;
      f.a = r22(m - w / 2);
      f.b = r22(m + w / 2);
    }, g.j);
  }
  _ponto(g, x, z) {
    this.faz((im) => {
      const c = this.c, k = g.e;
      if (/:l\d/.test(k)) {
        c.luzes ||= [{ x: c.W / 2, z: c.D / 2 }];
        const l = c.luzes[+k.split(":l")[1]], E = (g.era.luzes || [{ x: g.era.W / 2, z: g.era.D / 2 }])[+k.split(":l")[1]];
        l.x = r22(lim2(E.x + x - g.x, 0.1, c.W - 0.1));
        l.z = r22(lim2(E.z + z - g.z, 0.1, c.D - 0.1));
        return;
      }
      const { q, u } = this._parede(c, x, z), o = k === "quadro" ? im.quadro : /:i$/.test(k) ? c.interruptor : c.tomadas[+k.split(":t")[1]];
      o.parede = q;
      o.u = r22(lim2(u, 0.05, comp(c, q) - 0.05));
    }, g.j);
  }
  // ---------- painel do lado: uma coisa de cada vez
  campo(t, v, f, { un = "m", min = 0, j } = {}) {
    const id = "pl-" + Math.random().toString(36).slice(2, 8), i = el("input", { id, inputMode: "decimal", value: v == null ? "" : m2(v), onfocus: (e) => e.target.select(), onkeydown: (e) => {
      if (e.key === "Enter") e.target.blur();
    }, onchange: (e) => {
      const n = lem(e.target.value);
      if (n == null && !(min === 0 && /^0/.test(e.target.value.trim()))) {
        e.target.value = m2(v || 0);
        return;
      }
      this.faz(() => f(Math.max(min, r22(n || 0))), j);
      this.pinta();
    } });
    return el("div", { class: "cp" }, el("label", { htmlFor: id, textContent: t }), el("span", {}, i, el("em", { textContent: un })));
  }
  esc(t, ops, v, f) {
    return el("div", { class: "es" }, t ? el("p", { textContent: t }) : null, el("div", { class: "pj-t", role: "group", "aria-label": t || "" }, ops.map(([k, n]) => el("button", { textContent: n, "aria-pressed": String(k === v), onclick: () => {
      this.faz(() => f(k));
      this.pinta();
    } }))));
  }
  bot(t, f, cl = "") {
    return el("button", { class: "bt " + cl, textContent: t, onclick: f });
  }
  painel() {
    const c = this.c, A = confere(this.im), meus = A.filter((a) => !a.c || a.c === c.id), out = A.filter((a) => a.c && a.c !== c.id);
    const pos = this.lado.scrollTop;
    const no = el("input", { class: "pl-no", "aria-label": "Nome do cômodo", value: c.nome, maxLength: 40, onchange: (e) => {
      const v = e.target.value.trim();
      if (v) this.faz(() => {
        c.nome = v;
      });
      this.pinta();
    } });
    const duv = (c.lido?.duvidas || []).length && this.lida ? el("details", { class: "pl-q", open: true }, el("summary", { textContent: "O que as fotos não mostraram bem" }), el("ul", {}, c.lido.duvidas.map((t) => el("li", { textContent: t })))) : null;
    this.lado.replaceChildren(...[el("div", { class: "pl-k" }, no, el("span", { textContent: m2(area(c)) + " m²" })), duv, meus.length || out.length ? el("ul", { class: "pl-a" }, [...meus, ...out.slice(0, 2)].map((a) => el("li", { class: a.grave ? "g" : "", textContent: a.txt }))) : null, el("div", { class: "pl-s", role: "tablist" }, ABAS.map(([k, n]) => el("button", { role: "tab", "aria-selected": String(k === this.aba), textContent: n, onclick: () => {
      this.aba = k;
      this.item = null;
      this.pinta();
    } }))), el("div", { class: "pl-x" }, ...this["a_" + this.aba](c).filter(Boolean))].filter(Boolean));
    this.lado.scrollTop = pos;
  }
  a_medidas(c) {
    const im = this.im;
    return [
      el("div", { class: "gd" }, this.campo("Largura", c.W, (v) => this._mede(c, null, { W: Math.max(0.6, v) }), { min: 0.6 }), this.campo("Profundidade", c.D, (v) => this._mede(c, null, { D: Math.max(0.6, v) }), { min: 0.6 }), this.campo("Altura do teto", c.H || im.pe, (v) => {
        v = lim2(v, 2, 9);
        if (Math.abs(v - im.pe) < 5e-3) delete c.H;
        else c.H = v;
        c.Hdono = 1;
      }, { min: 2 }), this.campo("Espessura das paredes", this.e, (v) => {
        this._esp(lim2(v, 0.05, 0.4));
      }, { min: 0.05 })),
      this.esc("Que cômodo é", Object.entries(TIPOS).map(([k, t]) => [k, t.nome]), c.tipo, (k) => {
        if (c.nome.startsWith(TIPOS[c.tipo].nome)) c.nome = TIPOS[k].nome;
        c.tipo = k;
        c.tomadas = [];
      }),
      el("div", { class: "pj-t" }, this.bot("Girar", () => {
        this.faz(() => this._gira(c));
        this.pinta();
      }), c.H ? this.bot("Mesma altura em toda a casa", () => {
        this.faz(() => {
          im.pe = c.H;
          for (const o of im.comodos) delete o.H;
        });
        this.pinta();
      }) : null, im.comodos.length > 1 ? this.bot("Apagar cômodo", () => {
        this.faz(() => {
          im.vaos = im.vaos.filter((f) => f.comodo !== c.id);
          im.comodos = im.comodos.filter((o) => o !== c);
          if (im.quadro?.comodo === c.id) im.quadro = null;
          im.circuitos = null;
        });
        this.sel = im.comodos[0].id;
        this.pinta();
      }, "perigo") : null)
    ];
  }
  _esp(v) {
    const d = v - this.e;
    if (!d) return;
    const C = this.im.comodos, ord = (k) => [...new Set(C.map((c) => c[k]))].sort((a, b) => a - b);
    const X = ord("x"), Z = ord("z"), n = (c, k, l, V) => {
      let q = 0, x = c[k];
      for (; ; ) {
        const a = C.filter((o) => Math.abs(o[k] + o[l] + this.e - x) < 0.06).sort((m, z) => m[k] - z[k])[0];
        if (!a || q > 20) break;
        q++;
        x = a[k];
      }
      return q;
    };
    void X;
    void Z;
    const P = C.map((c) => [n(c, "x", "W"), n(c, "z", "D")]);
    C.forEach((c, i) => {
      c.x = r22(c.x + P[i][0] * d);
      c.z = r22(c.z + P[i][1] * d);
    });
    this.e = this.im.e = v;
  }
  _gira(c) {
    const im = this.im, V = im.vaos.filter((f) => f.comodo === c.id), q = im.quadro?.comodo === c.id ? im.quadro : null, k = giraComodo(c, V, q, 1);
    Object.assign(c, k.c);
    im.vaos = im.vaos.map((f) => k.V.find((z) => z.id === f.id) || f);
    if (q) Object.assign(q, k.Q);
  }
  _poeVao(tp) {
    const c = this.c, T = VAO[tp], im = this.im, dentro = /janela|basculante|fixa/.test(tp);
    let w = T.w, m = null;
    for (const q of PAREDES) {
      const L = comp(c, q), k = Math.min(w, L - 0.3);
      if (k < 0.4) continue;
      const u = livreNa(im, c, q, k, { meio: L / 2 });
      if (u == null) continue;
      const v = vizinho(im, c, q, u - k / 2, u + k / 2), n = (dentro ? v ? 5 : 0 : v ? 0 : 1) + Math.abs(u - L / 2) * 0.1 + (im.vaos.some((f) => f.comodo === c.id && f.parede === q) ? 0.5 : 0);
      if (!m || n < m.n) m = { n, q, u, k };
    }
    if (!m) return this.avisa("Não sobra parede livre para isso neste cômodo.");
    const H = (c.H || im.pe) - 0.05, id = novo(dentro ? "j" : "p");
    this.faz(() => {
      im.vaos.push({ id, comodo: c.id, parede: m.q, a: r22(m.u - m.k / 2), b: r22(m.u + m.k / 2), y0: Math.min(T.y0, H - 0.4), y1: Math.min(T.y1, H), tipo: tp, abre: "dentro", lado: "a" });
    });
    this.item = id;
    this.pinta();
  }
  a_vaos(c) {
    const im = this.im, V = vaosDe(im, c), f = im.vaos.find((f2) => f2.id === this.item), nome = (o) => VAO[o.tipo].n + (o.entrada ? " de entrada" : "") + (o.para ? " para " + comodo(im, o.para).nome.toLowerCase() : "");
    if (f) {
      const d = comodo(im, f.comodo), L = comp(d, f.parede), w = f.b - f.a, H = d.H || im.pe, ja = /janela|basculante|fixa/.test(f.tipo);
      const poe = (a, b) => {
        const k = lim2(a, 0, Math.max(0, L - (b - a)));
        f.a = r22(k);
        f.b = r22(Math.min(L, k + (b - a)));
      };
      return [
        this.bot("Voltar à lista", () => {
          this.item = null;
          this.pinta();
        }, "vl"),
        this.esc("", Object.entries(VAO).map(([k, v]) => [k, v.n]), f.tipo, (k) => {
          const b0 = /janela|basculante|fixa/.test(k);
          if (b0 !== ja) {
            f.y0 = VAO[k].y0;
            f.y1 = Math.min(VAO[k].y1, H - 0.05);
          }
          f.tipo = k;
        }),
        this.esc("Parede", PAREDES.map((q) => [q, NP[q]]), f.parede, (q) => {
          const l = comp(d, q), k = Math.min(w, l - 0.02), m = livreNa(im, d, q, k, { meio: l / 2 }) ?? l / 2;
          f.parede = q;
          f.a = r22(m - k / 2);
          f.b = r22(m + k / 2);
        }),
        el("div", { class: "gd" }, this.campo("Largura", w, (v) => poe(f.a, f.a + Math.min(v, L)), { min: 0.3 }), this.campo(lat(f.parede) ? "Até o canto esquerdo" : "Até o canto de cima", f.a, (v) => poe(v, v + w)), ja || f.tipo === "correr" ? this.campo("Do chão até ela", f.y0, (v) => {
          f.y0 = Math.min(v, f.y1 - 0.25);
        }) : null, this.campo("Do chão até o topo", f.y1, (v) => {
          f.y1 = Math.min(Math.max(v, f.y0 + 0.25), H - 0.02);
        })),
        f.tipo === "porta" ? this.esc("Abre para", [["dentro", "Dentro de " + d.nome], ["fora", "Fora"]], f.abre, (k) => {
          f.abre = k;
        }) : null,
        f.tipo === "porta" ? this.esc("Dobradiça", lat(f.parede) ? [["a", "À esquerda"], ["b", "À direita"]] : [["a", "Em cima"], ["b", "Embaixo"]], f.lado, (k) => {
          f.lado = k;
        }) : null,
        el("div", { class: "pj-t" }, !ja ? this.bot(f.entrada ? "É a porta de entrada" : "Marcar como entrada", () => {
          this.faz(() => {
            for (const o of im.vaos) delete o.entrada;
            f.entrada = true;
          });
          this.pinta();
        }, f.entrada ? "on" : "") : null, this.bot("Apagar", () => {
          this.faz(() => {
            im.vaos = im.vaos.filter((o) => o !== f);
          });
          this.item = null;
          this.pinta();
        }, "perigo"))
      ];
    }
    return [el("ul", { class: "li" }, V.map((o) => el("li", {}, el("button", { onclick: () => {
      this.item = o.id;
      this.pinta();
    } }, el("b", { textContent: nome(o) }), el("small", { textContent: `${m2(o.b - o.a)} m de largura, parede ${NP[o.parede]}` }))))), el("p", { class: "rot", textContent: "Adicionar" }), el("div", { class: "pj-t" }, Object.entries(VAO).map(([k, v]) => this.bot(v.n, () => this._poeVao(k))))];
  }
  a_luz(c) {
    const im = this.im, k = this.item || "", o = k === "quadro" ? im.quadro : /:i$/.test(k) ? c.interruptor : /:t\d/.test(k) ? c.tomadas[+k.split(":t")[1]] : null, lu = /:l\d/.test(k) ? (c.luzes ||= [{ x: r22(c.W / 2), z: r22(c.D / 2) }])[+k.split(":l")[1]] : null;
    const tira = (f) => {
      this.faz(f);
      this.item = null;
      this.pinta();
    };
    if (o) {
      const t = k === "quadro" ? "Quadro de luz" : /:i$/.test(k) ? "Interruptor" : "Tomada";
      return [this.bot("Voltar à lista", () => {
        this.item = null;
        this.pinta();
      }, "vl"), el("p", { class: "rot", textContent: t }), this.esc("Parede", PAREDES.map((q) => [q, NP[q]]), o.parede, (q) => {
        o.parede = q;
        o.u = r22(lim2(o.u, 0.05, comp(c, q) - 0.05));
      }), el("div", { class: "gd" }, this.campo(lat(o.parede) ? "Até o canto esquerdo" : "Até o canto de cima", o.u, (v) => {
        o.u = lim2(v, 0.05, comp(c, o.parede) - 0.05);
      }), this.campo("Altura do chão", o.y, (v) => {
        o.y = lim2(v, 0.05, (c.H || im.pe) - 0.1);
      })), t === "Tomada" ? this.esc("Quantas saídas", [[1, "1"], [2, "2"], [3, "3"], [4, "4"]], o.bocas, (n) => {
        o.bocas = n;
      }) : null, t !== "Quadro de luz" ? this.bot("Apagar", () => tira(() => {
        if (t === "Tomada") c.tomadas = c.tomadas.filter((z) => z !== o);
        else c.interruptor = null;
      }), "perigo") : null];
    }
    if (lu) return [this.bot("Voltar à lista", () => {
      this.item = null;
      this.pinta();
    }, "vl"), el("p", { class: "rot", textContent: "Ponto de luz no teto" }), el("div", { class: "gd" }, this.campo("Da parede da esquerda", lu.x, (v) => {
      lu.x = lim2(v, 0.1, c.W - 0.1);
    }), this.campo("Da parede de cima", lu.z, (v) => {
      lu.z = lim2(v, 0.1, c.D - 0.1);
    })), c.luzes.length > 1 ? this.bot("Apagar", () => tira(() => {
      c.luzes = c.luzes.filter((z) => z !== lu);
    }), "perigo") : null];
    const li = (t, s, id) => el("li", {}, el("button", { onclick: () => {
      this.item = id;
      this.pinta();
    } }, el("b", { textContent: t }), el("small", { textContent: s }))), livre = (y) => {
      for (const q of PAREDES) {
        const u = livreNa(im, c, q, 0.12, { meio: comp(c, q) * (0.3 + 0.4 * Math.random()) });
        if (u != null) return { parede: q, u: r22(u), y };
      }
      return { parede: "fun", u: 0.3, y };
    };
    return [
      el("ul", { class: "li" }, im.quadro?.comodo === c.id ? li("Quadro de luz", "parede " + NP[im.quadro.parede], "quadro") : null, c.interruptor ? li("Interruptor", `parede ${NP[c.interruptor.parede]}, a ${m2(c.interruptor.y)} m`, c.id + ":i") : null, ...(c.luzes || [{}]).map((l, i) => li("Ponto de luz " + (i + 1), "no teto", c.id + ":l" + i)), ...(c.tomadas || []).map((t, i) => li("Tomada " + (i + 1), `${t.bocas} ${t.bocas > 1 ? "saídas" : "saída"}, parede ${NP[t.parede]}, a ${m2(t.y)} m`, c.id + ":t" + i))),
      el("p", { class: "rot", textContent: "Adicionar" }),
      el("div", { class: "pj-t" }, this.bot("Tomada", () => {
        this.faz(() => {
          (c.tomadas ||= []).push({ id: "t" + Date.now().toString(36), ...livre(0.3), bocas: 2, nome: "" });
          c.tomadas.forEach((t, i) => {
            t.id = "t" + i;
          });
        });
        this.item = c.id + ":t" + (c.tomadas.length - 1);
        this.pinta();
      }), c.interruptor ? null : this.bot("Interruptor", () => {
        this.faz(() => {
          c.interruptor = livre(1.1);
        });
        this.item = c.id + ":i";
        this.pinta();
      }), this.bot("Ponto de luz", () => {
        this.faz(() => {
          c.luzes ||= [{ x: r22(c.W / 2), z: r22(c.D / 2) }];
          c.luzes.push({ x: r22(c.W * 0.3), z: r22(c.D * 0.3) });
        });
        this.item = c.id + ":l" + (c.luzes.length - 1);
        this.pinta();
      }), im.quadro?.comodo !== c.id ? this.bot("Trazer o quadro de luz para cá", () => {
        this.faz(() => {
          im.quadro = { comodo: c.id, ...livre(1.6) };
        });
        this.item = "quadro";
        this.pinta();
      }) : null),
      this.esc("Tomadas do imóvel", [[127, "127 V"], [220, "220 V"]], im.tensao, (v) => {
        im.tensao = v;
        im.circuitos = null;
      }),
      el("p", { class: "rot", textContent: "Disjuntores do quadro" }),
      ...this._disj()
    ];
  }
  _disj() {
    const im = this.im;
    if (!im.circuitos) ligaTudo(im);
    return [el("ul", { class: "dq" }, im.circuitos.map((q, i) => el("li", {}, el("input", { "aria-label": "Nome do disjuntor " + (i + 1), value: q.nome, maxLength: 40, onchange: (e) => {
      const v = e.target.value.trim();
      if (v) this.faz(() => {
        q.nome = v;
        im.circAuto = false;
      });
      this.pinta();
    } }), el("span", {}, el("input", { "aria-label": "Amperes de " + q.nome, inputMode: "numeric", value: q.In, onchange: (e) => {
      const v = Math.round(lem(e.target.value.replace(/^(\d+)$/, "$1")) * (+e.target.value > 40 ? 100 : 1) || 0);
      if (v >= 2 && v <= 200) this.faz(() => {
        q.In = v;
        im.circAuto = false;
      });
      this.pinta();
    } }), el("em", { textContent: "A" })))))];
  }
  a_forma(c) {
    const T = (n, f) => this.bot(n, () => {
      this.faz(() => {
        (c.blocos ||= []).push(f());
      });
      this.pinta();
    }), B = c.blocos || [];
    const nm = (b) => b.canto ? "Canto cortado" : b.nome || "Pilar";
    return [
      el("p", { class: "nt", textContent: "Parede em L, pilar, mureta, shaft ou canto cortado: some aqui e ajuste a medida." }),
      ...B.map((b, i) => el("div", { class: "bl" }, el("div", { class: "pl-k" }, el("b", { textContent: nm(b) }), this.bot("Apagar", () => {
        this.faz(() => {
          c.blocos.splice(i, 1);
        });
        this.pinta();
      }, "perigo")), b.canto ? el("div", { class: "gd" }, this.campo("Na horizontal", b.a, (v) => {
        b.a = lim2(v, 0.05, c.W * 0.8);
      }), this.campo("Na vertical", b.b, (v) => {
        b.b = lim2(v, 0.05, c.D * 0.8);
      })) : el("div", { class: "gd" }, this.campo("Da esquerda", b.x0, (v) => {
        const w = b.x1 - b.x0;
        b.x0 = lim2(v, 0, c.W - w);
        b.x1 = r22(b.x0 + w);
      }), this.campo("De cima", b.z0, (v) => {
        const w = b.z1 - b.z0;
        b.z0 = lim2(v, 0, c.D - w);
        b.z1 = r22(b.z0 + w);
      }), this.campo("Largura", b.x1 - b.x0, (v) => {
        b.x1 = r22(Math.min(c.W, b.x0 + Math.max(0.03, v)));
      }), this.campo("Profundidade", b.z1 - b.z0, (v) => {
        b.z1 = r22(Math.min(c.D, b.z0 + Math.max(0.03, v)));
      }), b.h ? this.campo("Altura", b.h, (v) => {
        b.h = lim2(v, 0.1, (c.H || this.im.pe) - 0.1);
      }) : null), b.canto ? this.esc("Qual canto", [["fe", "Cima, esquerda"], ["fd", "Cima, direita"], ["te", "Baixo, esquerda"], ["td", "Baixo, direita"]], b.canto, (k) => {
        b.canto = k;
      }) : null)),
      el("p", { class: "rot", textContent: "Adicionar" }),
      el("div", { class: "pj-t" }, T("Parede em L", () => ({ x0: r22(c.W * 0.62), x1: c.W, z0: 0, z1: r22(c.D * 0.35), nome: "recorte" })), T("Pilar", () => ({ x0: 0, x1: 0.3, z0: 0, z1: 0.3, nome: "Pilar" })), T("Mureta", () => ({ x0: 0, x1: r22(Math.min(1.2, c.W * 0.5)), z0: r22(c.D / 2), z1: r22(c.D / 2 + 0.12), h: 1.05, nome: "Mureta" })), T("Canto cortado", () => ({ canto: "fe", a: r22(Math.min(0.6, c.W * 0.3)), b: r22(Math.min(0.6, c.D * 0.3)) })))
    ];
  }
  novo() {
    const im = this.im, b = this._caixa(), id = novo("c");
    this.faz(() => {
      im.comodos.push({ id, tipo: "quarto", nome: "Cômodo novo", x: r22(b.x1 + this.e), z: b.z0, W: 2.8, D: 3, blocos: [], tomadas: [], luzes: null, interruptor: null });
      im.circuitos = im.circAuto === false ? im.circuitos : null;
    });
    this.sel = id;
    this.aba = "medidas";
    this.item = null;
    this.pinta();
  }
};

// v2/js/app/fotos.js
var LADO2 = 1568;
var prepara = async (f) => {
  const b = await createImageBitmap(f, { imageOrientation: "from-image" }), k = Math.min(1, LADO2 / Math.max(b.width, b.height)), c = document.createElement("canvas");
  c.width = Math.round(b.width * k);
  c.height = Math.round(b.height * k);
  c.getContext("2d").drawImage(b, 0, 0, c.width, c.height);
  b.close();
  return new Promise((ok, no) => c.toBlob((x) => x ? ok(x) : no(new Error("foto")), "image/jpeg", 0.9));
};
var junta = async (B, max) => {
  if (B.length <= max) return B;
  const so = B.slice(0, max - 1), r = B.slice(max - 1, max + 3), L = await Promise.all(r.map((b) => createImageBitmap(b))), c = document.createElement("canvas"), x = c.getContext("2d");
  c.width = c.height = 1568;
  x.fillStyle = "#000";
  x.fillRect(0, 0, 1568, 1568);
  L.forEach((b, i) => {
    const k = Math.min(780 / b.width, 780 / b.height);
    x.drawImage(b, i % 2 * 788, (i >> 1) * 788, b.width * k, b.height * k);
  });
  return [...so, await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.9))];
};
var ERR = { not_granted: "Você não permitiu que o programa use o Claude. Recarregue a página e toque em permitir.", sampling_disabled: "O Claude não está disponível nesta conta.", rate_limited: "O limite de uso da sua conta foi atingido agora. As fotos continuam aqui: tente de novo mais tarde.", images_unavailable: "Este aplicativo do Claude ainda não envia imagens. Atualize o aplicativo ou abra pelo navegador.", image_rejected: "Uma das fotos não pôde ser lida. Tire essa foto e tente de novo.", session_expired: "Entre de novo na sua conta do Claude.", invalid_json: "A leitura veio incompleta. Tente de novo.", refused: "O Claude não quis analisar essas fotos. Tire fotos sem pessoas nem documentos." };
async function lerComodo({ sample, max, c, im, fotos: F, medidas, obs, outros, passo, signal }) {
  const { catalogo } = await import("./acervo.js"), SU = await import("./superficies.js"), cat = catalogo(tipo(c).base), cm = (v) => Math.round(v * 100);
  const acha = Object.keys(cat.CAT).filter((k) => !k.includes("@") && cat.CAT[k]?.dim).slice(0, 230).map((k) => {
    const q = cat.CAT[k];
    return `${k}=${q.nome}, ${q.dim.map(cm).join("x")}`;
  }).join("; ");
  const nomes = (...O) => O.flatMap((o) => Object.entries(o)).filter(([k]) => k !== "atual").map(([k, v]) => `${k}=${v.nome}`).join("; ");
  const p = texto({ n: F.length, nome: c.nome, tipo: c.tipo, casa: im.nome + " (" + im.tipo + ")", outros, medidas, obs, cat: acha, pisos: nomes(SU.PISOS), paredes: nomes(SU.PAREDES, tipo(c).molhado ? SU.REVESTIMENTOS : {}), licoes: textoLicoes() });
  const E = [['"moveis"', "Reconhecendo os móveis", 0.86], ['"piso"', "Vendo piso e pintura", 0.76], ['"tomadas"', "Achando tomadas e interruptores", 0.62], ['"vaos"', "Achando portas e janelas", 0.45], ['"largura"', "Medindo as paredes", 0.3], ["{", "Procurando referências de tamanho", 0.2]];
  return sample.json(p, { images: await junta(F, max), modelTier: "complex", cache: { gcTime: 36e5 }, signal, onText: ({ text }) => {
    const e = E.find((e2) => text.includes(e2[0]));
    if (e) passo(e[1], e[2]);
  } });
}
async function fotos({ im, peDono, tela, avisa, raiz, volta, semFoto, pronto, fim }) {
  const D = new Map(im.comodos.filter((c) => !(c.tipo === "corredor")).map((c) => [c.id, { c, F: [], w: "", d: "", h: "", obs: "" }]));
  const urls = [];
  let lendo = null;
  fim(() => {
    lendo?.abort();
    urls.forEach((u) => URL.revokeObjectURL(u));
  });
  const bl = el("button", { class: "pri", textContent: "Ler as fotos", disabled: true }), L = el("div", { class: "ft-l" }), nota = el("p", { class: "ft-n", hidden: true });
  let S = null, lim3 = null;
  const conta = () => {
    const n = [...D.values()].filter((q) => q.F.length).length;
    bl.disabled = !n || !S;
    bl.textContent = n ? `Ler as fotos de ${n} ${n > 1 ? "cômodos" : "cômodo"}` : "Ler as fotos";
  };
  const bloco = (q) => {
    const g = el("div", { class: "ft-g" }), inp = el("input", { type: "file", accept: "image/*", multiple: true, hidden: true, onchange: (e) => {
      poe([...e.target.files]);
      e.target.value = "";
    } });
    const pinta = () => {
      g.replaceChildren(...q.F.map((f, i) => el("div", { class: "ft-i" }, el("img", { src: f.u, alt: `Foto ${i + 1}: ${q.c.nome}` }), el("button", { "aria-label": "Tirar esta foto", onclick: () => {
        q.F.splice(i, 1);
        pinta();
      } }, ic(IC.fecha)))), el("button", { class: "ft-m", onclick: () => inp.click() }, ic(IC.foto), q.F.length ? "Mais fotos" : "Escolher fotos"));
      conta();
    };
    const poe = async (fs) => {
      let ruim = 0;
      for (const f of fs.filter((f2) => /^image\//.test(f2.type) || /\.(jpe?g|png|webp|heic)$/i.test(f2.name)).slice(0, 12 - q.F.length)) {
        try {
          const b = await prepara(f), u = URL.createObjectURL(b);
          urls.push(u);
          q.F.push({ b, u });
          pinta();
        } catch {
          ruim++;
        }
      }
      if (ruim) avisa(ruim > 1 ? `${ruim} fotos não abriram neste aparelho. Envie em JPG.` : "Uma foto não abriu neste aparelho. Envie em JPG.");
    };
    const cmp = (k, t) => {
      const id = "ft-" + q.c.id + k;
      return el("div", {}, el("label", { htmlFor: id, textContent: t }), el("input", { id, inputMode: "decimal", placeholder: "Não sei", value: q[k], oninput: (e) => {
        q[k] = e.target.value;
      } }));
    };
    const s = el("section", { class: "ft-c", ondragover: (e) => {
      e.preventDefault();
      s.classList.add("cai");
    }, ondragleave: () => s.classList.remove("cai"), ondrop: (e) => {
      e.preventDefault();
      s.classList.remove("cai");
      poe([...e.dataTransfer.files]);
    } }, el("h2", { textContent: q.c.nome }), g, inp, el("div", { class: "pj-d tres" }, cmp("w", "Largura (m)"), cmp("d", "Profundidade (m)"), cmp("h", "Altura (m)")), el("input", { class: "ft-o", "aria-label": "Algo que a foto não mostra em " + q.c.nome, placeholder: "Algo que a foto não mostra? Ex.: a porta da esquerda vai para o quarto", maxLength: 400, oninput: (e) => {
      q.obs = e.target.value;
    } }), el("p", { class: "ft-s", role: "status" }));
    q.s = s;
    pinta();
    return s;
  };
  L.append(...[...D.values()].map(bloco));
  tela("Fotos de " + im.nome, volta, [el("div", { class: "ft" }, el("p", { class: "ft-d", textContent: "Em cada cômodo, uma foto de cada parede, de canto a canto, e uma do teto. Fotografe também o quadro de luz. Uma medida que você souber já melhora todas as outras." }), nota, L)], [bl]);
  S = await window.claude?.use?.("sample").catch(() => null) || null;
  lim3 = S ? await S.limits().catch(() => null) : null;
  if (!S || !lim3?.images) {
    S = null;
    nota.hidden = false;
    nota.replaceChildren(window.claude ? "O Claude não respondeu neste aparelho, e é ele quem lê as fotos. " : "A leitura das fotos funciona quando o programa está aberto dentro do Claude, com a sua conta. ", el("button", { textContent: "Continuar pelas medidas", onclick: semFoto }));
  }
  conta();
  bl.onclick = async () => {
    const Q = [...D.values()].filter((q) => q.F.length);
    if (!Q.length || lendo) return;
    lendo = new AbortController();
    const meu = lendo;
    raiz.classList.add("lendo");
    const para = el("button", { textContent: "Parar", onclick: () => meu.abort() });
    bl.replaceWith(para);
    const t0 = Date.now();
    let erro = null;
    const um = async (q) => {
      const st = q.s.querySelector(".ft-s"), W = lem(q.w), Dp = lem(q.d), H = lem(q.h);
      const passo = (t, v) => {
        st.className = "ft-s on";
        st.style.setProperty("--v", v);
        st.textContent = t;
      };
      if (q.R && q.Rk === q.F.length + q.w + q.d + q.h + q.obs) {
        passo("Lido", 1);
        return;
      }
      passo("Olhando as fotos", 0.08);
      q.s.scrollIntoView({ block: "nearest", behavior: "smooth" });
      try {
        const med = [W && `largura ${W} m`, Dp && `profundidade ${Dp} m`, (H || peDono) && `altura ${H || im.pe} m`].filter(Boolean).join(", ");
        q.R = await lerComodo({ sample: S, max: lim3.images.maxCount, c: q.c, im, fotos: q.F.map((f) => f.b), medidas: med, obs: q.obs, outros: im.comodos.filter((c) => c !== q.c).map((c) => c.nome), passo, signal: meu.signal });
        q.Rk = q.F.length + q.w + q.d + q.h + q.obs;
        q.m = { W, D: Dp, H: H || (peDono ? im.pe : null) };
        passo("Lido: " + (q.R.vaos?.length || 0) + " portas e janelas, " + (q.R.moveis?.length || 0) + " móveis", 1);
        st.classList.add("ok");
      } catch (e) {
        st.className = "ft-s ruim";
        st.textContent = e.code === "cancelled" ? "Parado" : ERR[e.code] || "Não consegui ler agora. Tente de novo.";
        erro ||= e.code || "x";
        console.warn("leitura", e.code, e.message);
        if (/not_granted|sampling_disabled|rate_limited|session/.test(e.code || "")) meu.abort();
      }
    };
    const fila = [...Q];
    await Promise.all([0, 1].map(async () => {
      while (fila.length && !meu.signal.aborted) await um(fila.shift());
    }));
    lendo = null;
    raiz.classList.remove("lendo");
    para.replaceWith(bl);
    conta();
    const ok = Q.filter((q) => q.R);
    if (erro && (!ok.length || ok.length < Q.length)) {
      bl.disabled = false;
      bl.textContent = "Tentar de novo o que faltou";
      if (erro !== "cancelled") avisa(ERR[erro] || "Alguns cômodos não foram lidos.");
      return;
    }
    const Le = im.comodos.map((c) => {
      const q = D.get(c.id);
      if (q?.R) return ((k) => ({ c: k.c, V: k.V, quadro: k.quadro }))(paraComodo(q.R, { id: c.id, tipo: c.tipo, nome: c.nome, ...q.m }));
      if (c.tipo === "corredor" && !q) return null;
      const m = { W: lem(q?.w), D: lem(q?.d), H: lem(q?.h) };
      return { c: { ...c, W: m.W || c.W, D: m.D || c.D, ...m.H ? { H: m.H } : {}, x: 0, z: 0, tomadas: [], luzes: null, interruptor: null, blocos: [] }, V: [], quadro: null };
    }).filter(Boolean);
    const n = montaLido(Le, { nome: im.nome, modelo: im.tipo, tensao: im.tensao, pe: peDono ? im.pe : null, andar: im.andar });
    avisa(`Pronto em ${Math.round((Date.now() - t0) / 1e3)} segundos. Confira as medidas.`);
    pronto(n);
  };
}

// v2/js/app/projetos.js
var N = "http://www.w3.org/2000/svg";
var sv = (t, p = {}, ...f) => {
  const e = document.createElementNS(N, t);
  for (const k in p) {
    if (p[k] == null) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), p[k]);
    else if (k === "textContent") e.textContent = p[k];
    else e.setAttribute(k, p[k]);
  }
  e.append(...f.filter(Boolean));
  return e;
};
var ic = (d) => {
  const s = sv("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" });
  s.append(sv("path", { d }));
  return s;
};
var IC = { foto: "M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7", regua: "M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2", arq: "M12 4v11m0 0 4-4m-4 4-4-4M5 19h14", mais: "M12 5v14M5 12h14", pontos: "M12 6h.01M12 12h.01M12 18h.01", volta: "M15 5l-7 7 7 7", fecha: "M6 6l12 12M18 6 6 18" };
var m1 = (x) => x.toFixed(1).replace(".", ",");
function mini(C) {
  const x0 = Math.min(...C.map((c) => c.x)), z0 = Math.min(...C.map((c) => c.z)), x1 = Math.max(...C.map((c) => c.x + c.W)), z1 = Math.max(...C.map((c) => c.z + c.D)), f = Math.max(x1 - x0, z1 - z0) * 0.07, s = sv("svg", { class: "pl-mini", viewBox: `${x0 - f} ${z0 - f} ${x1 - x0 + 2 * f} ${z1 - z0 + 2 * f}`, "aria-hidden": "true" });
  const w = Math.max(x1 - x0, z1 - z0) * 0.016;
  for (const c of C) s.append(sv("rect", { x: c.x - w / 2, y: c.z - w / 2, width: c.W + w, height: c.D + w, "stroke-width": w }));
  return s;
}
function abreProjetos({ abre, atual, avisa, salvar, comodo: comodo2, edita = null }) {
  document.getElementById("proj")?.remove();
  const corpo = el("div", { class: "pj-c" }), tit = el("h1", {}), volta = el("button", { class: "pj-i", "aria-label": "Voltar" }, ic(IC.volta)), acao = el("div", { class: "pj-a" }), raiz = el("section", { id: "proj", role: "dialog", "aria-label": "Meus projetos" }, el("header", {}, volta, tit, acao), corpo);
  let limpaT = null;
  const fecha = () => {
    limpaT?.();
    raiz.classList.add("sai");
    removeEventListener("keydown", esc, true);
    setTimeout(() => raiz.remove(), 220);
  };
  const esc = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      volta.click();
    }
  };
  addEventListener("keydown", esc, true);
  const tela = (t, aoVoltar, filhos, acoes = []) => {
    limpaT?.();
    limpaT = null;
    tit.textContent = t;
    volta.onclick = aoVoltar;
    acao.replaceChildren(...acoes);
    corpo.className = "pj-c";
    corpo.replaceChildren(...filhos);
    corpo.scrollTop = 0;
  };
  const vai = async (im, q = null) => {
    fecha();
    await abre(im, q);
  };
  const guarda2 = (im) => {
    if (!guarda(im)) avisa("A memória deste aparelho está cheia. Salve um projeto em arquivo e apague os que não usa.");
  };
  const arquivo = (im) => salvar((im.nome || "imovel").normalize("NFD").replace(/[^\w ]/g, "").trim().replace(/ +/g, "-").toLowerCase() + ".casa3d.json", new Blob([JSON.stringify(leva(im))], { type: "application/json" }));
  const leva = (im) => {
    const d = {};
    for (const c of im.comodos) try {
      const s = JSON.parse(localStorage.getItem("minha-sala-3d-v2-" + im.id + "." + c.id) || "null");
      if (s?.e) d[c.id] = s.e;
    } catch {
    }
    return { casa3d: 1, planta: im, decoracao: d };
  };
  const traz = async (f) => {
    try {
      if (f.size > 8e6) throw 0;
      const o = JSON.parse(await f.text()), im = valida(o.planta || o);
      if (!im) throw 0;
      guarda2(im);
      for (const c of im.comodos) {
        const e = o.decoracao?.[c.id];
        if (e && typeof e === "object" && e.v === 3 && Array.isArray(e.itens) && e.itens.length < 400) try {
          localStorage.setItem("minha-sala-3d-v2-" + im.id + "." + c.id, JSON.stringify({ e: { ...e, proj: im.id + "." + c.id }, salvos: [] }));
        } catch {
        }
      }
      avisa("Projeto aberto: " + im.nome);
      lista2();
    } catch {
      avisa("Esse arquivo não é um projeto deste programa.");
    }
  };
  function cartao(im, meu) {
    const at = atual(), aqui = meu ? !at : at?.id === im.id, C = meu ? MINHA_ : im.comodos, n = C.length, ar = C.reduce((s, c) => s + c.W * c.D, 0);
    const li = el("li", { class: "pj-k" + (aqui ? " aqui" : "") }, el("button", { class: "pj-b", onclick: () => aqui ? fecha() : vai(meu ? null : im) }, mini(C), el("span", {}, el("b", { textContent: im.nome }), el("small", { textContent: `${n} ${n > 1 ? "cômodos" : "cômodo"}, ${m1(ar)} m²` + (aqui ? ". Aberto agora" : "") }))));
    if (!meu) {
      const mn = el("div", { class: "pj-m", hidden: true }), bt = el("button", { class: "pj-i", "aria-label": "Opções de " + im.nome, "aria-expanded": "false", onclick: () => {
        mn.hidden = !mn.hidden;
        bt.setAttribute("aria-expanded", String(!mn.hidden));
      } }, ic(IC.pontos));
      const A = (t, f) => el("button", { textContent: t, onclick: f });
      let certeza = false;
      mn.append(
        A("Mudar as medidas", () => planta(im)),
        A("Renomear", () => {
          const c = el("input", { value: im.nome, "aria-label": "Nome do projeto", maxLength: 60 });
          const ok = () => {
            const v = c.value.trim();
            if (v && v !== im.nome) {
              im.nome = v;
              guarda2(im);
            }
            lista2();
          };
          c.onkeydown = (e) => {
            if (e.key === "Enter") ok();
          };
          mn.replaceChildren(c, A("Pronto", ok));
          c.focus();
        }),
        A("Duplicar", () => {
          const n2 = duplica(im);
          guarda2(n2);
          for (const c of im.comodos) try {
            const s = localStorage.getItem("minha-sala-3d-v2-" + im.id + "." + c.id);
            if (s) localStorage.setItem("minha-sala-3d-v2-" + n2.id + "." + c.id, s.replaceAll('"' + im.id + "." + c.id + '"', '"' + n2.id + "." + c.id + '"'));
          } catch {
          }
          lista2();
        }),
        A("Salvar em arquivo", () => arquivo(im)),
        el("button", { class: "perigo", textContent: "Apagar", onclick: async (e) => {
          if (!certeza) {
            certeza = true;
            e.currentTarget.textContent = "Toque de novo para apagar";
            return;
          }
          apaga(im);
          if (aqui) {
            lista2();
            await abre(null);
          } else lista2();
        } })
      );
      li.append(bt, mn);
    }
    return li;
  }
  function lista2() {
    const arq = el("input", { type: "file", accept: ".json,application/json", hidden: true, onchange: (e) => {
      if (e.target.files[0]) traz(e.target.files[0]);
    } });
    tela("Meus projetos", fecha, [el("ul", { class: "pj-l" }, cartao(MINHA, true), ...lista().map((i) => cartao(i))), el("div", { class: "pj-n" }, el("button", { class: "pri", onclick: () => novo2("fotos") }, ic(IC.foto), el("span", {}, el("b", { textContent: "Novo pelas fotos" }), el("small", { textContent: "Você envia as fotos e a planta sai pronta para conferir" }))), el("button", { onclick: () => novo2("medidas") }, ic(IC.regua), el("span", {}, el("b", { textContent: "Novo por medidas" }), el("small", { textContent: "Desenhe a planta com as suas medidas" }))), el("button", { onclick: () => arq.click() }, ic(IC.arq), el("span", {}, el("b", { textContent: "Abrir arquivo" }), el("small", { textContent: "Um projeto salvo em outro aparelho" }))), arq)]);
  }
  function novo2(modo) {
    let mod = MODELOS[0], L = [...mod.lista], tens = 127, seq = 0;
    const nome = el("input", { id: "pj-nome", placeholder: "Casa da minha mãe", maxLength: 60 }), pe = el("input", { id: "pj-pe", inputMode: "decimal", placeholder: "Não sei" }), andar = el("input", { id: "pj-an", type: "number", min: 0, max: 60, value: 0 }), mods = el("div", { class: "pj-t", role: "group", "aria-label": "Tipo de imóvel" }), coms = el("div", { class: "pj-t" }), tn = el("div", { class: "pj-t", role: "group", "aria-label": "Voltagem" });
    void seq;
    const pinta = () => {
      mods.replaceChildren(...MODELOS.map((m) => el("button", { textContent: m.nome, "aria-pressed": String(m === mod), onclick: () => {
        mod = m;
        L = [...m.lista];
        andar.value = m.andar || 0;
        pinta();
      } })));
      const q = {};
      for (const t of L) q[t] = (q[t] || 0) + 1;
      coms.replaceChildren(...Object.entries(TIPOS).map(([k, t]) => el("span", { class: "pj-q" + (q[k] ? " on" : "") }, el("button", { textContent: t.nome, "aria-label": "Mais um: " + t.nome, onclick: () => {
        if (L.length < 30) L.push(k);
        pinta();
      } }), q[k] ? el("button", { class: "me", "aria-label": "Tirar: " + t.nome, textContent: "−", onclick: () => {
        if (L.length > 1) L.splice(L.lastIndexOf(k), 1);
        pinta();
      } }) : null, q[k] ? el("em", { textContent: q[k] }) : null)));
      tn.replaceChildren(...[127, 220].map((v) => el("button", { textContent: v + " V", "aria-pressed": String(v === tens), onclick: () => {
        tens = v;
        pinta();
      } })));
    };
    pinta();
    const segue = () => {
      const im = cria({ nome: nome.value.trim() || mod.nome, modelo: mod.id, lista: L, pe: lem(pe.value), tensao: tens });
      im.andar = Math.max(0, +andar.value || 0);
      if (modo === "fotos") enviaFotos(im, !!lem(pe.value));
      else planta(im, { nova: true });
    };
    tela(modo === "fotos" ? "Novo pelas fotos" : "Novo por medidas", lista2, [el("div", { class: "pj-f" }, el("label", { htmlFor: "pj-nome", textContent: "Nome do projeto" }), nome, el("p", { class: "rot", textContent: "Que lugar é esse?" }), mods, el("p", { class: "rot", textContent: "Quais cômodos ele tem? Toque para somar" }), coms, el("p", { class: "rot", textContent: "Tomadas de quantos volts?" }), tn, el("div", { class: "pj-d" }, el("div", {}, el("label", { htmlFor: "pj-pe", textContent: "Altura do teto, em metros" }), pe), el("div", {}, el("label", { htmlFor: "pj-an", textContent: "Andar (0 é térreo)" }), andar)))], [el("button", { class: "pri", textContent: "Continuar", onclick: segue })]);
  }
  function enviaFotos(im, peDono) {
    fotos({ im, peDono, tela, avisa, raiz, volta: () => novo2("fotos"), semFoto: () => planta(im, { nova: true }), pronto: (n) => planta(n, { nova: true, lida: true }), fim: (f) => {
      limpaT = f;
    } });
  }
  function planta(im, { nova = false, lida = false } = {}) {
    const P = new Prancheta(JSON.parse(JSON.stringify(im)), { avisa, comodo: edita === im ? comodo2() : null, lida });
    const salva = () => {
      const n = P.fecha();
      guarda2(n);
      return n;
    };
    tela(im.nome, () => {
      if (nova || P.mudou) {
        if (!volta.dataset.sim) {
          volta.dataset.sim = 1;
          avisa(nova ? "Este projeto ainda não foi guardado. Toque de novo para sair sem guardar." : "As mudanças não foram guardadas. Toque de novo para sair.");
          setTimeout(() => delete volta.dataset.sim, 4200);
          return;
        }
        delete volta.dataset.sim;
      }
      edita && !nova ? fecha() : lista2();
    }, [P.raiz], [el("button", { class: "so-g", textContent: "Guardar", onclick: () => {
      salva();
      P.mudou = false;
      nova = false;
      avisa("Guardado em Meus projetos.");
    } }), el("button", { class: "pri", textContent: "Abrir em 3D", onclick: () => {
      const r = P.grave();
      if (r) return avisa(r);
      const n = salva();
      vai(n, P.sel ? n.id + "." + P.sel : null);
    } })]);
    corpo.className = "pj-c cheio";
    P.monta();
    limpaT = () => P.solta();
  }
  document.getElementById("app").append(raiz);
  edita ? planta(edita) : lista2();
  if (!edita) import("./chegadas.js").then((m) => m.chegadas()).then((N2) => {
    if (N2.length && raiz.isConnected && tit.textContent === "Meus projetos") lista2();
  }).catch(() => {
  });
  return { fecha, planta, raiz };
}
var lem = (s) => {
  const v = parseFloat(String(s ?? "").replace(",", ".").replace(/[^\d.]/g, ""));
  if (!Number.isFinite(v) || v <= 0) return null;
  return v > 40 ? v / 100 : v;
};

export {
  sv,
  ic,
  IC,
  abreProjetos,
  lem
};
