import {
  Planta,
  dims
} from "./c_regras_encaixe.js";
import {
  esquenta
} from "./c_regras_energia.js";

// v2/js/regras/colocar.js
var limpa = ({ nota, porque, avisos, entra, ...n }) => n;
var mesmaVez = (a, b) => !!a && !!b && (a.classe === b.classe || (a.troca || a.cat) === (b.troca || b.cat));
function coloca(proj, estado, CAT, EX, o, { id, velho = null, alvo = null, c = null, sozinho = false } = {}) {
  const e = CAT[o];
  if (!e) return { erro: "Peça desconhecida." };
  const itens = estado.itens, resto = velho ? itens.filter((i) => i.id !== velho.id) : itens;
  const base = { id: velho?.id || id || o, o, c };
  if (e.pose0) base.pose = e.pose0;
  if (e.desl || esquenta(e)) base.on = false;
  const P0 = new Planta(proj, { ...estado, itens: resto.filter((i) => !velho || i.sobre !== velho.id) }, CAT, EX), cand = [];
  if (velho) {
    const ev = CAT[velho.o] || {}, mesmo = { ...base, x: velho.x, y: velho.y, z: velho.z, r: velho.r, ...velho.sobre ? { sobre: velho.sobre } : {}, ...velho.par ? { par: velho.par } : {} };
    if ((e.apoio === "chao" || !e.apoio) && (ev.apoio === "chao" || !ev.apoio)) {
      const h = (ev.dim || [0, 0, 0])[2] / 2, n2 = dims(e)[2] / 2, s = Math.sin(velho.r || 0), k = Math.cos(velho.r || 0), q = n2 - h;
      mesmo.x += s * q;
      mesmo.z += k * q;
      mesmo.y = 0;
      const w = dims(e)[0] / 2 * Math.abs(k) + n2 * Math.abs(s), d = dims(e)[0] / 2 * Math.abs(s) + n2 * Math.abs(k);
      mesmo.x = Math.max(w + 2e-3, Math.min(proj.W - w - 2e-3, mesmo.x));
      mesmo.z = Math.max(d + 2e-3, Math.min(proj.D - d - 2e-3, mesmo.z));
      cand.push(mesmo);
    } else if (e.apoio === ev.apoio) cand.push(mesmo);
  }
  if (alvo) {
    const n2 = { ...base, x: alvo.x, y: alvo.y || 0, z: alvo.z, r: 0 };
    if (e.apoio === "mesa") {
      const q = P0._pousa(n2, alvo.x, alvo.y, alvo.z);
      if (q) cand.push(q);
    } else {
      const a = P0.ajusta(n2, { perto: n2 });
      if (a) cand.push(a);
    }
  }
  for (const l of e.lugares || []) cand.push({ ...base, y: 0, ...l });
  if (e.sobreCook) {
    const b = resto.find((i) => CAT[i.o]?.cook);
    if (b) {
      const [u, w, g = 0] = CAT[b.o].cook, s = Math.sin(b.r || 0), k = Math.cos(b.r || 0);
      cand.unshift({ ...base, x: b.x + u * k + w * s, z: b.z - u * s + w * k, y: CAT[b.o].tampos[0].y, r: b.r + g, sobre: b.id });
    }
  }
  const toma = new Set(e.toma || []);
  let bom = null;
  const tenta = (n2) => {
    const fora2 = /* @__PURE__ */ new Set(), L = () => resto.filter((i) => !fora2.has(i.id));
    for (let v = 0; v < 9; v++) {
      const vivos = L().filter((i) => !(i.sobre && (fora2.has(i.sobre) || velho && i.sobre === velho.id)));
      const P = new Planta(proj, { ...estado, itens: [...vivos, n2] }, CAT, EX), t = P.testa(n2);
      if (t.ok) return { n: n2, fora: fora2 };
      const col = [...t.col || t.colide || []].filter((q) => vivos.some((i) => i.id === q));
      if (!col.length || t.motivos.some((m2) => m2.cod !== "colide")) return null;
      let m = 0;
      for (const q of col) {
        const i = vivos.find((x) => x.id === q), c2 = CAT[i.o] || {};
        if (toma.has(c2.classe) || velho && c2.apoio === "mesa" || toma.size && c2.apoio === "mesa") {
          fora2.add(q);
          m = 1;
        } else return null;
      }
      if (!m) return null;
    }
    return null;
  };
  for (const n2 of cand) {
    bom = tenta(n2);
    if (bom) break;
  }
  if (!bom) {
    const a = velho && P0.ajusta({ ...base, x: velho.x, y: velho.y, z: velho.z, r: velho.r }, { perto: velho }) || P0.ondeCabe(o)?.[0];
    if (!a) {
      const n2 = cand[0] || { ...base, x: proj.W / 2, y: 0, z: proj.D / 2, r: 0 }, m = new Planta(proj, { ...estado, itens: [...resto, n2] }, CAT, EX).testa(n2).motivos[0];
      return { erro: `${e.nome} não cabe: ${m ? m.txt : "falta espaço livre"}` };
    }
    bom = { n: { ...limpa(a), ...base }, fora: /* @__PURE__ */ new Set(), porque: a.porque };
  }
  const { n, fora } = bom;
  let lista = [...resto.filter((i) => !fora.has(i.id) && !(velho && i.sobre === velho.id) && !(i.sobre && fora.has(i.sobre))), n];
  const soltos = itens.filter((i) => i.id !== velho?.id && !lista.some((q) => q.id === i.id)), foi = [], guard = [];
  const saiu = soltos.filter((i) => toma.has(CAT[i.o]?.classe) || CAT[i.o]?.preso), volta = soltos.filter((i) => !saiu.includes(i));
  volta.sort((a, b) => (CAT[b.o]?.dim?.[1] || 0) - (CAT[a.o]?.dim?.[1] || 0));
  for (const i of volta) {
    const P = new Planta(proj, { ...estado, itens: lista }, CAT, EX), { sobre, ...s } = i;
    let q = P._pousa(s, i.x, (i.y || 0) + 0.02, i.z);
    if (q && (!q.sobre || !P.testa(q).ok)) q = null;
    if (!q) q = P.ondeCabe(i.o)?.find((z) => z.sobre && z.sobre !== "casa") || null;
    if (q) {
      lista = [...lista, { ...i, ...limpa(q), id: i.id, o: i.o }];
      foi.push(i);
    } else guard.push(i);
  }
  if (!sozinho && e.cook && !lista.some((i) => CAT[i.o]?.classe === "cooktop") && !lista.some((i) => CAT[i.o]?.classe === "fogao") && CAT.cook4) {
    const r = coloca(proj, { ...estado, itens: lista }, CAT, EX, "cook4", { id: "cooktop" });
    if (r.itens) lista = r.itens;
  }
  const nm = (L) => L.map((i) => CAT[i.o]?.nome || i.o);
  return { itens: lista, item: lista.find((i) => i.id === n.id), porque: bom.porque || "", saiu: nm(saiu), guardou: nm(guard) };
}

export {
  mesmaVez,
  coloca
};
