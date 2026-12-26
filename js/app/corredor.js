import {
  analisa,
  arruma
} from "./c_regras_arquiteto.js";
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
  criaTeto,
  criaTetos,
  emprestadas,
  pecaPorta
} from "./c_js_catalogo.js";
import "./c_banco_receitas.js";
import {
  criaCasca,
  fechaCom
} from "./c_comodo_casca.js";
import {
  PAREDES,
  PISOS,
  REVESTIMENTOS,
  RODAPES
} from "./c_js_superficies.js";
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
  costelaAdao
} from "./c_pecas_moderno.js";
import "./c_pecas_fotos.js";
import {
  cadeiraPlastica,
  feito,
  tenisEm,
  tomada
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import {
  MAT,
  M_ETANOL,
  chamas,
  comFogo
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  fofo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import "./c_regras_energia.js";
import {
  CAM
} from "./c_luz_motor.js";
import {
  MEDIA
} from "./c_nucleo_shader.js";
import {
  Shape
} from "./c_build_three.module.js";
import "./c_luz_wasm.js";
import "./c_luz_vizinhas.js";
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

// v2/js/corredor/varanda.js
MEDIA.grafiato = [215, 215, 215];
var { PI, sin, cos, hypot, atan2, min, max, abs } = Math;
var V = { x1: -2.1, xb: -4.35, zb: 1.07, zv: 6.37, h: 2.72, d: 1.55 };
var { x1, xb, zb, zv, h, d } = V;
var beira = (x) => zb + (x - xb) / (0 - xb) * (zv - zb);
var GRAF = { tex: "grafiato", esc: [1, 1], cor: "#d3ad84", rug: 1, nor: 1, f0: 0.035 };
var frisos = [[0, -1], [0.1, -1], [0.1, -0.83], [0.21, -0.8], [0.27, -0.64], [0.42, -0.61], [0.48, -0.43], [0.67, -0.4], [0.76, -0.22], [0.97, -0.18], [1, 0]].map(([a, b]) => [a * 0.085, b * 0.075]);
function porta(m, w, H3, lado = 1) {
  const f = 0.045, A = "alu";
  m.caixa("granito_s", [w + 0.02, 0.03, 0.17], [0, 4e-3, -0.02], { r: 4e-3, s: 3 });
  for (const s of [-1, 1]) m.caixa(A, [f, H3, 0.07], [s * (w / 2 - f / 2), H3 / 2, -0.035], { r: 3e-3, veio: "y" });
  m.caixa(A, [w, f, 0.07], [0, H3 - f / 2, -0.035], { r: 3e-3 });
  const W3 = w - 2 * f - 8e-3, q = 0.068, y0 = 0.032, y1 = H3 - f - 6e-3, z = -0.03;
  for (const s of [-1, 1]) m.caixa(A, [q, y1 - y0, 0.034], [s * (W3 / 2 - q / 2), (y0 + y1) / 2, z], { r: 35e-4, s: 3, veio: "y" });
  for (const [y, a] of [[y0 + 0.05, 0.1], [y0 + 0.3, 0.045], [1.1, 0.085], [y1 - 0.035, 0.07]]) m.caixa(A, [W3 - 2 * q, a, 0.034], [0, y, z], { r: 35e-4, s: 3 });
  for (let i2 = 0; i2 < 11; i2++) m.em(0, y0 + 0.112 + i2 * 0.0158, z, () => m.caixa(A, [W3 - 2 * q, 0.0135, 0.01], [0, 0, 0], { r: 2e-3, s: 2, gi: i2 % 4 === 0 }), [-0.6, 0, 0]);
  for (const [a, b] of [[y0 + 0.322, 1.058], [1.142, y1 - 0.07]]) {
    m.face("vid_esc", [-(W3 / 2 - q), a, z], [W3 - 2 * q, 0, 0], [0, b - a, 0], { nu: 2, nv: 2 });
    for (let i2 = 0; i2 < 5; i2++) {
      const x = (-0.5 + (i2 + 1) / 6) * (W3 - 2 * q);
      m.caixa(A, [0.02, b - a + 0.02, 0.013], [x, (a + b) / 2, z + 0.03], { r: 3e-3, veio: "y", s: 3, gi: i2 % 2 === 0 });
    }
  }
  m.em(lado * (W3 / 2 - q / 2), 1.09, z + 0.018, () => {
    m.caixa("inox_f", [0.036, 0.155, 5e-3], [0, 0, 0], { r: 24e-4, s: 3, gi: false });
    m.tubo("inox_f", [[0, 0.03, 0], [0, 0.03, 0.03], [-lado * 0.01, 0.03, 0.04], [-lado * 0.098, 0.03, 0.04]], 75e-4, { n: 26, lados: 14 });
    m.em(0, -0.042, 3e-3, () => m.cilindro("furo", 6e-3, 16e-4, { gi: false, seg: 24 }), [PI / 2, 0, 0]);
  });
}
function janela(m, w, H3, y0) {
  const A = "alu", f = 0.042;
  m.caixa("granito_s", [w + 0.1, 0.028, 0.16], [0, y0 - 0.014, 0.02], { r: 5e-3, s: 3 });
  for (const s of [-1, 1]) m.caixa(A, [f, H3, 0.07], [s * (w / 2 - f / 2), y0 + H3 / 2, -0.035], { r: 3e-3, veio: "y" });
  for (const y of [y0 + f / 2, y0 + H3 - f / 2]) m.caixa(A, [w, f, 0.07], [0, y, -0.035], { r: 3e-3 });
  for (const [x, z] of [[-w / 4 + 0.01, -0.022], [w / 4 - 0.01, -0.046]]) {
    const W3 = w / 2 - f + 0.03;
    for (const s of [-1, 1]) m.caixa(A, [0.04, H3 - 2 * f, 0.022], [x + s * (W3 / 2 - 0.02), y0 + H3 / 2, z], { r: 25e-4, veio: "y", s: 3 });
    for (const y of [y0 + f + 0.02, y0 + H3 - f - 0.02]) m.caixa(A, [W3 - 0.08, 0.04, 0.022], [x, y, z], { r: 25e-4, s: 3 });
    m.face("vidroj", [x - W3 / 2 + 0.04, y0 + f + 0.04, z], [W3 - 0.08, 0, 0], [0, H3 - 2 * f - 0.08, 0], { gi: false, nu: 1, nv: 1 });
  }
  const n = Math.floor((H3 - 0.1) / 0.036);
  for (let i2 = 0; i2 < n; i2++) m.em(0, y0 + 0.06 + i2 * 0.036, -0.095, () => m.caixa("persi", [w - 0.1, 0.034, 26e-4], [0, 0, 0], { r: 1e-3, s: 1, gi: i2 % 8 === 0 }), [0.62, 0, 0]);
  m.face("fundo", [-w / 2 + 0.04, y0 + 0.04, -0.125], [w - 0.08, 0, 0], [0, H3 - 0.08, 0], { nu: 2, nv: 2 });
}
function varal(m, pts, seed) {
  const r = alea(seed), P = [];
  for (let i2 = 0; i2 < pts.length - 1; i2++) {
    const [a, b] = [pts[i2], pts[i2 + 1]], L = hypot(b[0] - a[0], b[1] - a[1]), n = max(2, Math.round(L / 0.055));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      P.push([a[0] + (b[0] - a[0]) * t + (r() - 0.5) * 0.014, a[1] + (b[1] - a[1]) * t + (r() - 0.5) * 0.014, 6e-3 + 4e-3 * r()]);
    }
  }
  m.tubo("fio_v", P, 16e-4, { n: P.length * 2, lados: 6 });
  for (let i2 = 1; i2 < P.length; i2 += 2) {
    const a = r() * 6.28;
    m.em(...P[i2], () => m.caixa("fio_v", [55e-4, 0.02, 55e-4], [0, 0.01, 0], { r: 16e-4, s: 2, gi: false }), [(r() - 0.5) * 1.4, 0, a]);
  }
}
var buraco = (L, F3) => {
  const X = [0, L], R2 = [];
  for (const f of F3) X.push(f[0], f[1]);
  X.sort((a, b) => a - b);
  for (let i2 = 0; i2 < X.length - 1; i2++) {
    const a = X[i2], b = X[i2 + 1];
    if (b - a < 1e-4) continue;
    const f = F3.find((f2) => (a + b) / 2 > f2[0] && (a + b) / 2 < f2[1]);
    if (!f) R2.push([a, b, 0, h]);
    else {
      if (f[2] > 0.01) R2.push([a, b, 0, f[2]]);
      R2.push([a, b, f[3], h]);
    }
  }
  return R2;
};
function parede(m, mat, o, u, L, F3, f_so = false) {
  m.em(o[0], 0, o[1], () => {
    m.plano(mat, [0, 0, 0], [L, 0, 0], [0, V.h, 0], { res: 0.06, furos: F3.map(([a, b, y0, y1]) => [a, y0, b, y1]) });
    for (const [a, b, y0, y1] of F3) {
      if (!f_so) m.face(mat, [a, y0, 0], [0, 0, -0.13], [0, y1 - y0, 0], { L: 0.3 });
      if (b < L - 1e-3) m.face(mat, [b, y0, -0.13], [0, 0, 0.13], [0, y1 - y0, 0], { L: 0.3 });
      m.face(mat, [a, y1, -0.13], [b - a, 0, 0], [0, 0, 0.13], { L: 0.3 });
    }
  }, [0, u, 0]);
}
var PORTAS_VIZ = { cream: { a: -1.97, b: -1.13, h: 2.13 }, outra: { a: 0.42, b: 1.26, h: 2.13 }, guirlanda: { a: 0.86, b: 1.7, h: 2.13 } };
var JAN = { a: -0.36, b: 0.76, y0: 1.02, y1: 2.14 };
function varanda({ piso: PISOC2, creme: CREME2, graf = GRAF, rod = null, teto: teto2 = null }) {
  const m = new Molde("var");
  m.L = 0.45;
  const P = PORTAS_VIZ;
  for (const [a, b, z0] of [[xb, x1, zb], [x1, 0, 0]]) {
    const z1 = (x) => beira(x) + 0.09;
    m.superficie("piso", (u, v3) => {
      const x = a + (b - a) * u;
      return [x, -2e-3, z1(x) + (z0 - z1(x)) * v3];
    }, { nu: 8, nv: 14, gu: 9, gv: 16, uvp: (p) => [p[2], p[0]] });
  }
  m.plano("gesso", [xb, h, 0], [-xb, 0, 0], [0, 0, zv + 0.19], { res: 0.07, furos: [[0, 0, x1 - xb, zb]], corta: [(zv - zb) / -xb, -1, zb + 0.19] });
  parede(m, "creme", [x1, 0], 0, -x1, [[P.cream.a - x1, P.cream.b - x1, 0, P.cream.h], [JAN.a - x1, -x1, JAN.y0, JAN.y1]]);
  m.face("creme", [JAN.b, JAN.y0, -0.13], [0, 0, 0.13], [0, JAN.y1 - JAN.y0, 0], { L: 0.3 });
  m.face("creme", [0, JAN.y1, -0.13], [JAN.b, 0, 0], [0, 0, 0.13], { L: 0.3 });
  parede(m, "graf", [x1, zb], PI / 2, zb, []);
  parede(m, "graf", [xb, zb], 0, x1 - xb, [[x1 - xb - P.outra.b, x1 - xb - P.outra.a, 0, P.outra.h]]);
  parede(m, "graf", [0, d], -PI / 2, zv + 0.12 - d, [[P.guirlanda.a, P.guirlanda.b, 0, P.guirlanda.h]]);
  const rd = (a, b, F3 = []) => {
    const L = hypot(b[0] - a[0], b[1] - a[1]), g = -atan2(b[1] - a[1], b[0] - a[0]);
    m.em(a[0], 0, a[1], () => {
      for (const [p, q, y] of buraco(L, F3)) if (y === 0) m.caixa("rod", [q - p, 0.075, 0.01], [(p + q) / 2, 0.0375, 5e-3], { r: 2e-3, s: 2, L: 0.4 });
    }, [0, g, 0]);
  };
  rd([x1, 0], [0, 0], [[P.cream.a - x1, P.cream.b - x1, 0, 2]]);
  rd([xb, zb], [x1, zb], [[x1 - xb - P.outra.b, x1 - xb - P.outra.a, 0, 2]]);
  rd([x1, zb], [x1, 0]);
  rd([0, d], [0, zv + 0.1], [[P.guirlanda.a, P.guirlanda.b, 0, 2]]);
  m.perfil("gesso", frisos, [[xb - 0.02, zb], [x1, zb], [x1, 0], [0, 0]], h, { L: 0.5, suave: 20 });
  m.perfil("gesso", frisos, [[0, d], [0, zv + 0.1]], h, { L: 0.5, suave: 20 });
  m.em((P.cream.a + P.cream.b) / 2, 0, -0.05, () => porta(m, P.cream.b - P.cream.a, P.cream.h, 1));
  m.em(x1 - (P.outra.a + P.outra.b) / 2, 0, zb - 0.05, () => porta(m, P.outra.b - P.outra.a, P.outra.h, -1));
  m.em(0.05, 0, d + (P.guirlanda.a + P.guirlanda.b) / 2, () => porta(m, P.guirlanda.b - P.guirlanda.a, P.guirlanda.h, 1), [0, -PI / 2, 0]);
  const jw = JAN.b - JAN.a;
  m.em(JAN.a + jw / 2, 0, -0.03, () => janela(m, jw, JAN.y1 - JAN.y0, JAN.y0));
  m.em(0, 0, 0, () => {
    varal(m, [[P.cream.a - 0.03, 0.4], [P.cream.a - 0.03, P.cream.h + 0.04], [P.cream.b + 0.04, P.cream.h + 0.03], [P.cream.b + 0.04, 0.2]], 3);
    varal(m, [[JAN.a - 0.03, JAN.y0], [JAN.a - 0.03, JAN.y1 + 0.03], [JAN.b + 0.03, JAN.y1 + 0.03], [JAN.b + 0.03, JAN.y0]], 5);
  });
  {
    const L = hypot(xb, zv - zb), a = atan2(zv - zb, -xb), n = 6;
    m.em(xb, 0, zb, () => {
      m.caixa("granito_s", [L + 0.05, 0.1, 0.16], [L / 2, 0.05, 0], { r: 6e-3, s: 3 });
      m.em(0, 1.03, 0, () => m.tubo("alu", [[0, 0, 0], [L, 0, 0]], 0.03, { n: 4, lados: 24, reto: true }));
      m.caixa("alu", [L, 0.03, 0.03], [L / 2, 0.9, 0], { r: 4e-3 });
      m.caixa("alu", [L, 0.03, 0.03], [L / 2, 0.21, 0], { r: 4e-3 });
      for (let i2 = 0; i2 <= n; i2++) m.caixa("alu", [0.045, 0.93, 0.045], [L * i2 / n + (i2 ? i2 === n ? -0.03 : 0 : 0.03), 0.56, 0], { r: 6e-3, s: 3 });
      for (let i2 = 0; i2 < n; i2++) m.face("vidrog", [L * i2 / n + 0.03, 0.225, 0], [L / n - 0.06, 0, 0], [0, 0.66, 0], { gi: false, nu: 1, nv: 1 });
      m.caixa("gesso", [L + 0.4, 0.24, 0.12], [L / 2, h + 0.075, 0.13], { r: 6e-3, gi: false });
      m.em(L * 0.5, 0, -0.06, () => {
        m.caixa("creme", [0.26, h - 0.16, 0.26], [0, (h - 0.16) / 2, 0], { r: 6e-3, s: 3, L: 0.2 });
        for (const [w, y] of [[0.29, 0.13], [0.33, 0.09], [0.37, 0.04]]) m.caixa("gesso", [w, 0.05, w], [0, h - y, 0], { r: 8e-3, s: 3 });
      });
    }, [0, -a, 0]);
  }
  for (const [x, z] of [[-0.95, 2.25], [-0.95, 4.55], [-2.75, 1.95]]) m.em(x, h, z, () => {
    m.revolve("barro", [[0, -0.03], [0.055, -0.03], [0.06, -0.022], [0.06, -1e-3]], { seg: 36 });
    m.tubo("fio_v", [[0, -0.03, 0], [0, -0.33, 0]], 35e-4, { n: 4, lados: 8 });
    m.revolve("barro", [[0.152, -0.605], [0.148, -0.58], [0.125, -0.51], [0.085, -0.455], [0.045, -0.425], [0.036, -0.41], [0.03, -0.325], [0.02, -0.32], [0, -0.32]], { seg: 64, gs: 14 });
    m.revolve("claro", [[0, -0.43], [0.04, -0.43], [0.082, -0.46], [0.121, -0.51], [0.145, -0.578], [0.15, -0.604]], { seg: 64, gs: 14 });
    m.esfera("lampada", 0.03, { y: -0.5 });
  });
  {
    const L = hypot(xb, zv - zb), ux = -xb / L, uz = (zv - zb) / L;
    m.luz({ tipo: 0, g: 7, p: [xb / 2 - 0.05 - uz * 0.34, 1.8, (zb + zv) / 2 + 0.05 + ux * 0.34], u: [ux * L / 2, 0, uz * L / 2], v: [0, 0.82, 0], n: [uz * 0.985, -0.16, -ux * 0.985], c: [5.6, 5.7, 5.8], area: L * 1.64, r: 0.02 });
  }
  return fechaCom(m, { piso: PISOC2, rod: rod || { cor: "#54392e", rug: 0.42, det: "madeira", detA: 0.5, f0: 0.045 }, gesso: teto2 ? { ...MAT.gesso, cor: teto2 } : { ...MAT.gesso }, creme: CREME2, graf, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05 }, alu: { cor: "#e3e6e8", rug: 0.48, met: 1, det: "escovado", detA: 0.5 }, inox_f: { cor: "#d6d2c4", rug: 0.2, met: 1, det: "polido" }, furo: { cor: "#0c0c0c", rug: 0.9 }, vid_esc: { cor: "#0d1013", rug: 0.05, f0: 0.06, det: "polido", detA: 0.2 }, vidroj: { cor: "#e7efef", rug: 0.04, vidro: 1, op: 0.12, dupla: 1 }, vidrog: { cor: "#d6e4e2", rug: 0.04, vidro: 1, op: 0.12, dupla: 1 }, persi: { cor: "#6a3a22", rug: 0.45, det: "madeira", detA: 0.6 }, fundo: { cor: "#120b08", rug: 0.9 }, fio_v: { cor: "#1e2420", rug: 0.6 }, barro: { cor: "#8f7a62", rug: 0.62, det: "plastico", detA: 0.6 }, claro: { cor: "#ece8df", rug: 0.42, det: "plastico" }, lampada: { cor: "#f4f1ea", rug: 0.3 } });
}
function paisagem() {
  const m = new Molde("rua"), R2 = 20, C = [-1.6, 1.55, 2.6];
  m.superficie("praia", (u, v3) => {
    const a = u * 2 * PI, b = -0.8 + v3 * (PI / 2 + 0.78);
    return [C[0] + cos(a) * cos(b) * R2, C[1] + sin(b) * R2, C[2] - sin(a) * cos(b) * R2];
  }, { nu: 64, nv: 32, gi: false, inv: true, ciclo: true });
  return fechaCom(m, { praia: { foto: "praia", emi: "#ffffff", emiI: 1.35, grupo: 7, cor: "#000", centro: C, rumo: -129.4, faixa: [-42, 48] } });
}
function condensadora() {
  const m = new Molde("cond"), w = 0.78, H3 = 0.54, D3 = 0.27;
  m.caixa("ch", [w, H3, D3], [0, H3 / 2, 0], { r: 0.012, s: 4 });
  m.em(-0.1, H3 / 2, D3 / 2, () => {
    m.superficie("esc", (u, v3) => {
      const a = u * 2 * PI, q = v3 * 0.225;
      return [cos(a) * q, sin(a) * q, 1e-3];
    }, { nu: 64, nv: 2, ciclo: true, gi: false });
    for (let k = 0; k < 3; k++) {
      const a = k * 2.094;
      m.superficie("pa", (u, v3) => {
        const r = 0.05 + v3 * 0.165, t = a + (u - 0.5) * 1.25 + v3 * 0.4;
        return [cos(t) * r, sin(t) * r, 3e-3 + 0.012 * (u - 0.5)];
      }, { nu: 14, nv: 8, gi: false, dupla: true });
    }
    m.em(0, 0, 4e-3, () => m.cilindro("pa", 0.05, 0.012, { gi: false }), [PI / 2, 0, 0]);
    for (let i2 = 1; i2 <= 9; i2++) {
      const q = i2 * 0.0245;
      m.tubo("gr", Array.from({ length: 48 }, (_, k) => [cos(k / 48 * 2 * PI) * q, sin(k / 48 * 2 * PI) * q, 0.024]), 17e-4, { fechado: true, n: 96, lados: 6 });
    }
    for (let i2 = 0; i2 < 12; i2++) {
      const a = i2 / 12 * 2 * PI;
      m.tubo("gr", [[cos(a) * 0.02, sin(a) * 0.02, 0.026], [cos(a) * 0.232, sin(a) * 0.232, 0.022]], 22e-4, { n: 3, lados: 6, reto: true });
    }
    m.revolve("ch", [[0.226, 0], [0.238, 0], [0.24, 0.026], [0.232, 0.026]], { seg: 72, gi: false });
  });
  m.caixa("gr", [0.16, 0.36, 4e-3], [0.28, H3 * 0.55, D3 / 2 + 1e-3], { r: 1e-3, gi: false });
  for (let i2 = 0; i2 < 11; i2++) m.caixa("ch", [0.16, 0.013, 0.012], [0.28, H3 * 0.24 + i2 * 0.032, D3 / 2 + 5e-3], { r: 3e-3, gi: false });
  for (const s of [-1, 1]) {
    m.caixa("sup", [0.035, 0.035, 0.36], [s * 0.27, -0.02, -0.03], { r: 3e-3 });
    m.tubo("sup", [[s * 0.27, -0.03, 0.12], [s * 0.27, -0.28, -0.19]], 0.012, { n: 3, lados: 8, reto: true });
  }
  m.tubo("tb", [[0.36, 0.16, -0.05], [0.44, 0.12, -0.08], [0.45, 0.05, -0.16], [0.43, 0.02, -0.2]], 0.022, { n: 24, lados: 12 });
  return feito(m, { ch: { cor: "#e2e1da", rug: 0.46, det: "plastico" }, esc: { cor: "#121315", rug: 0.8 }, pa: { cor: "#3a3d40", rug: 0.5, det: "plastico", dupla: 1 }, gr: { cor: "#d6d5ce", rug: 0.5, det: "plastico" }, sup: { cor: "#c9c9c4", rug: 0.5 }, tb: { cor: "#e8e4d8", rug: 0.8 } });
}
function guirlanda() {
  const m = new Molde("guir"), r = alea(12), R2 = 0.165;
  for (let i2 = 0; i2 < 900; i2++) {
    const a = i2 / 900 * 2 * PI * 9 + r() * 0.2, b = r() * 2 * PI, q = 0.04 + 0.03 * r(), X = cos(a) * (R2 + cos(b) * q * 0.6), Y = sin(a) * (R2 + cos(b) * q * 0.6), Z = 0.04 + sin(b) * q * 0.5, t = b + (r() - 0.5), l = 0.032 + 0.022 * r();
    m.tubo("pin", [[X, Y, Z], [X + (cos(a) * cos(t) - 0.5 * sin(a)) * l, Y + (sin(a) * cos(t) + 0.5 * cos(a)) * l, Z + sin(t) * l * 0.7]], 11e-4, { n: 2, lados: 3, reto: true, tampa: false });
  }
  for (let i2 = 0; i2 < 9; i2++) {
    const a = i2 / 9 * 2 * PI + 0.2, q = R2 + (i2 % 2 ? 0.02 : -0.015);
    m.em(cos(a) * q, sin(a) * q, 0.085 + 0.01 * (i2 % 3), () => {
      for (let k = 0; k < 11; k++) {
        const t = k * 2.399, l = k < 6 ? 0.066 : 0.04;
        m.em(0, 0, k < 6 ? 0 : 8e-3, () => m.superficie(k % 3 ? "pet" : "pet2", (u, v3) => {
          const x = (u - 0.5) * 2, w = l * 0.3 * sin(PI * min(1, v3 * 0.94 + 0.05)) ** 0.8;
          return [x * w, v3 * l, 0.35 * abs(x) * w + 0.018 * sin(v3 * 2.6)];
        }, { nu: 6, nv: 9, gi: false, dupla: true }), [0.35 + 0.5 * r(), 0, t]);
      }
      for (let k = 0; k < 5; k++) m.em(cos(k * 1.3) * 6e-3, sin(k * 1.3) * 6e-3, 0.014, () => m.esfera("miol", 42e-4, { seg: 10, gi: false }));
    }, [(r() - 0.5) * 0.5, (r() - 0.5) * 0.5, 0]);
  }
  for (let i2 = 0; i2 < 34; i2++) {
    const a = r() * 2 * PI, q = R2 + (r() - 0.5) * 0.09;
    m.em(cos(a) * q, sin(a) * q, 0.075 + 0.03 * r(), () => m.esfera("baga", 72e-4, { seg: 14, gi: false }));
  }
  for (const s of [-1, 1]) {
    m.superficie("laco", (u, v3) => {
      const a = v3 * 2 * PI, k = sin(v3 * PI);
      return [s * (4e-3 + 0.072 * k), -0.18 + 0.034 * sin(a) * 1, 0.125 + (u - 0.5) * 0.036 * (1 + 0.2 * k)];
    }, { nu: 6, nv: 36, gi: false, dupla: true });
    m.superficie("laco", (u, v3) => [s * (6e-3 + 0.05 * v3) + (u - 0.5) * 0.032, -0.185 - 0.135 * v3, 0.118 + 0.01 * sin(v3 * 7 + s)], { nu: 6, nv: 18, gi: false, dupla: true });
  }
  m.em(0, -0.18, 0.125, () => m.esfera("laco", 0.014, { seg: 18, gi: false }));
  return feito(m, { pin: { cor: "#1f4a28", rug: 0.7 }, pet: { cor: "#a80f16", rug: 0.72, det: "veludo", pelo: 0.5, dupla: 1 }, pet2: { cor: "#c2222a", rug: 0.72, det: "veludo", pelo: 0.5, dupla: 1 }, miol: { cor: "#d9b13c", rug: 0.4 }, baga: { cor: "#8e0c12", rug: 0.18 }, laco: { cor: "#b3121a", rug: 0.55, det: "linho", pelo: 0.6, dupla: 1 } });
}
function sapateira(tenisEm2) {
  const m = new Molde("sapat"), M = {}, w = 0.6, D3 = 0.26, H3 = 0.72;
  for (const x of [-w / 2, w / 2]) for (const z of [-D3 / 2, D3 / 2]) m.tubo("mtl", [[x, 0, z], [x, H3, z]], 8e-3, { n: 2, lados: 12, reto: true });
  for (let k = 0; k < 4; k++) {
    const y = 0.1 + k * 0.19;
    for (let i2 = 0; i2 < 5; i2++) m.tubo("mtl", [[-w / 2, y, -D3 / 2 + i2 * D3 / 4], [w / 2, y, -D3 / 2 + i2 * D3 / 4]], 42e-4, { n: 2, lados: 8, reto: true });
    for (const x of [-w / 2, w / 2]) m.tubo("mtl", [[x, y, -D3 / 2], [x, y, D3 / 2]], 5e-3, { n: 2, lados: 8, reto: true });
  }
  const C = [["#2a2b2e", "#e6e2d8"], ["#d9d6cf", "#f0eee8"], ["#7c5b41", "#3a2b20"], ["#5d6b78", "#dcd8ce"], ["#8c1f24", "#efece4"], ["#c9c2b2", "#8f887a"]];
  let n = 0;
  for (let k = 0; k < 4; k++) for (let i2 = 0; i2 < 3; i2++) {
    const [c2, s] = C[(k * 2 + i2) % 6];
    for (const l of [-1, 1]) m.em(-w / 2 + 0.115 + i2 * 0.186 + l * 0.045, 0.106 + k * 0.19, -0.02, () => tenisEm2(m, M, [0, 0, 0], { lado: l, cor: c2, sola: s, k: "s" + (k * 2 + i2) % 6 }), [0, 0, 0], [0.86, 0.86, 0.86]);
    n++;
  }
  return feito(m, { mtl: { cor: "#1d1e20", rug: 0.4, det: "plastico" }, ...M });
}
function varalChao() {
  const m = new Molde("varalc"), w = 0.82, H3 = 1.62;
  for (const s of [-1, 1]) {
    m.tubo("mtl", [[s * w / 2, 0.06, 0], [s * w / 2, H3 - 0.06, 0], [s * (w / 2 - 0.05), H3, 0]], 0.012, { n: 20, lados: 12 });
    m.tubo("mtl", [[s * w / 2, 0.04, -0.24], [s * w / 2, 0.055, 0], [s * w / 2, 0.04, 0.24]], 0.012, { n: 12, lados: 12 });
    for (const z of [-0.24, 0.24]) m.em(s * w / 2, 0.018, z, () => m.cilindro("mtl", 0.018, 0.016, { gi: false }));
  }
  m.tubo("mtl", [[-w / 2 + 0.05, H3, 0], [w / 2 - 0.05, H3, 0]], 0.012, { n: 2, lados: 12, reto: true });
  m.tubo("mtl", [[-w / 2, 0.3, 0], [w / 2, 0.3, 0]], 9e-3, { n: 2, lados: 10, reto: true });
  for (const y of [0.62, 0.95, 1.28]) {
    for (let i2 = 0; i2 < 9; i2++) m.tubo("br", [[-w / 2 + 0.06, y + 0.012 * 0, -0.2 + i2 * 0.05], [w / 2 - 0.06, y, -0.2 + i2 * 0.05]], 24e-4, { n: 2, lados: 7, reto: true });
    for (const s of [-1, 1]) m.tubo("br", [[s * (w / 2 - 0.06), y, -0.21], [s * (w / 2 - 0.06), y, 0.21]], 5e-3, { n: 2, lados: 8, reto: true });
  }
  return feito(m, { mtl: { cor: "#1b1c1e", rug: 0.38, det: "plastico" }, br: { cor: "#e4e3df", rug: 0.4, det: "plastico" } });
}

// v2/js/corredor/planta.js
var DX = 4.35;
var DZ = -3.432;
var v = (id, a, b, y0, y1, parede3 = "fun") => ({ id, parede: parede3, a: +a.toFixed(3), b: +b.toFixed(3), y0, y1 });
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
  furos: [v("P", S.P3.a + DX, S.P3.b + DX, 0, S.P3.h), v("J", S.J.a + DX, S.J.b + DX, S.J.y0, S.J.y1), v("B1", -1.687 + 0.42 + DX, -1.687 + 1.02 + DX, 1.5, 2.1), v("B2", 1.28, 1.88, 1.5, 2.1), v("JV", 0, JAN.b, JAN.y0, JAN.y1), v("JF", 0.05, 1.5, 1.22, 2.45, "dir"), v("VA", 4e-3, 1.546, 0, 2.62, "esq")]
};
var F = Object.fromEntries(S2.furos.map((f) => [f.id, f]));
var { W, D, H, e } = S2;
var C0 = criaCasca(S2);
var CREME = { cor: "#e6d9bd", rug: 0.86, det: "pintura", detA: 0.5 };
var PISOC = { tex: "corredor_madeira", esc: [1.2, 1.2, 2], cor: "#ffffff", rug: 0.5, nor: 0.9, f0: 0.045, det: "madeira", detA: 0.35, piso: { l: [0.6, 0.6], o: [0.12, 0.05], tipo: 1, rejunte: 18e-4, cor: "#8d7d72", varia: 0.1 } };
var AZF = { ...AZULEJO, esc: [0.4, 0.6], piso: { ...AZULEJO.piso, l: [0.4, 0.6], rejunte: 2e-3 } };
function vaos() {
  const m = new Molde("vaos");
  m.L = 0.15;
  C0.noVao(m, F.P, (w, h2) => {
    C0.requadro(m, w, h2, { par: "cal" });
    m.caixa("granito_s", [w + 0.02, 0.03, e + 0.05], [0, 6e-3, -e / 2 + 0.018], { r: 4e-3, s: 3 });
  });
  C0.noVao(m, F.J, (w, h2) => {
    C0.requadro(m, w, h2, { par: "cal" });
    m.caixa("granito_s", [w + 0.1, 0.026, e + 0.06], [0, 0, -e / 2 + 0.03], { r: 5e-3, s: 3 });
  });
  for (const b of ["B1", "B2"]) C0.noVao(m, F[b], (w, h2) => {
    C0.requadro(m, w, h2, { par: "cal" });
    m.caixa("granito_s", [w + 0.05, 0.022, e + 0.034], [0, 0, -e / 2 + 0.017], { r: 4e-3, s: 3 });
  });
  C0.noVao(m, F.VA, (w, h2) => {
    m.caixa("granito_s", [w, 0.012, 0.16], [0, 5e-4, -0.06], { r: 2e-3 });
    m.face("cal", [-w / 2, h2, 0], [0, 0, -e], [w, 0, 0], { L: 0.2 });
    m.face("cal", [-w / 2, h2, -e], [0, H - h2, 0], [w, 0, 0], { L: 0.2 });
  });
  C0.noVao(m, F.JF, (w, h2) => {
    C0.requadro(m, w, h2, { par: "cal" });
    m.caixa("granito_s", [w + 0.04, 0.024, e + 0.04], [0, 0, -e / 2 + 0.02], { r: 4e-3, s: 3 });
    m.em(0, 0.012, -0.055, () => {
      const H3 = h2 - 0.012;
      for (const y of [0.02, H3 - 0.02, H3 * 0.7]) m.caixa("alu", [w, 0.038, 0.06], [0, y, 0], { r: 2e-3, s: 3 });
      for (let i2 = 0; i2 <= 4; i2++) m.caixa("alu", [0.032, H3, 0.05], [-w / 2 + 0.016 + (w - 0.032) * i2 / 4, H3 / 2, 0], { r: 2e-3, s: 3 });
      m.face("vidroj", [-w / 2, 0.03, 4e-3], [w, 0, 0], [0, H3 - 0.05, 0], { gi: false, nu: 1, nv: 1 });
    });
  });
  return fechaCom(m, { cal: { cor: "#d9cfb8", rug: 0.9, det: "pintura" }, alu: { cor: "#c6c8ca", rug: 0.42, met: 1, det: "escovado", detA: 0.5 }, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 }, vidroj: { cor: "#e7efef", rug: 0.05, vidro: 1, op: 0.1, dupla: 1 } });
}
var piso = (mat) => {
  if (mat?.tex !== "corredor_madeira") return C0.piso(mat || MAT.piso);
  const m = new Molde("piso");
  m.plano("t", [0, 0, D], [W, 0, 0], [0, 0, -D], { res: 0.026, camada: CAM.PISO, uvm: (p) => [p[2], p[0]] });
  return fechaCom(m, { t: mat });
};
var parede2 = (q, mat, op) => C0.parede(q, mat, op);
var casca = { ...C0, parede: parede2, vaos, piso, rodape: (o = {}) => o.mats?.rodape || o.mat || o.tipo || o.h ? C0.rodape(o) : C0.rodape({ h: 0.08, mats: { rodape: { cor: "#4b352c", rug: 0.42, det: "madeira", detA: 0.5, f0: 0.045 } } }) };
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
      const lx = P3M.q + 7e-3, lz = 4e-3, c2 = Math.cos(a), s = Math.sin(a);
      q.position.set(o.position.x + lx * c2 + lz * s, P3M.y0 + 3e-3, o.position.z - lx * s + lz * c2);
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
var varanda2 = varanda;
var rua = paisagem;
function sala() {
  const m = new Molde("vis");
  m.L = 0.3;
  const z = (v3) => v3 + DZ, X = DX, h2 = 2.51, z1 = -e;
  m.face("piso", [X, 0, z1], [3.04, 0, 0], [0, 0, -3.3], {});
  m.face("gesso", [X, h2, z1 - 3.3], [3.04, 0, 0], [0, 0, 3.3], {});
  m.face("par", [X, 0, z1 - 3.3], [3.04, 0, 0], [0, h2, 0], {});
  m.face("par", [X + 3.04, 0, z1 - 3.3], [0, 0, 3.3], [0, h2, 0], {});
  m.face("par", [X, 0, z1], [0, 0, -3.3], [0, h2, 0], {});
  m.caixa("nog", [1.8, 1.2, 0.06], [X + 2, 1.25, z(0.03)], { r: 4e-3 });
  m.caixa("tela", [1.1, 0.63, 0.05], [X + 2, 1.35, z(0.09)], { r: 6e-3 });
  m.caixa("sofa", [0.92, 0.42, 1.75], [X + 2.52, 0.21, z(2)], { r: 0.06, s: 4 });
  m.caixa("sofa", [0.26, 0.8, 1.75], [X + 2.86, 0.4, z(2)], { r: 0.08, s: 4 });
  m.face("escuro", [X + 0.219, 0, z(0) + 3e-3], [0.741, 0, 0], [0, 2.137, 0], {});
  m.luz({ tipo: 0, g: 7, p: [X + 1.55, h2 - 0.03, z(1.55)], u: [0.25, 0, 0], v: [0, 0, 0.25], n: [0, -1, 0], c: [3.8, 3.6, 3.2], area: 0.25, r: 0.01 });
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
  atual: { nome: "Como é hoje", txt: "Gesso branco com sanca frisada e lâmpadas no bocal.", rebaixo: 0, luzes: PL.map((x) => ({ x, z: D / 2, lm: 810, K: 6500, g: 0 })), f({ c: c2 } = {}) {
    const m = new Molde("teto");
    T1.plano(m, "gesso", 0, 0, W, D, H);
    for (const L of [[[0, 0], [W, 0]], [[W, 0], [W, D]], [[W, D], [0, D]]]) m.perfil("gesso", CX, L, H, { pg: [[0, -S2.mold[0]], [S2.mold[1], 0]], L: 0.2, suave: 20 });
    for (const x of PL) bocal(m, x, D / 2);
    return fechaCom(m, { gesso: { ...MAT.gesso, ...c2 ? { cor: c2 } : {} }, bulbo: { cor: "#f6f4ee", rug: 0.35, emi: "#ffffff", emiI: 7, grupo: 0 } });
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
var capacho = () => {
  const m = new Molde("capa");
  m.em(0, 4e-3, 0, () => m.extrude("b", retangulo(0.7, 0.4, 0.02), 0.012, { b: 3e-3, L: 0.2 }), [-PI2 / 2, 0, 0]);
  return feito(m, { b: { cor: "#1b1c1e", rug: 0.97, det: "laco", pelo: 0.3 } });
};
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
var px2 = S2.furos.find((f) => f.id === "P");
var cx = (px2.a + px2.b) / 2;
var LISTA = [
  ["tom_porta", () => tomada({ mods: ["I"] }), { pos: [px2.b + 0.16, 1.1, 0], rot: 0 }],
  ["tapete", tapeteEntrada, { pos: [cx, 0, 0.3] }],
  ["chinelo", chinelos, { pos: [cx - 0.52, 0, 0.24], rot: 0.25 }]
];
var N = { tapete: { nome: "Tapete da porta", classe: "tapete", apoio: "chao", dim: [0.62, 0.015, 0.42], c0: [0, 0, 0] }, chinelo: { nome: "Chinelos", classe: "decor", apoio: "chao", dim: [0.24, 0.05, 0.3], c0: [0, 0, 0] } };
var { CAT_ATUAL, ITENS, FIXOS } = montaHoje({ LISTA, PRESOS: LISTA.map((l) => l[0]).filter((k) => /^tom_/.test(k)), N, MED: {}, amb: "corredor" });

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
  furos: [v2("P", "porta da sala", { tipo: "porta", entrada: true, passa: 0.7, abre: { para: "fora", lado: "a", raio: 0.75 } }), v2("VA", "abertura para a varanda", { tipo: "vao", entrada: false }), v2("J", "janela da sala"), v2("B1", "basculante da cozinha"), v2("B2", "basculante"), v2("JF", "janelona do fundo"), v2("JV", "janela do vizinho")],
  tomadas: [],
  quadro: null,
  painel: null,
  cortina: null,
  lampada: { x: S2.luz.x, z: S2.luz.z },
  apoios: [],
  vistas: [{ nome: "Da varanda para dentro", p: [0.35, 1.58, 0.92], a: [4.6, 1.12, 0.72] }, { nome: "Da janelona", p: [7.05, 1.58, 0.98], a: [2.4, 1.05, 0.62] }, { nome: "Porta de casa", p: [3.35, 1.55, 1.28], a: [4.95, 1.1, 0.1] }, { nome: "Varanda e praia", p: [-0.55, 1.6, 1.35], a: [-3, 1.42, 3.4] }, { nome: "Portas dos vizinhos", p: [-2.6, 1.58, 3], a: [-0.6, 1.15, 0.9] }, { nome: "Vista de cima", p: [W2 / 2, 8.4, D2 / 2 + 0.02], a: [W2 / 2, 0, D2 / 2] }],
  inicial: i
};

// v2/js/pecas/plantas.js
Object.assign(MEDIA, { pl_dief: [122, 153, 84], pl_croton: [91, 121, 38], pl_longa: [70, 119, 45], pl_espada: [102, 123, 76], pl_leque: [82, 135, 49], pl_lisa: [59, 117, 53] });
var { PI: PI3, sin: sin2, cos: cos2, max: max2, min: min2, abs: abs2 } = Math;
var fo = (t, o = {}) => ({ tex: "pl_" + t, esc: [1, 1], rug: 1, nor: 0.8, f0: 0.045, dupla: 1, ...o });
var FOLHAS = { dief: fo("dief"), croton: fo("croton"), longa: fo("longa"), espada: fo("espada"), leque: fo("leque"), lisa: fo("lisa") };
var BASE = { caule: { cor: "#6f7d4c", rug: 0.6, det: "cimento", detA: 0.4 }, pau: { cor: "#9a8468", rug: 0.85, det: "cimento", detE: 0.05, detA: 1 }, talo: { cor: "#7d9a5c", rug: 0.5 }, terra: { cor: "#2b1d14", rug: 0.98, det: "cimento", detA: 1 }, casca: { cor: "#6b4a33", rug: 0.95, det: "madeira", detA: 1 } };
var vasos = { branco: ["#e4e0d6", 0.45, "plastico"], terracota: ["#b98a6c", 0.9, "cimento"], preto: ["#232323", 0.5, "plastico"], cinza: ["#a8a59d", 0.8, "cimento"], creme: ["#d8ccb4", 0.6, "plastico"] };
function vasoP(m, { tipo = "redondo", r = 0.15, h: h2 = 0.26, prato = true } = {}) {
  if (tipo === "quadrado") {
    const f = (y2, q2) => r * (0.72 + 0.28 * y2 / h2) * q2;
    m.superficie("vaso", (u, v3) => {
      const a = u * 2 * PI3, k = 4.6, c2 = cos2(a), s = sin2(a), q2 = (abs2(c2) ** k + abs2(s) ** k) ** (-1 / k), y2 = v3 * h2, R3 = f(y2, q2);
      return [c2 * R3, y2, -s * R3];
    }, { nu: 72, nv: 10, ciclo: true });
    m.em(0, h2, 0, () => {
      for (const [x, z, w, d2] of [[0, r - 4e-3, 2 * r + 0.012, 0.02], [0, -r + 4e-3, 2 * r + 0.012, 0.02], [r - 4e-3, 0, 0.02, 2 * r - 0.01], [-r + 4e-3, 0, 0.02, 2 * r - 0.01]]) m.caixa("vaso", [w, 0.04, d2], [x, -0.016, z], { r: 5e-3, s: 3 });
    });
    if (prato) m.caixa("prato", [r * 1.9, 0.026, r * 1.9], [0, -1e-3, 0], { r: 0.01, s: 3, base: true });
  } else if (tipo === "esfera") m.revolve("vaso", [[0, 0], [r * 0.55, 0], [r * 0.62, 8e-3], [r * 0.9, h2 * 0.3], [r, h2 * 0.58], [r * 0.94, h2 * 0.86], [r * 0.8, h2], [r * 0.74, h2], [r * 0.72, h2 * 0.94]], { seg: 72, gs: 16 });
  else if (tipo === "bacia") {
    m.revolve("vaso", [[0, 0], [r * 0.7, 0], [r * 0.72, 0.02], [r * 0.7, 0.035], [r * 0.9, h2 * 0.72], [r * 0.97, h2 * 0.76], [r * 0.97, h2 * 0.82], [r * 1.04, h2 * 0.9], [r * 1.04, h2], [r * 0.93, h2], [r * 0.9, h2 * 0.86]], { seg: 72, gs: 16 });
    for (let i2 = 0; i2 < 14; i2++) {
      const a = i2 / 14 * 2 * PI3;
      m.em(cos2(a) * r * 0.81, h2 * 0.42, -sin2(a) * r * 0.81, () => {
        m.superficie("vaso", (u, v3) => {
          const t = u * 2 * PI3, q2 = v3 * (0.03 + 6e-3 * cos2(3 * t));
          return [cos2(t) * q2, sin2(t) * q2 * 1.5, 0.01 * (1 - v3 * v3)];
        }, { nu: 20, nv: 5, ciclo: true, gi: false });
      }, [-0.12, a + PI3 / 2, 0]);
    }
  } else m.revolve("vaso", [[0, 0], [r * 0.7, 0], [r * 0.76, 6e-3], [r * 0.95, h2 * 0.88], [r, h2 * 0.89], [r * 1.03, h2 * 0.99], [r * 0.99, h2], [r * 0.93, h2 * 0.985], [r * 0.9, h2 * 0.86]], { seg: 64, gs: 14 });
  if (prato && tipo !== "quadrado") m.revolve("prato", [[0, 1e-3], [r * 0.84, 1e-3], [r * 0.98, 0.022], [r * 1, 0.024], [r * 0.96, 0.025], [r * 0.8, 0.01]], { seg: 56 });
  const R2 = r * (tipo === "esfera" ? 0.74 : tipo === "quadrado" ? 0.94 : 0.91), y = h2 * (tipo === "esfera" ? 0.94 : 0.88), q = tipo === "quadrado";
  m.superficie("terra", (u, v3) => {
    const a = u * 2 * PI3, k = q ? (abs2(cos2(a)) ** 4.6 + abs2(sin2(a)) ** 4.6) ** (-1 / 4.6) : 1, s = v3 * R2 * k, x = cos2(a) * s, z = -sin2(a) * s;
    return [x, y + 0.01 * ruido(x * 46, z * 46, 2) - 4e-3, z];
  }, { nu: 48, nv: 14, ciclo: true });
  const e2 = alea(9);
  for (let i2 = 0; i2 < 26; i2++) {
    const a = e2() * 6.28, s = R2 * 0.92 * Math.sqrt(e2());
    m.em(cos2(a) * s, y + 6e-3, sin2(a) * s, () => m.caixa("casca", [0.018 + e2() * 0.02, 6e-3, 0.01 + e2() * 0.01], [0, 0, 0], { r: 2e-3, gi: false }), [(e2() - 0.5) * 0.8, e2() * 3, (e2() - 0.5) * 0.8]);
  }
  return y;
}
function lamina(m, mat, { L, W: W3, f = (v3) => sin2(PI3 * min2(1, v3 * 0.97 + 0.03)) ** 0.8, arco = 0.5, concha = 0.25, onda = 0, nu = 10, nv = 20, torce = 0, fase = 0 } = {}) {
  m.superficie(mat, (u, v3) => {
    const t = (u - 0.5) * 2, w = W3 / 2 * max2(2e-3, f(v3)), x = t * w, ang = arco * v3, z = arco > 0.01 ? L * sin2(ang) / arco : L * v3, y = arco > 0.01 ? -L * (1 - cos2(ang)) / arco : 0, g = torce * v3, c2 = concha * abs2(x) * (1 - 0.4 * v3) + onda * w * sin2(v3 * 23 + fase + t * 2) * t * t;
    return [x * cos2(g) - c2 * sin2(g), y + c2 * cos2(g) + x * sin2(g), z];
  }, { nu, nv, gu: 2, gv: 4, dupla: true });
}
var fecha = (m, k, vaso = "branco", o = {}) => {
  const [cor, rug, det] = vasos[vaso] || [vaso, 0.5, "plastico"], p = { cor, rug, det, detA: 0.6 };
  return feito(m, { ...BASE, folha: FOLHAS[k], vaso: p, prato: p, ...o });
};
function dieffenbachia({ alt = 1.35, n = 22, seed = 5, vaso = "branco" } = {}) {
  const m = new Molde("dief" + seed + n), r = alea(seed), y0 = vasoP(m, { r: 0.155, h: 0.25 });
  for (const [dx, dz, h2] of [[-0.03, 0.02, alt - 0.46], [0.045, -0.02, alt - 0.7]]) m.tubo("caule", [[dx, y0 - 0.02, dz], [dx * 1.7, y0 + h2 * 0.5, dz * 1.4], [dx * 2.4, y0 + h2, dz * 1.8]], (t) => 0.016 - 6e-3 * t + 12e-4 * sin2(t * 70), { n: 40, lados: 14 });
  for (let i2 = 0; i2 < n; i2++) {
    const q = i2 / (n - 1), a = i2 * 2.399 + r() * 0.5, L = 0.34 - 0.1 * q * q + r() * 0.06, cima = 0.18 + 1 * q ** 1.5 + r() * 0.18, y = y0 + 0.16 + q * (alt - 0.62), b = 0.13 - 0.04 * q, c2 = cos2(a), s = sin2(a), x = (q > 0.5 ? -0.05 : 0.07) * q, tx = x + c2 * b, tz = s * b, ty = y + 0.1 + 0.05 * q;
    m.tubo("talo", [[x + c2 * 0.01, y, s * 0.01], [x + c2 * b * 0.45, y + 0.08, s * b * 0.45], [tx, ty, tz]], (t) => 66e-4 - 3e-3 * t, { n: 12, lados: 9 });
    m.em(tx, ty, tz, () => lamina(m, "folha", { L, W: L * 0.5, f: (v3) => sin2(PI3 * min2(1, v3 ** 0.86 * 0.985 + 0.015)) ** 0.72, arco: 1.25 - 0.55 * q + r() * 0.25, concha: 0.3, onda: 0.05, fase: i2, nu: 12, nv: 24, torce: (r() - 0.5) * 0.4 }), [-cima + 0.2, PI3 / 2 - a, (r() - 0.5) * 0.4]);
  }
  return fecha(m, "dief", vaso);
}
function dracena({ alt = 1.75, seed = 3, vaso = "creme" } = {}) {
  const m = new Molde("drac" + seed), r = alea(seed), y0 = vasoP(m, { tipo: "quadrado", r: 0.17, h: 0.42 });
  for (const [dx, dz, h2, N2] of [[0.03, 0.02, alt - 0.62, 34], [-0.05, -0.03, alt - 1, 24], [0.05, -0.05, alt - 1.28, 14]]) {
    const x12 = dx * 2.2, z1 = dz * 2, t = y0 + h2;
    m.tubo("pau", [[dx, y0 - 0.03, dz], [dx * 1.4, y0 + h2 * 0.5, dz * 1.3], [x12, t, z1]], (q) => 0.022 - 4e-3 * q + 14e-4 * abs2(sin2(q * 46)), { n: 60, lados: 18 });
    for (let i2 = 0; i2 < N2; i2++) {
      const q = i2 / N2, a = i2 * 2.399 + r() * 0.4, L = (0.46 + 0.1 * r()) * (1 - 0.42 * q ** 2), y = t - 0.1 + q * 0.17;
      m.em(x12 + cos2(a) * 0.012, y, z1 - sin2(a) * 0.012, () => lamina(m, "folha", { L, W: 0.062 + 0.012 * r(), f: (v3) => min2(1, 0.55 + v3 * 2.2) * (1 - max2(0, v3 - 0.45) / 0.55) ** 0.62, arco: 2.15 - 1.55 * q + r() * 0.3, concha: 0.45, onda: 0.06, fase: i2 * 2, nu: 6, nv: 26, torce: (r() - 0.5) * 0.9 }), [-(0.3 + 1.05 * q), PI3 / 2 + a, 0]);
    }
  }
  return fecha(m, "longa", vaso);
}
function croton({ alt = 0.95, seed = 8, vaso = "branco" } = {}) {
  const m = new Molde("crot" + seed), r = alea(seed), y0 = vasoP(m, { tipo: "esfera", r: 0.17, h: 0.26, prato: false });
  for (let g = 0; g < 7; g++) {
    const a0 = g * 0.9 + r() * 0.4, ab = g ? 0.1 + 0.1 * r() : 0, h2 = (alt - 0.36) * (g ? 0.62 + 0.34 * r() : 1), px3 = cos2(a0) * ab * 1.6, pz = sin2(a0) * ab * 1.6;
    m.tubo("casca", [[cos2(a0) * 0.015, y0 - 0.02, sin2(a0) * 0.015], [px3 * 0.7, y0 + h2 * 0.55, pz * 0.7], [px3, y0 + h2, pz]], (t) => 75e-4 - 4e-3 * t, { n: 22, lados: 9 });
    for (let i2 = 0; i2 < 20; i2++) {
      const q = i2 / 19, a = i2 * 2.399 + r() * 0.5, L = 0.15 + 0.05 * r() - 0.03 * q;
      m.em(px3 * (0.72 + 0.28 * q), y0 + h2 * (0.46 + 0.56 * q), pz * (0.72 + 0.28 * q), () => lamina(m, "folha", { L, W: L * 0.36, f: (v3) => sin2(PI3 * min2(1, v3 ** 0.9 * 0.97 + 0.03)) ** 0.7, arco: 0.95 - 0.6 * q + r() * 0.3, concha: 0.35, onda: 0.12, fase: i2, nu: 6, nv: 14, torce: (r() - 0.5) * 0.6 }), [-(0.15 + 1.1 * q), a, (r() - 0.5) * 0.4]);
    }
  }
  return fecha(m, "croton", vaso);
}
function leque({ alt = 1.05, n = 11, seed = 4, vaso = "terracota" } = {}) {
  const m = new Molde("lequ" + seed), r = alea(seed), y0 = vasoP(m, { tipo: "bacia", r: 0.24, h: 0.34, prato: false });
  for (let i2 = 0; i2 < n; i2++) {
    const q = i2 / (n - 1), a = i2 * 2.399 + r() * 0.4, h2 = (alt - 0.42) * (0.45 + 0.55 * q), b = 0.34 * (1 - 0.62 * q), c2 = cos2(a), s = sin2(a), R2 = 0.21 + 0.05 * r(), X = c2 * b, Z = s * b, Y = y0 + h2;
    m.tubo("talo", [[c2 * 0.02, y0 - 0.02, s * 0.02], [X * 0.45, y0 + h2 * 0.62, Z * 0.45], [X, Y, Z]], (t) => 6e-3 - 22e-4 * t, { n: 22, lados: 9 });
    m.em(X, Y, Z, () => m.superficie("folha", (u, v3) => {
      const g = (u - 0.5) * 5.5, k = 1 - 0.07 * abs2(sin2(u * 22 * PI3)), e2 = v3 * R2 * k * (1 - 0.1 * abs2(u - 0.5)), z = cos2(g) * e2, x = sin2(g) * e2;
      return [x, 0.01 * v3 * (abs2(u * 22 % 1 - 0.5) * 4 - 1) - 1.1 * e2 * e2 + 0.02 * v3, z + R2 * 0.18];
    }, { nu: 132, nv: 9, gu: 6, gv: 2, dupla: true }), [-0.35 - 0.45 * q, PI3 / 2 - a, 0]);
  }
  return fecha(m, "leque", vaso);
}
function espada({ alt = 0.85, n = 15, seed = 6, vaso = "creme", r0 = 0.15, h0 = 0.26 } = {}) {
  const m = new Molde("espa" + seed + n), r = alea(seed), y0 = vasoP(m, { r: r0, h: h0 });
  for (let i2 = 0; i2 < n; i2++) {
    const q = i2 / n, a = i2 * 2.399, b = r0 * 0.62 * Math.sqrt(q + 0.05), L = (alt - h0) * (1 - 0.38 * q) * (0.86 + 0.2 * r());
    m.em(cos2(a) * b, y0 - 0.01, sin2(a) * b, () => m.superficie("folha", (u, v3) => {
      const t = (u - 0.5) * 2, w = 0.03 * min2(1, 0.62 + v3 * 1.5) * (1 - max2(0, v3 - 0.55) / 0.45) ** 0.75 + 6e-4, g = (0.25 + 1.5 * q) * v3 * (i2 % 2 ? 1 : -1), x = t * w, z = 0.55 * abs2(x) * (1 - 0.5 * v3), y = v3 * L, d2 = (0.05 + 0.34 * q) * y * y / L;
      return [x * cos2(g) - z * sin2(g), y, x * sin2(g) + z * cos2(g) + d2];
    }, { nu: 8, nv: 26, gu: 2, gv: 4, dupla: true }), [0.05 + 0.1 * q, PI3 / 2 - a, 0]);
  }
  return fecha(m, "espada", vaso);
}
function floreira({ w = 0.8, seed = 2 } = {}) {
  const m = new Molde("flor" + seed), r = alea(seed), h2 = 0.17, d2 = 0.22;
  for (const s of [-1, 1]) {
    m.caixa("vaso", [w, h2, 0.026], [0, h2 / 2, s * (d2 / 2 - 0.013)], { r: 6e-3, s: 3 });
    m.caixa("vaso", [0.026, h2, d2 - 0.04], [s * (w / 2 - 0.013), h2 / 2, 0], { r: 6e-3, s: 3 });
    m.caixa("vaso", [w + 0.02, 0.022, 0.036], [0, h2 - 4e-3, s * (d2 / 2 - 0.012)], { r: 7e-3, s: 3 });
    for (let i2 = 0; i2 < 9; i2++) m.em(-w / 2 + 0.06 + i2 * (w - 0.12) / 8, h2 * 0.45, s * (d2 / 2 + 1e-3), () => m.esfera("vaso", 0.014, { seg: 16, gi: false }));
  }
  m.superficie("terra", (u, v3) => {
    const x = (u - 0.5) * (w - 0.05), z = (0.5 - v3) * (d2 - 0.05);
    return [x, h2 * 0.8 + 0.01 * ruido(x * 30, z * 30, 1), z];
  }, { nu: 60, nv: 16 });
  for (let k = 0; k < 13; k++) {
    const x = -w / 2 + 0.07 + k * (w - 0.14) / 12, z = (r() - 0.5) * 0.09, R2 = 0.045 + 0.03 * r(), mt = k % 3 === 1 ? "folha2" : "folha";
    m.em(x, h2 * 0.82, z, () => {
      for (let i2 = 0; i2 < 20; i2++) {
        const q = i2 / 20, a = i2 * 2.399;
        m.em(0, 4e-3 + 0.03 * q, 0, () => lamina(m, mt, { L: R2 * (1 - 0.6 * q), W: R2 * 0.55 * (1 - 0.4 * q), f: (v3) => min2(1, 0.6 + v3) * (1 - max2(0, v3 - 0.6) / 0.4) ** 0.5, arco: -0.5, concha: 0.7, nu: 5, nv: 7 }), [-(0.12 + 1.25 * q), a, 0]);
      }
    });
  }
  return fecha(m, "lisa", "cinza", { folha2: { ...FOLHAS.lisa, cor: "#c9a3a0" } });
}
var VASOS = Object.keys(vasos);

// v2/js/pecas/varanda.js
var { PI: PI4, sin: sin3, cos: cos3, min: min3, max: max3, abs: abs3, hypot: hypot2 } = Math;
var M0 = { alu: { cor: "#26282a", rug: 0.5, met: 0, f0: 0.05, det: "pintura", detE: 0.05, detA: 0.5 }, corda: { cor: "#8d8577", rug: 0.92, det: "laco", detE: 0.02, detA: 1 }, teca: { tex: "carvalho", esc: [1.2, 1.2], cor: "#b98a5c", rug: 1.1 }, tec: { cor: "#d9d2c4", rug: 0.95, det: "linho", detA: 1, pelo: 0.35 } };
var fecha2 = (m, o = {}) => feito(m, { ...M0, ...o });
var alm = (m, T, d2, c2, rot, s = 2) => m.em(...c2, () => m.caixa(T, d2, [0, 0, 0], { r: min3(0.05, d2[1] * 0.42, d2[2] * 0.42), s: 5, L: 0.13, Ld: 0.03, disp: fofo(d2, { b: 0.016, ruga: 35e-4, esc: 6, s }) }), rot);
var cordas = (m, A, B, n, r = 55e-4, b = 0) => {
  for (let i2 = 0; i2 <= n; i2++) {
    const t = i2 / n, a = A(t), c2 = B(t), k = [(a[0] + c2[0]) / 2, (a[1] + c2[1]) / 2, (a[2] + c2[2]) / 2 - b];
    m.tubo("corda", [a, k, c2], r, { n: 10, lados: 7 });
  }
};
function sofaCorda({ w = 1.8, cor = null, corda = null } = {}) {
  const m = new Molde("scorda" + w), d2 = 0.8, ha = 0.62, he = 0.74, X = w / 2 - 0.02, Z = d2 / 2 - 0.03, r = 0.016;
  m.L = 0.12;
  for (const s of [-1, 1]) {
    m.tubo("alu", [[s * X, 4e-3, Z], [s * X, ha - 0.03, Z], [s * X, ha, Z - 0.04], [s * X, ha + 0.01, 0], [s * X, he - 0.03, -Z + 0.02], [s * X, 4e-3, -Z - 0.02]], r, { n: 60, lados: 14, tensao: 0.12 });
    m.tubo("alu", [[s * X, 0.24, Z], [s * X, 0.24, -Z]], r * 0.9, { n: 2, lados: 12, reto: true });
    cordas(m, (t) => [s * X, 0.24, Z - 0.03 - t * (2 * Z - 0.08)], (t) => [s * X, ha - 5e-3 + (t > 0.5 ? (t - 0.5) * 2 * (he - ha - 0.03) : 0), Z - 0.03 - t * (2 * Z - 0.08)], 26);
    for (const z of [Z, -Z - 0.02]) m.em(s * X, 0, z, () => m.cilindro("pe", 0.018, 0.012, { gi: false }));
  }
  m.tubo("alu", [[-X, he - 0.03, -Z + 0.02], [0, he - 0.01, -Z - 0.01], [X, he - 0.03, -Z + 0.02]], r, { n: 20, lados: 14 });
  for (const z of [Z, -Z]) m.tubo("alu", [[-X, 0.24, z], [X, 0.24, z]], r * 0.9, { n: 2, lados: 12, reto: true });
  const n = Math.round(w / 0.034);
  cordas(m, (t) => [-X + 0.03 + t * (2 * X - 0.06), 0.24, -Z + 4e-3], (t) => [-X + 0.03 + t * (2 * X - 0.06), he - 0.02, -Z + 0.012], n, 55e-4, 0.02);
  for (let i2 = 0; i2 < 7; i2++) m.caixa("alu", [w - 0.06, 0.012, 0.05], [0, 0.252, -Z + 0.06 + i2 * (2 * Z - 0.12) / 6], { r: 3e-3 });
  const lug = w > 1.3 ? 2 : 1, L = (w - 0.1) / lug;
  for (let i2 = 0; i2 < lug; i2++) {
    const x = -w / 2 + 0.05 + L * (i2 + 0.5);
    alm(m, "tec", [L - 8e-3, 0.15, d2 - 0.14], [x, 0.335, 0.03], void 0, i2 + 2);
    alm(m, "tec", [L - 0.02, 0.42, 0.15], [x, 0.6, -Z + 0.13], [-0.2, 0, 0], i2 + 5);
  }
  if (w > 1.3) alm(m, "tec2", [0.45, 0.45, 0.13], [w / 2 - 0.32, 0.6, 0.04], [-0.35, -0.5, 0], 9);
  return fecha2(m, { pe: { cor: "#111", rug: 0.9 }, ...cor ? { tec: { ...M0.tec, cor } } : {}, ...corda ? { corda: { ...M0.corda, cor: corda } } : {}, tec2: { cor: "#7f8f7a", rug: 0.95, det: "linho", detA: 1, pelo: 0.35 } });
}
function mesaFogo({ d: d2 = 0.8, fogo = 1 } = {}) {
  const m = new Molde("mfogo"), H3 = 0.36, R2 = d2 / 2;
  m.revolve("cim", [[0, 0], [R2 * 0.72, 0], [R2 * 0.74, 0.01], [R2 * 0.92, H3 - 0.07], [R2, H3 - 0.06], [R2, H3 - 4e-3], [R2 - 4e-3, H3], [R2 * 0.4, H3], [R2 * 0.395, H3 - 4e-3], [R2 * 0.395, H3 - 0.06], [0, H3 - 0.06]], { seg: 96, gs: 22 });
  m.revolve("ino", [[R2 * 0.3, H3 - 0.058], [R2 * 0.36, H3 - 0.058], [R2 * 0.37, H3 - 0.054], [R2 * 0.37, H3 - 0.012], [R2 * 0.385, H3 - 8e-3], [R2 * 0.385, H3 - 1e-3], [R2 * 0.4, H3 + 1e-3]], { seg: 72 });
  const e2 = alea(4);
  for (let i2 = 0; i2 < 70; i2++) {
    const a = e2() * 6.28, q = R2 * 0.35 * Math.sqrt(e2()), r = 0.012 + 0.012 * e2();
    if (q < R2 * 0.1) continue;
    m.em(cos3(a) * q, H3 - 0.056 + r * 0.6, sin3(a) * q, () => m.esfera("pedra", r, { seg: 12, gi: false }), [e2() * 3, e2() * 3, 0], [1, 0.6 + 0.3 * e2(), 0.8]);
  }
  if (fogo) {
    chamas(m, "fogo", 0, H3 - 0.055, 0, R2 * 0.09, { n: 22, alt: 4.6 });
    m.luz({ tipo: 1, g: 5, p: [0, H3 + 0.12, 0], n: [0, 1, 0], c: [7, 3, 0.8], r: 0.05 });
  }
  const p = fecha2(m, { cim: { cor: "#8f8c86", rug: 0.8, det: "cimento", detA: 1 }, ino: { cor: "#b9bbbd", rug: 0.28, met: 1, det: "escovado" }, pedra: { cor: "#d8d4ca", rug: 0.75, det: "cimento" }, ...M_ETANOL });
  return fogo ? comFogo(p, 1, true) : p;
}
function mesaTeca({ d: d2 = 0.55, h: h2 = 0.42 } = {}) {
  const m = new Molde("mteca"), R2 = d2 / 2, n = 9;
  for (let i2 = 0; i2 < n; i2++) {
    const a = -R2 + i2 * d2 / n + 3e-3, b = -R2 + (i2 + 1) * d2 / n - 3e-3, f = new Shape(), N2 = 12, Z = (x) => Math.sqrt(max3(0, R2 * R2 - x * x));
    for (let k = 0; k <= N2; k++) {
      const x = a + (b - a) * k / N2;
      k ? f.lineTo(x, Z(x)) : f.moveTo(x, Z(x));
    }
    for (let k = N2; k >= 0; k--) {
      const x = a + (b - a) * k / N2;
      f.lineTo(x, -Z(x));
    }
    m.em(0, h2 - 0.022, 0, () => m.extrude("teca", f, 0.022, { b: 25e-4, s: 3, L: 0.1 }), [-PI4 / 2, 0, 0]);
  }
  m.em(0, h2 - 0.03, 0, () => m.tubo("alu", Array.from({ length: 40 }, (_, i2) => [cos3(i2 / 40 * 2 * PI4) * (R2 - 0.05), 0, sin3(i2 / 40 * 2 * PI4) * (R2 - 0.05)]), 9e-3, { fechado: true, n: 80, lados: 10 }));
  for (let i2 = 0; i2 < 4; i2++) {
    const a = i2 * PI4 / 2 + PI4 / 4;
    m.tubo("alu", [[cos3(a) * (R2 - 0.05), h2 - 0.03, sin3(a) * (R2 - 0.05)], [cos3(a) * (R2 - 0.01), 4e-3, sin3(a) * (R2 - 0.01)]], 0.01, { n: 2, lados: 12, reto: true });
  }
  return fecha2(m);
}
function balanco({ cai = 2.72 - 0.42 } = {}) {
  const m = new Molde("balan"), topo = -0.62, base = -cai, cy = (topo + base) / 2, B = (topo - base) / 2, A = 0.5, Cc = 0.46;
  m.cilindro("alu", 0.06, 0.012, { y: -0.012 });
  m.tubo("alu", [[0, -0.012, 0], [0, -0.05, 0]], 0.012, { n: 2, lados: 12, reto: true });
  for (let i2 = 0; i2 < 14; i2++) m.em(0, -0.06 - i2 * 0.036, 0, () => m.tubo("ino", Array.from({ length: 14 }, (_, k) => [cos3(k / 14 * 2 * PI4) * 0.011, sin3(k / 14 * 2 * PI4) * 0.024, 0]), 32e-4, { fechado: true, n: 24, lados: 7 }), [0, i2 % 2 * PI4 / 2, 0]);
  const P = (a, b) => [A * sin3(a) * cos3(b), cy + B * sin3(b) * (sin3(b) > 0 ? 1.06 : 0.98), -Cc * cos3(a) * cos3(b)];
  const ab = 1.92;
  m.tubo("alu", [...Array.from({ length: 25 }, (_, i2) => P(-ab, -PI4 / 2 + 0.12 + (PI4 - 0.24) * i2 / 24)), ...Array.from({ length: 25 }, (_, i2) => P(ab, PI4 / 2 - 0.12 - (PI4 - 0.24) * i2 / 24))], 0.013, { fechado: true, n: 180, lados: 12 });
  for (const b of [-0.95, -0.35, 0.35, 0.95]) m.tubo("alu", Array.from({ length: 26 }, (_, i2) => P(-ab + 2 * ab * i2 / 25, b)), 85e-4, { n: 60, lados: 9 });
  for (let k = 0; k < 44; k++) {
    const a = -ab + 2 * ab * (k + 0.5) / 44;
    m.tubo("corda", Array.from({ length: 20 }, (_, i2) => P(a + 0.05 * sin3(i2 * 1.4 + k * PI4), -PI4 / 2 + 0.1 + (PI4 - 0.2) * i2 / 19)), 5e-3, { n: 56, lados: 6 });
  }
  alm(m, "tec", [0.7, 0.13, 0.5], [0, base + 0.36, -0.05], void 0, 3);
  alm(m, "tec", [0.62, 0.5, 0.14], [0, base + 0.67, -0.27], [-0.22, 0, 0], 6);
  alm(m, "tec2", [0.4, 0.4, 0.12], [0.13, base + 0.6, -0.06], [-0.4, -0.3, 0.1], 8);
  const p = fecha2(m, { ino: { cor: "#9fa2a4", rug: 0.3, met: 1 }, tec2: { cor: "#a9694b", rug: 0.95, det: "linho", pelo: 0.35 } });
  return p;
}
function rede({ w = 2.7, h: h2 = 1.75, cai = 0.98, cor = null } = {}) {
  const m = new Molde("rede"), X = w / 2, L = 0.92;
  for (const s of [-1, 1]) {
    m.em(s * X, h2, 0, () => {
      m.caixa("ino", [0.012, 0.11, 0.05], [0, 0, 0], { r: 3e-3, s: 3 });
      m.tubo("ino", Array.from({ length: 14 }, (_, k) => [-s * (0.028 + 0.02 * cos3(k / 14 * 2 * PI4)), 0.02 * sin3(k / 14 * 2 * PI4) - 0.01, 0]), 5e-3, { fechado: true, n: 24, lados: 8 });
    });
    for (let i2 = 0; i2 < 22; i2++) {
      const t = (i2 / 21 - 0.5) * 2;
      m.tubo("punho", [[s * (X - 0.045), h2 - 0.02, 0], [s * (X - 0.24), h2 - 0.17 - 0.02 * abs3(t), t * 0.1], [s * L, h2 - cai * 0.62, t * 0.42]], 28e-4, { n: 14, lados: 5 });
    }
  }
  const f = (u, v3) => {
    const x = (u - 0.5) * 2 * L, t = (v3 - 0.5) * 2, q = x / L, y = h2 - cai * 0.62 - cai * 0.38 * (1 - q * q) * (1 - 0.42 * t * t) + 0.05 * t * t, z = t * (0.42 + 0.1 * (1 - q * q)) + 0.01 * sin3(q * 26) * (1 - t * t);
    return [x, y + 6e-3 * ruido(x * 9, t * 5, 2), z];
  };
  m.superficie("pano", f, { nu: 90, nv: 44, gu: 14, gv: 8, dupla: true, esc: [1.84, 1.1] });
  for (const s of [0, 1]) {
    m.superficie("franja", (u, v3) => {
      const p = f(u, s);
      return [p[0], p[1] - 0.2 * v3 + 0.012 * sin3(u * 60) * v3, p[2] + (s ? 1 : -1) * (0.012 + 0.02 * v3)];
    }, { nu: 110, nv: 8, gu: 12, gv: 2, dupla: true, esc: [1.84, 0.2] });
    for (let i2 = 0; i2 < 60; i2++) {
      const p = f((i2 + 0.5) / 60, s);
      m.tubo("punho", [[p[0], p[1] - 0.19, p[2] + (s ? 1 : -1) * 0.03], [p[0] + 4e-3 * sin3(i2), p[1] - 0.25, p[2] + (s ? 1 : -1) * 0.032]], 34e-4, { n: 4, lados: 5 });
    }
  }
  alm(m, "tec", [0.46, 0.3, 0.12], [-0.62, h2 - cai * 0.8, 0], [0, 0, -0.55], 3);
  return fecha2(m, { pano: { cor: cor || "#e7dfcd", rug: 0.96, det: "tela", detE: 0.05, detA: 1, pelo: 0.3, dupla: 1 }, franja: { cor: cor || "#efe8d8", rug: 0.96, det: "laco", detE: 0.05, detA: 1, dupla: 1 }, punho: { cor: "#e9e1cf", rug: 0.95 }, ino: { cor: "#a9acae", rug: 0.3, met: 1 }, tec: { ...M0.tec, cor: "#3f5f6b" } });
}
function jardimVertical({ w = 1.3, h: h2 = 1.7, seed = 3 } = {}) {
  const m = new Molde("jverd" + w), r = alea(seed), n = Math.round(w / 0.045);
  for (let i2 = 0; i2 < n; i2++) m.caixa("teca", [0.026, h2, 0.022], [-w / 2 + (i2 + 0.5) * w / n, 0, 0.02], { r: 2e-3, veio: "y", s: 2, gi: i2 % 3 === 0 });
  for (const y of [-h2 / 2 + 0.05, 0, h2 / 2 - 0.05]) m.caixa("alu", [w, 0.03, 0.01], [0, y, 5e-3], { r: 2e-3 });
  m.face("fdo", [-w / 2 + 0.02, -h2 / 2 + 0.02, 2e-3], [w - 0.04, 0, 0], [0, h2 - 0.04, 0], { L: 0.2 });
  const nx = Math.round(w / 0.155), ny = Math.round(h2 / 0.185), T = ["lisa", "dief", "longa", "leque", "croton", "lisa"];
  for (let j = 0; j < ny; j++) for (let i2 = 0; i2 < nx; i2++) {
    const x = -w / 2 + (i2 + 0.5 + (j % 2 ? 0.22 : -0.22) * 0.6) * w / nx, y = -h2 / 2 + (j + 0.35) * h2 / ny, k = T[r() * 6 | 0], q = k === "longa" ? 18 : 12;
    m.caixa("bolso", [0.13, 0.085, 0.075], [x, y, 0.07], { r: 0.012, s: 3 });
    for (let c2 = 0; c2 < q; c2++) {
      const a = c2 / q * 2 * PI4 + r(), cima = 0.2 + 1 * r(), L = (k === "longa" ? 0.27 : 0.175) * (0.75 + 0.5 * r());
      m.em(x + 0.02 * cos3(a), y + 0.04, 0.075, () => lamina(m, "f_" + k, { L, W: k === "longa" ? L * 0.13 : k === "leque" ? L * 0.75 : L * 0.52, arco: 0.6 + 1.1 * r(), concha: 0.3, onda: 0.04, fase: c2, nu: 6, nv: 11 }), [-cima, sin3(a) * 1.35, 0]);
    }
  }
  return fecha2(m, { fdo: { cor: "#1c1a17", rug: 0.95 }, bolso: { cor: "#2c2d2f", rug: 0.95, det: "laco", detE: 0.03 }, ...Object.fromEntries(Object.entries(FOLHAS).map(([k, v3]) => ["f_" + k, v3])) });
}
function espreguicadeira({ cor = null } = {}) {
  const m = new Molde("espre"), W3 = 0.66, L = 1.92, h2 = 0.32;
  for (const s of [-1, 1]) {
    m.caixa("alu", [0.035, 0.045, L], [s * W3 / 2, h2, 0], { r: 6e-3, s: 3, veio: "z" });
    for (const z of [-0.62, 0.7]) {
      m.caixa("alu", [0.035, h2 - 0.02, 0.045], [s * W3 / 2, (h2 - 0.02) / 2, z], { r: 6e-3, s: 3 });
    }
  }
  for (const z of [-0.94, 0.94]) m.caixa("alu", [W3, 0.035, 0.035], [0, h2, z], { r: 6e-3, s: 3 });
  const an = 0.62;
  m.superficie("tela", (u, v3) => [(u - 0.5) * (W3 - 0.03), h2 + 0.012 - 0.018 * sin3(PI4 * u) * sin3(PI4 * v3), 0.93 - 1.18 * v3], { nu: 16, nv: 40, gu: 4, gv: 8, dupla: true, esc: [W3, 1.18] });
  m.em(0, h2 + 0.012, -0.25, () => {
    m.superficie("tela", (u, v3) => [(u - 0.5) * (W3 - 0.03), -0.018 * sin3(PI4 * u) * sin3(PI4 * v3), -0.72 * v3], { nu: 16, nv: 26, gu: 4, gv: 5, dupla: true, esc: [W3, 0.72] });
    for (const s of [-1, 1]) m.caixa("alu", [0.028, 0.028, 0.74], [s * (W3 / 2 - 0.016), -4e-3, -0.37], { r: 5e-3 });
    m.caixa("alu", [W3 - 0.03, 0.028, 0.028], [0, -4e-3, -0.73], { r: 5e-3 });
    alm(m, "tec", [0.46, 0.11, 0.26], [0, 0.07, -0.6], void 0, 4);
  }, [an, 0, 0]);
  m.tubo("alu", [[-W3 / 2 + 0.05, h2 - 0.01, -0.7], [-W3 / 2 + 0.05, h2 + 0.36, -0.78]], 8e-3, { n: 2, lados: 9, reto: true });
  return fecha2(m, { tela: { cor: cor || "#5f6467", rug: 0.8, det: "tela", detE: 0.03, detA: 1, dupla: 1 } });
}
function cercaVerde({ w = 1.1, alt = 1.9, seed = 2 } = {}) {
  const m = new Molde("cerca" + w), r = alea(seed), h2 = 0.42, d2 = 0.3;
  for (const s of [-1, 1]) {
    m.caixa("cim", [w, h2, 0.028], [0, h2 / 2, s * (d2 / 2 - 0.014)], { r: 6e-3, s: 3, L: 0.15 });
    m.caixa("cim", [0.028, h2, d2 - 0.05], [s * (w / 2 - 0.014), h2 / 2, 0], { r: 6e-3, s: 3, L: 0.15 });
  }
  m.superficie("terra", (u, v3) => {
    const x = (u - 0.5) * (w - 0.05), z = (0.5 - v3) * (d2 - 0.05);
    return [x, h2 - 0.05 + 0.012 * ruido(x * 28, z * 28, 1), z];
  }, { nu: 60, nv: 18 });
  const N2 = Math.round(w * 11);
  for (let i2 = 0; i2 < N2; i2++) {
    const x = -w / 2 + 0.08 + (i2 + r() * 0.6) * (w - 0.16) / N2, z = (r() - 0.5) * 0.13, H3 = (alt - h2) * (0.72 + 0.3 * r()), dx = (r() - 0.5) * 0.1, dz = (r() - 0.5) * 0.1, P = (t) => [x + dx * t * t, h2 - 0.06 + H3 * t, z + dz * t * t];
    m.tubo("cana", Array.from({ length: 9 }, (_, k) => P(k / 8)), (t) => 75e-4 - 35e-4 * t + 1e-3 * (abs3(t * H3 * 8 % 1 - 0.5) < 0.05 ? 1 : 0), { n: 90, lados: 9 });
    for (let k = 0; k < 9; k++) {
      const t = 0.3 + 0.7 * k / 8, p = P(min3(1, t));
      for (let q = 0; q < 4; q++) {
        const a = k * 2.4 + q * 1.6 + r();
        m.em(p[0], p[1], p[2], () => lamina(m, "folha", { L: 0.13 + 0.05 * r(), W: 0.018 + 6e-3 * r(), f: (v3) => min3(1, v3 * 7) * (1 - max3(0, v3 - 0.3) / 0.7) ** 0.8, arco: 0.8 + 0.7 * r(), concha: 0.2, nu: 4, nv: 9 }), [-0.35 * r() - 0.05, a, 0]);
      }
    }
  }
  return fecha2(m, { cim: { cor: "#8b8984", rug: 0.82, det: "cimento", detA: 1 }, terra: { cor: "#2b1d14", rug: 0.98, det: "cimento", detA: 1 }, cana: { cor: "#7f8f45", rug: 0.45 }, folha: FOLHAS.longa });
}
function tapeteFora({ w = 2, h: h2 = 1.4, cor = "#b9ab90", borda = "#3b3c3c", redondo = false } = {}) {
  const m = new Molde("tfora" + w);
  if (redondo) {
    m.revolve("t", [[0, 0], [w / 2 - 0.01, 0], [w / 2, 5e-3], [w / 2 - 0.01, 0.01], [0, 0.01]], { seg: 96, gs: 20 });
  } else {
    m.caixa("t", [w - 0.05, 0.01, h2 - 0.05], [0, 5e-3, 0], { r: 3e-3, s: 2, L: 0.25 });
    for (const s of [-1, 1]) {
      m.caixa("b", [0.028, 0.012, h2], [s * (w / 2 - 0.014), 6e-3, 0], { r: 4e-3, s: 3 });
      m.caixa("b", [w, 0.012, 0.028], [0, 6e-3, s * (h2 / 2 - 0.014)], { r: 4e-3, s: 3 });
    }
  }
  return feito(m, { t: { cor, rug: 0.95, det: "laco", detE: 0.05, detA: 1 }, b: { cor: borda, rug: 0.95, det: "linho" } });
}
function varalLuz({ w = 4, n = 9, cai = 0.32 } = {}) {
  const m = new Molde("vluz" + w), P = (t) => [-w / 2 + w * t, -0.02 - cai * 4 * t * (1 - t), 0];
  m.tubo("fio", Array.from({ length: 20 }, (_, i2) => P(i2 / 19)), 35e-4, { n: 90, lados: 7 });
  for (let i2 = 0; i2 < n; i2++) {
    const p = P((i2 + 0.5) / n);
    m.em(...p, () => {
      m.revolve("fio", [[0, -0.052], [0.013, -0.05], [0.014, -0.012], [6e-3, 0]], { seg: 20, gi: false });
      m.revolve("bulbo", [[0, -0.128], [0.016, -0.124], [0.027, -0.108], [0.029, -0.092], [0.022, -0.07], [0.012, -0.052]], { seg: 28, gi: false });
    });
    m.luz({ tipo: 1, g: 1, p: [p[0], p[1] - 0.1, p[2]], n: [0, -1, 0], c: [1.5, 1.15, 0.72], r: 0.03 });
  }
  return feito(m, { fio: { cor: "#151515", rug: 0.7 }, bulbo: { cor: "#000", emi: "#ffcf8f", emiI: 3.2, grupo: 1 } });
}

// v2/js/corredor/kits.js
var PI5 = Math.PI;
var O = -PI5 / 2;
var gc = (t, i2 = 0.36, y = 0) => [V.xb * (1 - t) + 0.773 * i2, y, V.zb + (V.zv - V.zb) * t - 0.634 * i2];
var DG = PI5 - Math.atan2(-0.773, 0.634) - PI5;
var cond = ["v_cond", condensadora, { pos: [-0.19, 1.93, 5.62], rot: O }];
var cap = ["v_cap", () => capacho(), { pos: [-1.55, 0, 0.34] }];
var teto = (x, z) => [x, V.h, z];
var vasos2 = (...L) => L.map(([k, f, p, rot = 0], i2) => ["v_p" + i2, f, { pos: p, rot }]);
var KITS = {
  atual: { nome: "Como é hoje", txt: "As suas plantas, a sapateira, a guirlanda e a cadeira das fotos.", itens: [
    ["v_die1", () => dieffenbachia({ alt: 1.62, n: 24 }), { pos: [-0.76, 0, 0.4], rot: 0.4 }],
    ["v_esp1", () => espada({ alt: 0.95 }), { pos: [-0.12, 0, 0.27] }],
    ["v_die2", () => dieffenbachia({ alt: 1.42, n: 20, seed: 12 }), { pos: [1.02, 0, 0.3], rot: 2.2 }],
    ["v_sap", () => sapateira(tenisEm), { pos: [-0.16, 0, 1.98], rot: O }],
    ["v_guir", guirlanda, { pos: [0.03, 1.52, V.d + 1.28], rot: O }],
    ["v_drac", () => dracena({ alt: 1.82 }), { pos: [-0.27, 0, 3.62], rot: 1 }],
    ["v_cad", () => cadeiraPlastica({}), { pos: [-0.38, 0, 4.36], rot: O }],
    ["v_var", varalChao, { pos: [-0.36, 0, 5.22], rot: O }],
    cond,
    cap,
    ["v_flo", () => floreira({}), { pos: [V.x1 + 0.14, 0, 0.52], rot: PI5 / 2 }],
    ["v_esp2", () => espada({ alt: 1.18, n: 18, seed: 15, vaso: "terracota", r0: 0.17, h0: 0.4 }), { pos: [-3.72, 0, 1.3] }],
    ["v_cro1", () => croton({}), { pos: gc(0.2) }],
    ["v_cro2", () => croton({ alt: 0.8, seed: 21, vaso: "preto" }), { pos: gc(0.37, 0.32) }],
    ["v_leq", () => leque({}), { pos: gc(0.56, 0.42), rot: 0.5 }],
    ["v_esp3", () => espada({ alt: 0.92, seed: 31 }), { pos: gc(0.7, 0.3) }],
    ["v_cro3", () => croton({ alt: 1.05, seed: 33, vaso: "terracota" }), { pos: gc(0.82, 0.34) }]
  ] },
  lounge: { nome: "Lounge de frente para o mar", txt: "Sofá e poltrona de corda, mesa de teca e luz de varal.", itens: [
    cond,
    cap,
    ["v_sofa", () => sofaCorda({}), { pos: [-0.46, 0, 4.35], rot: O }],
    ["v_polt", () => sofaCorda({ w: 0.78 }), { pos: [-1.4, 0, 2.55], rot: 0 }],
    ["v_mesa", () => mesaTeca({ d: 0.62 }), { pos: [-1.36, 0, 3.62] }],
    ["v_tap", () => tapeteFora({ w: 1.7, h: 1.9 }), { pos: [-1.15, 0, 3.75] }],
    ["v_luz", () => varalLuz({ w: 4.4 }), { pos: teto(-1.35, 3.3), rot: -0.88 }],
    ...vasos2([0, () => dracena({ alt: 1.85, vaso: "cinza" }), [-0.28, 0, 5.42]], [0, () => dieffenbachia({ alt: 1.5, vaso: "preto" }), [-0.55, 0, 0.36]], [0, () => leque({ vaso: "cinza" }), gc(0.3, 0.4)], [0, () => croton({ alt: 0.9, vaso: "preto" }), gc(0.14, 0.34)])
  ] },
  balanco: { nome: "Balanço de corda", txt: "O balanço em ovo de frente para a praia e verde em volta.", itens: [
    cond,
    cap,
    ["v_bal", () => balanco({}), { pos: teto(-1.15, 4.15), rot: -1.15 }],
    ["v_mesa", () => mesaTeca({ d: 0.45, h: 0.45 }), { pos: [-0.42, 0, 4.62] }],
    ["v_tap", () => tapeteFora({ w: 1.5, redondo: true }), { pos: [-1.15, 0, 4.15] }],
    ["v_jar", () => jardimVertical({ w: 1.25 }), { pos: [-8e-3, 1.28, 4.45], rot: O }],
    ...vasos2([0, () => leque({}), [-0.5, 0, 3.55]], [0, () => espada({ alt: 1.05, vaso: "terracota" }), [-0.3, 0, 5.45]], [0, () => costelaAdao({}), gc(0.24, 0.5)], [0, () => dieffenbachia({ alt: 1.55 }), [-0.55, 0, 0.36]], [0, () => croton({}), gc(0.1, 0.34)])
  ] },
  rede: { nome: "Rede e sombra", txt: "Rede de algodão entre a parede e a coluna, chão de sisal e mato.", itens: [
    cond,
    cap,
    ["v_rede", () => rede({ w: 2.62 }), { pos: [-1.06, 0, 3.94], rot: 0.105 }],
    ["v_mesa", () => mesaTeca({ d: 0.42, h: 0.42 }), { pos: [-0.42, 0, 4.62] }],
    ["v_tap", () => tapeteFora({ w: 1.9, h: 1.1, cor: "#c4b393" }), { pos: [-1.05, 0, 3.94], rot: 0.1 }],
    ...vasos2([0, () => leque({}), gc(0.3, 0.42)], [0, () => dracena({ alt: 1.9 }), [-0.3, 0, 5.42]], [0, () => croton({}), gc(0.14, 0.34)], [0, () => espada({ alt: 1 }), gc(0.86, 0.34)], [0, () => dieffenbachia({ alt: 1.6 }), [-0.55, 0, 0.36]])
  ] },
  fogo: { nome: "Mesa de fogo", txt: "Duas poltronas, mesa de cimento com fogo de etanol e bambu.", itens: [
    cond,
    cap,
    ["v_po1", () => sofaCorda({ w: 0.78, cor: "#4b4e50", corda: "#2f3132" }), { pos: [-0.5, 0, 4.55], rot: O - 0.15 }],
    ["v_po2", () => sofaCorda({ w: 0.78, cor: "#4b4e50", corda: "#2f3132" }), { pos: [-1.2, 0, 2.62], rot: 0.1 }],
    ["v_fogo", () => mesaFogo({}), { pos: [-1.48, 0, 3.78] }],
    ["v_tap", () => tapeteFora({ w: 2, h: 2, cor: "#8d8b86" }), { pos: [-1.15, 0, 3.72] }],
    ...vasos2([0, () => cercaVerde({ w: 1 }), [-0.22, 0, 5.42], O], [0, () => cercaVerde({ w: 0.95, seed: 7 }), [-0.6, 0, 0.2]], [0, () => espada({ alt: 1, vaso: "preto" }), gc(0.14, 0.34)], [0, () => costelaAdao({}), gc(0.32, 0.5)])
  ] },
  sol: { nome: "Espreguiçadeira", txt: "Espreguiçadeira de tela, mesa de apoio e plantas de praia.", itens: [
    cond,
    cap,
    ["v_esp", () => espreguicadeira({}), { pos: [-1.42, 0, 3.72], rot: -0.88 + PI5 / 2 + PI5 }],
    ["v_mesa", () => mesaTeca({ d: 0.42, h: 0.4 }), { pos: [-0.75, 0, 4.55] }],
    ["v_jar", () => jardimVertical({ w: 1.1, h: 1.5, seed: 8 }), { pos: [-8e-3, 1.3, 4.3], rot: O }],
    ...vasos2([0, () => dracena({ alt: 1.8, vaso: "branco" }), [-0.3, 0, 5.42]], [0, () => leque({ vaso: "branco" }), [-0.52, 0, 0.42]], [0, () => espada({ alt: 0.95, vaso: "branco" }), gc(0.14, 0.34)], [0, () => croton({ alt: 0.9 }), gc(0.3, 0.34)])
  ] },
  vazia: { nome: "Vazia", txt: "Só a varanda, para ver o espaço.", itens: [cond] }
};

// v2/js/ambientes/corredor.js
var c = (o, c2 = null) => ({ o, c: c2 });
var VAR = { cor_galeria: ["lounge", c("textura")], cor_escuro: ["fogo", c("grafite")], cor_verde: ["balanco", c("verde", "#3a5143")], cor_espelho: ["sol", c("branco")], cor_guarda: ["balanco", c("greige")], cor_argila: ["rede", c("terracota")], cor_praia: ["rede", c("azul", "#9fb8c4")], cor_loft: ["fogo", c("tijolo")], cor_hotel: ["lounge", c("concreto")], cor_marmore: ["lounge", c("marmore")] };
var extra = (e2, lib) => {
  const J = JSON.stringify, par = (q, at2) => {
    const w = e2.paredes[q], d2 = lib.PAREDES?.[w.o];
    return w.o === "atual" || !d2 ? w.c ? { ...at2, cor: w.c } : at2 : d2.mat(w.c);
  }, r = lib.RODAPES?.[e2.rodape.o], p = lib.PISOS[e2.piso.o] || lib.PISOS.atual, K = KITS[e2.varanda] || KITS.atual, kn = KITS[e2.varanda] ? e2.varanda : "atual";
  return [
    { k: "viz_varanda", s: J([e2.piso, e2.paredes.fun, e2.paredes.esq, e2.rodape, e2.teto.c]), modo: 2, pos: [0, 0, 0], rot: 0, faz: async () => varanda2({ piso: { ...p.mat(e2.piso.c) }, creme: par("fun", CREME), graf: par("esq", GRAF), teto: e2.teto.c, rod: e2.rodape.o === "atual" && !e2.rodape.c ? null : r?.mat ? r.mat(e2.rodape.c) : { cor: e2.rodape.c || "#ebe9e4", rug: 0.4, det: "pintura" } }) },
    ...K.itens.map(([k, f, o = {}]) => ({ k: "vd_" + k.slice(2), s: kn, modo: 2, pos: o.pos || [0, 0, 0], rot: o.rot || 0, faz: async () => f() }))
  ];
};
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
  vizinhos: [["rua", rua], ["sala", sala]],
  aberturas,
  atrasCortina: [],
  parAtual: { fun: CREME, dir: AZF, tras: CREME, esq: CREME },
  cortina: () => [],
  abas: ["estilos", "varanda", "pecas", "paredes", "piso", "teto", "portas", "luz", "dicas"],
  nomesAbas: { estilos: "Projetos prontos", varanda: "Varanda", pecas: "Decoração", portas: "Porta e janelas" },
  paredes: { fun: "Das portas", dir: "Da janelona", tras: "Lisa", esq: "Da varanda (destaque)" },
  nomesP: { fun: "parede das portas", dir: "parede da janelona", tras: "parede lisa", esq: "lado da varanda" },
  portas: { P3: { ...R("p3f", "Porta de alumínio"), curto: "Porta", toca: ["p3f", "p3v"] }, jan: { ...R("jan2", "Janela da sala"), curto: "Janela", toca: ["jan1", "jan2"] }, B1: R("basB1", "Basculante da cozinha"), B2: R("basB2", "Basculante") },
  iguais: [],
  comodoEm: (k) => k === "viz_sala" ? "sala" : null,
  saidas: { sala: { p: [4.85, 1.6, 0.75], a: [4.85, 1.35, -1.5], porta: "P3" } },
  entradas: { sala: { p: [4.85, 1.6, 0.55], a: [1.2, 1.05, 0.85] } },
  analisa,
  arruma,
  raiox: () => import("./raiox_geral.js").then((m) => m.raioxDe(corredor_default, S3.desl, { interruptor: { parede: "fun", y: 1.1, x: 5.42 }, agua: [] })),
  anexo: { x0: -4.2, z0: 0.16, z1: 6.2, h: 2.55, linhas: [[0, 6.37, 0.773, -0.634]], blocos: [[-4.6, -2.1, 0, 1.07]] },
  mini: { parede: CREME },
  gruposFixos: [0, 7],
  grupos: {},
  extra,
  lib: { KITS, CAT: comMedida({ ...CAT, ...CAT_ATUAL }), FIXOS, ITENS0: ITENS, CATS: [{ id: "meus", nome: "Os seus de hoje" }], PISOS: { ...PISOS, atual: { ...at, txt: "Porcelanato que imita madeira escura.", mat: (c2) => c2 ? { ...PISOC, cor: c2 } : PISOC } }, PAREDES: { atual: { ...PAREDES.atual, nome: "Como é hoje", txt: "Creme, com azulejo florido embaixo da janelona." }, ...REVESTIMENTOS, ...Object.fromEntries(Object.entries(PAREDES).filter(([k]) => k !== "atual")) }, RODAPES: { atual: at, ...RODAPES }, CORTINAS: { atual: { nome: "Sem nada" } }, ALUMINIOS, TETOS, ESTILOS: frios({ ...CAT_ATUAL, ...CAT }, [{ id: "atual", nome: "Como está hoje", frase: "O corredor das fotos.", estado: structuredClone(corredor_default.inicial) }, ...MAIS.map((s) => ({ ...s, estado: { ...s.estado, luz: { ...s.estado.luz, g: s.estado.luz.g.map((g, i2) => i2 === 7 ? { ...g, k: Math.min(g.k, 5200) } : g) }, varanda: VAR[s.id]?.[0] || "lounge", paredes: { ...s.estado.paredes, esq: VAR[s.id]?.[1] || s.estado.paredes.fun } } }))]) }
};
export {
  corredor_default2 as default
};
