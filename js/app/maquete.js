import {
  ESP
} from "./c_casa_levanta.js";
import "./c_banco_projetista.js";
import "./c_comodo_hoje.js";
import "./c_pecas_quadro.js";
import "./c_js_catalogo.js";
import "./c_banco_receitas.js";
import "./c_comodo_casca.js";
import "./c_js_superficies.js";
import "./c_sala_casca.js";
import "./c_regras_parede.js";
import "./c_ambientes_indice.js";
import "./c_app_estado.js";
import "./c_regras_encaixe.js";
import "./c_luz_motor.js";
import "./c_pecas_moderno.js";
import "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_fotos.js";
import {
  cortina,
  descreve,
  lugar
} from "./c_app_descreve.js";
import "./c_pecas_vida.js";
import "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import {
  BoxGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  FloatType,
  FrontSide,
  Group,
  HalfFloatType,
  HemisphereLight,
  LinearFilter,
  LinearSRGBColorSpace,
  Mesh,
  MeshStandardMaterial,
  NoBlending,
  NoColorSpace,
  NoToneMapping,
  NormalBlending,
  OrthographicCamera,
  PCFShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Raycaster,
  RepeatWrapping,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  WebGLRenderer
} from "./c_build_three.module.js";
import "./c_luz_wasm.js";
import "./c_casa_planta.js";
import "./c_regras_energia.js";
import "./c_casa_imovel.js";
import "./c_luz_vizinhas.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/app/maquete.js
var PI = Math.PI;
var V3 = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
var Maquete = class {
  constructor(cv, P, { oficina, nome, vai }) {
    Object.assign(this, { cv, P, of: oficina, diz: nome, vai });
    const r = this.r = new WebGLRenderer({ canvas: cv, antialias: false, powerPreference: "high-performance" });
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    r.shadowMap.autoUpdate = false;
    r.toneMapping = NoToneMapping;
    r.outputColorSpace = LinearSRGBColorSpace;
    this.cena = new Scene();
    this.cena.background = new Color("#d9dbdc").convertSRGBToLinear();
    this.C = V3((P.x0 + P.x1) / 2, 0, (P.z0 + P.z1) / 2);
    this.R = Math.hypot(P.x1 - P.x0, P.z1 - P.z0) / 2 + 0.5;
    const luz = (k) => {
      const l = new DirectionalLight("#fff", k), s = l.shadow;
      l.castShadow = true;
      s.mapSize.set(2048, 2048);
      const c = s.camera, R = this.R * 1.12;
      c.left = c.bottom = -R;
      c.right = c.top = R;
      c.near = 0.5;
      c.far = 40;
      s.bias = -5e-4;
      s.normalBias = 0.012;
      this.cena.add(l, l.target);
      l.target.position.copy(this.C);
      return l;
    };
    this.ceu = luz(1);
    this.amb = new HemisphereLight("#ffffff", "#cfc8be", 0.5);
    this.cena.add(this.amb);
    this.cam = new PerspectiveCamera(13, 1, 2, 120);
    this.az = 0;
    this.el = PI / 2 - 1e-3;
    this.azA = 0;
    this.elA = this.el;
    this.k = 1;
    this.n = 0;
    this.tx = new TextureLoader();
    this.tx.setPath("tex/");
    this.cT = /* @__PURE__ */ new Map();
    const q = this.q = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { t: { value: null }, a: { value: 1 }, f: { value: 0 } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: "uniform sampler2D t;uniform float a,f;varying vec2 u;vec3 T(vec3 x){x*=.92;vec3 y=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(y,0.,1.),vec3(1./2.2));}void main(){vec4 c=texture2D(t,u);gl_FragColor=f>.5?vec4(T(c.rgb),1.):vec4(c.rgb,a);}" }));
    this.cq = new Scene();
    this.cq.add(q);
    this.co = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.ro = new ResizeObserver(() => this.tam());
    this.ro.observe(cv);
    this._gestos();
    this.vivo = true;
    this.tam();
    const passo = () => {
      if (!this.vivo) return;
      requestAnimationFrame(passo);
      this.quadro();
    };
    requestAnimationFrame(passo);
  }
  tam() {
    const w = this.cv.clientWidth, h = this.cv.clientHeight;
    if (!w || !h) return;
    const d = Math.min(2, Math.max(1, devicePixelRatio || 1));
    this.r.setPixelRatio(1);
    this.r.setSize(Math.round(w * d), Math.round(h * d), false);
    const X = Math.round(w * d), Y = Math.round(h * d);
    for (const k of ["A", "S"]) this[k]?.dispose();
    const op = { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter };
    this.S = new WebGLRenderTarget(X, Y, op);
    this.A = new WebGLRenderTarget(X, Y, { ...op, type: FloatType, depthBuffer: false });
    if (!this.r.extensions.has("EXT_float_blend")) this.A.texture.type = HalfFloatType;
    this.X = X;
    this.Y = Y;
    this.cam.aspect = X / Y;
    this.n = 0;
  }
  cima() {
    this.elA = PI / 2 - 1e-3;
    this.azA = Math.round(this.azA / (2 * PI)) * 2 * PI;
    this.k = 1;
  }
  inclina() {
    this.elA = 0.95;
    this.azA += 0.55;
  }
  _gestos() {
    const c = this.cv, D = /* @__PURE__ */ new Map();
    c.style.touchAction = "none";
    let mex = 0;
    c.onpointerdown = (e) => {
      D.set(e.pointerId, [e.clientX, e.clientY]);
      c.setPointerCapture(e.pointerId);
      if (D.size === 1) mex = 0;
    };
    c.onpointermove = (e) => {
      const a = D.get(e.pointerId);
      if (!a) return;
      const x = e.clientX - a[0], y = e.clientY - a[1];
      mex += Math.hypot(x, y);
      if (D.size === 1) {
        this.azA -= x * 7e-3;
        this.elA = Math.max(0.62, Math.min(PI / 2 - 1e-3, this.elA + y * 6e-3));
      } else {
        const o = [...D].find(([i]) => i !== e.pointerId)[1], p = Math.hypot(a[0] - o[0], a[1] - o[1]), q = Math.hypot(e.clientX - o[0], e.clientY - o[1]);
        if (p > 4) this._zoom(q / p);
      }
      D.set(e.pointerId, [e.clientX, e.clientY]);
    };
    c.onpointerup = c.onpointercancel = (e) => {
      D.delete(e.pointerId);
    };
    c.addEventListener("wheel", (e) => {
      e.preventDefault();
      this._zoom(Math.exp(-e.deltaY * 12e-4), e);
    }, { passive: false });
    c.ondblclick = (e) => {
      const r = c.getBoundingClientRect(), y = new Raycaster();
      y.setFromCamera(new Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), this.cam);
      const p = y.ray.intersectPlane(new Plane(V3(0, 1, 0), 0), V3());
      const q = p && this.P.R.find((k) => k.amb && p.x > k.x && p.x < k.x + k.W && p.z > k.z && p.z < k.z + k.D);
      if (q) this.vai(q.id);
    };
  }
  _zoom(f) {
    this.k = Math.max(1, Math.min(5, this.k * f));
    this.n = 0;
  }
  // material do jogo traduzido para a luz desta vista
  _tex(nome, esc, troca, cor) {
    const k = nome + esc + troca + cor;
    if (this.cT.has(k)) return this.cT.get(k);
    const t = this.tx.load(nome + ".webp", () => {
      this.n = 0;
    });
    t.wrapS = t.wrapT = RepeatWrapping;
    t.flipY = false;
    t.anisotropy = Math.min(8, globalThis.ANISO || 16);
    t.colorSpace = cor ? SRGBColorSpace : NoColorSpace;
    t.repeat.set(1 / esc[0], 1 / esc[1]);
    if (troca) {
      t.center.set(0, 0);
      t.rotation = PI / 2;
    }
    this.cT.set(k, t);
    return t;
  }
  _mat(o) {
    if (o.isMaterial) return null;
    if (this.cM?.has(o)) return this.cM.get(o);
    const m = new MeshStandardMaterial({ color: o.cor ?? "#ffffff", roughness: Math.max(0.35, o.rug ?? 0.6), metalness: 0, side: o.dupla || o.folha ? DoubleSide : FrontSide });
    if (o.met > 0.5) m.color.lerp(new Color("#b9bcc0"), 0.35);
    if (o.tex) {
      m.map = this._tex(o.tex + "_c", o.esc || [1, 1], false, true);
    }
    const a = o.abo?.alb || o.mapa;
    if (a) {
      m.map = a;
    }
    if (o.vidro) {
      m.transparent = true;
      m.opacity = Math.max(0.1, Math.min(0.35, o.op ?? 0.15));
      m.depthWrite = false;
    }
    if (o.espelho) {
      m.color.set("#aeb6bb");
    }
    if (o.tela) m.color.set("#17191c");
    if (o.emi) {
      m.emissive = new Color(Array.isArray(o.emi) ? "#fff2dc" : "#fff2dc");
      m.emissiveIntensity = 0.35;
    }
    (this.cM ||= /* @__PURE__ */ new Map()).set(o, m);
    return m;
  }
  _peca(p, g, pos, rot) {
    const G = new Group();
    G.position.set(...pos);
    G.rotation.y = rot;
    const N = {};
    for (const [k, o] of p.nos || []) {
      const n = new Group(), pai = o.pai && p.nos.get(o.pai);
      n.position.set(...pai ? o.p.map((x, i) => x - pai.p[i]) : o.p);
      N[k] = n;
      (o.pai && N[o.pai] || G).add(n);
    }
    for (const t of p.partes || []) {
      const op = typeof t.mat === "string" ? p.mats?.[t.mat] || p.mats?.["*"] || { cor: "#888" } : t.mat, m = this._mat(op);
      if (!m) continue;
      const e = new Mesh(t.geo, m);
      e.castShadow = !op.vidro;
      e.receiveShadow = true;
      (t.no && N[t.no] || G).add(e);
    }
    for (const f of p.filhos || []) if (f.isObject3D) {
    }
    g.add(G);
    this.n = 0;
    return G;
  }
  _paredes(c, g) {
    const mt = this.mPa ||= new MeshStandardMaterial({ color: "#e9e7e2", roughness: 0.9 }), mc = this.mCo ||= new MeshStandardMaterial({ color: "#2b2e33", roughness: 0.95 }), H = c.H;
    const cx = (x0, x1, y0, y1, z0, z1) => {
      if (x1 - x0 < 4e-3 || y1 - y0 < 4e-3 || z1 - z0 < 4e-3) return;
      const b = new Mesh(new BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [mt, mt, y1 >= H - 0.01 ? mc : mt, mt, mt, mt]);
      b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      b.castShadow = b.receiveShadow = true;
      g.add(b);
    };
    for (const n of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
      const l = n[0] === 0;
      let e = ESP - 2e-3;
      const at = l ? n[1] < 0 ? c.z : c.z + c.D : n[0] < 0 ? c.x : c.x + c.W, sg = l ? n[1] : n[0];
      for (const o of this.P.R) {
        if (o === c) continue;
        const a0 = l ? c.x : c.z, a1 = a0 + (l ? c.W : c.D), b0 = l ? o.x : o.z, b1 = b0 + (l ? o.W : o.D);
        if (Math.min(a1, b1) - Math.max(a0, b0) < 0.05) continue;
        const k = l ? sg < 0 ? o.z + o.D : o.z : sg < 0 ? o.x + o.W : o.x, g2 = (k - at) * sg;
        if (g2 > 0 && g2 < e + 4e-3) e = g2 - 4e-3;
      }
      const A = l ? c.x : c.z, L = l ? c.W : c.D, O = n[0] < 0 ? c.x - e : n[0] > 0 ? c.x + c.W + 2e-3 : n[1] < 0 ? c.z - e : c.z + c.D + 2e-3, F = c.furos.filter((f) => f.n[0] === n[0] && f.n[1] === n[1]).map((f) => {
        const a = l ? f.p[0] : f.p[1], b = l ? f.q[0] : f.q[1];
        return { a: Math.min(a, b), b: Math.max(a, b), y0: f.y0, y1: f.y1 };
      });
      for (const o of this.P.R) if (o !== c) {
        for (const f of o.furos) if (f.n[0] === -n[0] && f.n[1] === -n[1]) {
          const k = l ? f.p[1] : f.p[0];
          if (k > O - 0.25 && k < O + e + 0.25) {
            const a = l ? f.p[0] : f.p[1], b = l ? f.q[0] : f.q[1];
            F.push({ a: Math.min(a, b), b: Math.max(a, b), y0: f.y0, y1: f.y1 });
          }
        }
      }
      for (let i = F.length; i--; ) if (F[i].b < A + 0.02 || F[i].a > A + L - 0.02) F.splice(i, 1);
      F.sort((p, q) => p.a - q.a);
      const put = (a, b, y0, y1) => l ? cx(a, b, y0, y1, O, O + e - 2e-3) : cx(O, O + e - 2e-3, y0, y1, a, b);
      let u = A - Math.min(e, 0.12);
      for (const f of F) {
        if (f.b <= u) continue;
        put(u, Math.max(u, f.a), 0, H);
        const a = Math.max(u, f.a);
        put(a, f.b, 0, f.y0 || 0);
        put(a, f.b, f.y1, H);
        u = f.b;
      }
      put(u, A + L + Math.min(e, 0.12), 0, H);
    }
  }
  async monta() {
    const T = [];
    let n = 0;
    for (const c of this.P.R) {
      const g = new Group();
      this._paredes(c, this.cena);
      this.cena.add(g);
      if (!c.amb) {
        const p = new Mesh(new PlaneGeometry(c.W, c.D), new MeshStandardMaterial({ color: "#a89f93", roughness: 0.8 }));
        p.rotation.x = -PI / 2;
        p.position.set(c.x + c.W / 2, 1e-3, c.z + c.D / 2);
        p.receiveShadow = true;
        this.cena.add(p);
        continue;
      }
      const o = c.ponto(0, 0);
      g.position.set(o[0], 0, o[1]);
      g.rotation.y = c.rot;
      const { amb, e } = c, lib = amb.lib;
      let ab = { descreve: () => [] };
      const fila = [];
      try {
        const cena = { itens: /* @__PURE__ */ new Map(), anims: /* @__PURE__ */ new Set(), saindo: /* @__PURE__ */ new Set(), rd: { espelhos: [], acorda() {
        } }, pede() {
        }, instala: (k, p, m = {}, { pos = [0, 0, 0], rot = 0 } = {}) => {
          const G = this._peca({ ...p, mats: { ...m, ...p.mats } }, g, pos, rot);
          const it = { chave: k, peca: p, g: G, malhas: [], nos: {}, luzes: [] };
          cena.itens.set(k, it);
          return it;
        } };
        ab = amb.aberturas(cena) || ab;
        ab.descreve ||= () => [];
      } catch (x) {
        console.warn("maquete: portas de", c.id, x.message);
      }
      const pa = { amb, lib, S: amb.S, ab, _erro() {
      }, lugar: (i) => lugar(lib, i), _cortina: (a2, b, k) => cortina(amb, a2, b, k) };
      let L = [];
      try {
        L = descreve(pa, e).filter((d) => d.k !== "teto");
      } catch (x) {
        console.warn("maquete", c.id, x.message);
      }
      fila.push({ k: "vaos", faz: async () => amb.casca.vaos() });
      T.push([c, g, e, [...fila, ...L]]);
      n += L.length + 1;
    }
    let a = 0, t0 = performance.now();
    this.diz(0, n);
    const eChao = (d) => /^(piso|vaos|rodape)/.test(d.k);
    for (const [c, g, e, L] of [...T.map(([c2, g2, e2, L2]) => [c2, g2, e2, L2.filter(eChao)]), ...T.map(([c2, g2, e2, L2]) => [c2, g2, e2, L2.filter((d) => !eChao(d))])]) {
      const pr = this.of?.viva ? this.of.pede(c.amb.id, e, L.filter((d) => d.s).map((d) => d.k), false) : /* @__PURE__ */ new Map();
      for (const d of L) {
        if (!this.vivo) return;
        try {
          const R = pr.get(d.k) ? await pr.get(d.k) : null, p = this.of && d.s ? await this.of.faz(d, R) : await d.faz();
          const Q = d.grupo && Array.isArray(p) ? p.map((q) => Array.isArray(q) ? q[1] : q) : [p];
          for (const q of Q) if (q?.partes) this._peca(q, g, q.pos || d.pos || [0, 0, 0], q.rot || d.rot || 0);
        } catch (x) {
          console.warn("maquete: " + c.id + " " + d.k, x.message);
        }
        a++;
        if (performance.now() - t0 > 24) {
          this.diz(a, n);
          await new Promise((r) => setTimeout(r));
          t0 = performance.now();
        }
      }
    }
    this.diz(n, n);
    this.pronta = true;
    this.n = 0;
  }
  quadro() {
    if (!this.X) return;
    const da = this.azA - this.az, de = this.elA - this.el, mv = Math.abs(da) + Math.abs(de) > 6e-4;
    if (mv) {
      this.az += da * 0.22;
      this.el += de * 0.22;
      this.n = 0;
    }
    const lim = this.pronta ? 160 : 3;
    if (this.n >= lim) return;
    const { r, cam, P } = this;
    const W = P.x1 - P.x0 + 0.5, D = P.z1 - P.z0 + 0.5, t = Math.tan(cam.fov * PI / 360), s = Math.abs(Math.sin(this.az)), c = Math.abs(Math.cos(this.az)), w = W * c + D * s, h = (W * s + D * c) * Math.sin(this.el) + 2.6 * Math.cos(this.el), dist = Math.max(h / 2 / t, w / 2 / t / cam.aspect) / this.k + 2.6;
    const u = V3(Math.sin(this.az) * Math.cos(this.el), Math.sin(this.el), Math.cos(this.az) * Math.cos(this.el));
    cam.position.copy(this.C).addScaledVector(u, dist);
    cam.up.set(-Math.sin(this.az), this.el > 1.5 ? 0 : 1, -Math.cos(this.az));
    if (this.el <= 1.5) cam.up.set(0, 1, 0);
    cam.lookAt(this.C.x, this.el > 1.5 ? 0 : 0.4, this.C.z);
    const i = this.n + 1, H = (k, b) => {
      let f = 1, q = 0;
      while (k > 0) {
        f /= b;
        q += f * (k % b);
        k = Math.floor(k / b);
      }
      return q;
    }, jx = H(i, 2) - 0.5, jy = H(i, 3) - 0.5;
    cam.setViewOffset(this.X, this.Y, jx, jy, this.X, this.Y);
    const sol = i % 3 === 1, a = 2 * PI * H(i, 5), z = H(i, 7), d = sol ? V3(-0.42 + 0.07 * Math.cos(a) * z, 1, -0.55 + 0.07 * Math.sin(a) * z) : V3(Math.sqrt(z * 0.96) * Math.cos(a), Math.sqrt(1 - z * 0.96), Math.sqrt(z * 0.96) * Math.sin(a));
    d.normalize();
    const mov = mv || this.n === 0;
    this.ceu.color.set(sol ? "#fff0da" : "#eef4ff");
    this.ceu.intensity = sol ? 4.4 : 4.7;
    this.ceu.position.copy(this.C).addScaledVector(d, 18);
    this.amb.intensity = 1.5;
    r.shadowMap.needsUpdate = true;
    r.setRenderTarget(this.S);
    r.render(this.cena, cam);
    const m = this.q.material;
    m.uniforms.f.value = 0;
    m.uniforms.t.value = this.S.texture;
    m.uniforms.a.value = 1 / i;
    m.transparent = true;
    m.blending = i === 1 ? NoBlending : NormalBlending;
    r.autoClear = false;
    r.setRenderTarget(this.A);
    r.render(this.cq, this.co);
    m.uniforms.f.value = 1;
    m.uniforms.t.value = this.A.texture;
    m.blending = NoBlending;
    r.setRenderTarget(null);
    r.render(this.cq, this.co);
    r.autoClear = true;
    this.n = i;
  }
  solta() {
    this.vivo = false;
    this.ro.disconnect();
    const g = /* @__PURE__ */ new Set();
    this.cena.traverse((o) => {
      if (o.geometry && !g.has(o.geometry)) {
        g.add(o.geometry);
        o.geometry.dispose();
      }
    });
    for (const m of this.cM?.values() || []) m.dispose();
    for (const t of this.cT.values()) t.dispose();
    this.A?.dispose();
    this.S?.dispose();
    this.r.dispose();
    this.r.forceContextLoss();
  }
};
export {
  Maquete
};
