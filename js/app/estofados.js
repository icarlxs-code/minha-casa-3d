import {
  doAcervo
} from "./c_nucleo_cena.js";
import "./c_luz_motor.js";
import "./c_nucleo_acervo.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_luz_wasm.js";
import "./c_luz_vizinhas.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/estofados.js
async function junta(id, partes) {
  const ps = [];
  for (const [f, x, y, z, o] of partes) {
    const p = await doAcervo(f, o || {});
    const g = p.partes[0].geo.clone().translate(x, y, z), q = p.pc;
    const L = { P: q.P.slice(), N: q.N, T: q.T, C: q.C };
    for (let i = 0; i < L.P.length; i += 3) {
      L.P[i] += x;
      L.P[i + 1] += y;
      L.P[i + 2] += z;
    }
    ps.push({ g, mat: p.partes[0].mat, L });
  }
  const soma = (k) => ps.reduce((s, p) => s + p.L[k].length, 0), pc = { id, P: new Float32Array(soma("P")), N: new Float32Array(soma("N")), T: new Uint32Array(soma("T")), C: new Float32Array(soma("C")), dupla: false, grades: [] };
  let b = 0, t = 0;
  for (const p of ps) {
    pc.P.set(p.L.P, b * 3);
    pc.N.set(p.L.N, b * 3);
    pc.T.set(p.L.T.map((i) => i + b), t);
    pc.C.set(p.L.C, t);
    const gi = p.g.attributes.gi;
    for (let i = 0; i < gi.array.length; i++) gi.array[i] += b;
    b += p.L.P.length / 3;
    t += p.L.T.length;
  }
  return { id, pc, partes: ps.map((p) => ({ geo: p.g, mat: p.mat })), luzes: [] };
}
async function real(id, op = {}, luzes = null) {
  const p = await doAcervo(id, op);
  if (luzes) p.luzes = luzes;
  return p;
}
export {
  junta,
  real
};
