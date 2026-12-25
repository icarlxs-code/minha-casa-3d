import {
  GIRO,
  NOMEP,
  SOFA,
  classe,
  cm,
  dims,
  mt
} from "./c_regras_encaixe.js";

// v2/js/regras/parede.js
var NORM = { fun: [0, 1], dir: [-1, 0], tras: [0, -1], esq: [1, 0] };
var lat = (p) => p === "fun" || p === "tras";
var ELETRO = /* @__PURE__ */ new Set(["tv", "tela", "monitor", "pc", "console", "soundbar"]);
function ateRua(P, par, u) {
  const ext = new Set((P.p.furos || []).filter((f) => f.ext).map((f) => f.parede));
  if (!ext.size) return null;
  if (ext.has(par)) return 0;
  const { W, D } = P, viz = { fun: [["esq", u], ["dir", W - u]], tras: [["esq", u], ["dir", W - u]], esq: [["fun", u], ["tras", D - u]], dir: [["fun", u], ["tras", D - u]] }[par];
  let m = 1e9;
  for (const [q, d] of viz) {
    if (ext.has(q)) m = Math.min(m, d);
    else {
      const c = lat(q) ? W : D;
      m = Math.min(m, d + c);
    }
  }
  return m;
}
function parecer(P, it) {
  const e = P.CAT[it.o];
  if (!e || e.apoio !== "parede") return [];
  const k = classe(it.o, e), [w, h, d] = dims(e, it.pose), par = P.parede(it), u = lat(par) ? it.x : it.z, [nx, nz] = NORM[par], R = [], M = (cod, peso, txt) => R.push({ cod, peso, txt });
  const sofa = P.itens.find((i) => i.id !== it.id && SOFA.has(classe(i.o, P.CAT[i.o])));
  const fr = (q) => ({ f: (q.x - it.x) * nx + (q.z - it.z) * nz, l: Math.abs((q.x - it.x) * nz - (q.z - it.z) * nx) });
  if (k === "ar") {
    if (sofa) {
      const { f, l } = fr(sofa), ws = dims(P.CAT[sofa.o], sofa.pose)[0] / 2;
      if (f > 0.2 && f < 2.4 && l < w / 2 + ws * 0.6) M("vento", 3, `O vento cai direto em quem está no sofá, a ${mt(f)}. Isso resseca e incomoda para dormir.`);
    }
    const r = ateRua(P, par, u);
    if (r != null && r > 1.6) M("tubo", r > 3 ? 3 : 2, `Fica longe da rua: são uns ${mt(r)} de tubo pela parede, e o dreno precisa descer ${cm(r * 0.02)} nesse caminho.`);
    for (const i of P.itens) {
      const c = P.CAT[i.o], q2 = classe(i.o, c);
      if (!ELETRO.has(q2) || i.id === it.id) continue;
      const { f, l } = fr(i), wi = dims(c, i.pose)[0] / 2;
      if (f < 0.45 && l < w / 2 + wi && (i.y || 0) < it.y) {
        M("pinga", 3, `Fica bem em cima de: ${c.nome}. Se o dreno entupir, a água pinga no aparelho.`);
        break;
      }
    }
    const q = P.quadroLuz && P.quadroLuz();
    if (q && q.par === par && Math.abs(q.u - u) < w / 2 + q.w / 2 + 0.5) M("quadro", 2, "Fica colado no quadro de luz. Dreno e disjuntor não combinam: deixe pelo menos 50 cm.");
    for (const f of P.furos) {
      if (f.tipo !== "vao") continue;
      const op = { fun: "tras", tras: "fun", esq: "dir", dir: "esq" }[par];
      if (f.parede === op && u > f.a - 0.35 && u < f.b + 0.35) M("escapa", 2, `Sopra de frente para a ${f.nome}: o frio vai embora por ali e a conta sobe.`);
    }
    if (P.fixos.some((f) => f.id === "cortina") && par === "tras") M("cortina", 2, "A cortina fica no caminho do ar.");
    const L = lat(par) ? P.D : P.W;
    if (L < 1.8) M("curto", 1, "O ar bate na parede da frente e volta antes de refrescar.");
  }
  if (k === "tv" || k === "tela") {
    const op = { fun: "tras", tras: "fun", esq: "dir", dir: "esq" }[par], jan = P.furos.find((f) => f.tipo === "janela" && f.parede === op), jun = P.furos.find((f) => f.tipo === "janela" && f.parede === par);
    if (jan) M("reflexo", 1, "A janela fica de frente e reflete na tela durante o dia. Com a cortina fechada resolve.");
    if (jun) M("contraluz", 2, "A janela fica ao lado da tela: a claridade de fora cansa a vista.");
    if (sofa) {
      const { f, l } = fr(sofa), dx = it.x - sofa.x, dz = it.z - sofa.z, D = Math.hypot(dx, dz) || 1, cs = (Math.sin(sofa.r || 0) * dx + Math.cos(sofa.r || 0) * dz) / D;
      if (f < 0.3 || cs < 0.8) M("torto", 3, "O sofá não está virado para cá: quem senta precisa torcer o pescoço.");
      else if (l > f * 0.7) M("lado", 2, "Fica muito de lado para o sofá, e a imagem perde cor vista assim.");
      const pol = e.pol || w / 0.02214;
      if (f > 0.3 && f < pol * 0.0254 * 1.05) M("perto", 2, `O sofá fica a ${mt(f)}. Para ${Math.round(pol)} polegadas, o confortável começa em ${mt(pol * 0.0254 * 1.2)}.`);
    }
    if (it.y > 1.62) M("alta", 1, `O centro da tela fica a ${mt(it.y)} do chão. Sentado, o olho está a uns 1,10 m.`);
  }
  return R.sort((a, b) => b.peso - a.peso);
}
function naParedeEscolhida(P, it, par) {
  const e = P.CAT[it.o], k = classe(it.o, e), [w, h] = dims(e, it.pose), L = lat(par) ? P.W : P.D, ys = k === "ar" ? [P.teto - h / 2 - 0.15, P.teto - h / 2 - 0.06] : [it.y, e.y0, 1.4, 1.6].filter((y) => y != null);
  const tela = k === "tv" || k === "tela";
  let m = null;
  const tr = {};
  for (const [yi, y] of ys.entries()) for (let u = w / 2; u <= L - w / 2 + 1e-3; u += 0.05) {
    const n = P.naParede(it, par, u, y), t = P.testa(n);
    if (!t.ok) {
      const q = t.motivos[0], r = tr[q.cod] = tr[q.cod] || { n: 0, q };
      r.n += t.motivos.length === 1 ? 100 : 1;
      continue;
    }
    const c = parecer(P, n), v = c.reduce((s, x) => s + x.peso, 0) + yi * 0.6 + Math.abs(u - (tela && par === "fun" && P.p.painel ? P.p.painel.x : L / 2)) * (tela ? 2.5 : 0.15) + (t.avisos || []).length * 0.3;
    if (!m || v < m.v) m = { v, item: n, contra: c };
  }
  if (m) return m;
  const p = Object.values(tr).sort((a, b) => b.n - a.n)[0];
  return { item: null, contra: [], motivo: p ? p.q.txt : w > L ? `A peça tem ${mt(w)} e a parede só ${mt(L)}.` : "Não sobra um pedaço livre dessa parede." };
}
function paredes(P, it) {
  return Object.keys(GIRO).map((par) => ({ par, nome: NOMEP[par], ...naParedeEscolhida(P, it, par) }));
}

export {
  parecer,
  naParedeEscolhida,
  paredes
};
