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

export {
  abreFecha,
  MROT,
  rotulo,
  uvRot,
  abraca,
  cilX,
  cilZ
};
