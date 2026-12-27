// v2/js/oficina/operario.js
self.RAIZ = new URL("../../", self.location.href).href;
self.document = { createElement: (t) => {
  if (t !== "canvas") throw new Error("oficina: " + t);
  return new OffscreenCanvas(1, 1);
} };
var pedido = /* @__PURE__ */ new Map();
var M = null;
var C = new MessageChannel();
var fila = [];
C.port1.onmessage = () => fila.shift()?.();
var respira = () => new Promise((k) => {
  fila.push(k);
  C.port2.postMessage(0);
});
var base = () => M ||= (async () => {
  const [a, b, c, d, e, f] = await Promise.all([import("../app/indice.js"), import("../app/descreve.js"), import("../app/malha.js"), import("../app/cena.js"), import("../app/vizinhas.js"), import("../app/tecido.js")]);
  return { ...a, ...b, ...c, ...d, ...e, ...f };
})();
var abre = /* @__PURE__ */ new Map();
var cx = (b) => b ? [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z] : null;
function embala(r, m, tr) {
  const vai = (a) => {
    const b = a.slice();
    tr.add(b.buffer);
    return b;
  };
  let pc = r.pc;
  if (pc) {
    if (pc.P) m.vizinhas(pc);
    pc = { id: pc.id, grades: pc.grades.map((g) => ({ ...g, o: [...g.o], u: [...g.u], v: [...g.v], cor: [...g.cor], tri: vai(g.tri) })) };
    if (r.pc.P) for (const k of ["P", "V", "N", "T", "C", "F", "R", "viz", "vofs"]) pc[k] = vai(r.pc[k]);
  }
  const partes = r.partes.map((p) => {
    const g = p.geo, at = {};
    for (const n in g.attributes) {
      const a = g.attributes[n];
      at[n] = [vai(a.array), a.itemSize, a.normalized];
    }
    g.boundingBox || g.computeBoundingBox();
    const B = g.index && m.blocos(g);
    return { mat: p.mat, no: p.no, lm: p.lm, camada: p.camada, geo: { at, ix: g.index ? vai(g.index.array) : null, cx: cx(g.boundingBox), bl: B ? B.map((b) => [vai(b.index.array), cx(b.boundingBox)]) : null } };
  });
  return { id: r.id, pc, partes, luzes: r.luzes.map((l) => ({ ...l })), nos: r.nos };
}
var vez = Promise.resolve();
self.onmessage = ({ data: q }) => {
  if (q.t === "luz") return luz(q);
  if (q.larga) pedido.set(q.amb, q.n);
  vez = vez.then(() => faz(q)).catch((e) => self.postMessage({ n: q.n, erro: String(e?.stack || e) }));
};
async function luz(q) {
  try {
    const r = await fetch(q.url);
    if (!r.ok) throw new Error(r.status);
    const J = q.url.endsWith(".json") ? await r.json() : null, u = new Uint8Array(await new Response((J ? new Blob([Uint8Array.from(atob(J.b), (c2) => c2.charCodeAt(0))]).stream() : r.body).pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()), h = new DataView(u.buffer).getUint32(0, true), c = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + h))), n = c.n;
    let o = 4 + h;
    if (J?.d) for (let k = 0; k < 8; k++) for (let i = o + k * n + 1, f = o + (k + 1) * n; i < f; i++) u[i] += u[i - 1];
    const junta = () => {
      const a = new Uint8Array(n * 4);
      for (let b = 0; b < 4; b++) {
        for (let i = 0, j = b; i < n; i++, j += 4) a[j] = u[o++];
      }
      return new Uint32Array(a.buffer);
    };
    const E = junta(), D = junta();
    self.postMessage({ luz: q.url, r: { I: c.I, G: c.G, E, D } }, [E.buffer, D.buffer]);
  } catch (e) {
    self.postMessage({ luz: q.url, r: null });
  }
}
async function faz(q) {
  if (q.t === "imovel") {
    const m2 = await base();
    m2.usaImovel(q.im);
    abre.clear();
    return;
  }
  if (q.t === "aquece") {
    const m2 = await base();
    if (m2.COMODOS.some((c) => c.id === q.amb)) await m2.carrega(q.amb);
    return;
  }
  const n = q.n;
  if (q.larga && pedido.get(q.amb) !== n) return;
  let m, L;
  try {
    m = await base();
    if (!m.COMODOS.some((c) => c.id === q.amb)) throw new Error("cômodo desconhecido: " + q.amb);
    const amb = await m.carrega(q.amb);
    if (!abre.has(q.amb)) abre.set(q.amb, amb.aberturas({ itens: /* @__PURE__ */ new Map(), anims: /* @__PURE__ */ new Set(), rd: {} }));
    L = m.descreve({ lib: amb.lib, S: amb.S, amb, ab: abre.get(q.amb), lugar: (i) => m.lugar(amb.lib, i), _cortina: (ct, cs, a) => m.cortina(amb, ct, cs, a), _erro() {
    } }, q.e);
  } catch (e) {
    self.postMessage({ n, erro: String(e?.stack || e) });
    return;
  }
  for (const k of q.ks) {
    await respira();
    if (q.larga && pedido.get(q.amb) !== n) return;
    const d = L.find((x) => x.k === k);
    const tr = /* @__PURE__ */ new Set();
    let R = null, erro = null;
    const pa = [];
    try {
      const G = [];
      m.contas.grava = (c) => {
        pa.push(c);
        tr.add(c.p.buffer);
        tr.add(c.q.buffer);
      };
      m.Molde.grava = (r) => G.push(embala(r, m, tr));
      await d.faz();
      R = G;
    } catch (e) {
      erro = String(e?.message || e);
      R = null;
    }
    m.Molde.grava = m.contas.grava = null;
    try {
      self.postMessage({ n, k, R: R && { m: R, pa }, erro }, R ? [...tr] : []);
    } catch (e) {
      self.postMessage({ n, k, R: null, erro: "envio: " + e.message });
    }
  }
  self.postMessage({ n, fim: 1 });
}
