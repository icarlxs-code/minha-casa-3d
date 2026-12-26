import {
  corLed
} from "./c_pecas_moderno.js";
import {
  almofada,
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  MAT
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  furo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import {
  BufferAttribute,
  CanvasTexture,
  LinearMipmapLinearFilter,
  SRGBColorSpace,
  Shape
} from "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/decor.js
var PI = Math.PI;
var H2 = PI / 2;
var PAL = { terra: ["#efe7da", "#c86f4a", "#d9a05b", "#2f3a3d", "#8b9a86"], mono: ["#f1efea", "#1a1a1b", "#8d8b87", "#c9c6c0", "#4b4b4c"], azul: ["#eceff0", "#1f3b57", "#6d93ab", "#d8b98a", "#0f1c28"], verde: ["#eef0e8", "#2f4a3a", "#7d977c", "#c9b48a", "#17251d"], quente: ["#f3e6d6", "#a63f2b", "#e08a4b", "#efc27b", "#3c201b"] };
var ART = {
  arcos(x, w, h, p, r) {
    for (let i = 0; i < 5; i++) {
      x.fillStyle = p[[1, 2, 0, 4, 0][i]];
      const R = w * (0.4 - 0.075 * i);
      x.beginPath();
      x.arc(w * 0.5, h * 0.62, R, PI, 0);
      x.lineTo(w * 0.5 + R, h);
      x.lineTo(w * 0.5 - R, h);
      x.fill();
    }
    x.fillStyle = p[3];
    x.beginPath();
    x.arc(w * 0.72, h * 0.2, w * 0.09, 0, 7);
    x.fill();
  },
  linhas(x, w, h, p, r) {
    x.strokeStyle = p[1];
    x.lineWidth = w * 24e-4;
    for (let k = 0; k < 64; k++) {
      const y = h * (0.12 + k * 0.0125);
      x.beginPath();
      for (let i = 0; i <= 160; i++) {
        const u = i / 160, g = Math.exp(-(((u - 0.5) / 0.17) ** 2));
        x.lineTo(w * (0.12 + 0.76 * u), y - g * h * 0.11 * Math.max(0, ruido(u * 9, k * 0.31, 2) + 0.42) - ruido(u * 30, k, 5) * h * 2e-3);
      }
      x.stroke();
    }
  },
  formas(x, w, h, p, r) {
    x.fillStyle = p[1];
    x.beginPath();
    x.ellipse(w * 0.4, h * 0.36, w * 0.25, h * 0.21, 0.4, 0, 7);
    x.fill();
    x.fillStyle = p[2];
    x.beginPath();
    x.moveTo(w * 0.18, h * 0.86);
    x.bezierCurveTo(w * 0.18, h * 0.5, w * 0.62, h * 0.52, w * 0.6, h * 0.7);
    x.bezierCurveTo(w * 0.58, h * 0.92, w * 0.3, h * 0.92, w * 0.18, h * 0.86);
    x.fill();
    x.fillStyle = p[4];
    x.beginPath();
    x.arc(w * 0.7, h * 0.52, w * 0.13, 0, 7);
    x.fill();
    x.strokeStyle = p[3];
    x.lineWidth = w * 7e-3;
    x.beginPath();
    x.moveTo(w * 0.15, h * 0.62);
    x.bezierCurveTo(w * 0.4, h * 0.45, w * 0.6, h * 0.8, w * 0.86, h * 0.3);
    x.stroke();
  },
  montes(x, w, h, p, r) {
    x.fillStyle = p[3];
    x.globalAlpha = 0.75;
    x.beginPath();
    x.arc(w * 0.62, h * 0.3, w * 0.15, 0, 7);
    x.fill();
    for (let c = 0; c < 5; c++) {
      x.globalAlpha = 0.55 + 0.1 * c;
      x.fillStyle = p[[2, 2, 1, 1, 4][c]];
      x.beginPath();
      x.moveTo(0, h);
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        x.lineTo(u * w, h * (0.46 + c * 0.105 - 0.2 * (ruido(u * (2.2 + c * 0.6) + c * 9, c * 3, 1) + 0.35) - 0.012 * ruido(u * 30, c, 4)));
      }
      x.lineTo(w, h);
      x.fill();
    }
    x.globalAlpha = 1;
  },
  tinta(x, w, h, p, r) {
    for (let k = 0; k < 3; k++) {
      const cy = h * (0.28 + 0.21 * k), a = -0.1 + r() * 0.2;
      for (let i = 0; i < 90; i++) {
        const o = i / 90 - 0.5;
        x.strokeStyle = p[1];
        x.globalAlpha = 0.1 + 0.55 * Math.max(0, ruido(i * 0.35, k * 7, 3) + 0.45);
        x.lineWidth = h * 22e-4;
        x.beginPath();
        for (let q = 0; q <= 60; q++) {
          const u = q / 60;
          const fi = ruido(u * 5 + k * 3, i * 0.05, 6) * h * 0.01;
          if (ruido(i * 0.9, u * 2.2 + k, 8) > 0.3 + 0.5 * (1 - u)) continue;
          x.lineTo(w * (0.17 + 0.66 * u), cy + o * h * 0.12 * (1 - 0.35 * u) + Math.sin(u * PI) * h * a + fi);
        }
        x.stroke();
      }
    }
    x.globalAlpha = 1;
  },
  grade(x, w, h, p, r) {
    const n = 5, m = Math.round(n * h / w), s = w * 0.76 / n, x0 = w * 0.12, y0 = (h - m * s) / 2;
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const k = r() * 4 | 0;
      x.save();
      x.translate(x0 + s * (i + 0.5), y0 + s * (j + 0.5));
      x.rotate((r() * 4 | 0) * H2);
      x.fillStyle = p[1 + (r() * 4 | 0)];
      x.beginPath();
      if (k < 2) {
        x.moveTo(-s / 2, -s / 2);
        x.arc(-s / 2, -s / 2, s, 0, H2);
      } else if (k === 2) x.arc(0, 0, s * 0.36, 0, 7);
      else {
        x.moveTo(-s / 2, -s / 2);
        x.lineTo(s / 2, -s / 2);
        x.lineTo(-s / 2, s / 2);
      }
      x.fill();
      x.restore();
    }
  },
  topo(x, w, h, p, r) {
    x.strokeStyle = p[1];
    x.lineWidth = w * 22e-4;
    const N = 150, f = (i, j) => ruido(i / N * 3.1, j / N * 3.1 * h / w, 11) + 0.35 * ruido(i / N * 7, j / N * 7 * h / w, 4);
    const g = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) g.push(f(i, j));
    for (let l = -0.6; l < 0.7; l += 0.055) {
      x.globalAlpha = Math.abs(l * 18 % 3) < 0.6 ? 1 : 0.5;
      x.beginPath();
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const a = g[j * (N + 1) + i], b = g[j * (N + 1) + i + 1], c = g[(j + 1) * (N + 1) + i + 1], d = g[(j + 1) * (N + 1) + i], P = [];
        const q = (u, v, x0, y0, x1, y1) => {
          if (u < l !== v < l) {
            const t = (l - u) / (v - u);
            P.push([(x0 + (x1 - x0) * t) / N * w, (y0 + (y1 - y0) * t) / N * h]);
          }
        };
        q(a, b, i, j, i + 1, j);
        q(b, c, i + 1, j, i + 1, j + 1);
        q(c, d, i + 1, j + 1, i, j + 1);
        q(d, a, i, j + 1, i, j);
        if (P.length >= 2) {
          x.moveTo(...P[0]);
          x.lineTo(...P[1]);
        }
      }
      x.stroke();
    }
    x.globalAlpha = 1;
  },
  sol(x, w, h, p, r) {
    const g = x.createLinearGradient(0, h * 0.2, 0, h * 0.8);
    g.addColorStop(0, p[1]);
    g.addColorStop(1, p[2]);
    x.fillStyle = g;
    x.beginPath();
    x.arc(w / 2, h * 0.42, w * 0.27, 0, 7);
    x.fill();
    x.fillStyle = p[0];
    for (let i = 0; i < 6; i++) x.fillRect(0, h * (0.47 + i * 0.036), w, h * (5e-3 + i * 35e-4));
    x.fillStyle = p[4];
    x.fillRect(w * 0.14, h * 0.72, w * 0.72, h * 4e-3);
  },
  folha(x, w, h, p, r) {
    x.save();
    x.translate(w * 0.5, h * 0.9);
    x.strokeStyle = p[1];
    x.fillStyle = p[1];
    x.lineWidth = w * 6e-3;
    x.beginPath();
    x.moveTo(0, 0);
    x.quadraticCurveTo(w * 0.03, -h * 0.4, -w * 0.02, -h * 0.76);
    x.stroke();
    for (let i = 0; i < 13; i++) for (const s of [-1, 1]) {
      const t = 0.12 + i * 0.066, L = w * (0.3 * Math.sin(Math.min(1, t * 1.15) * PI * 0.86) + 0.03);
      x.save();
      x.translate(w * 0.035 * Math.sin(t * PI) - w * 0.02 * t, -h * 0.76 * t);
      x.rotate(-H2 + s * (1.05 - 0.55 * t));
      x.beginPath();
      x.moveTo(0, 0);
      x.quadraticCurveTo(L * 0.5, -L * 0.15, L, 0);
      x.quadraticCurveTo(L * 0.5, L * 0.15, 0, 0);
      x.globalAlpha = 0.86;
      x.fill();
      x.restore();
    }
    x.restore();
    x.globalAlpha = 1;
  },
  circuito(x, w, h, p, r) {
    x.strokeStyle = p[1];
    x.fillStyle = p[1];
    x.lineWidth = w * 4e-3;
    const s = w / 26;
    for (let k = 0; k < 74; k++) {
      let i = 2 + (r() * 22 | 0), j = 2 + (r() * (h / s - 4) | 0);
      x.globalAlpha = 0.35 + 0.65 * r();
      x.beginPath();
      x.moveTo(i * s, j * s);
      const i0 = i, j0 = j;
      let d = r() * 4 | 0;
      for (let q = 0; q < 4; q++) {
        const n = 1 + (r() * 4 | 0), D = [[1, 0], [0, 1], [-1, 0], [0, -1]][d];
        i = Math.max(2, Math.min(24, i + D[0] * n));
        j = Math.max(2, Math.min(h / s - 2, j + D[1] * n));
        x.lineTo(i * s, j * s);
        d = (d + (r() < 0.5 ? 1 : 3)) % 4;
      }
      x.stroke();
      for (const [a, b] of [[i0, j0], [i, j]]) {
        x.beginPath();
        x.arc(a * s, b * s, s * 0.16, 0, 7);
        x.fill();
      }
    }
    x.globalAlpha = 1;
  }
};
var ARTES = Object.keys(ART);
var tela2 = (W, H, f) => {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const x = c.getContext("2d");
  f(x, W, H);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = Math.min(8, globalThis.ANISO || 16);
  t.flipY = true;
  t.generateMipmaps = true;
  t.minFilter = LinearMipmapLinearFilter;
  const s = document.createElement("canvas");
  s.width = s.height = 1;
  const y = s.getContext("2d");
  y.drawImage(c, 0, 0, 1, 1);
  const d = y.getImageData(0, 0, 1, 1).data;
  t.media = "#" + [0, 1, 2].map((i) => d[i].toString(16).padStart(2, "0")).join("");
  return t;
};
function quadro({ w = 0.6, h = 0.8, arte = "arcos", foto = null, pal = "terra", moldura = "#17171a", madeira = null, passe = 0.055, seed = 3, canvas = false } = {}) {
  const m = new Molde("quadro");
  const e = canvas ? 0.032 : 0.026, b = canvas ? 6e-3 : 0.018;
  const p = PAL[pal] || PAL.terra;
  const px = Math.min(1100, Math.round(1500 * Math.max(w, h))), W = Math.round(w >= h ? px : px * w / h), H = Math.round(h > w ? px : px * h / w);
  const tx = foto ? null : tela2(W, H, (x, a, c) => {
    x.fillStyle = p[0];
    x.fillRect(0, 0, a, c);
    ART[arte](x, a, c, p, alea(seed));
    x.globalAlpha = 0.05;
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = i % 2 ? "#000" : "#fff";
      x.fillRect(Math.random() * a, Math.random() * c, 1.4, 1.4);
    }
    x.globalAlpha = 1;
  });
  const f = [[0, 0], [0, e], [-b * 0.15, e + 1e-3], [-b * 0.85, e + 1e-3], [-b, e], [-b, 0.01]];
  const lado = (L, rz, x, y) => m.em(x, y, 0, () => {
    m.caixa("mold", [L, b, e], [0, -b / 2, e / 2], { r: 12e-4, s: 2, veio: "x", L: 0.25 });
  }, [0, 0, rz]);
  lado(w, 0, 0, h / 2);
  lado(w, PI, 0, -h / 2);
  lado(h - 2 * b, H2, -w / 2, 0);
  lado(h - 2 * b, -H2, w / 2, 0);
  const zi = canvas ? e - 4e-3 : 0.012;
  if (!canvas && passe) {
    const s = retangulo(w - 2 * b, h - 2 * b, 5e-4);
    furo(s, 0, 0, w - 2 * b - 2 * passe, h - 2 * b - 2 * passe, 5e-4);
    m.em(0, 0, zi, () => m.extrude("passe", s, 22e-4, { b: 9e-4, s: 1 }));
  }
  const q = passe && !canvas ? b + passe - 4e-3 : b;
  m.face("arte", [-w / 2 + q, -h / 2 + q, zi], [w - 2 * q, 0, 0], [0, h - 2 * q, 0], foto ? { uv: [0, 1], eu: 1 / (w - 2 * q), ev: -1 / (h - 2 * q), L: 0.2 } : { uv: [0, 0], eu: 1 / (w - 2 * q), ev: 1 / (h - 2 * q), L: 0.2 });
  if (!canvas) m.face("vidro_q", [-w / 2 + b, -h / 2 + b, zi + 6e-3], [w - 2 * b, 0, 0], [0, h - 2 * b, 0], { gi: false, nu: 1, nv: 1 });
  const md = madeira ? F[madeira]() : { cor: moldura, rug: 0.5, det: "plastico" };
  const pc = feito(m, { mold: md, passe: { cor: "#f3f0ea", rug: 0.95, det: "pintura", detE: 0.02 }, arte: foto ? { tex: foto, esc: [1, 1], cor: "#ffffff", rug: 0.62, f0: 0.03 } : { mapa: tx, cor: "#ffffff", rug: canvas ? 0.85 : 0.92, det: "linho", detA: canvas ? 0.7 : 0.15, detN: canvas ? 1 : 0.2 }, vidro_q: foto ? { cor: "#eef4f3", rug: 0.06, f0: 8e-3, vidro: 1, op: 0.012 } : { cor: "#eef4f3", rug: 0.03, vidro: 1, op: 0.03 } }, { dim: [w, h, e], kg: +(w * h * 5 + 0.5).toFixed(1) });
  pc.solta = () => tx?.dispose();
  return pc;
}
var TAP = {
  liso() {
  },
  borda(x, w, h, p) {
    x.strokeStyle = p[1];
    x.lineWidth = w * 0.022;
    x.strokeRect(w * 0.05, w * 0.05, w * 0.9, h - w * 0.1);
  },
  linhas(x, w, h, p) {
    x.strokeStyle = p[1];
    x.lineWidth = w * 7e-3;
    const s = w * 0.115;
    for (let k = -14; k < 26; k++) {
      x.beginPath();
      for (let i = 0; i < 14; i++) x.lineTo(k * s + i * s * 0.5 * 1, i * s - (i % 2 ? 0 : 0));
      x.stroke();
      x.beginPath();
      for (let i = 0; i < 14; i++) x.lineTo(k * s - i * s * 0.5 + w * 0.4, i * s);
      x.stroke();
    }
  },
  arcos(x, w, h, p) {
    const s = w / 4;
    for (let j = 0; j < h / s; j++) for (let i = 0; i < 4; i++) for (let k = 4; k > 0; k--) {
      x.fillStyle = k % 2 ? p[1] : p[0];
      x.beginPath();
      x.arc(i * s + (j % 2 ? 0 : s), j * s + s, s * k / 4, PI, PI * 1.5 + (j % 2 ? PI * 0.5 : 0));
      x.lineTo(i * s + (j % 2 ? 0 : s), j * s + s);
      x.fill();
    }
  },
  blocos(x, w, h, p) {
    x.fillStyle = p[1];
    x.fillRect(0, 0, w * 0.42, h * 0.55);
    x.fillStyle = p[2];
    x.fillRect(w * 0.42, h * 0.55, w * 0.58, h * 0.45);
    x.fillStyle = p[3];
    x.fillRect(w * 0.42, h * 0.3, w * 0.22, h * 0.25);
  },
  degrade(x, w, h, p) {
    const g = x.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, p[0]);
    g.addColorStop(1, p[1]);
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
  },
  onda(x, w, h, p) {
    x.strokeStyle = p[1];
    x.lineWidth = w * 0.012;
    for (let k = -2; k < 30; k++) {
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const u = i / 80;
        x.lineTo(u * w, k * h / 26 + Math.sin(u * 9 + k * 0.35) * h * 0.022 + ruido(u * 2.4, k * 0.13, 2) * h * 0.1);
      }
      x.stroke();
    }
  }
};
var escura = (c, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
var TAPETES = Object.keys(TAP);
function tapete({ w = 2, d = 1.4, padrao = "liso", cores = ["#cfc8bb", "#5a5650", "#9a8f80", "#2f2f31"], alt = 0.014, redondo = false, c = null } = {}) {
  const m = new Molde("tap");
  const p = [...cores];
  if (c) p[0] = c;
  const liso = padrao === "liso";
  let tx = null;
  if (!liso) tx = tela2(1024, Math.round(1024 * d / w), (x, W, H3) => {
    x.fillStyle = p[0];
    x.fillRect(0, 0, W, H3);
    TAP[padrao](x, W, H3, p);
    const g2 = x.getImageData(0, 0, W, H3), D = g2.data;
    for (let i = 0; i < D.length; i += 4) {
      const k = 1 + (Math.random() - 0.5) * 0.16;
      D[i] *= k;
      D[i + 1] *= k;
      D[i + 2] *= k;
    }
    x.putImageData(g2, 0, 0);
  });
  const pel = (X, Z) => 26e-4 * ruido(X * 46, Z * 46, 3) + 16e-4 * ruido(X * 110, Z * 110, 7) + 25e-4 * ruido(X * 3, Z * 3, 1);
  const an = (a, b) => {
    const q = Math.min(1, Math.max(0, b) / 0.012);
    return Math.sqrt(1 - (1 - q) ** 2);
  };
  if (redondo) m.superficie("pelo", (u, v) => {
    const a = u * PI * 2, R = w / 2 * v, X = Math.cos(a) * R, Z = -Math.sin(a) * R;
    return [X, 1e-3 + (alt * 0.55 + pel(X, Z) * 0.8) * an(0, w / 2 - R), Z];
  }, { nu: 150, nv: 80, gu: 20, gv: 7, ciclo: true, inv: true, esc: [w * 3.14, w / 2] });
  else m.superficie("pelo", (u, v) => {
    const e = (t) => t < 0.5 ? 0.5 * Math.pow(t * 2, 1.15) : 1 - 0.5 * Math.pow((1 - t) * 2, 1.15);
    const X = (e(u) - 0.5) * w, Z = (e(v) - 0.5) * d;
    return [X, 1e-3 + (alt * 0.55 + pel(X, Z) * 0.8) * an(0, Math.min(w / 2 - Math.abs(X), d / 2 - Math.abs(Z))), Z];
  }, { nu: 170, nv: 130, gu: 14, gv: 10, inv: true, esc: tx ? [1, 1] : [w, d] });
  const inv = (y) => y < 0.5 ? 0.5 * Math.pow(Math.max(0, y * 2), 1 / 1.15) : 1 - 0.5 * Math.pow(Math.max(0, (1 - y) * 2), 1 / 1.15), H = alt * (liso ? 1.9 : 1.25), g = m.grupo("fio"), Oc = [], r = alea(9), N = Math.round(w * d * (redondo ? 0.785 : 1) * (liso ? 3e4 : 38e3));
  m._ini();
  for (let i = 0; i < N; i++) {
    let x = (r() - 0.5) * w, z = (r() - 0.5) * d;
    if (redondo) {
      const R = w / 2 * 0.995 * Math.sqrt(r()), a2 = r() * PI * 2;
      x = Math.cos(a2) * R;
      z = Math.sin(a2) * R;
    } else if (i < N * 0.05) {
      const q2 = r() * 4 | 0, s = r() - 0.5;
      x = q2 < 2 ? (q2 ? 0.498 : -0.498) * w : s * w;
      z = q2 < 2 ? s * d : (q2 === 2 ? 0.498 : -0.498) * d;
    }
    const ma = Math.sin(Math.round(x * 34 + ruido(x * 9, z * 9, 4)) * 127.1 + Math.round(z * 34 + ruido(z * 9, x * 9, 8)) * 311.7) * 43758.5453, hs = ma - Math.floor(ma), a = (liso ? hs * 6.283 : ruido(x * 2.2, z * 2.2, 6) * 3) + (r() - 0.5) * 1.4, l = H * (0.78 + 0.34 * r()), q = 0.18 + 0.42 * hs * r(), fi = (liso ? 1e-3 : 1e-3) * (1 + 0.5 * r()), dx = Math.cos(a), dz = Math.sin(a), b0 = r() * 6.28, px = Math.cos(b0) * fi, pz = Math.sin(b0) * fi, to = 0.78 + 0.28 * r() * r() + 0.18 * hs, id = [], U = tx ? inv(x / w + 0.5) : x, V = tx ? inv(z / d + 0.5) : z;
    for (let k = 0; k < 3; k++) {
      const o = [0, 0.4, 1][k] * l * q, y = 3e-3 + [0, 0.62, 1][k] * l, e = [1.15, 1.1, 0.55][k];
      for (const s of [-1, 1]) {
        Oc.push([0.3, 0.78, 1.08][k] * to);
        const n = [dx * 0.3 + px * s * 160, 0.85, dz * 0.3 + pz * s * 160], nl = Math.hypot(...n);
        id.push(m._vd(g, [x + dx * o + px * s * e, y, z + dz * o + pz * s * e], n.map((t) => t / nl), U, V, null));
      }
    }
    g.I.push(id[0], id[1], id[3], id[0], id[3], id[2], id[2], id[3], id[5], id[2], id[5], id[4]);
  }
  const P = feito(m, { pelo: tx ? { mapa: tx, cor: "#c0c0c0", rug: 1, det: "laco", detA: 0.8, detN: 0.8, pelo: 0.5 } : { ...F.carpete(p[0]), cor: escura(p[0], 0.75) }, fio: { ...tx ? { mapa: tx, cor: "#ffffff" } : { cor: p[0] }, rug: 0.9, det: null, pelo: 0.9, dupla: 1, f0: 0.035, tufo: 1, tecido: 1, sopro: [H * 0.55, 3e-3, H] } }, { dim: [w, alt + 4e-3, redondo ? w : d], kg: +(w * d * 2.4).toFixed(1) });
  P.partes.find((q) => q.mat === "fio").geo.setAttribute("ocl", new BufferAttribute(Float32Array.from(Oc), 1));
  if (tx) P.solta = () => tx.dispose();
  return P;
}
var almofada2 = ({ l = 0.45, mat = "linho", c = "#b7ab98", s = 3 } = {}) => {
  const p = almofada({ w: l - 0.02, h: l - 0.02, t: 0.15, aba: 6e-3, mat: F[mat](c), s, id: "almo" });
  p.dim = [l, l, 0.15];
  p.kg = 0.6;
  return p;
};
function espelhoLed({ d = 0.7 } = {}) {
  const m = new Molde("espled"), r = d / 2;
  m.em(0, 0, 0, () => {
    m.cilindro("grafite", r - 0.03, 0.024, { gi: false, seg: 72 });
    m.revolve("espelho", [[r, 0.03], [0, 0.03]], { seg: 96, gs: 18 });
    m.revolve("grafite", [[r - 4e-3, 0.024], [r, 0.0255], [r, 0.03]], { seg: 96, gi: false });
    m.revolve("luz_an", [[r - 0.03, 0.0235], [r - 0.012, 0.0235]].reverse().reverse(), { seg: 96, gi: false });
  }, [H2, 0, 0]);
  const n = 10;
  for (let i = 0; i < n; i++) {
    const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, R = r - 0.02, A = [Math.cos(a) * R, Math.sin(a) * R, 0.016];
    m.luz({ tipo: 3, g: 5, p: A, u: [Math.cos(b) * R - A[0], Math.sin(b) * R - A[1], 0], n: [0, 0, -1], a: 0.7, c: [1.5, 1.5, 1.5], area: PI * d / n, r: 5e-3, b: 0.012 });
  }
  return feito(m, { luz_an: { cor: "#fff", rug: 0.6, emi: "#fff", emiI: 5, grupo: 5 } }, { dim: [d, d, 0.032], kg: 5 });
}
function espelhoAlto({ w = 0.6, h = 1.7, cor = "#141415" } = {}) {
  const m = new Molde("espalto");
  const f = retangulo(w, h, 0.05);
  furo(f, 0, 0, w - 0.018, h - 0.018, 0.042);
  m.extrude("mold", f, 0.026, { b: 15e-4, L: 0.2 });
  m.extrude("espelho", retangulo(w - 0.016, h - 0.016, 0.042), 0.012, { b: 2e-4, s: 1, z: 4e-3, L: 0.25 });
  return feito(m, { mold: { cor, rug: 0.42, det: "escovado", f0: 0.05 } }, { dim: [w, h, 0.026], kg: 14 });
}
var M_ = (k, c) => F[k] ? F[k](c) : { cor: c || "#17171a", rug: 0.42, det: "plastico", detE: 0.01, detA: 0.25, f0: 0.045 };
function prateleira({ w = 0.9, d = 0.2, mad = "nogueira", c = null, led = true } = {}) {
  const m = new Molde("prat");
  m.caixa("md", [w, 0.03, d], [0, 0, d / 2], { r: 12e-4, veio: "x", L: 0.12 });
  if (led) {
    m.caixa("luz_an", [w - 0.06, 3e-3, 0.01], [0, -0.0155, 0.022], { r: 8e-4, gi: false });
    m.luz({ tipo: 3, g: 5, p: [-w / 2 + 0.03, -0.02, 0.022], u: [w - 0.06, 0, 0], n: [0, -0.97, -0.24], a: 1, c: [1.5, 1.5, 1.5], area: w - 0.06, r: 5e-3, b: 0.014 });
  }
  return feito(m, { md: M_(mad, c), luz_an: { cor: "#fff", rug: 0.6, emi: "#fff", emiI: 6, grupo: 5 } }, { dim: [w, 0.032, d], kg: 3.4, apoios: [{ y: 0.015, x0: -w / 2, x1: w / 2, z0: 0, z1: d, livre: 0.4, carga: 12, nome: "prateleira" }] });
}
function nicho({ w = 0.45, h = 0.45, d = 0.18, mad = "laminado", c = null } = {}) {
  const m = new Molde("nicho"), e = 0.018;
  for (const s of [-1, 1]) {
    m.caixa("md", [w, e, d], [0, s * (h / 2 - e / 2), d / 2], { r: 1e-3, veio: "x", L: 0.1 });
    m.caixa("md", [e, h - 2 * e, d], [s * (w / 2 - e / 2), 0, d / 2], { r: 1e-3, veio: "y", L: 0.1 });
  }
  m.caixa("md", [w - 2 * e, h - 2 * e, 6e-3], [0, 0, 4e-3], { r: 5e-4, veio: "y", L: 0.1 });
  m.caixa("luz_an", [w - 2 * e - 0.02, 4e-3, 8e-3], [0, h / 2 - e - 3e-3, d - 0.02], { r: 8e-4, gi: false });
  m.luz({ tipo: 3, g: 5, p: [-w / 2 + 0.03, h / 2 - e - 8e-3, d - 0.02], u: [w - 0.06, 0, 0], n: [0, -0.8, -0.6], a: 1, c: [1.1, 1.1, 1.1], area: w - 0.06, r: 4e-3, b: 0.012 });
  return feito(m, { md: M_(mad, c), luz_an: { cor: "#fff", rug: 0.6, emi: "#fff", emiI: 5, grupo: 5 } }, { dim: [w, h, d], kg: 4, apoios: [{ y: -h / 2 + e, x0: -w / 2 + e, x1: w / 2 - e, z0: 0.01, z1: d, livre: h - 2 * e - 0.02, carga: 8, nome: "nicho" }] });
}
function rackSuspenso({ w = 1.6, h = 0.3, d = 0.36, mad = "nogueira", c = null, tampo = "preto_fosco", led = true } = {}) {
  const m = new Molde("rack"), e = 0.018;
  m.caixa("tampo", [w, e, d], [0, h / 2 - e / 2, d / 2], { r: 12e-4, veio: "x", L: 0.1 });
  m.caixa("md", [w, e, d - 0.02], [0, -h / 2 + e / 2, d / 2 - 0.01], { r: 12e-4, veio: "x", L: 0.12 });
  for (const x of [-w / 2 + e / 2, w / 2 - e / 2]) m.caixa("md", [e, h - 2 * e, d - 0.02], [x, 0, d / 2 - 0.01], { r: 1e-3, veio: "y", L: 0.12 });
  const n = Math.max(2, Math.round(w / 0.55)), g = (w - 4e-3) / n;
  for (let i = 0; i < n; i++) m.caixa("md", [g - 3e-3, h - e - 0.016, 0.018], [-w / 2 + 2e-3 + g * (i + 0.5), -0.012 + 6e-3, d - 0.01], { r: 12e-4, veio: "x", L: 0.1 });
  m.caixa("fundo_preto", [w - 0.05, h - 0.05, 0.3], [0, 0, 0.18], { r: 1e-3, gi: false });
  m.sombra([0.05, 0.05, 0.05], [w - 0.05, h - 0.05, 0.3], [0, 0, 0.18]);
  if (led) {
    m.caixa("luz_an", [w - 0.1, 4e-3, 0.01], [0, -h / 2 - 1e-3, 0.05], { r: 8e-4, gi: false });
    m.luz({ tipo: 3, g: 4, p: [-w / 2 + 0.05, -h / 2 - 8e-3, 0.05], u: [w - 0.1, 0, 0], n: [0, -0.9, -0.43], a: 1, c: [1.4, 1.4, 1.4], area: w - 0.1, r: 5e-3, b: 0.014 });
  }
  return feito(m, { md: M_(mad, c), tampo: MAT[tampo] || M_(tampo), luz_an: { cor: "#fff", rug: 0.6, emi: "#fff", emiI: 6, grupo: 4 } }, { dim: [w, h, d], kg: 24, apoios: [{ y: h / 2, x0: -w / 2, x1: w / 2, z0: 0, z1: d, livre: 0.9, carga: 35, nome: "rack suspenso" }] });
}
function mesaC({ cor = "#1a1a1b", mad = "carvalho" } = {}) {
  const m = new Molde("mesac");
  m.caixa("md", [0.45, 0.02, 0.28], [0, 0.6, 0], { r: 2e-3, veio: "x", L: 0.1 });
  for (const z of [-0.12, 0.12]) {
    m.caixa("metal", [0.016, 0.59, 0.016], [-0.205, 0.295, z], { r: 15e-4, s: 1, L: 0.15 });
    m.caixa("metal", [0.4, 0.012, 0.016], [-0.02, 7e-3, z], { r: 15e-4, s: 1, L: 0.15 });
  }
  m.caixa("metal", [0.016, 0.012, 0.226], [-0.205, 0.584, 0], { r: 15e-4, gi: false });
  return feito(m, { md: M_(mad), metal: { cor, rug: 0.42, det: "escovado", f0: 0.05 } }, { dim: [0.45, 0.61, 0.28], kg: 5, apoios: [{ y: 0.61, x0: -0.22, x1: 0.22, z0: -0.13, z1: 0.13, livre: 0.6, carga: 10, nome: "mesa C" }] });
}
function mesaOrganica({ cor = "#ece8e0", h = 0.34, w = 0.95, d = 0.6, mad = null } = {}) {
  const m = new Molde("mesaorg");
  const R = (t) => {
    const c = Math.cos(t), s = Math.sin(t);
    const k = 1 + 0.1 * Math.sin(2 * t + 0.6) + 0.05 * Math.cos(3 * t);
    return [c * w / 2 * 0.92 * k, s * d / 2 * 0.92 * k];
  };
  const f = new Shape();
  for (let i = 0; i < 72; i++) {
    const p = R(i / 72 * PI * 2);
    f[i ? "lineTo" : "moveTo"](...p);
  }
  f.closePath();
  m.em(0, h, 0, () => m.extrude("md", f, 0.034, { b: 0.012, s: 5, cur: 4, L: 0.12 }), [H2, 0, 0]);
  for (const [x, z, r] of [[-0.24, 0.02, 0.085], [0.2, -0.08, 0.075], [0.18, 0.12, 0.06]]) m.revolve("md", [[r, 0], [r + 2e-3, 4e-3], [r + 2e-3, h - 0.034]], { seg: 48, gs: 12 });
  return feito(m, { md: mad ? M_(mad) : { cor, rug: 0.62, det: "pintura", f0: 0.04 } }, { dim: [w, h, d], kg: 16, apoios: [{ y: h, x0: -w * 0.36, x1: w * 0.36, z0: -d * 0.33, z1: d * 0.33, livre: 1.5, carga: 20, nome: "mesa de centro" }] });
}
function mesaPebble({ cor = "#2a2b2d" } = {}) {
  const m = new Molde("mlat");
  m.revolve("md", [[0, 0], [0.125, 0], [0.13, 6e-3], [0.128, 0.03], [0.05, 0.06], [0.036, 0.12], [0.036, 0.38], [0.06, 0.43], [0.195, 0.452], [0.2, 0.46], [0.2, 0.47], [0.196, 0.474], [0, 0.474]], { seg: 80, gs: 18, suave: 50 });
  return feito(m, { md: { cor, rug: 0.45, det: "plastico", f0: 0.045 } }, { dim: [0.4, 0.474, 0.4], kg: 7, apoios: [{ y: 0.474, x0: -0.14, x1: 0.14, z0: -0.14, z1: 0.14, livre: 1, carga: 10, nome: "mesa lateral" }] });
}
function livros({ n = 4, cores = ["#d9d3c7", "#2b2d30", "#a65a3e", "#7d8a80", "#c9b48a"] } = {}) {
  const m = new Molde("livros"), r = alea(4);
  let y = 0;
  const M = { pag: { cor: "#efe9dc", rug: 0.95, det: "madeira", detE: 0.02, detA: 0.6 } };
  for (let i = 0; i < n; i++) {
    const w = 0.26 - 0.012 * i + r() * 0.02, d = 0.195 - 0.01 * i + r() * 0.012, h = 0.018 + r() * 0.016;
    M["c" + i] = { cor: cores[i % cores.length], rug: 0.62, det: "linho", detA: 0.4 };
    m.em((r() - 0.5) * 0.012, y, (r() - 0.5) * 0.012, () => {
      m.caixa("c" + i, [w, 26e-4, d], [0, 13e-4, 0], { r: 8e-4, s: 1 });
      m.caixa("c" + i, [w, 26e-4, d], [0, h - 13e-4, 0], { r: 8e-4, s: 1 });
      m.caixa("c" + i, [4e-3, h, d], [-w / 2 + 2e-3, h / 2, 0], { r: 18e-4, s: 3 });
      m.caixa("pag", [w - 0.01, h - 52e-4, d - 8e-3], [1e-3, h / 2, 0], { r: 4e-4, s: 1 });
    }, [0, (r() - 0.5) * 0.28, 0]);
    y += h + 2e-4;
  }
  return feito(m, M, { dim: [0.28, y, 0.21], kg: 0.7 * n });
}
function bandeja({ w = 0.38, d = 0.24, mad = "nogueira" } = {}) {
  const m = new Molde("band");
  m.caixa("md", [w, 0.01, d], [0, 5e-3, 0], { r: 2e-3, veio: "x", L: 0.1 });
  const f = (a, b, q) => m.caixa("md", a, b, { r: 2e-3, veio: q });
  f([w, 0.026, 8e-3], [0, 0.02, d / 2 - 4e-3], "x");
  f([w, 0.026, 8e-3], [0, 0.02, -d / 2 + 4e-3], "x");
  f([8e-3, 0.026, d - 0.016], [w / 2 - 4e-3, 0.02, 0], "z");
  f([8e-3, 0.026, d - 0.016], [-w / 2 + 4e-3, 0.02, 0], "z");
  for (const s of [-1, 1]) m.tubo("preto_fosco", [[s * (w / 2 - 3e-3), 0.032, -0.05], [s * (w / 2 + 4e-3), 0.056, -0.045], [s * (w / 2 + 4e-3), 0.056, 0.045], [s * (w / 2 - 3e-3), 0.032, 0.05]], 4e-3, { n: 30, lados: 10 });
  return feito(m, { md: M_(mad) }, { dim: [w + 0.02, 0.06, d], kg: 0.9, apoios: [{ y: 0.01, x0: -w / 2 + 0.02, x1: w / 2 - 0.02, z0: -d / 2 + 0.02, z1: d / 2 - 0.02, livre: 0.5, carga: 4, nome: "bandeja" }] });
}
function vela({ cor = "#e8e0d0" } = {}) {
  const m = new Molde("vela");
  m.revolve("copo", [[0, 0], [0.036, 0], [0.039, 3e-3], [0.039, 0.082], [0.0375, 0.083], [0.036, 0.082], [0.036, 0.052]], { seg: 56, gs: 12 });
  m.revolve("cera", [[0.036, 0.052], [0.01, 0.0512], [0, 0.0505]], { seg: 40, gi: false });
  m.cilindro("fundo_preto", 7e-4, 9e-3, { y: 0.05, gi: false, seg: 8 });
  m.no("fogo", [0, 0.06, 0], () => m.revolve("fogo", [[0, 0], [32e-4, 35e-4], [36e-4, 7e-3], [22e-4, 0.013], [0, 0.021]], { seg: 18, gi: false }));
  m.luz({ tipo: 2, g: 5, p: [0, 0.075, 0], c: [0.02, 0.0125, 6e-3], r: 6e-3 });
  let t = Math.random() * 9;
  return feito(m, { copo: { cor: "#3a3836", rug: 0.35, det: "polido" }, cera: { cor, rug: 0.5, emi: "#ffb867", emiI: 0.1, grupo: 5 }, fogo: { cor: "#fff", rug: 0.5, emi: [1, 0.66, 0.28], emiI: 9 } }, { dim: [0.078, 0.084, 0.078], kg: 0.3, on: 1, aoVivo(dt, it) {
    t += dt;
    const n = it.nos.fogo;
    if (n) {
      n.scale.set(1, 1 + 0.16 * Math.sin(t * 7.3) + 0.1 * Math.sin(t * 17), 1);
      n.rotation.z = 0.07 * Math.sin(t * 3.1);
    }
    return "mini";
  } });
}
function relogioDigital({ cor = "#1a1b1d" } = {}) {
  const m = new Molde("rdig");
  const tx = tela2(512, 192, (x) => x.fillRect(0, 0, 512, 192));
  const X = tx.image.getContext("2d");
  let ult = "";
  const des = () => {
    const d = /* @__PURE__ */ new Date(), s = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    if (s === ult) return false;
    ult = s;
    X.fillStyle = "#000";
    X.fillRect(0, 0, 512, 192);
    X.fillStyle = "#fff";
    X.font = '600 150px "Segoe UI",Roboto,Arial,sans-serif';
    X.textAlign = "center";
    X.textBaseline = "middle";
    X.fillText(s, 256, 102);
    tx.needsUpdate = true;
    return true;
  };
  des();
  m.caixa("corpo", [0.19, 0.075, 0.045], [0, 0.0375, 0], { r: 0.01, s: 5, L: 0.1 });
  m.face("hora", [-0.08, 0.01, 0.02265], [0.16, 0, 0], [0, 0.055, 0], { gi: false, nu: 1, nv: 1, eu: 1 / 0.16, ev: 1 / 0.055 });
  const p = feito(m, { corpo: { cor, rug: 0.8, det: "linho", detA: 0.7 }, hora: { cor: "#050505", rug: 0.3, tela: tx, emi: [1.1, 1.1, 1.05], grupo: -1 } }, { dim: [0.19, 0.075, 0.045], kg: 0.3 });
  p.aoVivo = () => des();
  p.solta = () => tx.dispose();
  return p;
}
function suporteFone({ cor = "#1a1b1d", rgb = "#7a5cff" } = {}) {
  const m = new Molde("fone");
  m.cilindro("corpo", 0.055, 0.012, { seg: 52 });
  m.revolve("luz_an", [[0.0555, 3e-3], [0.0562, 6e-3], [0.0555, 9e-3]], { seg: 52, gi: false });
  m.caixa("corpo", [0.016, 0.24, 0.012], [0, 0.13, -0.01], { r: 3e-3 });
  m.caixa("corpo", [0.03, 0.016, 0.075], [0, 0.252, 0.012], { r: 7e-3, s: 4 });
  const y = 0.258;
  m.tubo("grafite", Array.from({ length: 15 }, (_, i) => {
    const a = PI * i / 14;
    return [Math.cos(a) * 0.082, y - 0.08 + Math.sin(a) * 0.088, 0.012];
  }), 65e-4, { n: 46, lados: 12 });
  m.tubo("espuma", Array.from({ length: 9 }, (_, i) => {
    const a = PI * (0.22 + 0.56 * i / 8);
    return [Math.cos(a) * 0.076, y - 0.082 + Math.sin(a) * 0.084, 0.012];
  }), 95e-4, { n: 30, lados: 12 });
  for (const s of [-1, 1]) m.em(s * 0.08, y - 0.105, 0.012, () => {
    m.revolve("grafite", [[0, -6e-3], [0.036, -4e-3], [0.04, 4e-3], [0.04, 0.012]].map(([r, h]) => [r, h]).reverse().map((q) => q).reverse(), { seg: 44, gi: false });
    m.revolve("grafite", [[0.04, 0.012], [0.034, 0.02], [0, 0.022]], { seg: 44, gi: false });
    m.revolve("espuma", [[0.022, -6e-3], [0.026, -0.02], [0.036, -0.022], [0.042, -0.012], [0.04, -2e-3]].reverse().reverse(), { seg: 44, gi: false, suave: 80 });
    m.revolve("luz_an", [[0.026, 0.0212], [0.024, 0.0222], [0.02, 0.0218]], { seg: 40, gi: false });
  }, [0, 0, -s * H2]);
  m.luz({ tipo: 2, g: 5, p: [0, 0.02, 0.075], c: corLed(rgb, 4e-3), r: 0.02 });
  return feito(m, { corpo: { cor, rug: 0.45, det: "plastico" }, espuma: { cor: "#151516", rug: 0.6, det: "couro" }, luz_an: { cor: "#fff", rug: 0.5, emi: corLed(rgb), emiI: 2, grupo: 5 } }, { dim: [0.18, 0.27, 0.13], kg: 0.7 });
}
function caixaSom({ cor = "#1a1b1d" } = {}) {
  const m = new Molde("cxs");
  m.caixa("corpo", [0.17, 0.29, 0.21], [0, 0.145, 0], { r: 8e-3, s: 4, L: 0.12 });
  m.em(0, 0.095, 0.1052, () => {
    m.revolve("preto_fosco", [[0.062, 0], [0.06, 4e-3], [0.054, 3e-3], [0.05, 45e-4], [0.044, 1e-3], [0.02, -0.012], [0.018, -0.01], [0.01, -5e-3], [0, -4e-3]], { seg: 60, gi: false, suave: 35 });
  }, [H2, 0, 0]);
  m.em(0, 0.215, 0.1052, () => m.revolve("preto_fosco", [[0.034, 0], [0.032, 3e-3], [0.016, -4e-3], [0.012, -1e-3], [0, 2e-3]], { seg: 48, gi: false }), [H2, 0, 0]);
  for (const [x, y] of [[-0.066, 0.158], [0.066, 0.158], [-0.066, 0.03], [0.066, 0.03]]) m.em(x, y, 0.1052, () => m.cilindro("aco", 32e-4, 12e-4, { gi: false, seg: 14 }), [H2, 0, 0]);
  return feito(m, { corpo: cor === "mad" ? F.nogueira() : { cor, rug: 0.5, det: "plastico" } }, { dim: [0.17, 0.29, 0.215], kg: 4 });
}
function musgo({ w = 1, h = 0.6 } = {}) {
  const m = new Molde("musgo"), r = alea(12);
  const f = retangulo(w, h, 0.01);
  furo(f, 0, 0, w - 0.024, h - 0.024, 4e-3);
  m.extrude("mold", f, 0.045, { b: 15e-4, L: 0.2 });
  m.superficie("musgo", (u, v) => {
    const x = (u - 0.5) * (w - 0.022), y = (v - 0.5) * (h - 0.022);
    const b = Math.pow(Math.max(0, 0.55 + ruido(x * 9, y * 9, 1) + 0.45 * ruido(x * 21, y * 21, 5)), 1.2) * 0.03 + 0.01 * ruido(x * 70, y * 70, 3) + 6e-3 * ruido(x * 150, y * 150, 9);
    return [x, y, 0.012 + Math.max(0, b)];
  }, { nu: 190, nv: 120, gu: 9, gv: 6, esc: [w, h] });
  return feito(m, { mold: { cor: "#17171a", rug: 0.5, det: "plastico" }, musgo: { cor: "#55752f", rug: 1, det: "laco", detA: 1, detN: 1.1, pelo: 0.7 } }, { dim: [w, h, 0.055], kg: 6 });
}
function ripado({ w = 0.9, h = 2.1, passo = 0.038, mad = "nogueira", c = null, led = false } = {}) {
  const m = new Molde("ripa");
  m.caixa("fundo", [w, h, 0.012], [0, 0, 6e-3], { r: 6e-4, L: 0.16 });
  const n = Math.floor(w / passo);
  for (let i = 0; i < n; i++) m.caixa("md", [passo * 0.6, h, 0.02], [-w / 2 + passo * (i + 0.5) + (w - n * passo) / 2, 0, 0.022], { r: 16e-4, s: 1, veio: "y", L: 0.3 });
  if (led) for (const s of [-1, 1]) {
    m.caixa("luz_an", [4e-3, h - 0.04, 6e-3], [s * (w / 2 + 2e-3), 0, 8e-3], { r: 8e-4, gi: false });
    m.luz({ tipo: 3, g: 4, p: [s * (w / 2 + 8e-3), -h / 2 + 0.02, 0.012], u: [0, h - 0.04, 0], n: [s * 0.93, 0, -0.36], a: 1, c: [1.4, 1.4, 1.4], area: h - 0.04, r: 5e-3, b: 0.014 });
  }
  return feito(m, { md: M_(mad, c), fundo: { cor: "#121213", rug: 0.9, det: "linho" }, luz_an: { cor: "#fff", rug: 0.6, emi: "#fff", emiI: 6, grupo: 4 } }, { dim: [w, h, 0.032], kg: +(w * h * 9).toFixed(0) });
}
function puffRedondo({ d = 0.45, h = 0.42, mat = "canelado", c = "#a89c8a" } = {}) {
  const m = new Molde("puff"), r = d / 2;
  m.revolve("tec", [[0, 8e-3], [r - 0.03, 8e-3], [r - 8e-3, 0.016], [r, 0.04], [r + 4e-3, h * 0.5], [r, h - 0.05], [r - 0.012, h - 0.018], [r - 0.045, h - 3e-3], [r * 0.5, h + 4e-3], [0, h + 6e-3]], { seg: 84, gs: 18, suave: 60 });
  m.tubo("tec", Array.from({ length: 40 }, (_, i) => {
    const a = i / 40 * PI * 2;
    return [Math.cos(a) * (r - 0.01), h - 0.017, Math.sin(a) * (r - 0.01)];
  }), 35e-4, { fechado: true, n: 120, lados: 7 });
  return feito(m, { tec: F[mat](c) }, { dim: [d + 0.01, h + 6e-3, d + 0.01], kg: 4, assento: h });
}
export {
  ARTES,
  TAPETES,
  almofada2 as almofada,
  bandeja,
  caixaSom,
  espelhoAlto,
  espelhoLed,
  livros,
  mesaC,
  mesaOrganica,
  mesaPebble,
  musgo,
  nicho,
  prateleira,
  puffRedondo,
  quadro,
  rackSuspenso,
  relogioDigital,
  ripado,
  suporteFone,
  tapete,
  vela
};
