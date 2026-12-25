import {
  frios,
  montaHoje
} from "./c_comodo_hoje.js";
import {
  ALUMINIOS,
  AZULEJO,
  AberturasLivre,
  basculante,
  comMedida,
  criaCasca,
  criaTeto,
  criaTetos,
  emprestadas,
  fechaCom,
  pecaPorta
} from "./c_js_catalogo.js";
import "./c_banco_receitas.js";
import {
  PAREDES,
  PISOS,
  REVESTIMENTOS,
  RODAPES
} from "./c_js_superficies.js";
import {
  analisa,
  arruma
} from "./c_regras_arquiteto.js";
import {
  P3M,
  S,
  janelaM
} from "./c_sala_casca.js";
import {
  vazio
} from "./c_app_estado.js";
import "./c_regras_encaixe.js";
import {
  costelaAdao,
  espadaSaoJorge
} from "./c_pecas_moderno.js";
import "./c_pecas_fotos.js";
import {
  feito,
  tomada
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  MAT
} from "./c_pecas_materiais.js";
import "./c_regras_energia.js";
import {
  CAM
} from "./c_luz_motor.js";
import "./c_nucleo_shader.js";
import "./c_luz_wasm.js";
import "./c_luz_vizinhas.js";
import {
  Molde,
  alea,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/banco/meus/corredor.js
var MAIS = [
  { "id": "cor_galeria", "nome": "Galeria", "frase": "Quadros em linha, luz em cima de cada um e chão contínuo.", "pal": ["#ebe9e4", "#a8794f", "#17171a", "#17171a"], "estado": { "estilo": "cor_galeria", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "branco15", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.9500000000000001, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "arte_arcos", "o": "arte_arcos", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "arte_linhas", "o": "arte_linhas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "arte_formas", "o": "arte_formas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "arte_arcos_2_3", "o": "arte_arcos", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }, { "id": "planta_espada", "o": "planta_espada", "c": null, "r": 0, "y": 0, "x": 0.26, "z": 0.23 }], "eletrica": {} } },
  { "id": "cor_escuro", "nome": "Corredor de cinema", "frase": "Paredes escuras e luz rente ao chão: a porta do fundo vira cena.", "pal": ["#46484c", "#4b4d50", "#141415", "#e5e2dc"], "estado": { "estilo": "cor_escuro", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "grafite", "c": null }, "tras": { "o": "grafite", "c": null }, "esq": { "o": "grafite", "c": null } }, "teto": { "o": "cinema", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": -0.7, "g": [{ "on": true, "int": 0.4, "k": 2700, "cor": null }, { "on": true, "int": 0.55, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "q_abs_preto", "o": "q_abs_preto", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "arte_grade", "o": "arte_grade", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "arte_tinta", "o": "arte_tinta", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "q_abs_preto_2_3", "o": "q_abs_preto", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "aran_barra_0", "o": "aran_barra", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 2.41, "z": 1.55 }, { "id": "aran_disco_1", "o": "aran_disco", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 3.76, "z": 1.55 }, { "id": "aran_barra_2", "o": "aran_barra", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 5.11, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#46484c", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#46484c", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#46484c", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }], "eletrica": {} } },
  { "id": "cor_verde", "nome": "Corredor verde", "frase": "Verde de cima a baixo, planta e madeira.", "pal": ["#3a5143", "#a97c50", "#a9694b", "#17171a"], "estado": { "estilo": "cor_verde", "piso": { "o": "espinha", "c": null }, "paredes": { "fun": { "o": "verde", "c": "#3a5143" }, "dir": { "o": "verde", "c": "#3a5143" }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "madeira", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.9500000000000001, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "musgo", "o": "musgo", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "esp_organico", "o": "esp_organico", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "arte_formas", "o": "arte_formas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "arte_linhas", "o": "arte_linhas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#6b7a66", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#6b7a66", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#6b7a66", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }, { "id": "planta_espada", "o": "planta_espada", "c": "#a9694b", "r": 0, "y": 0, "x": 0.26, "z": 0.23 }, { "id": "planta_alta", "o": "planta_alta", "c": null, "r": 0, "y": 0, "x": 7.135, "z": 0.355 }], "eletrica": {} } },
  { "id": "cor_espelho", "nome": "O dobro da largura", "frase": "Espelho de corpo inteiro e branco com brilho: o corredor abre.", "pal": ["#ebe9e4", "#d9d7d2", "#141415", "#17171a"], "estado": { "estilo": "cor_espelho", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "esp_corpo", "o": "esp_corpo", "c": null, "r": 3.1416, "par": "tras", "y": 1.135, "x": 1.735, "z": 1.55 }, { "id": "esp_alto", "o": "esp_alto", "c": null, "r": 3.1416, "par": "tras", "y": 0.97, "x": 3.085, "z": 1.55 }, { "id": "arte_linhas", "o": "arte_linhas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "arte_formas", "o": "arte_formas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "planta_espada", "o": "planta_espada", "c": null, "r": 0, "y": 0, "x": 0.26, "z": 0.23 }], "eletrica": {} } },
  { "id": "cor_guarda", "nome": "Corredor que guarda", "frase": "Cabideiro, banco e sapato fora do caminho.", "pal": ["#cfc6b8", "#c8a77c", "#8f8a80", "#ebe9e4"], "estado": { "estilo": "cor_guarda", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "branco15", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.85, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "rack_flutuante", "o": "rack_flutuante", "c": null, "r": 3.1416, "par": "tras", "y": 0.45, "x": 3.76, "z": 1.55 }, { "id": "esp_pilula", "o": "esp_pilula", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "relogio", "o": "relogio", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "q_ondas", "o": "q_ondas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }], "eletrica": {} } },
  { "id": "cor_argila", "nome": "Barro e latão", "frase": "Terracota na parede comprida, arandela e tapete.", "pal": ["#b0704f", "#a7a8a8", "#141415", "#17171a"], "estado": { "estilo": "cor_argila", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "terracota", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "madeira", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.75, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "arte_sol", "o": "arte_sol", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "arte_arcos", "o": "arte_arcos", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "arte_sol_2_2", "o": "arte_sol", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "arte_arcos_2_3", "o": "arte_arcos", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "aran_dupla_0", "o": "aran_dupla", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 2.41, "z": 1.55 }, { "id": "aran_dupla_1", "o": "aran_dupla", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 3.76, "z": 1.55 }, { "id": "aran_dupla_2", "o": "aran_dupla", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 5.11, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#a3694c", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#a3694c", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#a3694c", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }, { "id": "planta_espada", "o": "planta_espada", "c": "#a9694b", "r": 0, "y": 0, "x": 0.26, "z": 0.23 }], "eletrica": {} } },
  { "id": "cor_praia", "nome": "Corredor de praia", "frase": "Branco, madeira clara e quadros de mar.", "pal": ["#ebe9e4", "#c8a77c", "#17171a", "#8f8a80"], "estado": { "estilo": "cor_praia", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "azul", "c": "#9fb8c4" }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco15", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "rack_oak", "o": "rack_oak", "c": null, "r": 3.1416, "x": 3.76, "z": 1.335, "y": 0 }, { "id": "q_ondas", "o": "q_ondas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "arte_linhas", "o": "arte_linhas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "q_ondas_2_2", "o": "q_ondas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "arte_linhas_2_3", "o": "arte_linhas", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#8f8a80", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }, { "id": "planta_folha", "o": "planta_folha", "c": null, "r": 0, "y": 0, "x": 7.09, "z": 0.37 }], "eletrica": {} } },
  { "id": "cor_loft", "nome": "Loft industrial", "frase": "Tijolo à vista, trilho preto e cimento no chão.", "pal": ["#ebe9e4", "#a7a8a8", "#17171a", "#e6e3dc"], "estado": { "estilo": "cor_loft", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "tijolo", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "trilho", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "rack_preto", "o": "rack_preto", "c": null, "r": 3.1416, "x": 3.76, "z": 1.34, "y": 0 }, { "id": "arte_grade", "o": "arte_grade", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "q_abs_preto", "o": "q_abs_preto", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "arte_grade_2_2", "o": "arte_grade", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "q_abs_preto_2_3", "o": "q_abs_preto", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#46484c", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#46484c", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#46484c", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }, { "id": "planta_espada", "o": "planta_espada", "c": null, "r": 0, "y": 0, "x": 0.26, "z": 0.23 }], "eletrica": {} } },
  { "id": "cor_hotel", "nome": "Andar de hotel", "frase": "Nogueira no chão, arandela entre os quadros e espelho alto.", "pal": ["#cfc6b8", "#6d4a33", "#141415", "#141415"], "estado": { "estilo": "cor_hotel", "piso": { "o": "madeira_nogueira", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "greige", "c": null }, "tras": { "o": "greige", "c": null }, "esq": { "o": "greige", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco20", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.8, "k": 2700, "cor": null }, { "on": true, "int": 0.9500000000000001, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "q_azul_ouro", "o": "q_azul_ouro", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "esp_alto", "o": "esp_alto", "c": null, "r": 3.1416, "par": "tras", "y": 0.97, "x": 3.085, "z": 1.55 }, { "id": "arte_sol", "o": "arte_sol", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "q_azul_ouro_2_3", "o": "q_azul_ouro", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "aran_dupla_0", "o": "aran_dupla", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 2.41, "z": 1.55 }, { "id": "aran_dupla_1", "o": "aran_dupla", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 3.76, "z": 1.55 }, { "id": "aran_dupla_2", "o": "aran_dupla", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 5.11, "z": 1.55 }, { "id": "passadeira", "o": "passadeira", "c": "#6d6257", "r": 1.5708, "y": 0, "x": 2.01, "z": 0.775 }, { "id": "passadeira_1", "o": "passadeira", "c": "#6d6257", "r": 1.5708, "y": 0, "x": 3.76, "z": 0.775 }, { "id": "passadeira_2", "o": "passadeira", "c": "#6d6257", "r": 1.5708, "y": 0, "x": 5.51, "z": 0.775 }], "eletrica": {} } },
  { "id": "cor_marmore", "nome": "Mármore e luz", "frase": "Mármore claro de ponta a ponta e linha de luz no teto.", "pal": ["#ebe9e4", "#e6e4e0", "#141415", "#e6e3dc"], "estado": { "estilo": "cor_marmore", "piso": { "o": "marmore_calacatta", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "marmore", "c": null }, "tras": { "o": "marmore", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "aluminio", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "esp_organico", "o": "esp_organico", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 1.735, "z": 1.55 }, { "id": "esp_organico_2_1", "o": "esp_organico", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 3.085, "z": 1.55 }, { "id": "esp_organico_2_2", "o": "esp_organico", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 4.435, "z": 1.55 }, { "id": "esp_organico_2_3", "o": "esp_organico", "c": null, "r": 3.1416, "par": "tras", "y": 1.58, "x": 5.785, "z": 1.55 }, { "id": "aran_barra_0", "o": "aran_barra", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 2.41, "z": 1.55 }, { "id": "aran_barra_1", "o": "aran_barra", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 3.76, "z": 1.55 }, { "id": "aran_barra_2", "o": "aran_barra", "c": null, "r": 3.1416, "par": "tras", "y": 1.72, "x": 5.11, "z": 1.55 }, { "id": "planta_espada", "o": "planta_espada", "c": null, "r": 0, "y": 0, "x": 0.26, "z": 0.23 }], "eletrica": {} } }
];

// v2/js/corredor/planta.js
var PI = Math.PI;
var DX = 4.35;
var DZ = -3.432;
var v = (id, a, b, y0, y1, parede2 = "fun") => ({ id, parede: parede2, a: +a.toFixed(3), b: +b.toFixed(3), y0, y1 });
var S2 = {
  W: 7.52,
  D: 1.55,
  H: 2.7,
  HL: 2.7,
  e: 0.132,
  corte: 1.55,
  desl: [-DX, -DZ],
  mold: [0.075, 0.085],
  guarn: 0,
  luz: { x: 3, z: 0.775, l: 0.28, giro: 0 },
  semRodape: ["esq"],
  furos: [v("P", S.P3.a + DX, S.P3.b + DX, 0, S.P3.h), v("J", S.J.a + DX, S.J.b + DX, S.J.y0, S.J.y1), v("B1", -1.687 + 0.42 + DX, -1.687 + 1.02 + DX, 1.5, 2.1), v("B2", 1.28, 1.88, 1.5, 2.1), v("JF", 0.05, 1.5, 1.22, 2.45, "dir"), v("VA", 4e-3, 1.546, 0, 2.62, "esq")]
};
var F = Object.fromEntries(S2.furos.map((f) => [f.id, f]));
var { W, D, H, e } = S2;
var C0 = criaCasca(S2);
var CREME = { cor: "#e6d9bd", rug: 0.86, det: "pintura", detA: 0.5 };
var PISOC = { tex: "cor_piso", esc: [0.6, 0.6], cor: "#8a6353", rug: 0.42, nor: 0.9, f0: 0.045, det: "madeira", detA: 0.35, piso: { l: [0.6, 0.6], o: [0.12, 0.05], tipo: 1, rejunte: 18e-4, cor: "#6a5c52", varia: 0.1 } };
var AZF = { ...AZULEJO, esc: [0.4, 0.6], piso: { ...AZULEJO.piso, l: [0.4, 0.6], rejunte: 2e-3 } };
function vaos() {
  const m = new Molde("vaos");
  m.L = 0.15;
  C0.noVao(m, F.P, (w, h) => {
    C0.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w + 0.02, 0.03, e + 0.05], [0, 6e-3, -e / 2 + 0.018], { r: 4e-3, s: 3 });
  });
  C0.noVao(m, F.J, (w, h) => {
    C0.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w + 0.1, 0.026, e + 0.06], [0, 0, -e / 2 + 0.03], { r: 5e-3, s: 3 });
  });
  for (const b of ["B1", "B2"]) C0.noVao(m, F[b], (w, h) => {
    C0.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w + 0.05, 0.022, e + 0.034], [0, 0, -e / 2 + 0.017], { r: 4e-3, s: 3 });
  });
  C0.noVao(m, F.VA, (w, h) => {
    m.caixa("granito_s", [w, 0.012, 0.16], [0, 5e-4, -0.06], { r: 2e-3 });
    m.face("cal", [-w / 2, h, 0], [0, 0, -e], [w, 0, 0], { L: 0.2 });
    m.face("cal", [-w / 2, h, -e], [0, H - h, 0], [w, 0, 0], { L: 0.2 });
  });
  C0.noVao(m, F.JF, (w, h) => {
    C0.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w + 0.04, 0.024, e + 0.04], [0, 0, -e / 2 + 0.02], { r: 4e-3, s: 3 });
    m.em(0, 0.012, -0.055, () => {
      const H3 = h - 0.012;
      for (const y of [0.02, H3 - 0.02, H3 * 0.7]) m.caixa("alu", [w, 0.038, 0.06], [0, y, 0], { r: 2e-3, s: 3 });
      for (let i2 = 0; i2 <= 4; i2++) m.caixa("alu", [0.032, H3, 0.05], [-w / 2 + 0.016 + (w - 0.032) * i2 / 4, H3 / 2, 0], { r: 2e-3, s: 3 });
      m.face("vidroj", [-w / 2, 0.03, 4e-3], [w, 0, 0], [0, H3 - 0.05, 0], { gi: false, nu: 1, nv: 1 });
    });
  });
  return fechaCom(m, { cal: { cor: "#d9cfb8", rug: 0.9, det: "pintura" }, alu: { cor: "#c6c8ca", rug: 0.42, met: 1, det: "escovado", detA: 0.5 }, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 }, vidroj: { cor: "#e7efef", rug: 0.05, vidro: 1, op: 0.1, dupla: 1 } });
}
var piso = (mat) => {
  if (mat?.tex !== "cor_piso") return C0.piso(mat || MAT.piso);
  const m = new Molde("piso");
  m.plano("t", [0, 0, D], [W, 0, 0], [0, 0, -D], { res: 0.026, camada: CAM.PISO, uvm: (p) => [p[2], p[0]] });
  return fechaCom(m, { t: mat });
};
var parede = (q, mat, op) => C0.parede(q, mat, op);
var casca = { ...C0, parede, vaos, piso, rodape: (o = {}) => o.mats?.rodape || o.mat || o.tipo || o.h ? C0.rodape(o) : C0.rodape({ h: 0.08, mats: { rodape: { cor: "#4b352c", rug: 0.42, det: "madeira", detA: 0.5, f0: 0.045 } } }) };
var px = (x) => x + DX;
var cJ = px((S.J.a + S.J.b) / 2);
var zJ = S.D + 0.07 + DZ;
var xJ = janelaM.w / 2 - 0.028 - janelaM.fw / 2;
var aberturas = (cena) => new AberturasLivre(cena, [
  { k: "P3", vento: 0.8, pecas: { p3q: { faz: (M) => pecaPorta.p3q(M), pos: [px((S.P3.a + S.P3.b) / 2), 0, S.D + 0.05 + DZ] }, p3f: { faz: (M) => pecaPorta.p3f(M), pos: [px(S.P3.a + 0.038), 0, S.D + 0.034 + DZ] }, p3v: { faz: (M) => pecaPorta.p3v(M), pos: [0, 0, 0] } }, itens: ["p3f", "p3v"], move: (v3, g) => {
    const o = g("p3f")?.g, q = g("p3v")?.g, a = v3 * 1.5;
    if (!o) return;
    o.rotation.y = a;
    if (q) {
      const lx = P3M.q + 7e-3, lz = 4e-3, c = Math.cos(a), s = Math.sin(a);
      q.position.set(o.position.x + lx * c + lz * s, P3M.y0 + 3e-3, o.position.z - lx * s + lz * c);
      q.rotation.y = a;
    }
  } },
  { k: "jan", w0: 5.2, vento: 0.6, pecas: { janq: { faz: (M) => pecaPorta.janq(M), pos: [cJ, S.J.y0, zJ] }, jan1: { faz: (M) => pecaPorta.jan1(M), pos: [cJ - xJ, S.J.y0, zJ + 0.013] }, jan2: { faz: (M) => pecaPorta.jan2(M), pos: [cJ + xJ, S.J.y0, zJ - 0.013] } }, itens: ["jan2"], move: (v3, g) => {
    const o = g("jan2")?.g;
    if (o) o.position.x = cJ + xJ - v3 * janelaM.curso;
  } },
  ...["B1", "B2"].map((k) => ({ k, w0: 6, vento: 0.1, pecas: { ["bas" + k]: { faz: (M) => basculante(M.c || ALUMINIOS[M.o]?.c, { a: 0, b: F[k].b - F[k].a, y0: 0, y1: F[k].y1 - F[k].y0 }), pos: [(F[k].a + F[k].b) / 2, F[k].y0, -0.066], rot: 0 } }, itens: ["bas" + k], move: (v3, g) => {
    const it = g("bas" + k);
    if (!it?.nos) return;
    for (let i2 = 0; i2 < 4; i2++) if (it.nos["v" + i2]) it.nos["v" + i2].rotation.x = v3 * 1.15;
    if (it.nos.alav) it.nos.alav.rotation.x = -0.5 + v3 * 1.3;
  } }))
]);
var VX = -5.6;
var VZ = 4.3;
function varanda() {
  const m = new Molde("var");
  m.L = 0.45;
  const h = H + 0.02, r = alea(4);
  m.plano("piso", [VX, -3e-3, VZ], [-VX, 0, 0], [0, 0, -VZ - 0.1], { res: 0.06, uvm: (p) => [p[2], p[0]] });
  m.face("gesso", [VX, h, -0.1], [-VX, 0, 0], [0, 0, VZ + 0.1], { L: 0.4 });
  m.face("creme", [VX, 0, 0], [-VX, 0, 0], [0, h, 0], { L: 0.35 });
  m.face("marrom", [VX, 0, VZ - 1.9], [0, 0, -(VZ - 1.9)], [0, h, 0], { L: 0.3 });
  m.face("marrom", [0, 0, D + 0.13], [0, 0, VZ - D - 0.13], [0, h, 0], { L: 0.3, fl: 1 });
  m.face("marrom", [-1e-3, 0, VZ], [0, 0, -(VZ - D - 0.13)], [0, h, 0], { L: 0.3 });
  m.face("creme", [0, 0, D], [0, 0, 0.13], [0, h, 0], { L: 0.2 });
  m.face("creme", [-1e-3, 0, D + 0.13], [0, 0, -0.13], [0, h, 0], { L: 0.2 });
  for (const [p, q] of [[[VX, VZ], [0, VZ]], [[VX, VZ - 1.9], [VX, VZ]]]) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = Math.atan2(q[1] - p[1], q[0] - p[0]), n = Math.round(L / 1.1);
    m.em(p[0], 0, p[1], () => {
      m.caixa("granito_s", [L, 0.1, 0.16], [L / 2, 0.05, 0], { r: 6e-3, s: 3 });
      m.em(L / 2, 0.98, 0, () => m.tubo("alu", [[-L / 2, 0, 0], [L / 2, 0, 0]], 0.026, { n: 4, lados: 16, reto: true }));
      m.caixa("alu", [L, 0.03, 0.03], [L / 2, 0.86, 0], { r: 4e-3 });
      m.caixa("alu", [L, 0.03, 0.03], [L / 2, 0.2, 0], { r: 4e-3 });
      for (let i2 = 0; i2 <= n; i2++) m.caixa("alu", [0.045, 0.92, 0.045], [L * i2 / n + (i2 ? i2 === n ? -0.03 : 0 : 0.03), 0.53, 0], { r: 6e-3, s: 3 });
      for (let i2 = 0; i2 < n; i2++) m.face("vidrog", [L * i2 / n + 0.03, 0.215, 0], [L / n - 0.06, 0, 0], [0, 0.63, 0], { gi: false, nu: 1, nv: 1 });
    }, [0, -a, 0]);
  }
  m.em(-2.75, 0, VZ - 0.12, () => {
    m.caixa("creme", [0.24, h - 0.16, 0.24], [0, (h - 0.16) / 2, 0], { r: 6e-3, s: 3, L: 0.2 });
    for (const [w, y] of [[0.27, 0.13], [0.31, 0.09], [0.35, 0.04]]) m.caixa("gesso", [w, 0.05, w], [0, h - y, 0], { r: 8e-3, s: 3 });
  });
  for (const [x, z] of [[-1.35, 2.1], [-3.9, 2.1], [-2.6, 3.3]]) m.em(x, h, z, () => {
    m.revolve("escuro", [[0, -0.03], [0.055, -0.03], [0.06, -0.022], [0.06, -1e-3]], { seg: 36 });
    m.tubo("escuro", [[0, -0.03, 0], [0, -0.42, 0]], 35e-4, { n: 4, lados: 8 });
    m.revolve("escuro", [[0.02, -0.42], [0.03, -0.43], [0.034, -0.5], [0.075, -0.545], [0.125, -0.61], [0.15, -0.7], [0.153, -0.705]], { seg: 56, gs: 14 });
    m.revolve("claro", [[0.15, -0.704], [0.122, -0.612], [0.073, -0.548], [0.032, -0.503]], { seg: 56, gs: 14 });
    m.esfera("lampada", 0.03, { y: -0.6 });
  });
  m.caixa("granito_s", [0.2, 0.12, 1.7], [VX + 0.12, 0.06, 1.25], { r: 8e-3, s: 3 });
  m.luz({ tipo: 0, g: 7, p: [VX / 2, 1.75, VZ + 0.02], u: [-VX / 2, 0, 0], v: [0, 0.85, 0], n: [0, -0.16, -0.987], c: [3.3, 3.55, 3.8], area: -VX * 1.7, r: 0.02 });
  return fechaCom(m, { piso: PISOC, gesso: { ...MAT.gesso }, creme: CREME, marrom: { cor: "#a98467", rug: 0.95, det: "cimento", detE: 1.2, detA: 1 }, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05 }, alu: { cor: "#c6c8ca", rug: 0.35, met: 1, det: "escovado", detA: 0.4 }, vidrog: { cor: "#d6e4e2", rug: 0.05, vidro: 1, op: 0.14, dupla: 1 }, escuro: { cor: "#2c2622", rug: 0.42, det: "pintura" }, claro: { cor: "#d9cfb8", rug: 0.6 }, lampada: { cor: "#f4f1ea", rug: 0.3 } });
}
function rua() {
  const M = new Molde("rua"), K = 0.6, P = ([x, y2, z]) => [x * K - 1, 1.6 + (y2 - 1.6) * K, 3 + (z - 3) * K], V = (v3) => v3.map((q) => q * K), m = { face: (a, o, u, v3, q) => M.face(a, P(o), V(u), V(v3), q), caixa: (a, d, p, q) => M.caixa(a, V(d), P(p), { ...q, r: (q.r || 0.01) * K }), superficie: (a, f, q) => M.superficie(a, (u, v3) => P(f(u, v3)), q), tubo: (a, L, f, q) => M.tubo(a, L.map(P), (t) => f(t) * K, q), luz: (q) => M.luz(q) };
  const r = alea(11), z0 = VZ + 0.25, y = -3.1;
  M.L = 1;
  const ceu = (n, o, u, v3) => m.face(n, o, u, v3, { gi: false, nu: 1, nv: 1 });
  const Y = [-4, 3, 9, 22];
  for (let i2 = 0; i2 < 3; i2++) {
    ceu("ceu" + i2, [26, Y[i2], 44], [-62, 0, 0], [0, Y[i2 + 1] - Y[i2], 0]);
    ceu("ceu" + i2, [-36, Y[i2], 44], [0, 0, -52], [0, Y[i2 + 1] - Y[i2], 0]);
    ceu("ceu" + i2, [26, Y[i2], -8], [0, 0, 52], [0, Y[i2 + 1] - Y[i2], 0]);
  }
  m.face("asfalto", [-36, y, z0 + 3], [62, 0, 0], [0, 0, -0.01], { gi: false });
  m.face("calcada", [-36, y, z0 + 12], [62, 0, 0], [0, 0, -12.2], { gi: false, nu: 1, nv: 1 });
  m.face("asfalto", [-36, y + 0.02, z0 + 9.5], [62, 0, 0], [0, 0, -6.2], { gi: false, nu: 1, nv: 1 });
  m.face("mato", [-36, y + 0.01, 44], [62, 0, 0], [0, 0, -(44 - z0 - 12)], { gi: false, nu: 1, nv: 1 });
  for (let i2 = 0; i2 < 8; i2++) {
    const k = i2 % 4, x = -31 + i2 * 7.2 + r() * 1.5, w = 5.2 + r() * 1.6, hh = 3 + r() * 2.6, z = z0 + 15 + r() * 3, f = z - 2.5, Y2 = y + hh, q = (mt, a, b, c2, d, e2 = 0.01) => m.face(mt, [a + c2, b, f - e2], [-c2, 0, 0], [0, d, 0], { gi: false, nu: 1, nv: 1 });
    m.caixa("lado" + k, [w, hh, 5], [x, y + hh / 2, z], { r: 0.02, gi: false });
    q("casa" + k, x - w / 2, y, w, hh);
    q("sombra" + k, x - w / 2, Y2 - 0.38, w, 0.38, 0.02);
    q("sombra" + k, x - w / 2, y, w, 0.45, 0.02);
    const n = 9;
    for (let t = 0; t < n; t++) for (const s of [0, 1]) {
      const a0 = t / n, a1 = (t + 1) / n, h0 = 1.25 * (1 - a0), h1 = 1.25 * (1 - a1), za = z + (s ? -1 : 1) * a0 * 3, zb = z + (s ? -1 : 1) * a1 * 3;
      m.superficie("telha" + t % 3, (u, v3) => [x + (u - 0.5) * (w + 1), Y2 + h0 + (h1 - h0) * v3 + (1 - v3) * 0.05, za + (zb - za) * v3], { nu: 1, nv: 1, gi: false, dupla: true });
    }
    q("beiral", x - w / 2 - 0.5, Y2 - 0.1, w + 1, 0.12, 0.55);
    const an = hh > 4.4 ? 2 : 1;
    for (let a = 0; a < an; a++) for (let j = 0; j < 2; j++) {
      const jx = x + (j - 0.5) * w * 0.5, jy = y + (an === 2 ? 1.3 + a * 2.7 : hh * 0.55);
      q("mold_f", jx - 0.62, jy - 0.62, 1.24, 1.24, 0.03);
      q("janela_f", jx - 0.54, jy - 0.54, 0.52, 1.08, 0.04);
      q("janela_g", jx + 0.02, jy - 0.54, 0.52, 1.08, 0.04);
    }
    q("muro", x - w / 2 - 0.9, y, w + 1.8, 1.9, 2.6);
    q("sombra" + k, x - w / 2 - 0.9, y + 1.86, w + 1.8, 0.07, 2.62);
    q("portao", x - 0.2, y, 2.1, 1.75, 2.63);
  }
  for (let i2 = 0; i2 < 15; i2++) {
    const x = -32 + i2 * 4 + r() * 2, z = z0 + 11.6 + r() * 9, R2 = 1.3 + r() * 1.5, h = 2 + r() * 2.6;
    m.tubo("tronco", [[x, y, z], [x + 0.1, y + h, z]], (t) => 0.14 - 0.05 * t, { n: 4, lados: 7, gi: false });
    for (let k = 0; k < 330; k++) {
      const a = r() * 6.283, b = Math.acos(1 - 2 * r()), c2 = 0.6 + 0.4 * Math.cbrt(r()), dy = Math.cos(b), px3 = x + Math.sin(b) * Math.cos(a) * R2 * c2, py = y + h + R2 * 0.5 + dy * R2 * 0.72 * c2, pz = z + Math.sin(b) * Math.sin(a) * R2 * c2, l = 0.2 + r() * 0.16, t = r() * 6.28, tt = dy + r() * 0.9 - 0.45;
      m.superficie(tt > 0.45 ? "copa_a" : tt > -0.2 ? "copa_b" : "copa_c", (u, v3) => {
        const w = Math.sin(Math.max(0, Math.min(1, v3)) * PI) * l * 0.45 * (u - 0.5) * 2;
        return [px3 + Math.cos(t) * w - Math.sin(t) * v3 * l * 0.8, py + v3 * l * 0.6 * (k % 2 ? 1 : -1) + w * 0.2, pz + Math.sin(t) * w + Math.cos(t) * v3 * l * 0.5];
      }, { nu: 2, nv: 3, gi: false, dupla: true });
    }
  }
  for (let q = 0; q < 3; q++) m.superficie("morro" + q, (u, v3) => {
    const x = -34 + u * 58, b = Math.exp(-(((x + 7) / 8.5) ** 2)) * 7.2 + Math.exp(-(((x - 12) / 11) ** 2)) * 3.8 + 1.2 + 0.35 * ruido(x * 0.7, 2, 3) + 0.16 * ruido(x * 2.6, 5, 1), H1 = (b + 2.4) * (1 - q * 0.23 - 0.06 * ruido(x * 1.3 + q * 4, q, 2) * q);
    return [x, y + v3 * H1, 41.5 + v3 * 1.5 - q * 0.4];
  }, { nu: 260, nv: 6, gi: false, dupla: true });
  for (const [x, z, alt] of [[-4.4, z0 + 4.2, 5], [3.6, z0 + 13, 5.6], [-13, z0 + 12.5, 5.2]]) {
    m.tubo("tronco", [[x, y, z], [x + 0.15, y + alt * 0.5, z], [x + 0.05, y + alt, z]], (t) => 0.13 - 0.05 * t, { n: 12, lados: 9, gi: false });
    for (let i2 = 0; i2 < 17; i2++) {
      const a = i2 * 2.4, L = 1.7 + r() * 0.6, up = 0.75 - 0.05 * i2;
      for (let s = -1; s <= 1; s += 2) m.superficie(i2 % 2 ? "folha_a" : "folha_b", (u, q) => {
        const t = q * L, yy = up * t - 0.42 * t * t, w = 0.3 * Math.sin(Math.min(1, q * 1.05 + 0.05) * PI) ** 0.7 * u * (1 - 0.35 * Math.abs(Math.sin(q * 46)));
        return [x + 0.05 + Math.cos(a) * t - Math.sin(a) * s * w, y + alt + yy - Math.abs(w) * 0.5, z + Math.sin(a) * t + Math.cos(a) * s * w];
      }, { nu: 3, nv: 46, gi: false, dupla: true });
    }
  }
  M.face("ceu1", [W + 3.2, -1, -3], [0, 0, 8], [0, 7, 0], { gi: false, nu: 1, nv: 1 });
  m.luz({ tipo: 0, g: 7, p: [W + e + 0.1, (F.JF.y0 + F.JF.y1) / 2, D / 2], u: [0, 0, 0.725], v: [0, 0.61, 0], n: [-0.99, -0.14, 0], c: [6.2, 6.8, 7.6], area: 1.45 * 1.23, r: 0.02 });
  const emi = (cor, i2) => ({ cor: "#000", rug: 1, emi: cor, emiI: i2, grupo: 7 }), c = (cor, o = {}) => ({ cor, rug: 0.9, emi: cor, emiI: 0.95, grupo: 7, dupla: 1, ...o });
  return fechaCom(M, { ceu0: emi("#eef2f4", 2.5), ceu1: emi("#c9ddef", 2.3), ceu2: emi("#8fb6e0", 2.1), asfalto: c("#77767a", { emiI: 0.8 }), calcada: c("#a8a298", { emiI: 0.85 }), mato: c("#7b8a5e", { emiI: 0.8 }), ...Object.fromEntries([["#c9ab92"], ["#b4bcbd"], ["#cfc5b0"], ["#b3bfc4"]].flatMap(([q], i2) => [["casa" + i2, c(q)], ["lado" + i2, c(q, { emiI: 0.55 })], ["sombra" + i2, c(q, { emiI: 0.46 })]])), telha0: c("#94604a"), telha1: c("#875541"), telha2: c("#9f6c55"), beiral: c("#6b5a4e", { emiI: 0.6 }), mold_f: c("#dcd6ca"), janela_f: c("#34404a", { emiI: 0.5 }), janela_g: c("#5b6b77", { emiI: 0.6 }), muro: c("#b9b0a2", { emiI: 0.85 }), portao: c("#6f7478", { emiI: 0.7 }), copa_a: c("#7f9a5a"), copa_b: c("#557345", { emiI: 0.85 }), copa_c: c("#33492f", { emiI: 0.7 }), morro0: c("#8199a0"), morro1: c("#738d8c"), morro2: c("#66807a"), tronco: c("#6d5a48"), folha_a: c("#4d6b3d", { emiI: 0.75 }), folha_b: c("#7d9a58", { emiI: 0.9 }) });
}
function sala() {
  const m = new Molde("vis");
  m.L = 0.3;
  const z = (v3) => v3 + DZ, X = DX, h = 2.51, z1 = -e;
  m.face("piso", [X, 0, z1], [3.04, 0, 0], [0, 0, -3.3], {});
  m.face("gesso", [X, h, z1 - 3.3], [3.04, 0, 0], [0, 0, 3.3], {});
  m.face("par", [X, 0, z1 - 3.3], [3.04, 0, 0], [0, h, 0], {});
  m.face("par", [X + 3.04, 0, z1 - 3.3], [0, 0, 3.3], [0, h, 0], {});
  m.face("par", [X, 0, z1], [0, 0, -3.3], [0, h, 0], {});
  m.caixa("nog", [1.8, 1.2, 0.06], [X + 2, 1.25, z(0.03)], { r: 4e-3 });
  m.caixa("tela", [1.1, 0.63, 0.05], [X + 2, 1.35, z(0.09)], { r: 6e-3 });
  m.caixa("sofa", [0.92, 0.42, 1.75], [X + 2.52, 0.21, z(2)], { r: 0.06, s: 4 });
  m.caixa("sofa", [0.26, 0.8, 1.75], [X + 2.86, 0.4, z(2)], { r: 0.08, s: 4 });
  m.face("escuro", [X + 0.219, 0, z(0) + 3e-3], [0.741, 0, 0], [0, 2.137, 0], {});
  m.luz({ tipo: 0, g: 7, p: [X + 1.55, h - 0.03, z(1.55)], u: [0.25, 0, 0], v: [0, 0, 0.25], n: [0, -1, 0], c: [3.8, 3.6, 3.2], area: 0.25, r: 0.01 });
  return fechaCom(m, { piso: { ...MAT.piso, planar: 0 }, gesso: { ...MAT.gesso }, par: { cor: "#d9d6d0", rug: 0.9, det: "pintura" }, nog: { cor: "#70503a", rug: 0.6, det: "madeira" }, tela: { cor: "#0b0c0e", rug: 0.12 }, sofa: { cor: "#6d6a66", rug: 0.95, det: "linho" }, escuro: { cor: "#d6d2c8", rug: 0.5 } });
}
var Tl = criaTetos({ ...S2, H: H - 0.045, HL: H, painel: { x: W / 2, w: 1.8 } });
var Ts = criaTetos({ ...S2, H: H - 0.1, HL: H, painel: { x: W / 2, w: 1.8 } });
var T1 = criaTeto(S2);
var CX = [[0, -1], [0.1, -1], [0.1, -0.83], [0.21, -0.8], [0.27, -0.64], [0.42, -0.61], [0.48, -0.43], [0.67, -0.4], [0.76, -0.22], [0.97, -0.18], [1, 0]].map(([a, b]) => [a * S2.mold[1], b * S2.mold[0]]);
var PL = [1.55, 5.35];
var bocal = (m, x, z) => {
  m.em(x, H, z, () => {
    m.revolve("branco_liso", [[0, -0.052], [0.02, -0.052], [0.024, -0.05], [0.027, -0.026], [0.048, -0.018], [0.052, -0.012], [0.053, 0]], { seg: 48, gs: 10, gi: false });
    m.revolve("bulbo", [[0, -0.172], [0.012, -0.171], [0.026, -0.162], [0.0335, -0.143], [0.031, -0.12], [0.021, -0.092], [0.0165, -0.074]], { seg: 40, gs: 10, gi: false });
    m.revolve("branco_liso", [[0.0168, -0.076], [0.0185, -0.07], [0.0185, -0.05]], { seg: 36, gi: false });
  });
  m.luz({ tipo: 0, g: 0, p: [x, H - 0.12, z], u: [0.05, 0, 0], v: [0, 0, 0.05], n: [0, -1, 0], c: [26, 25.6, 25], area: 0.01, r: 0.03 });
};
var TETOS = {
  atual: { nome: "Como é hoje", txt: "Gesso branco com sanca frisada e lâmpadas no bocal.", rebaixo: 0, luzes: PL.map((x) => ({ x, z: D / 2, lm: 810, K: 6500, g: 0 })), f({ c } = {}) {
    const m = new Molde("teto");
    T1.plano(m, "gesso", 0, 0, W, D, H);
    for (const L of [[[0, 0], [W, 0]], [[W, 0], [W, D]], [[W, D], [0, D]]]) m.perfil("gesso", CX, L, H, { pg: [[0, -S2.mold[0]], [S2.mold[1], 0]], L: 0.2, suave: 20 });
    for (const x of PL) bocal(m, x, D / 2);
    return fechaCom(m, { gesso: { ...MAT.gesso, ...c ? { cor: c } : {} }, bulbo: { cor: "#f6f4ee", rug: 0.35, emi: "#ffffff", emiI: 7, grupo: 0 } });
  } },
  ...Object.fromEntries(Object.entries(Tl).filter(([k]) => /^(liso|tabica|linhas|quadro_luz|trilho|cinema|ripado)$/.test(k))),
  ...Object.fromEntries(Object.entries(Ts).filter(([k]) => /^(sanca_aberta|ilha)$/.test(k)).map(([k, t]) => [k, { ...t, rebaixo: 0.1 }]))
};

// v2/js/corredor/itens.js
var PI2 = Math.PI;
function tapeteEntrada() {
  const m = new Molde("tap_ent");
  m.em(0, 4e-3, 0, () => {
    const f = retangulo(0.62, 0.42, 0.05);
    m.extrude("borda", f, 0.01, { b: 4e-3, L: 0.2 });
    m.em(0, 0, 0.0112, () => {
      const g = retangulo(0.54, 0.34, 0.03);
      m.extrude("meio", g, 3e-3, { b: 1e-3, L: 0.2 });
    });
  }, [-PI2 / 2, 0, 0]);
  return feito(m, { borda: { cor: "#3a2f2a", rug: 0.96, det: "linho", pelo: 0.3 }, meio: { cor: "#7d6a55", rug: 0.96, det: "veludo", pelo: 0.4 } });
}
function chinelos() {
  const m = new Molde("chin");
  for (const s of [-1, 1]) m.em(s * 0.062, 0, s * 0.018, () => {
    const f = (u) => {
      const a = u * PI2 * 2, z = -Math.cos(a) * 0.128, k = 0.5 + z / 0.256, w = 0.034 + 0.012 * Math.sin(k * PI2 * 0.9) + (k > 0.6 ? 6e-3 * (k - 0.6) * 2.5 : 0) - (k > 0.36 && k < 0.62 ? 5e-3 * Math.sin((k - 0.36) / 0.26 * PI2) : 0);
      return [Math.sin(a) * w * Math.min(1, 1.15), z];
    };
    m.superficie("sola", (u, v3) => {
      const [x, z] = f(u), q = v3 < 0.3 ? v3 / 0.3 * 0.98 : v3 < 0.7 ? 1 : 1 - (v3 - 0.7) / 0.3;
      const y = v3 < 0.3 ? 0 : v3 < 0.7 ? (v3 - 0.3) / 0.4 * 0.017 : 0.017;
      return [x * q, y + 8e-4, -z * q];
    }, { nu: 64, nv: 20, ciclo: true, gu: 12, gv: 4 });
    for (const t of [-1, 1]) m.tubo("tira", [[0, 0.018, -0.07], [t * 0.018, 0.04, -0.04], [t * 0.034, 0.036, 4e-3], [t * 0.038, 0.01, 0.022]], 45e-4, { n: 26, lados: 10, gi: false });
    m.cilindro("tira", 6e-3, 6e-3, { y: 0.017, b: 1e-3, seg: 18, gi: false });
  }, [0, s * 0.06, 0]);
  return feito(m, { sola: { cor: "#23252a", rug: 0.8, det: "plastico" }, tira: { cor: "#3b5f8a", rug: 0.45, det: "plastico" } });
}
function comigoNinguem({ alt = 1.35, n = 18, seed = 5 } = {}) {
  const m = new Molde("cnp" + seed), r = alea(seed);
  m.revolve("vaso", [[0, 0], [0.115, 0], [0.125, 5e-3], [0.158, 0.235], [0.166, 0.24], [0.168, 0.262], [0.16, 0.266], [0.152, 0.262], [0.148, 0.225]], { seg: 56, gs: 14 });
  m.em(0, 0.222, 0, () => m.superficie("terra", (u, v3) => {
    const a = u * PI2 * 2, q = v3 * 0.149;
    return [Math.cos(a) * q, 6e-3 * ruido(Math.cos(a) * q * 40, Math.sin(a) * q * 40, 2), -Math.sin(a) * q];
  }, { nu: 40, nv: 10, ciclo: true }));
  const H3 = alt;
  for (const [dx, dz, h] of [[-0.03, 0.02, H3 - 0.42], [0.04, -0.02, H3 - 0.6]]) m.tubo("caule", [[dx, 0.21, dz], [dx * 1.6, 0.21 + h * 0.5, dz], [dx * 2.2, 0.21 + h, dz * 1.5]], (t) => 0.017 - 6e-3 * t, { n: 18, lados: 14 });
  for (let i2 = 0; i2 < n; i2++) {
    const q = i2 / (n - 1), a = i2 * 2.399 + r() * 0.5, y0 = 0.42 + q * (H3 - 0.72), L = 0.36 - 0.12 * q * q + r() * 0.05, W3 = L * 0.28, inc = 0.95 - 0.62 * q + r() * 0.16, b = 0.17 - 0.04 * q;
    const c = Math.cos(a), s = Math.sin(a), bx = c * 0.02, bz = s * 0.02, tx = c * b, tz = s * b, ty = y0 + 0.13 + 0.05 * q;
    m.tubo("talo", [[bx, y0, bz], [bx + c * b * 0.45, y0 + 0.09, bz + s * b * 0.45], [tx, ty, tz]], (t) => 62e-4 - 24e-4 * t, { n: 14, lados: 9 });
    const f = (k, e2) => (u, v3) => {
      const t = (u - 0.5) * 2, z = v3 * L, w = W3 * Math.sin(Math.min(1, v3 * 1.04 + 0.03) * PI2) ** 0.72 * k(t, v3), x = t * w;
      const cv = -L * 0.62 * v3 * v3 * inc * 0.34;
      return [x, cv + 0.2 * Math.abs(x) - 1.1 * x * x / W3 + 35e-4 * Math.sin(v3 * 34) * Math.abs(t) + e2, z];
    };
    m.em(tx, ty, tz, () => {
      m.superficie("folha", f(() => 1, 0), { nu: 14, nv: 26, gu: 3, gv: 5, dupla: true, esc: [W3 * 2, L] });
      m.superficie("miolo", f((t, v3) => (0.74 + 0.05 * Math.sin(v3 * 83) + 0.05 * Math.sin(v3 * 141 + i2) + 0.03 * Math.sin(v3 * 211)) * (v3 < 0.9 ? 1 : (1 - v3) * 10), 11e-4), { nu: 12, nv: 110, gu: 3, gv: 5, gi: false, dupla: true, esc: [W3, L] });
      for (const s2 of [-1, 1]) for (let k = 1; k < 9; k++) {
        const v0 = k / 9.5;
        m.tubo("nerv", [0, 0.25, 0.5, 0.8].map((e2) => {
          const g = f(() => 1, 18e-4)(0.5 + s2 * e2 * 0.5, Math.min(0.98, v0 + e2 * 0.1));
          return g;
        }), 11e-4, { n: 8, lados: 4, gi: false });
      }
      m.tubo("nerv", Array.from({ length: 8 }, (_, k) => f(() => 1, 14e-4)(0.5, k / 7)), (t) => 26e-4 * (1 - 0.7 * t), { n: 16, lados: 6, gi: false });
    }, [0.42 - inc * 0.55, PI2 / 2 - a, (r() - 0.5) * 0.3]);
  }
  return feito(m, { vaso: { cor: "#ddd6c8", rug: 0.5, det: "plastico" }, terra: { cor: "#2b1d14", rug: 0.98 }, caule: { cor: "#5f7a48", rug: 0.55, det: "plastico" }, talo: { cor: "#7d9a5c", rug: 0.45, det: "plastico" }, folha: { cor: "#2f5b2c", rug: 0.36, det: "pintura", detA: 0.25, dupla: 1, f0: 0.045 }, miolo: { cor: "#b9c883", rug: 0.38, det: "pintura", detA: 0.25, dupla: 1, f0: 0.045 }, nerv: { cor: "#6d8f4a", rug: 0.4 } });
}
var px2 = S2.furos.find((f) => f.id === "P");
var cx = (px2.a + px2.b) / 2;
var LISTA = [
  ["tom_porta", () => tomada({ mods: ["I"] }), { pos: [px2.b + 0.16, 1.1, 0], rot: 0 }],
  ["v_cnp1", () => comigoNinguem({}), { pos: [-0.62, 0, 0.34], rot: 0.4 }],
  ["v_cnp2", () => comigoNinguem({ alt: 1.62, n: 17, seed: 12 }), { pos: [-2.35, 0, 0.36], rot: 1.9 }],
  ["v_esp", () => espadaSaoJorge({ vaso: "#d8d0bf" }), { pos: [-1.55, 0, 0.3] }],
  ["v_esp2", () => espadaSaoJorge({ vaso: "#c9a98a" }), { pos: [-1.75, 0, 3.85], rot: 1 }],
  ["v_cost", () => costelaAdao({ vaso: "#d8c9b4" }), { pos: [-3.55, 0, 3.72], rot: 0.8 }],
  ["v_cnp3", () => comigoNinguem({ alt: 1.2, n: 13, seed: 21 }), { pos: [-4.75, 0, 3.7], rot: 2.4 }],
  ["tapete", tapeteEntrada, { pos: [cx, 0, 0.3] }],
  ["chinelo", chinelos, { pos: [cx - 0.52, 0, 0.24], rot: 0.25 }]
];
var N = { tapete: { nome: "Tapete da porta", classe: "tapete", apoio: "chao", dim: [0.62, 0.015, 0.42], c0: [0, 0, 0] }, chinelo: { nome: "Chinelos", classe: "decor", apoio: "chao", dim: [0.24, 0.05, 0.3], c0: [0, 0, 0] } };
var { CAT_ATUAL, ITENS, FIXOS } = montaHoje({ LISTA, PRESOS: ["tom_porta", "v_cnp1", "v_cnp2", "v_esp", "v_esp2", "v_cost", "v_cnp3"], N, MED: {}, amb: "corredor" });

// v2/js/projetos/corredor.js
var i = vazio("corredor");
var { W: W2, D: D2, H: H2 } = S2;
var F2 = Object.fromEntries(S2.furos.map((f) => [f.id, f]));
i.painel.o = "sem";
i.portas = { P3: 0, jan: 0, B1: 0.3, B2: 0.3 };
i.modelos = { P3: { o: "atual", c: null }, jan: { o: "atual", c: null }, B1: { o: "atual", c: null }, B2: { o: "atual", c: null } };
i.luz.exp = 0.4;
i.luz.g[7] = { on: true, int: 1, k: 6500, cor: null };
i.itens = ITENS;
var v2 = (id, nome, o = {}) => ({ id, nome, parede: F2[id].parede, tipo: "janela", a: F2[id].a, b: F2[id].b, y0: F2[id].y0, y1: F2[id].y1, ...o });
var corredor_default = {
  id: "corredor",
  nome: "Meu corredor",
  tipo: "corredor",
  W: W2,
  D: D2,
  H: H2,
  HL: S2.HL,
  corte: D2,
  paredes: ["fun", "dir", "tras", "esq"],
  tensao: 127,
  furos: [v2("P", "porta da sala", { tipo: "porta", entrada: true, passa: 0.7, abre: { para: "fora", lado: "a", raio: 0.75 } }), v2("VA", "abertura para a varanda", { tipo: "vao", entrada: false }), v2("J", "janela da sala"), v2("B1", "basculante da cozinha"), v2("B2", "basculante"), v2("JF", "janelona do fundo")],
  tomadas: [],
  quadro: null,
  painel: null,
  cortina: null,
  lampada: { x: S2.luz.x, z: S2.luz.z },
  apoios: [],
  vistas: [{ nome: "Da varanda para dentro", p: [0.35, 1.58, 0.92], a: [4.6, 1.12, 0.72] }, { nome: "Da janelona", p: [7.05, 1.58, 0.98], a: [2.4, 1.05, 0.62] }, { nome: "Porta de casa", p: [3.35, 1.55, 1.28], a: [4.95, 1.1, 0.1] }, { nome: "Varanda e vista", p: [1.7, 1.6, 1.05], a: [-3.2, 1.25, 2.6] }, { nome: "Vista de cima", p: [W2 / 2, 8.4, D2 / 2 + 0.02], a: [W2 / 2, 0, D2 / 2] }],
  inicial: i
};

// v2/js/ambientes/corredor.js
var at = { nome: "Como é hoje" };
var S3 = S2;
var CAT = emprestadas("corredor", {});
var R = (k, g) => ({ nome: g, curto: g, T: "ALUMINIOS", item: k, toca: [k] });
var corredor_default2 = {
  id: "corredor",
  nome: "Corredor",
  proj: corredor_default,
  S: S3,
  casca,
  vizinhos: [["varanda", varanda], ["rua", rua], ["sala", sala]],
  aberturas,
  atrasCortina: [],
  parAtual: { fun: CREME, dir: AZF, tras: CREME, esq: CREME },
  cortina: () => [],
  abas: ["estilos", "luz", "portas"],
  nomesAbas: { estilos: "Projetos prontos", portas: "Porta e janelas" },
  paredes: { fun: "Das portas", dir: "Da janelona", tras: "Lisa", esq: "Da varanda" },
  nomesP: { fun: "parede das portas", dir: "parede da janelona", tras: "parede lisa", esq: "lado da varanda" },
  portas: { P3: { ...R("p3f", "Porta de alumínio"), curto: "Porta", toca: ["p3f", "p3v"] }, jan: { ...R("jan2", "Janela da sala"), curto: "Janela", toca: ["jan1", "jan2"] }, B1: R("basB1", "Basculante da cozinha"), B2: R("basB2", "Basculante") },
  iguais: [],
  comodoEm: (k) => k === "viz_sala" ? "sala" : null,
  saidas: { sala: { p: [4.85, 1.6, 0.75], a: [4.85, 1.35, -1.5], porta: "P3" } },
  entradas: { sala: { p: [4.85, 1.6, 0.55], a: [1.2, 1.05, 0.85] } },
  analisa,
  arruma,
  raiox: () => import("./raiox_geral.js").then((m) => m.raioxDe(corredor_default, S3.desl, { interruptor: { parede: "fun", y: 1.1, x: 5.42 }, agua: [] })),
  anexo: { x0: -5.35, z0: 0.16, z1: 4.05, h: 2.55 },
  mini: { parede: CREME },
  gruposFixos: [0, 7],
  grupos: {},
  lib: { CAT: comMedida({ ...CAT, ...CAT_ATUAL }), FIXOS, ITENS0: ITENS, CATS: [{ id: "meus", nome: "Os seus de hoje" }], PISOS: { ...PISOS, atual: { ...at, txt: "Porcelanato que imita madeira escura.", mat: (c) => c ? { ...PISOC, cor: c } : PISOC } }, PAREDES: { atual: { ...PAREDES.atual, nome: "Como é hoje", txt: "Creme, com azulejo florido embaixo da janelona." }, ...REVESTIMENTOS, ...Object.fromEntries(Object.entries(PAREDES).filter(([k]) => k !== "atual")) }, RODAPES: { atual: at, ...RODAPES }, CORTINAS: { atual: { nome: "Sem nada" } }, ALUMINIOS, TETOS, ESTILOS: frios({ ...CAT_ATUAL, ...CAT }, [{ id: "atual", nome: "Como está hoje", frase: "O corredor das fotos.", estado: structuredClone(corredor_default.inicial) }, ...MAIS]) }
};
export {
  corredor_default2 as default
};
