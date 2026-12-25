import {
  corLed
} from "./c_pecas_moderno.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  feito
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_materiais.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  furo,
  retangulo
} from "./c_nucleo_malha.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/luzes.js
var PI = Math.PI;
var H2 = PI / 2;
var branca = { cor: "#fff", rug: 0.6, emi: "#ffffff", emiI: 9, grupo: 5 };
var difusor = (I = 1.9, g = 5) => ({ cor: "#fffdf8", rug: 0.35, det: "polido", emi: "#ffffff", emiI: I, grupo: g });
var cdE = (lm) => lm / (4 * PI) / 100;
var tres = (x) => [x, x, x];
var canopla = (m, mat = "corpo", r = 0.05, h = 0.022) => m.revolve(mat, [[0, -h], [r - 4e-3, -h], [r, -h + 4e-3], [r, 0]], { seg: 48, gs: 10 });
var cabo = (m, h, r = 22e-4, mat = "preto_fosco") => m.cilindro(mat, r, h, { y: -h, gi: false, seg: 10 });
function canhao(m, { r = 0.028, h = 0.105, lm = 520, ang = 32, g = 1 } = {}) {
  const c0 = Math.cos((ang / 2 + 9) * PI / 180), c1 = Math.cos(Math.max(1, ang / 2 - 5) * PI / 180), sr = 2 * PI * (1 - Math.cos(ang / 2 * PI / 180)), cd = lm / sr / 100 * 0.8;
  m.revolve("corpo", [[r - 4e-3, -h + 0.016], [r - 25e-4, -h], [r - 5e-4, -h], [r, -h + 15e-4], [r, -3e-3], [r - 3e-3, 0], [0, 0]], { seg: 44, gs: 8 });
  m.revolve("fundo_preto", [[r - 0.01, -h + 0.03], [r - 4e-3, -h + 0.016]], { seg: 36, gi: false });
  m.revolve("led_spot", [[r - 9e-3, -h + 0.029], [0, -h + 0.029]].reverse(), { seg: 28, gi: false });
  m.luz({ tipo: 1, g, p: [0, -h - 4e-3, 0], n: [0, -1, 0], a: c0, b: c1, c: tres(cd), r: 0.018 });
}
function trilho({ w = 1.5, n = 4, cor = "#141415", mira = 0.42, g = 1, lm = 480 } = {}) {
  const m = new Molde("trilho");
  m.caixa("corpo", [w, 0.02, 0.036], [0, -0.01, 0], { r: 15e-4, L: 0.3 });
  m.caixa("fundo_preto", [w - 0.02, 4e-3, 0.01], [0, -0.0195, 0], { r: 4e-4, gi: false });
  m.caixa("corpo", [0.12, 0.024, 0.04], [-w / 2 + 0.055, -0.012, 0], { r: 2e-3, gi: false });
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + w * (i + 0.5) / n;
    m.em(x, -0.02, 0, () => {
      m.caixa("corpo", [0.075, 0.018, 0.03], [0, -9e-3, 0], { r: 2e-3, gi: false });
      m.cilindro("corpo", 55e-4, 0.032, { y: -0.048, gi: false, seg: 16 });
      m.em(0, -0.052, 0, () => canhao(m, { lm, g }), [mira * (i % 2 ? 1 : 0.72), i % 2 ? 0.25 : -0.2, (i - (n - 1) / 2) * 0.07]);
    });
  }
  return feito(m, { corpo: { cor, rug: 0.5, det: "plastico", f0: 0.045 } }, { dim: [w, 0.2, 0.1], kg: 0.6 + n * 0.35 });
}
function spotSobrepor({ cor = "#141415", n = 1 } = {}) {
  const m = new Molde("spsob");
  for (let i = 0; i < n; i++) m.em((i - (n - 1) / 2) * 0.11, 0, 0, () => canhao(m, { r: 0.038, h: 0.1, lm: 620, ang: 42 }));
  return feito(m, { corpo: { cor, rug: 0.5, det: "plastico" } }, { dim: [0.08 + 0.11 * (n - 1), 0.1, 0.08], kg: 0.5 * n });
}
function pendGlobo({ d = 0.2, h = 0.55, n = 1, cor = "#1a1a1b", lm = 700 } = {}) {
  const m = new Molde("pglobo");
  canopla(m, "corpo", n > 1 ? 0.11 : 0.05);
  const P = n === 1 ? [[0, 0, h]] : n === 2 ? [[-0.13, 0, h - 0.1], [0.13, 0, h + 0.1]] : [[-0.15, -0.05, h - 0.14], [0.02, 0.09, h + 0.12], [0.15, -0.05, h - 0.02]];
  for (const [x, z, H] of P) m.em(x, 0, z, () => {
    m.tubo("preto_fosco", [[-x * 0.75, -0.018, -z * 0.75], [-x * 0.3, -H * 0.3, -z * 0.3], [0, -H + 0.05, 0], [0, -H, 0]], 21e-4, { n: 26, lados: 8 });
    m.cilindro("corpo", 0.021, 0.05, { y: -H - 0.045, seg: 32, gi: false });
    const r = d / 2;
    m.revolve("globo", Array.from({ length: 25 }, (_, i) => {
      const a = -H2 + PI * 0.955 * i / 24;
      return [Math.cos(a) * r, -H - 0.04 - r + Math.sin(a) * r];
    }), { seg: 56, gs: 12, suave: 80 });
    m.luz({ tipo: 2, g: 5, p: [0, -H - 0.04 - r, 0], c: tres(cdE(lm / n)), r: r * 0.95 });
  });
  return feito(m, { corpo: { cor, rug: 0.42, det: "escovado", f0: 0.05 }, globo: difusor(1.5) }, { dim: [n > 1 ? 0.5 : d, h + d + 0.05 + (n > 1 ? 0.12 : 0), n > 1 ? 0.38 : d], kg: 1.2 * n });
}
function pendCilindro({ n = 1, cor = "#141415", h = 0.7, l = 0.28 } = {}) {
  const m = new Molde("pcil");
  canopla(m, "corpo", n > 1 ? 0.1 : 0.045);
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 0.12, H = h + (i % 2 ? 0.12 : 0) - (i === 2 ? 0.16 : 0);
    m.em(x, 0, 0, () => {
      cabo(m, H);
      m.em(0, -H, 0, () => canhao(m, { r: 0.027, h: l, lm: 430, ang: 44, g: 5 }));
    });
  }
  return feito(m, { corpo: { cor, rug: 0.45, det: "plastico" } }, { dim: [0.06 + 0.12 * (n - 1), h + l + (n > 1 ? 0.12 : 0), 0.06], kg: 0.7 * n });
}
function pendAnel({ d = 0.6, h = 0.75, cor = "#1a1a1b", lm = 2400 } = {}) {
  const m = new Molde("panel");
  canopla(m, "corpo", 0.075);
  const r = d / 2;
  for (let i = 0; i < 3; i++) {
    const a = i * PI * 2 / 3;
    m.tubo("aco", [[Math.cos(a) * 0.03, -0.02, Math.sin(a) * 0.03], [Math.cos(a) * (r - 0.012), -h + 0.02, Math.sin(a) * (r - 0.012)]], 7e-4, { reto: true, lados: 6 });
  }
  m.revolve("corpo", [[r - 0.024, -h], [r, -h], [r + 15e-4, -h + 2e-3], [r + 15e-4, -h + 0.02], [r, -h + 0.022], [r - 0.024, -h + 0.022], [r - 0.024, -h]], { seg: 96, gs: 20 });
  m.revolve("luzbaixo", [[r - 0.021, -h - 8e-4], [r - 3e-3, -h - 8e-4]], { seg: 96, gi: false });
  const n = 10;
  for (let i = 0; i < n; i++) {
    const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, R = r - 0.012;
    const A = [Math.cos(a) * R, -h - 4e-3, Math.sin(a) * R];
    m.luz({ tipo: 3, g: 5, p: A, u: [Math.cos(b) * R - A[0], 0, Math.sin(b) * R - A[2]], n: [0, -1, 0], a: 1, c: tres(lm / (PI * d) / PI / 100), area: PI * d / n, r: 6e-3, b: 0.016 });
  }
  return feito(m, { corpo: { cor, rug: 0.45, det: "plastico" }, luzbaixo: { ...branca, emiI: 7 } }, { dim: [d, h + 0.02, d], kg: 2.4 });
}
function pendLinear({ w = 1, h = 0.75, cor = "#141415", lm = 1900 } = {}) {
  const m = new Molde("plin");
  m.caixa("corpo", [0.3, 0.026, 0.05], [0, -0.013, 0], { r: 2e-3 });
  for (const s of [-1, 1]) m.tubo("aco", [[s * 0.12, -0.026, 0], [s * (w * 0.42), -h + 0.028, 0]], 7e-4, { reto: true, lados: 6 });
  m.caixa("corpo", [w, 0.03, 0.032], [0, -h + 0.015, 0], { r: 2e-3, L: 0.2 });
  m.caixa("luzbaixo", [w - 8e-3, 2e-3, 0.024], [0, -h - 4e-4, 0], { r: 5e-4, gi: false });
  m.luz({ tipo: 3, g: 5, p: [-w / 2, -h - 6e-3, 0], u: [w, 0, 0], n: [0, -1, 0], a: 1, c: tres(lm / w / PI / 100), area: w, r: 8e-3, b: 0.02 });
  return feito(m, { corpo: { cor, rug: 0.45, det: "plastico" }, luzbaixo: { ...branca, emiI: 6 } }, { dim: [w, h + 0.01, 0.05], kg: 1.8 });
}
function pendTecido({ d = 0.45, h = 0.45, alt = 0.24, cor = "#d9d2c5", lm = 1300 } = {}) {
  const m = new Molde("ptec");
  canopla(m, "corpo");
  cabo(m, h);
  const r = d / 2;
  m.revolve("cupula", [[r, -h - alt], [r + 15e-4, -h - alt + 4e-3], [r + 15e-4, -h - 4e-3], [r, -h]], { seg: 72, gs: 18 });
  m.revolve("dentro", [[r - 25e-4, -h], [r - 25e-4, -h - alt]], { seg: 72, gs: 18 });
  m.revolve("dif", [[0, -h - alt + 0.022], [r - 4e-3, -h - alt + 0.022]], { seg: 56, gi: false });
  m.luz({ tipo: 0, g: 5, p: [0, -h - alt + 0.016, 0], u: [r * 0.8, 0, 0], v: [0, 0, r * 0.8], n: [0, -1, 0], c: tres(lm * 0.62 / (PI * r * r * 2.56) / 100), area: r * r * 2.56, r: 4e-3 });
  m.luz({ tipo: 2, g: 5, p: [0, -h + 0.03, 0], c: tres(cdE(lm * 0.38)), r: 0.03 });
  return feito(m, { corpo: { cor: "#1b1b1c", rug: 0.45 }, cupula: { ...F.linho(cor), emi: "#ffe2bd", emiI: 0.22, grupo: 5 }, dentro: { cor: "#f3efe8", rug: 0.8, emi: "#fff0da", emiI: 0.6, grupo: 5 }, dif: difusor(1) }, { dim: [d, h + alt, d], kg: 1.5 });
}
function plafon({ d = 0.4, forma = "redondo", lm = 2200, cor = "#e9e7e2", g = 0 } = {}) {
  const m = new Molde("plaf"), r = d / 2, h = 0.045;
  const L = lm / (PI * (forma === "redondo" ? PI * r * r : d * d)) / 100;
  if (forma === "redondo") {
    m.revolve("corpo", [[r - 0.012, -h], [r - 3e-3, -h], [r, -h + 4e-3], [r, 0]], { seg: 80, gs: 18 });
    m.revolve("dif", [[0, -h + 3e-3], [r - 0.012, -h + 3e-3]], { seg: 64, gi: false });
  } else {
    const f = retangulo(d, d, 0.012);
    furo(f, 0, 0, d - 0.024, d - 0.024, 6e-3);
    m.em(0, 0, 0, () => m.extrude("corpo", f, h, { b: 2e-3 }), [H2, 0, 0]);
    m.face("dif", [-d / 2 + 0.01, -h + 3e-3, -d / 2 + 0.01], [d - 0.02, 0, 0], [0, 0, d - 0.02], { gi: false, nu: 1, nv: 1 });
  }
  m.luz({ tipo: 0, g, p: [0, -h - 4e-3, 0], u: [r * 0.88, 0, 0], v: [0, 0, r * 0.88], n: [0, -1, 0], c: tres(L), area: d * d * 0.77, r: 4e-3 });
  return feito(m, { corpo: { cor, rug: 0.5, det: "plastico" }, dif: difusor(6, g) }, { dim: [d, h, d], kg: 1.3 });
}
function arandelaDisco({ d = 0.24, cor = "#e5e2dc", lm = 520 } = {}) {
  const m = new Molde("adis"), r = d / 2;
  m.em(0, 0, 0, () => {
    m.cilindro("corpo", 0.045, 0.032, { gi: false, seg: 40 });
    m.revolve("corpo", [[r - 6e-3, 0.03], [r, 0.034], [r, 0.044], [r - 4e-3, 0.048], [0, 0.0486]], { seg: 80, gs: 16 });
    m.revolve("luz_an", [[r - 0.022, 0.0295], [r - 4e-3, 0.0295]].reverse().reverse(), { seg: 72, gi: false });
  }, [H2, 0, 0]);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = i / n * PI * 2, b = (i + 1) / n * PI * 2, R = r - 0.014, A = [Math.cos(a) * R, Math.sin(a) * R, 0.022];
    m.luz({ tipo: 3, g: 5, p: A, u: [Math.cos(b) * R - A[0], Math.sin(b) * R - A[1], 0], n: [0, 0, -1], a: 0.7, c: tres(lm / (PI * d) / PI / 100), area: PI * d / n, r: 5e-3, b: 0.012 });
  }
  return feito(m, { corpo: { cor, rug: 0.6, det: "pintura" }, luz_an: { ...branca, emiI: 6 } }, { dim: [d, d, 0.05], kg: 0.7 });
}
function arandelaBarra({ h = 0.6, cor = "#141415", lm = 620, deitada = false } = {}) {
  const m = new Molde("abar");
  m.em(0, 0, 0, () => {
    m.caixa("corpo", [0.042, 0.1, 0.022], [0, 0, 0.011], { r: 2e-3, gi: false });
    m.caixa("corpo", [0.022, h, 0.024], [0, 0, 0.042], { r: 25e-4, L: 0.2 });
    m.caixa("luz_an", [0.016, h - 0.012, 4e-3], [0, 0, 0.0548], { r: 16e-4, gi: false });
    m.luz({ tipo: 3, g: 5, p: [0, -h / 2 + 0.01, 0.062], u: [0, h - 0.02, 0], n: [0, 0, 1], a: 1, c: tres(lm / h / PI / 100), area: h, r: 6e-3, b: 0.016 });
  }, [0, 0, deitada ? H2 : 0]);
  return feito(m, { corpo: { cor, rug: 0.45, det: "plastico" }, luz_an: { ...branca, emiI: 4 } }, { dim: deitada ? [h, 0.1, 0.06] : [0.042, h, 0.06], kg: 0.8 });
}
function arandelaGlobo({ cor = "#b08d57", d = 0.15, lm = 420 } = {}) {
  const m = new Molde("aglo");
  m.em(0, 0, 0, () => m.revolve("metal", [[0.052, 0], [0.052, 0.01], [0.048, 0.014], [0, 0.0145]], { seg: 52, gs: 10 }), [H2, 0, 0]);
  m.tubo("metal", [[0, 0, 0.014], [0, 0, 0.06], [0, 0.012, 0.095], [0, 0.045, 0.105]], 55e-4, { n: 28, lados: 14 });
  m.em(0, 0.045, 0.105, () => {
    m.cilindro("metal", 0.024, 0.014, { gi: false, seg: 36 });
    m.esfera("globo", d / 2, { y: 0.01 + d / 2, seg: 48 });
    m.luz({ tipo: 2, g: 5, p: [0, 0.01 + d / 2, 0], c: tres(cdE(lm)), r: d / 2 * 0.95 });
  });
  return feito(m, { metal: { ...F.metal(cor) }, globo: difusor(1.4) }, { dim: [d, d + 0.11, 0.105 + d / 2], kg: 0.9 });
}
function fitaPerfil({ w = 1.2, cor = "#ffffff", lm = 600, vertical = false } = {}) {
  const m = new Molde("fita");
  m.em(0, 0, 0, () => {
    m.caixa("aluminio", [w, 0.017, 8e-3], [0, 0, 4e-3], { r: 8e-4, gi: false });
    m.caixa("barra", [w - 3e-3, 0.012, 3e-3], [0, 0, 87e-4], { r: 12e-4, gi: false });
    m.luz({ tipo: 3, g: 5, p: [-w / 2, 0, 0.014], u: [w, 0, 0], n: [0, 0, 1], a: 1, c: corLed(cor, lm / PI / 100 * (cor === "#ffffff" ? 1 : 0.6)), area: w, r: 5e-3, b: 0.014 });
  }, [0, 0, vertical ? H2 : 0]);
  const neutra = cor === "#ffffff";
  return feito(m, { barra: { cor: "#fff", rug: 0.6, emi: neutra ? "#ffffff" : corLed(cor, 1), emiI: neutra ? 8 : 4, grupo: 5 } }, { dim: vertical ? [0.017, w, 0.011] : [w, 0.017, 0.011], kg: 0.3 });
}
function ledTv({ w = 1.3, h = 0.68, cor = "#5f8dff" } = {}) {
  const m = new Molde("ledtv");
  const c = corLed(cor, 1.3);
  for (const [p, u, n] of [[[-w / 2, h / 2, 0.012], [w, 0, 0], [0, 0.8, -0.6]], [[-w / 2, -h / 2, 0.012], [w, 0, 0], [0, -0.8, -0.6]], [[-w / 2, -h / 2, 0.012], [0, h, 0], [-0.8, 0, -0.6]], [[w / 2, -h / 2, 0.012], [0, h, 0], [0.8, 0, -0.6]]]) {
    m.luz({ tipo: 3, g: 4, p, u, n, a: 0.8, c, area: Math.hypot(...u), r: 4e-3, b: 0.012 });
    const L = Math.hypot(...u);
    m.caixa("fita_c", u[0] ? [L, 6e-3, 3e-3] : [6e-3, L, 3e-3], [p[0] + u[0] / 2, p[1] + u[1] / 2, 0.01], { r: 8e-4, gi: false });
  }
  return feito(m, { fita_c: { cor: "#fff", rug: 0.5, emi: corLed(cor, 1), emiI: 3, grupo: 4 } }, { dim: [w, h, 0.014], kg: 0.2 });
}
function abajurCogumelo({ cor = "#d9d4ca", lm = 420 } = {}) {
  const m = new Molde("cogu");
  m.revolve("corpo", [[0, 0], [0.066, 0], [0.07, 4e-3], [0.07, 0.012], [0.03, 0.026], [0.021, 0.06], [0.021, 0.185]], { seg: 60, gs: 12 });
  m.revolve("corpo", [[0.118, 0.192], [0.122, 0.196], [0.118, 0.225], [0.098, 0.262], [0.06, 0.285], [0, 0.293]], { seg: 72, gs: 14 });
  m.revolve("dentro", [[0, 0.262], [0.06, 0.256], [0.1, 0.222], [0.1165, 0.193]], { seg: 64, gs: 10 });
  m.luz({ tipo: 2, g: 5, p: [0, 0.205, 0], c: tres(cdE(lm) * 1.4), r: 0.03 });
  m.luz({ tipo: 1, g: 5, p: [0, 0.198, 0], n: [0, -1, 0], a: 0.15, b: 0.75, c: tres(lm / 3.5 / 100), r: 0.05 });
  return feito(m, { corpo: { cor, rug: 0.32, det: "polido", f0: 0.045 }, dentro: { cor: "#fff", rug: 0.7, emi: "#fff", emiI: 1.6, grupo: 5 } }, { dim: [0.245, 0.293, 0.245], kg: 1.6 });
}
function luminariaMonitor({ w = 0.45 } = {}) {
  const m = new Molde("lmon");
  m.caixa("corpo", [w, 0.02, 0.024], [0, 0.045, 0.02], { r: 9e-3, s: 4, L: 0.2 });
  m.caixa("barra", [w - 0.02, 2e-3, 0.01], [0, 0.0352, 0.024], { r: 5e-4, gi: false });
  m.caixa("corpo", [0.05, 0.05, 0.03], [0, 0.025, -0.012], { r: 6e-3, s: 3, gi: false });
  m.luz({ tipo: 3, g: 5, p: [-w / 2 + 0.01, 0.032, 0.024], u: [w - 0.02, 0, 0], n: [0, -0.94, 0.34], a: 1, c: tres(1.6), area: w, r: 5e-3, b: 0.012 });
  return feito(m, { corpo: { cor: "#1a1b1d", rug: 0.4, det: "escovado" }, barra: { ...branca, emiI: 5 } }, { dim: [w, 0.056, 0.055], kg: 0.5 });
}
export {
  abajurCogumelo,
  arandelaBarra,
  arandelaDisco,
  arandelaGlobo,
  fitaPerfil,
  ledTv,
  luminariaMonitor,
  pendAnel,
  pendCilindro,
  pendGlobo,
  pendLinear,
  pendTecido,
  plafon,
  spotSobrepor,
  trilho
};
