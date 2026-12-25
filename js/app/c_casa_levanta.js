import {
  giroDe
} from "./c_banco_projetista.js";
import {
  ABERTO,
  COMODOS,
  carrega
} from "./c_ambientes_indice.js";
import {
  gPonto
} from "./c_casa_imovel.js";
import {
  CASA
} from "./c_casa_planta.js";

// v2/js/casa/levanta.js
var ESP = 0.15;
var lat = (q) => q === "fun" || q === "tras";
async function levanta(estado) {
  const im = ABERTO.im, R = [];
  for (const c of CASA) {
    const tem = COMODOS.some((q) => q.id === c.id);
    let amb = null;
    if (tem) try {
      amb = await carrega(c.id);
    } catch (e2) {
      console.warn("planta", c.id, e2.message);
    }
    const c0 = im && im.comodos.find((q) => im.id + "." + q.id === c.id), n = c0 ? (4 - giroDe(im, c0)) % 4 : 0, w = amb?.proj.W ?? c.W, d = amb?.proj.D ?? c.D;
    const ponto = (x, z) => {
      const p = gPonto(x, z, w, d, n);
      return [c.x + p[0], c.z + p[1]];
    }, rot = -n * Math.PI / 2, H = amb?.proj.H ?? c0?.H ?? im?.pe ?? 2.55;
    let F = (amb?.proj.furos || []).map((f) => ({ ...f }));
    if (!amb) F = c.vaos.map((v, i) => ({ id: "v" + i, parede: { f: "fun", t: "tras", e: "esq", d: "dir" }[v[0]], a: v[1], b: v[2], y0: 0, y1: 2.1, tipo: "porta" }));
    const furos = F.filter((f) => f.b - f.a > 0.1 && !(f.y0 > 1.3 && f.y1 - f.y0 < 0.3)).map((f) => {
      const L = lat(f.parede) ? w : d, rc = f.rec || 0, P = (u, k = rc) => f.parede === "fun" ? [u, k] : f.parede === "tras" ? [u, d - k] : f.parede === "esq" ? [k, u] : [w - k, u], a = ponto(...P(f.a)), b = ponto(...P(f.b)), m = ponto(...P(L / 2, 0)), o = ponto(w / 2, d / 2), nx = m[0] - o[0], nz = m[1] - o[1], l = Math.hypot(nx, nz);
      return { ...f, p: a, q: b, n: [Math.round(nx / l), Math.round(nz / l)] };
    });
    const e = amb ? estado(c.id, amb) : null, CAT = amb?.lib.CAT || {}, itens = (e?.itens || []).filter((i) => CAT[i.o]).map((i) => {
      const k = CAT[i.o], P = k.poses?.[i.pose]?.dim || k.dim || [0.1, 0.1, 0.1], q = k.centro || [0, 0, 0], r = i.r || 0, s = Math.sin(r), v = Math.cos(r);
      void q;
      const par = k.apoio === "parede", cx = i.x + (par ? s * P[2] / 2 : 0), cz = i.z + (par ? v * P[2] / 2 : 0), p = ponto(cx, cz);
      return { i, c: k, x: p[0], z: p[1], y: i.y || 0, r: r + rot, w: P[0], h: P[1], d: P[2] };
    });
    R.push({ id: c.id, nome: c.nome, x: c.x, z: c.z, W: c.W, D: c.D, H, area: c.W * c.D, ponto, rot, amb, e, furos, itens, blocos: (amb?.proj.blocos || []).map((b) => b.x0 === void 0 ? null : [ponto(b.x0, b.z0), ponto(b.x1, b.z1), b.h]).filter(Boolean), tom: c.t, luz: c.luz, w, d });
  }
  const T = [];
  for (const c of R) for (const f of c.furos) {
    const m = [(f.p[0] + f.q[0]) / 2, (f.p[1] + f.q[1]) / 2], ig = T.find((t) => t.c !== c && Math.hypot(t.m[0] - m[0], t.m[1] - m[1]) < 0.42 && Math.abs(t.f.n[0]) === Math.abs(f.n[0]));
    if (ig) {
      ig.f.abre ||= f.abre;
      f.gemea = true;
      f.par = ig.f;
      ig.f.par = f;
    } else T.push({ f, c, m });
  }
  return { im, R, x0: Math.min(...R.map((c) => c.x)), z0: Math.min(...R.map((c) => c.z)), x1: Math.max(...R.map((c) => c.x + c.W)), z1: Math.max(...R.map((c) => c.z + c.D)) };
}

export {
  ESP,
  levanta
};
