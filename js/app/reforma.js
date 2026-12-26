import {
  IC,
  ic,
  sv
} from "./c_app_prancheta.js";
import {
  ACABAMENTOS
} from "./c_banco_receitas.js";
import {
  el
} from "./c_app_ui.js";
import {
  OPOSTA,
  PAREDES,
  TIPOS,
  area,
  comodo,
  comp,
  guarda,
  imovel_exports,
  lat,
  ligaTudo,
  linha,
  livreNa,
  novo,
  pega,
  vaosDe,
  vizinho
} from "./c_casa_imovel.js";
import {
  MINHA_
} from "./c_casa_planta.js";
import "./c_app_estado.js";
import "./c_regras_energia.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import {
  __export
} from "./c_chunk-DHKZ6NEG.js";

// v2/js/casa/reformas.js
var reformas_exports = {};
__export(reformas_exports, {
  ACABAMENTOS: () => ACABAMENTOS,
  REFORMAS: () => REFORMAS,
  aplica: () => aplica,
  aplicaMao: () => aplicaMao,
  divide: () => divide,
  divisa: () => divisa,
  divisas: () => divisas,
  empurra: () => empurra,
  fios: () => fios,
  junta: () => junta,
  marcas: () => marcas,
  materiais: () => materiais,
  minhaCasa: () => minhaCasa,
  muda: () => muda,
  opcoes: () => opcoes,
  par: () => par,
  possiveis: () => possiveis,
  quantia: () => quantia,
  riscos: () => riscos
});
var cp = (o) => JSON.parse(JSON.stringify(o));
var r3 = (x) => Math.round(x * 1e3) / 1e3;
var lim = (x, a, b) => Math.max(a, Math.min(b, x));
function minhaCasa() {
  const Q = { x0: "esq" }, H = { sala: 2.509, cozinha: 2.5, banheiro: 2.5, quarto: 2.55, lavanderia: 2.75 };
  void Q;
  const comodos = MINHA_.map((c) => ({ id: c.id, tipo: c.id, nome: c.nome, x: c.x, z: c.z, W: c.W, D: c.D, H: H[c.id], blocos: [], tomadas: [], luzes: [{ x: c.luz[0], z: c.luz[1] }], interruptor: null }));
  const C = Object.fromEntries(comodos.map((c) => [c.id, c]));
  C.cozinha.agua = { pia: { parede: "esq", u: 1.53 } };
  C.lavanderia.agua = { tanque: { parede: "tras", u: 0.3 } };
  C.banheiro.agua = { chuveiro: { parede: "fun", u: 1.3 } };
  C.sala.interruptor = { parede: "tras", u: 1.114, y: 1.289 };
  const v = (id, comodo2, parede, a, b, y1, tipo, o = {}) => ({ id, comodo: comodo2, parede, a, b, y0: 0, y1, tipo, abre: "dentro", lado: "a", ...o });
  return {
    v: 1,
    id: "minha",
    nome: "Minha casa",
    tipo: "casa",
    tensao: 127,
    pe: 2.55,
    e: 0.14,
    andar: 1,
    comodos,
    quadro: { comodo: "sala", parede: "esq", u: 2.669, y: 1.81 },
    circuitos: null,
    vaos: [
      v("pq", "quarto", "tras", 0.05, 0.791, 2.137, "porta"),
      v("pb", "banheiro", "dir", 0.836, 1.43, 2.15, "porta", { lado: "b" }),
      v("pc", "cozinha", "dir", 0.155, 0.955, 2.134, "vao"),
      v("pe", "sala", "tras", 0.085, 0.915, 2.17, "porta", { abre: "fora", entrada: true }),
      v("pl", "lavanderia", "dir", 0.028, 0.728, 2.1, "porta", { abre: "fora" }),
      v("js", "sala", "tras", 1.29, 2.51, 2.08, "janela", { y0: 1.13 }),
      v("jc", "cozinha", "tras", 0.42, 1.02, 2.1, "basculante", { y0: 1.5 }),
      v("jb", "banheiro", "fun", 0.88, 1.44, 2.1, "basculante", { y0: 1.55 }),
      v("jl", "lavanderia", "tras", 0.638, 1.198, 2.1, "basculante", { y0: 1.55 })
    ]
  };
}
function divisa(im, A, B) {
  let m2 = null;
  for (const q of PAREDES) {
    const l = linha(A, q), k = linha(B, OPOSTA[q]), s = q === "fun" || q === "esq" ? -1 : 1, d = (k.v - l.v) * s;
    if (d < -0.02 || d > 0.42) continue;
    const a = Math.max(l.a, k.a), b = Math.min(l.b, k.b);
    if (b - a < 0.7) continue;
    if (!m2 || b - a > m2.L) m2 = { q, a: r3(a - l.a), b: r3(b - l.a), L: r3(b - a), d: r3(Math.max(0.05, d)) };
  }
  return m2;
}
var achaT = (im, ...t) => im.comodos.filter((c) => t.includes(c.tipo));
function par(im, ta, tb) {
  let m2 = null;
  for (const A of achaT(im, ...ta)) for (const B of achaT(im, ...tb)) {
    if (A === B) continue;
    const d = divisa(im, A, B);
    if (d && (!m2 || d.L > m2.d.L)) m2 = { A, B, d };
  }
  return m2;
}
var zonasDe = (c) => c.zonas?.length ? cp(c.zonas) : [{ x0: 0, x1: c.W, z0: 0, z1: c.D, tipo: c.tipo, nome: c.nome, ...c.agua?.pia && c.tipo === "cozinha" ? { pia: c.agua.pia } : {} }];
var desloca = (z, x, y) => ({ ...z, x0: r3(z.x0 + x), x1: r3(z.x1 + x), z0: r3(z.z0 + y), z1: r3(z.z1 + y) });
function recortes(W, D, R) {
  const X = [...new Set([0, W, ...R.flatMap((r) => [r.x0, r.x1])].map(r3))].sort((a, b) => a - b), Z = [...new Set([0, D, ...R.flatMap((r) => [r.z0, r.z1])].map(r3))].sort((a, b) => a - b), L = [];
  for (let j = 0; j < Z.length - 1; j++) {
    let ini = null;
    for (let i = 0; i < X.length; i++) {
      const cheio = i < X.length - 1 && (() => {
        const x = (X[i] + X[i + 1]) / 2, z = (Z[j] + Z[j + 1]) / 2;
        return !R.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
      })();
      if (cheio && ini == null) ini = X[i];
      if (!cheio && ini != null) {
        const u = L.find((b) => b.z1 === Z[j] && b.x0 === ini && b.x1 === X[i]);
        if (u) u.z1 = Z[j + 1];
        else L.push({ x0: ini, x1: X[i], z0: Z[j], z1: Z[j + 1], nome: "parede" });
        ini = null;
      }
    }
  }
  return L.filter((b) => b.x1 - b.x0 > 4e-3 && b.z1 - b.z0 > 4e-3);
}
function junta(im0, ida, idb, { op = "livre", tipo = "integrada", nome } = {}) {
  const im = cp(im0), A = comodo(im, ida), B = comodo(im, idb), d = divisa(im, A, B);
  if (!d) return null;
  const x = Math.min(A.x, B.x), z = Math.min(A.z, B.z), W = r3(Math.max(A.x + A.W, B.x + B.W) - x), D = r3(Math.max(A.z + A.D, B.z + B.D) - z), l = linha(A, d.q), s = d.q === "fun" || d.q === "esq" ? -1 : 1, p = l.v, q = l.v + s * d.d, a = l.a + d.a, b = l.a + d.b;
  const J = lat(d.q) ? { x0: a - x, x1: b - x, z0: Math.min(p, q) - z, z1: Math.max(p, q) - z } : { z0: a - z, z1: b - z, x0: Math.min(p, q) - x, x1: Math.max(p, q) - x };
  for (const k in J) J[k] = r3(J[k]);
  J.op = op;
  const zonas = [...zonasDe(A).map((k) => desloca(k, A.x - x, A.z - z)), ...zonasDe(B).map((k) => desloca(k, B.x - x, B.z - z))], juntas = [...(A.juntas || []).map((k) => desloca(k, A.x - x, A.z - z)), ...(B.juntas || []).map((k) => desloca(k, B.x - x, B.z - z)), J];
  const N = { id: A.id, tipo, nome: nome || A.nome + " e " + B.nome.toLowerCase(), x, z, W, D, H: Math.min(A.H || im.pe, B.H || im.pe), blocos: recortes(W, D, [...zonas, ...juntas]), tomadas: [], luzes: zonas.map((k) => ({ x: r3((k.x0 + k.x1) / 2), z: r3((k.z0 + k.z1) / 2) })), interruptor: null, zonas, juntas };
  const V = [];
  for (const f of im.vaos) {
    const c = f.comodo === A.id ? A : f.comodo === B.id ? B : null;
    if (!c) {
      V.push(f);
      continue;
    }
    const v = vizinho(im, c, f.parede, f.a, f.b, f.rec);
    if (v && (v.o === A || v.o === B)) continue;
    const L = linha(c, f.parede), M = linha(N, f.parede), k = f.parede === "fun" || f.parede === "esq" ? 1 : -1, rec = r3((L.v + k * (f.rec || 0) - M.v) * k);
    const { rec: _, ...g } = f;
    void _;
    V.push({ ...g, comodo: N.id, a: r3(f.a + L.a - M.a), b: r3(f.b + L.a - M.a), ...rec > 0.015 ? { rec } : {} });
  }
  im.vaos = V;
  if (im.quadro && (im.quadro.comodo === A.id || im.quadro.comodo === B.id)) {
    const c = im.quadro.comodo === A.id ? A : B, L = linha(c, im.quadro.parede), M = linha(N, im.quadro.parede);
    if (Math.abs(L.v - M.v) < 0.02 && !N.blocos.some((b2) => {
      const e = { fun: b2.z0 < 0.02, tras: b2.z1 > D - 0.02, esq: b2.x0 < 0.02, dir: b2.x1 > W - 0.02 }[im.quadro.parede], [u, w] = lat(im.quadro.parede) ? [b2.x0, b2.x1] : [b2.z0, b2.z1], k = im.quadro.u + L.a - M.a;
      return e && k > u - 0.2 && k < w + 0.2;
    })) im.quadro = { ...im.quadro, comodo: N.id, u: r3(im.quadro.u + L.a - M.a) };
    else im.quadro = null;
  }
  im.comodos = im.comodos.filter((c) => c !== B).map((c) => c === A ? N : c);
  return im;
}
var sobrepoe = (im) => {
  for (let i = 0; i < im.comodos.length; i++) for (let j = i + 1; j < im.comodos.length; j++) {
    const a = im.comodos[i], b = im.comodos[j], R = (c) => zonasDe(c).map((z) => desloca(z, c.x, c.z));
    for (const p of R(a)) for (const q of R(b)) if (Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0) > 0.03 && Math.min(p.z1, q.z1) - Math.max(p.z0, q.z0) > 0.03) return true;
  }
  return false;
};
function empurra(im0, ida, idb, k) {
  const im = cp(im0), A = comodo(im, ida), B = comodo(im, idb), d = divisa(im, A, B);
  if (!d || A.zonas || B.zonas) return null;
  const V = [A, B].map((c) => ({ c, x: c.x, z: c.z }));
  const cresce = (c, q, v) => {
    if (q === "fun") {
      c.z = r3(c.z - v);
      c.D = r3(c.D + v);
    } else if (q === "tras") c.D = r3(c.D + v);
    else if (q === "esq") {
      c.x = r3(c.x - v);
      c.W = r3(c.W + v);
    } else c.W = r3(c.W + v);
  };
  cresce(A, d.q, k);
  cresce(B, OPOSTA[d.q], -k);
  for (const { c, x, z } of V) {
    const dx = r3(x - c.x), dz = r3(z - c.z);
    for (const f of im.vaos) if (f.comodo === c.id && (dx && lat(f.parede) || dz && !lat(f.parede))) {
      const m2 = lat(f.parede) ? dx : dz;
      f.a = r3(f.a + m2);
      f.b = r3(f.b + m2);
    }
    if (im.quadro?.comodo === c.id) im.quadro.u = r3(im.quadro.u + (lat(im.quadro.parede) ? dx : dz));
    c.tomadas = [];
    c.interruptor = null;
    c.luzes = null;
    if (c.agua) {
      for (const p of Object.values(c.agua)) if (p) p.u = r3(p.u + (lat(p.parede) ? dx : dz));
    }
  }
  for (const f of im.vaos) for (const c of [A, B]) if (f.comodo === c.id && (f.a < -1e-3 || f.b > comp(c, f.parede) + 1e-3)) return null;
  for (const f of im.vaos) {
    const o = im0.vaos.find((g) => g.id === f.id), p = (I, g) => vizinho(I, comodo(I, g.comodo), g.parede, g.a, g.b, g.rec)?.o.id;
    if (p(im0, o) !== p(im, f)) return null;
  }
  return sobrepoe(im) ? null : im;
}
function divide(im0, id, { eixo, em, tipo, nome, vao = "correr", larg = 1.6 }) {
  const im = cp(im0), c = comodo(im, id), e = 0.1;
  if (c.zonas) return null;
  const L = eixo === "x" ? c.W : c.D;
  if (em < 1.2 || L - em - e < 1.2) return null;
  const n = { id: novo("c"), tipo, nome, x: eixo === "x" ? r3(c.x + em + e) : c.x, z: eixo === "x" ? c.z : r3(c.z + em + e), W: eixo === "x" ? r3(c.W - em - e) : c.W, D: eixo === "x" ? c.D : r3(c.D - em - e), ...c.H ? { H: c.H } : {}, blocos: [], tomadas: [], luzes: null, interruptor: null }, q = eixo === "x" ? "dir" : "tras";
  for (const f of im.vaos) if (f.comodo === c.id) {
    if (f.parede === q) {
      f.comodo = n.id;
      continue;
    }
    if (f.parede === OPOSTA[q]) continue;
    if (f.a >= em + e - 1e-3) {
      f.comodo = n.id;
      f.a = r3(f.a - em - e);
      f.b = r3(f.b - em - e);
    } else if (f.b > em) return null;
  }
  if (im.quadro?.comodo === c.id && (im.quadro.parede === q || lat(im.quadro.parede) === (eixo === "x") && im.quadro.u > em - 0.3)) im.quadro = null;
  if (eixo === "x") c.W = em;
  else c.D = em;
  for (const k of [c]) {
    k.tomadas = [];
    k.luzes = null;
    k.interruptor = null;
  }
  im.comodos.push(n);
  const LV = comp(c, q), w = Math.min(larg, LV - 0.5);
  im.vaos.push({ id: novo("p"), comodo: c.id, parede: q, a: r3((LV - w) / 2), b: r3((LV + w) / 2), y0: 0, y1: 2.2, tipo: vao, abre: "fora", lado: "a" });
  return im;
}
function muda(im0, id, o) {
  const im = cp(im0), c = comodo(im, id);
  Object.assign(c, o);
  c.tomadas = [];
  c.interruptor = null;
  if (o.tipo && o.tipo !== "cozinha" && o.tipo !== "banheiro") delete c.hoje;
  return im;
}
var alarga = (im, f, w) => {
  const c = comodo(im, f.comodo), L = comp(c, f.parede), g = f.b - f.a;
  if (w <= g + 0.02) return false;
  const outros = im.vaos.filter((q) => q !== f && q.comodo === c.id && q.parede === f.parede && !q.rec === !f.rec).map((q) => [q.a - 0.12, q.b + 0.12]);
  let lo = 0.1, hi = L - 0.1;
  const m2 = (f.a + f.b) / 2;
  for (const [a, b] of outros) {
    if (b <= m2) lo = Math.max(lo, b);
    if (a >= m2) hi = Math.min(hi, a);
  }
  const v = vizinho(im, c, f.parede, f.a, f.b, f.rec);
  if (v) {
    const l = linha(c, f.parede), k = linha(v.o, OPOSTA[f.parede]);
    lo = Math.max(lo, k.a - l.a + 0.04);
    hi = Math.min(hi, k.b - l.a - 0.04);
  }
  const n = Math.min(w, hi - lo);
  if (n <= g + 0.02) return false;
  const u = lim(m2, lo + n / 2, hi - n / 2);
  f.a = r3(u - n / 2);
  f.b = r3(u + n / 2);
  return true;
};
var internas = (im) => im.vaos.filter((f) => f.tipo === "porta" && !f.entrada);
var janelas = (im) => im.vaos.filter((f) => /^(janela|basculante|fixa)$/.test(f.tipo));
var P = (...x) => x;
var ok = (L, im) => im ? { im, passos: L } : null;
var REFORMAS = [
  {
    id: "americana",
    nome: "Cozinha americana",
    frase: "A parede entre a cozinha e a sala cai até a altura do balcão. Você cozinha vendo a TV e conversando.",
    obra: "media",
    faz(im) {
      const p = par(im, ["sala"], ["cozinha"]);
      if (!p) return null;
      const n = junta(im, p.A.id, p.B.id, { op: "meia", nome: "Sala com cozinha americana" });
      return ok(P(`Quebrar ${m(p.d.L)} de parede acima do balcão`, "Passar viga ou verga no lugar da parede", "Tampo de pedra e banquetas do lado da sala", "LED embaixo do tampo e luz em cada área"), n);
    }
  },
  {
    id: "integrada",
    nome: "Sala e cozinha num espaço só",
    frase: "Sem parede nenhuma: uma ilha com lugar para sentar separa quem cozinha de quem assiste.",
    obra: "grande",
    faz(im) {
      const p = par(im, ["sala"], ["cozinha"]);
      if (!p) return null;
      return ok(P(`Derrubar ${m(p.d.L)} de parede, do piso ao teto`, "Mesmo piso nos dois lados, sem soleira", "Ilha com gavetões, tomada no tampo e banquetas", "Luz nova na sala, na bancada e na ilha"), junta(im, p.A.id, p.B.id, { op: "ilha", nome: "Sala e cozinha" }));
    }
  },
  {
    id: "conceito",
    nome: "Tudo aberto, com mais luz do dia",
    frase: "Sala e cozinha viram uma só e a janela cresce até quase o chão.",
    obra: "grande",
    faz(im) {
      const p = par(im, ["sala"], ["cozinha"]);
      if (!p) return null;
      let n = junta(im, p.A.id, p.B.id, { op: "livre", nome: "Sala e cozinha" });
      if (!n) return null;
      let k = 0;
      for (const f of n.vaos) if (f.comodo === p.A.id && f.tipo === "janela" && !f.rec) {
        alarga(n, f, 2.2);
        f.y0 = 0.45;
        f.y1 = Math.max(f.y1, 2.2);
        k++;
      }
      return ok(P(`Derrubar ${m(p.d.L)} de parede inteira`, k ? "Baixar o peitoril da janela para 45 cm e alargar" : "Reforçar a luz do teto", "Mesmo piso em tudo", "Sem ilha: o meio fica livre para circular"), n);
    }
  },
  {
    id: "loft",
    nome: "Loft: sala, cozinha e quarto",
    frase: "As duas paredes caem. A casa inteira se vê da porta, como apartamento de solteiro em Nova York.",
    obra: "grande",
    faz(im) {
      const p = par(im, ["sala"], ["cozinha"]);
      if (!p) return null;
      let n = junta(im, p.A.id, p.B.id, { op: "ilha", nome: "Loft" });
      if (!n) return null;
      const A = comodo(n, p.A.id), q = par({ ...n, comodos: n.comodos.map((c) => c === A ? { ...c, tipo: "sala" } : c) }, ["sala"], ["quarto"]);
      if (!q || q.A.id !== A.id) return null;
      n = junta(n, A.id, q.B.id, { op: "livre", nome: "Loft" });
      return ok(P(`Derrubar a parede da cozinha (${m(p.d.L)}) e a do quarto (${m(q.d.L)})`, "Vigas no lugar das duas paredes", "Ilha entre a cozinha e a sala", "Um ar-condicionado só, maior, para tudo"), n);
    }
  },
  {
    id: "vidro",
    nome: "Quarto com parede de vidro",
    frase: "A parede do quarto vira porta de correr de vidro: aberta, a sala cresce; fechada, segura o som e o ar.",
    obra: "media",
    faz(im) {
      const p = par(im, ["sala"], ["quarto"]);
      if (!p) return null;
      const n = cp(im), q = p.d.q, w = Math.min(2.2, p.d.L - 0.3);
      if (w < 1.3) return null;
      const R = [];
      n.vaos = n.vaos.filter((f) => {
        const c = comodo(im, f.comodo), v = vizinho(im, c, f.parede, f.a, f.b, f.rec), li = [c.id, v?.o.id];
        const x = li.includes(p.A.id) && li.includes(p.B.id);
        if (x) R.push(f);
        return !x;
      });
      const S = livreNa(n, comodo(n, p.A.id), q, w, { de: p.d.a + 0.1, ate: p.d.b - 0.1, meio: (p.d.a + p.d.b) / 2 });
      if (S == null) return null;
      n.vaos.push({ id: novo("p"), comodo: p.A.id, parede: q, a: r3(S - w / 2), b: r3(S + w / 2), y0: 0, y1: 2.2, tipo: "correr", abre: "fora", lado: "a" });
      return ok(P(`Abrir um vão de ${m(w)} na parede do quarto`, "Fechar a porta antiga", "Porta de correr de vidro com trilho em cima", "Cortina ou película para dormir no escuro"), n);
    }
  },
  {
    id: "suite",
    nome: "Suíte no lugar da lavanderia",
    frase: "A lavanderia já tem água e esgoto: vira o banheiro do quarto. A máquina vai para a cozinha.",
    obra: "grande",
    faz(im) {
      const p = par(im, ["quarto"], ["lavanderia"]);
      if (!p) return null;
      let n = muda(im, p.B.id, { tipo: "banheiro", nome: "Banheiro da suíte", agua: null });
      comodo(n, p.A.id).nome = "Suíte";
      return ok(P("Tirar tanque, máquina e a mureta", "Impermeabilizar o piso e 1,80 m de parede do box", "Levar esgoto de 100 mm até o vaso, com queda de 1 cm por metro", "Circuito próprio para o segundo chuveiro", "Ponto de água e esgoto da máquina na cozinha"), n);
    }
  },
  {
    id: "closet",
    nome: "Closet no lugar da lavanderia",
    frase: "Roupa, espelho e luz num cômodo só. O quarto perde o armário e ganha espaço para a cama.",
    obra: "leve",
    faz(im) {
      const p = par(im, ["quarto"], ["lavanderia"]);
      if (!p) return null;
      return ok(P("Tampar os pontos de água e esgoto, com acesso", "Tirar o azulejo e pintar", "Armário aberto com LED e espelho de corpo inteiro", "Levar a máquina para o banheiro ou para a cozinha"), muda(im, p.B.id, { tipo: "closet", nome: "Closet", agua: null }));
    }
  },
  {
    id: "escritorio",
    nome: "Escritório com porta de vidro",
    frase: "Uma parede leve separa um canto de trabalho sem roubar a luz.",
    obra: "media",
    faz(im) {
      const C = achaT(im, "sala", "quarto", "jantar").filter((c) => !c.zonas).sort((a, b) => area(b) - area(a));
      for (const c of C) {
        const eixo = c.W >= c.D ? "x" : "z", L = Math.max(c.W, c.D);
        if (L < 4.4 || Math.min(c.W, c.D) < 1.9) continue;
        for (const k of [L - 2.1, L - 1.9, L - 2.4]) {
          const n = divide(im, c.id, { eixo, em: r3(k), tipo: "escritorio", nome: "Escritório" });
          if (n && n.comodos.every((q) => q.tipo !== "escritorio" || vaosDe(n, q).length)) return ok(P(`Erguer ${m(eixo === "x" ? c.D : c.W)} de parede de drywall na ${c.nome.toLowerCase()}`, "Porta de correr de vidro", "Tomadas e ponto de rede na altura da mesa", "Luz neutra de 4000 K"), n);
        }
      }
      const l = achaT(im, "lavanderia", "deposito").sort((a, b) => area(b) - area(a))[0];
      if (l && area(l) >= 2.2) return ok(P(`Transformar ${l.nome.toLowerCase()} em escritório`, "Tampar os pontos de água, com acesso", "Mesa de parede a parede, tomadas e rede", "Porta de vidro: a luz do outro cômodo entra"), (() => {
        const n = muda(im, l.id, { tipo: "escritorio", nome: "Escritório", agua: null });
        for (const f of n.vaos) if (f.comodo === l.id && f.tipo === "porta") f.tipo = "correr";
        return n;
      })());
      return null;
    }
  },
  {
    id: "sala_maior",
    nome: "Sala maior",
    frase: "A parede do quarto anda para trás: entra um sofá de verdade e a TV fica na distância certa.",
    obra: "grande",
    faz(im) {
      const p = par(im, ["sala"], ["quarto", "jantar", "escritorio"]);
      if (!p) return null;
      for (const k of [0.6, 0.5, 0.45, 0.35]) {
        const o = lat(p.d.q) ? p.B.D : p.B.W;
        if (o - k < 2.3) continue;
        const n = empurra(im, p.A.id, p.B.id, k);
        if (n) return ok(P(`Derrubar a parede e erguer outra ${cm(k)} adiante`, `Sala com mais ${(k * p.d.L).toFixed(1).replace(".", ",")} m²`, "Refazer tomadas, interruptor e rodapé dos dois lados", "Emendar o piso ou trocar os dois"), n);
      }
      return null;
    }
  },
  {
    id: "quarto_maior",
    nome: "Quarto maior",
    frase: "A parede anda para o lado da sala: cabe cama de casal com passagem dos dois lados e armário inteiro.",
    obra: "grande",
    faz(im) {
      const p = par(im, ["quarto"], ["sala", "jantar"]);
      if (!p) return null;
      for (const k of [0.5, 0.4, 0.3]) {
        const o = lat(p.d.q) ? p.B.D : p.B.W;
        if (o - k < 2.75) continue;
        const n = empurra(im, p.A.id, p.B.id, k);
        if (n) return ok(P(`Derrubar a parede e erguer outra ${cm(k)} adiante`, `Quarto com mais ${(k * p.d.L).toFixed(1).replace(".", ",")} m²`, "Porta nova no mesmo lugar", "Refazer tomadas, interruptor e rodapé"), n);
      }
      return null;
    }
  },
  {
    id: "portas90",
    nome: "Casa para todas as idades",
    frase: "Portas de 90 cm, passagens largas e banheiro sem degrau: passa cadeira de rodas, carrinho e geladeira.",
    obra: "media",
    faz(im) {
      const n = cp(im);
      let k = 0;
      for (const f of [...internas(n), ...n.vaos.filter((f2) => f2.tipo === "vao"), ...n.vaos.filter((f2) => f2.entrada)]) if (alarga(n, f, 0.9)) k++;
      for (const f of n.vaos) if (f.tipo === "porta" && !f.entrada && comodo(n, f.comodo).tipo === "banheiro") f.abre = "fora";
      return k ? ok(P(`Alargar ${k} ${k > 1 ? "portas" : "porta"} para até 90 cm`, "Porta do banheiro abrindo para fora", "Box sem degrau e piso que não escorrega", "Interruptores a 1,00 m e tomadas a 45 cm"), n) : null;
    }
  },
  {
    id: "correr",
    nome: "Portas de correr",
    frase: "Nenhuma folha varrendo o chão: cada porta devolve quase um metro quadrado para os móveis.",
    obra: "leve",
    faz(im) {
      const n = cp(im);
      let k = 0;
      for (const f of internas(n)) {
        const v = vizinho(n, comodo(n, f.comodo), f.parede, f.a, f.b, f.rec);
        if ([comodo(n, f.comodo).tipo, v?.o.tipo].includes("banheiro")) continue;
        f.tipo = "correr";
        k++;
      }
      for (const f of n.vaos) if (f.tipo === "vao") {
        f.tipo = "correr";
        k++;
      }
      return k ? ok(P(`Trocar ${k} ${k > 1 ? "portas" : "porta"} por vidro de correr`, "Trilho por cima, sem trilho no chão", "A do banheiro continua de folha, por privacidade", "Luz natural passa de um cômodo para o outro"), n) : null;
    }
  },
  {
    id: "janelas",
    nome: "Janelas maiores",
    frase: "Cada janela cresce até onde a parede deixa. Menos lâmpada acesa de dia e menos mofo.",
    obra: "media",
    faz(im) {
      const n = cp(im);
      let k = 0;
      for (const f of janelas(n)) {
        const c = comodo(n, f.comodo), b = c.tipo === "banheiro", h0 = f.y1 - f.y0, w = (f.b - f.a) * (b ? 1.3 : 1.5), r = alarga(n, f, b ? Math.min(w, 0.9) : Math.min(w, 2.4));
        if (!b) {
          f.y0 = Math.min(f.y0, /cozinha|lavanderia/.test(c.tipo) ? 1.1 : 0.85);
        } else f.y0 = Math.min(f.y0, 1.5);
        if (r || f.y1 - f.y0 > h0 + 0.05) k++;
        if (!b && f.tipo === "basculante" && f.b - f.a > 0.75) f.tipo = "janela";
      }
      return k ? ok(P(`Abrir ${k} ${k > 1 ? "janelas" : "janela"} na parede de fora`, "Verga e contraverga de concreto passando 30 cm de cada lado", "Peitoril de pedra com pingadeira", "Se for prédio ou vila, a fachada precisa de autorização"), n) : null;
    }
  },
  {
    id: "luz",
    nome: "Luz nova na casa toda",
    frase: "Sem quebrar parede: teto rebaixado com LED, luz em três alturas e interruptor onde a mão procura.",
    obra: "leve",
    semMexer: true,
    faz(im) {
      const n = cp(im);
      for (const c of n.comodos) {
        c.luzes = null;
        c.interruptor = null;
      }
      return ok(P("Forro de gesso com sanca e linhas de LED", "Luz geral, luz de tarefa e luz de clima em circuitos separados", "3000 K para descansar, 4000 K na cozinha e no banheiro", "Dimmer na sala e no quarto"), n);
    }
  },
  {
    id: "eletrica",
    nome: "Elétrica nova e segura",
    frase: "Quadro novo com DR, um circuito para cada área e tomada onde você realmente liga as coisas.",
    obra: "media",
    semMexer: true,
    faz(im) {
      const n = cp(im);
      for (const c of n.comodos) c.tomadas = [];
      n.circuitos = null;
      n.circAuto = void 0;
      if (n.quadro) n.quadro.novo = 1;
      return ok(P("Quadro novo com DR, DPS e disjuntores identificados", "Chuveiro, ar, forno e micro-ondas cada um no seu circuito", "Fio terra em todas as tomadas", "Uma tomada a cada 3,5 m na cozinha e a cada 5 m no resto"), n);
    }
  },
  {
    id: "completa",
    nome: "Reforma completa",
    frase: "Cozinha americana, suíte, portas largas, luz e elétrica novas. A casa inteira, de uma vez.",
    obra: "grande",
    faz(im) {
      const L = [];
      let n = im;
      for (const id of ["suite", "portas90", "integrada", "luz", "eletrica"]) {
        const r = REFORMAS.find((q) => q.id === id).faz(n);
        if (r) {
          n = r.im;
          L.push(r.passos[0]);
        }
      }
      return L.length > 2 ? ok(L, n) : null;
    }
  }
];
var m = (x) => x.toFixed(2).replace(".", ",") + " m";
var cm = (x) => Math.round(x * 100) + " cm";
function riscos(im0, im1, R) {
  const L = [], D = quantia(im0, im1), molh = (c) => TIPOS[c.tipo]?.molhado || c.zonas?.some((z) => TIPOS[z.tipo]?.molhado);
  if (D.quebra > 0.2) {
    L.push({ g: "alerta", t: "A parede pode ser estrutural", x: "Antes da primeira marretada, um engenheiro ou arquiteto confere no local e emite a ART ou RRT. Em casa antiga e em prédio de alvenaria estrutural, derrubar parede errada derruba a laje." });
    L.push({ g: "aviso", t: "Pode ter fio e cano dentro", x: "Desligue o quadro e feche o registro geral antes de quebrar. O raio-X deste programa mostra o caminho provável, mas só o detector na parede confirma." });
  }
  if (["americana", "integrada", "conceito", "loft"].includes(R)) {
    L.push({ g: "aviso", t: "Cheiro e gordura vão para a sala", x: "Coifa com saída para fora, ou depurador com filtro novo, ligada antes de acender o fogo." });
    L.push({ g: "aviso", t: "Gás precisa de ventilação permanente", x: "Botijão ou ponto de gás num cômodo aberto para onde se dorme pede abertura fixa para fora e registro à vista. No loft, prefira indução." });
  }
  if (R === "suite" || R === "completa") {
    L.push({ g: "alerta", t: "O esgoto manda na posição do vaso", x: "Tubo de 100 mm com queda de pelo menos 1% até a coluna. Quanto mais longe, mais alto fica o piso." });
    L.push({ g: "aviso", t: "Impermeabilizar antes do piso", x: "Manta ou membrana no piso todo, 20 cm nas paredes e até 1,80 m no box, com teste de 72 horas de água parada." });
  }
  if (R === "closet" || R === "escritorio") L.push({ g: "aviso", t: "Lugar que já foi molhado guarda umidade", x: "Meça a umidade da parede e resolva a infiltração antes de fechar com armário ou papelada." });
  if (R === "janelas" || R === "conceito") L.push({ g: "alerta", t: "Mexe na fachada", x: "Janela na parede de fora precisa de autorização do condomínio ou da prefeitura, e de verga nova em cima do vão." });
  if (im1.comodos.some(molh) && D.piso > 1) L.push({ g: "dica", t: "Piso das áreas com água", x: "Antiderrapante no banheiro e na lavanderia, com caimento de 1% para o ralo." });
  L.push({ g: "dica", t: "Ordem da obra", x: "Projeto, demolição, elétrica e água, alvenaria, impermeabilização, contrapiso, gesso, piso, massa e pintura, marcenaria, louças e luz." });
  return L;
}
var contorno = (c) => {
  if (!c.zonas) return 2 * (c.W + c.D);
  const z = c.zonas.reduce((s, k) => s + 2 * (k.x1 - k.x0 + k.z1 - k.z0), 0), j = (c.juntas || []).reduce((s, k) => s + 2 * Math.max(k.x1 - k.x0, k.z1 - k.z0), 0);
  return z - j;
};
var areaC = (c) => c.zonas ? c.zonas.reduce((s, k) => s + (k.x1 - k.x0) * (k.z1 - k.z0), 0) + (c.juntas || []).reduce((s, k) => s + (k.x1 - k.x0) * (k.z1 - k.z0), 0) : area(c);
function quantia(im0, im1) {
  const H = im1.pe || 2.6;
  let quebra = 0, ergue = 0, vol = 0;
  const e = im1.e || 0.14;
  for (const c of im1.comodos) for (const j of c.juntas || []) {
    const L = Math.max(j.x1 - j.x0, j.z1 - j.z0), h = j.op === "meia" ? H - 1.05 : H;
    const velho = im0.comodos.some((o) => (o.juntas || []).length && o.id === c.id);
    if (!velho) {
      quebra += L * h;
      vol += L * h * e;
    }
  }
  const V0 = new Map(im0.vaos.map((f) => [f.id, f]));
  let portas = 0, jan = 0, fechado = 0;
  const lista = [];
  for (const f of im1.vaos) {
    const o = V0.get(f.id), A = (f.b - f.a) * (f.y1 - (f.y0 || 0)), A0 = o ? (o.b - o.a) * (o.y1 - (o.y0 || 0)) : 0;
    if (A > A0 + 0.02) {
      quebra += A - A0;
      vol += (A - A0) * e;
    }
    if (!o || o.tipo !== f.tipo || Math.abs(o.b - o.a - (f.b - f.a)) > 0.02 || Math.abs(o.y0 - f.y0) > 0.02) {
      if (/janela|basculante|fixa/.test(f.tipo)) {
        jan++;
        lista.push(`${f.tipo === "basculante" ? "Basculante" : "Janela"} de ${cm(f.b - f.a)} × ${cm(f.y1 - f.y0)}`);
      } else if (f.tipo !== "vao") {
        portas++;
        lista.push(`${f.tipo === "correr" ? "Porta de correr de vidro" : "Porta"} de ${cm(f.b - f.a)} × ${cm(f.y1)}`);
      }
    }
  }
  for (const f of im0.vaos) if (!im1.vaos.some((g) => g.id === f.id)) {
    const c = comodo(im0, f.comodo), v = vizinho(im0, c, f.parede, f.a, f.b, f.rec), d = [c.id, v?.o.id].some((k) => k && (!comodo(im1, k) || comodo(im1, k).juntas?.length && !comodo(im0, k).juntas?.length));
    if (!d) fechado += (f.b - f.a) * (f.y1 - (f.y0 || 0));
  }
  ergue += fechado;
  for (const c of im1.comodos) {
    const o = comodo(im0, c.id);
    if (!o) {
      ergue += Math.min(c.W, c.D) * H;
      continue;
    }
    if (!c.zonas && (Math.abs(c.W - o.W) > 0.02 || Math.abs(c.D - o.D) > 0.02) && im1.comodos.length === im0.comodos.length) {
      const L = Math.abs(c.W - o.W) > 0.02 ? c.D : c.W;
      quebra += L * H / 2;
      ergue += L * H / 2;
      vol += L * H * e / 2;
    }
  }
  const piso = im1.comodos.reduce((s, c) => s + areaC(c), 0), per = im1.comodos.reduce((s, c) => s + contorno(c), 0), vAr = im1.comodos.reduce((s, c) => s + vaosDe(im1, c).reduce((q, f) => q + (f.b - f.a) * (f.y1 - (f.y0 || 0)), 0), 0), par_ = im1.comodos.reduce((s, c) => s + contorno(c) * (c.H || H), 0) - vAr, pt = im1.comodos.reduce((s, c) => s + vaosDe(im1, c).filter((f) => (f.y0 || 0) < 0.05).reduce((q, f) => q + f.b - f.a, 0), 0);
  const molh = im1.comodos.flatMap((c) => c.zonas ? c.zonas.filter((z) => z.tipo === "cozinha").map((z) => ({ tipo: "cozinha", per: Math.max(z.x1 - z.x0, z.z1 - z.z0), a: (z.x1 - z.x0) * (z.z1 - z.z0) })) : TIPOS[c.tipo]?.molhado ? [{ tipo: c.tipo, per: c.tipo === "banheiro" ? 2 * (c.W + c.D) : Math.max(c.W, c.D), a: c.W * c.D }] : []), azul = molh.reduce((s, c) => s + c.per * (c.tipo === "banheiro" ? H - 0.1 : c.tipo === "cozinha" ? 1.5 : 1.6), 0);
  return { quebra, ergue, vol, portas, jan, lista, piso, parede: Math.max(0, par_), azul, rodape: Math.max(0, per - pt), teto: piso, molhado: molh.reduce((s, c) => s + c.a, 0) };
}
var sobe = (x) => Math.max(0, Math.ceil(x - 1e-6));
var n1 = (x) => x.toFixed(1).replace(".", ",");
function fios(im) {
  const Q = im.quadro && comodo(im, im.quadro.comodo);
  if (!Q) return [];
  const no = (c, p, u) => p === "fun" ? [c.x + u, c.z] : p === "tras" ? [c.x + u, c.z + c.D] : p === "esq" ? [c.x, c.z + u] : [c.x + c.W, c.z + u], [qx, qz] = no(Q, im.quadro.parede, im.quadro.u), H = im.pe || 2.6, S = {}, V = im.tensao || 127;
  const bit = (In) => In <= 16 ? 1.5 : In <= 20 ? 2.5 : In <= 32 ? 4 : In <= 40 ? 6 : 10, pap = im.papel || {}, por = /* @__PURE__ */ new Map();
  const poe = (i, x, z, y) => {
    if (!por.has(i)) por.set(i, []);
    por.get(i).push([x, z, y]);
  };
  for (const c of im.comodos) {
    for (const l of c.luzes || [{ x: c.W / 2, z: c.D / 2 }]) poe(pap.luz ?? 1, c.x + l.x, c.z + l.z, H);
    for (const t of c.tomadas || []) {
      const [x, z] = no(c, t.parede, t.u);
      poe(/chuveiro/.test(t.nome) ? pap.chuveiro : t.y > 1.9 ? pap.ar : c.tipo === "cozinha" && t.y > 0.8 ? pap.bancada : pap.vale?.[c.id] ?? 1, x, z, t.y);
    }
  }
  for (const [i, L] of por) {
    const c = im.circuitos?.[i];
    if (!c) continue;
    let b = bit(c.In);
    if (c.papel !== "luz") b = Math.max(2.5, b);
    let t = 0, [x, z] = [qx, qz];
    const R = [...L];
    t += H - im.quadro.y;
    while (R.length) {
      R.sort((a2, b2) => Math.abs(a2[0] - x) + Math.abs(a2[1] - z) - Math.abs(b2[0] - x) - Math.abs(b2[1] - z));
      const [a, k, y] = R.shift();
      t += Math.abs(a - x) + Math.abs(k - z) + (H - y);
      [x, z] = [a, k];
    }
    S[b] = (S[b] || 0) + t;
  }
  void V;
  return Object.entries(S).sort((a, b) => a[0] - b[0]).map(([b, t]) => {
    const M = t * 1.15;
    return { mm: +b, cada: sobe(M), total: sobe(M * 3) };
  });
}
function materiais(im0, im1, { luz = true } = {}) {
  const q = quantia(im0, im1), L = [], p = (g, nome, qtd, un, obs) => {
    if (qtd > 0) L.push({ g, nome, qtd, un, obs });
  };
  p("Demolição", "Parede a quebrar", +q.quebra.toFixed(1), "m²");
  const ent = q.vol * 1.5 + q.piso * 0.03;
  p("Demolição", "Entulho", +ent.toFixed(1), "m³", ent > 0.4 ? `${sobe(ent / 4)} caçamba de 4 m³`.replace(/^([2-9]|\d\d) caçamba/, "$1 caçambas") : null);
  if (q.ergue > 0.2) {
    p("Parede nova", "Tijolo de 9 × 19 × 19", sobe(q.ergue * 25 * 1.1), "tijolos", n1(q.ergue) + " m² de parede");
    p("Parede nova", "Cimento para assentar e rebocar", sobe(q.ergue * 13 / 50), "sacos de 50 kg");
    p("Parede nova", "Areia média", +(q.ergue * 0.07).toFixed(1), "m³");
  }
  p("Piso", "Porcelanato ou vinílico", +(q.piso * 1.1).toFixed(1), "m²", `${n1(q.piso)} m² de chão + 10% de corte`);
  p("Piso", "Argamassa AC-III", sobe(q.piso * 8 / 20), "sacos de 20 kg");
  p("Piso", "Rejunte", sobe((q.piso + q.azul) * 0.35 / 1), "kg");
  p("Piso", "Rodapé", sobe(q.rodape * 1.1), "m", `${sobe(q.rodape * 1.1 / 2.4)} barras de 2,40 m`);
  p("Parede", "Azulejo ou revestimento", +(q.azul * 1.1).toFixed(1), "m²", "banheiro inteiro e faixa da bancada");
  p("Parede", "Argamassa AC-II", sobe(q.azul * 6 / 20), "sacos de 20 kg");
  const pin = Math.max(0, q.parede - q.azul);
  p("Parede", "Massa corrida", sobe(pin * 0.9 / 25), "latas de 25 kg");
  p("Parede", "Selador", sobe(pin / 90), "latas de 18 L");
  p("Parede", "Tinta acrílica, duas demãos", sobe(pin * 2 / 220), "latas de 18 L", n1(pin) + " m² de parede");
  p("Teto", "Placas de gesso acartonado 1,20 × 2,40", sobe(q.teto * 1.1 / 2.88), "placas", n1(q.teto) + " m² de forro");
  p("Teto", "Tinta de teto", sobe(q.teto * 2 / 220), "latas de 18 L");
  p("Impermeabilização", "Membrana acrílica", sobe(q.molhado * 1.6 * 1.2 / 1), "kg", "piso das áreas com água, subindo 20 cm");
  for (const t of new Set(q.lista)) p("Portas e janelas", t, q.lista.filter((x) => x === t).length, "un");
  for (const f of fios(im1)) p("Elétrica", `Fio de ${String(f.mm).replace(".", ",")} mm²`, f.total, "m", `${f.cada} m de cada: fase, neutro (azul) e terra (verde)`);
  const nt2 = im1.comodos.reduce((s, c) => s + (c.tomadas?.length || 0), 0), ni = im1.comodos.filter((c) => c.interruptor).length;
  p("Elétrica", "Tomadas 2P+T", nt2, "pontos");
  p("Elétrica", "Interruptores", ni, "pontos");
  p("Elétrica", "Disjuntores", im1.circuitos?.length || 0, "un", "mais DR e DPS");
  if (luz) p("Elétrica", "Pontos de luz no teto", sobe(q.piso / 3.2), "pontos");
  return { L, q };
}
function aplica(im0, rid, aid) {
  const R = rid === "mao" ? REFORMAS_MAO : REFORMAS.find((r2) => r2.id === rid), A = ACABAMENTOS.find((a) => a.id === aid) || ACABAMENTOS[0], r = R && R.faz(cp(im0));
  if (!r) return null;
  const im = ligaTudo(r.im);
  for (const c of im.comodos) {
    if (c.zonas) {
      for (const z of c.zonas) if (z.tipo === "cozinha") {
        const q = z.pia?.parede;
        if (q) {
          const W = z.x1 - z.x0, D = z.z1 - z.z0, edge = { fun: z.z0, tras: c.D - z.z1, esq: z.x0, dir: c.W - z.x1 }[q];
          if (edge < 0.03) for (const k of [0.25, 0.75]) {
            const u = lat(q) ? z.x0 + W * k : z.z0 + D * k;
            c.tomadas.push({ id: "t" + c.tomadas.length, parede: q, u: r3(u), y: 1.1, bocas: 2, nome: "bancada" });
          }
        }
      }
    }
    c.estilo = c.zonas ? "int_" + A.id : A[TIPOS[c.tipo]?.base === "integrada" ? "sala" : c.tipo] || A[{ jantar: "varanda", recepcao: "sala", salao: "sala", loja: "sala", deposito: "lavanderia" }[c.tipo]] || void 0;
    delete c.hoje;
  }
  im.id = "r_" + (im0.id || "minha").slice(0, 10) + "_" + rid + "_" + A.id;
  im.id = im.id.replace(/[^\w-]/g, "").slice(0, 40);
  im.nome = `${R.nome}, ${A.nome.toLowerCase()}`;
  im.reforma = { de: im0.id === "minha" ? null : im0.id, nome: im0.nome || "Minha casa", id: rid, acab: A.id };
  return { im, passos: r.passos, R, A };
}
var possiveis = (im) => REFORMAS.map((R) => {
  try {
    const r = R.faz(cp(im));
    return r && { R, im: r.im, passos: r.passos };
  } catch (e) {
    console.warn("reforma", R.id, e.message);
    return null;
  }
}).filter(Boolean);
function marcas(im0, im1) {
  const cai = [], sobe2 = [], e = 0.14, O = (im, c) => ({ x: c.x, z: c.z }), faixa = (im, f) => {
    const c = comodo(im, f.comodo), l = linha(c, f.parede), v = vizinho(im, c, f.parede, f.a, f.b, f.rec), s = f.parede === "fun" || f.parede === "esq" ? -1 : 1, g = Math.max(0.08, v?.dist ?? v?.d ?? e), p = l.v - s * (f.rec || 0), a = l.a + f.a, b = l.a + f.b, q = p + s * Math.min(g, 0.4);
    return lat(f.parede) ? { x0: a, x1: b, z0: Math.min(p, q), z1: Math.max(p, q), l: 1 } : { z0: a, z1: b, x0: Math.min(p, q), x1: Math.max(p, q), l: 0 };
  };
  void O;
  for (const c of im1.comodos) for (const j of c.juntas || []) {
    const o = comodo(im0, c.id);
    if (!o?.juntas?.length) cai.push({ x0: c.x + j.x0, x1: c.x + j.x1, z0: c.z + j.z0, z1: c.z + j.z1, l: j.x1 - j.x0 > j.z1 - j.z0 ? 1 : 0, op: j.op });
  }
  const V0 = new Map(im0.vaos.map((f) => [f.id, f]));
  for (const f of im1.vaos) {
    const o = V0.get(f.id), n = faixa(im1, f);
    if (!o) {
      if (!cai.some((r) => Math.abs(r.x0 - n.x0) < 0.02 && Math.abs(r.z0 - n.z0) < 0.02)) cai.push(n);
      continue;
    }
    const v = faixa(im0, o), [A, B] = n.l ? ["x0", "x1"] : ["z0", "z1"];
    if (n[A] < v[A] - 0.02) cai.push({ ...n, [B]: v[A] });
    if (n[B] > v[B] + 0.02) cai.push({ ...n, [A]: v[B] });
  }
  for (const f of im0.vaos) if (!im1.vaos.some((g) => g.id === f.id)) {
    const r = faixa(im0, f);
    if (!im1.comodos.some((c) => (c.juntas || []).some((j) => r.x0 < c.x + j.x1 - 0.01 && r.x1 > c.x + j.x0 + 0.01 && r.z0 < c.z + j.z1 - 0.01 && r.z1 > c.z + j.z0 + 0.01))) {
      const n = im1.vaos.map((g) => faixa(im1, g)).find((n2) => n2.l === r.l && Math.abs(n2.l ? n2.z0 - r.z0 : n2.x0 - r.x0) < 0.05 && (r.l ? Math.min(n2.x1, r.x1) - Math.max(n2.x0, r.x0) : Math.min(n2.z1, r.z1) - Math.max(n2.z0, r.z0)) > 0.05);
      if (!n) sobe2.push(r);
    }
  }
  for (const c of im1.comodos) {
    const o = comodo(im0, c.id);
    if (!o) {
      const p = im1.comodos.find((k) => k !== c && !comodo(im0, k.id) ? 0 : divisa(im1, c, k));
      if (p) {
        const d = divisa(im1, c, p), l = linha(c, d.q), s = d.q === "fun" || d.q === "esq" ? -1 : 1, a = l.v, b = l.v + s * d.d;
        sobe2.push(lat(d.q) ? { x0: l.a + d.a, x1: l.a + d.b, z0: Math.min(a, b), z1: Math.max(a, b), l: 1 } : { z0: l.a + d.a, z1: l.a + d.b, x0: Math.min(a, b), x1: Math.max(a, b), l: 0 });
      }
      continue;
    }
    if (c.zonas || o.zonas) continue;
    for (const q of PAREDES) {
      const a = linha(o, q), b = linha(c, q);
      if (Math.abs(a.v - b.v) < 0.02) continue;
      const s = q === "fun" || q === "esq" ? -1 : 1, R = (v) => lat(q) ? { x0: a.a, x1: a.b, z0: Math.min(v, v + s * e), z1: Math.max(v, v + s * e), l: 1 } : { z0: a.a, z1: a.b, x0: Math.min(v, v + s * e), x1: Math.max(v, v + s * e), l: 0 };
      if ((b.v - a.v) * s > 0) {
        cai.push(R(a.v));
        sobe2.push(R(b.v));
      }
    }
  }
  return { cai, sobe: sobe2, muda: im1.comodos.filter((c) => {
    const o = comodo(im0, c.id);
    return o && o.tipo !== c.tipo && !c.zonas;
  }).map((c) => c.id) };
}
function divisas(im) {
  const L = [];
  for (let i = 0; i < im.comodos.length; i++) for (let j = i + 1; j < im.comodos.length; j++) {
    const A = im.comodos[i], B = im.comodos[j];
    if (A.zonas && B.zonas) continue;
    const d = divisa(im, A, B);
    if (!d) continue;
    const l = linha(A, d.q), s = d.q === "fun" || d.q === "esq" ? -1 : 1, a = l.v, b = l.v + s * d.d, m2 = 0.05, r = lat(d.q) ? { x0: l.a + d.a, x1: l.a + d.b, z0: Math.min(a, b) - m2, z1: Math.max(a, b) + m2 } : { z0: l.a + d.a, z1: l.a + d.b, x0: Math.min(a, b) - m2, x1: Math.max(a, b) + m2 };
    L.push({ A, B, d, r });
  }
  return L;
}
function opcoes(im, A, B) {
  const L = [], b = (c) => TIPOS[c.tipo]?.base, seca = (c) => /^(sala|quarto|cozinha|integrada)$/.test(b(c) || "") || c.zonas, temC = [A, B].some((c) => c.tipo === "cozinha"), p = (id, t, f) => {
    let r = null;
    try {
      r = f();
    } catch {
    }
    if (r) L.push({ id, t, im: r });
  };
  if (seca(A) && seca(B) && (temC || A.zonas || B.zonas || A.tipo !== B.tipo || 1)) {
    const T = (c) => c.zonas ? c : { ...c };
    void T;
    p("livre", "Derrubar inteira", () => junta(im, A.id, B.id, { op: "livre" }));
    if (temC) {
      p("meia", "Virar meia-parede com balcão", () => junta(im, A.id, B.id, { op: "meia" }));
      p("ilha", "Trocar por uma ilha", () => junta(im, A.id, B.id, { op: "ilha" }));
    }
  }
  if (!A.zonas && !B.zonas) {
    for (const [q, w, t] of [[0.1, "a", "10 cm"], [0.3, "b", "30 cm"], [0.5, "c", "50 cm"]]) {
      const ok2 = (X, Y) => {
        const d2 = divisa(im, X, Y), o = lat(d2.q) ? Y.D : Y.W;
        return o - q >= (TIPOS[Y.tipo]?.molhado ? 1.15 : 2);
      };
      if (ok2(A, B)) p("A" + w, `${A.nome} cresce ${t}`, () => empurra(im, A.id, B.id, q));
      if (ok2(B, A)) p("B" + w, `${B.nome} cresce ${t}`, () => empurra(im, B.id, A.id, q));
    }
  }
  const d = divisa(im, A, B);
  if (d && d.L > 1.5 && ![A, B].some((c) => c.tipo === "banheiro") && !A.zonas) p("vidro", "Abrir com porta de correr de vidro", () => {
    const n = cp(im), w = Math.min(2, d.L - 0.3);
    n.vaos = n.vaos.filter((f) => {
      const v = vizinho(im, comodo(im, f.comodo), f.parede, f.a, f.b, f.rec);
      return ![f.comodo, v?.o.id].includes(A.id) || ![f.comodo, v?.o.id].includes(B.id);
    });
    const u = livreNa(n, comodo(n, A.id), d.q, w, { de: d.a + 0.1, ate: d.b - 0.1, meio: (d.a + d.b) / 2 });
    if (u == null) return null;
    n.vaos.push({ id: novo("p"), comodo: A.id, parede: d.q, a: r3(u - w / 2), b: r3(u + w / 2), y0: 0, y1: 2.2, tipo: "correr", abre: "fora", lado: "a" });
    return n;
  });
  return L;
}
function aplicaMao(im0, im1, aid) {
  const A = ACABAMENTOS.find((a) => a.id === aid) || ACABAMENTOS[0], chave = "mao";
  REFORMAS_MAO.faz = () => ({ im: cp(im1), passos: [] });
  const r = aplica(im0, chave, A.id);
  return r;
}
var REFORMAS_MAO = { id: "mao", nome: "Minha reforma", frase: "", obra: "grande", mao: 1, faz: () => null };

// v2/js/app/reforma.js
var nt = (x) => String(x).replace(".", ",");
var OB = { leve: "Obra leve", media: "Obra média", grande: "Obra grande" };
var tempo = (ms) => new Promise((k) => setTimeout(k, matchMedia("(prefers-reduced-motion:reduce)").matches ? Math.min(ms, 200) : ms));
var ret = (r, p = {}) => sv("rect", { x: r.x0, y: r.z0, width: Math.max(0.02, r.x1 - r.x0), height: Math.max(0.02, r.z1 - r.z0), ...p });
var partes = (c) => c.zonas ? [...c.zonas, ...c.juntas || []].map((z) => ({ x0: c.x + z.x0, x1: c.x + z.x1, z0: c.z + z.z0, z1: c.z + z.z1 })) : [{ x0: c.x, x1: c.x + c.W, z0: c.z, z1: c.z + c.D }];
function camada(im, { nomes = false, cls = "" } = {}) {
  const g = sv("g", { class: cls }), w = 0.14, E = [];
  for (const c of im.comodos) for (const r of partes(c)) g.append(ret({ x0: r.x0 - w, x1: r.x1 + w, z0: r.z0 - w, z1: r.z1 + w }, { class: "rf-par" }));
  for (const c of im.comodos) {
    const P2 = partes(c), k = c.zonas ? c.zonas.length : 1;
    P2.forEach((r) => E.push(ret(r, { class: "rf-ch t-" + (c.zonas ? "sala" : c.tipo) })));
    void k;
  }
  g.append(...E);
  for (const f of im.vaos) {
    const c = comodo(im, f.comodo);
    if (!c) continue;
    const l = linha(c, f.parede), h = lat(f.parede), s = f.parede === "fun" || f.parede === "esq" ? -1 : 1, v = l.v - s * (f.rec || 0), a = l.a + f.a, b = l.a + f.b, p = v - s * 0.015, q = v + s * (w + 0.03), r = h ? { x0: a, x1: b, z0: Math.min(p, q), z1: Math.max(p, q) } : { z0: a, z1: b, x0: Math.min(p, q), x1: Math.max(p, q) }, J = /janela|basculante|fixa/.test(f.tipo);
    g.append(ret(r, { class: J ? "rf-jan" : "rf-vao" }));
    if (J) {
      const m2 = v + s * w / 2;
      g.append(sv("path", { class: "rf-vd", d: h ? `M${a} ${m2}H${b}` : `M${m2} ${a}V${b}` }));
    } else if (f.tipo === "correr") {
      const m2 = v + s * w / 2;
      g.append(sv("path", { class: "rf-vd g", d: h ? `M${a} ${m2 - 0.03}H${(a + b) / 2 + 0.05}M${(a + b) / 2 - 0.05} ${m2 + 0.03}H${b}` : `M${m2 - 0.03} ${a}V${(a + b) / 2 + 0.05}M${m2 + 0.03} ${(a + b) / 2 - 0.05}V${b}` }));
    } else if (f.tipo === "porta") {
      const L = b - a, d = (f.abre === "fora" ? 1 : -1) * s, o = f.lado === "b" ? b : a, o2 = f.lado === "b" ? a : b, x = h ? [o, v] : [v, o], t = h ? [o, v + d * L] : [v + d * L, o], z = h ? [o2, v] : [v, o2], sw = (h ? 1 : -1) * (o2 > o ? 1 : -1) * (d > 0 ? 1 : -1) > 0 ? 0 : 1;
      g.append(sv("path", { class: "rf-po", d: `M${x}L${t}A${L} ${L} 0 0 ${sw} ${z}` }));
    }
  }
  for (const c of im.comodos) for (const j of c.juntas || []) {
    if (!j.op || j.op === "livre") continue;
    const v = j.x1 - j.x0 < j.z1 - j.z0, L = v ? j.z1 - j.z0 : j.x1 - j.x0, e = j.op === "ilha" ? 0.4 : 0.16, m2 = v ? (j.x0 + j.x1) / 2 : (j.z0 + j.z1) / 2, b = Math.min(1.5, L - 0.65);
    g.append(ret(v ? { x0: c.x + m2 - e, x1: c.x + m2 + e * 0.6, z0: c.z + j.z0 + 0.02, z1: c.z + j.z0 + b } : { z0: c.z + m2 - e * 0.6, z1: c.z + m2 + e, x0: c.x + j.x0 + 0.02, x1: c.x + j.x0 + b }, { class: "rf-bal", rx: 0.04 }));
  }
  if (nomes) for (const c of im.comodos) {
    const Z = c.zonas || [{ x0: 0, x1: c.W, z0: 0, z1: c.D, nome: c.nome }];
    for (const z of Z) {
      const W = z.x1 - z.x0, D = z.z1 - z.z0, n = (z.nome || "").replace(/^Sala com .*/, "Sala"), f = Math.min(0.25, W / (n.length * 0.58 + 0.6));
      g.append(sv("text", { class: "rf-n", x: c.x + (z.x0 + z.x1) / 2, y: c.z + (z.z0 + z.z1) / 2 + (c.zonas && z.tipo === "cozinha" ? 0 : 0), "font-size": f, textContent: n }), D > 1.2 ? sv("text", { class: "rf-m", x: c.x + (z.x0 + z.x1) / 2, y: c.z + (z.z0 + z.z1) / 2 + f * 1.15, "font-size": f * 0.8, textContent: nt((W * D).toFixed(1)) + " m²" }) : null);
    }
  }
  return g;
}
var quadro = (...L) => {
  const C = L.flatMap((i) => i.comodos), x0 = Math.min(...C.map((c) => c.x)), z0 = Math.min(...C.map((c) => c.z)), x1 = Math.max(...C.map((c) => c.x + c.W)), z1 = Math.max(...C.map((c) => c.z + c.D)), m2 = 0.55;
  return `${x0 - m2} ${z0 - m2} ${x1 - x0 + 2 * m2} ${z1 - z0 + 2 * m2}`;
};
var miniR = (a, b) => {
  const M = marcas(a, b), s = sv("svg", { class: "rf-mini", viewBox: quadro(a, b), "aria-hidden": "true" });
  s.append(camada(b));
  for (const r of M.cai) s.append(ret(r, { class: "rf-cai" }));
  for (const r of M.sobe) s.append(ret(r, { class: "rf-sobe" }));
  for (const id of M.muda) {
    const c = comodo(b, id);
    if (c) s.append(ret({ x0: c.x, x1: c.x + c.W, z0: c.z, z1: c.z + c.D }, { class: "rf-novo" }));
  }
  return s;
};
var casas = { R: reformas_exports, I: imovel_exports };
function obra(a, b) {
  const M = marcas(a, b), s = sv("svg", { class: "rf-obra", viewBox: quadro(a, b), role: "img", "aria-label": "A planta antes e depois da reforma" }), A = camada(a, { nomes: true, cls: "rfa" }), B = camada(b, { nomes: true, cls: "rfb" }), X = sv("g", {}), Y = sv("g", {});
  s.append(A, B, X, Y);
  let vivo = true;
  const toca = async () => {
    vivo = true;
    X.replaceChildren();
    Y.replaceChildren();
    s.dataset.f = "antes";
    for (const r of M.cai) X.append(ret(r, { class: "rf-cai pisca" }));
    await tempo(900);
    if (!vivo) return;
    s.dataset.f = "quebra";
    X.replaceChildren();
    const N = [];
    for (const r of M.cai) {
      const L = r.l ? r.x1 - r.x0 : r.z1 - r.z0, E = r.l ? r.z1 - r.z0 : r.x1 - r.x0, n = Math.max(2, Math.round(L / 0.16)), f = Math.max(1, Math.round(E / 0.09));
      for (let i = 0; i < n; i++) for (let k = 0; k < f; k++) {
        const u = L * i / n, v = E * k / f, q = r.l ? { x0: r.x0 + u, x1: r.x0 + u + L / n - 0.012, z0: r.z0 + v, z1: r.z0 + v + E / f - 0.012 } : { z0: r.z0 + u, z1: r.z0 + u + L / n - 0.012, x0: r.x0 + v, x1: r.x0 + v + E / f - 0.012 }, e = ret(q, { class: "rf-tij" }), h = Math.sin(i * 12.9 + k * 78.2 + r.x0 * 7) * 43758.5, g = h - Math.floor(h);
        e.style.setProperty("--x", ((g - 0.5) * 0.9).toFixed(2) + "px");
        e.style.setProperty("--y", ((0.3 + g) * 0.7).toFixed(2) + "px");
        e.style.setProperty("--r", ((g - 0.5) * 220).toFixed(0) + "deg");
        e.style.animationDelay = (i / n * 0.55 + g * 0.15).toFixed(2) + "s";
        N.push(e);
      }
    }
    X.append(...N);
    await tempo(1150);
    if (!vivo) return;
    s.dataset.f = "depois";
    for (const r of M.sobe) {
      const L = r.l ? r.x1 - r.x0 : r.z1 - r.z0, n = Math.max(2, Math.round(L / 0.19));
      for (let i = 0; i < n; i++) {
        const u = L * i / n, q = r.l ? { ...r, x0: r.x0 + u, x1: r.x0 + u + L / n - 0.01 } : { ...r, z0: r.z0 + u, z1: r.z0 + u + L / n - 0.01 }, e = ret(q, { class: "rf-sobe sobe" });
        e.style.animationDelay = (i * 0.06).toFixed(2) + "s";
        Y.append(e);
      }
    }
    for (const id of M.muda) {
      const c = comodo(b, id);
      if (c) Y.append(ret({ x0: c.x, x1: c.x + c.W, z0: c.z, z1: c.z + c.D }, { class: "rf-novo" }));
    }
    await tempo(900);
  };
  return { s, toca, para: () => {
    vivo = false;
  } };
}
var PR = {};
try {
  PR = JSON.parse(localStorage.getItem("casa-precos")) || {};
} catch {
}
var din = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
var numero = (t) => {
  t = t.replace(/[^\d.,]/g, "");
  return +(t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t) || 0;
};
function vesteCasa(at, ac) {
  const de = at.reforma?.de ? pega(at.reforma.de) : null, im0 = ligaTudo(JSON.parse(JSON.stringify(de || minhaCasa())));
  const r = at.reforma.id === "mao" ? aplicaMao(im0, (() => {
    const c = JSON.parse(JSON.stringify(at));
    for (const q of c.comodos) if (q.zonas) q.tomadas = q.tomadas?.filter((t) => t.nome !== "bancada");
    return c;
  })(), ac) : aplica(im0, at.reforma.id, ac);
  if (!r) return null;
  if (at.reforma.id === "mao") {
    r.im.id = novo("r");
    r.im.nome = "Minha reforma, " + r.A.nome.toLowerCase();
  }
  guarda(r.im);
  return r.im;
}
function abreReforma({ abre, atual, avisa, comodo: comodo2, salvar, interior }) {
  document.getElementById("rf-ok")?.remove();
  document.getElementById("proj")?.remove();
  const at = atual(), base = () => {
    const r = at?.reforma;
    if (!r) return at || minhaCasa();
    return r.de ? pega(r.de) || at : minhaCasa();
  }, im0 = ligaTudo(JSON.parse(JSON.stringify(base())));
  let ac = at?.reforma?.acab || "claro";
  try {
    ac = at?.reforma?.acab || localStorage.getItem("casa-acab") || ac;
  } catch {
  }
  if (!ACABAMENTOS.some((a) => a.id === ac)) ac = "claro";
  const corpo = el("div", { class: "pj-c" }), tit = el("h1", {}), volta = el("button", { class: "pj-i", "aria-label": "Voltar" }, ic(IC.volta)), raiz = el("section", { id: "proj", class: "rf", role: "dialog", "aria-label": "Reformar a casa" }, el("header", {}, volta, tit), corpo);
  let solta = null;
  const fecha = () => {
    solta?.();
    raiz.classList.add("sai");
    removeEventListener("keydown", esc, true);
    setTimeout(() => raiz.remove(), 220);
  }, esc = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      volta.click();
    }
  };
  addEventListener("keydown", esc, true);
  const tela = (t, v, ...f) => {
    solta?.();
    solta = null;
    tit.textContent = t;
    volta.onclick = v;
    corpo.replaceChildren(...f.filter(Boolean));
    corpo.scrollTop = 0;
  };
  const lista = possiveis(im0);
  const acabs = (quando) => {
    const g = el("div", { class: "rf-ac", role: "group", "aria-label": "Acabamento da casa" });
    const pinta = () => g.replaceChildren(...ACABAMENTOS.map((a) => el("button", { "aria-pressed": String(a.id === ac), onclick: () => {
      ac = a.id;
      try {
        localStorage.setItem("casa-acab", ac);
      } catch {
      }
      pinta();
      quando?.();
    } }, el("i", { style: { background: `linear-gradient(90deg,${a.cor[0]} 0 34%,${a.cor[1]} 34% 67%,${a.cor[2]} 67%)` } }), a.nome)));
    pinta();
    return g;
  };
  async function faz(id, manual = null) {
    const r = manual ? aplicaMao(im0, manual, ac) : aplica(im0, id, ac);
    if (!r) return avisa("Essa reforma não cabe nesta planta.");
    const im = r.im;
    if (manual) {
      im.id = novo("r");
      im.nome = "Minha reforma, " + r.A.nome.toLowerCase();
    }
    const O = obra(im0, im), lg = el("p", { class: "rf-et", role: "status", textContent: "Marcando o que sai" });
    tela(r.R.nome, () => {
    }, el("div", { class: "rf-cena" }, O.s, lg));
    raiz.classList.add("fazendo");
    const diz = [[900, "Quebrando"], [2100, "Levantando o que é novo"], [3e3, "Piso, pintura, luz e móveis: " + r.A.nome.toLowerCase()]].map(([t, x]) => setTimeout(() => {
      lg.textContent = x;
    }, t));
    solta = () => {
      O.para();
      diz.forEach(clearTimeout);
    };
    const foco = im.comodos.find((c) => c.zonas) || (() => {
      const M = marcas(im0, im);
      return comodo(im, M.muda[0]) || im.comodos.find((c) => c.id === comodo2()) || im.comodos[0];
    })();
    const anima = O.toca().then(() => tempo(500));
    await tempo(60);
    if (!guarda(im)) avisa("A memória deste aparelho está cheia: esta reforma vale até fechar.");
    const pronta = abre(im, foco.id);
    let foi = false;
    pronta.finally(() => foi = true);
    await anima;
    if (!foi) {
      const b = el("i", { class: "rf-pg" });
      lg.textContent = "Montando a casa nova em 3D";
      lg.append(b);
      const t = setInterval(() => {
        const w = document.getElementById("veu-b")?.style.width || "0%";
        b.style.setProperty("--w", w);
      }, 150);
      await pronta.finally(() => clearInterval(t));
    }
    fecha();
    pronto(r, im);
  }
  function pronto(r, im) {
    const x = () => c.remove(), c = el("section", { id: "rf-ok", "aria-label": "O que mudou na casa" }, el("header", {}, el("b", { textContent: r.R.nome }), el("button", { class: "pj-i", "aria-label": "Fechar", textContent: "✕", onclick: x })), miniR(im0, im), el("p", { class: "rf-leg" }, el("i", { class: "c" }), "saiu", el("i", { class: "s" }), "entrou", el("i", { class: "n" }), "mudou de uso"), el("ul", {}, ...r.passos.slice(0, 3).map((t) => el("li", { textContent: t }))), el("div", { class: "rf-ag" }, el("button", { class: "rf-go", textContent: "Trocar o interior", onclick: () => {
      x();
      interior?.();
    } }), el("button", { textContent: "Só olhar", onclick: x })));
    document.getElementById("app").append(c);
  }
  function menu() {
    const cards = el("ul", { class: "rf-l" }), pinta = () => cards.replaceChildren(...lista.map((x) => {
      const aqui = at?.reforma?.id === x.R.id && at.reforma.acab === ac;
      return el("li", { class: aqui ? "aqui" : "" }, el("button", { class: "rf-b", onclick: () => aqui ? fecha() : faz(x.R.id) }, miniR(im0, x.im), el("span", {}, el("b", { textContent: x.R.nome }), el("small", { textContent: x.R.frase }), aqui ? el("em", { textContent: "Aberta agora" }) : null)), el("button", { class: "rf-d", textContent: OB[x.R.obra] + ". Ver o que muda e o material", onclick: () => detalhe(x) }));
    }));
    pinta();
    tela("Reformar a casa", fecha, at?.reforma ? el("button", { class: "rf-volta", onclick: () => {
      const b = at.reforma.de ? pega(at.reforma.de) : null;
      fecha();
      abre(b, comodo2());
    } }, el("b", { textContent: "Voltar para a casa sem reforma" }), el("small", { textContent: "A reforma continua guardada" })) : null, el("p", { class: "rf-p", textContent: "Escolha o acabamento e toque numa reforma. As paredes mudam sozinhas e a casa abre pronta em 3D." }), acabs(pinta), cards, el("button", { class: "rf-mao", onclick: mao }, el("b", { textContent: "Mexer parede por parede" }), el("small", { textContent: "Toque numa parede da planta para derrubar, empurrar ou abrir" })), el("p", { class: "rf-leg" }, el("i", { class: "c" }), "sai", el("i", { class: "s" }), "entra", el("i", { class: "n" }), "muda de uso"));
  }
  function obraDe(r, O, titulo, volta_, acoes) {
    const { L } = materiais(im0, r.im), g = {};
    for (const m2 of L) (g[m2.g] ||= []).push(m2);
    const rs = riscos(im0, r.im, r.R.id);
    const de = quantia(im0, r.im);
    void de;
    const campos = [], tot = el("p", { class: "rf-tot", role: "status" }), soma = () => {
      const C = L.filter((m2) => PR[m2.nome + "|" + m2.un]), t = C.reduce((a, m2) => a + m2.qtd * PR[m2.nome + "|" + m2.un], 0), f = L.length - C.length;
      tot.replaceChildren(el("b", { textContent: C.length ? "Total do material: " + din(t) : "Total do material" }), el("small", { textContent: !C.length ? "Escreva o preço da sua loja ao lado de cada item. O total soma sozinho e fica guardado para as outras reformas." : f ? `Falta o preço de ${f} ${f === 1 ? "item" : "itens"}. Mão de obra não entra.` : "Todos os itens com preço. Mão de obra não entra." }));
    };
    soma();
    const lst = Object.entries(g).map(([k, v]) => el("tbody", {}, el("tr", {}, el("th", { colSpan: 2, scope: "colgroup", textContent: k })), ...v.map((m2) => {
      const vl = el("small", { class: "rf-vl" }), chave = m2.nome + "|" + m2.un, pinta = () => {
        const q = PR[chave];
        vl.textContent = q ? din(q * m2.qtd) : "";
      };
      campos.push(pinta);
      pinta();
      return el("tr", {}, el("td", {}, m2.nome, m2.obs ? el("small", { textContent: m2.obs }) : null), el("td", {}, nt(m2.qtd) + " " + m2.un, vl), el("td", {}, el("input", { type: "text", inputMode: "decimal", placeholder: "R$", value: PR[chave] ? String(PR[chave]).replace(".", ",") : "", "aria-label": `Preço de ${m2.nome} por ${m2.un}`, oninput: (e) => {
        const q = numero(e.target.value);
        if (q > 0) PR[chave] = q;
        else delete PR[chave];
        try {
          localStorage.setItem("casa-precos", JSON.stringify(PR));
        } catch {
        }
        pinta();
        soma();
      } })));
    })));
    const txt = () => ["LISTA DA OBRA: " + titulo, "", ...Object.entries(g).flatMap(([k, v]) => [k.toUpperCase(), ...v.map((m2) => `- ${m2.nome}: ${nt(m2.qtd)} ${m2.un}${m2.obs ? " (" + m2.obs + ")" : ""}${PR[m2.nome + "|" + m2.un] ? " = " + din(m2.qtd * PR[m2.nome + "|" + m2.un]) : ""}`), ""]), ...L.some((m2) => PR[m2.nome + "|" + m2.un]) ? [tot.firstChild.textContent, tot.lastChild.textContent, ""] : [], "CUIDADOS", ...rs.map((q) => `- ${q.t}. ${q.x}`)].join("\r\n");
    tela(titulo, volta_, el("div", { class: "rf-det" }, el("div", { class: "rf-cena" }, O.s, el("button", { class: "rf-rep", textContent: "Ver de novo", onclick: () => O.toca() })), el("div", {}, ...acoes, r.passos.length ? el("h2", { textContent: "O que muda" }) : null, r.passos.length ? el("ol", { class: "rf-ps" }, ...r.passos.map((p) => el("li", { textContent: p }))) : null, el("h2", { textContent: "Antes de quebrar" }), el("ul", { class: "rf-rs" }, ...rs.map((q) => el("li", { "data-g": q.g }, el("b", { textContent: q.t }), el("span", { textContent: q.x })))), el("h2", { textContent: "Material para a obra" }), el("p", { class: "rf-p", textContent: "Conta para refazer piso, pintura, forro e elétrica da casa inteira com esta planta, já com a sobra de corte. Confira com quem vai executar antes de comprar." }), el("table", { class: "rf-t" }, ...lst), tot, el("button", { class: "rf-sal", textContent: "Salvar a lista", onclick: () => salvar("lista-da-obra.txt", new Blob(["\uFEFF" + txt()], { type: "text/plain" })) }))));
    solta = () => O.para();
    O.toca();
  }
  function detalhe(x) {
    const r = aplica(im0, x.R.id, ac), O = obra(im0, r.im);
    obraDe(r, O, x.R.nome, menu, [el("p", { class: "rf-p", textContent: x.R.frase }), acabs(), el("button", { class: "rf-go", textContent: "Reformar e ver em 3D", onclick: () => faz(x.R.id) })]);
  }
  function mao() {
    let im = im0, hist = [], sel = null;
    const cx = el("div", { class: "rf-cena" }), op = el("div", { class: "rf-op" });
    const desenha = () => {
      const s = sv("svg", { class: "rf-obra", viewBox: quadro(im0, im) });
      s.dataset.f = "so";
      s.append(camada(im, { nomes: true }));
      const M = marcas(im0, im);
      for (const r of M.cai) s.append(ret(r, { class: "rf-cai" }));
      for (const r of M.sobe) s.append(ret(r, { class: "rf-sobe" }));
      const D = divisas(im);
      D.forEach((d2, i) => {
        const n = `Parede entre ${d2.A.nome} e ${d2.B.nome}`, g = 0.09, k = { x0: d2.r.x0 - (d2.r.x1 - d2.r.x0 < 0.6 ? g : 0), x1: d2.r.x1 + (d2.r.x1 - d2.r.x0 < 0.6 ? g : 0), z0: d2.r.z0 - (d2.r.z1 - d2.r.z0 < 0.6 ? g : 0), z1: d2.r.z1 + (d2.r.z1 - d2.r.z0 < 0.6 ? g : 0) };
        s.append(ret(d2.r, { class: "rf-div" + (sel === i ? " on" : "") }), ret(k, { class: "rf-toq", tabindex: 0, role: "button", "aria-label": n, onclick: () => {
          sel = i;
          desenha();
        }, onkeydown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            sel = i;
            desenha();
          }
        } }));
      });
      cx.replaceChildren(s);
      const d = D[sel];
      op.replaceChildren(...d ? [el("h2", { textContent: `Entre ${d.A.nome} e ${d.B.nome}` }), ...(() => {
        const L = opcoes(im, d.A, d.B);
        return L.length ? [el("div", { class: "rf-bs" }, ...L.map((o) => el("button", { textContent: o.t, onclick: () => {
          hist.push(im);
          im = o.im;
          sel = null;
          desenha();
        } })))] : [el("p", { class: "rf-p", textContent: "Essa parede precisa ficar: um dos lados é área molhada ou o cômodo já está no tamanho mínimo." })];
      })()] : [el("p", { class: "rf-p", textContent: im === im0 ? "Toque numa parede em destaque." : "Toque em outra parede ou veja a casa em 3D." })], ...im !== im0 ? [el("h2", { textContent: "Acabamento" }), acabs(), el("div", { class: "rf-fim" }, el("button", { class: "rf-go", textContent: "Reformar e ver em 3D", onclick: () => faz("mao", im) }), el("button", { textContent: "Desfazer", onclick: () => {
        im = hist.pop() || im0;
        sel = null;
        desenha();
      } }), el("button", { textContent: "Cuidados e material", onclick: () => {
        const r = aplicaMao(im0, im, ac);
        obraDe(r, obra(im0, r.im), "Minha reforma", () => {
          tela("Mexer parede por parede", menu, el("div", { class: "rf-det" }, cx, op));
          desenha();
        }, [el("button", { class: "rf-go", textContent: "Reformar e ver em 3D", onclick: () => faz("mao", im) })]);
      } }))] : []);
    };
    tela("Mexer parede por parede", menu, el("div", { class: "rf-det" }, cx, op));
    desenha();
  }
  document.getElementById("app").append(raiz);
  menu();
  return { fecha, raiz, detalhe: (id) => detalhe(lista.find((x) => x.R.id === id)), mao, faz };
}
export {
  abreReforma,
  casas,
  obra,
  vesteCasa
};
