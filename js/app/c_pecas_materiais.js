import {
  MEDIA,
  corLuz
} from "./c_nucleo_shader.js";

// v2/js/pecas/materiais.js
MEDIA.granito = [104, 82, 66];
MEDIA.flor = [231, 230, 228];
Object.assign(MEDIA, { dono_batente: [101, 81, 73], dono_ambar: [176, 118, 51], dono_porta: [80, 44, 29], dono_pinho: [171, 111, 57], dono_mdf: [184, 158, 122], dono_granito: [121, 105, 83], dono_painel: [24, 24, 25] });
var m = (cor, rug, det, o = {}) => ({ cor, rug, det, ...o });
var MAT = {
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
  mescla: { tex: "mescla", cor: "#b4aea8", esc: [0.8, 0.8], rug: 1, det: "linho", detA: 0.6, pelo: 0.3 },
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
var memo = /* @__PURE__ */ new Map();
var corDe = (k) => {
  if (!memo.has(k)) {
    const o = MAT[k];
    memo.set(k, o ? o.vidro ? [0.8, 0.8, 0.8] : corLuz(o) : [0.5, 0.5, 0.5]);
  }
  return memo.get(k);
};
var CORES = new Proxy({}, { get: (t, k) => typeof k === "string" ? corDe(k) : void 0 });
var comMats = (extra = {}) => ({ mats: new Proxy({}, { get: (t, k) => extra[k] || MAT[k] || (k === "*" ? MAT.cinza_med : void 0) }), cores: new Proxy({}, { get: (t, k) => typeof k !== "string" ? void 0 : extra[k] ? corLuz(extra[k]) : corDe(k) }) });

export {
  MAT,
  comMats
};
