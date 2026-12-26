import {
  sv
} from "./c_app_prancheta.js";
import {
  ESP,
  levanta
} from "./c_casa_levanta.js";
import "./c_banco_projetista.js";
import "./c_pecas_quadro.js";
import "./c_comodo_hoje.js";
import "./c_js_catalogo.js";
import "./c_banco_receitas.js";
import "./c_comodo_casca.js";
import "./c_js_superficies.js";
import "./c_sala_casca.js";
import {
  el
} from "./c_app_ui.js";
import "./c_regras_parede.js";
import "./c_ambientes_indice.js";
import "./c_casa_imovel.js";
import "./c_app_estado.js";
import "./c_regras_encaixe.js";
import "./c_app_descreve.js";
import "./c_pecas_moderno.js";
import "./c_pecas_fotos.js";
import "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_vida.js";
import {
  CORES_CIRC,
  QUADRO
} from "./c_casa_planta.js";
import "./c_regras_energia.js";
import "./c_luz_motor.js";
import "./c_nucleo_shader.js";
import "./c_luz_wasm.js";
import "./c_luz_vizinhas.js";
import "./c_nucleo_malha.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/app/folha.js
var m2 = (x) => x.toFixed(2).replace(".", ",");
var M = 100;
var ALTO = /^(aereo|spot|plafon|pendente|lampada|arandela|quadro|cortina|ventteto|caixateto|fio|obra)$/;
var S = {
  cama: (w, d, R, L) => [R(0, 0, w, d, 2), ...(w > 110 ? [-1, 1] : [0]).map((s) => R(s * w * 0.24, -d / 2 + 26, w > 110 ? w * 0.4 : w * 0.72, 30, 6)), L(`M${-w / 2} ${-d / 2 + 52}H${w / 2}M${-w / 2} ${-d / 2 + 66}H${w / 2}`)],
  sofa: (w, d, R, L) => [R(0, 0, w, d, 7), L(`M${-w / 2 + 14} ${d / 2}V${-d / 2 + 20}H${w / 2 - 14}V${d / 2}`), ...w > 120 ? [L(`M0 ${-d / 2 + 20}V${d / 2}`)] : []],
  cadeira: (w, d, R, L) => [R(0, 2, w * 0.84, d * 0.8, 6), L(`M${-w * 0.42} ${-d * 0.42}H${w * 0.42}`, 1.8)],
  puff: (w, d, R, L, C) => [C(0, 0, Math.min(w, d) / 2)],
  banqueta: (w, d, R, L, C) => [C(0, 0, Math.min(w, d) / 2)],
  geladeira: (w, d, R, L) => [R(0, 0, w, d), L(`M${-w / 2} ${d / 2 - 7}H${w / 2}M${-w / 2} ${-d / 2}L${w / 2} ${d / 2 - 7}M${w / 2} ${-d / 2}L${-w / 2} ${d / 2 - 7}`, 0.5)],
  fogao: (w, d, R, L, C) => [R(0, 0, w, d), ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].flatMap(([a, b]) => [C(a * w * 0.23, b * d * 0.21, Math.min(w, d) * 0.15), C(a * w * 0.23, b * d * 0.21, Math.min(w, d) * 0.06)])],
  bancada: (w, d, R, L, C) => [R(0, 0, w, d), R(w * 0.12, 1, Math.min(44, w * 0.4), d * 0.62, 5), C(w * 0.12, 1, 2.2)],
  lavatorio: (w, d, R, L, C) => [R(0, 0, w, d, 8), L(`M${-w * 0.36} 1a${w * 0.36} ${d * 0.32} 0 1 0 ${w * 0.72} 0a${w * 0.36} ${d * 0.32} 0 1 0 ${-w * 0.72} 0`), C(0, -d * 0.36, 2)],
  bacia: (w, d, R, L) => [R(0, -d / 2 + 9, w, 18, 4), L(`M${-w * 0.42} ${-d / 2 + 18}C${-w * 0.56} ${d * 0.12} ${-w * 0.34} ${d / 2} 0 ${d / 2}S${w * 0.56} ${d * 0.12} ${w * 0.42} ${-d / 2 + 18}Z`), L(`M${-w * 0.28} ${-d / 2 + 25}C${-w * 0.38} ${d * 0.1} ${-w * 0.24} ${d / 2 - 7} 0 ${d / 2 - 7}S${w * 0.38} ${d * 0.1} ${w * 0.28} ${-d / 2 + 25}Z`, 0.6)],
  box: (w, d, R, L, C) => [L(`M${-w / 2} ${d / 2}H${w / 2}V${-d / 2}`, 2), L(`M${-w / 2} ${-d / 2}L${w / 2} ${d / 2}M${w / 2} ${-d / 2}L${-w / 2} ${d / 2}`, 0.4), C(0, 0, 3.4)],
  guardaroupa: (w, d, R, L) => [R(0, 0, w, d), L(`M${-w / 2 + 4} 0H${w / 2 - 4}`, 0.6), L(Array.from({ length: Math.floor(w / 9) }, (_, i) => `M${-w / 2 + 8 + i * 9} ${-d * 0.34}l3 ${d * 0.68}`).join(""), 0.6)],
  tapete: (w, d, R) => [R(0, 0, w, d, 2, "tap")],
  planta: (w, d, R, L, C) => {
    const r = Math.min(w, d) / 2;
    return [C(0, 0, r * 0.42), L(Array.from({ length: 9 }, (_, i) => {
      const a = i * 0.698;
      return `M0 0Q${Math.cos(a + 0.35) * r * 0.7} ${Math.sin(a + 0.35) * r * 0.7} ${Math.cos(a) * r} ${Math.sin(a) * r}`;
    }).join(""), 0.7)];
  },
  tv: (w, d, R) => [R(0, 0, w, Math.max(d, 4), 1, "chei")],
  mesa: (w, d, R) => [R(0, 0, w, d, 2), R(0, 0, w - 7, d - 7, 1, "fino")],
  botijao: (w, d, R, L, C) => [C(0, 0, w / 2), C(0, 0, w / 5)],
  lixeira: (w, d, R, L, C) => [C(0, 0, Math.min(w, d) / 2)],
  ventilador: (w, d, R, L, C) => {
    const r = Math.min(w, Math.max(d, w * 0.6)) / 2;
    return [C(0, 0, r), L(`M${-r} 0H${r}M0 ${-r}V${r}`, 0.6)];
  },
  tanque: (w, d, R) => [R(0, 0, w, d, 4), R(0, 2, w - 10, d - 14, 5)]
};
var CORES = ["#f3c78e", "#a9c9a4", "#9fc3dc", "#d9b0c4", "#c3b7e0", "#e6d58a", "#9fd0c8", "#e0a994", "#b9c0ca"];
var tipoDo = (P, c) => P.im?.comodos.find((q) => P.im.id + "." + q.id === c.id)?.tipo || c.id;
var zonasDo = (P, c) => (P.im?.comodos.find((q) => P.im.id + "." + q.id === c.id)?.zonas || []).map((z) => z.tipo).filter(Boolean);
function contas(c) {
  let vaos = 0, portas = 0;
  for (const f of c.furos) {
    const l = f.b - f.a, y0 = f.y0 || 0;
    vaos += l * Math.max(0, Math.min(c.H, f.y1) - y0);
    if (y0 < 0.1) portas += l;
  }
  const per = 2 * (c.W + c.D), L = c.itens.filter((q) => q.c.apoio === "chao" && q.c.classe !== "tapete" && q.y < 0.3 && !ALTO.test(q.c.classe)), n = 0.05;
  let oc = 0, tot = 0;
  for (let x = c.x + n / 2; x < c.x + c.W; x += n) for (let z = c.z + n / 2; z < c.z + c.D; z += n) {
    tot++;
    for (const q of L) {
      const dx = x - q.x, dz = z - q.z, k = Math.cos(q.r), v = Math.sin(q.r);
      if (Math.abs(dx * k - dz * v) < q.w / 2 && Math.abs(dx * v + dz * k) < q.d / 2) {
        oc++;
        break;
      }
    }
  }
  return { area: c.area, livre: c.area * (1 - oc / Math.max(1, tot)), parede: Math.max(0, per * c.H - vaos), rodape: Math.max(0, per - portas) };
}
function grupos(P) {
  const T = P.R.map((c) => ({ id: c.id, t: tipoDo(P, c), z: zonasDo(P, c) })), de = (f) => T.filter(f).map((q) => q.id), tem = (q, ...k) => k.includes(q.t) || q.z.some((z) => k.includes(z)), L = [["Casa toda", T.map((q) => q.id)], ["Sem o corredor", de((q) => q.t !== "corredor")], ["Sala e cozinha", de((q) => tem(q, "sala", "cozinha"))], ["Só o quarto", de((q) => tem(q, "quarto"))], ["Cozinha, banheiro e lavanderia", de((q) => tem(q, "cozinha", "banheiro", "lavanderia"))]];
  if (!T.some((q) => q.t === "corredor")) L.splice(1, 1);
  const v = /* @__PURE__ */ new Set();
  return L.filter(([, l]) => {
    const k = [...l].sort().join();
    if (!l.length || v.has(k)) return false;
    v.add(k);
    return true;
  });
}
function prancha(P, { ver = { moveis: 1, medidas: 1, luz: 0 }, tensao = 127, nome, sel = null }) {
  const F = [], e = ESP * M, X = (x) => (x - P.x0) * M, Z = (z) => (z - P.z0) * M, W = (P.x1 - P.x0) * M, H = (P.z1 - P.z0) * M, g = (c, ...k) => sv("g", { class: c }, ...k), li = (d, w = 1, c = "") => sv("path", { d, "stroke-width": w, ...c ? { class: c } : {} }), tx = (x, y, t, c = "", r = 0) => sv("text", { x, y, class: c, ...r ? { transform: `rotate(${r} ${x} ${y})` } : {}, textContent: t });
  F.push(g("pa", ...P.R.map((c) => sv("rect", { x: X(c.x) - e, y: Z(c.z) - e, width: c.W * M + 2 * e, height: c.D * M + 2 * e }))), g("va", ...P.R.map((c) => sv("rect", { x: X(c.x), y: Z(c.z), width: c.W * M, height: c.D * M }))));
  if (!P.im) {
    const a = P.R.find((c) => c.id === "lavanderia"), b = P.R.find((c) => c.id === "banheiro");
    if (a && b) {
      const x = X(Math.max(a.x, b.x)), x1 = X(P.R.find((c) => c.id === "quarto").x) - e, y = Z(a.z + a.D) + e * 0.9, y1 = Z(b.z) - e * 0.9;
      if (y1 - y > 12) F.push(g("po", sv("rect", { x, y, width: x1 - x, height: y1 - y }), li(`M${x} ${y}L${x1} ${y1}M${x1} ${y}L${x} ${y1}`, 0.7), tx((x + x1) / 2, (y + y1) / 2 + 3.4, "vão", "mi")));
    }
  }
  if (sel) F.push(g("es", ...P.R.map((c, i) => sv("rect", { x: X(c.x), y: Z(c.z), width: c.W * M, height: c.D * M, "data-c": c.id, style: sel.has(c.id) ? `fill:${CORES[i % CORES.length]}` : "fill:#eceded" }))));
  const bl = [];
  for (const c of P.R) for (const [a, b, h] of c.blocos) bl.push(sv("rect", { x: X(Math.min(a[0], b[0])), y: Z(Math.min(a[1], b[1])), width: Math.abs(b[0] - a[0]) * M, height: Math.abs(b[1] - a[1]) * M, ...h ? { class: "mu" } : {} }));
  if (bl.length) F.push(g("pa", ...bl));
  const cor = [], port = [];
  for (const c of P.R) for (const f of c.furos) {
    const p = [X(f.p[0]), Z(f.p[1])], q = [X(f.q[0]), Z(f.q[1])], n2 = f.n, al = f.y0 > 0.3, t = e + 3;
    const o = (k, s) => [k[0] + n2[0] * s, k[1] + n2[1] * s], pg = [p, q, o(q, t), o(p, t)].map((k) => k.join()).join(" ");
    if (al && f.gemea) continue;
    cor.push(sv("polygon", { points: pg }));
    if (f.gemea) continue;
    const d = (a, b) => `M${a.join(" ")}L${b.join(" ")}`;
    if (al) port.push(li(d(p, q) + d(o(p, e), o(q, e)) + d(p, o(p, e)) + d(q, o(q, e)), 1), li(d(o(p, e * 0.4), o(q, e * 0.4)) + d(o(p, e * 0.6), o(q, e * 0.6)), 0.8, "jan"));
    else port.push(li(d(p, o(p, e)) + d(q, o(q, e)), 1.2));
    const ab = f.abre;
    if (!al && (f.tipo === "porta" || ab) && f.tipo !== "vao") {
      const fora = ab?.para === "fora", b = ab?.lado === "b", h = o(b ? q : p, fora ? e : 0), l = o(b ? p : q, fora ? e : 0), r = Math.hypot(l[0] - h[0], l[1] - h[1]), s = fora ? 1 : -1, w = [h[0] + n2[0] * r * s, h[1] + n2[1] * r * s], cr = (w[0] - h[0]) * (l[1] - h[1]) - (w[1] - h[1]) * (l[0] - h[0]);
      port.push(li(d(h, w), 2.4), li(`M${w.join(" ")}A${r} ${r} 0 0 ${cr > 0 ? 1 : 0} ${l.join(" ")}`, 0.7));
    }
    if (!al && !f.gemea && !f.par && (f.entrada || f.ext || !P.im && c.id === "sala")) {
      const k = o([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], e + 9), a = n2;
      port.push(li(`M${k[0] + a[0] * 17} ${k[1] + a[1] * 17}L${k.join(" ")}M${k[0] + a[0] * 7 - a[1] * 5} ${k[1] + a[1] * 7 + a[0] * 5}L${k.join(" ")}L${k[0] + a[0] * 7 + a[1] * 5} ${k[1] + a[1] * 7 - a[0] * 5}`, 1.5), tx(k[0] + a[0] * 27, k[1] + a[1] * 27 + 3, "entrada", "mi", a[0] ? -90 : 0));
    }
  }
  F.push(g("va", ...cor));
  if (ver.moveis) {
    const G = [];
    const ord = (q) => q.c.apoio === "tapete" || q.c.classe === "tapete" ? 0 : q.c.apoio === "chao" ? 1 : 2;
    for (const c of P.R) {
      for (const q of [...c.itens].sort((a, b) => ord(a) - ord(b))) {
        const w = q.w * M, d = q.d * M, cl = q.c.classe;
        {
          const s2 = Math.abs(Math.sin(q.r)), k = Math.abs(Math.cos(q.r)), a = Math.min(c.W / 2, (q.w * k + q.d * s2) / 2), b = Math.min(c.D / 2, (q.w * s2 + q.d * k) / 2);
          q.px = Math.max(c.x + a, Math.min(c.x + c.W - a, q.x));
          q.pz = Math.max(c.z + b, Math.min(c.z + c.D - b, q.z));
        }
        if (ALTO.test(cl) || w < 14 && d < 14 || q.c.apoio === "mesa" && !/^(tv|monitor)$/.test(cl) || q.y > 1.75 && cl !== "tv") continue;
        if (cl === "decor" && w * d < 400) continue;
        const R = (x, y, a, b, r = 0, k = "") => sv("rect", { x: x - a / 2, y: y - b / 2, width: a, height: b, rx: r, ...k ? { class: k } : {} }), C = (x, y, r) => sv("circle", { cx: x, cy: y, r }), f = S[cl] || (/^mesa|criado|lateral|bancada/.test(cl || "") ? S.mesa : null), al = q.y > 1.2;
        const s = f ? f(w, d, R, (a, b = 1) => li(a, b), C) : [R(0, 0, w, d, 1)];
        G.push(sv("g", { transform: `translate(${X(q.px)} ${Z(q.pz)}) rotate(${(-q.r * 180 / Math.PI).toFixed(2)})`, ...al ? { class: "al" } : {} }, ...s));
      }
      if (!c.amb && c.id === "lavanderia" && !P.im) {
        const w = 52, d = 44;
        G.push(sv("g", { transform: `translate(${X(c.x) + w / 2 + 4} ${Z(c.z) + d / 2 + 2})` }, ...S.tanque(w, d, (x, y, a, b, r = 0) => sv("rect", { x: x - a / 2, y: y - b / 2, width: a, height: b, rx: r }))));
      }
    }
    F.push(g("mo", ...G));
  }
  F.push(g("po2", ...port));
  if (ver.luz) {
    const G = [];
    for (const c of P.R) {
      const l = [X(c.x + c.luz[0]), Z(c.z + c.luz[1])];
      G.push(sv("circle", { cx: l[0], cy: l[1], r: 8 }), li(`M${l[0] - 5.6} ${l[1] - 5.6}l11.200 11.200m0-11.200l-11.200 11.200`, 1));
      for (const [x, y, z, i] of c.tom) {
        const px = X(c.x + x), pz = Z(c.z + z), nx = x < 0.05 ? 1 : x > c.W - 0.05 ? -1 : 0, nz = nx ? 0 : z < 0.05 ? 1 : -1, a = Math.atan2(nz, nx) * 180 / Math.PI, k = CORES_CIRC[i];
        G.push(sv("g", { transform: `translate(${px} ${pz}) rotate(${a})` }, sv("path", { d: "M0 -6L11 0L0 6Z", style: `fill:${k === "#ffffff" ? "#888" : k}`, "stroke-width": 1 })), tx(px + nx * 19, pz + nz * 19 + 3, String(i), "mi"));
        void y;
      }
    }
    const q = [X(QUADRO[0]), Z(QUADRO[2])];
    G.push(sv("rect", { x: q[0] - 4, y: q[1] - 17, width: 9, height: 34, class: "chei" }), tx(q[0] + 13, q[1] + 4, "QL", "mi ini"));
    F.push(g("ele", ...G));
  }
  for (const c of P.R) {
    const larg = c.W * M < 190, w = larg ? 96 : 120, h = 46;
    let b = null;
    if (ver.moveis) for (let i = 0; i <= 8; i++) for (let j = 0; j <= 10; j++) {
      const x = X(c.x) + w / 2 + 6 + (c.W * M - w - 12) * i / 8, y = Z(c.z) + h / 2 + 6 + (c.D * M - h - 12) * j / 10;
      let s = Math.hypot(i - 4, j - 5) * 0.02;
      for (const q of c.itens) {
        if (q.c.classe === "tapete" || q.y > 1.75 || ALTO.test(q.c.classe)) continue;
        const s_ = Math.abs(Math.sin(q.r)), k = Math.abs(Math.cos(q.r)), a = (q.w * k + q.d * s_) * M, d = (q.w * s_ + q.d * k) * M;
        const ox = Math.min(x + w / 2, X(q.x) + a / 2) - Math.max(x - w / 2, X(q.x) - a / 2), oy = Math.min(y + h / 2, Z(q.z) + d / 2) - Math.max(y - h / 2, Z(q.z) - d / 2);
        if (ox > 0 && oy > 0) s += ox * oy / (w * h);
      }
      for (const f of c.furos) if (f.y0 < 0.3) {
        const m = [X((f.p[0] + f.q[0]) / 2) - f.n[0] * 34, Z((f.p[1] + f.q[1]) / 2) - f.n[1] * 34], r = 34, ox = Math.min(x + w / 2, m[0] + r) - Math.max(x - w / 2, m[0] - r), oy = Math.min(y + h / 2, m[1] + r) - Math.max(y - h / 2, m[1] - r);
        if (ox > 0 && oy > 0) s += ox * oy / (w * h) * 0.8;
      }
      if (!b || s < b.s) b = { s, x, y };
    }
    b ||= { x: X(c.x + c.W / 2), y: Z(c.z + c.D / 2) };
    F.push(g("no", sv("rect", { x: b.x - w / 2, y: b.y - h / 2, width: w, height: h, rx: 3 }), tx(b.x, b.y - 8, c.nome.toUpperCase(), larg ? "n1 pe" : "n1"), tx(b.x, b.y + 5, m2(c.area) + " m²", "n2"), tx(b.x, b.y + 17, `${m2(c.W)} × ${m2(c.D)}  PD ${m2(c.H)}`, "mi")));
  }
  const sai = P.R.some((c) => c.furos.some((f) => !f.gemea && !f.par && f.y0 < 0.3 && f.n[1] === 1 && f.abre?.para === "fora")) ? 72 : 14;
  if (ver.medidas) {
    const G = [], cota = (a, b, y, v, t) => {
      const p = (u, k) => v ? `${k} ${u}` : `${u} ${k}`;
      G.push(li(`M${p(a, y)}L${p(b, y)}M${p(a, y - 6)}L${p(a, y + 6)}M${p(b, y - 6)}L${p(b, y + 6)}`, 0.8), li(`M${v ? `${y - 4} ${a + 4}L${y + 4} ${a - 4}` : `${a - 4} ${y + 4}L${a + 4} ${y - 4}`}M${v ? `${y - 4} ${b + 4}L${y + 4} ${b - 4}` : `${b - 4} ${y + 4}L${b + 4} ${y - 4}`}`, 1.6));
      const m = (a + b) / 2;
      G.push(v ? tx(y - 5, m, t, "co", -90) : tx(m, y - 5, t, "co"));
    };
    for (const [v, lado] of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
      const I = P.R.map((c) => v ? { a: Z(c.z), b: Z(c.z + c.D), k: lado ? W - X(c.x + c.W) : X(c.x), t: c.D } : { a: X(c.x), b: X(c.x + c.W), k: lado ? H - Z(c.z + c.D) : Z(c.z), t: c.W }).sort((p, q) => p.k - q.k), S_ = [];
      for (const c of I) if (!S_.some((s) => Math.min(s.b, c.b) - Math.max(s.a, c.a) > 3)) S_.push(c);
      const y = lado ? v ? W + e + 30 : H + e + 30 + sai : -e - 20;
      for (const s of S_) cota(s.a, s.b, y, v, m2(s.t));
      if (S_.length > 1 && !lado) cota(-e, (v ? H : W) + e, y - 24, v, m2(((v ? H : W) + 2 * e) / M));
    }
    F.push(g("cot", ...G));
  }
  const L = -e - 76, T = -e - 76, Wf = W + 2 * e + 76 + 64, ys = H + e + 62 + sai, area = P.R.reduce((s, c) => s + c.area, 0);
  const esc = [];
  const n = Math.min(5, Math.max(2, Math.floor(Wf / 100 / 2)));
  for (let i = 0; i < n; i++) esc.push(sv("rect", { x: L + 20 + i * M, y: ys + 34, width: M, height: 6, class: i % 2 ? "br" : "chei" }));
  for (let i = 0; i <= n; i++) esc.push(tx(L + 20 + i * M, ys + 53, i + (i === n ? " m" : ""), "mi"));
  F.push(g("ca", sv("path", { d: `M${L} ${ys}H${L + Wf}`, "stroke-width": 1.4 }), tx(L + 20, ys + 23, "ESCALA GRÁFICA", "mi ini"), ...esc, tx(L + Wf - 18, ys + 24, (nome || "Minha casa").toUpperCase(), "n1 fim"), tx(L + Wf - 18, ys + 39, "Planta baixa, medidas internas em metros", "mi fim"), tx(L + Wf - 18, ys + 53, sel && sel.size < P.R.length ? `Área escolhida ${m2(P.R.reduce((s, c) => s + (sel.has(c.id) ? c.area : 0), 0))} m² de ${m2(area)} m²` : `Área útil ${m2(area)} m², ${P.R.length} cômodos, ${tensao} V`, "mi fim")), sv("rect", { class: "mold", x: L, y: T, width: Wf, height: ys + 66 - T }));
  F.unshift(sv("rect", { class: "fundo", x: L, y: T, width: Wf, height: ys + 66 - T }));
  return sv("svg", { class: "folha", viewBox: `${L - 8} ${T - 8} ${Wf + 16} ${ys + 82 - T}`, role: "img", "aria-label": `Planta baixa: ${P.R.map((c) => `${c.nome} ${m2(c.W)} por ${m2(c.D)}`).join(", ")}` }, ...F);
}
var TINTA = '.folha{fill:none;stroke:#15181c;font-family:system-ui,"Segoe UI",Arial,sans-serif}.folha .fundo{fill:#fff;stroke:none}.folha .pa rect{fill:#23272d;stroke:none}.folha .pa .mu{fill:#a9adb2}.folha .va *{fill:#fff;stroke:none}.folha .es rect{stroke:none;cursor:pointer}.folha .po rect{fill:#fff;stroke-width:1}.folha .jan{stroke:#2c6f95}.folha .mo{stroke:#59616b;stroke-width:1.1;fill:#fff}.folha .mo path{fill:none}.folha .mo .tap{fill:#f4f2ee;stroke:#a8a296;stroke-dasharray:4 3}.folha .mo .fino{stroke-width:.5}.folha .mo .al{stroke-dasharray:5 3;fill:none}.folha .chei{fill:#23272d}.folha text{stroke:none;fill:#15181c;text-anchor:middle;font-size:10px}.folha .n1{font-size:14px;font-weight:700;letter-spacing:.03em}.folha .n1.pe{font-size:12px}.folha .n2{font-size:12px;font-weight:600}.folha .mi{font-size:9.5px;fill:#454c55}.folha .co{font-size:11.500px;font-weight:600}.folha .no rect{fill:#fffffff0;stroke:none}.folha .ini{text-anchor:start}.folha .fim{text-anchor:end}.folha .cot{stroke:#4a525c}.folha .ele circle{fill:#fff}.folha .br{fill:#fff;stroke-width:.8}.folha .mold{stroke-width:2.2}';
async function abreFolha({ estado, nome, tensao, salvar, avisa, oficina, vai }) {
  document.getElementById("folha")?.remove();
  const ver = { moveis: 1, medidas: 1, luz: 0, areas: innerWidth >= 900 ? 1 : 0 };
  let sel = null, modo = "papel", maq = null, P = null, vivo = true;
  const area = el("div", { class: "fo-a" }, el("p", { class: "fo-e", textContent: "Medindo os cômodos" })), lado = el("aside", { class: "fo-l", "aria-label": "Somar áreas", hidden: true }), bar = el("div", { class: "fo-b" }), d = el("section", { id: "folha", role: "dialog", "aria-label": "Planta do imóvel" }, el("header", {}, el("h1", { textContent: "Planta" }), bar, el("button", { class: "pj-i", "aria-label": "Fechar", textContent: "✕", onclick: () => fecha() })), el("div", { class: "fo-c" }, area, lado));
  document.body.append(d);
  const fecha = () => {
    vivo = false;
    maq?.solta();
    d.remove();
    document.removeEventListener("keydown", esc);
  }, esc = (e) => {
    if (e.key === "Escape") fecha();
  };
  document.addEventListener("keydown", esc);
  P = await levanta(estado);
  if (!vivo) return;
  const C = new Map(P.R.map((c) => [c.id, contas(c)])), G = grupos(P);
  sel = new Set(P.R.map((c) => c.id));
  const troca_ = (id) => {
    sel.has(id) ? sel.delete(id) : sel.add(id);
    pinta();
  };
  const nomes = (L) => L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " e " + L.at(-1);
  function painelAreas() {
    lado.hidden = !(ver.areas && modo === "papel");
    if (lado.hidden) return;
    const E = P.R.filter((c) => sel.has(c.id)), S2 = (k) => E.reduce((s, c) => s + C.get(c.id)[k], 0), tot = S2("area"), igual = (l) => l.length === sel.size && l.every((i) => sel.has(i)), foco = document.activeElement?.dataset?.k;
    lado.replaceChildren(
      el("div", { class: "ar-t", "aria-live": "polite" }, el("b", { textContent: m2(tot) + " m²" }), el("span", { textContent: !E.length ? "Marque os cômodos que quer somar." : E.length === P.R.length ? "A casa toda, " + E.length + " cômodos." : nomes(E.map((c) => c.nome)) + "." })),
      el("div", { class: "ar-g", role: "group", "aria-label": "Escolhas prontas" }, ...G.map(([t, l], i) => el("button", { textContent: t, "data-k": "g" + i, "aria-pressed": String(igual(l)), onclick: () => {
        sel = new Set(l);
        pinta();
      } }))),
      el("ul", { class: "ar-l" }, ...P.R.map((c, i) => {
        const on = sel.has(c.id);
        return el("li", {}, el("button", { role: "checkbox", "aria-checked": String(on), "data-k": c.id, onclick: () => troca_(c.id) }, el("i", { style: { background: on ? CORES[i % CORES.length] : "transparent" } }), el("span", {}, el("b", { textContent: c.nome }), el("small", { textContent: `${m2(c.W)} × ${m2(c.D)} m, pé-direito ${m2(c.H)}` })), el("em", { textContent: m2(c.area) + " m²" })));
      })),
      E.length ? el("dl", { class: "ar-d" }, ...[["Piso livre para andar", S2("livre"), "m²"], ["Parede para pintar", S2("parede"), "m²"], ["Rodapé", S2("rodape"), "m"]].flatMap(([t, v, u]) => [el("dt", { textContent: t }), el("dd", { textContent: m2(v) + " " + u })])) : null
    );
    if (foco) lado.querySelector(`[data-k="${foco}"]`)?.focus();
  }
  let zoom = 1;
  const b = (t, on, f) => el("button", { textContent: t, ...on === null ? {} : { "aria-pressed": String(!!on) }, onclick: f });
  const pinta = async () => {
    bar.replaceChildren(...[el("div", { class: "seg" }, b("Papel", modo === "papel", () => {
      modo = "papel";
      pinta();
    }), b("Maquete 3D", modo === "maq", () => {
      modo = "maq";
      pinta();
    })), ...modo === "papel" ? [b("Móveis", ver.moveis, () => {
      ver.moveis ^= 1;
      pinta();
    }), b("Medidas", ver.medidas, () => {
      ver.medidas ^= 1;
      pinta();
    }), b("Elétrica", ver.luz, () => {
      ver.luz ^= 1;
      pinta();
    }), b("Somar áreas", ver.areas, () => {
      ver.areas ^= 1;
      pinta();
    }), b("Baixar", null, baixa)] : [b("De cima", null, () => maq?.cima()), b("Inclinar", null, () => maq?.inclina())]]);
    if (modo === "papel") {
      maq?.solta();
      maq = null;
      const s = prancha(P, { ver, tensao, nome, sel: ver.areas ? sel : null });
      area.replaceChildren(s, el("style", { textContent: TINTA }));
      toque(s);
      painelAreas();
    } else if (!maq) {
      painelAreas();
      const cv = el("canvas", { "aria-label": "Maquete da casa montada, vista de cima. Arraste para girar.", role: "img" }), t = el("p", { class: "fo-e", role: "status", textContent: "Montando a maquete" });
      area.replaceChildren(cv, t);
      const { Maquete } = await import("./maquete.js");
      if (!vivo || modo !== "maq") return;
      maq = new Maquete(cv, P, { oficina, nome: (a, n) => {
        t.textContent = a >= n ? "" : `Montando a maquete: ${a} de ${n} peças`;
      }, vai: (id) => {
        fecha();
        vai?.(id);
      } });
      maq.monta().catch((e) => {
        console.error(e);
        t.textContent = "Não consegui montar a maquete.";
      });
    }
  };
  function toque(s) {
    const V = s.getAttribute("viewBox").split(" ").map(Number), v = V.slice(), dd = /* @__PURE__ */ new Map();
    const poe = () => s.setAttribute("viewBox", v.join(" ")), em = (x, y) => {
      const r = s.getBoundingClientRect(), k = Math.max(v[2] / r.width, v[3] / r.height);
      return [v[0] + v[2] / 2 + (x - r.left - r.width / 2) * k, v[1] + v[3] / 2 + (y - r.top - r.height / 2) * k, k];
    }, perto = (x, y, f) => {
      const n = Math.max(V[2] / 14, Math.min(V[2], v[2] * f)), q = n / v[2], p = em(x, y);
      v[0] = p[0] - (p[0] - v[0]) * q;
      v[1] = p[1] - (p[1] - v[1]) * q;
      v[2] = n;
      v[3] *= q;
      if (n >= V[2] * 0.999) v.splice(0, 4, ...V);
      zoom = V[2] / n;
      poe();
    };
    void zoom;
    s.addEventListener("wheel", (e) => {
      e.preventDefault();
      perto(e.clientX, e.clientY, Math.exp(e.deltaY * 15e-4));
    }, { passive: false });
    s.onpointerdown = (e) => {
      dd.set(e.pointerId, [e.clientX, e.clientY]);
      s.setPointerCapture(e.pointerId);
    };
    let a0 = null;
    s.addEventListener("pointerdown", (e) => {
      a0 = dd.size === 1 ? [e.clientX, e.clientY] : null;
    });
    s.onpointercancel = (e) => dd.delete(e.pointerId);
    s.onpointerup = (e) => {
      dd.delete(e.pointerId);
      if (!ver.areas || !a0 || Math.hypot(e.clientX - a0[0], e.clientY - a0[1]) > 8) return;
      const [x, y] = em(e.clientX, e.clientY), c = P.R.find((c2) => {
        const u = x / M + P.x0, v2 = y / M + P.z0;
        return u > c2.x && u < c2.x + c2.W && v2 > c2.z && v2 < c2.z + c2.D;
      });
      if (c) troca_(c.id);
    };
    s.onpointermove = (e) => {
      const a = dd.get(e.pointerId);
      if (!a) return;
      const n = [e.clientX, e.clientY];
      if (dd.size === 1) {
        const k = em(0, 0)[2];
        if (v[2] < V[2] * 0.999) {
          v[0] -= (n[0] - a[0]) * k;
          v[1] -= (n[1] - a[1]) * k;
          poe();
        }
      } else {
        const o = [...dd].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(a[0] - o[0], a[1] - o[1]), d1 = Math.hypot(n[0] - o[0], n[1] - o[1]);
        if (d0 > 4) perto((n[0] + o[0]) / 2, (n[1] + o[1]) / 2, d0 / Math.max(d1, 4));
      }
      dd.set(e.pointerId, n);
    };
    s.ondblclick = () => {
      v.splice(0, 4, ...V);
      poe();
    };
  }
  async function baixa() {
    const s = prancha(P, { ver, tensao, nome, sel: ver.areas ? sel : null }), V = s.getAttribute("viewBox").split(" ").map(Number), k = 4e3 / Math.max(V[2], V[3]), w = Math.round(V[2] * k), h = Math.round(V[3] * k);
    s.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    s.setAttribute("width", w);
    s.setAttribute("height", h);
    const st = document.createElementNS("http://www.w3.org/2000/svg", "style");
    st.textContent = TINTA;
    s.prepend(st);
    const u = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(s)), i = new Image();
    try {
      await new Promise((o, n) => {
        i.onload = o;
        i.onerror = n;
        i.src = u;
      });
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const x = c.getContext("2d");
      x.fillStyle = "#fff";
      x.fillRect(0, 0, w, h);
      x.drawImage(i, 0, 0, w, h);
      const bl = await new Promise((r) => c.toBlob(r, "image/png"));
      await salvar("planta.png", bl);
    } catch (e) {
      console.warn(e);
      avisa("Não consegui salvar a planta.");
    }
  }
  pinta();
  return { fecha, P };
}
export {
  TINTA,
  abreFolha,
  contas,
  grupos,
  prancha
};
