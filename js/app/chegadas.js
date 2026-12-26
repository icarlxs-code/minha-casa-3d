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
  if (/github\.io$/.test(location.hostname)) return [];
  let L = null;
  if (window.programa) try {
    const r = await fetch("casas/indice.json");
    if (r.ok) L = await r.json();
  } catch {
  }
  if (!L) try {
    L = (await import("./projetosx.js")).default;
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
    guarda(im);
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
