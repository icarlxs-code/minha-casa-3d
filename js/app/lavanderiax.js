import {
  analisa,
  arruma
} from "./c_regras_lavanderia.js";
import {
  frios,
  montaHoje
} from "./c_comodo_hoje.js";
import "./c_regras_cozinha.js";
import {
  caboSolto,
  cordaVerde,
  escovao,
  esponja,
  frascos,
  mureta,
  pano,
  ralo,
  tanque,
  varalX
} from "./c_lavanderia_pecas.js";
import "./c_pecas_roupas.js";
import {
  ALUMINIOS,
  AZL,
  CAT5 as CAT,
  CATS5 as CATS,
  ESCURA,
  PORTASQ,
  S4 as S,
  TETOS4 as TETOS,
  TOMADAS4 as TOMADAS,
  aberturas4 as aberturas,
  banheiro,
  casca4 as casca,
  comMedida,
  emprestadas,
  quarto
} from "./c_js_catalogo.js";
import "./c_banco_receitas.js";
import "./c_comodo_casca.js";
import {
  PAREDES,
  PISOS,
  REVESTIMENTOS,
  RODAPES
} from "./c_js_superficies.js";
import "./c_sala_casca.js";
import "./c_cozinha_movel.js";
import {
  vazio
} from "./c_app_estado.js";
import "./c_regras_colocar.js";
import "./c_regras_encaixe.js";
import "./c_pecas_moderno.js";
import "./c_pecas_fotos.js";
import {
  tomada
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_vida.js";
import "./c_nucleo_malha.js";
import "./c_regras_energia.js";
import "./c_luz_motor.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_luz_wasm.js";
import "./c_luz_vizinhas.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/banco/meus/lavanderia.js
var MAIS = [
  { "id": "lav_azul", "nome": "Azul de sabão", "frase": "Metro branco, armário azul e chão claro.", "pal": ["#f2f0ea", "#d9d7d2", "#2f4a57", "#edeeee"], "estado": { "estilo": "lav_azul", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "metro", "c": "#f2f0ea" }, "esq": { "o": "metro", "c": "#f2f0ea" } }, "teto": { "o": "painel", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0.05, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tanque", "o": "tq_coluna", "c": "#2f4a57", "pose": "cromo", "x": 0.3, "y": 0, "z": 1.328, "r": 3.1416 }, { "id": "maquina", "o": "ls_lg", "c": "#edeeee", "x": 1.268, "y": 0, "z": 1.25, "r": 3.1416 }, { "id": "bancada", "o": "bc_maq", "pose": "quartzo", "x": 1.248, "y": 0, "z": 1.238, "r": 3.1416, "c": null }, { "id": "armario", "o": "ar_90", "c": "#2f4a57", "x": 0, "y": 2, "z": 1.08, "r": 1.5708, "par": "esq" }, { "id": "mureta", "o": "mu_arm", "c": "#2f4a57", "x": 0.317, "y": 0, "z": 0.307, "r": 0 }, { "id": "varal", "o": "vr_tetov", "c": "#e8e7e3", "x": 0.93, "y": 2.75, "z": 0.86, "r": 0 }], "eletrica": {} } },
  { "id": "lav_praia", "nome": "Azulejo de praia", "frase": "Kit-kat azul-claro, branco e palha. Roupa seca com cara de férias.", "pal": ["#8fb7c4", "#c8a77c", "#f1efe9", "#edeeee"], "estado": { "estilo": "lav_praia", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "kitkat", "c": "#8fb7c4" }, "esq": { "o": "kitkat", "c": "#8fb7c4" } }, "teto": { "o": "dois", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0.05, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tanque", "o": "tq_gab", "c": "#f1efe9", "pose": "cromo", "x": 0.3, "y": 0, "z": 1.318, "r": 3.1416 }, { "id": "maquina", "o": "ls_lg", "c": "#edeeee", "x": 1.268, "y": 0, "z": 1.25, "r": 3.1416 }, { "id": "bancada", "o": "bc_maq", "pose": "madeira", "x": 1.248, "y": 0, "z": 1.238, "r": 3.1416, "c": null }, { "id": "armario", "o": "ar_90", "c": "#eceae5", "x": 0, "y": 2, "z": 1.08, "r": 1.5708, "par": "esq" }, { "id": "mureta", "o": "mu_reves", "c": "#e9e6df", "x": 0.317, "y": 0, "z": 0.307, "r": 0 }, { "id": "varal", "o": "vr_tetov", "c": "#e8e7e3", "x": 0.93, "y": 2.75, "z": 0.86, "r": 0 }, { "id": "jiboia", "o": "planta_jiboia", "x": 0.317, "y": 0.951, "z": 0.307, "r": 0.4, "sobre": "mureta", "c": null }], "eletrica": {} } },
  { "id": "lav_marmore", "nome": "Calacatta", "frase": "Pedra branca até o teto e marcenaria nogueira: ninguém diz que é lavanderia.", "pal": ["#e9e7e3", "#e6e4e0", "#f1efe9", "#eceded"], "estado": { "estilo": "lav_marmore", "piso": { "o": "marmore", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "calacatta", "c": null }, "esq": { "o": "calacatta", "c": null } }, "teto": { "o": "painel", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0.05, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tanque", "o": "tq_gabnog", "c": "#f1efe9", "pose": "latao", "x": 0.3, "y": 0, "z": 1.318, "r": 3.1416 }, { "id": "maquina", "o": "ls_samsung", "c": "#eceded", "x": 1.268, "y": 0, "z": 1.25, "r": 3.1416 }, { "id": "bancada", "o": "bc_maq", "pose": "quartzo", "x": 1.248, "y": 0, "z": 1.238, "r": 3.1416, "c": null }, { "id": "armario", "o": "ar_90", "c": "#70503a", "x": 0, "y": 2, "z": 1.08, "r": 1.5708, "par": "esq" }, { "id": "mureta", "o": "mu_arm", "c": "#70503a", "x": 0.317, "y": 0, "z": 0.307, "r": 0 }, { "id": "varal", "o": "vr_teto", "c": "#e8e7e3", "x": 0.93, "y": 2.75, "z": 0.86, "r": 0 }], "eletrica": {} } },
  { "id": "lav_preta", "nome": "Preta e madeira", "frase": "Quadradinho preto, madeira clara e metal escuro.", "pal": ["#232427", "#4b4d50", "#26272a", "#4a4d51"], "estado": { "estilo": "lav_preta", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "quadrado", "c": "#232427" }, "esq": { "o": "quadrado", "c": "#232427" } }, "teto": { "o": "linha", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0.05, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tanque", "o": "tq_coluna", "c": "#26272a", "pose": "preto", "x": 0.3, "y": 0, "z": 1.328, "r": 3.1416 }, { "id": "maquina", "o": "ls_samsung", "c": "#4a4d51", "x": 1.268, "y": 0, "z": 1.25, "r": 3.1416 }, { "id": "bancada", "o": "bc_maq", "pose": "madeira", "x": 1.248, "y": 0, "z": 1.238, "r": 3.1416, "c": null }, { "id": "armario", "o": "ar_90", "c": "#c8a77c", "x": 0, "y": 2, "z": 1.08, "r": 1.5708, "par": "esq" }, { "id": "mureta", "o": "mu_arm", "c": "#c8a77c", "x": 0.317, "y": 0, "z": 0.307, "r": 0 }, { "id": "varal", "o": "vr_teto", "c": "#1a1b1c", "x": 0.93, "y": 2.75, "z": 0.86, "r": 0 }, { "id": "jiboia", "o": "planta_jiboia", "x": 0.317, "y": 0.951, "z": 0.307, "r": 0.4, "sobre": "mureta", "c": null }], "eletrica": {} } },
  { "id": "lav_granilite", "nome": "Granilite", "frase": "Granilite com pontinhos coloridos e armário cor de areia.", "pal": ["#dcd9d2", "#a3a4a4", "#f1efe9", "#edeeee"], "estado": { "estilo": "lav_granilite", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "granilite", "c": null }, "esq": { "o": "granilite", "c": null } }, "teto": { "o": "dois", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0.05, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tanque", "o": "tq_gab", "c": "#f1efe9", "pose": "cromo", "x": 0.3, "y": 0, "z": 1.318, "r": 3.1416 }, { "id": "maquina", "o": "ls_lg", "c": "#edeeee", "x": 1.268, "y": 0, "z": 1.25, "r": 3.1416 }, { "id": "bancada", "o": "bc_maq", "pose": "quartzo", "x": 1.248, "y": 0, "z": 1.238, "r": 3.1416, "c": null }, { "id": "armario", "o": "ar_90n", "c": "#b9ae9f", "x": 0, "y": 2, "z": 1.08, "r": 1.5708, "par": "esq" }, { "id": "mureta", "o": "mu_arm", "c": "#b9ae9f", "x": 0.317, "y": 0, "z": 0.307, "r": 0 }, { "id": "varal", "o": "vr_tetov", "c": "#e8e7e3", "x": 0.93, "y": 2.75, "z": 0.86, "r": 0 }], "eletrica": {} } }
];

// v2/js/lavanderia/itens.js
var PI = Math.PI;
var E = PI / 2;
var { W, D } = S;
var TQ = { x: 0.3, z: D - 0.222 };
var LISTA = [
  ["tom_maq", () => tomada({ mods: ["T"] }), { pos: [0.98, 0.72, D], rot: PI }],
  ["interruptor", () => tomada({ mods: ["I"] }), { pos: [W, 1.24, 0.86], rot: -E }],
  ["ralo", ralo, { pos: [0.76, 0, 0.98] }],
  ["corda", cordaVerde, { pos: [W, 2.35, 1.38], rot: -E }],
  ["mureta", () => mureta(), { pos: [S.M.w / 2, 0, S.M.d / 2] }],
  ["tanque", () => tanque(), { pos: [TQ.x, 0, TQ.z], rot: PI }],
  ["varal", () => varalX(), { pos: [1.02, 0, 1.06], rot: 0.06 }],
  ["pano", pano, { pos: [0.44, 0.864, D - 0.03], rot: 0.3, sobre: "tanque" }],
  ["esponja", esponja, { pos: [0.18, 0.864, D - 0.034], rot: PI, sobre: "tanque" }],
  ["escovao", escovao, { pos: [0.84, 0, 0.74], rot: 0.7 }],
  ["cabo", caboSolto, { pos: [1.1, 0, 0.42] }],
  ["frascos", frascos, { pos: [0.9, 1.5722, D + 0.066], sobre: "janela" }]
];
var N = {
  mureta: { c0: [0, 0, 0], nome: "Sua mureta do poço de luz", classe: "mureta", apoio: "chao", troca: "mureta", dim: [0.62, 0.92, 0.6], tampos: [] },
  tanque: { c0: [0, 0, 0], nome: "Seu tanque de louça", classe: "tanque", apoio: "chao", troca: "tanque", agua: 1, liga: ["Abrir a torneira", "Fechar a torneira"], frente: 0.55, dim: [0.52, 1.19, 0.44], caixas: [{ c: [0, 0.73, 0], d: [0.52, 0.26, 0.44] }, { c: [0, 0.3, -0.05], d: [0.21, 0.6, 0.19] }], tampos: [{ y: 0.861, w: 0.5, d: 0.04, z: -0.19 }] },
  varal: { c0: [0, 0, 0], nome: "Seu varal de chão", classe: "varal", apoio: "chao", troca: "varal", dim: [1.16, 0.95, 0.52], caixas: [{ c: [0, 0.8, 0], d: [1.16, 0.3, 0.52] }, { c: [0, 0.02, 0], d: [1.14, 0.04, 0.5] }] },
  pano: { nome: "Pano verde-água", dim: [0.15, 0.04, 0.11] },
  esponja: { nome: "Esponja", dim: [0.105, 0.03, 0.07] },
  escovao: { nome: "Escova de lavar", dim: [0.13, 0.05, 0.06] },
  cabo: { nome: "Cabo solto no chão", dim: [0.9, 0.02, 0.5] },
  frascos: { nome: "Produtos da janela", dim: [0.32, 0.24, 0.08] }
};
var { CAT_ATUAL, ITENS, FIXOS } = montaHoje({ LISTA, PRESOS: ["tom_maq", "interruptor", "ralo", "corda"], N, MED: {}, amb: "lavanderia" });

// v2/js/lavanderia/estilos.js
var { W: W2, D: D2, H } = S;
var PI2 = Math.PI;
var E2 = PI2 / 2;
var g = (on, int, k, cor = null) => ({ on: !!on, int, k, cor });
var luz = (k) => ({ exp: 0.2, g: [g(1, 1, k), g(1, 0.9, k), g(1, 0.9, k), g(1, 0.7, 3e3), g(1, 1, k), g(1, 1, k), g(1, 1, 6500), g(1, 1, 4e3)] });
var it = { tq: (o2, c, pose = "cromo", d = 0.44) => ({ id: "tanque", o: o2, c, pose, x: 0.3, y: 0, z: D2 - d / 2 - 2e-3, r: PI2 }), mq: (o2, c) => ({ id: "maquina", o: o2, c, x: 1.268, y: 0, z: D2 - 0.3, r: PI2 }), mu: (o2, c) => ({ id: "mureta", o: o2, c, x: 0.317, y: 0, z: 0.307, r: 0 }), vt: (c, o2 = "vr_teto") => ({ id: "varal", o: o2, c, x: 0.93, y: H, z: 0.86, r: 0 }), bc: (pose) => ({ id: "bancada", o: "bc_maq", pose, x: W2 - 0.352, y: 0, z: D2 - 0.312, r: PI2 }), ar: (o2, c, h = 0.6) => ({ id: "armario", o: o2, c, x: 0, y: 1.7 + h / 2, z: D2 - 0.47, r: E2, par: "esq" }), jb: (x, z, y, sobre) => ({ id: "jiboia", o: "planta_jiboia", x, y, z, r: 0.4, sobre }), ct: (c) => ({ id: "cesto", o: "ct_vime", c, x: 0.9, y: 0, z: 0.24, r: 0 }) };
var e = (id, nome, frase, par, piso, teto, rod, itens, k = 4e3, mod = {}) => ({ id, nome, frase, estado: { estilo: id, piso, paredes: par, teto, rodape: rod, portas: { PL: 0, bas: 0.7 }, modelos: { PL: mod.PL || { o: "atual", c: null }, bas: { o: "atual", c: mod.bas || null } }, luz: luz(k), itens } });
var P = (fun, dir, tras, esq) => ({ fun, dir, tras, esq });
var o = (o2, c = null) => ({ o: o2, c });
var T = { o: "atual", c: null };
var ESTILOS = [
  e("lav_aproveita", "Aproveita o que você tem", "Seu tanque e o azulejo ficam. Entram parede clara, luz, máquina e varal no teto.", P(o("branco"), o("branco"), T, o("branco")), T, o("painel"), T, [{ id: "tanque", o: "at_tanque", x: 0.3, y: 0, z: D2 - 0.222, r: PI2, real: true }, it.mu("mu_reves", "#e9e6df"), it.mq("ls_samsung", "#eceded"), it.vt("#e8e7e3"), it.jb(0.317, 0.307, 0.951, "mureta")]),
  e("lav_clara", "Clara com carvalho", "Metro branco, piso de madeira que pode molhar e tudo guardado atrás das portas.", P(o("branco"), o("branco"), o("metro"), o("metro")), o("madeira_clara"), o("dois"), o("branco10"), [it.tq("tq_gab", "#f1efe9", "cromo", 0.46), it.mq("ls_lg", "#edeeee"), it.bc("madeira"), it.ar("ar_90", "#c8a77c"), it.mu("mu_arm", "#c8a77c"), it.vt("#e8e7e3", "vr_tetov"), it.jb(0.317, 0.307, 0.951, "mureta")], 4e3, { PL: o("atual", "#e9e7e1"), bas: "#e9e7e1" }),
  e("lav_grafite", "Grafite de verdade", "O escuro que você já tem, liso e bem iluminado, com louça preta.", P(o("grafite"), o("grafite"), o("nero"), o("grafite")), o("porc_grafite"), o("escuro"), o("preto7"), [it.tq("tq_coluna", "#26272a", "preto"), it.mq("ls_lg", "#232427"), it.bc("granito"), it.mu("mu_reves", "#3b3d41"), it.vt("#1a1b1c")], 3500, { PL: o("atual", "#1b1c1e"), bas: "#1b1c1e" }),
  e("lav_salvia", "Verde sálvia", "Kit-kat verde atrás do tanque, armário na mesma cor e quartzo claro.", P(o("branco"), o("branco"), o("kitkat", "#8fa08a"), o("kitkat", "#8fa08a")), o("porc_claro"), o("painel"), o("branco10"), [it.tq("tq_gab", "#f1efe9", "ouro", 0.46), it.mq("ls_samsung", "#eceded"), it.bc("quartzo"), it.ar("ar_90n", "#8b9883", 0.8), it.mu("mu_arm", "#8b9883"), it.vt("#e8e7e3"), it.jb(0.317, 0.307, 0.951, "mureta")], 3500, { PL: o("atual", "#e9e7e1"), bas: "#e9e7e1" }),
  e("lav_industrial", "Industrial", "Cimento, linha de luz preta, tanque cinza e varal de teto preto.", P(o("concreto"), o("concreto"), o("cimenticio"), o("concreto")), o("cimento"), o("linha"), o("preto7"), [it.tq("tq_coluna", "#9c9ea0", "preto"), it.mq("ls_samsung", "#4a4d51"), it.bc("madeira"), it.mu("mu_reves", "#3b3d41"), it.vt("#1a1b1c"), it.jb(0.317, 0.307, 0.951, "mureta")], 3500, { PL: o("atual", "#1b1c1e"), bas: "#1b1c1e" }),
  e("lav_terracota", "Terracota quente", "Parede cor de barro, cesto trançado e piso de granilite.", P(o("terracota"), o("terracota"), o("quadrado"), o("terracota")), o("porc_claro"), o("dois"), o("branco10"), [it.tq("tq_coluna", "#f1efe9", "ouro"), it.mq("ls_lg", "#edeeee"), it.bc("madeira"), it.mu("mu_reves", "#cbbda6"), it.vt("#e8e7e3"), it.jb(0.317, 0.307, 0.951, "mureta")], 3e3, { PL: o("atual", "#e9e7e1") })
];

// v2/js/projetos/lavanderia.js
var i = vazio("lavanderia");
var { W: W3, D: D3, H: H2 } = S;
i.painel.o = "sem";
i.portas = { bas: 0.35, PL: 0 };
i.modelos = { bas: { o: "atual", c: null }, PL: { o: "atual", c: null } };
i.luz.exp = 0.9;
i.itens = ITENS.map((q) => q.id === "tanque" ? { ...q, on: false } : q);
var lavanderia_default = {
  id: "lavanderia",
  nome: "Minha lavanderia",
  tipo: "lavanderia",
  W: W3,
  D: D3,
  H: H2,
  HL: S.HL,
  corte: D3,
  paredes: ["fun", "dir", "tras", "esq"],
  tensao: 127,
  furos: [{ id: "A", nome: "porta do quarto", parede: "dir", tipo: "porta", a: S.A.a, b: S.A.b, y0: 0, y1: S.A.h, entrada: true, abre: { para: "fora", lado: "b", raio: 0.7 } }, { id: "J", nome: "janela", parede: "tras", tipo: "janela", a: S.J.a, b: S.J.b, y0: S.J.y0, y1: S.J.y1 }],
  tomadas: TOMADAS,
  quadro: null,
  painel: null,
  cortina: null,
  lampada: { x: S.luz.x, z: S.luz.z },
  apoios: [{ id: "janela", nome: "peitoril da janela", x: (S.J.a + S.J.b) / 2, y: S.J.y0 + 0.022, z: D3 + 0.066, w: 0.5, d: 0.12, livre: 0.42 }],
  vistas: [{ nome: "Da porta", p: [1.44, 1.62, 0.3], a: [0.42, 0.92, 1.3] }, { nome: "Tanque", p: [0.92, 1.5, 0.72], a: [0.22, 0.84, 1.4] }, { nome: "Poço de luz", p: [1.3, 1.7, 1.22], a: [0.3, 0.86, 0.3] }, { nome: "Claraboia", p: [1.3, 1.2, 1.3], a: [0.6, 2.75, 0.26] }, { nome: "Porta do quarto", p: [0.24, 1.6, 0.92], a: [1.6, 1.1, 0.4] }, { nome: "Vista de cima", p: [W3 / 2, 4.7, D3 / 2 + 0.02], a: [W3 / 2, 0, D3 / 2] }],
  inicial: i
};

// v2/js/ambientes/lavanderia.js
var at = { nome: "Como é hoje" };
var S2 = S;
var sem = (o2, L) => Object.fromEntries(Object.entries(o2).filter(([k]) => !L.includes(k)));
var lavanderia_default2 = {
  id: "lavanderia",
  nome: "Lavanderia",
  proj: lavanderia_default,
  S: S2,
  casca,
  vizinhos: [["quarto", quarto], ["banheiro", banheiro]],
  aberturas,
  atrasCortina: [],
  parAtual: { fun: ESCURA, dir: ESCURA, tras: AZL, esq: ESCURA },
  cortina: () => [],
  abas: ["estilos", "pecas", "teto", "paredes", "piso", "portas", "luz", "energia", "dicas"],
  nomesAbas: { estilos: "Projetos prontos", pecas: "Tanque, máquina e varal", portas: "Porta e janela" },
  paredes: { tras: "Do tanque", esq: "Do canto", fun: "Do poço de luz", dir: "Da porta" },
  nomesP: { tras: "parede do tanque", esq: "parede do canto", fun: "parede do poço de luz", dir: "parede da porta" },
  portas: { PL: { nome: "Porta do quarto", curto: "Porta", T: "PORTASQ", item: "plf", toca: ["plf"] }, bas: { nome: "Janela basculante", curto: "Janela", T: "ALUMINIOS", item: "bas", toca: ["bas"] } },
  iguais: [],
  comodoEm: (k) => k === "viz_quarto" ? "quarto" : null,
  saidas: { quarto: { p: [1.2, 1.6, 0.4], a: [3, 1.2, 0.6], porta: "PL" } },
  entradas: { quarto: { p: [1.44, 1.62, 0.3], a: [0.42, 0.92, 1.3] } },
  analisa,
  arruma,
  raiox: () => import("./raiox_geral.js").then((m) => m.raioxDe(lavanderia_default, S2.desl, { interruptor: { parede: "dir", y: 1.24, z: 0.86 }, agua: [{ id: "a1", de: ["tanque", "maquina"], tipo: "agua", d: 0.025, pts: [[0.045, 2.7, 0.035], [0.045, 0.86, 0.035], [0.045, 0.6, 0.06], [-0.05, 0.6, 0.1], [-0.05, 0.6, 1.6], [0.3, 0.6, 1.6], [0.3, 1.13, 1.6]], txt: "Água do tanque: desce pelo cano branco do poço de luz, com o registro da lavanderia" }, { id: "e1", de: ["tanque"], tipo: "esgoto", d: 0.05, pts: [[0.3, 0.5, 1.33], [0.3, 0.1, 1.33], [0.3, -0.1, 1.33], [0.76, -0.12, 0.98]], txt: "Esgoto do tanque até o ralo" }, { id: "e2", de: ["maquina"], tipo: "esgoto", d: 0.05, pts: [[1.05, 0.75, 1.6], [1.05, -0.1, 1.6], [0.76, -0.12, 0.98]], txt: "Esgoto da máquina: precisa de um tubo alto na parede, a 75 cm do chão" }] })),
  mini: { parede: AZL },
  gruposFixos: [0, 7],
  grupos: {},
  lib: { CAT: comMedida({ ...emprestadas("lavanderia", CAT), ...CAT_ATUAL, ...CAT }), FIXOS, ITENS0: ITENS, CATS: [...CATS, { id: "meus", nome: "Os seus de hoje" }], PISOS: { atual: at, ...sem(PISOS, ["carpete"]) }, PAREDES: { atual: { ...PAREDES.atual, nome: "Como é hoje", txt: "Três paredes escuras e uma de azulejo." }, ...REVESTIMENTOS, ...sem(PAREDES, ["atual", "marmore"]) }, RODAPES: { atual: at, ...RODAPES }, CORTINAS: { atual: { nome: "Sem nada" } }, PORTASQ, ALUMINIOS, TETOS, ESTILOS: frios({ ...CAT_ATUAL, ...CAT }, [...ESTILOS, ...MAIS]) }
};
export {
  lavanderia_default2 as default
};
