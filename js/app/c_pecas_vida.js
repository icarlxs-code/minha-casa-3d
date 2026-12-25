import {
  alea
} from "./c_nucleo_malha.js";

// v2/js/cozinha/rotulos.js
var ROT = { "coco": [195e-5, 391e-5, 0.19531, 0.9375], "painel": [0.20117, 391e-5, 0.30273, 0.625], "farofa": [0.50781, 391e-5, 0.14648, 0.42969], "acucar": [0.70898, 0.44141, 0.11719, 0.25391], "oleo": [0.83008, 0.44141, 0.14648, 0.25391], "azulam": [0.45508, 0.63672, 0.25, 0.3125], "flor": [0.6582, 391e-5, 0.23438, 0.42969], "panofog": [0.20117, 0.63672, 0.25, 0.35156] };

// v2/js/cozinha/movel.js
var PI = Math.PI;
function abreFecha(p, L, { so = [], w0 = 5.2 } = {}) {
  const s = { v: 0, vel: 0, al: 0, mex: true };
  const pose = (it) => {
    for (const d of L) {
      const n = it.nos[d.no];
      if (!n) continue;
      const a = d.at || 0, k = Math.max(0, Math.min(1.06, (s.v - a * 0.5) / (1 - a * 0.5))) * d.max;
      if (d.e[0] === "p") n.position[d.e[1]] = n.pos0[d.e[1]] + k;
      else n.rotation[d.e] = k;
    }
    for (const q of so) if (it.nos[q]) it.nos[q].visible = s.v > 4e-3;
  };
  const antes = p.aoVivo;
  p.abrir = (x, ja) => {
    if (s.al === x && !ja) return;
    s.al = x;
    if (ja) {
      s.v = x;
      s.vel = 0;
    }
    s.mex = true;
  };
  p.aberta = () => s.v;
  p.aoVivo = (dt, it) => {
    const o = antes ? antes(dt, it) : false;
    if (!s.mex) return o;
    const n = Math.max(2, Math.ceil(dt / 0.014));
    for (let i = 0; i < n; i++) {
      const h = dt / n;
      s.vel += (w0 * w0 * (s.al - s.v) - 2 * 0.9 * w0 * s.vel) * h;
      s.v += s.vel * h;
    }
    if (s.v < 0) {
      s.v = 0;
      s.vel *= -0.15;
    }
    if (Math.abs(s.al - s.v) < 1e-3 && Math.abs(s.vel) < 4e-3) {
      s.v = s.al;
      s.vel = 0;
      s.mex = false;
    }
    pose(it);
    return true;
  };
  return p;
}
var MROT = { rot: { tex: "coz", esc: [1, 1], cor: "#ffffff", rug: 0.62, nor: 0, f0: 0.045 }, rot_br: { tex: "coz", esc: [1, 1], cor: "#ffffff", rug: 0.22, nor: 0, f0: 0.05 }, rot_pano: { tex: "coz", esc: [1, 1], cor: "#ffffff", rug: 1.6, nor: 0, f0: 0.02, det: "linho", detA: 0.7, pelo: 0.35, dupla: 1 } };
function rotulo(m, n, o, u, v, { mat = "rot", ins = 0 } = {}) {
  const [x, y, w, h] = ROT[n], lu = Math.hypot(...u), lv = Math.hypot(...v), i = ins;
  m.face(mat, o, u, v, { uv: [x + w * i, y + h * (1 - i)], eu: w * (1 - 2 * i) / lu, ev: -h * (1 - 2 * i) / lv, gi: false, nu: 1, nv: 1 });
}
var uvRot = (n, ins = 0) => {
  const [x, y, w, h] = ROT[n];
  return { uv0: [x + w * ins, y + h * (1 - ins)], esc: [w * (1 - 2 * ins), -h * (1 - 2 * ins)] };
};
function abraca(m, n, r, h, y, a, { mat = "rot", ins = 0, giro = 0 } = {}) {
  m.superficie(mat, (u, v) => {
    const t = (u - 0.5) * a + giro;
    return [Math.sin(t) * r, y + v * h, Math.cos(t) * r];
  }, { nu: Math.ceil(a * 14), nv: 2, gi: false, ...uvRot(n, ins) });
}
var cilX = (m, mat, r, h, p, o = {}) => m.em(...p, () => m.cilindro(mat, r, h, { gi: false, ...o }), [0, 0, -PI / 2]);
var cilZ = (m, mat, r, h, p, o = {}) => m.em(...p, () => m.cilindro(mat, r, h, { gi: false, ...o }), [PI / 2, 0, 0]);

// v2/js/pecas/vida.js
var PI2 = Math.PI;
var { sin, cos, sqrt, max, min } = Math;
var pow_ = (x, p) => Math.pow(Math.max(0, x), p);
var M_CHAMA = { chama: { cor: "#000000", rug: 1, f0: 0, emi: "#ffffff", emiI: 2.1, vidro: 1, op: 0.1, dupla: 1, fogo: 1 }, chama2: { cor: "#000000", rug: 1, f0: 0, emi: "#ffffff", emiI: 2.4, vidro: 1, op: 0.1, dupla: 1, fogo: 2 } };
var M_AGUA = { agua: { cor: "#eef7fa", rug: 0.03, vidro: 1, op: 0.24, dupla: 1 }, gotas: { cor: "#f4fafc", rug: 0.03, vidro: 1, op: 0.34, dupla: 1 }, espuma: { cor: "#ffffff", rug: 0.7, vidro: 1, op: 0.55, dupla: 1 }, chuva: { cor: "#ffffff", rug: 0.03, vidro: 1, op: 0.5, chuva: 1 }, respingo: { cor: "#f4fafc", rug: 0.03, vidro: 1, op: 0.42, dupla: 1, pula: 1 } };
function chamas(m, no, x, y, z, r, { n = 26, alt = 1 } = {}) {
  m.no(no, [x, y, z], () => {
    const R = alea(Math.round((x + z + 2) * 977));
    for (let i = 0; i < n; i++) {
      const a = i * 2 * PI2 / n, c = cos(a), s = sin(a), h = alt * (0.86 + 0.26 * R()), L = [c, s];
      const lingua = (mat, W, aba, H, nu, nv) => m.superficie(mat, (u, v) => {
        const q = u * 2 * PI2, w = W * pow_(sin(min(1, v * 1.02) * PI2 * 0.9 + 0.22), 0.8) * (1 - v * 0.35), d = r - 15e-4 + aba * (1 - (1 - v) * (1 - v));
        return [L[0] * (d + cos(q) * w) - L[1] * sin(q) * w, H * (v * 0.72 + v * v * 0.28), L[1] * (d + cos(q) * w) + L[0] * sin(q) * w];
      }, { nu, nv, gi: false, ciclo: true, uv0: [i + 0.02, 0], esc: [0.9, 1] });
      lingua("chama", 5e-3, 0.015 * h, 0.03 * h, 14, 14);
      lingua("chama2", 23e-4, 6e-3, 0.0115 * h, 10, 8);
    }
  });
}
function comPartes(p, n, no, passo, ini = 1) {
  p.on = false;
  p.bits = ini;
  const a0 = p.aoVivo;
  let ant = -1, t = 0;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false, q = p.on ? p.bits : 0;
    if (q !== ant) {
      ant = q;
      for (let k = 0; k < n; k++) {
        const N = it.nos[no + k];
        if (N) N.visible = !!(q >> k & 1);
      }
      return true;
    }
    if (!q) return o;
    t += dt;
    for (let k = 0; k < n; k++) if (q >> k & 1 && it.nos[no + k]) passo(it.nos[no + k], t, k, it);
    return o || "mini";
  };
  return p;
}
var comFogo = (p, n, ini) => comPartes(p, n, "fogo", (N, t, k) => {
  N.scale.y = 1 + 0.04 * sin(t * 3.1 + k * 2);
}, ini);
function jato(m, n, { p: [x, y0, z], y1, r = 45e-4, vx = 0, vz = 0, bate = 0.02, q = 12 }) {
  for (let k = 0; k < 4; k++) m.no(n + k, [0, 0, 0], () => {
    const R = alea(17 + k * 13), L = y0 - y1, f = k * PI2 / 2, X = (t) => x + vx * sqrt(t), Z = (t) => z + vz * sqrt(t);
    m.superficie("agua", (u, v) => {
      const a = u * 2 * PI2, e = r / Math.pow(1 + v * L * 14, 0.25) * (1 + 0.1 * sin(v * L * 210 - f) + 0.07 * sin(a * 2 + v * L * 95 + f));
      return [X(v) + cos(a) * e, y0 - L * v, Z(v) - sin(a) * e];
    }, { nu: 14, nv: Math.max(16, Math.round(L * 170)), gi: false, ciclo: true });
    if (bate) {
      for (let i = 0; i < 3; i++) {
        const e = bate * (0.35 + (i + k / 4) % 3 / 3 * 0.9);
        m.superficie("agua", (u, v) => {
          const a = u * 2 * PI2, b = v * PI2, w = e * (1 + 0.05 * sin(a * 5 + f + i));
          return [X(1) + cos(a) * (w + cos(b) * 22e-4), y1 + 4e-4 + sin(b) * 11e-4 * (1.2 - e / bate * 0.6), Z(1) - sin(a) * (w + cos(b) * 22e-4)];
        }, { nu: 40, nv: 5, gi: false, ciclo: true });
      }
      for (let i = 0; i < q; i++) {
        const a = R() * 2 * PI2, t = R(), d = bate * (0.3 + 1.5 * t);
        m.em(X(1) + cos(a) * d, y1 + 2e-3 + 0.026 * 4 * t * (1 - t) * R(), Z(1) + sin(a) * d, () => m.esfera("gotas", 7e-4 + 1e-3 * R(), { seg: 8, gi: false }));
      }
    }
  });
}
function comAguas(p, L, ini = 1) {
  p.on = false;
  p.bits = ini;
  const a0 = p.aoVivo;
  let ant = -1, t = 0, u = 0;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false, q = p.on ? p.bits : 0, ve = () => L.forEach((n, j) => {
      for (let k = 0; k < 4; k++) if (it.nos[n + k]) it.nos[n + k].visible = !!(q >> j & 1) && k === u;
    });
    if (q !== ant) {
      ant = q;
      ve();
      return true;
    }
    if (!q) return o;
    t += dt;
    if (t > 0.042) {
      t = 0;
      u = (u + 1) % 4;
      ve();
      return o || "mini";
    }
    return o;
  };
  return p;
}
function comGiro(p, L, { sobe = 2.2, cai = 1.1, treme = 0, so = [], sem = [] } = {}) {
  p.on = false;
  const a0 = p.aoVivo;
  let v = 0, ant = null, t = 0;
  p.aoVivo = (dt, it) => {
    let o = a0 ? a0(dt, it) : false;
    dt = min(dt, 0.05);
    const al = p.on ? 1 : 0;
    v += (al - v) * min(1, dt * (al ? sobe : cai));
    if (v < 0.012 && !al) v = 0;
    const viva = v > 0;
    if (viva !== ant) {
      ant = viva;
      for (const n of so) if (it.nos[n]) it.nos[n].visible = viva;
      for (const n of sem) if (it.nos[n]) it.nos[n].visible = !viva;
      o = true;
    }
    if (!viva) return o;
    t += dt;
    for (const d of L) {
      const n = it.nos[d.no];
      if (n) n.rotation[d.e || "y"] += dt * v * d.v * 2 * PI2;
    }
    if (treme) {
      const n = it.nos.corpo;
      if (n) {
        n.position.x = n.pos0.x + sin(t * 190) * treme * v;
        n.position.z = n.pos0.z + cos(t * 163) * treme * v;
      }
    }
    p.vel = v;
    return o || "mini";
  };
  return p;
}
function descarga(m, n, { z = 0.062, y0 = 0.386, y1 = 0.215, rx = 0.126, rf = 0.186, rb = 0.134, zf = 0.04 } = {}) {
  for (let k = 0; k < 4; k++) m.no(n + k, [0, 0, 0], () => {
    const R = alea(5 + k * 11);
    for (let i = 0; i < 22; i++) {
      const a0 = i / 22 * 2 * PI2 + k * 0.071, gi = 1.5 + 0.5 * R(), w = 6e-3 + 7e-3 * R(), fim = 0.72 + 0.28 * R();
      m.superficie("espuma", (u, v) => {
        const t = v * fim, a = a0 + gi * t * t + (u - 0.5) * w / 0.1, e = (1 - t * 0.8) * (1 - 0.012 * (1 + sin(v * 24 - k * PI2 / 2 + i))), c = cos(a), s = sin(a);
        return [c * rx * e, y0 - (y0 - y1) * (1 - (1 - t) ** 1.7), z * (1 - t) + zf * t + s * (s > 0 ? rf : rb) * e];
      }, { nu: 5, nv: 22, gi: false, dupla: true });
    }
    for (let i = 0; i < 16; i++) {
      const a = R() * 6.28, q = 0.02 + 0.035 * R();
      m.em(cos(a) * q, y1 + 0.012 + 0.014 * R(), zf + sin(a) * q, () => m.esfera("gotas", 12e-4 + 24e-4 * R(), { seg: 9, gi: false }));
    }
    m.superficie("espuma", (u, v) => {
      const a = u * 2 * PI2, r = 0.058 * v;
      return [cos(a) * r, y1 + 0.012 - 0.022 * (1 - v) ** 2 + 22e-4 * sin(a * 3 + v * 8 - k * PI2 / 2), zf + sin(a) * r];
    }, { nu: 40, nv: 10, gi: false, ciclo: true, dupla: true });
  });
}
function fios(m, n, pt, { q = 26, larg = 1e-3, salta = 3 } = {}) {
  m.no(n + "0", [0, 0, 0], () => {
    const r = alea(31);
    let g = 0;
    for (let i = 0; i < q; i++) {
      const [x, z, y0, y1, dx = 0, dz = 0] = pt(i, r), L = y0 - y1;
      m.superficie("chuva", (u, v) => {
        const a = u * 2 * PI2, e = larg * (1.35 - 0.5 * Math.min(1, v * 3)) * (v < 0.02 ? 0.7 : 1), s = sqrt(v);
        return [x + dx * s + cos(a) * e, y0 - L * v, z + dz * s - sin(a) * e];
      }, { nu: 6, nv: Math.max(6, Math.round(L * 9)), gi: false, ciclo: true, uv0: [i + 0.02, 0], esc: [0.9, L] });
      for (let k = 0; k < salta; k++, g++) {
        const R = 6e-4 + 13e-4 * r() * r(), px = x + dx + (r() - 0.5) * 0.03, pz = z + dz + (r() - 0.5) * 0.03;
        m.superficie("respingo", (u, v) => {
          const a = u * 2 * PI2, b = (v - 0.5) * PI2;
          return [px + cos(a) * cos(b) * R, y1 + R + sin(b) * R, pz - sin(a) * cos(b) * R];
        }, { nu: 7, nv: 5, gi: false, ciclo: true, uv0: [g + 0.02, 0], esc: [0.9, 1] });
      }
    }
  });
}
function comAgua(p, n = "ag") {
  p.on = false;
  const a0 = p.aoVivo;
  let ant = null;
  p.agua = 1;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false;
    if (ant !== p.on) {
      ant = p.on;
      const N = it.nos[n + "0"];
      if (N) N.visible = !!p.on;
      return true;
    }
    return p.on ? o || "mini" : o;
  };
  return p;
}

export {
  abreFecha,
  MROT,
  rotulo,
  uvRot,
  abraca,
  cilX,
  cilZ,
  M_CHAMA,
  M_AGUA,
  chamas,
  comFogo,
  jato,
  comAguas,
  comGiro,
  descarga,
  fios,
  comAgua
};
