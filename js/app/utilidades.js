import {
  escreve,
  feito,
  rotula
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  M_AGUA,
  comAguas,
  comGiro,
  jato
} from "./c_pecas_vida.js";
import "./c_nucleo_shader.js";
import {
  Molde,
  alea,
  ruido
} from "./c_nucleo_malha.js";
import {
  CatmullRomCurve3,
  Vector3
} from "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/pecas/utilidades.js
var { PI, sin, cos, min, max, abs, sqrt, pow } = Math;
var E = PI / 2;
var pl = (cor, rug = 0.34, o = {}) => ({ cor, rug, det: "polido", f0: 0.045, ...o });
var mt = (cor, rug = 0.26, o = {}) => ({ cor, rug, met: 1, det: "escovado", detA: 0.35, ...o });
var B = { branco: pl("#e9e8e4"), preto: pl("#141517", 0.3), grafite: pl("#33363a", 0.42), borracha: { cor: "#17181a", rug: 0.86, det: "plastico" }, inox: mt("#c3c6c9", 0.24), alu: mt("#d5d7d9", 0.32), acr: { cor: "#dfe6ea", rug: 0.05, vidro: 1, op: 0.2, dupla: 1 }, fume: { cor: "#4a4f55", rug: 0.06, vidro: 1, op: 0.45, dupla: 1 }, letra: { cor: "#d9dbde", rug: 0.4 }, letrap: { cor: "#3a3d41", rug: 0.5 }, visor: { cor: "#07080a", rug: 0.06, f0: 0.05 }, tela: { cor: "#ffffff", rug: 0.5, emi: [0.55, 0.85, 1], emiI: 2.6, grupo: 5 }, verde: { cor: "#7dff9a", rug: 0.5, emi: [0.25, 1, 0.45], emiI: 2.2, grupo: 5 } };
var fecha = (m, o = {}, x = {}) => feito(m, { ...B, ...o }, x);
var casco = (m, mat, L, { n = 2.6, nu = 56, nv = 0, gu = 12, gv = 8, gi = true } = {}) => {
  const K = L.length - 1, c = new CatmullRomCurve3(L.map((p) => new Vector3(p[0], p[1], p[2])), false, "centripetal"), z = new CatmullRomCurve3(L.map((p, i) => new Vector3(i, p[3] || 0, 0)), false, "centripetal");
  m.superficie(mat, (u, v) => {
    const p = c.getPoint(v), q = z.getPoint(v).y, a = u * 2 * PI, C = cos(a), S = sin(a), k = pow(pow(abs(C), n) + pow(abs(S), n), -1 / n);
    return [C * k * max(1e-5, p.x), p.z, q - S * k * max(1e-5, p.y)];
  }, { nu, nv: nv || K * 8, gu, gv, ciclo: true, gi });
};
function aspirador({ cor = "#23406b", marca = "Electrolux" } = {}) {
  const m = new Molde("aspira");
  m.L = 0.09;
  const H = 1.145;
  casco(m, "preto", [[0.115, 0.085, 0, -5e-3], [0.118, 0.088, 3e-3, -5e-3], [0.118, 0.088, 0.014, -5e-3], [0.11, 0.08, 0.02, -5e-3], [1e-4, 1e-4, 0.021, -5e-3]], { n: 4 });
  m.tubo("preto", [[0, 0.018, -0.075], [0, 0.11, -0.08], [0, 0.22, -0.074]], 0.011, { n: 14, lados: 16 });
  m.caixa("verde", [0.01, 8e-4, 4e-3], [0.07, 0.0205, 0.055], { r: 3e-4, gi: false });
  m.em(0, 0.022, 0.035, () => {
    casco(m, "corpo", [[0.128, 0.05, 4e-3], [0.1325, 0.056, 0.01], [0.1325, 0.057, 0.03], [0.122, 0.05, 0.046], [0.07, 0.03, 0.058], [0.03, 0.022, 0.066]], { n: 5 });
    m.caixa("borracha", [0.255, 6e-3, 0.104], [0, 5e-3, 0], { r: 3e-3, s: 3, gi: false });
    m.caixa("fume", [0.205, 0.016, 4e-3], [0, 0.026, 0.0565], { r: 4e-3, s: 3, gi: false });
    m.caixa("tela", [0.16, 22e-4, 12e-4], [0, 0.04, 0.0525], { r: 4e-4, gi: false });
    m.em(-0.1, 0.02, 0, () => {
      m.cilindro("vermelha", 0.012, 0.2, { seg: 22, gi: false });
      for (let i = 0; i < 34; i++) m.em(0, 4e-3 + i * 58e-4, 0, () => m.caixa("borracha", [0.028, 22e-4, 22e-4], [0, 0, 0], { r: 0, s: 0, gi: false }), [0, i * 0.42, 0]);
    }, [0, 0, -E]);
    for (const s of [-1, 1]) m.em(s * 0.112, 0.012, -0.045, () => m.cilindro("borracha", 0.012, 0.012, { seg: 28, gi: false }), [0, 0, E]);
    m.em(0, 0.06, -4e-3, () => {
      m.em(-0.024, 0, 0, () => m.cilindro("grafite", 0.017, 0.048, { seg: 32, gi: false }), [0, 0, -E]);
      m.tubo("grafite", [[0, 0, 0], [0, 0.05, -0.018], [0, 0.09, -0.03]], 0.0165, { n: 12, lados: 22 });
    });
  });
  const z = (y) => 1e-3 - 0.054 * (y - 0.17) / (H - 0.17);
  m.tubo("hasta", [[0, 0.165, z(0.165)], [0, 0.7, z(0.7)]], 0.014, { n: 2, lados: 30, reto: true, gi: true });
  for (const y of [0.168, 0.69]) m.tubo("preto", [[0, y, z(y)], [0, y + 0.028, z(y + 0.028)]], 0.0178, { n: 2, lados: 28, reto: true });
  m.caixa("vermelha", [0.012, 0.018, 6e-3], [0, 0.704, z(0.704) + 0.019], { r: 2e-3, s: 3, gi: false });
  m.em(0, 0.715, z(0.715), () => {
    casco(m, "corpo", [[0.018, 0.019, 0], [0.029, 0.031, 0.022, 6e-3], [0.044, 0.048, 0.05, 0.018], [0.046, 0.05, 0.066, 0.02]], { n: 2.3 });
    casco(m, "acr", [[0.0455, 0.0495, 0.066, 0.02], [0.0465, 0.0505, 0.08, 0.02], [0.0465, 0.0505, 0.19, 0.014], [0.045, 0.049, 0.2, 0.013]], { n: 2.3, gi: false });
    m.em(0, 0.07, 0.018, () => {
      m.revolve("grafite", [[0, 0], [0.018, 2e-3], [0.026, 0.05], [0.032, 0.118], [0, 0.12]], { seg: 44, gi: false });
      for (let i = 0; i < 8; i++) m.em(0, 0.03 + i * 0.011, 0, () => m.revolve("preto", [[0.0225 + i * 11e-4, 0], [0.0252 + i * 11e-4, 14e-4], [0.0228 + i * 11e-4, 3e-3]], { seg: 40, gi: false }));
    });
    m.superficie("poeira", (u, v) => {
      const a = u * 2 * PI, r = v * 0.04;
      return [cos(a) * r, 0.0705 + 0.012 * (0.5 + 0.5 * ruido(u * 7, v * 5, 3)) * (1 - v * v * 0.6), 0.02 - sin(a) * r * 1.05];
    }, { nu: 36, nv: 10, gi: false, ciclo: true });
    m.em(0, 0.0665, 0.02, () => m.revolve("vermelha", [[0.0465, 0], [0.0482, 14e-4], [0.0465, 3e-3]], { seg: 60, gi: false }), void 0, [1, 1, 1.05]);
    casco(m, "corpo", [[0.0465, 0.0505, 0.2, 0.013], [0.0485, 0.052, 0.206, 0.012], [0.048, 0.0515, 0.262, 8e-3], [0.04, 0.042, 0.29, 4e-3], [0.022, 0.026, 0.305, 0]], { n: 2.4 });
    for (let i = 0; i < 7; i++) for (const s of [-1, 1]) m.caixa("preto", [14e-4, 3e-3, 0.04], [s * 0.0482, 0.218 + i * 62e-4, 0.012], { r: 5e-4, gi: false });
    m.tubo("corpo", [[0, 0.3, 6e-3], [0, 0.338, -0.036], [0, 0.392, -0.046], [0, 0.424, -0.018], [0, 0.424, 0.022], [0, 0.392, 0.044], [0, 0.338, 0.036]], 0.0138, { fechado: true, n: 90, lados: 24 });
    m.tubo("preto", [[0, 0.336, -0.0352], [0, 0.364, -0.0452], [0, 0.392, -0.046], [0, 0.41, -0.0365]], 0.0152, { n: 30, lados: 24 });
    m.caixa("vermelha", [0.012, 0.024, 8e-3], [0, 0.362, -0.0285], { r: 35e-4, s: 4, gi: false });
    casco(m, "visor", [[0.0125, 0.022, 0.4345, 2e-3], [0.012, 0.0215, 0.4385, 2e-3], [1e-4, 1e-4, 0.439, 2e-3]], { gi: false });
    m.caixa("tela", [22e-4, 4e-4, 0.016], [0, 0.4392, 2e-3], { r: 1e-4, gi: false });
    m.em(0, 0, 95e-4, () => rotula(m, "letra", marca, 0.01, [0.0502, 0.0536, 2.4], 0.236));
    for (let i = 0; i < 3; i++) m.caixa(i < 2 ? "tela" : "grafite", [65e-4, 18e-4, 8e-4], [-9e-3 + i * 9e-3, 0.268, 0.058], { r: 4e-4, gi: false });
  });
  return fecha(m, { corpo: pl(cor, 0.22), hasta: pl("#7d8388", 0.3), vermelha: pl("#c22a1f", 0.34), poeira: { cor: "#8b8379", rug: 1, det: "laco", detE: 0.01, detA: 1 } }, { dim: [0.265, H, 0.2], kg: 3.6 });
}
function roboTorre({ cor = "#e8e7e3" } = {}) {
  const m = new Molde("robot");
  m.L = 0.09;
  m.em(0, 0, -0.05, () => {
    casco(m, "corpo", [[0.146, 0.088, 0, -0.115], [0.15, 0.092, 6e-3, -0.115], [0.15, 0.092, 0.2, -0.115], [0.148, 0.09, 0.34, -0.115], [0.14, 0.082, 0.352, -0.115], [1e-4, 1e-4, 0.354, -0.115]], { n: 4.5, nu: 72 });
    m.caixa("preto", [0.226, 0.086, 0.012], [0, 0.058, -0.0255], { r: 5e-3, s: 3, gi: false });
    m.superficie("grafite", (u, v) => [(u - 0.5) * 0.25, 0.01 - 6e-3 * v, -0.02 + v * 0.2], { nu: 12, nv: 6, gi: false, inv: true });
    for (let i = 0; i < 9; i++) m.caixa("borracha", [0.22, 16e-4, 3e-3], [0, 0.0102 - 52e-4 * i / 9, 0 + i * 0.014], { r: 5e-4, gi: false });
    m.caixa("visor", [0.1, 0.024, 16e-4], [0, 0.3, -0.0218], { r: 8e-3, s: 4, gi: false });
    m.caixa("tela", [0.036, 24e-4, 8e-4], [0, 0.3, -0.0208], { r: 8e-4, gi: false });
    casco(m, "emenda", [[0.1492, 0.0912, 0.262, -0.115], [0.1506, 0.0926, 0.2632, -0.115], [0.1492, 0.0912, 0.2644, -0.115]], { n: 4.5, nu: 72, gi: false });
    m.em(0, 4e-3, 0.158, () => {
      const r = 0.17;
      m.revolve("corpo", [[0, 0.01], [r - 0.014, 0.01], [r - 2e-3, 0.018], [r, 0.03], [r, 0.066], [r - 4e-3, 0.076], [r - 0.012, 0.08], [0, 0.081]], { seg: 96, gs: 18 });
      m.revolve("grafite", [[r + 2e-4, 0.032], [r + 22e-4, 0.034], [r + 22e-4, 0.06], [r + 2e-4, 0.062]], { seg: 96, gi: false, arco: PI * 2 });
      m.em(0, 0.08, -0.03, () => {
        m.revolve("grafite", [[0.04, 0], [0.04, 0.013], [0.036, 0.016], [0, 0.016]], { seg: 60, gi: false });
        m.revolve("inox", [[0.0402, 0.0125], [0.0412, 0.0135], [0.04, 0.0145]], { seg: 60, gi: false });
      });
      m.em(0, 0.081, 0.07, () => {
        m.revolve("visor", [[0, 6e-4], [0.013, 6e-4], [0.0136, 0]], { seg: 40, gi: false });
        m.revolve("tela", [[0.011, 7e-4], [0.0118, 1e-3], [0.0124, 7e-4]], { seg: 40, gi: false });
      });
      m.caixa("visor", [0.05, 0.018, 4e-3], [0, 0.047, r + 1e-3], { r: 4e-3, gi: false });
      for (const s of [-1, 1]) m.em(s * 0.112, 7e-3, 0.125, () => {
        for (let i = 0; i < 3; i++) m.em(0, 0, 0, () => m.superficie("borracha", (u, v) => [(u - 0.5) * (0.012 - 6e-3 * v), 1e-3 + 8e-4 * v, v * 0.062], { nu: 3, nv: 6, gi: false, dupla: true }), [0, i * 2.094 + 0.5 * s, 0]);
      });
    });
  });
  return fecha(m, { corpo: pl(cor, 0.36), emenda: pl("#9a9a97", 0.6) }, { dim: [0.344, 0.354, 0.545], kg: 7.2 });
}
function purifAr({ cor = "#eceae5" } = {}) {
  const m = new Molde("purar");
  m.L = 0.09;
  const r = 0.115, H = 0.44;
  m.revolve("corpo", [[0, 0], [r - 8e-3, 0], [r - 2e-3, 4e-3], [r, 0.012], [r, 0.055], [r - 15e-4, 0.057]], { seg: 88, gs: 16 });
  m.revolve("fundo", [[r - 6e-3, 0.056], [r - 6e-3, 0.3]], { seg: 80, gs: 16, L: 0.08 });
  for (let i = 0; i < 120; i++) {
    const a = i / 120 * 2 * PI;
    m.em(cos(a) * (r - 22e-4), 0.178, -sin(a) * (r - 22e-4), () => m.caixa("corpo", [44e-4, 0.244, 3e-3], [0, 0, 0], { r: 11e-4, s: 2, gi: false }), [0, a, 0]);
  }
  for (const y of [0.118, 0.178, 0.238]) m.revolve("corpo", [[r - 4e-3, y - 16e-4], [r - 4e-4, y - 1e-3], [r - 4e-4, y + 1e-3], [r - 4e-3, y + 16e-4]], { seg: 88, gi: false });
  m.revolve("corpo", [[r - 15e-4, 0.299], [r, 0.301], [r, 0.398], [r - 3e-3, 0.41], [r - 0.012, 0.42], [r - 0.02, 0.422]], { seg: 88, gs: 16 });
  m.revolve("anel", [[r - 0.0205, 0.4218], [r - 0.0225, 0.4232], [r - 0.025, 0.4218]], { seg: 88, gi: false });
  m.revolve("fundo", [[r - 0.025, 0.4215], [r - 0.034, 0.404], [0, 0.398]], { seg: 72, gi: false });
  for (let i = 0; i < 9; i++) m.revolve("grafite", [[0.012 + i * 85e-4, 0.409], [0.0134 + i * 85e-4, 0.4105], [0.0148 + i * 85e-4, 0.409], [0.0134 + i * 85e-4, 0.4075], [0.012 + i * 85e-4, 0.409]], { seg: 64, gi: false });
  for (let i = 0; i < 6; i++) m.em(0, 0.4075, 0, () => m.caixa("grafite", [0.17, 22e-4, 24e-4], [0, 0, 0], { r: 6e-4, gi: false }), [0, i * PI / 6, 0]);
  m.em(0, 0.409, 0, () => {
    m.cilindro("visor", 0.019, 6e-3, { seg: 52, gi: false });
    m.revolve("tela", [[0.015, 62e-4], [0.0156, 66e-4], [0.0162, 62e-4]], { seg: 52, gi: false });
  });
  m.luz({ tipo: 2, g: 5, p: [0, 0.45, 0], c: [0.01, 0.016, 0.02], r: 0.03 });
  m.em(0, 0.35, r + 2e-4, () => m.caixa("visor", [0.034, 0.014, 1e-3], [0, 0, 0], { r: 5e-3, s: 4, gi: false }));
  for (let i = 0; i < 3; i++) m.caixa("verde", [4e-3, 4e-3, 6e-4], [-8e-3 + i * 8e-3, 0.35, r + 1e-3], { r: 18e-4, s: 3, gi: false });
  return fecha(m, { corpo: pl(cor, 0.4), fundo: { cor: "#24262a", rug: 0.85, det: "plastico" }, anel: { cor: "#ffffff", rug: 0.5, emi: [0.35, 0.85, 1], emiI: 4, grupo: 5 } }, { dim: [0.23, 0.423, 0.23], kg: 3.4 });
}
function torreVento({ cor = "#1a1b1e" } = {}) {
  const m = new Molde("vtorre");
  m.L = 0.1;
  const H = 0.95;
  m.revolve("corpo", [[0, 0], [0.142, 0], [0.148, 4e-3], [0.148, 0.012], [0.135, 0.022], [0.06, 0.03], [0.05, 0.04], [0.046, 0.052], [0, 0.052]], { seg: 84, gs: 16 });
  m.no("gira", [0, 0.052, 0], () => {
    const F = (a, e = 0) => {
      const c = cos(a), s = sin(a), k2 = pow(pow(abs(c), 3) + pow(abs(s), 3), -1 / 3);
      return [c * k2 * (0.058 + e), -s * k2 * (0.062 + e)];
    };
    const ab = 0.86;
    m.superficie("corpo", (u, v) => {
      const a = -E + ab + (2 * PI - 2 * ab) * u + 0, [x, z] = F(a);
      return [x, v * (H - 0.052 - 0.03), z];
    }, { nu: 60, nv: 16, gu: 12, gv: 8, dupla: true });
    for (const [y0, y1] of [[0, 0.05], [H - 0.052 - 0.115, H - 0.052 - 0.03]]) m.superficie("corpo", (u, v) => {
      const a = -E - ab + 2 * ab * u, [x, z] = F(a);
      return [x, y0 + (y1 - y0) * v, z];
    }, { nu: 24, nv: 3, gu: 4, gv: 2 });
    casco(m, "visor", [[0.058, 0.062, H - 0.082], [0.056, 0.06, H - 0.076], [0.05, 0.054, H - 0.0725], [1e-4, 1e-4, H - 0.072]], { n: 3, gi: true });
    m.caixa("fundo", [0.085, 0.7, 4e-3], [0, 0.4, 6e-3], { r: 1e-3, gi: false });
    for (let i = 0; i < 63; i++) {
      const y = 0.056 + i * 0.0119;
      m.superficie("corpo", (u, v) => {
        const a = -E - ab + 2 * ab * u, [x, z] = F(a, -12e-4 + 12e-4 * v);
        return [x, y + v * 24e-4 + 3e-3 * (1 - v), z - (1 - v) * 0.012];
      }, { nu: 18, nv: 2, gi: false, dupla: true });
    }
    for (const x of [-0.02, 0, 0.02]) m.caixa("corpo", [18e-4, 0.7, 3e-3], [x, 0.405, 0.0585 - 0.55 * abs(x) * abs(x) * 10], { r: 6e-4, gi: false });
    m.no("rotor", [0, 0.4, 0.018], () => {
      for (let i = 0; i < 20; i++) m.em(0, 0, 0, () => m.caixa("grafite", [1e-3, 0.68, 0.012], [0.024, 0, 0], { r: 0, s: 0, gi: false }), [0, i * PI / 10, 0]);
    });
    m.caixa("visor", [0.052, 0.05, 1e-3], [0, H - 0.052 - 0.072, 0.0625], { r: 4e-3, gi: false });
    m.em(0, H - 0.052 - 0.066, 0.0634, () => escreve(m, "tela", "24°", 0.015, [0, 0, 0], { alto: 3e-4 }));
    m.caixa("tela", [0.018, 16e-4, 5e-4], [0, H - 0.052 - 0.088, 0.0633], { r: 4e-4, gi: false });
  });
  const p = fecha(m, { corpo: pl(cor, 0.28, { dupla: 1 }), fundo: { cor: "#0b0c0d", rug: 0.9 } }, { dim: [0.296, H, 0.296], kg: 4.2, vento: { R: 0.1, alt: 0.55, incl: 0 } });
  comGiro(p, [{ no: "rotor", v: 7 }]);
  const a0 = p.aoVivo;
  let f = 0, k = 0;
  p.aoVivo = (dt, it) => {
    const o = a0(dt, it);
    k += ((p.on ? 1 : 0) - k) * min(1, dt * 1.5);
    if (k < 4e-3) return o;
    f += dt * k * 0.55;
    const n = it.nos.gira;
    if (n) n.rotation.y = sin(f) * 0.62;
    return o || true;
  };
  return p;
}
function lua({ d = 0.15 } = {}) {
  const m = new Molde("lua");
  m.L = 0.07;
  const R = d / 2, yb = 0.028, y0 = yb + 0.022 + R, cr = alea(77), C = Array.from({ length: 46 }, () => {
    const z = cr() * 2 - 1, a = cr() * 2 * PI, q = sqrt(1 - z * z);
    return [cos(a) * q, z, sin(a) * q, 0.05 + 0.24 * pow(cr(), 2.6)];
  });
  const rel = (x, y, z) => {
    let h = 0.01 * ruido(x * 3.1 + 9, y * 3.1, z * 3.1) + 6e-3 * ruido(x * 9, y * 9 + 4, z * 9) + 3e-3 * ruido(x * 24, y * 24, z * 24 + 7);
    for (const c of C) {
      const t = sqrt((x - c[0]) ** 2 + (y - c[1]) ** 2 + (z - c[2]) ** 2) / c[3];
      if (t < 1.35) h += c[3] * (t < 1 ? -0.085 * (1 - t * t) + 0.03 * pow(t, 8) : 0.03 * pow(max(0, 1 - (t - 1) / 0.35), 2));
    }
    return h;
  };
  m.caixa("mad", [0.135, yb, 0.135], [0, yb / 2, 0], { r: 0.01, s: 6, veio: "x" });
  m.revolve("inox", [[0.04, yb], [0.0415, yb + 8e-4], [0.043, yb]], { seg: 64, gi: false });
  m.no("lua", [0, y0, 0], () => {
    m.superficie("lua", (u, v) => {
      const a = u * 2 * PI, b = (v - 0.5) * PI, x = cos(a) * cos(b), y = sin(b), z = -sin(a) * cos(b), r = R * (1 + rel(x, y, z) * 0.45);
      return [x * r, y * r, z * r];
    }, { nu: 220, nv: 130, gu: 12, gv: 8, ciclo: true, esc: [1, 1] });
  });
  m.luz({ tipo: 2, g: 5, p: [0, y0, 0], c: [0.3, 0.215, 0.125], r: R });
  const p = comGiro(fecha(m, { mad: { tex: "nogueira", esc: [1.2, 0.6], rug: 1, det: "madeira" }, lua: { cor: "#efe6d4", rug: 0.8, tex: "lua", esc: [1, 1], nor: 0.8, emi: [1, 0.8, 0.54], emiI: 1.25, grupo: 5 } }, { dim: [0.15, yb + 0.022 + d, 0.15], kg: 0.9 }), [{ no: "lua", v: 0.045 }], { sobe: 0.8, cai: 0.5 });
  return p;
}
function porDoSol() {
  const m = new Molde("psol");
  m.revolve("metal", [[0, 0], [0.048, 0], [0.05, 2e-3], [0.05, 0.01], [0.047, 0.012], [0, 0.012]], { seg: 72, gs: 12 });
  m.tubo("metal", [[0, 0.012, -0.02], [0, 0.1, -0.02], [0, 0.205, -0.02]], 48e-4, { n: 4, lados: 18, reto: true });
  m.em(0, 0.214, 0, () => {
    m.em(0, 0, -0.04, () => {
      m.revolve("metal", [[0, 0], [0.022, 0], [0.026, 4e-3], [0.026, 0.052], [0.03, 0.056], [0.03, 0.074], [0.0285, 0.0755], [0.0265, 0.074]], { seg: 64, gi: false });
      m.revolve("lente", [[0.0265, 0.068], [0.018, 0.0735], [9e-3, 0.076], [0, 0.0768]], { seg: 52, gi: false });
      m.revolve("halo", [[0.0265, 0.068], [0.0284, 0.07], [0.027, 0.072]], { seg: 52, gi: false });
      for (let i = 0; i < 6; i++) m.revolve("preto", [[0.0258, 0.012 + i * 5e-3], [0.0268, 0.013 + i * 5e-3], [0.0258, 0.014 + i * 5e-3]], { seg: 52, gi: false });
    }, [E, 0, 0]);
    m.luz({ tipo: 1, g: 5, p: [0, 0, 0.04], n: [0, 0.22, 1], a: 0.915, b: 0.955, c: [4.6, 1.35, 0.42], r: 0.022 });
  }, [-0.22, 0, 0]);
  m.em(0, 0.205, -0.02, () => m.esfera("metal", 9e-3, { seg: 24, gi: false }));
  return fecha(m, { metal: mt("#26272a", 0.42, { met: 0.6 }), lente: { cor: "#ff9a4a", rug: 0.05, emi: [1, 0.3, 0.07], emiI: 2.6, grupo: 5 }, halo: { cor: "#ff5a7a", rug: 0.2, emi: [1, 0.18, 0.3], emiI: 4, grupo: 5 } }, { dim: [0.1, 0.245, 0.1], kg: 0.45 });
}
function fonte({ cor = "#4a4c4d" } = {}) {
  const m = new Molde("fonte");
  m.L = 0.07;
  const taca = (x, y, z, r, h) => m.em(x, y, z, () => {
    m.revolve("pedra", [[0, 0], [r * 0.55, 0], [r * 0.8, h * 0.18], [r * 0.98, h * 0.7], [r, h * 0.92], [r - 3e-3, h], [r - 7e-3, h * 0.97], [r * 0.8, h * 0.42], [r * 0.4, h * 0.24], [0, h * 0.22]], { seg: 72, gs: 14 });
    m.superficie("espelho_a", (u, v) => {
      const a = u * 2 * PI, q = v * (r - 8e-3);
      return [cos(a) * q, h * 0.86 + 7e-4 * sin(q * 420), -sin(a) * q];
    }, { nu: 52, nv: 22, gi: false, ciclo: true });
  });
  m.revolve("pedra", [[0, 0], [0.128, 0], [0.136, 6e-3], [0.138, 0.034], [0.134, 0.038], [0.128, 0.035], [0.122, 0.018], [0, 0.016]], { seg: 96, gs: 18 });
  m.superficie("espelho_a", (u, v) => {
    const a = u * 2 * PI, q = v * 0.1262;
    return [cos(a) * q, 0.031 + 5e-4 * sin(q * 300), -sin(a) * q];
  }, { nu: 72, nv: 30, gi: false, ciclo: true });
  m.revolve("pedra", [[0.036, 0.014], [0.033, 0.022], [0.03, 0.05], [0.027, 0.12], [0.024, 0.17], [0.026, 0.196], [0.032, 0.207]], { seg: 56, gs: 12 });
  taca(-0.012, 0.205, 0, 0.056, 0.036);
  taca(0.04, 0.13, 0.022, 0.05, 0.034);
  taca(-0.045, 0.072, 0.03, 0.048, 0.032);
  const e = alea(5);
  for (let i = 0; i < 54; i++) {
    const a = e() * 2 * PI, q = 0.05 + 0.072 * sqrt(e()), r = 7e-3 + 7e-3 * e();
    m.em(cos(a) * q, 0.017 + r * 0.5, sin(a) * q, () => m.esfera(i % 3 ? "seixo" : "seixo2", r, { seg: 16, gi: false }), [e(), e() * 3, 0], [1, 0.55 + 0.2 * e(), 0.8]);
  }
  jato(m, "a", { p: [0.034, 0.24, 0.012], y1: 0.16, r: 3e-3, vx: 0.012, vz: 6e-3, bate: 8e-3, q: 8 });
  jato(m, "b", { p: [-2e-3, 0.163, 0.034], y1: 0.1, r: 3e-3, vx: -0.022, vz: 4e-3, bate: 8e-3, q: 8 });
  jato(m, "c", { p: [-0.062, 0.103, 0.066], y1: 0.032, r: 32e-4, vx: -0.01, vz: 0.014, bate: 0.014, q: 12 });
  m.luz({ tipo: 2, g: 5, p: [0, 0.07, 0.09], c: [0.02, 0.014, 8e-3], r: 0.03 });
  return comAguas(fecha(m, { ...M_AGUA, pedra: { cor, rug: 0.72, det: "cimento", detA: 1 }, seixo: { cor: "#d6d2c8", rug: 0.35, det: "cimento", detA: 0.4 }, seixo2: { cor: "#6b6a67", rug: 0.32, det: "cimento", detA: 0.4 }, espelho_a: { cor: "#cfe0e2", rug: 0.02, vidro: 1, op: 0.16, dupla: 1 } }, { dim: [0.276, 0.242, 0.276], kg: 2.8 }), ["a", "b", "c"], 7);
}
function recarga() {
  const m = new Molde("recar");
  m.L = 0.06;
  m.caixa("alu", [0.15, 0.01, 0.085], [0, 5e-3, 0], { r: 45e-4, s: 5 });
  m.caixa("borracha", [0.142, 2e-3, 0.077], [0, 1e-3, 0], { r: 8e-4, gi: false });
  m.tubo("alu", [[-0.04, 8e-3, -0.026], [-0.04, 0.06, -0.03], [-0.04, 0.092, -0.022]], 55e-4, { n: 20, lados: 20 });
  m.em(-0.04, 0.1, -0.014, () => {
    m.em(0, 0, 0, () => m.cilindro("branco", 0.028, 6e-3, { seg: 60, b: 12e-4, gi: false }), [E, 0, 0]);
    m.em(0, 6e-3, 0.0106, () => {
      m.caixa("titanio", [0.0716, 0.1476, 78e-4], [0, 0, 0], { r: 36e-4, s: 6 });
      m.caixa("visor", [0.069, 0.145, 4e-4], [0, 0, 4e-3], { r: 2e-4, s: 1, gi: false });
      m.superficie("papel", (u, v) => [(u - 0.5) * 0.0668, (v - 0.5) * 0.1428, 425e-5], { nu: 2, nv: 2, gi: false });
      m.caixa("preto", [0.018, 52e-4, 2e-4], [0, 0.064, 44e-4], { r: 1e-4, gi: false });
      m.em(0, 0.04, 44e-4, () => escreve(m, "letra", "10:24", 0.0125, [0, 0, 0], { alto: 1e-4 }));
      m.caixa("letra", [0.03, 8e-4, 1e-4], [0, -0.066, 44e-4], { r: 0, s: 0, gi: false });
    });
  }, [-0.2, 0, 0]);
  m.em(0.04, 0.01, -4e-3, () => {
    m.tubo("alu", [[0, 0, -0.016], [0, 0.056, -0.018], [0, 0.07, -8e-3]], 5e-3, { n: 14, lados: 18 });
    m.em(0, 0.074, 2e-3, () => {
      m.caixa("titanio", [0.034, 0.04, 98e-4], [0, 0, 0], { r: 42e-4, s: 6, gi: false });
      m.caixa("visor", [0.0305, 0.0365, 6e-4], [0, 0, 5e-3], { r: 3e-4, gi: false });
      m.em(0, 3e-3, 54e-4, () => escreve(m, "letra", "10:24", 62e-4, [0, 0, 0], { alto: 1e-4 }));
      m.em(0.0178, 6e-3, 0, () => m.cilindro("alu", 28e-4, 16e-4, { seg: 20, gi: false }), [0, 0, -E]);
      for (const s of [-1, 1]) m.superficie("pulseira", (u, v) => {
        const a = v * 2.5;
        return [(u - 0.5) * (0.0235 - 3e-3 * v), s * (0.0195 + 0.02 * sin(a * 0.62)), -1e-3 - 0.0185 * (1 - cos(a * 0.9))];
      }, { nu: 6, nv: 26, gi: false, dupla: true });
    }, [-0.25, 0, 0]);
  });
  m.em(0.04, 0.01, 0.026, () => {
    m.caixa("branco", [0.05, 0.0205, 0.0212], [0, 0.0106, 0], { r: 98e-4, s: 8, gi: false });
    m.caixa("grafite", [0.0452, 4e-4, 4e-4], [0, 0.014, 0.0105], { r: 1e-4, gi: false });
    m.caixa("verde", [16e-4, 16e-4, 4e-4], [0, 85e-4, 0.0108], { r: 7e-4, gi: false });
  });
  return fecha(m, { titanio: mt("#8d8b86", 0.36), pulseira: { cor: "#22384a", rug: 0.8, det: "plastico" }, papel: { cor: "#10151c", rug: 0.2, emi: [0.1, 0.16, 0.3], emiI: 0.12, grupo: 5 } }, { dim: [0.15, 0.185, 0.085], kg: 0.6 });
}
function relogio({ d = 0.36, cor = "#70503a" } = {}) {
  const m = new Molde("relog");
  m.L = 0.08;
  const R = d / 2;
  m.em(0, 0, 0, () => {
    m.revolve("face", [[0, 0.016], [R - 0.014, 0.016]].reverse(), { seg: 96, gs: 14 });
    m.revolve("aro", [[R - 2e-3, 0], [R, 2e-3], [R, 0.026], [R - 2e-3, 0.029], [R - 0.01, 0.029], [R - 0.012, 0.027], [R - 0.013, 0.0165]], { seg: 120, gs: 22 });
    m.revolve("aro", [[R - 2e-3, 0], [0, 0]], { seg: 60, gi: false });
  }, [E, 0, 0]);
  for (let i = 0; i < 60; i++) {
    const a = i / 60 * 2 * PI, g = i % 5 === 0, l = g ? 0.022 : 7e-3;
    m.em(sin(a) * (R - 0.022 - l / 2), cos(a) * (R - 0.022 - l / 2), 0.0166, () => m.caixa(g ? "ouro" : "letrap", [g ? 34e-4 : 11e-4, l, 1e-3], [0, 0, 0], { r: 3e-4, gi: false }), [0, 0, -a]);
  }
  m.no("hora", [0, 0, 0.0185], () => {
    m.caixa("ponteiro", [66e-4, R * 0.52, 12e-4], [0, R * 0.2, 0], { r: 5e-4, s: 2, gi: false });
  });
  m.no("min", [0, 0, 0.0208], () => {
    m.caixa("ponteiro", [46e-4, R * 0.8, 12e-4], [0, R * 0.32, 0], { r: 5e-4, s: 2, gi: false });
  });
  m.no("seg", [0, 0, 0.023], () => {
    m.caixa("verm", [12e-4, R * 0.95, 8e-4], [0, R * 0.34, 0], { r: 2e-4, s: 1, gi: false });
  });
  m.em(0, 0, 0.017, () => m.cilindro("ouro", 52e-4, 85e-4, { seg: 32, gi: false }), [E, 0, 0]);
  const p = fecha(m, { aro: { tex: "nogueira", cor, esc: [1.2, 0.6], rug: 1, det: "madeira" }, face: { cor: "#ece8df", rug: 0.72, det: "plastico", detA: 0.4 }, ouro: mt("#b8935a", 0.28), ponteiro: pl("#1b1c1e", 0.35), verm: pl("#b5452c", 0.4) }, { dim: [d, d, 0.03], kg: 1.1 });
  let ant = -1;
  p.aoVivo = (dt, it) => {
    const h = /* @__PURE__ */ new Date(), s = h.getSeconds();
    if (s === ant) return false;
    ant = s;
    const N = it.nos, q = h.getMinutes() + s / 60;
    if (N.hora) N.hora.rotation.z = -(h.getHours() % 12 + q / 60) / 12 * 2 * PI;
    if (N.min) N.min.rotation.z = -q / 60 * 2 * PI;
    if (N.seg) N.seg.rotation.z = -s / 60 * 2 * PI;
    return "mini";
  };
  return p;
}
function toalheiroTermico({ mtl = "#c3c6c9", toa = "#d8d3c8" } = {}) {
  const m = new Molde("ttoa");
  m.L = 0.08;
  const w = 0.45, h = 0.5, z = 0.072, X = w / 2 - 0.012;
  for (const s of [-1, 1]) {
    m.tubo("mtl", [[s * X, -h / 2 + 0.012, z], [s * X, h / 2 - 0.012, z]], 0.0115, { n: 2, lados: 26, reto: true, gi: true });
    for (const y of [-0.17, 0.17]) {
      m.em(s * X, y, 0, () => {
        m.cilindro("mtl", 0.017, 6e-3, { seg: 40, gi: false });
        m.cilindro("mtl", 85e-4, z - 4e-3, { seg: 26, gi: false });
      }, [E, 0, 0]);
    }
    for (const q of [-1, 1]) m.em(s * X, q * (h / 2 - 0.012), z, () => m.esfera("mtl", 0.0115, { seg: 26, gi: false }), void 0, [1, 0.45, 1]);
  }
  const Y = [-0.205, -0.13, -0.055, 0.055, 0.13, 0.205];
  for (const y of Y) m.tubo("mtl", [[-X, y, z], [X, y, z]], 88e-4, { n: 2, lados: 22, reto: true, gi: true });
  const yb = 0.055, e = 0.0125, L1 = 0.25, L2 = 0.165, x0 = -0.035, W = 0.265;
  m.superficie("toa", (u, v) => {
    const T = L1 + L2 + PI * e, s = v * T, x = x0 + (u - 0.5) * W * (1 + 0.018 * sin(v * 5));
    let y, q;
    if (s < L1) {
      y = yb - L1 + s;
      q = z + e;
    } else if (s < L1 + PI * e) {
      const a = (s - L1) / e;
      y = yb + sin(a) * e;
      q = z + cos(a) * e;
    } else {
      y = yb - (s - L1 - PI * e);
      q = z - e;
    }
    const c = s < L1 ? 1 - s / L1 : 0, on = 32e-4 * sin(u * 17 + c * 2.4) * c + 22e-4 * sin(u * 7.3 + 1) * c;
    return [x, y, q + on * 1.4 + 1e-3 * ruido(u * 30, v * 40, 2)];
  }, { nu: 76, nv: 96, gu: 10, gv: 12, dupla: true, esc: [W, 0.45] });
  m.superficie("toa", (u, v) => {
    const x = x0 + (u - 0.5) * (W - 4e-3), y = yb - 0.246 + v * 0.244;
    const c = 1 - v, on = 32e-4 * sin(u * 17 + c * 2.4) * c + 22e-4 * sin(u * 7.3 + 1) * c;
    return [x, y, z + e + on * 1.4 + 66e-4 * sqrt(max(0, 1 - pow(abs(2 * u - 1), 14))) * sqrt(max(0, 1 - pow(abs(2 * v - 1), 18)))];
  }, { nu: 76, nv: 60, gi: false, esc: [W, 0.244] });
  for (const dy of [0.03, 0.038, 0.046]) m.superficie("faixa", (u, v) => {
    const x = x0 + (u - 0.5) * (W - 0.01), c = 1 - dy / 0.244;
    return [x, yb - 0.246 + dy + v * 36e-4, z + e + 7e-3 + (32e-4 * sin(u * 17 + c * 2.4) * c + 22e-4 * sin(u * 7.3 + 1) * c) * 1.4];
  }, { nu: 50, nv: 1, gi: false });
  m.em(X, -h / 2 + 0.055, z + 0.0125, () => {
    m.caixa("branco", [0.024, 0.046, 0.013], [0, 0, 0], { r: 4e-3, s: 4, gi: false });
    m.caixa("verde", [6e-3, 22e-4, 6e-4], [0, 0.013, 67e-4], { r: 3e-4, gi: false });
    m.caixa("grafite", [0.011, 0.016, 14e-4], [0, -6e-3, 7e-3], { r: 2e-3, gi: false });
  });
  return fecha(m, { mtl: mt(mtl, 0.18, { detA: 0.12 }), toa: { cor: toa, rug: 1, det: "linho", detA: 1, pelo: 0.6 }, faixa: { cor: toa, rug: 0.7, det: "linho", detA: 0.6 } }, { dim: [w, h, 0.09], kg: 2.1 });
}
function sabonete({ cor = "#eceae5" } = {}) {
  const m = new Molde("sabau");
  m.L = 0.05;
  casco(m, "corpo", [[0.034, 0.034, 0], [0.0375, 0.0375, 3e-3], [0.038, 0.038, 0.02], [0.0365, 0.0365, 0.06]], { n: 2.4 });
  casco(m, "acr", [[0.0365, 0.0365, 0.06], [0.036, 0.036, 0.11]], { n: 2.4, gi: false });
  casco(m, "liq", [[0.0335, 0.0335, 0.063], [0.034, 0.034, 0.066], [0.0336, 0.0336, 0.096], [1e-4, 1e-4, 0.0962]], { n: 2.4, gi: false });
  casco(m, "corpo", [[0.036, 0.036, 0.11], [0.0372, 0.0376, 0.113], [0.0372, 0.04, 0.15, 2e-3], [0.0355, 0.04, 0.172, 6e-3], [0.026, 0.032, 0.184, 0.01], [1e-4, 1e-4, 0.187, 0.01]], { n: 2.4 });
  m.superficie("corpo", (u, v) => {
    const a = u * 2 * PI, k = 1 - 0.12 * v;
    return [cos(a) * 0.0185 * k, 0.16 + sin(a) * 0.011 * k - 0.01 * v * v, 0.036 + v * 0.052];
  }, { nu: 36, nv: 14, gi: false, ciclo: true });
  m.superficie("corpo", (u, v) => {
    const a = u * 2 * PI;
    return [cos(a) * 0.0163 * v, 0.15 + sin(a) * 97e-4 * v, 0.088];
  }, { nu: 36, nv: 4, gi: false, ciclo: true });
  m.em(0, 0.1395, 0.08, () => m.cilindro("preto", 52e-4, 6e-3, { seg: 24, gi: false }));
  m.caixa("visor", [0.01, 8e-4, 6e-3], [0, 0.1447, 0.066], { r: 3e-4, gi: false });
  m.caixa("tela", [0.01, 14e-4, 6e-4], [0, 0.14, 0.0412], { r: 3e-4, gi: false });
  return fecha(m, { corpo: pl(cor, 0.3), liq: { cor: "#7fc2cf", rug: 0.08, vidro: 1, op: 0.62, dupla: 1 } }, { dim: [0.076, 0.187, 0.127], kg: 0.45 });
}
function pastaAuto({ cor = "#eceae5" } = {}) {
  const m = new Molde("pauto");
  m.L = 0.06;
  m.caixa("corpo", [0.205, 0.15, 0.03], [0, 0, 0.016], { r: 0.012, s: 6 });
  m.caixa("corpo", [0.205, 0.034, 0.066], [0, 0.072, 0.034], { r: 0.012, s: 6 });
  m.caixa("fume", [0.11, 0.075, 0.03], [-0.036, 0.012, 0.046], { r: 7e-3, s: 5, gi: false });
  m.caixa("uv", [0.09, 25e-4, 3e-3], [-0.036, 0.047, 0.04], { r: 8e-4, gi: false });
  ["#1546a0", "#c23a55", "#2f8f6a"].forEach((c, i) => m.em(-0.068 + i * 0.032, -0.07, 0.044, () => {
    m.tubo("esc" + i, [[0, 0, 0], [0, 0.045, 12e-4], [0, 0.08, 0], [0, 0.105, 14e-4]], 36e-4, { n: 26, lados: 14 });
    m.caixa("esc" + i, [98e-4, 0.024, 42e-4], [0, 0.113, 14e-4], { r: 2e-3, s: 4, gi: false });
    m.caixa("cerda", [86e-4, 0.021, 88e-4], [0, 0.113, 82e-4], { r: 8e-4, gi: false });
  }));
  m.caixa("grafite", [0.11, 5e-3, 0.02], [-0.036, -0.031, 0.044], { r: 15e-4, gi: false });
  m.caixa("corpo", [0.056, 0.11, 0.044], [0.066, -2e-3, 0.036], { r: 0.01, s: 5 });
  m.caixa("preto", [0.026, 0.03, 0.012], [0.066, -0.036, 0.0545], { r: 4e-3, s: 3, gi: false });
  m.em(0.066, 0.04, 0.0562, () => {
    m.caixa("visor", [0.03, 0.012, 8e-4], [0, 0, 0], { r: 3e-4, gi: false });
    m.caixa("tela", [0.012, 14e-4, 4e-4], [0, 0, 6e-4], { r: 2e-4, gi: false });
  });
  m.caixa("tubo", [0.04, 4e-3, 0.016], [0.066, -0.058, 0.034], { r: 1e-3, gi: false });
  m.caixa("tubo", [0.0385, 0.055, 0.02], [0.066, -0.08, 0.034], { r: 9e-3, s: 5, gi: false });
  m.em(0.066, -0.078, 0.0444, () => escreve(m, "letra", "Colgate", 72e-4, [0, 0, 0], { alto: 3e-4 }));
  return fecha(m, { corpo: pl(cor, 0.34), uv: { cor: "#b9a0ff", rug: 0.5, emi: [0.42, 0.22, 1], emiI: 4, grupo: 4 }, esc0: pl("#1546a0"), esc1: pl("#c23a55"), esc2: pl("#2f8f6a"), cerda: { cor: "#e9f1f7", rug: 0.7, det: "linho", detE: 4e-3, detA: 1 }, tubo: pl("#c8161d", 0.3) }, { dim: [0.205, 0.2, 0.068], kg: 0.7 });
}
function balanca({ cor = "#101215" } = {}) {
  const m = new Molde("balanca");
  m.caixa("vidrop", [0.28, 6e-3, 0.28], [0, 0.02, 0], { r: 28e-4, s: 4 });
  for (const x of [-0.1, 0.1]) for (const z of [-0.1, 0.1]) m.em(x, 0, z, () => {
    m.cilindro("borracha", 0.018, 6e-3, { seg: 32, gi: false });
    m.cilindro("inox", 0.022, 0.011, { y: 6e-3, seg: 36, gi: false });
  });
  for (const [x, z] of [[-0.075, 0.03], [0.075, 0.03]]) m.caixa("inox", [0.085, 6e-4, 0.13], [x, 0.0234, z], { r: 2e-4, s: 1, gi: false });
  m.em(0, 0.0232, -0.095, () => {
    m.caixa("visor", [0.085, 6e-4, 0.036], [0, 0, 0], { r: 2e-4, gi: false });
    m.em(0, 5e-4, 0, () => escreve(m, "tela", "72.4", 0.02, [0, 0, 0], { alto: 2e-4 }), [-E, 0, 0]);
  });
  return fecha(m, { vidrop: { cor, rug: 0.05, f0: 0.05 } }, { dim: [0.28, 0.024, 0.28], kg: 1.6 });
}
function vaporizador({ cor = "#e6e4df" } = {}) {
  const m = new Molde("vapor");
  m.L = 0.1;
  casco(m, "corpo", [[0.15, 0.13, 0.01], [0.16, 0.14, 0.018], [0.158, 0.138, 0.075], [0.12, 0.105, 0.11], [0.06, 0.06, 0.122]], { n: 3 });
  m.caixa("fume", [0.17, 0.075, 0.1], [0, 0.105, -0.045], { r: 0.02, s: 5, gi: false });
  for (const s of [-1, 1]) m.em(s * 0.13, 0.02, -0.09, () => m.cilindro("borracha", 0.02, 0.016, { seg: 30, gi: false }), [0, 0, E]);
  m.em(0.055, 0.092, 0.092, () => {
    m.cilindro("grafite", 0.02, 0.012, { seg: 40, gi: false });
    m.caixa("letra", [2e-3, 6e-4, 0.012], [0, 0.0124, -6e-3], { r: 0, s: 0, gi: false });
  }, [0.55, 0, 0]);
  m.tubo("alu", [[0, 0.115, -0.05], [0, 0.85, -0.05]], 0.011, { n: 2, lados: 22, reto: true, gi: true });
  m.tubo("alu", [[0, 0.8, -0.05], [0, 1.46, -0.05]], 85e-4, { n: 2, lados: 20, reto: true, gi: true });
  m.tubo("preto", [[0, 0.82, -0.05], [0, 0.87, -0.05]], 0.015, { n: 2, lados: 20, reto: true });
  m.caixa("preto", [0.04, 0.034, 0.04], [0, 1.468, -0.045], { r: 8e-3, s: 4, gi: false });
  m.tubo("preto", [[-0.19, 1.4, -0.045], [-0.1, 1.452, -0.045], [0, 1.478, -0.045], [0.1, 1.452, -0.045], [0.19, 1.4, -0.045]], 75e-4, { n: 40, lados: 14 });
  for (const s of [-1, 1]) m.caixa("preto", [0.022, 0.04, 0.014], [s * 0.185, 1.385, -0.04], { r: 4e-3, s: 3, gi: false });
  m.tubo("mang", [[0.07, 0.1, 0.03], [0.13, 0.24, 0.06], [0.115, 0.55, 0.04], [0.06, 0.9, 0.03], [0.075, 1.18, 0.02], [0.05, 1.3, 0], [0.03, 1.345, -0.012]], 0.0118, { n: 150, lados: 16 });
  m.em(0.03, 1.365, -0.01, () => {
    m.tubo("corpo", [[0, -0.03, 0], [0, 0.03, 4e-3], [0, 0.07, 0.012]], 0.0165, { n: 12, lados: 22 });
    m.caixa("corpo", [0.11, 0.046, 0.036], [0, 0.092, 0.022], { r: 0.012, s: 5, gi: false });
    m.caixa("inox", [0.098, 0.034, 2e-3], [0, 0.092, 0.0405], { r: 8e-4, gi: false });
    for (let i = 0; i < 9; i++) for (const y of [0.084, 0.1]) m.em(-0.04 + i * 0.01, y, 0.0416, () => m.cilindro("preto", 16e-4, 4e-4, { seg: 12, gi: false }), [E, 0, 0]);
  });
  return fecha(m, { corpo: pl(cor, 0.34), mang: { cor: "#8f9398", rug: 0.75, det: "plastico", detE: 0.012, detA: 1 } }, { dim: [0.4, 1.5, 0.28], kg: 4.4 });
}
export {
  aspirador,
  balanca,
  fonte,
  lua,
  pastaAuto,
  porDoSol,
  purifAr,
  recarga,
  relogio,
  roboTorre,
  sabonete,
  toalheiroTermico,
  torreVento,
  vaporizador
};
