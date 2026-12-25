import {
  MEDIA
} from "./c_nucleo_shader.js";

// v2/js/pecas/fotos.js
Object.assign(MEDIA, { f_linho: [204, 204, 204], f_veludo: [199, 199, 199], f_couro: [189, 189, 189], f_la: [199, 199, 199], f_carv: [144, 121, 98], f_nog: [138, 106, 81], f_lamin: [205, 183, 163], f_piso_carv: [162, 118, 84], f_espinha: [147, 112, 77], f_reboco: [187, 184, 180], f_argila: [204, 204, 204], f_tij_branco: [220, 215, 211], f_tijolo: [168, 112, 93], f_placa: [160, 160, 161], f_conc_esc: [104, 101, 97], f_marm: [172, 173, 182], f_carpete: [183, 183, 183], f_tecido: [199, 199, 199], f_metal: [219, 219, 219], f_canelado: [188, 188, 188], f_mad_esc: [63, 34, 15], f_mad_clara: [176, 144, 101] });
var f = (tex, esc, o) => (cor, x = {}) => ({ tex: "f_" + tex, esc: Array.isArray(esc) ? esc : [esc, esc], cor: cor || o.cor || "#ffffff", rug: 1, ...o, ...cor ? { cor } : {}, ...x });
var F = {
  linho: f("linho", 0.34, { rug: 1.35, nor: 1.2, det: "linho", detA: 0.45, pelo: 0.3 }),
  tecido: f("tecido", 0.4, { rug: 1.45, nor: 1.1, det: "linho", detA: 0.35, pelo: 0.35 }),
  la: f("la", 0.42, { rug: 1.45, nor: 1.3, det: "linho", detA: 0.35, pelo: 0.4 }),
  veludo: f("veludo", 0.55, { rug: 1.05, nor: 0.9, det: "veludo", detA: 0.4, pelo: 1.1 }),
  canelado: f("canelado", 0.42, { rug: 1.2, nor: 1.1, det: "linho", detA: 0.3, pelo: 0.5 }),
  couro: f("couro", 0.55, { rug: 0.72, nor: 1.1, det: "couro", detA: 0.35, f0: 0.045 }),
  carpete: f("carpete", 0.6, { rug: 1.08, nor: 1.2, det: "laco", detA: 0.5, pelo: 0.5 }),
  carvalho: f("carv", [1.05, 1.05], { giro: 1, rug: 0.85, nor: 1, det: "madeira", detA: 0.45 }),
  nogueira: f("nog", [1.05, 1.05], { giro: 1, rug: 0.95, nor: 1, det: "madeira", detA: 0.45 }),
  laminado: f("lamin", [0.9, 0.9], { rug: 0.95, nor: 1, det: "madeira", detA: 0.35 }),
  madeira_escura: f("mad_esc", [1.1, 1.1], { rug: 0.9, nor: 0.8, det: "madeira", detA: 0.35 }),
  metal: f("metal", 0.45, { met: 1, rug: 0.8, nor: 0.7, det: "escovado", detA: 0.4 }),
  marmore: f("marm", [1.5, 1.5], { rug: 1.4, nor: 0.4, f0: 0.05, det: "polido", detA: 0.2 })
};

export {
  F
};
