import {
  carrega
} from "./c_nucleo_acervo.js";
import {
  MEDIA,
  linear
} from "./c_nucleo_shader.js";

// v2/js/pecas/reais.js
Object.assign(MEDIA, { n_cascalho: [169, 155, 136], n_filete: [163, 156, 148], n_empilhada: [186, 150, 125], n_casca: [165, 158, 143], n_seixo: [169, 156, 141], n_terra: [189, 148, 98], n_rocha: [164, 156, 146], peixes: [150, 130, 100], vinhos: [200, 200, 200] });
var reais = async (...ids) => Object.fromEntries(await Promise.all(ids.map(async (i) => [i, await carrega(i)])));
var media = (a) => {
  if (a._m) return a._m;
  const C = a.luz.C, m = [0, 0, 0];
  for (let i = 0; i < C.length; i++) m[i % 3] += C[i] * 3 / C.length;
  return a._m = m;
};
function pele(a, { tinge = null, f = 1, ...o } = {}) {
  let cor = a.cor ? [a.cor[0], a.cor[1], a.cor[2]] : [1, 1, 1];
  if (tinge) {
    const t = linear(tinge), m = media(a);
    cor = cor.map((c, i) => c * (1 - f) + f * t[i] / Math.max(0.03, m[i]));
  }
  const r = { cor, rug: a.rug ?? 1, met: a.met ?? 0, abo: a.tex, ...o };
  if (a.alfa !== "OPAQUE") {
    r.folha = 1;
    r.dupla = 1;
  }
  return r;
}
function foto(n, hex, esc, o = {}) {
  const t = linear(hex), m = MEDIA[n].map((x) => (x / 255) ** 2.2);
  return { tex: n, cor: t.map((x, i) => x / m[i]), esc: Array.isArray(esc) ? esc : [esc, esc], rug: 1, nor: 1, ...o };
}
var Relevo = class {
  constructor(W, D, f, c = 8e-3) {
    this.c = c;
    this.nx = Math.ceil(W / c) + 1;
    this.nz = Math.ceil(D / c) + 1;
    this.x0 = -W / 2;
    this.z0 = -D / 2;
    this.h = new Float32Array(this.nx * this.nz);
    for (let j = 0; j < this.nz; j++) for (let i = 0; i < this.nx; i++) this.h[j * this.nx + i] = f(this.x0 + i * c, this.z0 + j * c);
  }
  soma(a, s, [x, y, z], ry = 0) {
    const p = a.geo.attributes.position, I = a.geo.index, C = Math.cos(ry), S = Math.sin(ry), sc = Array.isArray(s) ? s : [s, s, s], V = (i) => {
      const X = p.getX(i) * sc[0], Z = p.getZ(i) * sc[2];
      return [x + X * C + Z * S, y + p.getY(i) * sc[1], z - X * S + Z * C];
    };
    for (let t = 0; t < I.count; t += 3) {
      const q = [V(I.getX(t)), V(I.getX(t + 1)), V(I.getX(t + 2))], L = Math.max(Math.hypot(q[0][0] - q[1][0], q[0][2] - q[1][2]), Math.hypot(q[2][0] - q[1][0], q[2][2] - q[1][2])), n = Math.max(1, Math.ceil(L / this.c));
      for (let i = 0; i <= n; i++) for (let j = 0; j <= n - i; j++) {
        const u = i / n, v = j / n, w = 1 - u - v, X = q[0][0] * w + q[1][0] * u + q[2][0] * v, Y = q[0][1] * w + q[1][1] * u + q[2][1] * v, Z = q[0][2] * w + q[1][2] * u + q[2][2] * v, k = Math.round((Z - this.z0) / this.c) * this.nx + Math.round((X - this.x0) / this.c);
        if (X >= this.x0 && Z >= this.z0 && k >= 0 && k < this.h.length && Y > this.h[k]) this.h[k] = Y;
      }
    }
  }
  em(x, z, r = 0.012) {
    let m = 0, n = 0;
    const k = Math.max(1, Math.round(r / this.c)), I = Math.round((x - this.x0) / this.c), J = Math.round((z - this.z0) / this.c);
    for (let j = -k; j <= k; j++) for (let i = -k; i <= k; i++) {
      const a = I + i, b = J + j;
      if (a < 0 || b < 0 || a >= this.nx || b >= this.nz) continue;
      m += this.h[b * this.nx + a];
      n++;
    }
    return n ? m / n : 0;
  }
};

export {
  reais,
  pele,
  foto,
  Relevo
};
