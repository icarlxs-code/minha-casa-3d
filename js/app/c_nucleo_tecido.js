// v2/js/nucleo/tecido.js
var contas = { banco: null, grava: null };
var Tecido = class {
  // nx, ny = nº de pontos; f(i,j)->[x,y,z] posição inicial; w,h = tamanho real do pano (m)
  constructor(nx, ny, w, h, f, { massa = 0.28, amort = 0.985, dobra = 0.35, estica = 1, cisalha = 0.55, it = 8 } = {}) {
    this.nx = nx;
    this.ny = ny;
    const n = this.n = nx * ny;
    this.p = new Float32Array(n * 3);
    this.q = new Float32Array(n * 3);
    this.w = new Float32Array(n).fill(1);
    this.N = new Float32Array(n * 3);
    this.am = amort;
    this.it = it;
    this.massa = massa;
    this.vento = null;
    this.col = [];
    this.chao = -1e9;
    this.quieto = 0;
    this.raio = 4e-3;
    this.k = [estica, cisalha, dobra];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = f(i, j), k = (j * nx + i) * 3;
      this.p[k] = a[0];
      this.p[k + 1] = a[1];
      this.p[k + 2] = a[2];
    }
    this.q.set(this.p);
    const dx = w / (nx - 1), dy = h / (ny - 1), dg = Math.hypot(dx, dy);
    this.dx = dx;
    this.dy = dy;
    const C = [];
    const id = (i, j) => j * nx + i;
    const poe = (a, b, L, k) => C.push([a, b, L, k]);
    for (let c = 0; c < 2; c++) for (let j = 0; j < ny; j++) for (let i = c; i < nx - 1; i += 2) poe(id(i, j), id(i + 1, j), dx, 0);
    for (let c = 0; c < 2; c++) for (let j = c; j < ny - 1; j += 2) for (let i = 0; i < nx; i++) poe(id(i, j), id(i, j + 1), dy, 0);
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      poe(id(i, j), id(i + 1, j + 1), dg, 1);
      poe(id(i + 1, j), id(i, j + 1), dg, 1);
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx - 2; i++) poe(id(i, j), id(i + 2, j), 2 * dx, 2);
    for (let j = 0; j < ny - 2; j++) for (let i = 0; i < nx; i++) poe(id(i, j), id(i, j + 2), 2 * dy, 2);
    const m = C.length;
    this.ca = new Int32Array(m);
    this.cb = new Int32Array(m);
    this.cl = new Float32Array(m);
    this.ck = new Uint8Array(m);
    C.forEach((c, i) => {
      this.ca[i] = c[0] * 3;
      this.cb[i] = c[1] * 3;
      this.cl[i] = c[2];
      this.ck[i] = c[3];
    });
    this.presos = [];
  }
  prende(i, j, x, y, z) {
    const k = j * this.nx + i;
    this.w[k] = 0;
    const o = { k, x, y, z };
    this.presos.push(o);
    return o;
  }
  passo(dt, t = 0, sub = 2) {
    dt = Math.min(dt, 0.033);
    const h = dt / sub, { p, q, w, n, ca, cb, cl, ck, k, am } = this;
    const g = -9.81 * h * h;
    let mv = 0;
    for (let s = 0; s < sub; s++) {
      this.normais();
      const va = this.vento;
      for (let i = 0, a = 0; i < n; i++, a += 3) {
        if (!w[i]) continue;
        let fx = 0, fy = g, fz = 0;
        if (va) {
          const v = va(p[a], p[a + 1], p[a + 2], t + s * h);
          const N = this.N;
          const vx = (p[a] - q[a]) / h, vy = (p[a + 1] - q[a + 1]) / h, vz = (p[a + 2] - q[a + 2]) / h;
          const d = ((v[0] - vx) * N[a] + (v[1] - vy) * N[a + 1] + (v[2] - vz) * N[a + 2]) / this.massa * h * h;
          fx += N[a] * d;
          fy += N[a + 1] * d;
          fz += N[a + 2] * d;
        }
        for (let e = 0; e < 3; e++) {
          const x = p[a + e];
          let v = (x - q[a + e]) * am;
          if (v > 0.05) v = 0.05;
          else if (v < -0.05) v = -0.05;
          q[a + e] = x;
          p[a + e] = x + v + (e === 0 ? fx : e === 1 ? fy : fz);
        }
      }
      for (const o of this.presos) {
        const a = o.k * 3;
        q[a] = p[a];
        q[a + 1] = p[a + 1];
        q[a + 2] = p[a + 2];
        p[a] = o.x;
        p[a + 1] = o.y;
        p[a + 2] = o.z;
      }
      for (let it = 0; it < this.it; it++) {
        for (let c = 0, m = ca.length; c < m; c++) {
          const a = ca[c], b = cb[c], wa = w[a / 3], wb = w[b / 3], sw = wa + wb;
          if (!sw) continue;
          const dx = p[b] - p[a], dy = p[b + 1] - p[a + 1], dz = p[b + 2] - p[a + 2], L = cl[c], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
          const tp = ck[c];
          if (tp === 2 && d > L) continue;
          let f = (d - L) / d / sw * k[tp];
          const ax = dx * f, ay = dy * f, az = dz * f;
          p[a] += ax * wa;
          p[a + 1] += ay * wa;
          p[a + 2] += az * wa;
          p[b] -= ax * wb;
          p[b + 1] -= ay * wb;
          p[b + 2] -= az * wb;
        }
      }
      this.colide();
    }
    for (let i = 0; i < n * 3; i++) mv = Math.max(mv, Math.abs(p[i] - q[i]));
    this.vel = mv / h;
    this.quieto = mv / h < 0.02 ? this.quieto + 1 : 0;
    return mv / h;
  }
  colide() {
    const { p, q, w, n } = this, r = this.raio;
    for (let i = 0, a = 0; i < n; i++, a += 3) {
      if (!w[i]) continue;
      for (const c of this.col) {
        const x = p[a] - c.c[0], y = p[a + 1] - c.c[1], z = p[a + 2] - c.c[2];
        const ex = c.h[0] + r - Math.abs(x), ey = c.h[1] + r - Math.abs(y), ez = c.h[2] + r - Math.abs(z);
        if (ex <= 0 || ey <= 0 || ez <= 0) continue;
        let e = 0, m = ex;
        if (ey < m) {
          e = 1;
          m = ey;
        }
        if (ez < m) {
          e = 2;
          m = ez;
        }
        const s = [x, y, z][e] < 0 ? -1 : 1;
        p[a + e] += s * m;
        const at = c.at ?? 0.5;
        for (let k = 0; k < 3; k++) if (k !== e) q[a + k] += (p[a + k] - q[a + k]) * at;
      }
      if (p[a + 1] < this.chao + r) {
        p[a + 1] = this.chao + r;
        q[a] += (p[a] - q[a]) * 0.6;
        q[a + 2] += (p[a + 2] - q[a + 2]) * 0.6;
      }
      if (this.faixa) {
        const F = this.faixa;
        if (p[a] < F[0]) p[a] += (F[0] - p[a]) * 0.3;
        else if (p[a] > F[1]) p[a] += (F[1] - p[a]) * 0.3;
      }
      if (this.limite) {
        const l = this.limite;
        for (let k = 0; k < 3; k++) {
          if (p[a + k] < l[0][k] + r) p[a + k] = l[0][k] + r;
          else if (p[a + k] > l[1][k] - r) p[a + k] = l[1][k] - r;
        }
      }
    }
  }
  normais() {
    const { p, N, nx, ny } = this;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const a = (j * nx + Math.max(0, i - 1)) * 3, b = (j * nx + Math.min(nx - 1, i + 1)) * 3, c = (Math.max(0, j - 1) * nx + i) * 3, d = (Math.min(ny - 1, j + 1) * nx + i) * 3;
      const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[d] - p[c], vy = p[d + 1] - p[c + 1], vz = p[d + 2] - p[c + 2];
      const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.sqrt(x * x + y * y + z * z) || 1, k = (j * nx + i) * 3;
      N[k] = x / l;
      N[k + 1] = y / l;
      N[k + 2] = z / l;
    }
  }
  // função de superfície (interpola suave) para o construtor de malhas
  funcao() {
    const { p, nx, ny } = this;
    const cr = (a, b, c, d, t) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
    const P = (i, j, e) => p[(Math.max(0, Math.min(ny - 1, j)) * nx + Math.max(0, Math.min(nx - 1, i))) * 3 + e];
    return (u, v) => {
      const x = u * (nx - 1), y = v * (ny - 1), i = Math.min(nx - 2, x | 0), j = Math.min(ny - 2, y | 0), s = x - i, t = y - j;
      return [0, 1, 2].map((e) => cr(...[-1, 0, 1, 2].map((k) => cr(P(i - 1, j + k, e), P(i, j + k, e), P(i + 1, j + k, e), P(i + 2, j + k, e), s)), t));
    };
  }
  assenta(passos = 160, dt = 0.016) {
    const b = contas.banco?.shift();
    if (b && b.p.length === this.p.length) {
      this.p.set(b.p);
      this.q.set(b.q);
      this.normais();
      this.quieto = 25;
      return this;
    }
    for (let i = 0; i < passos; i++) this.passo(dt, i * dt, 2);
    contas.grava?.({ p: this.p.slice(), q: this.q.slice() });
    this.quieto = 25;
    return this;
  }
};

export {
  contas,
  Tecido
};
