import {
  MAT
} from "./c_pecas_vida.js";

// v2/js/app/descreve.js
function lugar(lib, i) {
  const c = lib.CAT[i.o] || {}, g = (i.r || 0) + (c.gira || 0), q = c.centro;
  if (!q) return { p: [i.x, i.y || 0, i.z], r: g };
  const s = Math.sin(g), k = Math.cos(g);
  return { p: [i.x - (q[0] * k + q[2] * s), (i.y || 0) - q[1], i.z - (-q[0] * s + q[2] * k)], r: g };
}
var cortina = (amb, ct, cs, abre) => ct?.faz ? ct.faz({ c: cs.c, abre }) : amb.cortina(ct?.mat?.(cs.c) || null, abre);
function descreve(pa, e) {
  const { lib, S } = pa, { casca: C, parAtual: ATUAL_PAR } = pa.amb, L = [];
  const j = JSON.stringify;
  const op = (T, o) => T?.[o] || T?.atual;
  const p = op(lib.PISOS, e.piso.o);
  L.push({ k: "piso", s: j(e.piso), modo: 6, faz: () => C.piso(p?.mat?.(e.piso.c) || MAT.piso) });
  for (const q of ["fun", "dir", "tras", "esq"]) {
    const w = e.paredes[q], d = lib.PAREDES?.[w.o];
    L.push({ k: q, s: j(w), modo: 1, faz: () => C.parede(q, w.o === "atual" || !d ? w.c ? { ...ATUAL_PAR[q], cor: w.c } : ATUAL_PAR[q] : d.mat(w.c)) });
  }
  if (S.blocos?.length) L.push({ k: "bloco", s: j(e.paredes), modo: 1, faz: () => C.bloco(Object.fromEntries(["fun", "dir", "tras", "esq"].map((q) => {
    const w = e.paredes[q], d = lib.PAREDES?.[w.o];
    return [q, w.o === "atual" || !d ? w.c ? { ...ATUAL_PAR[q], cor: w.c } : ATUAL_PAR[q] : d.mat(w.c)];
  }))) });
  if (pa.amb.extra) L.push(...pa.amb.extra(e, lib));
  const t = op(lib.TETOS, e.teto.o);
  L.push({ k: "teto", s: j(e.teto), modo: 6, faz: () => t.f({ c: e.teto.c }) });
  const r = lib.RODAPES?.[e.rodape.o];
  L.push({ k: "rodape", s: j(e.rodape), modo: 2, faz: () => C.rodape(r?.op ? r.op(e.rodape.c) : r?.mat ? { mats: { rodape: r.mat(e.rodape.c) } } : {}) });
  const pn = op(lib.PAINEIS, e.painel.o);
  if (pn && pn.faz) L.push({ k: "painel", s: j(e.painel), modo: 2, pos: [S.painel?.x || 0, 0, 0], faz: () => pn.faz({ c: e.painel.c, led: e.painel.led }) });
  const cs = { o: e.cortina.o, c: e.cortina.c }, ct = op(lib.CORTINAS, cs.o);
  L.push({ k: "cortina", s: j(cs), modo: 3, grupo: true, faz: () => pa._cortina(ct, cs, e.cortina.abre) });
  L.push(...pa.ab.descreve(e));
  for (const it of e.itens) {
    const c = lib.CAT[it.o];
    if (!c) {
      pa._erro("peça desconhecida: " + it.o);
      continue;
    }
    L.push({ k: it.id, s: j([it.o, it.c || null, it.pose || null]), modo: 2, pos: pa.lugar(it).p, rot: pa.lugar(it).r, item: it, faz: () => c.faz({ c: it.c, pose: it.pose, on: it.on !== false, prog: it.prog }) });
  }
  for (const f of lib.FIXOS || []) {
    if (f.par && e.paredes?.[f.par]?.o === "atual" !== !f.novo) continue;
    if (f.de) {
      const a = e.itens.find((i) => i.id === f.de), b = lib.ITENS0.find((i) => i.id === f.de);
      if (!a || a.o !== b.o || Math.hypot(a.x - b.x, a.z - b.z) > 0.03) continue;
    }
    L.push({ k: f.k, s: "fixo", modo: 2, pos: f.pos, rot: f.rot, faz: async () => f.f() });
  }
  for (const t2 of e.eletrica?.novas || []) L.push({ k: "nova_" + t2.id, s: j([t2.parede, t2.bocas]), modo: 2, pos: [t2.x, t2.y, t2.z], rot: { fun: 0, dir: -Math.PI / 2, tras: Math.PI, esq: Math.PI / 2 }[t2.parede] || 0, faz: async () => (await import("./atual.js")).tomada({ cols: t2.bocas > 2 ? 2 : 1, mods: Array(Math.min(4, Math.max(1, t2.bocas))).fill("T") }) });
  return L;
}

export {
  lugar,
  cortina,
  descreve
};
