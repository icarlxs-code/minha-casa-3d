import {
  MEDIA,
  corLuz
} from "./c_nucleo_shader.js";
import {
  alea
} from "./c_nucleo_malha.js";

// v2/js/pecas/vida.js
var PI = Math.PI;
var { sin, cos, sqrt, max, min } = Math;
var pow_ = (x, p) => Math.pow(Math.max(0, x), p);
var M_CHAMA = { chama: { cor: "#000000", rug: 1, f0: 0, emi: "#ffffff", emiI: 2.1, vidro: 1, op: 0.1, dupla: 1, fogo: 1 }, chama2: { cor: "#000000", rug: 1, f0: 0, emi: "#ffffff", emiI: 2.4, vidro: 1, op: 0.1, dupla: 1, fogo: 2 } };
var M_ETANOL = { chama: { ...M_CHAMA.chama, emiI: 2.6, fogo: 3 }, chama2: { ...M_CHAMA.chama2, emiI: 3.2, fogo: 3 } };
var M_AGUA = { agua: { cor: "#eef7fa", rug: 0.03, vidro: 1, op: 0.24, dupla: 1 }, gotas: { cor: "#f4fafc", rug: 0.03, vidro: 1, op: 0.34, dupla: 1 }, espuma: { cor: "#ffffff", rug: 0.7, vidro: 1, op: 0.55, dupla: 1 }, chuva: { cor: "#ffffff", rug: 0.03, vidro: 1, op: 0.5, chuva: 1 }, respingo: { cor: "#f4fafc", rug: 0.03, vidro: 1, op: 0.42, dupla: 1, pula: 1 } };
function chamas(m2, no, x, y, z, r, { n = 26, alt = 1 } = {}) {
  m2.no(no, [x, y, z], () => {
    const R = alea(Math.round((x + z + 2) * 977));
    for (let i = 0; i < n; i++) {
      const a = i * 2 * PI / n, c = cos(a), s = sin(a), h = alt * (0.86 + 0.26 * R()), L = [c, s];
      const lingua = (mat, W, aba, H, nu, nv) => m2.superficie(mat, (u, v) => {
        const q = u * 2 * PI, w = W * pow_(sin(min(1, v * 1.02) * PI * 0.9 + 0.22), 0.8) * (1 - v * 0.35), d = r - 15e-4 + aba * (1 - (1 - v) * (1 - v));
        return [L[0] * (d + cos(q) * w) - L[1] * sin(q) * w, H * (v * 0.72 + v * v * 0.28), L[1] * (d + cos(q) * w) + L[0] * sin(q) * w];
      }, { nu, nv, gi: false, ciclo: true, uv0: [i + 0.02, 0], esc: [0.9, 1] });
      lingua("chama", 5e-3, 0.015 * h, 0.03 * h, 14, 14);
      lingua("chama2", 23e-4, 6e-3, 0.0115 * h, 10, 8);
    }
  });
}
function comPartes(p, n, no, passo, ini = 1) {
  p.on = false;
  p.bits = ini;
  const a0 = p.aoVivo;
  let ant = -1, t = 0;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false, q = p.on ? p.bits : 0;
    if (q !== ant) {
      ant = q;
      for (let k = 0; k < n; k++) {
        const N = it.nos[no + k];
        if (N) N.visible = !!(q >> k & 1);
      }
      return true;
    }
    if (!q) return o;
    t += dt;
    for (let k = 0; k < n; k++) if (q >> k & 1 && it.nos[no + k]) passo(it.nos[no + k], t, k, it);
    return o || "mini";
  };
  return p;
}
var comFogo = (p, n, ini) => comPartes(p, n, "fogo", (N, t, k) => {
  N.scale.y = 1 + 0.04 * sin(t * 3.1 + k * 2);
}, ini);
function jato(m2, n, { p: [x, y0, z], y1, r = 45e-4, vx = 0, vz = 0, bate = 0.02, q = 12 }) {
  for (let k = 0; k < 4; k++) m2.no(n + k, [0, 0, 0], () => {
    const R = alea(17 + k * 13), L = y0 - y1, f = k * PI / 2, X = (t) => x + vx * sqrt(t), Z = (t) => z + vz * sqrt(t);
    m2.superficie("agua", (u, v) => {
      const a = u * 2 * PI, e = r / Math.pow(1 + v * L * 14, 0.25) * (1 + 0.1 * sin(v * L * 210 - f) + 0.07 * sin(a * 2 + v * L * 95 + f));
      return [X(v) + cos(a) * e, y0 - L * v, Z(v) - sin(a) * e];
    }, { nu: 14, nv: Math.max(16, Math.round(L * 170)), gi: false, ciclo: true });
    if (bate) {
      for (let i = 0; i < 3; i++) {
        const e = bate * (0.35 + (i + k / 4) % 3 / 3 * 0.9);
        m2.superficie("agua", (u, v) => {
          const a = u * 2 * PI, b = v * PI, w = e * (1 + 0.05 * sin(a * 5 + f + i));
          return [X(1) + cos(a) * (w + cos(b) * 22e-4), y1 + 4e-4 + sin(b) * 11e-4 * (1.2 - e / bate * 0.6), Z(1) - sin(a) * (w + cos(b) * 22e-4)];
        }, { nu: 40, nv: 5, gi: false, ciclo: true });
      }
      for (let i = 0; i < q; i++) {
        const a = R() * 2 * PI, t = R(), d = bate * (0.3 + 1.5 * t);
        m2.em(X(1) + cos(a) * d, y1 + 2e-3 + 0.026 * 4 * t * (1 - t) * R(), Z(1) + sin(a) * d, () => m2.esfera("gotas", 7e-4 + 1e-3 * R(), { seg: 8, gi: false }));
      }
    }
  });
}
function comAguas(p, L, ini = 1) {
  p.on = false;
  p.bits = ini;
  const a0 = p.aoVivo;
  let ant = -1, t = 0, u = 0;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false, q = p.on ? p.bits : 0, ve = () => L.forEach((n, j) => {
      for (let k = 0; k < 4; k++) if (it.nos[n + k]) it.nos[n + k].visible = !!(q >> j & 1) && k === u;
    });
    if (q !== ant) {
      ant = q;
      ve();
      return true;
    }
    if (!q) return o;
    t += dt;
    if (t > 0.042) {
      t = 0;
      u = (u + 1) % 4;
      ve();
      return o || "mini";
    }
    return o;
  };
  return p;
}
function comGiro(p, L, { sobe = 2.2, cai = 1.1, treme = 0, so = [], sem = [] } = {}) {
  p.on = false;
  const a0 = p.aoVivo;
  let v = 0, ant = null, t = 0;
  p.aoVivo = (dt, it) => {
    let o = a0 ? a0(dt, it) : false;
    dt = min(dt, 0.05);
    const al = p.on ? 1 : 0;
    v += (al - v) * min(1, dt * (al ? sobe : cai));
    if (v < 0.012 && !al) v = 0;
    const viva = v > 0;
    if (viva !== ant) {
      ant = viva;
      for (const n of so) if (it.nos[n]) it.nos[n].visible = viva;
      for (const n of sem) if (it.nos[n]) it.nos[n].visible = !viva;
      o = true;
    }
    if (!viva) return o;
    t += dt;
    for (const d of L) {
      const n = it.nos[d.no];
      if (n) n.rotation[d.e || "y"] += dt * v * d.v * 2 * PI;
    }
    if (treme) {
      const n = it.nos.corpo;
      if (n) {
        n.position.x = n.pos0.x + sin(t * 190) * treme * v;
        n.position.z = n.pos0.z + cos(t * 163) * treme * v;
      }
    }
    p.vel = v;
    return o || "mini";
  };
  return p;
}
function descarga(m2, n, { z = 0.062, y0 = 0.386, y1 = 0.215, rx = 0.126, rf = 0.186, rb = 0.134, zf = 0.04 } = {}) {
  for (let k = 0; k < 4; k++) m2.no(n + k, [0, 0, 0], () => {
    const R = alea(5 + k * 11);
    for (let i = 0; i < 22; i++) {
      const a0 = i / 22 * 2 * PI + k * 0.071, gi = 1.5 + 0.5 * R(), w = 6e-3 + 7e-3 * R(), fim = 0.72 + 0.28 * R();
      m2.superficie("espuma", (u, v) => {
        const t = v * fim, a = a0 + gi * t * t + (u - 0.5) * w / 0.1, e = (1 - t * 0.8) * (1 - 0.012 * (1 + sin(v * 24 - k * PI / 2 + i))), c = cos(a), s = sin(a);
        return [c * rx * e, y0 - (y0 - y1) * (1 - (1 - t) ** 1.7), z * (1 - t) + zf * t + s * (s > 0 ? rf : rb) * e];
      }, { nu: 5, nv: 22, gi: false, dupla: true });
    }
    for (let i = 0; i < 16; i++) {
      const a = R() * 6.28, q = 0.02 + 0.035 * R();
      m2.em(cos(a) * q, y1 + 0.012 + 0.014 * R(), zf + sin(a) * q, () => m2.esfera("gotas", 12e-4 + 24e-4 * R(), { seg: 9, gi: false }));
    }
    m2.superficie("espuma", (u, v) => {
      const a = u * 2 * PI, r = 0.058 * v;
      return [cos(a) * r, y1 + 0.012 - 0.022 * (1 - v) ** 2 + 22e-4 * sin(a * 3 + v * 8 - k * PI / 2), zf + sin(a) * r];
    }, { nu: 40, nv: 10, gi: false, ciclo: true, dupla: true });
  });
}
function fios(m2, n, pt, { q = 26, larg = 1e-3, salta = 3 } = {}) {
  m2.no(n + "0", [0, 0, 0], () => {
    const r = alea(31);
    let g = 0;
    for (let i = 0; i < q; i++) {
      const [x, z, y0, y1, dx = 0, dz = 0] = pt(i, r), L = y0 - y1;
      m2.superficie("chuva", (u, v) => {
        const a = u * 2 * PI, e = larg * (1.35 - 0.5 * Math.min(1, v * 3)) * (v < 0.02 ? 0.7 : 1), s = sqrt(v);
        return [x + dx * s + cos(a) * e, y0 - L * v, z + dz * s - sin(a) * e];
      }, { nu: 6, nv: Math.max(6, Math.round(L * 9)), gi: false, ciclo: true, uv0: [i + 0.02, 0], esc: [0.9, L] });
      for (let k = 0; k < salta; k++, g++) {
        const R = 6e-4 + 13e-4 * r() * r(), px = x + dx + (r() - 0.5) * 0.03, pz = z + dz + (r() - 0.5) * 0.03;
        m2.superficie("respingo", (u, v) => {
          const a = u * 2 * PI, b = (v - 0.5) * PI;
          return [px + cos(a) * cos(b) * R, y1 + R + sin(b) * R, pz - sin(a) * cos(b) * R];
        }, { nu: 7, nv: 5, gi: false, ciclo: true, uv0: [g + 0.02, 0], esc: [0.9, 1] });
      }
    }
  });
}
function comTemp(p, { visor = null, chave = null, mat = "num" } = {}) {
  p.alvoT = 23;
  p.tq = 0;
  const a0 = p.aoVivo;
  let T = 23, mos = "", gi = null;
  p.aoVivo = (dt, it) => {
    let r = a0 ? a0(dt, it) : false, mudou = false;
    T += (p.alvoT - T) * (1 - Math.exp(-dt / 2.1));
    p.grau = T;
    if (visor) {
      const n = Math.round(T), k = p.on ? String(n) : "";
      if (k !== mos) {
        mos = k;
        for (let i = 0; i < 2; i++) for (let d = 0; d < 10; d++) {
          const N = it.nos[visor + i + d];
          if (N) N.visible = !!k && +k[i] === d;
        }
        if (it.nos[visor + "g"]) it.nos[visor + "g"].visible = !!k;
        const q = min(1, max(0, (T - 24) / 14));
        for (const h of it.malhas) if (h.parte?.mat === mat && h.material.uniforms) {
          const c = h.material.uniforms.uEmi.value;
          c.set(0.45 + 1.75 * q, 1 - 0.38 * q, 2.1 - 1.95 * q);
        }
        mudou = true;
      }
    }
    if (chave && it.nos[chave]) {
      const v = [0.62, 0, -0.62][p.tq] ?? 0;
      if (gi === null) {
        gi = v;
        it.nos[chave].rotation.y = gi;
        mudou = true;
      } else if (Math.abs(v - gi) > 2e-3) {
        gi += (v - gi) * (1 - Math.exp(-dt * 9));
        it.nos[chave].rotation.y = gi;
        mudou = true;
      }
    }
    return r === true ? true : mudou ? r || "mini" : r;
  };
  return p;
}
function comAgua(p, n = "ag") {
  p.on = false;
  const a0 = p.aoVivo;
  let ant = null;
  p.agua = 1;
  p.aoVivo = (dt, it) => {
    const o = a0 ? a0(dt, it) : false;
    if (ant !== p.on) {
      ant = p.on;
      const N = it.nos[n + "0"];
      if (N) N.visible = !!p.on;
      return true;
    }
    return p.on ? o || "mini" : o;
  };
  return p;
}

// v2/js/pecas/materiais.js
MEDIA.granito = [104, 82, 66];
MEDIA.flor = [231, 230, 228];
Object.assign(MEDIA, { dono_batente: [101, 81, 73], dono_ambar: [176, 118, 51], dono_porta: [80, 44, 29], dono_pinho: [171, 111, 57], dono_mdf: [184, 158, 122], dono_granito: [121, 105, 83], dono_painel: [24, 24, 25] });
var m = (cor, rug, det, o = {}) => ({ cor, rug, det, ...o });
var MAT = {
  marca_tv: { cor: "#b9bcc0", rug: 0.3, met: 1, det: "escovado", detA: 0.3 },
  /* tinta dos rótulos: clara, escura e gravação em metal */
  print_b: { cor: "#e6e4de", rug: 0.42, det: "polido", f0: 0.05 },
  print_p: { cor: "#232427", rug: 0.42, det: "polido", f0: 0.05 },
  print_c: { cor: "#6b7f98", rug: 0.35, det: "polido", f0: 0.05 },
  // casca atual
  gesso: m("#efede8", 0.92, "pintura"),
  branco: m("#ebe9e4", 0.86, "pintura"),
  queimado: { tex: "queimado", cor: "#cdd1d8", esc: [1.5, 1.5], rug: 1.35, nor: 0.6, det: "cimento", detA: 0.35 },
  rodape: { tex: "piso_real", cor: "#d8d6d4", esc: [1.2, 1.2], rug: 1, f0: 0.05, det: "polido", detA: 0.1 },
  rodape_claro: m("#dcd9d1", 0.5, "pintura"),
  rodape_branco: m("#eceae6", 0.34, "polido", { f0: 0.045 }),
  granito: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido" },
  piso: { tex: "piso_real", esc: [1.2, 1.2], rug: 1, f0: 0.05, det: "polido", detA: 0.14, planar: 1, suj: 0.35, piso: { l: [0.609, 0.609], o: [6e-3, 0.368], tipo: 0, rejunte: 3e-3, cor: "#8d877c", varia: 0.03, pedra: 2 } },
  azulejo: { tex: "azulejo", esc: [1.14, 0.66], rug: 1, f0: 0.05, det: "polido", detA: 0.1, suj: 0.2, piso: { l: [0.57, 0.33], o: [0, 0], tipo: 0, rejunte: 3e-3, cor: "#b9b4ac", varia: 0.02, pedra: 2, parede: 1 } },
  porta: { tex: "dono_porta", esc: [0.6, 0.6], rug: 0.85, f0: 0.05, det: "madeira", detA: 0.4 },
  porta_ban: { tex: "dono_porta", cor: "#e6ecf2", esc: [0.6, 0.6], rug: 1.25, f0: 0.045, det: "madeira", detA: 0.4 },
  porta_friso: m("#a8804f", 0.8, "madeira"),
  porta_topo: { tex: "dono_pinho", cor: "#c08a70", esc: [0.6, 0.6], rug: 1, det: "madeira" },
  batente: { tex: "dono_batente", cor: "#a88d84", esc: [0.6, 0.6], rug: 0.8, nor: 0.5, f0: 0.05 },
  batente_in: { tex: "dono_ambar", esc: [0.6, 0.6], rug: 1, f0: 0.05 },
  batente_q: { tex: "dono_ambar", cor: "#ab8b76", esc: [0.6, 0.6], rug: 0.95, f0: 0.05 },
  latao_env: m("#8d7a55", 0.34, "escovado", { met: 1 }),
  mdf_cru: { tex: "dono_mdf", esc: [0.5, 0.5], rug: 1 },
  mescla: { tex: "mescla", cor: "#c2beba", esc: [0.48, 0.48], rug: 1, nor: 0.95, pelo: 0.4 },
  azul_marinho: m("#1f2b3f", 0.8, "cimento"),
  louca: m("#eeeeec", 0.08, "polido", { f0: 0.05 }),
  vidro_box: m("#cfe0dc", 0.03, null, { vidro: 1, op: 0.1 }),
  // metais
  aluminio: m("#c3c5c8", 0.36, "escovado", { met: 1 }),
  alum_nat: m("#a9abad", 0.42, "escovado", { met: 1 }),
  cromo: m("#d4d6d8", 0.12, "polido", { met: 1 }),
  inox: m("#b4b5b6", 0.3, "escovado", { met: 1 }),
  aco: m("#8f9194", 0.38, "escovado", { met: 1 }),
  grafite_met: m("#3a3b3e", 0.38, "escovado", { met: 1 }),
  dourado: m("#c9a15c", 0.24, "escovado", { met: 1 }),
  cobre: m("#c98a66", 0.26, "escovado", { met: 1 }),
  ferro: m("#26272a", 0.52, "plastico", { f0: 0.05 }),
  // laqueados e plásticos
  mdf_preto: m("#111112", 0.44, "plastico", { detE: 0.01, detA: 0.25, f0: 0.045 }),
  mdf_dono: { tex: "dono_painel", esc: [0.3, 0.3], rug: 0.72, nor: 0.22, f0: 0.05 },
  preto_fosco: m("#161617", 0.62, "plastico"),
  preto_liso: m("#101011", 0.22, "polido"),
  preto_brilho: m("#0b0b0c", 0.08, "polido", { f0: 0.05 }),
  fundo_preto: m("#0a0a0a", 0.9),
  branco_fosco: m("#e6e5e2", 0.55, "plastico"),
  branco_liso: m("#eceae6", 0.24, "polido"),
  branco_brilho: m("#f0efec", 0.1, "polido"),
  grafite: m("#3b3d40", 0.55, "plastico"),
  cinza_med: m("#7f8184", 0.5, "plastico"),
  cinza_claro: m("#bfc0c1", 0.5, "plastico"),
  monobloco: m("#e4e1d8", 0.44, "plastico"),
  bege: m("#c9b594", 0.5, "plastico"),
  borracha: m("#17181a", 0.86, "plastico", { f0: 0.03 }),
  vermelho: m("#a01f1c", 0.4, "plastico"),
  verde_pl: m("#1e6a49", 0.45, "plastico"),
  amarelo: m("#e0b01c", 0.36, "plastico"),
  laranja: m("#e2661a", 0.42, "plastico"),
  verde_det: m("#15503a", 0.12, "polido"),
  verde_tubo: m("#4c9a2c", 0.34, "plastico"),
  verde_escuro: m("#1f6b38", 0.34, "plastico"),
  roxo: m("#4d3585", 0.3, "plastico"),
  azul: m("#1d62b5", 0.35, "plastico"),
  // madeiras e pedras
  nogueira: { tex: "nogueira", esc: [2, 1], rug: 1, det: "madeira" },
  carvalho: { tex: "carvalho", esc: [2, 1], rug: 1, det: "madeira" },
  carvalho_claro: { tex: "carvalho_claro", esc: [2, 1], rug: 1, det: "madeira" },
  madeira_preta: { tex: "preto", esc: [2, 1], rug: 1, det: "madeira" },
  freijo: { tex: "freijo", esc: [2, 1], rug: 1, det: "madeira" },
  madeira_cinza: { tex: "cinza", esc: [2, 1], rug: 1, det: "madeira" },
  pinus: m("#c89b62", 0.6, "madeira", { tex: "carvalho", esc: [2, 1] }),
  papelao: m("#a98558", 0.9, "madeira"),
  calacatta: { tex: "calacatta", esc: [1.5, 1.5], rug: 1, f0: 0.05, det: "polido" },
  nero: { tex: "nero", esc: [1.5, 1.5], rug: 1, f0: 0.05, det: "polido" },
  verde_marm: { tex: "verde", esc: [1.5, 1.5], rug: 1, f0: 0.05, det: "polido" },
  travertino: { tex: "travertino", esc: [1.5, 1.5], rug: 1, det: "cimento" },
  concreto: { tex: "concreto", esc: [1.5, 1.5], rug: 1, det: "cimento" },
  // tecidos
  suede: m("#46474b", 0.92, "linho", { pelo: 0.35 }),
  suede_esc: m("#3a3b3f", 0.92, "linho", { pelo: 0.35 }),
  toalha: m("#6d4f35", 0.96, "laco", { pelo: 0.8 }),
  brim: m("#1a1b1e", 0.9, "linho", { pelo: 0.2 }),
  cortina: m("#cfcabf", 0.88, "linho", { pelo: 0.25, dupla: 1 }),
  linho_cru: m("#d8d0c2", 0.9, "linho", { pelo: 0.35 }),
  veludo: m("#2f4a45", 0.8, "veludo", { pelo: 1.1 }),
  couro_preto: m("#19191a", 0.42, "couro"),
  couro_caramelo: m("#8a5330", 0.42, "couro"),
  couro_branco: m("#dcd8d0", 0.42, "couro"),
  tela_som: m("#1c1d1f", 0.95, "tela"),
  tela_clara: m("#9b9da0", 0.95, "tela"),
  pelo_preto: m("#0d0e10", 1, "pelo", { pelo: 0.5 }),
  palha: m("#4b2f22", 0.9, "pelo"),
  // vidro, espelho e emissores
  vidro: m("#e9f2f0", 0.03, null, { vidro: 1, op: 0.06 }),
  vidro_fume: m("#1a1d1f", 0.04, null, { vidro: 1, op: 0.55 }),
  espelho: m("#e4e8e8", 0.03, null, { met: 1, espelho: { n: [0, 0, 1] } }),
  led: { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 60, grupo: 0 },
  led_spot: { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 90, grupo: 1 },
  led_sanca: { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 16, grupo: 2 },
  led_cort: { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 16, grupo: 3 },
  led_painel: { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 14, grupo: 4 },
  led_dec: { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 12, grupo: 5 },
  led_verm: { cor: "#ff3524", rug: 0.4, emi: [1, 0.06, 0.05], emiI: 3, grupo: 5 }
};
for (const k in { ...M_AGUA, ...M_CHAMA }) MAT[k] ||= M_AGUA[k] || M_CHAMA[k];
var memo = /* @__PURE__ */ new Map();
var corDe = (k) => {
  if (!memo.has(k)) {
    const o = MAT[k];
    memo.set(k, o ? o.vidro ? [0.8, 0.8, 0.8] : corLuz(o) : [0.5, 0.5, 0.5]);
  }
  return memo.get(k);
};
var CORES = new Proxy({}, { get: (t, k) => typeof k === "string" ? corDe(k) : void 0 });
var comMats = (extra = {}) => ({ mats: new Proxy({}, { get: (t, k) => extra[k] || MAT[k] || (k === "*" ? MAT.cinza_med : (typeof k === "string" && globalThis.SEM_MAT?.(k), void 0)) }), cores: new Proxy({}, { get: (t, k) => typeof k !== "string" ? void 0 : extra[k] ? corLuz(extra[k]) : corDe(k) }) });

export {
  M_CHAMA,
  M_ETANOL,
  M_AGUA,
  chamas,
  comFogo,
  jato,
  comAguas,
  comGiro,
  descarga,
  fios,
  comTemp,
  comAgua,
  MAT,
  comMats
};
