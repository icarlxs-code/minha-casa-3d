import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Euler,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Matrix3,
  Matrix4,
  Path,
  Quaternion,
  Shape,
  ShapeUtils,
  Vector3
} from "./c_build_three.module.js";

// v2/js/nucleo/malha.js
var V = (x, y, z) => new Vector3(x, y, z);
var _v = V(0, 0, 0);
var _n = V(0, 0, 0);
var _m3 = new Matrix3();
var alea = (s = 1) => {
  let a = s * 2654435761 >>> 0 || 1;
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
var Lista = class {
  constructor(T, n) {
    this.a = new T(n);
    this.n = 0;
  }
  push(...v) {
    this.cabe(v.length);
    for (const x of v) this.a[this.n++] = x;
  }
  cabe(k) {
    if (this.n + k > this.a.length) {
      const b = new this.a.constructor(Math.max(this.a.length * 2, this.n + k));
      b.set(this.a);
      this.a = b;
    }
  }
  fim() {
    return this.a.slice(0, this.n);
  }
};
var Molde = class _Molde {
  // oficina: o operário grava cada malha pronta; aqui a mesma receita roda 'oca' e só recebe o resultado
  static banco = null;
  static grava = null;
  static origem = null;
  static antes = null;
  constructor(id, semente = 7) {
    this.id = id;
    this.g = /* @__PURE__ */ new Map();
    this.gP = [];
    this.gV = [];
    this.gN = [];
    this.gT = [];
    this.gC = [];
    this.gF = [];
    this.gR = [];
    this.rec = 0;
    this.grades = [];
    this.luzes = [];
    this.m = new Matrix4();
    this.pilha = [];
    this.rnd = alea(semente);
    this.L = 0.13;
    this.auto = 0;
    this.planos = [];
    this.nos = /* @__PURE__ */ new Map();
    if (_Molde.origem) this.m.makeTranslation(..._Molde.origem);
    this.noAt = null;
    this.oco = !!_Molde.banco && _Molde.banco.some((r) => r.id === id);
  }
  // peça móvel dentro da peça (pás, porta, gaveta...). pivô em metros no espaço atual
  no(nome, pivo, f, { filhoDe = null } = {}) {
    _v.set(...pivo).applyMatrix4(this.m);
    const a = this.noAt;
    this.nos.set(nome, { p: [_v.x, _v.y, _v.z], pai: filhoDe || a || null });
    this.noAt = nome;
    this.em(...pivo, f);
    this.noAt = a;
    return this;
  }
  grupo(mat0) {
    const mat = this.noAt ? mat0 + "@" + this.noAt : mat0;
    let g = this.g.get(mat);
    if (!g) this.g.set(mat, g = { P: new Lista(Float32Array, 3072), N: new Lista(Float32Array, 3072), U: new Lista(Float32Array, 2048), I: new Lista(Uint32Array, 6144), R: new Lista(Uint32Array, 3072), W: new Lista(Float32Array, 3072) });
    return g;
  }
  em(x, y, z, f, rot, esc) {
    this.pilha.push(this.m.clone());
    const q = new Quaternion();
    if (rot) q.setFromEuler(new Euler(rot[0] || 0, rot[1] || 0, rot[2] || 0, "YXZ"));
    this.m.multiply(new Matrix4().compose(V(x, y, z), q, esc ? V(...esc) : V(1, 1, 1)));
    f(this);
    this.m = this.pilha.pop();
    return this;
  }
  _vd(g, p, n, u, v, r, w) {
    _v.set(p[0], p[1], p[2]).applyMatrix4(this.m);
    _n.set(n[0], n[1], n[2]).applyMatrix3(this._nm).normalize();
    g.P.push(_v.x, _v.y, _v.z);
    g.N.push(_n.x, _n.y, _n.z);
    g.U.push(u, v);
    if (r) {
      g.R.push(r[0], r[1], r[2]);
      g.W.push(w[0], w[1], w[2]);
    } else {
      g.R.push(4294967295, 0, 0);
      g.W.push(0, 0, 0);
      this.auto++;
      if (this.frente) {
        _v.set(...this.frente).applyMatrix3(this._nm).normalize();
        (g.fr ||= /* @__PURE__ */ new Map()).set(g.R.n / 3 - 1, [_v.x * 0.8 + _n.x * 0.2, _v.y * 0.8 + _n.y * 0.2, _v.z * 0.8 + _n.z * 0.2]);
      }
    }
    return g.P.n / 3 - 1;
  }
  _ini() {
    this._nm = new Matrix3().getNormalMatrix(this.m);
  }
  _rec(p, v, n) {
    _v.set(...p).applyMatrix4(this.m);
    this.gP.push(_v.x, _v.y, _v.z);
    _v.set(...v).applyMatrix4(this.m);
    this.gV.push(_v.x, _v.y, _v.z);
    _n.set(...n).applyMatrix3(this._nm).normalize();
    this.gN.push(_n.x, _n.y, _n.z);
    this.gR.push(this.rec);
    return this.gP.length / 3 - 1;
  }
  _tri(a, b, c, mat, fl = 0) {
    this.gT.push(a, b, c);
    this.gC.push(mat);
    this.gF.push(fl);
  }
  // face plana com malha: o canto, u e v vetores; normal = u x v
  face(mat, o, u, v, { nu, nv, L = this.L, gi = true, uv = [0, 0], eu = 1, ev = 1, troca = false, fl = 0, inset = 0.012 } = {}) {
    if (this.oco) {
      return this;
    }
    this._ini();
    const lu = Math.hypot(...u), lv = Math.hypot(...v);
    nu ??= Math.max(1, Math.ceil(lu / L - 0.2));
    nv ??= Math.max(1, Math.ceil(lv / L - 0.2));
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n);
    n[0] /= l;
    n[1] /= l;
    n[2] /= l;
    const g = this.grupo(mat);
    const R = [], D = [];
    const iu = Math.min(0.25, inset / lu * nu) / nu, iv = Math.min(0.25, inset / lv * nv) / nv;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const s = i / nu, t = j / nv, p = [0, 1, 2].map((k) => o[k] + u[k] * s + v[k] * t);
      let r = null;
      if (gi) {
        const a = i === 0 ? iu : i === nu ? 1 - iu : s, b = j === 0 ? iv : j === nv ? 1 - iv : t;
        r = this._rec([0, 1, 2].map((k) => o[k] + u[k] * a + v[k] * b), p, n);
        R.push(r);
      }
      const U = uv[0] + s * lu * eu, W = uv[1] + t * lv * ev;
      D.push(this._vd(g, p, n, troca ? W : U, troca ? U : W, gi ? [r, r, r] : null, [1, 0, 0]));
    }
    const w = nu + 1;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = j * w + i, b = a + 1, c = a + w + 1, d = a + w;
      if (i + j & 1) {
        g.I.push(D[a], D[b], D[c], D[a], D[c], D[d]);
        if (gi) {
          this._tri(R[a], R[b], R[c], mat, fl);
          this._tri(R[a], R[c], R[d], mat, fl);
        }
      } else {
        g.I.push(D[a], D[b], D[d], D[b], D[c], D[d]);
        if (gi) {
          this._tri(R[a], R[b], R[d], mat, fl);
          this._tri(R[b], R[c], R[d], mat, fl);
        }
      }
    }
    return this;
  }
  // caixa chanfrada. faces: string com as faces desejadas ex. 'xXyYzZ' (minúsculo = lado negativo)
  caixa(mat, [w, h, d], [x, y, z] = [0, 0, 0], { r = 3e-3, s = 2, L = this.L, gi = true, faces = "xXyYzZ", veio = "auto", base = false, fl = 0, uvz = null, Ld = 0, disp = null } = {}) {
    if (this.oco) {
      if (!uvz) {
        this.rnd();
        this.rnd();
      }
      return this;
    }
    this._ini();
    if (base) y += h / 2;
    r = Math.min(r, w * 0.49, h * 0.49, d * 0.49);
    const H = [w / 2, h / 2, d / 2], In = [H[0] - r, H[1] - r, H[2] - r];
    const g = this.grupo(mat);
    if (veio === "auto") veio = w >= h && w >= d ? "x" : h >= d ? "y" : "z";
    const vz = "xyz".indexOf(veio);
    const ox = uvz ? uvz[0] : this.rnd() * 3, oy = uvz ? uvz[1] : this.rnd() * 3;
    const eixos = [["x", 0, 2, 1, -1], ["X", 0, 2, 1, 1], ["y", 1, 0, 2, -1], ["Y", 1, 0, 2, 1], ["z", 2, 0, 1, -1], ["Z", 2, 0, 1, 1]];
    for (const [nm, e, a, b, sg] of eixos) {
      if (!faces.includes(nm)) continue;
      const La = 2 * H[a], Lb = 2 * H[b];
      const na = Math.max(1, Math.ceil(La / L - 0.25)), nb = Math.max(1, Math.ceil(Lb / L - 0.25));
      const linha = (H_, I_, n) => {
        const q = [];
        for (let k = s; k >= 1; k--) q.push(-I_ - r * Math.tan(k / s * Math.PI / 4));
        for (let k = 0; k <= n; k++) q.push(-I_ + 2 * I_ * k / n);
        for (let k = 1; k <= s; k++) q.push(I_ + r * Math.tan(k / s * Math.PI / 4));
        return r > 1e-5 && s > 0 ? q : q.slice(s, q.length - s);
      };
      const A = linha(H[a], In[a], Ld ? Math.max(na, Math.ceil(2 * In[a] / Ld)) : na), B = linha(H[b], In[b], Ld ? Math.max(nb, Math.ceil(2 * In[b] / Ld)) : nb);
      const R = [];
      const N0 = [0, 0, 0];
      N0[e] = sg;
      const cen = [x, y, z];
      if (gi) for (let j = 0; j <= nb; j++) for (let i = 0; i <= na; i++) {
        const f = [0, 0, 0], p = [0, 0, 0];
        f[e] = p[e] = sg * H[e];
        const ca = -H[a] + La * i / na, cb = -H[b] + Lb * j / nb, ia = Math.min(0.012, La * 0.2), ib = Math.min(0.012, Lb * 0.2);
        f[a] = ca;
        f[b] = cb;
        p[a] = i === 0 ? ca + ia : i === na ? ca - ia : ca;
        p[b] = j === 0 ? cb + ib : j === nb ? cb - ib : cb;
        R.push(this._rec(p.map((q, k) => q + cen[k]), f.map((q, k) => q + cen[k]), N0));
      }
      const vira = (a === 2 ? b === 1 ? -1 : 1 : a === 0 && b === 2 ? -1 : 1) * sg;
      if (gi) for (let j = 0; j < nb; j++) for (let i = 0; i < na; i++) {
        const q = j * (na + 1) + i, b1 = q + 1, c1 = q + na + 2, d1 = q + na + 1;
        const t = vira > 0 ? [q, b1, c1, q, c1, d1] : [q, c1, b1, q, d1, c1];
        this._tri(R[t[0]], R[t[1]], R[t[2]], mat, fl);
        this._tri(R[t[3]], R[t[4]], R[t[5]], mat, fl);
      }
      const D = [];
      for (const vb of B) for (const va of A) {
        const q = [0, 0, 0];
        q[e] = sg * H[e];
        q[a] = va;
        q[b] = vb;
        const c = q.map((t, k) => Math.max(-In[k], Math.min(In[k], t)));
        let n = q.map((t, k) => t - c[k]);
        let l = Math.hypot(...n);
        if (l < 1e-9) {
          n = N0.slice();
          l = 1;
        }
        n = n.map((t) => t / l);
        let p = r > 1e-5 ? c.map((t, k) => t + n[k] * r) : q;
        const p0 = p;
        if (disp) {
          const ep = 2e-3, f = (X, Y, Z) => disp(X, Y, Z, n);
          const d0 = f(...p), gx = (f(p[0] + ep, p[1], p[2]) - f(p[0] - ep, p[1], p[2])) / (2 * ep), gy = (f(p[0], p[1] + ep, p[2]) - f(p[0], p[1] - ep, p[2])) / (2 * ep), gz = (f(p[0], p[1], p[2] + ep) - f(p[0], p[1], p[2] - ep)) / (2 * ep), gn = gx * n[0] + gy * n[1] + gz * n[2];
          p = p.map((t, k) => t + n[k] * d0);
          const m = [n[0] - gx + gn * n[0], n[1] - gy + gn * n[1], n[2] - gz + gn * n[2]], lm = Math.hypot(...m);
          n = m.map((t) => t / lm);
        }
        let rr = null, ww = null;
        if (gi) {
          const fa = Math.max(0, Math.min(na - 1e-5, (p0[a] + H[a]) / La * na)), fb = Math.max(0, Math.min(nb - 1e-5, (p0[b] + H[b]) / Lb * nb)), i = fa | 0, j = fb | 0, u = fa - i, v = fb - j, q0 = j * (na + 1) + i;
          if (u >= v) {
            rr = [R[q0], R[q0 + 1], R[q0 + na + 2]];
            ww = [1 - u, u - v, v];
          } else {
            rr = [R[q0], R[q0 + na + 2], R[q0 + na + 1]];
            ww = [1 - v, u, v - u];
          }
        }
        let U, W;
        if (vz === a) {
          U = p[a];
          W = p[b];
        } else if (vz === b) {
          U = p[b];
          W = p[a];
        } else {
          U = p[a];
          W = p[b];
        }
        D.push(this._vd(g, p.map((t, k) => t + cen[k]), n, U + ox + (e === 0 ? 0.37 : 0), W + oy + e * 0.61 + (sg > 0 ? 0.23 : 0), rr, ww));
      }
      const wA = A.length;
      for (let j = 0; j < B.length - 1; j++) for (let i = 0; i < wA - 1; i++) {
        const q = j * wA + i, b1 = q + 1, c1 = q + wA + 1, d1 = q + wA;
        if (vira > 0) g.I.push(D[q], D[b1], D[c1], D[q], D[c1], D[d1]);
        else g.I.push(D[q], D[c1], D[b1], D[q], D[d1], D[c1]);
      }
    }
    return this;
  }
  // sólido de revolução: perfil [[raio,y]...] de baixo para cima (lado de fora)
  revolve(mat, perfil, { seg = 48, gs = 12, suave = 40, gi = true, L = this.L, arco = Math.PI * 2, fl = 0, uvr = null } = {}) {
    if (this.oco) {
      return this;
    }
    this._ini();
    const g = this.grupo(mat);
    const n = perfil.length, cs = Math.cos(suave * Math.PI / 180);
    const nn = [];
    for (let i = 0; i < n - 1; i++) {
      const dx = perfil[i + 1][0] - perfil[i][0], dy = perfil[i + 1][1] - perfil[i][1], l = Math.hypot(dx, dy) || 1;
      nn.push([dy / l, -dx / l]);
    }
    let ac = 0;
    const cad = [];
    for (let i = 0; i < n; i++) {
      const a = nn[i - 1], b = nn[i];
      if (i) ac += Math.hypot(perfil[i][0] - perfil[i - 1][0], perfil[i][1] - perfil[i - 1][1]);
      if (a && b && a[0] * b[0] + a[1] * b[1] > cs) {
        const m = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...m);
        cad.push({ p: perfil[i], n: [m[0] / l, m[1] / l], v: ac, q: 0 });
      } else {
        if (a) cad.push({ p: perfil[i], n: a, v: ac, q: 0 });
        if (b) cad.push({ p: perfil[i], n: b, v: ac, q: 1 });
      }
    }
    const rm = uvr ?? Math.max(...perfil.map((p) => p[0]));
    const D = [];
    for (let i = 0; i <= seg; i++) {
      const t = i / seg * arco, c = Math.cos(t), s = Math.sin(t);
      D.push(cad.map((k) => this._vd(g, [k.p[0] * c, k.p[1], -k.p[0] * s], [k.n[0] * c, k.n[1], -k.n[0] * s], t * rm, k.v, null)));
    }
    for (let i = 0; i < seg; i++) for (let j = 0; j < cad.length - 1; j++) {
      if (cad[j + 1].q === 1 && cad[j + 1].p === cad[j].p) continue;
      const a = D[i][j], b = D[i + 1][j], c = D[i + 1][j + 1], d = D[i][j + 1];
      if (cad[j].p[0] > 1e-6) g.I.push(a, b, c);
      if (cad[j + 1].p[0] > 1e-6) g.I.push(a, c, d);
    }
    if (gi) {
      const q = [perfil[0]];
      let ult = perfil[0];
      for (let i = 1; i < n; i++) {
        const p = perfil[i];
        const d = Math.hypot(p[0] - ult[0], p[1] - ult[1]);
        if (d > L * 0.45 || i === n - 1) {
          const k = Math.max(1, Math.ceil(d / L - 0.3));
          for (let z = 1; z <= k; z++) q.push([ult[0] + (p[0] - ult[0]) * z / k, ult[1] + (p[1] - ult[1]) * z / k]);
          ult = p;
        }
      }
      const fp = 1 / Math.cos(Math.PI / gs * 0.7);
      for (let j = 0; j < q.length - 1; j++) {
        const A = q[j], B = q[j + 1], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy);
        if (l < 1e-6) continue;
        const nr = dy / l, ny = -dx / l;
        const R = [];
        for (let i = 0; i < gs; i++) {
          const t = (i + 0.5) / gs * arco, c = Math.cos(t), s = Math.sin(t);
          for (const [K, o] of [[A, 0.12], [B, 0.88]]) {
            const r = A[0] + dx * o, y = A[1] + dy * o;
            R.push(this._rec([Math.max(r, 1e-3) * c, y, -Math.max(r, 1e-3) * s], [K[0] * fp * c, K[1], -K[0] * fp * s], [nr * c, ny, -nr * s]));
          }
        }
        for (let i = 0; i < gs - (arco < 6.28 ? 1 : 0); i++) {
          const a = R[i * 2], b = R[(i + 1) % gs * 2], c = R[(i + 1) % gs * 2 + 1], d = R[i * 2 + 1];
          if (A[0] > 1e-6) this._tri(a, b, c, mat, fl);
          if (B[0] > 1e-6) this._tri(a, c, d, mat, fl);
        }
      }
    }
    return this;
  }
  cilindro(mat, r, h, { y = 0, b = 2e-3, ...o } = {}) {
    b = Math.min(b, r * 0.4, h * 0.4);
    const p = [[0, y], [r - b, y], [r - b * 0.3, y + b * 0.3], [r, y + b], [r, y + h - b], [r - b * 0.3, y + h - b * 0.3], [r - b, y + h], [0, y + h]];
    return this.revolve(mat, p, { suave: 50, ...o });
  }
  esfera(mat, r, { y = 0, seg = 40, ...o } = {}) {
    const p = [];
    const k = 18;
    for (let i = 0; i <= k; i++) {
      const a = -Math.PI / 2 + Math.PI * i / k;
      p.push([Math.max(0, Math.cos(a) * r), y + Math.sin(a) * r]);
    }
    return this.revolve(mat, p, { seg, suave: 80, ...o });
  }
  // tubo ao longo de uma linha suave
  tubo(mat, pts, raio, { lados = 14, n = 48, fechado = false, gi = false, tensao = 0.5, reto = false, tampa = true } = {}) {
    if (this.oco) {
      return this;
    }
    this._ini();
    const g = this.grupo(mat);
    const P = pts.map((p) => V(...p));
    const c = reto ? null : new CatmullRomCurve3(P, fechado, "catmullrom", tensao);
    let pos = [], tan = [];
    if (reto) {
      for (let i = 0; i < P.length; i++) {
        pos.push(P[i]);
        const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
        tan.push(b.clone().sub(a).normalize());
      }
    } else for (let i = 0; i <= n; i++) {
      pos.push(c.getPoint(i / n));
      tan.push(c.getTangent(i / n));
    }
    let nor = Math.abs(tan[0].y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0);
    nor = nor.sub(tan[0].clone().multiplyScalar(nor.dot(tan[0]))).normalize();
    const D = [];
    let ac = 0;
    pos.forEach((p, i) => {
      if (i) {
        ac += p.distanceTo(pos[i - 1]);
        nor = nor.sub(tan[i].clone().multiplyScalar(nor.dot(tan[i]))).normalize();
      }
      const b = tan[i].clone().cross(nor);
      const r = typeof raio === "function" ? raio(i / (pos.length - 1)) : raio;
      const L = [];
      for (let k = 0; k <= lados; k++) {
        const a = k / lados * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), nn = [nor.x * x + b.x * y, nor.y * x + b.y * y, nor.z * x + b.z * y];
        L.push(this._vd(g, [p.x + nn[0] * r, p.y + nn[1] * r, p.z + nn[2] * r], nn, ac, a * r, null));
      }
      D.push(L);
    });
    for (let i = 0; i < D.length - 1; i++) for (let k = 0; k < lados; k++) g.I.push(D[i][k], D[i][k + 1], D[i + 1][k + 1], D[i][k], D[i + 1][k + 1], D[i + 1][k]);
    if (tampa && !fechado) for (const [i, s] of [[0, -1], [pos.length - 1, 1]]) {
      const t = tan[i], p = pos[i];
      const c0 = this._vd(g, [p.x, p.y, p.z], [t.x * s, t.y * s, t.z * s], 0, 0, null);
      const a = [];
      for (let k = 0; k <= lados; k++) {
        const q = D[i][k] * 3;
        a.push(q);
      }
      const inv = this._nmInv();
      for (let k = 0; k < lados; k++) {
        const A = this._copia(g, D[i][k], [t.x * s, t.y * s, t.z * s]), B = this._copia(g, D[i][k + 1], [t.x * s, t.y * s, t.z * s]);
        if (s > 0) g.I.push(c0, A, B);
        else g.I.push(c0, B, A);
      }
    }
    if (gi) {
      const k = 6, m = Math.max(1, Math.round(ac / (this.L * 1.3)));
      const R = [];
      for (let i = 0; i <= m; i++) {
        const q = Math.round(i / m * (pos.length - 1)), p = pos[q], t = tan[q];
        let nn = Math.abs(t.y) < 0.9 ? V(0, 1, 0) : V(1, 0, 0);
        nn = nn.sub(t.clone().multiplyScalar(nn.dot(t))).normalize();
        const b = t.clone().cross(nn);
        const r = typeof raio === "function" ? raio(q / (pos.length - 1)) : raio;
        const l = [];
        for (let j = 0; j < k; j++) {
          const a = j / k * Math.PI * 2, d = [nn.x * Math.cos(a) + b.x * Math.sin(a), nn.y * Math.cos(a) + b.y * Math.sin(a), nn.z * Math.cos(a) + b.z * Math.sin(a)], w = [p.x + d[0] * r * 1.08, p.y + d[1] * r * 1.08, p.z + d[2] * r * 1.08];
          l.push(this._rec(w, w, d));
        }
        R.push(l);
      }
      for (let i = 0; i < m; i++) for (let j = 0; j < k; j++) {
        const a = R[i][j], b = R[i][(j + 1) % k], c2 = R[i + 1][(j + 1) % k], d = R[i + 1][j];
        this._tri(a, b, c2, mat);
        this._tri(a, c2, d, mat);
      }
    }
    return this;
  }
  _nmInv() {
  }
  _copia(g, i, n) {
    _n.set(...n).applyMatrix3(this._nm).normalize();
    const p = [g.P.a[i * 3], g.P.a[i * 3 + 1], g.P.a[i * 3 + 2]];
    g.P.push(...p);
    g.N.push(_n.x, _n.y, _n.z);
    g.U.push(0, 0);
    g.R.push(4294967295, 0, 0);
    g.W.push(0, 0, 0);
    this.auto++;
    return g.P.n / 3 - 1;
  }
  // forma 2D extrudada em z, com chanfro
  extrude(mat, forma, prof, { b = 2e-3, s = 2, cur = 16, gi = true, z = 0, L = this.L } = {}) {
    if (this.oco) {
      return this;
    }
    const geo = new ExtrudeGeometry(forma, { depth: Math.max(1e-4, prof - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: s, curveSegments: cur });
    geo.translate(0, 0, z + b);
    this.geo(mat, geo, { gi: false, suave: 35 });
    if (gi) {
      const p = forma.extractPoints(Math.max(3, cur >> 2));
      const pts = p.shape, H = p.holes;
      this._ini();
      const tr = ShapeUtils.triangulateShape(pts, H);
      const all = [...pts, ...H.flat()];
      for (const [zz, s2] of [[z + prof, 1], [z, -1]]) {
        let T = tr.map((t) => t.map((i) => [all[i].x, all[i].y]));
        for (let it = 0; it < 3; it++) {
          const N = [];
          let m = 0;
          for (const t of T) {
            const e = [0, 1, 2].map((i) => Math.hypot(t[i][0] - t[(i + 1) % 3][0], t[i][1] - t[(i + 1) % 3][1]));
            const k = e.indexOf(Math.max(...e));
            if (e[k] > L * 1.7) {
              m = 1;
              const a = t[k], b2 = t[(k + 1) % 3], c = t[(k + 2) % 3], q = [(a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2];
              N.push([a, q, c], [q, b2, c]);
            } else N.push(t);
          }
          T = N;
          if (!m) break;
        }
        const mp = /* @__PURE__ */ new Map();
        const id = (p2) => {
          const k = p2[0].toFixed(4) + "," + p2[1].toFixed(4);
          let i = mp.get(k);
          if (i == null) {
            i = this._rec([p2[0], p2[1], zz], [p2[0], p2[1], zz], [0, 0, s2]);
            mp.set(k, i);
          }
          return i;
        };
        for (const t of T) {
          const a = id(t[0]), b2 = id(t[1]), c = id(t[2]);
          if (s2 > 0) this._tri(a, b2, c, mat);
          else this._tri(a, c, b2, mat);
        }
      }
      for (const h of [pts, ...H]) {
        const m = h.length;
        let i0 = 0;
        for (let i = 1; i <= m; i++) {
          const a = h[i0], b2 = h[i % m], d = Math.hypot(a.x - b2.x, a.y - b2.y);
          if (d < L * 0.35 && i < m) continue;
          const nx = (b2.y - a.y) / d, ny = -(b2.x - a.x) / d, k = Math.max(1, Math.round(d / L));
          for (let q = 0; q < k; q++) {
            const P = (t) => [a.x + (b2.x - a.x) * t, a.y + (b2.y - a.y) * t];
            const A = P(q / k), B = P((q + 1) / k);
            const r = [[A, z], [B, z], [B, z + prof], [A, z + prof]].map(([p2, zz]) => this._rec([p2[0], p2[1], zz], [p2[0], p2[1], zz], [nx, ny, 0]));
            this._tri(r[0], r[1], r[2], mat);
            this._tri(r[0], r[2], r[3], mat);
          }
          i0 = i % m;
        }
      }
    }
    return this;
  }
  // qualquer geometria do three
  geo(mat, geo, { gi = false, suave = 0, esc = 1, dupla = false } = {}) {
    if (this.oco) {
      return this;
    }
    this._ini();
    const g = this.grupo(mat);
    let q = geo;
    if (suave) {
      q = suaviza(geo, suave);
    }
    const p = q.attributes.position, n = q.attributes.normal, u = q.attributes.uv;
    const b = g.P.n / 3;
    for (let i = 0; i < p.count; i++) this._vd(g, [p.getX(i) * esc, p.getY(i) * esc, p.getZ(i) * esc], [n.getX(i), n.getY(i), n.getZ(i)], u ? u.getX(i) : 0, u ? u.getY(i) : 0, null);
    if (q.index) for (let i = 0; i < q.index.count; i++) g.I.push(b + q.index.getX(i));
    else for (let i = 0; i < p.count; i++) g.I.push(b + i);
    if (gi) {
      const ix = q.index ? q.index.array : Array.from({ length: p.count }, (_, i) => i);
      const mp = /* @__PURE__ */ new Map(), ids = [];
      for (let i = 0; i < p.count; i++) {
        const k = [p.getX(i), p.getY(i), p.getZ(i), n.getX(i) * 3, n.getY(i) * 3, n.getZ(i) * 3].map((x) => x.toFixed(2)).join();
        let r = mp.get(k);
        if (r == null) {
          const w = [p.getX(i) * esc, p.getY(i) * esc, p.getZ(i) * esc];
          r = this._rec(w, w, [n.getX(i), n.getY(i), n.getZ(i)]);
          mp.set(k, r);
        }
        ids.push(r);
      }
      for (let i = 0; i < ix.length; i += 3) {
        const a = ids[ix[i]], b2 = ids[ix[i + 1]], c = ids[ix[i + 2]];
        if (a !== b2 && b2 !== c && a !== c) this._tri(a, b2, c, mat, dupla ? 1 : 0);
      }
    }
    return this;
  }
  // superfície por função f(u,v)->[x,y,z]; normal = du x dv (inv troca). dupla: tecido visto e iluminado dos dois lados
  superficie(mat, f, { nu = 40, nv = 40, gu = 8, gv = 8, dupla = false, inv = false, esc = [1, 1], gi = true, fl = 0, giro = false, ciclo = false, off = 4e-3, furo: furo2 = null, uv0 = [0, 0], uvp = null } = {}) {
    if (this.oco) {
      return this;
    }
    this._ini();
    const g = this.grupo(mat), s = inv ? -1 : 1;
    const grade = (a, b) => {
      const P = [];
      for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) P.push(f(i / a, j / b));
      const w2 = a + 1, N = [];
      for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) {
        const i0 = ciclo && i === 0 ? a - 1 : Math.max(0, i - 1), i1 = ciclo && i === a ? 1 : Math.min(a, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(b, j + 1);
        const A = P[j * w2 + i0], B = P[j * w2 + i1], C = P[j0 * w2 + i], D2 = P[j1 * w2 + i];
        const U = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], W = [D2[0] - C[0], D2[1] - C[1], D2[2] - C[2]];
        let n = [U[1] * W[2] - U[2] * W[1], U[2] * W[0] - U[0] * W[2], U[0] * W[1] - U[1] * W[0]];
        const l = Math.hypot(...n);
        N.push(l > 1e-12 ? n.map((x) => x / l * s) : [0, s, 0]);
      }
      for (let j = 0; j <= b; j += b) for (let i = 0; i <= a; i++) {
        const n = N[j * w2 + i];
        if (Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]) < 0.5 || n[1] === s && n[0] === 0) {
          const q = N[(j ? j - 1 : 1) * w2 + i];
          N[j * w2 + i] = q.slice();
        }
      }
      return { P, N };
    };
    const d = grade(nu, nv), R = [];
    if (gi) {
      const r0 = this.rec;
      this.rec = dupla ? 1 : 0;
      const q = grade(gu, gv);
      for (let i = 0; i < q.P.length; i++) R.push(this._rec(q.P[i].map((x, k) => x + q.N[i][k] * off), q.P[i], q.N[i]));
      this.rec = r0;
      const w2 = gu + 1, F = fl | (dupla ? 1 : 0);
      for (let j = 0; j < gv; j++) for (let i = 0; i < gu; i++) {
        const a = j * w2 + i, b = a + 1, c = a + w2 + 1, e = a + w2;
        const t = inv ? [a, c, b, a, e, c] : [a, b, c, a, c, e];
        this._tri(R[t[0]], R[t[1]], R[t[2]], mat, F);
        this._tri(R[t[3]], R[t[4]], R[t[5]], mat, F);
      }
    }
    const D = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const k = j * (nu + 1) + i;
      let rr = null, ww = null;
      if (gi) {
        const fa = Math.min(gu - 1e-5, i / nu * gu), fb = Math.min(gv - 1e-5, j / nv * gv), a = fa | 0, b = fb | 0, x = fa - a, y = fb - b, q0 = b * (gu + 1) + a;
        if (x >= y) {
          rr = [R[q0], R[q0 + 1], R[q0 + gu + 2]];
          ww = [1 - x, x - y, y];
        } else {
          rr = [R[q0], R[q0 + gu + 2], R[q0 + gu + 1]];
          ww = [1 - y, x, y - x];
        }
      }
      const U = i / nu * esc[0] + uv0[0], W = j / nv * esc[1] + uv0[1];
      const q = uvp && uvp(d.P[k], i / nu, j / nv);
      D.push(this._vd(g, d.P[k], d.N[k], q ? q[0] : giro ? W : U, q ? q[1] : giro ? U : W, rr, ww));
    }
    const w = nu + 1;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = D[j * w + i], b = D[j * w + i + 1], c = D[(j + 1) * w + i + 1], e = D[(j + 1) * w + i];
      if (furo2 && furo2((i + 0.5) / nu, (j + 0.5) / nv)) continue;
      if (inv) g.I.push(a, c, b, a, e, c);
      else g.I.push(a, b, c, a, c, e);
    }
    return this;
  }
  // perfil 2D [[fora,altura]...] percorrendo um caminho horizontal [[x,z]...]; 'fora' aponta para a esquerda de quem anda
  perfil(mat, pts, cam, y = 0, { fechado = false, gi = true, L = this.L * 1.6, suave = 30, fl = 0, pg = null } = {}) {
    if (this.oco) {
      return this;
    }
    this._ini();
    const g = this.grupo(mat), n = cam.length, segs = fechado ? n : n - 1;
    const dir = [];
    for (let i = 0; i < segs; i++) {
      const a = cam[i], b = cam[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      dir.push([(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]);
    }
    const esq = (d) => [-d[1], d[0]];
    const mit = [];
    for (let i = 0; i < n; i++) {
      const a = dir[fechado ? (i + segs - 1) % segs : Math.max(0, i - 1)], b = dir[fechado ? i % segs : Math.min(segs - 1, i)];
      const p = esq(a), q = esq(b), k = 1 + p[0] * q[0] + p[1] * q[1];
      mit.push([(p[0] + q[0]) / k, (p[1] + q[1]) / k]);
    }
    const pn = [];
    for (let k = 0; k < pts.length - 1; k++) {
      const dx = pts[k + 1][0] - pts[k][0], dy = pts[k + 1][1] - pts[k][1], l = Math.hypot(dx, dy) || 1;
      pn.push([dy / l, -dx / l]);
    }
    const cs = Math.cos(suave * Math.PI / 180);
    const vn = (k, m) => {
      const a = pn[k], b = pn[m];
      if (!b) return a;
      if (a[0] * b[0] + a[1] * b[1] < cs) return a;
      const q = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(...q);
      return [q[0] / l, q[1] / l];
    };
    const gp = pg || pts;
    let us = 0;
    for (let i = 0; i < segs; i++) {
      const A = cam[i], B = cam[(i + 1) % n], mA = mit[i], mB = mit[(i + 1) % n], e = esq(dir[i]);
      const pos = (t, o, h) => {
        const a = [A[0] + mA[0] * o, A[1] + mA[1] * o], b = [B[0] + mB[0] * o, B[1] + mB[1] * o];
        return [a[0] + (b[0] - a[0]) * t, y + h, a[1] + (b[1] - a[1]) * t];
      };
      let ac = 0;
      for (let k = 0; k < pts.length - 1; k++) {
        const p = pts[k], q = pts[k + 1], h = Math.hypot(q[0] - p[0], q[1] - p[1]);
        const n0 = vn(k, k - 1), n1 = vn(k, k + 1);
        const N = (m) => [e[0] * m[0], m[1], e[1] * m[0]];
        const ma = Math.max(1, Math.ceil(dir[i][2] / 0.5));
        const D = [];
        for (let t = 0; t <= ma; t++) {
          D.push(this._vd(g, pos(t / ma, p[0], p[1]), N(n0), us + dir[i][2] * t / ma, ac, null), this._vd(g, pos(t / ma, q[0], q[1]), N(n1), us + dir[i][2] * t / ma, ac + h, null));
        }
        for (let t = 0; t < ma; t++) {
          const a = D[t * 2], b = D[t * 2 + 2], c = D[t * 2 + 3], d = D[t * 2 + 1];
          g.I.push(a, b, c, a, c, d);
        }
        ac += h;
      }
      if (gi) for (let k = 0; k < gp.length - 1; k++) {
        const p = gp[k], q = gp[k + 1], h = Math.hypot(q[0] - p[0], q[1] - p[1]);
        if (h < 1e-4) continue;
        const nn = [(q[1] - p[1]) / h, -(q[0] - p[0]) / h];
        const m = Math.max(1, Math.ceil(dir[i][2] / L));
        const kv = Math.max(1, Math.ceil(h / L - 0.3));
        const R = [];
        for (let v = 0; v <= kv; v++) for (let t = 0; t <= m; t++) {
          const w = v / kv, wi = kv > 1 || h > 0.03 ? v === 0 ? Math.min(0.2, 8e-3 / h) : v === kv ? 1 - Math.min(0.2, 8e-3 / h) : w : 0.25 + 0.5 * w, ti = t === 0 ? Math.min(0.2, 0.01 / dir[i][2] * m) / m : t === m ? 1 - Math.min(0.2, 0.01 / dir[i][2] * m) / m : t / m;
          const o = (z) => [p[0] + (q[0] - p[0]) * z, p[1] + (q[1] - p[1]) * z];
          const a = o(wi), b = o(w);
          const P = pos(ti, a[0], a[1]);
          R.push(this._rec([P[0] + e[0] * nn[0] * 3e-3, P[1] + nn[1] * 3e-3, P[2] + e[1] * nn[0] * 3e-3], pos(t / m, b[0], b[1]), [e[0] * nn[0], nn[1], e[1] * nn[0]]));
        }
        for (let v = 0; v < kv; v++) for (let t = 0; t < m; t++) {
          const a = R[v * (m + 1) + t], b = R[v * (m + 1) + t + 1], c = R[(v + 1) * (m + 1) + t + 1], d = R[(v + 1) * (m + 1) + t];
          this._tri(a, b, c, mat, fl);
          this._tri(a, c, d, mat, fl);
        }
      }
      us += dir[i][2];
    }
    return this;
  }
  // plano grande com mapa de luz próprio (paredes, piso, teto, painéis). normal = u x v. furos em metros [x0,y0,x1,y1] sobre u,v
  plano(mat, o, u, v, { res = 0.035, furos = [], uv = [0, 0], camada = 0, uvm = null, corta = null } = {}) {
    if (this.oco) {
      return this;
    }
    const M = this.m;
    const tp = (p) => {
      _v.set(...p).applyMatrix4(M);
      return [_v.x, _v.y, _v.z];
    };
    const O = tp(o), A = tp(o.map((x, i) => x + u[i])), B = tp(o.map((x, i) => x + v[i]));
    const U = A.map((x, i) => x - O[i]), W = B.map((x, i) => x - O[i]), lu = Math.hypot(...U), lv = Math.hypot(...W);
    const nu = Math.max(2, Math.min(250, Math.round(lu / res) + 1)), nv = Math.max(2, Math.min(150, Math.round(lv / res) + 1));
    furos = furos.map((q) => [q[0] > 1e-3 ? q[0] + 6e-4 : q[0], q[1] > 1e-3 ? q[1] + 6e-4 : q[1], q[2] < lu - 1e-3 ? q[2] - 6e-4 : q[2], q[3] < lv - 1e-3 ? q[3] - 6e-4 : q[3]]);
    const T = [];
    {
      const xs = [0, lu], ys = [0, lv];
      for (const q of furos) {
        xs.push(Math.max(0, q[0]), Math.min(lu, q[2]));
        ys.push(Math.max(0, q[1]), Math.min(lv, q[3]));
      }
      const uq = (a) => [...new Set(a.map((x) => +x.toFixed(5)))].sort((a2, b) => a2 - b);
      const X = uq(xs), Y = uq(ys);
      for (let j = 0; j < Y.length - 1; j++) for (let i = 0; i < X.length - 1; i++) {
        const cx = (X[i] + X[i + 1]) / 2, cy = (Y[j] + Y[j + 1]) / 2;
        if (furos.some((q) => cx > q[0] && cx < q[2] && cy > q[1] && cy < q[3])) continue;
        T.push([[X[i], Y[j]], [X[i + 1], Y[j]], [X[i + 1], Y[j + 1]]], [[X[i], Y[j]], [X[i + 1], Y[j + 1]], [X[i], Y[j + 1]]]);
      }
    }
    if (corta) {
      const [ka, kb, kc] = corta, D = (p) => ka * p[0] + kb * p[1] + kc, R = [];
      for (const t of T) {
        const q = [];
        for (let i = 0; i < 3; i++) {
          const a = t[i], b = t[(i + 1) % 3], da = D(a), db = D(b);
          if (da >= 0) q.push(a);
          if (da >= 0 !== db >= 0) {
            const k = da / (da - db);
            q.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
          }
        }
        for (let i = 1; i + 1 < q.length; i++) R.push([q[0], q[i], q[i + 1]]);
      }
      T.length = 0;
      T.push(...R);
    }
    const n = [U[1] * W[2] - U[2] * W[1], U[2] * W[0] - U[0] * W[2], U[0] * W[1] - U[1] * W[0]], l = Math.hypot(...n);
    const P = [], N = [], V2 = [], LM = [], tri = [];
    for (const t of T) for (const [x, y] of t) {
      const s = x / lu, q = y / lv;
      const p = [0, 1, 2].map((k) => O[k] + U[k] * s + W[k] * q);
      const fo = 6e-4, ds = s <= 0 ? -fo / lu : s >= 1 ? fo / lu : 0, dq = q <= 0 ? -fo / lv : q >= 1 ? fo / lv : 0;
      P.push(...[0, 1, 2].map((k) => p[k] + U[k] * ds + W[k] * dq));
      tri.push(...p);
      N.push(n[0] / l, n[1] / l, n[2] / l);
      if (uvm) V2.push(...uvm(p));
      else V2.push(uv[0] + x, uv[1] + y);
      LM.push(s * (nu - 1), q * (nv - 1));
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P, 3));
    g.setAttribute("normal", new Float32BufferAttribute(N, 3));
    g.setAttribute("uv", new Float32BufferAttribute(V2, 2));
    g.setAttribute("lm", new Float32BufferAttribute(LM, 2));
    g.computeBoundingSphere();
    g.computeBoundingBox();
    this.planos.push({ mat, geo: g, idx: this.grades.length, camada });
    const m0 = 3e-3, vaz = furos.map((q) => [(q[0] + m0) / lu, (q[1] + m0) / lv, (q[2] - m0) / lu, (q[3] - m0) / lv]);
    this.grades.push({ o: O, u: U, v: W, nu, nv, tri: Float32Array.from(tri), mat, cor: [0.5, 0.5, 0.5], ...vaz.length ? { vaz } : {} });
    return this;
  }
  // objeto escaneado (acervo): entra com a malha bonita e, com gi, também com a sua malha de luz: recebe e faz sombra de verdade
  real(mat, a, { gi = true } = {}) {
    if (this.oco) return this;
    this._ini();
    const g = this.grupo(mat), q = a.geo.attributes, P = q.position, N = q.normal, U = q.uv, G = q.gi, W = q.gw;
    let R = null;
    if (gi) {
      R = [];
      const L = a.luz;
      for (let i = 0; i < L.P.length; i += 3) {
        const p = [L.P[i], L.P[i + 1], L.P[i + 2]];
        R.push(this._rec(p, p, [L.N[i], L.N[i + 1], L.N[i + 2]]));
      }
      for (let i = 0; i < L.T.length; i += 3) this._tri(R[L.T[i]], R[L.T[i + 1]], R[L.T[i + 2]], mat);
    }
    const b = g.P.n / 3;
    for (let i = 0; i < P.count; i++) this._vd(g, [P.getX(i), P.getY(i), P.getZ(i)], [N.getX(i), N.getY(i), N.getZ(i)], U.getX(i), U.getY(i), R ? [R[G.getX(i)], R[G.getY(i)], R[G.getZ(i)]] : null, R ? [W.getX(i), W.getY(i), W.getZ(i)] : null);
    const I = a.geo.index;
    g.I.cabe(I.count);
    for (let i = 0; i < I.count; i++) g.I.a[g.I.n++] = b + I.getX(i);
    return this;
  }
  // caixa que só existe para a luz (substitui detalhes)
  sombra(cor, dim, pos, o = {}) {
    this.caixa("__", dim, pos, { ...o, r: 0, s: 0 });
    this._corSombra = cor;
    return this;
  }
  luz(l) {
    const m = this.m;
    const tp = (p) => {
      _v.set(...p).applyMatrix4(m);
      return [_v.x, _v.y, _v.z];
    }, td = (p) => {
      _v.set(...p).transformDirection(m);
      const L = Math.hypot(...p);
      return [_v.x * L, _v.y * L, _v.z * L];
    };
    const q = { ...l, p: tp(l.p || [0, 0, 0]), n: td(l.n || [0, -1, 0]) };
    if (l.u) q.u = td(l.u);
    if (l.v) q.v = td(l.v);
    this.luzes.push(q);
    return this;
  }
  // mats: nome -> {luz:[r,g,b] cor média}
  fecha(cores = {}) {
    if (this.oco) {
      const i = _Molde.banco.findIndex((r2) => r2.id === this.id);
      if (i < 0) throw new Error("oficina: " + this.id);
      return _Molde.banco.splice(i, 1)[0];
    }
    if (_Molde.antes) {
      const f = _Molde.antes;
      _Molde.antes = null;
      this.m = new Matrix4();
      f(this);
    }
    if (!this.gP.length && this.g.size) {
      let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (const g of this.g.values()) for (let i = 0; i < g.P.n; i++) {
        lo[i % 3] = Math.min(lo[i % 3], g.P.a[i]);
        hi[i % 3] = Math.max(hi[i % 3], g.P.a[i]);
      }
      const c = lo.map((x, i) => (x + hi[i]) / 2);
      this.m = new Matrix4();
      this._ini();
      for (let e = 0; e < 3; e++) for (const s of [0, 1]) {
        const p = c.slice(), n = [0, 0, 0];
        p[e] = (s ? hi : lo)[e] + (s ? 4e-3 : -4e-3);
        n[e] = s ? 1 : -1;
        this._rec(p, p, n);
      }
    }
    const nr = this.gP.length / 3;
    const cor = (m) => cores[m] || cores["*"] || [0.5, 0.5, 0.5];
    const pc = nr ? { id: this.id, P: Float32Array.from(this.gP), V: Float32Array.from(this.gV), N: Float32Array.from(this.gN), T: Uint32Array.from(this.gT), C: Float32Array.from(this.gC.flatMap((m) => cor(m))), F: Int32Array.from(this.gF), R: Int32Array.from(this.gR), grades: this.grades } : { id: this.id, grades: this.grades };
    for (const g of this.grades) g.cor = cor(g.mat);
    const partes = [];
    let busca = null;
    for (const [mat, g] of this.g) {
      if (mat.startsWith("__")) continue;
      const nv = g.P.n / 3;
      if (!nv) continue;
      const R = g.R.a, W = g.W.a, P = g.P.a, N = g.N.a;
      if (this.auto && nr) {
        busca ??= new Busca(this.gP, this.gN);
        for (let i = 0; i < nv; i++) if (R[i * 3] === 4294967295) {
          const f = g.fr?.get(i);
          busca.tres(P[i * 3], P[i * 3 + 1], P[i * 3 + 2], f ? f[0] : N[i * 3], f ? f[1] : N[i * 3 + 1], f ? f[2] : N[i * 3 + 2], R, W, i * 3);
        }
      }
      const geo = new BufferGeometry();
      geo.setAttribute("position", new BufferAttribute(g.P.fim(), 3));
      geo.setAttribute("normal", new BufferAttribute(g.N.fim(), 3));
      geo.setAttribute("uv", new BufferAttribute(g.U.fim(), 2));
      geo.setAttribute("gi", new BufferAttribute(g.R.fim(), 3));
      geo.setAttribute("gw", new BufferAttribute(g.W.fim(), 3));
      {
        const ng = new Int8Array(nv * 4), GN = this.gN;
        for (let i = 0; i < nv; i++) {
          let x = 0, y = 0, z = 0;
          for (let k = 0; k < 3; k++) {
            const r2 = R[i * 3 + k], w = W[i * 3 + k];
            if (r2 === 4294967295 || !nr) continue;
            x += GN[r2 * 3] * w;
            y += GN[r2 * 3 + 1] * w;
            z += GN[r2 * 3 + 2] * w;
          }
          const l = Math.hypot(x, y, z) || 1;
          ng[i * 4] = x / l * 127;
          ng[i * 4 + 1] = y / l * 127;
          ng[i * 4 + 2] = z / l * 127;
        }
        geo.setAttribute("ng", new BufferAttribute(ng, 4, true));
      }
      geo.setIndex(new BufferAttribute(g.I.fim(), 1));
      const [mt, no] = mat.split("@");
      if (no) {
        let q = this.nos.get(no).p;
        geo.translate(-q[0], -q[1], -q[2]);
      }
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      partes.push({ mat: mt, geo, no });
    }
    for (const p of this.planos) partes.push({ mat: p.mat, geo: p.geo, lm: p.idx, camada: p.camada });
    const r = { id: this.id, pc, partes, luzes: this.luzes, nos: this.nos.size ? this.nos : null };
    _Molde.grava?.(r);
    return r;
  }
};
var Busca = class {
  // 3 receptores mais próximos com normal parecida. Tudo em listas simples: roda para cada ponto da malha
  constructor(P, N) {
    this.P = Float32Array.from(P);
    this.N = Float32Array.from(N);
    this.c = 0.12;
    this.h = /* @__PURE__ */ new Map();
    this.viz = /* @__PURE__ */ new Map();
    this.w0 = this.w1 = this.w2 = -1;
    this.i0 = this.i1 = this.i2 = -1;
    for (let i = 0; i < P.length / 3; i++) {
      const k = this.k(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
      let a = this.h.get(k);
      if (!a) this.h.set(k, a = []);
      a.push(i);
    }
    this.todos = P.length < 240 ? Array.from({ length: P.length / 3 }, (_, i) => i) : null;
  }
  k(x, y, z) {
    const c = this.c;
    return Math.floor(x / c) * 73856093 ^ Math.floor(y / c) * 19349663 ^ Math.floor(z / c) * 83492791;
  }
  perto(x, y, z, r) {
    const c = this.c, X = Math.floor(x / c), Y = Math.floor(y / c), Z = Math.floor(z / c), ch = ((X + 512) * 1048576 + (Y + 512) * 1024 + Z + 512) * 8 + r;
    let L = this.viz.get(ch);
    if (L) return L;
    const vis = /* @__PURE__ */ new Set();
    for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) vis.add((X + i) * 73856093 ^ (Y + j) * 19349663 ^ (Z + k) * 83492791);
    L = [];
    for (const k of vis) {
      const a = this.h.get(k);
      if (a) for (const i of a) L.push(i);
    }
    this.viz.set(ch, L);
    return L;
  }
  olha(L, x, y, z, nx, ny, nz) {
    const { P, N } = this;
    let w0 = -1, w1 = -1, w2 = -1, i0 = -1, i1 = -1, i2 = -1;
    for (let q = 0; q < L.length; q++) {
      const i = L[q], j = i * 3, dx = P[j] - x, dy = P[j + 1] - y, dz = P[j + 2] - z, t = Math.max(0.02, (N[j] * nx + N[j + 1] * ny + N[j + 2] * nz) * 0.5 + 0.5), fu = dx * nx + dy * ny + dz * nz, w = t * t * t / (dx * dx + dy * dy + dz * dz + (fu < 0 ? 24 * fu * fu : 0) + 2e-4);
      if (w > w2) {
        if (w > w0) {
          w2 = w1;
          i2 = i1;
          w1 = w0;
          i1 = i0;
          w0 = w;
          i0 = i;
        } else if (w > w1) {
          w2 = w1;
          i2 = i1;
          w1 = w;
          i1 = i;
        } else {
          w2 = w;
          i2 = i;
        }
      }
    }
    this.w0 = w0;
    this.w1 = w1;
    this.w2 = w2;
    this.i0 = i0;
    this.i1 = i1;
    this.i2 = i2;
  }
  tres(x, y, z, nx, ny, nz, R, W, o) {
    const c = this.c;
    if (this.todos) this.olha(this.todos, x, y, z, nx, ny, nz);
    else {
      for (let r = 1; r <= 6; r++) {
        this.olha(this.perto(x, y, z, r), x, y, z, nx, ny, nz);
        if (this.i2 >= 0 && this.w0 > 1 / (r * c * r * c) * 0.6) break;
      }
      if (this.i0 < 0) {
        this.geral ||= Array.from({ length: this.P.length / 3 }, (_, i) => i);
        this.olha(this.geral, x, y, z, nx, ny, nz);
      }
    }
    const { w0, i0 } = this, k0 = Math.max(0, i0);
    let { w1, w2, i1, i2 } = this;
    const a = i0 >= 0 ? w0 : 0;
    if (i1 < 0) {
      w1 = 0;
      i1 = k0;
    }
    if (i2 < 0) {
      w2 = 0;
      i2 = k0;
    }
    const s = a + w1 + w2;
    R[o] = k0;
    R[o + 1] = i1;
    R[o + 2] = i2;
    W[o] = a / s;
    W[o + 1] = w1 / s;
    W[o + 2] = w2 / s;
  }
};
function suaviza(geo, ang) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, u = g.attributes.uv, n = p.count, cs = Math.cos(ang * Math.PI / 180);
  const fn = [], h = /* @__PURE__ */ new Map();
  const a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0);
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(p, i + 1);
    c.fromBufferAttribute(p, i + 2);
    const m = b.clone().sub(a).cross(c.clone().sub(a));
    fn.push(m);
    for (let k = 0; k < 3; k++) {
      const q = [p.getX(i + k), p.getY(i + k), p.getZ(i + k)].map((x) => Math.round(x * 2e4)).join();
      let l = h.get(q);
      if (!l) h.set(q, l = []);
      l.push(i / 3);
    }
  }
  const N = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const f = fn[i / 3 | 0], fu = f.clone().normalize(), s = V(0, 0, 0);
    const q = [p.getX(i), p.getY(i), p.getZ(i)].map((x) => Math.round(x * 2e4)).join();
    for (const t of h.get(q)) if (fn[t].clone().normalize().dot(fu) > cs) s.add(fn[t]);
    s.normalize();
    N.set([s.x, s.y, s.z], i * 3);
  }
  const r = new BufferGeometry();
  const mp = /* @__PURE__ */ new Map(), P = [], NN = [], U = [], I = [];
  for (let i = 0; i < n; i++) {
    const k = [p.getX(i), p.getY(i), p.getZ(i), N[i * 3], N[i * 3 + 1], N[i * 3 + 2], u ? u.getX(i) : 0, u ? u.getY(i) : 0].map((x) => x.toFixed(4)).join();
    let j = mp.get(k);
    if (j == null) {
      j = P.length / 3;
      mp.set(k, j);
      P.push(p.getX(i), p.getY(i), p.getZ(i));
      NN.push(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]);
      U.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0);
    }
    I.push(j);
  }
  r.setAttribute("position", new Float32BufferAttribute(P, 3));
  r.setAttribute("normal", new Float32BufferAttribute(NN, 3));
  r.setAttribute("uv", new Float32BufferAttribute(U, 2));
  r.setIndex(I);
  return r;
}
function retangulo(w, h, r = 0.01) {
  const s = new Shape(), x = w / 2, y = h / 2;
  r = Math.min(r, x, y);
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
function furo(forma, cx, cy, w, h, r = 5e-3) {
  const p = new Path(), x = w / 2, y = h / 2;
  r = Math.min(r, x, y);
  p.moveTo(cx - x + r, cy - y);
  p.absarc(cx - x + r, cy - y + r, r, -Math.PI / 2, -Math.PI, true);
  p.lineTo(cx - x, cy + y - r);
  p.absarc(cx - x + r, cy + y - r, r, Math.PI, Math.PI / 2, true);
  p.lineTo(cx + x - r, cy + y);
  p.absarc(cx + x - r, cy + y - r, r, Math.PI / 2, 0, true);
  p.lineTo(cx + x, cy - y + r);
  p.absarc(cx + x - r, cy - y + r, r, 0, -Math.PI / 2, true);
  p.closePath();
  forma.holes.push(p);
  return forma;
}
var _h = (x, y, z) => {
  let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647);
  n = Math.imul(n ^ n >>> 13, 1274126177);
  return ((n ^ n >>> 16) >>> 0) / 4294967296;
};
function ruido(x, y = 0, z = 0) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  let a = x - X, b = y - Y, c = z - Z;
  a = a * a * a * (a * (a * 6 - 15) + 10);
  b = b * b * b * (b * (b * 6 - 15) + 10);
  c = c * c * c * (c * (c * 6 - 15) + 10);
  const l = (p, q, t) => p + (q - p) * t;
  return l(l(l(_h(X, Y, Z), _h(X + 1, Y, Z), a), l(_h(X, Y + 1, Z), _h(X + 1, Y + 1, Z), a), b), l(l(_h(X, Y, Z + 1), _h(X + 1, Y, Z + 1), a), l(_h(X, Y + 1, Z + 1), _h(X + 1, Y + 1, Z + 1), a), b), c) * 2 - 1;
}
function fofo([w, h, d], { b = 0.012, ruga = 25e-4, esc = 9, s = 1, k = 3, faces = [1, 1, 1] } = {}) {
  return (x, y, z, n) => {
    const X = Math.min(1, Math.abs(2 * x / w)), Y = Math.min(1, Math.abs(2 * y / h)), Z = Math.min(1, Math.abs(2 * z / d));
    const fx = 1 - X ** k, fy = 1 - Y ** k, fz = 1 - Z ** k;
    const q = n[0] * n[0] * fy * fz * faces[0] + n[1] * n[1] * fx * fz * faces[1] + n[2] * n[2] * fx * fy * faces[2];
    const bo = Math.max(X * Y, Y * Z, X * Z);
    const r = ruga ? ruga * (0.35 + 0.65 * bo * bo) * (ruido(x * esc + s * 7.1, y * esc * 1.3 + s, z * esc - s * 3) + 0.5 * ruido(x * esc * 2.3 + s, y * esc * 2.1 - s, z * esc * 2.4 + s * 5)) : 0;
    return b * q + r;
  };
}
function contorno(w, d, r, n = 6, passo = 0.045) {
  const c = [];
  for (const [sx, sz, a0] of [[1, 1, 0], [-1, 1, Math.PI / 2], [-1, -1, Math.PI], [1, -1, Math.PI * 1.5]]) for (let i = 0; i <= n; i++) {
    const a = a0 + i / n * Math.PI / 2;
    c.push([sx * (w / 2 - r) + Math.cos(a) * r, sz * (d / 2 - r) + Math.sin(a) * r]);
  }
  const p = [];
  const ps = Math.min(passo, Math.max(4e-3, r * 1.2));
  c.forEach((q, i) => {
    const b = c[(i + 1) % c.length];
    p.push(q);
    const l = Math.hypot(b[0] - q[0], b[1] - q[1]);
    if (l < ps * 1.6) return;
    const k = Math.max(2, Math.ceil(l / passo));
    for (let j = 1; j < k; j++) {
      const t = (1 - Math.cos(j / k * Math.PI)) / 2;
      p.push([q[0] + (b[0] - q[0]) * t, q[1] + (b[1] - q[1]) * t]);
    }
  });
  return p;
}

export {
  alea,
  Molde,
  retangulo,
  furo,
  ruido,
  fofo,
  contorno
};
