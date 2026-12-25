// v2/js/regras/encaixe.js
var PI = Math.PI;
var H2 = PI / 2;
var EPS = 4e-3;
var FURA = 1e-3;
var TOL = 4e-3;
var cm = (x) => {
  const v = x * 100;
  return (v < 10 && v > 0 ? v.toFixed(1).replace(".", ",").replace(",0", "") : Math.round(v)) + " cm";
};
var mt = (x) => x.toFixed(2).replace(".", ",") + " m";
var sem = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
var clamp = (x, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, x));
var PISTAS = [["sofacama", /sofa.?cama|scama/], ["caixateto", /caixa.?(de.)?(teto|embut)|som.*teto/], ["ventteto", /(ventilador|vent).*teto/], ["assistente", /alexa|echo|assistente|caixa inteligente/], ["soundbar", /soundbar|barra de som/], ["sub", /subwoofer|\bsub\b/], ["controle", /controle/], ["console", /playstation|ps5|console|videogame|xbox/], ["tela", /tela.*proj|telao|tproj/], ["projetor", /projetor/], ["monitor", /monitor/], ["teclado", /teclado/], ["mousepad", /mouse.?pad/], ["mouse", /\bmouse\b/], ["pc", /gabinete|computador|\bpc\b/], ["robo", /robo/], ["umidificador", /umidificador/], ["aquecedor", /aquecedor/], ["ar", /split|ar.?condicionado|climatizador/], ["rack", /rack|aparador|buffet|comoda/], ["tv", /\btv\b|^tv|televis/], ["tapete", /tapete|^tap_/], ["cadeira", /cadeira|gamer_|^esc_|^cad/], ["banqueta", /banqueta|\bbanco\b/], ["poltrona", /poltrona|^polt/], ["puff", /puff|pufe|bean/], ["sofa", /sofa/], ["lateral", /lateral|^lat_|criado|cabeceira/], ["cama", /^cama|\bcama\b/], ["centro", /centro/], ["estante", /estante|livreiro/], ["prateleira", /prateleira/], ["mesa", /mesa|escrivaninha|bancada|balcao/], ["pendente", /pendente|lustre|^pend/], ["arandela", /arandela|^aran/], ["plafon", /plafon|painel de led/], ["spot", /\bspot/], ["luminaria", /luminaria|abajur|barra.?(de.)?led|hexag/], ["espelho", /espelho|^esp_/], ["quadro", /quadro|poster/], ["relogio", /relogio/], ["ventilador", /ventilador|^vent|torre/], ["planta", /planta|costela|jiboia|espada|palmeira|ficus/], ["vaso", /vaso|cachepo/], ["almofada", /almofada|^almo/]];
var _k = /* @__PURE__ */ new Map();
function classe(chave, e) {
  if (!e) return "decor";
  if (e.classe) return e.classe;
  let v = _k.get(e);
  if (v) return v;
  v = "decor";
  busca: for (const t of [sem(chave), sem(e.nome), sem(e.cat)]) for (const [k, r] of PISTAS) if (r.test(t)) {
    v = k;
    break busca;
  }
  _k.set(e, v);
  return v;
}
var SENTAR = /* @__PURE__ */ new Set(["sofa", "sofacama", "poltrona", "cadeira", "banqueta", "puff", "cama"]);
var SOFA = /* @__PURE__ */ new Set(["sofa", "sofacama"]);
var TAMPO = /* @__PURE__ */ new Set(["mesa", "centro", "lateral", "rack", "estante", "prateleira"]);
var NOCHAO = /* @__PURE__ */ new Set(["sub", "vaso", "planta", "pc", "umidificador", "console", "luminaria", "ventilador"]);
var NOMEP = { fun: "parede do painel", dir: "parede direita", tras: "parede da janela", esq: "parede esquerda" };
var GIRO = { fun: 0, dir: -H2, tras: PI, esq: H2 };
var TIPOF = { porta: "porta", janela: "janela", vao: "passagem" };
var nomeFuro = (f) => f.nome || TIPOF[f.tipo] || "abertura";
function dims(e, pose) {
  const p = pose && e.poses && e.poses[pose];
  return p && p.dim || e.dim || [0.3, 0.3, 0.3];
}
function formas(chave, e, pose, ab = 0) {
  const [w, h, d] = dims(e, pose), k = classe(chave, e), P = pose && e.poses && e.poses[pose];
  const jaAberta = !!(P && P.dim && /abert/.test(pose));
  let L = P && P.caixas || (!P || !P.dim || P.dim.every((v, i) => v === e.dim[i])) && e.caixas;
  if (!L) {
    const B = (x, y, z, a, b, c) => ({ c: [x, y, z], d: [a, b, c] });
    if (e.apoio === "parede") L = [B(0, 0, d / 2, w, h, d)];
    else if (e.apoio === "teto") L = [B(0, -h / 2, 0, w, h, d)];
    else if (k === "mesa" && h > 0.55 && !e.fechada) {
      const t = 0.05, p = 0.05;
      L = [B(0, h - t / 2, 0, w, t, d), B(-w / 2 + p / 2, (h - t) / 2, 0, p, h - t, d), B(w / 2 - p / 2, (h - t) / 2, 0, p, h - t, d)];
    } else if ((k === "cadeira" || k === "poltrona" || SOFA.has(k)) && e.assento && e.assento < h - 0.1) {
      const s = e.assento, f = k === "cadeira" ? 0.12 : Math.min(d * 0.32, 0.3);
      L = [B(0, s / 2, 0, w, s, d), B(0, (s + h) / 2, -d / 2 + f / 2, w, h - s, f)];
      if (e.bracos > s) for (const q of [-1, 1]) L.push(B(q * (w / 2 - 0.035), (s + e.bracos) / 2, 0, 0.07, e.bracos - s, d * 0.8));
    } else L = [B(0, h / 2, 0, w, h, d)];
  }
  if (ab && !jaAberta && e.abre && e.abre.extra) {
    const x = e.abre.extra, s = e.assento || h * 0.5;
    if ((e.abre.dir || "frente") === "tras") L = [...L, { c: [0, (s + h) / 2, -d / 2 - x / 2], d: [w, h - s, x], abre: 1 }];
    else L = [...L, { c: [0, s / 2, d / 2 + x / 2], d: [w * 0.92, s, x], abre: 1 }];
  }
  return L;
}
var estaAberto = (it) => !!(it.aberto || /abert/.test(it.pose || ""));
var poe = (b, x, y, z, s, c) => {
  const lx = b.c[0], lz = b.c[2];
  return { x: x + lx * c + lz * s, z: z - lx * s + lz * c, c, s, hx: b.d[0] / 2, hz: b.d[2] / 2, y0: y + b.c[1] - b.d[1] / 2, y1: y + b.c[1] + b.d[1] / 2, abre: b.abre };
};
var reta = (x0, x1, z0, z1, y0, y1) => ({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, c: 1, s: 0, hx: (x1 - x0) / 2, hz: (z1 - z0) / 2, y0, y1 });
function sat(A, B) {
  const dx = B.x - A.x, dz = B.z - A.z;
  let m = 1e9, nx = 0, nz = 0;
  for (let k = 0; k < 4; k++) {
    const Q = k < 2 ? A : B, ax = k % 2 ? Q.s : Q.c, az = k % 2 ? Q.c : -Q.s;
    const ra = A.hx * Math.abs(ax * A.c - az * A.s) + A.hz * Math.abs(ax * A.s + az * A.c), rb = B.hx * Math.abs(ax * B.c - az * B.s) + B.hz * Math.abs(ax * B.s + az * B.c);
    const t = dx * ax + dz * az, o = ra + rb - Math.abs(t);
    if (o <= 0) return null;
    if (o < m) {
      m = o;
      const q = t > 0 ? -1 : 1;
      nx = ax * q;
      nz = az * q;
    }
  }
  return [m, nx, nz];
}
var cruzaY = (A, B) => Math.min(A.y1, B.y1) - Math.max(A.y0, B.y0);
var env = (L) => {
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const b of L) {
    const ex = Math.abs(b.c) * b.hx + Math.abs(b.s) * b.hz, ez = Math.abs(b.s) * b.hx + Math.abs(b.c) * b.hz;
    x0 = Math.min(x0, b.x - ex);
    x1 = Math.max(x1, b.x + ex);
    z0 = Math.min(z0, b.z - ez);
    z1 = Math.max(z1, b.z + ez);
    y0 = Math.min(y0, b.y0);
    y1 = Math.max(y1, b.y1);
  }
  return { x0, x1, z0, z1, y0, y1 };
};
var PAINEL_ATUAL = {
  nome: "Painel preto (como está hoje)",
  dim: [1.8, 1.253, 0.03],
  y0: 0.75,
  esp: 0.03,
  tvMax: 65,
  kgMax: 30,
  reforcado: false,
  caixas: [{ c: [0, 1.3815, 0.015], d: [1.8, 1.253, 0.03] }, { c: [0.0225, 0.9625, 0.1705], d: [1.605, 0.018, 0.281] }, { c: [0.0225, 0.8265, 0.1705], d: [1.605, 0.018, 0.281] }, { c: [-0.771, 0.8945, 0.1705], d: [0.018, 0.116, 0.281] }, { c: [0.3435, 0.8945, 0.1705], d: [0.018, 0.116, 0.281] }, { c: [0.816, 0.8945, 0.1705], d: [0.018, 0.116, 0.281] }, { c: [0.065, 1.9285, 0.09], d: [1.67, 0.018, 0.12] }, { c: [0.065, 1.933, 0.141], d: [1.67, 0.045, 0.018] }],
  tampos: [{ id: "bancada", nome: "bancada do painel", y: 0.9715, x: 0.0225, z: 0.1705, w: 1.605, d: 0.281, livre: 0.92 }, { id: "nicho1", nome: "nicho esquerdo do painel", y: 0.8355, x: -0.2138, z: 0.1705, w: 1.0965, d: 0.281, livre: 0.116, fechado: true }, { id: "nicho2", nome: "nicho direito do painel", y: 0.8355, x: 0.5798, z: 0.1705, w: 0.4545, d: 0.281, livre: 0.116, fechado: true }, { id: "prat", nome: "prateleira de cima do painel", y: 1.9375, x: 0.065, z: 0.081, w: 1.67, d: 0.102, livre: 0.5 }],
  vaoTV: { y0: 0.9755, y1: 1.9085, w: 1.8 }
};
function painelDe(proj, estado, extras = {}) {
  const o = estado.painel && estado.painel.o;
  if (!o || /^(sem|nada|nenhum|nao)/.test(sem(o))) return null;
  const q = (extras.PAINEIS || {})[o], atual = !q || /atual|hoje/.test(sem(o));
  let P = atual ? { ...PAINEL_ATUAL, ...q || {} } : q;
  const pp = proj.painel || {};
  if (atual && !(q && q.caixas)) P = { ...P, caixas: PAINEL_ATUAL.caixas, tampos: PAINEL_ATUAL.tampos, vaoTV: PAINEL_ATUAL.vaoTV, dim: PAINEL_ATUAL.dim, y0: 0.75 };
  const [w, h, e] = P.dim || [1.8, 1.2, 0.05], y0 = P.y0 ?? pp.y0 ?? 0.75;
  if (!P.caixas) P = { ...P, caixas: [{ c: [0, y0 + h / 2, e / 2], d: [w, h, e] }], tampos: P.tampos || [] };
  if (!P.vaoTV) P = { ...P, vaoTV: { y0: y0 + 0.03, y1: y0 + h - 0.03, w } };
  const x = estado.painel.x ?? pp.x ?? proj.W / 2;
  return { ...P, chave: o, w, h, y0, esp: P.esp ?? Math.min(e, 0.06), x: clamp(x, w / 2, proj.W - w / 2) };
}
var ncont = 0;
var Planta = class {
  constructor(proj, estado, CAT, extras = {}) {
    this.p = proj;
    this.e = estado;
    this.CAT = CAT;
    this.ex = extras;
    this.W = proj.W;
    this.D = proj.D;
    this.H = proj.H;
    const T = (extras.TETOS || {})[estado.teto && estado.teto.o];
    this.teto = this.H - (T && +T.rebaixo || 0);
    this.corte = proj.corte ?? proj.D;
    this.HL = proj.HL ?? this.H;
    this.furos = proj.furos || [];
    this.painel = painelDe(proj, estado, extras);
    this.itens = (estado.itens || []).filter((i) => CAT[i.o]);
    this._c = /* @__PURE__ */ new Map();
    this.fixos = this._fixos();
  }
  _fixos() {
    const F = [], { W, D } = this, P = this.painel;
    (this.p.blocos || []).forEach((b, i) => {
      const h = b.h || 9;
      let c2;
      if (b.canto) {
        const L = Math.hypot(b.a, b.b), p = b.a * b.b / L, X = /e$/.test(b.canto) ? 0 : W, Z = /^f/.test(b.canto) ? 0 : D, sx = X ? -1 : 1, sz = Z ? -1 : 1, nx = sx * b.b / L, nz = sz * b.a / L, mx = X + sx * b.a / 2, mz = Z + sz * b.b / 2;
        c2 = { x: mx - nx * p / 2, z: mz - nz * p / 2, c: nz, s: nx, hx: L / 2, hz: p / 2, y0: 0, y1: h };
      } else c2 = reta(b.x0, b.x1, b.z0, b.z1, 0, h);
      F.push({ id: "bloco:" + i, bloco: 1, nome: b.nome || "pilar", cx: [c2] });
    });
    if (P) F.push({ id: "painel", nome: "painel", cx: P.caixas.map((b) => poe(b, P.x, 0, 0, 0, 1)) });
    for (const f of this.furos) {
      if (f.tipo === "janela") continue;
      const c2 = f.rec || 0, R = (a, b, p) => f.parede === "fun" ? reta(a, b, c2, c2 + p, 0.02, 2) : f.parede === "tras" ? reta(a, b, D - c2 - p, D - c2, 0.02, 2) : f.parede === "esq" ? reta(c2, c2 + p, a, b, 0.02, 2) : reta(W - c2 - p, W - c2, a, b, 0.02, 2);
      F.push({ id: "furo:" + f.id, furo: f, nome: nomeFuro(f), cx: [R(f.a, f.b, f.passa || 0.6)] });
      if (f.abre && f.abre.para === "dentro") {
        const r = f.abre.raio || f.b - f.a, q = f.abre.lado === "b" || f.abre.lado === "dir";
        F.push({ id: "giro:" + f.id, furo: f, giro: 1, nome: nomeFuro(f), cx: [q ? R(f.b - r, f.b, r) : R(f.a, f.a + r, r)] });
      }
    }
    const c = this.p.cortina, o = this.e.cortina && this.e.cortina.o;
    if (c !== null && !/^(sem|nada|nenhum)/.test(sem(o || "")) && (o || c)) {
      this.cort = c && c.prof || 0.16;
      F.push({ id: "cortina", nome: "cortina", cx: [reta((c && c.x0) ?? 0, (c && c.x1) ?? W, D - this.cort, D, 0, this.HL)] });
    }
    return F;
  }
  quadroLuz() {
    const q = this.p.quadro;
    if (!q || q.y == null) return null;
    const par = q.parede || "esq", lat = par === "fun" || par === "tras";
    return { par, lat, u: q.u ?? (lat ? q.x : q.z), y: q.y, w: q.w || 0.38, h: q.h || 0.37 };
  }
  tetoEm(z) {
    return z > this.corte ? this.HL : this.teto;
  }
  caixa(it) {
    const e = this.CAT[it.o];
    if (!e) return [];
    const s = Math.sin(it.r || 0), c = Math.cos(it.r || 0), y = it.y ?? (e.apoio === "teto" ? this.tetoEm(it.z) : e.apoio === "parede" ? e.y0 ?? 1.4 : 0);
    return formas(it.o, e, it.pose, estaAberto(it)).map((b) => poe(b, it.x, y, it.z, s, c));
  }
  envolve(it) {
    return env(this.caixa(it));
  }
  _cx(i) {
    let v = this._c.get(i.id);
    if (!v || v.i !== i || v.x !== i.x || v.z !== i.z || v.r !== i.r || v.y !== i.y || v.pose !== i.pose || v.ab !== i.aberto) {
      const cx = this.caixa(i);
      v = { i, x: i.x, z: i.z, r: i.r, y: i.y, pose: i.pose, ab: i.aberto, cx, en: env(cx), cl: classe(i.o, this.CAT[i.o]) };
      this._c.set(i.id, v);
    }
    return v;
  }
  // troca/insere um item sem refazer a planta
  com(it) {
    const P = Object.create(this);
    P._c = new Map(this._c);
    P.itens = this.itens.some((i) => i.id === it.id) ? this.itens.map((i) => i.id === it.id ? it : i) : [...this.itens, it];
    return P;
  }
  _perto(x, z) {
    return [["fun", z], ["tras", this.D - z], ["esq", x], ["dir", this.W - x]].sort((a, b) => a[1] - b[1]);
  }
  // quanto a parede avança para dentro do cômodo neste ponto (cômodo em L: a face do recorte também é parede)
  recuo(par, u) {
    let d = 0;
    const B = this.p.blocos;
    if (!B?.length) return 0;
    const l = par === "fun" || par === "tras", T = l ? this.D : this.W;
    for (let n = 0; n < 4; n++) {
      let m = d;
      for (const b of B) {
        if (b.canto || (b.h || 9) < 2) continue;
        const [a, c] = l ? [b.x0, b.x1] : [b.z0, b.z1];
        if (u < a - 2e-3 || u > c + 2e-3) continue;
        const [p, q] = par === "fun" ? [b.z0, b.z1] : par === "esq" ? [b.x0, b.x1] : par === "tras" ? [T - b.z1, T - b.z0] : [T - b.x1, T - b.x0];
        if (p <= d + 0.03 && q > m) m = q;
      }
      if (m === d) break;
      d = m;
    }
    return d;
  }
  // em que parede uma peça de parede está (pelo giro absoluto e pela distância)
  parede(it) {
    const s = Math.sin(it.r || 0), c = Math.cos(it.r || 0);
    let b = "fun", m = 1e9;
    const d = { fun: it.z, tras: this.D - it.z, esq: it.x, dir: this.W - it.x };
    for (const p in GIRO) {
      const v = Math.abs(d[p] - this.recuo(p, p === "fun" || p === "tras" ? it.x : it.z)) + 2 * (1 - (Math.sin(GIRO[p]) * s + Math.cos(GIRO[p]) * c));
      if (v < m) {
        m = v;
        b = p;
      }
    }
    return b;
  }
  // superfícies onde dá para apoiar: móveis, bancada, nichos e prateleira do painel
  tampos(menos) {
    const L = [], P = this.painel;
    if (P) (P.tampos || []).forEach((t, n) => L.push({ de: "painel", id: t.id || "painel:" + n, nome: t.nome || "painel", x: P.x + (t.x || 0), z: t.z ?? P.esp + t.d / 2, w: t.w, d: t.d, y: t.y, livre: Math.min(t.livre ?? 9, this.teto - t.y), r: 0, fechado: !!t.fechado }));
    for (const a of this.p.apoios || []) L.push({ de: a.id, r: 0, ...a });
    for (const i of this.itens) {
      if (menos && (i.id === menos || i.sobre === menos)) continue;
      const e = this.CAT[i.o], k = classe(i.o, e);
      if (!e.tampos && !TAMPO.has(k)) continue;
      const [w, h, d] = dims(e, i.pose), s = Math.sin(i.r || 0), c = Math.cos(i.r || 0), pd = e.apoio === "parede", base = pd ? i.y ?? e.y0 ?? 1.4 : i.y || 0;
      const T = e.tampos || [{ y: pd ? h / 2 : h, w: w - 0.01, d: d - 0.01, z: pd ? d / 2 : 0 }];
      T.forEach((t, n) => {
        const lx = t.x || 0, lz = t.z || 0;
        L.push({ de: i.id, id: i.id + ":" + n, nome: e.nome || "móvel", x: i.x + lx * c + lz * s, z: i.z - lx * s + lz * c, w: t.w, d: t.d, y: base + t.y, livre: Math.min(t.livre ?? 9, this.teto - base - t.y), r: i.r || 0, fechado: !!t.fechado, macio: !!t.macio });
      });
    }
    return L;
  }
  _firme(it, t) {
    const e = this.CAT[it.o], [w, h, d] = dims(e, it.pose);
    if (h > t.livre - 3e-3) return false;
    const a = (it.r || 0) - t.r, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), ex = (w * c + d * s) / 2, ez = (w * s + d * c) / 2, dx = it.x - t.x, dz = it.z - t.z, C = Math.cos(t.r), S = Math.sin(t.r);
    return Math.abs(dx * C - dz * S) + ex <= t.w / 2 + 6e-3 && Math.abs(dx * S + dz * C) + ez <= t.d / 2 + 6e-3;
  }
  // ---- cabe? com motivos em português
  testa(it, op = {}) {
    const e = this.CAT[it.o];
    if (!e) return { ok: false, motivos: [{ cod: "semcat", txt: "Peça desconhecida." }], colide: [], avisos: [] };
    const mot = [], col = /* @__PURE__ */ new Set(), av = [], { W, D } = this, cx = this.caixa(it), v = env(cx), k = classe(it.o, e), rap = op.rapido, M = (cod, txt) => mot.push({ cod, txt }), R = () => ({ ok: !mot.length, motivos: mot, colide: [...col], avisos: av });
    if (!Number.isFinite(v.x0 + v.z0 + v.y0 + v.x1)) {
      M("numero", "Posição inválida.");
      return R();
    }
    if (it.sobre !== "casa" && (v.x0 < -TOL || v.z0 < -TOL || v.x1 > W + TOL || v.z1 > D + TOL)) M("fora", "Passa " + cm(Math.max(-v.x0, -v.z0, v.x1 - W, v.z1 - D)) + " da parede.");
    if (k === "tapete" || e.apoio === "tapete") {
      if (!rap) {
        for (const f of this.fixos) if (f.giro && dims(e, it.pose)[1] > 0.025 && sat(cx[0], f.cx[0])) av.push({ cod: "tapeteporta", txt: "A " + f.nome + " pode prender no tapete ao abrir." });
      }
      return R();
    }
    const tt = this.tetoEm(it.z);
    if (v.y1 > tt + TOL) M("alto", "Passa " + cm(v.y1 - tt) + " do teto, que está a " + mt(tt) + ".");
    if (v.y0 < -TOL) M("baixo", "Fica " + cm(-v.y0) + " abaixo do piso.");
    if (rap && mot.length) return R();
    const noPar = e.apoio === "parede";
    if (op.solta) ;
    else if (e.apoio === "mesa" || it.sobre && !noPar) {
      const y = it.y || 0, noChao = !it.sobre && y < 0.02 && (NOCHAO.has(k) || e.chaoOk);
      if (!noChao && !this.tampos(it.id).some((t) => (!it.sobre || t.de === it.sobre || t.id === it.sobre) && Math.abs(t.y - y) < 0.012 && this._firme(it, t))) {
        if (y > 0.02 || it.sobre) M("semapoio", "Não tem apoio firme embaixo: parte da peça ficaria no ar.");
        else M("semapoio", "Essa peça precisa ficar sobre um móvel ou no painel.");
      }
    } else if ((e.apoio === "chao" || !e.apoio) && (it.y || 0) > 0.03) M("semapoio", "Essa peça fica no chão.");
    const q = this.quadroLuz();
    if (noPar) {
      const par = this.parede(it), lat = par === "fun" || par === "tras", a = lat ? v.x0 : v.z0, b = lat ? v.x1 : v.z1;
      const dist = { fun: it.z, tras: D - it.z, esq: it.x, dir: W - it.x }[par] - this.recuo(par, lat ? it.x : it.z), rc = this.recuo(par, lat ? it.x : it.z), P = this.painel;
      if (dist > 0.03 && !(P && par === "fun" && dist < P.esp + 0.03)) M("semapoio", "Está solta: precisa encostar na parede.");
      for (const f of this.furos) {
        if (f.parede !== par || Math.abs((f.rec || 0) - rc) > 0.05) continue;
        const o = Math.min(b, f.b + 0.03) - Math.max(a, f.a - 0.03), oy = Math.min(v.y1, (f.y1 ?? 2.1) + 0.03) - Math.max(v.y0, (f.y0 ?? 0) - 0.03);
        if (o > 2e-3 && oy > 2e-3) M("vao", "Cobre " + cm(Math.min(o, b - a)) + " da " + nomeFuro(f) + ".");
      }
      if (q && q.par === par && Math.min(b, q.u + q.w / 2) - Math.max(a, q.u - q.w / 2) > 2e-3 && Math.min(v.y1, q.y + q.h / 2) - Math.max(v.y0, q.y - q.h / 2) > 2e-3) M("quadro", "Tampa o quadro de luz, que precisa ficar livre para desligar numa emergência.");
    } else if (q && e.apoio !== "teto" && v.y1 > q.y - q.h / 2) {
      const p = 0.5, a = q.u - q.w / 2, b = q.u + q.w / 2, y0 = q.y - q.h / 2, y1 = q.y + q.h / 2;
      const g = q.par === "fun" ? reta(a, b, 0, p, y0, y1) : q.par === "tras" ? reta(a, b, D - p, D, y0, y1) : q.par === "esq" ? reta(0, p, a, b, y0, y1) : reta(W - p, W, a, b, y0, y1);
      if (cx.some((c) => cruzaY(c, g) > EPS && sat(c, g))) M("quadro", "Fica na frente do quadro de luz (deixe 50 cm livres).");
    }
    for (const f of this.fixos) {
      if (f.furo && (noPar || e.apoio === "teto") && !f.giro) continue;
      let hit = 0;
      for (const b of cx) for (const g of f.cx) {
        if (cruzaY(b, g) <= EPS) continue;
        const s = sat(b, g);
        if (s && s[0] > hit && s[0] > FURA) hit = s[0];
      }
      if (!hit) continue;
      if (f.furo && !f.giro) {
        const l = this._livreFuro(f.furo, cx);
        if (l >= Math.min(f.furo.passa || 0.6, f.furo.b - f.furo.a - 0.01)) continue;
        M("porta", "Tranca a " + f.nome + ": sobram " + cm(Math.max(0, l)) + " e o mínimo para passar é " + cm(f.furo.passa || 0.6) + ".");
      } else if (f.giro) M("giro", "A " + f.nome + " bate aqui quando abre.");
      else if (f.bloco) M("bloco", "Entra " + cm(hit) + " no " + f.nome + ".");
      else if (f.id === "cortina") M("cortina", "Encosta na cortina e ela não corre (" + cm(hit) + ").");
      else M("painel", "Atravessa o painel (" + cm(hit) + ").");
      col.add(f.id);
    }
    if (rap && mot.length) return R();
    for (const i of this.itens) {
      if (i.id === it.id) continue;
      const c = this._cx(i);
      if (c.cl === "tapete") continue;
      const w = c.en;
      if (w.x0 > v.x1 || w.x1 < v.x0 || w.z0 > v.z1 || w.z1 < v.z0 || w.y0 > v.y1 - EPS || w.y1 < v.y0 + EPS) continue;
      let p = 0, ab = 0;
      for (const b of cx) for (const g of c.cx) {
        if (cruzaY(b, g) <= EPS) continue;
        const s = sat(b, g);
        if (s && s[0] > FURA && s[0] > p) {
          p = s[0];
          ab = b.abre || g.abre;
        }
      }
      if (p) {
        col.add(i.id);
        M("colide", (ab ? "Aberto, bate em “" : "Bate em “") + (this.CAT[i.o].nome || i.o) + "” (" + cm(p) + ").");
        if (rap) break;
      }
    }
    if (!rap && !mot.length) this._avisos(it, v, k, e, av);
    return R();
  }
  // maior largura contínua que sobra numa passagem (faixa de 60 cm à frente dela)
  _livreFuro(f, cx) {
    const lat = f.parede === "fun" || f.parede === "tras", S = [];
    const soma = (b, e) => {
      if (b.y1 < 0.03 || b.y0 > 1.95) return;
      const prof = { fun: e.z0, tras: this.D - e.z1, esq: e.x0, dir: this.W - e.x1 }[f.parede];
      if (prof >= (f.passa || 0.6)) return;
      const a = Math.max(f.a, lat ? e.x0 : e.z0), c = Math.min(f.b, lat ? e.x1 : e.z1);
      if (c > a) S.push([a, c]);
    };
    for (const b of cx) soma(b, env([b]));
    S.sort((a, b) => a[0] - b[0]);
    let m = 0, p = f.a;
    for (const [a, b] of S) {
      m = Math.max(m, a - p);
      p = Math.max(p, b);
    }
    return Math.max(m, f.b - p);
  }
  _avisos(it, v, k, e, A) {
    if ((e.apoio === "chao" || !e.apoio) && e.frente && k !== "cadeira" && k !== "banqueta") {
      const f = this.livreFrente(it);
      if (f < e.frente - 0.02) A.push({ cod: "frente", txt: "Sobram " + cm(f) + " na frente; o confortável é " + cm(e.frente) + "." });
    }
    if (e.apoio !== "teto") for (const t of this.p.tomadas || []) {
      if (!t.bocas) continue;
      const [x, z] = pTom(t, this);
      if (v.y0 < t.y && v.y1 > t.y && x > v.x0 - 0.06 && x < v.x1 + 0.06 && z > v.z0 - 0.05 && z < v.z1 + 0.05) A.push({ cod: "tomada", id: t.id, txt: "Fica na frente da " + (t.nome || "tomada") + ": funciona, mas é ruim de alcançar." });
    }
    if (k === "tv" && this.painel && this.parede(it) === "fun") {
      const w = dims(e, it.pose)[0], G = this.painel.vaoTV;
      if (w > G.w + 0.01 && Math.abs(it.x - this.painel.x) < 0.9) A.push({ cod: "tvlarga", txt: "A TV tem " + mt(w) + " de largura e passa " + cm(w - G.w) + " do painel." });
    }
  }
  // distância livre à frente da peça
  livreFrente(it, max = 3) {
    const [w, h, d] = dims(this.CAT[it.o], it.pose), s = Math.sin(it.r || 0), c = Math.cos(it.r || 0);
    let m = max;
    for (const u of [-0.4, -0.15, 0.15, 0.4]) m = Math.min(m, this.raio(it.x + u * w * c + d / 2 * s, it.z - u * w * s + d / 2 * c, s, c, { y0: 0.12, y1: 1.1, menos: it.id, max }));
    return Math.max(0, m);
  }
  raio(ox, oz, dx, dz, { y0 = 0.05, y1 = 1.9, menos = null, max = 9 } = {}) {
    let m = max;
    if (dx > 1e-6) m = Math.min(m, (this.W - ox) / dx);
    if (dx < -1e-6) m = Math.min(m, -ox / dx);
    if (dz > 1e-6) m = Math.min(m, (this.D - oz) / dz);
    if (dz < -1e-6) m = Math.min(m, -oz / dz);
    const T = (b) => {
      if (b.y1 < y0 || b.y0 > y1) return;
      const px = ox - b.x, pz = oz - b.z;
      let t0 = 0, t1 = m;
      for (const [p, q, h] of [[px * b.c - pz * b.s, dx * b.c - dz * b.s, b.hx], [px * b.s + pz * b.c, dx * b.s + dz * b.c, b.hz]]) {
        if (Math.abs(q) < 1e-9) {
          if (Math.abs(p) > h) return;
          continue;
        }
        let a = (-h - p) / q, c = (h - p) / q;
        if (a > c) [a, c] = [c, a];
        t0 = Math.max(t0, a);
        t1 = Math.min(t1, c);
        if (t0 > t1) return;
      }
      m = Math.min(m, t0);
    };
    for (const i of this.itens) {
      if (menos && (i.id === menos || i.sobre === menos)) continue;
      const c = this._cx(i);
      if (c.cl !== "tapete") c.cx.forEach(T);
    }
    for (const p of this.fixos) if (p.id === "painel" || p.bloco) p.cx.forEach(T);
    return m;
  }
  // ---- posicionar. Encosta o item na parede `par`, na coordenada u ao longo dela
  naParede(it, par, u, y) {
    const e = this.CAT[it.o], [w, h, d] = dims(e, it.pose), { W, D } = this, n = { ...it, r: GIRO[par] }, lat = par === "fun" || par === "tras", L = lat ? W : D;
    u = clamp(u, w / 2 + 3e-3, L - w / 2 - 3e-3);
    let a;
    if (e.apoio === "parede") {
      a = 0;
      n.par = par;
      delete n.sobre;
      y = clamp(y ?? it.y ?? e.y0 ?? 1.4, h / 2 + 0.02, this.teto - h / 2 - 0.01);
      const P = this.painel;
      if (P && par === "fun" && u + w / 2 > P.x - P.w / 2 && u - w / 2 < P.x + P.w / 2 && y + h / 2 > P.y0 - 0.02 && y - h / 2 < P.y0 + P.h) {
        const G = P.vaoTV;
        a = P.esp;
        if (h <= G.y1 - G.y0 + 4e-3) y = clamp(y, G.y0 + h / 2, G.y1 - h / 2);
        if (w <= G.w) u = clamp(u, P.x - G.w / 2 + w / 2, P.x + G.w / 2 - w / 2);
      }
      n.y = y;
    } else a = d / 2 + 0.015 + (par === "tras" && this.cort ? this.cort : 0);
    [n.x, n.z] = par === "fun" ? [u, a] : par === "tras" ? [u, D - a] : par === "esq" ? [a, u] : [W - a, u];
    return n;
  }
  // pousa peça de mesa na superfície mais perto; se não couber de um jeito, tenta deitar, virar ou ir ao chão
  _pousa(it, x, y, z) {
    const e = this.CAT[it.o], T = this.tampos(it.id), k = classe(it.o, e), ps = [it.pose, ...Object.keys(e.poses || {}).filter((p) => p !== it.pose)], C = [];
    ps.forEach((pose, pi) => {
      const b = { ...it, pose };
      if (pose === void 0) delete b.pose;
      delete b.par;
      const [w, h, d] = dims(e, pose);
      for (const t of T) {
        if (h > t.livre - 3e-3 || t.macio && !e.macio) continue;
        [it.r || 0, t.r, t.r + H2, t.r + PI].forEach((r, ri) => {
          const a = r - t.r, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), ex = (w * c + d * s) / 2, ez = (w * s + d * c) / 2;
          if (ex > t.w / 2 + 5e-3 || ez > t.d / 2 + 5e-3) return;
          const dx = x - t.x, dz = z - t.z, K = Math.cos(t.r), S = Math.sin(t.r), l0 = dx * K - dz * S, lz = clamp(dx * S + dz * K, -t.d / 2 + ez, t.d / 2 - ez), lim = Math.max(0, t.w / 2 - ex);
          for (let i = 0; i < 15; i++) {
            const lx = clamp(l0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.12, -lim, lim), nx = t.x + lx * K + lz * S, nz = t.z - lx * S + lz * K;
            C.push([Math.hypot(nx - x, nz - z) + Math.abs(t.y - (y ?? t.y)) + (pi ? 0.03 + pi * 0.01 : 0) + (ri ? 0.03 : 0), { ...b, x: nx, y: t.y, z: nz, r, sobre: t.de }]);
            if (lim === 0) break;
          }
        });
      }
      if (NOCHAO.has(k) || e.chaoOk) {
        const c = Math.abs(Math.cos(it.r || 0)), s = Math.abs(Math.sin(it.r || 0)), ex = (w * c + d * s) / 2, ez = (w * s + d * c) / 2, n = { ...b, x: clamp(x, ex + 3e-3, this.W - ex - 3e-3), z: clamp(z, ez + 3e-3, this.D - ez - 3e-3), y: 0 };
        delete n.sobre;
        C.push([0.7 * Math.abs(y ?? 0) + (y == null ? 0.4 : 0) + (pi ? 0.1 : 0), n]);
      }
    });
    C.sort((a, b) => a[0] - b[0]);
    for (const [, n] of C) if (this.testa(n, { rapido: 1 }).ok) return n;
    return null;
  }
  // o que está em cima acompanha o móvel: devolve os itens de cima já no lugar novo
  cargas(a, d) {
    const R = [], s = (d.r || 0) - (a.r || 0), S = Math.sin(s), C = Math.cos(s), dy = (d.y || 0) - (a.y || 0);
    for (const q of this.itens) if (q.sobre === a.id && q.id !== a.id) {
      const x = q.x - a.x, z = q.z - a.z, n = { ...q, x: d.x + x * C + z * S, z: d.z - x * S + z * C, r: (q.r || 0) + s };
      if (q.y != null) n.y = q.y + dy;
      R.push(n);
    }
    return R;
  }
  // troca o item na lista do estado levando junto o que está em cima
  aplica(d) {
    const a = this.itens.find((i) => i.id === d.id);
    if (!a) return [...this.e.itens, d];
    const M = new Map([[d.id, d], ...this.cargas(a, d).map((q) => [q.id, q])]);
    return this.e.itens.map((i) => M.get(i.id) || i);
  }
  _okCom(it) {
    const a = this.itens.find((i) => i.id === it.id), tem = a && this.itens.some((q) => q.sobre === a.id);
    if (!tem) return (n) => this.testa(n, { rapido: 1 }).ok;
    const fora = /* @__PURE__ */ new Set([a.id, ...this.itens.filter((q) => q.sobre === a.id).map((q) => q.id)]);
    const V = Object.create(this);
    V._c = /* @__PURE__ */ new Map();
    V.itens = this.itens.filter((i) => !fora.has(i.id));
    return (n) => V.testa(n, { rapido: 1 }).ok && this.cargas(a, n).every((q) => V.testa({ ...q }, { rapido: 1, solta: 1 }).ok);
  }
  // arrastar: segue o dedo, cola na parede, desliza no que encontrar e nunca atravessa
  arrasta(it, x, y, z, op = {}) {
    const e = this.CAT[it.o];
    if (!e || !Number.isFinite(x + z)) return it;
    const ok = this._okCom(it), { W, D } = this, d = dims(e, it.pose), k = classe(it.o, e);
    if (e.apoio === "mesa") return this._pousa(it, x, y, z) || it;
    if (e.apoio === "parede") {
      const P = this._perto(x, z), C = [];
      for (const [par, dist] of P) {
        if (dist > P[0][1] + 0.35) continue;
        const u = par === "fun" || par === "tras" ? x : z;
        for (let s2 = 0; s2 <= 1.2; s2 += 0.04) for (const q of s2 ? [1, -1] : [1]) C.push([dist + s2, par, u + q * s2]);
      }
      C.sort((a, b) => a[0] - b[0]);
      for (const [, par, u] of C) {
        const n2 = this.naParede(it, par, u, y ?? it.y);
        if (ok(n2)) return n2;
      }
      return it;
    }
    const s = Math.abs(Math.sin(it.r || 0)), c = Math.abs(Math.cos(it.r || 0)), ex = (d[0] * c + d[2] * s) / 2, ez = (d[0] * s + d[2] * c) / 2;
    if (e.apoio === "teto") {
      const n2 = { ...it, x: clamp(x, ex + 0.02, W - ex - 0.02), z: clamp(z, ez + 0.02, Math.min(this.corte, D) - ez - 0.02), y: this.teto };
      return ok(n2) ? n2 : this._desliza(it, n2, ok);
    }
    const n = { ...it, x: clamp(x, ex + 3e-3, W - ex - 3e-3), z: clamp(z, ez + 3e-3, D - ez - 3e-3), y: 0 };
    if (k === "tapete") return n;
    if (!op.livre) {
      const [par, dist] = this._perto(x, z)[0], lat = par === "fun" || par === "tras";
      if (["sofa", "sofacama", "cama", "rack", "estante", "mesa", "poltrona", "espelho", "fogao", "geladeira", "bancada", "armario", "torre", "bacia", "lavatorio", "lavadora", "guarda"].includes(k) && dist < d[2] / 2 + 0.14) {
        const g = this.naParede(n, par, lat ? x : z);
        if (ok(g)) return g;
      }
      if (dist < (lat ? ez : ex) + 0.12) {
        const g = { ...n }, f = 0.015;
        if (par === "fun") g.z = ez + f;
        else if (par === "tras") g.z = D - ez - f - (this.cort || 0);
        else if (par === "esq") g.x = ex + f;
        else g.x = W - ex - f;
        if (ok(g)) return g;
      }
    }
    return ok(n) ? n : this._desliza(it, n, ok);
  }
  _desliza(it, n, ok) {
    const e = this.CAT[n.o], d = dims(e, n.pose), s = Math.abs(Math.sin(n.r || 0)), c = Math.abs(Math.cos(n.r || 0)), ex = (d[0] * c + d[2] * s) / 2 + 3e-3, ez = (d[0] * s + d[2] * c) / 2 + 3e-3;
    let q = { ...n };
    for (let i = 0; i < 10; i++) {
      const p = this._empurra(q);
      if (!p) break;
      q = { ...q, x: clamp(q.x + p[0], ex, this.W - ex), z: clamp(q.z + p[1], ez, this.D - ez) };
      if (Math.hypot(q.x - n.x, q.z - n.z) > 0.45) break;
      if (ok(q)) return q;
    }
    if (!ok(it)) return it;
    const vai = (a, b) => {
      const L = Math.hypot(b.x - a.x, b.z - a.z), N = Math.max(1, Math.ceil(L / 0.05));
      let u = a;
      for (let i = 1; i <= N; i++) {
        const t = i / N, m = { ...a, x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
        if (!ok(m)) {
          let hi = m;
          for (let k = 0; k < 5; k++) {
            const w = { ...a, x: (u.x + hi.x) / 2, z: (u.z + hi.z) / 2 };
            if (ok(w)) u = w;
            else hi = w;
          }
          return u;
        }
        u = m;
      }
      return u;
    };
    const A = vai(it, n);
    let b1 = vai(A, { ...A, x: n.x });
    b1 = vai(b1, { ...b1, z: n.z });
    let b2 = vai(A, { ...A, z: n.z });
    b2 = vai(b2, { ...b2, x: n.x });
    const X = (q2) => Math.hypot(q2.x - n.x, q2.z - n.z);
    return X(b1) < X(b2) ? b1 : b2;
  }
  _empurra(it) {
    const cx = this.caixa(it);
    let bx = 0, bz = 0, m = FURA;
    const T = (b, g) => {
      if (cruzaY(b, g) <= EPS) return;
      const s = sat(b, g);
      if (s && s[0] > m) {
        m = s[0];
        bx = s[1] * (m + 6e-3);
        bz = s[2] * (m + 6e-3);
      }
    };
    for (const b of cx) {
      for (const f of this.fixos) if (!(f.furo && !f.giro)) for (const g of f.cx) T(b, g);
      for (const i of this.itens) {
        if (i.id === it.id || i.sobre === it.id) continue;
        const c = this._cx(i);
        if (c.cl !== "tapete") for (const g of c.cx) T(b, g);
      }
    }
    return m > FURA ? [bx, bz] : null;
  }
  // lugar válido mais perto do pedido (encosta, gira ou muda de posição se precisar)
  ajusta(it, { perto } = {}) {
    const e = this.CAT[it.o];
    if (!e) return null;
    const x = perto?.x ?? perto?.[0] ?? it.x ?? this.W / 2, z = perto?.z ?? perto?.[2] ?? it.z ?? this.D / 2, y = perto?.y ?? it.y, ok = (n) => this.testa(n, { rapido: 1 }).ok, b = { ...it, x, z, r: it.r || 0, id: it.id || "n" + ++ncont };
    if (e.apoio === "teto") b.y = this.tetoEm(z);
    else if (e.apoio !== "parede" && e.apoio !== "mesa") b.y = 0;
    if ((e.apoio !== "parede" && e.apoio !== "mesa" || it.y != null) && ok(b)) return b;
    if (e.apoio === "mesa") return this._pousa(b, x, y, z);
    const ps = [b.pose, ...Object.keys(e.poses || {}).filter((p) => p !== b.pose && !/abert/.test(p))], com = (p, o) => {
      const n = { ...b, ...o, pose: p };
      if (p === void 0) delete n.pose;
      return n;
    };
    if (e.apoio === "parede") {
      for (const p of ps) {
        let best = null, bd = 1e9;
        for (const par of this.p.paredes || Object.keys(GIRO)) {
          const L = par === "fun" || par === "tras" ? this.W : this.D;
          for (const yy of [y, e.y0, 1.5]) for (let u = 0; u <= L; u += 0.05) {
            const n = this.naParede(com(p, {}), par, u, yy), X = Math.hypot(n.x - x, n.z - z) + (y != null ? Math.abs(n.y - y) * 0.5 : 0);
            if (X < bd && ok(n)) {
              bd = X;
              best = n;
            }
          }
        }
        if (best) return best;
      }
      return null;
    }
    for (const p of ps) {
      let best = null, bd = 1e9;
      for (const q of [0, 1, 3, 2]) for (let R = 0; R <= 3; R += 0.07) {
        if (R + q * 0.08 >= bd) break;
        const N = R ? Math.ceil(R * 2 * PI / 0.14) : 1;
        for (let i = 0; i < N; i++) {
          const a = i / N * 2 * PI, n = com(p, { r: b.r + q * H2, x: x + Math.cos(a) * R, z: z + Math.sin(a) * R });
          if (ok(n)) {
            bd = R + q * 0.08;
            best = n;
            break;
          }
        }
      }
      if (best) return best;
    }
    return null;
  }
  // bons lugares para uma peça do catálogo, do melhor para o pior, cada um com o porquê
  ondeCabe(chave, { max = 8, pose, id = "__novo" } = {}) {
    const e = this.CAT[chave];
    if (!e) return [];
    const k = classe(chave, e), L = [], E = (o) => this.itens.find((i) => i.id !== id && o.has(classe(i.o, this.CAT[i.o]))), tv = E(/* @__PURE__ */ new Set(["tv", "tela"])), sofa = E(SOFA);
    const add = (n, nota, pq) => {
      if (this.testa(n, { rapido: 1 }).ok) L.push({ ...n, nota, porque: pq });
    };
    const olha = (n, q) => q ? (Math.sin(n.r) * (q.x - n.x) + Math.cos(n.r) * (q.z - n.z)) / (Math.hypot(q.x - n.x, q.z - n.z) || 1) : 0;
    const ps = pose ? [pose] : [void 0, ...Object.keys(e.poses || {}).filter((p) => !/abert/.test(p))];
    for (const p of ps) {
      const c = { id, o: chave, r: 0 };
      if (p !== void 0) c.pose = p;
      const [w, h, d] = dims(e, p), pn = p && e.poses[p] ? ", " + (e.poses[p].nome || p) : "";
      if (e.apoio === "mesa") {
        for (const t of this.tampos(id).filter((t2) => !t2.macio || e.macio)) for (const u of [0, -0.33, 0.33, -0.48, 0.48]) {
          const n = this._pousa({ ...c, r: t.r }, t.x + u * t.w * Math.cos(t.r), t.y, t.z - u * t.w * Math.sin(t.r));
          if (n && n.sobre && Math.abs(n.y - t.y) < 0.01) {
            const quente = ["soundbar", "assistente", "umidificador", "sub"].includes(k) && t.fechado;
            L.push({ ...n, nota: 5 - (t.fechado ? 0.5 : 0) - (quente ? 3 : 0) - Math.abs(u) * 0.2, porque: "Sobre: " + t.nome + pn });
          }
        }
        if (NOCHAO.has(k) || e.chaoOk) for (const [x, z] of [[w / 2 + 0.03, d / 2 + 0.03], [this.W - w / 2 - 0.03, d / 2 + 0.03], [w / 2 + 0.03, this.D - d / 2 - 0.25], [this.W - w / 2 - 0.03, this.D - d / 2 - 0.25]]) add({ ...c, x, z, y: 0 }, k === "sub" || k === "planta" ? 6 : 2, "No chão, no canto" + pn);
        continue;
      }
      if (e.apoio === "teto") {
        for (let i = 1; i < 6; i++) for (let j = 1; j < 6; j++) add({ ...c, x: this.W * i / 6, z: Math.min(this.corte, this.D) * j / 6, y: this.teto }, 5 - Math.hypot(i - 3, j - 3) * 0.5, "No teto");
        continue;
      }
      if (k === "tapete") {
        const s = sofa || { x: this.W / 2, z: this.D / 2 };
        for (const r of [0, H2]) {
          const X = (r ? d : w) / 2, Z = (r ? w : d) / 2;
          add({ ...c, r, y: 0, x: clamp(s.x, X, this.W - X), z: clamp(sofa && tv ? (s.z + tv.z) / 2 : s.z, Z, this.D - Z) }, 5, "No centro da conversa");
        }
        continue;
      }
      for (const par of this.p.paredes || Object.keys(GIRO)) {
        const Lg = par === "fun" || par === "tras" ? this.W : this.D;
        for (let u = w / 2; u <= Lg - w / 2 + 1e-3; u += 0.1) {
          if (e.apoio === "parede") {
            const n = this.naParede(c, par, u, k === "ar" ? this.teto - h / 2 - 0.15 : e.y0 ?? (k === "tv" ? 1.35 : 1.5)), np = this.painel && par === "fun" && Math.abs(n.z - this.painel.esp) < 0.01;
            add(n, 4 + (k === "tv" ? 2 * olha(n, sofa) + (np ? 1 - Math.abs(n.x - this.painel.x) : 0) : 0), (np ? "No painel" : "Na " + NOMEP[par]) + pn);
          } else {
            const n = { ...this.naParede(c, par, u), y: 0 };
            add(n, 4 + (SENTAR.has(k) && k !== "cama" ? 2 * olha(n, tv) : 0), "Encostado na " + NOMEP[par] + pn);
          }
        }
      }
      if (e.apoio !== "parede") {
        if (["cadeira", "banqueta", "puff"].includes(k)) for (const n of this.embaixo(c)) L.push({ ...n, nota: 7 });
        for (let x = 0.3; x < this.W; x += 0.4) for (let z = 0.3; z < this.D; z += 0.4) for (const r of [0, H2, PI, -H2]) {
          const n = { ...c, x, z, y: 0, r };
          add(n, (k === "centro" || k === "puff" ? 4.2 : 3) + (SENTAR.has(k) ? 1.5 * olha(n, tv) : 0), "Solto na sala" + pn);
        }
      }
    }
    L.sort((a, b) => b.nota - a.nota);
    const R = [];
    for (const n of L) {
      if (R.length >= max) break;
      if (!R.every((q) => Math.hypot(q.x - n.x, q.z - n.z) > 0.45 || Math.abs((q.y || 0) - (n.y || 0)) > 0.12)) continue;
      const t = this.testa(n);
      if (t.ok) R.push({ ...n, avisos: t.avisos });
    }
    return R;
  }
  // cadeira, banqueta ou pufe que entra embaixo da bancada do painel ou de uma mesa
  vaoEmbaixo() {
    const V = [], P = this.painel;
    if (P) {
      const L = P.caixas.filter((b) => b.d[2] > 0.15 && b.d[0] > 0.4 && b.c[1] - b.d[1] / 2 > 0.3);
      if (L.length) {
        const b = L.reduce((a, q) => q.c[1] - q.d[1] / 2 < a.c[1] - a.d[1] / 2 ? q : a);
        V.push({ nome: "bancada do painel", alt: b.c[1] - b.d[1] / 2, x: P.x + b.c[0], w: b.d[0], d: b.c[2] + b.d[2] / 2, r: 0, painel: 1 });
      }
    }
    for (const i of this.itens) {
      const e = this.CAT[i.o];
      if (classe(i.o, e) !== "mesa" || e.fechada) continue;
      const [w, h, d] = dims(e, i.pose);
      if (h >= 0.6) V.push({ nome: e.nome || "mesa", alt: h - 0.05, x: i.x, z: i.z, w: w - 0.1, d, r: i.r || 0, item: i.id });
    }
    return V;
  }
  embaixo(it) {
    const e = this.CAT[it.o], [w, h, d] = dims(e, it.pose), R = [];
    for (const v of this.vaoEmbaixo()) {
      const s = Math.sin(v.r), c = Math.cos(v.r);
      for (const u of v.painel ? [0, -0.28, 0.28] : [0]) {
        for (let f = 0.02; f <= v.d + 0.03; f += 0.04) {
          const l = v.painel ? d / 2 + f : d / 2 - v.d / 2 + f, n = { ...it, x: v.painel ? v.x + u * v.w : v.x + l * s, z: v.painel ? l : v.z + l * c, y: 0, r: v.r + PI };
          if (this.testa(n, { rapido: 1 }).ok) {
            const ent = Math.max(0, v.d - f);
            if (ent > 0.05) R.push({ ...n, entra: ent, porque: h < v.alt ? "Some embaixo: " + v.nome + " (sobram " + cm(v.alt - h) + " de altura)" : "Entra " + cm(ent) + " embaixo: " + v.nome });
            break;
          }
        }
      }
    }
    return R;
  }
  poses(it) {
    const e = this.CAT[it.o];
    if (!e || !e.poses) return [];
    return Object.entries(e.poses).map(([pose, p]) => {
      const n = { ...it, pose }, t = this.testa(n);
      let a = null;
      if (!t.ok) {
        a = this.ajusta(n, { perto: it });
        if (a && a.pose !== pose) a = null;
      }
      return { pose, nome: p.nome || pose, dim: dims(e, pose), ok: t.ok || !!a, item: t.ok ? n : a, motivo: t.ok ? "" : a ? "Cabe se eu mover um pouco." : t.motivos[0]?.txt || "" };
    });
  }
  // ---- circulação: em cada ponto do piso, a distância até o obstáculo mais perto (pessoa em pé)
  _malha(q, op) {
    const { W, D } = this, nx = Math.round(W / q), nz = Math.round(D / q), qx = W / nx, qz = D / nz, oc = [];
    for (const i of this.itens) {
      const c = this._cx(i);
      if (c.cl === "tapete" || i.id === op.menos) continue;
      for (const b of op.aberto === i.id ? this.caixa({ ...i, aberto: 1 }) : c.cx) if (b.y1 > 0.08 && b.y0 < 1.85) oc.push(b);
    }
    for (const f of this.fixos) if (f.id === "painel" || f.bloco) {
      for (const b of f.cx) if (b.y0 < 1.85) oc.push(b);
    }
    const G = new Float32Array(nx * nz), F = this.furos.filter((f) => f.tipo !== "janela" && !f.rec);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = (i + 0.5) * qx, z = (j + 0.5) * qz;
      let d = 1e9;
      const P = (par, dist, u) => {
        let k = dist;
        for (const f of F) if (f.parede === par && u > f.a && u < f.b) k = Math.hypot(dist, Math.min(u - f.a, f.b - u));
        if (k < d) d = k;
      };
      P("fun", z, x);
      P("tras", D - z, x);
      P("esq", x, z);
      P("dir", W - x, z);
      for (const b of oc) {
        const px = x - b.x, pz = z - b.z, ax = Math.abs(px * b.c - pz * b.s) - b.hx, az = Math.abs(px * b.s + pz * b.c) - b.hz, k = ax > 0 && az > 0 ? Math.hypot(ax, az) : Math.max(ax, az);
        if (k < d) d = k;
      }
      G[j * nx + i] = d;
    }
    return { G, nx, nz, qx, qz };
  }
  // largura do caminho mais folgado entre a entrada principal e cada porta, janela e sofá (malha de 7 cm: erro de uns ±4 cm).
  // `limite`: quem estreita é o próprio vão da porta, não os móveis
  circula(op = {}) {
    const M = this._malha(op.q || 0.07, op), { G, nx, nz, qx, qz } = M, A = [];
    for (const f of this.furos) {
      const m = (f.a + f.b) / 2, p = (f.tipo === "janela" ? (this.cort || 0.05) + 0.3 : f.rec ? 0.36 : 0.04) + (f.rec || 0);
      const c = f.parede === "fun" ? [m, p] : f.parede === "tras" ? [m, this.D - p] : f.parede === "esq" ? [p, m] : [this.W - p, m];
      A.push({ id: f.id, nome: nomeFuro(f), x: c[0], z: c[1], larg: f.tipo === "janela" ? 9 : f.b - f.a, perto: f.tipo === "janela", ent: f.entrada ? 2 : f.tipo === "vao" ? 1 : 0 });
    }
    A.sort((a, b) => b.ent - a.ent);
    for (const i of this.itens) {
      const e = this.CAT[i.o];
      if (SOFA.has(classe(i.o, e)) || classe(i.o, e) === "cama") {
        const d = dims(e, i.pose)[2] / 2 + (op.aberto === i.id && e.abre && !estaAberto(i) ? e.abre.extra : 0) + 0.25;
        A.push({ id: i.id, nome: e.nome || "sofá", x: i.x + Math.sin(i.r || 0) * d, z: i.z + Math.cos(i.r || 0) * d, larg: 9, perto: 1, senta: 1 });
      }
    }
    if (A.length < 2) return { pares: [], pior: null, area: 0 };
    const ic = (x, z) => [clamp(x / qx | 0, 0, nx - 1), clamp(z / qz | 0, 0, nz - 1)];
    const [si, sj] = ic(A[0].x, A[0].z), S = sj * nx + si, B = new Float32Array(nx * nz).fill(-1), N = 50, Q = Array.from({ length: N + 1 }, () => []), bk = (v) => clamp(Math.floor(v / 0.02), 0, N);
    B[S] = Math.max(G[S], 0.01);
    Q[bk(B[S])].push(S);
    for (let k = N; k >= 0; k--) while (Q[k].length) {
      const c = Q[k].pop();
      if (bk(B[c]) !== k) continue;
      const i = c % nx, j = c / nx | 0;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
        const x = i + a, y = j + b;
        if (!a && !b || x < 0 || y < 0 || x >= nx || y >= nz) continue;
        const n2 = y * nx + x, v = Math.min(B[c], G[n2]);
        if (v > 0 && v > B[n2] + 1e-6) {
          B[n2] = v;
          Q[Math.min(k, bk(v))].push(n2);
        }
      }
    }
    const pares = A.slice(1).map((a) => {
      const [i, j] = ic(a.x, a.z);
      let v = B[j * nx + i];
      if (a.perto) for (let y = Math.max(0, j - 3); y <= Math.min(nz - 1, j + 3); y++) for (let x = Math.max(0, i - 3); x <= Math.min(nx - 1, i + 3); x++) v = Math.max(v, B[y * nx + x]);
      return { de: A[0].id, deNome: A[0].nome, para: a.id, nome: a.nome, senta: !!a.senta, vao: Math.min(a.larg, A[0].larg), larg: v <= 0 ? 0 : Math.min(2 * v + Math.min(qx, qz) / 2, a.larg, A[0].larg) };
    });
    let n = 0;
    for (const d of G) if (d > 0) n++;
    const J = new Set(this.furos.filter((f) => f.tipo === "janela").map((f) => f.id)), K = pares.filter((p) => !J.has(p.para) && !p.senta).map((p) => p.larg >= p.vao - 0.06 ? { ...p, larg: Math.max(p.larg, 0.8), limite: true } : p);
    return { pares, sofa: pares.find((p) => p.senta) || null, janela: pares.find((p) => J.has(p.para)) || null, pior: K.length ? K.reduce((a, b) => b.larg < a.larg ? b : a) : null, area: n * qx * qz };
  }
};
function pTom(t, s) {
  return t.parede === "fun" ? [t.x, 0.01] : t.parede === "dir" ? [s.W - 0.01, t.z] : t.parede === "tras" ? [t.x, s.D - 0.01] : t.parede === "esq" ? [0.01, t.z] : [t.x ?? 0, t.z ?? 0];
}
function passaNaPorta(dim, larg, alt = 2.05) {
  const s = dim.slice().sort((a, b) => a - b), l = larg - 0.04, f = l - s[0];
  return { ok: f >= 0 && s[1] <= alt, folga: f, menor: s[0], como: s[0] === dim[2] ? "virada de perfil" : s[0] === dim[1] ? "deitada de lado" : "de frente" };
}

export {
  cm,
  mt,
  sem,
  classe,
  SOFA,
  NOMEP,
  GIRO,
  dims,
  estaAberto,
  Planta,
  pTom,
  passaNaPorta
};
