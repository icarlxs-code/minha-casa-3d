import {
  criaNucleo
} from "../app/c_luz_wasm.js";
import "../app/c_chunk-DHKZ6NEG.js";

// v2/js/luz/operario.js
var N = null;
var k = 0;
var K = 1;
var v = -1;
var passo = 0;
var cfg = null;
var portas = [];
var parcial = /* @__PURE__ */ new Map();
var canal = new MessageChannel();
var rodando = false;
var peso = 0;
var temE = -1;
var espera = false;
var pronto = criaNucleo().then((n) => {
  N = n;
});
canal.port1.onmessage = () => ciclo();
var chama = () => {
  if (!rodando) {
    rodando = true;
    canal.port2.postMessage(0);
  }
};
self.onmessage = async (e) => {
  const m = e.data;
  await pronto;
  if (m.t === "inicio") {
    k = m.k;
    K = m.K;
    portas = m.portas || [];
    portas.forEach((p, i) => {
      p.onmessage = (q) => recebe(q.data);
    });
    return;
  }
  if (m.t === "cena") {
    try {
      N.monta(m.cena, k === 0);
      v = m.v;
      cfg = m.cfg;
      passo = 0;
      parcial.clear();
      peso = 0;
      temE = -1;
      espera = false;
      chama();
    } catch (err) {
      self.postMessage({ t: "erro", m: String(err && err.message || err) });
    }
    return;
  }
  if (m.t === "pausa") {
    cfg = null;
    v = -1;
    parcial.clear();
    espera = false;
  }
};
function recebe(m) {
  if (m.v !== v) return;
  if (m.t === "E") {
    N.cache(m.E);
    temE = m.i;
    if (espera) {
      espera = false;
      chama();
    }
    return;
  }
  if (m.t === "parte") {
    let p = parcial.get(m.i);
    if (!p) parcial.set(m.i, p = []);
    p.push(m);
    tenta(m.i);
  }
}
function tenta(i) {
  const p = parcial.get(i);
  if (!p || p.length < K) return;
  parcial.delete(i);
  const f = cfg.passos[Math.min(i, cfg.passos.length - 1)];
  const w = Math.pow(i + 1, 1.3);
  peso += w;
  const aD = 1 / (i + 1), aI = w / peso, aF = 1 / (i + 1);
  for (const q of p) N.recebe(q.lista, q.sD, q.sI, q.sF, f.d ? aD : 0, f.i ? aI : 0, aF);
  const s = N.finaliza(f.fI, f.pI, f.fD, f.tol ?? (f.d < 4 ? 0.3 : i < cfg.passos.length - 1 ? 0.16 : 0.1));
  const E = s.E.slice(), D = s.D.slice();
  temE = i;
  for (const q of portas) q.postMessage({ t: "E", v, i, E });
  if (espera) {
    espera = false;
    chama();
  }
  self.postMessage({ t: "luz", v, i, fim: i >= cfg.passos.length - 1, E, D, nR: N.nR, NG: N.NG }, [E.buffer, D.buffer]);
}
function ciclo() {
  rodando = false;
  if (!cfg || passo >= cfg.passos.length) return;
  if (passo > 0 && temE < passo - 1) {
    espera = true;
    return;
  }
  const i = passo++, f = cfg.passos[i];
  N.passo(i, f.d, f.i);
  const { P, nl, NG } = N;
  if (k === 0) {
    let p = parcial.get(i);
    if (!p) parcial.set(i, p = []);
    if (K > 1) p.push({ lista: N.c.lista, sD: f.d ? N.f32(P.sD, nl * NG * 8).slice() : null, sI: N.f32(P.sI, nl * NG * 8).slice(), sF: N.f32(P.sF, nl * 2).slice() });
    else p.push({ lista: null });
    tenta(i);
  } else {
    const sD = f.d ? N.f32(P.sD, nl * NG * 8).slice() : null, sI = N.f32(P.sI, nl * NG * 8).slice(), sF = N.f32(P.sF, nl * 2).slice();
    portas[0].postMessage({ t: "parte", v, i, lista: N.c.lista, sD, sI, sF }, [...sD ? [sD.buffer] : [], sI.buffer, sF.buffer]);
  }
  if (passo < cfg.passos.length) chama();
}
