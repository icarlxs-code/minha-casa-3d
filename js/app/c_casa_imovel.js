import {
  __export
} from "./c_chunk-DHKZ6NEG.js";

// v2/js/casa/imovel.js
var imovel_exports = {};
__export(imovel_exports, {
  MINHA: () => MINHA,
  MODELOS: () => MODELOS,
  OPOSTA: () => OPOSTA,
  PAREDES: () => PAREDES,
  TIPOS: () => TIPOS,
  apaga: () => apaga,
  area: () => area,
  comodo: () => comodo,
  comp: () => comp,
  completa: () => completa,
  confere: () => confere,
  cria: () => cria,
  duplica: () => duplica,
  gBloco: () => gBloco,
  gParede: () => gParede,
  gPonto: () => gPonto,
  gVao: () => gVao,
  guarda: () => guarda,
  largPorta: () => largPorta,
  lat: () => lat,
  ligaTudo: () => ligaTudo,
  linha: () => linha,
  linhas: () => linhas,
  lista: () => lista,
  livreNa: () => livreNa,
  monta: () => monta,
  novo: () => novo,
  pega: () => pega,
  tipo: () => tipo,
  trecho: () => trecho,
  valida: () => valida,
  vaosDe: () => vaosDe,
  vizinho: () => vizinho
});
var PAREDES = ["fun", "dir", "tras", "esq"];
var OPOSTA = { fun: "tras", tras: "fun", esq: "dir", dir: "esq" };
var lat = (q) => q === "fun" || q === "tras";
var comp = (c, q) => lat(q) ? c.W : c.D;
var cp = (o) => JSON.parse(JSON.stringify(o));
var r2 = (x) => Math.round(x * 1e3) / 1e3;
var lim = (x, a, b) => Math.max(a, Math.min(b, x));
var TIPOS = {
  sala: { nome: "Sala", base: "sala", W: 3.6, D: 4.2 },
  quarto: { nome: "Quarto", base: "quarto", W: 3, D: 3.2 },
  cozinha: { nome: "Cozinha", base: "cozinha", W: 2.4, D: 3, molhado: 1 },
  banheiro: { nome: "Banheiro", base: "banheiro", W: 1.5, D: 2.3, molhado: 1 },
  integrada: { nome: "Sala e cozinha", base: "integrada", W: 4.6, D: 3.4 },
  closet: { nome: "Closet", base: "closet", W: 2, D: 1.8 },
  lavanderia: { nome: "Lavanderia", base: "lavanderia", W: 1.6, D: 2, molhado: 1 },
  corredor: { nome: "Corredor", base: "corredor", W: 3, D: 1 },
  varanda: { nome: "Varanda", base: "varanda", W: 3, D: 1.4, aberto: 1 },
  jantar: { nome: "Sala de jantar", base: "jantar", W: 3, D: 3.2 },
  escritorio: { nome: "Escritório", base: "escritorio", W: 3, D: 3 },
  recepcao: { nome: "Recepção", base: "recepcao", W: 4, D: 3.6 },
  salao: { nome: "Salão", base: "salao", W: 7, D: 6 },
  loja: { nome: "Loja", base: "loja", W: 6, D: 8 },
  deposito: { nome: "Depósito", base: "deposito", W: 2.4, D: 2.4 },
  garagem: { nome: "Garagem", base: "deposito", W: 3, D: 5.2 }
};
var tipo = (c) => TIPOS[c.tipo] || TIPOS.sala;
var MODELOS = [
  { id: "casa", nome: "Casa", lista: ["sala", "cozinha", "quarto", "quarto", "banheiro", "lavanderia"] },
  { id: "apartamento", nome: "Apartamento", lista: ["sala", "cozinha", "quarto", "quarto", "banheiro", "lavanderia", "varanda"], andar: 3 },
  { id: "kitnet", nome: "Kitnet", lista: ["sala", "cozinha", "banheiro"], andar: 2 },
  { id: "restaurante", nome: "Restaurante", lista: ["salao", "cozinha", "banheiro", "banheiro", "deposito"], pe: 3.2 },
  { id: "loja", nome: "Loja", lista: ["loja", "deposito", "banheiro"], pe: 3.2 },
  { id: "shopping", nome: "Shopping", lista: ["loja", "loja", "loja", "corredor"], pe: 3.8 },
  { id: "escritorio", nome: "Escritório", lista: ["recepcao", "escritorio", "escritorio", "cozinha", "banheiro"], pe: 2.8 },
  { id: "vazio", nome: "Começar do zero", lista: ["sala"] }
];
var MED_COM = { cozinha: [4, 3.2], banheiro: [1.6, 1.9] };
var n0 = 0;
var novo = (p) => p + Date.now().toString(36).slice(-5) + (n0++).toString(36);
function monta(lista2, { e = 0.14, comercial = false } = {}) {
  const L = lista2.map((t) => {
    const T = TIPOS[t], m = comercial && MED_COM[t] || [T.W, T.D];
    return { id: novo("c"), tipo: t, nome: T.nome, x: 0, z: 0, W: m[0], D: m[1], blocos: [], tomadas: [], luzes: null, interruptor: null };
  }), conta = {};
  for (const c of L) {
    const n = lista2.filter((t) => t === c.tipo).length;
    conta[c.tipo] = (conta[c.tipo] || 0) + 1;
    if (n > 1) c.nome += " " + conta[c.tipo];
  }
  const intimo = L.filter((c) => /quarto|banheiro|escritorio|deposito/.test(c.tipo) && L.length > 1), corr = L.filter((c) => c.tipo === "corredor"), var_ = L.filter((c) => c.tipo === "varanda"), social = L.filter((c) => !intimo.includes(c) && !corr.includes(c) && !var_.includes(c));
  const fila = (F, z2, emb) => {
    let x = 0;
    const D = Math.max(0, ...F.map((c) => c.D));
    for (const c of F) {
      c.x = r2(x);
      c.D = D;
      c.z = r2(emb ? z2 : z2);
      x += c.W + e;
    }
    return D;
  };
  if (!social.length && intimo.length) social.push(intimo.shift());
  let z = 0;
  if (var_.length) {
    fila(var_, 0);
    z = var_[0].D + e;
  }
  const ds = fila(social, z);
  z += ds + e;
  const larg = (F) => F.reduce((s, c) => s + c.W + e, -e);
  if (!corr.length && intimo.length > 2) corr.push({ id: novo("c"), tipo: "corredor", nome: "Corredor", x: 0, z: 0, W: 3, D: 1, blocos: [], tomadas: [], luzes: null, interruptor: null }), L.push(corr[0]);
  const A = Math.max(larg(social), larg(intimo), 2);
  const estica = (F) => {
    if (!F.length) return;
    const f = A - larg(F);
    if (f > 0.02) {
      const m = F.reduce((a, b) => b.W > a.W ? b : a);
      const so = F.every((c) => /banheiro|deposito/.test(c.tipo));
      if (so) return;
      if (f < 1.6) m.W = r2(m.W + f);
      else F.filter((c, i, A2) => 1).forEach((c) => {
        c.W = r2(c.W + f * c.W / F.reduce((s, q) => s + q.W, 0));
      });
    }
  };
  estica(social);
  estica(intimo);
  fila(social, var_.length ? var_[0].D + e : 0);
  if (var_.length) {
    var_[0].W = social[0].W;
  }
  if (corr.length) {
    corr[0].x = 0;
    corr[0].z = r2(z);
    corr[0].W = r2(A);
    if (corr[0].D > 1.6 && !comercial) corr[0].D = 1;
    if (comercial) corr[0].D = lista2.filter((t) => t === "loja").length > 1 ? 3.6 : 1.4;
    z += corr[0].D + e;
  }
  fila(intimo, z);
  return L;
}
var linha = (c, q) => q === "fun" ? { v: c.z, a: c.x, b: c.x + c.W } : q === "tras" ? { v: c.z + c.D, a: c.x, b: c.x + c.W } : q === "esq" ? { v: c.x, a: c.z, b: c.z + c.D } : { v: c.x + c.W, a: c.z, b: c.z + c.D };
function linhas(c, q) {
  const l = linha(c, q), L = [{ ...l, rec: 0 }];
  for (const b of c.blocos || []) {
    if (b.canto || b.h) continue;
    const k = { fun: [b.z1, c.D - 0.02 > b.z1], tras: [c.D - b.z0, b.z0 > 0.02], esq: [b.x1, c.W - 0.02 > b.x1], dir: [c.W - b.x0, b.x0 > 0.02] }[q];
    if (!k[1]) continue;
    const s = q === "fun" || q === "esq" ? 1 : -1, [a, z] = lat(q) ? [b.x0, b.x1] : [b.z0, b.z1];
    L.push({ v: l.v + s * k[0], a: l.a + a, b: l.a + z, rec: r2(k[0]) });
  }
  return L;
}
var FOLGA = 0.42;
function vizinho(im, c, q, a, b, rec = 0) {
  const l = linha(c, q), s = q === "fun" || q === "esq" ? -1 : 1, A = l.a + a, B = l.a + b;
  l.v -= s * rec;
  let m = null;
  for (const o of im.comodos) {
    if (o === c || o.id === c.id) continue;
    for (const k of linhas(o, OPOSTA[q])) {
      const d = (k.v - l.v) * s;
      if (d < -0.02 || d > FOLGA) continue;
      const j = Math.min(B, k.b) - Math.max(A, k.a);
      if (j < (B - A) * 0.6) continue;
      if (!m || j > m.j + 0.01 || j > m.j - 0.01 && k.rec > m.rec) m = { o, j, d, rec: k.rec };
    }
  }
  return m;
}
var comodo = (im, id) => im.comodos.find((c) => c.id === id);
function vaosDe(im, c) {
  const R = [];
  for (const f of im.vaos) {
    const d = comodo(im, f.comodo);
    if (!d) continue;
    if (d.id === c.id) {
      const v2 = vizinho(im, d, f.parede, f.a, f.b, f.rec);
      R.push({ ...f, para: v2 ? v2.o.id : null, esp: v2 ? Math.max(0.05, v2.d) : im.e || 0.14 });
      continue;
    }
    const v = vizinho(im, d, f.parede, f.a, f.b, f.rec);
    if (!v || v.o.id !== c.id) continue;
    const L0 = linha(d, f.parede).a, q = OPOSTA[f.parede], l = linha(c, q), a = r2(L0 + f.a - l.a), b = r2(L0 + f.b - l.a), mx = comp(c, q);
    R.push({ ...f, parede: q, a: lim(a, 0, mx), b: lim(b, 0, mx), abre: f.abre === "dentro" ? "fora" : "dentro", rec: v.rec || 0, para: d.id, esp: Math.max(0.05, v.d), espelho: true });
  }
  return R;
}
var largPorta = (t) => ({ banheiro: 0.7, closet: 0.7, lavanderia: 0.7, deposito: 0.7, salao: 1.6, loja: 1.6 })[t] || 0.8;
var livreNa = (im, c, q, larg, { meio = null, de = 0, ate = 9e9 } = {}) => {
  const L = comp(c, q), O = vaosDe(im, c).filter((f) => f.parede === q && !f.rec).map((f) => [f.a - 0.1, f.b + 0.1]);
  for (const b of c.blocos || []) {
    const t = trecho(c, b, q);
    if (t) O.push(t);
  }
  O.sort((a, b) => a[0] - b[0]);
  const S = [];
  let u = Math.max(0.06, de);
  const fim = Math.min(L - 0.06, ate);
  for (const [a, b] of [...O, [fim, fim]]) {
    if (Math.min(a, fim) - u >= larg) S.push([u, Math.min(a, fim)]);
    u = Math.max(u, b);
  }
  if (!S.length) return null;
  if (meio == null) return S;
  let m = null;
  for (const [a, b] of S) {
    const k = lim(meio, a + larg / 2, b - larg / 2), d = Math.abs(k - meio);
    if (!m || d < m.d) m = { d, u: k };
  }
  return m.u;
};
function trecho(c, b, q) {
  if (b.canto) {
    const { a, b: k, canto: t } = b;
    return { fun: t === "fe" ? [0, a] : t === "fd" ? [c.W - a, c.W] : null, tras: t === "te" ? [0, a] : t === "td" ? [c.W - a, c.W] : null, esq: t === "fe" ? [0, k] : t === "te" ? [c.D - k, c.D] : null, dir: t === "fd" ? [0, k] : t === "td" ? [c.D - k, c.D] : null }[q];
  }
  const en = { fun: b.z0 < 0.02, tras: b.z1 > c.D - 0.02, esq: b.x0 < 0.02, dir: b.x1 > c.W - 0.02 }[q];
  return en ? lat(q) ? [b.x0, b.x1] : [b.z0, b.z1] : null;
}
var RANK = { sala: 0, integrada: 0, recepcao: 0, salao: 0, loja: 0, corredor: 1, jantar: 2, cozinha: 3, varanda: 4, lavanderia: 5, escritorio: 6, quarto: 6, banheiro: 7, closet: 7, deposito: 8, garagem: 8 };
function completa(im0, { portas = true, janelas = true, eletrica = true } = {}) {
  const im = cp(im0);
  im.vaos ||= [];
  im.e ||= 0.14;
  im.pe ||= 2.6;
  im.tensao ||= 127;
  if (portas) {
    const viz = [];
    for (const c of im.comodos) for (const q of ["tras", "dir"]) {
      const l = linha(c, q);
      for (const o of im.comodos) {
        if (o === c) continue;
        const k = linha(o, OPOSTA[q]), d = k.v - l.v, a = Math.max(l.a, k.a), b = Math.min(l.b, k.b);
        if (d > -0.02 && d < FOLGA && b - a > 0.72) viz.push({ c, o, q, a: a - l.a, b: b - l.a });
      }
    }
    const jun = new Map(im.comodos.map((c) => [c.id, c.id])), raiz = (x) => {
      while (jun.get(x) !== x) x = jun.get(x);
      return x;
    };
    for (const c of im.comodos) for (const f of vaosDe(im, c)) if (f.para && f.tipo !== "janela" && f.y1 > 1.7) jun.set(raiz(c.id), raiz(f.para));
    const sh = im.comodos.filter((c) => c.tipo === "loja").length > 1, rk = (t) => sh && t === "corredor" ? -1 : RANK[t] ?? 5;
    const peso = (v) => {
      const [a, b] = [rk(v.c.tipo), rk(v.o.tipo)].sort((x, y) => x - y);
      return a * 3 + b + (a >= 5 ? 20 : 0);
    };
    viz.sort((a, b) => peso(a) - peso(b));
    for (const v of viz) {
      if (raiz(v.c.id) === raiz(v.o.id)) continue;
      const tp = rk(v.c.tipo) > rk(v.o.tipo) ? v.c.tipo : v.o.tipo, vit = sh && tp === "loja" && /corredor/.test(v.c.tipo + v.o.tipo), larg = Math.min(vit ? 2.4 : largPorta(tp) > 1 ? 0.9 : largPorta(tp), v.b - v.a - 0.12);
      const S = livreNa(im, v.c, v.q, larg, { de: v.a + 0.05, ate: v.b - 0.05 });
      if (!S) continue;
      const integra = /sala|jantar/.test(v.c.tipo + v.o.tipo) && /cozinha|jantar/.test(tp), vr = tp === "varanda", w = vr ? Math.min(1.6, S[0][1] - S[0][0]) : larg, a = vr || vit ? (S[0][0] + S[0][1] - w) / 2 : S[0][0] + 0.04;
      const dono = tp === v.c.tipo ? 1 : 0;
      im.vaos.push({ id: novo("p"), comodo: v.c.id, parede: v.q, a: r2(a), b: r2(a + w), y0: 0, y1: vit ? 2.5 : 2.1, tipo: vr || vit ? "correr" : integra ? "vao" : "porta", abre: dono ? "dentro" : "fora", lado: "a" });
      jun.set(raiz(v.c.id), raiz(v.o.id));
    }
    if (!im.vaos.some((f) => f.entrada)) {
      const C = [...im.comodos].sort((a, b) => rk(a.tipo) - rk(b.tipo));
      let ok = false;
      for (const c of C) {
        if (ok) break;
        const w = sh && c.tipo === "corredor" ? 2.4 : Math.max(largPorta(c.tipo), 0.8);
        for (const q of /salao|loja/.test(c.tipo) ? ["fun", "esq", "dir", "tras"] : ["esq", "fun", "dir", "tras"]) {
          const S = livreNa(im, c, q, w + 0.1);
          if (!S) continue;
          const [s0, s1] = S[0], a = w > 1.2 ? (s0 + s1 - w) / 2 : s0 + 0.04;
          if (vizinho(im, c, q, a, a + w)) continue;
          im.vaos.push({ id: novo("p"), comodo: c.id, parede: q, a: r2(a), b: r2(a + w), y0: 0, y1: w > 1.2 ? 2.3 : 2.1, tipo: w > 1.2 ? "correr" : "porta", abre: "dentro", lado: "a", entrada: true });
          ok = true;
          break;
        }
      }
    }
  }
  if (janelas) for (const c of im.comodos) {
    if (/corredor|deposito|garagem|closet/.test(c.tipo) || vaosDe(im, c).some((f) => /janela|basculante|fixa/.test(f.tipo) || f.tipo === "correr" && f.para && comodo(im, f.para)?.tipo === "varanda")) continue;
    const B = c.tipo === "banheiro", K = /cozinha|lavanderia/.test(c.tipo), V = /loja|salao/.test(c.tipo), lg = B ? 0.6 : K ? 1 : V ? 2.4 : 1.5;
    let m = null;
    for (const q of PAREDES) {
      const L = comp(c, q), w = Math.min(lg, L - 0.5);
      if (w < 0.4) continue;
      for (const [a, b] of livreNa(im, c, q, w) || []) {
        const u = lim(L / 2, a + w / 2, b - w / 2);
        if (vizinho(im, c, q, u - w / 2, u + w / 2)) continue;
        const v = b - a - Math.abs(u - L / 2) * 0.8;
        if (!m || v > m.v) m = { v, q, u, w };
      }
    }
    if (m && c.tipo !== "varanda") {
      const y0 = B ? 1.6 : K ? 1.1 : V ? 0.4 : 1, y1 = B ? 2.1 : V ? 2.4 : 2.1;
      im.vaos.push({ id: novo("j"), comodo: c.id, parede: m.q, a: r2(m.u - m.w / 2), b: r2(m.u + m.w / 2), y0, y1, tipo: B ? "basculante" : V ? "fixa" : "janela" });
    }
  }
  if (eletrica) ligaTudo(im);
  return im;
}
function ligaTudo(im) {
  for (const c of im.comodos) {
    const V = vaosDe(im, c), b = tipo(c).base, porta = V.find((f) => f.entrada) || V.find((f) => f.y1 > 1.7 && (f.y0 || 0) < 0.1);
    c.tomadas ||= [];
    if (!c.interruptor && porta) {
      const L = comp(c, porta.parede), nat = porta.lado !== "b";
      let u = nat ? porta.b + 0.16 : porta.a - 0.16;
      if (u > L - 0.06 || u < 0.06 || V.some((f) => f !== porta && f.parede === porta.parede && u > f.a - 0.06 && u < f.b + 0.06)) u = nat ? porta.a - 0.16 : porta.b + 0.16;
      let q = porta.parede;
      if (u < 0.05 || u > L - 0.05) {
        const perto = porta.a < L - porta.b;
        q = { fun: perto ? "esq" : "dir", tras: perto ? "esq" : "dir", esq: perto ? "fun" : "tras", dir: perto ? "fun" : "tras" }[porta.parede];
        const Q = comp(c, q);
        u = /fun|esq/.test(porta.parede) ? 0.22 : Q - 0.22;
      }
      c.interruptor = { parede: q, u: r2(u), y: 1.15 };
    }
    if (!c.tomadas.length) {
      const add = (q, meio, y, bo = 2, nm = "") => {
        const u = livreNa(im, c, q, 0.1, { meio });
        if (u != null && !V.some((f) => f.parede === q && u > f.a - 0.08 && u < f.b + 0.08 && y > (f.y0 || 0) - 0.1 && y < f.y1 + 0.1)) c.tomadas.push({ id: "t" + c.tomadas.length, parede: q, u: r2(u), y, bocas: bo, nome: nm });
      };
      if (b === "banheiro") {
        const q = PAREDES.find((q2) => !V.some((f) => f.parede === q2)) || "esq";
        add(q, comp(c, q) * 0.55, 1.15, 2, "tomada perto da pia");
        add(q, comp(c, q) * 0.2, 2.15, 1, "ponto do chuveiro");
      } else if (b === "varanda" || b === "corredor") add(comp(c, "fun") >= comp(c, "esq") ? "fun" : "esq", comp(c, comp(c, "fun") >= comp(c, "esq") ? "fun" : "esq") / 2, 0.3);
      else {
        const per = 2 * (c.W + c.D), n = Math.max(4, Math.ceil(per / (b === "cozinha" ? 3.5 : 5)));
        for (let i = 0; i < n; i++) {
          const s = (i + 0.5) / n * per;
          let k = s, q = "fun";
          for (const w of PAREDES) {
            const l = comp(c, w);
            if (k <= l) {
              q = w;
              break;
            }
            k -= l;
          }
          add(q, k, b === "cozinha" && i % 2 ? 1.1 : 0.3, 2);
        }
        if (/quarto|sala|escritorio|integrada/.test(b)) {
          const q = PAREDES.find((q2) => !V.some((f) => f.parede === q2 && f.y1 > 2.1)) || "dir";
          add(q, comp(c, q) / 2, 2.2, 1, "tomada do ar-condicionado");
        }
      }
    }
  }
  if (!im.quadro || !comodo(im, im.quadro.comodo)) {
    const f = im.vaos.find((f2) => f2.entrada), c = f ? comodo(im, f.comodo) : im.comodos[0];
    let q = f ? f.parede : "esq", u = null;
    const T = [q, ...PAREDES.filter((p) => p !== q && p !== OPOSTA[q]), OPOSTA[q]];
    for (const w of T) {
      u = livreNa(im, c, w, 0.46, { meio: f && w === f.parede ? f.b + 0.6 : 0.5 });
      if (u != null) {
        q = w;
        break;
      }
    }
    im.quadro = { comodo: c.id, parede: q, u: r2(u ?? 0.5), y: 1.6 };
  }
  if (!im.circuitos?.length || im.circAuto !== false) {
    const N = im.comodos, P = {}, L = [{ nome: "Geral", In: 50, o: "o imóvel inteiro", papel: "geral" }], por = (nome, In, o, f) => {
      const i = L.length;
      L.push({ nome, In, o, papel: f });
      return i;
    };
    const ban = N.filter((c) => c.tipo === "banheiro"), coz = N.filter((c) => c.tipo === "cozinha"), sec = N.filter((c) => !["banheiro", "cozinha"].includes(c.tipo));
    P.luz = por("Iluminação", 10, "as lâmpadas", "luz");
    if (ban.length) P.chuveiro = por("Chuveiro", im.tensao > 200 ? 32 : 50, "o chuveiro", "chuveiro");
    P.ar = por("Ar-condicionado", 16, "os aparelhos de ar", "ar");
    P.vale = {};
    if (coz.length) {
      P.bancada = por("Bancada da cozinha", 20, "as tomadas da bancada", "bancada");
      P.forte = por("Geladeira e forno", 20, "geladeira, forno e fogão", "forte");
      for (const c of coz) P.vale[c.id] = P.forte;
    }
    if (ban.length) {
      const i = por("Tomadas do banheiro", 20, "as tomadas do banheiro", "tomada");
      for (const c of ban) P.vale[c.id] = i;
    }
    const max = 12 - L.length, g = [];
    for (const c of sec) {
      if (g.length < max) g.push([c]);
      else g.sort((a, b) => a.length - b.length)[0].push(c);
    }
    for (const G of g) {
      const i = por("Tomadas: " + G.map((c) => c.nome).join(" e "), G.some((c) => c.tipo === "lavanderia") ? 20 : 16, "as tomadas de " + G.map((c) => c.nome.toLowerCase()).join(" e "), "tomada");
      for (const c of G) P.vale[c.id] = i;
    }
    P.chuveiro ??= 1;
    P.bancada ??= P.vale[sec[0]?.id] ?? 1;
    P.forte ??= P.bancada;
    im.circuitos = L;
    im.papel = P;
  }
  return im;
}
function confere(im) {
  const A = [], m = (x) => x.toFixed(2).replace(".", ",") + " m";
  for (const c of im.comodos) {
    if (c.W < 0.7 || c.D < 0.7) A.push({ c: c.id, txt: `${c.nome}: ${m(Math.min(c.W, c.D))} de largura não dá para passar.` });
    for (const o of im.comodos) {
      if (o.id <= c.id) continue;
      const R = (k) => k.zonas?.length ? k.zonas.map((q) => [k.x + q.x0, k.x + q.x1, k.z + q.z0, k.z + q.z1]) : [[k.x, k.x + k.W, k.z, k.z + k.D]];
      if (R(c).some((p) => R(o).some((q) => Math.min(p[1], q[1]) - Math.max(p[0], q[0]) > 0.03 && Math.min(p[3], q[3]) - Math.max(p[2], q[2]) > 0.03))) A.push({ c: c.id, txt: `${c.nome} e ${o.nome} estão um em cima do outro.`, grave: 1 });
    }
    const V = vaosDe(im, c);
    if (!V.some((f) => f.y1 > 1.7 && (f.y0 || 0) < 0.1)) A.push({ c: c.id, txt: `${c.nome} ainda não tem porta.` });
    for (const f of V) if (!f.espelho) {
      const L = comp(c, f.parede);
      if (f.b > L + 1e-3 || f.a < -1e-3) A.push({ c: c.id, txt: `${c.nome}: um vão passa da ponta da parede.`, grave: 1 });
      if (f.y1 > (c.H || im.pe) - 0.01) A.push({ c: c.id, txt: `${c.nome}: um vão é mais alto que o teto.`, grave: 1 });
    }
  }
  if (!im.vaos.some((f) => f.entrada)) A.push({ txt: "Falta marcar a porta de entrada." });
  return A;
}
var area = (c) => c.W * c.D - (c.blocos || []).reduce((s, b) => s + (b.canto ? b.a * b.b / 2 : b.h ? 0 : (b.x1 - b.x0) * (b.z1 - b.z0)), 0);
function cria({ nome, modelo = "casa", lista: lista2 = null, pe = null, tensao = 127 }) {
  const M = MODELOS.find((m) => m.id === modelo) || MODELOS[0], com = /restaurante|loja|shopping|escritorio/.test(M.id);
  return completa({ v: 1, id: novo("m"), nome: nome || M.nome, tipo: M.id, tensao, pe: pe || M.pe || 2.6, e: 0.14, andar: M.andar || 0, comodos: monta(lista2 || M.lista, { comercial: com }), vaos: [], quadro: null, circuitos: null });
}
var VIRA = { fun: "dir", dir: "tras", tras: "esq", esq: "fun" };
var CANTO = { fe: "fd", fd: "td", td: "te", te: "fe" };
var gParede = (q, n) => {
  while (n-- > 0) q = VIRA[q];
  return q;
};
function gVao(q, a, b, W, D, n) {
  for (; n > 0; n--) {
    if (!lat(q)) [a, b] = [D - b, D - a];
    q = VIRA[q];
    [W, D] = [D, W];
  }
  return { parede: q, a, b };
}
function gPonto(x, z, W, D, n) {
  for (; n > 0; n--) {
    [x, z] = [D - z, x];
    [W, D] = [D, W];
  }
  return [x, z];
}
function gBloco(b, W, D, n) {
  b = { ...b };
  for (; n > 0; n--) {
    if (b.canto) b = { ...b, canto: CANTO[b.canto], a: b.b, b: b.a };
    else b = { ...b, x0: D - b.z1, x1: D - b.z0, z0: b.x0, z1: b.x1 };
    [W, D] = [D, W];
  }
  return b;
}
var CH = "imoveis-3d-v1";
var MINHA = { id: "minha", nome: "Minha casa", tipo: "casa", fixa: true };
var RAM = null;
var lista = () => {
  try {
    return (RAM ? structuredClone(RAM) : JSON.parse(localStorage.getItem(CH) || "[]")).filter((i) => i && i.id && Array.isArray(i.comodos));
  } catch {
    return [];
  }
};
var guarda = (im) => {
  const L = lista().filter((i) => i.id !== im.id);
  im.quando = Date.now();
  L.unshift(im);
  try {
    localStorage.setItem(CH, JSON.stringify(L));
    RAM = null;
    return true;
  } catch {
    RAM = L;
    return false;
  }
};
var apaga = (im) => {
  if (RAM) RAM = RAM.filter((i) => i.id !== im.id);
  try {
    localStorage.setItem(CH, JSON.stringify(lista().filter((i) => i.id !== im.id)));
    for (const c of im.comodos) localStorage.removeItem("minha-sala-3d-v2-" + im.id + "." + c.id);
    localStorage.removeItem("minha-casa-3d-" + im.id);
  } catch {
  }
};
var pega = (id) => lista().find((i) => i.id === id) || null;
function duplica(im) {
  const n = cp(im);
  n.id = novo("m");
  n.nome = im.nome + " (cópia)";
  return n;
}
var limpaHoje = (h) => {
  const K = (s) => /^[\w@.-]{1,40}$/.test(s) ? s : null, C = (c) => /^#[0-9a-f]{6}$/i.test(c || "") ? c : null, M = (o) => K(o?.o) ? { o: o.o, c: C(o.c) } : null, F = (x) => Number.isFinite(+x) ? lim(+x, 0, 60) : null, P = {};
  for (const q of PAREDES) if (M(h.paredes?.[q])) P[q] = M(h.paredes[q]);
  return { piso: M(h.piso), paredes: P, moveis: (Array.isArray(h.moveis) ? h.moveis : []).slice(0, 40).map((m) => M(m) && { ...M(m), nome: String(m.nome || "").slice(0, 60), ...PAREDES.includes(m.parede) ? { parede: m.parede, u: F(m.u) ?? 0 } : { x: F(m.x) ?? 1, z: F(m.z) ?? 1 }, ...F(m.y) != null ? { y: F(m.y) } : {} }).filter(Boolean) };
};
var limpaZona = (z) => ({ x0: lim(+z.x0 || 0, 0, 60), x1: lim(+z.x1 || 0, 0, 60), z0: lim(+z.z0 || 0, 0, 60), z1: lim(+z.z1 || 0, 0, 60), ...TIPOS[z.tipo] ? { tipo: z.tipo } : {}, ...z.nome ? { nome: String(z.nome).slice(0, 40) } : {}, .../^(livre|meia|ilha|bar)$/.test(z.op) ? { op: z.op } : {}, ...PAREDES.includes(z.pia?.parede) ? { pia: { parede: z.pia.parede, u: lim(+z.pia.u || 0, 0, 60) } } : {} });
function valida(o) {
  if (!o || typeof o !== "object" || !Array.isArray(o.comodos) || !o.comodos.length || o.comodos.length > 60) return null;
  const N = (x, d, a, b) => lim(Number.isFinite(+x) ? +x : d, a, b), T = (s, k = 60) => String(s ?? "").slice(0, k), I = (s) => /^[\w-]{1,24}$/.test(s) ? s : null, Q = (q) => PAREDES.includes(q) ? q : "fun";
  const im = { v: 1, id: novo("m"), nome: T(o.nome) || "Imóvel", tipo: T(o.tipo, 20), tensao: +o.tensao === 220 ? 220 : 127, pe: N(o.pe, 2.6, 2, 9), e: N(o.e, 0.14, 0.05, 0.4), andar: Math.round(N(o.andar, 0, 0, 60)), comodos: [], vaos: [], quadro: null, circuitos: null, ...o.reforma ? { reforma: { de: null, nome: T(o.reforma.nome), id: T(o.reforma.id, 20), acab: T(o.reforma.acab, 20) } } : {} };
  const ids = /* @__PURE__ */ new Set();
  for (const c of o.comodos) {
    const id = I(c.id);
    if (!id || ids.has(id)) continue;
    ids.add(id);
    im.comodos.push({ id, tipo: TIPOS[c.tipo] ? c.tipo : "sala", nome: T(c.nome, 40) || "Cômodo", x: N(c.x, 0, -200, 200), z: N(c.z, 0, -200, 200), W: N(c.W, 3, 0.6, 60), D: N(c.D, 3, 0.6, 60), ...c.H ? { H: N(c.H, 2.6, 2, 9) } : {}, .../^[a-z]{1,12}$/.test(c.feito || "") ? { feito: c.feito } : {}, ...c.hoje ? { hoje: limpaHoje(c.hoje) } : {}, .../^\w{1,30}$/.test(c.estilo || "") ? { estilo: c.estilo } : {}, ...c.zonas?.length ? { zonas: c.zonas.slice(0, 6).map(limpaZona), juntas: (c.juntas || []).slice(0, 6).map(limpaZona) } : {}, blocos: (Array.isArray(c.blocos) ? c.blocos : []).slice(0, 12).map((b) => b.canto ? { canto: CANTO[b.canto] ? b.canto : "fe", a: N(b.a, 0.5, 0.05, 20), b: N(b.b, 0.5, 0.05, 20) } : { x0: N(b.x0, 0, 0, 60), x1: N(b.x1, 0.3, 0, 60), z0: N(b.z0, 0, 0, 60), z1: N(b.z1, 0.3, 0, 60), ...b.h ? { h: N(b.h, 1, 0.1, 9) } : {}, nome: T(b.nome, 30) }), tomadas: (Array.isArray(c.tomadas) ? c.tomadas : []).slice(0, 60).map((t, i) => ({ id: "t" + i, parede: Q(t.parede), u: N(t.u, 0.3, 0, 60), y: N(t.y, 0.3, 0.05, 8), bocas: Math.round(N(t.bocas, 2, 1, 4)), nome: T(t.nome, 60) })), luzes: Array.isArray(c.luzes) ? c.luzes.slice(0, 40).map((l) => ({ x: N(l.x, 1, 0, 60), z: N(l.z, 1, 0, 60) })) : null, interruptor: c.interruptor ? { parede: Q(c.interruptor.parede), u: N(c.interruptor.u, 0.3, 0, 60), y: N(c.interruptor.y, 1.15, 0.2, 3) } : null, ...c.agua && typeof c.agua === "object" ? { agua: Object.fromEntries(["pia", "chuveiro", "vaso", "tanque", "parede", "u"].filter((k) => c.agua[k] != null).map((k) => [k, k === "parede" ? Q(c.agua[k]) : k === "u" ? N(c.agua[k], 1, 0, 60) : { parede: Q(c.agua[k].parede), u: N(c.agua[k].u, 1, 0, 60) }])) } : {} });
  }
  if (!im.comodos.length) return null;
  for (const f of Array.isArray(o.vaos) ? o.vaos.slice(0, 300) : []) {
    if (!ids.has(f.comodo)) continue;
    const a = N(f.a, 0, 0, 60);
    im.vaos.push({ id: I(f.id) || novo("p"), comodo: f.comodo, parede: Q(f.parede), a, b: Math.max(a + 0.2, N(f.b, 1, 0, 60)), y0: N(f.y0, 0, 0, 8), y1: N(f.y1, 2.1, 0.3, 9), tipo: ["porta", "vao", "correr", "janela", "basculante", "fixa"].includes(f.tipo) ? f.tipo : "porta", abre: f.abre === "fora" ? "fora" : "dentro", lado: f.lado === "b" ? "b" : "a", ...+f.rec > 0 ? { rec: N(f.rec, 0, 0, 60) } : {}, ...f.entrada ? { entrada: true } : {} });
  }
  if (o.quadro && ids.has(o.quadro.comodo)) im.quadro = { comodo: o.quadro.comodo, parede: Q(o.quadro.parede), u: N(o.quadro.u, 0.5, 0, 60), y: N(o.quadro.y, 1.6, 0.5, 3) };
  if (Array.isArray(o.circuitos) && o.circuitos.length > 1 && o.papel && typeof o.papel === "object") {
    im.circuitos = o.circuitos.slice(0, 12).map((c) => ({ nome: T(c.nome, 40), In: Math.round(N(c.In, 16, 2, 200)), o: T(c.o, 90), papel: T(c.papel, 12) }));
    const k = (x) => Math.round(N(x, 1, 0, im.circuitos.length - 1));
    im.papel = { luz: k(o.papel.luz), chuveiro: k(o.papel.chuveiro), ar: k(o.papel.ar), bancada: k(o.papel.bancada), forte: k(o.papel.forte), vale: Object.fromEntries(Object.entries(o.papel.vale || {}).filter(([q]) => ids.has(q)).map(([q, v]) => [q, k(v)])) };
    im.circAuto = o.circAuto === false ? false : void 0;
  }
  return ligaTudo(im);
}

export {
  PAREDES,
  OPOSTA,
  lat,
  comp,
  TIPOS,
  tipo,
  MODELOS,
  novo,
  monta,
  linha,
  linhas,
  vizinho,
  comodo,
  vaosDe,
  largPorta,
  livreNa,
  trecho,
  completa,
  ligaTudo,
  confere,
  area,
  cria,
  gParede,
  gVao,
  gPonto,
  gBloco,
  MINHA,
  lista,
  guarda,
  apaga,
  pega,
  duplica,
  valida,
  imovel_exports
};
