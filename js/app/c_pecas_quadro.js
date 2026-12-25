import {
  S
} from "./c_sala_casca.js";
import {
  escreve,
  feito
} from "./c_pecas_marcas.js";
import {
  MAT
} from "./c_pecas_materiais.js";
import {
  Molde,
  alea
} from "./c_nucleo_malha.js";

// v2/js/pecas/quadro.js
var PI = Math.PI;
var { w: W, h: H } = S.quadro;
var U = 0.0178;
var PR = 0.082;
var YR = 0.055;
var Z0 = -0.062;
var ZN = -4e-3;
var DISJUNTORES = [{ n: 3, cor: "dpreta", ic: "casa", t: "C40/3" }, { n: 1, cor: "dpreta", ic: "chuva", t: "" }, { n: 1, cor: "dazul", ic: "lamp", t: "" }, { n: 2, cor: "dcinza", ic: null, t: "C10" }, { n: 1, cor: "dazul", ic: "plug", t: "" }, { n: 1, cor: "damar", ic: "micro", t: "" }, { n: 1, cor: "dazul", ic: "plug", t: "" }, { n: 1, cor: "dazul", ic: null, t: "C20/1" }, { n: 1, cor: "dazul", ic: "plug", t: "" }];
var X0 = -6 * U;
var PADRAO = DISJUNTORES;
var poeX = (L) => {
  let q0 = 0;
  return L.map((d) => {
    const r = { ...d, x: X0 + (q0 + d.n / 2) * U };
    q0 += d.n;
    return r;
  });
};
function quadroVivo(lista = null) {
  const DISJUNTORES2 = poeX(lista || PADRAO);
  const m = new Molde("quadro"), r = alea(5);
  m.L = 0.12;
  const wi = W - 0.04, hi = H - 0.04, pf = 0.078;
  m.face("caixa", [-wi / 2, -hi / 2, -pf], [wi, 0, 0], [0, hi, 0], { L: 0.09, gi: false });
  m.face("caixa", [-wi / 2, -hi / 2, 0], [0, 0, -pf], [0, hi, 0], { L: 0.09, gi: false });
  m.face("caixa", [wi / 2, -hi / 2, -pf], [0, 0, pf], [0, hi, 0], { L: 0.09, gi: false });
  m.face("caixa", [-wi / 2, -hi / 2, 0], [wi, 0, 0], [0, 0, -pf], { L: 0.09, gi: false });
  m.face("caixa", [-wi / 2, hi / 2, -pf], [wi, 0, 0], [0, 0, pf], { L: 0.09, gi: false });
  for (const s of [-1, 1]) {
    m.caixa("mold", [0.024, H, 6e-3], [s * (W / 2 - 0.012), 0, 3e-3], { r: 18e-4, s: 3, L: 0.12, gi: false });
    m.caixa("mold", [W - 0.048, 0.024, 6e-3], [0, s * (H / 2 - 0.012), 3e-3], { r: 18e-4, s: 3, L: 0.12, gi: false });
  }
  m.caixa("berco", [0.246, 0.246, 4e-3], [0, -0.012, Z0 - 6e-3], { r: 1e-3, gi: false });
  for (let k = 0; k < 13; k++) m.caixa("berco", [12e-4, 0.06, 6e-3], [X0 + k * U, -0.098, Z0 - 1e-3], { r: 3e-4, s: 1, gi: false });
  for (const y of [-0.056, -0.068]) {
    m.caixa("berco", [0.226, 85e-4, 0.01], [0, y, Z0 + 2e-3], { r: 1e-3, gi: false });
    for (let k = 0; k < 12; k++) m.em(X0 + (k + 0.5) * U, y, Z0 + 71e-4, () => m.cilindro("escuro", 26e-4, 4e-4, { seg: 18, b: 1e-4, gi: false }), [PI / 2, 0, 0]);
  }
  for (let k = 0; k < 12; k++) m.caixa("berco", [0.0105, 0.022, 0.01], [X0 + (k + 0.5) * U, -0.112, Z0 + 2e-3], { r: 1e-3, s: 1, gi: false });
  for (const s of [-1, 1]) for (const y of [0.03, -0.075]) {
    m.caixa("berco", [0.014, 0.034, 0.018], [s * 0.128, y, Z0 + 6e-3], { r: 15e-4, s: 2, gi: false });
  }
  m.caixa("trilho", [0.232, 0.035, 12e-4], [0, YR, Z0 + 1e-3], { r: 4e-4, gi: false });
  for (const s of [-1, 1]) m.caixa("trilho", [0.232, 12e-4, 75e-4], [0, YR + s * 0.0135, Z0 + 4e-3], { r: 4e-4, gi: false });
  m.caixa("bcorpo", [0.222, 0.016, 0.014], [0, YR - PR / 2 - 9e-3, Z0 + 0.026], { r: 14e-4, gi: false });
  m.caixa("etiq", [0.2, 0.0105, 3e-4], [0, YR - PR / 2 - 9e-3, Z0 + 0.0332], { r: 1e-4, s: 1, gi: false });
  escreve(m, "tverde", "ALUMBRA", 42e-4, [-0.077, YR - PR / 2 - 78e-4, Z0 + 0.0334], { alto: 1e-4 });
  escreve(m, "tpreta", "BARRAMENTO TIPO PINO PARA DISJUNTORES DIN", 16e-4, [-8e-3, YR - PR / 2 - 68e-4, Z0 + 0.0334], { alto: 1e-4 });
  escreve(m, "tpreta", "80A TRIPOLAR", 16e-4, [-0.04, YR - PR / 2 - 0.0108, Z0 + 0.0334], { alto: 1e-4 });
  m.caixa("tpreta", [0.022, 34e-4, 1e-4], [0.056, YR - PR / 2 - 65e-4, Z0 + 0.0334], { r: 0, s: 0, gi: false });
  escreve(m, "etiq", "8914", 22e-4, [0.056, YR - PR / 2 - 65e-4, Z0 + 0.0335], { alto: 1e-4 });
  for (let k = 0; k < 30; k++) m.caixa("tpreta", [2e-4 + 5e-4 * r(), 46e-4, 1e-4], [0.072 + k * 8e-4, YR - PR / 2 - 85e-4, Z0 + 0.0334], { r: 0, s: 0, gi: false });
  DISJUNTORES2.forEach((d, i) => {
    const w = d.n * U - 5e-4, zf = ZN;
    m.em(d.x, YR, 0, () => {
      m.caixa("disj", [w, PR, 0.044], [0, 0, Z0 + 0.026], { r: 9e-4, s: 2, gi: false });
      for (let k = 0; k < d.n; k++) {
        const x = (k - (d.n - 1) / 2) * U;
        for (const s of [-1, 1]) m.caixa("disj", [3e-3, 0.025, 0.02], [x + s * (U / 2 - 19e-4), -85e-4, zf - 8e-3], { r: 12e-4, s: 3, gi: false });
        m.caixa("escuro", [U - 68e-4, 0.021, 4e-3], [x, -85e-4, zf - 0.0155], { r: 4e-4, s: 1, gi: false });
        for (const s of [-1, 1]) {
          m.em(x, s * 0.0315, Z0 + 0.0478, () => {
            m.cilindro("escuro", 46e-4, 6e-4, { seg: 28, b: 1e-4, gi: false });
            m.cilindro("paraf", 37e-4, 11e-4, { seg: 28, b: 3e-4, gi: false });
            for (const a of [0, PI / 2]) m.caixa("escuro", [56e-4, 2e-4, 8e-4], [0, 11e-4, 0], { r: 5e-5, s: 1, gi: false });
          }, [PI / 2, 0, 0]);
        }
      }
      m.caixa("disj", [w, 0.0225, 0.022], [0, 0.0155, zf - 0.011], { r: 9e-4, s: 2, gi: false });
      m.caixa("disj", [w, 45e-4, 0.022], [0, -0.0232, zf - 0.011], { r: 9e-4, s: 2, gi: false });
      const zt = zf + 2e-4, az = () => m.caixa("adaz", [Math.min(w, 0.0165), 0.0185, 2e-4], [d.n === 3 ? 4e-3 : 0, 0.0158, zt], { r: 1e-4, s: 1, gi: false }), x0 = d.n === 3 ? 4e-3 : 0;
      if (d.ic) az();
      const b = (sx, sy, px, py, rot = 0, mt = "adbr") => m.em(x0 + px, 0.0155 + py, zt + 2e-4, () => m.caixa(mt, [sx, sy, 1e-4], [0, 0, 0], { r: 0, s: 0, gi: false }), [0, 0, rot]);
      if (d.ic === "casa") {
        b(68e-4, 52e-4, 0, -16e-4);
        b(66e-4, 11e-4, -21e-4, 26e-4, 0.72);
        b(66e-4, 11e-4, 21e-4, 26e-4, -0.72);
        b(16e-4, 3e-3, 0, -27e-4, 0, "adaz");
      }
      if (d.ic === "chuva") {
        b(92e-4, 1e-3, 2e-4, 12e-4);
        b(66e-4, 22e-4, 2e-4, 26e-4);
        b(1e-3, 34e-4, 36e-4, 5e-3, 0.5);
        for (let k = 0; k < 5; k++) for (let j = 0; j < 2; j++) b(5e-4, 18e-4, -36e-4 + k * 19e-4, -1e-3 - j * 28e-4);
      }
      if (d.ic === "lamp") {
        m.em(x0, 0.017, zt + 2e-4, () => m.em(0, 0, 0, () => m.cilindro("adbr", 33e-4, 1e-4, { seg: 30, b: 2e-5, gi: false }), [PI / 2, 0, 0]));
        b(28e-4, 26e-4, 0, -28e-4);
        for (const y of [-3e-3, -4e-3]) b(3e-3, 3e-4, 0, y, 0, "adaz");
        b(22e-4, 3e-4, 0, 12e-4, 0, "adaz");
      }
      if (d.ic === "plug") {
        b(58e-4, 42e-4, -3e-3, 22e-4, 0.25);
        b(16e-4, 5e-4, 1e-3, 37e-4, 0.25);
        b(16e-4, 5e-4, 14e-4, 16e-4, 0.25);
        b(52e-4, 3e-3, 4e-3, -22e-4, 0.4);
        b(8e-4, 3e-3, -62e-4, -1e-3, 0.7);
      }
      if (d.ic === "micro") {
        b(0.011, 7e-3, 0, 0);
        b(68e-4, 46e-4, -14e-4, 0, 0, "adaz");
        b(1e-3, 1e-3, 38e-4, 18e-4, 0, "adaz");
        b(1e-3, 1e-3, 38e-4, -2e-4, 0, "adaz");
      }
      if (lista && d.nome && d.ic) escreve(m, "adbr", d.nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 -]/g, "").toUpperCase().slice(0, 12), d.nome.length > 9 ? 11e-4 : 14e-4, [0, 8e-3, zt + 1e-4], { alto: 1e-4 });
      else if (d.ic && d.n < 3) escreve(m, "adbr", { chuva: "Chuveiro", lamp: "Iluminação", plug: "Tomada", micro: "Micro-ondas" }[d.ic].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(), 14e-4, [0, 8e-3, zt + 1e-4], { alto: 1e-4 });
      if (d.t && (lista || i !== 3)) {
        const x = d.n === 3 ? -0.0165 : 0;
        m.caixa("etiq", [0.0155, 0.0185, 2e-4], [x, 0.0158, zt], { r: 1e-4, s: 1, gi: false });
        escreve(m, "tverde", "ALUMBRA", 18e-4, [x, 0.0208, zt + 2e-4], { alto: 1e-4 });
        escreve(m, "tpreta", d.t, 27e-4, [x, 0.015, zt + 2e-4], { alto: 1e-4 });
        escreve(m, "tpreta", "240/415V 60HZ", 1e-3, [x, 0.011, zt + 2e-4], { alto: 1e-4 });
      }
      if (!lista && i === 3) {
        escreve(m, "tazul", "ELETROMAR", 23e-4, [-6e-3, 0.0226, zt], { alto: 1e-4 });
        escreve(m, "tpreta", "JW210E", 2e-3, [-95e-4, 0.0185, zt], { alto: 1e-4 });
        escreve(m, "tpreta", "C10", 24e-4, [-0.012, 0.0145, zt], { alto: 1e-4 });
        escreve(m, "tpreta", "400V", 11e-4, [-0.013, 8e-3, zt], { alto: 1e-4 });
      }
      m.no("a" + i, [0, -85e-4, zf - 0.01], () => {
        for (let k = 0; k < d.n; k++) {
          const x = (k - (d.n - 1) / 2) * U;
          m.caixa(d.cor, [U - 72e-4, 85e-4, 0.02], [x, 0, 6e-3], { r: 22e-4, s: 3, gi: false });
        }
        m.caixa(d.cor, [d.n * U - 16e-4, 5e-3, 85e-4], [0, 0, 0.0185], { r: 18e-4, s: 3, gi: false });
      });
    });
  });
  for (const s of [-1, 1]) m.em(s * (wi / 2 - 0.014), -5e-3, Z0 + 0.012, () => {
    m.caixa("latao", [88e-4, 0.15, 95e-4], [0, 0, 0], { r: 6e-4, gi: false });
    for (const y of [0.082, -0.082]) m.caixa("berco", [0.018, 0.014, 0.02], [0, y, -4e-3], { r: 14e-4, gi: false });
    for (let k = 0; k < 18; k++) m.em(0, 0.07 - k * 82e-4, 48e-4, () => {
      m.cilindro("paraf", 27e-4, 12e-4, { seg: 20, b: 3e-4, gi: false });
      m.caixa("escuro", [42e-4, 2e-4, 6e-4], [0, 12e-4, 0], { r: 0, s: 0, gi: false });
    }, [PI / 2, 0, 0]);
  });
  const fio = (c, p2, e = 165e-5, n = 54) => m.tubo(c, p2, e, { n, lados: 12 }), ilh = (x, y, z, rx = 0, rz = 0) => m.em(x, y, z, () => m.cilindro("ilhos", 24e-4, 85e-4, { seg: 18, b: 4e-4, gi: false }), [rx, 0, rz]);
  const topo = ["fver", "fbr", "fpr", "fpr", "fver", "fbr", "fbr", "fpr", "fver", "fbr", "fbr", "fbr"];
  topo.forEach((c, k) => {
    const x = X0 + (k + 0.5) * U, y = YR + PR / 2, z = Z0 + 0.026, g = k === 3 || k === 7 || k === 8 ? 24e-4 : 17e-4;
    ilh(x, y - 2e-3, z);
    const e = k < 6;
    const lx = e ? -wi / 2 + 0.018 + 6e-3 * r() : wi / 2 - 0.018 - 6e-3 * r(), al2 = y + 0.02 + 0.022 * r();
    fio(c, [[x, y + 3e-3, z], [x, y + 0.013, z + 2e-3], [x + (e ? -0.02 : 0.02), al2, z - 4e-3 - 0.012 * r()], [lx + (e ? 0.03 : -0.03), al2 + 6e-3 - 0.012 * r(), z - 0.02 * r()], [lx, y + 4e-3, Z0 + 0.01 + 0.02 * r()], [lx, 0.02, Z0 + 0.012 + 0.02 * r()], [lx + 4e-3 * (r() - 0.5), -0.05, Z0 + 0.012 + 0.02 * r()]], g);
  });
  const cs = ["fam", "faz", "fpr", "fver", "fver", "fpr", "fve", "fam", "faz", "fve", "fpr", "fver"];
  cs.forEach((c, k) => {
    const a = k / cs.length, x = wi / 2 - 0.04 - 0.012 * r(), z = Z0 + 6e-3 + 0.03 * r(), yb = -hi / 2 + 0.016 + 0.026 * r();
    fio(c, [[0.085 + 0.05 * a, hi / 2 - 3e-3, z], [x - 6e-3, hi / 2 - 0.03, z], [x, 0.06, z], [x + 3e-3, -0.04, z], [x - 0.012, -0.105 - 0.01 * r(), z], [0.06 - 0.05 * r(), yb, z + 4e-3], [-0.03 - 0.05 * r(), yb + 3e-3, z + 4e-3], [-wi / 2 + 0.045 + 0.012 * r(), -0.098, z], [-wi / 2 + 0.03 + 8e-3 * r(), -0.045 + 0.05 * r(), z], [-wi / 2 + 0.022, -0.02 - 0.04 * r(), Z0 + 0.014]], 172e-5, 80);
  });
  for (const [x, y, z] of [[wi / 2 - 0.046, 0.075, Z0 + 0.02], [0, -hi / 2 + 0.03, Z0 + 0.024]]) m.caixa("berco", [x > 0 ? 0.03 : 4e-3, x > 0 ? 4e-3 : 0.03, 0.036], [x, y, z], { r: 12e-4, gi: false });
  for (const [k, c] of [[5, "fam"], [7, "faz"], [8, "fam"], [10, "fpr"], [12, "fpr"], [13, "fve"]]) {
    const y = 0.065 - k * 82e-4, x = -wi / 2 + 0.014;
    m.em(x + 6e-3, y, Z0 + 0.014, () => m.cilindro("ilhos", 22e-4, 0.01, { seg: 16, b: 4e-4, gi: false }), [0, 0, -PI / 2]);
    fio(c, [[x + 0.014, y, Z0 + 0.014], [x + 0.026, y - 4e-3, Z0 + 0.017], [x + 0.034, y - 0.026, Z0 + 0.014], [x + 0.03, -0.11, Z0 + 0.012]], 16e-4, 30);
  }
  for (const k of [10, 12, 14]) {
    const y = 0.065 - k * 82e-4, x = wi / 2 - 0.014;
    m.em(x - 6e-3, y, Z0 + 0.014, () => m.cilindro("ilhos", 22e-4, 0.01, { seg: 16, b: 4e-4, gi: false }), [0, 0, PI / 2]);
    fio("fve", [[x - 0.014, y, Z0 + 0.014], [x - 0.04, y + 0.01, Z0 + 0.026], [x - 0.046, y - 0.02, Z0 + 0.022], [x - 0.028, y - 0.052, Z0 + 0.016], [x - 0.04, -0.125, Z0 + 0.012], [0, -hi / 2 + 0.014, Z0 + 0.014]], 18e-4, 50);
  }
  m.no("tampa", [-W / 2 + 4e-3, 0, 75e-4], () => {
    const c = W / 2 - 4e-3;
    m.caixa("tampa", [W, H, 4e-3], [c, 0, 12e-4], { r: 14e-4, s: 3, L: 0.15, gi: false });
    m.caixa("tampa", [W - 0.018, H - 0.05, 0.013], [c, 0.012, 85e-4], { r: 55e-4, s: 5, L: 0.15, gi: false });
    m.caixa("tampa", [W - 0.03, 0.012, 0.01], [c, -H / 2 + 0.02, 6e-3], { r: 4e-3, s: 3, gi: false });
    m.caixa("tampa", [4e-3, H - 0.02, 0.01], [4e-3, 0, -2e-3], { r: 1e-3, gi: false });
    m.caixa("tampa", [W - 0.02, 4e-3, 8e-3], [c, H / 2 - 4e-3, -2e-3], { r: 1e-3, gi: false });
    m.caixa("tampa", [W - 0.02, 4e-3, 8e-3], [c, -H / 2 + 4e-3, -2e-3], { r: 1e-3, gi: false });
    m.caixa("tampa", [0.012, 0.03, 0.012], [W - 0.012, 0, 0.01], { r: 3e-3, s: 3, gi: false });
  });
  m.superficie("__tampa", (a, b) => [(a - 0.5) * W, (b - 0.5) * H, 0.016], { nu: 1, nv: 1, gu: 4, gv: 4, dupla: true, off: 0.012 });
  const al = { ab: 0, d: DISJUNTORES2.map(() => 1) }, v = { ab: 0, va: 0, d: DISJUNTORES2.map(() => 1) };
  let novo = true;
  const p = feito(m, { __tampa: { cor: "#e6e3db", rug: 0.5 }, tampa: { ...MAT.branco_fosco, cor: "#e6e3db", rug: 0.42 }, mold: { cor: "#dfd8c4", rug: 0.72, det: "pintura" }, caixa: { cor: "#cfcdc4", rug: 0.6, det: "plastico" }, berco: { cor: "#dad8d0", rug: 0.5, det: "plastico", detE: 0.012 }, disj: { cor: "#e4e2db", rug: 0.4, det: "plastico", detE: 0.01 }, trilho: MAT.aco, bcorpo: { cor: "#d9d6cc", rug: 0.45, det: "plastico", detE: 0.012 }, etiq: { cor: "#efeee9", rug: 0.5 }, tpreta: { cor: "#16171a", rug: 0.6 }, tverde: { cor: "#0f6b3f", rug: 0.55 }, tazul: { cor: "#1f4fa8", rug: 0.55 }, adaz: { cor: "#1d46b4", rug: 0.35 }, adbr: { cor: "#f2f3f4", rug: 0.45 }, escuro: { cor: "#121110", rug: 0.75 }, paraf: { cor: "#b7b3a8", rug: 0.34, met: 1, det: "escovado", detE: 4e-3 }, latao: { cor: "#8f897c", rug: 0.42, met: 1, det: "escovado", detE: 0.01 }, ilhos: { cor: "#e2ad16", rug: 0.42, det: "plastico", detE: 4e-3 }, fver: { cor: "#b3161c", rug: 0.36 }, fpr: { cor: "#15161a", rug: 0.36 }, fbr: { cor: "#e2ddd0", rug: 0.4 }, faz: { cor: "#5f95c4", rug: 0.36 }, fam: { cor: "#d9b21d", rug: 0.38 }, fve: { cor: "#157a47", rug: 0.38 }, dpreta: { cor: "#141518", rug: 0.34, det: "plastico", detE: 6e-3 }, dazul: { cor: "#14296b", rug: 0.34, det: "plastico", detE: 6e-3 }, dcinza: { cor: "#6f7274", rug: 0.38, det: "plastico", detE: 6e-3 }, damar: { cor: "#e3ab10", rug: 0.34, det: "plastico", detE: 6e-3 } }, { dim: [W, H, 0.03] });
  const pose = (it) => {
    const vis = v.ab > 4e-3;
    for (const q of it.malhas) if (q.parte.no !== "tampa" && q.parte.mat !== "mold") q.visible = vis;
    it.nos.tampa.rotation.y = -v.ab * 2.05;
    v.d.forEach((x, i) => {
      it.nos["a" + i].rotation.x = 0.52 - 1.04 * x;
    });
  };
  p.poe = (e) => {
    al.ab = e.quadro ? 1 : 0;
    al.d = DISJUNTORES2.map((_, i) => e.disj?.[i] === 0 ? 0 : 1);
  };
  p.qual = (q) => v.ab < 0.3 || Math.abs(q.y - YR) > 0.047 || Math.abs(q.x) > 6 * U + 4e-3 || q.z > 0.02 ? -1 : DISJUNTORES2.findIndex((d) => Math.abs(q.x - d.x) <= d.n * U / 2 + 6e-4);
  p.lugar = (i) => [DISJUNTORES2[i].x, YR, 0];
  p.aoVivo = (dt, it) => {
    let m2 = novo;
    novo = false;
    if (Math.abs(al.ab - v.ab) > 1e-3 || Math.abs(v.va) > 0.01) {
      const n = Math.ceil(dt / 0.012), h = dt / n;
      for (let k = 0; k < n; k++) {
        v.va += ((al.ab - v.ab) * 34 - v.va * 9.5) * h;
        v.ab += v.va * h;
        if (v.ab < 0) {
          v.ab = 0;
          v.va *= -0.2;
        }
      }
      m2 = true;
    } else v.ab = al.ab;
    v.d.forEach((x, i) => {
      if (x !== al.d[i]) {
        const s = Math.sign(al.d[i] - x) * dt / 0.07;
        v.d[i] = Math.abs(al.d[i] - x) <= Math.abs(s) ? al.d[i] : x + s;
        m2 = true;
      }
    });
    if (m2) pose(it);
    return m2;
  };
  return p;
}

export {
  quadroVivo
};
