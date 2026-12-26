import {
  naParedeEscolhida,
  parecer,
  paredes
} from "./c_regras_parede.js";
import {
  ABERTO,
  COMODOS,
  carrega,
  usaImovel
} from "./c_ambientes_indice.js";
import {
  Painel,
  el
} from "./c_app_ui.js";
import {
  coloca,
  mesmaVez
} from "./c_regras_colocar.js";
import {
  Memoria,
  casa,
  copia,
  guardaCasa,
  mescla,
  novoId,
  trocaCasa,
  vazio
} from "./c_app_estado.js";
import {
  NOMEP,
  Planta
} from "./c_regras_encaixe.js";
import {
  pulso
} from "./c_app_pulso.js";
import {
  Cena,
  blocos,
  poeBlocos
} from "./c_nucleo_cena.js";
import {
  Passe,
  Render,
  entre
} from "./c_luz_motor.js";
import {
  adianta,
  limpaAcervo,
  releAcervo
} from "./c_nucleo_acervo.js";
import {
  corLed,
  tocador
} from "./c_pecas_moderno.js";
import "./c_pecas_marcas.js";
import {
  contas
} from "./c_nucleo_tecido.js";
import "./c_pecas_fotos.js";
import {
  cortina,
  descreve,
  lugar
} from "./c_app_descreve.js";
import "./c_pecas_vida.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import {
  FS,
  G,
  aviso,
  chegou,
  limpaTexturas,
  linear,
  releTexturas,
  texturasProntas,
  translucida
} from "./c_nucleo_shader.js";
import {
  cargas,
  cargasDe
} from "./c_app_corrente.js";
import {
  AddEquation,
  BackSide,
  Box3,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Camera,
  ConstantAlphaFactor,
  CustomBlending,
  DataUtils,
  DoubleSide,
  FloatType,
  FrontSide,
  Frustum,
  GLSL3,
  Group,
  HalfFloatType,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix3,
  Matrix4,
  Mesh,
  NearestFilter,
  NoBlending,
  NoColorSpace,
  OneFactor,
  OneMinusConstantAlphaFactor,
  OneMinusDstAlphaFactor,
  OneMinusSrcAlphaFactor,
  PerspectiveCamera,
  Plane,
  Quaternion,
  RawShaderMaterial,
  Ray,
  Raycaster,
  RedFormat,
  Scene,
  Sphere,
  Texture,
  UnsignedByteType,
  Vector2,
  Vector3,
  Vector4,
  WebGLCubeRenderTarget,
  WebGLRenderTarget,
  ZeroFactor,
  three_module_exports
} from "./c_build_three.module.js";
import "./c_luz_wasm.js";
import {
  CASA,
  usaPlanta
} from "./c_casa_planta.js";
import {
  CIRC,
  REGISTROS,
  circuito,
  comEnergia,
  ligado,
  motivo,
  quemFechou,
  registroDe,
  temAgua
} from "./c_regras_energia.js";
import {
  gPonto,
  pega,
  vaosDe
} from "./c_casa_imovel.js";
import "./c_luz_vizinhas.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/app/tel.js
var D = { estilos: "M4 5h16v11H4zM8 20h8M4 12l4-3 4 3 3-2 5 3", pecas: "M4 12V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 12h3v3h12v-3h3v6H3zM6 18v2M18 18v2", paredes: "M4 5h16v14H4zM4 9.7h16M4 14.3h16M10 5v4.7M15 9.7v4.6M9 14.3V19", piso: "M3 17 9 7h6l6 10zM12 7v10M7 10.500h10", teto: "M3 6h18l-4 5H7zM12 11v3M9.500 17a2.500 2.500 0 0 1 5 0z", painel: "M5 4v16M9 4v16M13 4v16M17 4v16M3 4h18M3 20h18", cortina: "M3 4h18M5 4c0 7 0 10-1 16h6c0-6-1-9 0-16M19 4c0 7 0 10 1 16h-6c0-6 1-9 0-16", portas: "M6 20V4h12v16M4 20h16M14.500 12h.01", luz: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.7.5 1 1.300 1 2.100h5c0-.8.3-1.600 1-2.100A6 6 0 0 0 12 3z", energia: "M13 3 5 14h6l-1 7 8-11h-6z", dicas: "M12 8h.01M11 12h1v5h1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", casa: "M3.500 11 12 4l8.500 7M6 9.500V20h12V9.500M10 20v-5.500h4V20", pincel: "M14 4l6 6-8 8H6v-6zM12 6l6 6M4 21h16", obra: "m14 6 4 4M4.500 19.500l8.700-8.700M12 4.500c3-1.800 6-1 8 1l-3.200 5.200-6.300-2.300z", mais: "M4 7h16M4 12h16M4 17h16", volta: "M15 5l-7 7 7 7", x: "M6 6l12 12M18 6 6 18" };
var icone = (k) => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("aria-hidden", "true");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", D[k] || D.dicas);
  s.append(p);
  return s;
};
var NOME = { pecas: "Móveis", estilos: "Prontos", portas: "Portas", dicas: "Dicas" };
function telefone({ app, painel, cam, palco, vaiPara, comodos, amb, reforma, escolhe, avisa, volta360 }) {
  const $2 = (i) => document.getElementById(i), mq = () => innerWidth < 900 || innerHeight < 520;
  const B = (k, t, f, id) => el("button", { id, onclick: f }, icone(k), el("span", { textContent: t }));
  const T2 = { get on() {
    return app.classList.contains("tel");
  }, modo: "casa" };
  const bC = B("casa", "Sala", () => modo("comodos"), "t-com");
  const barra = el("nav", { id: "barra", "aria-label": "Menu principal" }, bC, B("pincel", "Decorar", () => modo("lista")), B("obra", "Reformar", () => {
    modo("casa");
    reforma();
  }), B("mais", "Mais", () => modo("menu")));
  const tit = el("b"), vol = el("button", { class: "ti", "aria-label": "Voltar", onclick: () => modo("lista") }, icone("volta")), cab = el("div", { id: "t-cab" }, vol, tit, el("button", { class: "ti", "aria-label": "Fechar", onclick: () => modo("casa") }, icone("x")));
  const lista = el("div", { id: "t-lista" }), folha = el("div", { id: "t-folha" }), veu = el("div", { id: "t-veu", onclick: () => modo("casa") });
  $2("doca").prepend(cab);
  $2("cab").after(lista);
  $2("palco").append(veu, folha, barra);
  function modo(m, k) {
    T2.modo = m;
    $2("aviso").classList.remove("on");
    app.dataset.modo = m;
    const ab = m !== "casa";
    if (!T2.on) return;
    if (ab && m !== "decorar" && !$2("peca").hidden) escolhe(null);
    $2("menu").hidden = true;
    if (m === "lista") {
      vol.hidden = true;
      tit.textContent = "O que você quer mudar?";
      lista.replaceChildren(...painel.T.map(([q, n]) => B(q, NOME[q] || n, () => abre3(q))));
    }
    if (m === "decorar") {
      vol.hidden = false;
      tit.textContent = painel.T.find((q) => q[0] === (k || painel.at))?.[1] || "Decorar";
    }
    if (m === "comodos") folha.replaceChildren(el("div", { class: "t-c" }, el("b", { textContent: "Ir para" }), el("button", { class: "ti", "aria-label": "Fechar", onclick: () => modo("casa") }, icone("x"))), el("div", { class: "t-g" }, comodos().map((c) => el("button", { textContent: c.nome, "aria-pressed": String(c.id === amb().id), onclick: () => {
      modo("casa");
      if (c.id !== amb().id) vaiPara(c.id);
    } }))), el("b", { class: "t-s", textContent: "Ver de outro ponto" }), el("div", { class: "t-g" }, (amb().proj.vistas || []).map((v) => el("button", { textContent: v.nome, onclick: () => {
      modo("casa");
      cam.olha(v.p, v.a);
    } })), el("button", { textContent: "Girar 360°", onclick: () => {
      modo("casa");
      volta360();
    } })));
    if (m === "menu") {
      $2("b-menu").click();
      const M = $2("menu");
      M.prepend(el("div", { class: "t-c" }, el("b", { textContent: "Mais opções" }), el("button", { class: "ti", "aria-label": "Fechar", onclick: () => modo("casa") }, icone("x"))));
      M.scrollTop = 0;
    }
    mede();
  }
  const abre3 = (k) => {
    ori(k);
    modo("decorar", k);
  };
  T2.abre = abre3;
  T2.casa = () => T2.on && modo("casa");
  const ori = painel.abre.bind(painel);
  let quieto = false;
  painel.abre = (k, q) => {
    ori(k);
    if (T2.on && !quieto && !q) modo("decorar", k);
  };
  const ent = painel.entra.bind(painel);
  painel.entra = (...a) => {
    quieto = true;
    try {
      ent(...a);
    } finally {
      quieto = false;
    }
    T2.sala();
    T2.casa();
  };
  T2.sala = () => {
    const n = comodos().find((c) => c.id === amb().id)?.nome || "Cômodos";
    bC.lastChild.textContent = n.length > 11 ? "Cômodos" : n;
  };
  const pc = $2("peca");
  new MutationObserver(() => {
    if (!T2.on || pc.hidden || pc.querySelector(".t-mais")) return mede();
    const n = pc.querySelector(".nome"), ac2 = pc.querySelector(":scope>.acoes"), r = [...pc.children].filter((x) => x !== n && x !== ac2);
    pc.classList.toggle("tudo", !!pc.aberta);
    if (ac2 && r.length) {
      const b = el("button", { class: "t-mais", textContent: pc.aberta ? "Menos opções" : "Mais opções", onclick: () => {
        pc.aberta = !pc.aberta;
        pc.classList.toggle("tudo", pc.aberta);
        b.textContent = pc.aberta ? "Menos opções" : "Mais opções";
        mede();
      } });
      ac2.append(b);
    }
    mede();
  }).observe(pc, { childList: true, attributes: true, attributeFilter: ["hidden"] });
  let ro = null;
  const mede = () => {
    const V2 = [$2("raiox"), pc, barra, $2("doca")], q = V2.find((x) => x && !x.hidden && x.offsetHeight && getComputedStyle(x).visibility !== "hidden");
    const deitado = innerHeight < 520;
    app.style.setProperty("--baixo", (T2.on && q && !(deitado && q === $2("doca")) ? q.offsetHeight : 0) + "px");
  };
  ro = new ResizeObserver(mede);
  for (const x of [pc, barra, $2("doca")]) ro.observe(x);
  new MutationObserver(() => {
    const x = $2("raiox");
    if (x && !x.t) {
      x.t = 1;
      ro.observe(x);
      const d = x.querySelector(".dois");
      if (T2.on) {
        modo("casa");
        d?.prepend(el("button", { textContent: "Correntes", onclick: (e) => {
          const v = x.classList.toggle("mais");
          e.currentTarget.textContent = v ? "Menos" : "Correntes";
          mede();
        } }));
      }
    }
    mede();
  }).observe($2("palco"), { childList: true });
  const ajusta = () => {
    const v = mq();
    if (v === T2.on) return mede();
    app.classList.toggle("tel", v);
    app.classList.remove("livre");
    modo("casa");
    T2.sala();
    mede();
  };
  addEventListener("resize", ajusta);
  ajusta();
  T2.anda = (p, x, y) => {
    const m = el("i", { class: "t-ir", style: { left: x + "px", top: y + "px" } });
    $2("palco").append(m);
    setTimeout(() => m.remove(), 700);
    cam.vaiAte(p.x, p.z);
  };
  T2.dica = () => {
    if (!T2.on) return;
    try {
      if (localStorage.getItem("dica-tel")) return;
      localStorage.setItem("dica-tel", "1");
    } catch {
    }
    avisa("Arraste para olhar. Toque no chão para andar até lá.");
  };
  T2.vai = modo;
  return T2;
}

// v2/js/nucleo/memoria.js
var BY = { ng: 1 };
function pesa(quartos) {
  const por = /* @__PURE__ */ new Map(), T2 = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set(), todas = /* @__PURE__ */ new Set();
  let geo = 0;
  for (const [id, R2] of quartos) {
    let g = 0;
    const t = /* @__PURE__ */ new Set();
    R2.rd.cena.traverse((o) => {
      const q = o.geometry;
      if (q && o.material) {
        for (const n in q.attributes) {
          const a = q.attributes[n];
          if (A.has(a)) continue;
          A.add(a);
          g += a.count * a.itemSize * (BY[n] || 4);
        }
        if (q.index && !A.has(q.index) && !o.pedacos) {
          A.add(q.index);
          g += q.index.count * 4;
        }
      }
      const u = o.material?.uniforms;
      if (u) for (const k in u) {
        const v = u[k]?.value;
        if (v?.isTexture) {
          todas.add(v);
          if (v.casa) t.add(v);
        }
      }
    });
    let x = 0;
    for (const v of t) if (!T2.has(v)) {
      T2.add(v);
      x += (v.image?.width || 0) * (v.image?.height || 0) * 5.33;
    }
    geo += g;
    por.set(id, (g + x) / 1e6);
  }
  let tx = 0;
  for (const v of T2) tx += (v.image?.width || 0) * (v.image?.height || 0) * 5.33;
  return { total: (geo + tx) / 1e6, por, usadas: T2, todas };
}
function limite(cel, semPlaca = false) {
  const R2 = navigator.deviceMemory || (cel && !(devicePixelRatio >= 3 && Math.max(screen.width, screen.height) >= 840) ? 4 : 8);
  let m = cel ? R2 <= 4 ? 600 : 950 : semPlaca ? (
    /* sem placa de vídeo, tudo mora na memória do computador */
    R2 <= 2 ? 380 : R2 <= 4 ? 600 : 1100
  ) : R2 <= 4 ? 900 : 2600;
  try {
    const c = +localStorage.getItem("casa-mem") || 0;
    if (sessionStorage.getItem("casa-viva") === "1") {
      const n = Math.max(cel ? 260 : 500, (c || m) * 0.6);
      localStorage.setItem("casa-mem", Math.round(n));
      m = n;
    } else if (c) m = Math.min(m, c * 1.15);
    sessionStorage.setItem("casa-viva", "1");
    addEventListener("pagehide", () => sessionStorage.removeItem("casa-viva"));
    addEventListener("pageshow", () => sessionStorage.setItem("casa-viva", "1"));
  } catch {
  }
  return m;
}
var faxina = (quartos, idade = 45e3) => {
  for (const R2 of quartos.values()) if (R2.palco?.fazendo > 0 || R2.palco?.montando || R2.palco?.cena.segura) return 0;
  const P = pesa(quartos);
  limpaAcervo(P.todas, idade);
  return limpaTexturas(P.usadas, idade);
};

// v2/js/app/anda.js
function conv(id, g = 0) {
  const c = CASA.find((q) => q.id === id);
  if (!c) return null;
  const o = gPonto(0, 0, c.W, c.D, g), f = (x, z) => {
    const p = gPonto(x, z, c.W, c.D, g);
    return [p[0] - o[0], p[1] - o[1]];
  }, ex = f(1, 0), ez = f(0, 1);
  return { ida: ([x, z]) => {
    const a = x - o[0], b = z - o[1];
    return [c.x + a * ex[0] + b * ex[1], c.z + a * ez[0] + b * ez[1]];
  }, volta: ([X, Z]) => {
    const a = X - c.x, b = Z - c.z;
    return [o[0] + a * ex[0] + b * ez[0], o[1] + a * ex[1] + b * ez[1]];
  }, dirIda: ([x, z]) => [x * ex[0] + z * ex[1], x * ez[0] + z * ez[1]], dirVolta: ([X, Z]) => [X * ex[0] + Z * ez[0], X * ex[1] + Z * ez[1]] };
}
function passagens(amb) {
  const { W, D: D2, furos = [] } = amb.proj, c = conv(amb.id, amb.giro), R2 = [];
  if (!c) return R2;
  for (const f of furos) {
    if (f.tipo === "janela" || f.tipo === "vao" && amb.anexo || (f.y0 || 0) > 0.1 || f.y1 < 1.7 || f.b - f.a < 0.5) continue;
    const u = (f.a + f.b) / 2, r = (f.rec || 0) - 0.42, p = f.parede === "fun" ? [u, r] : f.parede === "tras" ? [u, D2 - r] : f.parede === "esq" ? [r, u] : [W - r, u], [X, Z] = c.ida(p);
    const o = CASA.find((q) => q.id !== amb.id && X > q.x - 0.05 && X < q.x + q.W + 0.05 && Z > q.z - 0.05 && Z < q.z + q.D + 0.05);
    const porta = Object.keys(amb.portas || {}).find((k) => amb.saidas?.[o?.id]?.porta === k || k === f.id) || null;
    R2.push({ parede: f.parede, a: f.a, b: f.b, rec: f.rec || 0, para: o?.id || null, porta, e: amb.S.e || 0.13 });
  }
  return R2;
}
function direcional(cam, onde) {
  const k = el("i"), b = el("div", { id: "andar", role: "group", "aria-label": "Andar: segure e arraste", title: "Segure e arraste para andar" }, k);
  let id = null;
  const R2 = 34, mexe = (e) => {
    const r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, l = Math.hypot(x, y), q = Math.min(1, l / R2) / (l || 1);
    cam.joy = [x * q, -y * q];
    k.style.transform = `translate(${x * q * 22}px,${y * q * 22}px)`;
  }, solta = (e) => {
    if (id !== null && e && e.pointerId !== id) return;
    id = null;
    cam.joy = null;
    k.style.transform = "";
    b.classList.remove("on");
  };
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    id = e.pointerId;
    b.setPointerCapture?.(id);
    b.classList.add("on");
    mexe(e);
  });
  b.addEventListener("pointermove", (e) => {
    if (e.pointerId === id) mexe(e);
  });
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(t, solta);
  b.addEventListener("contextmenu", (e) => e.preventDefault());
  onde.append(b);
  return b;
}

// v2/js/app/umidade.js
var vai = (a, b, dt, sobe, desce) => a + (b - a) * (1 - Math.exp(-dt / (b > a ? sobe : desce)));
var Umidade = class {
  constructor(palco) {
    this.palco = palco;
    this.zera();
  }
  zera() {
    this.m = [0, 0, 0, 0];
    this.t = 0;
    this.q = "";
    this.est = null;
    this.palco.rd.U.uMo.value.set(0, 0, 0, 0);
    this.palco.rd.U.uMoC.value.set(0, 0, 0, 0);
    this.palco.rd.U.uRalo.value.set(0, 0, 0, 0);
    this.es = 0;
  }
  passo(dt) {
    const P = this.palco, I = P.cena.itens;
    let d = null, box = null;
    for (const it of I.values()) {
      const c2 = P.lib.CAT[it.estado?.o]?.classe;
      if (c2 === "chuveiro" && (!d || it.peca.on)) d = it;
      if (c2 === "box") box = it;
    }
    if (!d) {
      if (this.q) this.zera();
      this.quente = 0;
      return;
    }
    const on = !!d.peca.on, e = P.estado.itens.find((i) => i.id === d.chave) || d.estado || {}, gelada = e.tq === 2 || P.semForca?.(d), q = this.quente = on ? gelada ? 0 : e.tq === 1 ? 0.45 : 1 : 0, fria = on && gelada, m = this.m;
    if ("alvoT" in d.peca) {
      d.peca.alvoT = !on || gelada ? 23 : e.tq === 1 ? 33 : 39;
      d.peca.tq = e.tq || 0;
    }
    const ab = box ? box.peca.aberta ? box.peca.aberta() : 0.55 : 1, ar = Math.max(0, ...Object.values(P.ab?.v || {}).map(Number).filter(Number.isFinite));
    m[0] = vai(m[0], Math.max(0, q * (1 - 0.45 * ar) * (box ? 1 - 0.25 * ab : 0.8)), dt, 17 / (0.4 + 0.6 * q), fria ? 7 : ar > 0.2 ? 9 : 20);
    m[1] = vai(m[1], on ? 1 : 0, dt, 7, 75);
    m[2] = vai(m[2], on ? 1 : 0, dt, 2.2, 60);
    m[3] = vai(m[3], on ? Math.min(1, ab * 1.05) : 0, dt, 9, 80);
    for (let i = 0; i < 4; i++) if (m[i] < 3e-3) m[i] = 0;
    this.t += dt * (on ? 1 : this.es > 0.02 ? 0.35 + 0.65 * this.es : m[1] > 0.35 ? 0.35 * (m[1] - 0.35) : 0);
    const g = d.g, s = Math.sin(g.rotation.y), c = Math.cos(g.rotation.y), x = g.position.x + s * 0.36, z = g.position.z + c * 0.36;
    if (box) {
      const b = box.cxU ??= P.centro(box.chave).b;
      this.palco.rd.U.uMoB.value.set(b.min.x - 0.05, b.min.z - 0.05, b.max.x - 0.05, b.max.z - 0.05);
    } else this.palco.rd.U.uMoB.value.set(x - 0.4, z - 0.4, x + 0.4, z + 0.4);
    {
      let R2 = null, md = 1.1;
      for (const it of I.values()) if (/^ralo/.test(it.chave)) {
        const q2 = it.g.position, D2 = Math.hypot(q2.x - x, q2.z - z);
        if (D2 < md) {
          md = D2;
          R2 = q2;
        }
      }
      const B = this.palco.rd.U.uMoB.value;
      this.es = vai(this.es || 0, on ? 1 : 0, dt, 2.6, 6);
      if (this.es < 3e-3) this.es = 0;
      this.palco.rd.U.uRalo.value.set(R2 ? R2.x : B.x + 0.12, R2 ? R2.z : B.y + 0.12, R2 ? 1 : 0, this.es);
    }
    this.palco.rd.U.uMo.value.set(...m);
    this.palco.rd.U.uMoC.value.set(x, z, on ? 1 : 0, this.t);
    const k = on || this.es > 0 || m.some((v) => v > 0) ? m.map((v) => Math.round(v * 24)).join() : "";
    const mexe = on || this.es > 0 || this.q !== k;
    this.q = k;
    for (const it of I.values()) {
      if (it.um0 === void 0) {
        it.um0 = it.malhas.some((h) => h.material.defines?.MOLHA || h.material.defines?.ESPELHO || h.material.defines?.ESCOA || h.material.defines?.LM);
        if (it.um0) {
          const a = it.aoVivo || (() => false);
          it.aoVivo = (dt2, q2) => {
            const r = a(dt2, q2);
            if (r !== false && r !== void 0) return r;
            if (it.um) {
              it.um = 0;
              return "mini";
            }
            return r;
          };
        }
      }
      if (it.um0 && mexe) it.um = 1;
    }
  }
};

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
    const p = o.attributes.position, n = o.attributes.normal, uv = o.attributes.uv, c = (a) => a && [a.array.slice(), a.itemSize, a.normalized];
    this.fila.push({ G: G2.map((g) => new WeakRef(g)), m: { ix: G2.map((g) => g.index.array.slice()), P: c(p), N: c(n), U: c(uv) } });
    this._anda();
  }
  _anda() {
    while (this.vai < 2 && this.fila.length) {
      const q = this.fila.shift();
      if (!q.G.some((g) => g.deref())) continue;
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
  _volta({ id, R: R2 }) {
    this.vai--;
    const G2 = this.esp.get(id) || [];
    this.esp.delete(id);
    R2.forEach((L, i) => {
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
    if (!g.lod) return;
    for (const l of g.lod) {
      l.g.attributes = {};
      l.g.dispose();
    }
    g.lod = null;
    g.foi = true;
  }
};
var malhaLeve = new MalhaLeve();

// v2/js/nucleo/rapido.js
var U = (v) => ({ value: v });
var COR_R = `uniform float uSom,uCtr,uLin;uniform sampler2D tOlho;uniform vec2 uOlho;uniform vec3 uTvK;uniform vec2 uLk;uniform vec3 uWB;float lum_(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 revela_(vec3 v){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=M*max(v,1e-7);vec3 s=sqrt(v);v=max((v*4.5694+s*.0534-.0063)/(v*4.1841+s*1.3325+1.),0.);float l=lum_(v);v=clamp(I*(l+1.14*(v-l)),0.,1.);float x=min(lum_(v)*1.190476,1.),a=sqrt(x);return v*(x<1.?mix(sqrt(a),a,.36):1.);}`;
var FSR = `precision highp float;precision highp int;precision highp sampler2D;precision mediump samplerCube;
uniform vec3 cameraPosition;uniform mat4 modelMatrix;uniform vec2 uTam;uniform sampler2D tE,tD,tE6,tAlb,tNor,tOrm,tEmi;uniform samplerCube tCubo;
uniform vec3 uCc,uCmi,uCma,uCor,uEmi,uG[14];uniform float uCn,uRug,uMet,uF0,uPelo,uSel,uLig,uR6,uEm;uniform int uTex,uEg,uViv;uniform vec4 uEsc,uDet,uPlano,uPlano2,uCorte,uCorteP,uM2,uTrama;
in vec3 vP,vPl;centroid in vec3 vN,vNl;in vec2 vUv;centroid in float vCl;
#ifdef LM
centroid in vec2 vLm;uniform vec4 uLs;
#else
centroid in vec4 vE,vE6;
#ifdef RELEVO
centroid in vec3 vD;
#endif
#endif
#ifdef PISO
uniform vec4 uPiso,uRej;uniform vec3 uRejC;float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
#endif
#ifdef ESPELHO
uniform sampler2D tEsp;uniform vec2 uRes;uniform float uBri;
#endif
layout(location=0) out vec4 o0;
${COR_R}
vec3 cubo(vec3 P,vec3 R,float r){vec3 iv=1./(R+vec3(lessThan(abs(R),vec3(1e-5)))*1e-5),a=max((uCma-P)*iv,(uCmi-P)*iv);float d=max(min(a.x,min(a.y,a.z)),0.);return textureLod(tCubo,P+R*d-uCc,max(0.,uCn-1.+1.2*log2(max(r,.02)))).rgb;}
#ifdef RELEVO
/* o desenho do relevo na direção certa da superfície */vec3 poe(vec3 N,vec2 uv,vec2 n){vec3 a=dFdx(vP),b=dFdy(vP);vec2 c=dFdx(uv),d=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a),T=p*c.x+q*d.x,B=p*c.y+q*d.y;float k=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12));return N+(T*n.x+B*n.y)*k;}
#endif
void main(){vec3 Ng=normalize(vN);
#ifdef DUPLA
 if(!gl_FrontFacing)Ng=-Ng;
#endif
 vec3 N=Ng;
#ifdef CORTA
 if(uPlano.w<900.&&dot(vP,uPlano.xyz)+uPlano.w<0.)discard;if(uPlano2.w<900.&&dot(vP,uPlano2.xyz)+uPlano2.w<0.)discard;
#endif
 vec3 alb=uCor;float rug=uRug,met=uMet;
#ifdef PISO
#ifdef PARDE
 vec2 pz=vUv-uPiso.zw;
#else
 vec2 pz=vP.xz-uPiso.zw;
#endif
 vec2 L=uPiso.xy,dx=dFdx(pz),dy=dFdy(pz),lc,id,g1=dx,g2=dy;float tp=uRej.y;
 if(tp>1.5&&tp<2.5){float s=.70710678;mat2 M=mat2(s,-s,s,s);vec2 q=M*pz;float n=floor(L.x/L.y+.5);vec2 c=floor(q/L.y),f=q-c*L.y;float k=mod(c.x-c.y,2.*n);if(k<n){lc=vec2(k*L.y+f.x,f.y);id=vec2(c.x-k,c.y);g1=M*dx;g2=M*dy;}else{lc=vec2((2.*n-1.-k)*L.y+f.y,f.x);id=vec2(c.x,c.y-(2.*n-1.-k)+.5);g1=(M*dx).yx;g2=(M*dy).yx;}L.x=n*L.y;}
 else{float li=floor(pz.y/L.y);float de=tp<.5||tp>2.5?0.:tp<.8?mod(li,2.)*.5*L.x:h21(vec2(li,3.))*L.x;vec2 q=vec2(pz.x+de,pz.y);id=floor(q/L);lc=q-id*L;}
 float al=h21(id+.5),al2=h21(id+7.3);vec2 bd=min(lc,L-lc),pixel=max(abs(g1)+abs(g2),vec2(.00001)),cb=clamp((uRej.x*.5-bd)/pixel+.5,vec2(0.),min(vec2(1.),uRej.x/pixel));float rej=tp>2.5?0.:1.-(1.-cb.x)*(1.-cb.y);
 vec2 e2=uEsc.xy;vec2 ut=lc/e2+(tp>2.5?vec2(0.):vec2(al,floor(al2*8.)*.2));if(uEsc.z>1.5)ut=(lc+L*floor(vec2(al,al2)*e2/L))/e2;else if(uEsc.z>.5){vec2 o=vec2(al2<.5?1.:-1.,al<.5?1.:-1.);ut=lc*o/e2+vec2(al*3.1,al2*2.7);}
 vec2 no=vec2(1.);if(uEsc.z>.5&&uEsc.z<1.5)no=vec2(al2<.5?1.:-1.,al<.5?1.:-1.);{vec2 a=abs(g1)+abs(g2);float m=log2(max(max(a.x/e2.x,a.y/e2.y)*float(textureSize(tAlb,0).x)*.62,1.));alb*=textureLod(tAlb,ut,m).rgb;
#ifdef RELEVO
 vec4 cn=textureLod(tNor,ut,m);rug*=cn.b;N=poe(Ng,pz,(cn.rg*2.-1.)*uRej.z*no*(1.-rej));
#endif
 }alb*=tp>2.5?1.:1.+(al-.5)*uRej.w;
#ifndef RELEVO
 rug*=RUG_T;
#endif
 alb=mix(alb,uRejC,rej);rug=mix(rug,.82,rej);
#elif TX==1
 {vec2 u=(uEsc.w>.5?vUv.yx:vUv)/uEsc.xy;alb*=texture(tAlb,u).rgb;
#ifdef RELEVO
 vec4 cn=texture(tNor,u);rug*=cn.b;N=poe(Ng,u,(cn.rg*2.-1.)*uEsc.z);
#else
 rug*=RUG_T;
#endif
 }
#elif TX==2
 alb*=texture(tAlb,vUv).rgb;
#ifdef RELEVO
 {vec3 cn=texture(tNor,vUv).xyz*2.-1.;N=poe(Ng*max(cn.z,.05),vUv,vec2(cn.x,-cn.y)*uEsc.z);}
#endif
#ifdef ORM
 {vec3 q=texture(tOrm,vUv).rgb;rug*=q.g;met*=q.b;alb*=mix(1.,q.r,uEsc.w);}
#endif
#elif TX==3
 alb*=texture(tAlb,vUv).rgb;
#elif TX==5
 {vec3 a=abs(vNl);vec2 q=(a.y>=a.x&&a.y>=a.z?vPl.xz:a.x>a.z?vPl.zy:vPl.xy)/uTrama.x;if((uM2.y>.5)!=(uM2.z>.5)&&a.y<max(a.x,a.z))q=q.yx;else if(uM2.z>.5&&uM2.y<.5)q=q.yx;float b=dot(texture(tAlb,q).rgb,vec3(.2126,.7152,.0722));alb*=1.+clamp((b/uTrama.y-1.)*uTrama.z,-.38,.38);
#ifdef RELEVO
 vec4 cn=texture(tNor,q);N=poe(Ng,q,(cn.rg*2.-1.)*uTrama.w);rug=clamp(rug+(cn.a-uEsc.w)*uEsc.z,.03,1.);
#endif
 }
#endif
#ifdef LM
 vec2 ql=clamp(vLm,(uLs.xy+.5)/uTam,(uLs.zw+.5)/uTam);vec3 E=textureLod(tE,ql,0.).rgb;if(uR6>.5)E+=textureLod(tE6,ql,0.).rgb*uTvK;
#else
 vec3 E=max(vE.rgb,0.);if(uR6>.5)E+=max(vE6.rgb,0.)*uTvK;
#endif
#ifdef TECIDO
 E*=clamp(vCl,0.,1.)*.75+.25;
#endif
#ifdef RELEVO
 N=normalize(N);
#ifdef LM
 vec3 D=textureLod(tD,ql,0.).xyz;
#else
 vec3 D=vD;
#endif
 {float dl=length(D),fo=clamp((dl-.45)*1.9,0.,1.);vec3 Ld=D/max(dl,1e-3);E*=clamp(mix(.5+.5*dot(N,Ng),max(dot(N,Ld),0.),fo)/mix(1.,max(dot(Ng,Ld),.12),fo),.12,2.4);}
#endif
 E*=.31830989;vec3 c;
#ifdef BRILHA
 vec3 V=cameraPosition-vP;V*=inversesqrt(dot(V,V));
 float nv=clamp(abs(dot(N,V)),.02,1.),rr=clamp(rug,.03,1.),f5=1.-nv;f5*=f5*f5*f5*f5;vec3 F0=mix(vec3(uF0),alb,met),kS=F0*(1.-.28*rr*rr)+(max(vec3(1.-rr),F0)-F0)*f5*(1.-rr*.6);
 vec3 R=reflect(-V,N);R=mix(R,N,rr*rr*rr*.5);vec3 cg=cubo(vP,R,rr);
#ifdef ESPELHO
 {vec2 s=gl_FragCoord.xy/uRes;s.y=1.-s.y;cg=mix(cg,textureLod(tEsp,s,0.).rgb,uBri);}
#endif
 float oS=mix(1.,clamp(lum_(E)*3.14159/max(uEm,.02),0.,1.),smoothstep(.12,.6,rr)*.85);
 c=E*alb*(1.-met)*(1.-kS)+kS*mix(cg*oS,E,smoothstep(.32,.8,rr));
#else
 c=E*(alb*.955+.045);
#endif
#ifdef PELO
 {vec3 V=normalize(cameraPosition-vP);float f=1.-abs(dot(N,V));c+=E*mix(alb,sqrt(alb),.48)*f*f*f*uPelo*1.9;}
#endif
#ifdef LUZ
 {vec3 q=uEmi*uLig;
#if TX==4
 q*=texture(tEmi,vUv).rgb*textureLod(tOlho,vec2(.5),0.).g;
#elif TX==1
 q*=alb*alb*1.5;
#endif
 if(uEg>=0)q*=uG[uEg];c+=q;}
#endif
 if(uSel>0.)c+=uSel*uEm*vec3(.22,.18,.137);
 if(uLin>.5){o0=vec4(c,1.);return;}c*=uWB*textureLod(tOlho,gl_FragCoord.xy*uOlho,0.).r;o0=vec4(revela_(c),1.);}`;
var especial = ["VIDRO", "FOLHA", "CHUVA", "FOGO", "FERVE", "MOLHA", "ESCOA", "FOTO", "LAMPADA"];
var Rapido = class {
  constructor(rd, nivel) {
    this.rd = rd;
    this.nivel = nivel;
    const pf = rd.pos.pFim.u;
    this.ex = { tM: U(null), uCl: U(-99), uEv: U(1) };
    this.u = { uLin: U(0), tOlho: U(null), uOlho: U(new Vector2()), uTvK: U(new Vector3()), uSom: pf.uSom, uCtr: pf.uCtr, uLk: pf.uLk, uWB: pf.uWB };
    this.fsC = FS.replace("void main(){", COR_R + `
void corpo(){`) + `
void main(){corpo();vec3 c=o0.rgb+o1.rgb*uTvK;if(uLin>.5){o0.rgb=c;return;}c*=uWB*textureLod(tOlho,gl_FragCoord.xy*uOlho,0.).r;
#if defined(VIDRO)||defined(CHUVA)||defined(FOGO)
 /* o que é transparente soma por cima do que já foi revelado */float k=max(o0.a,.0);vec3 b=revela_(c/max(k,.06))*max(k,.06);o0=vec4(min(b,1.),k);
#else
 o0=vec4(revela_(c),1.);
#endif
}`;
    this.mats = /* @__PURE__ */ new Set();
  }
  // qual receita serve a esta peça agora
  _def(m) {
    const d = m.defines || {}, u = m.uniforms, tx = u.uTex?.value | 0;
    if (this.nivel > 1 || especial.some((k) => d[k] !== void 0) || u.uDit?.value > 0 || u.uCorte?.value.x > 0.5 || u.uMo?.value.x > 0 && d.ESPELHO) return { c: 1, d: { ...d, RAP: this.nivel } };
    const q = { TX: tx, LEVE_V: 1 };
    for (const k of ["LM", "PISO", "PARDE", "ESPELHO", "DUPLA", "TUFO", "LUZ", "TECIDO", "VENTO", "SOPRO"]) if (d[k] !== void 0) q[k] = d[k];
    const met = u.uMet.value, rug = u.uRug.value, o = m.opc, mapa = d.PISO || tx === 1;
    q.RUG_T = mapa ? ".55" : "1.";
    const orm = tx === 2 && o.abo?.orm, r = mapa ? rug * 0.55 : rug;
    if (orm && (met > 0.05 || rug < 0.7)) q.ORM = 1;
    if (r < 0.37 || met > 0.3 || d.ESPELHO) q.BRILHA = 1;
    if (u.uPelo.value > 0) q.PELO = 1;
    if ((d.PISO !== void 0 || tx === 1 || tx === 2 || tx === 5) && !this.semRelevo && (u.tNor.value.image?.width || 0) !== 1) {
      q.RELEVO = 1;
    }
    if (m.corta) q.CORTA = 1;
    return { c: 0, d: q };
  }
  // a mesma peça, com a receita leve: os números (cor, luz, textura) são os mesmos objetos, então toda mudança aparece nas duas
  veste(m) {
    const D2 = this._def(m), kd = D2.c + JSON.stringify(D2.d);
    let q = m.rapido;
    if (q && q.kd !== kd) {
      q.solta();
      q = null;
    }
    if (!q) {
      q = m.rapido = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: m.vertexShader, fragmentShader: D2.c ? this.fsC : FSR, uniforms: Object.assign(/* @__PURE__ */ Object.create(null), m.uniforms, this.u), defines: D2.d });
      q.kd = kd;
      q.de = m;
      this.mats.add(q);
      const f = () => {
        m.removeEventListener("dispose", f);
        this.mats.delete(q);
        if (m.rapido === q) m.rapido = null;
        q.dispose();
      };
      q.solta = f;
      m.addEventListener("dispose", f);
    }
    q.side = m.side;
    q.transparent = m.transparent;
    q.depthWrite = m.depthWrite;
    q.depthTest = m.depthTest;
    q.visible = m.visible;
    q.blending = m.blending;
    if (m.blending === CustomBlending) {
      q.blendSrc = m.blendSrc;
      q.blendDst = m.blendDst;
      q.blendSrcAlpha = m.blendSrcAlpha;
      q.blendDstAlpha = m.blendDstAlpha;
      q.blendEquation = m.blendEquation;
    }
    q.polygonOffset = m.polygonOffset;
    q.polygonOffsetFactor = m.polygonOffsetFactor;
    q.polygonOffsetUnits = m.polygonOffsetUnits;
    return q;
  }
  // ---- o que a pessoa não pode ver não é desenhado: louça dentro do armário fechado, mantimento na geladeira
  _cubo() {
    const g = new BoxGeometry(1, 1, 1), m = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: "precision highp float;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position;void main(){gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}", fragmentShader: "precision mediump float;out vec4 o;void main(){o=vec4(1.);}", depthWrite: false, colorWrite: false, side: DoubleSide });
    return { g, m, c: new Scene(), L: [] };
  }
  _pergunta(alvo, cam) {
    const r = this.rd.r, gl = this.rd.gl, Q = this.q ||= this._cubo();
    let n = 0;
    const f = this.nf = (this.nf || 0) + 1;
    for (const e of this.vis) {
      const d = e.o.oc;
      if (d.q || !(d.some || (f + d.i) % 6 === 0)) continue;
      let b = Q.L[n];
      if (!b) {
        b = Q.L[n] = new Mesh(Q.g, Q.m);
        b.frustumCulled = false;
        b.matrixAutoUpdate = b.matrixWorldAutoUpdate = false;
        b.onBeforeRender = () => {
          gl.beginQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE, b.d.q);
        };
        b.onAfterRender = () => {
          gl.endQuery(gl.ANY_SAMPLES_PASSED_CONSERVATIVE);
        };
        Q.c.add(b);
      }
      n++;
      b.visible = true;
      b.d = d;
      d.q = this.livre?.pop() || gl.createQuery();
      (this.abertas ||= /* @__PURE__ */ new Set()).add(d);
      b.matrixWorld.copy(d.M);
    }
    for (let i = n; i < Q.L.length; i++) Q.L[i].visible = false;
    if (!n) return;
    Q.c.matrixWorldAutoUpdate = false;
    const ac2 = r.autoClear;
    r.autoClear = false;
    r.setRenderTarget(alvo);
    r.render(Q.c, cam);
    r.autoClear = ac2;
  }
  _respostas() {
    const gl = this.rd.gl;
    for (const d of this.abertas || []) {
      if (!gl.getQueryParameter(d.q, gl.QUERY_RESULT_AVAILABLE)) continue;
      d.some = !gl.getQueryParameter(d.q, gl.QUERY_RESULT);
      (this.livre ||= []).push(d.q);
      d.q = null;
      this.abertas.delete(d);
    }
  }
  _caixa(o, d) {
    const g = o.geometry, b = g.boundingBox || (g.computeBoundingBox(), g.boundingBox), c = this._c ||= new Vector3(), t = this._t ||= new Vector3();
    b.getCenter(c);
    b.getSize(t).addScalar(0.05);
    d.M.makeScale(t.x, t.y, t.z).setPosition(c).premultiply(o.matrixWorld);
  }
  // primeiro só a profundidade: depois cada ponto da tela é pintado uma vez só, com a peça que fica na frente
  _antes(alvo, cam, T2) {
    const r = this.rd.r;
    if (!this.mz) {
      const mk = (l) => new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: "precision highp float;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position;void main(){vec4 w=modelMatrix*vec4(position,1.);gl_Position=projectionMatrix*viewMatrix*w;}", fragmentShader: "precision mediump float;out vec4 o;void main(){o=vec4(0.);}", colorWrite: false, side: l, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 });
      this.mz = [mk(FrontSide), mk(BackSide), mk(DoubleSide)];
    }
    const Z = [];
    for (let i = 0; i < T2.length; i += 4) {
      const o = T2[i], m = o.material, d = m.defines;
      if (!o.layers.mask) continue;
      Z.push(o, m, o.layers.mask);
      if (m.transparent || d.FOLHA || d.VENTO || d.SOPRO || d.FERVE || d.CORTA || m.de.uniforms.uCorte?.value.x > 0.5 || m.de.uniforms.uPlano?.value.w < 900) o.layers.mask = 0;
      else o.material = this.mz[m.side];
    }
    const p = this.rd.sala.portas;
    this.rd.sala.portas = [];
    try {
      this.rd._passe(alvo, cam, 0);
    } finally {
      this.rd.sala.portas = p;
      for (let i = 0; i < Z.length; i += 3) {
        Z[i].material = Z[i + 1];
        Z[i].layers.mask = Z[i + 2];
      }
    }
    this.rd.mantem = true;
  }
  // o olho que se acostuma com a claridade de cada lado: só depende da direção, então basta calcular uma vez por quadro, em ponto pequeno
  _olho(cam, w, h) {
    const O = this.ol ||= (() => {
      const rt = new WebGLRenderTarget(80, 48, { type: HalfFloatType, depthBuffer: false, generateMipmaps: false, minFilter: LinearFilter, magFilter: LinearFilter });
      return { rt, p: new Passe("precision highp float;out vec4 o;uniform samplerCube t;uniform mat4 I;uniform vec3 C;uniform sampler2D tM;uniform float uCl,uEv;void main(){/* a claridade é lida aqui mesmo, na placa: ler de volta no programa prendia a tela */float m=max(exp2(uCl>-90.?uCl:texelFetch(tM,ivec2(0),0).r),1e-4),k=clamp(.42/m,.12,34.)*pow(clamp(m/.012,.004,5.),.42),uExpo=k*uEv;vec4 a=I*vec4(gl_FragCoord.xy/vec2(80.,48.)*2.-1.,1.,1.);float lb=dot(textureLod(t,a.xyz/a.w-C,4.).rgb,vec3(.2126,.7152,.0722))*uExpo;o=vec4(uExpo*clamp(exp2(.36*log2(.34/(lb+.012))),1.,2.5),.85/k,0.,1.);}", { t: U(null), I: U(new Matrix4()), C: U(new Vector3()), ...this.ex }) };
    })();
    O.p.u.t.value = this.rd.sala.cubo.texture;
    O.p.u.I.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert();
    O.p.u.C.value.setFromMatrixPosition(cam.matrixWorld);
    O.p.vai(this.rd.r, O.rt);
    this.u.tOlho.value = O.rt.texture;
    this.u.uOlho.value.set(1 / w, 1 / h);
  }
  // um lado do mapa de reflexos do cômodo, com a luz crua, sem revelar
  face(alvo, cam, f, s, p = 1) {
    const T2 = [];
    s.cena.traverseVisible((o) => {
      const m = o.material;
      if (!o.isMesh || !o.layers.mask || !m?.isRawShaderMaterial || !m.opc) return;
      T2.push(o, m);
      o.material = this.veste(m);
    });
    this.u.uLin.value = 1;
    try {
      this.rd._passe(alvo, cam, p, f, s);
    } finally {
      this.u.uLin.value = 0;
      for (let i = 0; i < T2.length; i += 2) T2[i].material = T2[i + 1];
    }
  }
  // o que o espelho mostra: a casa vista pelo outro lado, cortada no plano dele pela própria câmera
  espelho(alvo, cam, s, n, d) {
    const p = new Plane(n.clone(), d).applyMatrix4(cam.matrixWorldInverse), c = new Vector4(p.normal.x, p.normal.y, p.normal.z, p.constant), e = cam.projectionMatrix.elements, q = new Vector4((Math.sign(c.x) * Math.sign(e[0]) + e[8]) / e[0], (Math.sign(c.y) * Math.sign(e[5]) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    c.multiplyScalar(2 / c.dot(q));
    e[2] = c.x;
    e[6] = c.y;
    e[10] = c.z + 1;
    e[14] = c.w;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    this.face(alvo, cam, void 0, s, 3);
  }
  // desenha a casa inteira do ponto da câmera em 'alvo'
  desenha(alvo, cam, h) {
    const rd = this.rd, T2 = [], px = 2 * Math.tan(cam.fov * Math.PI / 360) / h, c = this._v ||= new Vector3(), fr = this._f ||= new Frustum(), VP = this._m ||= new Matrix4();
    this._respostas();
    VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    fr.setFromProjectionMatrix(VP);
    this.vis = [];
    let tri = 0;
    const usa = this.esconde && !this.semOc;
    for (const s of rd.salas) {
      const eu = s === rd.sala;
      if (!eu && !s.viu) continue;
      if (!eu) c.setFromMatrixPosition(cam.matrixWorld);
      s.cena.traverseVisible((o) => {
        const m = o.material;
        if (!o.isMesh || !o.layers.mask || !m?.isRawShaderMaterial || !m.opc) return;
        const g = o.geometry;
        let q = g, mk = o.layers.mask;
        if (g.boundingSphere === null) g.computeBoundingSphere();
        const e = g.boundingSphere;
        c.copy(e.center).applyMatrix4(o.matrixWorld);
        const es = o.matrixWorld.getMaxScaleOnAxis(), d = eu ? Math.max(0.06, c.distanceTo(cam.position) - e.radius * es) : 3;
        if (eu && usa && o.frustumCulled && fr.intersectsObject(o)) {
          const k = o.oc ||= (this.no = (this.no || 0) + 1, { M: new Matrix4(), some: false, q: null, i: this.no, f: 0 });
          if (k.f !== this.nf) k.some = false;
          k.f = (this.nf || 0) + 1;
          this._caixa(o, k);
          if (d < 0.12) k.some = false;
          this.vis.push({ o });
          if (k.some) o.layers.mask = 0;
        }
        if (o.layers.mask) {
          q = malhaLeve.escolhe(g, d, px * (es > 0 ? 1 / es : 1), this.erro || 0.6);
          tri++;
        }
        T2.push(o, m, g, mk);
        o.material = this.veste(m);
        o.geometry = q;
      });
    }
    this.contou = tri;
    if (this.esconde && !this.semPre) this._antes(alvo, cam, T2, h);
    this._olho(cam, alvo.width, alvo.height);
    const ord = !this.semOrd && rd.r.setOpaqueSort;
    if (ord) rd.r.setOpaqueSort((a, b) => a.renderOrder - b.renderOrder || (a.material.defines?.LM !== void 0) - (b.material.defines?.LM !== void 0) || a.z - b.z || a.id - b.id);
    try {
      rd._passe(alvo, cam, 0);
    } finally {
      if (ord) rd.r.setOpaqueSort(null);
      for (let i = 0; i < T2.length; i += 4) {
        T2[i].material = T2[i + 1];
        T2[i].geometry = T2[i + 2];
        T2[i].layers.mask = T2[i + 3];
      }
    }
    if (usa) this._pergunta(alvo, cam);
  }
};

// v2/js/nucleo/leve.js
var U2 = (v) => ({ value: v });
var COR = `float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 cv(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
vec3 agx(vec3 v){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=M*max(v,1e-8);v=(clamp(log2(v),-12.47393,4.026069)+12.47393)/16.5;v=cv(v);v=pow(max(v,0.),vec3(uLk.x));float l=lum(v);v=l+uLk.y*(v-l);return clamp(I*v,0.,1.);}
float expoM(float m){return exp2(ev)*clamp(uMeio/max(m,1e-4),.12,34.)*pow(clamp(max(m,1e-4)/uRef,.004,5.),.42);}
vec3 revelaE(vec3 c,float lb,float e){c*=e*uWB;c*=clamp(pow(.34/(lb*e+.012),uSom),1.,2.5);c=agx(c);float y=lum(c),t=y<.84?.84*pow(max(y,1e-4)/.84,uCtr):y;return clamp(c*t/max(y,1e-4),0.,1.);}
float expo(){return expoM(exp2(texelFetch(tE,ivec2(0),0).r));}
vec3 revela(vec3 c,float lb){return revelaE(c,lb,expo());}`;
var UC = `uniform sampler2D tE;uniform float ev,uMeio,uRef,uSom,uCtr;uniform vec2 uLk;uniform vec3 uWB;`;
var ACHA = `uniform highp samplerCube tP;uniform vec3 uO;uniform int uIt;
vec3 acha(vec3 r){if(uIt==0)return r;float t=texture(tP,r).a;for(int i=0;i<uIt;i++){vec3 p=uO+r*t;float l=length(p),d=textureLod(tP,p,0.).a;t=clamp(t+(d-l)*clamp(dot(r,p/max(l,1e-4)),.35,1.),.03,14.);}return uO+r*t;}`;
var VI = `vec3 vi(vec3 c,vec2 u){vec2 d=u-.5;return c*(1.-.09*smoothstep(.12,.72,dot(d,d)*1.25));}`;
var M4 = () => new Matrix4();
var V3 = () => new Vector3();
var Leve = class {
  constructor(rd, { max: max2 = 2048, eco: eco2 = false } = {}) {
    this.rd = rd;
    this.r = rd.r;
    this.max = max2;
    this.eco = eco2;
    this.K = 4;
    this.C = new Vector3(1e3, 0, 0);
    this.tem = false;
    const pf = rd.pos.pFim.u;
    pf.uVi.value = 0;
    pf.uGr.value = 0;
    const g = { tE: pf.tE, ev: pf.ev, uMeio: pf.uMeio, uRef: pf.uRef, uSom: pf.uSom, uCtr: pf.uCtr, uLk: pf.uLk, uWB: pf.uWB };
    const pn = this.pn = { tP: U2(null), uO: U2(V3()), uIt: U2(0), uM: U2(new Matrix3()), uT: U2(new Vector2()), px: U2(new Vector2()), uK: U2(V3()), uNi: U2(1) };
    const px = U2(new Vector2()), uM = U2(new Matrix3());
    this.fc = { px, uM };
    const raio = `vec3 r=normalize(uM*vec3(gl_FragCoord.xy*px*2.-1.,-1.));`;
    this.pVe = new Passe(`out vec4 o;${UC}${COR}${ACHA}${VI}uniform samplerCube tD,tX,tCubo;uniform vec3 uK;uniform mat3 uM;uniform vec2 uT,px;/* reler a imagem guardada amacia o detalhe: devolve a nitidez sem criar halo */uniform float uNi;uniform sampler2D tG;uniform int uGr;vec3 ache(vec3 r){if(uGr==0||uIt==0)return acha(r);vec2 g=gl_FragCoord.xy/float(uGr)-.5,f=fract(g);ivec2 p=ivec2(floor(g)),S=textureSize(tG,0)-1;float a=texelFetch(tG,clamp(p,ivec2(0),S),0).r,b=texelFetch(tG,clamp(p+ivec2(1,0),ivec2(0),S),0).r,c=texelFetch(tG,clamp(p+ivec2(0,1),ivec2(0),S),0).r,d=texelFetch(tG,clamp(p+1,ivec2(0),S),0).r,m=(a+b+c+d)*.25;if(max(max(a,b),max(c,d))-min(min(a,b),min(c,d))>m*.07||abs(a+d-b-c)>m*.006)return acha(r);return uO+r/mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}vec3 nit(vec3 q){if(uNi<.5)return texture(tD,q).rgb;float l=length(q);vec3 a=(uM*vec3(px.x*2.*uT.x,0.,0.))*l*.8,b=(uM*vec3(0.,px.y*2.*uT.y,0.))*l*.8,c=texture(tD,q).rgb,e=texture(tD,q+a).rgb,f=texture(tD,q-a).rgb,g=texture(tD,q+b).rgb,h=texture(tD,q-b).rgb,mi=min(c,min(min(e,f),min(g,h))),ma=max(c,max(max(e,f),max(g,h)));return clamp(c+(c-(e+f+g+h)*.25)*.75,mi-(ma-mi)*.12,ma+(ma-mi)*.12);}void main(){vec2 u=gl_FragCoord.xy*px;vec3 r=normalize(uM*vec3((u*2.-1.)*uT,-1.)),q=ache(r);vec3 c=nit(q);if(uK.r+uK.g+uK.b>0.)c+=texture(tX,q).rgb*uK;/* lado que ainda não foi desenhado: usa a imagem dos reflexos, nunca preto */if(texture(tP,q).a<.02)c=revela(textureLod(tCubo,r,0.).rgb,lum(textureLod(tCubo,r,4.).rgb));o=vec4(vi(c,u),1.);}`, { ...g, ...pn, tCubo: G.tCubo, tD: U2(null), tX: U2(null), tG: U2(null), uGr: U2(0) });
    this.pGr = new Passe(`out vec4 o;${ACHA}uniform mat3 uM;uniform vec2 uT,uPg;void main(){vec3 r=normalize(uM*vec3((gl_FragCoord.xy*uPg*2.-1.)*uT,-1.));o=vec4(1./max(length(acha(r)-uO),.03),0.,0.,1.);}`, { tP: pn.tP, uO: pn.uO, uIt: pn.uIt, uM: pn.uM, uT: pn.uT, uPg: U2(new Vector2()) });
    this.pJun = new Passe(`out vec4 o;uniform sampler2D b;void main(){o=vec4(texelFetch(b,ivec2(gl_FragCoord.xy),0).rgb,1.);}`, { b: U2(null) }, { blending: CustomBlending, blendSrc: ConstantAlphaFactor, blendDst: OneMinusConstantAlphaFactor, blendEquation: AddEquation, transparent: true });
    this.pMix = new Passe(`out vec4 o;${VI}uniform sampler2D a,b,ax,bx;uniform vec3 uK;uniform float k;uniform vec2 px;void main(){vec2 u=gl_FragCoord.xy*px;ivec2 p=ivec2(gl_FragCoord.xy);bool tv=uK.r+uK.g+uK.b>0.;vec3 c=texelFetch(b,p,0).rgb;if(tv)c+=max(texelFetch(bx,p,0).rgb-c,0.)*uK;if(k<1.){vec3 d=texelFetch(a,p,0).rgb;if(tv)d+=max(texelFetch(ax,p,0).rgb-d,0.)*uK;c=mix(d,c,k);}o=vec4(vi(c,u),1.);}`, { a: U2(null), b: U2(null), ax: U2(null), bx: U2(null), k: U2(1), px: pn.px, uK: pn.uK });
    this.pTira = new Passe(`out vec4 o;${UC}${COR}${ACHA}uniform samplerCube tD,tX,tCubo;uniform float uX;uniform mat3 uM;uniform vec2 uT,px;/* reler a imagem guardada amacia o detalhe: devolve a nitidez sem criar halo */uniform float uNi;vec3 nit(vec3 q){if(uNi<.5)return texture(tD,q).rgb;float l=length(q);vec3 a=(uM*vec3(px.x*2.*uT.x,0.,0.))*l*.8,b=(uM*vec3(0.,px.y*2.*uT.y,0.))*l*.8,c=texture(tD,q).rgb,e=texture(tD,q+a).rgb,f=texture(tD,q-a).rgb,g=texture(tD,q+b).rgb,h=texture(tD,q-b).rgb,mi=min(c,min(min(e,f),min(g,h))),ma=max(c,max(max(e,f),max(g,h)));return clamp(c+(c-(e+f+g+h)*.25)*.75,mi-(ma-mi)*.12,ma+(ma-mi)*.12);}void main(){vec3 r=normalize(uM*vec3((gl_FragCoord.xy*px*2.-1.)*uT,-1.)),q=acha(r);vec3 c=nit(q);if(uX>0.)c+=texture(tX,q).rgb;if(texture(tP,q).a<.02)c=revela(textureLod(tCubo,r,0.).rgb,lum(textureLod(tCubo,r,4.).rgb));o=vec4(c,1.);}`, { ...g, ...pn, tCubo: G.tCubo, tD: this.pVe.u.tD, tX: this.pVe.u.tX, uX: U2(0) });
    this.pFino = new Passe(`out vec4 o;${UC}${COR}uniform sampler2D tH,tA;uniform highp samplerCube tL;uniform mat4 VP;uniform vec3 C;uniform mat3 uM;uniform vec2 px;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){${raio}vec4 q=VP*vec4(C+r*2.,1.);vec2 u=q.xy/q.w*.5+.5;vec4 a=textureLod(tH,u,0.);float ao=mix(1.,mix(textureLod(tA,u,0.).r,1.,.12),clamp(a.a,0.,1.));o=vec4(revela(min(a.rgb*ao,vec3(500.)),lum(textureLod(tL,r,4.2).rgb))+(h(gl_FragCoord.xy)-.5)/255.,1.);}`, { ...g, tH: U2(null), tA: U2(null), tL: U2(null), VP: U2(M4()), C: U2(V3()), uM, px });
    this.pMuda = new Passe(`out vec4 o;${ACHA}uniform samplerCube tS;uniform float uQual;uniform mat3 uM;uniform vec2 px;void main(){${raio}vec3 q=acha(r);float a=textureLod(tP,q,0.).a,l=length(q);/* o que a imagem antiga não via fica vazio, nunca esticado */if(a<.02||abs(a-l)>.012+l*.008){o=vec4(0.);return;}o=uQual>.5?textureLod(tS,q,0.):vec4(textureLod(tP,q,0.).rgb,length(q-uO));}`, { tP: pn.tP, uO: pn.uO, uIt: pn.uIt, tS: U2(null), uQual: U2(0), uM, px });
    this.pCola = new Passe(`out vec4 o;uniform sampler2D tH,tH1,tZ,tA;uniform mat4 VP,iVP;uniform vec3 C;uniform mat3 uM;uniform vec2 px;uniform float uAO,uQual;void main(){${raio}vec4 q=VP*vec4(C+r*2.,1.);vec2 u=q.xy/q.w*.5+.5;if(q.w<=0.||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))discard;
      if(uQual>1.5){vec2 b=min(u,1.-u);float f=smoothstep(0.,.05,min(b.x,b.y));vec3 c=textureLod(tH,u,0.).rgb;if(uQual>2.5)c=max(textureLod(tH1,u,0.).rgb-c,0.);o=vec4(c*f,f);return;}
      vec4 h=uQual>.5?textureLod(tH1,u,0.):textureLod(tH,u,0.);float a=uAO>.5?mix(1.,mix(textureLod(tA,u,0.).r,1.,.12),clamp(textureLod(tH,u,0.).a,0.,1.)):1.;float z=textureLod(tZ,u,0.).r;vec4 p=iVP*vec4(vec3(u,z)*2.-1.,1.);o=vec4(min(h.rgb*a,vec3(500.)),uQual>.5?1.:z>=1.?12.:min(distance(p.xyz/p.w,C),14.));}`, { tH: U2(null), tH1: U2(null), tZ: U2(null), tA: U2(null), VP: U2(M4()), iVP: U2(M4()), C: U2(V3()), uM, px, uAO: U2(0), uQual: U2(0) });
    this.pBanho = new Passe(`out vec4 o;${UC}${COR}uniform samplerCube tP,tT;uniform vec3 uRf;uniform float uX;uniform mat3 uM;uniform vec2 px;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}void main(){${raio}vec3 c=textureLod(tP,r,0.).rgb,g=textureLod(tP,r,5.).rgb;vec3 a=revela(c,lum(g));if(uX>.5){vec3 b=revela(c+textureLod(tT,r,0.).rgb*uRf,lum(g+textureLod(tT,r,4.).rgb*uRf));a=max(b-a,0.);}o=vec4(a+(h(gl_FragCoord.xy)-.5)/255.,1.);}`, { ...g, tP: U2(null), tT: U2(null), uRf: U2(V3()), uX: U2(0), uM, px });
    this.pJa = new Passe(`out vec4 o;${UC}${COR}uniform sampler2D tH,tH1,tA,tB,tL;uniform vec2 px;uniform float uTv;/* ponto solto de um pixel, muito mais claro que os oito vizinhos, vira a luz do vizinho */float solto(sampler2D t,vec2 u,vec2 px){float l=dot(textureLod(t,u,0.).rgb,vec3(.2126,.7152,.0722)),m=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)if(x!=0||y!=0)m=max(m,dot(textureLod(t,u+vec2(x,y)*px,0.).rgb,vec3(.2126,.7152,.0722)));return l>m*2.2+.02?(m+.004)/l:1.;}vec3 q(vec2 u){vec4 h=textureLod(tH,u,0.);return(h.rgb+textureLod(tH1,u,0.).rgb*uTv)*mix(1.,mix(textureLod(tA,u,0.).r,1.,.12),clamp(h.a,0.,1.));}void main(){vec2 u=gl_FragCoord.xy*px;vec3 c=q(u)*solto(tH,u,px),v=(q(u+vec2(px.x,0.))+q(u-vec2(px.x,0.))+q(u+vec2(0.,px.y))+q(u-vec2(0.,px.y)))*.25;c=clamp(c+(c-v)*.6,min(c,v)*.8,max(c,v)*1.2+.001);c=mix(c,textureLod(tB,u,0.).rgb,.032);o=vec4(revela(c,lum(textureLod(tL,u,0.).rgb)),1.);}`, { ...g, tH: U2(null), tH1: U2(null), tA: U2(null), tB: U2(null), tL: U2(null), px: pn.px, uTv: U2(0) });
    this.pReal = new Passe(`out vec4 o;${UC}${COR}${ACHA}uniform sampler2D tH,tH1,tZ,tA,tRz;uniform samplerCube tD,tX,tCubo;uniform vec3 uK,C,uRf;uniform mat4 iVP;uniform vec2 pr;uniform int uSo;void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec2 u=gl_FragCoord.xy*pr;vec4 h=texelFetch(tH,p,0),w=iVP*vec4(vec3(u,texelFetch(tZ,p,0).r)*2.-1.,1.);vec3 q=w.xyz/w.w-C,c;bool tv=uK.r+uK.g+uK.b>0.;
      if(h.a>6.5){c=texture(tD,q).rgb;if(tv)c+=texture(tX,q).rgb*uK;}
      else if(uSo==1){vec3 r=normalize(q-uO);vec3 z=acha(r);c=texture(tD,z).rgb;if(tv)c+=texture(tX,z).rgb*uK;if(texture(tP,z).a<.02)c=revela(textureLod(tCubo,r,0.).rgb,lum(textureLod(tCubo,r,4.).rgb));}
      else{float l=lum(textureLod(tCubo,q-uO,4.).rgb);float ao=mix(1.,mix(textureLod(tA,u,0.).r,1.,.12),h.a>4.5?1.:clamp(h.a,0.,1.));vec3 a=h.rgb*ao;c=revela(a,l);if(tv){vec3 b=revela(a+texelFetch(tH1,p,0).rgb*ao*uRf,l);c+=max(b-c,0.)*uK;}{/* iguala a claridade sem estourar o branco nem puxar a cor do vizinho */vec4 z=textureLod(tRz,u,0.);float gy=exp2(clamp(z.r/max(z.a,.02),-.8,.7)*smoothstep(0.,.03,z.a)),y=lum(c),y2=y*gy/(1.+y*(gy-1.));c=min(c*y2/max(y,1e-4),1.);}if(h.a>4.5){vec3 g=texture(tD,q).rgb;if(tv)g+=texture(tX,q).rgb*uK;c=mix(c,g,clamp(h.a-5.,0.,1.));}}
      o=vec4(c,1.);}`, { ...g, tP: pn.tP, uO: U2(V3()), uIt: U2(4), tCubo: G.tCubo, tD: this.pVe.u.tD, tX: this.pVe.u.tX, uK: pn.uK, tH: U2(null), tH1: U2(null), tZ: U2(null), tA: U2(null), tRz: U2(null), C: U2(this.C), uRf: U2(this.rf0 = V3()), iVP: U2(M4()), pr: U2(new Vector2()), uSo: U2(0) });
    this.pRg = new Passe(`out vec4 o;${UC}${COR}uniform sampler2D tH,tZ,tA;uniform samplerCube tD,tCubo;uniform vec3 C,uO;uniform mat4 iVP;uniform vec2 pr;void main(){vec3 s=vec3(0.),k=vec3(0.);float n=0.;for(int j=0;j<2;j++)for(int i=0;i<2;i++){ivec2 p=ivec2(gl_FragCoord.xy)*16+8+ivec2(i,j);vec2 u=(vec2(p)+.5)*pr;if(u.x>=1.||u.y>=1.)continue;vec4 h=texelFetch(tH,p,0);if(h.a<6.5||h.a>8.5)continue;vec4 w=iVP*vec4(vec3(u,texelFetch(tZ,p,0).r)*2.-1.,1.);vec3 q=w.xyz/w.w-C;float ao=mix(1.,mix(textureLod(tA,u,0.).r,1.,.12),clamp(h.a-7.,0.,1.));k+=revela(h.rgb*ao,lum(textureLod(tCubo,q-uO,4.).rgb));s+=textureLod(tD,q,0.).rgb;n+=1.;}if(n<.5){o=vec4(0.);return;}float ls=clamp(lum(s/n),.0,.97)+.015,lk=clamp(lum(k/n),.0,.97)+.015;vec3 r=vec3(log2(ls/(1.-ls+.015)*(1.-lk+.015)/lk));/* ponto muito fora do normal (reflexo, borda) não serve de régua */float f=1./(1.+pow(abs(dot(r,vec3(1./3.)))*2.2,4.));o=vec4(clamp(r,-.9,.9)*f,f);}`, { ...g, tCubo: G.tCubo, tD: this.pVe.u.tD, tH: U2(null), tZ: U2(null), tA: U2(null), C: U2(this.C), uO: this.pReal.u.uO, iVP: this.pReal.u.iVP, pr: this.pReal.u.pr });
    this.pRb = new Passe(`out vec4 o;uniform sampler2D t;void main(){ivec2 p=ivec2(gl_FragCoord.xy),S=textureSize(t,0);vec4 s=vec4(0.);float n=0.;for(int y=-4;y<=4;y++)for(int x=-4;x<=4;x++){ivec2 q=p+ivec2(x,y);if(any(lessThan(q,ivec2(0)))||any(greaterThanEqual(q,S)))continue;float g=exp(-float(x*x+y*y)*.14);s+=texelFetch(t,q,0)*g;n+=g;}o=s/n;}`, { t: U2(null) });
    this.pMostra = new Passe(`out vec4 o;${VI}uniform sampler2D tR,tZ,tR2;uniform mat4 VPr2;uniform float uR2;uniform highp samplerCube tP;uniform samplerCube tD;uniform mat4 VPr,iVPr;uniform vec3 E,Cr,C;uniform mat3 uM;uniform vec2 uT,px,pr;uniform int uDir;uniform float uV;
      vec3 S(vec2 u){return textureLod(tR,u,0.).rgb;}float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
      vec3 lisa(vec2 u){vec3 m=S(u);float a=L(S(u+vec2(-.5,-.5)*pr)),b=L(S(u+vec2(.5,-.5)*pr)),c=L(S(u+vec2(-.5,.5)*pr)),d=L(S(u+vec2(.5,.5)*pr)),e=L(m),mi=min(e,min(min(a,b),min(c,d))),ma=max(e,max(max(a,b),max(c,d)));if(ma-mi<max(.035,ma*.10)){vec3 k=(S(u+vec2(pr.x,0.))+S(u-vec2(pr.x,0.))+S(u+vec2(0.,pr.y))+S(u-vec2(0.,pr.y)))*.25;return clamp(m+(m-k)*.9,0.,1.);}vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008)),-6.,6.)*pr;vec3 A=.5*(S(u+g*(1./3.-.5))+S(u+g*(2./3.-.5))),B=A*.5+.25*(S(u-g*.5)+S(u+g*.5));float l=L(B);return l<mi||l>ma?A:B;}
      vec3 em(vec2 u){vec4 w=iVPr*vec4(vec3(u,textureLod(tZ,u,0.).r)*2.-1.,1.);return w.xyz/w.w;}
      void main(){vec2 u=gl_FragCoord.xy*px;vec3 c;if(uDir==1)c=lisa(u);else{vec3 r=normalize(uM*vec3((u*2.-1.)*uT,-1.));vec4 q=VPr*vec4(E+r*4.,1.);vec2 s=clamp(q.xy/max(q.w,.01)*.5+.5,.002,.998);float t=distance(em(s),Cr);for(int i=0;i<5;i++){vec3 p=E+r*t;q=VPr*vec4(p,1.);s=clamp(q.xy/max(q.w,.01)*.5+.5,.002,.998);vec3 v=p-Cr;float l=max(length(v),1e-3);t=clamp(t+(distance(em(s),Cr)-l)*clamp(dot(r,v/l),.35,1.),.03,14.);}
        vec3 p=E+r*t;q=VPr*vec4(p,1.);vec2 z=q.xy/max(q.w,.01)*.5+.5;if(q.w<=.01||any(lessThan(z,vec2(0.)))||any(greaterThan(z,vec2(1.)))){vec4 q2=VPr2*vec4(E+r*4.,1.);vec2 z2=q2.xy/max(q2.w,.01)*.5+.5;vec3 k=p-C;if(uR2>.5&&q2.w>.01&&all(greaterThan(z2,vec2(.001)))&&all(lessThan(z2,vec2(.999))))c=textureLod(tR2,z2,0.).rgb;else c=textureLod(tP,k,0.).a>.02?textureLod(tD,k,0.).rgb:lisa(clamp(z,.002,.998));}else c=lisa(z);}
        o=vec4(uV>.5?vi(c,u):c,1.);}`, { tR: U2(null), tZ: U2(null), tR2: U2(null), VPr2: U2(M4()), uR2: U2(0), tP: pn.tP, tD: this.pVe.u.tD, VPr: U2(M4()), iVPr: U2(M4()), E: U2(V3()), Cr: U2(V3()), C: U2(this.C), uM: pn.uM, uT: pn.uT, px: pn.px, pr: U2(new Vector2()), uDir: U2(1), uV: U2(1) });
    this.Re = [0, 1].map(() => ({ cj: null, rt: null, VP: M4(), iVP: M4(), p: V3(), cam: new PerspectiveCamera() }));
    for (const e of this.Re) {
      e.cam.matrixWorldAutoUpdate = false;
    }
    this.iR = 0;
    this.reOk = false;
    this.fatR = 1;
    this.msR = 20;
    this.mTV = new RawShaderMaterial({
      glslVersion: GLSL3,
      depthTest: false,
      depthWrite: false,
      side: DoubleSide,
      transparent: true,
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlphaFactor,
      uniforms: { ...g, ...pn, tEmi: U2(null), tF: U2(null), tZ: U2(null), iVP: U2(M4()), olho: U2(V3()), C: U2(this.C), k: U2(V3()), M: U2(M4()), VP: U2(M4()), VPr: U2(M4()), uMo: U2(0) },
      vertexShader: `precision highp float;in vec3 position;in vec2 uv;uniform mat4 M,VP;out vec2 u;out vec3 P;void main(){vec4 w=M*vec4(position,1.);P=w.xyz;u=uv;gl_Position=VP*w;}`,
      fragmentShader: `precision highp float;precision highp int;precision highp sampler2D;in vec2 u;in vec3 P;out vec4 o;${UC}${COR}uniform sampler2D tEmi,tF,tZ;uniform samplerCube tP;uniform vec3 k,olho,C;uniform mat4 iVP,VPr;uniform vec2 px;uniform int uMo;/* a tela tem brilho próprio: não estoura quando a sala é escura */vec3 tela(vec3 c){c=agx(c*uWB*exp2(ev)*.85);float y=lum(c),t=y<.84?.84*pow(max(y,1e-4)/.84,uCtr):y;return clamp(c*t/max(y,1e-4),0.,1.);}void main(){vec2 s=gl_FragCoord.xy*px,b=min(u,1.-u)/max(fwidth(u),vec2(1e-6));float v=clamp(min(b.x,b.y),0.,1.);
        if(uMo==0){float d=distance(P,olho),t=.014+d*.006,a=0.;for(int i=0;i<4;i++){vec2 q=s+(vec2(float(i&1),float(i>>1))-.5)*px;vec4 w=iVP*vec4(vec3(q,textureLod(tZ,q,0.).r)*2.-1.,1.);a+=step(d-t,distance(w.xyz/w.w,olho))*.25;}o=vec4(0.,0.,0.,a*v);return;}
        if(uMo==3){vec4 q=VPr*vec4(P,1.);vec2 z=q.xy/q.w*.5+.5;vec4 w=iVP*vec4(vec3(z,textureLod(tZ,z,0.).r)*2.-1.,1.);float d=distance(P,olho);v*=step(d-.02-d*.01,distance(w.xyz/w.w,olho));}else if(uMo==1)v*=1.-textureLod(tF,s,0.).a;else{vec3 q=P-C;v*=step(length(q)-.05-length(q)*.02,textureLod(tP,q,0.).a);}
        o=vec4(tela(texture(tEmi,u,-.5).rgb*k)*v,v);}`
    });
    this.qTV = new Mesh(new BufferGeometry(), this.mTV);
    this.qTV.frustumCulled = false;
    this.cTV = new Scene();
    this.cTV.add(this.qTV);
    this.cTV.matrixWorldAutoUpdate = false;
    this.kTV = new Camera();
    this.F = [];
    this.k = 1;
    this.dur = 0.35;
    this.modo = "nada";
    this.pend = true;
    this.ultMov = -1e9;
    this.ver = 0;
    this.tiles = [];
    for (let f = 0; f < 6; f++) for (let y = 0; y < this.K; y++) for (let x = 0; x < this.K; x++) this.tiles.push({ f, x, y, ver: -1, n: 0 });
    this.Q = 8;
    this.custo = 20;
    this.nf = 0;
    this.camK = new PerspectiveCamera(90, 1, 0.02, 40);
    [1, 2, 3].forEach((l) => this.camK.layers.enable(l));
    this.camK.matrixWorldAutoUpdate = false;
    this.kA = V3();
    this.rf = V3();
    this.N = 0;
  }
  _cubos(N) {
    const cu = (n, tipo, mip) => {
      const t = new WebGLCubeRenderTarget(n, { type: tipo, generateMipmaps: false, minFilter: mip ? LinearMipmapLinearFilter : LinearFilter, magFilter: LinearFilter, depthBuffer: false });
      t.texture.colorSpace = NoColorSpace;
      return t;
    };
    for (const t of this.cubo || []) t.dispose();
    const H = HalfFloatType, B = UnsignedByteType;
    const nx = this.eco ? 512 : N / 2;
    this.P = [cu(N, H, true), cu(N, H, true)];
    this.T = [cu(N / 2, H, true), cu(N / 2, H, true)];
    const Nd = this.Nd = Math.min(this.max, this.r.capabilities.maxCubemapSize || 2048, this.eco ? this.max : Math.max(N, 1792));
    this.D = cu(Nd, B, false);
    this.X = cu(nx, B, false);
    this.D2 = cu(Nd, B, false);
    this.X2 = cu(nx, B, false);
    this.cubo = [...this.P, ...this.T, this.D, this.X, this.D2, this.X2];
    this.N = N;
    this.tem = false;
    for (const t of this.tiles) {
      t.ver = -1;
      t.n = 0;
      t.ok = false;
    }
  }
  tamanho(w, h) {
    const fov = this.rd.cam.projectionMatrix.elements[5];
    const N = this.forca || this.eco && 640 || Math.min(this.max, Math.max(768, Math.ceil(h * fov * 1.12 / 128) * 128));
    if (!this.N || N > this.N && this.N < this.max && N / this.N > 1.08 && this.w !== w) this._cubos(N);
    if (this.w === w && this.h === h) return;
    this.w = w;
    this.h = h;
    for (const f of this.F) f.dispose();
    this.F = [0, 1, 2, 3, 4, 5].map(() => {
      const t = new WebGLRenderTarget(w, h, { depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false });
      t.texture.colorSpace = NoColorSpace;
      return t;
    });
    this.pn.px.value.set(1 / w, 1 / h);
    this.de = 0;
    this.para = 1;
    this.k = 1;
    this.pend = true;
    this.passos = null;
    this.modo = this.tem ? "pano" : "nada";
    this.reOk = false;
    this.itR = null;
  }
  _base(cam) {
    const p = this.pn, t = cam.projectionMatrix.elements;
    p.uM.value.setFromMatrix4(cam.matrixWorld);
    p.uT.value.set(1 / t[0], 1 / t[5]);
    p.tP.value = this.P[0].texture;
    this.pVe.u.tD.value = this.D.texture;
    this.pVe.u.tX.value = this.X.texture;
    p.uO.value.setFromMatrixPosition(cam.matrixWorld).sub(this.C);
    const d = p.uO.value.length();
    p.uIt.value = d < 4e-3 ? 0 : d < 0.25 ? 2 : 4;
  }
  // ---- câmera em movimento: a casa é desenhada de novo, inteira, em 3D, a cada quadro. Nenhuma imagem guardada entra aqui
  // os desenhos ao vivo das peças novas ficam prontos antes de elas aparecerem
  async aquece(novos) {
    const R2 = this.rapido(), r = this.r;
    const g = new Group(), vi = /* @__PURE__ */ new Set();
    for (const it of novos) for (const m of it.malhas) {
      const x = m.material;
      if (!x?.isRawShaderMaterial || !x.opc) continue;
      const q = R2.veste(x);
      const k = q.fragmentShader.length + q.kd + q.vertexShader.length;
      if (vi.has(k)) continue;
      vi.add(k);
      g.add(new Mesh(m.geometry, q));
    }
    await this._compila(g);
  }
  // só pede um quadro novo quando a placa já acabou o anterior: sem fila, o toque responde na hora e o resto do programa não fica esperando
  _pronto() {
    const F3 = this.fV ||= [], g = this.r.getContext();
    while (F3.length) {
      const s = g.isSync(F3[0]) ? g.getSyncParameter(F3[0], g.SYNC_STATUS) : g.SIGNALED;
      if (s !== g.SIGNALED && !g.isContextLost()) break;
      g.deleteSync(F3.shift());
    }
    return F3.length < ((this.msV || 0) > 34 ? 1 : 2);
  }
  // sem placa de vídeo o navegador para tudo para copiar a tela enquanto ela é desenhada. Então: desenha fora da tela, segue a vida, e só copia quando está pronto
  _solto(quer, nit) {
    const g = this.r.getContext();
    if (quer) this.qV = { nit };
    let mostra = false;
    if (this.fP && !g.isSync(this.fP)) this.fP = null;
    if (this.fP) {
      if (g.getSyncParameter(this.fP, g.SYNC_STATUS) !== g.SIGNALED && !g.isContextLost() && performance.now() - this.tP < 4e3) return;
      g.deleteSync(this.fP);
      this.fP = null;
      mostra = true;
      this._telaVivo(null);
      this.r.setRenderTarget(null);
    }
    if (!this.qV) return;
    const vai3 = () => {
      const q = this.qV;
      if (!q || this.fP || this.modo !== "vivo" || this.trava || this.quieta || g.isContextLost() || !this._podeVivo()) return;
      this.qV = null;
      const n = performance.now();
      if (!q.nit && this.tV && n - this.tV < 1e3) this._ritmo((n - this.tV) / 1e3);
      this.tV = n;
      this._vivo(q.nit);
      this.r.setRenderTarget(null);
      this.fP = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
      this.tP = n;
      g.flush();
    };
    if (mostra) setTimeout(vai3, 0);
    else vai3();
  }
  _marca() {
    const g = this.r.getContext(), f = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
    if (f) this.fV.push(f);
    g.flush();
  }
  rapido() {
    return this.rap ||= Object.assign(new Rapido(this.rd, 1), { esconde: false });
  }
  // prepara as receitas sem prender a tela: a placa faz por trás; onde ela não sabe fazer isso, uma de cada vez com respiro no meio
  async _compila(g) {
    const r = this.r, c = new Scene();
    try {
      if (r.getContext().getExtension("KHR_parallel_shader_compile")) {
        c.add(g);
        await Promise.race([r.compileAsync(c, this.rd.cam), new Promise((k) => setTimeout(k, 8e3))]);
      } else for (const m of [...g.children]) {
        const q = new Scene();
        q.add(m);
        r.compile(q, this.rd.cam);
        const pr = r.properties.get(m.material).currentProgram;
        pr?.getUniforms();
        await new Promise((k) => setTimeout(k, 12));
      }
    } catch (e) {
      console.warn(e);
    }
  }
  _podeVivo() {
    if ((this.monta ? this.monta() : this.ocupada?.()) || this.trocando) return false;
    const s = this.rd.sala, W = this.qS ||= /* @__PURE__ */ new WeakMap(), q = W.get(s);
    if (q === void 0) {
      W.set(s, false);
      const I = [];
      for (const x of this.rd.salas) if (x === s || x.viu) x.cena.traverseVisible((o) => o.isMesh && I.push(o));
      this.aquece([{ malhas: I }]).then(() => {
        W.set(s, true);
        this.novaTela = true;
      });
    }
    return q === true;
  }
  _pMede() {
    this.pMede ||= new Passe(`out vec4 o;uniform sampler2D a,b;uniform float k;void main(){float s=0.,w=0.;for(int y=0;y<9;y++)for(int x=0;x<12;x++){vec3 c=vec3(0.);for(int j=0;j<6;j++)for(int i=0;i<6;i++){vec2 u=(vec2(x,y)+(vec2(i,j)+.5)/6.)/vec2(12.,9.);c+=min(textureLod(a,u,0.).rgb+textureLod(b,u,0.).rgb*k,vec3(60.));}float l=dot(c/36.,vec3(.2126,.7152,.0722));vec2 q=(vec2(x,y)+.5)/vec2(12.,9.)-.5;float f=exp(-dot(q,q)*3.);s+=log2(clamp(l,.0012,30.))*f;w+=f;}o=vec4(s/w,0.,0.,1.);}`, { a: U2(null), b: U2(null), k: U2(0) });
    return this.pMede;
  }
  // claridade do ponto de vista, medida com as mesmas receitas leves
  _medeVivo() {
    const rd = this.rd, p = rd.pos, R2 = this.rapido(), w = 160, h = Math.max(2, Math.round(160 * rd.rh / rd.rw));
    let t = this.rtM;
    if (!t || t.height !== h) {
      t?.dispose();
      t = this.rtM = new WebGLRenderTarget(w, h, { type: HalfFloatType, depthBuffer: true, generateMipmaps: false });
    }
    const m = G.uMip.value, re = G.uRes.value.clone(), pa = G.uPan.value;
    G.uMip.value = 0;
    G.uPan.value = 0;
    G.uRes.value.set(w, h);
    G.uPlano.value.set(0, 0, 0, 1e3);
    R2.u.uLin.value = 1;
    try {
      R2.desenha(t, rd.cam, rd.rh);
    } finally {
      R2.u.uLin.value = 0;
      G.uMip.value = m;
      G.uRes.value.copy(re);
      G.uPan.value = pa;
    }
    const u = this._pMede().u;
    u.a.value = t.texture;
    u.b.value = t.texture;
    u.k.value = 0;
    this._passo(this.pMede, p.E[1]);
    p.E.reverse();
    p.primeira = false;
    p.pFim.u.tE.value = p.E[0].texture;
  }
  _exVivo() {
    const p = this.rd.pos, X = this.rapido().ex, vale = this._claroVale();
    if (!vale) {
      const k = this.ver + "." + (this.rd.sala.nE ||= this.nE = (this.nE || 0) + 1);
      if (this.kEx !== k) {
        if (!this.medida && !this.tem || this.sEx !== this.rd.sala || !this.r.properties.get(p.E[0]).__webglFramebuffer) this._medeVivo();
        this.sEx = this.rd.sala;
        this.kEx = k;
      }
    }
    X.tM.value = p.E[0].texture;
    X.uCl.value = vale ? this.claroP : -99;
    X.uEv.value = 2 ** p.pFim.u.ev.value;
    this.aViv = 1;
  }
  _vivo(cheio) {
    const rd = this.rd, r = this.r, R2 = this.rapido();
    if (rd.cuboSujo > 0) {
      if (this.cuboFeito !== rd.sala) rd._cubo(6);
      else if ((this.nC = (this.nC || 0) + 1) % ((this.msV || 0) > 30 ? 5 : 2) === 0) rd._cubo(1);
    }
    this.cuboFeito = rd.sala;
    for (const s of rd.salas) if (s !== rd.sala && s.viu && s.pronta && s.cuboSujo > 0) {
      rd._cubo(1, s);
      break;
    }
    this.escV ||= this.semPlaca ? 0.6 : 1;
    const e = cheio ? 1 : this.escV, w = Math.max(2, Math.round(rd.rw * e)), h = Math.max(2, Math.round(rd.rh * e));
    const kr = cheio && this.escV < 1 ? "rtN" : "rtV";
    let t = this[kr];
    this.agV = kr;
    if (!t || t.width !== w || t.height !== h) {
      t?.dispose();
      t = this[kr] = new WebGLRenderTarget(w, h, { samples: 4, depthBuffer: true, generateMipmaps: false, minFilter: LinearFilter, magFilter: LinearFilter });
      t.texture.colorSpace = NoColorSpace;
    }
    if (!(this.duplo?.() && this.aViv)) this._exVivo();
    const D2 = rd.tvSala(), q = D2.corViva || D2.grupos[6], r6 = D2.U.uR6.value;
    R2.u.uTvK.value.set(q[0] * r6, q[1] * r6, q[2] * r6);
    const mip = G.uMip.value, res = G.uRes.value.clone(), pan = G.uPan.value;
    G.uMip.value = 0;
    G.uPan.value = 0;
    G.uRes.value.set(w, h);
    G.uPlano.value.set(0, 0, 0, 1e3);
    const P = rd.cam.projectionMatrix.clone(), Q = rd._planos("viv", w, h), c0 = rd._c;
    rd._c = { w, h };
    rd._espelho(Q, P, R2);
    G.uRes.value.set(w, h);
    R2.desenha(t, rd.cam, h);
    rd._c = c0;
    G.uMip.value = mip;
    G.uRes.value.copy(res);
    G.uPan.value = pan;
  }
  _telaVivo(alvo) {
    this.pViv ||= new Passe(`out vec4 o;${VI}uniform sampler2D t;uniform vec2 px;uniform float uV;void main(){vec2 u=gl_FragCoord.xy*px;vec3 c=textureLod(t,u,0.).rgb;o=vec4(uV>.5?vi(c,u):c,1.);}`, { t: U2(null), px: this.pn.px, uV: U2(1) });
    this.pViv.u.uV.value = alvo ? 0 : 1;
    this.pViv.u.t.value = this[this.agV].texture;
    this._passo(this.pViv, alvo);
  }
  // o detalhe acompanha o que o aparelho aguenta, em degraus, sem ficar trocando toda hora
  _ritmo(dt) {
    const m = this.msV = (this.msV || dt * 1e3) * 0.85 + dt * 1e3 * 0.15;
    if (++this.nV < 16) return;
    const E = this.semPlaca ? [0.85, 0.7, 0.6, 0.5] : [1, 0.88, 0.78, 0.7], i = E.indexOf(this.escV);
    if (m > 26 && i < E.length - 1) {
      this.escV = E[i + 1];
      this.nV = 0;
      this.msV = 0;
      this.topo = performance.now();
    } else if (m < 17.4 && i > 0 && performance.now() - (this.topo || 0) > 6e3) {
      this.escV = E[i - 1];
      this.nV = 0;
      this.msV = 0;
    }
  }
  _passo(p, rt, face) {
    const r = this.r;
    r.setRenderTarget(rt, face);
    r.render(p.c, p.cam);
  }
  _mistura(alvo) {
    const u = this.pMix.u, F3 = this.F;
    u.a.value = F3[this.de * 2].texture;
    u.ax.value = F3[this.de * 2 + 1].texture;
    u.b.value = F3[this.para * 2].texture;
    u.bx.value = F3[this.para * 2 + 1].texture;
    u.k.value = this.k * this.k * (3 - 2 * this.k);
    this._passo(this.pMix, alvo);
  }
  _atual(alvo) {
    if (this.modo === "vivo") this._telaVivo(alvo);
    else if (this.modo === "real") this._mostra(alvo, 1);
    else if (this.modo === "pano") {
      this._base(this.rd.cam);
      const g = this.soPano && this.pn.uIt.value ? 6 : 0;
      this.pVe.u.uGr.value = g;
      if (g) {
        const a = Math.ceil(this.w / g), b = Math.ceil(this.h / g);
        if (!this.Gr || this.Gr.width !== a || this.Gr.height !== b) {
          this.Gr?.dispose();
          this.Gr = new WebGLRenderTarget(a, b, { depthBuffer: false, type: FloatType, format: RedFormat, minFilter: NearestFilter, magFilter: NearestFilter, generateMipmaps: false });
        }
        this.pGr.u.uPg.value.set(g / this.w, g / this.h);
        this._passo(this.pGr, this.Gr);
        this.pVe.u.tG.value = this.Gr.texture;
      }
      this._passo(this.pVe, alvo);
    } else this._mistura(alvo);
  }
  // quanto a TV ilumina agora, comparado à luz de referência com que a imagem foi revelada
  _luzTV() {
    const D2 = this.rd.tvSala(), r6 = D2.U.uR6.value, g = D2.corViva || D2.grupos[6], m = (D2.picoViva || Math.max(...g)) * r6, q = D2.luz.mix.texture.id + "." + D2.viva;
    if (this.viv0 !== q) {
      this.viv0 = q;
      this.rf.set(0, 0, 0);
      this.tvNova = true;
    }
    if (!(m > 1e-4)) return this.kA.set(0, 0, 0);
    const r = this.rf;
    if (m > Math.max(r.x, 1e-4) * 1.6 || r.x === 0) {
      r.setScalar(m * 1.15);
      this.tvNova = true;
    }
    const f = (c) => Math.min(1.25, Math.pow(Math.max(c, 0) * r6 / r.x, 0.72));
    return this.kA.set(f(g[0]), f(g[1]), f(g[2]));
  }
  _tvs(itens, modo, alvo) {
    const r = this.r, cam = this.rd.cam, u = this.mTV.uniforms;
    if (modo === 3) {
      const e = this.Re[this.iR];
      u.VPr.value.copy(e.VP);
      u.iVP.value.copy(e.iVP);
      u.olho.value.copy(e.p);
      u.tZ.value = e.cj.cor.depthTexture;
    }
    u.VP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    if (modo === 3) u.VP.value.copy(this.vpM);
    else if (!alvo) {
      if (this.vpF) u.VP.value.copy(this.vpF);
      else this.vpU = (this.vpU || M4()).copy(u.VP.value);
    }
    u.uMo.value = modo;
    {
      const f = this.F[this.para * 2];
      u.tF.value = f && f !== alvo ? f.texture : this.F[(1 - this.para) * 2]?.texture;
    }
    for (const it of itens) for (const m of it.malhas) {
      const s = m.material.uniforms;
      if (s?.uTex?.value !== 4 || !m.visible || !it.g.visible) continue;
      u.tEmi.value = s.tEmi.value;
      u.k.value.copy(s.uEmi.value).multiplyScalar(s.uLig.value);
      this.rd.mundo(m, u.M.value);
      this.qTV.geometry = m.geometry;
      this.mTV.uniformsNeedUpdate = true;
      const ac2 = r.autoClear;
      r.autoClear = false;
      r.setRenderTarget(alvo);
      r.render(this.cTV, this.kTV);
      r.autoClear = ac2;
    }
  }
  // mede a claridade da sala em um desenho pequeno, de uma vez: sem isso o que a imagem guardada não viu sairia escuro no movimento
  // a placa prepara cada tipo de material na primeira vez que o desenha: aqui isso é feito aos poucos, atrás da imagem pronta, para o primeiro passo não engasgar
  *_aquece(sala = null, pressa = null) {
    const rd = this.rd, r = this.r, p = rd.pos, w = 320, h = Math.max(2, Math.round(320 * rd.rh / rd.rw));
    const c = this.cM?.h === h ? this.cM : this.cM = (p._solta(this.cM), p._conj(w, h, 0));
    const T2 = [], um = /* @__PURE__ */ new Map(), Q = this.quentes ||= /* @__PURE__ */ new Set();
    rd.segura();
    (sala || rd).cena.traverse((o) => {
      if (!o.isMesh || !o.visible || o.gancho) return;
      T2.push(o);
      const m = o.material, k = JSON.stringify(m.defines || 0) + m.type + (m.isRawShaderMaterial || m.isShaderMaterial ? m.fragmentShader.length + "." + m.vertexShader.length : "") + m.side + m.transparent + m.blending + !!o.isInstancedMesh + m.depthWrite + m.depthTest + m.depthFunc + (m.customProgramCacheKey?.() || "") + Object.entries(o.geometry.attributes).map(([n, x]) => n + x.itemSize + (x.array || x.data?.array)?.constructor.name[0] + x.normalized).sort() + !!o.geometry.index + Object.keys(m.uniforms || 0).filter((n) => m.uniforms[n]?.value?.isTexture).map((n) => {
        const x = m.uniforms[n].value;
        return n + [x.format, x.type, x.minFilter, x.magFilter, x.wrapS, x.wrapT, x.anisotropy, x.colorSpace, x.internalFormat];
      });
      if (!Q.has(k) && !um.has(k)) um.set(k, o);
    });
    const L = [...um.values()], K = [...um.keys()].map((k) => [k]), R2 = T2.filter((o) => !L.includes(o));
    const n0 = L.length;
    for (let j = 0, z = Math.max(4, Math.ceil(R2.length / 20)); j < R2.length; j += z) {
      L.push(R2.slice(j, j + z));
      K.push([]);
    }
    for (let i = 0; i < L.length; i++) {
      if (i >= n0 && pressa?.()) break;
      const S = new Set(i < n0 ? [L[i]] : L[i]), V2 = [];
      for (const o of T2) if (o.visible && !S.has(o)) {
        o.visible = false;
        V2.push(o);
      }
      const fc = [...S].map((o) => {
        const f = o.frustumCulled;
        o.frustumCulled = false;
        return f;
      });
      const c0 = rd._c, at = p.at, g = {};
      for (const n of ["uMip", "uQd", "uSSR", "uPan"]) g[n] = G[n].value;
      const res = G.uRes.value.clone();
      rd._c = c;
      try {
        for (const n in g) G[n].value = 0;
        if (sala) {
          G.uRes.value.set(c.w, c.h);
          G.uPlano.value.set(0, 0, 0, 1e3);
          const ps = sala.portas;
          sala.portas = [];
          try {
            rd._passe(c.cor, rd.cam, 0, void 0, sala);
          } finally {
            sala.portas = ps;
          }
        } else rd._principal(c, rd.cam.projectionMatrix.clone(), null);
      } finally {
        for (const o of V2) o.visible = true;
        [...S].forEach((o, j) => {
          o.frustumCulled = fc[j];
        });
        rd._c = c0;
        p.at = at;
        for (const n in g) G[n].value = g[n];
        G.uRes.value.copy(res);
        r.setRenderTarget(null);
      }
      K[i].forEach((k) => Q.add(k));
      rd.segura();
      yield;
    }
    if (!sala) this._medeJa();
  }
  _medeJa() {
    this.itA = null;
    this.rd.sala.crua = false;
    const rd = this.rd, r = this.r, p = rd.pos, w = 320, h = Math.max(2, Math.round(320 * rd.rh / rd.rw));
    if (this.cM && this.cM.h !== h) {
      p._solta(this.cM);
      this.cM = null;
    }
    const c = this.cM ||= p._conj(w, h, 0);
    const c0 = rd._c, at = p.at, g = {};
    for (const n of ["uMip", "uQd", "uSSR", "uPan"]) g[n] = G[n].value;
    const res = G.uRes.value.clone();
    rd._c = c;
    try {
      for (const n in g) G[n].value = 0;
      rd._principal(c, rd.cam.projectionMatrix.clone(), null);
      this._pMede();
      const u = this.pMede.u;
      u.a.value = c.cor.textures[0];
      u.b.value = c.cor.textures[1];
      u.k.value = this.rd.r6 > 0 ? this.rf.x : 0;
      this._passo(this.pMede, p.E[1]);
      p.E.reverse();
      p.primeira = false;
      p.pFim.u.tE.value = p.E[0].texture;
      if (this.tem) {
        this.pCal ||= new Passe(`out vec4 o;${UC}${COR}uniform sampler2D a,b,tZ;uniform float k;uniform highp samplerCube tP;uniform samplerCube tD,tCubo;uniform mat4 iVP;uniform vec3 C,O;void main(){float m0=texelFetch(tE,ivec2(0),0).r,S[17];for(int i=0;i<17;i++)S[i]=0.;float n=0.;for(int y=0;y<14;y++)for(int x=0;x<18;x++){vec2 u=(vec2(x,y)+.5)/vec2(18.,14.);float z=textureLod(tZ,u,0.).r;vec4 h=textureLod(a,u,0.);if(z>.99999)continue;vec4 w=iVP*vec4(vec3(u,z)*2.-1.,1.);vec3 q=w.xyz/w.w-C;float l=length(q),d=textureLod(tP,q,0.).a;if(abs(d-l)>.012+l*.01)continue;float g=lum(textureLod(tD,q,1.).rgb);if(g<.06||g>.93)continue;vec3 c=h.rgb+textureLod(b,u,0.).rgb*k;float lb=lum(textureLod(tCubo,q+C-O,4.).rgb);n+=1.;for(int i=0;i<17;i++){float v=lum(revelaE(c,lb,expoM(exp2(m0+(float(i)-8.)*.15))));S[i]+=min(abs(v-g)/(g+.08),.6);}}int j=8;for(int i=0;i<17;i++)if(S[i]<S[j])j=i;float f=0.;if(j>0&&j<16){float A=S[j-1],B=S[j],D=S[j+1];f=clamp(.5*(A-D)/max(A-2.*B+D,1e-5),-.5,.5);}o=vec4(m0+(n>24.?(float(j)-8.+f)*.15:0.),n,0.,1.);}`, { ...this.pn, ev: p.pFim.u.ev, uMeio: p.pFim.u.uMeio, uRef: p.pFim.u.uRef, uSom: p.pFim.u.uSom, uCtr: p.pFim.u.uCtr, uLk: p.pFim.u.uLk, uWB: p.pFim.u.uWB, tE: p.pFim.u.tE, a: U2(null), b: U2(null), tZ: U2(null), k: U2(0), tP: U2(null), tD: U2(null), tCubo: G.tCubo, iVP: U2(M4()), C: U2(this.C), O: U2(V3()) });
        const q = this.pCal.u, cam = rd.cam;
        q.a.value = c.cor.textures[0];
        q.b.value = c.cor.textures[1];
        q.tZ.value = c.cor.depthTexture;
        q.k.value = u.k.value;
        q.tP.value = this.P[0].texture;
        q.tD.value = this.D.texture;
        q.O.value.setFromMatrixPosition(cam.matrixWorld);
        q.iVP.value.copy(M4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)).invert();
        this._passo(this.pCal, p.E[1]);
        p.E.reverse();
        p.pFim.u.tE.value = p.E[0].texture;
      }
      this.medida = true;
    } finally {
      rd._c = c0;
      p.at = at;
      for (const n in g) G[n].value = g[n];
      G.uRes.value.copy(res);
      r.setRenderTarget(null);
    }
  }
  // imagem nova pronta: revela por trás, em partes, e entra por dissolução a partir do que está na tela
  *_entra(itens, dur) {
    const rd = this.rd, cam = rd.cam, p = rd.pos, J = p.pJunta.u, at = p.at, l = [0, 1, 2].find((i) => i !== this.de && i !== this.para), A = this.F[l * 2], B = this.F[l * 2 + 1];
    const tv = this.rf.x > 0 && this.rd.r6 > 0, med = J.uMed.value.clone(), tem = J.uTem.value, uA = J.uA.value;
    const telas = rd._telas(itens, true);
    const faz2 = function* (alvo, on, exp) {
      const poe = () => {
        J.uTem.value = on ? 1 : 0;
        J.uA.value = 0;
        if (on) J.uMed.value.setScalar(this.rf.x);
      };
      const volta = () => {
        J.uTem.value = tem;
        J.uA.value = uA;
        J.uMed.value.copy(med);
      };
      const fixo = this._claroVale();
      if (fixo) this._poeClaro(this.claroP);
      for (const _ of p.passosMostra(cam, 30, { telas: on ? telas : null, alvo, exp: exp && !fixo, poe, volta })) yield;
    }.bind(this);
    if (tv) {
      yield* faz2(B, true, true);
      yield;
    }
    yield* faz2(A, false, !tv);
    {
      const m = this._mascara(at);
      this._tvs(itens, 0, A);
      m();
    }
    const s = [0, 1, 2].find((i) => i !== l && i !== this.para);
    if (this.modo === "pano") {
      this._base(cam);
      const x = this.pTira.u;
      x.uX.value = 0;
      this._passo(this.pTira, this.F[s * 2]);
      if (tv) {
        x.uX.value = 1;
        this._passo(this.pTira, this.F[s * 2 + 1]);
      }
    } else if (this.modo === "vivo") {
      this._telaVivo(this.F[s * 2]);
      if (tv) this._telaVivo(this.F[s * 2 + 1]);
    } else if (this.modo === "real") {
      this._mostra(this.F[s * 2], 0);
      if (tv) this._mostra(this.F[s * 2 + 1], 0);
    } else if (this.modo === "foto" && this.k < 1) {
      this.fila = null;
      this.pJun.mat.blendAlpha = this.k * this.k * (3 - 2 * this.k);
      const ac2 = this.r.autoClear;
      this.r.autoClear = false;
      for (const q of tv ? [0, 1] : [0]) {
        this.pJun.u.b.value = this.F[this.para * 2 + q].texture;
        this._passo(this.pJun, this.F[s * 2 + q]);
      }
      this.r.autoClear = ac2;
    } else {
      this.de = this.para;
      this.para = l;
      this.k = 0;
      this.dur = this.modo === "nada" ? 0.01 : dur;
      this.modo = "foto";
      this.deCubo = false;
      return;
    }
    this.de = s;
    this.para = l;
    this.k = 0;
    this.dur = dur;
    this.modo = "foto";
    this.deCubo = false;
  }
  // o que se mexe agora (porta, persiana, ventilador, móvel arrastado): desenha só o retângulo dele, em resolução total, direto na imagem da tela
  _vivos(L, itens) {
    const rd = this.rd, r = this.r, p = rd.pos, cam = rd.cam, X = rd.rw, Y = rd.rh;
    const Q = [];
    for (const it of L) {
      let q = rd._ret(it);
      const a = it.rAnt;
      it.rAnt = q;
      if (a && q) {
        const x = Math.min(a.x, q.x), y = Math.min(a.y, q.y);
        q = { x, y, w: Math.max(a.x + a.w, q.x + q.w) - x, h: Math.max(a.y + a.h, q.y + q.h) - y };
      } else q = q || a;
      if (!q) continue;
      q = { ...q };
      for (let i = 0; i < Q.length; i++) {
        const b = Q[i];
        if (q.x < b.x + b.w && b.x < q.x + q.w && q.y < b.y + b.h && b.y < q.y + q.h) {
          const x = Math.min(b.x, q.x), y = Math.min(b.y, q.y);
          q = { x, y, w: Math.max(b.x + b.w, q.x + q.w) - x, h: Math.max(b.y + b.h, q.y + q.h) - y };
          Q.splice(i, 1);
          i = -1;
        }
      }
      Q.push(q);
    }
    if (!Q.length) return false;
    const gA = G.uG.value.map((x) => x.clone());
    if (this.gFoto) G.uG.value.forEach((x, i) => x.copy(this.gFoto[i]));
    const c0 = rd._c, at = p.at, g = {};
    for (const k of ["uMip", "uQd", "uSSR", "tPla", "tEsp", "tEsp6", "tAnt", "tZa"]) g[k] = G[k].value;
    const res = G.uRes.value.clone();
    const c = rd._c = p.conjunto("viv", X, Y, this.eco ? 2 : 4), R2 = rd._planos("fix", X, Y), tv = this.rf.x > 0 && this.rd.r6 > 0;
    G.uMip.value = -0.3;
    G.tPla.value = R2.P.texture;
    G.tEsp.value = R2.E.textures[0];
    G.tEsp6.value = R2.E.textures[1];
    rd._ssr(c, true);
    const sub = (rt, q, e, f) => {
      const x = Math.floor(q.x * e), y = Math.floor(q.y * e), w = Math.ceil(q.w * e), h = Math.ceil(q.h * e);
      rt.viewport.set(x, y, w, h);
      rt.scissor.set(x, y, w, h);
      rt.scissorTest = true;
      f();
      rt.viewport.set(0, 0, rt.width, rt.height);
      rt.scissor.set(0, 0, rt.width, rt.height);
      rt.scissorTest = false;
    };
    for (const q of Q) {
      const gx = Math.max(0, q.x - 16 & ~1), gy = Math.max(0, q.y - 16 & ~1), qg = { x: gx, y: gy, w: Math.min(X, q.x + q.w + 16) - gx, h: Math.min(Y, q.y + q.h + 16) - gy };
      rd._principal(c, cam.projectionMatrix.clone(), qg);
      const ac2 = r.autoClear;
      r.autoClear = false;
      p._usa(c, cam, cam.projectionMatrix);
      sub(c.ao, qg, 0.5, () => p.pAO.vai(r, c.ao));
      p.pAB.u.px.value.set(2 / X, 2 / Y);
      p.u.tA.value = c.ao.texture;
      sub(c.ao2, qg, 0.5, () => p.pAB.vai(r, c.ao2));
      const u = this.pJa.u, F3 = this.F;
      u.tH.value = c.cor.textures[0];
      u.tH1.value = c.cor.textures[1];
      u.tA.value = c.ao2.texture;
      u.tB.value = p.Bu[0].texture;
      u.tL.value = p.B[3].texture;
      const A = F3[this.para * 2], B = F3[this.para * 2 + 1];
      u.uTv.value = 0;
      sub(A, q, 1, () => this._passo(this.pJa, A));
      if (tv) {
        u.uTv.value = this.rf.x;
        sub(B, q, 1, () => this._passo(this.pJa, B));
      }
      if (itens.length) {
        const m = this._mascara(c);
        A.scissor.set(q.x, q.y, q.w, q.h);
        A.scissorTest = true;
        this._tvs(itens, 0, A);
        A.scissor.set(0, 0, X, Y);
        A.scissorTest = false;
        m();
      }
      r.autoClear = ac2;
    }
    for (const k in g) G[k].value = g[k];
    G.uG.value.forEach((x, i) => x.copy(gA[i]));
    G.uRes.value.copy(res);
    rd._c = c0;
    p.at = at;
    if (at) p._usa(at, cam, cam.projectionMatrix);
    return true;
  }
  // furo onde a TV aparece, com quem está na frente dela
  _mascara(c) {
    const u = this.mTV.uniforms, cam = this.rd.cam, m = this.mTV;
    u.tZ.value = c.cor.depthTexture;
    u.iVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert();
    u.olho.value.copy(cam.position);
    m.blendSrc = ZeroFactor;
    m.blendDst = OneFactor;
    m.blendSrcAlpha = ZeroFactor;
    m.blendDstAlpha = OneMinusSrcAlphaFactor;
    return () => {
      m.blendSrc = OneFactor;
      m.blendDst = OneMinusSrcAlphaFactor;
      m.blendSrcAlpha = m.blendDstAlpha = null;
    };
  }
  _face(f, C2 = this.C) {
    const k = this.camK, d = this.rd.camC[f].dir;
    k.up.set(d[3], d[4], d[5]);
    k.position.copy(C2);
    k.lookAt(C2.x + d[0], C2.y + d[1], C2.z + d[2]);
    k.updateMatrixWorld(true);
    k.matrixWorld.compose(k.position, k.quaternion, k.scale);
    k.matrixWorldInverse.copy(k.matrixWorld).invert();
    this.fc.uM.value.setFromMatrix4(k.matrixWorld);
    return k;
  }
  _dir(t, a, b, v) {
    const k = this._face(t.f);
    return v.set((t.x + a) / this.K * 2 - 1, (t.y + b) / this.K * 2 - 1, -1).applyQuaternion(k.quaternion);
  }
  // desenha num pedaço de uma face do cubo
  _em(p, rt, f, t) {
    const n = rt.width;
    this.fc.px.value.set(1 / n, 1 / n);
    if (t) {
      const q = n / this.K;
      rt.viewport.set(t.x * q, t.y * q, q, q);
      rt.scissor.set(t.x * q, t.y * q, q, q);
      rt.scissorTest = true;
    }
    this._passo(p, rt, f);
    if (t) {
      rt.viewport.set(0, 0, n, n);
      rt.scissor.set(0, 0, n, n);
      rt.scissorTest = false;
    }
  }
  _mips(rt) {
    const g = this.r.getContext(), t = this.r.properties.get(rt.texture).__webglTexture;
    if (!t) return;
    this.r.state.bindTexture(g.TEXTURE_CUBE_MAP, t);
    g.generateMipmap(g.TEXTURE_CUBE_MAP);
    this.r.state.unbindTexture();
  }
  _revelaCubo(f, t) {
    const u = this.pBanho.u;
    u.tP.value = this.P[0].texture;
    u.tT.value = this.T[0].texture;
    u.uRf.value.copy(this.rf);
    u.uX.value = 0;
    if (this.eco) {
      const m = this.pBanho.mat;
      this._mescla(this.pBanho, "f");
      m.blendSrc = m.blendSrcAlpha = OneMinusDstAlphaFactor;
      m.blendDst = m.blendDstAlpha = OneFactor;
    }
    const ac2 = this.r.autoClear;
    if (this.eco) this.r.autoClear = false;
    this._em(this.pBanho, this.D, f, t);
    this.r.autoClear = ac2;
    if (this.eco) this._mescla(this.pBanho, null);
    if (this.rf.x > 0 && this.rd.r6 > 0) {
      u.uX.value = 1;
      this._em(this.pBanho, this.X, f, t);
    }
  }
  _mescla(p, tipo, a) {
    const m = p.mat;
    if (!tipo) {
      m.blending = NoBlending;
      return;
    }
    m.transparent = true;
    m.blending = CustomBlending;
    m.blendEquation = AddEquation;
    if (tipo === "k") {
      m.blendSrc = m.blendSrcAlpha = ConstantAlphaFactor;
      m.blendDst = m.blendDstAlpha = OneMinusConstantAlphaFactor;
      m.blendAlpha = a;
    } else {
      m.blendSrc = OneFactor;
      m.blendDst = OneMinusSrcAlphaFactor;
      m.blendSrcAlpha = OneFactor;
      m.blendDstAlpha = OneMinusSrcAlphaFactor;
    }
  }
  // cola a imagem nítida da tela na imagem guardada; se a câmera andou, muda o centro antes
  *_guarda() {
    const rd = this.rd, cam = rd.cam, r = this.r, P = cam.position.clone(), at = rd.pos.at, VP = M4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse), iVP = VP.clone().invert(), para = this.para, am = rd.am;
    const cam0 = cam.matrixWorldInverse.clone(), P0 = cam.projectionMatrix.clone();
    const anda = !this.tem || P.distanceTo(this.C) > 4e-3;
    const i = anda ? 1 : 0, tv = this.rf.x > 0 && this.rd.r6 > 0;
    const semAc = (f) => {
      const ac2 = r.autoClear;
      r.autoClear = false;
      f();
      r.autoClear = ac2;
    };
    if (anda) {
      const u2 = this.pMuda.u;
      for (let f = 0; f < 6; f++) {
        if (this.tem) {
          this._face(f, P);
          u2.tP.value = this.P[0].texture;
          u2.uO.value.copy(P).sub(this.C);
          u2.uIt.value = 5;
          u2.uQual.value = 0;
          this._em(this.pMuda, this.P[1], f);
          yield;
          if (tv) {
            this._face(f, P);
            u2.uO.value.copy(P).sub(this.C);
            u2.uIt.value = 5;
            u2.uQual.value = 1;
            u2.tS.value = this.T[0].texture;
            this._em(this.pMuda, this.T[1], f);
          }
          yield;
          this._face(f, P);
          u2.uO.value.copy(P).sub(this.C);
          u2.uIt.value = 5;
          u2.uQual.value = 1;
          u2.tP.value = this.P[0].texture;
          u2.tS.value = this.D.texture;
          this._em(this.pMuda, this.D2, f);
          if (tv) {
            this._face(f, P);
            u2.tS.value = this.X.texture;
            this._em(this.pMuda, this.X2, f);
          }
        } else for (const c2 of [this.P[1], this.T[1], this.D2, this.X2]) {
          r.setRenderTarget(c2, f);
          r.clear();
        }
      }
    }
    const u = this.pCola.u, H = rd.pos.H[0];
    const poe = () => {
      u.tH.value = H.textures[0];
      u.tH1.value = H.textures[1];
      u.tZ.value = at.cor.depthTexture;
      u.VP.value.copy(VP);
      u.iVP.value.copy(iVP);
      u.C.value.copy(P);
      u.uAO.value = 0;
    };
    const v = V3();
    const ve = (t) => {
      for (let a = 0; a <= 2; a++) for (let b = 0; b <= 2; b++) {
        this._dir(t, a / 2, b / 2, v);
        v.multiplyScalar(2).add(P).applyMatrix4(cam0);
        if (v.z > 0) continue;
        v.applyMatrix4(P0);
        if (Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05) return true;
      }
      return false;
    };
    const vis = this.tiles.filter(ve);
    this._mescla(this.pCola, null);
    let c = 0;
    for (const t of vis) {
      poe();
      this._face(t.f, P);
      semAc(() => {
        u.uQual.value = 0;
        this._em(this.pCola, this.P[i], t.f, t);
        if (tv) {
          u.uQual.value = 1;
          this._em(this.pCola, this.T[i], t.f, t);
        }
      });
      if (++c % 6 === 0) yield;
    }
    this._mips(this.P[i]);
    yield;
    if (tv) {
      this._mips(this.T[i]);
      yield;
    }
    if (anda) {
      this.P.reverse();
      this.T.reverse();
      [this.D, this.D2, this.X, this.X2] = [this.D2, this.D, this.X2, this.X];
      this.C.copy(P);
      this.tem = true;
      for (const t of this.tiles) {
        t.ver = -1;
        t.n = 0;
        t.ok = false;
      }
    }
    c = 0;
    for (const t of vis) {
      this._face(t.f);
      this._revelaCubo(t.f, t);
      if (vis.includes(t)) {
        const F3 = this.F;
        poe();
        u.tH.value = F3[para * 2].texture;
        u.tH1.value = F3[para * 2 + 1].texture;
        this._mescla(this.pCola, "f");
        semAc(() => {
          u.uQual.value = 2;
          this._em(this.pCola, this.D, t.f, t);
          if (tv) {
            u.uQual.value = 3;
            this._em(this.pCola, this.X, t.f, t);
          }
        });
        this._mescla(this.pCola, null);
      }
      if (++c % 4 === 0) yield;
    }
    const n = am >= 16 ? this.Q : Math.min(4, am);
    for (const t of vis) {
      let ok = true;
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        this._dir(t, a, b, v).multiplyScalar(2).add(P).applyMatrix4(cam0);
        if (v.z > 0) {
          ok = false;
          break;
        }
        v.applyMatrix4(P0);
        if (Math.abs(v.x) > 0.9 || Math.abs(v.y) > 0.9) ok = false;
      }
      if (ok) {
        t.ver = this.ver;
        t.n = n;
        t.ok = true;
      }
    }
  }
  // desenha um pedaço da sala fora da vista, somando desenhos até ficar tão nítido quanto a tela
  *_pedaco(t, fino = false) {
    const rd = this.rd, r = this.r, n0 = (fino ? this.Nd : this.N) / this.K, mg = Math.round(n0 * 0.05) * 2, n = n0 + mg * 2, cam = rd.cam, p = rd.pos, s = t.ver === this.ver ? t.n : 0;
    const Nf = n0 * this.K, k = this._face(t.f), x0 = (t.x * n0 - mg) / Nf * 2 - 1, y0 = (t.y * n0 - mg) / Nf * 2 - 1, l = 2 * n / Nf, ne = 0.02, j = rd._jit(s + 1, n, n), jx = -j[0] * l / 2, jy = -j[1] * l / 2;
    k.projectionMatrix.makePerspective((x0 + jx) * ne, (x0 + jx + l) * ne, (y0 + jy + l) * ne, (y0 + jy) * ne, ne, 40);
    k.projectionMatrixInverse.copy(k.projectionMatrix).invert();
    const vp = rd._vp.clone(), es = rd.espAt, c0 = rd._c, at = p.at;
    rd.cam = k;
    rd._vp.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse);
    try {
      const c = rd._c = p.conjunto("pan", n, n, 0), R2 = rd._planos("pan", n, n);
      G.uMip.value = s || fino ? -0.8 : -0.3;
      G.uQd.value = s;
      rd._piso(R2, k.projectionMatrix);
      rd._espelho(R2, k.projectionMatrix);
      G.uSSR.value = 0;
      const PF = (this._pf ||= M4()).makePerspective((-1 + jx) * ne, (1 + jx) * ne, (1 + jy) * ne, (-1 + jy) * ne, ne, 40);
      rd._principal(c, k.projectionMatrix, null, { P: PF, x: t.x * n0 - mg, y: t.y * n0 - mg, n: Nf });
      const ac2 = r.autoClear;
      r.autoClear = false;
      p.f = (p.f + 1) % 4096;
      p.u.fr.value = p.f % 64;
      p._usa(c, k, k.projectionMatrix);
      p.pAO.vai(r, c.ao);
      p.pAB.u.px.value.set(2 / n, 2 / n);
      p.u.tA.value = c.ao.texture;
      p.pAB.vai(r, c.ao2);
      const u = this.pCola.u;
      u.tH.value = c.cor.textures[0];
      u.tH1.value = c.cor.textures[1];
      u.tZ.value = c.cor.depthTexture;
      u.tA.value = c.ao2.texture;
      u.uAO.value = 1;
      k.projectionMatrix.makePerspective(x0 * ne, (x0 + l) * ne, (y0 + l) * ne, y0 * ne, ne, 40);
      u.VP.value.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse);
      u.iVP.value.copy(u.VP.value).invert();
      u.C.value.copy(this.C);
      if (fino) {
        const q = this.pFino.u;
        q.tH.value = c.cor.textures[0];
        q.tA.value = c.ao2.texture;
        q.tL.value = this.P[0].texture;
        q.VP.value.copy(u.VP.value);
        q.C.value.copy(this.C);
        this._mescla(this.pFino, s ? "k" : null, 1 / (s + 1));
        this._em(this.pFino, this.D, t.f, t);
        this._mescla(this.pFino, null);
        r.autoClear = ac2;
        t.ver = this.ver;
        t.n = s + 1;
        t.ok = true;
        return;
      }
      this._mescla(this.pCola, s ? "k" : null, 1 / (s + 1));
      u.uQual.value = 0;
      this._em(this.pCola, this.P[0], t.f, t);
      if (this.rf.x > 0 && this.rd.r6 > 0) {
        u.uQual.value = 1;
        this._em(this.pCola, this.T[0], t.f, t);
      }
      this._mescla(this.pCola, null);
      r.autoClear = ac2;
    } finally {
      rd.cam = cam;
      rd._vp.copy(vp);
      rd.espAt = es;
      rd._c = c0;
      p.at = at;
    }
    t.ver = this.ver;
    t.n = s + 1;
  }
  _proximo(ate) {
    const d = V3();
    this.rd.cam.getWorldDirection(d);
    const v = V3();
    let m = null, me = -99;
    for (const t of this.tiles) {
      const n = t.ver === this.ver ? t.n : 0;
      if (n >= ate) continue;
      const a = this._dir(t, 0.5, 0.5, v).normalize().dot(d) - n * 0.6 + (t.ver < 0 ? 1 : 0);
      if (a > me) {
        me = a;
        m = t;
      }
    }
    return m;
  }
  // versão econômica: primeiro a luz da sala inteira em rascunho, depois cada pedaço já na cor final e no tamanho grande
  *_fundoEco(ate) {
    if (this.base !== this.ver) {
      for (const t of this.tiles) {
        const v = t.ver, n = t.n, ok = t.ok;
        t.ver = -1;
        t.n = 0;
        yield* this._pedaco(t);
        t.ver = v;
        t.n = n;
        t.ok = ok;
        yield;
      }
      this._mips(this.P[0]);
      const tv = this.rf.x > 0 && this.rd.r6 > 0;
      if (tv) this._mips(this.T[0]);
      yield;
      for (const t of this.tiles) {
        this._face(t.f);
        this._revelaCubo(t.f, t);
        t.ok = true;
      }
      this.base = this.ver;
      yield;
    }
    while (1) {
      const t = this._proximo(ate);
      if (!t) break;
      yield* this._pedaco(t, true);
      yield;
    }
    this.completa = this.ver;
    this.cheia = ate;
  }
  *_fundo(ate) {
    if (this.eco) {
      yield* this._fundoEco(ate);
      return;
    }
    this.porRev ||= /* @__PURE__ */ new Set();
    const L = this.porRev;
    const ja = this.jaRev ||= /* @__PURE__ */ new Set();
    const fecha = function* () {
      if (!L.size) return;
      const tv = this.rf.x > 0 && this.rd.r6 > 0;
      this._mips(this.P[0]);
      if (tv) this._mips(this.T[0]);
      yield;
      let c = 0;
      for (const t of [...L]) {
        this._face(t.f);
        this._revelaCubo(t.f, t);
        t.ok = true;
        L.delete(t);
        ja.add(t);
        if (++c % 4 === 0) yield;
      }
    }.bind(this);
    while (1) {
      const t = this._proximo(ate);
      if (!t) break;
      yield* this._pedaco(t);
      L.add(t);
      yield;
      if (L.size >= 8) {
        yield* fecha();
        yield;
      }
    }
    yield* fecha();
    {
      let c = 0;
      for (const t of [...ja]) {
        this._face(t.f);
        this._revelaCubo(t.f, t);
        ja.delete(t);
        if (++c % 4 === 0) yield;
      }
    }
    this.completa = this.ver;
    this.cheia = ate;
  }
  // ---- sala já pronta que vem junto com o site: cor final, luz da TV e distância, no tamanho máximo
  // desenha a sala inteira deste ponto com todos os passos (usado para preparar os arquivos)
  // claridade da gravação: medida uma vez, na vista de entrada, e a mesma para todos os pontos do cômodo. Medida em cada ponto, a casa clareava e escurecia ao andar
  claridade(exp, junto = false) {
    const rd = this.rd, p = rd.pos;
    rd.tAcos = 0;
    p.pFim.u.ev.value = exp || 0;
    for (let i = 0; i < 3; i++) {
      rd.luz.dur = 1e-3;
      rd.mudou = true;
      rd._comum(1);
    }
    if (!junto) this.tem = false;
    this._medeJa();
    const v = new Uint16Array(4);
    this.r.readRenderTargetPixels(p.E[0], 0, 0, 1, 1, v);
    return this.claro = DataUtils.fromHalfFloat(v[0]);
  }
  _grG() {
    return this.rd.grupos.filter(
      (g, i) => i !== 6
      /* a televisão muda a cada quadro */
    ).map((g) => [...g].map((x) => (+x || 0).toFixed(2)).join()).join(";") + "|" + (+this.rd.pos.pFim.u.ev.value).toFixed(1);
  }
  _claroVale() {
    return this.claroP != null && this.clG != null && !this.trava && this.clG === this._grG();
  }
  _poeClaro(v = this.claro) {
    const p = this.rd.pos;
    this.pCla ||= new Passe("out vec4 o;uniform float k;void main(){o=vec4(k,0.,0.,1.);}", { k: U2(0) });
    this.pCla.u.k.value = v;
    for (const e of p.E) this._passo(this.pCla, e);
    p.pFim.u.tE.value = p.E[0].texture;
  }
  async gera(q, lado) {
    const rd = this.rd, g = this.r.getContext(), W = (ms) => new Promise((k) => setTimeout(k, ms));
    this.trava = true;
    this.passos = null;
    this.medida = true;
    this.itA = null;
    for (let i = 0; i < 2; i++) {
      rd.luz.dur = 1e-3;
      rd.mudou = true;
      rd._comum(1);
    }
    if (this.claro != null) this._poeClaro();
    this.C.copy(rd.cam.position);
    this.tem = true;
    this.porRev = /* @__PURE__ */ new Set();
    for (const c of [this.P[0], this.T[0]]) for (let f = 0; f < 6; f++) {
      this.r.setRenderTarget(c, f);
      this.r.clear();
    }
    for (const t of this.tiles) {
      t.ver = -1;
      t.n = 0;
    }
    const px = new Uint8Array(4);
    let n = 0;
    for (const _ of this._fundo(this.Q)) {
      this.r.setRenderTarget(null);
      g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px);
      this.feito = ++n;
      await W(1);
    }
    if (this.claro != null) this._poeClaro();
    for (let f = 0; f < 6; f++) {
      this._face(f);
      this._revelaCubo(f);
    }
    return this.exporta(q, lado);
  }
  async exporta(q = 0.9, lado = 0) {
    const r = this.r, out = { p: this.C.toArray(), cl: this.claro, rf: this.rf.x, n: this.N, f: [] };
    const canvas = (n) => {
      const c = document.createElement("canvas");
      c.width = c.height = n;
      return c;
    };
    const webp = (c, q2) => new Promise((k) => c.toBlob(async (b) => {
      const a = new Uint8Array(await b.arrayBuffer());
      let s = "";
      for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode(...a.subarray(i, i + 32768));
      k(btoa(s));
    }, "image/webp", q2));
    for (let f = 0; f < 6; f++) {
      r.setRenderTarget(null);
      const n = this.D.width, A = new Uint8Array(n * n * 4);
      r.readRenderTargetPixels(this.D, 0, 0, n, n, A, f);
      let c = canvas(n);
      c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(A.buffer), n, n), 0, 0);
      if (lado && lado < n) {
        const d = canvas(lado), x = d.getContext("2d");
        x.imageSmoothingQuality = "high";
        x.drawImage(c, 0, 0, lado, lado);
        c = d;
      }
      const cor = await webp(c, q), nP = this.N;
      let tv = null;
      if (this.rf.x > 0) {
        const m2 = n / 2, B = new Uint8Array(m2 * m2 * 4);
        r.readRenderTargetPixels(this.X, 0, 0, m2, m2, B, f);
        for (let i = 3; i < B.length; i += 4) B[i] = 255;
        c = canvas(m2);
        c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(B.buffer), m2, m2), 0, 0);
        const c2 = canvas(768);
        c2.getContext("2d").drawImage(c, 0, 0, 768, 768);
        tv = await webp(c2, q * 0.9);
      }
      const H = new Uint16Array(nP * nP * 4);
      r.readRenderTargetPixels(this.P[0], 0, 0, nP, nP, H, f);
      const m = 640, Z = new Uint8ClampedArray(m * m * 4);
      for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) {
        const h = DataUtils.fromHalfFloat(H[(((y + 0.5) * nP / m | 0) * nP + ((x + 0.5) * nP / m | 0)) * 4 + 3]);
        const v = Math.max(0, Math.min(4095, Math.round(Math.log(Math.max(h, 0.03) / 0.03) / Math.log(500) * 4095))), i = (y * m + x) * 4;
        Z[i] = v >> 4;
        Z[i + 1] = (v & 15) * 16;
        Z[i + 3] = 255;
      }
      c = canvas(m);
      c.getContext("2d").putImageData(new ImageData(Z, m, m), 0, 0);
      out.f.push([cor, tv, await webp(c, 1)]);
    }
    return out;
  }
  async importa(url, inf) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(url + " " + r.status);
    const b = url.endsWith(".json") ? Uint8Array.from(atob((await r.json()).b), (c) => c.charCodeAt(0)) : new Uint8Array(await r.arrayBuffer()), v = new DataView(b.buffer);
    let o = 0;
    const I = [];
    for (let i = 0; i < 18; i++) {
      const n = v.getUint32(o, true);
      o += 4;
      I.push(n ? new Blob([b.subarray(o, o + n)], { type: "image/webp" }) : null);
      o += n;
    }
    return { inf, im: I };
  }
  // guardada fica comprimida (1 a 3 MB); cada lado só abre na hora de ir para a tela. Abertos todos juntos, eram 230 MB
  _lado(im, f) {
    return Promise.all([0, 1, 2].map((i) => {
      const b = im[f * 3 + i];
      return b ? createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" }) : null;
    }));
  }
  // entra com uma sala pronta; se já havia imagem na tela, dissolve de uma para a outra
  // uma face por quadro: a tela segura a foto de agora e depois dissolve para a sala nova, sem engasgo
  async usaPronta({ inf, im }, { suave: suave2 = false, vale = () => true } = {}) {
    let prox;
    try {
      prox = await this._lado(im, 0);
    } catch (e) {
      console.warn("imagem gravada", e.message);
      return false;
    }
    const cam = this.rd.cam, r = this.r;
    cam.updateMatrixWorld();
    this.passos = null;
    const sai = suave2 && this.modo !== "nada";
    let s = 0;
    if (sai) {
      s = [0, 1, 2].find((i) => i !== this.para && i !== this.de);
      this.pn.uK.value.set(0, 0, 0);
      if (this.modo === "pano") {
        this._base(cam);
        const x = this.pTira.u;
        for (const q of [0, 1]) {
          x.uX.value = q;
          this._passo(this.pTira, this.F[s * 2 + q]);
        }
      } else if (this.modo === "vivo") {
        this._telaVivo(this.F[s * 2]);
        this._telaVivo(this.F[s * 2 + 1]);
      } else if (this.modo === "real") {
        this._mostra(this.F[s * 2], 0);
        this._mostra(this.F[s * 2 + 1], 0);
      } else {
        this._mistura(this.F[s * 2]);
        this._mistura(this.F[s * 2 + 1]);
      }
      this.de = this.para = s;
      this.k = 1;
      this.modo = "foto";
      this.deCubo = false;
      this.trocando = true;
    }
    const W = () => sai && suave2 !== "ja" ? new Promise((k) => {
      let ja = false;
      const f = () => {
        if (!ja) {
          ja = true;
          k();
        }
      };
      requestAnimationFrame(f);
      setTimeout(f, 80);
    }) : null;
    this._leitor();
    const T2 = (x) => {
      const t = new Texture(x);
      t.flipY = false;
      t.generateMipmaps = false;
      t.minFilter = t.magFilter = LinearFilter;
      t.colorSpace = NoColorSpace;
      t.needsUpdate = true;
      return t;
    }, u = this.pLe.u;
    for (let f = 0; f < 6; f++) {
      const ag = prox;
      prox = f < 5 ? this._lado(im, f + 1) : null;
      await W();
      const c = T2(ag[0]), x = ag[1] && T2(ag[1]), z = T2(ag[2]);
      z.minFilter = z.magFilter = NearestFilter;
      u.t.value = c;
      u.z.value = z;
      u.q.value = 0;
      this._em(this.pLe, this.D, f);
      u.q.value = 1;
      this._em(this.pLe, this.P[0], f);
      u.q.value = 0;
      if (x) {
        u.t.value = x;
        this._em(this.pLe, this.X, f);
      } else {
        r.setRenderTarget(this.X, f);
        r.clear();
      }
      for (const t of [c, x, z]) t && t.dispose();
      for (const b of ag) b?.close();
      try {
        prox = await prox;
      } catch (e) {
        console.warn("imagem gravada", e.message);
        this.trocando = false;
        this.tem = false;
        r.setRenderTarget(null);
        return false;
      }
    }
    await W();
    this._mips(this.P[0]);
    this.claroP = inf.cl ?? null;
    this.clG = this.clCh = null;
    this.rf.setScalar(inf.rf || 0);
    this.C.fromArray(inf.p);
    this.tem = true;
    for (const t of this.tiles) {
      t.ver = -1;
      t.n = 0;
      t.ok = true;
    }
    this.base = -1;
    this.guardada = this.completa = null;
    this.cheia = 0;
    this.trocando = false;
    this.medida = false;
    this.itA = null;
    if (sai) {
      cam.updateMatrixWorld();
      const l = [0, 1, 2].find((i) => i !== s);
      this._base(cam);
      const x = this.pTira.u;
      for (const q of [0, 1]) {
        x.uX.value = q;
        this._passo(this.pTira, this.F[l * 2 + q]);
      }
      this.de = s;
      this.para = l;
      this.k = 0;
      this.dur = 0.55;
      this.modo = "foto";
      this.deCubo = true;
    } else this.modo = "pano";
    this.vpF = null;
    this.novaTela = true;
    r.setRenderTarget(null);
    return true;
  }
  _leitor() {
    this.pLe ||= new Passe(`out vec4 o;uniform sampler2D t,z;uniform vec2 px;uniform float q;float d(ivec2 p){vec4 c=texelFetch(z,clamp(p,ivec2(0),textureSize(z,0)-1),0);return .03*pow(500.,(floor(c.r*255.+.5)*16.+floor(c.g*255./16.+.5))/4095.);}void main(){vec2 u=gl_FragCoord.xy*px;vec3 c=texture(t,u).rgb;if(q<.5){o=vec4(c,1.);return;}vec2 s=u*vec2(textureSize(z,0))-.5,f=fract(s);ivec2 p=ivec2(floor(s));float a=d(p),b=d(p+ivec2(1,0)),e=d(p+ivec2(0,1)),g=d(p+1);float mi=min(min(a,b),min(e,g)),ma=max(max(a,b),max(e,g));float w=ma-mi<mi*.06?mix(mix(a,b,f.x),mix(e,g,f.x),f.y):d(ivec2(floor(s+.5)));o=vec4(pow(c,vec3(2.4))*.6,w);}`, { t: U2(null), z: U2(null), px: this.fc.px, q: U2(0) });
  }
  // a pessoa está andando e outro ponto gravado ficou mais perto: carrega nas imagens de trás, uma face por quadro, e troca de uma vez
  async vaiPonto({ inf, im }) {
    if (this.chegando || !this.tem || this.passos && this.tipo === "guarda") return false;
    this.chegando = true;
    const v0 = this.ver, C0 = this.C.clone();
    const vale = () => this.tem && !this.trocando && this.ver === v0 && this.C.equals(C0);
    let ok = true;
    try {
      this._leitor();
      const u = this.pLe.u, T2 = (x) => {
        const t = new Texture(x);
        t.flipY = false;
        t.generateMipmaps = false;
        t.minFilter = t.magFilter = LinearFilter;
        t.colorSpace = NoColorSpace;
        t.needsUpdate = true;
        return t;
      };
      let ag = null;
      for (let f = 0; f < 6 && ok; f++) {
        ag = await this._lado(im, f);
        for (const q of [0, 1]) {
          await new Promise((k) => {
            let ja = false;
            const g = () => {
              if (!ja) {
                ja = true;
                k();
              }
            };
            requestAnimationFrame(g);
            setTimeout(g, 80);
          });
          if (!vale()) {
            ok = false;
            break;
          }
          if (!q) {
            const c2 = T2(ag[0]);
            u.t.value = c2;
            u.q.value = 0;
            this._em(this.pLe, this.D2, f);
            c2.dispose();
            continue;
          }
          const c = T2(ag[0]), z = T2(ag[2]), x = ag[1] && T2(ag[1]);
          z.minFilter = z.magFilter = NearestFilter;
          u.t.value = c;
          u.z.value = z;
          u.q.value = 1;
          this._em(this.pLe, this.P[1], f);
          u.q.value = 0;
          if (x) {
            u.t.value = x;
            this._em(this.pLe, this.X2, f);
          } else {
            this.r.setRenderTarget(this.X2, f);
            this.r.clear();
          }
          for (const t of [c, x, z]) t && t.dispose();
        }
        for (const b of ag) b?.close();
      }
      if (ok) {
        this._mips(this.P[1]);
        this.P.reverse();
        [this.D, this.D2, this.X, this.X2] = [this.D2, this.D, this.X2, this.X];
        this.claroP = inf.cl ?? null;
        this.clG = this.clCh = null;
        this.rf.setScalar(inf.rf || 0);
        this.C.fromArray(inf.p);
        for (const t of this.tiles) {
          t.ver = -1;
          t.n = 0;
          t.ok = true;
        }
        this.base = -1;
        this.guardada = this.completa = null;
        this.cheia = 0;
        this.novaTela = true;
        if (this.fixa) {
          this.segura = true;
          this.passos = null;
        }
      }
      this.r.setRenderTarget(null);
    } finally {
      this.chegando = false;
    }
    return ok;
  }
  // segura na tela o que se vê agora, sem copiar nada da placa: a troca de cômodo não trava e depois dissolve para o novo
  seguraTela() {
    if (this.modo === "nada" || !this.F.length) return false;
    this.rd.cam.updateMatrixWorld();
    this.passos = null;
    this.fila = null;
    const s = [0, 1, 2].find((i) => i !== this.para && i !== this.de);
    if (this.modo === "pano") {
      this._base(this.rd.cam);
      const x = this.pTira.u;
      for (const q of [0, 1]) {
        x.uX.value = q;
        this._passo(this.pTira, this.F[s * 2 + q]);
      }
    } else {
      const k = this.pn.uK.value.clone();
      this.pn.uK.value.set(0, 0, 0);
      if (this.modo === "real") {
        this._mostra(this.F[s * 2], 0);
        this._mostra(this.F[s * 2 + 1], 0);
      } else {
        this._mistura(this.F[s * 2]);
        this._mistura(this.F[s * 2 + 1]);
      }
      this.pn.uK.value.copy(k);
    }
    this.de = this.para = s;
    this.k = 1;
    this.modo = "foto";
    this.deCubo = false;
    this.vpF = null;
    this.trocando = true;
    this.r.setRenderTarget(null);
    return true;
  }
  // muda de cômodo: a imagem do cômodo anterior não serve para o novo
  larga() {
    this.passos = null;
    this.fila = null;
    this.tem = false;
    this.guardada = this.completa = null;
    this.cheia = 0;
    this.porRev = null;
    this.reOk = false;
    for (const e of this.Re) e.ok = false;
    this.medida = false;
    this.itR = this.itA = null;
    for (const t of this.tiles) {
      t.ver = -1;
      t.n = 0;
      t.ok = false;
    }
    this.rd.pos.primeira = true;
    if (this.modo === "pano" || this.modo === "real") this.modo = "nada";
  }
  // a pessoa passou pela porta: tudo que já está desenhado continua valendo, só muda a origem das contas. M: posição antiga -> nova
  mudaSala(M) {
    const rd = this.rd, I = M.clone().invert(), R2 = new Quaternion().setFromRotationMatrix(M), vp = (m) => m && m.multiply(I);
    this.passos = null;
    this.fila = null;
    this.itR = null;
    this.C.applyMatrix4(M);
    for (const e of this.Re) {
      vp(e.VP);
      e.iVP.premultiply(M);
      e.p.applyMatrix4(M);
      e.cam.matrixWorld.premultiply(M);
      e.cam.matrixWorldInverse.multiply(I);
      e.cam.position.applyMatrix4(M);
    }
    for (const k of ["vpF", "vpU", "vpM"]) vp(this[k]);
    for (const k of ["_vp", "vpA", "vpS"]) vp(rd[k]);
    rd.pos.hist = 0;
    this._qA?.premultiply(R2);
    if (this.vel0) this.vel0 = null;
    this.as = null;
    this.ch = rd.luz.chegada;
    this.gFoto = this.gAm = null;
    this.miF?.clear();
    this.refaz = true;
    this.guardada = null;
    rd.am = 0;
    rd.espAt = null;
    if (this.itA) this.itA = this._aquece();
    rd.tAcos = 2.5;
    this.wbSuja = true;
    if (this.tem && Math.abs(R2.w) < 0.99999) this._gira(new Matrix3().setFromMatrix4(I));
  }
  _gira(R2) {
    const r = this.r;
    this.pGira ||= new Passe(`out vec4 o;uniform samplerCube t;uniform mat3 uM,R;uniform vec2 px;void main(){o=textureLod(t,R*normalize(uM*vec3(gl_FragCoord.xy*px*2.-1.,-1.)),0.);}`, { t: U2(null), R: U2(new Matrix3()), ...this.fc });
    const u = this.pGira.u;
    u.R.value.copy(R2);
    const G2 = [[this.P[0], this.P[1]], [this.T[0], this.T[1]], [this.D, this.D2], [this.X, this.X2]];
    for (const [a, b] of G2) {
      u.t.value = a.texture;
      for (let f = 0; f < 6; f++) {
        this._face(f);
        this._em(this.pGira, b, f);
      }
    }
    this.P.reverse();
    this.T.reverse();
    [this.D, this.D2, this.X, this.X2] = [this.D2, this.D, this.X2, this.X];
    this._mips(this.P[0]);
    this._mips(this.T[0]);
    const ok = this.tiles.every((t) => t.ok);
    for (const t of this.tiles) {
      t.ver = -1;
      t.n = 0;
      t.ok = ok;
    }
    this.completa = null;
    this.cheia = 0;
    r.setRenderTarget(null);
  }
  // ---- movimento de verdade
  _mostra(alvo, v) {
    const e = this.Re[this.iR], u = this.pMostra.u, cam = this.rd.cam;
    this._base(cam);
    u.tR.value = e.rt.texture;
    u.tZ.value = e.cj.cor.depthTexture;
    u.VPr.value.copy(e.VP);
    u.iVPr.value.copy(e.iVP);
    u.E.value.copy(e.p);
    (this.vpM ||= M4()).copy(cam.matrixWorld).setPosition(u.E.value).invert().premultiply(cam.projectionMatrix);
    u.Cr.value.copy(e.p);
    {
      const o = this.Re[1 - this.iR];
      u.uR2.value = o.ok && o.p.distanceTo(e.p) < 4e-3 ? 1 : 0;
      if (o.ok) {
        u.tR2.value = o.rt.texture;
        u.VPr2.value.copy(o.VP);
      } else u.tR2.value = e.rt.texture;
    }
    u.pr.value.set(1 / e.rt.width, 1 / e.rt.height);
    const V2 = this.rd._vp.elements;
    u.uDir.value = e.VP.elements.every((x, i) => Math.abs(x - V2[i]) < 1e-5) ? 1 : 0;
    u.uV.value = v;
    this._passo(this.pMostra, alvo);
  }
  // tudo que aparece agora já está na imagem guardada, vista deste mesmo ponto? então girar só lê a imagem
  _panoServe() {
    if (!this.tem) return false;
    if (this.eco && this.h * this.rd.cam.projectionMatrix.elements[5] > this.Nd * 1.75 && this.medida) return false;
    const cam = this.rd.cam, P = this._pp ||= V3(), v = this._pv ||= V3(), q = this._pq ||= V3();
    P.setFromMatrixPosition(cam.matrixWorld);
    if (P.distanceTo(this.C) > 4e-3) return false;
    let falta = false;
    for (const t of this.tiles) if (!t.ok) {
      falta = true;
      break;
    }
    if (!falta) return true;
    const F3 = [1, 1];
    void F3;
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
      v.set(x / 4 * 1.02, y / 4 * 1.02, 0.5).applyMatrix4(cam.projectionMatrixInverse).applyMatrix4(cam.matrixWorld).sub(P).normalize();
      for (let f = 0; f < 6; f++) {
        const k = this._quad(f);
        q.copy(v).applyQuaternion(k);
        if (q.z >= 0 || Math.abs(q.x) > -q.z || Math.abs(q.y) > -q.z) continue;
        const a = Math.min(this.K - 1, (q.x / -q.z * 0.5 + 0.5) * this.K | 0), b = Math.min(this.K - 1, (q.y / -q.z * 0.5 + 0.5) * this.K | 0);
        if (!this.tiles[f * this.K * this.K + b * this.K + a].ok) return false;
        break;
      }
    }
    return true;
  }
  _quad(f) {
    this._qs ||= [];
    if (!this._qs[f]) {
      this._face(f);
      this._qs[f] = this.camK.quaternion.clone().invert();
    }
    return this._qs[f];
  }
  // um desenho da sala inteira do ponto da câmera agora: em uma vez na placa rápida, em pedaços na lenta (com folga em volta, para girar sem borda vazia)
  *_real() {
    const t0 = performance.now(), rd = this.rd, r = this.r, cam0 = rd.cam, p = rd.pos, T2 = this.fatR, esc = T2 > 3 ? 1.42 : T2 > 1 ? 1.18 : 1, i = 1 - this.iR, e = this.Re[i], w = Math.max(2, Math.round(rd.rw * esc)), h = Math.max(2, Math.round(rd.rh * Math.min(esc, 1.18))), k = e.cam;
    cam0.updateMatrixWorld();
    if (!e.cj || e.cj.w !== w || e.cj.h !== h) {
      p._solta(e.cj);
      e.rt?.dispose();
      e.cj = p._conj(w, h, 0);
      e.rt = new WebGLRenderTarget(w, h, { depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false });
      e.rt.texture.colorSpace = NoColorSpace;
      e.ok = false;
    }
    k.layers.mask = cam0.layers.mask;
    k.near = cam0.near;
    k.far = cam0.far;
    k.matrixWorld.copy(cam0.matrixWorld);
    k.position.setFromMatrixPosition(k.matrixWorld);
    k.quaternion.setFromRotationMatrix(k.matrixWorld);
    if (T2 > 1 && this.giro && performance.now() - this.ultMov < 120) {
      const q = this.giro, a = 2 * Math.acos(Math.min(1, Math.abs(q.w))), z = Math.min(0.62, a * (this.durR || 60) * 1.4);
      if (a > 1e-6 && z > 2e-3) {
        const s = Math.sign(q.w) || 1, v = V3().set(q.x * s, q.y * s, q.z * s).normalize();
        k.quaternion.premultiply(new Quaternion().setFromAxisAngle(v, z));
        k.matrixWorld.compose(k.position, k.quaternion, k.scale.set(1, 1, 1));
      }
    }
    k.matrixWorldInverse.copy(k.matrixWorld).invert();
    k.projectionMatrix.copy(cam0.projectionMatrix);
    if (T2 > 1) {
      k.projectionMatrix.elements[0] /= esc;
      k.projectionMatrix.elements[5] /= Math.min(esc, 1.18);
    }
    k.projectionMatrixInverse.copy(k.projectionMatrix).invert();
    const VP = M4().multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse), tq = G.uT.value;
    const com = (f) => {
      const c0 = rd._c, at = p.at, g = {};
      for (const n of ["uMip", "uQd", "uSSR", "uPan", "uT", "tEsp", "tEsp6"]) g[n] = G[n].value;
      const res = G.uRes.value.clone();
      rd.cam = k;
      rd._c = e.cj;
      try {
        G.uT.value = tq;
        G.uMip.value = 0;
        G.uQd.value = 0;
        G.uSSR.value = 0;
        G.uPan.value = this.tem ? this.medida ? 2 : 1 : 0;
        G.uPanC.value.copy(this.C);
        G.tPan.value = this.P[0].texture;
        f();
      } finally {
        rd.cam = cam0;
        rd._c = c0;
        p.at = at;
        for (const n in g) G[n].value = g[n];
        G.uRes.value.copy(res);
      }
    };
    const R2 = rd._planos("and", w, h), vp0 = rd._vp.clone(), es0 = rd.espAt;
    let es = null;
    com(() => {
      G.uPan.value = 0;
      rd._vp.copy(VP);
      try {
        rd._espelho(R2, k.projectionMatrix);
        es = rd.espAt;
      } finally {
        rd._vp.copy(vp0);
        rd.espAt = es0;
      }
    });
    if (es && T2 > 1) yield;
    const nx = Math.max(1, Math.round(Math.sqrt(T2 * w / h))), ny = Math.max(1, Math.ceil(T2 / nx));
    for (let n = 0; n < nx * ny; n++) {
      const a = n % nx, b = n / nx | 0, x = Math.floor(w * a / nx), y = Math.floor(h * b / ny);
      com(() => {
        G.tEsp.value = R2.E.textures[0];
        G.tEsp6.value = R2.E.textures[1];
        const ea = rd.espAt;
        rd.espAt = es;
        rd._principal(e.cj, k.projectionMatrix.clone(), nx * ny === 1 ? null : { x, y, w: Math.floor(w * (a + 1) / nx) - x, h: Math.floor(h * (b + 1) / ny) - y });
        rd.espAt = ea;
      });
      if (n < nx * ny - 1) yield;
    }
    {
      const ac2 = r.autoClear, at = p.at;
      r.autoClear = false;
      p._usa(e.cj, k, k.projectionMatrix);
      p.pAO.vai(r, e.cj.ao);
      p.pAB.u.px.value.set(2 / w, 2 / h);
      p.u.tA.value = e.cj.ao.texture;
      p.pAB.vai(r, e.cj.ao2);
      r.autoClear = ac2;
      p.at = at;
      if (at) p._usa(at, cam0, cam0.projectionMatrix);
    }
    const u = this.pReal.u;
    u.tA.value = e.cj.ao2.texture;
    this._base(cam0);
    u.tH.value = e.cj.cor.textures[0];
    u.tH1.value = e.cj.cor.textures[1];
    u.tZ.value = e.cj.cor.depthTexture;
    u.iVP.value.copy(VP).invert();
    u.pr.value.set(1 / w, 1 / h);
    u.uO.value.copy(k.position).sub(this.C);
    u.uSo.value = (this.segura || !this.medida) && this.tem ? 1 : 0;
    this.rf0.copy(this.rf);
    {
      const a = Math.ceil(w / 16), b = Math.ceil(h / 16);
      if (!this.Rz || this.Rz[0].width !== a || this.Rz[0].height !== b) {
        this.Rz?.forEach((x) => x.dispose());
        this.Rz = [0, 1].map(() => new WebGLRenderTarget(a, b, { depthBuffer: false, type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false }));
      }
      const v = this.pRg.u;
      v.tH.value = u.tH.value;
      v.tZ.value = u.tZ.value;
      v.tA.value = u.tA.value;
      this._passo(this.pRg, this.Rz[0]);
      this.pRb.u.t.value = this.Rz[0].texture;
      this._passo(this.pRb, this.Rz[1]);
      u.tRz.value = this.Rz[1].texture;
    }
    this._passo(this.pReal, e.rt);
    e.VP.copy(VP);
    e.iVP.copy(u.iVP.value);
    e.p.copy(k.position);
    e.ok = true;
    this.iR = i;
    this.reOk = true;
    this.durR = (this.durR || 60) * 0.6 + Math.min(900, performance.now() - t0) * 0.4;
  }
  // devolve à placa o que só serve para andar e para o que se mexe: volta sozinho quando precisar
  poupa() {
    const p = this.rd.pos;
    if (this.itR || this.modo === "real") return;
    for (const e of this.Re) {
      if (e.cj) p._solta(e.cj);
      e.rt?.dispose();
      e.cj = e.rt = null;
      e.ok = false;
    }
    this.reOk = false;
    if (p.viv && p.at !== p.viv) {
      p._solta(p.viv);
      p.viv = null;
    }
  }
  // a placa de vídeo voltou vazia: tudo que era imagem guardada nasce de novo
  renasce() {
    this.larga();
    for (const f of this.F) f.dispose();
    this.F = [];
    this.N = this.w = this.h = 0;
    this.fe = this.feR = null;
    for (const e of this.Re) {
      e.cj = e.rt = null;
      e.ok = false;
    }
    this.Rz = null;
    this.Gr = null;
    this.cM = null;
    this.tem = false;
    this.modo = "nada";
    this.k = 1;
    this.deCubo = this.segura = this.trocando = this.trava = this.quieta = false;
    this.mostrar = 0;
    this.pend = true;
    this.ch = null;
    this.gFoto = this.gAm = null;
    this.miF?.clear();
  }
  // regula o tamanho da fatia pelo tempo que a placa leva
  _anda() {
    const g = this.r.getContext();
    if (this.feR) {
      const s = g.clientWaitSync(this.feR, 0, 0), ms = performance.now() - this.tR;
      if (s === g.TIMEOUT_EXPIRED && ms < 4e3) return;
      g.deleteSync(this.feR);
      this.feR = null;
      this.msR += (ms - this.msR) * 0.3;
      if (++this.nR > 3) {
        this.nR = 0;
        if (this.msR > 42 && this.fatR < 16) {
          this.fatR = Math.ceil(this.fatR * 1.5);
          this.msR = 30;
        } else if (this.msR < 20 && this.fatR > 1) {
          this.fatR--;
          this.msR = 30;
        }
      }
    }
    this.itR ||= this._real();
    if (this.itR.next().done) this.itR = null;
    this.r.setRenderTarget(null);
    this.feR = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
    g.flush();
    this.tR = performance.now();
  }
  // nunca enfileira trabalho: só manda o próximo pedaço quando o anterior terminou, e regula o tamanho da fatia
  _livre() {
    const g = this.r.getContext();
    if (!this.fe) return true;
    const s = g.clientWaitSync(this.fe, 0, 0);
    if (s === g.TIMEOUT_EXPIRED && performance.now() - this.tf < 4e3) return false;
    if (s === g.TIMEOUT_EXPIRED) {
      g.deleteSync(this.fe);
      this.fe = null;
      return true;
    }
    const ms = this.ms = performance.now() - this.tf;
    g.deleteSync(this.fe);
    this.fe = null;
    if (this.eraFatia) {
      const q = this.rd.q;
      this.custo += (ms - this.custo) * 0.25;
      if (++this.nf > 6) {
        this.nf = 0;
        if (this.custo > 60 && q.fatias < (this.soPano ? 96 : 24)) q.fatias = Math.ceil(q.fatias * 1.35);
        else if (this.custo < 30 && q.fatias > 1) q.fatias = Math.max(1, Math.floor(q.fatias * 0.75));
      }
    }
    return true;
  }
  _trabalha() {
    const g = this.r.getContext(), fim = this.passos.next().done;
    this.r.setRenderTarget(null);
    this.fe = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
    g.flush();
    this.tf = performance.now();
    this.eraFatia = this.tipo === "am";
    if (fim) this.passos = null;
    return fim;
  }
  _poe(tipo, it) {
    this.tipo = tipo;
    this.passos = it;
  }
  // sem placa de vídeo e com a imagem gravada valendo: ela já é a qualidade final, então nada é redesenhado. Só quando a pessoa para fora de um ponto gravado o desenho de verdade entra, depois de um descanso
  _cobre(ag) {
    return !!(this.soPano && this.fixa && this.tem && (this.rd.cam.position.distanceTo(this.C) < 0.03 || ag - this.ultMov < 5e3));
  }
  // passa a imagem gravada para a foto da tela: é nela que o que se mexe (água, ventilador, porta) é desenhado
  _viraFoto() {
    const l = [0, 1, 2].find((i) => i !== this.para && i !== this.de);
    this._base(this.rd.cam);
    const x = this.pTira.u;
    for (const q of [0, 1]) {
      x.uX.value = q;
      this._passo(this.pTira, this.F[l * 2 + q]);
    }
    this.de = this.para = l;
    this.k = 1;
    this.modo = "foto";
    this.deCubo = true;
    this.vpF = null;
    this.gFoto = G.uG.value.map((x2) => x2.clone());
    this.r.setRenderTarget(null);
  }
  quadro(dt, { animando = false, vivos: vivos2 = [], mini = [], telaNova = false, itens = [], sempre = false } = {}) {
    const rd = this.rd, cam = rd.cam, ag = performance.now(), alvoAm = rd.q.amostras;
    if (this.trava) return false;
    if (this.quieta) {
      rd.mudou = true;
      return false;
    }
    this.tamanho(rd.rw, rd.rh);
    if (this.trocando) {
      this._atual(null);
      this.r.setRenderTarget(null);
      return false;
    }
    rd.luz.dur = 1e-3;
    rd.dtReal = dt;
    if (this.wbSuja && rd.tAcos <= 0) {
      this.wbSuja = false;
      rd.mudou = true;
    }
    const lz = rd._comum(1), cm = rd._camMexeu(), kt = this._luzTV();
    const as = rd.grupos.map((g, i) => i === rd.viva ? -1 : g.map((x) => x.toFixed(3)).join()).join("|");
    if (vivos2.length && !cm && this.modo === "pano" && this.segura && this._cobre(ag) && ag - this.ultMov > 300 && !this.ocupada?.() && !this.trocando) this._viraFoto();
    const mexe = vivos2.length > 0 && this.modo === "foto" && this.k >= 1 && !cm;
    if (mexe) {
      this.depois = true;
      rd.mudou = false;
      animando = false;
    } else if (this.depois && !vivos2.length) {
      this.depois = false;
      rd.mudou = true;
    }
    let muda2 = rd.mudou || animando || this.tvNova || this.as != null && as !== this.as;
    this.as = as;
    this.tvNova = false;
    const ch = rd.luz.chegada;
    if (ch && ch !== this.ch) {
      this.ch = ch;
      if (ch.i === 0 || ch.i === 2 || ch.fim) muda2 = true;
    }
    if (this.segura && (ch?.i >= 1 || ch?.fim) && !this.ocupada?.() && !this._cobre(ag)) this.segura = false;
    if (this.claroP != null && this.tem && ch?.fim && this.clCh !== ch && !this.trocando) {
      this.clCh = ch;
      this.clG = this._grG();
    }
    if ((this.tem || rd.sala.crua) && !this.medida && !this.segura && !this.ocupada?.() && ch) {
      this.itA ||= this._aquece();
      if (!cm && ag - this.ultMov > 140 && this._livre() && !this.passos) {
        const g = this.r.getContext();
        this.itA?.next();
        this.r.setRenderTarget(null);
        this.fe = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
        g.flush();
        this.tf = ag;
        this.eraFatia = false;
      }
    }
    rd.mudou = rd.fraco = false;
    if (muda2) {
      this.pend = true;
      if (!(this.passos && this.tipo === "am" && rd.cuboSujo > 0) && !(cm && this.modo === "vivo" && rd.cuboSujo > 0)) {
        rd.cuboSujo = 6;
        rd.face = 0;
      }
    }
    {
      const q = this._qA ||= new Quaternion(), n = (this._qN ||= new Quaternion()).setFromRotationMatrix(cam.matrixWorld), d = Math.max(4, ag - (this._tA || ag - 16));
      if (cm) {
        const g = n.clone().multiply(q.clone().invert());
        const a = 2 * Math.acos(Math.min(1, Math.abs(g.w))) / d, s = Math.sqrt(Math.max(1e-12, 1 - g.w * g.w)), e = Math.sign(g.w) || 1;
        const h = Math.sin(a / 2);
        this.giro = new Quaternion(g.x / s * h * e, g.y / s * h * e, g.z / s * h * e, Math.cos(a / 2));
      }
      q.copy(n);
      this._tA = ag;
    }
    if (cm) {
      this.ultMov = ag;
      if (this.tipo !== "guarda") this.passos = null;
      rd.am = 0;
      this.refaz = true;
      if (this.salto) {
        this.salto = false;
        if (this.modo === "foto" && this.vpU) this.vpF = this.vpU.clone();
      } else {
        if (this._podeVivo()) {
          this.modo = "vivo";
          this.vpF = null;
          this.deCubo = false;
          this.reOk = false;
          this.itR = null;
          this.segura = false;
          this.nV ||= 0;
        } else if (this.modo !== "nada" && this.modo !== "pano") {
        } else {
          const nasce = !(this.monta ? this.monta() : this.ocupada?.()) && this.r.info.programs?.length > 0;
          if (this.soPano && this.tem || this._panoServe() || !nasce) {
            if (this.tem && this.modo !== "pano") {
              this.vpF = null;
              this.modo = "pano";
              this.deCubo = this.segura;
            }
            this.reOk = false;
            this.itR = null;
          } else {
            if (!this.medida && !this.segura && this.tem) this._medeJa();
            if (this.modo !== "real") this.reOk = false;
            this._anda();
            if (this.reOk) {
              this.modo = "real";
              this.vpF = null;
              this.deCubo = false;
            } else if (this.tem && this.modo !== "pano") {
              this.vpF = null;
              this.modo = "pano";
              this.deCubo = this.segura;
            }
          }
        }
      }
    } else if (this.modo === "real" && (this.itR || this.Re[this.iR].VP.elements.some((x, i) => Math.abs(x - rd._vp.elements[i]) > 1e-5)) && !this.passos) {
      this._anda();
      this.novaTela = true;
    } else if (this.itR && (this.modo !== "real" || this.passos)) this.itR = null;
    if (this.modo === "nada") {
      this.tNada ||= ag;
      if (ag - this.tNada > 1200 && this._podeVivo() && this.r.info.programs?.length > 0 && !this.r.getContext().isContextLost()) {
        this.modo = "vivo";
        this.novaTela = true;
        this.nV ||= 0;
      }
    } else this.tNada = 0;
    if (!cm) this._podeVivo();
    const parado = ag - this.ultMov > 90;
    rd.quietos = parado ? rd.quietos + 1 : 0;
    let novo = cm || this.novaTela || this.modo === "vivo" && (animando || vivos2.length > 0);
    const nit = this.modo === "vivo" && !cm && ag - this.ultMov > 110 && !animando && !vivos2.length;
    if (cm) this.nitido = false;
    if (nit && !this.nitido) {
      this.nitido = true;
      if (this.escV < 1) novo = true;
    }
    this.novaTela = false;
    if (this.modo === "foto" && this.k < 1) {
      this.k = Math.min(1, this.k + dt / this.dur);
      novo = true;
    }
    const fm = this.miF ||= /* @__PURE__ */ new Set();
    for (const i of mini) fm.add(i);
    for (const i of fm) if (!i.g.parent) fm.delete(i);
    const L = mexe ? vivos2 : !this.pend && fm.size && rd.am >= ([...fm].some((i) => !i.brisa) ? Math.min(4, alvoAm) : alvoAm) ? [...fm] : [];
    if (L.length && this.modo === "foto" && this.k >= 1 && !cm && this.tipo !== "entra" && (this.vez = !this.vez || mexe) && (!this.soPano || ag - (this.tf || 0) > Math.max(50, (this.ms || 0) * 2)) && this._livre()) {
      if (mexe) this.passos = null;
      else fm.clear();
      if (this._vivos(L, itens)) {
        const g = this.r.getContext();
        this.r.setRenderTarget(null);
        this.fe = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0);
        g.flush();
        this.tf = ag;
        this.eraFatia = false;
        novo = true;
      }
    } else if ((parado || !this.tem) && !mexe && !this.segura && !this.espera && !this.chegando && (!this.itA || /* longe do ponto da imagem guardada ela estica: a certa vem primeiro */
    !rd.sala.crua && cam.position.distanceTo(this.C) > 0.3) && this._livre()) {
      if (this.pend && this.passos && this.tipo === "fundo") this.passos = null;
      if (!this.passos) {
        if (this.mostrar) {
          const d = this.mostrar;
          this.mostrar = 0;
          this._poe("entra", this._entra(itens, d));
        } else if (this.pend || this.refaz) {
          if (this.pend) this.ver++;
          this.pend = this.refaz = false;
          rd.am = 0;
          rd.pos.hist = 0;
          this.gAm = G.uG.value.map((x) => x.clone());
          this._poe("am", (function* () {
            while (rd.cuboSujo > 0) {
              rd._cubo(1);
              yield;
            }
            for (const s of rd.salas) if (s.viu && s.pronta) while (s.cuboSujo > 0) {
              rd._cubo(1, s);
              yield;
            }
            yield* rd._amostra();
          })());
        } else if (rd.am >= 4 && this.guardada !== this.ver + "a" && this.guardada !== this.ver + "b" || cam.position.distanceTo(this.C) > 4e-3 && rd.am >= 1) {
          this.guardada = this.ver + "a";
          this._poe("guarda", this._guarda());
        } else if (this.completa !== this.ver && rd.am >= 4) this._poe("fundo", this._fundo(1));
        else if (rd.am < alvoAm) this._poe("am", rd._amostra());
        else if (this.guardada !== this.ver + "b") {
          this.guardada = this.ver + "b";
          this._poe("guarda", this._guarda());
        } else if (this.cheia !== this.Q || this.chV !== this.ver) {
          this.chV = this.ver;
          this._poe("fundo", this._fundo(this.Q));
        }
      }
      if (this.passos) {
        const t = this.tipo;
        if (this._trabalha()) {
          if (t === "am") {
            const a = rd.am;
            const a1 = this.eco && !this.soPano ? 4 : 1;
            if (a === a1 && !this.deCubo || a === (this.eco ? 8 : 4) && !this.deCubo || a === 12 || a === alvoAm) this.mostrar = a === a1 ? 0.45 : 0.25;
          } else if (t === "entra") {
            novo = true;
            this.medida = !this.segura;
            this.vpF = null;
            this.gFoto = this.gAm;
          }
        }
      }
    }
    if (this.modo === "vivo" && this.semPlaca) {
      this.kV?.copy(kt);
      this._solto(novo || telaNova || sempre, nit);
      return false;
    }
    this.pn.uK.value.copy(kt);
    const mudaTV = kt.distanceToSquared(this.kV || (this.kV = V3())) > 1e-6;
    if (novo || telaNova || mudaTV || sempre) {
      this.kV.copy(kt);
      this.pn.uK.value.copy(kt);
      if (this.modo !== "nada") {
        if (this.modo === "vivo") {
          if (!this._pronto()) {
            this.novaTela = true;
            if (nit) this.nitido = false;
            this.r.setRenderTarget(null);
            return false;
          }
          const n = performance.now();
          if (cm && this.tV && n - this.tV < 1e3) this._ritmo((n - this.tV) / 1e3);
          this.tV = n;
          this._vivo(nit);
          this.eraV = true;
        }
        this._atual(null);
        if (itens.length && this.modo !== "vivo") this._tvs(itens, this.modo === "real" ? 3 : this.modo === "pano" || this.deCubo ? 2 : 1, null);
        if (this.eraV) {
          this.eraV = false;
          this._marca();
        }
      }
    }
    this.r.setRenderTarget(null);
    return parado && !this.passos && rd.am >= alvoAm;
  }
};

// v2/js/regras/luminarias.js
var COR2 = /* @__PURE__ */ new Set(["hexagonos", "barra_led", "fita_led", "led_tv55", "led_tv65", "led_tv75", "rack_flutuante"]);
var FIXA = { vela: "Vela não tem regulagem: só acende e apaga.", at_luzinhas: "Este cordão não tem regulagem: só liga e desliga.", nicho_led: "Esta fita é só de efeito, sem regulagem: liga e desliga.", prateleira_led: "Esta fita é só de efeito, sem regulagem: liga e desliga." };
function regula(o, c) {
  if (FIXA[o]) return { forca: false, cor: false, txt: FIXA[o] };
  const luz = !!(c && (c.lm || c.classe === "ledtv"));
  return { forca: luz, cor: luz && COR2.has(o), txt: null };
}
var CORES_LED = [["#ffd2a1", "Branco quente"], ["#ffffff", "Branco frio"], ["#ff2d2d", "Vermelho"], ["#ff7a1a", "Laranja"], ["#35e06a", "Verde"], ["#23b7ff", "Azul"], ["#7a4dff", "Roxo"], ["#ff3fb4", "Rosa"]];

// v2/js/app/oficina.js
var caixa = (c) => new Box3(new Vector3(c[0], c[1], c[2]), new Vector3(c[3], c[4], c[5]));
function monta(g) {
  const o = new BufferGeometry();
  for (const n in g.at) {
    const [a, s, z] = g.at[n];
    o.setAttribute(n, new BufferAttribute(a, s, z));
  }
  if (g.ix && g.bl) {
    const T2 = new g.ix.constructor(g.bl.reduce((s, b) => s + b[0].length, 0));
    let u = 0;
    for (const b of g.bl) {
      T2.set(b[0], u);
      b[0] = T2.subarray(u, u + b[0].length);
      u += b[0].length;
    }
    g.ix = T2;
  }
  if (g.ix) o.setIndex(new BufferAttribute(g.ix, 1));
  o.boundingBox = caixa(g.cx);
  o.boundingSphere = o.boundingBox.getBoundingSphere(new Sphere());
  poeBlocos(o, g.bl ? g.bl.map(([ix, c]) => {
    const b = new BufferGeometry();
    for (const n in o.attributes) b.setAttribute(n, o.attributes[n]);
    b.setIndex(new BufferAttribute(ix, 1));
    b.boundingBox = caixa(c);
    b.boundingSphere = b.boundingBox.getBoundingSphere(new Sphere());
    return b;
  }) : null);
  o.propria = true;
  malhaLeve.pede(o, g.bl && blocos(o));
  return o;
}
var Oficina = class {
  constructor() {
    this.n = 0;
    this.esp = /* @__PURE__ */ new Map();
    this.vez = Promise.resolve();
    this.viva = false;
  }
  liga(url, amb) {
    this.url = url;
    this.amb = amb;
    try {
      this.w = new Worker(url, { type: "module", name: "oficina" });
      this.w.onerror = (e) => {
        console.warn("oficina parada:", e.message || "");
        this.viva = false;
        for (const m of this.esp.values()) for (const f of m.values()) f(null);
        this.esp.clear();
        for (const p of this.lz?.values() || []) p.f(null);
      };
      this.w.onmessage = (e) => this._chega(e.data);
      this.viva = true;
      if (this.im) this.w.postMessage({ t: "imovel", im: this.im });
      this.w.postMessage({ t: "aquece", amb });
    } catch {
      this.viva = false;
    }
  }
  // sem uso há um tempo num computador de pouca memória: o operário sai e volta quando for chamado
  _manda(m) {
    if (!this.w) this.liga(this.url, this.amb);
    this.w.postMessage(m);
    if (!this.economiza) return;
    clearTimeout(this.tD);
    const d = () => {
      if (this.esp.size || this.lz?.size) {
        this.tD = setTimeout(d, 8e3);
        return;
      }
      this.w?.terminate();
      this.w = null;
    };
    this.tD = setTimeout(d, 12e3);
  }
  // o operário precisa da planta do imóvel aberto para erguer os mesmos cômodos
  imovel(im) {
    this.im = im;
    if (this.viva && this.w) this.w.postMessage({ t: "imovel", im });
  }
  aquece(amb) {
    this.amb = amb;
    if (this.viva && this.w) this.w.postMessage({ t: "aquece", amb });
  }
  // luz pronta de um projeto, lida e aberta fora da tela
  luz(url) {
    if (!this.viva) return null;
    this.lz ||= /* @__PURE__ */ new Map();
    if (!this.lz.has(url)) {
      let f;
      const p = new Promise((k) => f = k);
      p.f = f;
      this.lz.set(url, p);
      this._manda({ t: "luz", url: new URL(url, location.href).href });
    }
    return this.lz.get(url);
  }
  _chega(m) {
    if (m.luz) {
      for (const [u, p] of this.lz || []) if (new URL(u, location.href).href === m.luz) {
        this.lz.delete(u);
        p.f(m.r);
      }
      return;
    }
    const E = this.esp.get(m.n);
    if (!E) return;
    if (m.fim || m.erro && !m.k) {
      if (m.erro) console.warn("oficina:", m.erro);
      for (const f of E.values()) f(null);
      this.esp.delete(m.n);
      return;
    }
    if (m.erro && m.erro !== "acervo") (this.falhas ||= /* @__PURE__ */ new Set()).add(m.k + ": " + m.erro);
    E.get(m.k)?.(m.R);
    E.delete(m.k);
  }
  // devolve chave -> promessa da malha pronta (ou null: montar aqui)
  pede(amb, e, ks, larga = true) {
    const P = /* @__PURE__ */ new Map();
    if (!this.viva || !ks.length) return P;
    const n = ++this.n, E = /* @__PURE__ */ new Map();
    if (larga) {
      for (const [k, m] of this.esp) if (m.larga && m.amb === amb) {
        for (const f of m.values()) f(null);
        this.esp.delete(k);
      }
    }
    E.larga = larga;
    E.amb = amb;
    this.esp.set(n, E);
    for (const k of ks) P.set(k, new Promise((f) => E.set(k, f)));
    this._manda({ n, amb, e: JSON.parse(JSON.stringify(e)), ks, larga });
    return P;
  }
  // roda a receita da peça usando a malha que chegou. Uma por vez, para as receitas não se misturarem
  faz(d, R2) {
    const f = async () => {
      if (!R2 || !R2.m.length && !R2.pa.length) return d.faz();
      const banco = R2.m.map((r) => ({ ...r, partes: r.partes.map((p2) => {
        const q = { mat: p2.mat, geo: monta(p2.geo) };
        if (p2.no !== void 0) q.no = p2.no;
        if (p2.lm != null) {
          q.lm = p2.lm;
          q.camada = p2.camada;
        }
        return q;
      }) }));
      for (const r of banco) if (r.pc?.P) r.pc.vT = r.pc.T;
      Molde.banco = banco;
      contas.banco = R2.pa;
      try {
        return await d.faz();
      } catch (e) {
        if (!/^oficina/.test(e.message)) throw e;
        Molde.banco = contas.banco = null;
        console.warn(e.message, d.k);
        return await d.faz();
      } finally {
        Molde.banco = contas.banco = null;
      }
    };
    const p = this.vez.then(f);
    this.vez = p.catch(() => {
    });
    return p;
  }
};

// v2/js/regras/fisica.js
var MATERIAL = {
  pano: { nome: "tecido", K: 38, Z: 8.5, mole: 0.16, som: "pano", txt: "mole: balança e amassa ao mover" },
  estofado: { nome: "estofado", K: 52, Z: 12, mole: 0.055, som: "fofo", txt: "macio por fora, estrutura firme por dentro" },
  madeira: { nome: "madeira", K: 64, Z: 17, mole: 0, som: "madeira", txt: "firme e pesada, não deforma" },
  metal: { nome: "metal", K: 92, Z: 15, mole: 0, som: "metal", txt: "duro, vibra um pouco ao encostar" },
  plastico: { nome: "plástico", K: 84, Z: 13, mole: 8e-3, som: "plastico", txt: "leve, dá um pulinho ao assentar" },
  louca: { nome: "louça", K: 60, Z: 17, mole: 0, som: "louca", txt: "pesada e frágil" },
  vidro: { nome: "vidro", K: 70, Z: 17, mole: 0, som: "louca", txt: "rígido e frágil" },
  papel: { nome: "papel", K: 60, Z: 9, mole: 0.03, som: "pano", txt: "leve" },
  planta: { nome: "planta", K: 58, Z: 9, mole: 0.05, som: "fofo", txt: "as folhas balançam" },
  eletro: { nome: "aparelho elétrico", K: 74, Z: 16, mole: 0, som: "plastico", txt: "firme; cuidado com o cabo" }
};
var R = [[/almofad|cobertor|manta|lençol|toalha|pano|roupa|blusa|camisa|calça|jeans|boné|tapete|passadeira|cortina|mochila|bolsa|sacola|edredom|rede|fronha|casaco|pilha/i, "pano"], [/sof[aá]|poltrona|colch|travesseiro|puff|pel[uú]cia|bonec|cadeira gamer|cama/i, "estofado"], [/plant|vaso de|ervas|flor(es)?\b|jib|samamb/i, "planta"], [/tv\b|monitor|geladeira|micro-?ondas|fritadeira|liquidificador|ar-condicionado|ventilador|console|playstation|cafeteira|computador|gabinete gamer|roteador|alexa|caixa de som|panela.*el[eé]tr|torradeira|purificador/i, "eletro"], [/bacia|vaso com caixa|pia de|cuba|lou[cç]a|cer[aâ]mic|tanque|tigela/i, "louca"], [/espelho|vidro|box\b|jarra|garrafa/i, "vidro"], [/livro|caderno|agenda|papel|caixa de papel|quadro|p[oô]ster/i, "papel"], [/inox|metal|ferro|a[cç]o|torneira|arame|botij|fog[aã]o|cooktop|coifa|trilho|barra|lumin|abajur|pendente|spot|grade|araras?/i, "metal"], [/madeira|mesa|estante|rack|painel|arm[aá]rio|gabinete|guarda-roupa|prateleira|banco|c[oô]moda|criado|nogueira|carvalho|cabeceira|bancada|t[aá]bua/i, "madeira"]];
function materialDe(c) {
  if (!c) return MATERIAL.plastico;
  if (c.material && MATERIAL[c.material]) return MATERIAL[c.material];
  if (c.macio || c.classe === "tapete") return MATERIAL.pano;
  const t = (c.nome || "") + " " + (c.classe || "");
  for (const [r, m] of R) if (r.test(t)) return MATERIAL[m];
  return MATERIAL.plastico;
}

// v2/js/app/som.js
var ac = null;
var mudo = (() => {
  try {
    return localStorage.getItem("casa-mudo") === "1";
  } catch {
    return false;
  }
})();
var abre = () => {
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === "suspended") ac.resume();
  return ac;
};
var contexto = () => {
  try {
    return abre();
  } catch {
    return null;
  }
};
var nota = (f, t, d, v, tipo = "sine") => {
  const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + t;
  o.type = tipo;
  o.frequency.value = f;
  g.gain.setValueAtTime(0, n);
  g.gain.linearRampToValueAtTime(v, n + 6e-3);
  g.gain.setValueAtTime(v, n + d * 0.7);
  g.gain.exponentialRampToValueAtTime(1e-4, n + d);
  o.connect(g).connect(ac.destination);
  o.start(n);
  o.stop(n + d + 0.02);
};
var sopro = (d, f, q, v, cai = 9, tipo = "bandpass") => {
  const n = ac.currentTime, b = ac.createBuffer(1, Math.max(1, ac.sampleRate * d | 0), ac.sampleRate), x = b.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.exp(-i / x.length * cai);
  const s = ac.createBufferSource(), g = ac.createGain(), l = ac.createBiquadFilter();
  l.type = tipo;
  l.frequency.value = f;
  l.Q.value = q;
  s.buffer = b;
  g.gain.value = v;
  s.connect(l).connect(g).connect(ac.destination);
  s.start(n);
};
function toca(classe, on) {
  if (mudo) return;
  try {
    abre();
    if (classe === "console") on ? nota(1975, 0.02, 0.1, 0.035) : (nota(1975, 0.02, 0.07, 0.03), nota(1480, 0.16, 0.1, 0.03));
    else if (classe === "assistente") {
      nota(880, 0, 0.09, 0.035);
      nota(1318, 0.08, 0.14, 0.035);
    } else if (classe === "ar") on ? (nota(2093, 0, 0.09, 0.03), nota(2637, 0.11, 0.16, 0.03)) : (nota(2637, 0, 0.09, 0.03), nota(2093, 0.11, 0.18, 0.03));
    else sopro(0.03, on ? 2600 : 1900, 1, 0.1);
  } catch (e) {
  }
}
function encosta(som) {
  if (mudo || !ac) return;
  try {
    if (som === "pano") sopro(0.16, 900, 0.4, 0.035, 5, "lowpass");
    else if (som === "fofo") sopro(0.12, 260, 0.6, 0.13, 6, "lowpass");
    else if (som === "madeira") {
      sopro(0.05, 420, 1.2, 0.2, 7);
      nota(165, 0, 0.09, 0.05);
    } else if (som === "metal") {
      nota(2380, 0, 0.35, 0.012);
      nota(3710, 0, 0.22, 7e-3);
      sopro(0.02, 3e3, 1, 0.06);
    } else if (som === "louca") {
      nota(1650, 0, 0.2, 0.014);
      sopro(0.02, 2200, 1, 0.07);
    } else sopro(0.035, 1100, 1, 0.11);
  } catch (e) {
  }
}
var T = { fervura: { f: 420, q: 0.7, v: 0.03, t: "lowpass", bolha: 1 }, fritura: { f: 5200, q: 0.3, v: 0.014, t: "highpass", bolha: 2 }, agua: { f: 2600, q: 0.35, v: 0.02, t: "highpass" }, chuva: { f: 1500, q: 0.25, v: 0.034, t: "highpass" }, descarga: { f: 520, q: 0.5, v: 0.13, t: "lowpass" }, gas: { f: 700, q: 0.6, v: 0.016, t: "bandpass" }, liq: { f: 1700, q: 0.8, v: 0.05, t: "bandpass", n: [118, 236, 472], nv: 0.018 }, forno: { f: 420, q: 0.6, v: 0.045, t: "lowpass", n: [120], nv: 4e-3 }, ar: { f: 300, q: 0.4, v: 0.03, t: "lowpass" }, vento: { f: 360, q: 0.4, v: 0.036, t: "lowpass", n: [58], nv: 5e-3 } };
var somDe = (c) => c?.classe === "panelafogo" ? /Frig/.test(c.nome) ? "fritura" : "fervura" : { torneira: "agua", lavatorio: "agua", tanque: "agua", purificador: "agua", duchinha: "agua", chuveiro: "chuva", bacia: "descarga", fogao: "gas", cooktop: "gas", liquidificador: "liq", fritadeira: "forno", forno: "forno", micro: "forno", microondas: "forno", coifa: "vento", ar: "ar" }[c?.classe] || (/^vent/.test(c?.classe || "") ? "vento" : null);
var vivos = /* @__PURE__ */ new Map();
var ruido = null;
var cria = (k) => {
  const p = T[k];
  if (!ruido) {
    ruido = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate);
    const x = ruido.getChannelData(0);
    for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  }
  const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(), os = [];
  s.buffer = ruido;
  s.loop = true;
  l.type = p.t;
  l.frequency.value = p.f;
  l.Q.value = p.q;
  g.gain.value = 0;
  s.connect(l);
  const a = ac.createGain();
  a.gain.value = p.v;
  l.connect(a).connect(g);
  g.connect(ac.destination);
  s.start(0, Math.random() * 2);
  for (const n of p.n || []) {
    const o = ac.createOscillator(), q = ac.createGain();
    o.type = "sawtooth";
    o.frequency.value = n;
    q.gain.value = p.nv / (p.n.indexOf(n) + 1);
    o.connect(q).connect(g);
    o.start();
    os.push(o);
  }
  let bo = null;
  if (p.bolha) bo = setInterval(() => {
    if (mudo || !ac) return;
    const n = p.bolha === 1 ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const t = ac.currentTime + Math.random() * 0.12, o = ac.createOscillator(), q = ac.createGain(), f = p.bolha === 1 ? 170 + Math.random() * 420 : 2400 + Math.random() * 5200, d = p.bolha === 1 ? 0.03 + Math.random() * 0.05 : 4e-3 + Math.random() * 0.01;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 1.9, t + d);
      q.gain.setValueAtTime(0, t);
      q.gain.linearRampToValueAtTime((p.bolha === 1 ? 0.05 : 0.03) * Math.random(), t + d * 0.3);
      q.gain.linearRampToValueAtTime(0, t + d);
      o.connect(q).connect(g);
      o.start(t);
      o.stop(t + d + 0.01);
    }
  }, 110);
  return { g, para() {
    clearInterval(bo);
    const n = ac.currentTime;
    g.gain.cancelScheduledValues(n);
    g.gain.setTargetAtTime(0, n, 0.12);
    setTimeout(() => {
      try {
        s.stop();
        os.forEach((o) => o.stop());
        g.disconnect();
      } catch (e) {
      }
    }, 900);
  } };
};
function continua(L) {
  if (!ac && !L.length) return;
  try {
    const quer = new Map(mudo || document.hidden ? [] : L);
    for (const [k, v] of vivos) if (quer.get(k) !== v.k) {
      v.para();
      vivos.delete(k);
    }
    for (const [k, t] of quer) if (!vivos.has(k) && T[t]) {
      abre();
      const v = cria(t);
      v.k = t;
      v.g.gain.setTargetAtTime(1, ac.currentTime, t === "descarga" ? 0.1 : 0.22);
      vivos.set(k, v);
    }
  } catch (e) {
  }
}
var semSom = () => mudo;
function muda(v) {
  mudo = v;
  try {
    localStorage.setItem("casa-mudo", v ? "1" : "0");
  } catch (e) {
  }
  if (v) continua([]);
}

// v2/js/app/palco.js
var lim = (x, a, b) => Math.max(a, Math.min(b, x));
var suave = (x) => x * x * (3 - 2 * x);
function kelvin(T2) {
  const t = T2 / 100;
  const r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332), g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755), b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  const c = [r, g, b].map((x) => Math.pow(lim(x, 0, 255) / 255, 2.2));
  const l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return c.map((x) => x / l);
}
var Palco = class {
  // amb: um cômodo {proj,S,casca,vizinhos,aberturas,parAtual,lib}. lib: {CAT,PISOS,PAREDES,RODAPES,CORTINAS,PAINEIS,TETOS}
  constructor(canvas, amb, { celular = false, quali = {}, irmao = null } = {}) {
    this.rd = irmao ? irmao.rd.base.novaSala() : new Render(canvas, { celular, quali }).sala;
    if (!irmao) this.rd.base.palcoAt = this;
    this._amb(amb);
    this.cena = new Cena(this.rd);
    this.cel = celular;
    this.sig = /* @__PURE__ */ new Map();
    this.vez = /* @__PURE__ */ new Map();
    this.memo = /* @__PURE__ */ new Map();
    this.grupos = Array.from({ length: 14 }, () => [0, 0, 0]);
    this.luzV = Array.from({ length: 14 }, () => [0, 0, 0]);
    this.pressa = irmao ? irmao.pressa : 1;
    this.erros = [];
    this.of = irmao ? irmao.of : new Oficina();
    if (!irmao) aviso.f = () => {
      this.rd.base.mudou = true;
    };
  }
  get ativo() {
    return this.rd.base.palcoAt === this;
  }
  _amb(a) {
    this.amb = a;
    this.proj = a.proj;
    this.lib = a.lib;
    this.S = a.S;
    const S = a.S, C2 = a.casca;
    const U3 = this.rd.U;
    U3.uCc.value.set(S.W / 2, 1.25, S.D / 2);
    U3.uCma.value.set(S.W, S.H, S.D);
  }
  // este cômodo saiu da casa (outro imóvel foi aberto): tira tudo da cena e devolve a memória
  fecha() {
    const c = this.cena;
    this.foi = true;
    this.vApl = (this.vApl || 0) + 1;
    this.vAb = (this.vAb || 0) + 1;
    for (const k of /* @__PURE__ */ new Set([...this.vez.keys(), ...this.sig.keys()])) this.vez.set(k, (this.vez.get(k) || 0) + 1);
    this.sig.clear();
    c.anims.clear();
    c.mov.clear();
    for (const it of [...c.itens.values(), ...c.saindo]) c.remove(it);
    c.itens.clear();
    c.saindo.clear();
    this.rd.base.tiraSala(this.rd);
  }
  modoLeve(op) {
    const b = this.rd.base;
    b.leve = new Leve(b, op);
    b.leve.ocupada = () => {
      const p = b.palcoAt;
      return p.fazendo > 0 || p.cena.precisa || p.cena.segura;
    };
    b.leve.duplo = () => !!b.palcoAt.cena.duplo;
    b.leve.monta = () => {
      const p = b.palcoAt;
      return p.cena.segura && !p.cena.duplo;
    };
    this.pressa = 0.02;
  }
  async inicia(estado, prog2 = () => {
  }, op = {}) {
    const { rd, cena, S } = this;
    const { casca: C2 } = this.amb;
    if (!this.of.w && !/#semoficina/.test(globalThis.location?.hash || "")) this.of.liga(new URL("../oficina/operario.js", import.meta.url), this.amb.id);
    malhaLeve.liga(new URL("../malha/operario.js", import.meta.url));
    cena.segura = true;
    prog2(0.05, "Acendendo a luz");
    await rd.luz.inicia(new URL("../luz/operario.js", import.meta.url));
    rd.luz.aoLuz = (m, n) => {
      cena.aoLuz(m, n);
      this.luzes1 = (this.luzes1 || 0) + 1;
      if (this.aoLuz) this.aoLuz(m);
    };
    const poe = (k, p, o) => cena.instala(k, p, p.mats || {}, o);
    this.poe = poe;
    poe("vaos", C2.vaos());
    prog2(0.15, "Levantando as paredes");
    for (const [k, f] of this.amb.vizinhos) {
      poe("viz_" + k, f());
      await 0;
    }
    {
      const N = (x, q) => Math.max(4, Math.min(q, Math.round(x / 0.44)));
      cena.sondas = rd.luz.criaSondas([0.12, 0.08, 0.12], [S.W - 0.12, S.H - 0.12, S.D - 0.12], [N(S.W, 7), 6, N(S.D, 8)]);
    }
    this.ab = this.amb.aberturas(cena);
    prog2(0.25, "Pondo as portas e a janela");
    await this.aplica(estado, { suave: false, luz: typeof op.luz === "function" ? op.luz() : op.luz, prog: (a, b) => prog2(0.25 + 0.65 * a / b, "Arrumando os objetos") });
    this._canais();
    for (let g = 0; g < 14; g++) this.luzV[g] = this.grupos[g].slice();
    prog2(0.95, "Calculando a luz de verdade");
  }
  // ---------- o que cada pedaço do estado significa
  _descreve(e) {
    return descreve(this, e);
  }
  _erro(t) {
    if (!this.erros.includes(t)) {
      this.erros.push(t);
      console.warn(t);
    }
  }
  _cortina(ct, cs, abre3) {
    return cortina(this.amb, ct, cs, abre3);
  }
  // ---------- aplicar com transição
  async aplica(e, o) {
    this.fazendo = (this.fazendo || 0) + 1;
    try {
      await this._aplica(e, o);
    } finally {
      this.fazendo--;
      if (!this.fazendo) {
        if (this.cena.duplo) {
          this.cena.fechaDuplo();
          this.cena.pede("alta");
        }
        this.cena.segura = false;
        this.montando = false;
        const l = this.ativo && this.rd.leve;
        if (l?.espera) {
          l.espera = false;
          this.rd.mudou = true;
        }
      }
    }
  }
  // espera um quadro quando o trabalho deste quadro já passou do tempo: a tela nunca congela
  async _folga() {
    const n = performance.now();
    if (n - (this.tFol || 0) < (this.fatia || 7)) return;
    await new Promise((k) => {
      let ja = false;
      const f = () => {
        if (!ja) {
          ja = true;
          k();
        }
      };
      requestAnimationFrame(() => setTimeout(f, 0));
      setTimeout(f, this.cena.duplo ? 400 : 60);
    });
    this.tFol = performance.now();
    this.fatia = Math.min(90, Math.max(7, (this.tFol - n) * 0.7));
  }
  async _aplica(e0, { suave: suave2 = true, prog: prog2 = null, luz = null } = {}) {
    const e = comEnergia(e0, this.lib.CAT);
    const vA = this.vApl = (this.vApl || 0) + 1, leve = this.ativo ? this.rd.leve : null, ini = !this.estado;
    if (!this.ativo) suave2 = false;
    let L = this._descreve(e), novas = new Set(L.map((d) => d.k));
    const dif = () => L.filter((d) => this.sig.get(d.k) !== d.s), mudam = dif();
    const grande = mudam.length + [...this.sig.keys()].filter((k) => !novas.has(k)).length > 3 || !!this.cena.duplo;
    const bl = grande && suave2 && leve ? this.bloco = (this.bloco || 0) + 1 : 0;
    const pr = this.of.pede(this.amb.id, e, mudam.map((d) => d.k), grande);
    for (const d of mudam) d.pr = pr.get(d.k);
    if (bl) {
      suave2 = false;
      leve.espera = true;
    }
    if (grande && !ini) {
      this.montando = true;
      const lz = luz ? await Promise.all([luz, ...pr.values()]).then((r) => r[0]) : (await Promise.all(pr.values()), null);
      if (this.vApl !== vA) return;
      luz = lz;
    } else if (luz) luz = await luz;
    this.estado = e;
    const esp = [];
    let n = 0;
    if (grande) {
      this.cena.segura = true;
      this.tFol = performance.now();
      if (bl) this.cena.abreDuplo();
    }
    const F3 = grande ? this.fases = [["ini", performance.now() | 0]] : [], mk = (n2) => F3.push([n2, performance.now() | 0]);
    const junto = [];
    const adia = (f) => this.cena.duplo ? this.cena.duplo.fim.push(() => this.vApl === vA && f()) : f();
    for (const k of [...this.sig.keys()]) if (!novas.has(k)) {
      this.sig.delete(k);
      this.vez.set(k, (this.vez.get(k) || 0) + 1);
      const it = this.cena.itens.get(k);
      if (it) esp.push(this._sai(it, suave2));
    }
    for (const d of L) {
      prog2 && prog2(n++, L.length);
      if (grande) {
        await this._folga();
        if (this.vApl !== vA) return;
      }
      const it = this.cena.itens.get(d.k);
      if (this.sig.get(d.k) !== d.s) {
        this.sig.set(d.k, d.s);
        const p = this._tenta(d, suave2).catch((x) => {
          console.error(d.k, x);
          this._erro("não consegui montar: " + d.k);
        });
        if (bl) junto.push(p);
        else if (!suave2) await p;
        esp.push(p);
      } else if (d.item && it && !(this.segurando === d.k)) adia(() => this._move(it, d, suave2));
      if (d.item) adia(() => this._liga(this.cena.itens.get(d.k), d.item));
    }
    if (junto.length) {
      await Promise.all(junto);
      if (this.vApl !== vA) return;
    }
    mk("pecas");
    const fecho = () => {
      this.cena.itens.get("quadro")?.peca.poe?.({ ...e, quadro: e.quadro || this.rx ? 1 : 0 });
      for (const [k, r] of Object.entries(this.amb.registros || {})) {
        const ab = r[0] === "*" ? e.itens.some((i) => lib_(this.lib, i)?.classe === r.slice(1) && i.on !== false) : e.reg?.[r] !== 0;
        this.cena.itens.get(k)?.peca.abrir?.(ab ? 0 : 1);
      }
      if (!suave2 && !bl) this.ab.ja(e.portas);
      else this._abre(e);
      this.luz(e.luz);
    };
    if (!bl) fecho();
    if (grande || ini) {
      if (suave2) await this.of.vez;
      await texturasProntas(ini ? 9e3 : 2500);
      if (this.vApl !== vA) return;
      mk("carrega");
      while (chegou.length) {
        const x = chegou.pop();
        this.rd.r.initTexture(x);
        if (!ini) await this._folga();
      }
      mk("sobe");
      await this.rd.prepara(ini ? 6e3 : 2500);
      mk("compila");
      if (this.vApl !== vA) return;
      if (this.cena.duplo) {
        await this.rd.leve?.aquece?.(this.cena.duplo.novos);
        if (this.vApl !== vA) return;
        mk("aquece");
      }
      const D2 = this.cena.duplo;
      if (D2) {
        for (const f of D2.fim) f();
        D2.fim = [];
      }
      if (bl) fecho();
      const ok = luz && this.cena.luzPronta(luz);
      this.cena.segura = false;
      if (D2) {
        if (!ok) {
          this.cena.pede("alta");
          const n0 = this.luzes1 || 0, t0 = performance.now();
          while ((this.luzes1 || 0) === n0 && performance.now() - t0 < 3e4) {
            await new Promise((k) => setTimeout(k, 40));
            if (this.vApl !== vA) return;
          }
        }
        this.cena.fechaDuplo();
        mk("troca");
      }
      this.montando = false;
      if (ok) {
        this.vizLuz = luz.viz || "";
        this.cena.precisa = false;
        if (this.vizS != null && this.vizS !== this.vizLuz) {
          this.vizLuz = this.vizS;
          this.cena.pede("alta");
        }
      } else {
        this.vizLuz = this.vizS || "";
        this.cena.pede("alta");
      }
    } else if (!suave2) this.cena.pede("alta");
    await Promise.all(esp);
    if (bl && bl === this.bloco) {
      leve.espera = false;
      this.rd.mudou = true;
    }
  }
  // persiana ou cortina na frente: ela sobe antes, a porta abre depois; na volta, a porta fecha primeiro
  _tapa() {
    return [...this.cena.itens.values()].some((i) => i.chave.startsWith("cort") && i.peca.abre && (i.peca.limpo != null ? !i.peca.limpo : (i.peca.aberto ?? 1) < 0.86) && (i.g.updateMatrixWorld(true), true));
  }
  _abre(e) {
    const v = this.vAb = (this.vAb || 0) + 1, FR = this.amb.atrasCortina || [];
    const passo = () => {
      let falta = false;
      for (const k in e.portas) {
        const x = e.portas[k];
        if (this.ab.t[k] === x) continue;
        if (FR.includes(k) && x > this.ab.t[k] && this._tapa() && e.cortina.abre >= 0.86) {
          falta = true;
          continue;
        }
        this.ab.vai(k, x);
      }
      for (const [k, it] of this.cena.itens) {
        if (!k.startsWith("cort") || !it.peca.abre || it.peca.alvo === e.cortina.abre) continue;
        if (e.cortina.abre < (it.peca.aberto ?? 0) && FR.some((q) => this.ab.v[q] > 0.04 && e.portas[q] < 0.04)) {
          falta = true;
          continue;
        }
        it.peca.abre(e.cortina.abre);
      }
      return falta;
    };
    if (passo()) {
      const f = () => this.vAb === v && passo();
      f.quieto = true;
      this.cena.anims.add(f);
    }
  }
  luz(l) {
    l.g.forEach((g, i) => {
      const c = g.cor ? (() => {
        const q = linear(g.cor), y = Math.max(0.2126 * q[0] + 0.7152 * q[1] + 0.0722 * q[2], 0.04);
        return q.map((x) => x / y);
      })() : kelvin(g.k);
      const f = i === 3 && g.cor ? 0.12 : 1;
      this.grupos[i] = c.map((x) => g.on ? x * g.int * f : 0);
    });
    this.exp = l.exp || 0;
    this.grupos[13] = l.fora === false ? [0, 0, 0] : kelvin(6e3);
    const T2 = this.cena.itens.get("interruptor")?.peca;
    if (T2?.teclas) {
      T2.teclas[0] = l.g[0].on ? 1 : 0;
      if (T2.teclas.length > 2) {
        T2.teclas[1] = l.g[2].on ? 1 : 0;
        T2.teclas[2] = l.fora === false ? 0 : 1;
      }
    }
  }
  // força e cor próprias de cada luminária
  _tom(it, item) {
    if (it.peca.tela || !it.luzes.length) return;
    this.cena._canal(it);
    const r = regula(item.o, this.lib.CAT[item.o]), f = r.forca ? item.br ?? 1 : 1, cor = r.cor && item.luzc ? corLed(item.luzc) : null, s = f + "|" + (cor ? item.luzc : "");
    if ((it.sTom ?? "1|") === s) return;
    it.sTom = s;
    it.tom = { f, cor };
    if (it.canal) {
      this.rd.acorda();
      return;
    }
    const U3 = it.malhas.map((m) => m.material.uniforms).filter((u) => u && u.uEmi && u.uEg && u.uEg.value === 5);
    for (const u of U3) {
      u.e0 ??= u.uEmi.value.clone();
      const m = Math.max(u.e0.x, u.e0.y, u.e0.z);
      u.eA = cor ? new Vector3(...cor).multiplyScalar(m / Math.max(...cor)) : u.e0.clone();
      u.eA.multiplyScalar(Math.pow(f, 0.8));
    }
    const v = it.vTom = (it.vTom || 0) + 1;
    this.cena.anims.add((dt) => {
      if (it.vTom !== v || it.foi) return false;
      let fim = true;
      for (const u of U3) {
        u.uEmi.value.lerp(u.eA, Math.min(1, dt * 9));
        if (u.uEmi.value.distanceTo(u.eA) > 4e-3) fim = false;
        else u.uEmi.value.copy(u.eA);
      }
      this.rd.mudou = true;
      return !fim;
    });
    if (!it.apagada) {
      clearTimeout(this.tTom);
      const falta = 300 - (performance.now() - (this.uTom || 0));
      const vai3 = () => {
        this.uTom = performance.now();
        this.cena.pede("alta");
      };
      if (falta <= 0) vai3();
      else this.tTom = setTimeout(vai3, falta);
    }
  }
  _liga(it, item) {
    if (!it) return;
    this._tom(it, item);
    const p = it.peca;
    const on = item.on !== false;
    p.abrir?.(item.ab ? 1 : 0);
    if ("bits" in p) p.bits = item.pt ?? this.lib.CAT[item.o]?.pt0 ?? 1;
    if ("on" in p && p.on !== on) p.on = on;
    if ("assado" in p) {
      p.assado = item.as || null;
      p.fl = !!item.fl;
      this._forno = 0;
    }
    if ("incl" in p) {
      p.incl = item.ti || 0;
      p.osc = !!item.osc;
    }
    if (p.sozinha && (it.canal || !it.luzes.length)) {
      this.rd.acorda();
      return;
    }
    const c = this.lib.CAT[item.o], luz = c && c.lm && /vent/.test(c.classe || "") ? item.luz !== false : on, ap = !luz;
    if (!p.tela && !!it.apagada !== ap) {
      it.apagada = ap;
      if (it.luzes.length && !it.canal) this.cena.pede("alta");
      this._acende(it, ap ? 0 : 1);
    }
    if (p.tela) {
      const lt = on && this.estado.luz.g[6].on;
      p.tela.on = lt ? 1 : 0;
      if (!!it.apagada === lt) {
        it.apagada = !lt;
        this.cena.pede("alta");
      }
      if (item.prog && p.tela.p !== item.prog) p.tela.p = item.prog;
    }
  }
  _acende(it, al) {
    it.alvoL = al;
    const U3 = it.malhas.map((m) => m.material.uniforms).filter((u) => u && u.uLig);
    if (!U3.length) return;
    this.cena.anims.add((dt) => {
      if (it.alvoL !== al) return false;
      let fim = true;
      for (const u of U3) {
        const v = u.uLig.value, n = v + (al - v) * Math.min(1, dt * 7);
        u.uLig.value = Math.abs(al - n) < 4e-3 ? al : n;
        if (u.uLig.value !== al) fim = false;
      }
      this.rd.mudou = true;
      return !fim;
    });
  }
  // onde a peça 3D fica quando o centro do item está em (x,y,z)
  lugar(i) {
    return lugar(this.lib, i);
  }
  // brilho das telas ligadas agora: a sala recebe a cor do que está passando
  _telas(dt) {
    let a = 0;
    const s = [0, 0, 0];
    for (const it of this.cena.itens.values()) {
      const t = it.peca.tela;
      if (!t) continue;
      const l = it.luzes.reduce((x, l2) => x + (l2.area || 0), 0);
      if (it.apagada && t.br < 0.02) continue;
      a += l;
      for (let i = 0; i < 3; i++) s[i] += t.media[i] * l;
    }
    const m = this.mTela ||= [0, 0, 0], k = 1 - Math.exp(-dt / 0.09);
    for (let i = 0; i < 3; i++) m[i] += ((a ? s[i] / a : 0) - m[i]) * k;
    this._zonas(m, k);
    return m;
  }
  // a maior tela acesa ilumina por zonas: a cor que vai para cada parede é a daquele lado da imagem
  _zonas(m, k) {
    let b = null, bA = 0;
    for (const it of this.cena.itens.values()) {
      const t2 = it.peca.tela;
      if (!t2 || !t2.ret || t2.br < 0.02) continue;
      const A = t2.ret.u[0] * t2.ret.v[1];
      if (A > bA) {
        bA = A;
        b = it;
      }
    }
    const v = this.luzV[6];
    const seg = Math.max(0.2, Math.min(1, Math.pow(Math.max(this.rd.luz.mediaE(), 1e-3) / (this.eTela || 1.2), 0.7)));
    this.seg = (this.seg ?? seg) + (seg - (this.seg ?? seg)) * Math.min(1, k * 0.12);
    for (const it of this.cena.itens.values()) if (it.peca.tela) for (const q of it.malhas) {
      const u2 = q.material.uniforms;
      if (u2?.uTex?.value === 4 && u2.uLig) u2.uLig.value = Math.max(0.04, Math.min(1.6, this.estado.luz.g[6].int)) * this.seg;
    }
    const J = this.rd.pos.pJunta.u, U3 = this.rd.U, at = this.ativo;
    if (!b) {
      U3.uTvA.value = 0;
      if (at) J.uA.value = 0;
      return;
    }
    const t = b.peca.tela, M = (b.malhas.find((q) => q.material.uniforms?.uTex?.value === 4) || b.g).matrixWorld, o = new Vector3(...t.ret.o).applyMatrix4(M), u = new Vector3(...t.ret.u).transformDirection(M).multiplyScalar(t.ret.u[0]), w = new Vector3(...t.ret.v).transformDirection(M).multiplyScalar(t.ret.v[1]);
    U3.uTvA.value = bA / 8;
    U3.uTvO.value.copy(o);
    U3.uTvU.value.copy(u);
    U3.uTvV.value.copy(w);
    U3.uTvN.value.set(0, 0, 1).transformDirection(M);
    if (!at) return;
    J.uA.value = bA / 8;
    J.uO.value = U3.uTvO.value;
    J.uU.value = U3.uTvU.value;
    J.uV.value = U3.uTvV.value;
    J.uN.value = U3.uTvN.value;
    for (let i = 0; i < 8; i++) {
      const c = J.uC.value[i], z = t.zonas, f = (j) => z[i * 3 + j] * v[j] * 2.6;
      c.set(c.x + (f(0) - c.x) * k, c.y + (f(1) - c.y) * k, c.z + (f(2) - c.z) * k);
    }
  }
  // sem espaço para a luz: espera as peças antigas saírem e tenta de novo
  async _tenta(d, suave2) {
    for (let i = 0; ; i++) try {
      return await this._troca(d, suave2);
    } catch (e) {
      if (!/atlas cheio/.test(e.message) || i > 24) throw e;
      if ((this.montando || i === 12) && i !== 1) {
        try {
          this.cena.arruma();
          continue;
        } catch (x) {
          if (!/atlas cheio/.test(x.message)) throw x;
        }
      }
      const v = this.vez.get(d.k);
      await new Promise((r) => setTimeout(r, 250));
      if (this.vez.get(d.k) !== v) return;
    }
  }
  async _troca(d, suave2) {
    const v = (this.vez.get(d.k) || 0) + 1;
    this.vez.set(d.k, v);
    let p = await this.of.faz(d, d.pr ? await d.pr : null);
    d.pr = null;
    if (this.vez.get(d.k) !== v) return;
    if (!d.grupo) p.cena = this.cena;
    if (d.grupo) {
      const velhas = (this["g_" + d.k] || []).map((k) => this.cena.itens.get(k)).filter(Boolean);
      const nomes = [];
      const lista = Array.isArray(p) ? p : [[d.k, p]];
      const ch = [];
      lista.forEach((q, i) => {
        const [k, pe] = Array.isArray(q) ? q : [d.k + i, q];
        nomes.push(k);
        ch.push([k, pe]);
      });
      for (const [k, pe] of ch) {
        const a2 = this.cena.itens.get(k);
        if (a2) this.cena.itens.delete(k);
        const it = this.cena.instala(k, pe, pe.mats || {}, { pos: pe.pos || [0, 0, 0], rot: pe.rot || 0 });
        pe.cena = this.cena;
        if (suave2) this._corta(it, d.modo, 1);
      }
      this["g_" + d.k] = nomes;
      await Promise.all(velhas.map((a2) => this._sai(a2, suave2, d.modo, true)));
      this.cena.pede("alta");
      return;
    }
    const a = this.cena.itens.get(d.k);
    if (!a) {
      const it = this.cena.instala(d.k, p, p.mats || {}, { pos: d.pos || [0, 0, 0], rot: d.rot || 0 });
      it.estado = d.item;
      if (d.porta) this.ab.posiciona();
      if (d.k === "quadro") p.poe?.(this.estado);
      if (d.item) this._liga(it, this.estado.itens.find((i) => i.id === d.k) || d.item);
      this.cena.pede("alta");
      if (suave2) await this._corta(it, d.modo, 1);
      return;
    }
    const [n] = this.cena.substitui(d.k, p, p.mats || {});
    if (d.pos) {
      n.g.position.set(...d.pos);
      n.g.rotation.set(0, d.rot || 0, 0);
    }
    if (d.porta) this.ab.posiciona();
    n.estado = d.item;
    if (d.item) this._liga(n, this.estado.itens.find((i) => i.id === d.k) || d.item);
    if (!suave2) {
      this.cena.remove(a);
      this.cena.pede("alta");
      return;
    }
    const espera = !n.herda && n.malhas.some((m) => m.parte.lm != null);
    a.exato = n.herda ? a.exato : false;
    this.cena.saindo.add(a);
    if (espera) {
      n.g.visible = false;
      this.cena.pede("alta");
      await new Promise((ok) => {
        n.aoNascer = ok;
        setTimeout(ok, 2500);
      });
      n.g.visible = true;
    } else this.cena.pede("alta");
    await Promise.all([this._corta(n, d.modo, 1), this._corta(a, d.modo, -1)]);
    this.cena.remove(a);
  }
  async _sai(it, suave2, modo = 2, ja = false) {
    if (!ja && this.cena.itens.get(it.chave) === it) this.cena.itens.delete(it.chave);
    this.cena.mov.delete(it.chave);
    if (suave2) {
      it.exato = false;
      this.cena.saindo.add(it);
      this.cena.pede("alta");
      await this._corta(it, modo, -1, modo === 2);
    }
    this.cena.remove(it);
    if (!suave2) this.cena.pede("alta");
  }
  // a frente de troca varre a peça: 1 aparece atrás dela, -1 some à frente dela. inv: some de cima para baixo
  _corta(it, modo, sinal, inv = false) {
    const b = new Box3();
    it.g.updateMatrixWorld(true);
    for (const m of it.malhas) {
      m.geometry.boundingBox || m.geometry.computeBoundingBox();
      b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
    }
    const c = this.ponto || b.getCenter(new Vector3());
    let a0, a1;
    const ce = modo === 6 || modo === 1 ? c.clone() : new Vector3();
    if (modo === 2) {
      a0 = b.min.y - 0.06;
      a1 = b.max.y + 0.06;
    } else if (modo === 3) {
      a0 = -b.max.y - 0.06;
      a1 = -b.min.y + 0.06;
    } else {
      a0 = -0.05;
      a1 = 0;
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) a1 = Math.max(a1, modo === 6 ? Math.hypot(x - ce.x, z - ce.z) : Math.hypot(x - ce.x, y - ce.y, z - ce.z));
      a1 += 0.06;
    }
    const U3 = it.malhas.map((m) => m.material.uniforms).filter(Boolean), bo = modo === 2 || modo === 3 ? 0.03 : 0.07, dur = (modo === 6 || modo === 1 ? 1.25 : 0.95) * this.pressa;
    const poe = (k) => {
      for (const u of U3) {
        u.uCorte.value.set(modo, inv ? a1 + (a0 - a1) * k : a0 + (a1 - a0) * k, bo, inv ? 1 : sinal);
        u.uCorteP.value.copy(ce);
      }
      this.rd.mudou = true;
    };
    poe(0);
    let t = 0;
    return new Promise((ok) => {
      this.cena.anims.add((dt) => {
        t += Math.min(dt, 0.05);
        const k = lim(t / dur, 0, 1);
        poe(suave_(k));
        if (k >= 1) {
          if (sinal > 0 && !inv) for (const u of U3) u.uCorte.value.x = 0;
          ok();
          return false;
        }
      });
    });
  }
  // desliza até o lugar novo com mola, com sombra acompanhando
  _move(it, d, suave2) {
    const g = it.g, al = new Vector3(...d.pos);
    let dr = d.rot - g.rotation.y;
    while (dr > Math.PI) dr -= 2 * Math.PI;
    while (dr < -Math.PI) dr += 2 * Math.PI;
    if (g.position.distanceTo(al) < 1e-4 && Math.abs(dr) < 1e-4) return;
    it.estado = d.item;
    if (!suave2) {
      g.position.copy(al);
      g.rotation.y = d.rot;
      it.exato = false;
      this.cena.pede("alta");
      return;
    }
    const M = materialDe(d.item && this.lib.CAT[d.item.o]), k = d.k, r1 = g.rotation.y + dr;
    if (it.indo) {
      it.indo.al = al;
      it.indo.r = r1;
      return;
    }
    const m = it.indo = { al, r: r1, v: new Vector3(), w: 0 };
    this.cena.comecaMov(k);
    this.cena.anims.add((dt) => {
      dt = Math.min(dt, 0.033);
      const K = M.K, Z = M.Z;
      const a = m.al.clone().sub(g.position).multiplyScalar(K).addScaledVector(m.v, -Z);
      m.v.addScaledVector(a, dt);
      g.position.addScaledVector(m.v, dt);
      m.w += ((m.r - g.rotation.y) * K - m.w * Z) * dt;
      g.rotation.y += m.w * dt;
      if (g.position.distanceTo(m.al) < 8e-4 && m.v.length() < 0.01 && Math.abs(m.r - g.rotation.y) < 2e-3) {
        g.position.copy(m.al);
        g.rotation.y = m.r;
        it.indo = null;
        this.cena.fimMov(k);
        this.assenta(k);
        return false;
      }
    });
  }
  // ao encostar, cada material reage do seu jeito: pano amassa e volta mole, estofado cede, plástico dá um pulinho, metal vibra, madeira para firme
  assenta(k) {
    const it = this.cena.itens.get(k);
    if (!it || it.assentando) return;
    const M = materialDe(this.lib.CAT[it.estado?.o]);
    encosta(M.som);
    if (!(M.mole || M === MATERIAL.metal || M === MATERIAL.plastico) || it.estado && ["parede", "teto"].includes(this.lib.CAT[it.estado.o]?.apoio)) return;
    it.assentando = true;
    const g = it.g, y0 = g.position.y, r0 = g.rotation.z, w = Math.sqrt(M.K) * 1.25, am = M.Z * 0.42;
    let t = 0;
    this.cena.comecaMov(k);
    this.cena.anims.add((dt) => {
      t += Math.min(dt, 0.04);
      const s = Math.exp(-t * am);
      if (s < 0.02 || this.cena.itens.get(k) !== it) {
        g.scale.set(1, 1, 1);
        g.rotation.z = r0;
        if (M === MATERIAL.plastico) g.position.y = y0;
        it.assentando = false;
        this.cena.fimMov(k);
        return false;
      }
      if (M.mole) {
        const q = M.mole * s * Math.sin(t * w + 0.5);
        g.scale.set(1 + q * 0.32, 1 - q, 1 + q * 0.32);
      } else if (M === MATERIAL.metal) g.rotation.z = r0 + 35e-4 * s * Math.sin(t * 70);
      if (M === MATERIAL.plastico) g.position.y = y0 + 7e-3 * s * Math.abs(Math.sin(t * 17));
    });
  }
  // ---------- toque
  bate(nx, ny, { so = null, ray = null } = {}) {
    const rc = this.rc ||= new Raycaster();
    rc.layers.enableAll();
    rc.setFromCamera(new Vector2(nx, ny), this.rd.cam);
    if (ray) rc.ray.copy(ray);
    const o = rc.ray.origin, d = rc.ray.direction;
    const cand = [];
    const inv = new Matrix4(), r2 = new Ray(), bx = new Box3(), pt = new Vector3();
    for (const it of this.cena.itens.values()) {
      if (!it.g.visible || so && !so(it)) continue;
      it.g.updateMatrixWorld(true);
      let me = 1e9;
      for (const m of it.malhas) {
        m.geometry.boundingBox || m.geometry.computeBoundingBox();
        bx.copy(m.geometry.boundingBox);
        inv.copy(m.matrixWorld).invert();
        r2.copy(rc.ray).applyMatrix4(inv);
        const h = bx.containsPoint(r2.origin) ? r2.origin.clone() : r2.intersectBox(bx, pt) ? pt.clone() : null;
        if (h) me = Math.min(me, h.applyMatrix4(m.matrixWorld).distanceTo(o));
      }
      if (me < 1e9) cand.push({ it, me });
    }
    cand.sort((a, b) => a.me - b.me);
    let best = null;
    for (const c of cand) {
      if (best && c.me > best.distance) break;
      for (const m of c.it.malhas.flatMap((m2) => m2.pedacos || [m2])) {
        const h = rc.intersectObject(m, false)[0];
        if (h && (!best || h.distance < best.distance)) best = { distance: h.distance, p: h.point, n: h.face ? h.face.normal.clone().transformDirection(m.matrixWorld) : null, it: c.it, chave: c.it.chave };
      }
    }
    return best;
  }
  raio(nx, ny) {
    const rc = this.rc ||= new Raycaster();
    rc.setFromCamera(new Vector2(nx, ny), this.rd.cam);
    return rc.ray;
  }
  brilha(chave) {
    for (const it of this.cena.itens.values()) {
      const a = it.chave === chave || chave === "cortina" && /^(cort|varao)/.test(it.chave) ? 1 : 0;
      if ((it.sel || 0) === a) continue;
      it.sel = a;
      let t = 0;
      const s0 = it.malhas.find((m) => m.material.uniforms)?.material.uniforms.uSel.value || 0, al = a;
      this.cena.anims.add((dt) => {
        if (it.sel !== al) return false;
        t += dt;
        const k = Math.min(1, t / 0.25);
        for (const m of it.malhas) if (m.material.uniforms) m.material.uniforms.uSel.value = s0 + (al * 0.32 - s0) * k;
        if (this.rd.leve) (this.cena.toques ||= []).push(it);
        else this.rd.mudou = true;
        return k < 1;
      });
    }
  }
  // paredes translúcidas para ver por dentro
  raioX(v) {
    this.rx = v;
    this.cena.itens.get("quadro")?.peca.poe?.({ ...this.estado, quadro: this.estado.quadro || v ? 1 : 0 });
    let t = 0;
    const its = ["fun", "dir", "tras", "esq", "teto", "piso", "painel"].map((k) => this.cena.itens.get(k)).filter(Boolean);
    const a0 = this.rxV || 0;
    this.cena.anims.add((dt) => {
      if (this.rx !== v) return false;
      t += dt;
      const k = Math.min(1, t / 0.6);
      this.rxV = a0 + ((v ? 0.72 : 0) - a0) * suave(k);
      for (const it of its) for (const m of it.malhas) {
        translucida(m.material, this.rxV);
        m.ordem0 ??= m.renderOrder;
        const q = this.rxV > 0 ? 8 : m.ordem0;
        m.renderOrder = q;
        for (const x of m.pedacos || []) x.renderOrder = q;
      }
      this.rd.mudou = true;
      return k < 1;
    });
  }
  centro(chave) {
    const it = this.cena.itens.get(chave);
    if (!it) return null;
    const b = new Box3();
    it.g.updateMatrixWorld(true);
    for (const m of it.malhas) {
      m.geometry.boundingBox || m.geometry.computeBoundingBox();
      b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
    }
    return { c: b.getCenter(new Vector3()), t: b.getSize(new Vector3()), b };
  }
  // ---------- vento: ventiladores e janelas mexem na cortina
  _vento() {
    const F3 = [];
    for (const it of this.cena.itens.values()) {
      const A = it.peca.ar;
      if (A && A.vel > 0.03) {
        const r = it.g.rotation.y, p = it.g.position, k = Math.max(0.1, A.incl || 0);
        F3.push([p.x, p.y - 0.12, p.z, Math.sin(r) * Math.cos(k), Math.cos(r) * Math.cos(k), -Math.sin(k), A.vel * 1.5, A.larg * 0.42]);
        continue;
      }
      const V2 = it.peca.vento;
      if (V2 && V2.alt) {
        if (it.peca.vel > 0.02) {
          const c2 = it.nos.cabeca, r = it.g.rotation.y + (c2?.rotation.y || 0), k = (V2.incl || 0) + (c2?.rotation.x || 0);
          F3.push([it.g.position.x, it.g.position.y + V2.alt, it.g.position.z, Math.sin(r) * Math.cos(k), Math.cos(r) * Math.cos(k), -Math.sin(k), it.peca.vel * 3.6 * Math.min(1.15, V2.R / 0.2), V2.R * 0.9]);
        }
        continue;
      }
      const c = it.estado && this.lib.CAT[it.estado.o];
      if (c && /ventilador/.test(c.cat + c.nome.toLowerCase()) && it.estado.on !== false) {
        const r = it.g.rotation.y;
        F3.push([it.g.position.x, (c.dim?.[1] || 0.6) * 0.7, it.g.position.z, Math.sin(r), Math.cos(r), 0, 1.7, 0.22]);
      }
    }
    const ab = this.ab.vento;
    this._sopra(F3);
    if (!F3.length && ab < 0.02) return null;
    return (x, y, z, t) => {
      let vx = 0, vy = 0, vz2 = -ab * 1.1 * (0.5 + 0.5 * Math.sin(t * 0.7 + x * 1.3)) * (0.7 + 0.3 * Math.sin(t * 2.3 + y * 2));
      for (const f of F3) {
        const dx = x - f[0], dy = y - f[1], dz = z - f[2], a = dx * f[3] + dz * f[4] + dy * f[5];
        if (a <= 0) continue;
        const r2 = dx * dx + dy * dy + dz * dz - a * a, s = f[7] + a * 0.2;
        const v = f[6] / (1 + a * 0.45) * Math.exp(-r2 / (s * s)) * (0.62 + 0.2 * Math.sin(t * 2.3 + x * 3.1 - y * 2.2) + 0.13 * Math.sin(t * 5.7 + x * 7.3 + y * 4.1) + 0.1 * Math.sin(t * 1.1 - x * 1.7));
        vx += f[3] * v;
        vy += f[5] * v;
        vz2 += f[4] * v;
      }
      return [vx, vy, vz2];
    };
  }
  // o mesmo vento vai para a placa de vídeo: pelos do tapete, roupas penduradas e plantas dobram para o lado certo
  // panela em cima de boca acesa: esquenta, ferve e solta vapor
  _cozinha() {
    const F3 = [];
    let pan = 0;
    for (const it of this.cena.itens.values()) {
      if ("quente" in it.peca) pan = 1;
    }
    if (!pan) return;
    for (const it of this.cena.itens.values()) {
      const p = it.peca;
      if (!p.fogos?.length || !p.on) continue;
      const n = p.fogos.length;
      p.fogos.forEach((b, i) => {
        if ("bits" in p && n > 1 && !(p.bits >> i & 1)) return;
        const v = it.g.localToWorld(new Vector3(b[0], b[2], b[1]));
        F3.push(v);
      });
    }
    for (const it of this.cena.itens.values()) if ("quente" in it.peca) {
      const q = it.g.position;
      it.peca.quente = F3.some((v) => Math.hypot(v.x - q.x, v.z - q.z) < 0.085 && Math.abs(v.y - q.y) < 0.05);
    }
  }
  _sopra(F3) {
    const L = [...F3].sort((a, b) => b[6] - a[6]).slice(0, 3);
    for (let i = 0; i < 3; i++) {
      const f = L[i];
      this.rd.U.uVp.value[i].set(...f ? [f[0], f[1], f[2], f[6]] : [0, 0, 0, 0]);
      if (f) this.rd.U.uVd.value[i].set(f[3], f[5], f[4], f[7]);
    }
    for (const it of this.cena.itens.values()) {
      it.temSopro ??= it.malhas.some((m) => m.material.defines?.SOPRO || m.material.defines?.VENTO);
      if (!it.temSopro) continue;
      let v = 0;
      if (L.length) {
        const b = it.cxS && it.cxS.p.equals(it.g.position) ? it.cxS.b : (it.cxS = { p: it.g.position.clone(), b: this.centro(it.chave).b }).b, q = new Vector3();
        for (const f of L) {
          const n = new Vector3(f[3], f[5], f[4]), o = new Vector3(f[0], f[1], f[2]);
          for (let k = 0; k <= 10; k++) {
            const t = k * 0.35, P = o.clone().addScaledVector(n, t);
            if (P.y < 0) {
              v = Math.max(v, f[6] / (1 + t * 0.45) * (b.min.y < 0.1 && b.distanceToPoint(P.setY(b.min.y)) < 0.6 ? 1 : 0));
              break;
            }
            const d = b.distanceToPoint(P);
            v = Math.max(v, f[6] / (1 + t * 0.45) * Math.exp(-d * d / (f[7] + t * 0.2) ** 2));
          }
        }
      }
      it.forcaV = v;
      if (!it.aoVivo0) {
        it.aoVivo0 = it.aoVivo || (() => false);
        it.aoVivo = (dt, q) => {
          const r = it.aoVivo0(dt, q);
          it.brisa = false;
          if (r !== false && r !== void 0 && r !== "mini") return r;
          if (it.forcaV > 0.06) {
            it.estV = 1;
            it.brisa = r !== "mini";
            return "mini";
          }
          if (it.estV) {
            it.estV = 0;
            this.rd.mudou = true;
          }
          return r;
        };
      }
    }
  }
  // cada luminária solta segue o seu grupo (temperatura e força gerais) vezes o ajuste dela
  _canais() {
    const P = this.rd.pesoG ||= {};
    for (let i = 8; i < 13; i++) this.grupos[i] = [0, 0, 0];
    for (const it of this.cena.itens.values()) {
      if (!it.canal) continue;
      P[it.canal] = it.g0 === 1;
      if (it.apagada) continue;
      const q = this.cena.ganho(it);
      this.grupos[it.canal] = this.grupos[it.g0].map((x, i) => x * q[i]);
    }
  }
  // a câmera entrou num móvel: em vez de tela escura, ele fica transparente até ela sair
  altos() {
    const I = this.cena.itens, k = [...I.keys()].join();
    if (this.kAl === k) return this.lAl;
    this.kAl = k;
    const L = this.lAl = [];
    for (const it of I.values()) {
      if (!it.malhas || it.peca?.dim || /^(vaos|viz_|v_|p.f$|fp\d|box|chuv|janela|cort|painel|teto|piso|luz|sanca)/.test(it.chave)) continue;
      const B = { x0: 9, x1: -9, y0: 9, y1: -9, z0: 9, z1: -9 };
      for (const m of it.malhas) {
        m.geometry.boundingBox || m.geometry.computeBoundingBox();
        m.updateWorldMatrix(true, false);
        const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);
        if (b.max.y < 1.35 || b.min.y > 1.95) continue;
        for (const [a, q] of [["x", "x"], ["y", "y"], ["z", "z"]]) {
          B[a + 0] = Math.min(B[a + 0], b.min[q]);
          B[a + 1] = Math.max(B[a + 1], b.max[q]);
        }
      }
      if (Math.min(B.x1 - B.x0, B.z1 - B.z0) > 0.3 && Math.min(B.x1 - B.x0, B.z1 - B.z0) < 0.8) L.push(B);
    }
    return L;
  }
  _dentro(dt) {
    const p = this.rd.cam.position;
    if (!this.pD || this.pD.distanceToSquared(p) > 1e-6) {
      (this.pD ||= p.clone()).copy(p);
      for (const it of this.cena.itens.values()) {
        if (it.peca?.dim || it.peca?.tela || !it.malhas) continue;
        for (const m of it.malhas) if (m.userData.cx === void 0) {
          m.geometry.boundingBox || m.geometry.computeBoundingBox();
          m.updateWorldMatrix(true, false);
          const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld), q = b.max.clone().sub(b.min);
          m.userData.cx = Math.max(q.x, q.y, q.z) > 1.1 || Math.min(q.x, q.y, q.z) < 0.05 ? null : b;
        }
        const den = it.malhas.some((m) => m.userData.cx && m.userData.cx.distanceToPoint(p) < 0.07);
        for (const m of it.malhas) {
          const b = m.userData.cx;
          if (!b) continue;
          const d = den && b.distanceToPoint(p) < 0.38;
          if (d && m.visible) {
            m.visible = false;
            m.userData.sumiu = true;
            this.rd.mudou = true;
          } else if (!d && m.userData.sumiu) {
            m.visible = true;
            m.userData.sumiu = false;
            this.rd.mudou = true;
          }
        }
      }
    }
    for (const it of this.cena.itens.values()) {
      const D2 = it.peca?.dim;
      if (!D2 || !it.estado || it.peca.tela) continue;
      const g = it.g, dx = p.x - g.position.x, dz = p.z - g.position.z, R2 = Math.max(D2[0], D2[2]) * 0.72 + 0.12;
      let den = false;
      if (dx * dx + dz * dz < R2 * R2 * (it.transp ? 1.1 : 1)) {
        const c = Math.cos(g.rotation.y), s = Math.sin(g.rotation.y), x = dx * c - dz * s, z = dx * s + dz * c, ap = this.lib.CAT[it.estado.o]?.apoio, y = p.y - g.position.y, f = it.transp ? 0.07 : 0.035, y0 = ap === "parede" ? -D2[1] / 2 : ap === "teto" ? -D2[1] : 0, z0 = ap === "parede" ? 0 : -D2[2] / 2;
        den = Math.abs(x) < D2[0] / 2 + f && z > z0 - f && z < z0 + D2[2] + f && y > y0 - f && y < y0 + D2[1] + f;
      }
      const al = den ? 0.86 : 0, v = it.transp || 0;
      if (v === al) continue;
      const n = Math.abs(al - v) < 0.02 ? al : v + (al - v) * Math.min(1, dt * 9);
      it.transp = n;
      for (const m of it.malhas) translucida(m.material, n);
      this.rd.mudou = true;
      this.rd.acorda?.();
    }
  }
  // LED com efeito: a sala inteira clareia e escurece junto, em tempo real. A tela, nessa hora, ilumina com a média dela
  _efeito(dt, g, v) {
    const rd = this.rd, G_ = this.estado?.luz.g, i = G_ ? G_.findIndex((q, i2) => q.fx && q.on && i2 > 0 && i2 < 6) : -1, t = this.tFx = i < 0 || this.iFx !== i + G_[i].fx ? 0 : this.tFx + dt;
    this.iFx = i < 0 ? null : i + G_[i].fx;
    if (i < 0 || !rd.luz.temB[i]) {
      if (rd.luz.vive(6)) rd.viva = 6;
      rd.corViva = null;
      rd.picoViva = 0;
      return;
    }
    if (rd.luz.vive(i)) rd.viva = i;
    const c = g[i].slice(), l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], fx = G_[i].fx, o = (x) => 0.5 + 0.5 * Math.cos(x * Math.PI * 2);
    let k = [1, 1, 1], n = 1;
    if (fx === "pulsa") n = 0.1 + 0.9 * Math.pow(o(t / 1.15), 1.6);
    else if (fx === "respira") n = 0.14 + 0.86 * o(t / 5.2);
    else if (fx === "musica") {
      const a = pulso.v;
      this.fxM = (this.fxM || 0) + (a - (this.fxM || 0)) * Math.min(1, dt * (a > (this.fxM || 0) ? 26 : 7));
      n = 0.18 + 0.82 * this.fxM;
    } else if (fx === "cores") {
      const h = t / 14;
      k = [0, 1 / 3, 2 / 3].map((d) => Math.pow(o(h + d), 1.5) * 2.1 + 0.02);
    }
    rd.corViva = fx === "cores" ? k.map((x) => x * l) : c.map((x) => x * n);
    rd.picoViva = fx === "cores" ? l * 2.12 : Math.max(...c);
    g[i] = fx === "cores" ? [l * 0.35, l * 0.35, l * 0.35] : c.map((x) => x * 0.45);
    rd.U.uTvA.value = 0;
    if (this.ativo) rd.pos.pJunta.u.uA.value = 0;
    g[6] = v.map((x) => x * 0.9);
    this.rd.acorda();
  }
  // lâmpadas, TV, vento, água e tudo que anda sozinho neste cômodo
  _vida(dt, at) {
    this._canais();
    const g = this.rd.grupos;
    const k = this.rd.leve ? 1 : 1 - Math.exp(-dt / 0.16);
    for (let i = 0; i < 14; i++) for (let c = 0; c < 3; c++) {
      const v = this.luzV[i], a = this.grupos[i][c];
      const s = Math.sqrt(v[c]), d = Math.sqrt(a) - s;
      v[c] = Math.abs(d) < 15e-4 ? a : (s + d * k) ** 2;
    }
    for (let i = 0; i < 14; i++) g[i] = this.luzV[i];
    {
      const m = this._telas(dt), v = this.luzV[6];
      g[6] = [v[0] * m[0] * 2.6, v[1] * m[1] * 2.6, v[2] * m[2] * 2.6];
      this._efeito(dt, g, v);
    }
    if (at) {
      const ev = this.rd.pos.pFim.u.ev;
      if (Math.abs(ev.value - (this.exp || 0)) > 2e-3) {
        ev.value += ((this.exp || 0) - ev.value) * k;
        this.rd.acorda();
      }
      this._dentro(dt);
    }
    this.tv = (this.tv || 0) - dt;
    if (this.tv <= 0) {
      this.tv = 0.12;
      this._cozinha();
      {
        const ag = performance.now();
        (this.umi ||= new Umidade(this)).passo(Math.min(1.5, (ag - (this.umiT || ag)) / 1e3));
        this.umiT = ag;
      }
      const V2 = this._vento();
      for (const [q, it] of this.cena.itens) if (q.startsWith("cort")) it.peca.vento = V2;
    }
    return this.cena.quadro(dt);
  }
  telasDe() {
    return [...this.cena.itens.values()].filter((i) => i.peca.tela).concat([...this.cena.saindo].filter((i) => i.peca.tela));
  }
  // o cômodo visto de outro: a vida dele continua. Fora da vista, só termina o que estava andando
  fundo(dt, vis) {
    const rd = this.rd, c = this.cena;
    if (this.foi || !this.ab) return null;
    const anda = c.anims.size || c.mov.size || c.precisa || rd.versao !== this.vF || rd.fraco || rd.luz.ocupado;
    if (!vis && !anda) {
      this.fT = (this.fT || 0) + dt;
      return null;
    }
    const vivo = this._vida(Math.min(0.25, dt + (this.fT || 0)), false), lz = rd.base._ilumina(rd, dt);
    this.fT = 0;
    if (lz || rd.versao !== this.vF || rd.fraco) {
      rd.cuboSujo = 6;
      if (lz && rd.viu) rd.base.mudou = true;
    }
    {
      const ch = rd.luz.chegada;
      if (ch && ch !== this.chF) {
        this.chF = ch;
        if (rd.viu && (ch.i === 0 || ch.i === 2 || ch.fim)) rd.base.mudou = true;
      }
    }
    this.vF = rd.versao;
    rd.mudou = false;
    rd.fraco = false;
    rd.cena.updateMatrixWorld();
    return vis ? { vivo: vivo && !c.vivos.every((i) => i.peca?.tela), vivos: c.vivos, mini: c.mini, telaNova: c.telaNova, telas: this.telasDe() } : null;
  }
  // uma porta comum aos dois cômodos mexeu do outro lado: aqui ela só acompanha
  portaJunto(e) {
    this.estado = comEnergia(e, this.lib.CAT);
    this._abre(this.estado);
  }
  // extra: o que os cômodos vizinhos à vista estão fazendo agora
  quadro(dt, extra = []) {
    const vivo = this._vida(dt, true), L = this.rd.leve, esp = L?.espera, X = extra.filter(Boolean), j = (k, a) => X.length ? a.concat(...X.map((x) => x[k])) : a;
    return this.rd.base.quadro(dt, { animando: vivo || X.some((x) => x.vivo), vivos: esp ? [] : j("vivos", this.cena.vivos), mini: esp ? [] : j("mini", this.cena.mini), telaNova: this.cena.telaNova || X.some((x) => x.telaNova), itens: this.telasV = j("telas", this.montando && L?.segura ? [] : this.telasDe()), sempre: this.foto > 0 });
  }
};
var suave_ = suave;
var lib_ = (l, i) => l.CAT[i.o];

// v2/js/app/mundo.js
var V = (x, y, z) => new Vector3(x, y, z);
var NOR = { fun: [0, 1], tras: [0, -1], esq: [1, 0], dir: [-1, 0] };
function lugarNaCasa(amb) {
  const c = conv(amb.id, amb.giro);
  if (!c) return null;
  const o = c.ida([0, 0]), a = c.ida([1, 0]), b = c.ida([0, 1]);
  return new Matrix4().set(a[0] - o[0], 0, b[0] - o[0], o[0], 0, 1, 0, 0, a[1] - o[1], 0, b[1] - o[1], o[1], 0, 0, 0, 1);
}
function vao(amb, f) {
  const { W, D: D2 } = amb.proj, r = f.rec || 0, u = (f.a + f.b) / 2, n = NOR[f.parede], lat = n[0] === 0, p = f.parede === "fun" ? [u, r] : f.parede === "tras" ? [u, D2 - r] : f.parede === "esq" ? [r, u] : [W - r, u];
  const y0 = f.y0 || 0, y1 = f.y1, c = V(p[0], (y0 + y1) / 2, p[1]), N = V(n[0], 0, n[1]), U3 = lat ? V(1, 0, 0) : V(0, 0, 1), lu = (f.b - f.a) / 2 + 4e-3, lv = (y1 - y0) / 2 + 4e-3;
  return { f, c, n: N, d: N.dot(c), u: U3, lu, lv, k: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => c.clone().addScaledVector(U3, a * lu).add(V(0, b * lv, 0))) };
}
function portaDo(R2, q, usadas) {
  const { amb, palco } = R2, K = Object.keys(amb.portas || {}).filter((k) => !usadas.has(k));
  if (K.includes(q.f.id)) return q.f.id;
  let m = null, d = 0.75;
  for (const k of K) for (const t of amb.portas[k].toca || []) {
    const it = palco.cena.itens.get(t);
    if (!it) continue;
    const b = new Box3();
    it.g.updateMatrixWorld(true);
    for (const h of it.malhas) {
      h.geometry.boundingBox || h.geometry.computeBoundingBox();
      b.union(h.geometry.boundingBox.clone().applyMatrix4(h.matrixWorld));
    }
    if (b.isEmpty()) continue;
    const e = b.getCenter(V(0, 0, 0)).distanceTo(q.c);
    if (e < d) {
      d = e;
      m = k;
    }
  }
  return m;
}
var deVidro = (it) => it.deV ??= it.malhas.some((m) => m.material.transparent && !m.gancho || m.material.defines?.VIDRO);
function ligaVaos(A, B) {
  for (const R2 of [A, B]) if (!R2.vaos) {
    const us = /* @__PURE__ */ new Set();
    R2.vaos = (R2.amb.proj.furos || []).map((f) => vao(R2.amb, f));
    for (const q of R2.vaos) {
      q.k0 = portaDo(R2, q, us);
      if (q.k0) us.add(q.k0);
    }
  }
  const T2 = entre(B.rd, A.rd, new Matrix4()), r3 = new Matrix3().setFromMatrix4(T2), L = [];
  for (const a of A.vaos) for (const b of B.vaos) {
    const jan = (q) => q.f.tipo === "janela";
    if (jan(a) !== jan(b)) continue;
    const n = b.n.clone().applyMatrix3(r3);
    if (n.dot(a.n) > -0.98) continue;
    const c = b.c.clone().applyMatrix4(T2), v = a.c.clone().sub(c), s = v.dot(a.n);
    if (s < -0.05 || s > 0.4 || Math.abs(v.dot(a.u)) > 0.3 || Math.abs(v.y) > 0.35) continue;
    L.push([a, b, s]);
  }
  const poe = (X, Y, a, b, s) => {
    const e = Math.min(X.amb.S.e || 0.13, Math.max(s, 0.02)), T3 = entre(Y.rd, X.rd, new Matrix4()), r = new Matrix3().setFromMatrix4(T3).transpose(), m = a.n.clone().negate().applyMatrix3(r), w = -a.n.dot(V(0, 0, 0).setFromMatrixPosition(T3)) + a.d - e;
    const itens = (R2, k) => k ? (R2.amb.portas[k].toca || []).map((t) => R2.palco.cena.itens.get(t)).filter(Boolean) : [], kA = a.k0, kB = b.k0;
    X.rd.portas.push({
      ...a,
      para: Y.rd,
      R: Y,
      kA,
      kB,
      e: Math.max(e, s),
      junto: b.f.parede,
      corte: new Vector4(m.x, m.y, m.z, w + 6e-4),
      folhas: () => itens(X, kA).length ? itens(Y, kB) : [],
      /* porta de madeira fechada tapa o outro lado: nem precisa desenhar */
      tapada: () => {
        if (a.f.tipo === "janela" || !kA) return false;
        const v = X.palco.ab?.v;
        if (!v || (v[kA] ?? 1) > 4e-3 || kA === "P3" && (v.post || 0) > 4e-3) return false;
        const F3 = itens(X, kA);
        return F3.length > 0 && !F3.some(deVidro);
      }
    });
  };
  for (const [a, b, s] of L) {
    poe(A, B, a, b, s);
    poe(B, A, b, a, s);
  }
  return L.length;
}
var VELHOS = { coz: "cozinha", ban: "banheiro", qua: "quarto" };
var donoDe = (R2, k, quartos) => {
  const n = k.slice(4), o = R2.amb.comodoEm?.(k) || VELHOS[n] || (n === "fora" && /^(sala|cozinha)$/.test(R2.id) ? "corredor" : quartos.has(n) ? n : null);
  return o && quartos.get(o) || null;
};
var PESO = [1, 0.25, 0.4, 0.15, 0.1, 0.1];
var soma = (l) => {
  const s = [0.03, 0.03, 0.03];
  (l?.g || []).slice(0, 6).forEach((g, i) => {
    if (!g.on) return;
    const q = g.cor ? linear(g.cor) : null, y = q && Math.max(0.2126 * q[0] + 0.7152 * q[1] + 0.0722 * q[2], 0.04), c = q ? q.map((x) => x / y) : kelvin(g.k);
    for (let j = 0; j < 3; j++) s[j] += PESO[i] * g.int * c[j];
  });
  return s;
};
function luzDoVizinho(R2, quartos) {
  const P = R2.palco;
  if (!P.estado) return;
  let sig = "";
  for (const [k, it] of P.cena.itens) {
    if (!k.startsWith("viz_") || k === "viz_fora" || !it.luzes.length) continue;
    const Q = donoDe(R2, k, quartos);
    if (!Q) continue;
    const a = soma((Q.palco.estado || Q.mem.e).luz), b = soma(Q.mem.inicial.luz), f = a.map((x, i) => Math.pow(2, Math.round(Math.log2(Math.max(0.05, Math.min(3, x / b[i]))) * 6) / 6));
    if (f.some((x) => Math.abs(x - 1) > 0.01)) sig += k + f.map((x) => x.toFixed(2)).join();
    it.luzes.forEach((l) => {
      if (l.g !== 7) return;
      l.c0 ||= l.c;
      l.c = l.c0.map((x, i) => x * f[i]);
    });
  }
  P.vizS = sig;
  if ((P.vizLuz || "") !== sig) {
    P.vizLuz = sig;
    P.cena.pede("alta");
  }
}
function escondeFalsos(R2, quartos) {
  for (const [k, it] of R2.palco.cena.itens) {
    if (!k.startsWith("viz_")) continue;
    const Q = donoDe(R2, k, quartos), some = !!Q?.rd.pronta && R2.rd.portas.some((p) => p.para === Q.rd);
    if (it.g.visible === some) {
      it.g.visible = !some;
      R2.rd.mudou = true;
    }
  }
}
function tocaAlem(R2, ray) {
  let m = null;
  for (const p of R2.rd.portas) {
    if (!p.para.pronta || p.tapada()) continue;
    const h = ray.intersectPlane(new Plane(p.n, -p.d), V(0, 0, 0));
    if (!h) continue;
    const q = h.clone().sub(p.c);
    if (Math.abs(q.dot(p.u)) > p.lu || Math.abs(q.y) > p.lv || ray.direction.dot(p.n) >= 0) continue;
    const d = h.distanceTo(ray.origin);
    if (!m || d < m.d) m = { p, d };
  }
  return m;
}

// v2/js/app/cinema.js
var lim2 = (x, a, b) => Math.max(a, Math.min(b, x));
var APARELHO = { tv: { hp: 170, lf: 300, ldb: -3, hf: 7e3, hdb: -4, g: 0.42 }, soundbar: { hp: 75, lf: 120, ldb: 4, hf: 6e3, hdb: 1.5, g: 0.85 }, sub: { hp: 28, lf: 60, ldb: 9, hf: 180, hdb: -60, g: 0.9, lp: 130 }, decor: { hp: 55, lf: 95, ldb: 4, hf: 7e3, hdb: 1, g: 0.85 }, caixateto: { hp: 80, lf: 140, ldb: 2, hf: 7e3, hdb: 0, g: 0.65 }, assistente: { hp: 80, lf: 130, ldb: 3, hf: 7e3, hdb: -1, g: 0.55 }, caixaforte: { hp: 38, lf: 85, ldb: 8, hf: 7500, hdb: 2, g: 1.15 } };
var ehSom = (c, k) => /^(caixa_|philco_|lg_xboom|samsung_torre|soundbar|subwoofer|assistente|jbl|som_)/.test(k) || c?.caixa;
var caixas2 = (e, CAT) => e.itens.filter((i) => ehSom(CAT[i.o], i.o.split("@")[0]) && i.on !== false).map((i) => ({ id: i.id, nome: CAT[i.o].nome, classe: CAT[i.o].caixa || CAT[i.o].classe, i, c: CAT[i.o] }));
function eco({ W, D: D2, H }, itens, CAT, est) {
  const V2 = W * D2 * H, S = 2 * (W * D2 + W * H + D2 * H);
  let A = S * 0.035;
  const PI_ = /carpete/.test(est?.piso?.o || "") ? 0.3 : /madeira/.test(est?.piso?.o || "") ? 0.08 : 0.015;
  A += W * D2 * PI_;
  for (const i of itens) {
    const c = CAT[i.o];
    if (!c) continue;
    const [w, h, d] = c.dim, t = `${c.classe} ${i.o}`;
    const a = /sofa|cama|polt|puff|bean/.test(t) ? 0.55 * (w * d + 2 * h * (w + d) * 0.6) : /tapete|tap_/.test(t) ? 0.28 * w * d : /almo|planta/.test(t) ? 0.4 * w * h : /guarda|estante|livro/.test(t) ? 0.18 * w * h : /ripado|musgo/.test(t) ? 0.45 * w * h : 0.03 * (w * h + w * d);
    A += a;
  }
  if (est?.cortina?.o && !/sem|atual/.test(est.cortina.o)) A += W * H * 0.38 * (1 - (est.cortina.abre || 0) * 0.5);
  A += 0.45;
  return lim2(0.161 * V2 / A, 0.12, 2.6);
}
function resposta(ac2, t60, V2) {
  const n = Math.ceil(ac2.sampleRate * Math.min(2.8, t60 * 1.15 + 0.05)), b = ac2.createBuffer(2, n, ac2.sampleRate), pre = Math.round(ac2.sampleRate * lim2(Math.cbrt(V2) / 343 * 0.8, 3e-3, 0.03));
  for (let k = 0; k < 2; k++) {
    const x = b.getChannelData(k);
    let lp = 0;
    for (let i = pre; i < n; i++) {
      const t = (i - pre) / ac2.sampleRate, q = Math.exp(-6.9 * t / t60), br = Math.random() * 2 - 1;
      const a = lim2(0.85 - t / t60 * 0.75, 0.1, 0.85);
      lp += (br - lp) * a;
      x[i] = lp * q;
    }
  }
  let e = 0;
  for (let k = 0; k < 2; k++) for (const v of b.getChannelData(k)) e += v * v;
  const g = 1 / Math.sqrt(e / 2 || 1);
  for (let k = 0; k < 2; k++) {
    const x = b.getChannelData(k);
    for (let i = 0; i < n; i++) x[i] *= g;
  }
  return b;
}
var Cinema = class {
  constructor(fonte = tocador) {
    this.f = /* @__PURE__ */ new Map();
    this.vol = 1;
    this.fonte = fonte;
  }
  _liga() {
    if (this.ac) return true;
    const ac2 = contexto();
    if (!ac2 || !this.fonte.els.length) return false;
    this.ac = ac2;
    this.bus = ac2.createGain();
    for (const v of this.fonte.els) try {
      ac2.createMediaElementSource(v).connect(this.bus);
    } catch (e) {
      console.warn("som", e.message);
    }
    this.mono = ac2.createGain();
    this.mono.channelCount = 1;
    this.mono.channelCountMode = "explicit";
    this.bus.connect(this.mono);
    this.fim = ac2.createDynamicsCompressor();
    Object.assign(this.fim.threshold, { value: -10 });
    this.fim.ratio.value = 5;
    this.fim.attack.value = 4e-3;
    this.fim.release.value = 0.18;
    this.mestre = ac2.createGain();
    this.mestre.gain.value = 1e-4;
    this.mestre.connect(this.fim).connect(ac2.destination);
    this.conv = ac2.createConvolver();
    this.conv.normalize = false;
    this.molh = ac2.createGain();
    this.molh.connect(this.conv).connect(this.mestre);
    return true;
  }
  _fonte(tipo) {
    const ac2 = this.ac, p = APARELHO[tipo] || APARELHO.decor, F3 = (t, f, db) => {
      const n = ac2.createBiquadFilter();
      n.type = t;
      n.frequency.value = f;
      if (db != null) n.gain.value = db;
      return n;
    }, hp = F3("highpass", p.hp), ls = F3("lowshelf", p.lf, p.ldb), hs = p.lp ? F3("lowpass", p.lp) : F3("highshelf", p.hf, p.hdb), g = ac2.createGain();
    g.gain.value = 0;
    this.mono.connect(hp);
    hp.connect(ls).connect(hs).connect(g);
    const pan = () => {
      const n = ac2.createPanner();
      n.panningModel = "HRTF";
      n.distanceModel = "inverse";
      n.refDistance = 1.1;
      n.rolloffFactor = 0.9;
      n.connect(this.mestre);
      return n;
    }, dir = pan();
    g.connect(dir);
    g.connect(this.molh);
    const R2 = [...Array(6)].map(() => {
      const d = ac2.createDelay(0.12), a = ac2.createGain(), l = F3("lowpass", 4200), n = ac2.createPanner();
      n.panningModel = "equalpower";
      n.distanceModel = "inverse";
      n.refDistance = 1.1;
      n.rolloffFactor = 0.9;
      g.connect(d);
      d.connect(l).connect(a).connect(n).connect(this.mestre);
      a.gain.value = 0.38;
      return { d, n };
    });
    return { g, dir, R: R2, p, tipo, solta() {
      try {
        g.disconnect();
        dir.disconnect();
        for (const r of R2) r.n.disconnect();
        hp.disconnect();
      } catch {
      }
    } };
  }
  // L: [{id,tipo,p:[x,y,z]}] de onde sai agora. sala: medidas; t60 em segundos
  poe(L, { sala, t60, vol = 1, ligado: ligado2 }) {
    this.ligado = ligado2;
    if (!ligado2) {
      if (this.ac) this.mestre.gain.setTargetAtTime(1e-4, this.ac.currentTime, 0.08);
      return;
    }
    if (!this._liga()) return;
    const ac2 = this.ac, t = ac2.currentTime, k = [sala.W, sala.D, sala.H, t60.toFixed(1)].join();
    if (k !== this.k) {
      this.k = k;
      this.conv.buffer = resposta(ac2, t60, sala.W * sala.D * sala.H);
      this.molh.gain.setTargetAtTime(lim2(0.1 + t60 * 0.22, 0.12, 0.5), t, 0.2);
    }
    this.mestre.gain.setTargetAtTime(Math.pow(lim2(vol, 0, 1), 1.7) * 1.5, t, 0.05);
    const quer = new Map(L.map((l) => [l.id + l.tipo, l]));
    for (const [q, f] of this.f) if (!quer.has(q)) {
      f.g.gain.setTargetAtTime(0, t, 0.08);
      this.f.delete(q);
      setTimeout(() => f.solta(), 600);
    }
    const n = Math.sqrt(Math.max(1, L.filter((l) => l.tipo !== "sub").length));
    for (const [q, l] of quer) {
      let f = this.f.get(q);
      if (!f) {
        f = this._fonte(l.tipo);
        this.f.set(q, f);
      }
      f.pos = l.p;
      f.g.gain.setTargetAtTime(f.p.g / (l.tipo === "sub" ? 1 : n), t, 0.12);
      this._lugar(f, sala);
    }
  }
  _pos(n, p) {
    if (n.positionX) {
      const t = this.ac.currentTime;
      n.positionX.setTargetAtTime(p[0], t, 0.03);
      n.positionY.setTargetAtTime(p[1], t, 0.03);
      n.positionZ.setTargetAtTime(p[2], t, 0.03);
    } else n.setPosition(...p);
  }
  _lugar(f, s) {
    const [x, y, z] = f.pos;
    this._pos(f.dir, f.pos);
    [[-x, y, z], [2 * s.W - x, y, z], [x, y, -z], [x, y, 2 * s.D - z], [x, -y, z], [x, 2 * s.H - y, z]].forEach((p, i) => this._pos(f.R[i].n, p));
    f.im = [[-x, y, z], [2 * s.W - x, y, z], [x, y, -z], [x, y, 2 * s.D - z], [x, -y, z], [x, 2 * s.H - y, z]];
  }
  // a cada quadro: os ouvidos acompanham a câmera
  quadro(p, q) {
    if (!this.ac || !this.ligado || (this.n = (this.n || 0) + 1) % 3) return;
    const l = this.ac.listener, t = this.ac.currentTime, fx = -2 * (q.x * q.z + q.w * q.y), fy = -2 * (q.y * q.z - q.w * q.x), fz = -(1 - 2 * (q.x * q.x + q.y * q.y)), ux = 2 * (q.x * q.y - q.w * q.z), uy = 1 - 2 * (q.x * q.x + q.z * q.z), uz = 2 * (q.y * q.z + q.w * q.x);
    if (l.positionX) {
      const S = (a, v) => a.setTargetAtTime(v, t, 0.04);
      S(l.positionX, p.x);
      S(l.positionY, p.y);
      S(l.positionZ, p.z);
      S(l.forwardX, fx);
      S(l.forwardY, fy);
      S(l.forwardZ, fz);
      S(l.upX, ux);
      S(l.upY, uy);
      S(l.upZ, uz);
    } else {
      l.setPosition(p.x, p.y, p.z);
      l.setOrientation(fx, fy, fz, ux, uy, uz);
    }
    for (const f of this.f.values()) {
      const d0 = Math.hypot(f.pos[0] - p.x, f.pos[1] - p.y, f.pos[2] - p.z);
      f.im.forEach((m, i) => {
        const d = Math.hypot(m[0] - p.x, m[1] - p.y, m[2] - p.z);
        f.R[i].d.delayTime.setTargetAtTime(lim2((d - d0) / 343, 0, 0.11), t, 0.06);
      });
    }
  }
};

// v2/js/app/musica.js
var abre2 = () => new Promise((ok, ruim) => {
  const r = indexedDB.open("casa-musicas", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("m", { keyPath: "id", autoIncrement: true });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => ruim(r.error);
});
var faz = async (modo, f) => {
  const d = await abre2();
  return new Promise((ok, ruim) => {
    const t = d.transaction("m", modo), q = f(t.objectStore("m"));
    t.oncomplete = () => {
      d.close();
      ok(q?.result);
    };
    t.onerror = () => ruim(t.error);
  });
};
var EXT = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|weba)$/i;
var DACASA = [["bossa", "Bossa da sala"], ["lofi", "Fim de tarde"], ["piano", "Piano manso"], ["casa", "Noite na varanda"]].map(([k, nome]) => ({ id: "casa_" + k, nome, url: "som/" + k + ".m4a", fixa: 1 }));
var Musica = class {
  constructor() {
    this.lista = [...DACASA];
    this.i = 0;
    this.tocando = false;
    this.els = [];
    this.aoMudar = () => {
    };
    this.cine = new Cinema(this);
  }
  // guarda no aparelho; sem espaço ou em aba anônima, vale só até fechar
  async inicia() {
    if (this.lida) return this.lista;
    this.lida = true;
    try {
      const m = (await faz("readonly", (s) => s.getAll())).map((m2) => ({ id: m2.id, nome: m2.nome, arq: m2.arq }));
      if (m.length) {
        const at = this.lista[this.i]?.id;
        this.lista = [...m, ...DACASA];
        this.i = this.tocando ? Math.max(0, this.lista.findIndex((q) => q.id === at)) : 0;
      }
    } catch {
    }
    return this.lista;
  }
  get minhas() {
    return this.lista.filter((m) => !m.fixa).length;
  }
  async poe(arqs) {
    await this.inicia();
    let n = 0;
    for (const a of arqs) {
      if (!/^audio\//.test(a.type) && !EXT.test(a.name)) continue;
      const m = { nome: a.name.replace(/\.[^.]+$/, "").replace(/_/g, " "), arq: a };
      try {
        m.id = await faz("readwrite", (s) => s.add({ nome: m.nome, arq: a }));
      } catch {
        m.id = "t" + Math.random();
      }
      this.lista.splice(this.minhas, 0, m);
      n++;
      if (this.tocando && this.i >= this.minhas - 1) this.i++;
    }
    this.aoMudar();
    return n;
  }
  async tira(id) {
    const k = this.lista.findIndex((m) => m.id === id);
    if (k < 0 || this.lista[k].fixa) return;
    const era = k === this.i;
    this.lista.splice(k, 1);
    if (typeof id === "number") faz("readwrite", (s) => s.delete(id)).catch(() => {
    });
    if (k < this.i) this.i--;
    if (!this.lista.length) this.para();
    else if (era) {
      this.i %= this.lista.length;
      if (this.tocando) this.toca(this.i);
    }
    this.aoMudar();
  }
  _cria() {
    if (this.els.length) return;
    const a = document.createElement("audio");
    a.preload = "auto";
    a.addEventListener("ended", () => this.proxima(1));
    a.addEventListener("error", () => {
      if (this.tocando && ++this.ruins < this.lista.length) this.proxima(1);
      else {
        this.tocando = false;
        this.aoMudar("Este arquivo não abriu. Tente em MP3.");
      }
    });
    a.addEventListener("playing", () => {
      this.ruins = 0;
    });
    this.els = [a];
    this.ruins = 0;
  }
  toca(k = this.i) {
    const m = this.lista[k];
    if (!m) return;
    this._cria();
    const a = this.els[0];
    if (this.at !== m.id) {
      if (this.url) URL.revokeObjectURL(this.url);
      this.url = m.url ? null : URL.createObjectURL(m.arq);
      a.src = m.url || this.url;
      this.at = m.id;
    }
    this.i = k;
    this.tocando = true;
    try {
      localStorage.setItem("casa-toca", "1");
    } catch {
    }
    a.play().catch(() => {
    });
    this.aoMudar();
  }
  para() {
    this.tocando = false;
    try {
      localStorage.setItem("casa-toca", "0");
    } catch {
    }
    this.els[0]?.pause();
    pulso.v = 0;
    this.aoMudar();
  }
  alterna() {
    this.tocando ? this.para() : this.toca();
  }
  proxima(d) {
    if (this.lista.length) this.toca((this.i + d + this.lista.length) % this.lista.length);
  }
  // L: de quais caixas sai agora
  sai(L, o) {
    this.cine.poe(L, { ...o, ligado: this.tocando && L.length > 0 && o.ligado });
    if (this.tocando && !(L.length && o.ligado)) this.els[0]?.pause();
    else if (this.tocando && this.els[0]?.paused && !this.els[0].ended) this.els[0].play().catch(() => {
    });
  }
  // o cone da caixa balança com o grave de verdade da música
  quadro(p, q) {
    this.cine.quadro(p, q);
    if (!this.tocando || !this.cine.bus) {
      pulso.v = 0;
      return;
    }
    if (!this.an) {
      this.an = this.cine.ac.createAnalyser();
      this.an.fftSize = 512;
      this.cine.bus.connect(this.an);
      this.b = new Uint8Array(256);
    }
    this.an.getByteFrequencyData(this.b);
    pulso.v = Math.pow((this.b[1] + this.b[2]) / 510, 2);
    pulso.m = Math.pow((this.b[8] + this.b[14] + this.b[24]) / 765, 1.6);
  }
};
var musica = new Musica();

// v2/js/app/voz.js
var sem = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\b(alexa|por favor|ai|pra mim|para mim)\b/g, " ").replace(/\s+/g, " ").trim();
var vz = null;
var vozes = () => {
  const L = globalThis.speechSynthesis?.getVoices?.() || [];
  const P = L.filter((v) => /^pt[-_]?br/i.test(v.lang));
  return P.find((v) => /francisca|luciana|vitoria|vitória|google|natural|maria/i.test(v.name)) || P[0] || L.find((v) => /^pt/i.test(v.lang)) || null;
};
function fala(t, { ini = () => {
}, fim = () => {
}, vol = 1 } = {}) {
  const S = globalThis.speechSynthesis;
  if (!S) {
    ini();
    setTimeout(fim, 1500);
    return false;
  }
  S.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "pt-BR";
  vz ||= vozes();
  if (vz) u.voice = vz;
  u.rate = 1.03;
  u.pitch = 1.04;
  u.volume = vol;
  let f = false;
  const F3 = () => {
    if (!f) {
      f = true;
      fim();
    }
  };
  u.onstart = ini;
  u.onend = F3;
  u.onerror = F3;
  setTimeout(F3, 1500 + t.length * 110);
  S.speak(u);
  return !!vz;
}
if (globalThis.speechSynthesis) try {
  speechSynthesis.getVoices();
  speechSynthesis.addEventListener("voiceschanged", () => {
    vz = vozes();
  });
} catch {
}
function entende(txt, A) {
  const t = sem(txt), d = /\b(apag|deslig|par[ae]|paus|fech|tir)/.test(t), on = !d, H = /* @__PURE__ */ new Date();
  if (/que horas|a hora/.test(t)) return [null, `São ${H.getHours()} ${H.getHours() === 1 ? "hora" : "horas"}${H.getMinutes() ? ` e ${H.getMinutes()} ${H.getMinutes() === 1 ? "minuto" : "minutos"}` : ""}.`];
  if (/que dia|data de hoje/.test(t)) return [null, "Hoje é " + H.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" }) + "."];
  if (/bom dia/.test(t)) return [() => {
    A.cortina?.(true);
    A.luz(true);
  }, "Bom dia! Abri a cortina e acendi a luz."];
  if (/boa noite/.test(t)) return [() => {
    A.cortina?.(false);
    A.luz(false);
    A.liga("tv", false);
    A.musica(false);
  }, "Boa noite. Apaguei tudo e fechei a cortina."];
  if (/cinema|filme/.test(t) && !d) return [() => {
    A.cortina?.(false);
    A.brilho(0.12);
    A.liga("tv", true);
  }, "Modo cinema. Bom filme!"];
  if (/proxima|pula/.test(t)) return [() => A.pula(1), A.temMusica() ? "Próxima música." : "Você ainda não pôs nenhuma música. Toque em Pôr músicas."];
  if (/volume|(aument|diminu|abaix|mais alt|mais baix).*(som|music)/.test(t)) {
    const p = t.match(/(\d{1,3})/), v = p ? +p[1] / 100 : null, mais = /aument|mais alt|sob/.test(t);
    return [() => A.volume(v, mais), v != null ? `Volume em ${Math.round(v * 100)} por cento.` : mais ? "Aumentei o volume." : "Baixei o volume."];
  }
  if (/music|toc[ae]r?\b|som\b/.test(t)) {
    if (on && !A.temMusica()) return [null, "Você ainda não pôs nenhuma música. Toque em Pôr músicas."];
    return [() => A.musica(on), on ? "Tocando a sua música." : "Pausei a música."];
  }
  const pc = t.match(/(\d{1,3}) ?(por cento|%)?/);
  if (/luz|brilho|ilumina/.test(t) && pc) {
    const v = Math.max(5, Math.min(100, +pc[1]));
    return [() => A.brilho(v / 100), `Luz em ${v} por cento.`];
  }
  if (/(diminu|abaix|menos).*(luz|brilho)|meia luz/.test(t)) return [() => A.brilho(0.35), "Diminuí a luz."];
  if (/luz|luzes|lampada|acend|apag/.test(t)) return [() => A.luz(on), on ? "Luz acesa." : "Luz apagada."];
  if (/televis|\btv\b/.test(t)) return A.tem("tv") ? [() => A.liga("tv", on), on ? "Ligando a TV." : "Desligando a TV."] : [null, "Não encontrei uma TV neste cômodo."];
  if (/\bar\b|condicionado/.test(t)) return A.tem("ar") ? [() => A.liga("ar", on), on ? "Ar ligado." : "Ar desligado."] : [null, "Não encontrei ar-condicionado neste cômodo."];
  if (/ventilador/.test(t)) return A.tem("vent") ? [() => A.liga("vent", on), on ? "Ventilador ligado." : "Ventilador desligado."] : [null, "Não encontrei ventilador neste cômodo."];
  if (/cortina|persiana/.test(t)) {
    if (!A.cortina) return [null, "Este cômodo não tem cortina."];
    const ab = /abr|sob|levant/.test(t);
    return [() => A.cortina(ab), ab ? "Abrindo a cortina." : "Fechando a cortina."];
  }
  if (/\boi\b|ola/.test(t)) return [null, "Oi! Posso acender a luz, ligar a TV, abrir a cortina ou tocar as suas músicas."];
  return [null, "Não entendi. Tente: acenda a luz, ligue a TV ou toque música."];
}
var PEDIDOS = ["Acenda a luz", "Apague a luz", "Luz em 30%", "Ligue a TV", "Modo cinema", "Abra a cortina", "Toque música", "Próxima música", "Que horas são?", "Boa noite"];
function ouve(ok, erro) {
  const R2 = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;
  if (!R2) return null;
  const r = new R2();
  r.lang = "pt-BR";
  r.interimResults = false;
  r.onresult = (e) => ok(e.results[0][0].transcript);
  r.onerror = (e) => erro(e.error);
  try {
    r.start();
  } catch {
    erro("x");
  }
  return r;
}
var temOuvido = () => !!(globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition);

// v2/js/app/vapor.js
var F = { chuveiro: { p: [0, -0.5, 0.3], s: [0.16, 0.9, 0.16], v: [0.02, 0.16, 0.05], r: [0.07, 0.24], a: 0.12, n: 26, vida: 3.8 }, panela: { p: [0.045, 0.31, -0.05], s: [0.01, 0, 0.01], v: [0.01, 0.34, 0], r: [0.012, 0.07], a: 0.2, n: 12, vida: 1.5 }, cafeteira: { p: [0, 0.26, 0.05], s: [0.03, 0, 0.03], v: [0.01, 0.15, 0], r: [0.012, 0.05], a: 0.14, n: 8, vida: 1.9 }, chaleira: { p: [0, 0.24, 0.05], s: [0.01, 0, 0.01], v: [0.02, 0.26, 0.02], r: [0.01, 0.06], a: 0.18, n: 9, vida: 1.4 }, fritadeira: { p: [0, 0.24, -0.17], s: [0.05, 0, 0.01], v: [0, 0.2, -0.03], r: [0.015, 0.06], a: 0.09, n: 8, vida: 1.6 } };
var nuvem = () => {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d");
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4, r = i * 1.5, g = x.createRadialGradient(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 0, 64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 26);
    g.addColorStop(0, "rgba(255,255,255,.085)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
  }
  return c;
};
var Vapor = class {
  constructor(tela, palco) {
    this.palco = palco;
    this.tela = tela;
    const c = this.c = document.createElement("canvas");
    c.id = "vapor";
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    tela.after(c);
    this.x = c.getContext("2d");
    this.P = [];
    this.L = [];
    this.nv = nuvem();
    this.t = 0;
    this.q = 0;
    this.limpo = true;
    this.reduz = matchMedia("(prefers-reduced-motion:reduce)").matches;
  }
  // L: [{id,classe,item}] ligados agora
  lista(L) {
    this.L = L.filter((i) => F[i.classe] || i.classe === "ar" || i.classe === "panelafogo");
  }
  _f(f, it) {
    if (f.classe === "chuveiro") return { ...F.chuveiro, q: this.palco.umi?.quente ?? 1 };
    if (f.classe !== "panelafogo") return F[f.classe];
    const u = it.peca.fumo, q = it.peca.fervura?.() || 0;
    return { p: u.slice(0, 3), s: [0.045, 0, 0.045], v: [0.01, u[3] * 1.5, 0], r: [0.02, 0.1], a: 0.15, n: 14, vida: 1.9, q: q * q };
  }
  _ve(p) {
    const v = p.clone().project(this.palco.rd.cam);
    if (v.z > 1 || Math.abs(v.x) > 1.1 || Math.abs(v.y) > 1.1) return 0;
    const b = this.palco.bate(v.x, v.y), d = p.distanceTo(this.palco.rd.cam.position);
    return !b || b.distance > d - 0.12 || b.it.chave === this._id ? 1 : 0;
  }
  quadro(dt) {
    const { c, x, tela } = this;
    if (!this.L.length && !this.P.length) {
      if (!this.limpo) {
        x.clearRect(0, 0, c.width, c.height);
        this.limpo = true;
      }
      return;
    }
    if (this.reduz) return;
    this.limpo = false;
    const cam = this.palco.rd.cam, r = Math.min(2, devicePixelRatio || 1), w = Math.round(tela.clientWidth * r), h = Math.round(tela.clientHeight * r);
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    x.clearRect(0, 0, w, h);
    this.t += dt;
    dt = Math.min(dt, 0.06);
    if ((this.q -= dt) <= 0) {
      this.q = 0.5;
      for (const f of this.L) {
        const it = this.palco.cena.itens.get(f.id);
        if (!it) continue;
        this._id = f.id;
        const e = this._f(f, it);
        f.vis = this._ve(it.g.localToWorld(new Vector3(...e ? e.p : [0, -0.05, 0.3])));
      }
    }
    for (const f of this.L) {
      const it = this.palco.cena.itens.get(f.id);
      if (!it || !f.vis) continue;
      const e = this._f(f, it);
      if (e) {
        f.k = (f.k || 0) + dt * e.n / e.vida * (e.q ?? 1);
        while (f.k > 1) {
          f.k--;
          const q = () => Math.random() - 0.5, p = it.g.localToWorld(new Vector3(e.p[0] + q() * 2 * e.s[0], e.p[1] + q() * e.s[1], e.p[2] + q() * 2 * e.s[2])), v = new Vector3(...e.v).applyAxisAngle(new Vector3(0, 1, 0), it.g.rotation.y);
          v.x += q() * 0.05;
          v.z += q() * 0.05;
          this.P.push({ p, v, t: 0, vida: e.vida * (0.7 + Math.random() * 0.6), r: e.r, a: e.a, g: Math.random() * 6, id: f.id });
        }
      } else {
        f.k = (f.k || 0) + dt * 9;
        while (f.k > 1) {
          f.k--;
          const u = (Math.random() - 0.5) * 0.62, p = it.g.localToWorld(new Vector3(u, -0.1, 0.17)), v = new Vector3((Math.random() - 0.5) * 0.1, -0.34 - 0.2 * Math.random(), 0.95).applyAxisAngle(new Vector3(0, 1, 0), it.g.rotation.y);
          this.P.push({ p, v, t: 0, vida: 1.3 + Math.random() * 0.7, frio: 1, a: 0.17, g: Math.random() * 6, id: f.id });
        }
      }
    }
    const V2 = new Vector3(), esc = cam.projectionMatrix.elements[5] * h / 2;
    const nv = [];
    for (const p of this.P) {
      p.t += dt;
      if (p.t > p.vida) continue;
      nv.push(p);
      const k = p.t / p.vida;
      p.p.addScaledVector(p.v, dt);
      if (!p.frio) {
        p.v.x += Math.sin(this.t * 1.7 + p.g) * dt * 0.05;
        p.v.multiplyScalar(1 - dt * 0.35);
      }
      V2.copy(p.p).applyMatrix4(cam.matrixWorldInverse);
      if (V2.z > -0.06) continue;
      const d = -V2.z;
      V2.applyMatrix4(cam.projectionMatrix);
      const X = (V2.x * 0.5 + 0.5) * w, Y = (0.5 - V2.y * 0.5) * h, al = p.a * Math.sin(Math.PI * Math.min(1, k)) ** 0.8;
      if (p.frio) {
        const q = p.p.clone().addScaledVector(p.v, -0.13).project(cam), X0 = (q.x * 0.5 + 0.5) * w, Y0 = (0.5 - q.y * 0.5) * h, g = x.createLinearGradient(X0, Y0, X, Y);
        g.addColorStop(0, "rgba(190,225,255,0)");
        g.addColorStop(1, `rgba(205,232,255,${al})`);
        x.strokeStyle = g;
        x.lineWidth = Math.max(1, 4e-3 * esc / d);
        x.lineCap = "round";
        x.beginPath();
        x.moveTo(X0, Y0);
        x.lineTo(X, Y);
        x.stroke();
        continue;
      }
      const R2 = (p.r[0] + (p.r[1] - p.r[0]) * k) * esc / d;
      x.globalAlpha = al * 2.6 > 1 ? 1 : al * 2.6;
      x.save();
      x.translate(X, Y);
      x.rotate(p.g + k * 0.7);
      x.drawImage(this.nv, -R2, -R2, R2 * 2, R2 * 2);
      x.restore();
      x.globalAlpha = 1;
    }
    this.P = nv;
  }
};

// v2/js/app/camera.js
var { PI } = Math;
var lim3 = (x, a, b) => Math.max(a, Math.min(b, x));
var Camera2 = class {
  // sala: {W,D,H}; bate(nx,ny)->{p:Vector3,chave}|null ; ao: {toque(x,y),duplo(x,y),pega(x,y)->bool,arrasta(x,y),larga()}
  constructor(rd, el2, sala, bate, ao) {
    Object.assign(this, { rd, el: el2, sala, bate, ao });
    this.p = new Vector3(0.5, 1.5, sala.D - 0.4);
    this.pv = this.p.clone();
    this.yaw = 0;
    this.pit = 0;
    this.yv = 0;
    this.pt = 0;
    this.foco = null;
    this.fov = 60;
    this.fovA = 60;
    this.ptr = /* @__PURE__ */ new Map();
    this.tec = /* @__PURE__ */ new Set();
    this.livre = false;
    this.ampA = 0;
    this.amp = 0;
    this.passeio = null;
    this.dono = null;
    this._liga();
  }
  _dir(y = this.yaw, p = this.pit) {
    return new Vector3(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
  }
  olha(p, a, { ja = false, fov = null } = {}) {
    const L = this.rd?.leve;
    if (L && !ja && L.modo === "foto" && Math.hypot(p[0] - this.p.x, p[1] - this.p.y, p[2] - this.p.z) > 0.7) {
      ja = true;
      L.salto = true;
    }
    const d = new Vector3(...a).sub(new Vector3(...p)).normalize();
    let y = Math.atan2(d.x, -d.z);
    while (y - this.yaw > PI) y -= 2 * PI;
    while (y - this.yaw < -PI) y += 2 * PI;
    this.pv.set(...p);
    this.yv = y;
    this.pt = Math.asin(lim3(d.y, -0.999, 0.999));
    this.foco = new Vector3(...a);
    this.fovA = fov || this.fovA;
    this.livre = p[1] > this.sala.H || p[0] < 0 || p[0] > this.sala.W || p[2] > this.sala.D || p[2] < 0;
    if (ja) {
      this.p.copy(this.pv);
      this.yaw = y;
      this.pit = this.pt;
      this.fov = this.fovA;
    }
    this.passeio = null;
  }
  tamanho(w, h) {
    this.w = w;
    this.h = h;
  }
  // passou pela porta: a pessoa continua no mesmo ponto e olhando para o mesmo lado, só que contado a partir do cômodo novo
  mudaSala(M, sala, corpo) {
    const R2 = new Matrix3().setFromMatrix4(M), d = new Vector3(Math.sin(this.yv), 0, -Math.cos(this.yv)).applyMatrix3(R2);
    let g = Math.atan2(d.x, -d.z) - this.yv;
    g -= Math.round(g / (2 * PI)) * 2 * PI;
    if (Math.abs(g) > 1e-6) {
      this.yv += g;
      this.yaw += g;
    }
    for (const v of [this.p, this.pv, this.foco]) v?.applyMatrix4(M);
    this.vel?.applyMatrix3(R2);
    this.zp = null;
    this.sala = sala;
    this.corpo = corpo;
    const r = this.rumo;
    if (r) {
      const q = new Vector3(r.x, 0, r.z).applyMatrix4(M), v = (sala.vaos || []).map((v2) => {
        const lat = v2.parede === "fun" || v2.parede === "tras", fim = v2.parede === "tras" || v2.parede === "dir", l = fim ? (lat ? sala.D : sala.W) - (v2.rec || 0) : v2.rec || 0, u = (v2.a + v2.b) / 2, k = fim ? -0.32 : 0.32;
        return lat ? [u, l + k] : [l + k, u];
      }).sort((a, b) => Math.hypot(a[0] - this.pv.x, a[1] - this.pv.z) - Math.hypot(b[0] - this.pv.x, b[1] - this.pv.z))[0];
      this.vaiAte(q.x, q.z);
      if (this.rumo) {
        this.rumo.v = r.v;
        if (v) this.rumo.L.unshift(v);
      }
    }
    const c = this.rd.cam;
    c.position.copy(this.p);
    c.lookAt(this.p.clone().add(this._dir()));
    c.updateMatrixWorld();
  }
  // ângulo de visão pela proporção da tela: horizontal confortável, sem grande-angular exagerada
  _vfov() {
    const r = this.w / this.h, h = 64 * PI / 180;
    const v = 2 * Math.atan(Math.tan(h / 2) / r) * 180 / PI, n = lim3(v, 46, 84) * (this.fovA / 60);
    if (!this.amp) return n;
    const a = lim3(2 * Math.atan(Math.tan(50 * PI / 180) / r) * 180 / PI, 62, 112);
    return n + (Math.max(a, n) - n) * this.amp;
  }
  // lente ampla: v de 0 (normal) a 1 (0,5×)
  amplia(v) {
    const a = this.ampA;
    this.ampA = lim3(v, 0, 1);
    if (a > 0.5 !== this.ampA > 0.5) this.ao.amplo?.(this.ampA > 0.5);
  }
  // quis recuar e a parede não deixou: o que faltou vira abertura de lente; andando para a frente ela volta ao normal
  _recua(p0, quer) {
    const f = this._dir(this.yv, 0), q = quer.x * f.x + quer.z * f.z;
    if (Math.abs(q) < 1e-6) return;
    if (q > 0) {
      if (this.ampA && !this.fixo) this.amplia(this.ampA - q * 0.9);
      return;
    }
    const foi = (this.pv.x - p0.x) * f.x + (this.pv.z - p0.z) * f.z, falta = Math.min(0, q) - Math.min(0, foi);
    if (falta < -1e-5) this.amplia(this.ampA - falta * 1.3);
  }
  _pos(e) {
    const r = this.el.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  _nd(x, y) {
    return [x / this.w * 2 - 1, 1 - y / this.h * 2];
  }
  _prende() {
    if (this.livre) {
      const s2 = this.sala;
      this.pv.x = lim3(this.pv.x, -3, s2.W + 3);
      this.pv.y = lim3(this.pv.y, 0.1, 8);
      this.pv.z = lim3(this.pv.z, -3, s2.D + 3);
      return;
    }
    const m = 0.07, s = this.sala;
    this.passou = false;
    if (this.andando && this._vao()) {
      this.passou = true;
      return;
    }
    const A = s.anexo;
    if (A && this.pv.x < m) {
      const P = this.pv, d = P.x > -0.16;
      P.x = Math.max(A.x0, P.x);
      P.y = lim3(P.y, 0.06, A.h);
      P.z = d ? lim3(P.z, m, s.D - m) : lim3(P.z, A.z0, A.z1);
      if (!d) {
        for (const [a, b, c, e] of A.linhas || []) {
          const k = (P.x - a) * c + (P.z - b) * e - 0.14;
          if (k < 0) {
            P.x -= c * k;
            P.z -= e * k;
          }
        }
        for (const [a, b, c, e] of A.blocos || []) {
          const g = 0.09, L = [P.x - a + g, b + g - P.x, P.z - c + g, e + g - P.z], k = L.indexOf(Math.min(...L));
          if (L[k] <= 0) continue;
          if (A.x0 >= a - 0.01 && k === 0 || k === 2) continue;
          if (k === 1) P.x = b + g;
          else if (k === 3) P.z = e + g;
        }
      }
      return;
    }
    this.pv.x = lim3(this.pv.x, m, s.W - m);
    this.pv.y = lim3(this.pv.y, 0.06, s.H - m);
    this.pv.z = lim3(this.pv.z, m, s.D - m);
    for (const b of s.blocos || []) {
      if (b.canto || b.h && this.pv.y > b.h + m) continue;
      const p = this.pv, e = [p.x - b.x0 + m, b.x1 + m - p.x, p.z - b.z0 + m, b.z1 + m - p.z];
      if (b.x0 < 0.01) e[0] = 9;
      if (b.x1 > s.W - 0.01) e[1] = 9;
      if (b.z0 < 0.01) e[2] = 9;
      if (b.z1 > s.D - 0.01) e[3] = 9;
      const k = e.indexOf(Math.min(...e));
      if (Math.min(p.x - b.x0, b.x1 - p.x, p.z - b.z0, b.z1 - p.z) < -m) continue;
      if (k === 0) p.x = b.x0 - m;
      else if (k === 1) p.x = b.x1 + m;
      else if (k === 2) p.z = b.z0 - m;
      else p.z = b.z1 + m;
    }
  }
  // andando, a câmera passa pelos vãos: a porta fechada abre sozinha e, depois do meio da parede, vira o outro cômodo
  _vao() {
    const s = this.sala, P = this.pv, f = this.andando;
    for (const v of s.vaos || []) {
      const lat = v.parede === "fun" || v.parede === "tras", sg = v.parede === "tras" || v.parede === "dir" ? 1 : -1, L = lat ? s.D : s.W, q = lat ? "z" : "x", o = lat ? "x" : "z", lin = sg > 0 ? L - v.rec : v.rec, d = (P[q] - lin) * sg, vai3 = f[q] * sg;
      if (d < -0.8 || d > v.e + 0.3 || P[o] < v.a - 0.05 || P[o] > v.b + 0.05) continue;
      if (d < -0.07 && vai3 < 0.25) continue;
      const ab = !v.porta || this.ao.aberta(v.porta);
      if (vai3 > 0.25 && !ab) {
        this.ao.abre(v.porta);
        this.aguarda = 1.2;
      }
      if (d < -0.07) continue;
      if (!ab || !v.para) continue;
      P[o] = lim3(P[o], v.a + 0.16, v.b - 0.16);
      P.y = lim3(P.y, 0.06, 1.95);
      if (d > v.e * 0.55) {
        if (vai3 > 0) this.ao.cruza(v);
        P[q] = lin + sg * Math.min(d, v.e * 0.95);
      }
      return true;
    }
    return false;
  }
  // aproxima ou afasta em direção a um ponto da tela
  zoom(k, x, y) {
    this.passeio = null;
    const n = this._nd(x, y);
    const t = performance.now();
    if (!this.zp || t - this.zt > 350) {
      const b = this.bate(...n);
      this.zp = b ? b.p.clone() : this.pv.clone().add(this._dir(this.yv, this.pt).multiplyScalar(2));
    }
    this.zt = t;
    const v = this.zp.clone().sub(this.pv), d = v.length();
    if (d < 1e-4) return;
    if (k < 1 && this.ampA > 0) {
      this.fixo = false;
      this.amplia(this.ampA - (1 - k) * 1.6);
      return;
    }
    const nd = lim3(d * k, 0.055, d + 0.6), p0 = this.pv.clone(), quer = v.clone().multiplyScalar((d - nd) / d);
    this.pv.add(quer);
    this._prende();
    if (k > 1) this._corpo(p0, true);
    if (k > 1 && !this.livre) {
      const falta = quer.length() - this.pv.distanceTo(p0);
      if (falta > 2e-3) this.amplia(this.ampA + falta * 1.3);
    }
    if (this.foco && this.travado) this.travado = this.pv.distanceTo(this.foco);
  }
  desliza(dx, dy) {
    this.passeio = null;
    const d = lim3(this.zp ? this.zp.distanceTo(this.pv) : 1.6, 0.15, 2.5), e = 2 * Math.tan(this._vfov() * PI / 360) * d / this.h;
    const f = this._dir(this.yv, this.pt), r = new Vector3().crossVectors(f, new Vector3(0, 1, 0)).normalize(), u = new Vector3().crossVectors(r, f), p0 = this.pv.clone();
    this.pv.addScaledVector(r, -dx * e).addScaledVector(u, dy * e);
    this._prende();
    this._corpo(p0, true);
  }
  // nada de entrar nos móveis: anda deslizando em volta deles
  _corpo(p0, mao = false, esc = 1) {
    if (this.livre || !this.corpo || this.passou) return;
    const k = this.corpo.move(p0, this.pv, mao, esc);
    if (k && !mao) this.ao.encosta?.(k);
  }
  gira(dx, dy) {
    this.passeio = null;
    {
      const t = performance.now(), q = Math.max(4, t - (this.gt || 0));
      this.gt = t;
      if (!this.travado && q < 90) {
        const e2 = this._vfov() * PI / 180 / this.h * 1e3 / q;
        this.gv = [(this.gv?.[0] || 0) * 0.55 - dx * e2 * 0.45, (this.gv?.[1] || 0) * 0.55 + dy * e2 * 0.45];
      } else this.gv = null;
    }
    const e = this._vfov() * PI / 180 / this.h;
    if (this.travado) {
      const q = 1.6 * PI / this.w;
      this.yv += dx * q;
      this.pt = lim3(this.pt - dy * q * 0.8, -1.45, 0.6);
      const v = this._dir(this.yv, this.pt).multiplyScalar(-this.travado);
      this.pv.copy(this.foco).add(v);
      this._prende();
      const o = this.foco.clone().sub(this.pv).normalize();
      this.pt = Math.asin(lim3(o.y, -0.99, 0.99));
      let y = Math.atan2(o.x, -o.z);
      while (y - this.yv > PI) y -= 2 * PI;
      while (y - this.yv < -PI) y += 2 * PI;
      this.yv = y;
      return;
    }
    this.yv -= dx * e;
    this.pt = lim3(this.pt + dy * e, -1.5, 1.5);
  }
  // chega perto de um ponto olhando para ele
  focaEm(p, dist = 1.1, normal = null) {
    this.fixo = false;
    this.amplia(0);
    const v = normal ? normal.clone().multiplyScalar(1) : this.pv.clone().sub(p);
    if (!normal) v.y = Math.max(v.y, 0.15);
    v.normalize().multiplyScalar(dist);
    const q = p.clone().add(v);
    const s = this.sala, m = 0.1;
    q.set(lim3(q.x, m, s.W - m), lim3(q.y, 0.12, s.H - m), lim3(q.z, m, s.D - m));
    this.olha(q.toArray(), p.toArray());
  }
  orbita(on, p) {
    this.travado = on ? this.pv.distanceTo(p) : 0;
    if (on) this.foco = p.clone();
  }
  volta360(on = true) {
    this.passeio = on ? { t: 0, y0: this.yv } : null;
  }
  _liga() {
    const el2 = this.el;
    el2.style.touchAction = "none";
    const P = this.ptr;
    el2.addEventListener("pointerdown", (e) => {
      el2.setPointerCapture?.(e.pointerId);
      const [x, y] = this._pos(e);
      P.set(e.pointerId, { x, y, x0: x, y0: y, t: performance.now(), ts: e.timeStamp, b: e.button });
      this.mexeu = P.size > 1 ? true : false;
      this.inercia = null;
      this.gv = null;
      if (P.size === 1 && e.button === 0) this.dono = this.ao.pega(x, y) ? "peca" : "cam";
      else if (this.dono === "peca") {
        this.ao.larga();
        this.dono = "cam";
      } else this.dono = "cam";
      this.dist = null;
    });
    el2.addEventListener("pointermove", (e) => {
      const q = P.get(e.pointerId);
      if (!q) return;
      const [x, y] = this._pos(e), dx = x - q.x, dy = y - q.y;
      q.x = x;
      q.y = y;
      if (Math.hypot(x - q.x0, y - q.y0) > 7) this.mexeu = true;
      if (!this.mexeu) return;
      if (this.dono === "peca") {
        this.ao.arrasta(x, y);
        return;
      }
      if (P.size === 1) {
        if (q.b === 2 || q.b === 1 || e.shiftKey) this.desliza(dx, dy);
        else this.gira(this.travado ? -dx : dx, dy);
      } else if (P.size === 2) {
        const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
        if (this.dist) {
          this.zoom(Math.pow(this.dist / Math.max(d, 1), 1.35), cx, cy);
          this.desliza(cx - this.cx, cy - this.cy);
        }
        this.dist = d;
        this.cx = cx;
        this.cy = cy;
      }
    });
    const fim = (e) => {
      const q = P.get(e.pointerId);
      if (!q) return;
      P.delete(e.pointerId);
      this.dist = null;
      if (!P.size && this.dono === "cam" && this.gv && !this.reduz && performance.now() - this.gt < 70) this.inercia = this.gv.map((v) => lim3(v, -5, 5));
      this.gv = null;
      if (this.dono === "peca") {
        this.ao.larga();
        if (P.size === 0) this.dono = null;
      }
      if (e.type === "pointercancel") return;
      if (!this.mexeu && e.timeStamp - q.ts < 1200 && q.b === 0 && P.size === 0) {
        const t = e.timeStamp;
        if (this.ult && t - this.ult.t < 330 && Math.hypot(q.x - this.ult.x, q.y - this.ult.y) < 28) {
          this.ult = null;
        } else {
          this.ult = { t, x: q.x, y: q.y };
          this.ao.toque(q.x, q.y);
        }
      }
    };
    el2.addEventListener("pointerup", fim);
    el2.addEventListener("pointercancel", fim);
    el2.addEventListener("contextmenu", (e) => e.preventDefault());
    el2.addEventListener("wheel", (e) => {
      e.preventDefault();
      const [x, y] = this._pos(e);
      const d = e.deltaY * (e.deltaMode === 1 ? 30 : 1);
      if (e.shiftKey) this.desliza(-d * 0.5, 0);
      else this.zoom(Math.exp(lim3(d, -240, 240) * 16e-4), x, y);
    }, { passive: false });
    el2.tabIndex = 0;
    el2.addEventListener("keydown", (e) => {
      const k = e.key.toLowerCase();
      this.corre = e.shiftKey;
      if (["w", "a", "s", "d", "q", "e", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k) && !e.ctrlKey && !e.metaKey) {
        this.tec.add(k);
        e.preventDefault();
      }
      if (k === "+" || k === "=") this.zoom(0.85, this.w / 2, this.h / 2);
      if (k === "-") this.zoom(1.18, this.w / 2, this.h / 2);
    });
    window.addEventListener("keyup", (e) => {
      this.corre = e.shiftKey;
      this.tec.delete(e.key.toLowerCase());
    });
    window.addEventListener("blur", () => this.tec.clear());
  }
  // anda até um ponto do chão em passo de gente, desviando do que não dá para atravessar
  vaiAte(x, z) {
    this.passeio = null;
    this.travado = 0;
    this.inercia = null;
    const s = this.sala, p = [this.pv.x, this.pv.z];
    let L, vao2 = null;
    if ((s.anexo && x < 0.07 ? false : x < 0 || z < 0 || x > s.W || z > s.D) || (s.blocos || []).some((b) => !b.canto && !(b.h < 1.4) && x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1)) {
      let m = null;
      for (const v of s.vaos || []) {
        const u = (v.a + v.b) / 2, lat = v.parede === "fun" || v.parede === "tras", fim = v.parede === "tras" || v.parede === "dir", l = fim ? (lat ? s.D : s.W) - (v.rec || 0) : v.rec || 0, sg = fim ? 1 : -1, q = (k) => lat ? [u, l + sg * k] : [l + sg * k, u], c = q(0), d = Math.hypot(c[0] - x, c[1] - z) + ((lat ? z : x) * sg > l * sg ? 0 : 9);
        if (!m || d < m.d) m = { d, v, a: q(-0.3), b: q(0.3) };
      }
      if (m && m.d < 9) {
        vao2 = m.v;
        if (vao2.porta && !this.ao.aberta(vao2.porta)) {
          this.ao.abre(vao2.porta);
          this.aguarda = 2.5;
        }
      }
      L = vao2 ? [...this.corpo?.caminho(p, m.a) || [m.a], m.b] : [[lim3(x, 0.1, s.W - 0.1), lim3(z, 0.1, s.D - 0.1)]];
    } else L = this.corpo?.caminho(p, [x, z]) || [[x, z]];
    this.rumo = { L, v: 0, preso: 0, x, z, n: 0 };
  }
  _rumo(dt) {
    const R2 = this.rumo;
    if (!R2) return;
    if (this.tec.size || this.joy) {
      this.rumo = null;
      return;
    }
    while (R2.L.length > 1 && Math.hypot(R2.L[0][0] - this.pv.x, R2.L[0][1] - this.pv.z) < 0.07) R2.L.shift();
    const dx = R2.L[0][0] - this.pv.x, dz = R2.L[0][1] - this.pv.z, l = Math.hypot(dx, dz);
    let tot = l;
    for (let i = 1; i < R2.L.length; i++) tot += Math.hypot(R2.L[i][0] - R2.L[i - 1][0], R2.L[i][1] - R2.L[i - 1][1]);
    this.aguarda = Math.max(0, (this.aguarda || 0) - dt);
    if (l < 0.03) {
      this.rumo = null;
      return;
    }
    if (R2.preso > 0.4) {
      if (this.aguarda > 0) R2.preso = 0.2;
      else if (R2.n < 3) {
        const n = R2.n + 1;
        this.vaiAte(R2.x, R2.z);
        this.rumo.n = n;
        return;
      } else {
        this.rumo = null;
        return;
      }
    }
    R2.v += (Math.min(1.9, tot * 2.4 + 0.15) - R2.v) * Math.min(1, dt * 6);
    this.pv.y += (1.5 - this.pv.y) * Math.min(1, dt * 2.5);
    const q = Math.min(l, R2.v * dt), p0 = this.pv.clone();
    this.pv.x += dx / l * q;
    this.pv.z += dz / l * q;
    this.andando = new Vector3(dx / l, 0, dz / l);
    this._prende();
    this._corpo(p0, false, this.corpo?.ultK || 1);
    this.andando = null;
    R2.preso = Math.hypot(this.pv.x - p0.x, this.pv.z - p0.z) < q * 0.25 ? R2.preso + dt : 0;
  }
  quadro(dt) {
    const T2 = this.tec, J = this.joy;
    dt = Math.min(dt, 0.05);
    this.corpo?.passo(dt);
    const V2 = this.vel ||= new Vector3(), tem = (k2) => T2.has(k2) ? 1 : 0;
    {
      const fr = tem("w") + tem("arrowup") - tem("s") - tem("arrowdown"), la = tem("d") - tem("a"), so = tem("e") - tem("q");
      let qf = fr + (J ? J[1] : 0), ql = la + (J ? J[0] : 0);
      const n = Math.max(1, Math.hypot(qf, ql)), v = (this.corre && !J ? 2.5 : 1.4) / n, f2 = this._dir(this.yv, 0), r = new Vector3(-f2.z, 0, f2.x), quer = f2.multiplyScalar(qf * v).addScaledVector(r, ql * v);
      quer.y = so * 0.9;
      const quero = qf || ql || so;
      if (quero || T2.size || J) {
        this.passeio = null;
        this.travado = 0;
        this.inercia = null;
      }
      V2.lerp(quer, this.reduz ? 1 : 1 - Math.exp(-dt * (quero ? 9 : 11)));
      if (!quero && V2.lengthSq() < 4e-4) V2.set(0, 0, 0);
      if (tem("arrowleft") || tem("arrowright")) {
        this.vy = (this.vy || 0) + ((tem("arrowright") - tem("arrowleft")) * 1.5 - (this.vy || 0)) * Math.min(1, dt * 9);
      } else this.vy = Math.abs(this.vy || 0) < 0.01 ? 0 : this.vy * Math.exp(-dt * 11);
      if (this.vy) this.yv += this.vy * dt;
      if (V2.lengthSq() > 0) {
        const p0 = this.pv.clone(), q = V2.clone().multiplyScalar(dt);
        this.pv.add(q);
        q.y = 0;
        this.andando = q.lengthSq() > 1e-10 ? q.clone().normalize() : null;
        this._prende();
        this._corpo(p0);
        this.andando = null;
        const ex = (this.pv.x - p0.x) / dt, ez = (this.pv.z - p0.z) / dt;
        if (Math.hypot(ex - V2.x, ez - V2.z) > 0.05) {
          V2.x += (ex - V2.x) * 0.5;
          V2.z += (ez - V2.z) * 0.5;
        }
        if (!this.livre && quero) this._recua(p0, q);
      }
    }
    if (this.inercia) {
      const g = this.inercia, k2 = Math.exp(-dt / 0.11);
      this.yv += g[0] * dt;
      this.pt = lim3(this.pt + g[1] * dt, -1.5, 1.5);
      g[0] *= k2;
      g[1] *= k2;
      if (Math.hypot(g[0], g[1]) < 0.02) this.inercia = null;
    }
    if (this.passeio) {
      this.passeio.t += dt;
      this.yv += dt * 0.22;
      this.pt += (-0.1 - this.pt) * Math.min(1, dt);
    }
    if (V2.lengthSq() > 0 || this.rumo || this.zooma) this.andou = true;
    if (this.andou && !T2.size && !J && !this.rumo && V2.lengthSq() === 0) {
      this.andou = false;
      const q = !this.reduz && this.pousa?.(this.pv);
      if (q) {
        this.pouso = { de: this.pv.clone(), q, t: 0, d: 0.35 + q.distanceTo(this.pv) * 1.1 };
      }
    }
    if (this.pouso) {
      const o = this.pouso;
      if (T2.size || J || this.rumo || this.passeio) this.pouso = null;
      else {
        o.t += dt;
        const k2 = Math.min(1, o.t / o.d), e = k2 * k2 * (3 - 2 * k2);
        this.pv.lerpVectors(o.de, o.q, e);
        if (k2 >= 1) {
          this.pv.copy(o.q);
          this.pouso = null;
        }
      }
    }
    this._rumo(dt);
    const solto = this.reduz || this.inercia || this.vy, mao = P2(this) && this.dono === "cam" && this.mexeu && !this.travado, anda = V2.lengthSq() > 0 || this.rumo, k = this.reduz ? 1 : 1 - Math.exp(-dt * (P2(this) ? 16 : 7.5)), kg = solto ? 1 : mao ? 1 - Math.exp(-dt * 45) : k, kp = this.reduz ? 1 : anda ? 1 - Math.exp(-dt * 22) : k;
    this.p.lerp(this.pv, kp);
    this.yaw += (this.yv - this.yaw) * kg;
    this.pit += (this.pt - this.pit) * kg;
    if (Math.abs(this.yv - this.yaw) < 4e-4) this.yaw = this.yv;
    if (Math.abs(this.pt - this.pit) < 4e-4) this.pit = this.pt;
    if (this.p.distanceToSquared(this.pv) < 4e-7) this.p.copy(this.pv);
    this.amp += (this.ampA - this.amp) * k;
    if (Math.abs(this.ampA - this.amp) < 2e-3) this.amp = this.ampA;
    const f = this._vfov();
    this.fov += (f - this.fov) * (this.fov === 60 ? 1 : k);
    const c = this.rd.cam;
    c.position.copy(this.p);
    c.lookAt(this.p.clone().add(this._dir()));
    if (Math.abs(c.fov - this.fov) > 0.01 || c.near !== 0.02) {
      c.fov = this.fov;
      c.near = 0.02;
      c.updateProjectionMatrix();
    }
  }
};
var P2 = (c) => c.ptr.size > 0;

// v2/js/app/corpo.js
var C = 0.05;
var F2 = 0.1;
var { floor, ceil, min, max, hypot, abs } = Math;
var faixa = (a, b) => {
  let m = 0;
  for (let i = max(0, floor(a / F2)); i <= min(30, floor(b / F2)); i++) m |= 1 << i;
  return m;
};
var ALTO = faixa(1.12, 1.88);
var MEIO = faixa(0.62, 1.08);
var R_ALTO = 0.115;
var R_MEIO = 0.07;
var R_ROSTO = 0.1;
var R_MAO = 0.06;
var FORA = /^(vaos|viz_|piso|fun$|dir$|tras$|esq$|teto|rodape|luz|sanca|rasgo|tom_|cabo|fio|tapete|chuva|interruptor|quadro)/;
var AGUA = /agua|chuva|resping|gota|vapor|fumaca|nevoa|chama|fogo/;
var foraAnexo = (A, x, z, m = 0.09) => x < A.x0 || z < A.z0 || z > A.z1 || (A.linhas || []).some(([a, b, c, d]) => (x - a) * c + (z - b) * d < m) || (A.blocos || []).some(([a, b, c, d]) => x > a - m && x < b + m && z > c - m && z < d + m);
var Corpo = class {
  constructor(cena) {
    this.cena = cena;
    this.it = /* @__PURE__ */ new Map();
    this.fila = [];
    this.t = 0;
    this.W = 0;
  }
  sala(s) {
    this.s = s;
    const A = s.anexo;
    this.ox = A ? A.x0 - 0.1 : 0;
    this.nx = ceil((s.W - this.ox) / C) + 2;
    this.nz = ceil(max(s.D, A?.z1 || 0) / C) + 2;
    this.M = new Uint32Array(this.nx * this.nz);
    this.dono = new Uint16Array(this.nx * this.nz);
    this.it.clear();
    this.fila.length = 0;
    this.job = null;
    this.pronto = false;
    this.t = 0;
    this.blq = null;
  }
  // assinatura barata: onde cada malha está e se a forma mudou (cortina correndo)
  _marca(it) {
    let h = "";
    for (const m of it.malhas) {
      if (!m.visible && !m.userData.sumiu) continue;
      const e = m.matrixWorld.elements, a = m.geometry.attributes.position;
      h += (e[12] * 100 | 0) + "," + (e[13] * 100 | 0) + "," + (e[14] * 100 | 0) + "," + (e[0] * 60 | 0) + "," + (e[8] * 60 | 0) + "," + (a?.version || 0) + ";";
    }
    return h;
  }
  // um pedacinho por quadro: nunca segura a tela
  passo(dt) {
    if (!this.s) return;
    this.t -= dt;
    if (this.t <= 0 && !this.job) {
      this.t = 0.2;
      const vi = /* @__PURE__ */ new Set();
      let mudou = false;
      for (const [k, it] of this.cena.itens) {
        if (!it.malhas?.length || FORA.test(k)) continue;
        vi.add(k);
        const h = this._marca(it), v = this.it.get(k);
        if (v && v.h === h) continue;
        if (v && v.quer === h) continue;
        const n = v || { L: [], h: null };
        n.quer = h;
        this.it.set(k, n);
        if (!this.fila.includes(k)) this.fila.push(k);
      }
      for (const k of this.it.keys()) if (!vi.has(k)) {
        this.it.delete(k);
        mudou = true;
      }
      if (mudou) this._junta();
    }
    const t0 = performance.now();
    while ((this.job || this.fila.length) && performance.now() - t0 < 2.5) {
      if (!this.job) {
        const k = this.fila.shift(), it = this.cena.itens.get(k), v = this.it.get(k);
        if (!it || !v) continue;
        this.job = { k, v, h: v.quer, ms: it.malhas.filter((m) => m.geometry?.attributes.position && !AGUA.test(m.parte?.mat || "")), i: 0, t: 0, R: /* @__PURE__ */ new Map() };
      }
      if (this._pinta(this.job, t0)) {
        const j = this.job;
        this.job = null;
        j.v.L = [...j.R];
        j.v.h = j.h;
        this.sujo = true;
      }
    }
    if (!this.job && !this.fila.length && this.sujo) {
      this.sujo = false;
      this._junta();
      this.pronto = true;
    }
  }
  _pinta(j, t0) {
    const { nx, nz, ox } = this, A = [0, 0, 0], B = [0, 0, 0], D2 = [0, 0, 0];
    const poe = (x, y, z) => {
      if (y < 0.05 || y > 2.6) return;
      const a = floor((x - ox) / C) + 1, b = floor(z / C) + 1;
      if (a < 0 || b < 0 || a >= nx || b >= nz) return;
      const i = b * nx + a;
      j.R.set(i, j.R.get(i) | 0 | 1 << floor(y / F2));
    };
    while (j.i < j.ms.length) {
      const m = j.ms[j.i], g = m.geometry, p = g.attributes.position, ix = g.index?.array, n = (ix ? ix.length : p.count) / 3 | 0, e = m.matrixWorld.elements, s = max(1, ceil(n / 2e4)), ar = p.array, st = p.isInterleavedBufferAttribute ? 0 : p.itemSize, cru = st === 3 && !p.normalized;
      const pega2 = (i, o) => {
        let x, y, z;
        if (cru) {
          x = ar[i * 3];
          y = ar[i * 3 + 1];
          z = ar[i * 3 + 2];
        } else {
          x = p.getX(i);
          y = p.getY(i);
          z = p.getZ(i);
        }
        o[0] = e[0] * x + e[4] * y + e[8] * z + e[12];
        o[1] = e[1] * x + e[5] * y + e[9] * z + e[13];
        o[2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      };
      let pts = 0;
      for (; j.t < n; j.t++) {
        if ((!(j.t & 127) || pts > 1500) && (pts = 0, performance.now() - t0 > 2.5) && j.t !== j.ult) {
          j.ult = j.t;
          return false;
        }
        const t = j.t * 3, a = ix ? ix[t] : t, b = ix ? ix[t + 1] : t + 1, c = ix ? ix[t + 2] : t + 2;
        if (j.t % s && cru) {
          const u = ar[a * 3] - ar[b * 3], v = ar[a * 3 + 1] - ar[b * 3 + 1], w = ar[a * 3 + 2] - ar[b * 3 + 2], q = ar[a * 3] - ar[c * 3], r = ar[a * 3 + 1] - ar[c * 3 + 1], k = ar[a * 3 + 2] - ar[c * 3 + 2];
          if (u * u + v * v + w * w < 16e-4 && q * q + r * r + k * k < 16e-4) continue;
        }
        pega2(a, A);
        pega2(b, B);
        pega2(c, D2);
        const L = max(hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]), hypot(A[0] - D2[0], A[1] - D2[1], A[2] - D2[2]), hypot(B[0] - D2[0], B[1] - D2[1], B[2] - D2[2]));
        if (L < 0.045) {
          poe(A[0], A[1], A[2]);
          continue;
        }
        const N = min(90, ceil(L / 0.04));
        pts += N * N >> 1;
        for (let u = 0; u <= N; u++) for (let v = 0; v <= N - u; v++) {
          const f = u / N, q = v / N, w = 1 - f - q;
          poe(A[0] * w + B[0] * f + D2[0] * q, A[1] * w + B[1] * f + D2[1] * q, A[2] * w + B[2] * f + D2[2] * q);
        }
      }
      j.i++;
      j.t = 0;
      j.ult = -1;
    }
    return true;
  }
  _junta() {
    this.M.fill(0);
    this.nomes = [...this.it.keys()];
    this.nomes.forEach((k, n) => {
      for (const [i, m] of this.it.get(k).L) {
        this.M[i] |= m;
        if (m & (ALTO | MEIO)) this.dono[i] = n;
      }
    });
    this.blq = null;
  }
  // distância que cada casa pede de quem está ali: 0 = pode passar
  _raio(m, y, mao) {
    if (!m) return 0;
    if (mao) return m & faixa(y - 0.05, y + 0.05) ? R_MAO : 0;
    if (m & ALTO) return R_ALTO;
    if (m & faixa(y - 0.1, y + 0.1)) return R_ROSTO;
    return m & MEIO ? R_MEIO : 0;
  }
  // a casa mais apertada em volta do ponto: {f: folga relativa 0..1, dx, dz: para onde sair}
  aperto(x, z, y, mao = false, esc = 1) {
    const { nx, nz, M, ox } = this, a = floor((x - ox) / C) + 1, b = floor(z / C) + 1, q = mao ? 2 : 4;
    let f = 1, ex = 0, ez = 0, em = 0, qual = -1;
    for (let j = max(0, b - q); j <= min(nz - 1, b + q); j++) for (let i = max(0, a - q); i <= min(nx - 1, a + q); i++) {
      const r = this._raio(M[j * nx + i], y, mao) * esc;
      if (!r) continue;
      const cx = (i - 0.5) * C + ox, cz = (j - 0.5) * C, ux = x - cx, uz = z - cz, vx = max(0, abs(ux) - C / 2) * Math.sign(ux), vz2 = max(0, abs(uz) - C / 2) * Math.sign(uz), d = hypot(vx, vz2);
      if (d / r < f) {
        f = d / r;
        em = r;
        ex = d > 1e-6 ? vx / d : 0;
        ez = d > 1e-6 ? vz2 / d : 0;
        qual = j * nx + i;
      }
    }
    return { f, r: em, dx: ex, dz: ez, i: qual };
  }
  // leva de p0 até p sem entrar em nada. Quem já começou apertado pode sair, nunca entrar mais
  move(p0, p, mao = false, esc = 1) {
    if (!this.pronto) return null;
    const f0 = min(1, this.aperto(p0.x, p0.z, p0.y, mao, esc).f) - 1e-4;
    let to = null;
    for (let k = 0; k < 5; k++) {
      const a = this.aperto(p.x, p.z, p.y, mao, esc);
      if (a.f >= f0) return to;
      to ??= this.nomes[this.dono[a.i]];
      if (!a.dx && !a.dz) break;
      const v = (f0 - a.f) * a.r + 4e-4;
      p.x += a.dx * v;
      p.z += a.dz * v;
    }
    if (this.aperto(p.x, p.z, p.y, mao, esc).f < f0) p.copy(p0);
    return to;
  }
  _mapa(k) {
    const { nx, nz, M, s, ox } = this, B = new Uint8Array(nx * nz), q = 4, A = s.anexo;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = (i - 0.5) * C + ox, z = (j - 0.5) * C;
      if (A && x < 0.07 ? x > -0.16 ? z < 0.07 || z > s.D - 0.07 : foraAnexo(A, x, z) : x < 0.07 || z < 0.07 || x > s.W - 0.07 || z > s.D - 0.07) B[j * nx + i] = 1;
      for (const b of s.blocos || []) if (!b.canto && !(b.h && b.h < 1.4) && x > b.x0 - 0.07 && x < b.x1 + 0.07 && z > b.z0 - 0.07 && z < b.z1 + 0.07) B[j * nx + i] = 1;
      const r = this._raio(M[j * nx + i], 1.5, false) * k;
      if (!r) continue;
      for (let v = -q; v <= q; v++) for (let u = -q; u <= q; u++) {
        const a = i + u, b = j + v;
        if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        if (hypot(max(0, abs(u) - 0.5) * C, max(0, abs(v) - 0.5) * C) < r) B[b * nx + a] = 1;
      }
    }
    return B;
  }
  _reto(B, a, b) {
    const n = ceil(hypot(b[0] - a[0], b[1] - a[1]) / 0.03);
    for (let i = 0; i <= n; i++) {
      const x = a[0] + (b[0] - a[0]) * i / (n || 1), z = a[1] + (b[1] - a[1]) * i / (n || 1);
      if (B[(floor(z / C) + 1) * this.nx + floor((x - this.ox) / C) + 1]) return false;
    }
    return true;
  }
  // caminho em volta dos móveis: lista de pontos [x,z]. Se o lugar tocado está ocupado, vai até o mais perto que dá
  caminho(p, alvo) {
    if (!this.pronto) return [alvo];
    const { nx, nz, ox } = this;
    let melhor = null;
    for (const k of [1, 0.7, 0.45]) {
      const B = k === 1 ? this.blq ||= this._mapa(1) : this._mapa(k), cel = (x, z) => max(0, min(nz - 1, floor(z / C) + 1)) * nx + max(0, min(nx - 1, floor((x - ox) / C) + 1)), i0 = cel(...p), de = new Int32Array(nx * nz).fill(-2), G2 = new Float32Array(nx * nz).fill(1e9), H = [[0, i0]];
      G2[i0] = 0;
      de[i0] = -1;
      const poe = (v) => {
        let i2 = H.push(v) - 1;
        while (i2) {
          const q = i2 - 1 >> 1;
          if (H[q][0] <= H[i2][0]) break;
          [H[q], H[i2]] = [H[i2], H[q]];
          i2 = q;
        }
      }, tira = () => {
        const r = H[0], u = H.pop();
        if (H.length) {
          H[0] = u;
          let i2 = 0;
          for (; ; ) {
            let a2 = 2 * i2 + 1;
            if (a2 >= H.length) break;
            if (a2 + 1 < H.length && H[a2 + 1][0] < H[a2][0]) a2++;
            if (H[i2][0] <= H[a2][0]) break;
            [H[a2], H[i2]] = [H[i2], H[a2]];
            i2 = a2;
          }
        }
        return r;
      };
      let mi = i0, md = 1e9;
      while (H.length) {
        const [g, i2] = tira();
        if (g > G2[i2] + 1e-6) continue;
        const x = i2 % nx, z = i2 / nx | 0, d = hypot((x - 0.5) * C + ox - alvo[0], (z - 0.5) * C - alvo[1]);
        if (d + g * 0.02 < md) {
          md = d + g * 0.02;
          mi = i2;
        }
        for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) {
          if (!u && !v) continue;
          const a2 = x + u, b = z + v;
          if (a2 < 0 || b < 0 || a2 >= nx || b >= nz) continue;
          const j = b * nx + a2;
          if (B[j] && !B[i2]) continue;
          if (B[j] && g > 0.35) continue;
          const c = g + hypot(u, v) * C * (B[j] ? 3 : 1);
          if (c < G2[j] - 1e-6) {
            G2[j] = c;
            de[j] = i2;
            poe([c, j]);
          }
        }
      }
      const P = [];
      for (let i2 = mi; i2 >= 0; i2 = de[i2]) P.push([(i2 % nx - 0.5) * C + ox, ((i2 / nx | 0) - 0.5) * C]);
      P.reverse();
      const falta = hypot(P.at(-1)[0] - alvo[0], P.at(-1)[1] - alvo[1]);
      const L = [];
      let a = p, i = 0;
      while (i < P.length) {
        let j = P.length - 1;
        while (j > i && !this._reto(B, a, P[j])) j--;
        L.push(a = P[j]);
        i = j + 1;
      }
      if (falta < 0.06 && L.length && !B[cel(...alvo)]) L[L.length - 1] = alvo;
      if (!melhor || falta < melhor.falta - 0.25) melhor = { L, falta, k };
      if (falta < 0.3) break;
    }
    this.ultK = melhor.k;
    return melhor.L;
  }
};

// v2/js/app/app.js
var $ = (s) => document.getElementById(s);
var prog = (v, t) => {
  $("cg-b").style.width = v * 100 + "%";
  if (t) $("cg-t").textContent = t;
};
async function comeca(foto) {
  prog(0.02, "Abrindo o projeto");
  const mems = /* @__PURE__ */ new Map(), ouvem = /* @__PURE__ */ new Set();
  const verDe = (id) => {
    const m = mems.get(id);
    if (m) return m.e;
    try {
      return JSON.parse(localStorage.getItem("minha-sala-3d-v2-" + id) || "null")?.e || null;
    } catch {
      return null;
    }
  };
  const poeImovel = (im) => {
    usaImovel(im, verDe);
    usaPlanta(im, vaosDe);
    trocaCasa(im ? im.id : "");
    try {
      im ? localStorage.setItem("imovel-aberto", im.id) : localStorage.removeItem("imovel-aberto");
    } catch {
    }
  };
  {
    let id = null;
    try {
      id = localStorage.getItem("imovel-aberto");
    } catch {
    }
    let im = foto?.imovel?.comodos ? foto.imovel : id && !location.hash.slice(1).match(/^(sala|cozinha|banheiro|quarto)\b/) ? pega(id) : null;
    const hs = location.hash.slice(1).split("&")[0];
    if (!foto && /^casa-/.test(hs)) try {
      const CASAS = (await import("./projetosx.js")).default;
      const q = CASAS.find((c) => c.im.id === hs)?.im;
      im = pega(hs) || (q ? { ...(await import("./imovel.js")).valida(q), id: q.id } : im);
    } catch {
    }
    if (im) try {
      poeImovel(im);
      if (foto?.comodo && !COMODOS.some((c) => c.id === foto.comodo)) foto = null;
    } catch (e) {
      console.error(e);
      poeImovel(null);
    }
  }
  let ini0 = COMODOS.find((c) => c.id === (foto?.comodo || location.hash.slice(1).split("&")[0]))?.id || COMODOS[0].id;
  let amb;
  try {
    amb = await carrega(ini0);
  } catch (e) {
    if (!ABERTO.im) throw e;
    console.error(e);
    poeImovel(null);
    foto = null;
    ini0 = "sala";
    amb = await carrega(ini0);
  }
  let { proj, lib } = amb;
  Object.assign(NOMEP, amb.nomesP);
  const cel = matchMedia("(pointer:coarse)").matches && Math.min(screen.width, screen.height) < 900;
  const memDe = (a) => {
    let m = mems.get(a.id);
    if (!m) {
      m = new Memoria(mescla(vazio(a.proj.id), a.proj.inicial));
      m.ouvintes = { add() {
      }, [Symbol.iterator]: () => ouvem[Symbol.iterator]() };
      mems.set(a.id, m);
    }
    if (!m.visto) {
      m.visto = 1;
      let tem = false;
      try {
        tem = !!localStorage.getItem(m.chave);
      } catch {
      }
      if (a.gerado && (!tem || m.e.geo !== a.proj.inicial.geo || !m.e.itens.length && m.e.estilo === "atual") && !m.salvos.some((s) => s.nome === "vazio de propósito")) {
        m.e = mescla(m.inicial, a.proj.primeiro());
        m.guarda();
      }
    }
    if (casa.disj && casa.disj.length === m.e.disj.length) m.e.disj = [...casa.disj];
    if (casa.reg) m.e.reg = { ...casa.reg };
    if (casa.piso[a.id]) {
      m.e = { ...m.e, piso: casa.piso[a.id] };
      delete casa.piso[a.id];
      guardaCasa();
    }
    return m;
  };
  const boa = document.createElement("canvas");
  let mem = memDe(amb);
  if (foto?.e?.v === 3) mem.e = foto.e;
  const cv = $("tela");
  const quartos = /* @__PURE__ */ new Map(), poeQuarto = (a, m, p) => {
    const R2 = { id: a.id, amb: a, mem: m, palco: p, rd: p.rd, sala: { W: a.proj.W, D: a.proj.D, H: a.proj.H, blocos: a.proj.blocos || [], vaos: passagens(a), anexo: a.anexo }, corpo: new Corpo(p.cena) };
    R2.corpo.sala(R2.sala);
    R2.rd.casa.copy(lugarNaCasa(a) || new Matrix4());
    quartos.set(a.id, R2);
    return R2;
  };
  let at = poeQuarto(amb, mem, new Palco(cv, amb, { celular: cel }));
  const base = at.rd.base, preso = /* @__PURE__ */ new WeakMap(), palco = new Proxy({}, { get: (_, k) => {
    const p = at.palco, v = p[k];
    if (typeof v !== "function") return v;
    let m = preso.get(p);
    if (!m) preso.set(p, m = /* @__PURE__ */ new Map());
    if (!m.has(k) || m.get(k)[0] !== v) m.set(k, [v, v.bind(p)]);
    return m.get(k)[1];
  }, set: (_, k, v) => {
    at.palco[k] = v;
    return true;
  }, has: (_, k) => k in at.palco });
  if (ABERTO.im) palco.of.imovel(ABERTO.im);
  const rd = base;
  let semTela = false, volta_ = 0;
  cv.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    if (semTela) return;
    semTela = true;
    for (const m of mems.values()) m.ja?.();
    const c = $("veu-c"), v = $("veu");
    if (boa.width > 9) {
      c.width = boa.width;
      c.height = boa.height;
      c.getContext("2d").drawImage(boa, 0, 0);
    }
    v.classList.remove("sai", "passo", "vivo");
    v.classList.add("calmo");
    v.hidden = false;
    $("veu-t").textContent = "Um instante";
    $("veu-b").style.width = "12%";
    clearTimeout(volta_);
    const espera = () => {
      if (!semTela) return;
      if (document.hidden) {
        volta_ = setTimeout(espera, 1e3);
        return;
      }
      $("veu-t").replaceChildren("A placa de vídeo parou de responder. Está tudo salvo. ", el("button", { type: "button", className: "b-volta", textContent: "Voltar para a casa", onclick: () => location.reload() }));
    };
    volta_ = setTimeout(espera, 9e3);
  });
  cv.addEventListener("webglcontextrestored", () => {
    clearTimeout(volta_);
    const p = cam.pv.toArray(), a = cam.pv.clone().add(cam._dir(cam.yv, cam.pt)).toArray();
    LIM = Math.max(cel ? 260 : 500, Math.min(LIM, pesa(quartos).total || LIM) * 0.7);
    base.luz.M.criaPares();
    releTexturas();
    releAcervo(() => {
      rd.mudou = true;
    });
    rd.passos = null;
    rd.am = 0;
    rd.pos.hist = 0;
    rd.cuboSujo = 12;
    L?.renasce();
    indo = false;
    montando = false;
    semTela = false;
    abreCasa(at.id, { p, a }).then(() => $("veu").classList.remove("calmo"));
  });
  const nomeGPU = (() => {
    try {
      const g = rd.gl, x = g.getExtension("WEBGL_debug_renderer_info");
      return String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
    } catch {
      return "";
    }
  })();
  const semPlaca = !window.FORTE_ && /swiftshader|basic render|llvmpipe|software/i.test(nomeGPU), fraca = semPlaca || /intel|uhd|iris|mali|powervr|adreno.*[3-6]\d\d|vega|radeon.{0,8}(r[2-7]\b|hd)|radeon[^,]*graphics|geforce (gt |2\d\d|[6-9]\d\dm|mx)/i.test(nomeGPU) && !/arc/i.test(nomeGPU);
  let caiu = 0;
  try {
    caiu = +localStorage.getItem("leve-t") || 0;
    if (cel) {
      localStorage.setItem("leve-t", caiu + 1);
      setTimeout(() => localStorage.setItem("leve-t", 0), 2e4);
      addEventListener("pagehide", () => localStorage.setItem("leve-t", 0));
    }
  } catch {
  }
  const leve = /#leve/.test(location.hash) || (fraca || caiu < 2) && !/#cheio/.test(location.hash);
  if (leve) {
    palco.modoLeve({ eco: cel || semPlaca || /#.*eco/.test(location.hash), max: semPlaca && Math.max(innerWidth, innerHeight) <= 1440 ? 1792 : 2048 });
    rd.leve.soPano = false;
    rd.leve.semPlaca = semPlaca;
    if (semPlaca) {
      globalThis.ANISO ??= 2;
      rd.leve.fatR = 8;
      rd.leve.pn.uNi.value = 0;
    }
  }
  const L = rd.leve;
  const marca = (e0, soLuz) => {
    const e = comEnergia(e0, lib.CAT);
    const s = JSON.stringify([e.piso, e.paredes, e.teto, e.rodape, e.painel, e.cortina, e.portas, e.modelos, e.quadro, (e.disj || []).join(""), soLuz ? 0 : e.luz, e.itens.map(({ o, x, y, z, r, c, pose, on, ab, br, luzc, prog: prog2, pt, luz }) => [o, +(+x).toFixed(3), +(+(y || 0)).toFixed(3), +(+z).toFixed(3), +(+(r || 0)).toFixed(3), c || null, pose || null, on !== false, ab ? 1 : 0, soLuz ? 0 : [br ?? 1, luzc || 0, prog2 || 0, pt ?? 0], luz === false ? 0 : 1])].concat(e.varanda && e.varanda !== "atual" ? [e.varanda] : []));
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return (h >>> 0).toString(36);
  };
  const prontas = L ? await fetch("pano/indice.json").then((r) => r.ok ? r.json() : {}).catch(() => ({})) : {}, guard = /* @__PURE__ */ new Map();
  const busca = (h) => {
    if (!guard.has(h)) {
      guard.set(h, L.importa("pano/" + h + (globalThis.CASA?.dado || ".bin"), prontas[h]).catch(() => null));
      if (guard.size > 2) guard.delete(guard.keys().next().value);
    }
    return guard.get(h);
  };
  const semMudar = (R2) => {
    const a = R2.mem.e, b = R2.mem.inicial;
    if (a === R2.igualA) return R2.igual;
    R2.igualA = a;
    return R2.igual = ["piso", "paredes", "teto", "rodape", "painel", "luz", "itens", "cortina"].every((k) => JSON.stringify(a[k]) === JSON.stringify(b[k]));
  };
  const pronta = async (e, suave2) => {
    if (!L) return false;
    const h = pronta.h = marca(e), inf = prontas[h];
    L.segura = L.fixa = false;
    const T2 = inf ? [inf.p, ...inf.pts || []] : [], dP = T2.map((p) => rd.cam.position.distanceTo(new Vector3(...p))), mP = dP.indexOf(Math.min(...dP));
    if (!inf || dP[mP] > (L.soPano ? 3.5 : 0.6) || [...quartos.values()].some((R2) => R2 !== at && R2.rd.alc && !semMudar(R2))) {
      L.deCubo = false;
      return false;
    }
    L.segura = true;
    const d = await (mP ? buscaP(h, mP) : busca(h));
    if (mP) guardP.delete(h + "_" + mP);
    else guard.delete(h);
    if (pronta.h !== h) return false;
    if (!d) {
      L.segura = false;
      return false;
    }
    L.fixa = true;
    return L.usaPronta(d, { suave: suave2 });
  };
  const pousa = (v) => {
    const I = L?.soPano && L.fixa && prontas[pronta.h];
    if (!I || cam.passou || at?.corpo?.pronto === false) return null;
    let m = null, d = 0.34;
    for (const p of [I.p, ...I.pts || []]) {
      const e = Math.hypot(p[0] - v.x, p[1] - v.y, p[2] - v.z);
      if (e < d && e > 4e-3) {
        d = e;
        m = p;
      }
    }
    if (!m) return null;
    const q = new Vector3(...m);
    return !at?.corpo || at.corpo.aperto(q.x, q.z, q.y).f >= 1 ? q : null;
  };
  let tPas = 0;
  const guardP = /* @__PURE__ */ new Map(), buscaP = (h, i) => {
    const k = h + "_" + i, I = prontas[h];
    if (!guardP.has(k)) {
      if (guardP.size > 7) {
        guardP.delete(guardP.keys().next().value);
      }
      guardP.set(k, L.importa("pano/" + (i ? k : h) + (globalThis.CASA?.dado || ".bin"), { ...I, p: i ? I.pts[i - 1] : I.p }).catch(() => null));
    }
    return guardP.get(k);
  };
  const passeio = (t) => {
    const I = prontas[pronta.h];
    if (t - tPas < 90 || passeio.vai || !I?.pts || !L.tem || L.chegando || L.trocando || [...quartos.values()].some((R2) => R2 !== at && R2.rd.alc && !semMudar(R2))) return;
    tPas = t;
    const c = rd.cam.position, T2 = [I.p, ...I.pts], d = (p) => Math.hypot(p[0] - c.x, p[1] - c.y, p[2] - c.z);
    let m = 0;
    for (let i = 1; i < T2.length; i++) if (d(T2[i]) < d(T2[m])) m = i;
    const agora = c.distanceTo(L.C);
    if (agora < 0.2 || d(T2[m]) > agora - 0.12) return;
    const h = pronta.h;
    passeio.vai = true;
    buscaP(h, m).then((x) => {
      guardP.delete(h + "_" + m);
      if (!x) return;
      if (pronta.h !== h || x.usado) {
        return;
      }
      x.usado = 1;
      return L.vaiPonto(x);
    }).catch(() => {
    }).finally(() => {
      passeio.vai = false;
    });
  };
  const luzes = await fetch("luz/indice.json").then((r) => r.ok ? r.json() : {}).catch(() => ({})), luzDe = (e) => {
    const h = marca(e, 1);
    return luzes[h] ? Promise.resolve(palco.of.luz("luz/" + h + (globalThis.CASA?.dado || ".bin"))).then((x) => {
      if (x) x.viz = luzes[h].viz || "";
      return x;
    }) : null;
  };
  const Q = { esc: semPlaca ? 0.5 : fraca ? 0.65 : cel ? 0.8 : 1, ms: 16, n: 0, fms: 16, fn: 0 };
  rd.q.fatias = semPlaca ? 24 : fraca ? 8 : cel ? 3 : 1;
  rd.q.ssrMov = !fraca;
  if (fraca) rd.q.msaa = 0;
  const mede = () => {
    const r = $("palco").getBoundingClientRect();
    const w = Math.max(2, r.width), h = Math.max(2, r.height);
    const dpr = Math.min(devicePixelRatio || 1, cel ? 3 : 2, Math.sqrt((cel ? 29e5 : 45e5) / (w * h)));
    rd.q.escala = Q.esc;
    rd.tamanho(w, h, Math.max(1, dpr));
    cam.tamanho(w, h);
  };
  let sel = null, peg = null, troca = null, hoje = false, an = null;
  const exDe = (l) => ({ PAINEIS: l.PAINEIS, TETOS: l.TETOS, PISOS: l.PISOS, PAREDES: l.PAREDES, RODAPES: l.RODAPES, CORTINAS: l.CORTINAS });
  let ex = exDe(lib);
  const planta = () => new Planta(proj, mem.e, lib.CAT, ex);
  const limpa = ({ nota: nota2, porque, avisos, entra, ...n }) => n;
  const avisa = (t) => {
    const a = $("aviso");
    a.textContent = t;
    a.classList.add("on");
    clearTimeout(avisa.t);
    avisa.t = setTimeout(() => a.classList.remove("on"), 4200);
  };
  const par0 = (P, n) => {
    const c = lib.CAT[n.o];
    return P && c?.apoio === "parede" ? parecer(P, n) : [];
  };
  const item = (k) => mem.e.itens.find((i) => i.id === k);
  const cam = new Camera2(rd, cv, { W: proj.W, D: proj.D, H: proj.H, blocos: proj.blocos || [] }, (x, y) => palco.bate(x, y), {
    amplo: (v) => {
      const b = $("b-amplo");
      b.textContent = v ? "1×" : "0,5×";
      b.setAttribute("aria-pressed", String(v));
      b.setAttribute("aria-label", v ? "Voltar à visão normal" : "Visão ampla");
    },
    /* encostou no box fechado: ele corre para a pessoa entrar */
    encosta: (k) => {
      const it = palco.cena.itens.get(k), i = mem.e.itens.find((i2) => i2.id === k);
      if (i && !i.ab && lib.CAT[i.o]?.abrivel === "box" && !(it?.tEnc > performance.now() - 1500)) {
        if (it) it.tEnc = performance.now();
        muda2((e) => {
          const q = e.itens.find((i2) => i2.id === k);
          if (q) q.ab = 1;
        });
      }
    },
    aberta: (k) => (palco.ab?.v?.[k] ?? 1) > 0.55,
    abre: (k) => {
      if (!((mem.e.portas?.[k] ?? 0) > 0.95)) vaiPorta(k, 1);
    },
    cruza: (v) => {
      passa = v.para;
    },
    toque: (x, y) => {
      const b = palco.bate(...cam._nd(x, y));
      if (!rx && toqueAlem(b, x, y)) return;
      if (b?.chave === "quadro" && (rx || mem.e.quadro)) {
        const i = b.it.peca.qual(b.it.g.worldToLocal(b.p.clone()));
        if (i >= 0) return disj(i);
      }
      if (rx) return perto(x, y);
      if (!b) return escolhe(null);
      const k = b.chave;
      palco.ponto = b.p.clone();
      if (item(k)) return escolhe(k);
      escolhe(null);
      if (amb.registros?.[k]) return fichaReg(k);
      if (k === "interruptor") {
        const T2 = b.it?.peca, n = T2?.teclas?.length || 1, q = n > 2 ? T2.qualTecla(b.it.g.worldToLocal(b.p.clone()).y) : 0;
        toca("chave", true);
        muda2((e) => {
          if (q === 2) e.luz.fora = e.luz.fora === false;
          else {
            const g = e.luz.g[q === 1 ? 2 : 0];
            g.on = !g.on;
          }
        });
        if (n > 2) avisa(q === 0 ? mem.e.luz.g[0].on ? "Luz do teto acesa" : "Luz do teto apagada" : q === 1 ? mem.e.luz.g[2].on ? "Luz amarela acesa" : "Luz amarela apagada" : mem.e.luz.fora === false ? "Luz do corredor apagada" : "Luz do corredor acesa");
        return;
      }
      if (k === "quadro") {
        if (!mem.e.quadro) muda2((e) => {
          e.quadro = 1;
        });
        return fichaQuadro();
      }
      const P = Object.keys(amb.portas).find((q) => amb.portas[q].toca.includes(k));
      if (P) return fichaPorta(P);
      if (amb.comodoEm?.(k)) return ofereceIr(amb.comodoEm(k));
      if ((k === "piso" || k === "rodape") && tel?.on) tel.anda(b.p, x, y);
      else if (k === "piso" || k === "rodape") painel.abre("piso");
      else if (k === "teto") {
        painel.abre("teto", 1);
        fichaFixa("teto");
      } else if (k === "painel") {
        painel.abre("painel", 1);
        fichaFixa("painel");
      } else if (/^(cort|varao)/.test(k)) {
        painel.abre("cortina", 1);
        fichaFixa("cortina");
      } else if (lib.PAREDES && ["fun", "dir", "tras", "esq"].includes(k)) {
        painel.par = k;
        painel.abre("paredes", 1);
        if (tel?.on) fichaParede(k);
      }
    },
    pega: (x, y) => {
      if (!sel || hoje) return false;
      let b = palco.bate(...cam._nd(x, y));
      if (tel?.on && b?.chave !== sel) for (let i = 0; i < 8 && b?.chave !== sel; i++) b = palco.bate(...cam._nd(x + Math.cos(i * Math.PI / 4) * 24, y + Math.sin(i * Math.PI / 4) * 24));
      if (!b || b.chave !== sel) return false;
      const it = palco.cena.itens.get(sel);
      peg = { k: sel, n0: b.n, p0: b.p.clone(), g0: it.g.position.clone(), i0: copia(item(sel)), it: null, ap: lib.CAT[item(sel).o]?.apoio };
      return true;
    },
    arrasta: (x, y) => {
      if (!peg) return;
      const it = palco.cena.itens.get(peg.k);
      if (!it) return;
      if (!peg.on) {
        peg.on = true;
        palco.segurando = peg.k;
        palco.cena.comecaMov(peg.k);
      }
      const r = palco.raio(...cam._nd(x, y));
      const nv = peg.ap === "parede" ? new Vector3(peg.i0.x < 0.12 ? 1 : peg.i0.x > proj.W - 0.12 ? -1 : 0, 0, peg.i0.x < 0.12 || peg.i0.x > proj.W - 0.12 ? 0 : peg.i0.z < proj.D / 2 ? 1 : -1) : new Vector3(0, 1, 0);
      const pl = new Plane().setFromNormalAndCoplanarPoint(nv, peg.p0), h = r.intersectPlane(pl, new Vector3());
      if (!h) return;
      const p = new Vector3(peg.i0.x, peg.i0.y || 0, peg.i0.z).add(h.sub(peg.p0));
      let n = { ...peg.i0, x: p.x, y: p.y, z: p.z };
      const P = peg.P ||= planta();
      if (P) n = P.arrasta(peg.i0, p.x, p.y, p.z) || peg.it || peg.i0;
      else {
        n.x = Math.max(0.05, Math.min(proj.W - 0.05, n.x));
        n.z = Math.max(0.05, Math.min(proj.D - 0.05, n.z));
      }
      peg.it = n;
      const L2 = palco.lugar(n);
      it.g.position.set(...L2.p);
      it.g.rotation.y = L2.r;
    },
    larga: () => {
      if (!peg) return;
      const p = peg;
      peg = null;
      if (!p.on) return;
      palco.segurando = null;
      palco.cena.fimMov(p.k);
      setTimeout(() => palco.assenta(p.k), 0);
      if (p.it && p.P) {
        const n = limpa(p.it);
        muda2((e) => {
          e.itens = copia(p.P.aplica(n));
        });
        const m = par0(planta(), n)[0];
        if (m) avisa(m.txt);
        escolhe(p.k);
      } else if (p.it) muda2((e) => {
        const i = e.itens.findIndex((q) => q.id === p.k);
        const dx = p.it.x - p.i0.x, dy = (p.it.y || 0) - (p.i0.y || 0), dz = p.it.z - p.i0.z;
        e.itens[i] = { ...e.itens[i], ...p.it };
        for (const f of e.itens) if (f.sobre === p.k) {
          f.x += dx;
          f.y = (f.y || 0) + dy;
          f.z += dz;
        }
      });
    }
  });
  function toqueAlem(b, x, y) {
    const ray = palco.raio(...cam._nd(x, y)), m = tocaAlem(at, ray);
    if (!m || b && b.distance < m.d + 0.02) return false;
    const Q2 = m.p.R, T2 = at.rd.base.salas.has(Q2.rd) ? entre(at.rd, Q2.rd, new Matrix4()) : null;
    if (!T2) return false;
    const r2 = ray.clone().applyMatrix4(T2);
    const q = Q2.palco.bate(0, 0, { ray: r2, so: (it) => !it.chave.startsWith("viz_") });
    if (b && q && q.distance > b.distance) return false;
    escolhe(null);
    if (q && (q.chave === "piso" || q.chave === "rodape")) {
      const p = q.p.clone().applyMatrix4(entre(Q2.rd, at.rd, new Matrix4()));
      if (tel?.on) tel.anda(p, x, y);
      else cam.vaiAte(p.x, p.z);
    } else ofereceIr(Q2.id);
    return true;
  }
  cam.reduz = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const muda2 = (f, o) => {
    if (hoje) {
      hoje = false;
      $("b-antes").setAttribute("aria-pressed", "false");
    }
    return mem.muda((e) => {
      const c0 = e.cortina?.abre, n = f(e);
      if (n && typeof n === "object" && n !== e && n.itens) e = n;
      const FR = (amb.atrasCortina || []).filter((k) => e.portas?.[k] > 0.04);
      if (FR.length && e.cortina && e.cortina.o !== "sem" && e.cortina.abre < 0.86) {
        if (c0 != null && e.cortina.abre < c0) for (const k of FR) e.portas[k] = 0;
        else e.cortina.abre = 1;
      }
      return e;
    }, o);
  };
  let ficha = null, tel = null;
  function escolhe(k) {
    sel = k;
    ficha = null;
    cam.orbita(false);
    troca = null;
    palco.brilha(k || "");
    const d = $("peca"), i = k && item(k), c = i && lib.CAT[i.o];
    d.hidden = !i;
    if (!i) return;
    const cm = (x) => Math.round(x * 100);
    const A = (t, f) => el("button", { textContent: t, onclick: f });
    const mexe = (f) => muda2((e) => {
      f(e.itens.find((q) => q.id === k));
    });
    const cc = circuito(c), sem2 = cc != null && !ligado(mem.e, cc);
    d.replaceChildren(...[
      el("div", { class: "nome" }, el("div", {}, el("b", { textContent: c?.nome || k }), c?.dim ? el("small", { textContent: `${cm(c.dim[0])} × ${cm(c.dim[2])} cm, altura ${cm(c.dim[1])} cm. Arraste para mover.` }) : null, c?.classe !== "obra" ? el("small", { class: "mat", textContent: ((q) => q.nome[0].toUpperCase() + q.nome.slice(1) + ": " + q.txt + ".")(materialDe(c)) }) : null), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: () => escolhe(null) })),
      el(
        "div",
        { class: "acoes" },
        A("Ver de perto", () => {
          const q = palco.centro(k);
          if (q) {
            cam.focaEm(q.c, Math.max(0.28, q.t.length() * 0.75));
            setTimeout(() => cam.orbita(true, q.c), 700);
          }
        }),
        lib.CATS.length ? A("Trocar", () => {
          troca = k;
          if (c && lib.CATS.some((q) => q.id === (c.troca || c.cat))) painel.cat = c.troca || c.cat;
          painel.abre("pecas");
        }) : null,
        c?.apoio !== "parede" ? A("Girar", () => {
          const P = planta();
          const n = { ...i, r: (item(k).r || 0) + Math.PI / 4 };
          if (P && !P.testa(n).ok) {
            const a = P.ajusta(n, { perto: true });
            if (!a) return avisa("Não dá para girar aqui: " + (P.testa(n).motivos[0]?.txt || "falta espaço"));
            return mexe((q) => Object.assign(q, a));
          }
          mexe((q) => {
            q.r = n.r;
          });
        }) : null,
        c?.abrivel ? chave((i.ab ? "Fechar " : "Abrir ") + ({ portas: "as portas", forno: "o forno", gaveta: "a gaveta", tampa: "a tampa", porta: "a porta", gavetas: "as gavetas", box: "o box" }[c.abrivel] || ""), !!i.ab, () => {
          mexe((q) => {
            q.ab = q.ab ? 0 : 1;
          });
          escolhe(k);
        }) : null,
        c && ehSom(c, i.o.split("@")[0]) ? chave(soando(k) ? "Desligar o som" : "Ligar o som", soando(k), () => somCaixa(k)) : c && temChave(c) && c.classe !== "geladeira" ? chave((c.classe === "fogao" || c.classe === "cooktop" ? [i.on === false ? "Acender o fogo" : "Apagar o fogo"] : c.monta && i.pose !== c.montado ? [c.txtMonta] : c.liga ? [c.liga[i.on === false ? 0 : 1]] : [i.on === false ? "Ligar" : "Desligar"])[0], i.on !== false, () => liga_(k)) : null,
        c?.partes && i.on !== false ? el("span", { class: "partes", role: "group", "aria-label": "O que está ligado" }, ...c.partes.map((t, j) => {
          const at2 = i.pt ?? c.pt0 ?? 1, on = !!(at2 >> j & 1);
          return el("button", { "aria-pressed": String(on), textContent: t, onclick: () => {
            toca(c.classe, !on);
            mexe((q) => {
              const n = at2 ^ 1 << j;
              if (n) q.pt = n;
              else {
                q.on = false;
                delete q.pt;
              }
            });
            escolhe(k);
          } });
        })) : null,
        c?.classe === "chuveiro" && i.on !== false ? el("span", { class: "partes", role: "group", "aria-label": "Temperatura da água" }, ...["Quente", "Morna", "Fria"].map((n, j) => el("button", { "aria-pressed": String((i.tq || 0) === j), textContent: n, onclick: () => {
          mexe((q) => {
            if (j) q.tq = j;
            else delete q.tq;
          });
          escolhe(k);
        } }))) : null,
        regDe(c) ? chave(mem.e.reg?.[regDe(c)] === 0 ? "Abrir o registro" : "Fechar o registro", mem.e.reg?.[regDe(c)] !== 0, () => {
          registro(regDe(c));
          escolhe(k);
        }) : null,
        c?.lm && /vent/.test(c.classe || "") ? chave(i.luz === false ? "Acender a luz" : "Apagar a luz", i.luz !== false, () => {
          mexe((q) => {
            q.luz = q.luz === false;
          });
          escolhe(k);
        }) : null,
        ...Object.keys(c?.poses || {}).filter((p) => {
          const at2 = i.pose || c.pose0 || "";
          if (p === at2) return false;
          if (!c.duplas) return true;
          const [a, b = ""] = p.split("_"), [x, y = ""] = at2.split("_");
          return a === x || b === y;
        }).map((p) => A(c.duplas && (p.split("_")[0] === (i.pose || c.pose0).split("_")[0] ? c.duplas[p.split("_")[1] || ""] : c.poses[p.split("_")[0]].nome) || c.poses[p].nome || p[0].toUpperCase() + p.slice(1), () => {
          const P = planta(), n = { ...item(k), pose: p };
          if (P && !P.testa(n).ok) {
            const a = P.ajusta(n, { perto: true });
            if (!a) return avisa(P.testa(n).motivos[0]?.txt || "Não cabe assim.");
            Object.assign(n, a);
          }
          mexe((q) => Object.assign(q, n));
          escolhe(k);
        })),
        A("Remover", () => tira(k))
      ),
      sem2 ? el("p", { class: "fixa", textContent: (c.classe === "chuveiro" ? "Sai água fria: " : "Sem energia: ") + motivo(mem.e, cc) + "." }) : null,
      regDe(c) && !temAgua(mem.e.reg, regDe(c)) ? el("p", { class: "fixa", textContent: "Sem água: " + quemFechou(mem.e.reg, regDe(c)) + " fechado." }) : null,
      c && temChave(c) && (c.lm || c.classe === "ledtv") && (/vent/.test(c.classe || "") ? i.luz : i.on) !== false ? ajusteLuz(k, i, c) : null,
      c?.classe === "ventilador" ? ventos(k, i) : null,
      c?.classe === "fogao" || c?.classe === "cooktop" ? cozinhar(k, i) : null,
      c?.apoio === "parede" && !c.fixa ? onde(k, i, mexe) : null,
      c?.pol && i.on !== false && (c.classe === "tv" || c.classe === "monitor") ? el("div", { class: "acoes", "aria-label": "O que está passando" }, [...[...tocador.prontos.length + tocador.meus.length > 1 ? [["videos", "Todos em sequência"]] : [], ...tocador.meus.map((v) => [v.id, v.nome]), ...tocador.prontos.map((v) => [v.id, v.nome]), ...c.classe === "monitor" ? [["corrida", "Corrida"]] : []].map(([p, t]) => el("button", { textContent: t, "aria-pressed": String((i.prog || (c.classe === "monitor" ? "corrida" : "videos")) === p), onclick: () => {
        mexe((q) => {
          q.prog = p;
        });
        escolhe(k);
      } })), el("button", { class: "mais", textContent: "+ Pôr meus vídeos", onclick: () => escolheVideos(k) }), /^meu_/.test(i.prog || "") ? el("button", { textContent: "Tirar este vídeo", onclick: () => {
        tocador.tira(i.prog);
        mexe((q) => {
          delete q.prog;
        });
        escolhe(k);
      } }) : null, chave(tocador.som ? "Tirar o som" : "Ligar o som", tocador.som, () => {
        tocador.comSom(!tocador.som);
        cineSom();
        escolhe(k);
      })]) : null,
      c?.pol && i.on !== false && tocador.som && (c.classe === "tv" || c.classe === "monitor") ? saidaSom(k, i) : null,
      c?.classe === "assistente" && i.on !== false ? fichaVoz(k) : null,
      caixaDe(k) ? fichaMusica(k) : null,
      caixaDe(k) ? ligaCaixa(k) : null,
      c?.cores?.length && !regula(i.o, c).cor ? painel._cores(i.c, (v, j) => mexe((q) => {
        q.c = v;
      }), c.cores) : null
    ].filter(Boolean));
  }
  function bocasDe(i) {
    const it = palco.cena.itens.get(i.id), F3 = it?.peca.fogos;
    if (!F3?.length) return null;
    const g = palco.lugar(i), p = g.pos || [i.x, i.y || 0, i.z], r = g.rot ?? i.r ?? 0, s = Math.sin(r), c = Math.cos(r), pt = i.pt ?? lib.CAT[i.o].pt0 ?? 1;
    return F3.map((b, n) => ({ n, x: p[0] + b[0] * c + b[1] * s, z: p[2] - b[0] * s + b[1] * c, y: p[1] + b[2], r, R: b[3], on: i.on !== false && (F3.length < 2 || !!(pt >> n & 1)) }));
  }
  function cozinhar(k, i) {
    const B = bocasDe(i);
    if (!B) return null;
    const em = (b) => mem.e.itens.find((q) => lib.CAT[q.o]?.classe === "panelafogo" && Math.hypot(q.x - b.x, q.z - b.z) < 0.085), P = Object.entries(lib.CAT).filter(([, c]) => c.classe === "panelafogo");
    if (!P.length) return null;
    const poe = (o) => {
      const ja2 = B.find((b) => em(b)?.o === o);
      if (ja2) {
        const q = em(ja2).id;
        muda2((e) => {
          e.itens = e.itens.filter((z) => z.id !== q);
          const f = e.itens.find((z) => z.id === k);
          if (B.length > 1) {
            const n = (f.pt ?? lib.CAT[f.o].pt0 ?? 1) & ~(1 << ja2.n);
            if (n) f.pt = n;
            else f.on = false;
          }
        });
      } else {
        const b = B.filter((b2) => !em(b2)).sort((x, y) => (y.n > 1) - (x.n > 1) || y.R - x.R)[0];
        if (!b) return avisa("Todas as bocas estão ocupadas.");
        const fora = mem.e.itens.filter((z) => z.sobre === k && lib.CAT[z.o]?.classe !== "panelafogo");
        if (fora.length) avisa("Tirei de cima do fogão antes de acender: " + fora.map((z) => (lib.CAT[z.o]?.nome || "").toLowerCase()).join(" e ") + ".");
        muda2((e) => {
          e.itens = e.itens.filter((z) => !fora.some((q) => q.id === z.id));
          let id = o, n = 1;
          while (e.itens.some((z) => z.id === id)) id = o + "_" + ++n;
          e.itens.push({ id, o, x: b.x, y: b.y, z: b.z, r: b.r + (lib.CAT[o].dim[0] > 0.35 ? -0.9 : 0.785), sobre: k });
          const f = e.itens.find((z) => z.id === k), novo = f.on === false;
          f.on = true;
          if (B.length > 1) {
            const at2 = novo ? 0 : f.pt ?? lib.CAT[f.o].pt0 ?? 0;
            f.pt = at2 & (lib.CAT[f.o].pt0 === 4 && false ? 0 : 31) | 1 << b.n;
          }
        });
      }
      toca("fogao", !ja2);
      escolhe(k);
    };
    const p = palco.cena.itens.get(k).peca, fo = "assado" in p, nB = B.length, ligF = i.on !== false && !!((i.pt ?? lib.CAT[i.o].pt0 ?? 1) >> nB & 1);
    return el("div", { class: "saida" }, el("p", { class: "fixa", textContent: "No fogo" }), el("div", { class: "acoes" }, ...P.map(([o, c]) => {
      const on = B.some((b) => em(b)?.o === o);
      return el("button", { "aria-pressed": String(on), textContent: c.nome.replace(/^(Panela de |Caldeirão de |Frigideira com )/, "").replace(/^./, (x) => x.toUpperCase()), onclick: () => poe(o) });
    })), ...fo ? [el("p", { class: "fixa", textContent: "No forno" }), el("div", { class: "acoes" }, ...Object.entries({ frango: "Frango", lasanha: "Lasanha", pizza: "Pizza", bolo: "Bolo" }).map(([a, t]) => el("button", { "aria-pressed": String(i.as === a), textContent: t, onclick: () => {
      muda2((e) => {
        const f = e.itens.find((z) => z.id === k), at2 = f.on === false ? 0 : f.pt ?? lib.CAT[f.o].pt0 ?? 0;
        if (f.as === a) {
          delete f.as;
          const n = at2 & ~(1 << nB);
          if (n) f.pt = n;
          else f.on = false;
        } else {
          f.as = a;
          f.pt = at2 | 1 << nB;
          f.on = true;
        }
      });
      escolhe(k);
    } })), chave(i.fl || ligF ? "Luz do forno acesa" : "Acender a luz do forno", !!i.fl || ligF, () => {
      muda2((e) => {
        const f = e.itens.find((z) => z.id === k);
        f.fl = !f.fl;
      });
      escolhe(k);
    }))] : []);
  }
  function ventos(k, i) {
    const G2 = (v) => {
      const g = Math.round(v * 180 / Math.PI);
      return Math.abs(g) < 3 ? "Reto" : Math.abs(g) + "° para " + (g > 0 ? "baixo" : "cima");
    }, o = el("output", { textContent: G2(i.ti || 0) });
    return el("div", { class: "saida" }, el("div", { class: "ajuste" }, el("label", { htmlFor: "aj-ti", textContent: "Inclinação" }), o, el("input", { id: "aj-ti", type: "range", min: -0.42, max: 0.7, step: 0.01, value: i.ti || 0, oninput: (e) => {
      const v = +e.target.value;
      o.textContent = G2(v);
      painel.quieto = true;
      muda2((z) => {
        z.itens.find((q) => q.id === k).ti = Math.abs(v) < 0.05 ? 0 : v;
      }, { junta: "ti" + k });
      painel.quieto = false;
    } })), el("div", { class: "acoes" }, chave("Girar de um lado para o outro", !!i.osc, () => {
      muda2((e) => {
        const q = e.itens.find((z) => z.id === k);
        q.osc = !q.osc;
      });
      escolhe(k);
    })));
  }
  const cine = new Cinema(), telas = () => comEnergia(hoje ? mem.inicial : mem.e, lib.CAT).itens.filter((i) => lib.CAT[i.o]?.pol && i.on !== false && !/^(corrida)$/.test(i.prog || (lib.CAT[i.o].classe === "monitor" ? "corrida" : "videos")));
  const caixaDe = (k) => caixas2(mem.e, lib.CAT).find((q) => q.id === k), nomeCx = (q, L2) => {
    const n = L2.filter((z) => z.nome === q.nome);
    return q.nome + (n.length > 1 ? " " + (n.indexOf(q) + 1) : "");
  };
  function cineSom() {
    const T2 = telas(), tv = T2.find((i) => i.saida) || T2[0], e = comEnergia(mem.e, lib.CAT), onde2 = (k) => {
      const q = palco.centro(k);
      return q ? [q.c.x, q.c.y, q.c.z] : null;
    };
    let L2 = [];
    if (tv) {
      const C2 = caixas2(e, lib.CAT), q = [].concat(tv.saida || []).map((k) => C2.find((c) => c.id === k)).filter(Boolean);
      L2 = (q.length ? q.map((c) => ({ id: c.id, tipo: c.classe, p: onde2(c.id) })) : [{ id: tv.id, tipo: "tv", p: onde2(tv.id) }]).filter((l) => l.p);
    }
    cine.poe(L2, { sala: { W: proj.W, D: proj.D, H: proj.H }, t60: eco(proj, mem.e.itens, lib.CAT, mem.e), vol: tv?.vol ?? 0.7, ligado: tocador.som && !semSom() && !!tv && !indo });
    musicaSom(e);
  }
  function caixasMusica(e = comEnergia(mem.e, lib.CAT)) {
    const C2 = caixas2(e, lib.CAT), q = C2.filter((c) => c.i.mus);
    return q.length ? q : C2.slice(0, 1);
  }
  function musicaSom(e) {
    const C2 = musica.tocando ? caixasMusica(e) : [], ids = new Set(C2.map((c) => c.id));
    for (const [k, it] of palco.cena.itens) it.tocaAqui = ids.has(k);
    const L2 = C2.map((c) => {
      const q = palco.centro(c.id);
      return q && { id: c.id, tipo: c.classe, p: [q.c.x, q.c.y, q.c.z] };
    }).filter(Boolean);
    musica.sai(L2, { sala: { W: proj.W, D: proj.D, H: proj.H }, t60: eco(proj, mem.e.itens, lib.CAT, mem.e), vol: C2[0]?.i.vol ?? 0.7, ligado: !semSom() && !indo });
  }
  musica.aoMudar = (t) => {
    if (t) avisa(t);
    cineSom();
    if (sel && caixaDe(sel)) escolhe(sel);
  };
  const escolheVideos = (k) => {
    const f = el("input", { type: "file", accept: "video/*", multiple: true, hidden: true, onchange: async () => {
      avisa("Guardando na TV…");
      const r = await tocador.poe([...f.files]);
      f.remove();
      if (!r.n) return avisa("Escolha um arquivo de vídeo.");
      muda2((e) => {
        const q = e.itens.find((z) => z.id === k);
        if (q) {
          q.prog = r.n > 1 ? "videos" : r.id;
          q.on = true;
        }
      });
      if (sel === k) escolhe(k);
      avisa(r.cheio ? "Vídeo na TV. O aparelho está sem espaço para guardar: na próxima vez será preciso escolher de novo." : r.n > 1 ? r.n + " vídeos na TV, um depois do outro." : "Vídeo na TV. Ele fica guardado neste aparelho.");
    } });
    document.body.append(f);
    f.click();
  };
  tocador.inicia();
  const escolheMusicas = () => {
    const f = el("input", { type: "file", accept: "audio/*,.mp3,.m4a,.ogg,.wav,.flac", multiple: true, hidden: true, onchange: async () => {
      const n = await musica.poe([...f.files]);
      f.remove();
      avisa(n ? n === 1 ? "Música guardada neste aparelho." : n + " músicas guardadas neste aparelho." : "Escolha arquivos de música, como MP3.");
      if (n) musica.toca(musica.minhas - n);
    } });
    document.body.append(f);
    f.click();
  };
  function fichaMusica(k) {
    musica.inicia().then((L3) => {
      if (L3.length && !fichaMusica.v) {
        fichaMusica.v = 1;
        if (sel === k) escolhe(k);
      }
    });
    const i = item(k), L2 = musica.lista, at2 = L2[musica.i], C2 = caixas2(mem.e, lib.CAT), aqui = caixasMusica().some((c) => c.id === k), o = el("output", { textContent: Math.round((i.vol ?? 0.7) * 100) + "%" }), B = (t, n, f) => el("button", { "aria-label": n, title: n, textContent: t, onclick: f });
    return el(
      "div",
      { class: "saida musica" },
      el("p", { class: "fixa", textContent: musica.tocando && aqui ? "Tocando: " + at2.nome : "Próxima: " + at2.nome }),
      el("div", { class: "acoes" }, L2.length ? B("⏮", "Música anterior", () => musica.proxima(-1)) : null, L2.length ? B("⏭", "Próxima música", () => musica.proxima(1)) : null, el("button", { textContent: "Pôr minhas músicas", onclick: escolheMusicas }), C2.length > 1 ? el("button", { class: "chave", "data-on": String(aqui), textContent: aqui ? "Tocando nesta caixa" : "Tocar também nesta", onclick: () => {
        const era = new Set(caixasMusica().map((c) => c.id));
        if (aqui && era.size < 2) return avisa("Escolha outra caixa antes de tirar o som desta.");
        muda2((e) => {
          for (const q2 of e.itens) if (era.has(q2.id)) q2.mus = true;
          const q = e.itens.find((z) => z.id === k);
          if (aqui) delete q.mus;
          else q.mus = true;
        });
        escolhe(k);
      } }) : null),
      L2.length > 1 ? el("div", { class: "faixas", role: "group", "aria-label": "Suas músicas" }, ...L2.map((m, j) => el("div", {}, el("button", { "aria-pressed": String(j === musica.i), textContent: m.nome, onclick: () => musica.toca(j) }), m.fixa ? null : B("✕", "Tirar " + m.nome, () => musica.tira(m.id))))) : null,
      el("div", { class: "ajuste" }, el("label", { htmlFor: "aj-vm", textContent: "Volume" }), o, el("input", { id: "aj-vm", type: "range", min: 0, max: 1, step: 0.01, value: i.vol ?? 0.7, oninput: (e) => {
        const v = +e.target.value;
        o.textContent = Math.round(v * 100) + "%";
        painel.quieto = true;
        muda2((z) => {
          for (const c of caixasMusica()) z.itens.find((q) => q.id === c.id).vol = v;
          z.itens.find((q) => q.id === k).vol = v;
        }, { junta: "vol" + k });
        painel.quieto = false;
        cineSom();
      } }))
    );
  }
  const acha = (c) => mem.e.itens.find((i) => c === "vent" ? /^vent/.test(lib.CAT[i.o]?.classe || "") : lib.CAT[i.o]?.classe === c);
  const casaFaz = { tem: (c) => !!acha(c), liga: (c, on) => {
    const i = acha(c);
    if (i && i.on !== false !== on) {
      toca(lib.CAT[i.o].classe, on);
      muda2((e) => {
        e.itens.find((q) => q.id === i.id).on = on;
      });
    }
  }, luz: (on) => muda2((e) => {
    e.luz.g.forEach((g, i) => {
      if (i < 6) g.on = on && (i === 0 || g.on || i < 3);
    });
    for (const i of e.itens) {
      const c = lib.CAT[i.o];
      if (c?.lm && !/^vent/.test(c.classe || "")) i.on = on;
    }
  }), brilho: (v) => muda2((e) => {
    e.luz.g.forEach((g, i) => {
      if (i < 6) {
        if (i === 0) g.on = true;
        g.int = v;
      }
    });
  }), get cortina() {
    return mem.e.cortina?.o && mem.e.cortina.o !== "sem" && amb.cortina !== false ? (ab) => api.cortinaAbre(ab ? 1 : 0) : null;
  }, musica: (on) => {
    on ? musica.toca() : musica.para();
  }, pula: (d) => musica.proxima(d), volume: (v, mais) => {
    const C2 = caixasMusica();
    muda2((e) => {
      for (const c of C2) {
        const q = e.itens.find((z) => z.id === c.id), x = v ?? (q.vol ?? 0.7) + (mais ? 0.2 : -0.2);
        q.vol = Math.max(0.05, Math.min(1, x));
      }
    });
  }, temMusica: () => true };
  async function pede(k, t) {
    await musica.inicia();
    const [f, r] = entende(t, casaFaz), it = palco.cena.itens.get(k);
    const v02 = musica.cine.mestre;
    if (v02 && musica.tocando) v02.gain.setTargetAtTime(0.05, musica.cine.ac.currentTime, 0.05);
    pede.dito = r;
    pede.q = t;
    if (it) it.falando = true;
    toca("assistente", true);
    const fim = () => {
      if (it) it.falando = false;
      cineSom();
    };
    if (semSom()) setTimeout(fim, 1200);
    else fala(r, { fim });
    if (f) setTimeout(f, 350);
    if (sel === k) escolhe(k);
  }
  function fichaVoz(k) {
    const c = el("input", { type: "text", id: "voz-t", placeholder: "Peça alguma coisa", "aria-label": "Peça alguma coisa para a Alexa", autocomplete: "off", onkeydown: (e) => {
      e.stopPropagation();
      if (e.key === "Enter" && c.value.trim()) pede(k, c.value);
    } });
    return el("div", { class: "saida voz" }, pede.dito ? el("p", { class: "fixa", textContent: "“" + pede.q + "” " + pede.dito }) : null, el("div", { class: "pede" }, c, temOuvido() && !pede.surda ? el("button", { textContent: "Falar", onclick: (e) => {
      const b = e.currentTarget;
      b.textContent = "Ouvindo…";
      ouve((t) => pede(k, t), () => {
        pede.surda = true;
        escolhe(k);
        avisa("Aqui o microfone está bloqueado. Escreva o pedido ou toque num pronto.");
      });
    } }) : null), el("div", { class: "acoes" }, ...PEDIDOS.map((t) => el("button", { textContent: t, onclick: () => pede(k, t) }))));
  }
  const poeSaida = (k, f) => {
    muda2((e) => {
      const q = e.itens.find((z) => z.id === k);
      const n = f([].concat(q.saida || []));
      if (n.length) q.saida = n;
      else delete q.saida;
    });
    cineSom();
  };
  function saidaSom(k, i) {
    const L2 = caixas2(mem.e, lib.CAT), S = [].concat(i.saida || []).filter((s) => L2.some((q) => q.id === s)), o = el("output", { textContent: Math.round((i.vol ?? 0.7) * 100) + "%" });
    return el("div", { class: "saida" }, el("p", { class: "fixa", textContent: L2.length ? "Por onde sai o som" : "O som sai da TV. Ponha uma caixa de som no cômodo para mandar o som para ela." }), L2.length ? el("div", { class: "acoes", role: "group", "aria-label": "Por onde sai o som" }, el("button", { textContent: "Da TV", "aria-pressed": String(!S.length), onclick: () => {
      poeSaida(k, () => []);
      escolhe(k);
    } }), ...L2.map((q) => el("button", { textContent: nomeCx(q, L2), "aria-pressed": String(S.includes(q.id)), onclick: () => {
      const era = S.includes(q.id);
      poeSaida(k, (s) => era ? s.filter((z) => z !== q.id) : [...s.filter((z) => L2.some((y) => y.id === z)), q.id]);
      escolhe(k);
      avisa(era ? "Desconectada: " + q.nome : "Conectada: " + q.nome + ". O som agora sai dela.");
    } }))) : null, el("div", { class: "ajuste" }, el("label", { htmlFor: "aj-vol", textContent: "Volume" }), o, el("input", { id: "aj-vol", type: "range", min: 0, max: 1, step: 0.01, value: i.vol ?? 0.7, oninput: (e) => {
      const v = +e.target.value;
      o.textContent = Math.round(v * 100) + "%";
      painel.quieto = true;
      muda2((z) => {
        z.itens.find((q) => q.id === k).vol = v;
      }, { junta: "vol" + k });
      painel.quieto = false;
      cineSom();
    } })));
  }
  function ligaCaixa(k) {
    const T2 = telas()[0];
    if (!T2) return null;
    const on = [].concat(T2.saida || []).includes(k);
    return el("div", { class: "acoes" }, chave(on ? "Desconectar da TV" : "Conectar à TV", on, () => {
      if (!on && !tocador.som) tocador.comSom(true);
      poeSaida(T2.id, (s) => on ? s.filter((z) => z !== k) : [...s, k]);
      escolhe(k);
      avisa(on ? "O som voltou para a TV." : "Conectada. O som da TV agora sai daqui.");
    }));
  }
  function ajusteLuz(k, i, c) {
    const r = regula(i.o, c);
    if (!r.forca) return el("p", { class: "fixa", textContent: r.txt });
    const poe = (f, j) => {
      painel.quieto = true;
      muda2((e) => {
        f(e.itens.find((q) => q.id === k));
      }, { junta: j + k });
      painel.quieto = false;
    };
    const s = el("output", { textContent: Math.round((i.br ?? 1) * 100) + "%" });
    return el(
      "div",
      { class: "ajuste" },
      el("label", { htmlFor: "aj-br", textContent: "Força da luz" }),
      s,
      el("input", { id: "aj-br", type: "range", min: 0.05, max: 1, step: 0.01, value: i.br ?? 1, oninput: (e) => {
        const v = +e.target.value;
        s.textContent = Math.round(v * 100) + "%";
        poe((q) => {
          q.br = v;
        }, "br");
      } }),
      r.cor ? el("div", { class: "cores", "aria-label": "Cor da luz" }, ...CORES_LED.map(([h, n]) => el("button", { class: "cor", title: n, "aria-label": n, "aria-pressed": String(i.luzc === h), style: { background: h }, onclick: () => {
        poe((q) => {
          q.luzc = h;
        }, "lc" + h);
        escolhe(k);
      } })), el("span", { class: "cor", title: "Outra cor", style: { background: "conic-gradient(#f44,#ff4,#4f8,#4af,#a4f,#f44)" } }, el("input", { type: "color", "aria-label": "Outra cor", value: i.luzc || "#ff8844", oninput: (e) => {
        const v = e.target.value;
        poe((q) => {
          q.luzc = v;
        }, "lc");
      } }))) : null
    );
  }
  const soando = (k) => {
    const i = item(k);
    return !!i && i.on !== false && (telas().some((t) => [].concat(t.saida || []).includes(k)) && tocador.som || musica.tocando && caixasMusica().some((c) => c.id === k));
  };
  function somCaixa(k, quer2 = !soando(k)) {
    muda2((e) => {
      const q = e.itens.find((z) => z.id === k);
      if (quer2) {
        q.on = true;
        q.mus = true;
      } else {
        q.on = false;
        delete q.mus;
      }
    });
    if (quer2) {
      if (semSom()) muda(false);
      if (!musica.tocando) musica.inicia().then(() => musica.toca());
    } else if (musica.tocando && !mem.e.itens.some((q) => q.mus && q.on !== false)) musica.para();
    cineSom();
    if (sel === k) escolhe(k);
  }
  const regDe = (c) => registroDe(c, amb.id);
  function liga_(k) {
    const i = item(k), c = lib.CAT[i.o];
    if (ehSom(c, i.o.split("@")[0])) return somCaixa(k);
    const vai3 = i.on === false;
    toca(c.classe, vai3);
    muda2((e) => {
      const q = e.itens.find((z) => z.id === k);
      q.on = vai3;
      if (c.monta) {
        if (vai3 && q.pose !== c.montado) {
          e.itens = e.itens.filter((z) => !c.monta.includes(z.id));
          q.pose = c.montado;
        }
      }
    });
    escolhe(k);
    if (vai3 && c.pulso) {
      const m = mem;
      clearTimeout(liga_["t" + k]);
      liga_["t" + k] = setTimeout(() => {
        const q = m.e.itens.find((z) => z.id === k);
        if (!q || q.on === false) return;
        m.e = { ...m.e, itens: m.e.itens.map((z) => z.id === k ? { ...z, on: false } : z) };
        if (m === mem) {
          m._avisa("muda");
          if (sel === k) escolhe(k);
        }
      }, c.pulso * 1e3);
    }
  }
  function registro(r) {
    let ab;
    muda2((e) => {
      e.reg = { ...e.reg || {} };
      e.reg[r] = e.reg[r] === 0 ? 1 : 0;
      ab = e.reg[r];
    });
    toca("registro", !!ab);
    avisa((ab ? "Aberto: " : "Fechado: ") + REGISTROS[r].nome.toLowerCase() + ". " + (ab ? "A água voltou." : "Tudo que vem depois dele fica sem água."));
  }
  function fichaReg(k) {
    const r = amb.registros[k], ch = r[0] === "*" ? mem.e.itens.find((i) => lib.CAT[i.o]?.classe === r.slice(1)) : null;
    if (r[0] === "*") {
      if (!ch) return avisa("Esse registro abre o chuveiro, que foi retirado.");
      liga_(ch.id);
      return;
    }
    const d = $("peca"), ab = mem.e.reg?.[r] !== 0, R2 = REGISTROS[r];
    palco.brilha(k);
    d.hidden = false;
    ficha = () => fichaReg(k);
    d.replaceChildren(el("div", { class: "nome" }, el("div", {}, el("b", { textContent: R2.nome }), el("small", { textContent: R2.txt[0].toUpperCase() + R2.txt.slice(1) + "." })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: () => escolhe(null) })), el("div", { class: "acoes" }, chave(ab ? "Fechar o registro" : "Abrir o registro", ab, () => {
      registro(r);
      fichaReg(k);
    }), el("button", { textContent: "Ver a água correndo", onclick: () => {
      if (!rx) raioX();
    } })));
  }
  const noFogo = (e, i) => e.itens.some((q) => q.on !== false && /^(fogao|cooktop)$/.test(lib.CAT[q.o]?.classe || "") && (bocasDe(q) || []).some((b) => b.on && Math.hypot(b.x - i.x, b.z - i.z) < 0.085));
  let vap = null;
  function funciona() {
    const e = comEnergia(hoje ? mem.inicial : mem.e, lib.CAT), L2 = [];
    for (const i of e.itens) {
      const c = lib.CAT[i.o];
      if (!c || i.on === false) continue;
      if (c.classe === "panelafogo" && !noFogo(e, i)) continue;
      L2.push({ id: i.id, classe: i.frio ? "" : c.classe, c });
    }
    vap ||= new Vapor(cv, palco);
    vap.lista(L2);
    const antes = funciona.v;
    const ja2 = new Set(L2.map((l) => l.id));
    if (!antes) funciona.quieto = ja2;
    for (const k of funciona.quieto) if (!ja2.has(k)) funciona.quieto.delete(k);
    funciona.v = 1;
    continua(L2.filter((l) => !funciona.quieto.has(l.id) && somDe(l.c)).slice(0, 5).map((l) => [amb.id + l.id, somDe(l.c)]));
  }
  const temChave = (c) => !!(c.W || c.lm || c.liga || c.classe === "ledtv") && !["carregador"].includes(c.classe);
  const chave = (t, on, f) => el("button", { class: "chave", "data-on": String(on), textContent: t, onclick: f });
  const tira = (k) => {
    const n = lib.CAT[item(k)?.o]?.nome || "a peça", c = mem.e.itens.filter((q) => q.sobre === k).length;
    muda2((e) => {
      e.itens = e.itens.filter((q) => q.id !== k && q.sobre !== k);
    });
    escolhe(null);
    avisa("Saiu: " + n + (c ? `, junto com ${c} ${c > 1 ? "coisas" : "coisa"} que estava${c > 1 ? "m" : ""} em cima` : "") + ". Dá para desfazer.");
  };
  function onde(k, i, mexe) {
    const P = planta();
    if (!P) return null;
    const at2 = P.parede(i), N = amb.paredes, L2 = par0(P, i);
    return el("div", {}, el("div", { class: "acoes", "aria-label": "Em qual parede" }, Object.entries(N).map(([p, t]) => el("button", { textContent: t, "aria-pressed": String(p === at2), onclick: () => {
      const R2 = naParedeEscolhida(planta(), limpa(item(k)), p);
      if (!R2.item) return avisa(`Nessa parede não dá: ${R2.motivo}`);
      mexe((q) => {
        const n = limpa(R2.item);
        delete n.sobre;
        for (const z of ["x", "y", "z", "r", "par"]) q[z] = n[z];
        delete q.sobre;
        delete q.real;
      });
      api.olhaParede(p);
      escolhe(k);
      avisa(R2.contra.length ? "Coloquei, mas não recomendo: " + R2.contra[0].txt : "Boa escolha: nada atrapalha nessa parede.");
    } }))), L2.length ? el("ul", { class: "contra" }, L2.map((m) => el("li", { textContent: m.txt }))) : el("p", { class: "bom", textContent: "Bom lugar: nada atrapalha aqui." }));
  }
  const vaiPorta = (k, x) => {
    let sobe = false;
    muda2((e) => {
      if (x > 0.04 && (amb.atrasCortina || []).includes(k) && e.cortina.o !== "sem" && e.cortina.abre < 0.86) {
        e.cortina.abre = 1;
        sobe = true;
      }
      e.portas[k] = x;
    });
    if (sobe) avisa((lib.CORTINAS[mem.e.cortina.o]?.nome || "A cortina") + " abre primeiro, depois a porta.");
  };
  function fichaPorta(q) {
    escolhe(null);
    const D2 = amb.portas[q], M = mem.e.modelos[q], T2 = lib[D2.T], d = $("peca"), IT = D2.item, X = D2.extra;
    palco.brilha(IT);
    painel.porta = q;
    painel.abre("portas", 1);
    d.hidden = false;
    ficha = () => fichaPorta(q);
    const A = (t, f) => el("button", { textContent: t, onclick: f }), ab = mem.e.portas[q] > 0.04;
    d.replaceChildren(el("div", { class: "nome" }, el("div", {}, el("b", { textContent: D2.nome }), el("small", { textContent: "Modelo: " + (T2[M.o]?.nome || T2.atual.nome) + ". " + (tel?.on ? "" : "Escolha outro abaixo.") })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: () => escolhe(null) })), el("div", { class: "acoes" }, trocaT("portas"), D2.fixa ? null : chave(ab ? "Fechar" : "Abrir", ab, () => {
      vaiPorta(q, ab ? 0 : 1);
      fichaPorta(q);
    }), X ? chave(mem.e.portas[X] > 0.04 ? "Fechar " + D2.extraNome : "Abrir só " + D2.extraNome, mem.e.portas[X] > 0.04, () => {
      vaiPorta(X, mem.e.portas[X] > 0.04 ? 0 : 1);
      fichaPorta(q);
    }) : null, A("Ver de perto", () => {
      const c = palco.centro(IT);
      if (c) cam.focaEm(c.c, 1.1);
    }), M.o !== "atual" || M.c ? A("Voltar a de hoje", () => {
      muda2((e) => {
        e.modelos[q] = { o: "atual", c: null };
      });
      fichaPorta(q);
    }) : null));
  }
  function disj(i) {
    let v;
    muda2((e) => {
      e.disj[i] = e.disj[i] === 0 ? 1 : 0;
      v = e.disj[i];
    });
    toca("disjuntor", !!v);
    avisa((v ? "Ligado: " : "Desligado: ") + CIRC[i].nome + ". " + (v ? "Volta a alimentar " : "Fica sem energia: ") + CIRC[i].o + ".");
    if (rx) medeC();
    else if (amb.S.quadro) fichaQuadro();
  }
  function fichaQuadro() {
    escolhe(null);
    const d = $("peca"), e = mem.e;
    d.hidden = false;
    ficha = fichaQuadro;
    if (painel.at !== "energia") painel.abre("energia", 1);
    const A = (t, f) => el("button", { textContent: t, onclick: f });
    d.replaceChildren(el("div", { class: "nome" }, el("div", {}, el("b", { textContent: "Quadro de luz" }), el("small", { textContent: e.quadro ? "Toque em um disjuntor, no quadro ou na lista." : "A tampa está fechada." })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: () => escolhe(null) })), el("div", { class: "acoes" }, chave(e.quadro ? "Fechar a tampa" : "Abrir a tampa", !!e.quadro, () => {
      muda2((q) => {
        q.quadro = q.quadro ? 0 : 1;
      });
      fichaQuadro();
    }), A("Ver de perto", () => {
      const q = amb.S.quadro, x = q?.x || 0;
      if (!q || !palco.centro("quadro")) return;
      const n = { fun: [0, 1], tras: [0, -1], esq: [1, 0], dir: [-1, 0] }[q.parede || "esq"];
      cam.olha([x + n[0] * 0.62, q.y, q.z + n[1] * 0.62], [x, q.y, q.z]);
    }), A("Ver a energia correndo", () => {
      if (!rx) raioX();
    }), e.disj.some((x) => x === 0) ? A("Ligar tudo", () => {
      muda2((q) => {
        q.disj = q.disj.map(() => 1);
      });
      fichaQuadro();
    }) : null));
  }
  const trocaT = (k) => tel?.on ? el("button", { textContent: "Trocar modelo", onclick: () => tel.abre(k) }) : null;
  function fichaParede(k) {
    const d = $("peca");
    d.hidden = false;
    ficha = null;
    d.replaceChildren(el("div", { class: "nome" }, el("div", {}, el("b", { textContent: "Parede: " + (amb.paredes[k] || "").toLowerCase() }), el("small", { textContent: lib.PAREDES[mem.e.paredes[k]?.o]?.nome || "Como é hoje" })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: () => escolhe(null) })), el("div", { class: "acoes" }, el("button", { textContent: "Trocar acabamento", onclick: () => tel.abre("paredes") })));
  }
  const botCort = (f) => {
    const o = mem.e.cortina.o, P = /^(rolo|lamina)/.test(o), a = mem.e.cortina.abre, B = (t, x) => chave(t, x > 0, () => {
      api.cortinaAbre(x);
      f();
    });
    return [a < 0.99 ? B(P ? "Subir" : "Abrir", 1) : null, a > 0.01 ? B(P ? "Baixar" : "Fechar", 0) : null, /^lamina/.test(o) && Math.abs(a - 0.22) > 0.01 ? B("Girar as lâminas", 0.22) : null].filter(Boolean);
  };
  function fichaFixa(k) {
    escolhe(null);
    const D2 = { painel: { T: lib.PAINEIS, v: (e) => e.painel, g: 4, n: "Painel", fora: "sem" }, cortina: { T: lib.CORTINAS, v: (e) => e.cortina, g: 3, n: "Cortina", fora: "sem" }, teto: { T: lib.TETOS, v: (e) => e.teto, g: 0, n: "Teto" } }[k], d = $("peca"), g = mem.e.luz.g[D2.g], o = D2.v(mem.e).o;
    palco.brilha(k);
    d.hidden = false;
    const A = (t, f) => el("button", { textContent: t, onclick: f });
    d.replaceChildren(el("div", { class: "nome" }, el("div", {}, el("b", { textContent: D2.T[o]?.nome || D2.n }), el("small", { textContent: tel?.on ? "" : k === "painel" ? "Troque nos modelos abaixo ou remova e use só a parede." : "Escolha outro modelo abaixo." })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: () => escolhe(null) })), el("div", { class: "acoes" }, trocaT(k), ...k === "cortina" && o !== "sem" ? botCort(() => fichaFixa(k)) : [], api.gruposEmUso().has(D2.g) ? chave(g.on ? "Apagar a luz" : "Acender a luz", g.on, () => {
      muda2((e) => {
        e.luz.g[D2.g].on = !e.luz.g[D2.g].on;
      });
      fichaFixa(k);
    }) : null, D2.fora && o !== D2.fora ? A("Remover", () => {
      api.estrutura(k, (q) => {
        q.o = D2.fora;
        q.c = null;
      });
      escolhe(null);
    }) : null, o !== "atual" ? A("Voltar o de hoje", () => {
      api.estrutura(k, (q) => {
        q.o = "atual";
        q.c = null;
      });
      fichaFixa(k);
    }) : null));
  }
  function acomoda(e, parte, era) {
    const P0 = () => new Planta(proj, e, lib.CAT, ex);
    const fora = [];
    if (parte === "painel" && e.painel.o !== era.painel.o) {
      const volta = e.painel.o === "atual";
      for (const i of [...e.itens]) {
        const c = lib.CAT[i.o];
        if (!c) continue;
        const tr = (n) => {
          const q = e.itens.findIndex((z) => z.id === i.id);
          if (n) e.itens[q] = limpa(n);
          else {
            e.itens.splice(q, 1);
            fora.push(i.id);
          }
        };
        if (c.preso === "painel" && !volta) {
          tr(null);
          continue;
        }
        const P = P0();
        if (i.sobre === "painel") tr(P.painel ? P.ajusta({ ...i, real: void 0 }, { perto: i }) : null);
        else if (c.apoio === "parede" && P.parede(i) === "fun") {
          const n = P.naParede(i, "fun", i.x, i.y);
          tr(P.testa(n).ok ? n : P.ajusta(n, { perto: n }) || null);
        }
      }
    }
    if (parte !== "painel") {
      for (const i of [...e.itens]) {
        const c = lib.CAT[i.o];
        if (!c || c.apoio !== "teto" && c.apoio !== "parede" || i.real) continue;
        const P = P0(), n = c.apoio === "teto" ? { ...i, y: P.tetoEm(i.z) } : i;
        const q = e.itens.findIndex((z) => z.id === i.id);
        if (P.testa(n).ok) {
          e.itens[q] = n;
          continue;
        }
        const a = P.ajusta(n, { perto: n });
        if (a) e.itens[q] = limpa(a);
        else {
          e.itens.splice(q, 1);
          fora.push(i.id);
        }
      }
    }
    return fora.length ? `${fora.length} ${fora.length > 1 ? "coisas saíram" : "coisa saiu"} junto porque ficava${fora.length > 1 ? "m" : ""} ali. Desfazer traz tudo de volta.` : "";
  }
  const api = {
    muda: muda2,
    vaiPorta,
    disj: (i) => disj(i),
    raioX: () => raioX(),
    mapa: () => mapaCasa(),
    agua: () => mapaAgua(),
    cortinaAbre: (x, o) => {
      let f = false;
      muda2((e) => {
        e.cortina.abre = x;
        if (x < 0.86) {
          for (const k of amb.atrasCortina || []) if (e.portas[k] > 0.04) {
            e.portas[k] = 0;
            f = true;
          }
        }
      }, o);
      if (f) avisa("Fechei a porta de alumínio antes de baixar.");
    },
    estrutura: (k, f) => {
      let t = "";
      muda2((e) => {
        const era = copia(e);
        f(e[k]);
        t = acomoda(e, k, era);
      });
      if (t) avisa(t);
    },
    temChave,
    trocando: () => troca && item(troca) ? lib.CAT[item(troca).o]?.nome || troca : null,
    gruposEmUso: () => /* @__PURE__ */ new Set([...amb.gruposFixos || [0, 3, 6, 7], ...palco.cena.luzes().map((l) => l.g0 ?? l.g)]),
    vista: (n) => {
      const v = (proj.vistas || []).find((v2) => v2.nome === n);
      if (v) cam.olha(v.p, v.a);
    },
    olhaParede: (k) => {
      const m = [proj.W / 2, 1.25, proj.D / 2], a = { fun: [proj.W / 2, 1.2, 0], dir: [proj.W, 1.2, proj.D / 2], tras: [proj.W / 2, 1.2, proj.D], esq: [0, 1.2, proj.D / 2] }[k];
      cam.olha([m[0] + (m[0] - a[0]) * 0.8, 1.45, m[2] + (m[2] - a[2]) * 0.8], a);
    },
    // escolheu na galeria (toque) ou soltou em cima da cena (arrastar): troca o que for do mesmo tipo, senão acha o lugar
    poe: (o, { sobre = null, alvo = null } = {}) => {
      const c = lib.CAT[o], P = planta(), velho = sobre && item(sobre) || troca && item(troca) || null;
      let r;
      if (!velho && !alvo && c.apoio === "parede" && !c.lugares) {
        const pr = paredes(P, { id: novoId(o), o, r: 0, x: proj.W / 2, z: proj.D / 2, c: null }).filter((q) => q.item).map((q) => ({ ...q, v: q.v - (q.par === "fun" && P.painel && c.classe === "tv" ? 3 : 0) })).sort((a, b) => a.v - b.v)[0];
        if (pr) {
          const n = { ...limpa(pr.item), o };
          r = { itens: [...mem.e.itens, n], item: n, saiu: [], guardou: [], porque: "Coloquei na " + pr.nome + (pr.contra.length ? ". " + pr.contra[0].txt : ", o melhor lugar.") };
        }
      }
      r ||= coloca(proj, mem.e, lib.CAT, ex, o, { id: velho?.id || novoId(o), velho, alvo });
      if (r.erro) return avisa(r.erro);
      const nv = copia(r.itens);
      muda2((e) => {
        e.itens = nv;
      });
      troca = null;
      const L2 = [];
      if (r.saiu.length) L2.push("Saiu: " + r.saiu.slice(0, 3).join(", ") + (r.saiu.length > 3 ? ` e mais ${r.saiu.length - 3}` : ""));
      if (r.guardou.length) L2.push(`${r.guardou.length} ${r.guardou.length > 1 ? "objetos ficaram guardados" : "objeto ficou guardado"} por falta de apoio`);
      if (L2.length) avisa(L2.join(". ") + ". Dá para desfazer.");
      else if (r.porque) avisa(r.porque);
      setTimeout(() => {
        escolhe(r.item.id);
        if (ehSom(c, o.split("@")[0]) && item(r.item.id) && !soando(r.item.id)) somCaixa(r.item.id, true);
      }, 60);
    },
    // enquanto arrasta da galeria: acende o que vai ser trocado
    sobreCena: (o, x, y) => {
      const q = $("palco").getBoundingClientRect(), dentro = x > q.left && x < q.right && y > q.top && y < q.bottom && !document.elementFromPoint(x, y)?.closest?.("#doca");
      if (!dentro) {
        palco.brilha("");
        return null;
      }
      const b = palco.bate(...cam._nd(x, y)), c = lib.CAT[o], t = b && item(b.chave), pode = t && mesmaVez(c, lib.CAT[t.o]);
      palco.brilha(pode ? b.chave : "");
      return { b, sobre: pode ? b.chave : null };
    },
    solta: (o, x, y) => {
      const h = api.sobreCena(o, x, y);
      palco.brilha("");
      if (!h) return;
      troca = null;
      if (h.sobre) return api.poe(o, { sobre: h.sobre });
      api.poe(o, h.b ? { alvo: { x: h.b.p.x, y: h.b.p.y, z: h.b.p.z } } : {});
    },
    pisoCasa: () => {
      const p = copia(mem.e.piso);
      for (const c of COMODOS) {
        if (c.id === amb.id) continue;
        const m = mems.get(c.id);
        if (m) m.e = { ...m.e, piso: p };
        else casa.piso[c.id] = p;
      }
      guardaCasa();
      avisa("Pronto: este piso foi para todos os cômodos da casa.");
    },
    casaToda: (at2) => {
      const im = ABERTO.im, id = /(sg_\w+)/.exec(String(at2).split("~").slice(0, 2).join(" "))?.[1];
      if (!im?.reforma || !id || im.reforma.acab === id) return null;
      return async () => {
        avisa("Vestindo a casa inteira com este projeto.");
        const { vesteCasa } = await import("./reforma.js"), n = vesteCasa(im, id);
        if (n) await abreImovel(n, amb.comodo || amb.id.split(".").pop());
      };
    },
    estilo: (s) => {
      if (cel || semPlaca) {
        L?.poupa();
        faxina(quartos, 8e3);
        if (semPlaca) {
          clearTimeout(tFax);
          let n = 0;
          const f = () => {
            if (palco.fazendo > 0 || palco.montando || cam.rumo) {
              if (++n < 20) tFax = setTimeout(f, 3e3);
              return;
            }
            while (faxina(quartos, 6e3)) ;
          };
          tFax = setTimeout(f, 9e3);
        }
      }
      muda2((e) => ({ ...mescla(e, s.estado), itens: copia(s.estado.itens || e.itens), eletrica: copia(s.estado.eletrica || {}), estilo: s.id }));
      mem.ja();
      escolhe(null);
      avisa(s.frase);
    },
    analisa: () => {
      if (!amb.analisa) return null;
      try {
        const k = JSON.stringify(mem.e);
        if (an?.k !== k) an = { k, r: amb.analisa(proj, mem.e, lib.CAT, ex) };
        return an.r;
      } catch (e) {
        console.error(e);
        return null;
      }
    },
    arruma: () => {
      const n = amb.arruma?.(proj, mem.e, lib.CAT, ex);
      if (!n) return;
      const a = amb.analisa(proj, mem.e, lib.CAT, ex).nota, b = amb.analisa(proj, n, lib.CAT, ex).nota;
      if (b <= a + 0.5) return avisa("Do jeito que está já é a melhor arrumação que encontrei com essas peças.");
      muda2(() => n);
      avisa(`Arrumei: a nota foi de ${Math.round(a)} para ${Math.round(b)}. Dá para desfazer.`);
    },
    corrige: (d) => {
      const n = d.corrige(mem.e);
      if (!n || n === mem.e) return avisa("Não achei um lugar melhor com o espaço que sobra.");
      muda2(() => copia(n));
    },
    mostra: (k) => {
      const q = palco.centro(k);
      if (q) {
        cam.focaEm(q.c, 1.2);
        if (item(k)) escolhe(k);
      }
    }
  };
  const mini = await fetch("thumb/indice.json").then((r) => r.ok ? r.json() : null).catch(() => null);
  const painel = new Painel({ abas: $("abas"), corpo: $("corpo"), mem, lib, api, mini, amb });
  const botoes = () => {
    $("b-desfaz").disabled = !mem.voltas.length;
    $("b-refaz").disabled = !mem.idas.length;
  };
  ouvem.add((e, q) => {
    if (JSON.stringify(casa.disj) !== JSON.stringify(e.disj)) {
      casa.disj = [...e.disj];
      guardaCasa();
    }
    if (JSON.stringify(casa.reg) !== JSON.stringify(e.reg || null)) {
      casa.reg = e.reg ? { ...e.reg } : null;
      guardaCasa();
    }
    pronta(e, true);
    palco.aplica(e, { luz: luzDe(e) });
    funciona();
    cineSom();
    botoes();
    espelha(e);
    if (!painel.quieto) painel.pinta();
    if (q !== "muda") {
      if (sel) escolhe(item(sel) ? sel : null);
      else if (ficha) ficha();
    }
  });
  $("b-desfaz").onclick = () => mem.desfaz();
  $("b-refaz").onclick = () => mem.refaz();
  $("b-antes").onclick = () => {
    const rf = ABERTO.im?.reforma;
    if (rf) {
      const u = ABERTO.im;
      abreImovel(rf.de ? pega(rf.de) : null, amb.id).then(() => {
        ultima = u;
        bAntes();
      });
      return;
    }
    if (ultima) {
      const u = ultima;
      ultima = null;
      abreImovel(u, amb.id);
      return;
    }
    hoje = !hoje;
    escolhe(null);
    $("b-antes").setAttribute("aria-pressed", String(hoje));
    pronta(hoje ? mem.inicial : mem.e, true);
    palco.aplica(hoje ? mem.inicial : mem.e, { luz: luzDe(hoje ? mem.inicial : mem.e) });
    avisa(hoje ? amb.gerado ? "O cômodo como está nas medidas. Toque de novo para voltar ao seu projeto." : "Assim é hoje. Toque de novo para voltar ao seu projeto." : "Seu projeto.");
  };
  const app = $("app"), doca = $("doca"), bC = $("b-cheia");
  const guardaD = (v) => {
    try {
      localStorage.setItem("casa-doca", v);
    } catch {
    }
  };
  const painelAberto = (v) => {
    app.classList.toggle("livre", !v);
    $("puxa").setAttribute("aria-expanded", String(v));
    $("puxa").setAttribute("aria-label", v ? "Esconder as opções" : "Mostrar as opções");
    guardaD(v ? 1 : 0);
  };
  $("puxa").onclick = () => painelAberto(app.classList.contains("livre"));
  {
    let y0 = null;
    const p = $("puxa");
    p.addEventListener("pointerdown", (e) => {
      y0 = e.clientY;
    });
    addEventListener("pointerup", (e) => {
      if (y0 === null) return;
      const d = e.clientY - y0;
      y0 = null;
      if (Math.abs(d) > 24) painelAberto(d < 0);
    });
  }
  $("abas").addEventListener("click", () => {
    if (app.classList.contains("livre")) painelAberto(true);
  });
  const so = (v) => {
    bC.setAttribute("aria-pressed", String(v));
    bC.setAttribute("aria-label", v ? "Sair da tela cheia" : "Tela cheia");
    app.classList.toggle("so", v);
    if (v) avisa("Só a cena. Toque no botão do canto para voltar.");
  };
  const emCheia = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  bC.onclick = async () => {
    if (window.programa) {
      const v2 = await window.programa.cheia();
      so(v2);
      return;
    }
    const v = !emCheia() && bC.getAttribute("aria-pressed") !== "true";
    try {
      if (v) await (document.documentElement.requestFullscreen?.({ navigationUI: "hide" }) || document.documentElement.webkitRequestFullscreen?.());
      else if (emCheia()) await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
    } catch {
    }
    so(v);
  };
  document.addEventListener("fullscreenchange", () => {
    if (!emCheia() && bC.getAttribute("aria-pressed") === "true") so(false);
  });
  new ResizeObserver(() => app.style.setProperty("--doca", (getComputedStyle(doca).position === "absolute" ? doca.offsetHeight : 0) + "px")).observe(doca);
  try {
    if (localStorage.getItem("casa-doca") === "0") painelAberto(false);
  } catch {
  }
  const vistas = () => $("vistas").replaceChildren(...(proj.vistas || []).map((v) => el("button", { textContent: v.nome, onclick: () => cam.olha(v.p, v.a) })), el("button", { textContent: "Girar 360°", onclick: () => cam.volta360(!cam.passeio) }));
  vistas();
  const bV = el("button", { id: "b-vistas", "aria-expanded": "false", "aria-label": "Posições da câmera", onclick: () => {
    const v = $("vistas").hidden;
    $("vistas").hidden = !v;
    bV.setAttribute("aria-expanded", String(v));
  } });
  bV.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/></svg>';
  const marcaC = () => $("comodos").replaceChildren(...COMODOS.map((c) => el("button", { textContent: c.nome, "aria-pressed": String(c.id === amb.id), onclick: () => vaiPara(c.id) })), bV);
  let indo = false, tira_ = null;
  const quadroJa = () => new Promise((ok) => {
    tira_ = ok;
  });
  function ofereceIr(id) {
    const d = $("peca"), c = COMODOS.find((q) => q.id === id);
    d.hidden = false;
    ficha = null;
    d.replaceChildren(el("div", { class: "nome" }, el("div", {}, el("b", { textContent: c.nome }), el("small", { textContent: "Esse é outro cômodo da casa." })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: () => escolhe(null) })), el("div", { class: "acoes" }, el("button", { textContent: "Entrar", onclick: () => vaiPara(id) })));
  }
  let passa = null, uiVelha = 0;
  function juntaPortas(de, e, R2, m) {
    let n = null;
    const poe = () => n ||= copia(m);
    for (const p of de.rd.portas) {
      if (p.R !== R2 || !p.kA || !p.kB) continue;
      const v = e.portas?.[p.kA];
      if (v != null && m.portas?.[p.kB] !== v) (poe().portas ||= {})[p.kB] = v;
      const a = e.modelos?.[p.kA], b = m.modelos?.[p.kB];
      if (a && b && (a.o !== b.o || a.c !== b.c) && R2.lib_(p.kB)?.[a.o]) (poe().modelos ||= {})[p.kB] = { ...a };
      if (v > 0.04 && (R2.amb.atrasCortina || []).includes(p.kB) && m.cortina && m.cortina.o !== "sem" && m.cortina.abre < 0.86) poe().cortina = { ...m.cortina, abre: 1 };
    }
    return n;
  }
  function espelha(e) {
    for (const R2 of quartos.values()) {
      if (R2 === at || !R2.palco.estado) continue;
      const m0 = R2.mem.e;
      let m = m0, so2 = true;
      const p = juntaPortas(at, e, R2, m);
      if (p) {
        so2 = JSON.stringify(p.modelos) === JSON.stringify(m.modelos) && p.cortina?.abre === m.cortina?.abre;
        m = p;
      }
      if (e.disj && m.disj?.length === e.disj.length && e.disj.some((v, i) => v !== m.disj[i])) {
        m = { ...m, disj: [...e.disj] };
        so2 = false;
      }
      if (e.reg && JSON.stringify(e.reg) !== JSON.stringify(m.reg)) {
        m = { ...m, reg: { ...e.reg } };
        so2 = false;
      }
      if (casa.piso[R2.id]) {
        m = { ...m, piso: casa.piso[R2.id] };
        delete casa.piso[R2.id];
        guardaCasa();
        so2 = false;
      }
      if (m === m0) continue;
      R2.mem.e = m;
      R2.mem.guarda?.();
      if (so2) R2.palco.portaJunto(m);
      else R2.palco.aplica(m).then(() => escondeFalsos(R2, quartos)).catch(console.error);
    }
    clearTimeout(espelha.t);
    espelha.t = setTimeout(() => {
      for (const R2 of quartos.values()) if (R2 !== at && R2.rd.pronta) luzDoVizinho(R2, quartos);
    }, 350);
  }
  const respiro = () => new Promise((k) => {
    let ja2 = false;
    const f = () => {
      if (!ja2) {
        ja2 = true;
        k();
      }
    };
    requestAnimationFrame(() => setTimeout(f, 0));
    setTimeout(f, 90);
  });
  const comPressa = /* @__PURE__ */ new Set();
  let urge = null;
  const ergue = (id, prog_) => {
    const era = versaoCasa;
    let R2 = quartos.get(id);
    if (R2?.vem) return R2.vem;
    const vem = (async () => {
      const a = await carrega(id);
      if (era !== versaoCasa) return null;
      R2 = quartos.get(id) || poeQuarto(a, memDe(a), new Palco(null, a, { irmao: at.palco, celular: cel }));
      R2.vem = vem;
      R2.lib_ = (k) => a.lib[a.portas[k]?.cat || a.portas[k]?.T] || null;
      adianta(R2.mem.e);
      const e0 = R2.mem.e;
      await R2.palco.inicia(R2.mem.e, prog_ || (() => {
      }), { luz: () => luzDe(e0) });
      if (era !== versaoCasa) return null;
      const jaLuz = !!R2.rd.luz.chegada?.pronta;
      for (const Q2 of quartos.values()) if (Q2 !== R2 && Q2.rd.pronta) ligaVaos(R2, Q2);
      {
        const p = juntaPortas(at, at.mem.e, R2, R2.mem.e);
        if (p) {
          R2.mem.e = p;
          R2.palco.portaJunto(p);
          R2.palco.ab.ja?.(p.portas);
          R2.palco.cena.pede("alta");
          await respiro();
          await respiro();
        }
      }
      const t02 = performance.now();
      while (era === versaoCasa && !prog_ && !jaLuz && (comPressa.has(id) ? !R2.rd.luz.chegada && performance.now() - t02 < 2e4 : (R2.rd.luz.ocupado || !R2.rd.luz.chegada?.fim) && performance.now() - t02 < 12e4)) await respiro();
      if (era !== versaoCasa) return null;
      return R2;
    })();
    if (R2) R2.vem = vem;
    return vem;
  };
  async function mostraQuarto(R2) {
    if (!R2 || R2.rd.pronta) return;
    const era = versaoCasa, apressado = () => urge === R2.amb.id, calmo = async () => {
      while (era === versaoCasa && !apressado() && (urge || cam.andando || performance.now() - (L?.ultMov || -1e9) < 250 || L?.passos && rd.am < 4)) await respiro();
    };
    if (L) {
      const pula = () => quer === R2.amb.id, g = L._aquece(R2.rd, pula);
      while (!g.next().done) {
        await respiro();
        await calmo();
        if (era !== versaoCasa) return;
      }
      if (pula()) R2.rd.crua = true;
      else while (R2.rd.cuboSujo > 0) {
        rd._cubo(1, R2.rd);
        rd.r.setRenderTarget(null);
        await respiro();
        if (era !== versaoCasa) return;
      }
    }
    R2.rd.pronta = true;
    for (const Q2 of quartos.values()) if (Q2 !== R2 && Q2.rd.pronta && !R2.rd.portas.some((p) => p.para === Q2.rd)) ligaVaos(R2, Q2);
    {
      const p = juntaPortas(at, at.mem.e, R2, R2.mem.e);
      if (p) {
        R2.mem.e = p;
        R2.palco.portaJunto(p);
      }
    }
    for (const Q2 of quartos.values()) if (Q2.rd.pronta) {
      escondeFalsos(Q2, quartos);
      luzDoVizinho(Q2, quartos);
    }
    rd.situa();
    rd.mudou = true;
    marcaC();
  }
  function assume(R2) {
    const de = at;
    de.rd.crua = false;
    if (rx) {
      raioX();
      voltaRx = true;
    }
    escolhe(null);
    peg = null;
    if (hoje) {
      hoje = false;
      $("b-antes").setAttribute("aria-pressed", "false");
      de.palco.aplica(de.mem.e);
    }
    rd.ativa(R2.rd);
    rd.palcoAt = R2.palco;
    at = R2;
    amb = R2.amb;
    ({ proj, lib } = amb);
    ex = exDe(lib);
    Object.assign(NOMEP, amb.nomesP);
    mem = R2.mem;
    an = null;
    troca = null;
    saidaDe = amb.id;
    funciona.v = 0;
  }
  let voltaRx = false;
  const telaNova = () => {
    clearTimeout(uiVelha);
    uiVelha = 0;
    painel.entra(amb, mem);
    vistas();
    marcaC();
    botoes();
    bAntes();
    funciona();
    cineSom();
    tel?.entrou?.();
    if (voltaRx) {
      voltaRx = false;
      if (!rx) raioX();
    }
  };
  function atravessa(id) {
    const R2 = quartos.get(id);
    if (!R2?.rd.pronta) {
      comPressa.add(id);
      urge = id;
      avisaIndo(id);
      ergue(id).then(mostraQuarto).catch((e) => {
        console.error(e);
        avisa("Não consegui abrir esse cômodo agora.");
      }).then(() => {
        if (urge === id) urge = null;
        $("indo").hidden = true;
      });
      return;
    }
    const M = entre(at.rd, R2.rd, new Matrix4());
    assume(R2);
    cam.mudaSala(M, R2.sala, R2.corpo);
    if (L) L.mudaSala(M);
    else {
      rd.mudou = true;
      rd.am = 0;
      rd.pos.hist = 0;
    }
    const t02 = performance.now(), ui = () => {
      if ((cam.rumo || cam.vel?.lengthSq() > 0) && performance.now() - t02 < 1500) uiVelha = setTimeout(ui, 120);
      else telaNova();
    };
    clearTimeout(uiVelha);
    uiVelha = setTimeout(ui, 160);
    antecipa();
  }
  document.addEventListener("pointerdown", (e) => {
    if (uiVelha && e.target !== cv) telaNova();
  }, true);
  const avisaIndo = (id) => {
    let d = $("indo");
    if (!d) {
      d = el("div", { id: "indo", role: "status" });
      $("palco").append(d);
    }
    d.textContent = "Abrindo: " + COMODOS.find((c) => c.id === id).nome;
    d.hidden = false;
  };
  let quer = null;
  async function vaiPara(id, { novo = false } = {}) {
    if (novo) return abreCasa(id);
    if (indo || id === amb.id) return;
    quer = id;
    let R2 = quartos.get(id);
    if (!R2?.rd.pronta) {
      comPressa.add(id);
      urge = id;
      avisaIndo(id);
      try {
        R2 = await ergue(id);
        await mostraQuarto(R2);
      } catch (e) {
        console.error(e);
        avisa("Não consegui abrir esse cômodo agora.");
      }
      if (urge === id) urge = null;
      $("indo").hidden = true;
      if (!R2?.rd.pronta || quer !== id || id === amb.id) return;
    }
    quer = null;
    const de = at, v = R2.amb.entradas?.[de.id] || R2.amb.proj.vistas[0], M = entre(at.rd, R2.rd, new Matrix4());
    assume(R2);
    cam.rumo = null;
    cam.vel?.set(0, 0, 0);
    cam.mudaSala(M, R2.sala, R2.corpo);
    if (L) {
      L.seguraTela();
      L.trocando = false;
      L.mudaSala(M);
      L.larga();
      L.k = 1;
      L.modo = "foto";
      L.salto = true;
      rd.mudou = true;
    } else {
      rd.mudou = true;
      rd.am = 0;
      rd.pos.hist = 0;
    }
    cam.olha(v.p, v.a, { ja: true });
    if (L) pronta(mem.e, "ja").then((ok) => {
      L.trocando = false;
    }).catch(() => {
      L.trocando = false;
    });
    telaNova();
    antecipa();
  }
  let versaoCasa = 0;
  async function abreCasa(id, onde2 = null) {
    if (indo) return;
    indo = true;
    versaoCasa++;
    escolhe(null);
    const seg = !onde2 && L?.seguraTela();
    if (!seg && !onde2) await quadroJa();
    const veu = $("veu");
    veu.classList.toggle("vivo", !!seg);
    veu.classList.remove("sai", "passo");
    veu.hidden = false;
    if (!onde2) $("veu-t").textContent = "Abrindo: " + COMODOS.find((c) => c.id === id).nome;
    const velhos = [...quartos.values()];
    quartos.clear();
    try {
      const a = await carrega(id), R2 = poeQuarto(a, memDe(a), new Palco(null, a, { irmao: at.palco, celular: cel }));
      R2.lib_ = (k) => a.lib[a.portas[k]?.cat || a.portas[k]?.T] || null;
      assume(R2);
      cam.sala = R2.sala;
      cam.corpo = R2.corpo;
      for (const q of velhos) q.palco.fecha();
      L?.larga();
      const v = onde2 || a.proj.vistas[0];
      cam.rumo = null;
      cam.olha(v.p, v.a, { ja: true });
      cam.quadro(1e-3);
      telaNova();
      $("menu").hidden = true;
      let ja2 = false;
      const abre3 = () => {
        ja2 = true;
        veu.classList.add("sai");
      };
      if (L) L.quieta = !prontas[marca(mem.e)];
      adianta(mem.e);
      const pm = R2.palco.inicia(mem.e, (q, t) => {
        $("veu-b").style.width = Math.round(q * 100) + "%";
      }, { luz: () => luzDe(mem.e) });
      R2.vem = pm.then(() => R2);
      if (L) pronta(mem.e, seg ? "ja" : false).then((ok) => {
        L.trocando = false;
        if (ok) abre3();
      });
      try {
        await pm;
      } finally {
        if (L) L.quieta = false;
      }
      R2.rd.pronta = true;
      const t02 = performance.now();
      await new Promise((ok) => {
        const e = () => ja2 || (L ? L.completa > 0 || !rd.luz.ocupado && rd.am >= 1 && !L.pend && L.modo === "foto" && L.k >= 1 && palco.luzes1 >= 1 : palco.luzes1 >= 1) || performance.now() - t02 > (L ? 25e3 : 9e3) ? ok() : setTimeout(e, 50);
        e();
      });
    } catch (e) {
      console.error(e);
      if (L) L.trocando = false;
      avisa("Não consegui abrir esse cômodo agora.");
    }
    funciona.v = 0;
    funciona();
    veu.classList.add("sai");
    setTimeout(() => {
      if (veu.classList.contains("sai")) veu.hidden = true;
    }, 750);
    indo = false;
    cineSom();
    antecipa();
  }
  let ant = 0, montando = false;
  function antecipa(espera = 600) {
    clearTimeout(ant);
    ant = setTimeout(montaCasa, espera);
  }
  let LIM = limite(cel, semPlaca), tFax = 0;
  const pesos = /* @__PURE__ */ new Map();
  const valor = (id, perto_) => {
    if (id === at.id) return 3;
    const R2 = quartos.get(id);
    if (R2?.rd.pronta && at.rd.portas.some((p) => p.para === R2.rd && !p.tapada())) return 2;
    if (!perto_.has(id)) return 0;
    const v = (at.sala.vaos || []).find((v2) => v2.para === id);
    return v && (!v.porta || (mem.e.portas?.[v.porta] ?? 1) > 0.04) ? 2 : 1;
  };
  const naVista = (id) => {
    const v = (at.sala.vaos || []).find((v2) => v2.para === id);
    if (!v) return -2;
    const { W, D: D2 } = proj, u = (v.a + v.b) / 2, q = v.parede === "fun" ? [u, 0] : v.parede === "tras" ? [u, D2] : v.parede === "esq" ? [0, u] : [W, u], d = cam._dir(), x = q[0] - cam.pv.x, z = q[1] - cam.pv.z;
    return (d.x * x + d.z * z) / (Math.hypot(x, z) || 1);
  };
  function cabe(id, perto_) {
    if (LIM === Infinity) return true;
    const P = pesa(quartos);
    for (const [k, v] of P.por) pesos.set(k, v);
    let falta = P.total + (pesos.get(id) || 150) - LIM;
    if (falta <= 0) return true;
    const V2 = valor(id, perto_), S = [...quartos.values()].filter((R2) => R2 !== at && R2.rd.pronta && valor(R2.id, perto_) < V2).sort((a, b) => valor(a.id, perto_) - valor(b.id, perto_));
    if (S.reduce((s, R2) => s + (pesos.get(R2.id) || 0), 0) < falta && V2 < 2) return false;
    for (const R2 of S) {
      if (falta <= 0) break;
      falta -= pesos.get(R2.id) || 0;
      quartos.delete(R2.id);
      R2.palco.fecha();
    }
    for (const Q2 of quartos.values()) if (Q2.rd.pronta) escondeFalsos(Q2, quartos);
    rd.mudou = true;
    while (faxina(quartos)) ;
    return falta <= 0 || V2 === 2 && !quartos.has(id) && falta < LIM * 0.15;
  }
  setInterval(() => {
    if (!montando && !indo && !cam.andando) {
      faxina(quartos);
      if ((cel || semPlaca) && performance.now() - (L?.ultMov || 0) > 15e3) L?.poupa();
    }
  }, 2e4);
  async function montaCasa() {
    if (montando) return;
    montando = true;
    const era = versaoCasa, nao = /* @__PURE__ */ new Set();
    try {
      for (; ; ) {
        const perto_ = new Set((at.sala.vaos || []).map((v) => v.para).filter(Boolean));
        const L_ = [...perto_, ...LIM < Infinity ? [] : COMODOS.map((c) => c.id)].filter((i) => !quartos.get(i)?.rd.pronta && !falhou.has(i) && !nao.has(i)), id = L_.sort((a, b) => valor(b, perto_) - valor(a, perto_) || naVista(b) - naVista(a))[0];
        if (!id || era !== versaoCasa) break;
        if (!quartos.has(id) && !comPressa.has(id) && !cabe(id, perto_)) {
          nao.add(id);
          continue;
        }
        while (rd.am < 2 && L && !L.completa && era === versaoCasa) await respiro();
        try {
          await mostraQuarto(await ergue(id));
          if (!quartos.get(id)?.rd.pronta && era === versaoCasa) falhou.add(id);
        } catch (e) {
          console.error(id, e);
          falhou.add(id);
        }
      }
    } finally {
      montando = false;
    }
    if (era !== versaoCasa) antecipa();
  }
  const falhou = /* @__PURE__ */ new Set();
  at.lib_ = /* @__PURE__ */ ((a) => (k) => a.lib[a.portas[k]?.cat || a.portas[k]?.T] || null)(amb);
  cam.sala = at.sala;
  cam.corpo = at.corpo;
  direcional(cam, $("comodos").parentNode);
  let saidaDe = amb.id;
  marcaC();
  $("b-amplo").onclick = () => {
    const v = cam.ampA <= 0.5;
    cam.fixo = v;
    cam.amplia(v ? 1 : 0);
  };
  for (const n of ["gesturestart", "gesturechange", "dblclick"]) document.addEventListener(n, (e) => e.preventDefault(), { passive: false });
  let uT = 0;
  document.addEventListener("touchend", (e) => {
    const t = e.timeStamp;
    if (t - uT < 320 && e.cancelable && !e.target.closest?.("input,textarea,select,button,a,label")) e.preventDefault();
    uT = t;
  }, { passive: false });
  tel = telefone({ app, painel, cam, palco, vaiPara, comodos: () => COMODOS, amb: () => amb, reforma: () => $("b-ref").click(), escolhe, avisa, volta360: () => cam.volta360(!cam.passeio) });
  let ultima = null;
  const bAntes = () => {
    $("b-antes").textContent = ultima && !ABERTO.im?.reforma ? "Voltar à reforma" : ABERTO.im?.reforma ? "Ver sem reforma" : amb.gerado && !amb.proj.temHoje ? "Ver vazio" : "Ver como é hoje";
    $("b-antes").dataset.v = ultima || ABERTO.im?.reforma ? "1" : "0";
  };
  bAntes();
  async function abreImovel(im, qual = null) {
    if (indo) return;
    ultima = null;
    const era = ABERTO.im;
    for (const m of mems.values()) {
      clearTimeout(m.t);
      try {
        localStorage.setItem(m.chave, JSON.stringify({ e: m.e, salvos: m.salvos }));
      } catch {
      }
    }
    const volta = mem;
    mems.clear();
    poeImovel(im);
    palco.of.imovel(im);
    falhou.clear();
    const id = qual && COMODOS.some((c) => c.id === qual) ? qual : COMODOS[0].id;
    try {
      await vaiPara(id, { novo: true });
    } catch (e) {
      console.error(e);
      poeImovel(era);
      palco.of.imovel(era);
      mem = volta;
      avisa("Não consegui abrir esse imóvel.");
    }
    bAntes();
  }
  const projetos = async (o) => {
    escolhe(null);
    if (rx) await raioX();
    const { abreProjetos } = await import("./projetos.js");
    abreProjetos({ abre: abreImovel, atual: () => ABERTO.im, avisa, salvar, comodo: () => amb.comodo || null, ...o });
  };
  $("b-casa").onclick = () => projetos();
  const reforma = async () => {
    escolhe(null);
    if (rx) await raioX();
    const { abreReforma } = await import("./reforma.js");
    return abreReforma({ abre: abreImovel, atual: () => ABERTO.im, avisa, salvar, comodo: () => amb.id, interior: () => {
      painel.abre("estilos");
      if (tel?.on) tel.vai("decorar", "estilos");
      else $("app").classList.remove("livre");
    } });
  };
  $("b-ref").onclick = reforma;
  const salvar = async (nome, blob) => {
    try {
      const d = await window.claude?.use?.("downloads");
      if (!d) {
        if (window.claude) return avisa("Este aparelho não deixou baixar daqui.");
        const u = URL.createObjectURL(blob), a = el("a", { href: u });
        a.download = nome;
        a.click();
        setTimeout(() => URL.revokeObjectURL(u), 9e3);
        return;
      }
      await d.save({ filename: nome, data: blob });
    } catch (e) {
      avisa("O download não foi feito.");
    }
  };
  const menu = $("menu");
  const fechaM = () => {
    menu.hidden = true;
    tel?.casa();
    $("b-menu").setAttribute("aria-expanded", "false");
  };
  const versao = fetch("feito.json").then((r) => r.ok ? r.json() : null).then((v) => v?.n ? "Versão de " + new Date(v.n).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "").catch(() => "");
  $("b-menu").onclick = () => {
    const ab = menu.hidden;
    menu.hidden = !ab;
    $("b-menu").setAttribute("aria-expanded", String(ab));
    if (!ab) return;
    const I = (t, s, f) => el("button", { onclick: () => {
      fechaM();
      f();
    } }, t, s ? el("small", { textContent: s }) : null);
    const T2 = (t) => el("p", { class: "gr", textContent: t });
    versao.then((t) => {
      if (t && !menu.hidden && !menu.querySelector(".ver")) menu.append(el("p", { class: "gr ver", textContent: t + " · Vídeo: " + (nomeGPU.replace(/^ANGLE \([^,]*, ?/, "").replace(/ ?\(0x.*|Direct3D.*|, ?D3D.*/i, "").trim() || "?") + (fraca ? " (leve)" : " (completo)") + " · TV: " + tocador.estado() }));
    });
    menu.replaceChildren(...[tel?.on ? I($("b-antes").textContent, "Compara com o seu projeto; toque de novo para voltar", () => $("b-antes").click()) : null, T2("Imóveis"), I("Reformar a casa", "Quebrar parede, integrar, ampliar, trocar luz e fios", reforma), I("Meus projetos", "Abrir, criar pelas fotos ou desenhar a planta", projetos), ABERTO.im ? I("Mudar as medidas", "Paredes, portas, janelas, tomadas e quadro deste imóvel", () => projetos({ edita: ABERTO.im })) : null, window.programa ? I("Fotos da casa", "As suas fotos originais, por cômodo", async () => {
      const { abreAlbum } = await import("./album.js");
      abreAlbum({ avisa });
    }) : null, T2("Guardar"), I("Tirar foto", "Imagem limpa, com a luz terminada", async () => {
      avisa("Caprichando na foto");
      foto_ = 48;
    }), I("Guardar esta versão", "Fica neste aparelho", () => {
      const n = "Versão " + (mem.salvos.length + 1) + ", " + (/* @__PURE__ */ new Date()).toLocaleDateString("pt-BR");
      mem.salva(n);
      avisa("Guardada: " + n);
    }), ...mem.salvos.map((s) => I(s.nome, "Abrir esta versão", () => muda2(() => copia(s.e)))), T2("Ver"), I("Planta e maquete", "A casa vista de cima, no papel e em 3D", plantaCasa), I("Energia da casa toda", "O quadro distribuindo para cada cômodo", mapaCasa), I(rx ? "Fechar o raio-X" : "Ver por dentro da parede", "Fios, disjuntores, água e tomadas", raioX), window.programa?.telefone ? I("Abrir no telefone", "Pelo Wi-Fi da sua casa, em tela cheia", telefone2) : null, T2("Ajustes"), I(semSom() ? "Ligar o som" : "Desligar o som", "Água, fogo, motor e ventilador", () => {
      muda(!semSom());
      funciona();
      cineSom();
    }), I(amb.gerado ? "Começar este cômodo do zero" : "Voltar tudo como é hoje", "Você ainda pode desfazer", () => {
      muda2(() => copia(mem.inicial));
      escolhe(null);
    })].filter(Boolean));
  };
  const telefone2 = async () => {
    let r;
    try {
      r = await window.programa.telefone();
    } catch {
      return avisa("Não achei a rede Wi-Fi. Conecte o computador e o telefone na mesma rede.");
    }
    const n = r.m.length, c = el("canvas", { width: (n + 8) * 8, height: (n + 8) * 8 }), x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#111";
    r.m.forEach((l, i) => [...l].forEach((q, j) => {
      if (q === "1") x.fillRect((j + 4) * 8, (i + 4) * 8, 8, 8);
    }));
    const d = el("div", { id: "fone", role: "dialog", "aria-label": "Abrir no telefone" }, el("div", { class: "fx" }, c, el("div", {}, el("h2", { textContent: "Abrir no telefone" }), el("ol", {}, el("li", { textContent: "Deixe o telefone no mesmo Wi-Fi do computador." }), el("li", { textContent: "Aponte a câmera para o código e toque no endereço." }), el("li", { textContent: "No iPhone: Compartilhar, Adicionar à Tela de Início. Abrindo pelo ícone, fica em tela cheia, sem bordas." }), el("li", { textContent: "No Android: menu do Chrome, Adicionar à tela inicial." })), el("p", { textContent: r.url }), el("button", { class: "bt", textContent: "Fechar", onclick: () => d.remove() }))));
    document.body.append(d);
  };
  window.programa?.aoVersao?.(() => {
    if ($("nova")) return;
    const d = el("div", { id: "nova", role: "status" }, el("span", { textContent: "Chegou uma atualização." }), el("button", { textContent: "Usar agora", onclick: () => window.programa.atualiza() }), el("button", { textContent: "Depois", onclick: () => d.remove() }));
    document.body.append(d);
  });
  const comoEsta = (id, a) => {
    const m = mems.get(id);
    if (m) return comEnergia(m.e, a.lib.CAT);
    const s = verDe(id);
    return s?.itens ? mescla(a.proj.inicial, s) : a.gerado ? mescla(a.proj.inicial, a.proj.primeiro()) : a.proj.inicial;
  };
  const mapaAgua = async () => {
    const [{ abreAgua }, { CASA: CASA2 }] = await Promise.all([import("./mapa_agua.js"), import("./planta.js")]);
    const A = new Map(await Promise.all(CASA2.map(async (c) => [c.id, c.id === amb.id ? amb : await carrega(c.id)])));
    return abreAgua({ estado: (id) => comoEsta(id, A.get(id)), cat: (id) => A.get(id)?.lib.CAT, aqui: () => amb.id, meu: !ABERTO.im, energia: () => mapaCasa(), usa: (c, k, v) => {
      if (c === amb.id && mem.e.itens.some((i) => i.id === k && i.on != null)) muda2((e) => {
        e.itens.find((i) => i.id === k).on = v;
      });
    } });
  };
  const plantaCasa = async () => {
    const { abreFolha } = await import("./folha.js");
    return abreFolha({ estado: comoEsta, nome: ABERTO.im?.nome || "Minha casa", tensao: proj.tensao || 127, salvar, avisa, oficina: palco.of, vai: (id) => {
      if (id !== amb.id) vaiPara(id);
    } });
  };
  const mapaCasa = async () => {
    const { abreMapa } = await import("./mapa.js");
    const amb_ = /* @__PURE__ */ new Map([[amb.id, amb]]);
    for (const id of mems.keys()) if (!amb_.has(id)) amb_.set(id, await carrega(id));
    const somas = () => {
      const S = Array(CIRC.length).fill(0);
      for (const [id, m] of mems) {
        const a = amb_.get(id);
        if (!a) continue;
        const D2 = Object.fromEntries(CIRC.map((c, i) => ["D" + i, { In: c.In }])), q = cargasDe(comEnergia({ ...m.e, disj: mem.e.disj, proj: id }, a.lib.CAT), a.lib.CAT, D2);
        for (const k in q) S[+k.slice(1)] += q[k].W;
      }
      somas.ult = S;
      return S;
    };
    abreMapa({ tensao: proj.tensao || 127, meu: !ABERTO.im, disj: (i) => disj(i), estado: () => mem.e.disj, cargas: somas, aqui: () => amb.id, ouvem, agua: () => mapaAgua() });
  };
  let rx = null, cor = null;
  const medeC = () => {
    if (!cor) return;
    cor.agua(mem.e, lib.CAT);
    cor.carga(rx.disj ? cargasDe(comEnergia(mem.e, lib.CAT), lib.CAT, rx.disj, proj.tensao || 127) : cargas(comEnergia(mem.e, lib.CAT), lib.CAT, rx.caixas, proj.tensao || 127));
    const L2 = $("rx-c");
    if (L2) L2.replaceChildren(...cor.texto().map((q) => el("li", { "data-g": q.A > q.In ? "ruim" : q.W < 0.5 ? "zero" : "ok" }, el("span", { textContent: q.nome }), el("b", { textContent: q.txt }))));
  };
  ouvem.add(() => medeC());
  const raioX = async () => {
    escolhe(null);
    if (rx) {
      palco.raioX(false);
      cor?.solta();
      cor = null;
      const it = palco.cena.itens.get("raiox");
      if (it) palco.cena.remove(it);
      $("raiox").remove();
      rx = null;
      return;
    }
    if (!amb.raiox) {
      avisa("O raio-X deste cômodo ainda não está pronto.");
      return;
    }
    avisa("Abrindo as paredes");
    const [raiox, { Corrente }] = await Promise.all([amb.raiox(), import("./corrente.js")]);
    rx = raiox();
    palco.cena.instala("raiox", rx, rx.mats, { pos: [0, 0, 0] });
    palco.raioX(true);
    cor = new Corrente(cv, rd.cam, rx);
    const cx = el("div", { id: "raiox" }, el("b", { textContent: "Raio-X: toque em um fio" }), el("p", { id: "rx-t", textContent: rx.aviso || "O que é visto nas fotos e o que é proposto aparece em cores diferentes." }), el("ul", { id: "rx-c", "aria-label": "Corrente em cada circuito agora" }), el("p", { class: "mini", textContent: "Laranja: a corrente indo pela fase. Azul: voltando pelo neutro. Ligue um aparelho e ela aumenta. Na vida real ela inverte 120 vezes por segundo; aqui está em câmera lenta. Consumo estimado." }), el("div", { class: "dois" }, el("button", { textContent: "Que fio é cada um", "aria-expanded": "false", onclick: async (e) => {
      const b = e.currentTarget, x = $("raiox").querySelector(".fios");
      if (x) {
        x.remove();
        $("raiox").classList.remove("guia");
        b.setAttribute("aria-expanded", "false");
        b.textContent = "Que fio é cada um";
        return;
      }
      const { guiaFios } = await import("./fios.js");
      $("raiox").classList.add("guia");
      b.parentNode.before(guiaFios());
      b.setAttribute("aria-expanded", "true");
      b.textContent = "Voltar à corrente";
    } }), el("button", { textContent: "Água da casa toda", onclick: () => mapaAgua() }), el("button", { textContent: "Fechar o raio-X", onclick: raioX })));
    $("palco").append(cx);
    medeC();
  };
  const perto = (x, y) => {
    const n = cam._nd(x, y), v = new Vector3();
    let m = null, d = 0.09;
    for (const q of rx.info) {
      v.set(...q.p).project(rd.cam);
      if (v.z > 1) continue;
      const k = Math.hypot(v.x - n[0], v.y - n[1]);
      if (k < d) {
        d = k;
        m = q;
      }
    }
    if (m) $("rx-t").textContent = m.txt + " (" + ({ VISTO: "visto nas fotos", ESTIMADO: "estimado", RECOMENDADO: "proposto" }[m.certeza] || String(m.certeza || "").toLowerCase()) + ")";
  };
  let foto_ = 0;
  cv.addEventListener("pointerdown", fechaM);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      fechaM();
      escolhe(null);
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      e.shiftKey ? mem.refaz() : mem.desfaz();
    }
    if ((e.key === "Delete" || e.key === "Backspace") && sel && document.activeElement === cv) tira(sel);
  });
  mede();
  const v0 = (proj.vistas || [])[0];
  if (foto?.cam) cam.olha(foto.cam.p, foto.cam.a, { ja: true });
  else if (v0) cam.olha(v0.p, v0.a, { ja: true });
  new ResizeObserver(mede).observe($("palco"));
  cam.quadro(1e-3);
  let ja = false;
  if (L) {
    L.tamanho(rd.rw, rd.rh);
    const h = marca(mem.e);
    pronta.h = h;
    if (prontas[h]) {
      const d = await busca(h);
      guard.delete(h);
      if (d && rd.cam.position.distanceTo(new Vector3(...d.inf.p)) < 0.8) {
        L.segura = L.fixa = true;
        await L.usaPronta(d);
        ja = true;
      }
    }
  }
  await palco.inicia(mem.e, prog, { luz: () => luzDe(mem.e) });
  at.rd.pronta = true;
  at.vem = Promise.resolve(at);
  funciona();
  const mini_ = document.createElement("canvas");
  let boaT = 0, boaV = 0, boaL = -1;
  mini_.width = 8;
  mini_.height = 6;
  const escura = (c) => {
    const x = mini_.getContext("2d", { willReadFrequently: true });
    x.drawImage(c, 0, 0, 8, 6);
    const d = x.getImageData(0, 0, 8, 6).data;
    let s = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) {
      const l = d[i] + d[i + 1] + d[i + 2];
      s += l;
      if (l < 12) n++;
    }
    return s / 48 < 30 || n > 14;
  };
  try {
    if (localStorage.getItem("casa-toca") === "1") addEventListener("pointerdown", () => setTimeout(() => {
      if (!musica.tocando && caixas2(mem.e, lib.CAT).some((c) => c.i.mus)) musica.inicia().then(() => musica.toca());
    }, 200), { once: true });
  } catch {
  }
  cam.pousa = pousa;
  if (semPlaca) palco.of.economiza = true;
  let t0 = 0, ps = 0, nQ = 0;
  const laco = (t) => {
    if (palco.parado_) return;
    requestAnimationFrame(laco);
    if (document.hidden || semTela) return;
    const dt = Math.min(0.25, (t - t0) / 1e3 || 0.016);
    t0 = t;
    cam.quadro(dt);
    if (L?.soPano) passeio(t);
    cine.quadro(rd.cam.position, rd.cam.quaternion);
    musica.quadro(rd.cam.position, rd.cam.quaternion);
    vap?.quadro(dt);
    palco.foto = foto_;
    if (passa) {
      const v = passa;
      passa = null;
      if (!indo) atravessa(v);
    }
    rd.mira();
    const viz = [];
    nQ++;
    let iQ = 0;
    for (const R2 of quartos.values()) {
      if (R2 === at) continue;
      viz.push(R2.palco.fundo(dt, R2.rd.pronta && !!R2.rd.tela));
      if (R2.rd.pronta && nQ % Math.max(1, quartos.size - 1) === iQ++) R2.corpo.passo(dt * (quartos.size - 1));
    }
    const par = palco.quadro(dt, viz);
    cor?.quadro(dt);
    const quieta_ = L && !cam.andando && !indo && L.modo === "foto" && L.k >= 1 && L.completa === L.ver && boaL !== L.ver;
    if (quieta_) {
      boaL = L.ver;
      L._atual(null);
      rd.r.setRenderTarget(null);
    }
    if ((cam.andando && t - boaT > 700 || quieta_) && !indo) {
      boaT = t;
      if (!escura(cv)) {
        boa.width = cv.width >> 1;
        boa.height = cv.height >> 1;
        boa.getContext("2d").drawImage(cv, 0, 0, boa.width, boa.height);
        boaV = t;
      }
    }
    if (tira_) {
      const c = $("veu-c");
      c.width = cv.width;
      c.height = cv.height;
      c.getContext("2d").drawImage(boaV && t - boaV < 9e3 && escura(cv) ? boa : cv, 0, 0, c.width, c.height);
      const f = tira_;
      tira_ = null;
      f();
    }
    ps = par ? ps + 1 : 0;
    const real = dt * 1e3;
    if (rd.leve) ;
    else if (rd.quietos === 0) {
      Q.ms += (real - Q.ms) * 0.12;
      if (++Q.n > 14) {
        Q.n = 0;
        const e = Q.esc;
        if (Q.ms > 24) Q.esc = Math.max(semPlaca ? 0.35 : 0.5, e * (Q.ms > 45 ? 0.78 : 0.88));
        else if (Q.ms < 17.6 && e < 1) Q.esc = Math.min(1, e * 1.08);
        if (Math.abs(Q.esc - e) > 0.03) {
          rd.q.escala = Q.esc;
          rd.q.ssrMov = Q.esc > 0.8;
        } else Q.esc = e;
      }
    } else if (rd.passos || !par) {
      Q.fms += (real - Q.fms) * 0.15;
      if (++Q.fn > 8) {
        Q.fn = 0;
        const f = rd.q.fatias;
        if (Q.sobe && Q.fms > Q.sobe * 0.9) {
          Q.teto = Math.max(1, Math.round(f / 1.5));
          rd.q.fatias = Q.teto;
          Q.sobe = 0;
        } else if (Q.fms > 30 && f < (Q.teto || (semPlaca ? 96 : 48))) {
          Q.sobe = Q.fms;
          rd.q.fatias = Math.min(Q.teto || (semPlaca ? 96 : 48), Math.ceil(f * 1.5));
        } else {
          Q.sobe = 0;
          if (Q.fms < 18 && f > 1) rd.q.fatias = Math.max(1, Math.floor(f * 0.8));
        }
      }
    }
    if (foto_ > 0 && par && --foto_ === 0) cv.toBlob((b) => salvar("minha-" + amb.id + ".png", b), "image/png");
  };
  requestAnimationFrame(laco);
  const pronto = () => {
    prog(1, "Pronto");
    $("carga").classList.add("fim");
    tel?.dica();
    setTimeout(() => $("carga").remove(), 900);
    window.pronto = true;
    painel.pinta();
    antecipa(900);
  };
  const ini = performance.now();
  const esp = () => ja && (L.medida || performance.now() - ini > 1500) || !ja && (L ? L.completa > 0 : palco.luzes1 >= 2) || performance.now() - ini > (rd.leve ? 25e3 : 12e3) || rd.luz.erro ? pronto() : setTimeout(esp, 60);
  esp();
  setTimeout(() => import("./chegadas.js").then((m) => m.chegadas()).then((N) => {
    if (N.length) avisa("Casa nova em Meus projetos: " + N.join(", "));
  }).catch(() => {
  }), 600);
  window.sala3d = { Rapido, malhaLeve, quartos, peso: () => pesa(quartos), get at() {
    return at;
  }, base, reforma, rf: () => import("./reforma.js"), get planta() {
    return plantaCasa;
  }, marca, THREE: three_module_exports, palco, cam, get mem() {
    return mem;
  }, get amb() {
    return amb;
  }, abreImovel, projetos, api, escolhe, painel, vaiPara };
  window.claude?.hot?.snapshot?.(() => ({ comodo: amb.id, imovel: ABERTO.im, e: mem.e, cam: { p: cam.pv.toArray(), a: cam.pv.clone().add(cam._dir(cam.yv, cam.pt)).toArray() } }));
}
var vai2 = (f) => comeca(f).catch((e) => {
  console.error(e);
  $("cg-t").textContent = "Não consegui abrir a sala neste aparelho: " + e.message;
  window.pronto = true;
});
if (window.claude?.hot?.ready) window.claude.hot.ready(vai2);
else vai2();
