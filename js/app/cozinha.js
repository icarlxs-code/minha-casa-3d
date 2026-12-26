import {
  frios,
  montaHoje
} from "./c_comodo_hoje.js";
import {
  analisa,
  arruma
} from "./c_regras_cozinha.js";
import {
  ALUMINIOS,
  AZULEJO,
  CAT3 as CAT,
  CATS3 as CATS,
  CHAPISCO,
  PORTASC,
  S2 as S,
  TOMADAS2 as TOMADAS,
  aberturas2 as aberturas,
  casca2 as casca,
  comMedida,
  criaTeto,
  criaTetos,
  emprestadas,
  fora,
  sala2 as sala
} from "./c_js_catalogo.js";
import "./c_banco_receitas.js";
import {
  fechaCom
} from "./c_comodo_casca.js";
import {
  PAREDES,
  PISOS,
  REVESTIMENTOS,
  RODAPES
} from "./c_js_superficies.js";
import "./c_sala_casca.js";
import {
  bancada,
  baseLiq,
  botijao,
  caixaCoco,
  caixaPlastica,
  copoAluminio,
  copoRosa,
  copoTalheres,
  esponjas,
  fio,
  fogaoAtlas,
  frigideira,
  fritadeira,
  ganchoBranco,
  ganchoCromo,
  garrafaOleo,
  geladeiraAtual,
  interfone,
  jarraLiq,
  lixeira,
  panelaEletrica,
  panoChao,
  panoFogao,
  panoVerde,
  poteMargarina,
  potePlastico,
  poteRoxo,
  rodinho,
  sobreGeladeira,
  tabuas,
  tampaLaranja,
  tampaLiq,
  tigela,
  torneira,
  vidros
} from "./c_cozinha_hoje.js";
import "./c_cozinha_movel.js";
import "./c_pecas_comida.js";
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
import {
  MAT
} from "./c_pecas_vida.js";
import {
  Molde
} from "./c_nucleo_malha.js";
import "./c_regras_energia.js";
import "./c_luz_motor.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_luz_wasm.js";
import "./c_luz_vizinhas.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/banco/meus/cozinha.js
var MAIS = [
  { "id": "coz_americana", "nome": "Americana branca", "frase": "Porta branca, metro na parede, bancada de pedra e tudo guardado.", "pal": ["#f4f2ec", "#6d4a33", "#eceae5", "#eceae5"], "estado": { "estilo": "coz_americana", "piso": { "o": "madeira_nogueira", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "metro", "c": "#f4f2ec" } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco15", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.9500000000000001, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212gas", "o": "bal_212gas@1.45+cook+lixo+gas+forno", "c": "#eceae5", "r": 1.5708, "pose": "granito", "x": 0.29, "z": 1.381, "y": 0 }, { "id": "gel_inox", "o": "gel_inox", "c": null, "r": 1.5708, "x": 0.36, "z": 0.329, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.956, "y": 0.9002, "sobre": "bal_212gas" }, { "id": "aer_212vidro", "o": "aer_212vidro@1.44x0.80+coifa:0.43+vidro", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 1.381 }, { "id": "aer_gel", "o": "aer_gel", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 2.04, "x": 0, "z": 0.329 }, { "id": "cafeteira", "o": "cafeteira", "c": "#17181a", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 2.006, "sobre": "bal_212gas" }, { "id": "torradeira", "o": "torradeira", "r": 3.1416, "x": 0.29, "y": 0.9002, "z": 1.3785, "sobre": "bal_212gas", "c": "#b6b8ba" }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "passadeira", "o": "passadeira", "r": 0, "y": 0, "x": 0.775, "z": 1.06, "c": "#8f8a80" }], "eletrica": {} } },
  { "id": "coz_italiana", "nome": "Italiana sem nada à vista", "frase": "Greige de ponta a ponta, sem puxador e pedra que sobe pela parede.", "pal": ["#d6c7ae", "#d9d7d2", "#b9ae9f", "#b9ae9f"], "estado": { "estilo": "coz_italiana", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "greige", "c": null }, "tras": { "o": "greige", "c": null }, "esq": { "o": "travertino", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "cor_parede", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.75, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212@1.45+cook+lixo+forno", "c": "#b9ae9f", "r": 1.5708, "pose": "travertino", "x": 0.29, "z": 1.381, "y": 0 }, { "id": "gel_inox", "o": "gel_inox", "c": null, "r": 1.5708, "x": 0.36, "z": 0.329, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.956, "y": 0.9002, "sobre": "bal_212" }, { "id": "aer_212", "o": "aer_212@1.44x0.80+coifa:0.43", "c": "#b9ae9f", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 1.381 }, { "id": "aer_gel", "o": "aer_gel", "c": "#b9ae9f", "r": 1.5708, "par": "esq", "y": 2.04, "x": 0, "z": 0.329 }, { "id": "purificador", "o": "purificador", "c": "#eeedea", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 2.006, "sobre": "bal_212" }, { "id": "ervas2", "o": "ervas2", "r": 0, "x": 1.385, "z": 0.095, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "c": "#b6b8ba", "r": 3.1416, "x": 0.724, "z": 1.94, "y": 0 }], "eletrica": {} } },
  { "id": "coz_preta", "nome": "Preta com pedra branca", "frase": "Marcenaria preta, calacatta e uma linha de luz.", "pal": ["#e9e7e3", "#4b4d50", "#1c1d1f", "#1c1d1f"], "estado": { "estilo": "coz_preta", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "calacatta", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212@1.45+cook+lixo+forno", "c": "#1c1d1f", "r": 1.5708, "pose": "calacatta", "x": 0.29, "z": 1.381, "y": 0 }, { "id": "gel_preta", "o": "gel_preta", "c": null, "r": 1.5708, "x": 0.36, "z": 0.329, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.956, "y": 0.9002, "sobre": "bal_212" }, { "id": "aer_212vidro", "o": "aer_212vidro@1.44x0.80+coifa:0.43+vidro", "c": "#1c1d1f", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 1.381 }, { "id": "aer_gel", "o": "aer_gel", "c": "#1c1d1f", "r": 1.5708, "par": "esq", "y": 2.04, "x": 0, "z": 0.329 }, { "id": "cafeteira", "o": "cafeteira", "c": "#17181a", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 2.006, "sobre": "bal_212" }, { "id": "facas", "o": "facas", "c": null, "r": 1.5708, "par": "esq", "y": 1.3, "x": 0, "z": 1.394 }, { "id": "ervas2", "o": "ervas2", "r": 0, "x": 1.385, "z": 0.095, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "c": "#17181a", "r": 3.1416, "x": 0.724, "z": 1.94, "y": 0 }], "eletrica": {} } },
  { "id": "coz_carvalho", "nome": "Carvalho por inteiro", "frase": "Madeira clara embaixo e em cima, quartzo branco e muita luz.", "pal": ["#f1efe9", "#a3a4a4", "#c8a77c", "#c8a77c"], "estado": { "estilo": "coz_carvalho", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "quadrado", "c": "#f1efe9" } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212@1.50+cook+lixo+forno", "c": "#c8a77c", "r": 1.5708, "pose": "quartzo", "x": 0.29, "z": 1.356, "y": 0 }, { "id": "gel_branca", "o": "gel_branca", "c": null, "r": 1.5708, "x": 0.325, "z": 0.304, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.906, "y": 0.9002, "sobre": "bal_212" }, { "id": "aer_212", "o": "aer_212@1.49x0.80+coifa:0.45", "c": "#c8a77c", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 1.356 }, { "id": "aer_gel", "o": "aer_gel", "c": "#c8a77c", "r": 1.5708, "par": "esq", "y": 1.98, "x": 0, "z": 0.304 }, { "id": "chaleira", "o": "chaleira", "c": "#dcd3c0", "r": 3.1416, "x": 0.29, "y": 0.9002, "z": 1.9935, "sobre": "bal_212" }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "passadeira", "o": "passadeira", "r": 0, "y": 0, "x": 0.775, "z": 1.06, "c": "#8f8a80" }], "eletrica": {} } },
  { "id": "coz_marinho", "nome": "Azul e latão", "frase": "Azul por baixo, branco por cima e metro cor de creme.", "pal": ["#efe8d8", "#a97c50", "#2f4a57", "#eceae5"], "estado": { "estilo": "coz_marinho", "piso": { "o": "espinha", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "metro", "c": "#efe8d8" } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.85, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212@1.45+cook+lixo+forno", "c": "#2f4a57", "r": 1.5708, "pose": "calacatta", "x": 0.29, "z": 1.381, "y": 0 }, { "id": "gel_inox", "o": "gel_inox", "c": null, "r": 1.5708, "x": 0.36, "z": 0.329, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.956, "y": 0.9002, "sobre": "bal_212" }, { "id": "aer_212", "o": "aer_212@1.44x0.80+coifa:0.43", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 1.381 }, { "id": "aer_gel", "o": "aer_gel", "c": "#2f4a57", "r": 1.5708, "par": "esq", "y": 2.04, "x": 0, "z": 0.329 }, { "id": "cafeteira", "o": "cafeteira", "c": "#17181a", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 2.006, "sobre": "bal_212" }, { "id": "prat_nog", "o": "prat_nog", "c": null, "r": -1.5708, "par": "dir", "y": 1.6, "x": 1.55, "z": 1.424 }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "passadeira", "o": "passadeira", "r": 0, "y": 0, "x": 0.775, "z": 1.06, "c": "#46484c" }], "eletrica": {} } },
  { "id": "coz_granilite", "nome": "Granilite retrô", "frase": "Granilite no tampo, sálvia nas portas e o azulejo quadrado da casa da avó, novo.", "pal": ["#dfe6da", "#d9d7d2", "#eeedea", "#b6b8ba"], "estado": { "estilo": "coz_granilite", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "quadrado", "c": "#dfe6da" } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_158", "o": "bal_158@1.50+lixo", "c": "#8b9883", "r": 1.5708, "pose": "granilite", "x": 0.275, "z": 0.764, "y": 0 }, { "id": "gel_branca", "o": "gel_branca", "c": null, "r": 1.5708, "x": 0.325, "z": 1.816, "y": 0 }, { "id": "fogao4", "o": "fogao4", "c": "#eeedea", "r": 3.1416, "on": false, "x": 1.259, "z": 1.805, "y": 0 }, { "id": "aer_158", "o": "aer_158@1.49x0.80", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 0.764 }, { "id": "aer_gel", "o": "aer_gel", "c": "#8b9883", "r": 1.5708, "par": "esq", "y": 1.98, "x": 0, "z": 1.816 }, { "id": "torradeira", "o": "torradeira", "c": "#eeedea", "r": 1.5708, "x": 0.275, "y": 0.9002, "z": 1.064, "sobre": "bal_158" }, { "id": "chaleira", "o": "chaleira", "c": "#dcd3c0", "r": 3.1416, "x": 0.275, "y": 0.9002, "z": 0.824, "sobre": "bal_158" }, { "id": "fruteira", "o": "fruteira", "c": null, "r": 1.5708, "x": 0.275, "y": 0.9002, "z": 1.386, "sobre": "bal_158" }, { "id": "ervas", "o": "ervas", "c": null, "r": 3.1416, "x": 0.275, "y": 0.9002, "z": 0.089, "sobre": "bal_158" }, { "id": "passadeira", "o": "passadeira", "r": 0, "y": 0, "x": 0.775, "z": 1.06, "c": "#6b7a66" }], "eletrica": {} } },
  { "id": "coz_concreto", "nome": "Concreto e nogueira", "frase": "Cinza de obra com madeira escura: loft de gente que cozinha.", "pal": ["#a7a8a8", "#a7a8a8", "#70503a", "#46494d"], "estado": { "estilo": "coz_concreto", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "cinza", "c": null }, "dir": { "o": "cinza", "c": null }, "tras": { "o": "cinza", "c": null }, "esq": { "o": "cimenticio", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "grafite10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.9500000000000001, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212@1.45+cook+lixo+forno", "c": "#70503a", "r": 1.5708, "pose": "cinza", "x": 0.29, "z": 1.381, "y": 0 }, { "id": "gel_preta", "o": "gel_preta", "c": null, "r": 1.5708, "x": 0.36, "z": 0.329, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.956, "y": 0.9002, "sobre": "bal_212" }, { "id": "aer_158micro", "o": "aer_158micro@1.44x0.80+coifa:0.43+micro", "c": "#46494d", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 1.381 }, { "id": "aer_gel", "o": "aer_gel", "c": "#46494d", "r": 1.5708, "par": "esq", "y": 2.04, "x": 0, "z": 0.329 }, { "id": "facas", "o": "facas", "c": null, "r": 1.5708, "par": "esq", "y": 1.3, "x": 0, "z": 1.394 }, { "id": "liquidificador", "o": "liquidificador", "c": "#17181a", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 2.006, "sobre": "bal_212" }, { "id": "prat_nog", "o": "prat_nog", "c": null, "r": -1.5708, "par": "dir", "y": 1.6, "x": 1.55, "z": 1.424 }, { "id": "lix_sensor", "o": "lix_sensor", "c": "#17181a", "r": 3.1416, "x": 0.724, "z": 1.94, "y": 0 }, { "id": "passadeira", "o": "passadeira", "r": 0, "y": 0, "x": 0.775, "z": 1.06, "c": "#46484c" }], "eletrica": {} } },
  { "id": "coz_grega", "nome": "Branco e azul do mar", "frase": "Kit-kat azul, branco em tudo e tempero na janela.", "pal": ["#5b87a0", "#d9d7d2", "#eceae5", "#eceae5"], "estado": { "estilo": "coz_grega", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "kitkat", "c": "#5b87a0" } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212gas", "o": "bal_212gas@1.50+cook+lixo+gas+forno", "c": "#eceae5", "r": 1.5708, "pose": "quartzo", "x": 0.29, "z": 1.356, "y": 0 }, { "id": "gel_branca", "o": "gel_branca", "c": null, "r": 1.5708, "x": 0.325, "z": 0.304, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.906, "y": 0.9002, "sobre": "bal_212gas" }, { "id": "aer_212", "o": "aer_212@1.49x0.80+coifa:0.45", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 1.356 }, { "id": "aer_gel", "o": "aer_gel", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 1.98, "x": 0, "z": 0.304 }, { "id": "ervas", "o": "ervas", "c": null, "r": 3.1416, "x": 0.29, "y": 0.9002, "z": 2.026, "sobre": "bal_212gas" }, { "id": "purificador", "o": "purificador", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 1.331, "sobre": "bal_212gas", "c": "#eeedea" }, { "id": "passadeira", "o": "passadeira", "r": 0, "y": 0, "x": 0.775, "z": 1.06, "c": "#8f8a80" }], "eletrica": {} } },
  { "id": "coz_compacta", "nome": "Pequena que faz tudo", "frase": "Torre com forno e micro, bancada livre e nada em cima dela.", "pal": ["#dcdad5", "#a3a4a4", "#eceae5", "#eceae5"], "estado": { "estilo": "coz_compacta", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "porcelanato", "c": null } }, "teto": { "o": "painel60", "c": null }, "rodape": { "o": "aluminio", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_152", "o": "bal_152@1.50+cook+lixo", "c": "#eceae5", "r": 1.5708, "pose": "cinza", "x": 0.29, "z": 0.764, "y": 0 }, { "id": "gel_uma", "o": "gel_uma", "c": null, "r": 1.5708, "x": 0.325, "z": 1.816, "y": 0 }, { "id": "torre_forno", "o": "torre_forno", "c": "#eceae5", "r": 3.1416, "x": 1.194, "z": 1.83, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.314, "y": 0.9002, "sobre": "bal_152" }, { "id": "aer_152", "o": "aer_152@1.49x0.80+coifa:0.45", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 1.95, "x": 0, "z": 0.764 }, { "id": "aer_gel", "o": "aer_gel", "c": "#eceae5", "r": 1.5708, "par": "esq", "y": 1.73, "x": 0, "z": 1.816 }, { "id": "purificador", "o": "purificador", "c": "#eeedea", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 1.4015, "sobre": "bal_152" }, { "id": "lix_dupla", "o": "lix_dupla", "c": null, "r": 0, "x": 0.804, "z": 0.185, "y": 0 }, { "id": "ganchos", "o": "ganchos", "c": null, "r": 1.5708, "par": "esq", "y": 1.34, "x": 0, "z": 0.784 }], "eletrica": {} } },
  { "id": "coz_vinho", "nome": "Terracota e nogueira", "frase": "Kit-kat de barro, madeira escura e luz de fim de tarde.", "pal": ["#8f4f3a", "#a8794f", "#70503a", "#ddd6c8"], "estado": { "estilo": "coz_vinho", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "kitkat", "c": "#8f4f3a" } }, "teto": { "o": "ripado", "c": null }, "rodape": { "o": "madeira", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.8, "k": 2700, "cor": null }, { "on": true, "int": 0.9500000000000001, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212@1.45+cook+lixo+forno", "c": "#70503a", "r": 1.5708, "pose": "travertino", "x": 0.29, "z": 1.381, "y": 0 }, { "id": "gel_inox", "o": "gel_inox", "c": null, "r": 1.5708, "x": 0.36, "z": 0.329, "y": 0 }, { "id": "cook4", "o": "cook4", "c": null, "r": 1.5708, "on": false, "x": 0.302, "z": 0.956, "y": 0.9002, "sobre": "bal_212" }, { "id": "aer_212", "o": "aer_212@1.44x0.80+coifa:0.43", "c": "#ddd6c8", "r": 1.5708, "par": "esq", "y": 1.9, "x": 0, "z": 1.381 }, { "id": "aer_gel", "o": "aer_gel", "c": "#70503a", "r": 1.5708, "par": "esq", "y": 2.04, "x": 0, "z": 0.329 }, { "id": "cafeteira", "o": "cafeteira", "c": "#17181a", "r": 1.5708, "x": 0.29, "y": 0.9002, "z": 2.006, "sobre": "bal_212" }, { "id": "temperos", "o": "temperos", "c": null, "r": 1.5708, "par": "esq", "y": 1.34, "x": 0, "z": 1.384 }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "passadeira", "o": "passadeira", "r": 0, "y": 0, "x": 0.775, "z": 1.06, "c": "#a3694c" }], "eletrica": {} } }
];

// v2/js/cozinha/medidas.js
var MED = {
  "tom_fogao": [[0.077, 0.117, 0.055], [0, 0, 0.0275]],
  "tom_lix": [[0.077, 0.117, 0.015], [0, 0, 75e-4]],
  "tom_banc": [[0.077, 0.117, 0.055], [0, 0, 0.0275]],
  "tom_louca": [[0.077, 0.117, 0.015], [0, 0, 75e-4]],
  "tom_gel": [[0.077, 0.117, 0.055], [0, 0, 0.0275]],
  "interruptor": [[0.077, 0.117, 0.0187], [0, 0, 93e-4]],
  "interfone": [[0.09, 0.4616, 0.042], [-6e-3, -0.117, 0.021]],
  "gancho1": [[0.042, 0.0544, 0.0554], [0, -62e-4, 0.0277]],
  "gancho2": [[0.042, 0.0628, 0.034], [0, -0.0104, 0.017]],
  "fogao": [[0.484, 0.8524, 0.5275], [0, 0.4262, 0.0138]],
  "botijao": [[0.362, 0.5705, 0.3702], [0, 0.2853, -41e-4], [0.362, 0.5705, 0.3981], [0, 0.2853, 0.0181]],
  "baseliq": [[0.1769, 0.2559, 0.1921], [0.0154, 6e-3, -0.0123], [0.2045, 0.2559, 0.1614], [-0.019, 6e-3, -77e-4]],
  "bancada": [[1.17, 0.899, 0.5], [0, 0.4495, 0]],
  "torneira": [[0.1742, 0.3003, 0.2521], [0.0519, 0.1617, 0.1142]],
  "geladeira": [[0.5506, 1.616, 0.6308], [-3e-4, 0.808, 0.0124]],
  "sobregel": [[0.5327, 0.2049, 0.4928], [0.0127, 0.0963, 0.0184], [0.5327, 0.2049, 0.4928], [-0.0127, 0.0963, -0.0184]],
  "fritadeira": [[0.268, 0.315, 0.3571], [0, 0.1575, 0.0107]],
  "oleo": [[0.0824, 0.264, 0.0817], [0, 0.132, 3e-4], [0.0817, 0.264, 0.0824], [3e-4, 0.132, 0]],
  "potep": [[0.08, 0.186, 0.08], [0, 0.093, 0], [0.08, 0.186, 0.08], [0, 0.093, 0]],
  "panoverde": [[0.1289, 0.0283, 0.1011], [0.0107, 0.0202, 66e-4], [0.1386, 0.0283, 0.119], [0.012, 0.0202, 3e-3]],
  "jarra": [[0.1664, 0.24, 0.125], [0.0207, 0.12, 0], [0.1547, 0.24, 0.125], [0.0148, 0.12, 0]],
  "tampaliq": [[0.132, 0.039, 0.132], [0, 0.0235, 0], [0.1319, 0.039, 0.1319], [0, 0.0235, 0]],
  "rodinho": [[0.176, 0.018, 0.15], [-0.033, 0.012, 0], [0.1504, 0.018, 0.1834], [38e-4, 0.012, 0.0284]],
  "esponjas": [[0.1199, 0.0575, 0.0966], [39e-4, 0.0288, 0], [0.0902, 0.0575, 0.1202], [0, 0.0288, -18e-4]],
  "tabuas": [[0.23, 0.3297, 0.0784], [0, 0.1649, -0.0106], [0.0784, 0.3297, 0.23], [-0.0106, 0.1649, 0]],
  "talheres": [[0.0913, 0.2792, 0.077], [-72e-4, 0.1347, 0], [0.0773, 0.2792, 0.0866], [-2e-4, 0.1347, 48e-4]],
  "frigideira": [[0.376, 0.0772, 0.24], [0.068, 0.0396, 0], [0.3611, 0.0772, 0.2398], [0.0606, 0.0396, 0]],
  "copoal": [[0.07, 0.079, 0.07], [0, 0.0395, 0], [0.07, 0.079, 0.07], [0, 0.0395, 0]],
  "margarina": [[0.108, 0.071, 0.108], [0, 0.0355, 0], [0.1078, 0.071, 0.1078], [0, 0.0355, 0]],
  "poteroxo": [[0.114, 0.12, 0.114], [0, 0.06, 0], [0.114, 0.12, 0.114], [0, 0.06, 0]],
  "coporosa": [[0.077, 0.098, 0.077], [0, 0.049, 0], [0.0769, 0.098, 0.0769], [0, 0.049, 0]],
  "coco": [[0.072, 0.2296, 0.0702], [0, 0.1148, 1e-4], [0.0818, 0.2296, 0.0833], [1e-4, 0.1148, 0]],
  "vidros": [[0.4629, 0.227, 0.075], [-59e-4, 0.1135, 0], [0.4629, 0.227, 0.075], [59e-4, 0.1135, 0]],
  "panofogao": [[0.4717, 0.169, 0.48], [-0.036, -0.023, -0.0235], [0.48, 0.169, 0.4717], [-0.0235, -0.023, 0.036]],
  "tigela": [[0.172, 0.1562, 0.172], [0, 0.0801, 0], [0.172, 0.1562, 0.172], [0, 0.0801, 0]],
  "panela": [[0.3729, 0.3385, 0.2855], [-0.0354, 0.1692, -11e-4]],
  "lixeira": [[0.256, 0.365, 0.236], [0, 0.1825, 5e-3]],
  "lixeira2": [[0.2194, 0.29, 0.242], [0, 0.145, 3e-3]],
  "panochao": [[0.3297, 0.0324, 0.5383], [0.0123, 0.0202, -7e-4]],
  "tampalar": [[0.134, 85e-4, 0.134], [0, 43e-4, 0], [0.134, 85e-4, 0.134], [0, 43e-4, 0]],
  "caixapl": [[0.1785, 0.086, 0.126], [0, 0.044, 0], [0.1458, 0.086, 0.1889], [0, 0.044, 0]],
  "extensao": [[1.2563, 1.0493, 0.4478], [0.6451, 0.5125, 1.1195]]
};

// v2/js/cozinha/itens.js
var PI = Math.PI;
var H2 = PI / 2;
var G = { fun: 0, dir: -H2, tras: PI, esq: H2 };
var T = (id, o) => {
  const t = TOMADAS.find((q) => q.id === id);
  return [() => tomada(o), { pos: [t.x, t.y, t.z], rot: G[t.parede] }];
};
var yb = 0.8902;
var yj = 1.5102;
var B = "bancada";
var g = 1.62;
var zj = S.D + 0.055;
var LISTA = [
  ["tom_fogao", ...T("fogao", { mods: ["T"], plug: [0] })],
  ["tom_lix", ...T("lixeira", { mods: ["T", "T"] })],
  ["tom_banc", ...T("bancada", { mods: ["T", "T"], plug: [1] })],
  ["tom_louca", ...T("loucas", { mods: ["T", "T"] })],
  ["tom_gel", ...T("geladeira", { mods: ["T"], plug: [0] })],
  ["interruptor", () => tomada({ mods: ["I", "I"] }), { pos: [S.W, 1.45, 1.1], rot: -H2 }],
  ["interfone", interfone, { pos: [S.W, 1.42, 1.27], rot: -H2 }],
  ["gancho1", ganchoCromo, { pos: [0, 2.05, 1.83], rot: H2 }],
  ["gancho2", ganchoBranco, { pos: [0, 1.55, 1.31], rot: H2 }],
  ["fogao", fogaoAtlas, { pos: [0.272, 0, 0.27], rot: H2 }],
  ["botijao", botijao, { pos: [0.205, 0, 0.735], rot: 2.3 }],
  ["baseliq", (q) => baseLiq({ montado: q?.pose === "montado" }), { pos: [0.195, 0.505, 0.735], rot: 1.9, sobre: "botijao" }],
  ["bancada", bancada, { pos: [0.253, 0, 1.532], rot: H2 }],
  ["torneira", torneira, { pos: [1e-3, yb + 0.012, 1.515], rot: H2 }],
  ["geladeira", geladeiraAtual, { pos: [1.262, 0, 1.8], rot: PI }],
  ["sobregel", sobreGeladeira, { pos: [1.262, g, 1.805], rot: PI, sobre: "geladeira" }],
  ["fritadeira", fritadeira, { pos: [0.18, yb, 1.145], rot: H2 - 0.06, sobre: B }],
  ["oleo", garrafaOleo, { pos: [0.125, yb + 0.3165, 1.085], rot: 1.3, sobre: "fritadeira" }],
  ["potep", potePlastico, { pos: [0.115, yb + 0.3165, 1.185], sobre: "fritadeira" }],
  ["panoverde", panoVerde, { pos: [0.215, yb + 0.3165, 1.15], rot: 0.7, sobre: "fritadeira" }],
  ["jarra", jarraLiq, { pos: [0.385, yb, 1.095], rot: 0.5, sobre: B }],
  ["tampaliq", tampaLiq, { pos: [0.415, yb, 1.225], rot: 0.4, sobre: B }],
  ["rodinho", rodinho, { pos: [0.335, yb, 1.26], rot: 1.45, sobre: B }],
  ["esponjas", esponjas, { pos: [0.052, yb, 1.35], rot: H2 + 0.1, sobre: B }],
  ["tabuas", tabuas, { pos: [0.066, yb, 1.69], rot: H2, sobre: B }],
  ["talheres", copoTalheres, { pos: [0.075, yb, 1.842], rot: 0.8, sobre: B }],
  ["frigideira", frigideira, { pos: [0.175, yb, 1.935], rot: -0.35, sobre: B }],
  ["copoal", copoAluminio, { pos: [0.055, yb, 2.04], sobre: B }],
  ["margarina", poteMargarina, { pos: [0.285, yb, 2.045], rot: 1.4, sobre: B }],
  ["poteroxo", poteRoxo, { pos: [0.285, yb + 0.0712, 2.045], sobre: "margarina" }],
  ["coporosa", copoRosa, { pos: [0.355, yb, 2], rot: 1, sobre: B }],
  ["coco", caixaCoco, { pos: [0.425, yb, 2.05], rot: 1.75, sobre: B }],
  ["vidros", vidros, { pos: [(S.J.a + S.J.b) / 2, yj, zj], rot: PI, sobre: "casa" }],
  ["panofogao", panoFogao, { pos: [0.2858, 0.8525, 0.372], rot: H2, sobre: "fogao" }],
  ["tigela", tigela, { pos: [0.172, 0.8515, 0.15], rot: 2.2, sobre: "fogao" }],
  ["panela", panelaEletrica, { pos: [1.375, 0, 1.205], rot: -H2 + 0.25 }],
  ["lixeira", lixeira, { pos: [1.372, 0, 0.105] }],
  ["lixeira2", () => lixeira({ l: 0.21, p: 0.21, h: 0.27, meia: false }), { pos: [1.085, 0, 0.12] }],
  ["panochao", panoChao, { pos: [0.8, 0, 1.09], rot: 0.35 }],
  ["tampalar", tampaLaranja, { pos: [0.185, 0, 1.33] }],
  ["caixapl", caixaPlastica, { pos: [0.215, 0, 1.76], rot: H2 + 0.2 }],
  ["extensao", () => fio("extensao", "creme_f", [[0.02, 1.035, 1], [0.05, 0.99, 0.985], [0.052, 0.9, 0.935], [0.046, 0.6, 0.932], [0.05, 0.2, 0.93], [0.1, 6e-3, 0.935], [0.4, 5e-3, 0.985], [0.72, 5e-3, 0.9], [1.02, 5e-3, 1.05], [1.24, 5e-3, 1.33], [1.27, 0.03, 1.27]], 36e-4, 220), {}]
];
var el = (nome, classe, W, x = {}) => ({ nome, classe, apoio: "mesa", troca: "preparo", cat: "meus", W, plug: 10, bocas: 1, cabo: 1, ...x });
var N = {
  fogao: { nome: "Seu fogão Atlas Mônaco de 4 bocas", classe: "fogao", apoio: "chao", troca: "fogao", frente: 0.8, W: 35, plug: 10, bocas: 1, cabo: 1.2, circ: 6, gas: 1, partes: ["Boca de trás, esquerda", "Boca de trás, direita", "Boca da frente, esquerda", "Boca da frente, direita", "Forno"], pt0: 4, abrivel: "forno", dim: [0.484, 0.852, 0.53], tampos: [{ y: 0.8515, w: 0.46, d: 0.46, z: -0.02 }] },
  botijao: { nome: "Seu botijão P13", classe: "botijao", apoio: "chao", troca: "fogao", dim: [0.36, 0.47, 0.36], tampos: [{ y: 0.505, w: 0.22, d: 0.22 }] },
  baseliq: { nome: "Base do seu liquidificador", classe: "liquidificador", apoio: "mesa", troca: "preparo", W: 500, plug: 10, bocas: 0, monta: ["jarra", "tampaliq"], montado: "montado", comPose: 1, txtMonta: "Montar e ligar" },
  bancada: { nome: "Sua bancada de granito com cuba", classe: "bancada", apoio: "chao", troca: "bancada", agua: 1, caixas: [{ c: [0, 0.858, 0], d: [1.17, 0.062, 0.5] }, { c: [0.572, 0.43, -0.01], d: [0.024, 0.86, 0.48] }], tampos: [{ y: 0.8902, x: -0.395, w: 0.39, d: 0.49 }, { y: 0.8902, x: 0.41, w: 0.35, d: 0.5 }, { y: 0.8902, x: 0, z: -0.198, w: 1.17, d: 0.105 }] },
  torneira: { nome: "Sua torneira com filtro", classe: "torneira", apoio: "parede", troca: "cuba", preso: "bancada", liga: ["Abrir a água", "Fechar a água"], partes: ["Torneira", "Filtro"], pt0: 1 },
  geladeira: { nome: "Sua geladeira Electrolux DF35A", classe: "geladeira", apoio: "chao", troca: "geladeira", frente: 0.6, W: 130, plug: 10, bocas: 1, cabo: 1.4, circ: 6, abrivel: "portas", dim: [0.55, 1.62, 0.632], tampos: [{ y: 1.62, w: 0.54, d: 0.56 }] },
  sobregel: { nome: "Panos e mantimentos", macio: true },
  fritadeira: el("Sua fritadeira sem óleo", "fritadeira", 1500, { abrivel: "gaveta", tampos: [{ y: 0.3165, w: 0.22, d: 0.24 }] }),
  oleo: { nome: "Óleo" },
  potep: { nome: "Pote plástico" },
  panoverde: { nome: "Paninho verde", macio: true },
  jarra: { nome: "Jarra do liquidificador", troca: "preparo" },
  tampaliq: { nome: "Tampa do liquidificador" },
  rodinho: { nome: "Rodinho de pia" },
  esponjas: { nome: "Esponjas" },
  tabuas: { nome: "Suas tábuas de corte" },
  talheres: { nome: "Copo de utensílios" },
  frigideira: { nome: "Sua frigideira", troca: "preparo" },
  copoal: { nome: "Copo de alumínio" },
  margarina: { nome: "Pote branco", tampos: [{ y: 0.0712, w: 0.12, d: 0.12 }] },
  poteroxo: { nome: "Pote de tampa roxa" },
  coporosa: { nome: "Copo rosa" },
  coco: { nome: "Água de coco" },
  vidros: { nome: "Temperos da janela" },
  panofogao: { nome: "Pano de prato", macio: true },
  tigela: { nome: "Tigela de vidro" },
  panela: { ...el("Sua panela de pressão elétrica", "panela", 900), apoio: "mesa", chaoOk: true, cabo: 1 },
  lixeira: { nome: "Sua lixeira de inox meia-lua", classe: "lixeira", apoio: "chao", troca: "lixo", abrivel: "tampa" },
  lixeira2: { nome: "Sua lixeira de inox pequena", classe: "lixeira", apoio: "chao", troca: "lixo", abrivel: "tampa" },
  panochao: { nome: "Pano de chão", classe: "tapete", apoio: "tapete", troca: "tapete" },
  tampalar: { nome: "Tampa laranja", apoio: "mesa", chaoOk: true },
  caixapl: { nome: "Vasilha plástica", apoio: "mesa", chaoOk: true }
};
var { CAT_ATUAL, ITENS, FIXOS } = montaHoje({ LISTA, PRESOS: ["tom_fogao", "tom_lix", "tom_banc", "tom_louca", "tom_gel", "interruptor", "interfone", "gancho1", "gancho2"], FIOS: { extensao: "panela" }, N, MED, amb: "cozinha" });

// v2/js/cozinha/tetos.js
var T2 = criaTeto(S);
var R = 0.14;
var A = criaTetos({ ...S, H: S.H - R, HL: S.H });
var hoje = (l, lm) => ({ c } = {}) => {
  const m = new Molde("teto");
  T2.plano(m, "gesso", 0, 0, S.W, S.D, S.H);
  T2.luzQuadrada(m, S.luz.x, S.luz.z, l, lm, { emb: false });
  return fechaCom(m, c ? { gesso: { ...MAT.gesso, cor: c } } : {});
};
var TETOS = {
  atual: { nome: "Como está hoje", txt: "Laje lisa com um painel de LED quadrado de 30 cm, luz fria.", rebaixo: 0, luzes: [{ x: S.luz.x, z: S.luz.z, lm: 1900, K: 6e3, g: 0 }], f: hoje(0.3, 1900) },
  painel60: { nome: "Painel de LED 60 × 60", txt: "Quatro vezes a área de luz: some a sombra da sua mão na bancada.", rebaixo: 0, luzes: [{ x: S.luz.x, z: S.luz.z, lm: 3600, K: 4e3, g: 0 }], f: hoje(0.6, 3600) }
};
for (const k of ["liso", "sanca_aberta", "tabica", "linhas", "quadro_luz", "ripado"]) if (A[k]) TETOS[k] = { ...A[k], rebaixo: (A[k].rebaixo || 0) + R - (k === "sanca_aberta" ? R : 0) };
TETOS.liso.nome = "Gesso liso com luz central";
TETOS.liso.txt = "Forro de gesso liso, fácil de limpar, com painel central.";

// v2/js/cozinha/estilos.js
var ESTILOS = [
  { "id": "aproveita", "nome": "Aproveita o que você tem", "frase": "Seu fogão e sua geladeira ficam. Entram gabinete, armários de cima e luz na bancada.", "estado": { "estilo": "aproveita", "piso": { "o": "atual", "c": null }, "paredes": { "esq": { "o": "metro", "c": null }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "painel60", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "fogao", "o": "at_fogao", "x": 0.2858, "y": 0, "z": 0.27, "r": 1.5708, "real": true, "c": null }, { "id": "botijao", "o": "at_botijao", "x": 0.205, "y": 0, "z": 0.7531, "r": 0, "real": true, "c": null }, { "id": "torneira", "o": "at_torneira", "x": 1e-3, "y": 1.0639, "z": 1.4631, "r": 1.5708, "real": true, "c": null }, { "id": "geladeira", "o": "at_geladeira", "x": 1.2623, "y": 0, "z": 1.7876, "r": 3.1416, "real": true, "c": null }, { "id": "bal_117", "o": "bal_117", "c": "#eceae5", "pose": "quartzo", "y": 0, "x": 0.252, "z": 1.533, "r": 1.5708 }, { "id": "fritadeira", "o": "at_fritadeira", "x": 0.1983, "y": 0.9002, "z": 1.1035, "r": 1.5108, "real": true, "sobre": "bal_117", "c": null }, { "id": "aer_158", "o": "aer_158", "c": "#eceae5", "y": 1.9, "x": 0, "z": 1.328, "r": 1.5708, "par": "esq" }, { "id": "temperos", "o": "temperos", "r": 0, "par": "fun", "y": 1.34, "x": 0.183, "z": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "c": "#b6b8ba", "y": 0, "x": 1.41, "z": 0.175, "r": 0 }, { "id": "ervas2", "o": "ervas2", "r": 1.5708, "x": 0.2658, "y": 0.8515, "z": 0.27, "sobre": "fogao", "c": null }, { "id": "passadeira", "o": "passadeira", "c": "#8f8a80", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }, { "id": "escorredor", "o": "escorredor", "r": 3.1416, "x": 1.2623, "y": 1.62, "z": 1.7876, "sobre": "geladeira", "c": null }], "eletrica": {} } },
  { "id": "salvia", "nome": "Sálvia e carvalho", "frase": "Verde calmo, madeira clara e pedra branca de parede a parede.", "estado": { "estilo": "salvia", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "esq": { "o": "kitkat", "c": "#eae6dc" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212gas", "o": "bal_212gas", "c": "#8b9883", "pose": "quartzo", "y": 0, "x": 0.277, "z": 1.06, "r": 1.5708 }, { "id": "cooktop", "o": "cook4", "c": null, "on": false, "x": 0.289, "z": 0.46, "y": 0.9002, "r": 1.5708, "sobre": "bal_212gas" }, { "id": "aer_212", "o": "aer_212", "c": "#c8a77c", "y": 1.9, "x": 0, "z": 1.06, "r": 1.5708, "par": "esq" }, { "id": "gel_inox", "o": "gel_inox", "c": null, "y": 0, "x": 1.23, "z": 1.745, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.65, "z": 0, "c": "#8b9883" }, { "id": "cafeteira", "o": "cafeteira", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.7125, "sobre": "bal_212gas", "c": "#dcd3c0" }, { "id": "airfryer", "o": "airfryer", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.4725, "sobre": "bal_212gas", "c": "#eeedea" }, { "id": "fruteira", "o": "fruteira", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.9525, "sobre": "bal_212gas", "c": null }, { "id": "prat_nog", "o": "prat_nog", "r": 0, "par": "fun", "y": 1.6, "x": 0.8, "z": 0, "c": null }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.72, "z": 0.18, "y": 0, "c": "#eeedea" }, { "id": "passadeira", "o": "passadeira", "c": "#8f8a80", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }], "eletrica": {} } },
  { "id": "grafite", "nome": "Grafite e nogueira", "frase": "Escura, com LED embaixo dos armários desenhando a pedra.", "estado": { "estilo": "grafite", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "esq": { "o": "nero", "c": null }, "fun": { "o": "cinza", "c": null }, "dir": { "o": "cinza", "c": null }, "tras": { "o": "cinza", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212", "c": "#46494d", "pose": "nero", "y": 0, "x": 0.277, "z": 1.06, "r": 1.5708 }, { "id": "cooktop", "o": "cook4", "c": null, "on": false, "x": 0.289, "z": 0.46, "y": 0.9002, "r": 1.5708, "sobre": "bal_212" }, { "id": "aer_212vidro", "o": "aer_212vidro", "c": "#70503a", "y": 1.9, "x": 0, "z": 1.06, "r": 1.5708, "par": "esq" }, { "id": "gel_preta", "o": "gel_preta", "c": null, "y": 0, "x": 1.23, "z": 1.745, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.65, "z": 0, "c": "#46494d" }, { "id": "micro", "o": "micro", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.7125, "sobre": "bal_212", "c": "#17181a" }, { "id": "cafeteira", "o": "cafeteira", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.3625, "sobre": "bal_212", "c": "#17181a" }, { "id": "facas", "o": "facas", "r": 0, "par": "fun", "y": 1.3, "x": 0.193, "z": 0, "c": null }, { "id": "prat_nog", "o": "prat_nog", "r": 0, "par": "fun", "y": 1.6, "x": 0.8, "z": 0, "c": null }, { "id": "ervas2", "o": "ervas2", "r": 0, "x": 1.385, "z": 0.095, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.72, "z": 0.18, "y": 0, "c": "#17181a" }, { "id": "passadeira", "o": "passadeira", "c": "#46484c", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }], "eletrica": {} } },
  { "id": "torre", "nome": "Forno em torre", "frase": "Forno e micro-ondas na altura certa, sem abaixar para nada.", "estado": { "estilo": "torre", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "calacatta", "c": null }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "torre_forno", "o": "torre_forno", "c": "#b9ae9f", "y": 0, "x": 0.277, "z": 0.294, "r": 1.5708 }, { "id": "bal_152", "o": "bal_152", "c": "#b9ae9f", "pose": "calacatta", "y": 0, "x": 0.277, "z": 1.36, "r": 1.5708 }, { "id": "cooktop", "o": "cook4", "c": null, "on": false, "x": 0.289, "z": 0.93, "y": 0.9002, "r": 1.5708, "sobre": "bal_152" }, { "id": "aer_152", "o": "aer_152", "c": "#eceae5", "y": 1.9, "x": 0, "z": 1.36, "r": 1.5708, "par": "esq" }, { "id": "gel_inox", "o": "gel_inox", "c": null, "y": 0, "x": 1.23, "z": 1.745, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.85, "z": 0, "c": "#b9ae9f" }, { "id": "cafeteira", "o": "cafeteira", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.9225, "sobre": "bal_152", "c": "#17181a" }, { "id": "purificador", "o": "purificador", "r": 3.1416, "x": 1.23, "y": 1.76, "z": 1.745, "sobre": "gel_inox", "c": "#eeedea" }, { "id": "ervas2", "o": "ervas2", "r": 0, "x": 1.385, "z": 0.095, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.72, "z": 0.18, "y": 0, "c": "#b6b8ba" }], "eletrica": {} } },
  { "id": "azul", "nome": "Azul-petróleo", "frase": "Cor forte embaixo, branco em cima: ganha profundidade sem fechar.", "estado": { "estilo": "azul", "piso": { "o": "marmore", "c": null }, "paredes": { "esq": { "o": "metro", "c": "#f2f0ea" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "fogao4", "o": "fogao4", "c": "#b6b8ba", "on": false, "y": 0, "x": 0.302, "z": 0.268, "r": 1.5708 }, { "id": "coifa60", "o": "coifa60", "r": 0, "par": "fun", "y": 1.95, "x": 0.303, "z": 0, "c": "#b6b8ba" }, { "id": "bal_158", "o": "bal_158", "c": "#2f4a57", "pose": "quartzo", "y": 0, "x": 0.262, "z": 1.328, "r": 1.5708 }, { "id": "aer_158", "o": "aer_158", "c": "#eceae5", "y": 1.9, "x": 0, "z": 1.328, "r": 1.5708, "par": "esq" }, { "id": "gel_inox", "o": "gel_inox", "c": null, "y": 0, "x": 1.23, "z": 1.745, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.95, "z": 0, "c": "#eceae5" }, { "id": "airfryer", "o": "airfryer", "r": 1.5708, "x": 0.302, "y": 0.945, "z": 0.268, "sobre": "fogao4", "c": "#17181a" }, { "id": "ganchos", "o": "ganchos", "r": 0, "par": "fun", "y": 1.34, "x": 0.303, "z": 0, "c": null }, { "id": "fruteira", "o": "fruteira", "r": 1.5708, "x": 0.262, "y": 0.9002, "z": 1.8405, "sobre": "bal_158", "c": null }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.82, "z": 0.18, "y": 0, "c": "#b6b8ba" }, { "id": "passadeira", "o": "passadeira", "c": "#46484c", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }], "eletrica": {} } },
  { "id": "terracota", "nome": "Terracota e off-white", "frase": "Quente e brasileira, com bastões de cerâmica.", "estado": { "estilo": "terracota", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "esq": { "o": "kitkat", "c": "#b0704f" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "fogao4", "o": "fogao4", "c": "#eeedea", "on": false, "y": 0, "x": 0.302, "z": 0.268, "r": 1.5708 }, { "id": "coifa_vidro", "o": "coifa_vidro", "r": 0, "par": "fun", "y": 1.95, "x": 0.303, "z": 0, "c": "#b6b8ba" }, { "id": "bal_madeira", "o": "bal_madeira", "c": "#ddd6c8", "pose": "travertino", "y": 0, "x": 0.262, "z": 1.328, "r": 1.5708 }, { "id": "aer_158", "o": "aer_158", "c": "#ddd6c8", "y": 1.9, "x": 0, "z": 1.328, "r": 1.5708, "par": "esq" }, { "id": "gel_branca", "o": "gel_branca", "c": null, "y": 0, "x": 1.255, "z": 1.76, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.95, "z": 0, "c": "#ddd6c8" }, { "id": "chaleira", "o": "chaleira", "r": 1.5708, "x": 0.302, "y": 0.945, "z": 0.268, "sobre": "fogao4", "c": "#dcd3c0" }, { "id": "torradeira", "o": "torradeira", "r": 1.5708, "x": 0.262, "y": 0.9002, "z": 1.7855, "sobre": "bal_madeira", "c": "#eeedea" }, { "id": "fruteira", "o": "fruteira", "r": 1.5708, "x": 0.262, "y": 0.9002, "z": 0.875, "sobre": "bal_madeira", "c": null }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.82, "z": 0.18, "y": 0, "c": "#eeedea" }, { "id": "passadeira", "o": "passadeira", "c": "#a3694c", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }], "eletrica": {} } },
  { "id": "minimal", "nome": "Branca sem puxador", "frase": "Tudo branco e liso: a cozinha parece ter o dobro do tamanho.", "estado": { "estilo": "minimal", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "porcelanato", "c": null }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212", "o": "bal_212", "c": "#eceae5", "pose": "quartzo", "y": 0, "x": 0.277, "z": 1.06, "r": 1.5708 }, { "id": "cooktop", "o": "cook4", "c": null, "on": false, "x": 0.289, "z": 0.46, "y": 0.9002, "r": 1.5708, "sobre": "bal_212" }, { "id": "aer_212", "o": "aer_212", "c": "#eceae5", "y": 1.9, "x": 0, "z": 1.06, "r": 1.5708, "par": "esq" }, { "id": "gel_branca", "o": "gel_branca", "c": null, "y": 0, "x": 1.255, "z": 1.76, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.65, "z": 0, "c": "#eceae5" }, { "id": "purificador", "o": "purificador", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.7125, "sobre": "bal_212", "c": "#eeedea" }, { "id": "airfryer", "o": "airfryer", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.4725, "sobre": "bal_212", "c": "#eeedea" }, { "id": "ervas2", "o": "ervas2", "r": 0, "x": 1.385, "z": 0.095, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.72, "z": 0.18, "y": 0, "c": "#eeedea" }], "eletrica": {} } },
  { "id": "industrial", "nome": "Industrial", "frase": "Cimento, preto e madeira escura, com nicho para o micro-ondas.", "estado": { "estilo": "industrial", "piso": { "o": "cimento", "c": null }, "paredes": { "esq": { "o": "cimenticio", "c": null }, "fun": { "o": "cimento", "c": null }, "dir": { "o": "cimento", "c": null }, "tras": { "o": "cimento", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "fogao4", "o": "fogao4", "c": "#17181a", "on": false, "y": 0, "x": 0.302, "z": 0.268, "r": 1.5708 }, { "id": "coifa60", "o": "coifa60", "r": 0, "par": "fun", "y": 1.95, "x": 0.303, "z": 0, "c": "#17181a" }, { "id": "bal_madeira", "o": "bal_madeira", "c": "#1c1d1f", "pose": "cinza", "y": 0, "x": 0.262, "z": 1.328, "r": 1.5708 }, { "id": "aer_158micro", "o": "aer_158micro", "c": "#1c1d1f", "y": 1.89, "x": 0, "z": 1.328, "r": 1.5708, "par": "esq" }, { "id": "gel_preta", "o": "gel_preta", "c": null, "y": 0, "x": 1.23, "z": 1.745, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.95, "z": 0, "c": "#1c1d1f" }, { "id": "liquidificador", "o": "liquidificador", "r": 1.5708, "x": 0.302, "y": 0.945, "z": 0.268, "sobre": "fogao4", "c": "#17181a" }, { "id": "ervas2", "o": "ervas2", "r": 0, "x": 1.385, "z": 0.095, "y": 0, "c": null }, { "id": "prat_nog", "o": "prat_nog", "r": 0, "par": "fun", "y": 1.6, "x": 1.1, "z": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.82, "z": 0.18, "y": 0, "c": "#17181a" }, { "id": "passadeira", "o": "passadeira", "c": "#46484c", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }], "eletrica": {} } },
  { "id": "floresta", "nome": "Verde floresta", "frase": "Verde profundo, metrô artesanal e travertino.", "estado": { "estilo": "floresta", "piso": { "o": "espinha", "c": null }, "paredes": { "esq": { "o": "metro_verde", "c": null }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "ripado", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "bal_212gas", "o": "bal_212gas", "c": "#35483d", "pose": "travertino", "y": 0, "x": 0.277, "z": 1.06, "r": 1.5708 }, { "id": "cooktop", "o": "cook4", "c": null, "on": false, "x": 0.289, "z": 0.46, "y": 0.9002, "r": 1.5708, "sobre": "bal_212gas" }, { "id": "aer_212vidro", "o": "aer_212vidro", "c": "#c8a77c", "y": 1.9, "x": 0, "z": 1.06, "r": 1.5708, "par": "esq" }, { "id": "gel_inox", "o": "gel_inox", "c": null, "y": 0, "x": 1.23, "z": 1.745, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.07, "x": 0.65, "z": 0, "c": "#35483d" }, { "id": "cafeteira", "o": "cafeteira", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.7125, "sobre": "bal_212gas", "c": "#17181a" }, { "id": "chaleira", "o": "chaleira", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.4725, "sobre": "bal_212gas", "c": "#5c6b58" }, { "id": "fruteira", "o": "fruteira", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.9525, "sobre": "bal_212gas", "c": null }, { "id": "prat_nog", "o": "prat_nog", "r": 0, "par": "fun", "y": 1.6, "x": 0.8, "z": 0, "c": null }, { "id": "ervas", "o": "ervas", "r": 0, "x": 1.2975, "z": 0.11, "y": 0, "c": null }, { "id": "lix_sensor", "o": "lix_sensor", "r": 0, "x": 0.72, "z": 0.18, "y": 0, "c": "#17181a" }, { "id": "passadeira", "o": "passadeira", "c": "#6b7a66", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }], "eletrica": {} } },
  { "id": "chef", "nome": "Para quem cozinha muito", "frase": "Bancada livre, cooktop, forno em torre e tudo à mão na parede.", "estado": { "estilo": "chef", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "esq": { "o": "metro", "c": "#f2f0ea" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "painel60", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "torre_forno", "o": "torre_forno", "c": "#1c1d1f", "y": 0, "x": 0.277, "z": 0.294, "r": 1.5708 }, { "id": "bal_152", "o": "bal_152", "c": "#70503a", "pose": "granilite", "y": 0, "x": 0.277, "z": 1.36, "r": 1.5708 }, { "id": "cooktop", "o": "cook4", "c": null, "on": false, "x": 0.289, "z": 0.93, "y": 0.9002, "r": 1.5708, "sobre": "bal_152" }, { "id": "aer_152", "o": "aer_152", "c": "#1c1d1f", "y": 1.9, "x": 0, "z": 1.36, "r": 1.5708, "par": "esq" }, { "id": "gel_preta", "o": "gel_preta", "c": null, "y": 0, "x": 1.23, "z": 1.745, "r": 3.1416 }, { "id": "aer_gel", "o": "aer_gel", "r": 0, "par": "fun", "y": 2.08, "x": 0.85, "z": 0, "c": "#1c1d1f" }, { "id": "facas", "o": "facas", "r": 0, "par": "fun", "y": 1.3, "x": 0.79, "z": 0, "c": null }, { "id": "liquidificador", "o": "liquidificador", "r": 1.5708, "x": 0.277, "y": 0.9002, "z": 1.9225, "sobre": "bal_152", "c": "#17181a" }, { "id": "papel", "o": "papel", "r": 3.1416, "x": 1.23, "y": 1.76, "z": 1.745, "sobre": "gel_preta", "c": null }, { "id": "ervas2", "o": "ervas2", "r": 0, "x": 1.385, "z": 0.095, "y": 0, "c": null }, { "id": "lix_dupla", "o": "lix_dupla", "r": 0, "x": 0.8, "z": 0.185, "y": 0, "c": null }, { "id": "passadeira", "o": "passadeira", "c": "#46484c", "y": 0, "x": 0.86, "z": 1.15, "r": 0 }], "eletrica": {} } }
];

// v2/js/projetos/cozinha.js
var i = vazio("cozinha");
i.painel.o = "sem";
i.portas = { bas: 0.55, PC: 0 };
i.modelos = { bas: { o: "atual", c: null }, PC: { o: "atual", c: null } };
i.luz.g[0].k = 6e3;
i.luz.g[4] = { on: true, int: 1, k: 4e3, cor: null };
i.itens = ITENS;
var cozinha_default = {
  id: "cozinha",
  nome: "Minha cozinha",
  tipo: "cozinha",
  W: S.W,
  D: S.D,
  H: S.H,
  HL: S.HL,
  corte: S.corte,
  paredes: ["fun", "dir", "tras", "esq"],
  tensao: 127,
  furos: [{ id: "C", nome: "passagem da sala", parede: "dir", tipo: "vao", a: S.C.a, b: S.C.b, y0: 0, y1: S.C.h, entrada: true }, { id: "bas", nome: "janela", parede: "tras", tipo: "janela", a: S.J.a, b: S.J.b, y0: S.J.y0, y1: S.J.y1, ext: true }],
  tomadas: TOMADAS,
  quadro: null,
  painel: null,
  cortina: null,
  lampada: { x: S.luz.x, z: S.luz.z },
  apoios: [{ id: "casa", nome: "peitoril da janela", x: (S.J.a + S.J.b) / 2, y: S.J.y0 + 0.0102, z: S.D + 0.055, w: 0.58, d: 0.1, livre: 0.5 }],
  vistas: [{ nome: "Entrada", p: [1.42, 1.62, 0.5], a: [0.35, 0.95, 1.55] }, { nome: "Bancada", p: [1.3, 1.5, 1.05], a: [0.1, 1, 1.5] }, { nome: "Fogão", p: [1.18, 1.45, 1.42], a: [0.25, 0.65, 0.3] }, { nome: "Geladeira", p: [0.62, 1.55, 0.42], a: [1.25, 1, 1.7] }, { nome: "Vista de cima", p: [S.W / 2, 5, S.D / 2 + 0.02], a: [S.W / 2, 0, S.D / 2] }],
  inicial: i
};

// v2/js/ambientes/cozinha.js
var at = { nome: "Como é hoje" };
var S2 = S;
var sem = (o, L) => Object.fromEntries(Object.entries(o).filter(([k]) => !L.includes(k)));
var cozinha_default2 = {
  id: "cozinha",
  nome: "Cozinha",
  proj: cozinha_default,
  S: S2,
  casca,
  vizinhos: [["sala", sala], ["fora", fora]],
  aberturas,
  atrasCortina: [],
  parAtual: { fun: CHAPISCO, dir: CHAPISCO, tras: CHAPISCO, esq: AZULEJO },
  cortina: () => [],
  registros: { gancho1: "coz" },
  abas: ["estilos", "pecas", "teto", "paredes", "piso", "portas", "luz", "energia", "dicas"],
  nomesAbas: { estilos: "Projetos prontos", pecas: "Móveis e aparelhos", portas: "Porta e janela" },
  paredes: { esq: "Da bancada", fun: "Do fogão", dir: "Da passagem", tras: "Da janela" },
  nomesP: { esq: "parede da bancada", fun: "parede do fogão", dir: "parede da passagem", tras: "parede da janela" },
  portas: { PC: { nome: "Passagem para a sala", curto: "Passagem", T: "PORTASC", item: "pcf", toca: ["pcf", "pcor"] }, bas: { nome: "Janela basculante", curto: "Janela", T: "ALUMINIOS", item: "bas", toca: ["bas"] } },
  iguais: [],
  comodoEm: (k) => k === "viz_sala" ? "sala" : null,
  saidas: { sala: { p: [0.95, 1.5, 0.6], a: [3, 1.2, 0.62] } },
  entradas: { sala: { p: [1.42, 1.62, 0.5], a: [0.35, 0.95, 1.55] } },
  analisa,
  arruma,
  raiox: () => import("./raiox_geral.js").then((m) => m.raioxDe(cozinha_default, S2.desl, { interruptor: { parede: "dir", y: 1.45, z: 1.1 }, agua: [{ id: "a1", de: ["torneira", "purificador"], tipo: "agua", d: 0.025, pts: [[-0.06, 2.6, 1.62], [-0.06, 0.93, 1.62], [-0.06, 0.93, 1.515]], txt: "Água da pia: desce da caixa até a torneira" }, { id: "a2", de: ["torneira", "purificador"], tipo: "esgoto", d: 0.05, pts: [[0.25, 0.42, 1.5], [-0.06, 0.36, 1.5], [-0.06, -0.1, 1.5], [-0.06, -0.14, -0.3]], txt: "Esgoto da pia, por baixo do piso" }] })),
  mini: { parede: AZULEJO },
  miniCor: (k, c) => /^(bal_|aer_|torre)/.test(k) && c.cores?.length ? { c: c.cores[[...k].reduce((a, x) => a + x.charCodeAt(0), 0) % c.cores.length].c } : null,
  gruposFixos: [0, 7],
  grupos: { 4: { nome: "Luz da bancada", txt: "LED embaixo dos armários" } },
  lib: { CAT: comMedida({ ...emprestadas("cozinha", CAT), ...CAT_ATUAL, ...CAT }), FIXOS, ITENS0: ITENS, CATS: [...CATS, { id: "meus", nome: "Os seus de hoje" }], PISOS: { atual: at, ...sem(PISOS, ["carpete"]) }, PAREDES: { atual: null, ...REVESTIMENTOS, ...sem(PAREDES, ["atual", "marmore"]), atual: { ...PAREDES.atual, nome: "Como é hoje", txt: "Azulejo branco florido na parede da bancada e reboco branco nas outras." } }, RODAPES: { atual: at, ...RODAPES }, CORTINAS: { atual: { nome: "Sem nada" } }, PORTASC, ALUMINIOS, TETOS, ESTILOS: frios({ ...CAT_ATUAL, ...CAT }, [...ESTILOS, ...MAIS]) }
};
export {
  cozinha_default2 as default
};
