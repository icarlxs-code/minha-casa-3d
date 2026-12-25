import {
  corLed
} from "./c_pecas_moderno.js";
import "./c_pecas_fotos.js";
import {
  escreve,
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_materiais.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  alea,
  retangulo
} from "./c_nucleo_malha.js";
import {
  Path
} from "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/pc.js
var PI = Math.PI;
var H2 = PI / 2;
var ALU = { cor: "#26272b", met: 0.92, rug: 0.36, det: "escovado", detE: 0.06 };
var PRATA = { cor: "#c3c6ca", met: 1, rug: 0.3, det: "escovado", detE: 0.05 };
var PLA = { cor: "#131416", rug: 0.55, det: "plastico" };
var PCB = { cor: "#0c1013", rug: 0.38, det: "tela", detE: 0.012, detN: 0.25, detA: 0.35, f0: 0.05 };
var COBRE = { cor: "#c47a4c", met: 1, rug: 0.24, det: "escovado", detE: 0.03 };
var OURO = { cor: "#d6ad57", met: 1, rug: 0.28 };
var TINTA = { cor: "#d7d9dc", rug: 0.6 };
function gabinete({ rgb = "#38b6ff" } = {}) {
  const m = new Molde("gab"), w = 0.23, h = 0.47, d = 0.455, r = alea(9), eixo = [];
  const cx = (mt, s, p, o = {}) => m.caixa(mt, s, p, { r: 8e-4, s: 1, gi: false, ...o });
  for (const y of [0.016, h - 2e-3]) m.caixa("alu", [w, 4e-3, d], [0, y, 0], { r: 16e-4, s: 3, L: 0.14, veio: "z" });
  m.caixa("alu", [22e-4, h - 0.022, d - 6e-3], [w / 2 - 11e-4, h / 2 + 6e-3, 0], { r: 8e-4, s: 2, L: 0.14, veio: "z" });
  m.caixa("alu", [w - 4e-3, h - 0.022, 16e-4], [0, h / 2 + 6e-3, -d / 2 + 1e-3], { r: 5e-4, L: 0.14, veio: "y" });
  for (const x of [-1, 1]) for (const z of [-1, 1]) m.caixa("alu", [0.011, h - 0.022, 0.011], [x * (w / 2 - 62e-4), h / 2 + 6e-3, z * (d / 2 - 62e-4)], { r: 14e-4, s: 3, gi: false, veio: "y" });
  for (const x of [-1, 1]) for (const z of [-1, 1]) m.em(x * (w / 2 - 0.032), 0, z * (d / 2 - 0.045), () => {
    m.cilindro("borracha", 0.0145, 5e-3, { gi: false, seg: 36 });
    m.cilindro("prata", 0.0165, 0.01, { y: 45e-4, gi: false, seg: 44, b: 12e-4 });
  });
  m.caixa("vidro", [38e-4, h - 0.03, d - 0.012], [-w / 2 + 2e-4, h / 2 + 6e-3, 0], { r: 12e-4, s: 2, gi: false });
  m.caixa("vidro", [w - 0.012, h - 0.03, 38e-4], [0, h / 2 + 6e-3, d / 2 - 2e-4], { r: 12e-4, s: 2, gi: false });
  for (const y of [0.04, h - 0.028]) for (const z of [-1, 1]) m.em(-w / 2 - 17e-4, y, z * (d / 2 - 0.02), () => {
    m.revolve("prata", [[0, 0], [62e-4, 0], [66e-4, 5e-4], [66e-4, 42e-4], [6e-3, 5e-3], [3e-3, 5e-3], [26e-4, 4e-3], [0, 4e-3]], { seg: 40, gi: false });
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * PI * 2;
      m.em(Math.cos(a) * 66e-4, 24e-4, -Math.sin(a) * 66e-4, () => cx("prata", [6e-4, 34e-4, 6e-4], [0, 0, 0], { r: 2e-4 }), [0, a, 0]);
    }
  }, [0, 0, H2]);
  m.em(0, h, 0, () => {
    for (let i = 0; i < 34; i++) cx("fundo_preto", [0.15, 4e-4, 32e-4], [0, 2e-4, -0.17 + i * 74e-4], { r: 1e-4 });
    m.em(0.07, 0, 0.196, () => {
      m.revolve("prata", [[62e-4, 2e-4], [8e-3, 2e-4], [82e-4, 1e-3], [62e-4, 1e-3]], { seg: 44, gi: false });
      m.cilindro("alu", 58e-4, 16e-4, { gi: false, seg: 40 });
      m.revolve("rgb", [[85e-4, 1e-4], [92e-4, 1e-4], [92e-4, 5e-4], [85e-4, 5e-4]], { seg: 44, gi: false });
    });
    for (let i = 0; i < 2; i++) m.em(0.038 - i * 0.02, 0, 0.196, () => {
      cx("prata", [0.0145, 7e-4, 68e-4], [0, 2e-4, 0]);
      cx("fundo_preto", [0.0125, 8e-4, 5e-3], [0, 4e-4, 0]);
      cx("usb", [0.0115, 1e-3, 19e-4], [0, 4e-4, -1e-3]);
    });
    m.em(1e-3, 0, 0.196, () => {
      m.extrude("prata", retangulo(0.01, 4e-3, 19e-4), 6e-4, { b: 1e-4, gi: false });
    }, [-H2, 0, 0]);
    cx("fundo_preto", [78e-4, 9e-4, 22e-4], [1e-3, 3e-4, 0.196]);
    for (let i = 0; i < 2; i++) m.em(-0.016 - i * 0.012, 0, 0.196, () => {
      m.revolve("prata", [[19e-4, 1e-4], [36e-4, 1e-4], [36e-4, 7e-4], [19e-4, 7e-4]], { seg: 30, gi: false });
      m.cilindro("fundo_preto", 19e-4, 4e-4, { gi: false, seg: 22 });
    });
  });
  m.caixa("chapa", [14e-4, h - 0.036, d - 0.026], [w / 2 - 0.026, h / 2 + 6e-3, 0], { r: 4e-4, L: 0.12 });
  m.caixa("chapa", [w - 0.036, 16e-4, d - 0.028], [-6e-3, 0.112, 0], { r: 5e-4, L: 0.12 });
  m.caixa("chapa", [16e-4, 0.093, d - 0.028], [-w / 2 + 0.0135, 0.066, 0], { r: 5e-4, L: 0.12 });
  for (let i = 0; i < 13; i++) for (let k = 0; k < 5; k++) cx("fundo_preto", [0.013, 3e-4, 36e-4], [-0.055 + k * 0.019, 0.113, -0.15 + i * 85e-4 + k % 2 * 4e-3], { r: 1e-4 });
  m.em(-w / 2 + 0.0126, 0.066, -0.04, () => {
    escreve(m, "tinta", "850W", 0.015, [-0.052, 4e-3, 0]);
    escreve(m, "tinta", "80 PLUS GOLD", 5e-3, [-0.052, -0.014, 0]);
    cx("rgb", [16e-4, 0.04, 4e-4], [-0.092, 0, 2e-4]);
  }, [0, -H2, 0]);
  const vent = (k, D, E, laB, { nx = null, ax = 1 } = {}) => {
    const R = D / 2;
    m.extrude("pla", (() => {
      const s = retangulo(D, D, D * 0.055);
      const q = new Path();
      q.absarc(0, 0, R * 0.945, 0, PI * 2, true);
      s.holes.push(q);
      return s;
    })(), E, { b: 9e-4, s: 2, cur: 40, gi: false, z: -E / 2 });
    m.em(0, 0, 0, () => {
      m.revolve("rgb", [[R * 0.905, -E * 0.36], [R * 0.94, -E * 0.36], [R * 0.94, E * 0.36], [R * 0.905, E * 0.36], [R * 0.895, 0]], { seg: 80, gi: false });
      for (let i = 0; i < 4; i++) {
        const a = PI / 4 + i * H2;
        m.em(Math.cos(a) * R * 0.55, -E * 0.44, -Math.sin(a) * R * 0.55, () => cx("pla", [R * 0.8, 24e-4, 52e-4], [0, 0, 0]), [0, a, 0]);
      }
      m.cilindro("pla", R * 0.33, 3e-3, { y: -E * 0.47, gi: false, seg: 40 });
    }, [H2, 0, 0]);
    for (const x of [-1, 1]) for (const y of [-1, 1]) m.em(x * (R - D * 0.062), y * (R - D * 0.062), E / 2, () => {
      m.revolve("parafuso", [[0, 11e-4], [2e-3, 11e-4], [31e-4, 3e-4], [31e-4, 0]].reverse(), { seg: 24, gi: false });
      cx("fundo_preto", [34e-4, 3e-4, 6e-4], [0, 11e-4, 0]);
      cx("fundo_preto", [6e-4, 3e-4, 34e-4], [0, 11e-4, 0]);
    }, [H2, 0, 0]);
    m.no("v" + k, [0, 0, 0], () => {
      m.em(0, 0, 0, () => {
        m.revolve("pla", [[0, -E * 0.4], [R * 0.315, -E * 0.4], [R * 0.33, -E * 0.36], [R * 0.33, E * 0.3], [R * 0.3, E * 0.4], [R * 0.28, E * 0.42], [0, E * 0.42]], { seg: 56, gi: false });
        m.revolve("rgb", [[R * 0.262, E * 0.425], [R * 0.272, E * 0.425], [R * 0.272, E * 0.435], [R * 0.262, E * 0.435]], { seg: 56, gi: false });
      }, [H2, 0, 0]);
      const n = 9;
      for (let i = 0; i < n; i++) for (let b = 0; b < 3; b++) m.superficie("pa" + b, (u, v) => {
        const q = (b + v) / 3, rr = R * (0.32 + 0.565 * q), a = i / n * PI * 2 + (u - 0.5) * (0.66 - 0.1 * q) - 0.34 * q * q, z = (u - 0.5) * E * (0.74 - 0.3 * q);
        return [Math.cos(a) * rr, Math.sin(a) * rr, z + Math.sin(u * PI) * E * 0.05];
      }, { nu: 8, nv: 5, gi: false, dupla: true });
      if (laB) escreve(m, "tinta", laB, R * 0.085, [0, 0, E * 0.422]);
    });
  };
  m.em(w / 2 - 0.0267, 0.283, -0.08, () => {
    m.caixa("pcb", [0.244, 0.305, 16e-4], [0, 0, 8e-3], { r: 5e-4, L: 0.1 });
    const z = 89e-4;
    for (const x of [-0.114, 4e-3, 0.114]) for (const y of [-0.145, 0.012, 0.145]) m.em(x, y, z, () => {
      m.cilindro("ouro", 36e-4, 2e-4, { gi: false, seg: 24 });
      m.cilindro("parafuso", 26e-4, 12e-4, { gi: false, seg: 20 });
    }, [H2, 0, 0]);
    for (let i = 0; i < 54; i++) {
      const y = -0.148 + r() * 0.296, x = -0.116 + r() * 0.18, l = 0.018 + r() * 0.055;
      cx("trilha", [l, 35e-5, 6e-5], [x + l / 2, y, z], { r: 0, s: 0 });
    }
    for (let i = 0; i < 150; i++) {
      const v = r() < 0.5;
      cx(r() < 0.55 ? "smd" : "estanho", v ? [12e-4, 22e-4, 8e-4] : [22e-4, 12e-4, 8e-4], [-0.115 + r() * 0.23, -0.146 + r() * 0.292, z + 4e-4], { r: 1e-4, s: 1 });
    }
    for (let i = 0; i < 9; i++) cx("chip", [6e-3 + r() * 6e-3, 5e-3 + r() * 5e-3, 11e-4], [-0.1 + r() * 0.19, -0.135 + r() * 0.13, z + 6e-4], { r: 2e-4 });
    for (let i = 0; i < 22; i++) {
      const x = i < 12 ? -0.07 + i * 78e-4 : 0.1, y = i < 12 ? 0.134 : 0.02 - (i - 12) * 0.0105;
      m.em(x, y, z, () => {
        m.cilindro("prata", 31e-4, 76e-4, { gi: false, seg: 22, b: 4e-4 });
        m.em(0, 762e-5, 0, () => cx("chip", [58e-4, 1e-4, 22e-4], [0, 0, 16e-4]));
      }, [H2, 0, 0]);
    }
    m.caixa("alu", [0.034, 0.112, 0.03], [-0.09, 0.075, z + 0.017], { r: 26e-4, s: 3, L: 0.06 });
    for (let i = 0; i < 13; i++) cx("fundo_preto", [0.026, 24e-4, 8e-4], [-0.09, 0.03 + i * 76e-4, z + 0.0318], { r: 2e-4 });
    m.caixa("alu", [0.112, 0.022, 0.026], [-0.014, 0.119, z + 0.015], { r: 22e-4, s: 3, L: 0.06 });
    for (let i = 0; i < 20; i++) cx("fundo_preto", [2e-3, 0.015, 8e-4], [-0.064 + i * 53e-4, 0.119, z + 0.0278], { r: 2e-4 });
    m.caixa("alu", [0.044, 0.106, 0.036], [-0.122, 0.074, z + 0.02], { r: 3e-3, s: 3, gi: false });
    m.em(-0.122, 0.074, z + 0.0382, () => {
      escreve(m, "tinta", "GIGABYTE", 74e-4, [0, 0, 0]);
      cx("rgb", [12e-4, 0.088, 3e-4], [-0.017, 0, 0]);
    }, [0, 0, H2]);
    for (let i = 0; i < 4; i++) {
      const x = 0.05 + i * 98e-4;
      cx("pla", [66e-4, 0.142, 7e-3], [x, 0.064, z + 35e-4]);
      for (const s of [-1, 1]) cx("pla", [72e-4, 6e-3, 0.012], [x, 0.064 + s * 0.0715, z + 6e-3]);
      cx("ouro", [1e-3, 0.128, 3e-3], [x, 0.064, z + 8e-3]);
      m.caixa("alu", [68e-4, 0.1335, 0.03], [x, 0.064, z + 0.024], { r: 1e-3, s: 2, gi: false, veio: "y" });
      for (let k = 0; k < 3; k++) cx("fundo_preto", [7e-3, 0.024, 8e-4], [x, 0.024 + k * 0.04, z + 0.017]);
      m.caixa("rgb", [56e-4, 0.131, 62e-4], [x, 0.064, z + 0.0418], { r: 18e-4, s: 3, gi: false });
    }
    m.em(0.0465, 0.064, z + 0.024, () => escreve(m, "tinta", "DDR5 RGB 16GB", 52e-4, [0, 0, 0]), [0, -H2, H2]);
    cx("prata", [0.052, 0.052, 3e-3], [-0.012, 0.064, z + 2e-3]);
    m.caixa("cobre", [0.042, 0.042, 0.012], [-0.012, 0.064, z + 95e-4], { r: 12e-4, gi: false });
    for (let k = 0; k < 3; k++) for (const s of [-1, 1]) {
      const y = 0.064 - 0.012 + k * 0.012;
      m.tubo("cobre", [[-0.012, y, z + 0.013], [-0.012 + s * 0.01, y, z + 0.014], [-0.012 + s * 0.016, y + s * 3e-3, z + 0.026], [-0.012 + s * 0.016, y + s * 8e-3, z + 0.06], [-0.012 + s * 0.016, y + s * 8e-3, z + 0.136]], 3e-3, { lados: 16, n: 34 });
    }
    for (let i = 0; i < 38; i++) m.caixa("aleta", [0.052, 0.116, 4e-4], [-0.012, 0.064, z + 0.034 + i * 26e-4], { r: 0, s: 0, gi: false });
    m.sombra([0.35, 0.35, 0.36], [0.052, 0.116, 0.1], [-0.012, 0.064, z + 0.083]);
    m.caixa("alu", [0.056, 0.12, 5e-3], [-0.012, 0.064, z + 0.1345], { r: 16e-4, s: 3, L: 0.06 });
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) m.em(-0.012 + s * 0.016, 0.064 - 0.012 + k * 0.012 + s * 8e-3, z + 0.137, () => m.cilindro("cobre", 3e-3, 1e-3, { gi: false, seg: 20 }), [H2, 0, 0]);
    m.em(-0.012, 0.064, z + 0.1371, () => {
      escreve(m, "tinta", "AORUS", 8e-3, [0, 0.042, 0]);
      m.caixa("rgb", [0.04, 14e-4, 4e-4], [0, 0.03, 0], { r: 2e-4, gi: false });
    });
    m.em(0.0275, 0.064, z + 0.083, () => vent("T", 0.112, 0.022, null), [0, H2, 0]);
    eixo.push(["vT", "z"]);
    for (const [y, l, k] of [[-0.03, 0.089, "prata"], [-0.075, 0.089, "pla"], [-0.118, 0.089, "pla"]]) {
      cx(k, [l + 2e-3, 88e-4, 0.0108], [-0.04, y, z + 54e-4]);
      cx("fundo_preto", [l - 4e-3, 2e-3, 4e-4], [-0.04, y, z + 0.0109]);
      cx("pla", [6e-3, 92e-4, 0.012], [8e-3, y, z + 6e-3]);
    }
    m.caixa("alu", [0.092, 0.024, 7e-3], [-0.038, -0.0525, z + 45e-4], { r: 16e-4, s: 3, gi: false });
    m.em(-0.038, -0.0525, z + 81e-4, () => escreve(m, "tinta", "M.2 GEN5", 5e-3, [0.02, 0, 0]));
    m.caixa("alu", [0.066, 0.066, 0.01], [0.078, -0.092, z + 6e-3], { r: 22e-4, s: 3, L: 0.06 });
    m.em(0.078, -0.092, z + 0.0111, () => {
      escreve(m, "tinta", "GIGABYTE", 68e-4, [0, 4e-3, 0]);
      escreve(m, "tinta", "B650 AORUS ELITE", 3e-3, [0, -8e-3, 0]);
      for (let i = 0; i < 6; i++) cx("fundo_preto", [0.03, 9e-4, 3e-4], [-0.01 + i * 2e-3, -0.018 - i * 21e-4, 0]);
    });
    m.em(-0.088, -0.098, z, () => {
      m.cilindro("pla", 0.0112, 24e-4, { gi: false, seg: 36 });
      m.cilindro("prata", 0.01, 32e-4, { gi: false, seg: 36 });
      m.em(0, 33e-4, 0, () => escreve(m, "chip", "CR2032", 22e-4, [0, 0, 0]), [-H2, 0, 0]);
    }, [H2, 0, 0]);
    cx("pla", [62e-4, 0.052, 0.011], [0.1175, 0.046, z + 55e-4]);
    for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) {
      const y = 0.0212 + i * 45e-4;
      m.tubo(i % 3 ? "malha" : "malha_c", [[0.118 + k * 1e-3, y, z + 0.011], [0.12 + k * 2e-3, y, z + 0.024 + k * 4e-3], [0.129 + k * 2e-3, y, z + 0.026 + k * 4e-3], [0.139, y, z + 0.01 + k * 3e-3], [0.144, y, -2e-3]], 175e-5, { lados: 9, n: 26 });
    }
    for (const q of [0.024, 0.026]) for (let k = 0; k < 3; k++) cx("pla", [4e-3, 0.052, 12e-4], [0.1245 + k * 45e-4, 0.046, z + q - (k === 2 ? 2e-3 : 0)]);
    m.em(0.034, -0.03, z, () => {
      const L = 0.3;
      m.caixa("pcb", [L - 0.03, 16e-4, 0.106], [-5e-3, 2e-4, 0.068], { r: 3e-4, gi: false });
      cx("ouro", [0.082, 12e-4, 6e-3], [-0.074, 0, 0.011]);
      m.caixa("alu", [L, 3e-3, 0.122], [0, 42e-4, 0.073], { r: 12e-4, s: 2, L: 0.08 });
      for (let i = 0; i < 16; i++) cx("fundo_preto", [24e-4, 4e-4, 0.04], [0.085 + i * 36e-4, 58e-4, 0.075]);
      for (let i = 0; i < 62; i++) m.caixa("aleta", [4e-4, 0.03, 0.108], [-0.142 + i * 465e-5, -0.019, 0.072], { r: 0, s: 0, gi: false });
      for (let k = 0; k < 4; k++) m.tubo("cobre", [[-0.12, -6e-3 - k * 7e-3, 0.0175], [-0.02, -6e-3 - k * 7e-3, 0.0165], [0.118, -6e-3 - k * 7e-3, 0.0175], [0.137, -6e-3 - k * 7e-3, 0.03], [0.137, -6e-3 - k * 7e-3, 0.05]], 3e-3, { lados: 12, n: 40 });
      m.caixa("pla", [L, 0.036, 4e-3], [0, -0.0215, 0.132], { r: 16e-4, s: 3, gi: false });
      m.caixa("pla", [L, 4e-3, 0.122], [0, -0.056, 0.073].map((x, i) => i === 1 ? -0.0455 : x), { r: 14e-4, s: 2, gi: false });
      m.sombra([0.05, 0.05, 0.055], [L, 0.05, 0.12], [0, -0.02, 0.073]);
      m.em(0, -0.0215, 0.13405, () => {
        escreve(m, "logo_luz", "GEFORCE RTX", 95e-4, [0.062, 0, 0]);
        escreve(m, "tinta", "GIGABYTE", 95e-4, [-0.088, 0, 0]);
        cx("rgb", [1e-3, 0.022, 3e-4], [-0.012, 0, 0]);
      });
      for (let i = 0; i < 3; i++) {
        m.em(-0.097 + i * 0.097, -0.04, 0.073, () => vent("G" + i, 0.092, 0.013, "WINDFORCE"), [H2, 0, 0]);
        eixo.push(["vG" + i, "y", i === 1 ? -1 : 1]);
      }
      cx("pla", [0.024, 0.012, 0.01], [0.06, -4e-3, 0.129]);
      for (let i = 0; i < 8; i++) m.tubo("malha", [[0.0505 + i * 27e-4, -4e-3, 0.134], [0.0505 + i * 27e-4, 4e-3, 0.148], [0.08 + i * 26e-4, 0.02, 0.15], [0.112 + i * 1e-3, 0.018, 0.12], [0.121, 0.012 - i * 3e-3, 0.04], [0.122, 0.01 - i * 3e-3, -0.01]], 16e-4, { lados: 8, n: 40 });
      cx("prata", [1e-3, 0.112, 0.02].map((v, i) => [1e-3, 0.02, 0.118][i]), [-0.1545, -0.02, 0.066]);
    });
    m.em(-0.1385, 0.074, z + 0.02, () => {
      for (let i = 0; i < 6; i++) cx(i % 2 ? "usb" : "prata", [4e-3, 65e-4, 0.014], [-5e-3, -0.04 + i * 0.012, 0]);
    });
  }, [0, -H2, 0]);
  for (let i = 0; i < 3; i++) {
    m.em(-6e-3, 0.172 + i * 0.122 - 4e-3, d / 2 - 0.022, () => vent("F" + i, 0.12, 0.025, "120"));
    eixo.push(["vF" + i, "z"]);
  }
  m.em(-6e-3, 0.376, -d / 2 + 0.018, () => vent("R", 0.12, 0.025, "120"));
  eixo.push(["vR", "z"]);
  m.luz({ tipo: 2, g: 5, p: [-w / 2 - 0.03, 0.27, 0.06], c: corLed(rgb, 0.03), r: 0.05 });
  const pa = (k) => ({ cor: "#aeb6bd", rug: 0.3, det: "plastico", emi: corLed(rgb, 1), emiI: k, grupo: 5, dupla: 1 });
  const mats = { alu: ALU, prata: PRATA, pla: PLA, pcb: PCB, cobre: COBRE, ouro: OURO, tinta: TINTA, aleta: { cor: "#9a9ea4", met: 1, rug: 0.32, det: "escovado", detE: 0.04 }, chapa: { cor: "#17181a", rug: 0.5, met: 0.4, det: "pintura", detE: 0.03 }, parafuso: { cor: "#3b3d41", met: 1, rug: 0.35 }, borracha: { cor: "#101011", rug: 0.9 }, usb: { cor: "#2f6fd0", rug: 0.5 }, trilha: { cor: "#1f3a40", rug: 0.35, f0: 0.08 }, smd: { cor: "#6b4a33", rug: 0.55 }, estanho: { cor: "#b9bcc0", met: 1, rug: 0.4 }, chip: { cor: "#0d0e10", rug: 0.45, det: "plastico" }, malha: { cor: "#1a1b1d", rug: 0.9, det: "linho", detE: 6e-3 }, malha_c: { cor: "#d9dbde", rug: 0.85, det: "linho", detE: 6e-3 }, vidro: { cor: "#1f2427", rug: 0.03, vidro: 1, op: 0.16 }, rgb: { cor: "#fff", rug: 0.5, emi: corLed(rgb, 1), emiI: 2.2, grupo: 5 }, logo_luz: { cor: "#fff", rug: 0.5, emi: corLed("#ffffff", 1), emiI: 1.1, grupo: 5 }, pa0: pa(0.2), pa1: pa(0.34), pa2: pa(0.72) };
  return feito(m, mats, { dim: [w, h, d], kg: 14, on: 1, aoVivo(dt, it) {
    const p = it.peca;
    p._v = (p._v || 0) + ((p.on ? 13 : 0) - (p._v || 0)) * Math.min(1, dt * (p.on ? 1.5 : 0.7));
    if (p._v < 0.05) return false;
    for (const [n, e, s = 1] of eixo) {
      const q = it.nos[n];
      if (q) q.rotation[e] += p._v * Math.min(dt, 0.05) * s;
    }
    return "mini";
  } });
}
function teclado({ rgb = "#7fd4ff" } = {}) {
  const m = new Molde("tec"), U = 0.01905, X0 = -7.5 * U, Z0 = -2 * U;
  const T = (t, w = 1, s = null) => ({ t, w, s });
  const F = [[T("Esc"), ...[..."1234567890"].map((c, i) => T(c, 1, "!@#$%¨&*()"[i] === "%" ? "%" : null)), T("-"), T("="), T("←", 2)], [T("Tab", 1.5), ...[..."QWERTYUIOP"].map((c) => T(c)), T("´"), T("["), T("]", 1.5)], [T("Caps", 1.75), ...[..."ASDFGHJKLÇ"].map((c) => T(c)), T("~"), T("Enter", 2.25)], [T("Shift", 2.25), ...[..."ZXCVBNM,.;/"].map((c) => T(c)), T("Shift", 1.75)], [T("Ctrl", 1.25), T("win", 1.25), T("Alt", 1.25), T("", 6.25), T("AltGr", 1.25), T("Fn", 1.25), T("≡", 1.25), T("Ctrl", 1.25)]];
  m.em(0, 0.0135, 0, () => {
    m.caixa("alu", [15 * U + 0.014, 0.0135, 5 * U + 0.014], [0, 0, 0], { r: 34e-4, s: 5, L: 0.09, veio: "x" });
    m.caixa("rgb", [15 * U + 0.0146, 16e-4, 5 * U + 0.0146], [0, -3e-3, 0], { r: 7e-4, s: 2, gi: false });
    m.caixa("chapa", [15 * U + 2e-3, 1e-3, 5 * U + 2e-3], [0, 66e-4, 0], { r: 3e-4, gi: false });
    m.sombra([0.06, 0.06, 0.065], [15 * U, 7e-3, 5 * U], [0, 0.0115, 0]);
    F.forEach((L, j) => {
      let x = X0;
      const z = Z0 + j * U, alt = [98e-4, 88e-4, 82e-4, 86e-4, 92e-4][j], inc = [0.13, 0.07, 0, -0.06, -0.1][j];
      for (const { t, w } of L) {
        const cx = x + w * U / 2, W = w * U - 9e-4, D = U - 9e-4;
        x += w * U;
        const esp = t === "", cor = t === "Esc" || t === "Enter" ? "tecla2" : w > 1.1 && !esp ? "tecla1" : "tecla";
        m.em(cx, 74e-4, z, () => {
          const W1 = W - 56e-4, D1 = D - 52e-4, n = 6;
          const f = (u, v) => {
            const a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, -1 / n), e = v * v * (3 - 2 * v) * 0.35 + v * 0.65, ar = v > 0.86 ? (v - 0.86) / 0.14 : 0, q = 1 - 9e-4 * ar * ar / (D1 / 2);
            return [c * k * (W + (W1 - W) * e) / 2 * q, alt * Math.min(1, v / 0.93) - (v > 0.93 ? 0 : 0), -s * k * (D + (D1 - D) * e) / 2 * q];
          };
          m.superficie(cor, f, { nu: 32, nv: 7, ciclo: true, gi: false });
          const co = (px, pz) => esp ? 6e-4 * (1 - (pz / (D1 / 2)) ** 2) * 0.6 : -9e-4 * (1 - (px / (W1 / 2)) ** 2);
          const E = (px, pz) => co(px, pz) * (1 - Math.max(Math.abs(px) / (W1 / 2), Math.abs(pz) / (D1 / 2)) ** 6);
          m.superficie(cor, (u, v) => {
            const a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, -1 / n), R = 1 - v, px = c * k * W1 / 2 * 0.985 * R, pz = -s * k * D1 / 2 * 0.985 * R;
            return [px, alt + E(px, pz), pz];
          }, { nu: 32, nv: 7, ciclo: true, gi: false });
          if (t === "win") {
            for (const a of [-1, 1]) for (const b of [-1, 1]) m.caixa("letra", [17e-4, 2e-4, 17e-4], [a * 105e-5 - 0, alt - 7e-4, b * 105e-5 - 22e-4], { r: 1e-4, s: 1, gi: false });
          } else if (t === "≡") {
            for (let i = 0; i < 3; i++) m.caixa("letra", [4e-3, 2e-4, 5e-4], [0, alt - 7e-4, -34e-4 + i * 12e-4], { r: 1e-4, s: 1, gi: false });
          } else if (t) {
            const h = t.length > 1 ? 235e-5 : 36e-4;
            m.em(0, alt - 78e-5, -21e-4, () => escreve(m, "letra", t, h, [0, 0, 0], { alto: 12e-5 }), [-H2, 0, 0]);
          }
        }, [-inc * 0.5, 0, 0]);
      }
    });
  }, [0.075, 0, 0]);
  for (const x of [-0.12, 0.12]) {
    m.caixa("borracha", [0.03, 22e-4, 8e-3], [x, 11e-4, 0.045], { r: 6e-4, gi: false });
    m.caixa("pla", [0.03, 0.013, 7e-3], [x, 65e-4, -0.043], { r: 12e-4, gi: false });
  }
  m.em(0.085, 0.016, -0.054, () => {
    m.caixa("prata", [0.0112, 62e-4, 0.014], [0, 0, -5e-3], { r: 2e-3, s: 3, gi: false });
    m.tubo("cabo", [[0, 0, -0.011], [0, -1e-3, -0.024], [-0.01, -0.01, -0.036], [-0.045, -0.0125, -0.04], [-0.1, -0.0125, -0.036]], 21e-4, { lados: 14, n: 40 });
  });
  return feito(m, { alu: ALU, prata: PRATA, pla: PLA, borracha: { cor: "#101011", rug: 0.9 }, chapa: { cor: "#0e0f11", rug: 0.6, emi: corLed(rgb, 1), emiI: 0.035, grupo: 5 }, cabo: { cor: "#1a1b1d", rug: 0.85, det: "linho", detE: 6e-3 }, tecla: { cor: "#1d1e21", rug: 0.58, det: "plastico", detE: 0.012 }, tecla1: { cor: "#2b2d31", rug: 0.58, det: "plastico", detE: 0.012 }, tecla2: { cor: rgb, rug: 0.55, det: "plastico", detE: 0.012 }, letra: { cor: "#fff", rug: 0.5, emi: corLed(rgb, 1), emiI: 1.15, grupo: 5 }, rgb: { cor: "#fff", rug: 0.5, emi: corLed(rgb, 1), emiI: 1.1, grupo: 5 } }, { dim: [0.3, 0.036, 0.122], kg: 0.95 });
}
export {
  gabinete,
  teclado
};
