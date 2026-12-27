import {
  carrega
} from "./c_nucleo_acervo.js";
import {
  CAM,
  Passe
} from "./c_luz_motor.js";
import {
  material
} from "./c_nucleo_shader.js";
import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  Group,
  Matrix4,
  Mesh,
  Sphere,
  Vector3
} from "./c_build_three.module.js";

// v2/js/nucleo/malhaleve.js
var MIN = 200;
var MalhaLeve = class {
  constructor() {
    this.fila = [];
    this.esp = /* @__PURE__ */ new Map();
    this.n = 0;
    this.vai = 0;
    this.w = null;
    this.ligada = false;
    this.mb = 0;
    this.teto = 160;
  }
  liga(url) {
    if (this.ligada) return;
    this.ligada = true;
    this.url = url;
  }
  _abre() {
    if (this.w) return;
    try {
      this.w = new Worker(this.url, { type: "module", name: "malha" });
      this.w.onmessage = (e) => this._volta(e.data);
      this.w.onerror = (e) => {
        console.warn("malha leve parada", e.message || "");
        this.w = null;
        this.ligada = false;
        this.fila.length = 0;
        this.vai = 0;
      };
    } catch {
      this.ligada = false;
    }
  }
  // chamada quando a peça acaba de chegar, com os números ainda na memória. B: pedaços da mesma peça (ou nada)
  pede(o, B) {
    if (!this.ligada || !o.index) return;
    const G2 = (B || [o]).filter((g) => g.index.count / 3 >= MIN);
    if (!G2.length) return;
    const p = o.attributes.position, n = o.attributes.normal, uv = o.attributes.uv, c = (a) => a && [a.array.slice(), a.itemSize, a.normalized], peso = (p.array.byteLength + n.array.byteLength + (uv?.array.byteLength || 0) + G2.reduce((s, g) => s + g.index.array.byteLength, 0)) / 1e6;
    if (this.mb + peso > this.teto) return;
    this.mb += peso;
    this.fila.push({ peso, G: G2.map((g) => new WeakRef(g)), m: { ix: G2.map((g) => g.index.array.slice()), P: c(p), N: c(n), U: c(uv) } });
    this._anda();
  }
  _anda() {
    while (this.vai < 2 && this.fila.length) {
      const q = this.fila.shift();
      this.mb -= q.peso;
      if (!q.G.some((g) => {
        const x = g.deref();
        return x && !x.foi;
      })) continue;
      this._abre();
      if (!this.w) return;
      const id = ++this.n;
      this.esp.set(id, q.G);
      this.vai++;
      const m = q.m;
      this.w.postMessage({ id, ...m }, [...m.ix.map((a) => a.buffer), m.P[0].buffer, m.N[0].buffer, ...m.U ? [m.U[0].buffer] : []]);
    }
    clearTimeout(this.tF);
    if (!this.vai && this.w) this.tF = setTimeout(() => {
      if (!this.vai) {
        this.w?.terminate();
        this.w = null;
      }
    }, 9e3);
  }
  _volta({ id, R }) {
    this.vai--;
    const G2 = this.esp.get(id) || [];
    this.esp.delete(id);
    R.forEach((L, i) => {
      const g = G2[i]?.deref();
      if (!g || g.foi || !L.length) return;
      g.lod = L.map(([ix, e]) => {
        const q = new BufferGeometry();
        q.attributes = g.attributes;
        q.boundingSphere = g.boundingSphere;
        q.boundingBox = g.boundingBox;
        const a = new BufferAttribute(ix, 1);
        a.onUpload(function() {
          this.array = new ix.constructor(0);
        });
        q.setIndex(a);
        q.pai = g;
        return { g: q, e };
      });
      this.n1 = (this.n1 || 0) + 1;
    });
    this.chegou?.();
    this._anda();
  }
  // versão certa para esta distância. px: metros que um pixel cobre a um metro. 'agora' evita que a malha fique trocando na fronteira
  escolhe(g, d, px, esc = 1) {
    const L = g.lod;
    if (!L) return g;
    const m = d * px * esc;
    let r = g;
    for (const l of L) {
      if (l.e < m * (l.g === g.agora ? 1.12 : 1)) r = l.g;
      else break;
    }
    g.agora = r;
    return r;
  }
  solta(g) {
    if (!g.lod) {
      g.foi = true;
      return;
    }
    for (const l of g.lod) {
      l.g.attributes = {};
      l.g.dispose();
    }
    g.lod = null;
    g.foi = true;
  }
};
var malhaLeve = new MalhaLeve();

// v2/js/nucleo/cena.js
var cont = 0;
function caixas(pc, max = 10, n = 14) {
  if (pc.caixas) return pc.caixas;
  const P = pc.P, T = pc.T, V = pc.V || P;
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < V.length; i++) {
    lo[i % 3] = Math.min(lo[i % 3], V[i]);
    hi[i % 3] = Math.max(hi[i % 3], V[i]);
  }
  const d = hi.map((h2, i) => Math.max(h2 - lo[i], 0.01)), m = Math.max(...d) / n;
  const N = d.map((x) => Math.max(1, Math.min(n + 2, Math.round(x / m)))), c = d.map((x, i) => x / N[i]);
  const g = new Uint8Array(N[0] * N[1] * N[2]), id = (i, j, k) => (k * N[1] + j) * N[0] + i;
  const cel = (p, e) => Math.max(0, Math.min(N[e] - 1, Math.floor((p - lo[e]) / c[e])));
  for (let t = 0; t < T.length; t += 3) {
    const a = [0, 1, 2].map((e) => V[T[t] * 3 + e]), b = [0, 1, 2].map((e) => V[T[t + 1] * 3 + e]), q = [0, 1, 2].map((e) => V[T[t + 2] * 3 + e]);
    const L = Math.max(Math.hypot(...a.map((x, i) => x - b[i])), Math.hypot(...a.map((x, i) => x - q[i])), Math.hypot(...b.map((x, i) => x - q[i])));
    const s = Math.max(1, Math.ceil(L / (Math.min(...c) * 0.7)));
    for (let i = 0; i <= s; i++) for (let j = 0; j <= s - i; j++) {
      const u2 = i / s, v = j / s, w2 = 1 - u2 - v;
      const p = [0, 1, 2].map((e) => a[e] * w2 + b[e] * u2 + q[e] * v + ((lo[e] + hi[e]) / 2 - a[e]) * 1e-4);
      g[id(cel(p[0], 0), cel(p[1], 1), cel(p[2], 2))] = 1;
    }
  }
  const h = g.slice();
  for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) {
    if (g[id(i, j, k)]) continue;
    let ok = 0;
    const f = (di, dj, dk) => {
      let x = i + di, y = j + dj, z = k + dk;
      while (x >= 0 && y >= 0 && z >= 0 && x < N[0] && y < N[1] && z < N[2]) {
        if (g[id(x, y, z)]) return 1;
        x += di;
        y += dj;
        z += dk;
      }
      return 0;
    };
    ok = f(1, 0, 0) & f(-1, 0, 0) & f(0, 1, 0) & f(0, -1, 0) & f(0, 0, 1) & f(0, 0, -1);
    if (ok) h[id(i, j, k)] = 1;
  }
  const R = [];
  const u = h;
  for (let q = 0; q < max; q++) {
    let best = null, bv = 0;
    for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) {
      if (!u[id(i, j, k)]) continue;
      const s2 = [i, j, k], e2 = [i, j, k];
      let mud = 1;
      const cheio = (x0, y0, z0, x1, y1, z1) => {
        for (let z = z0; z <= z1; z++) for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (!u[id(x, y, z)]) return 0;
        return 1;
      };
      const ord = [[0, 1, 2], [1, 0, 2], [2, 1, 0]][(i + j + k) % 3];
      while (mud) {
        mud = 0;
        for (const a2 of ord) {
          if (e2[a2] + 1 < N[a2]) {
            const s22 = s2.slice(), e22 = e2.slice();
            s22[a2] = e2[a2] + 1;
            e22[a2] = e2[a2] + 1;
            if (cheio(...s22, ...e22)) {
              e2[a2]++;
              mud = 1;
            }
          }
        }
      }
      const v = (e2[0] - s2[0] + 1) * (e2[1] - s2[1] + 1) * (e2[2] - s2[2] + 1);
      if (v > bv) {
        bv = v;
        best = [s2, e2];
      }
    }
    if (!best || bv < 2 && q > 0) break;
    const [s, e] = best;
    for (let z = s[2]; z <= e[2]; z++) for (let y = s[1]; y <= e[1]; y++) for (let x = s[0]; x <= e[0]; x++) u[id(x, y, z)] = 0;
    const a = s.map((x, i) => lo[i] + x * c[i]), b = e.map((x, i) => lo[i] + (x + 1) * c[i]);
    R.push({ c: a.map((x, i) => (x + b[i]) / 2), h: a.map((x, i) => Math.max(4e-3, (b[i] - x) / 2 - c[i] * 0.12)), v: bv });
  }
  const ce = lo.map((x, i) => (x + hi[i]) / 2);
  pc.esfera = [...ce, Math.hypot(...d) / 2];
  let cm = [0, 0, 0], w = 0;
  if (pc.C) for (let t = 0; t < pc.C.length; t += 3) {
    cm[0] += pc.C[t];
    cm[1] += pc.C[t + 1];
    cm[2] += pc.C[t + 2];
    w++;
  }
  pc.corM = w ? cm.map((x) => x / w) : [0.5, 0.5, 0.5];
  pc.lo = lo;
  pc.hi = hi;
  return pc.caixas = R;
}
var bCache = /* @__PURE__ */ new WeakMap();
var poeBlocos = (g, L) => bCache.set(g, L);
function blocos(g) {
  if (bCache.has(g)) {
    const L2 = bCache.get(g);
    if (L2) {
      for (const h of L2) for (const n in g.attributes) if (h.attributes[n] !== g.attributes[n]) h.setAttribute(n, g.attributes[n]);
    }
    return L2;
  }
  const ix = g.index?.array, nt = ix ? ix.length / 3 : 0;
  if (nt < 5e3) {
    bCache.set(g, null);
    return null;
  }
  const p = g.attributes.position.array, C = new Float32Array(nt * 3);
  for (let i = 0; i < nt; i++) for (let k = 0; k < 3; k++) C[i * 3 + k] = p[ix[i * 3] * 3 + k] + p[ix[i * 3 + 1] * 3 + k] + p[ix[i * 3 + 2] * 3 + k];
  const R = [];
  const corta = (T) => {
    if (T.length <= 3200) {
      R.push(T);
      return;
    }
    const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    for (const t of T) for (let k = 0; k < 3; k++) {
      const v = C[t * 3 + k];
      if (v < a[k]) a[k] = v;
      if (v > b[k]) b[k] = v;
    }
    const d = b.map((x2, k) => x2 - a[k]), e = d[0] >= d[1] && d[0] >= d[2] ? 0 : d[1] >= d[2] ? 1 : 2, m = (a[e] + b[e]) / 2;
    let n = 0;
    for (const t of T) if (C[t * 3 + e] < m) n++;
    if (n < T.length * 0.12 || n > T.length * 0.88) {
      const h = T.length >> 1, o = Float32Array.from(T, (t) => C[t * 3 + e]).sort()[h];
      n = 0;
      for (const t of T) if (C[t * 3 + e] < o) n++;
      if (!n || n === T.length) {
        R.push(T);
        return;
      }
      const x2 = new Uint32Array(n), y2 = new Uint32Array(T.length - n);
      let i2 = 0, j2 = 0;
      for (const t of T) C[t * 3 + e] < o ? x2[i2++] = t : y2[j2++] = t;
      corta(x2);
      corta(y2);
      return;
    }
    const x = new Uint32Array(n), y = new Uint32Array(T.length - n);
    let i = 0, j = 0;
    for (const t of T) C[t * 3 + e] < m ? x[i++] = t : y[j++] = t;
    corta(x);
    corta(y);
  };
  corta(Uint32Array.from({ length: nt }, (_, i) => i));
  const L = R.map((T) => {
    T.sort();
    const I = new ix.constructor(T.length * 3);
    const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9];
    for (let i = 0; i < T.length; i++) for (let k = 0; k < 3; k++) {
      const v = I[i * 3 + k] = ix[T[i] * 3 + k];
      for (let e = 0; e < 3; e++) {
        const q = p[v * 3 + e];
        if (q < a[e]) a[e] = q;
        if (q > b[e]) b[e] = q;
      }
    }
    const h = new BufferGeometry();
    for (const n in g.attributes) h.setAttribute(n, g.attributes[n]);
    h.setIndex(new BufferAttribute(I, 1));
    h.boundingBox = new Box3(new Vector3(...a), new Vector3(...b));
    h.boundingSphere = h.boundingBox.getBoundingSphere(new Sphere());
    return h;
  });
  bCache.set(g, L);
  return L;
}
function emBlocos(me) {
  const B = blocos(me.geometry);
  if (!B) return;
  const cam = me.layers.mask;
  me.layers.mask = 0;
  me.pedacos = B.map((g) => {
    const q = new Mesh(g, me.material);
    q.renderOrder = me.renderOrder;
    q.layers.mask = cam;
    q.dono = me;
    me.add(q);
    return q;
  });
}
var folhaLm = (m, u, g) => {
  const a = m.geometry.attributes.lm.array;
  let x = 0, y = 0;
  for (let i = 0; i < a.length; i += 2) {
    if (a[i] > x) x = a[i];
    if (a[i + 1] > y) y = a[i + 1];
  }
  u.uLs.value.set(g.x, g.y, g.x + x, g.y + y);
};
function solta() {
  this.array = new this.array.constructor(0);
}
function enxuga(me) {
  const g = me.geometry;
  if (!g.propria || g.enxuta) return;
  g.enxuta = true;
  for (const n of ["normal", "uv", "gi", "gw", "ng"]) g.attributes[n]?.onUpload(solta);
}
var Cena = class {
  constructor(rd) {
    this.rd = rd;
    this.luz = rd.luz;
    this.itens = /* @__PURE__ */ new Map();
    this.saindo = /* @__PURE__ */ new Set();
    this.anims = /* @__PURE__ */ new Set();
    this.mov = /* @__PURE__ */ new Map();
    this.precisa = false;
    this.qual = "alta";
    this.extraLuz = [];
    this.sondas = null;
    this.canais = [8, 9, 10, 11, 12];
  }
  // canal de luz só da peça: ligar, apagar, regular e colorir sem recalcular nada
  _canal(it) {
    if (it.canal !== void 0) return it.canal;
    if (!it.estado || it.peca.tela || !it.luzes.some((l) => l.g === 1 || l.g === 5) || !this.canais.length) return it.canal = 0;
    const c = it.canal = this.canais.shift();
    it.g0 = it.luzes.find((l) => l.g === 1 || l.g === 5).g;
    for (const m of it.malhas) {
      const u = m.material.uniforms;
      if (u?.uEg && (u.uEg.value === 1 || u.uEg.value === 5)) u.uEg.value = c;
    }
    return c;
  }
  // quanto a cor e a força escolhidas mudam a luz da peça
  ganho(it) {
    const t = it.tom, l = it.luzes.find((l2) => l2.g === it.g0);
    if (!t) return [1, 1, 1];
    if (!t.cor) return [t.f, t.f, t.f];
    const b = Math.max(...l.c) || 1, y = 0.2126 * l.c[0] * 1.55 + 0.7152 * l.c[1] * 0.95 + 0.0722 * l.c[2] * 0.42, Y = 0.2126 * t.cor[0] * 1.55 + 0.7152 * t.cor[1] * 0.95 + 0.0722 * t.cor[2] * 0.42, k = Math.min(y / Math.max(Y, 0.05), b * 2.2) * t.f;
    return t.cor.map((x, i) => x * k / Math.max(l.c[i], 1e-6));
  }
  // peca: {id?,pc,partes:[{geo,mat:opcoes|nome,lm,camada}],luzes} ; mats: nome->opcoes
  instala(chave, peca, mats = {}, { pos = [0, 0, 0], rot = 0, quat = null } = {}) {
    const gr = new Group();
    gr.matrixAutoUpdate = true;
    gr.position.set(...pos);
    if (quat) gr.quaternion.copy(quat);
    else gr.rotation.y = rot;
    gr.chave = chave;
    const it = { chave, id: chave + "#" + ++cont, peca, sala: this.rd.sala_, g: gr, malhas: [], mats, mundo: new Matrix4(), exato: false };
    const pc = peca.pc ? { ...peca.pc, id: it.id } : null;
    it.pc = pc;
    it.nos = {};
    if (peca.nos) {
      for (const [k, o] of peca.nos) {
        const n = new Group();
        n.name = k;
        it.nos[k] = n;
        const pai = o.pai && peca.nos.get(o.pai);
        n.position.set(...pai ? o.p.map((x, i) => x - pai.p[i]) : o.p);
        n.pos0 = n.position.clone();
        (o.pai && it.nos[o.pai] ? it.nos[o.pai] : gr).add(n);
      }
    }
    for (const p of peca.partes) {
      const op = typeof p.mat === "string" ? mats[p.mat] || mats["*"] || { cor: "#888" } : p.mat;
      const m = op.isMaterial ? op : material(op, p.lm != null);
      const me = new Mesh(p.geo, m);
      me.renderOrder = /^viz_/.test(chave) ? 3 : /^(vaos|piso|teto|fun|dir|tras|esq|rodape)$/.test(chave) ? 2 : 0;
      me.parte = p;
      me.item = it;
      me.layers.set(p.camada || 0);
      if (op.vidro) me.renderOrder = op.ordem ?? 10;
      it.malhas.push(me);
      if (!op.vidro && !op.espelho && !op.vento && !/^cort/.test(chave)) emBlocos(me);
      if (!/^cort/.test(chave) && !peca.aoVivo) enxuga(me);
      (p.no ? it.nos[p.no] : gr).add(me);
      if (op.espelho) {
        me.layers.set(CAM.ESPELHO);
        this.rd.espelhos.push({ m: me, n: op.espelho.n || [0, 0, 1], o: op.espelho.o, plano: op.espelho.plano });
      }
    }
    for (const f of peca.filhos || []) gr.add(f);
    it.luzes = peca.luzes || [];
    if (pc) {
      this._liga(it);
    }
    this.rd.cena.add(gr);
    this.itens.set(chave, it);
    it.aoVivo = peca.aoVivo;
    if (this.duplo) {
      gr.visible = false;
      this.duplo.novos.add(it);
      const E = this.rd.espelhos, meu = (e) => it.malhas.includes(e.m);
      this.duplo.esp.push(...E.filter(meu));
      this.rd.espelhos = E.filter((e) => !meu(e));
    }
    for (const m of it.malhas) if (m.material.uniforms) m.material.uniforms.uMov.value = 1;
    this.rd.mudou = true;
    return it;
  }
  arruma() {
    this.luz.arruma();
    for (const it of [...this.itens.values(), ...this.saindo]) if (it.a && it.pc) this._onde(it);
    this.precisa = true;
  }
  _liga(it) {
    it.a = this.luz.aloca(it.pc);
    this._onde(it);
  }
  _onde(it) {
    const a = it.a;
    for (const m of it.malhas) {
      if (!m.material.uniforms) continue;
      const u = this._u(m);
      if (m.parte.lm != null) {
        const g = a.g[m.parte.lm];
        u.uLm.value.set(g.x, g.y);
        folhaLm(m, u, g);
      } else u.uR0.value = a.r0;
    }
  }
  // devolve à placa de vídeo o que nenhuma peça usa mais: sem isto o programa ia ficando pesado a cada troca. Aos poucos, para não engasgar
  _varre() {
    const V = this.velhas;
    if (!V?.size) return;
    const uso = /* @__PURE__ */ new Set();
    this.rd.cena.traverse((o) => o.geometry && uso.add(o.geometry));
    for (const it of this.itens.values()) it.g?.traverse?.((o) => o.geometry && uso.add(o.geometry));
    let n = 0;
    for (const g of V) {
      V.delete(g);
      if (!uso.has(g)) {
        malhaLeve.solta(g);
        g.dispose();
        if (++n >= 60) break;
      }
    }
    if (V.size) this.tVe = setTimeout(() => this._varre(), 60);
  }
  // troca de projeto inteiro: o de agora continua vivo na tela, em 3D, e o novo é montado escondido; a troca é num quadro só
  abreDuplo() {
    if (this.duplo) return;
    const d = this.duplo = { novos: /* @__PURE__ */ new Set(), velhos: /* @__PURE__ */ new Set(), esp: [], fim: [], gelo: [] }, r = this.rd.r, L = this.luz, ac = r.autoClear;
    const pc = this.rd.pGelo ||= new Passe("layout(location=0) out vec4 a;layout(location=1) out vec4 b;uniform sampler2D x,y;void main(){ivec2 p=ivec2(gl_FragCoord.xy);a=texelFetch(x,p,0);b=texelFetch(y,p,0);}", { x: { value: null }, y: { value: null } });
    r.autoClear = false;
    d.rt = [L.mix, L.mix6].map((m) => {
      const c = m.clone();
      pc.u.x.value = m.textures[0];
      pc.u.y.value = m.textures[1];
      pc.vai(r, c);
      return c;
    });
    r.setRenderTarget(null);
    r.autoClear = ac;
    const T = { tE: d.rt[0].textures[0], tD: d.rt[0].textures[1], tE6: d.rt[1].textures[0], tD6: d.rt[1].textures[1] };
    for (const it of [...this.itens.values(), ...this.saindo]) for (const m of it.malhas) {
      const u = m.material.uniforms;
      if (!u?.tE) continue;
      const o = {}, n = {};
      for (const k in T) {
        o[k] = u[k];
        n[k] = { value: T[k] };
      }
      for (const k of ["uLm", "uLs", "uR0"]) if (u[k]) {
        o[k] = u[k];
        n[k] = { value: u[k].value.clone?.() ?? u[k].value };
      }
      Object.assign(u, n);
      const q = m.material.rapido;
      if (q) Object.assign(q.uniforms, n);
      d.gelo.push([it, m.material, o]);
    }
  }
  // onde a peça escreve o lugar dela na folha: durante a troca, o que está na tela continua lendo da cópia
  _u(m) {
    const u = m.material.uniforms, g = this.duplo?.gelo.find((x) => x[1] === m.material);
    return g ? { ...u, ...g[2] } : u;
  }
  fechaDuplo() {
    const d = this.duplo;
    if (!d) return;
    this.duplo = null;
    for (const [it, m, o] of d.gelo) {
      Object.assign(m.uniforms, o);
      if (m.rapido) Object.assign(m.rapido.uniforms, o);
    }
    for (const it of d.velhos) this.remove(it);
    for (const t of d.rt) t.dispose();
    for (const it of d.novos) if (!it.foi) {
      it.g.visible = true;
    }
    this.rd.espelhos.push(...d.esp.filter((e) => !e.m.item.foi));
    for (const f of d.fim) f();
    this.rd.mudou = true;
    const l = (this.rd.base || this.rd).leve;
    if (l) l.jaVivo = true;
  }
  remove(it) {
    if (it.foi) return;
    if (this.duplo && !this.duplo.novos.has(it)) {
      this.duplo.velhos.add(it);
      if (this.itens.get(it.chave) === it) this.itens.delete(it.chave);
      if (it.pc) {
        this.luz.solta(it.pc.id);
        it.pc = null;
      }
      if (it.canal) {
        this.canais.push(it.canal);
        it.canal = 0;
      }
      return;
    }
    it.foi = true;
    if (it.canal) this.canais.push(it.canal);
    this.rd.cena.remove(it.g);
    if (this.itens.get(it.chave) === it) this.itens.delete(it.chave);
    this.saindo.delete(it);
    this.rd.espelhos = this.rd.espelhos.filter((e) => !it.malhas.includes(e.m));
    for (const m of it.malhas) if (!this.rd.retem(m.material)) m.material.dispose();
    it.g.traverse((o) => {
      if (o.geometry) (this.velhas ||= /* @__PURE__ */ new Set()).add(o.geometry);
    });
    clearTimeout(this.tVe);
    this.tVe = setTimeout(() => this._varre(), 4e3);
    if (it.pc) this.luz.solta(it.pc.id);
    if (it.peca.solta) it.peca.solta();
    this.rd.mudou = true;
  }
  // reaproveita a mesma área de luz (pintura, troca de piso): mesma grade, outra cor
  substitui(chave, peca, mats) {
    const v = this.itens.get(chave);
    const a = v && v.a;
    const igual = a && peca.pc.grades.length === v.pc.grades.length && peca.pc.grades.every((g, i) => g.nu === v.pc.grades[i].nu && g.nv === v.pc.grades[i].nv) && (peca.pc.P?.length || 0) === (v.pc.P?.length || 0);
    const it = this.instala.call({ ...this, _liga: () => {
    }, rd: this.rd, luz: this.luz, itens: this.itens }, chave, peca, mats, { pos: v ? v.g.position.toArray() : [0, 0, 0], quat: v ? v.g.quaternion : null });
    if (igual) {
      it.id = v.id;
      it.pc = { ...peca.pc, id: v.id };
      a.pc = it.pc;
      v.pc = null;
      it.a = a;
      it.herda = true;
      for (const m of it.malhas) {
        const u = m.material.uniforms;
        if (m.parte.lm != null) {
          const g = a.g[m.parte.lm];
          u.uLm.value.set(g.x, g.y);
          folhaLm(m, u, g);
        } else u.uR0.value = a.r0;
        u.uMov.value = 0;
      }
      it.exato = true;
    } else try {
      this._liga(it);
    } catch (e) {
      this.remove(it);
      if (v) this.itens.set(chave, v);
      throw e;
    }
    return [it, v];
  }
  entradas() {
    const L = [];
    if (this.sondas) L.push({ pc: this.sondas, m: new Matrix4() });
    for (const it of this.itens.values()) {
      if (!it.pc || it.semLuz) continue;
      L.push({ pc: it.pc, m: it.alvo || (it.g.updateMatrixWorld(true), it.g.matrixWorld.clone()), it });
    }
    for (const it of this.saindo) if (it.pc) L.push({ pc: it.pc, m: (it.g.updateMatrixWorld(true), it.g.matrixWorld.clone()), it, sai: 1 });
    return L;
  }
  luzes() {
    const L = [...this.extraLuz];
    const v = new Vector3();
    for (const it of this.itens.values()) {
      if (!it.luzes.length) continue;
      const cn = this._canal(it);
      if (it.apagada && !cn) continue;
      const m = it.alvo || (it.g.updateMatrixWorld(true), it.g.matrixWorld);
      const tp = (p) => v.set(...p).applyMatrix4(m).toArray(), td = (p) => {
        const l = Math.hypot(...p);
        v.set(...p).transformDirection(m).multiplyScalar(l);
        return v.toArray();
      };
      for (const l of it.luzes) {
        const q = { ...l, p: tp(l.p), n: td(l.n || [0, -1, 0]) };
        if (cn && (l.g === 1 || l.g === 5)) {
          q.g0 = l.g;
          q.g = cn;
        } else if (it.apagada) continue;
        if (it.tom && l.g === 5) {
          const t = it.tom, b = Math.max(...l.c) || 1;
          if (t.cor) {
            const y = 0.2126 * l.c[0] * 1.55 + 0.7152 * l.c[1] * 0.95 + 0.0722 * l.c[2] * 0.42, Y = 0.2126 * t.cor[0] * 1.55 + 0.7152 * t.cor[1] * 0.95 + 0.0722 * t.cor[2] * 0.42;
            q.c = t.cor.map((x) => x * Math.min(y / Math.max(Y, 0.05), b * 2.2) * t.f);
            if (l.c2) q.c2 = q.c;
          } else {
            q.c = l.c.map((x) => x * t.f);
            if (l.c2) q.c2 = l.c2.map((x) => x * t.f);
          }
        }
        if (l.u) q.u = td(l.u);
        if (l.v) q.v = td(l.v);
        L.push(q);
      }
    }
    const tem = new Set(L.filter((l) => !l.sobra).map((l) => l.g));
    return L.filter((l) => !l.sobra || tem.has(l.g));
  }
  // pede uma nova solução de luz (junta pedidos)
  pede(q = "alta") {
    this.precisa = true;
    this.qual = q;
  }
  _resolve() {
    this.precisa = false;
    const sem = new Set([...this.mov.keys()].map((k) => this.itens.get(k)?.pc?.id).filter(Boolean));
    for (const it of this.saindo) if (it.pc) sem.add(it.pc.id);
    const E = this.entradas();
    this.pend = E.filter((e) => e.it && !e.sai).map((e) => e.it);
    this.luz.resolve(E, this.luzes(), this.qual, sem.size ? sem : null);
  }
  // luz guardada: grava e devolve a solução final, peça por peça, para qualquer posição no atlas
  guardaLuz() {
    const u = this.luz.ult, TW = this.luz.TW, I = [], dono = /* @__PURE__ */ new Map();
    for (const it of this.itens.values()) if (it.canal) dono.set(it.canal, it.chave);
    const L = [...this.itens.values()].filter((i) => i.pc && i.a).map((i) => [i.chave, i.a]);
    const s = this.luz.pecas.get("__sondas");
    if (s) L.push(["__sondas", s]);
    let T = 0;
    for (const [k, a] of L) {
      const g = a.g.map((q) => [q.w, q.h]);
      I.push([k, a.n, g]);
      T += a.n + g.reduce((s2, q) => s2 + q[0] * q[1], 0);
    }
    const G2 = u.usados.map((g) => g > 7 ? [g, dono.get(g) || ""] : [g]), E = new Uint32Array(T * G2.length), D = new Uint32Array(T * G2.length);
    let o = 0;
    const D0 = new Uint32Array(u.D.buffer, u.D.byteOffset, u.D.length);
    for (let j = 0; j < G2.length; j++) for (const [, a] of L) {
      const c = (r, n) => {
        E.set(u.E.subarray(j * u.nR + r, j * u.nR + r + n), o);
        D.set(D0.subarray(j * u.nR + r, j * u.nR + r + n), o);
        o += n;
      };
      if (a.n) c(a.r0, a.n);
      for (const g of a.g) for (let y = 0; y < g.h; y++) c((g.y + y) * TW + g.x, g.w);
    }
    return { I, G: G2, E, D };
  }
  luzPronta({ I, G: G2, E, D }) {
    const lz = this.luz;
    if (lz.erro) return false;
    const A = [], tem = /* @__PURE__ */ new Set();
    for (const [k, n, g] of I) {
      const it = k === "__sondas" ? null : this.itens.get(k);
      if (k !== "__sondas" && !it?.pc) {
        console.warn("luz guardada não serve: falta", k);
        return false;
      }
      const a = it ? it.a : lz.aloca(this.sondas);
      if (a.n !== n || a.g.length !== g.length || a.g.some((q, i) => q.w !== g[i][0] || q.h !== g[i][1])) {
        console.warn("luz guardada não serve: mudou", k, a.n, n, JSON.stringify(a.g.map((q) => [q.w, q.h])), JSON.stringify(g));
        return false;
      }
      A.push(a);
      tem.add(k);
    }
    for (const [k, it] of this.itens) {
      if (it.luzes.length) this._canal(it);
      if (it.pc && !tem.has(k)) return false;
    }
    const us = [];
    for (const [g, k] of G2) {
      const c = !k ? g : this.itens.get(k)?.canal;
      if (!c && c !== 0) {
        console.warn("luz guardada não serve: canal", g, k);
        return false;
      }
      us.push(c);
    }
    this.luzes();
    const En = this.entradas();
    this.pend = En.filter((e) => e.it && !e.sai).map((e) => e.it);
    lz.entrega(En, this.luzes(), A, us, E, D);
    return true;
  }
  // ---- movimento
  comecaMov(chave) {
    const it = this.itens.get(chave);
    if (!it || !it.pc) return;
    it.g.updateMatrixWorld(true);
    if (it.exato) this.luz.solta_(it.pc.id, it.g.matrixWorld);
    caixas(it.pc);
    this.mov.set(chave, it);
    it.exato = false;
    it.alvo = null;
    this.pede("alta");
  }
  fimMov(chave) {
    const it = this.mov.get(chave);
    if (!it) return;
    this.mov.delete(chave);
    it.voltando = true;
    this.pede("alta");
  }
  aoLuz(m, novos) {
    for (const it of this.pend || []) {
      if (this.mov.has(it.chave)) continue;
      if (!it.exato) {
        it.exato = true;
        it.voltando = false;
      }
      if (it.aoNascer) {
        const f = it.aoNascer;
        it.aoNascer = null;
        f();
      }
    }
    this.rd.fraco = true;
  }
  quadro(dt) {
    if (this.precisa && !this.segura && !this.luz.erro) this._resolve();
    for (const it of [...this.itens.values(), ...this.saindo]) {
      const alvo = it.exato && !this.mov.has(it.chave) ? 0 : 1;
      for (const me of it.malhas) {
        const u = me.material.uniforms;
        if (!u || me.parte.lm != null) continue;
        const v = u.uMov.value;
        if (v !== alvo) {
          const p = dt / (alvo ? 0.12 : 0.35);
          u.uMov.value = alvo > v ? Math.min(alvo, v + p) : Math.max(alvo, v - p);
          this.rd.mudou = true;
        }
      }
    }
    const L = [];
    for (const it of this.itens.values()) {
      if (!it.pc || !it.pc.T) continue;
      if (this.mov.has(it.chave) || it.voltando) {
        it.g.updateMatrixWorld(true);
        caixas(it.pc);
        const c = it.pc.esfera;
        const p = new Vector3(c[0], c[1], c[2]).applyMatrix4(it.g.matrixWorld);
        let E = [0, 0, 0];
        for (const n of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, -1]]) {
          const e = this.luz.sonda([p.x, p.y, p.z], n);
          for (let i = 0; i < 3; i++) E[i] += e[i] / 5;
        }
        L.push({ id: it.pc.id, m: it.g.matrixWorld, caixas: it.pc.caixas, esfera: c, cor: it.pc.corM.map((x, i) => x * E[i] * 0.8) });
      }
    }
    if (L.length || this.luz.din.length) this.luz.movendo(L);
    let vivo = this.mov.size > 0;
    for (const a of this.anims) if (!a.quieto) {
      vivo = true;
      break;
    }
    for (const a of [...this.anims]) {
      if (a(dt) === false) this.anims.delete(a);
    }
    this.mini = [];
    this.telaNova = false;
    this.vivos = [...this.mov.values(), ...this.toques || []];
    this.toques = null;
    for (const it of this.itens.values()) {
      if (!it.aoVivo) continue;
      if (this.rd.leve?.itR && !it.peca.tela) {
        it.dtG = Math.min(0.1, (it.dtG || 0) + dt);
        continue;
      }
      const v = it.aoVivo(dt + (it.dtG || 0), it);
      it.dtG = 0;
      if (v === "mini") this.mini.push(it);
      else if (v === "tela") this.telaNova = true;
      else if (v !== false && v !== void 0) {
        vivo = true;
        this.vivos.push(it);
      }
    }
    return vivo;
  }
};
async function doAcervo(id, op = {}) {
  const a = await carrega(id);
  const m = { cor: op.cor ?? (a.cor ? [a.cor[0], a.cor[1], a.cor[2]] : "#fff"), rug: (op.rug ?? 1) * (a.rug ?? 1), met: a.met ?? 0, abo: a.tex, det: op.det, detE: op.detE, detN: op.detN, detA: op.detA, pelo: op.pelo, pernas: op.pernas, suj: op.suj, nor: op.nor, ocl: op.ocl };
  if (a.alfa !== "OPAQUE") m.folha = 1;
  return { id, pc: a.luz, partes: [{ geo: a.geo, mat: m }], luzes: op.luzes || [], dim: a.dim, nome: a.nome };
}

export {
  malhaLeve,
  caixas,
  poeBlocos,
  blocos,
  Cena,
  doAcervo
};
