import {
  PAPEL,
  circuito
} from "./c_regras_energia.js";
import {
  Matrix4
} from "./c_build_three.module.js";

// v2/js/app/corrente.js
var num = (x, c = 1) => x.toLocaleString("pt-BR", { minimumFractionDigits: c, maximumFractionDigits: c });
var DISJ = { C1: 10, C3: 16, C4: 16, C5: 20 };
var NOMES = { C1: "Luz da sala", C3: "Tomadas do painel", C4: "Outras tomadas", C5: "Ar-condicionado" };
function cargasDe(e, CAT, disj, V = 127) {
  const R = {};
  for (const k in disj) R[k] = { W: 0, In: disj[k].In, itens: [] };
  const poe = (i, w, n) => {
    const r = R["D" + i];
    if (r && w > 0) {
      r.W += w;
      r.itens.push(n);
    }
  };
  if (e.luz.g[0].on) poe(PAPEL.luz, 20 * e.luz.g[0].int, "luz do teto");
  for (const i of e.itens) {
    const c = CAT[i.o];
    if (!c || i.on === false) continue;
    const k = circuito(c, e.proj);
    if (k == null) continue;
    poe(k, (c.W || c.lm / 90) * (i.br ?? 1) * (c.classe === "geladeira" ? 0.4 : 1), c.nome);
  }
  for (const k in R) R[k].A = R[k].W / V / 0.92;
  return R;
}
function cargas(e, CAT, caixas, V = 127) {
  const W = { C1: 0, C3: 0, C4: 0, C5: 0 }, q = { C1: [], C3: [], C4: [], C5: [] };
  const T = caixas.filter((c) => c.bocas > 0 && c.circ && c.circ !== "C1" && c.circ !== "C5");
  if (e.luz.g[0].on) {
    const w = 18 * (e.teto.o === "atual" ? 1 : e.luz.g[0].int);
    W.C1 += w;
    q.C1.push("luz do teto");
  }
  for (const i of [1, 2, 3]) if (e.luz.g[i].on && e.teto.o !== "atual" && i < 3) {
    W.C1 += 20 * e.luz.g[i].int;
  }
  for (const i of e.itens) {
    const c = CAT[i.o];
    if (!c || !c.W && !c.lm || c.classe === "carregador") continue;
    const p = i.on === false ? 0 : (c.W || c.lm / 90) * (i.br ?? 1);
    if (p <= 0) continue;
    let k;
    if (c.classe === "ar" && c.apoio === "parede") k = "C5";
    else if (c.apoio === "teto") k = "C1";
    else {
      let m = 1e9;
      for (const t of T) {
        const d = Math.hypot(t.p[0] - i.x, (t.p[1] - (i.y || 0)) * 0.4, t.p[2] - i.z);
        if (d < m) {
          m = d;
          k = t.circ;
        }
      }
    }
    k = k || "C4";
    W[k] += p;
    q[k].push(c.nome);
  }
  return Object.fromEntries(Object.keys(W).map((k) => [k, { W: W[k], A: W[k] / V / 0.92, In: DISJ[k], itens: q[k] }]));
}
var bola = (r, g, b) => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d"), d = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  d.addColorStop(0, "rgba(255,255,255,1)");
  d.addColorStop(0.16, `rgba(${r},${g},${b},.95)`);
  d.addColorStop(0.42, `rgba(${r},${g},${b},.28)`);
  d.addColorStop(1, `rgba(${r},${g},${b},0)`);
  x.fillStyle = d;
  x.fillRect(0, 0, 64, 64);
  return c;
};
var Corrente = class {
  constructor(tela, cam, rx) {
    this.cam = cam;
    this.rx = rx;
    const c = this.c = document.createElement("canvas");
    c.id = "corrente";
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    tela.after(c);
    this.tela = tela;
    this.x = c.getContext("2d");
    this.S = { fase: bola(255, 120, 40), neutro: bola(80, 190, 255), retorno: bola(255, 225, 120), ruim: bola(255, 30, 30), agua: bola(70, 170, 255), esgoto: bola(214, 160, 96) };
    this.f = {};
    this.q = {};
    this.t = 0;
    this.M = new Matrix4();
    this.fios = rx.trajetos.flatMap((t) => t.fios.map((f) => {
      const L = [0];
      for (let i = 1; i < f.pts.length; i++) L.push(L[i - 1] + Math.hypot(...f.pts[i].map((v, k) => v - f.pts[i - 1][k])));
      return { circ: t.circ, tipo: /neutro/.test(f.cor) ? "neutro" : /retorno/.test(f.cor) ? "retorno" : /terra/.test(f.cor) ? "terra" : "fase", pts: f.pts, L };
    })).filter((f) => f.tipo !== "terra");
  }
  carga(q) {
    this.q = q;
  }
  // canos: a água corre só no caminho da peça que está aberta
  agua(e, CAT) {
    const on = new Set(e.itens.filter((i) => i.on === true).map((i) => CAT[i.o]?.classe));
    this.canos ||= (this.rx.canos || []).filter((c) => c.tipo !== "gas").map((c) => {
      const L = [0];
      for (let i = 1; i < c.pts.length; i++) L.push(L[i - 1] + Math.hypot(...c.pts[i].map((v, k) => v - c.pts[i - 1][k])));
      return { ...c, L };
    });
    for (const c of this.canos) c.on = c.de.some((k) => on.has(k));
  }
  solta() {
    this.c.remove();
  }
  quadro(dt) {
    const { c, x, tela, cam } = this, w = tela.clientWidth, h = tela.clientHeight, r = Math.min(2, devicePixelRatio || 1);
    if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) {
      c.width = Math.round(w * r);
      c.height = Math.round(h * r);
    }
    x.globalCompositeOperation = "source-over";
    x.clearRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = "lighter";
    this.t += dt;
    const E = this.M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).elements, esc = cam.projectionMatrix.elements[5] * c.height / 2;
    let n = 0;
    for (const f of this.fios) {
      const q = this.q[f.circ];
      const A = q ? q.A : 0;
      const k = f.circ + f.tipo;
      this.f[k] ??= 0;
      const passo = Math.max(0.075, 0.26 - 0.02 * A), vel = 0.22 + 0.11 * Math.min(A, 16);
      const C = f.L.at(-1);
      if (A < 0.01) continue;
      const fa = (this.t * vel % passo + passo) % passo, s = q.A > q.In ? this.S.ruim : this.S[f.tipo], volta = f.tipo === "neutro" || f.tipo === "retorno";
      let i = 1;
      for (let d = volta ? passo - fa : fa; d < C; d += passo) {
        while (i < f.L.length - 1 && f.L[i] < d) i++;
        for (let z = 0; z < 3; z++) {
          const e = d + (volta ? 1 : -1) * z * 0.014;
          if (e < 0 || e > C) continue;
          let j = i;
          while (j > 1 && f.L[j - 1] > e) j--;
          while (j < f.L.length - 1 && f.L[j] < e) j++;
          const a = f.pts[j - 1], b = f.pts[j], u = (e - f.L[j - 1]) / Math.max(1e-5, f.L[j] - f.L[j - 1]), X = a[0] + (b[0] - a[0]) * u, Y = a[1] + (b[1] - a[1]) * u, Z = a[2] + (b[2] - a[2]) * u, W = E[3] * X + E[7] * Y + E[11] * Z + E[15];
          if (W < 0.08) continue;
          const px = ((E[0] * X + E[4] * Y + E[8] * Z + E[12]) / W * 0.5 + 0.5) * c.width, py = (0.5 - (E[1] * X + E[5] * Y + E[9] * Z + E[13]) / W * 0.5) * c.height;
          if (px < -40 || py < -40 || px > c.width + 40 || py > c.height + 40) continue;
          const R = Math.max(2.2 * r, (0.017 - z * 4e-3) * esc / W);
          x.globalAlpha = 1 - z * 0.32;
          x.drawImage(s, px - R, py - R, R * 2, R * 2);
          n++;
        }
      }
    }
    for (const f of this.canos || []) {
      if (!f.on) continue;
      const C = f.L.at(-1), S = this.S[f.tipo === "esgoto" ? "esgoto" : "agua"];
      let i = 1;
      for (let d = this.t * 0.55 % 0.05; d < C; d += 0.05) {
        while (i < f.L.length - 1 && f.L[i] < d) i++;
        const a = f.pts[i - 1], b = f.pts[i], u = (d - f.L[i - 1]) / Math.max(1e-5, f.L[i] - f.L[i - 1]), X = a[0] + (b[0] - a[0]) * u, Y = a[1] + (b[1] - a[1]) * u, Z = a[2] + (b[2] - a[2]) * u, W = E[3] * X + E[7] * Y + E[11] * Z + E[15];
        if (W < 0.08) continue;
        const px = ((E[0] * X + E[4] * Y + E[8] * Z + E[12]) / W * 0.5 + 0.5) * c.width, py = (0.5 - (E[1] * X + E[5] * Y + E[9] * Z + E[13]) / W * 0.5) * c.height, R = Math.max(3 * r, 0.03 * esc / W);
        x.globalAlpha = 0.55 + 0.45 * Math.sin(d * 40 - this.t * 9);
        x.drawImage(S, px - R, py - R, R * 2, R * 2);
        n++;
      }
    }
    x.globalAlpha = 1;
    this.n = n;
  }
  texto() {
    const q = this.q;
    return Object.keys(q).map((k) => ({ nome: this.rx.disj?.[k]?.nome || NOMES[k], W: q[k].W, A: q[k].A, In: q[k].In, txt: q[k].W < 0.5 ? "sem corrente" : `${num(q[k].A)} A de ${q[k].In} A · ${Math.round(q[k].W)} W` }));
  }
};

export {
  DISJ,
  NOMES,
  cargasDe,
  cargas,
  Corrente
};
