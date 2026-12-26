import {
  MAT,
  comMats
} from "./c_pecas_vida.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import {
  CAM
} from "./c_luz_motor.js";

// v2/js/comodo/casca.js
var fechaCom = (m, mats = {}) => {
  const c = comMats(mats);
  const p = m.fecha(c.cores);
  p.mats = c.mats;
  return p;
};
function criaCasca(S) {
  const { W, D, H, HL = H + 0.05, e = 0.132, desl = [0, 0] } = S;
  const PAREDES = { fun: { o: [0, 0, 0], u: [W, 0, 0], n: [0, 0, 1], l: W }, dir: { o: [W, 0, 0], u: [0, 0, D], n: [-1, 0, 0], l: D }, tras: { o: [W, 0, D], u: [-W, 0, 0], n: [0, 0, -1], l: W }, esq: { o: [0, 0, D], u: [0, 0, -D], n: [1, 0, 0], l: D } };
  const vira = (q) => q === "tras" || q === "esq";
  const furosDe = (q) => S.furos.filter((f) => f.parede === q && !f.rec).map((f) => {
    const L = PAREDES[q].l, [a, b] = vira(q) ? [L - f.b, L - f.a] : [f.a, f.b];
    return [a, f.y0 || 0, b, f.y1];
  });
  const uvDe = (q) => q === "fun" || q === "tras" ? (p) => [p[0], H - p[1]] : (p) => [p[2], H - p[1]];
  function parede(q, mat, op = {}) {
    const P = PAREDES[q], m = new Molde("par_" + q), uvm = uvDe(q);
    const T = (q2) => (S.blocos || []).filter((b) => !b.canto && encosta(b, q2)).map((b) => {
      const l = PAREDES[q2].l, [a, c] = q2 === "fun" || q2 === "tras" ? [b.x0, b.x1] : [b.z0, b.z1], [i, j] = vira(q2) ? [l - c, l - a] : [a, c];
      return [i, 0, j, b.h || HL];
    }), X = T(q);
    m.plano("t", P.o, P.u, [0, H, 0], { res: 0.034, furos: [...furosDe(q), ...X.map((f) => [f[0], 0, f[2], Math.min(H, f[3])])], uvm });
    if (HL > H + 0.012) m.plano("t", [P.o[0], H, P.o[2]], P.u, [0, HL - H, 0], { res: 0.05, uvm, furos: X.filter((f) => f[3] > H).map((f) => [f[0], 0, f[2], HL - H]) });
    return fechaCom(m, { t: mat || MAT.branco, ...op });
  }
  function piso(mat) {
    const m = new Molde("piso");
    m.plano("t", [0, 0, D], [W, 0, 0], [0, 0, -D], { res: 0.026, furos: (S.blocos || []).filter((b) => !b.canto && !b.h).map((b) => [b.x0, D - b.z1, b.x1, D - b.z0]), camada: CAM.PISO, uvm: (p) => [p[0] + desl[0], p[2] + desl[1]] });
    return fechaCom(m, { t: mat || MAT.piso });
  }
  function rodape(o = {}) {
    const { h = 0.09, e: es = 0.01, mat = "rodape", tipo = "reto" } = o;
    const m = new Molde("rodape");
    if (tipo === "sem" || h <= 0) {
      m.face(mat, [0, -0.02, 0], [0.01, 0, 0], [0, 5e-3, 0], { nu: 1, nv: 1 });
      return fechaCom(m, o.mats || {});
    }
    const pf = tipo === "reto" ? [[es, 0], [es, h - 2e-3], [es - 2e-3, h], [0, h]] : tipo === "frisado" ? [[es, 0], [es, h * 0.62], [es - 3e-3, h * 0.64], [es - 3e-3, h * 0.7], [es, h * 0.72], [es, h * 0.88], [es - 4e-3, h * 0.95], [es - 8e-3, h], [0, h]] : [[es, 0], [es, h * 0.8], [es - 2e-3, h * 0.88], [es - 6e-3, h * 0.95], [es - 0.01, h], [0, h]], g = [[es, 0], [es, h], [0, h]];
    const sem = [...S.semRodape || [], ...o.sem || []], V = { fun: (u) => [u, 0], dir: (u) => [W, u], tras: (u) => [W - u, D], esq: (u) => [0, D - u] };
    for (const q of ["fun", "dir", "tras", "esq"]) {
      if (sem.includes(q)) continue;
      const L = PAREDES[q].l, F = [...furosDe(q).filter((f) => f[1] < 0.05).map((f) => [f[0] - (S.guarn || 0), f[2] + (S.guarn || 0)]), ...tapa(q).map((f) => [f[0], f[2]])].sort((a, b) => a[0] - b[0]);
      let u = 0;
      for (const f of [...F, [L, L]]) {
        if (f[0] - u > 0.012) m.perfil(mat, pf, [V[q](u), V[q](f[0])], 0, { pg: g, L: 0.2 });
        u = Math.max(u, f[1]);
      }
    }
    if (sem.length < 4) for (const b of S.blocos || []) for (const [p, d, q] of faces(b)) {
      const L = Math.hypot(...d), F = furosNa(b, p, d, q).filter((f) => f[1] < 0.05).sort((a, b2) => a[0] - b2[0]);
      let u = 0;
      for (const f of [...F, [L + (S.guarn || 0), 0, 0]]) {
        const f0 = f[0] - (S.guarn || 0);
        if (f0 - u > 0.012) m.perfil(mat, pf, [[p[0] + d[0] * u / L, p[1] + d[1] * u / L], [p[0] + d[0] * f0 / L, p[1] + d[1] * f0 / L]], 0, { pg: g, L: 0.2 });
        u = Math.max(u, f[2] + (S.guarn || 0));
      }
    }
    return fechaCom(m, o.mats || {});
  }
  const encosta = (b, q) => q === "fun" ? b.z0 < 0.01 : q === "tras" ? b.z1 > D - 0.01 : q === "esq" ? b.x0 < 0.01 : b.x1 > W - 0.01;
  const faces = (b) => {
    if (b.canto) {
      const { a, b: c } = b, P = { fe: [[a, 0], [0, c]], fd: [[W, c], [W - a, 0]], td: [[W - a, D], [W, D - c]], te: [[0, D - c], [a, D]] }[b.canto];
      return [[P[1], [P[0][0] - P[1][0], P[0][1] - P[1][1]], b.canto[0] === "f" ? "fun" : "tras"]];
    }
    const L = [];
    if (!encosta(b, "fun")) L.push([[b.x1, b.z0], [b.x0 - b.x1, 0], "tras"]);
    if (!encosta(b, "tras")) L.push([[b.x0, b.z1], [b.x1 - b.x0, 0], "fun"]);
    if (!encosta(b, "esq")) L.push([[b.x0, b.z0], [0, b.z1 - b.z0], "dir"]);
    if (!encosta(b, "dir")) L.push([[b.x1, b.z1], [0, b.z0 - b.z1], "esq"]);
    return L;
  };
  const furosNa = (b, p, d, q) => b.canto ? [] : S.furos.filter((f) => f.rec && f.parede === q && Math.abs({ fun: b.z1, tras: D - b.z0, esq: b.x1, dir: W - b.x0 }[q] - f.rec) < 0.03).map((f) => {
    const s = Math.abs(d[0]) > Math.abs(d[1]), i = s ? 0 : 1, sg = Math.sign(d[i]), A = (f.a - p[i]) * sg, B = (f.b - p[i]) * sg;
    return [Math.min(A, B), f.y0 || 0, Math.max(A, B), f.y1];
  }).filter((f) => f[0] > -0.03 && f[2] < Math.hypot(...d) + 0.03);
  function bloco(mat) {
    const m = new Molde("bloco");
    for (const b of S.blocos || []) {
      const h = b.h || HL;
      for (const [p, u, q] of faces(b)) {
        const s = Math.abs(u[0]) > Math.abs(u[1]);
        m.plano(q, [p[0], 0, p[1]], [u[0], 0, u[1]], [0, h, 0], { res: 0.04, furos: furosNa(b, p, u, q), uvm: s ? (k) => [k[0], H - k[1]] : (k) => [k[2], H - k[1]] });
      }
      if (b.h && !b.canto) m.plano("fun", [b.x0, h, b.z1], [b.x1 - b.x0, 0, 0], [0, 0, b.z0 - b.z1], { res: 0.05 });
    }
    return fechaCom(m, mat);
  }
  const tapa = (q) => (S.blocos || []).filter((b) => !b.canto ? encosta(b, q) : { fun: /^f/, tras: /^t/, esq: /e$/, dir: /d$/ }[q].test(b.canto)).map((b) => {
    const L = PAREDES[q].l, lat = q === "fun" || q === "tras";
    let a, c;
    if (b.canto) {
      const m = lat ? b.a : b.b, ini = lat ? /e$/.test(b.canto) : /^f/.test(b.canto);
      [a, c] = ini ? [0, m] : [L - m, L];
    } else [a, c] = lat ? [b.x0, b.x1] : [b.z0, b.z1];
    return vira(q) ? [L - c, 0, L - a, 1] : [a, 0, c, 1];
  });
  const GIRO = { fun: 0, dir: -Math.PI / 2, tras: Math.PI, esq: Math.PI / 2 };
  const noVao = (m, f, fn) => {
    const u = (f.a + f.b) / 2, y = f.y0 || 0, c = f.rec || 0, p = f.parede === "fun" ? [u, y, c] : f.parede === "tras" ? [u, y, D - c] : f.parede === "esq" ? [c, y, u] : [W - c, y, u];
    m.em(...p, () => fn(f.b - f.a, f.y1 - (f.y0 || 0)), [0, GIRO[f.parede], 0]);
  };
  const requadro = (m, w, h, { par = "branco", baixo = null, es = e, sobra = 4e-3 } = {}) => {
    m.face(par, [-w / 2, 0, 0], [0, 0, -es], [0, h, 0], { L: 0.2 });
    m.face(par, [w / 2, 0, -es], [0, 0, es], [0, h, 0], { L: 0.2 });
    m.face(par, [-w / 2, h, 0], [0, 0, -es], [w, 0, 0], { L: 0.2 });
    if (baixo) m.caixa(baixo, [w, 0.012, es + 0.02], [0, 4e-3, -es / 2 + sobra], { r: 2e-3 });
  };
  return { S, PAREDES, bloco, parede, piso, rodape, noVao, requadro, furosDe, GIRO, fechaCom };
}

export {
  fechaCom,
  criaCasca
};
