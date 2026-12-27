import {
  compacta
} from "./c_nucleo_shader.js";
import {
  BufferAttribute,
  BufferGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  NoColorSpace,
  RepeatWrapping,
  SRGBColorSpace,
  Texture
} from "./c_build_three.module.js";

// v2/js/nucleo/acervo_mapa.js
var PACOTE = { "puff_cubo": 0, "polt_lounge": 1, "almo_zig": 2, "esc_cinza": 2, "polt_giro_creme": 3, "q_floresta": 3, "sofa_chaise": 4, "cama_cinza": 4, "ph_planta_mesa": 5, "ph_polt_0": 5, "ph_planta_alta_1": 6, "gamer_cinza": 6, "ph_armario": 7, "sofa_nuvem": 7, "polt_aberta": 8, "ph_planta_alta_0": 8, "almo_marinho": 9, "cama_revolve": 9, "polt_giro_cinza": 10, "puff_bege": 10, "almo_mosaico": 11, "sofa_apex": 11, "tap_creme": 12, "sofa_cyprus": 12, "tap_ondas": 13, "bean_cinza": 13, "almo_geo": 14, "ph_planta_folha_0": 14, "ph_polt_lounge": 15, "sofa_couro": 15, "piso_curva": 15, "gamer_branca": 16, "gamer_alta": 16, "piso_globo": 16, "vent_madeira": 17, "estante_metal": 17, "ph_planta_folha_1": 17, "sofa_encosto_couro": 18, "sofa_bloco": 18, "rack_oak": 18, "esp_organico": 18, "cama_compacta": 19, "q_ondas": 19, "mesa_gamer": 19, "piso_led": 19, "mesa_nogueira": 20, "vent_reto": 20, "ph_exib": 20, "aran_concreto": 20, "ph_pend_0": 21, "pend_domo": 21, "rack_nog": 21, "ph_vaso_latao": 21, "centro_oval": 22, "centro_retang": 22, "ph_centro_ret": 22, "q_agata": 22, "vaso_trio": 22, "ar_portatil": 23, "estante_fina": 23, "pend_concreto": 23, "vent_preto": 23, "esp_corpo": 23, "rack_preto": 24, "q_monstera": 24, "centro_marm": 24, "mesa_oak": 24, "piso_arco": 24, "vaso_alto": 25, "q_azul_ouro": 25, "ph_pend_1": 25, "q_abs_preto": 25, "mesa_branca": 25, "lat_gaveta": 25, "ph_polt_1": 26, "rack_branco_pe": 26, "relogio": 26, "rack_susp": 26, "rack_branco": 26, "vaso_branco": 26, "vaso_par": 26, "centro_preta": 27, "esp_pilula": 27, "q_montanha": 27, "ph_vaso_cer": 27, "lat_preta": 27, "vaso_preto": 27, "c_cerebro": 28, "c_couve": 28, "c_chifre": 28, "c_leque": 29, "c_ramos": 29, "c_dedo": 29, "c_alface": 30, "c_estrela": 30, "c_meandro": 30, "c_rocha": 30, "r_pedra_a": 31, "r_pedra_b": 31, "r_pedra_c": 31, "r_concha": 31, "r_raiz": 32, "r_galho": 32, "r_samamb_a": 33, "r_samamb_b": 33, "r_cala_a": 33, "r_cala_c": 33, "r_antur_c": 34, "r_antur_e": 34, "r_arbu_a": 34, "r_arbu_c": 34, "r_rosca_a": 35, "r_rosca_d": 35, "r_pachira_t": 36, "r_pachira_f": 36, "r_vaso_1": 37, "r_vaso_3": 37, "r_tigela": 37 };

// v2/js/nucleo/acervo.js
var b64 = (s) => {
  const b = atob(s), u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u;
};
async function infla(u) {
  const s = new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate"));
  return new Uint8Array(await new Response(s).arrayBuffer());
}
var memo = /* @__PURE__ */ new Map();
var pac = /* @__PURE__ */ new Map();
var prontas_ = /* @__PURE__ */ new Map();
function pacote(base, n) {
  if (globalThis.RAIZ) throw new Error("acervo");
  const u = base + "p" + String(n).padStart(2, "0") + (globalThis.CASA?.acervo || ".json");
  if (!pac.has(u)) {
    const p = fetch(u).then(async (r) => {
      if (!r.ok) throw new Error("pacote " + u + " " + r.status);
      return u.endsWith(".bin") ? JSON.parse(new TextDecoder().decode(await infla(new Uint8Array(await r.arrayBuffer())))) : r.json();
    });
    p.then(() => setTimeout(() => pac.delete(u), 12e3), () => pac.delete(u));
    pac.set(u, p);
  }
  return pac.get(u);
}
function carrega(id, base = "acervo/") {
  const ja = prontas_.get(id);
  if (ja) ja.hora = performance.now();
  if (!memo.has(id)) memo.set(id, (async () => {
    const o = (await pacote(base, PACOTE[id]))[id];
    if (!o) throw new Error("peça " + id + " não encontrada");
    const m = await monta(o);
    m.hora = performance.now();
    return prontas_.set(id, m) && m;
  })().catch((e) => {
    memo.delete(id);
    throw e;
  }));
  return memo.get(id);
}
var adianta = (e) => {
  for (const i of e.itens || []) {
    const k = String(i.o || "").split("@")[0];
    if (k in PACOTE) carrega(k).catch(() => {
    });
  }
};
var OP = { premultiplyAlpha: "none", colorSpaceConversion: "none" };
function limpaAcervo(usadas, idade = 45e3) {
  const n = performance.now();
  for (const [id, m] of prontas_) {
    const T = Object.values(m.tex).filter(Boolean);
    if (T.some((t) => usadas.has(t))) {
      m.hora = n;
      continue;
    }
    if (n - m.hora < idade) continue;
    prontas_.delete(id);
    memo.delete(id);
    for (const t of T) t.dispose();
  }
}
function releAcervo(ao) {
  for (const [id, m] of prontas_) pacote("acervo/", PACOTE[id]).then(async (p) => {
    const o = p[id];
    for (const [k, s] of [["alb", "alb"], ["nor", "nor"], ["orm", "orm"], ["emi", "emi"]]) {
      const t = m.tex[k];
      if (!t || !o[s]) continue;
      if (t.compacta && await compacta.poe(t, new Blob([b64(o[s])], { type: "image/webp" }), { cor: k === "alb" || k === "emi", relevo: k !== "alb" && k !== "emi" })) continue;
      t.image = await createImageBitmap(new Blob([b64(o[s])], { type: "image/webp" }), OP);
      t.onUpdate = larga(t);
      t.needsUpdate = true;
    }
    ao?.();
  }).catch((e) => console.warn("peça", id, e.message));
}
var larga = (t) => () => {
  t.onUpdate = null;
  const b = t.image;
  if (!b?.close) return;
  t.image = { width: b.width, height: b.height };
  setTimeout(() => b.close(), 0);
};
async function monta(o) {
  const u = await infla(b64(o.geo));
  let q = 0;
  const pega = (n2) => {
    const r2 = u.subarray(q, q + n2);
    q += n2;
    return r2;
  };
  const inv = (n2, s, b) => {
    const m = n2 * s, r2 = pega(m * b), o2 = new Int32Array(m);
    for (let k = 0; k < s; k++) {
      let p = 0;
      for (let i = 0; i < n2; i++) {
        const j = i * s + k;
        let v = 0;
        for (let c = b - 1; c >= 0; c--) v = v * 256 + r2[c * m + j];
        const d = v & 1 ? -((v + 1) / 2) : v / 2;
        p += d;
        o2[j] = p;
      }
    }
    return o2;
  };
  const { nv, nt, gv, gt } = o;
  const qp = inv(nv, 3, 4), qn = inv(nv, 2, 2), qu = inv(nv, 2, 4), gi = inv(nv, 3, 4), gw = pega(nv * 3).slice(), cl = pega(nv).slice(), ix = inv(nt * 3, 1, 4), gp = inv(gv, 3, 4), gn = new Int8Array(pega(gv * 2).slice().buffer), gT = inv(gt * 3, 1, 4), alb = pega(gt * 3);
  const oc = (x, y, o2, j) => {
    let z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) {
      const a2 = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1), b = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1);
      x = a2;
      y = b;
    }
    const l = Math.hypot(x, y, z) || 1;
    o2[j] = x / l;
    o2[j + 1] = y / l;
    o2[j + 2] = z / l;
  };
  const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2);
  for (let i = 0; i < nv * 3; i++) P[i] = o.lo[i % 3] + qp[i] * o.esc;
  for (let i = 0; i < nv; i++) {
    oc(qn[i * 2] / 2047, qn[i * 2 + 1] / 2047, N, i * 3);
    U[i * 2] = o.uv[0] + qu[i * 2] / 65535 * o.uv[2];
    U[i * 2 + 1] = o.uv[1] + qu[i * 2 + 1] / 65535 * o.uv[3];
  }
  const GP = new Float32Array(gv * 3), GN = new Float32Array(gv * 3), C = new Float32Array(gt * 3);
  for (let i = 0; i < gv * 3; i++) GP[i] = o.lo[i % 3] + gp[i] * o.esc;
  for (let i = 0; i < gv; i++) oc(gn[i * 2] / 127, gn[i * 2 + 1] / 127, GN, i * 3);
  for (let i = 0; i < gt * 3; i++) C[i] = Math.min(0.9, Math.pow(alb[i] / 255, 2.2));
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(P, 3));
  g.setAttribute("normal", new BufferAttribute(N, 3));
  g.setAttribute("uv", new BufferAttribute(U, 2));
  g.setAttribute("gi", new BufferAttribute(Uint32Array.from(gi), 3));
  g.setAttribute("gw", new BufferAttribute(gw, 3, true));
  g.setAttribute("cl", new BufferAttribute(cl, 1));
  g.setIndex(new BufferAttribute(nv < 65536 ? Uint16Array.from(ix) : Uint32Array.from(ix), 1));
  g.computeBoundingBox();
  g.computeBoundingSphere();
  const tex = async (s, srgb) => {
    if (!s) return null;
    if (compacta.on) {
      const t2 = new Texture();
      t2.flipY = false;
      t2.wrapS = t2.wrapT = RepeatWrapping;
      t2.minFilter = LinearMipmapLinearFilter;
      t2.anisotropy = Math.min(8, globalThis.ANISO || 16);
      t2.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
      if (await compacta.poe(t2, new Blob([b64(s)], { type: "image/webp" }), { cor: srgb, relevo: !srgb })) return t2;
    }
    const bmp = await createImageBitmap(new Blob([b64(s)], { type: "image/webp" }), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    const t = new Texture(bmp);
    t.flipY = false;
    t.wrapS = t.wrapT = RepeatWrapping;
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    t.anisotropy = Math.min(8, globalThis.ANISO || 16);
    t.generateMipmaps = true;
    t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
    t.needsUpdate = true;
    t.onUpdate = larga(t);
    return t;
  };
  const [a, n, r, e] = await Promise.all([tex(o.alb, 1), tex(o.nor), tex(o.orm), tex(o.emi, 1)]);
  return { id: o.id, nome: o.nome, tipo: o.tipo, dim: o.dim, geo: g, luz: { P: GP, N: GN, T: Uint32Array.from(gT), C, dupla: false, grades: [] }, tex: { alb: a, nor: n, orm: r, emi: e }, cor: o.cor, met: o.met, rug: o.rug, alfa: o.alfa, mats: o.mats };
}

export {
  carrega,
  adianta,
  limpaAcervo,
  releAcervo
};
