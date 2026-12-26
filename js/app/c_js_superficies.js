import {
  S
} from "./c_sala_casca.js";
import {
  corLed
} from "./c_pecas_moderno.js";
import {
  feito,
  painelAtual
} from "./c_pecas_marcas.js";
import {
  Tecido
} from "./c_nucleo_tecido.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  MAT,
  comMats
} from "./c_pecas_vida.js";
import {
  Molde,
  furo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import {
  corLuz,
  linear
} from "./c_nucleo_shader.js";
import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  DynamicDrawUsage,
  Shape,
  Sphere,
  TorusGeometry,
  Vector3
} from "./c_build_three.module.js";

// v2/js/pecas/cortina.js
var ZV = S.D - 0.195;
var YV = S.H + 0.018;
function varao({ x0 = 0.03, x1 = S.W - 0.03, y = YV, z = ZV, mat = "branco_fosco", r = 95e-4, trilho = false } = {}) {
  const m = new Molde("varao");
  if (trilho) {
    m.caixa(mat, [x1 - x0, 0.018, 0.032], [(x0 + x1) / 2, y + 0.022, z], { r: 2e-3, L: 0.4 });
    return feito(m);
  }
  m.tubo(mat, [[x0, y, z], [x1, y, z]], r, { reto: true, lados: 18, gi: true });
  for (const x of [x0 + 0.05, (x0 + x1) / 2 - 0.33, x1 - 0.05]) {
    m.em(x, y, z, () => {
      m.tubo(mat, [[0, 0, 0], [0, 0.012, 0.06], [0, 0.012, 0.18]], 65e-4, { n: 16, lados: 10 });
      m.em(0, 0.012, 0.18, () => m.cilindro(mat, 0.021, 6e-3, { gi: false, seg: 24 }), [Math.PI / 2, 0, 0]);
    });
  }
  return feito(m);
}
function cortina({ id = "cort", a = 1.33, b = 2.8, lado = 1, ap = null, larg = 2.3, dobras = 8, y = YV, z = ZV, h = S.H + 1e-3, mat = null, aros = true, abre = 0, nx = 0, ny = 24, fino = 2, amp = 0.062, estilo = "ilhos", seed = 1, sala = S } = {}) {
  const S2 = sala;
  const pt = 6;
  nx = nx || dobras * pt + 1;
  const nP = dobras * 2 + 1;
  const rec = 0.055 * dobras * 0.62 + 0.06;
  ap = ap || (lado > 0 ? [b - rec, b] : [a, a + rec]);
  const alvo = (k, t2) => {
    const u = k / (nP - 1);
    const x0 = a + (ap[0] - a) * t2, x1 = b + (ap[1] - b) * t2;
    const x = x0 + (x1 - x0) * u;
    const s = (x1 - x0) / (nP - 1), pano2 = larg / (nP - 1);
    const A = Math.min(amp, 0.5 * Math.sqrt(Math.max(0, pano2 * pano2 - s * s)));
    return [x, (k & 1 ? 1 : -1) * A];
  };
  let abr = abre, abrA = abre, vel = 0;
  const guia = Math.abs(ap[0] - a) >= Math.abs(ap[1] - b) ? 0 : nP - 1, sg = guia ? -1 : 1, PASSO = 1 / 90, ATR = 0.34, NH = Math.ceil(ATR / PASSO) + 2, hist = new Float32Array(NH).fill(abre);
  let hi = 0, calmo = NH, mov = null;
  const larK = larg / (nP - 1), xs = new Float32Array(nP);
  const em = (s) => {
    const f = Math.min(NH - 1.001, s / PASSO), i = f | 0, r = f - i, g = (j) => hist[(hi - j + NH * 2) % NH];
    return g(i) * (1 - r) + g(i + 1) * r;
  };
  const anda = () => {
    if (mov) {
      const m = mov;
      m.t = Math.min(m.T, m.t + PASSO);
      const x = m.t / m.T, x2 = x * x, x3 = x2 * x, d = m.p1 - m.p0, v = m.v0 * m.T, A = 10 * d - 6 * v, B = -15 * d + 8 * v, C = 6 * d - 3 * v;
      abr = m.p0 + v * x + A * x3 + B * x3 * x + C * x3 * x2;
      vel = (v + 3 * A * x2 + 4 * B * x3 + 5 * C * x2 * x2) / m.T;
      if (m.t >= m.T) {
        abr = m.p1;
        vel = 0;
        mov = null;
      }
      calmo = 0;
    } else calmo++;
    hi = (hi + 1) % NH;
    hist[hi] = abr;
    return calmo < NH;
  };
  const T2 = new Tecido(nx, ny, larg, h, (i, j) => {
    const u = i / (nx - 1) * (nP - 1), k = Math.min(nP - 2, u | 0), f = u - k, p = alvo(k, abr), q = alvo(k + 1, abr);
    const v = j / (ny - 1);
    const s = (1 - Math.cos(f * Math.PI)) / 2;
    const x = p[0] + (q[0] - p[0]) * f, zz = p[1] + (q[1] - p[1]) * s;
    const d = 1 - 0.25 * v + 0.25 * v * ruido(u * 0.35 + seed * 7, v * 2, seed);
    return [x + v * 0.02 * ruido(u * 0.5, v * 3 + seed, 3), y - 0.02 - v * (h - 4e-3), z + zz * d + ruido(u * 0.3 + seed, v * 2.2) * 0.012 * v];
  }, { massa: 0.32, amort: 0.982, dobra: 0.22, cisalha: 0.4, it: 8 });
  T2.chao = 4e-3;
  T2.limite = [[0.012, 0, S2.D - 1.1], [S2.W - 0.012, 3, S2.D - 0.055]];
  T2.raio = 4e-3;
  const pins = [];
  for (let k = 0; k < nP; k++) {
    const i = Math.round(k / (nP - 1) * (nx - 1));
    pins.push(T2.prende(i, 0, 0, 0, 0));
  }
  const poePins = () => {
    for (let k = 0; k < nP; k++) xs[k] = alvo(k, em(ATR * Math.abs(k - guia) / (nP - 1)))[0];
    for (let n = 1; n < nP; n++) {
      const k = guia + sg * n, x0 = xs[k - sg], d = sg * (xs[k] - x0);
      xs[k] = x0 + sg * Math.max(Math.min(0.012, larK * 0.3), Math.min(larK * 0.985, d));
    }
    for (let k = 0; k < nP; k++) {
      const s = k === 0 ? xs[1] - xs[0] : k === nP - 1 ? xs[k] - xs[k - 1] : (xs[k + 1] - xs[k - 1]) / 2, A = (k & 1 ? 1 : -1) * Math.min(amp, 0.5 * Math.sqrt(Math.max(0, larK * larK - s * s)));
      pins[k].x = xs[k];
      pins[k].y = y - (estilo === "ilhos" ? 0 : 0.012);
      pins[k].z = z + A * (estilo === "ilhos" ? 0.62 : 1);
    }
  };
  poePins();
  const FOL = 0.028;
  let lo = 0, hi2 = 0;
  const faixa = (k) => {
    const A = Math.min(xs[0], xs[nP - 1]) - FOL, B = Math.max(xs[0], xs[nP - 1]) + FOL;
    lo += (A - lo) * k;
    hi2 += (B - hi2) * k;
    T2.faixa = [lo, hi2];
  };
  faixa(1);
  T2.assenta(130);
  const ux = (nx - 1) * fino + 1, uy = (ny - 1) * fino + 1, nv = ux * uy;
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), O = new Float32Array(nv), U = new Float32Array(nv * 2), I = [];
  for (let j = 0; j < uy; j++) for (let i = 0; i < ux; i++) {
    U[(j * ux + i) * 2] = i / (ux - 1) * larg;
    U[(j * ux + i) * 2 + 1] = j / (uy - 1) * h;
    if (i < ux - 1 && j < uy - 1) {
      const q = j * ux + i;
      I.push(q, q + ux + 1, q + ux, q, q + 1, q + ux + 1);
    }
  }
  const cub = new Float32Array(T2.p.length);
  const atualiza = (f = 1) => {
    let p = T2.p;
    if (f < 1) {
      const q = T2.q;
      for (let i = 0; i < cub.length; i++) cub[i] = q[i] + (p[i] - q[i]) * f;
      p = cub;
    }
    const W = [-0.0625, 0.5625, 0.5625, -0.0625];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const s = (j * nx + i) * 3, d = (j * fino * ux + i * fino) * 3;
      P[d] = p[s];
      P[d + 1] = p[s + 1];
      P[d + 2] = p[s + 2];
    }
    if (fino === 2) {
      for (let j = 0; j < uy; j += 2) for (let i = 1; i < ux; i += 2) {
        const d = (j * ux + i) * 3, b0 = (j * ux + Math.max(0, i - 3)) * 3, b1 = d - 3, b2 = d + 3, b3 = (j * ux + Math.min(ux - 1, i + 3)) * 3;
        for (let e = 0; e < 3; e++) P[d + e] = W[0] * P[b0 + e] + W[1] * P[b1 + e] + W[2] * P[b2 + e] + W[3] * P[b3 + e];
      }
      for (let j = 1; j < uy; j += 2) for (let i = 0; i < ux; i++) {
        const d = (j * ux + i) * 3, b0 = (Math.max(0, j - 3) * ux + i) * 3, b1 = d - ux * 3, b2 = d + ux * 3, b3 = (Math.min(uy - 1, j + 3) * ux + i) * 3;
        for (let e = 0; e < 3; e++) P[d + e] = W[0] * P[b0 + e] + W[1] * P[b1 + e] + W[2] * P[b2 + e] + W[3] * P[b3 + e];
      }
    }
    for (let j = 0; j < uy; j++) for (let i = 0; i < ux; i++) {
      const A = (j * ux + Math.max(0, i - 1)) * 3, B = (j * ux + Math.min(ux - 1, i + 1)) * 3, C = (Math.max(0, j - 1) * ux + i) * 3, D = (Math.min(uy - 1, j + 1) * ux + i) * 3;
      const ax = P[B] - P[A], ay = P[B + 1] - P[A + 1], az = P[B + 2] - P[A + 2], bx = P[D] - P[C], by = P[D + 1] - P[C + 1], bz = P[D + 2] - P[C + 2];
      let X = bz * ay - by * az, Y = bx * az - bz * ax, Z = by * ax - bx * ay;
      const l = Math.sqrt(X * X + Y * Y + Z * Z) || 1, k = j * ux + i;
      N[k * 3] = X / l;
      N[k * 3 + 1] = Y / l;
      N[k * 3 + 2] = Z / l;
    }
    const w = pt * fino;
    for (let j = 0; j < uy; j++) {
      let s = 0;
      const zq = (i) => P[(j * ux + Math.max(0, Math.min(ux - 1, i))) * 3 + 2];
      for (let i = -w; i <= w; i++) s += zq(i);
      for (let i = 0; i < ux; i++) {
        const m = s / (2 * w + 1);
        const d = (zq(i) - m) / 0.05;
        O[j * ux + i] = Math.max(0.42, Math.min(1.06, 1 - 0.34 * Math.max(-0.2, d) - 0.1 * Math.max(0, d) * d));
        s += zq(i + w + 1) - zq(i - w);
      }
    }
  };
  atualiza();
  const geo = new BufferGeometry();
  const aP = new BufferAttribute(P, 3), aN = new BufferAttribute(N, 3), aO = new BufferAttribute(O, 1);
  for (const x of [aP, aN, aO]) x.setUsage(DynamicDrawUsage);
  geo.setAttribute("position", aP);
  geo.setAttribute("normal", aN);
  geo.setAttribute("ocl", aO);
  geo.setAttribute("uv", new BufferAttribute(U, 2));
  geo.setIndex(I);
  geo.boundingSphere = new Sphere(new Vector3((a + b) / 2, 1.2, z), 1.9);
  geo.boundingBox = new Box3(new Vector3(a, 0, z - 0.15), new Vector3(b, y, z + 0.07));
  const gu = 9, gv = 8, nG = (gu + 1) * (gv + 1);
  const pc = { id, P: new Float32Array(nG * 3), V: new Float32Array(nG * 3), N: new Float32Array(nG * 3), T: [], C: [], F: [], R: new Int32Array(nG).fill(1), grades: [] };
  const cs = comMats({ pano: mat || MAT.cortina }).cores.pano;
  for (let j = 0; j < gv; j++) for (let i = 0; i < gu; i++) {
    const q = j * (gu + 1) + i;
    pc.T.push(q, q + gu + 1, q + gu + 2, q, q + gu + 2, q + 1);
    pc.C.push(...cs, ...cs);
    pc.F.push(1, 1);
  }
  pc.T = Uint32Array.from(pc.T);
  pc.C = Float32Array.from(pc.C);
  pc.F = Int32Array.from(pc.F);
  const media = () => {
    for (let j = 0; j <= gv; j++) for (let i = 0; i <= gu; i++) {
      const cy = Math.round(j / gv * (uy - 1)), cx2 = Math.round(i / gu * (ux - 1));
      let s = [0, 0, 0], n = 0;
      const w = pt * fino;
      for (let q = -w; q <= w; q += 2) {
        const k = (cy * ux + Math.max(0, Math.min(ux - 1, cx2 + q))) * 3;
        s[0] += P[k];
        s[1] += P[k + 1];
        s[2] += P[k + 2];
        n++;
      }
      const g = (j * (gu + 1) + i) * 3;
      for (let e = 0; e < 3; e++) {
        pc.V[g + e] = s[e] / n;
      }
      pc.V[g] = i === 0 ? P[cy * ux * 3] : i === gu ? P[(cy * ux + ux - 1) * 3] : pc.V[g];
      pc.P[g] = pc.V[g];
      pc.P[g + 1] = Math.min(S2.H - 0.03, Math.max(0.02, pc.V[g + 1]));
      pc.P[g + 2] = pc.V[g + 2] - 0.03;
      pc.N[g] = 0;
      pc.N[g + 1] = 0;
      pc.N[g + 2] = -1;
    }
    pc.caixas = null;
  };
  media();
  const gi = new Uint32Array(nv * 3), gw = new Float32Array(nv * 3), ng = new Int8Array(nv * 4);
  for (let j = 0; j < uy; j++) for (let i = 0; i < ux; i++) {
    const fa = Math.min(gu - 1e-4, i / (ux - 1) * gu), fb = Math.min(gv - 1e-4, j / (uy - 1) * gv), A = fa | 0, B = fb | 0, x = fa - A, yy = fb - B, q = B * (gu + 1) + A, k = (j * ux + i) * 3;
    if (x >= yy) {
      gi.set([q, q + 1, q + gu + 2], k);
      gw.set([1 - x, x - yy, yy], k);
    } else {
      gi.set([q, q + gu + 2, q + gu + 1], k);
      gw.set([1 - yy, x, yy - x], k);
    }
    ng[(j * ux + i) * 4 + 2] = -127;
  }
  geo.setAttribute("gi", new BufferAttribute(gi, 3));
  geo.setAttribute("gw", new BufferAttribute(gw, 3));
  geo.setAttribute("ng", new BufferAttribute(ng, 4, true));
  const partes = [{ mat: "pano", geo }];
  let aro = null;
  if (aros && estilo === "ilhos") {
    const t2 = new TorusGeometry(0.0195, 42e-4, 8, 22);
    t2.rotateY(Math.PI / 2);
    const n0 = t2.attributes.position.count, n = n0 * nP;
    const p = new Float32Array(n * 3), nn = new Float32Array(n * 3), ii = [], g2 = new Uint32Array(n * 3), w2 = new Float32Array(n * 3), u2 = new Float32Array(n * 2);
    for (let k = 0; k < nP; k++) {
      for (let q = 0; q < n0; q++) {
        const o = (k * n0 + q) * 3;
        nn[o] = t2.attributes.normal.getX(q);
        nn[o + 1] = t2.attributes.normal.getY(q);
        nn[o + 2] = t2.attributes.normal.getZ(q);
        g2[o] = Math.min(gu, Math.round(k / (nP - 1) * gu));
        w2[o] = 1;
      }
      for (let q = 0; q < t2.index.count; q++) ii.push(k * n0 + t2.index.getX(q));
    }
    const g = new BufferGeometry();
    const at = new BufferAttribute(p, 3);
    at.setUsage(DynamicDrawUsage);
    g.setAttribute("position", at);
    g.setAttribute("normal", new BufferAttribute(nn, 3));
    g.setAttribute("uv", new BufferAttribute(u2, 2));
    g.setAttribute("gi", new BufferAttribute(g2, 3));
    g.setAttribute("gw", new BufferAttribute(w2, 3));
    g.setAttribute("ng", new BufferAttribute(new Int8Array(n * 4), 4, true));
    g.setIndex(ii);
    g.boundingSphere = geo.boundingSphere.clone();
    aro = { poe() {
      for (let k = 0; k < nP; k++) {
        const o = pins[k];
        for (let q = 0; q < n0; q++) {
          const i = (k * n0 + q) * 3;
          p[i] = o.x + t2.attributes.position.getX(q);
          p[i + 1] = o.y - 85e-4 + t2.attributes.position.getY(q);
          p[i + 2] = o.z * 0.35 + z * 0.65 + t2.attributes.position.getZ(q);
        }
      }
      at.needsUpdate = true;
    } };
    aro.poe();
    partes.push({ mat: "aro", geo: g });
  }
  let t = 0, ac = 0, parou = null;
  const cm = comMats({ pano: { ...mat || MAT.cortina, dupla: 1, tecido: 1 }, aro: MAT.cromo });
  const pe = {
    id,
    pc,
    partes,
    mats: cm.mats,
    luzes: [],
    T: T2,
    abre(v) {
      v = Math.max(0, Math.min(1, v));
      if (v === abrA && !mov) return;
      abrA = v;
      const d = Math.abs(v - abr);
      mov = { p0: abr, p1: v, v0: vel, t: 0, T: 0.55 + 1.25 * Math.sqrt(d) };
    },
    get aberto() {
      return abr;
    },
    get alvo() {
      return abrA;
    },
    vento: null,
    get limpo() {
      if (abr < 0.985) return false;
      const p = T2.p, A = ap[0] - 0.075, B = ap[1] + 0.075;
      for (let i = 0; i < p.length; i += 3) if (p[i] < A || p[i] > B) return false;
      return true;
    },
    colide: (c) => {
      T2.col = c;
    },
    // chamado a cada quadro; devolve false quando está em repouso
    aoVivo(dt, it) {
      const V2 = pe.vento;
      const mv = !!mov || calmo < NH;
      if (mv && it && !parou && pe.cena) {
        pe.cena.comecaMov(it.chave);
        parou = true;
      }
      if (!mv && !V2 && T2.quieto > 40) {
        if (parou) {
          parou = null;
          media();
          pe.cena && pe.cena.fimMov(it.chave);
        }
        return false;
      }
      T2.vento = V2;
      ac = Math.min(ac + dt, PASSO * 8);
      let andou = mv;
      while (ac >= PASSO) {
        ac -= PASSO;
        t += PASSO;
        if (anda()) poePins();
        else if (andou) {
          andou = false;
          poePins();
        }
        faixa(0.11);
        T2.passo(PASSO, t, 1);
      }
      atualiza(ac / PASSO);
      aP.needsUpdate = aN.needsUpdate = aO.needsUpdate = true;
      aro && aro.poe();
      if (parou && !mv && T2.vel < 0.12) {
        parou = null;
        atualiza();
        media();
        pe.cena && pe.cena.fimMov(it.chave);
      }
      return mv || parou ? true : "mini";
    }
  };
  return pe;
}

// v2/js/pecas/paineis.js
var ALT = { H: S.H };
var comAltura = (H, f) => {
  const a = ALT.H;
  ALT.H = H;
  try {
    return f();
  } finally {
    ALT.H = a;
  }
};
var PI = Math.PI;
var H2 = PI / 2;
var LACA = (c) => ({ cor: c || "#131314", rug: 0.4, det: "plastico", detE: 0.01, detA: 0.25, f0: 0.045 });
var COR = { nogueira: (c) => F.nogueira(c), carvalho: (c) => F.carvalho(c), laminado: (c) => F.laminado(c), laca: LACA };
var led = (m, a, b, n, I = 1.5, cor = null, some = false) => {
  const u = b.map((x, i) => x - a[i]), L = Math.hypot(...u);
  const c = cor ? corLed(cor, I) : [I, I, I];
  m.luz({ tipo: 3, g: 4, p: a, u, n, a: 1, c, area: L, r: 5e-3, b: 0.014 });
  if (!some) m.caixa(cor ? "fita_c" : "led_painel", u.map((x) => Math.max(5e-3, Math.abs(x))), a.map((x, i) => x + u[i] / 2), { r: 8e-4, gi: false });
};
var passaFio = (m, x, y, z) => m.em(x, y, z, () => {
  const f = retangulo(0.064, 0.064, 0.032);
  furo(f, 0, 0, 0.046, 0.046, 0.023);
  m.extrude("preto_liso", f, 4e-3, { b: 12e-4, gi: false });
  m.em(0, 0, 4e-4, () => m.cilindro("fundo_preto", 0.023, 4e-4, { seg: 28, gi: false }), [H2, 0, 0]);
  m.caixa("preto_fosco", [0.04, 4e-3, 12e-4], [0, -6e-3, 14e-4], { r: 4e-4, gi: false });
});
var corpo = (m, mat, w, y0, y1, z = 0.03, x = 0, o = {}) => m.caixa(mat, [w, y1 - y0, z], [x, (y0 + y1) / 2, z / 2], { r: 12e-4, veio: "y", L: 0.1, ...o });
var bancada = (m, mat, w, { x = 0, y = 0.62, h = 0.2, d = 0.36, z = 0, luz = true, vazia = false, tampo = null, n = 0 } = {}) => {
  const e = 0.018;
  m.caixa(tampo || mat, [w, tampo ? 0.022 : e, d], [x, y, z + d / 2], { r: 12e-4, veio: "x", L: 0.09 });
  if (!vazia) {
    m.caixa(mat, [w, e, d - 0.02], [x, y - h, z + d / 2 - 0.01], { r: 12e-4, veio: "x", L: 0.1 });
    for (const s of [-1, 1]) m.caixa(mat, [e, h - e, d - 0.02], [x + s * (w / 2 - e / 2), y - h / 2, z + d / 2 - 0.01], { r: 1e-3, veio: "y", L: 0.1 });
    n = n || Math.max(2, Math.round(w / 0.6));
    const g = (w - 4e-3) / n;
    for (let i = 0; i < n; i++) m.caixa(mat, [g - 3e-3, h - 0.03, 0.018], [x - w / 2 + 2e-3 + g * (i + 0.5), y - h / 2 - 4e-3, z + d - 0.01], { r: 12e-4, veio: "x", L: 0.09 });
    m.caixa("fundo_preto", [w - 0.05, h - 0.04, d - 0.06], [x, y - h / 2, z + d / 2 - 0.01], { r: 1e-3, gi: false });
    m.sombra([0.05, 0.05, 0.05], [w - 0.05, h - 0.04, d - 0.06], [x, y - h / 2, z + d / 2 - 0.01]);
  }
  if (luz) {
    const yb = y - (vazia ? 0.013 : h + 0.011);
    led(m, [x - w / 2 + 0.05, yb, z + 0.05], [x + w / 2 - 0.05, yb, z + 0.05], [0, -0.9, -0.43], 1.4);
  }
  return { y: y + (tampo ? 0.011 : 9e-3), x0: x - w / 2, x1: x + w / 2, z0: z, z1: z + d, livre: 0.9, carga: 30, nome: "bancada do painel" };
};
var ripas = (m, mat, x0, x1, y0, y1, z, { p = 0.036, larg = 0.62, e = 0.02 } = {}) => {
  const n = Math.max(1, Math.floor((x1 - x0) / p)), s = (x1 - x0 - n * p) / 2;
  m.caixa("fundo_r", [x1 - x0, y1 - y0, z], [(x0 + x1) / 2, (y0 + y1) / 2, z / 2], { r: 6e-4, L: 0.12 });
  for (let i = 0; i < n; i++) m.caixa(mat, [p * larg, y1 - y0, e], [x0 + s + p * (i + 0.5), (y0 + y1) / 2, z + e / 2], { r: 15e-4, s: 1, veio: "y", L: 0.28 });
};
var FR = { fundo_r: { cor: "#101011", rug: 0.95, det: "linho" } };
var fim = (m, mats, o) => {
  const p = feito(m, { ...FR, ...mats }, o);
  p.dim = [o.w, o.y1, o.prof];
  p.tv = { y: o.tvY ?? 1.36, z: o.tvZ };
  return p;
};
var PAINEIS = {
  atual: { nome: "O seu painel de hoje", txt: "O painel preto que já existe: 1,80 m, prateleira em cima e bancada com nichos.", tvMax: 75, kgMax: 35, dim: [1.8, 1.21, 0.39], lrv: 5, faz(op = {}) {
    const p = painelAtual(op.c ? { mat: { ...MAT.mdf_preto, cor: op.c } } : {});
    p.dim = [1.8, 1.96, 0.39];
    p.tv = { y: 1.36, z: 0.03 };
    return p;
  } },
  liso_led: { nome: "Preto liso com luz atrás", txt: "Chapa lisa sem emendas e luz em volta: a TV some no painel e a parede ganha profundidade.", tvMax: 75, kgMax: 45, dim: [1.8, 1.4, 0.36], lrv: 5, faz({ c, led: lc, w = 1.8 } = {}) {
    const m = new Molde("painel");
    corpo(m, "mat", w, 0.62, 2.02, 0.022, 0);
    m.em(0, 0, 0.022, () => {
    });
    for (const s of [-1, 1]) led(m, [s * (w / 2 - 0.03), 0.7, 6e-3], [s * (w / 2 - 0.03), 1.98, 6e-3], [s * 0.94, 0, -0.34], 1.7, lc, true);
    led(m, [-w / 2 + 0.05, 2, 6e-3], [w / 2 - 0.05, 2, 6e-3], [0, 0.94, -0.34], 1.7, lc, true);
    const a = bancada(m, "mat", w, { y: 0.62, h: 0.18, z: 0 });
    passaFio(m, 0, 0.86, 0.022);
    passaFio(m, 0, 1.36, 0.022);
    return fim(m, { mat: LACA(c), fita_c: { cor: "#fff", rug: 0.5, emi: corLed(lc || "#fff"), emiI: 3, grupo: 4 } }, { w, y1: 2.02, prof: 0.36, tvZ: 0.022, apoios: [a] });
  } },
  ripado_nog: { nome: "Ripado de nogueira", txt: "Ripas de madeira de verdade aquecem a sala e ainda quebram o eco da voz.", tvMax: 75, kgMax: 40, dim: [1.8, 2.3, 0.36], lrv: 16, faz({ c, w = 1.8, mad = "nogueira" } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1;
    ripas(m, "mat", -w / 2, w / 2, 0.12, y1, 0.014);
    corpo(m, "laca", Math.min(1.52, w - 0.2), 1.02, 1.76, 0.016, 0, {});
    m.em(0, 0, 0, () => {
    });
    const a = bancada(m, "mat", w - 0.1, { y: 0.6, h: 0.2, z: 0.034, d: 0.33 });
    passaFio(m, 0, 0.72, 0.036);
    const p = fim(m, { mat: COR[mad](c), laca: LACA() }, { w, y1, prof: 0.37, tvZ: 0.036, apoios: [a] });
    return p;
  } },
  ripado_preto: { nome: "Ripado preto", txt: "Mesmo ritmo das ripas, em preto fosco: contraste alto e nenhum reflexo na hora do filme.", tvMax: 75, kgMax: 40, dim: [1.8, 2.3, 0.36], lrv: 4, faz({ c, w = 1.8 } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1;
    ripas(m, "mat", -w / 2, w / 2, 0.12, y1, 0.014, { p: 0.03, larg: 0.66 });
    for (const s of [-1, 1]) led(m, [s * (w / 2 + 4e-3), 0.16, 8e-3], [s * (w / 2 + 4e-3), y1 - 0.04, 8e-3], [s * 0.94, 0, -0.34], 1.3);
    const a = bancada(m, "laca", w - 0.1, { y: 0.6, h: 0.18, z: 0.034, d: 0.33 });
    passaFio(m, 0, 0.72, 0.036);
    return fim(m, { mat: { cor: c || "#151516", rug: 0.62, det: "madeira", detA: 0.5 }, laca: LACA(c) }, { w, y1, prof: 0.37, tvZ: 0.035, apoios: [a] });
  } },
  marmore: { nome: "Pedra escura com madeira", txt: "Placa única de pedra atrás da TV e uma faixa de ripas ao lado; fácil de limpar e muito elegante.", tvMax: 75, kgMax: 45, dim: [1.8, 2.3, 0.36], lrv: 12, faz({ c, w = 1.8, pedra = "nero" } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1, r = 0.4;
    m.caixa("pedra", [w - r, y1 - 0.1, 0.02], [r / 2, (y1 + 0.1) / 2, 0.01], { r: 1e-3, L: 0.1, uvz: [0.2, 0.1] });
    ripas(m, "mad", -w / 2, -w / 2 + r, 0.1, y1, 0.01, { p: 0.034 });
    led(m, [-w / 2 + r + 3e-3, 0.14, 0.022], [-w / 2 + r + 3e-3, y1 - 0.04, 0.022], [0.8, 0, -0.6], 0.9);
    const a = bancada(m, "mad", w - 0.06, { y: 0.58, h: 0.2, z: 0.022, d: 0.34, tampo: "pedra" });
    passaFio(m, r / 2, 0.74, 0.02);
    return fim(m, { pedra: { ...MAT[pedra], ...c ? { cor: c } : {} }, mad: F.nogueira() }, { w, y1, prof: 0.37, tvZ: 0.021, apoios: [a] });
  } },
  marmore_claro: { nome: "Mármore claro", txt: "Pedra clara com veios suaves; reflete a luz e deixa a sala maior.", tvMax: 75, kgMax: 45, dim: [1.8, 2.3, 0.36], lrv: 70, faz({ c, w = 1.8 } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1;
    for (const s of [-1, 1]) m.caixa("pedra", [w / 2 - 8e-4, y1 - 0.1, 0.02], [s * w / 4, (y1 + 0.1) / 2, 0.01], { r: 8e-4, L: 0.1, uvz: [s > 0 ? 0.2 : 1.9, 0.1] });
    for (const s of [-1, 1]) led(m, [s * (w / 2 + 4e-3), 0.14, 6e-3], [s * (w / 2 + 4e-3), y1 - 0.04, 6e-3], [s * 0.94, 0, -0.34], 1.3);
    const a = bancada(m, "mad", w - 0.06, { y: 0.58, h: 0.19, z: 0.022, d: 0.34 });
    passaFio(m, 0, 0.72, 0.02);
    return fim(m, { pedra: { ...MAT.calacatta, ...c ? { cor: c } : {} }, mad: F.carvalho() }, { w, y1, prof: 0.37, tvZ: 0.021, apoios: [a] });
  } },
  cimento: { nome: "Placas de concreto", txt: "Concreto fotografado de obra real; combina com metal preto e madeira.", tvMax: 75, kgMax: 45, dim: [1.8, 2.3, 0.36], lrv: 33, faz({ c, w = 1.8 } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1, h = (y1 - 0.1) / 3;
    for (let j = 0; j < 3; j++) for (const s of [-1, 1]) {
      const x = s * w / 4, y = 0.1 + h * (j + 0.5);
      m.caixa("conc", [w / 2 - 3e-3, h - 3e-3, 0.024], [x, y, 0.012], { r: 14e-4, L: 0.1 });
      for (const a2 of [-1, 1]) for (const b of [-1, 1]) m.em(x + a2 * (w / 4 - 0.1), y + b * (h / 2 - 0.1), 0.0242, () => m.cilindro("furo_c", 0.01, 6e-4, { seg: 22, gi: false }), [H2, 0, 0]);
    }
    const a = bancada(m, "metal", w - 0.1, { y: 0.6, h: 0.17, z: 0.025, d: 0.33, vazia: false });
    passaFio(m, 0, 0.74, 0.0245);
    return fim(m, { conc: { tex: "f_reboco", esc: [1.4, 1.4], cor: c || "#d6d6d4", rug: 0.95, nor: 1, det: "cimento", detA: 0.5 }, furo_c: { cor: "#4c4b49", rug: 0.95 }, metal: { cor: "#1b1c1e", rug: 0.42, det: "escovado", f0: 0.06 } }, { w, y1, prof: 0.36, tvZ: 0.025, apoios: [a] });
  } },
  nichos: { nome: "Nichos iluminados", txt: "Colunas de nichos com luz própria dos dois lados da TV para expor o que você gosta.", tvMax: 55, kgMax: 40, dim: [1.8, 2.3, 0.3], lrv: 20, faz({ c, w = 1.8, mad = "carvalho" } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1, c1 = 0.27, z = 0.022, d = 0.24;
    corpo(m, "laca", w - 2 * c1, 0.4, y1, z);
    const ap = [];
    for (const s of [-1, 1]) {
      const x = s * (w / 2 - c1 / 2), e = 0.018, N = 4, h = (y1 - 0.4) / N;
      for (const q of [-1, 1]) m.caixa("mad", [e, y1 - 0.4, d], [x + q * (c1 / 2 - e / 2), (y1 + 0.4) / 2, d / 2], { r: 1e-3, veio: "y", L: 0.12 });
      m.caixa("mad", [c1 - 2 * e, y1 - 0.4 - 2 * e, 8e-3], [x, (y1 + 0.4) / 2, 4e-3], { r: 4e-4, veio: "y", L: 0.1 });
      for (let j = 0; j <= N; j++) {
        const y = 0.4 + h * j + (j === 0 ? e / 2 : j === N ? -e / 2 : 0);
        m.caixa("mad", [c1 - 2 * e, e, d - 4e-3], [x, y, d / 2], { r: 1e-3, veio: "x", L: 0.09 });
        if (j) led(m, [x - c1 / 2 + e + 0.012, y - e / 2 - 3e-3, 0.014], [x + c1 / 2 - e - 0.012, y - e / 2 - 3e-3, 0.014], [0, -0.8, 0.6], 0.85);
        if (j < N) ap.push({ y: y + e / 2, x0: x - c1 / 2 + e, x1: x + c1 / 2 - e, z0: 0.01, z1: d, livre: h - 0.04, carga: 6, nome: "nicho " + (j + 1) });
      }
    }
    const a = bancada(m, "laca", w - 2 * c1 - 0.01, { y: 0.62, h: 0.2, z, d: 0.32 });
    passaFio(m, 0, 0.76, z);
    return fim(m, { laca: LACA(c || "#1d1e20"), mad: COR[mad]() }, { w, y1, prof: 0.34, tvZ: z, apoios: [a, ...ap] });
  } },
  baixo: { nome: "Só a bancada suspensa", txt: "Parede livre e um rack flutuante com luz embaixo: a sala parece mais larga.", tvMax: 85, kgMax: 0, dim: [1.8, 0.62, 0.36], lrv: 0, faz({ c, w = 1.8, mad = "nogueira" } = {}) {
    const m = new Molde("painel");
    const a = bancada(m, "mad", w, { y: 0.52, h: 0.26, d: 0.36 });
    return fim(m, { mad: c ? LACA(c) : COR[mad]() }, { w, y1: 0.53, prof: 0.36, tvZ: 0, tvY: 1.25, apoios: [a] });
  } },
  reforcado: { nome: "Reforçado para TV gigante", txt: 'Estrutura dobrada e barra de aço por trás para 85" nesta parede. TV de 98" a 100" tem 2,2 m de largura: só cabe na parede lateral.', tvMax: 85, kgMax: 80, dim: [1.92, 2.3, 0.32], lrv: 5, faz({ c, w = 1.92 } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.08;
    const n = 3, g = w / n;
    for (let i = 0; i < n; i++) m.caixa("mat", [g - 2e-3, y1 - 0.4, 0.036], [-w / 2 + g * (i + 0.5), (y1 + 0.4) / 2, 0.018], { r: 15e-4, veio: "y", L: 0.1 });
    for (const y of [1.18, 1.54]) m.caixa("inox", [w - 0.3, 0.05, 4e-3], [0, y, 0.0382], { r: 8e-4, gi: false });
    for (const s of [-1, 1]) led(m, [s * (w / 2 - 0.02), 0.44, 8e-3], [s * (w / 2 - 0.02), y1 - 0.04, 8e-3], [s * 0.94, 0, -0.34], 1.4, null, true);
    const a = bancada(m, "mat", w, { y: 0.48, h: 0.16, z: 0, d: 0.34 });
    passaFio(m, 0, 0.66, 0.036);
    return fim(m, { mat: LACA(c || "#1a1b1d") }, { w, y1, prof: 0.34, tvZ: 0.04, tvY: 1.3, apoios: [a] });
  } },
  hexa: { nome: "Gamer com hexágonos", txt: "Relevo hexagonal com três cores de luz; some com a luz apagada e vira cenário com ela acesa.", tvMax: 65, kgMax: 35, dim: [1.8, 2.3, 0.36], lrv: 6, faz({ c, led: lc, w = 1.8 } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1, cs = [lc || "#7a4dff", "#2f8bff", "#ff3d8b"];
    corpo(m, "laca", w, 0.4, y1, 0.012);
    const R2 = 0.115, dx = R2 * 1.5 + 6e-3, dy = R2 * Math.sqrt(3) + 7e-3;
    let k = 0;
    for (let i = -7; i <= 7; i++) for (let j = -1; j < 11; j++) {
      const x = i * dx, y = 0.4 + dy * (j + 0.5) + (i & 1 ? dy / 2 : 0);
      if (Math.abs(x) > w / 2 - R2 - 2e-3 || y - R2 * 0.87 < 0.66 || y + R2 * 0.87 > y1 - 4e-3) continue;
      const f = new Shape();
      for (let q = 0; q < 6; q++) {
        const a2 = q * PI / 3;
        f[q ? "lineTo" : "moveTo"](Math.cos(a2) * R2, Math.sin(a2) * R2);
      }
      f.closePath();
      const fora = Math.abs(x) > 0.7 || y > 1.8;
      const h = fora ? 0.018 + 0.016 * ((i * 7 + j * 13) % 3 + 3) % 3 * 0.5 : 0.014;
      m.em(x, y, 0.012, () => m.extrude("laca2", f, fora ? h : 0.014, { b: 25e-4, s: 2, L: 0.14 }));
      if (fora && (i * 5 + j * 3 + 20) % 4 === 0) {
        const g = new Shape();
        for (let q = 0; q < 6; q++) {
          const a2 = q * PI / 3;
          g[q ? "lineTo" : "moveTo"](Math.cos(a2) * R2 * 0.8, Math.sin(a2) * R2 * 0.8);
        }
        g.closePath();
        const cc = k++ % 3;
        m.em(x, y, 0.012 + h, () => m.extrude("hx" + cc, g, 3e-3, { b: 1e-3, gi: false }));
        m.luz({ tipo: 0, g: 4, p: [x, y, 0.018 + h], u: [R2 * 0.65, 0, 0], v: [0, R2 * 0.65, 0], n: [0, 0, 1], c: corLed(cs[cc], 0.55), area: R2 * R2 * 1.7, r: 4e-3 });
      }
    }
    const a = bancada(m, "laca2", w, { y: 0.6, h: 0.18, z: 0.012, d: 0.34 });
    passaFio(m, 0, 0.74, 0.026);
    const M = {};
    cs.forEach((q, i) => M["hx" + i] = { cor: "#fff", rug: 0.6, emi: corLed(q), emiI: 0.9, grupo: 4 });
    return fim(m, { laca: LACA(c), laca2: { cor: c || "#1c1d20", rug: 0.5, det: "plastico" }, ...M }, { w, y1, prof: 0.35, tvZ: 0.028, apoios: [a] });
  } },
  moldura_led: { nome: "Moldura com luz fina", txt: "Linhas de luz de 5 mm cortando o painel liso: visual de loja de tecnologia.", tvMax: 75, kgMax: 45, dim: [1.8, 2.3, 0.36], lrv: 7, faz({ c, led: lc, w = 1.8 } = {}) {
    const m = new Molde("painel");
    const y1 = ALT.H - 0.1, xs = [-w / 2, -w / 2 + 0.3, w / 2 - 0.12, w / 2];
    for (let i = 0; i < 3; i++) corpo(m, "mat", xs[i + 1] - xs[i] - 6e-3, 0.1, y1, 0.026, (xs[i] + xs[i + 1]) / 2);
    corpo(m, "fundo_preto", w - 0.01, 0.1, y1, 8e-3);
    for (const x of [xs[1], xs[2]]) led(m, [x, 0.12, 0.02], [x, y1 - 0.02, 0.02], [0, 0, 1], 1.15, lc);
    const a = bancada(m, "mat", w, { y: 0.6, h: 0.18, z: 0.026, d: 0.33 });
    passaFio(m, 0.09, 0.74, 0.026);
    return fim(m, { mat: LACA(c || "#232427"), fita_c: { cor: "#fff", rug: 0.5, emi: corLed(lc || "#fff"), emiI: 3, grupo: 4 } }, { w, y1, prof: 0.36, tvZ: 0.027, apoios: [a] });
  } },
  sem: { nome: "Sem painel", txt: "Só a parede: o suporte da TV vai direto no reboco, com bucha para tijolo.", tvMax: 85, kgMax: 0, dim: [0, 0, 0], lrv: 0, faz: null }
};

// v2/js/superficies.js
var T = ["sala", "quarto", "escritorio"];
var lrv = (m) => {
  const c = corLuz(m);
  return Math.round(100 * (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]));
};
var V = (nome, mat, txt, estilos, cores = null, o = {}) => ({ nome, mat, txt, estilos, cores, amb: T, lrv: lrv(mat(null)), ...o });
var pl = (l, p = {}) => ({ l, o: [0.05, 0.08], tipo: 0, rejunte: 16e-4, cor: "#a9a69f", varia: 0.035, ...p });
var g_ = (c, k) => k ? linear(c).map((x) => Math.min(3.2, x * k)) : c;
var chao = (tex, esc, cor, { ganho = 0, ...o } = {}) => (c) => ({ tex, esc: Array.isArray(esc) ? esc : [esc, esc], cor: g_(c || cor || "#ffffff", ganho), rug: 1, f0: 0.045, planar: 1, ...o });
var PISOS = {
  atual: V("O seu piso de hoje", (c) => ({ ...MAT.piso, ...c ? { cor: c } : {} }), "Porcelanato claro 60 × 60 que já está aí. Em bom estado, é o que menos custa manter.", ["minimal", "cinza"]),
  porc_claro: V("Porcelanato claro acetinado 90 × 90", chao("f_argila", 1.7, "#f1ede6", { ganho: 1.3, rug: 0.62, nor: 0.1, det: "polido", detA: 0.1, piso: pl([0.9, 0.9], { cor: "#d3cfc7" }) }), "Peças grandes, quase sem rejunte: a sala parece maior e a luz rende mais.", ["minimal", "japandi"], [{ n: "Branco quente", c: "#f1ede6" }, { n: "Areia", c: "#d9cfbf" }, { n: "Cinza pérola", c: "#cfcfcd" }]),
  porc_cinza: V("Porcelanato cimento 90 × 90", chao("f_reboco", 2.1, "#cfd0d2", { ganho: 1.15, rug: 0.72, nor: 0.18, det: "cimento", detA: 0.12, piso: pl([0.9, 0.9], { cor: "#8d8d8c" }) }), "Cinza com manchas de cimento de verdade; esconde poeira e combina com preto e madeira.", ["cinza", "industrial"], [{ n: "Cinza claro", c: "#cfd0d2" }, { n: "Cinza médio", c: "#9c9ea1" }, { n: "Grafite", c: "#66686b" }]),
  porc_grafite: V("Porcelanato grafite 60 × 120", chao("f_conc_esc", 1.9, "#b9babd", { rug: 0.8, nor: 0.35, det: "cimento", detA: 0.15, piso: pl([0.6, 1.2], { cor: "#3c3c3e", varia: 0.05 }) }), "Escuro e fosco: não reflete a TV no chão. Pede boa luz e mostra mais a poeira.", ["cinema", "grafite", "gamer"]),
  marmore: V("Porcelanato mármore 120 × 120", chao("f_marm", 2.4, "#ffffff", { ganho: 1.6, rug: 0.42, nor: 0.05, f0: 0.05, det: "polido", detA: 0.05, piso: pl([1.2, 1.2], { cor: "#c9c8c6", varia: 0.02, pedra: 2 }) }), "Veios suaves e brilho de verdade. Use antiderrapante perto da porta da rua.", ["grafite", "hotel"]),
  marmore_calacatta: V("Porcelanato calacatta polido", chao("calacatta", 1.5, "#ffffff", { rug: 0.9, f0: 0.05, det: "polido", detA: 0.05, piso: pl([0.9, 0.9], { cor: "#d8d6d2", varia: 0.015, pedra: 2 }) }), "Branco com veio dourado; reflete bastante e deixa tudo mais claro.", ["hotel", "minimal"]),
  madeira_carvalho: V("Vinílico carvalho natural", chao("f_piso_carv", 1.2, "#e8dccb", { ganho: 1.7, rug: 1, nor: 0.6, det: "madeira", detA: 0.25 }), "Réguas quentes e silenciosas, coladas por cima do piso atual em um dia.", ["japandi", "verde"], [{ n: "Natural", c: "#e8dccb" }, { n: "Mel", c: "#d9b98f" }, { n: "Lavado", c: "#f3efe8" }]),
  madeira_clara: V("Vinílico carvalho claro", chao("f_lamin", [1, 1], "#efe9df", { rug: 1, nor: 0.5, det: "madeira", detA: 0.3, piso: { l: [1.22, 0.18], o: [0.1, 0.03], tipo: 1, rejunte: 9e-4, cor: "#8f7f69", varia: 0.1 } }), "Madeira bem clara, estilo escandinavo; ilumina sem esfriar a sala.", ["japandi", "minimal", "ape"]),
  madeira_nogueira: V("Vinílico nogueira", chao("f_nog", [1.05, 1.05], "#c9b3a0", { ganho: 1.3, rug: 0.95, nor: 0.5, det: "madeira", detA: 0.35, piso: { l: [1.22, 0.18], o: [0.2, 0.05], tipo: 1, rejunte: 9e-4, cor: "#2e211a", varia: 0.12 } }), "Escuro e acolhedor; fica melhor com paredes claras.", ["hotel", "cinema", "verde"]),
  madeira_cinza: V("Vinílico cinza envelhecido", chao("f_carv", [1.05, 1.05], "#b4b8bd", { ganho: 1.8, rug: 1, nor: 0.6, det: "madeira", detA: 0.35, piso: { l: [1.22, 0.18], o: [0.2, 0.05], tipo: 1, rejunte: 9e-4, cor: "#3d3c3a", varia: 0.1 } }), "Madeira acinzentada que conversa com sofá cinza e LED frio.", ["cinza", "tech", "industrial"]),
  espinha: V("Espinha de peixe em carvalho", chao("f_espinha", 1.5, "#f7ead9", { ganho: 1.5, rug: 3.2, nor: 0.55, det: "madeira", detA: 0.2 }), "Desenho clássico em versão atual; guia o olhar da porta até a janela.", ["hotel", "verde", "japandi"], [{ n: "Natural", c: "#f7ead9" }, { n: "Tabaco", c: "#b58f6c" }, { n: "Cinza", c: "#c3c4c6" }]),
  cimento: V("Cimento queimado contínuo", chao("f_reboco", 2.6, "#b3b4b6", { rug: 0.6, nor: 0.22, det: "cimento", detA: 0.2 }), "Sem rejunte nenhum. Dá para aplicar por cima do piso atual com microcimento.", ["industrial", "grafite"], [{ n: "Cinza", c: "#b3b4b6" }, { n: "Areia", c: "#c8bda9" }, { n: "Chumbo", c: "#6d6f72" }]),
  epoxi_preto: V("Porcelanato preto brilhante", chao("f_argila", 1.7, "#1b1c1e", { rug: 0.22, nor: 0.05, f0: 0.05, det: "polido", detA: 0.05, piso: pl([0.8, 0.8], { cor: "#0c0c0d", varia: 0 }) }), "Reflete a TV e os LEDs como um espelho escuro. Marca pegadas: é bonito, mas dá trabalho.", ["gamer", "cinema"]),
  carpete: V("Carpete cinza de cinema", (c) => ({ ...F.carpete(c || "#8b8c8f"), esc: [0.7, 0.7] }), "Abafa o eco e deixa o som da TV mais limpo. Evite se alguém tem alergia.", ["cinema", "hotel"], [{ n: "Cinza", c: "#8b8c8f" }, { n: "Grafite", c: "#4a4b4e" }, { n: "Areia", c: "#c4b7a3" }, { n: "Azul-noite", c: "#33405a" }])
};
var tinta = (cor) => (c) => ({ cor: c || cor, rug: 0.9, det: "pintura", f0: 0.04 });
var PAREDES = {
  atual: null,
  branco: V("Branco quente fosco", tinta("#eeebe4"), "A base mais segura: devolve quase toda a luz e aceita qualquer decoração.", ["minimal", "japandi", "ape"], [{ n: "Branco quente", c: "#eeebe4" }, { n: "Branco puro", c: "#f3f3f1" }, { n: "Gelo", c: "#e4e6e6" }]),
  greige: V("Greige", tinta("#cfc6b8"), "Cinza com bege: aquece sem escurecer.", ["japandi", "hotel"]),
  cinza: V("Cinza claro", tinta("#bdbfc1"), "Neutro frio que deixa o LED e a TV aparecerem.", ["cinza", "tech"], [{ n: "Claro", c: "#bdbfc1" }, { n: "Médio", c: "#8d9094" }]),
  grafite: V("Grafite fosco", tinta("#45474b"), "Atrás da TV, melhora o contraste e disfarça a tela desligada.", ["cinema", "grafite", "gamer"]),
  preto: V("Preto fosco de cinema", tinta("#1c1d1f"), "Não devolve luz: a imagem do projetor e da TV fica mais viva.", ["cinema", "gamer"]),
  verde: V("Verde sálvia", tinta("#8f9c86"), "Descansa a vista e combina com madeira e plantas.", ["verde"], [{ n: "Sálvia", c: "#8f9c86" }, { n: "Oliva", c: "#66705a" }, { n: "Floresta", c: "#34463b" }]),
  azul: V("Azul-petróleo", tinta("#2f4a57"), "Uma parede só já dá personalidade; use atrás do sofá ou da TV.", ["hotel", "tech"], [{ n: "Petróleo", c: "#2f4a57" }, { n: "Noite", c: "#26324a" }, { n: "Névoa", c: "#a9b8c1" }]),
  terracota: V("Terracota", tinta("#b0704f"), "Quente e atual; peça para equilibrar com branco e madeira clara.", ["verde"], [{ n: "Terracota", c: "#b0704f" }, { n: "Argila", c: "#c79a7f" }]),
  cimento: V("Cimento queimado", (c) => ({ tex: "f_reboco", esc: [1.9, 1.9], cor: g_(c || "#c9cbce", 1.3), rug: 1, nor: 0.8, det: "cimento", detA: 0.4 }), "Manchas e marcas de desempenadeira fotografadas de uma parede real.", ["industrial", "cinza"], [{ n: "Cinza", c: "#c9cbce" }, { n: "Areia", c: "#d4c8b4" }, { n: "Chumbo", c: "#7d8084" }]),
  concreto: V("Placas de concreto", (c) => ({ tex: "f_placa", esc: [3.6, 3.6], cor: c || "#ffffff", rug: 1, nor: 1, det: "cimento", detA: 0.4 }), "Placas de 1,20 m com furos, como em prédio de concreto aparente.", ["industrial", "grafite", "tech"]),
  textura: V("Argila natural", (c) => ({ tex: "f_argila", esc: [1.6, 1.6], cor: g_(c || "#e2d6c4", 1.3), rug: 1.1, nor: 1, det: "cimento", detA: 0.4 }), "Textura manual e fosca que muda com a luz da tarde.", ["japandi", "hotel"], [{ n: "Areia", c: "#e2d6c4" }, { n: "Barro", c: "#c9a184" }, { n: "Branca", c: "#f0ede7" }]),
  tijolo: V("Tijolinho aparente", (c) => ({ tex: "f_tijolo", esc: [1.1, 1.1], cor: c || "#ffffff", rug: 1, nor: 1.2, det: "cimento", detA: 0.4 }), "Tijolo fotografado, com relevo de verdade. Fica ótimo em uma parede só.", ["industrial"]),
  tijolo_branco: V("Tijolinho branco", (c) => ({ tex: "f_tij_branco", esc: [1.1, 1.1], cor: c || "#ffffff", rug: 1, nor: 1.2, det: "pintura", detA: 0.5 }), "O relevo do tijolo sem escurecer a sala.", ["ape", "minimal", "industrial"]),
  marmore: V("Mármore em placas grandes", (c) => ({ tex: "f_marm", esc: [2.4, 2.4], cor: g_(c || "#ffffff", 1.6), rug: 0.6, nor: 0.1, f0: 0.05, det: "polido", detA: 0.05, piso: { l: [1.2, 1.2], o: [0, 0.2], tipo: 0, rejunte: 12e-4, cor: "#bdbcba", varia: 0.02, parede: 1 } }), "Porcelanato grande que imita pedra; reflete a luz com suavidade.", ["hotel", "grafite"])
};
PAREDES.atual = V("Como está hoje", () => MAT.branco, "Cimento queimado atrás do painel e branco nas outras.", ["cinza"]);
var R = (nome, op, txt, estilos, cor, cores = null) => ({ nome, txt, estilos, amb: T, cores, op, mat: (c) => op(c).mats?.rodape || MAT.rodape, lrv: lrv(op(null).mats?.rodape || MAT.rodape) });
var bra = (c) => ({ cor: c || "#efeeea", rug: 0.45, det: "plastico", detE: 0.01, detA: 0.25, f0: 0.045 });
var RODAPES = {
  atual: R("Como é hoje", (c) => c ? { mats: { rodape: { ...MAT.rodape, cor: c } } } : {}, "Porcelanato igual ao piso, com 9 cm.", ["minimal"]),
  branco10: R("Branco reto 10 cm", (c) => ({ h: 0.1, e: 0.014, mats: { rodape: bra(c) } }), "Poliestireno branco: não estraga com água na limpeza.", ["minimal", "japandi"]),
  branco15: R("Branco alto 15 cm", (c) => ({ h: 0.15, e: 0.015, mats: { rodape: bra(c) } }), "Mais presença e proteção contra vassoura e robô aspirador.", ["hotel"]),
  branco20: R("Branco com friso 20 cm", (c) => ({ h: 0.2, e: 0.016, tipo: "frisado", mats: { rodape: bra(c) } }), "O friso fino dá acabamento de projeto.", ["hotel", "ape"]),
  preto7: R("Preto fino 7 cm", (c) => ({ h: 0.07, e: 0.01, mats: { rodape: { ...MAT.mdf_preto, cor: c || "#161617" } } }), "Linha preta contornando a sala; casa com painel e esquadrias pretas.", ["cinema", "gamer", "industrial"]),
  grafite10: R("Grafite 10 cm", (c) => ({ h: 0.1, e: 0.012, mats: { rodape: bra(c || "#46484c") } }), "Esconde marcas e some em paredes escuras.", ["grafite", "cinza"]),
  madeira: R("Madeira natural 8 cm", (c) => ({ h: 0.08, e: 0.013, mats: { rodape: F.carvalho(c) } }), "Combina com o piso de madeira ou esquenta um piso claro.", ["japandi", "verde"]),
  nogueira: R("Nogueira 8 cm", (c) => ({ h: 0.08, e: 0.013, mats: { rodape: F.nogueira(c) } }), "Tom escuro para conversar com painel ripado.", ["hotel", "verde"]),
  aluminio: R("Alumínio 5 cm", (c) => ({ h: 0.05, e: 8e-3, mats: { rodape: { ...MAT.aluminio, ...c ? { cor: c } : {} } } }), "Perfil metálico baixo, visual de loja de tecnologia.", ["tech", "gamer"]),
  cor_parede: R("Na cor da parede", (c) => ({ h: 0.08, e: 0.01, mats: { rodape: { cor: c || "#eeebe4", rug: 0.7, det: "pintura" } } }), "Pintado junto com a parede: o pé-direito parece mais alto.", ["minimal", "ape"])
};
var pano = (f, c0, o = {}) => (c) => ({ ...f(c || c0), dupla: 1, ...o });
var criaCortinas = (S2, { vaos = null, ondas = null } = {}) => {
  const YT = S2.HL - 0.1, ZC = S2.D - 0.107;
  const wave = (mat, o = {}) => ({ c, abre = 0 } = {}) => {
    const m = mat(c), b = { y: YT, z: ZC, h: YT - 0.026, estilo: "trilho", aros: false, amp: 0.046, mat: m, abre, ...o };
    if (ondas) return [["varao", varao({ trilho: true, y: YT, z: ZC, x0: ondas[0].a, x1: ondas.at(-1).b })], ...ondas.map((q, i) => ["cort" + (i + 1), cortina({ id: "cort" + (i + 1), ...q, ...b, sala: S2 })])];
    return [["varao", varao({ trilho: true, y: YT, z: ZC })], ["cort1", cortina({ id: "cort1", a: 1.08, b: S2.W - 0.03, lado: 1, larg: 3.1, dobras: 11, seed: 4, ...b })], ["cort2", cortina({ id: "cort2", a: 0.03, b: 1.08, lado: 1, ap: [0.955, 1.255], larg: 1.9, dobras: 7, seed: 9, ...b })]];
  };
  const animada = (p, poe, abre, yt, yb, k) => {
    let t = abre, v = 0, mex = false;
    p.alvo = abre;
    const V0 = p.pc.V.slice(), P0 = p.pc.P.slice();
    const luz = (it) => {
      const f = k(t);
      for (const [A, B] of [[p.pc.V, V0], [p.pc.P, P0]]) for (let i = 1; i < A.length; i += 3) A[i] = yt - (yt - B[i]) * f;
      p.pc.caixas = null;
      if (it?.pc) it.pc.caixas = null;
    };
    Object.defineProperty(p, "aberto", { get: () => t });
    p.abre = (x) => {
      p.alvo = Math.max(0, Math.min(1, x));
    };
    luz(null);
    let novo = true;
    p.aoVivo = (dt, it) => {
      if (novo) {
        novo = false;
        poe(t, it);
        if (p.cena) p.cena.rd.mudou = true;
      }
      const d = p.alvo - t;
      if (Math.abs(d) < 1e-4) {
        if (mex) {
          mex = false;
          v = 0;
          luz(it);
          p.cena?.fimMov(it.chave);
        }
        return false;
      }
      if (!mex) {
        mex = true;
        p.cena?.comecaMov(it.chave);
      }
      dt = Math.min(dt, 0.2);
      const q = Math.sign(d) * Math.min(0.62, 0.06 + Math.abs(d) * 2.6);
      v += (q - v) * Math.min(1, dt * 7);
      t += Math.abs(v * dt) >= Math.abs(d) ? d : v * dt;
      poe(t, it);
      return true;
    };
    return p;
  };
  const JAN = () => ({ x: (S2.J.a + S2.J.b) / 2, w: S2.J.b - S2.J.a + 0.16, y0: S2.J.y0 - 0.1, y1: S2.J.y1 + 0.16 });
  const POR = () => ({ x: (S2.P3.a + S2.P3.b) / 2, w: S2.P3.b - S2.P3.a + 0.14, y0: 0.03, y1: S2.P3.h + 0.14 });
  function rolo(id, v, mat, abre) {
    const m = new Molde(id), h = v.y1 - v.y0, z = S2.D - 0.055, yt = v.y1 - 0.012;
    m.caixa("ferro", [v.w + 0.03, 0.075, 0.075], [v.x, v.y1 + 0.025, S2.D - 0.04], { r: 3e-3, s: 2, L: 0.2, gi: false });
    m.superficie("__pano", (a, b) => [v.x + (0.5 - a) * v.w, yt - b * h, z], { nu: 1, nv: 1, gu: 20, gv: 20, dupla: true, off: 0.012 });
    m.no("pano", [v.x, yt, z], () => m.superficie("pano", (a, b) => [(0.5 - a) * v.w, -b * h, 22e-4 * Math.sin(a * 9) * b], { nu: 20, nv: 24, gi: false, dupla: true, esc: [v.w, h] }));
    m.no("barra", [v.x, yt, z], () => m.caixa("ferro", [v.w, 0.024, 0.01], [0, -h, 0], { r: 3e-3, gi: false }));
    m.no("rolo", [v.x, v.y1 + 0.016, S2.D - 0.045], () => m.em(-v.w / 2, 0, 0, () => m.cilindro("pano", 0.026, v.w, { gi: false, seg: 40 }), [0, 0, -Math.PI / 2]));
    const L = Math.min(h, 0.95);
    m.tubo("corrente", [[v.x + v.w / 2 + 4e-3, v.y1, z - 0.02], [v.x + v.w / 2 + 4e-3, v.y1 - L, z - 0.02], [v.x + v.w / 2 + 4e-3, v.y1 - L - 4e-3, z - 0.026], [v.x + v.w / 2 + 4e-3, v.y1 - L, z - 0.032], [v.x + v.w / 2 + 4e-3, v.y1, z - 0.032]], 16e-4, { reto: true, lados: 6 });
    const p = feito(m, { pano: mat, __pano: mat, ferro: MAT.branco_fosco, corrente: MAT.branco_fosco }, {});
    const f = (t) => 1 - 0.95 * t;
    return animada(p, (t, it) => {
      const k = f(t);
      it.nos.pano.scale.y = k;
      it.nos.barra.position.y = yt + h * (1 - k);
      it.nos.rolo.rotation.x = (1 - k) * h / 0.03;
    }, abre, yt, v.y0, f);
  }
  const GIRA = 0.22;
  function laminas(id, v, mat, abre, { passo = 0.044, l = 0.05, e = 24e-4 } = {}) {
    const m = new Molde(id), h = v.y1 - v.y0, n = Math.floor((h - 0.06) / passo), z = S2.D - 0.055, yt = v.y1 - 0.045, yb = yt - n * passo, pil = e + 9e-4;
    m.caixa("lam", [v.w, 0.048, 0.06], [v.x, v.y1, z], { r: 2e-3, veio: "x", L: 0.2, gi: false });
    m.superficie("__lam", (a, b) => [v.x + (0.5 - a) * (v.w - 6e-3), yt + 0.015 - b * (n * passo + 0.03), z], { nu: 1, nv: 1, gu: 14, gv: 18, dupla: true, off: 0.03 });
    for (let i = 0; i < n; i++) m.no("l" + i, [v.x, yt - i * passo, z], () => m.caixa("lam", [v.w - 6e-3, e, l], [0, 0, 0], { r: 9e-4, s: 2, veio: "x", gi: false, L: 0.6 }));
    const fx = v.w > 1 ? [-0.38, 0, 0.38] : [-0.34, 0.34];
    m.no("cad", [v.x, yt + 0.02, z], () => {
      for (const s of fx) for (const q of [-1, 1]) m.tubo("cad", [[s * v.w, 0, q * (l / 2 + 15e-4)], [s * v.w, -(yt + 0.02 - yb), q * (l / 2 + 15e-4)]], 8e-4, { reto: true, lados: 6 });
    });
    m.no("barra", [v.x, yb, z], () => {
      m.caixa("lam", [v.w - 4e-3, 0.02, 0.052], [0, 0, 0], { r: 2e-3, s: 3, veio: "x", L: 0.2, gi: false });
      for (const s of fx) m.caixa("cad", [0.012, 4e-3, 0.014], [s * v.w, -0.011, 0], { r: 1e-3, gi: false });
    });
    m.tubo("cad", [[v.x + v.w / 2 - 0.05, yt + 0.02, z - 0.034], [v.x + v.w / 2 - 0.05, yt - Math.min(0.75, h * 0.6), z - 0.036]], 11e-4, { reto: true, lados: 6 });
    m.em(v.x + v.w / 2 - 0.05, yt - Math.min(0.75, h * 0.6) - 0.034, z - 0.036, () => m.revolve("lam", [[15e-4, 0.036], [4e-3, 0.032], [7e-3, 0.012], [6e-3, 1e-3], [0, 0]].reverse(), { seg: 22, gi: false }));
    m.tubo("cad", [[v.x - v.w / 2 + 0.05, yt + 0.02, z - 0.034], [v.x - v.w / 2 + 0.05, yt - Math.min(0.65, h * 0.5), z - 0.037]], 32e-4, { reto: true, lados: 6 });
    const p = feito(m, { lam: mat, __lam: mat, cad: { cor: "#d8d4ca", rug: 0.85, det: "linho", detE: 0.01 } }, {});
    const topo = yt - n * pil - 0.012, barra = (t) => {
      const q = Math.max(0, (t - GIRA) / (1 - GIRA));
      return yb + (topo - yb) * q;
    };
    return animada(p, (t, it) => {
      const g = Math.min(1, t / GIRA), yB = barra(t);
      it.nos.barra.position.y = yB;
      it.nos.cad.scale.y = (yt + 0.02 - yB) / (yt + 0.02 - yb);
      for (let i = 0; i < n; i++) {
        const q = it.nos["l" + i], r = yt - i * passo, b = yB + 0.012 + (n - 1 - i) * pil, y = Math.max(r, b);
        q.position.y = y;
        q.rotation.x = -(1 - g) * 1.22 * (y > r + 2e-3 ? 0 : 1);
      }
    }, abre, yt + 0.015, yb, (t) => Math.max(0.04, (yt + 0.015 - barra(t)) / (yt + 0.015 - yb)));
  }
  const duas = (f, mat, o) => ({ c, abre = 0 } = {}) => vaos ? vaos.map((v, i) => ["cort" + (i + 1), f("cort" + (i + 1), v, mat(c), abre, o)]) : [["cort1", f("cort1", JAN(), mat(c), abre, o)], ["cort2", f("cort2", POR(), mat(c), abre, o)]];
  const K = (nome, mat, txt, estilos, faz, cores = null) => ({ nome, mat, txt, estilos, amb: T, cores, lrv: lrv(mat(null)), ...faz ? { faz: faz.call ? faz : null } : {} });
  const lin = pano(F.linho, "#e5ded1"), vel = pano(F.veludo, "#55585e"), blk = pano(F.tecido, "#8d8f93"), voi = (c) => ({ cor: c || "#f3f1ec", rug: 0.95, det: "linho", detA: 0.6, pelo: 0.3, dupla: 1 }), nog = (c) => F.nogueira(c), carv = (c) => F.carvalho(c);
  const CORTINAS2 = {
    atual: { nome: "A sua cortina de hoje", mat: (c) => c ? { ...MAT.cortina, cor: c } : null, txt: "Duas folhas com ilhós no varão branco.", estilos: [], amb: T, lrv: lrv(MAT.cortina), cores: null },
    sem: { nome: "Sem cortina", txt: "Janela e porta livres. De dia entra mais luz e de noite dá para ver de fora.", faz: () => [], estilos: [], amb: T, cores: null },
    linho_varao: K("Linho no varão", lin, "Aproveita o varão que já existe; tecido com trama de linho.", ["japandi", "verde", "ape"], null, [{ n: "Cru", c: "#e5ded1" }, { n: "Cinza", c: "#b2b3b3" }, { n: "Areia", c: "#cbb99c" }]),
    linho_trilho: K("Linho em ondas, do teto ao chão", lin, "Trilho escondido no cortineiro: ondas iguais e pé-direito que parece maior.", ["japandi", "hotel", "minimal"], wave(lin), [{ n: "Cru", c: "#e5ded1" }, { n: "Branco", c: "#f1efea" }, { n: "Cinza", c: "#b2b3b3" }]),
    voal: K("Voal branco em ondas", voi, "Deixa a claridade passar e protege do olhar de fora durante o dia.", ["minimal", "ape"], wave(voi)),
    veludo: K("Veludo pesado", vel, "Segura luz e som: ajuda no cinema em casa.", ["cinema", "hotel"], wave(vel), [{ n: "Grafite", c: "#55585e" }, { n: "Verde", c: "#3b5145" }, { n: "Azul-noite", c: "#2b3550" }, { n: "Areia", c: "#b9a88e" }]),
    blackout: K("Blackout cinza em ondas", blk, "Escurece de verdade para o projetor e para dormir no sofá-cama.", ["cinema", "gamer", "cinza", "tech"], wave(blk), [{ n: "Cinza", c: "#8d8f93" }, { n: "Preto", c: "#26272a" }, { n: "Branco", c: "#e6e4df" }]),
    rolo_claro: K("Persiana rolô clara", (c) => ({ cor: c || "#e9e6de", rug: 0.92, det: "tela", detA: 0.7, dupla: 1 }), "Some quando sobe e libera a parede da janela para a mesa.", ["minimal", "ape", "tech"], duas(rolo, (c) => ({ cor: c || "#e9e6de", rug: 0.92, det: "tela", detA: 0.7, dupla: 1 })), [{ n: "Branca", c: "#e9e6de" }, { n: "Areia", c: "#c9bda8" }]),
    rolo_preto: K("Persiana rolô preta", (c) => ({ cor: c || "#232427", rug: 0.92, det: "tela", detA: 0.7, dupla: 1 }), "Fácil de limpar e sem tecido sobrando perto dos equipamentos.", ["gamer", "tech", "industrial"], duas(rolo, (c) => ({ cor: c || "#232427", rug: 0.92, det: "tela", detA: 0.7, dupla: 1 })), [{ n: "Preta", c: "#232427" }, { n: "Grafite", c: "#55575b" }]),
    lamina_madeira: K("Persiana de madeira clara", carv, "Lâminas de 5 cm: você regula a luz sem perder a privacidade.", ["japandi", "verde"], duas(laminas, carv)),
    lamina_nogueira: K("Persiana de nogueira", nog, "Madeira escura que acompanha o painel ripado.", ["hotel", "industrial"], duas(laminas, nog)),
    lamina_preta: K("Persiana preta de alumínio", (c) => ({ cor: c || "#1f2022", rug: 0.45, det: "plastico", detE: 0.01, detA: 0.25 }), "Lâminas finas e precisas; corta o reflexo na tela.", ["cinema", "gamer", "grafite"], duas(laminas, (c) => ({ cor: c || "#1f2022", rug: 0.45, det: "plastico", detE: 0.01, detA: 0.25 })))
  };
  return CORTINAS2;
};
var CORTINAS = criaCortinas(S);
var cx = (y, w, h, d, z0 = 0, x = 0) => ({ c: [x, y, z0 + d / 2], d: [w, h, d] });
var banc = (y, h, w, z0, d, x = 0) => ({ caixas: cx(y + 9e-3 - h / 2 - 9e-3, w, h + 0.018, d, z0, x), tampo: { id: "bancada", nome: "bancada do painel", y: y + 9e-3, x, z: z0 + d / 2, w: w - 0.02, d: d - 0.02, livre: 0.9 } });
var G = { liso_led: [1.8, 0.62, 2.02, 0.022, [0.62, 0.18, 1.8, 0, 0.36]], ripado_nog: [1.8, 0.12, 0, 0.034, [0.6, 0.2, 1.7, 0.034, 0.33]], ripado_preto: [1.8, 0.12, 0, 0.034, [0.6, 0.18, 1.7, 0.034, 0.33]], marmore: [1.8, 0.1, 0, 0.03, [0.58, 0.2, 1.74, 0.022, 0.34]], marmore_claro: [1.8, 0.1, 0, 0.02, [0.58, 0.19, 1.74, 0.022, 0.34]], cimento: [1.8, 0.1, 0, 0.024, [0.6, 0.17, 1.7, 0.025, 0.33]], nichos: [1.26, 0.4, 0, 0.022, [0.62, 0.2, 1.25, 0.022, 0.32]], baixo: [1.8, 0.26, 0.53, 2e-3, [0.52, 0.26, 1.8, 0, 0.36]], reforcado: [1.92, 0.4, 0, 0.04, [0.48, 0.16, 1.92, 0, 0.34]], hexa: [1.8, 0.4, 0, 0.03, [0.6, 0.18, 1.8, 0.012, 0.34]], moldura_led: [1.8, 0.1, 0, 0.026, [0.6, 0.18, 1.8, 0.026, 0.33]] };
var criaPaineis = (H) => {
  const PAINEIS3 = {};
  for (const [k, p] of Object.entries(PAINEIS)) {
    const g = G[k];
    if (!g) {
      PAINEIS3[k] = { ...p, ...p.faz ? { faz: (o) => comAltura(H, () => p.faz(o)) } : {} };
      continue;
    }
    const [w, y0, y1_, e, b] = g, y1 = y1_ || H - 0.1;
    const B = banc(...b);
    const extra = k === "nichos" ? [-1, 1].map((s) => cx((y1 + 0.4) / 2, 0.27, y1 - 0.4, 0.24, 0, s * 0.765)) : [];
    const tn = k === "nichos" ? [-1, 1].flatMap((s) => [0, 1, 2, 3].map((j) => ({ id: "nicho" + (s < 0 ? "e" : "d") + j, nome: "nicho iluminado", y: 0.4 + (y1 - 0.4) / 4 * j + (j ? 9e-3 : 0.018), x: s * 0.765, z: 0.125, w: 0.225, d: 0.21, livre: (y1 - 0.4) / 4 - 0.05 }))) : [];
    PAINEIS3[k] = { ...p, faz: (o) => comAltura(H, () => p.faz(o)), y0, y1, caixas: [...k === "baixo" ? [] : [cx((y0 + y1) / 2, w, y1 - y0, e)], B.caixas, ...extra], tampos: [B.tampo, ...tn], vaoTV: { y0: b[0] + 0.07, y1: k === "baixo" ? H - 0.2 : y1 - 0.02, w: k === "nichos" ? 1.26 : Math.max(w, 1.92) }, zTV: e, passaFio: k !== "baixo", reforcado: k === "reforcado" };
  }
  return PAINEIS3;
};
var PAINEIS2 = criaPaineis(S.H);
var provaCortina = (o, abre = 0, c = null) => CORTINAS[o].faz({ c, abre })[0][1];
var rev = (l, cor, o = {}, r = {}) => (c) => ({ tex: "f_argila", esc: [1.7, 1.7], cor: g_(c || cor, 1.12), rug: 0.16, nor: 0.05, f0: 0.05, det: "polido", detA: 0.1, piso: { l, o: [0, 0], tipo: 0, rejunte: 22e-4, cor: "#c9c6c0", varia: 0.05, parede: 1, ...r }, ...o });
var M4 = ["cozinha", "banheiro", "lavanderia"];
var Vm = (...a) => ({ ...V(...a), amb: M4 });
var REVESTIMENTOS = {
  metro: Vm("Metrô branco 10 × 20", rev([0.2, 0.1], "#f2f0ea", {}, { tipo: 0.6 }), "Tijolinho esmaltado com junta alternada: reflete a luz e limpa com pano.", ["minimal"], [{ n: "Branco", c: "#f2f0ea" }, { n: "Areia", c: "#d9cdb9" }, { n: "Verde", c: "#5d7463" }, { n: "Azul", c: "#3d5a6c" }, { n: "Preto", c: "#232426" }]),
  metro_verde: Vm("Metrô verde-garrafa", rev([0.2, 0.1], "#33513f", { rug: 0.12 }, { tipo: 0.6, cor: "#8c8f86", varia: 0.16 }), "Esmalte com variação de tom entre as peças, como cerâmica artesanal.", ["verde"]),
  kitkat: Vm("Kit-kat vertical", rev([0.0235, 0.145], "#eae6dc", { rug: 0.2 }, { rejunte: 16e-4, varia: 0.09 }), "Bastões de 2 × 14 cm em pé: textura fina que alonga a parede.", ["japandi"], [{ n: "Off-white", c: "#eae6dc" }, { n: "Sálvia", c: "#93a08a" }, { n: "Terracota", c: "#b0704f" }, { n: "Azul", c: "#46687c" }, { n: "Preto", c: "#242527" }]),
  quadrado: Vm("Quadradinho 10 × 10", rev([0.1, 0.1], "#efece4", { rug: 0.2 }, { rejunte: 25e-4 }), "Volta dos anos 70 em versão limpa. Rejunte colorido muda tudo.", ["ape"], [{ n: "Branco", c: "#efece4" }, { n: "Verde-água", c: "#a9c2b6" }, { n: "Mostarda", c: "#c99a3b" }, { n: "Rosé", c: "#d3aa9c" }]),
  porcelanato: Vm("Porcelanato claro 60 × 120", rev([1.2, 0.6], "#efebe3", { rug: 0.55 }, { rejunte: 15e-4, cor: "#d3cfc7", varia: 0.02 }), "Peças grandes, quase sem rejunte para esfregar.", ["minimal"], [{ n: "Claro", c: "#efebe3" }, { n: "Areia", c: "#d6cbb9" }, { n: "Cinza", c: "#a9abad" }]),
  calacatta: Vm("Lâmina calacatta", (c) => ({ ...MAT.calacatta, cor: c || "#ffffff", rug: 0.8, piso: { l: [1.6, 1.2], o: [0, 0], tipo: 0, rejunte: 1e-3, cor: "#cfcdc9", varia: 0.01, parede: 1, pedra: 2 } }), "Veios contínuos do balcão ao armário. Uma peça só atrás do fogão.", ["hotel"]),
  nero: Vm("Lâmina preta com veio", (c) => ({ ...MAT.nero, cor: c || "#ffffff", rug: 1.8, piso: { l: [1.6, 1.2], o: [0, 0], tipo: 0, rejunte: 1e-3, cor: "#111112", varia: 0.01, parede: 1, pedra: 2 } }), "Dramático e fácil de limpar; peça luz embaixo dos armários.", ["grafite"]),
  travertino: Vm("Travertino", (c) => ({ ...MAT.travertino, cor: c || "#ffffff", rug: 0.8, piso: { l: [1.2, 0.6], o: [0, 0], tipo: 0, rejunte: 12e-4, cor: "#c9b79c", varia: 0.04, parede: 1, pedra: 2 } }), "Pedra quente e natural. Sele antes de usar perto do fogão.", ["hotel"]),
  cimenticio: Vm("Porcelanato cimento 60 × 120", (c) => ({ tex: "f_reboco", esc: [2.1, 2.1], cor: g_(c || "#c4c6c8", 1.2), rug: 0.7, nor: 0.25, det: "cimento", detA: 0.12, piso: { l: [1.2, 0.6], o: [0, 0], tipo: 0, rejunte: 15e-4, cor: "#8f9091", varia: 0.03, parede: 1 } }), "Visual de cimento sem o risco de manchar de gordura.", ["industrial"], [{ n: "Cinza", c: "#c4c6c8" }, { n: "Chumbo", c: "#6f7275" }]),
  granilite: Vm("Granilite", (c) => ({ tex: "granilite", esc: [1.2, 1.2], cor: c || "#ffffff", rug: 0.7, f0: 0.05, det: "polido", detA: 0.1, piso: { l: [0.9, 0.9], o: [0, 0], tipo: 0, rejunte: 12e-4, cor: "#cfcbc3", varia: 0.02, parede: 1 } }), "Pedrinhas coloridas polidas: alegre e fácil de manter.", ["ape"])
};

export {
  varao,
  cortina,
  PISOS,
  PAREDES,
  RODAPES,
  criaCortinas,
  CORTINAS,
  criaPaineis,
  PAINEIS2 as PAINEIS,
  provaCortina,
  REVESTIMENTOS
};
