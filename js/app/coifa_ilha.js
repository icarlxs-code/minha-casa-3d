import {
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_vida.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/coifa_ilha.js
function coifaIlha({ w = 0.9, d = 0.55, desce = 0.8, cor = "#1b1c1e" } = {}) {
  const m = new Molde("coilha" + Math.round(desce * 100)), y = -desce, h = 0.055;
  m.L = 0.13;
  m.caixa("mt", [0.27, 0.03, 0.27], [0, -0.015, 0], { r: 2e-3, s: 3 });
  m.caixa("mt", [0.24, desce - h - 0.02, 0.24], [0, -(desce - h - 0.02) / 2 - 0.01, 0], { r: 4e-3, s: 4, veio: "y" });
  m.caixa("mt", [0.236, 4e-3, 0.244], [0, y + 0.36, 0], { r: 5e-4, gi: false });
  m.caixa("mt", [w, h, d], [0, y + h / 2, 0], { r: 6e-3, s: 5 });
  m.caixa("fio", [w - 0.03, 6e-3, d - 0.03], [0, y - 1e-3, 0], { r: 1e-3, gi: false });
  for (const s of [-1, 1]) {
    m.caixa("filtro", [w * 0.36, 6e-3, d * 0.62], [s * w * 0.19, y - 5e-3, 0], { r: 2e-3, s: 2, gi: false });
    for (let i = 0; i < 9; i++) m.caixa("vinco", [w * 0.34, 25e-4, 6e-3], [s * w * 0.19, y - 85e-4, (i - 4) * d * 0.066], { r: 8e-4, gi: false });
  }
  for (const x of [-1, 1]) {
    m.em(x * (w / 2 - 0.055), y - 6e-3, 0, () => {
      m.cilindro("aro", 0.034, 5e-3, { gi: false, seg: 36 });
      m.em(0, -2e-3, 0, () => m.cilindro("led_v", 0.026, 3e-3, { gi: false, seg: 36 }));
    });
    m.luz({ tipo: 1, g: 4, p: [x * (w / 2 - 0.055), y - 0.012, 0], n: [0, -1, 0], c: [11, 9.6, 7.6], area: 21e-4, r: 0.026, a: 0.8, b: 0.93 });
  }
  for (let i = 0; i < 4; i++) m.caixa(i ? "fio" : "led_v", [0.012, 4e-3, 12e-4], [(i - 1.5) * 0.03, y + h / 2, d / 2 + 4e-4], { r: 4e-4, gi: false });
  const p = feito(m, { mt: { cor, rug: 0.34, met: 0, f0: 0.05, det: "pintura", detA: 0.3 }, fio: { cor: "#2a2c2e", rug: 0.4, f0: 0.05 }, filtro: { cor: "#a9acae", rug: 0.38, met: 1, f0: 0.6, det: "escovado" }, vinco: { cor: "#6c6f72", rug: 0.4, met: 1, f0: 0.6 }, aro: { cor: "#c9cbcd", rug: 0.25, met: 1, f0: 0.6 }, led_v: { cor: "#fff", rug: 0.6, emi: "#ffe6c0", emiI: 7, grupo: 4 } }, { dim: [w, desce, d], kg: 19 });
  return p;
}
export {
  coifaIlha
};
