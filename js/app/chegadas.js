import {
  duplica,
  guarda,
  lista,
  valida
} from "./c_casa_imovel.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/casa/chegadas.js
var CH = "casas-recebidas-v1";
async function chegadas() {
  if (!window.programa) return [];
  let L;
  try {
    const r = await fetch("casas/indice.json");
    if (!r.ok) return [];
    L = await r.json();
  } catch {
    return [];
  }
  let T = {};
  try {
    T = JSON.parse(localStorage.getItem(CH) || "{}");
  } catch {
  }
  const N = [];
  for (const { rev, im: q } of L) {
    if (!q || !rev || T[q.id] === rev) continue;
    let im = valida(q);
    if (!im) continue;
    im.id = q.id;
    if (lista().some((i) => i.id === q.id)) {
      im = duplica(im);
      im.nome = q.nome + " (versão nova)";
    }
    if (!guarda(im)) break;
    T[q.id] = rev;
    N.push(im.nome);
  }
  if (N.length) try {
    localStorage.setItem(CH, JSON.stringify(T));
  } catch {
  }
  return N;
}
export {
  chegadas
};
