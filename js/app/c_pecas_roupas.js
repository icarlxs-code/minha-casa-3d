import {
  escreve
} from "./c_pecas_marcas.js";
import {
  alea,
  ruido
} from "./c_nucleo_malha.js";
import {
  CatmullRomCurve3,
  Vector3
} from "./c_build_three.module.js";

// v2/js/pecas/roupas.js
var { PI, sin, cos, abs, sqrt, min, max, pow, hypot } = Math;
var E = PI / 2;
var lim = (x, a = 0, b = 1) => min(b, max(a, x));
var mix = (a, b, t) => a + (b - a) * t;
var liso = (t) => {
  t = lim(t);
  return t * t * (3 - 2 * t);
};
var T = (tex, cm, cor, o = {}) => ({ tex, esc: [cm / 100, cm / 100, 1], cor, rug: 1, f0: 0.035, pelo: 0.22, dupla: 1, det: "linho", detA: 0.12, detE: 0.03, ...o });
var TECIDO = { malha: (c) => T("r_malha", 3.6, c), trico: (c) => T("r_trico", 9, c, { pelo: 0.5 }), punho: (c) => T("r_punho", 3.6, c), jeans: (c) => T("r_jeans", 3.2, c, { pelo: 0.08 }), oxford: (c) => T("r_oxford", 2.4, c, { pelo: 0.08 }), xad: (c) => T(c === "azul" ? "r_xad_a" : "r_xad_v", 13, "#ffffff", { pelo: 0.35 }), la: (c) => T("r_la", 7, c, { pelo: 0.6 }), moletom: (c) => T("r_malha", 3, c, { pelo: 0.55 }), nylon: (c) => T("r_nylon", 6, c, { pelo: 0, f0: 0.05, rug: 0.9 }) };
var FIO = { cor: "#c98a3a", rug: 0.6, det: "linho", detE: 4e-3 };
var AVI = { botao: { cor: "#ece8df", rug: 0.28, det: "plastico", f0: 0.05 }, rebite: { cor: "#a8693c", rug: 0.34, met: 1 }, ziper: { cor: "#9da0a4", rug: 0.3, met: 1 }, etiq: { cor: "#f1f0ec", rug: 0.8, det: "linho", detE: 4e-3 }, tinta: { cor: "#17181b", rug: 0.8 }, couro: { cor: "#8a5a34", rug: 0.62, det: "couro", detE: 0.02 }, fio: FIO, cabm: { tex: "freijo", esc: [0.4, 0.4], rug: 0.8 }, cabv: { cor: "#26272a", rug: 0.95, pelo: 0.8, det: "veludo" }, gancho: { cor: "#c4c7ca", rug: 0.18, met: 1 }, branco: { cor: "#f2f1ee", rug: 0.8, det: "linho", detE: 0.01 } };
var Armario = class {
  constructor() {
    this.M = { ...AVI };
  }
  tec(t, c) {
    const k = t + String(c).replace("#", "");
    this.M[k] ||= TECIDO[t](c);
    return k;
  }
};
function vinco(a, b, s, { comp = 0.24 } = {}) {
  let t = 0;
  for (let i = 0; i < 3; i++) {
    const g = [0.35, -0.62, 1.25][i], c = cos(g), n = sin(g), f = [1, 1.45, 0.8][i], x = (a * c + b * n) * f + 0.55 * ruido(a * 0.7 + i * 5, b * 0.7, s + i), y = (b * c - a * n) * f * comp, q = 1 - min(1, abs(ruido(x + s * 2.3 + i * 9, y, s * 1.7 + i * 3)) * 1.85), m = lim(0.5 + 1.6 * ruido(a * 0.45 + i * 7, b * 0.45 + s, s * 3 + i));
    t += q * q * (3 - 2 * q) * m * [1, 0.75, 0.6][i];
  }
  return t - 0.6;
}
function manta(m, mat, path, W, t, { x = 0, s = 1, s0 = 1, on = 16e-4, nu = 84, nv = 40, giro = false, cx = 0 } = {}) {
  const C = new CatmullRomCurve3(path.map((p) => new Vector3(0, p[1], p[0])), false, "centripetal"), N = 160, P = [], D = [];
  for (let i = 0; i <= N; i++) {
    const p = C.getPointAt(i / N), d = C.getTangentAt(i / N);
    P.push([p.z, p.y]);
    D.push([d.z, d.y]);
  }
  const comp = C.getLength(), em = (A, k) => {
    k = lim(k) * N;
    const i = min(N - 1, k | 0), f = k - i;
    return [mix(A[i][0], A[i + 1][0], f), mix(A[i][1], A[i + 1][1], f)];
  };
  const cap = t * E / comp;
  m.superficie(mat, (u, v) => {
    const q = u * (2 + 4 * cap) % (2 + 4 * cap);
    let k, lado, vir = 0;
    if (q < 1) {
      k = q;
      lado = 1;
    } else if (q < 1 + 2 * cap) {
      k = 1;
      lado = 1;
      vir = (q - 1) / (2 * cap) * PI;
    } else if (q < 2 + 2 * cap) {
      k = 2 + 2 * cap - q;
      lado = -1;
    } else {
      k = 0;
      lado = -1;
      vir = (q - 2 - 2 * cap) / (2 * cap) * PI;
    }
    const a = (v - 0.5) * 2, aa = abs(a), Rc = t * 1.25, ph = aa > 0.74 ? (aa - 0.74) / 0.26 * E : 0, X = Math.sign(a) * (aa > 0.74 ? 1 - Rc * (1 - sin(ph)) / (W / 2) : aa / 0.74 * (1 - Rc / (W / 2))), e = cos(ph), [z, y] = em(P, k), d = em(D, k), l = hypot(...d) || 1, n = [-d[1] / l, d[0] / l];
    let nz = n[0] * lado, ny = n[1] * lado;
    if (vir) {
      const c = cos(vir), q2 = sin(vir), dz = (k ? 1 : -1) * d[0] / l, dy = (k ? 1 : -1) * d[1] / l;
      nz = nz * c + dz * q2;
      ny = ny * c + dy * q2;
    }
    const px = X * W / 2, on1 = (ruido(px * 7, z * 7, s0 * 1.7) * 1.6 + vinco(px * 22, z * 22, s0) * 1.7 + 1.1 * (1 - X * X)) * on, T_ = t * e, be = 45e-4 * ruido(k * comp * 9, s * 2.3 + (X > 0 ? 5 : 0), s) * pow(abs(X), 6);
    return [x + cx + px + be, max(4e-4, y + ny * T_ + on1 * e), z + nz * T_];
  }, { nu, nv, gi: false, ciclo: true, esc: [comp * 2, W], giro: !giro });
}
function voltas(n, d, t, { folga = 6e-4, y = 0, rec = 0 } = {}) {
  const P = [], p = 2 * t + folga, zf = d / 2 - t * 1.3, zt = -d / 2 + t * 1.3;
  for (let i = 0; i < n; i++) {
    const Y = y + t + i * p, ida = (n - 1 - i) % 2 === 1;
    const a = ida ? zt : zf, b = ida ? zf : zt;
    const re = i === n - 1 ? rec : 0;
    for (const q of [0, 0.25, 0.5, 0.75, 1]) P.push([mix(a, b + (b < 0 ? re : -re), q), Y]);
    if (i < n - 1) P.push([b + (ida ? 1 : -1) * t * 1.15, Y + p / 2]);
  }
  return P;
}
function pesponto(m, mat, pts, { passo = 4e-3, r = 36e-5, alt = 2e-4 } = {}) {
  const c = new CatmullRomCurve3(pts.map((p) => new Vector3(...p)), false, "centripetal"), L = c.getLength(), n = max(1, Math.round(L / passo));
  for (let i = 0; i < n; i++) {
    const a = c.getPointAt((i + 0.14) / n), b = c.getPointAt((i + 0.86) / n);
    m.tubo(mat, [[a.x, a.y + alt, a.z], [(a.x + b.x) / 2, (a.y + b.y) / 2 + alt + r * 0.8, (a.z + b.z) / 2], [b.x, b.y + alt, b.z]], r, { lados: 5, n: 2, tampa: false });
  }
}
var botao = (m, p, r = 56e-4, rot = [0, 0, 0], mat = "botao") => m.em(p[0], p[1], p[2], () => {
  m.revolve(mat, [[0, 1e-3], [r * 0.62, 1e-3], [r * 0.74, 2e-3], [r * 0.94, 22e-4], [r, 12e-4], [r * 0.96, 0]], { seg: 22, gi: false });
  for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) m.em(a * 12e-4, 95e-5, b * 12e-4, () => m.cilindro("tinta", 5e-4, 3e-4, { seg: 6, gi: false }));
}, rot);
function etiqueta(m, p, marca, tam = "M", w = 0.034, h = 0.018, rot = [0, 0, 0]) {
  m.em(p[0], p[1] + (rot[0] ? 0 : 9e-4), p[2], () => {
    m.superficie("etiq", (u, v) => [(u - 0.5) * w, 4e-4 + 9e-4 * sin(v * PI) + 4e-4 * sin(u * PI), (0.5 - v) * h], { nu: 8, nv: 6, gi: false, dupla: true });
    m.em(0, 16e-4, -15e-4, () => escreve(m, "tinta", marca, 5e-3, [0, 0, 0], { alto: 1e-4 }), [-E, 0, 0]);
    m.em(0, 15e-4, 58e-4, () => escreve(m, "tinta", tam, 26e-4, [0, 0, 0], { alto: 1e-4 }), [-E, 0, 0]);
  }, rot);
}
var G = { fina: { nu: 150, nv: 72 }, media: { nu: 60, nv: 26 } };
function base(m, mat, w, d, t, n, y, s, det) {
  const q = det ? G.fina : G.media;
  manta(m, mat, voltas(n, d, t, { y }), w, t, { s, on: t * (det ? 0.13 : 0.34), ...q });
  const H = n * (2 * t + 6e-4);
  m.caixa(mat, [w - 0.014, H - 5e-3, d - 0.02], [0, y + H / 2, 0], { r: 15e-4, s: 1, L: 0.055, faces: "xXYzZ" });
  return y + H;
}
function golaCareca(m, A, mat, rib, y, zf, { a = 0.082, b = 0.062, l = 0.019, h = 24e-4, marca = "HERING", tam = "M", v = 0 } = {}) {
  const za = zf - 0.01, P = (q, e) => {
    const c = cos(q), s = sin(q);
    return [c * (a + e), za - (s * (b + e) + (v ? pow(s, 5) * v : 0))];
  };
  m.superficie(mat, (u, w) => {
    const q = u * PI, [x, z] = P(q, 0);
    return [x * w, y + 7e-4, mix(za + 1e-3, z, w)];
  }, { nu: 30, nv: 6, gi: false, esc: [0.2, 0.06], dupla: true });
  m.superficie(rib, (u, w) => {
    const c = u * 2 - 1, dip = 0.013 * (1 - c * c);
    return [c * (a + 4e-3), y + 21e-4 + h * 0.8 * sin(w * PI), za + 4e-3 - dip - (w - 0.5) * l * 0.85];
  }, { nu: 36, nv: 8, gi: false, esc: [0.18, l], dupla: true });
  etiqueta(m, [0, y + 14e-4, za - 0.03], marca, tam);
  m.superficie(rib, (u, w) => {
    const q = u * PI, [x, z] = P(q, w * l);
    return [x, y + 4e-4 + h * pow(sin(lim(w * 0.94 + 0.03) * PI), 0.55), z];
  }, { nu: 64, nv: 10, gi: false, esc: [0.3, l], inv: true, dupla: true });
  const pts = [];
  for (let i = 0; i <= 22; i++) {
    const [x, z] = P(i / 22 * PI, l + 32e-4);
    pts.push([x, y + 9e-4, z]);
  }
  return pts;
}
var DOBRA = {
  camiseta(m, A, { c = "#1a1c20", y = 0, s = 1, w = 0.255, d = 0.31, topo = false, marca = "HERING", tam = "M", v = 0 } = {}) {
    const mat = A.tec("malha", c), t = 46e-4, h = base(m, mat, w, d, t, 2, y, s, topo);
    if (topo) {
      const rib = A.tec("punho", c), p = golaCareca(m, A, mat, rib, h - 12e-4, d / 2 - t, { marca, tam, v });
      const k = A.tec("malha", c);
      pesponto(m, k, p, { passo: 34e-4, r: 3e-4 });
    }
    return h;
  },
  polo(m, A, { c = "#23364f", y = 0, s = 1, w = 0.255, d = 0.31, topo = false, marca = "LACOSTE" } = {}) {
    const mat = A.tec("oxford", c), t = 52e-4, h = base(m, mat, w, d, t, 2, y, s, topo);
    if (topo) colarinho(m, A, A.tec("punho", c), mat, h - 1e-3, d / 2 - t - 4e-3, { mole: 1, botoes: 2, marca });
    return h;
  },
  social(m, A, { c = "#dfe6ee", y = 0, s = 1, w = 0.25, d = 0.32, topo = false, xad = null, marca = "RESERVA" } = {}) {
    const mat = xad ? A.tec("xad", xad) : A.tec("oxford", c), t = 44e-4, h = base(m, mat, w, d, t, 2, y, s, topo);
    if (topo) {
      colarinho(m, A, mat, mat, h - 1e-3, d / 2 - t - 4e-3, { botoes: 4, marca, comp: d - 0.07 });
      const x0 = 0.036, x1 = 0.112, z0 = d / 2 - 0.155, z1 = z0 - 0.092, Y = h + 3e-4;
      m.superficie(mat, (u, q) => [mix(x0, x1, u), Y + 11e-4 * pow(sin(u * PI) * 1, 0.2) * pow(sin(q * PI), 0.2), mix(z0, z1 + -0.012 * (1 - abs(u * 2 - 1)), q)], { nu: 16, nv: 16, gi: false, esc: [0.076, 0.09], dupla: true });
    }
    return h;
  },
  moletom(m, A, { c = "#7d8187", y = 0, s = 1, w = 0.28, d = 0.33, topo = false, marca = "NIKE", capuz = true } = {}) {
    const mat = A.tec("moletom", c), rib = A.tec("punho", c), t = 98e-4, h = base(m, mat, w, d, t, 2, y, s, topo);
    if (topo) {
      if (!capuz) golaCareca(m, A, mat, rib, h - 16e-4, d / 2 - t, { a: 0.086, b: 0.052, l: 0.024, h: 45e-4, marca });
      else {
        const zc = d / 2 - 0.088, Y = h - 4e-3;
        m.superficie(mat, (u, q) => {
          const a = u * PI * 2, r = q, X = cos(a), Z = sin(a), k = pow(max(0, 1 - pow(r, 3.2)), 0.5), dob = 45e-4 * sin(a * 3 + 1) * sin(r * PI) + 3e-3 * ruido(X * r * 4, Z * r * 4, s);
          return [X * r * 0.108 * (1 - 0.12 * max(0, -Z)), Y + k * (0.03 + dob) * (1 - 0.35 * max(0, -Z) * r), zc + Z * r * 0.082 - 0.01 * max(0, -Z) * r];
        }, { nu: 64, nv: 26, gi: false, ciclo: true, esc: [0.6, 0.1] });
        m.superficie(rib, (u, q) => {
          const a = PI + u * PI, b = q * 2 * PI;
          return [cos(a) * (0.08 + 6e-3 * cos(b)), Y + 85e-4 + 58e-4 * sin(b), zc + sin(a) * (0.06 + 6e-3 * cos(b)) - 0.012];
        }, { nu: 48, nv: 10, gi: false, ciclo: false, esc: [0.2, 0.04] });
        for (const q of [-1, 1]) {
          const x = q * 0.034, z = zc - 0.066;
          m.em(x, Y + 0.01, z - 2e-3, () => m.revolve("ziper", [[22e-4, 4e-4], [4e-3, 1e-3], [46e-4, 2e-4]], { seg: 18, gi: false }));
          m.tubo("branco", [[x, Y + 0.011, z - 2e-3], [x + q * 6e-3, Y + 88e-4, z - 0.022], [x + q * 2e-3 - 4e-3, Y + 68e-4, z - 0.06], [x + q * 0.01, Y + 66e-4, z - 0.098]], 21e-4, { lados: 10, n: 26 });
          m.tubo("ziper", [[x + q * 98e-4, Y + 66e-4, z - 0.096], [x + q * 0.0118, Y + 66e-4, z - 0.108]], 24e-4, { lados: 10, n: 2, reto: true });
        }
      }
    }
    return h;
  },
  trico(m, A, { c = "#cdbfa6", y = 0, s = 1, w = 0.28, d = 0.32, topo = false, v = 0 } = {}) {
    const mat = A.tec("trico", c), t = 88e-4, h = base(m, mat, w, d, t, 2, y, s, topo);
    if (topo) golaCareca(m, A, mat, A.tec("punho", c), h - 16e-4, d / 2 - t, { a: 0.08, b: 0.052, l: 0.026, h: 52e-4, marca: "ZARA", v });
    return h;
  },
  jeans(m, A, { c = "#46597a", y = 0, s = 1, w = 0.235, d = 0.3, topo = false, marca = "LEE" } = {}) {
    const mat = A.tec("jeans", c), t = 56e-4, h = base(m, mat, w, d, t, 3, y, s, topo);
    if (topo) {
      const Y = h - 4e-4, z0 = d / 2 - 0.016;
      const cos_ = [[-w / 2 + 4e-3, w / 2 - 4e-3]];
      void cos_;
      m.superficie(mat, (u, q) => [(u - 0.5) * (w - 6e-3), Y + 26e-4 * pow(sin(q * PI), 0.25) * pow(sin(u * PI), 0.1), z0 - q * 0.038], { nu: 40, nv: 10, gi: false, esc: [w, 0.038], dupla: true });
      for (const z of [z0 - 35e-4, z0 - 0.0345]) pesponto(m, "fio", [[-w / 2 + 6e-3, Y + 26e-4, z], [0, Y + 28e-4, z], [w / 2 - 6e-3, Y + 26e-4, z]]);
      for (const x of [-0.074, 0.082]) m.caixa(mat, [0.011, 3e-3, 0.05], [x, Y + 36e-4, z0 - 0.02], { r: 12e-4, s: 2, gi: false });
      m.caixa("couro", [0.062, 14e-4, 0.034], [0.03, Y + 36e-4, z0 - 0.019], { r: 5e-4, s: 2, gi: false });
      m.em(0.03, Y + 435e-5, z0 - 0.0165, () => escreve(m, "tinta", marca, 78e-4, [0, 0, 0], { alto: 1e-4 }), [-E, 0, 0]);
      const X0 = -0.066, X1 = 0.066, zA = z0 - 0.075, zB = zA - 0.112, zC = zA - 0.136, cx = -0.012, F = (o) => [[X0 + o, zA - o * 0.3], [X0 + 7e-3 + o, zB + o * 0.4], [0, zC + o * 1.05], [X1 - 7e-3 - o, zB + o * 0.4], [X1 - o, zA - o * 0.3]].map(([a, b]) => [a + cx, Y + 21e-4, b]);
      m.superficie(mat, (u, q) => {
        const a = u * 2 - 1, l = mix(0.066, 0.059, q), fim = mix(zB, zC, 1 - abs(a));
        return [cx + a * l, Y + 19e-4 * pow(max(0, 1 - pow(abs(a), 14)), 0.4) * pow(sin(lim(q * 0.98 + 0.01) * PI), 0.12), mix(zA, fim, q)];
      }, { nu: 30, nv: 30, gi: false, esc: [0.13, 0.13], dupla: true });
      for (const o of [3e-3, 82e-4]) {
        const f = F(o);
        for (let i = 0; i < 4; i++) pesponto(m, "fio", [f[i], [(f[i][0] + f[i + 1][0]) / 2, f[i][1], (f[i][2] + f[i + 1][2]) / 2], f[i + 1]]);
      }
      for (const o of [4e-3, 0.015]) pesponto(m, "fio", [[X0 + 4e-3 + cx, Y + 21e-4, zA - o], [cx, Y + 22e-4, zA - o], [X1 - 4e-3 + cx, Y + 21e-4, zA - o]]);
      for (const o of [0, 55e-4]) pesponto(m, "fio", [[X0 + 0.012 + cx, Y + 22e-4, zA - 0.05 - o], [X0 + 0.04 + cx, Y + 22e-4, zA - 0.063 - o], [cx, Y + 22e-4, zA - 0.077 - o], [X1 - 0.04 + cx, Y + 22e-4, zA - 0.063 - o], [X1 - 0.012 + cx, Y + 22e-4, zA - 0.05 - o]]);
      for (const x of [X0 + 6e-3, X1 - 6e-3]) m.em(x + cx, Y + 2e-3, zA - 6e-3, () => m.revolve("rebite", [[0, 16e-4], [18e-4, 16e-4], [26e-4, 7e-4], [45e-4, 5e-4], [47e-4, 0]], { seg: 20, gi: false }));
      ;
    }
    return h;
  },
  cueca(m, A, { c = "#22262e", y = 0, s = 1, w = 0.105, d = 0.095, topo = true, marca = "LUPO" } = {}) {
    const mat = A.tec("malha", c), t = 36e-4, h = base(m, mat, w, d, t, 2, y, s, topo), el = "el" + c.slice(1);
    A.M[el] = { ...TECIDO.punho(c === "#e9e8e4" ? "#20232a" : "#dcdcd8"), pelo: 0.05 };
    if (topo) {
      const z0 = d / 2 - 3e-3;
      m.superficie(el, (u, q) => [(u - 0.5) * (w - 2e-3), h - 6e-4 + 2e-3 * pow(sin(q * PI), 0.22) * pow(sin(u * PI), 0.12), z0 - q * 0.034], { nu: 30, nv: 8, gi: false, esc: [w, 0.034], giro: false, dupla: true });
      m.em(0, h + 16e-4, z0 - 0.0205, () => escreve(m, c === "#e9e8e4" ? "branco" : "tinta", marca, 0.0125, [0, 0, 0], { alto: 2e-4, esp: 0.12 }), [-E, 0, 0]);
      for (const z of [z0 - 3e-3, z0 - 0.031]) pesponto(m, mat, [[-w / 2 + 4e-3, h + 14e-4, z], [0, h + 15e-4, z], [w / 2 - 4e-3, h + 14e-4, z]], { passo: 3e-3, r: 3e-4 });
      pesponto(m, mat, [[-0.022, h - 2e-4, z0 - 0.036], [-0.013, h, z0 - 0.062], [-4e-3, h - 4e-4, -d / 2 + 6e-3]], { passo: 32e-4, r: 3e-4 });
      pesponto(m, mat, [[0.022, h - 2e-4, z0 - 0.036], [0.013, h, z0 - 0.062], [4e-3, h - 4e-4, -d / 2 + 6e-3]], { passo: 32e-4, r: 3e-4 });
    }
    return h;
  },
  calcinha(m, A, { c = "#d8a7a9", y = 0, s = 1, w = 0.1, d = 0.085, topo = true } = {}) {
    const mat = A.tec("malha", c), t = 27e-4, h = base(m, mat, w, d, t, 2, y, s, topo), r = "rn" + c.slice(1);
    A.M[r] = { ...TECIDO.oxford(c), pelo: 0.1 };
    if (topo) {
      const z0 = d / 2 - 2e-3;
      m.superficie(r, (u, q) => {
        const onda = 26e-4 * abs(sin(u * PI * 13));
        return [(u - 0.5) * (w - 2e-3), h - 3e-4 + 12e-4 * sin(q * PI) + 6e-4 * sin(u * PI * 26) * q, z0 - q * (0.013 + onda)];
      }, { nu: 104, nv: 6, gi: false, esc: [w, 0.016], dupla: true });
      for (const q of [-1, 1]) m.superficie(r, (u, k) => {
        const a = u * PI * 2, R = sin(min(1, k * 1.05) * PI) ** 0.6;
        return [q * k * 85e-4, h + 24e-4 + 11e-4 * sin(a) * R, z0 - 95e-4 + 42e-4 * cos(a) * R * (0.5 + 0.5 * k)];
      }, { nu: 14, nv: 12, gi: false, ciclo: true });
      m.em(0, h + 24e-4, z0 - 95e-4, () => m.caixa(r, [3e-3, 3e-3, 34e-4], [0, 0, 0], { r: 12e-4, gi: false }));
    }
    return h;
  },
  // par de meias virado um no outro
  meia(m, A, { c = "#e7e6e2", c2 = "#23262c", y = 0, s = 1 } = {}) {
    const mat = A.tec("malha", c), rib = A.tec("punho", c), l2 = A.tec("punho", c2), h = 0.04;
    m.superficie(mat, (u, v) => {
      const a = u * PI * 2, b = (v - 0.5) * PI, e = pow(cos(b), 0.62);
      return [cos(a) * e * 0.04 + 12e-4 * ruido(a * 2, v * 6, s), y + h / 2 + sin(a) * e * 0.02 + 1e-3 * ruido(a * 3, v * 5, s + 3), sin(b) * 0.052];
    }, { nu: 40, nv: 30, gu: 8, gv: 4, ciclo: true, esc: [0.2, 0.12] });
    for (const [z0, z1, k] of [[0.022, 0.046, rib], [0.029, 0.032, l2], [0.036, 0.039, l2]]) m.superficie(k, (u, v) => {
      const a = u * PI * 2, z = mix(z0, z1, v), e = pow(max(0, 1 - (z / 0.0535) ** 2), 0.31);
      return [cos(a) * (e * 0.04 + 16e-4) + 12e-4 * ruido(a * 2, 3, s), y + h / 2 + sin(a) * (e * 0.02 + 16e-4), z];
    }, { nu: 44, nv: 8, gi: false, ciclo: true, esc: [0.2, z1 - z0] });
    return y + h;
  }
};
function colarinho(m, A, mat, corpo2, y, zf, { mole = 0, botoes = 4, marca = "RESERVA", comp = 0.24 } = {}) {
  const a = 0.057, b = 0.043, zc = zf - b - 0.012, H = mole ? 0.022 : 0.034, g = 0.16;
  const ang = (u) => -E + g + u * (2 * PI - 2 * g);
  m.superficie(corpo2, (u, v) => {
    const q = u * 2 * PI;
    return [cos(q) * a * v, y + 8e-4, zc + sin(q) * b * v];
  }, { nu: 30, nv: 4, gi: false, ciclo: true, dupla: true, esc: [0.1, 0.1] });
  etiqueta(m, [0, y + 4e-3, zc + b * 0.42], marca, "G", 0.038, 0.018, [-0.25, 0, 0]);
  m.superficie(mat, (u, v) => {
    const q = ang(u), f = (sin(q) + 1) / 2, h = mix(H * 0.62, H, f);
    return [cos(q) * (a + 14e-4 * v), y + h * v, zc + sin(q) * (b + 14e-4 * v)];
  }, { nu: 60, nv: 8, gi: false, esc: [0.4, H], dupla: true });
  m.superficie(mat, (u, v) => {
    const q = ang(u), f = (sin(q) + 1) / 2, h = mix(H * 0.62, H, f), k = abs(u * 2 - 1), pt = pow(k, 7), L = mix(0.021, 0.03, k), fora = pow(v, 1.15) * L, cai = pow(v, 0.85);
    return [cos(q) * (a + 14e-4 + fora * (1 - 0.25 * pt)) + Math.sign(cos(q)) * pt * v * 0.013, y + max(16e-4, h + 22e-4 * sin(min(1, v * 4) * PI * 0.5) - cai * (h - 22e-4) + 1e-3 * sin(q * 3) * v), zc + sin(q) * (b + 14e-4 + fora * (1 - 0.5 * pt)) - pt * v * 0.034];
  }, { nu: 84, nv: 16, gi: false, esc: [0.42, 0.034], dupla: true });
  const pp = [];
  for (let i = 0; i <= 40; i++) {
    const u = 0.012 + i / 40 * 0.976, q = ang(u), k = abs(u * 2 - 1), pt = pow(k, 7), L = mix(0.021, 0.03, k) * 0.88;
    pp.push([cos(q) * (a + 14e-4 + L * (1 - 0.25 * pt)) + Math.sign(cos(q)) * pt * 9e-3, y + 52e-4 * (1 - pt) + 26e-4, zc + sin(q) * (b + 14e-4 + L * (1 - 0.5 * pt)) - pt * 0.03]);
  }
  if (!mole) pesponto(m, "branco", pp, { passo: 36e-4, r: 22e-5, alt: 1e-3 });
  const z0 = zc - b + 4e-3, z1 = max(z0 - comp, -0.15), w = 0.03;
  m.superficie(corpo2, (u, v) => [(u - 0.5) * w, y + 12e-4 + 12e-4 * pow(sin(u * PI), 0.25), mix(z0, mole ? z0 - 0.1 : z1, v)], { nu: 12, nv: 30, gi: false, esc: [w, comp], dupla: true });
  const zz = mole ? z0 - 0.1 : z1;
  for (const x of [-w / 2 + 45e-4, w / 2 - 45e-4]) pesponto(m, mole ? corpo2 : "branco", [[x, y + 24e-4, z0 - 4e-3], [x, y + 24e-4, (z0 + zz) / 2], [x, y + 24e-4, zz + 4e-3]], { passo: 36e-4, r: 22e-5 });
  for (let i = 0; i < botoes; i++) {
    const z = z0 - 0.01 - i * (mole ? 0.045 : 0.062);
    if (z > zz + 5e-3) botao(m, [0, y + 24e-4, z]);
  }
  botao(m, [0, y + H * 0.4, zc - b - 6e-4], 52e-4, [-E, 0, 0]);
}
function pilhaDe(m, A, itens, [x, y, z] = [0, 0, 0], { s = 1, giro = 0, det = true } = {}) {
  const r = alea(s * 17 + 3);
  let h = 0;
  m.em(x, y, z, () => {
    itens.forEach((it, i) => {
      const [t, o] = Array.isArray(it) ? it : [it, {}];
      const Y = h;
      m.em((r() - 0.5) * 0.01, 0, (r() - 0.5) * 0.01, () => {
        h = DOBRA[t](m, A, { ...o, y: Y * 0.965, s: s + i * 2.3, topo: det && i === itens.length - 1 });
      }, [0, (r() - 0.5) * 0.07, 0]);
    });
  }, [0, giro, 0]);
  return y + h;
}
function cabide(m, x, { mad = true, w = 0.41, cal = false } = {}) {
  const M = mad ? "cabm" : "cabv", e = mad ? 7e-3 : 32e-4;
  m.tubo("gancho", [[x, -0.062, 0], [x, -0.02, 0], [x, -4e-3, 4e-3], [x, 0.012, 0.017], [x, 0.022, 4e-3], [x, 0.016, -0.012], [x, 6e-3, -0.016]], 17e-4, { lados: 10, n: 34 });
  m.superficie(M, (u, v) => {
    const a = u * PI * 2, q = (v - 0.5) * 2, k = abs(q), yy = -0.066 - 0.052 * pow(k, 1.25), th = (0.01 + 55e-4 * pow(k, 3)) * (1 - pow(k, 40));
    return [x + cos(a) * e * (1 + 0.35 * pow(k, 4)) * (1 - pow(k, 40)), yy + sin(a) * th, q * w / 2];
  }, { nu: 18, nv: 60, gi: false, ciclo: true, esc: [0.05, w] });
  if (cal || mad) m.tubo(mad ? "gancho" : M, [[x, -0.118, -w / 2 + 0.012], [x, -0.145, -w / 2 + 0.03], [x, -0.146, 0], [x, -0.145, w / 2 - 0.03], [x, -0.118, w / 2 - 0.012]], mad ? 22e-4 : 28e-4, { lados: 10, n: 40 });
}
function corpo(m, mat, x, s, { l = 0.7, w = 0.46, e = 0.034, dob = 1, gom = 0, cos_ = 0, rasga = 0 } = {}) {
  const f1 = 2.2 + s * 0.37 % 1.3, W = (v) => {
    const o = lim(v / 0.11);
    return w / 2 * (v < 0.11 ? mix(0.165, 1, pow(sin(o * E), 0.85)) : 1 + 0.035 * (v - 0.11) * dob);
  }, yv = (v) => -0.07 - (v < 0.11 ? 0.052 * pow(lim(v / 0.11), 1.4) + v * 0.05 : 0.0575 + (v - 0.11) * (l - 0.058) / 0.89);
  m.superficie(mat, (u, v) => {
    const a = u * PI * 2, c = cos(a), n = sin(a), k = pow(abs(c), 0.75) * Math.sign(c), q = k * W(v), am = dob * (4e-3 + 0.017 * pow(v, 1.3)) * (1 - pow(abs(k), 6) * 0.6), on = sin(q * 38 * f1 / 2.6 + s * 2 + v * 1.2) * am + sin(q * 83 + s * 5) * am * 0.3 + ruido(q * 7, v * 3, s) * 7e-3 * v + vinco(v * l * 16, q * 16, s + n * 0.35) * 34e-4 * dob * (0.35 + 0.65 * lim(v * 5)), g = gom ? 0.012 * pow(abs(sin(v * l / gom * PI)), 0.55) * (v > 0.05 ? 1 : 0.3) : 0, bar = cos_ && v > 1 - cos_ / l ? -4e-3 : 0, t = (e * (0.3 + 0.7 * liso(v * 3.2)) + g + bar) * (1 - 0 * v);
    return [x + on + Math.sign(n) * pow(abs(n), 0.7) * t * (1 + 0.1 * n), yv(v) + (v > 0.96 ? 6e-3 * sin(q * 24 + s) : 0), q];
  }, { nu: 136, nv: 84, gu: 16, gv: 6, ciclo: true, inv: true, esc: [w * 2.1, l] });
  return { W, yv, on: (q, v) => sin(q * 38 * f1 / 2.6 + s * 2 + v * 1.2) * dob * (4e-3 + 0.017 * pow(v, 1.3)) };
}
function manga(m, mat, x, s, lado, { l = 0.58, w = 0.46, r0 = 0.062, r1 = 0.04, e = 0.55, punho = null, gom = 0 } = {}) {
  const y0 = -0.1, cv = (v) => [x + 6e-3 * sin(s * 1.7 + lado) * v + 3e-3 * sin(v * 4 + s), y0 - (l + 0.028) * v, lado * (w / 2 - 0.034 + 0.046 * pow(sin(min(1, v * 2.2) * E), 1) * (1 - 0.45 * v) + 4e-3 * sin(v * 4 + s))];
  const env = (v) => 0.3 + 0.9 * Math.exp(-(((v - 0.47) / 0.13) ** 2)) + (l > 0.4 ? 1 * Math.exp(-(((v - 0.92) / 0.09) ** 2)) : 0.2);
  m.superficie(mat, (u, v) => {
    const a = u * PI * 2, p = cv(v), R = mix(r0, r1, pow(v, 0.7)), c = cos(a), n = sin(a), am = (vinco(v * l * 25 + c * 0.5, c * 1.1 + n * 0.8, s * 2 + lado, { comp: 0.5 }) * 6e-3 + ruido(v * l * 9 + s * 3, c * 0.8, s + lado) * 4e-3) * env(v) * liso(v * 6), g = gom ? 8e-3 * pow(abs(sin(v * l / gom * PI)), 0.55) : 0, k = min(1, v / 0.13), h = v < 0.13 ? sqrt(max(0, 1 - (1 - k) * (1 - k))) : 1;
    return [p[0] + c * (R * e + g) * h + c * am, p[1], p[2] + n * (R * 0.62 + g) * h * (v < 0.13 && n * lado < 0 ? 0.6 : 1) + n * am * 0.8];
  }, { nu: 60, nv: 120, gu: 8, gv: 6, ciclo: true, esc: [r0 * 5, l] });
  if (punho) {
    const p = cv(1), h = punho.h || 0.055;
    m.superficie(punho.mat, (u, v) => {
      const a = u * PI * 2, b = sin(v * PI);
      return [p[0] + cos(a) * (r1 * e * 0.92 + 4e-3 * b), p[1] - h * v + 4e-3, p[2] + sin(a) * (r1 * 0.6 + 4e-3 * b)];
    }, { nu: 40, nv: 10, gu: 6, gv: 1, ciclo: true, esc: [0.16, h] });
    m.superficie(punho.mat, (u, v) => {
      const a = u * PI * 2;
      return [p[0] + cos(a) * r1 * e * 0.92 * (1 - v * 0.25), p[1] - h + 4e-3 + 0.022 * v, p[2] + sin(a) * r1 * 0.6 * (1 - v * 0.25)];
    }, { nu: 30, nv: 3, gi: false, ciclo: true, inv: true, esc: [0.16, 0.03] });
    if (punho.botao) botao(m, [p[0] + r1 * e * 0.4, p[1] - h * 0.5, p[2] + lado * (r1 * 0.6 + 2e-3)], 55e-4, [lado * E, 0, 0]);
  }
  return cv;
}
var anel = (m, mat, x, y, rz, rx, h, { abre = 0, t = 4e-3 } = {}) => m.superficie(mat, (u, v) => {
  const a = u * PI * 2, b = v * PI * 2;
  return [x + cos(a) * (rx + t * cos(b)), y + h * 0.5 * sin(b) + sin(a) * 4e-3, sin(a) * (rz + t * cos(b)) + abre];
}, { nu: 44, nv: 12, gu: 8, gv: 2, ciclo: true, inv: true, esc: [0.35, h * 2] });
var CABIDE = {
  camiseta(m, A, x, s, { c = "#1a1c20", mad = false } = {}) {
    const mat = A.tec("malha", c);
    cabide(m, x, { mad });
    corpo(m, mat, x, s, { l: 0.7, w: 0.44 });
    for (const q of [-1, 1]) manga(m, mat, x, s, q, { l: 0.19, w: 0.44, r0: 0.078, r1: 0.07 });
    anel(m, A.tec("punho", c), x, -0.074, 0.066, 0.02, 0.018);
  },
  social(m, A, x, s, { c = "#dfe6ee", xad = null, mad = true } = {}) {
    const mat = xad ? A.tec("xad", xad) : A.tec("oxford", c);
    cabide(m, x, { mad });
    corpo(m, mat, x, s, { l: 0.76, w: 0.45, dob: 0.85 });
    for (const q of [-1, 1]) manga(m, mat, x, s, q, { l: 0.56, w: 0.45, r0: 0.066, r1: 0.046, punho: { mat, h: 0.062, botao: 1 } });
    anel(m, mat, x, -0.062, 0.06, 0.026, 0.036, { t: 5e-3 });
    m.superficie(mat, (u, v) => {
      const a = u * PI * 2;
      return [x + cos(a) * (0.028 + 0.016 * v), -0.046 - 0.03 * v, sin(a) * (0.063 + 0.013 * v)];
    }, { nu: 40, nv: 6, gi: false, ciclo: true, esc: [0.4, 0.04], dupla: true });
  },
  moletom(m, A, x, s, { c = "#7d8187", mad = true } = {}) {
    const mat = A.tec("moletom", c), rib = A.tec("punho", c);
    cabide(m, x, { mad });
    corpo(m, mat, x, s, { l: 0.66, w: 0.48, e: 0.044, dob: 0.7 });
    anel(m, rib, x, -0.7, 0.225, 0.044, 0.05, { t: 4e-3 });
    for (const q of [-1, 1]) manga(m, mat, x, s, q, { l: 0.52, w: 0.48, r0: 0.08, r1: 0.056, e: 0.66, punho: { mat: rib, h: 0.064 } });
    m.superficie(mat, (u, v) => {
      const a = u * PI * 2, b = v * PI;
      return [x - 0.03 + cos(a) * sin(b) * 0.04, -0.088 - 0.075 * v + 0.03 * sin(b), sin(a) * pow(sin(b), 0.7) * 0.118];
    }, { nu: 40, nv: 24, gu: 6, gv: 3, ciclo: true, esc: [0.5, 0.2] });
  },
  jaquetaJeans(m, A, x, s, { c = "#4a5f82", mad = true } = {}) {
    const mat = A.tec("jeans", c);
    cabide(m, x, { mad });
    corpo(m, mat, x, s, { l: 0.6, w: 0.47, e: 0.04, dob: 0.5 });
    for (const q of [-1, 1]) {
      const f = manga(m, mat, x, s, q, { l: 0.55, w: 0.47, r0: 0.074, r1: 0.052, e: 0.66, punho: { mat, h: 0.05 } });
      const p = f(1);
      for (const d of [-6e-3, -0.04]) pesponto(m, "fio", Array.from({ length: 7 }, (_, i) => {
        const a = -0.9 + i * 0.3;
        return [p[0] + sin(a) * 0.033, p[1] + d, p[2] + q * (cos(a) * 0.0335)];
      }), { passo: 42e-4, r: 4e-4, alt: 0 });
      m.em(p[0] + 0.012, p[1] - 0.022, p[2] + q * 0.034, () => m.revolve("rebite", [[0, 3e-3], [55e-4, 28e-4], [75e-4, 12e-4], [78e-4, 0]], { seg: 22, gi: false }), [q * E, 0, 0]);
      pesponto(m, "fio", Array.from({ length: 14 }, (_, i) => {
        const k = f(0.1 + i * 0.066);
        return [k[0] + 4e-3, k[1], k[2] + q * 0.046 * (1 - 0.28 * i / 13)];
      }), { passo: 44e-4, r: 4e-4, alt: 0 });
    }
    anel(m, mat, x, -0.055, 0.066, 0.03, 0.052, { t: 7e-3 });
  },
  puffer(m, A, x, s, { c = "#1d2126", mad = true } = {}) {
    const mat = A.tec("nylon", c);
    cabide(m, x, { mad });
    corpo(m, mat, x, s, { l: 0.68, w: 0.5, e: 0.052, dob: 0.25, gom: 0.075 });
    for (const q of [-1, 1]) manga(m, mat, x, s, q, { l: 0.56, w: 0.5, r0: 0.082, r1: 0.06, e: 0.78, gom: 0.07, punho: { mat: A.tec("punho", c), h: 0.03 } });
    anel(m, mat, x, -0.045, 0.07, 0.036, 0.075, { t: 0.014 });
  },
  casaco(m, A, x, s, { c = "#8f7a5e", mad = true } = {}) {
    const mat = A.tec("la", c);
    cabide(m, x, { mad });
    corpo(m, mat, x, s, { l: 1.02, w: 0.47, e: 0.046, dob: 0.55 });
    for (const q of [-1, 1]) {
      const f = manga(m, mat, x, s, q, { l: 0.6, w: 0.47, r0: 0.076, r1: 0.062, e: 0.62 }), p = f(1);
      for (const k of [0.02, 0.045]) botao(m, [p[0] + 0.016, p[1] + k, p[2] + q * 0.0385], 75e-4, [q * E, 0, 0], "botE");
    }
    A.M.botE = { cor: "#2b1d13", rug: 0.3, det: "plastico" };
    anel(m, mat, x, -0.052, 0.07, 0.034, 0.062, { t: 0.01 });
    m.superficie(mat, (u, v) => {
      const a = (u * 1.5 + 0.25) * PI * 2 / 1.5;
      return [x + cos(a) * (0.04 + 0.02 * v), -0.03 - 0.062 * v, sin(a) * (0.074 + 0.026 * v)];
    }, { nu: 44, nv: 8, gu: 6, gv: 1, esc: [0.5, 0.07], dupla: true });
  },
  calca(m, A, x, s, { c = "#2e3036", mad = true, tec = "oxford" } = {}) {
    const mat = A.tec(tec, c);
    cabide(m, x, { mad, cal: true });
    const w = 0.21;
    m.superficie(mat, (u, v) => {
      const a = (v - 0.5) * 2, L = 0.6, r = 0.011, q = (u - 0.5) * 2, dd = 3e-3 * sin(q * 9 + s) * abs(a), t = abs(a) < 0.03 ? a / 0.03 * E : Math.sign(a) * E, cai = max(0, abs(a) - 0.03) / 0.97 * (a < 0 ? L : L * 0.93);
      return [x + sin(t) * r * (1 + 0.35 * cai / L) + dd, -0.14 + cos(t) * r - cai, q * w / 2 * (1 - 0.1 * cai / L)];
    }, { nu: 30, nv: 110, gu: 4, gv: 12, esc: [w, 1.2], giro: false, dupla: true });
    for (const l of [-1, 1]) m.superficie(mat, (u, v) => {
      const q = (u - 0.5) * 2;
      return [x + l * (0.0155 + 2e-3 * sin(q * 6 + s)), -0.15 - v * 0.565, q * w / 2 * (1 - 0.1 * v) * 0.985];
    }, { nu: 16, nv: 26, gi: false, esc: [w, 0.56], dupla: true });
  },
  vestido(m, A, x, s, { c = "#7a3b3f", mad = true } = {}) {
    const mat = A.tec("oxford", c);
    cabide(m, x, { mad, w: 0.38 });
    corpo(m, mat, x, s, { l: 0.98, w: 0.4, e: 0.03, dob: 1.7 });
    anel(m, mat, x, -0.085, 0.078, 0.016, 0.01, { t: 24e-4 });
  }
};
var ARMARIO = [["casaco", { c: "#8f7a5e" }], ["puffer", { c: "#1d2126" }], ["jaquetaJeans", { c: "#4a5f82" }], ["social", { c: "#e6ebf1" }], ["social", { xad: "vermelho" }], ["moletom", { c: "#83878c" }], ["calca", { c: "#2b2d33" }], ["camiseta", { c: "#1a1c20" }], ["social", { c: "#9db4cf" }], ["vestido", { c: "#7a3b3f" }], ["camiseta", { c: "#e8e6e0" }], ["calca", { c: "#a3916f" }], ["social", { xad: "azul" }], ["moletom", { c: "#29323f" }], ["camiseta", { c: "#5d6b52" }]];
function penduradas(m, A, x0, x1, y, z, { itens = ARMARIO, s = 1, barra = "mtl", passo = null, fundo = 0 } = {}) {
  m.tubo(barra, [[x0, y, z], [x1, y, z]], 0.0125, { reto: true, lados: 24, gi: false });
  const L = { casaco: 0.098, puffer: 0.125, jaquetaJeans: 0.09, moletom: 0.092, social: 0.064, camiseta: 0.056, calca: 0.046, vestido: 0.056 };
  let x = x0 + 0.045, i = 0;
  const r = alea(s * 9 + 1);
  while (i < itens.length * 3) {
    const [t, o] = itens[(i + s * 0) % itens.length], w = passo || L[t];
    if (x + w > x1 - 0.015) break;
    m.em(
      0,
      y,
      z,
      () => CABIDE[t](m, A, x + w / 2, i * 1.7 + s, { ...o }),
      [0, 0, 0],
      /* armário raso: a roupa fica de lado no cabide */
      fundo && fundo < 0.6 ? [1, 1, fundo / 0.6] : null
    );
    x += w + 4e-3 * r();
    i++;
  }
}
function gavetaIntima(m, A, [x, y, z], [w, h, d], { s = 1, mat = "branco2" } = {}) {
  const n = Math.max(2, Math.floor(w / 0.118)), k = Math.max(1, Math.floor(d / 0.108)), cu = ["#22262e", "#8c9096", "#27405f", "#e9e8e4", "#5a2430"], ca = ["#d8a7a9", "#1f2024", "#efe9e1", "#a9b7c9", "#b8595d"], me = [["#e7e6e2", "#23262c"], ["#24272d", "#b9302f"], ["#8d9197", "#e7e6e2"], ["#2b3a52", "#c9a24a"]];
  A.M[mat] ||= { cor: "#e9e6df", rug: 0.7, det: "plastico" };
  for (let i = 0; i <= n; i++) m.caixa(mat, [3e-3, h * 0.8, d], [x - w / 2 + i * w / n, y + h * 0.4, z], { r: 8e-4, gi: false });
  for (let j = 0; j <= k; j++) m.caixa(mat, [w, h * 0.8, 3e-3], [x, y + h * 0.4, z - d / 2 + j * d / k], { r: 8e-4, gi: false });
  for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) {
    const q = (i * 3 + j * 5 + s) % 5, t = ["cueca", "meia", "calcinha"][Math.floor(i / n * 3) % 3], o = t === "cueca" ? { c: cu[q] } : t === "calcinha" ? { c: ca[q] } : { c: me[q % 4][0], c2: me[q % 4][1] };
    m.em(x - w / 2 + (i + 0.5) * w / n, y, z - d / 2 + (j + 0.5) * d / k, () => {
      let Y = 0;
      if (t !== "meia") {
        Y = DOBRA[t](m, A, { c: t === "cueca" ? cu[(q + 1) % 5] : ca[(q + 2) % 5], topo: false, s: i + j });
      }
      DOBRA[t](m, A, { ...o, y: Y * 0.96, s: i * 3 + j, topo: true });
    });
  }
}
function balanca(A, y0 = -0.09, y1 = -0.85, amp = 0.055) {
  for (const k in A.M) if (!/^(gancho|cab|mtl)/.test(k)) A.M[k] = { ...A.M[k], sopro: [amp, y0, y1] };
  return A.M;
}

export {
  Armario,
  DOBRA,
  pilhaDe,
  CABIDE,
  ARMARIO,
  penduradas,
  gavetaIntima,
  balanca
};
