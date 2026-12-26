import {
  pele,
  reais
} from "./c_pecas_reais.js";
import {
  frente
} from "./c_cozinha_marcenaria.js";
import "./c_cozinha_hoje.js";
import {
  abreFecha
} from "./c_cozinha_movel.js";
import "./c_pecas_comida.js";
import "./c_nucleo_acervo.js";
import {
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_fotos.js";
import "./c_pecas_vida.js";
import {
  Molde,
  alea
} from "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import {
  Shape
} from "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/sob_escada.js
async function sobEscada({ L = 3.06, Hm = 2.56, pr = 0.74, cor = "#ddd6c8", cor2 = "nogueira", nicho = 1 } = {}) {
  const Q = await reais("r_vaso_1", "r_vaso_3", "r_tigela"), m = new Molde("sobesc" + nicho + Math.round(L * 100)), A = [], k = Hm / (L + 0.06), x0 = -L / 2, top = (x) => Hm - k * x - 0.012, r = alea(9);
  m.L = 0.15;
  const W = [0.52, 0.56, 0.54, 0.54, 0.46, L - 2.62], yb = 0.085, e = 0.018, g = 22e-4;
  let a = 0;
  m.caixa("rod", [L, yb - 8e-3, 0.014], [0, (yb - 8e-3) / 2, -0.05], { r: 1e-3, L: 0.2 });
  W.forEach((w, i) => {
    const b = a + w, ya = top(a), yc = top(b), cx = x0 + (a + b) / 2, ab = i === nicho;
    if (i) m.caixa(ab || i - 1 === nicho ? "mad" : "cx", [e, ya - yb - 0.01, pr - 0.04], [x0 + a, yb + (ya - yb - 0.01) / 2, -pr / 2 - 0.012], { r: 1e-3, L: 0.16, veio: "y" });
    else m.caixa("fr", [e, ya - yb, pr - 0.03], [x0 + e / 2, yb + (ya - yb) / 2, -pr / 2 - 0.012], { r: 1e-3, L: 0.16, veio: "y" });
    m.caixa(ab ? "mad" : "cx", [w, e, pr - 0.04], [cx, yb + e / 2, -pr / 2 - 0.012], { r: 1e-3, L: 0.14, veio: "x" });
    const f = new Shape();
    f.moveTo(-w / 2, yb);
    f.lineTo(w / 2, yb);
    f.lineTo(w / 2, yc - 0.02);
    f.lineTo(-w / 2, ya - 0.02);
    f.closePath();
    m.em(cx, 0, -(ab ? 0.4 : pr - 0.03), () => m.extrude(ab ? "mad" : "cx", f, 0.01, { b: 0, s: 0, L: 0.18 }));
    {
      const H = Math.hypot(w, ya - yc), an = -Math.atan2(ya - yc, w);
      m.em(cx, (ya + yc) / 2 - 0.012, -pr / 2 - 0.012, () => m.caixa(ab ? "mad" : "cx", [H, 0.014, pr - 0.04], [0, 0, 0], { r: 1e-3, L: 0.16, veio: "x" }), [0, 0, an]);
    }
    if (ab) {
      const P = [0.62, 1.06, 1.48];
      P.forEach((y, j) => {
        if (y > yc - 0.28) return;
        m.caixa("mad", [w - e, 0.022, 0.37], [cx, y, -0.205], { r: 12e-4, s: 3, L: 0.11, veio: "x" });
        m.caixa("led_v", [w - 0.08, 4e-3, 8e-3], [cx, y - 0.0125, -0.03], { r: 1e-3, gi: false });
        m.luz({ tipo: 3, g: 4, p: [cx - w / 2 + 0.05, y - 0.017, -0.032], u: [w - 0.1, 0, 0], n: [0, -0.86, -0.5], a: 1, c: [0.95, 0.76, 0.5], area: w - 0.1, r: 5e-3, b: 0.012 });
      });
      const pousa = (id, x, y, h, mt) => {
        const q = Q[id], B = q.geo.boundingBox, s = h / (B.max.y - B.min.y);
        m.em(cx + x - (B.max.x + B.min.x) / 2 * s, y - B.min.y * s, -0.2 - (B.max.z + B.min.z) / 2 * s, () => m.real(mt, q, { gi: false }), 0, [s, s, s]);
      };
      pousa("r_vaso_1", -0.1, yb + e, 0.34, "v1");
      pousa("r_vaso_3", 0.13, yb + e, 0.2, "v3");
      pousa("r_tigela", 0, 1.071, 0.1, "tg");
      const livro = (x0_, y, n2) => {
        let x = x0_;
        for (let j = 0; j < n2; j++) {
          const t = 0.018 + 0.016 * r(), h = 0.19 + 0.06 * r(), d = 0.15 + 0.03 * r();
          m.em(cx + x + t / 2, y + 0.011, -0.12 - d / 2, () => {
            m.caixa("l" + j % 5, [t, h, d], [0, h / 2, 0], { r: 25e-4, s: 2, gi: false });
            m.caixa("pag", [t - 4e-3, h - 6e-3, d - 4e-3], [0, h / 2, -3e-3], { r: 5e-4, gi: false });
          }, [0, 0, j === n2 - 1 ? -0.1 : 0]);
          x += t + 12e-4;
        }
      };
      livro(-w / 2 + 0.05, 0.622, 9);
      if (yc - 0.28 > 1.48) {
        livro(-0.02, 1.482, 6);
        pousa("r_vaso_1", -0.12, 1.491, 0.2, "v1");
      }
    } else {
      for (let y = yb + 0.42; y < yc - 0.22; y += 0.42) m.caixa("cx", [w - e, 0.018, pr - 0.1], [cx, y, -pr / 2 - 0.02], { r: 1e-3, L: 0.14 });
      m.no("viv", [0, 0, 0], () => {
        for (let y = yb + e; y < yc - 0.24; y += y < yb + 0.1 ? 0.42 - e + 9e-3 : 0.42) {
          for (const s2 of w > 0.5 ? [-1, 1] : [0]) {
            const q = (w - 0.1) / (w > 0.5 ? 2 : 1) - 0.02, h = 0.17 + 0.05 * r();
            m.caixa("cesto", [q, h, 0.3], [cx + s2 * (q / 2 + 0.012), y + h / 2 + 9e-3, -0.24], { r: 0.014, s: 4, gi: false });
            m.caixa("fr2", [0.07, 0.012, 4e-3], [cx + s2 * (q / 2 + 0.012), y + h * 0.72, -0.0885], { r: 2e-3, gi: false });
          }
        }
      });
      const w1 = w - 2 * g, s = new Shape();
      s.moveTo(g, yb);
      s.lineTo(w - g, yb);
      s.lineTo(w - g, Math.max(yb + 0.03, top(b - g) - 6e-3));
      s.lineTo(g, top(a + g) - 6e-3);
      s.closePath();
      const no = "p" + i;
      m.no(no, [x0 + a + g, 0, -4e-3], () => {
        m.em(-g, 0, -0.018, () => m.extrude("fr", s, 0.016, { b: 1e-3, L: 0.14 }));
        if (yc > 0.5) m.caixa("gola", [0.012, Math.min(0.42, yc - yb - 0.12), 0.018], [w1 - 0.022, Math.max(yb + 0.06 + Math.min(0.42, yc - yb - 0.12) / 2, Math.min(1.05, yc - 0.34)), 6e-3], { r: 4e-3, s: 4, gi: false });
      });
      if (yc > 0.3) A.push({ no, e: "y", at: 0.06 * i, max: -1.75 });
    }
    a = b;
  });
  void cor2;
  const n = (c, ru = 0.7) => ({ cor: c, rug: ru, f0: 0.04, det: "tela" });
  return abreFecha(feito(m, { fr: frente(cor), fr2: { cor: "#8a6a45", rug: 0.6, det: "couro" }, cx: { cor: "#d9d3c6", rug: 0.62, det: "laco", detA: 0.4 }, rod: { cor: "#1a1b1c", rug: 0.6 }, mad: { tex: "nogueira", esc: [1.2, 0.6], rug: 1, det: "madeira" }, gola: { cor: "#1c1d1e", rug: 0.35, met: 1, f0: 0.5 }, cesto: { cor: "#cdbd9f", rug: 0.9, det: "linho", detA: 1.1 }, led_v: { cor: "#fff", rug: 0.6, emi: "#ffd9a0", emiI: 4.4, grupo: 4 }, v1: pele(Q.r_vaso_1), v3: pele(Q.r_vaso_3), tg: pele(Q.r_tigela), l0: n("#8c4a36"), l1: n("#d8cfbd"), l2: n("#3f5560"), l3: n("#b98a3a"), l4: n("#54604c"), pag: { cor: "#e9e1cc", rug: 0.9 } }, { dim: [L, Hm, 0.03], kg: 140 }), A, { so: ["viv"] });
}
export {
  sobEscada
};
