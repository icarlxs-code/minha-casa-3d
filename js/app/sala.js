import {
  quadroVivo
} from "./c_pecas_quadro.js";
import {
  ALUMINIOS,
  CAT,
  CATS,
  DONO,
  PORTAS,
  TETOS,
  comMedida,
  emprestadas,
  pecaPorta
} from "./c_js_catalogo.js";
import "./c_banco_receitas.js";
import "./c_comodo_casca.js";
import {
  CORTINAS,
  PAINEIS,
  PAREDES,
  PISOS,
  RODAPES,
  cortina,
  varao
} from "./c_js_superficies.js";
import {
  analisa,
  arruma
} from "./c_regras_arquiteto.js";
import {
  P3M,
  S,
  TOMADAS,
  casca_exports,
  fechaCom,
  janelaM
} from "./c_sala_casca.js";
import {
  vazio
} from "./c_app_estado.js";
import "./c_regras_encaixe.js";
import "./c_luz_motor.js";
import "./c_pecas_moderno.js";
import {
  amontoado,
  bone,
  caboTorcido,
  cadeiraPlastica,
  caixaSemTampa,
  carregador,
  escreve,
  espelhoAtual,
  feito,
  fioLuz,
  frasco,
  lata,
  mesaPlastica,
  painelAtual,
  pazinha,
  regua,
  rotula,
  sofaAtual,
  tapeteFelpudo,
  tenis,
  tomada,
  varre,
  vassoura,
  ventilador
} from "./c_pecas_marcas.js";
import "./c_nucleo_tecido.js";
import "./c_pecas_fotos.js";
import {
  MAT
} from "./c_pecas_vida.js";
import {
  Molde,
  alea,
  furo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";
import "./c_nucleo_shader.js";
import {
  CatmullRomCurve3,
  Vector3
} from "./c_build_three.module.js";
import "./c_luz_wasm.js";
import "./c_luz_vizinhas.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/banco/meus/sala.js
var MAIS = [
  { "id": "americana", "nome": "Americana de verdade", "frase": "Sofá grande, tapete que abraça tudo e luz em três alturas: a sala dos filmes, na sua medida.", "pal": ["#cfc6b8", "#6d4a33", "#b8ab97", "#cfc8bb"], "estado": { "estilo": "americana", "piso": { "o": "madeira_nogueira", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "moldura_spots", "c": null }, "rodape": { "o": "branco20", "c": null }, "painel": { "o": "baixo", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0 }, "luz": { "exp": 0.25, "g": [{ "on": true, "int": 0.5, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv55", "o": "tv55", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0 }, { "id": "sofa_retratil", "o": "sofa_retratil", "c": "#b8ab97", "r": 3.1416, "y": 0, "x": 2, "z": 2.655 }, { "id": "centro_madeira", "o": "centro_madeira", "c": null, "r": 4.7124, "x": 2, "z": 1.46, "y": 0 }, { "id": "lat_gaveta", "o": "lat_gaveta", "r": 1.5708, "x": 2.3079, "z": 0.591, "y": 0, "c": null }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.205 }, { "id": "abajur_cogumelo", "o": "abajur_cogumelo", "c": "#d9d4ca", "r": 1.5708, "x": 2.3079, "y": 0.53, "z": 0.591, "sobre": "lat_gaveta" }, { "id": "q_ondas", "o": "q_ondas", "c": null, "r": -1.5708, "x": 3.04, "z": 1.66, "par": "dir", "y": 1.5 }, { "id": "livros", "o": "livros", "c": null, "r": -1.5708, "x": 2.775, "y": 0.529, "z": 0.205, "sobre": "painel" }, { "id": "tapete_grande", "o": "tapete_grande", "c": "#cfc8bb", "r": 3.1416, "y": 0, "x": 1.84, "z": 1.73 }, { "id": "planta_alta", "o": "planta_alta", "r": 1.5708, "x": 0.34, "z": 2, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "terra", "nome": "Terracota e argila", "frase": "Barro na parede, linho cru e cerâmica: quente mesmo com a luz apagada.", "pal": ["#b0704f", "#a8794f", "#cdbfa9", "#2a2b2d"], "estado": { "estilo": "terra", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "terracota", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "madeira", "c": null }, "painel": { "o": "baixo", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 0.75, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv50", "o": "tv50", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0 }, { "id": "sofa_bloco", "o": "sofa_bloco", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.61 }, { "id": "centro_organica", "o": "centro_organica", "c": "#cdbfa9", "r": 3.1416, "x": 2, "z": 1.39, "y": 0 }, { "id": "lat_pedestal", "o": "lat_pedestal", "r": -1.5708, "x": 2.825, "z": 0.6, "y": 0, "c": null }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.205 }, { "id": "arte_arcos", "o": "arte_arcos", "c": null, "r": -1.5708, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }, { "id": "vaso_ceramica", "o": "vaso_ceramica", "c": null, "r": -1.5708, "x": 2.825, "y": 0.474, "z": 0.6, "sobre": "lat_pedestal" }, { "id": "planta_espada", "o": "planta_espada", "r": 1.5708, "x": 0.215, "z": 0.9, "y": 0, "c": "#a9694b" }, { "id": "piso_arco", "o": "piso_arco", "c": null, "r": 3.1416, "x": 0.14, "z": 2.1572, "y": 0 }, { "id": "tapete_arcos", "o": "tapete_arcos", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 1.84 }], "eletrica": {} } },
  { "id": "marinho", "nome": "Azul-marinho e nogueira", "frase": "Azul profundo atrás da TV e madeira escura: a imagem salta e a sala acalma.", "pal": ["#1f3044", "#6d4a33", "#141415", "#ebe9e4"], "estado": { "estilo": "marinho", "piso": { "o": "madeira_nogueira", "c": null }, "paredes": { "fun": { "o": "azul", "c": "#1f3044" }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "branco15", "c": null }, "painel": { "o": "ripado_nog", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.75, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv55", "o": "tv55", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_couro", "o": "sofa_couro", "c": null, "r": 3.1416, "y": 0, "x": 1.985, "z": 2.58 }, { "id": "centro_oval", "o": "centro_oval", "c": null, "r": 3.1416, "x": 2.029, "z": 0.526, "y": 0 }, { "id": "lat_gaveta", "o": "lat_gaveta", "r": -1.5708, "x": 2.8, "z": 0.625, "y": 0, "c": null }, { "id": "soundbar95", "o": "soundbar95", "c": null, "r": 0, "x": 2, "y": 0.609, "z": 0.199, "sobre": "painel" }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.205 }, { "id": "q_azul_ouro", "o": "q_azul_ouro", "c": null, "r": -1.5708, "x": 3.04, "z": 1.63, "par": "dir", "y": 1.5 }, { "id": "aran_dupla", "o": "aran_dupla", "c": null, "r": -1.5708, "par": "dir", "y": 1.7, "x": 3.04, "z": 2.5615 }, { "id": "tapete_borda", "o": "tapete_borda", "c": null, "r": 3.1416, "y": 0, "x": 1.985, "z": 1.73 }, { "id": "planta_folha", "o": "planta_folha", "r": 1.5708, "x": 0.355, "z": 2.07, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "escandinava", "nome": "Escandinava", "frase": "Branco, madeira clara e lã. O máximo de luz com o mínimo de coisa.", "pal": ["#ebe9e4", "#c8a77c", "#cfc8bb", "#d9d2c5"], "estado": { "estilo": "escandinava", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "textura", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "baixo", "c": null, "led": null }, "cortina": { "o": "voal", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv43", "o": "tv43", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0 }, { "id": "sofa_apex", "o": "sofa_apex", "c": null, "r": 3.1416, "y": 0, "x": 2.192, "z": 2.4297 }, { "id": "rack_oak", "o": "rack_oak", "r": -1.5708, "x": 2.825, "z": 1.175, "y": 0, "c": null }, { "id": "centro_madeira", "o": "centro_madeira", "c": null, "r": 4.7124, "x": 2.018, "z": 0.9709, "y": 0 }, { "id": "split", "o": "split", "c": null, "r": -1.5708, "x": 3.04, "z": 1.71, "par": "dir", "y": 2.2095 }, { "id": "pend_tecido", "o": "pend_tecido", "r": 0, "x": 1.52, "z": 1.5185, "y": 2.509, "c": null }, { "id": "arte_linhas", "o": "arte_linhas", "c": null, "r": -1.5708, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }, { "id": "planta_jiboia", "o": "planta_jiboia", "c": null, "r": 0, "x": 2, "y": 0.529, "z": 0.18, "sobre": "painel" }, { "id": "tapete_liso", "o": "tapete_liso", "c": "#cfc8bb", "r": 3.1416, "y": 0, "x": 2, "z": 1.87 }, { "id": "polt_madeira", "o": "polt_madeira", "r": 1.5708, "x": 0.515, "z": 2.11, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "preto_branco", "nome": "Preto no branco", "frase": "Contraste de galeria de arte: poucas peças, todas com desenho forte.", "pal": ["#ebe9e4", "#d9d7d2", "#17171a", "#ece9e2"], "estado": { "estilo": "preto_branco", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "preto", "c": "#ece9e2" }, "tras": { "o": "branco", "c": "#ece9e2" }, "esq": { "o": "branco", "c": "#ece9e2" } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "liso_led", "c": null, "led": null }, "cortina": { "o": "lamina_preta", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.85, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv55", "o": "tv55", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_nuvem", "o": "sofa_nuvem", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.585 }, { "id": "centro_preta", "o": "centro_preta", "c": null, "r": 3.1416, "x": 2, "z": 1.22, "y": 0 }, { "id": "lat_preta", "o": "lat_preta", "r": -1.5708, "x": 2.82, "z": 0.6, "y": 0, "c": null }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.205 }, { "id": "arte_grade", "o": "arte_grade", "c": null, "r": -1.5708, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }, { "id": "q_abs_preto", "o": "q_abs_preto", "c": null, "r": -1.5708, "x": 3.04, "z": 1, "par": "dir", "y": 1.5 }, { "id": "vaso_preto", "o": "vaso_preto", "c": null, "r": -1.5708, "x": 2.82, "y": 0.55, "z": 0.6, "sobre": "lat_preta" }, { "id": "tapete_blocos", "o": "tapete_blocos", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 1.79 }, { "id": "polt_giro_cinza", "o": "polt_giro_cinza", "r": 1.5708, "x": 0.51, "z": 2.11, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "biblioteca", "nome": "Leitura e vinil", "frase": "Poltrona, luz de leitura e livro à mão. A TV existe, mas não manda.", "pal": ["#33463a", "#a97c50", "#8d8a84", "#ebe9e4"], "estado": { "estilo": "biblioteca", "piso": { "o": "espinha", "c": null }, "paredes": { "fun": { "o": "verde", "c": "#33463a" }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "madeira_ilha", "c": null }, "rodape": { "o": "madeira", "c": null }, "painel": { "o": "nichos", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0.25 }, "luz": { "exp": 0.25, "g": [{ "on": true, "int": 0.55, "k": 2700, "cor": null }, { "on": true, "int": 0.7000000000000001, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv43", "o": "tv43", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_apex", "o": "sofa_apex", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.65 }, { "id": "estante_exib", "o": "estante_exib", "r": -1.5708, "x": 2.8395, "z": 0.839, "y": 0, "c": null }, { "id": "caixa_estante", "o": "caixa_estante", "c": null, "r": 0, "x": 2, "y": 0.629, "z": 0.182, "sobre": "painel" }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 1.7185, "par": "dir", "y": 2.034 }, { "id": "polt_lounge", "o": "polt_lounge", "r": 1.5708, "x": 0.38, "z": 2.08, "y": 0, "c": null }, { "id": "puff_cubo", "o": "puff_cubo", "r": 3.1416, "x": 0.92, "z": 2.9, "y": 0, "c": null }, { "id": "livros", "o": "livros", "c": null, "r": 0, "x": 1.76, "y": 0.629, "z": 0.182, "sobre": "painel" }, { "id": "q_agata", "o": "q_agata", "c": null, "r": -1.5708, "x": 3.04, "z": 1.705, "par": "dir", "y": 1.5 }, { "id": "tapete_losango", "o": "tapete_losango", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 1.92 }], "eletrica": {} } },
  { "id": "jogos", "nome": "Sala de jogos", "frase": "Tela de cinema, dois videogames, pufe no chão e luz que muda com a fase.", "pal": ["#46484c", "#8b8580", "#55575c", "#5f8dff"], "estado": { "estilo": "jogos", "piso": { "o": "carpete", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "preto", "c": "#ece9e2" }, "tras": { "o": "grafite", "c": "#ece9e2" }, "esq": { "o": "grafite", "c": "#ece9e2" } }, "teto": { "o": "cinema", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "hexa", "c": null, "led": null }, "cortina": { "o": "blackout", "c": null, "abre": 0 }, "luz": { "exp": 0.25, "g": [{ "on": true, "int": 0.5, "k": 3500, "cor": null }, { "on": 1, "int": 1, "k": 3500, "cor": null }, { "on": 1, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": 1, "int": 1, "k": 3e3, "cor": "#7a5cff" }, { "on": 1, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv65", "o": "tv65", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_retratil", "o": "sofa_retratil", "c": "#55575c", "r": 3.1416, "y": 0, "x": 2, "z": 2.655 }, { "id": "ps5", "o": "ps5", "c": null, "r": 0, "x": 2, "y": 0.609, "z": 0.182, "sobre": "painel" }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.205 }, { "id": "subwoofer", "o": "subwoofer", "c": null, "r": 0, "x": 2.024, "z": 0.2, "y": 0 }, { "id": "bean_cinza", "o": "bean_cinza", "r": 4.7124, "x": 2.57, "z": 1.2414, "y": 0, "c": null }, { "id": "barra_led", "o": "barra_led", "r": 3.1416, "x": 0.143, "z": 1.9991, "y": 0, "c": null, "on": 1 }, { "id": "hexagonos", "o": "hexagonos", "c": null, "r": -1.5708, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.6, "on": 0 }, { "id": "time_vasco", "o": "time_vasco", "c": null, "r": 1.5708, "x": 0, "z": 2.17, "par": "esq", "y": 1.5 }], "eletrica": {} } },
  { "id": "torcedor", "nome": "Torcedor", "frase": "Tela grande para o jogo, escudos emoldurados e lugar para a turma.", "pal": ["#46484c", "#4b4d50", "#8e9094", "#17171a"], "estado": { "estilo": "torcedor", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "som_projetor", "c": null }, "rodape": { "o": "grafite10", "c": null }, "painel": { "o": "liso_led", "c": null, "led": null }, "cortina": { "o": "blackout", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3500, "cor": null }, { "on": true, "int": 0.85, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv65", "o": "tv65", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_retratil", "o": "sofa_retratil", "c": "#8e9094", "r": 3.1416, "y": 0, "x": 2, "z": 2.655 }, { "id": "centro_preta", "o": "centro_preta", "c": null, "r": 3.1416, "x": 2, "z": 1.36, "y": 0 }, { "id": "soundbar95", "o": "soundbar95", "c": null, "r": 0, "x": 2, "y": 0.629, "z": 0.18, "sobre": "painel" }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.054 }, { "id": "subwoofer", "o": "subwoofer", "c": null, "r": 0, "x": 2.024, "z": 0.2, "y": 0 }, { "id": "time_fla_escudo", "o": "time_fla_escudo", "c": null, "r": -1.5708, "x": 3.04, "z": 1.665, "par": "dir", "y": 1.5 }, { "id": "time_flu_faixas", "o": "time_flu_faixas", "c": null, "r": -1.5708, "x": 3.04, "z": 2.315, "par": "dir", "y": 1.5 }, { "id": "time_bota_estrela", "o": "time_bota_estrela", "c": null, "r": 1.5708, "x": 0, "z": 2.17, "par": "esq", "y": 1.5 }, { "id": "puff_cubo", "o": "puff_cubo", "c": null, "r": 1.9635, "x": 1.3019, "z": 1.3015, "y": 0 }], "eletrica": {} } },
  { "id": "marmore_latao", "nome": "Mármore e latão", "frase": "Pedra clara com veio dourado, veludo e brilho só onde a mão toca.", "pal": ["#ebe9e4", "#e6e4e0", "#1a1a1b", "#2a2b2d"], "estado": { "estilo": "marmore_latao", "piso": { "o": "marmore_calacatta", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "greige", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco15", "c": null }, "painel": { "o": "marmore_claro", "c": null, "led": null }, "cortina": { "o": "veludo", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 0.75, "k": 2700, "cor": null }, { "on": 1, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.65, "k": 2700, "cor": null }, { "on": 1, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv55", "o": "tv55", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_nuvem", "o": "sofa_nuvem", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.585 }, { "id": "centro_marm", "o": "centro_marm", "c": null, "r": 3.1416, "x": 2, "z": 1.22, "y": 0 }, { "id": "lat_pedestal", "o": "lat_pedestal", "r": -1.5708, "x": 2.825, "z": 0.6, "y": 0, "c": null }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.054 }, { "id": "pend_globo3", "o": "pend_globo3", "r": 0, "x": 1.52, "z": 1.5185, "y": 2.358, "c": null, "on": 0 }, { "id": "vaso_latao", "o": "vaso_latao", "c": null, "r": -1.5708, "x": 2.825, "y": 0.474, "z": 0.6, "sobre": "lat_pedestal" }, { "id": "q_azul_ouro", "o": "q_azul_ouro", "c": null, "r": -1.5708, "x": 3.04, "z": 1.63, "par": "dir", "y": 1.5 }, { "id": "tap_creme", "o": "tap_creme", "c": null, "r": 3.1416, "y": 0, "x": 1.92, "z": 1.725 }, { "id": "polt_giro_creme", "o": "polt_giro_creme", "r": 1.5708, "x": 0.42, "z": 2.095, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "litoral", "nome": "Casa de praia", "frase": "Areia, azul claro e madeira lavada: férias o ano inteiro.", "pal": ["#8fb0bd", "#8d857b", "#8d8a84", "#ebe9e4"], "estado": { "estilo": "litoral", "piso": { "o": "madeira_cinza", "c": null }, "paredes": { "fun": { "o": "azul", "c": "#8fb0bd" }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "ripado", "c": null }, "rodape": { "o": "branco15", "c": null }, "painel": { "o": "baixo", "c": null, "led": null }, "cortina": { "o": "voal", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv50", "o": "tv50", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0 }, { "id": "sofa_bloco", "o": "sofa_bloco", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.61 }, { "id": "rack_oak", "o": "rack_oak", "r": -1.5708, "x": 2.825, "z": 1.175, "y": 0, "c": null }, { "id": "centro_madeira", "o": "centro_madeira", "c": null, "r": 4.7124, "x": 2, "z": 1.37, "y": 0 }, { "id": "split", "o": "split", "c": null, "r": -1.5708, "x": 3.04, "z": 0.66, "par": "dir", "y": 2.1595 }, { "id": "q_ondas", "o": "q_ondas", "c": null, "r": -1.5708, "x": 3.04, "z": 1.66, "par": "dir", "y": 1.5 }, { "id": "vent_madeira", "o": "vent_madeira", "r": 0, "x": 1.52, "z": 1.5185, "y": 2.459, "c": null }, { "id": "tapete_onda", "o": "tapete_onda", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 1.84 }, { "id": "planta_alta", "o": "planta_alta", "r": 1.5708, "x": 0.34, "z": 2, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "tropical", "nome": "Brasil tropical", "frase": "Verde de mata, palha e madeira de lei, com planta de verdade em volta do sofá.", "pal": ["#2f4a3a", "#a8794f", "#cfc8bb", "#2a2b2d"], "estado": { "estilo": "tropical", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "verde", "c": "#2f4a3a" }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "madeira_ilha", "c": null }, "rodape": { "o": "madeira", "c": null }, "painel": { "o": "ripado_nog", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.85, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv50", "o": "tv50", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_chaise", "o": "sofa_chaise", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.295 }, { "id": "centro_oval", "o": "centro_oval", "c": null, "r": 3.1416, "x": 2, "z": 0.77, "y": 0 }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.034 }, { "id": "q_floresta", "o": "q_floresta", "c": null, "r": -1.5708, "x": 3.04, "z": 1.655, "par": "dir", "y": 1.5 }, { "id": "vent_madeira", "o": "vent_madeira", "r": 0, "x": 1.52, "z": 1.5185, "y": 2.338, "c": null }, { "id": "musgo", "o": "musgo", "c": null, "r": -1.5708, "x": 3.04, "z": 0.7, "par": "dir", "y": 1.55 }, { "id": "tapete_redondo", "o": "tapete_redondo", "c": "#cfc8bb", "r": 3.1416, "y": 0, "x": 2, "z": 1.11 }, { "id": "planta_folha", "o": "planta_folha", "r": 1.5708, "x": 0.355, "z": 2.07, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "trabalho", "nome": "Trabalho em casa", "frase": "Mesa de frente para a luz, cadeira boa e sofá para encerrar o dia.", "pal": ["#ebe9e4", "#a3a4a4", "#c4b8a4", "#7fd4ff"], "estado": { "estilo": "trabalho", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "cinza", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "aluminio", "c": null }, "painel": { "o": "moldura_led", "c": null, "led": null }, "cortina": { "o": "rolo_claro", "c": null, "abre": 0.25 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "sofa_cama", "o": "sofa_cama", "c": "#c4b8a4", "r": 3.1416, "y": 0, "x": 2, "z": 2.67 }, { "id": "mesa_oak", "o": "mesa_oak", "c": null, "r": -1.5708, "x": 2.737, "z": 0.98, "y": 0 }, { "id": "monitor34", "o": "monitor34", "c": null, "r": -1.5708, "x": 2.737, "y": 0.75, "z": 0.98, "sobre": "mesa_oak" }, { "id": "teclado", "o": "teclado", "c": null, "r": 0, "x": 2.737, "y": 0.75, "z": 1.46, "sobre": "mesa_oak" }, { "id": "mouse", "o": "mouse", "c": null, "r": -1.5708, "x": 2.737, "y": 0.75, "z": 0.5, "sobre": "mesa_oak" }, { "id": "esc_cinza", "o": "esc_cinza", "r": 1.5708, "x": 2.56, "z": 1.204, "y": 0, "c": null }, { "id": "split_lg", "o": "split_lg", "c": null, "r": 0, "x": 1.5185, "z": 0.06, "par": "fun", "y": 2.205 }, { "id": "luz_monitor", "o": "luz_monitor", "c": null, "r": 0, "x": 2.737, "y": 0.75, "z": 0.4325, "sobre": "mesa_oak" }, { "id": "planta_espada", "o": "planta_espada", "r": 1.5708, "x": 0.215, "z": 0.9, "y": 0, "c": null }, { "id": "arte_formas", "o": "arte_formas", "c": null, "r": -1.5708, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }, { "id": "robo", "o": "robo", "r": 0, "x": 1.7151, "z": 0.185, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "festa", "nome": "Receber amigos", "frase": "Sofá, poltronas em roda, som bom e chão que se limpa num pano.", "pal": ["#cfc6b8", "#d9d7d2", "#a4664a", "#17171a"], "estado": { "estilo": "festa", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "terracota", "c": "#8f4a35" }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "trilho", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "ripado_preto", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.85, "k": 3e3, "cor": null }, { "on": 1, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": 1, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv50", "o": "tv50", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_cyprus", "o": "sofa_cyprus", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.675 }, { "id": "caixa_estante", "o": "caixa_estante", "c": null, "r": 0, "x": 2, "y": 0.609, "z": 0.199, "sobre": "painel" }, { "id": "centro_oval", "o": "centro_oval", "c": null, "r": 3.1416, "x": 2, "z": 1.53, "y": 0 }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 0.6685, "par": "dir", "y": 2.205 }, { "id": "arte_tinta", "o": "arte_tinta", "c": null, "r": -1.5708, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }, { "id": "bandeja", "o": "bandeja", "c": null, "r": 3.1416, "x": 2, "y": 0.39, "z": 1.53, "sobre": "centro_oval" }, { "id": "piso_globo", "o": "piso_globo", "c": null, "r": 3.1416, "x": 0.939, "z": 2.9106, "y": 0, "on": 0 }, { "id": "tapete_grande", "o": "tapete_grande", "c": "#a4664a", "r": 3.1416, "y": 0, "x": 1.84, "z": 1.77 }, { "id": "polt_giro_creme", "o": "polt_giro_creme", "r": 1.5708, "x": 0.42, "z": 2.095, "y": 0, "c": null }], "eletrica": {} } },
  { "id": "cinza_moderno", "nome": "Cinza contemporâneo", "frase": "Cimento, grafite e linho cinza. Neutro que não cansa e não marca.", "pal": ["#9a9b9b", "#a7a8a8", "#17171a", "#2a2b2d"], "estado": { "estilo": "cinza_moderno", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "concreto", "c": null }, "dir": { "o": "cinza", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "grafite10", "c": null }, "painel": { "o": "cimento", "c": null, "led": null }, "cortina": { "o": "rolo_claro", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.75, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.65, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tv55", "o": "tv55", "c": null, "r": 0, "par": "fun", "y": 1.25, "x": 2, "z": 0.06 }, { "id": "sofa_encosto_couro", "o": "sofa_encosto_couro", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 2.65 }, { "id": "centro_preta", "o": "centro_preta", "c": null, "r": 3.1416, "x": 2, "z": 1.35, "y": 0 }, { "id": "lat_preta", "o": "lat_preta", "c": null, "r": 3.1416, "x": 0.97, "z": 2.645, "y": 0 }, { "id": "split_lg", "o": "split_lg", "c": null, "r": -1.5708, "x": 3.04, "z": 1.7185, "par": "dir", "y": 2.205 }, { "id": "soundbar95", "o": "soundbar95", "c": null, "r": 0, "x": 2, "y": 0.609, "z": 0.19, "sobre": "painel" }, { "id": "arte_topo", "o": "arte_topo", "c": null, "r": -1.5708, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }, { "id": "planta_espada", "o": "planta_espada", "r": 1.5708, "x": 0.215, "z": 0.9, "y": 0, "c": "#2a2b2d" }, { "id": "vaso_alto", "o": "vaso_alto", "c": null, "r": 3.1416, "x": 0.97, "y": 0.55, "z": 2.645, "sobre": "lat_preta" }, { "id": "tapete_degrade", "o": "tapete_degrade", "c": null, "r": 3.1416, "y": 0, "x": 2, "z": 1.92 }], "eletrica": {} } }
];

// v2/js/sala/vizinhos.js
var { D, e, W } = S;
var PI = Math.PI;
var LV = { coz: 3.6, ban: 2.2, qua: 3.4 };
var roupa = (m, mat, x, y, z, w, d, alt, s, rot = 0) => m.em(x, y, z, () => m.superficie(mat, (u, v2) => {
  const a = (u - 0.5) * 2, b = (v2 - 0.5) * 2, R = Math.pow(a ** 4 + b ** 4, 0.25), e3 = Math.max(0, 1 - R ** 5), q = ruido(a * 1.3 + s, b * 1.1, s), f3 = ruido(a * 0.9 + s, b * 3.2 + q * 1.5, s + 3), bo = 0.9 + 0.2 * ruido(a * 1.6 + s, b * 1.6, s + 7);
  return [a * w / 2 * bo, 2e-3 + alt * Math.pow(e3, 0.38) * (0.74 + 0.42 * q + 0.24 * f3), -b * d / 2 * bo];
}, { nu: 44, nv: 44, gu: 4, gv: 4, dupla: true, esc: [w, d] }), [0, rot, 0]);
function caixa(m, [x0, y0, z0], [x1, y1, z1], { piso = "piso", teto = "gesso", xa = "par", xb = "par", za = "par", zb = "par", L = 0.42 } = {}) {
  const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
  if (piso) m.face(piso, [x0, y0, z1], [dx, 0, 0], [0, 0, -dz], { L });
  if (teto) m.face(teto, [x0, y1, z0], [dx, 0, 0], [0, 0, dz], { L });
  if (za) m.face(za, [x0, y0, z0], [dx, 0, 0], [0, dy, 0], { L });
  if (zb) m.face(zb, [x1, y0, z1], [-dx, 0, 0], [0, dy, 0], { L });
  if (xa) m.face(xa, [x0, y0, z1], [0, 0, -dz], [0, dy, 0], { L });
  if (xb) m.face(xb, [x1, y0, z0], [0, 0, dz], [0, dy, 0], { L });
}
var comVao = (m, mat, x, z0, z1, a, b, h, H) => {
  const f3 = (p2, q, y0, y1) => q - p2 > 0.02 && y1 - y0 > 0.02 && m.face(mat, [x, y0, p2], [0, 0, q - p2], [0, y1 - y0, 0], { L: 0.45 });
  f3(z0, a, 0, H);
  f3(b, z1, 0, H);
  f3(a, b, h, H);
};
var trapo = (m, mat, x, y, z, w, d, alt, s, rot = 0) => m.em(x, y, z, () => m.superficie(mat, (u, v2) => {
  const a = (u - 0.5) * 2, b = (v2 - 0.5) * 2, e3 = Math.min(1, (1 - Math.max(Math.abs(a), Math.abs(b))) * 3.2), wx = ruido(a * 1.7 + s, b * 1.7, s) * 0.34, wz = ruido(a * 1.9 - s, b * 1.6, s + 4) * 0.34, r1 = 1 - Math.abs(ruido(a * 2.1 + wx * 2 + s, b * 2.4 + wz * 2, s + 1) * 1.6), r2 = 1 - Math.abs(ruido(a * 4.6 + s, b * 4.1 + wz * 3, s + 2) * 1.7);
  const bo = 0.78 + 0.42 * ruido(a * 2.2 + s, b * 2.2, s + 7);
  return [(a * w / 2 + wx * w * 0.3) * bo, 4e-3 + alt * Math.pow(Math.max(0, e3), 0.55) * (0.18 + 0.62 * Math.max(0, r1) ** 1.7 + 0.3 * Math.max(0, r2) ** 2), -(b * d / 2 + wz * d * 0.3) * bo];
}, { nu: 70, nv: 54, gu: 5, gv: 4, dupla: true, esc: [w * 1.4, d * 1.4] }), [0, rot, 0]);
var sobra = (m, x, y, z, c0) => {
  for (const g of [0, 1, 2]) {
    const c = g ? c0 * 2.4 : c0;
    m.luz({ tipo: 0, g, sobra: 1, p: [x, y, z], u: [0.22, 0, 0], v: [0, 0, 0.22], n: [0, -1, 0], c: [c * 0.97, c, c * 0.99], area: 0.1936, r: 0.01 });
  }
};
function cozinha() {
  const m = new Molde("coz");
  m.L = 0.2;
  const x0 = -1.66, x1 = -e, z0 = 0.875, z1 = 3.25, h = 2.5;
  caixa(m, [x0, 0, z0], [x1, h, z1], { piso: "piso", xa: "azulejo", zb: "azulejo", za: "par", xb: null, L: 0.4 });
  comVao(m, "par", x1 - 1e-3, z0, z1, S.C.a, S.C.b, S.C.h, h);
  m.caixa("rodape", [x1 - x0 - 0.02, 0.09, 0.01], [(x0 + x1) / 2, 0.045, z0 + 5e-3], { r: 1e-3, L: 0.4 });
  m.em(-1.146 - 0.25, 0, 1.135, () => {
    const w = 0.484, d = 0.5;
    m.caixa("esmalte", [d - 0.03, 0.625, w - 4e-3], [-0.01, 0.4175, 0], { r: 6e-3, s: 2, L: 0.2 });
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * 0.21, 0, b * 0.2, () => m.caixa("creme", [0.036, 0.105, 0.042], [0, 0.0525, 0], { r: 6e-3, s: 2, gi: false }));
    m.em(d / 2 - 0.012, 0.762, 0, () => {
      m.caixa("esmalte", [0.03, 0.115, w], [0, 0, 0], { r: 6e-3, L: 0.2 });
      for (let i = 0; i < 5; i++) m.em(0.0155, 4e-3, (i - 2) * 0.086, () => {
        m.cilindro("branco_liso", 0.0195, 6e-3, { seg: 26, gi: false });
        m.cilindro("branco_liso", 0.0155, 0.02, { seg: 26, gi: false });
        m.caixa("grafite", [16e-4, 0.0212, 0.01], [0, 0.0102, -8e-3], { r: 5e-4, s: 1, gi: false });
      }, [0, 0, -PI / 2]);
      m.em(0.0156, -0.04, -0.02, () => m.cilindro("creme", 6e-3, 3e-3, { seg: 16, gi: false }), [0, 0, -PI / 2]);
    }, [0, 0, 0.14]);
    m.caixa("preto_brilho", [0.01, 0.345, w - 0.07], [d / 2 - 0.012, 0.505, 0], { r: 4e-3, L: 0.15 });
    m.caixa("vidro_forno", [2e-3, 0.155, w - 0.17], [d / 2 - 62e-4, 0.53, 0], { r: 8e-4, gi: false });
    for (const q of [-1, 1]) m.caixa("esmalte", [0.012, 0.375, 0.034], [d / 2 - 0.013, 0.505, q * (w / 2 - 0.017)], { r: 4e-3, gi: false });
    m.caixa("creme", [0.02, 0.032, w - 0.085], [d / 2 + 6e-3, 0.668, 0], { r: 8e-3, s: 3, gi: false });
    m.caixa("esmalte", [0.012, 0.205, w - 4e-3], [d / 2 - 0.012, 0.212, 0], { r: 5e-3, L: 0.2 });
    m.caixa("fundo_preto", [6e-3, 6e-3, w - 0.02], [d / 2 - 0.012, 0.3185, 0], { r: 1e-3, gi: false });
    const r = alea(8);
    for (let i = 0; i < 46; i++) {
      const e3 = 2e-3 + 0.01 * r() ** 2.5;
      m.caixa("ferrugem", [6e-4, e3 * (0.6 + r()), e3], [d / 2 - 58e-4, 0.113 + 0.075 * r() ** 2.4, (r() - 0.5) * (w - 0.03)], { r: 2e-4, s: 1, gi: false });
    }
    m.caixa("inox", [d, 0.014, w], [0, 0.822, 0], { r: 4e-3, L: 0.2 });
    m.caixa("preto_brilho", [d - 0.05, 3e-3, w - 0.05], [0, 0.8295, 0], { r: 1e-3, L: 0.2 });
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * 0.12, 0.831, b * 0.115, () => {
      m.cilindro("grafite", 0.036, 0.01, { seg: 26, gi: false });
      m.cilindro("preto_fosco", 0.024, 0.016, { seg: 22, gi: false });
      for (let k = 0; k < 4; k++) m.em(0, 0.022, 0, () => m.caixa("ferro", [0.09, 6e-3, 6e-3], [0.052, 0, 0], { r: 2e-3, gi: false, s: 1 }), [0, k * PI / 2, 0]);
    });
    m.em(0.11, 0.862, 0.115, () => {
      m.revolve("preto_liso", [[0, 0], [0.08, 0], [0.088, 6e-3], [0.092, 0.07], [0.095, 0.073]], { seg: 44, gs: 10 });
      m.revolve("inox", [[0.095, 0.073], [0.092, 0.077], [0.05, 0.09], [0, 0.094]], { seg: 44, gs: 10, gi: false });
      m.cilindro("preto_fosco", 0.015, 0.024, { y: 0.093, gi: false, seg: 20 });
      m.tubo("preto_fosco", [[0.02, 0.055, 0.09], [0.03, 0.075, 0.16], [0.05, 0.095, 0.25]], 9e-3, { n: 14 });
    });
    trapo(m, "pano_est", -0.12, 0.858, -0.05, 0.3, 0.36, 0.035, 9, 0.2);
  });
  m.em(-1.5, 0, 1.66, () => {
    m.revolve("botijao", [[0.13, 0], [0.135, 0.03], [0.14, 0.035], [0.165, 0.07], [0.18, 0.11], [0.18, 0.19], [0.183, 0.195], [0.183, 0.205], [0.18, 0.21], [0.18, 0.3], [0.165, 0.36], [0.12, 0.405], [0.05, 0.42], [0, 0.422]], { seg: 48, gs: 14 });
    m.revolve("botijao", [[0.118, 0.4], [0.122, 0.5], [0.125, 0.505], [0.128, 0.5], [0.124, 0.4]], { seg: 44, gi: false });
    m.cilindro("latao_env", 0.018, 0.05, { y: 0.42, gi: false, seg: 20 });
    m.tubo("creme", [[0, 0.46, 0], [0.05, 0.53, -0.05], [0.05, 0.42, -0.2], [-0.05, 0.38, -0.28]], 7e-3, { n: 26 });
  });
  const bz0 = 1.8, bl = z1 - bz0, bd = 0.46, bt = 0.892;
  m.caixa("granito", [bd, 0.03, bl], [x0 + bd / 2, bt - 0.015, bz0 + bl / 2], { r: 3e-3, L: 0.25 });
  m.caixa("granito", [bd - 0.02, bt - 0.03, 0.022], [x0 + bd / 2 - 0.01, (bt - 0.03) / 2, bz0 + 0.012], { r: 2e-3, L: 0.25 });
  m.caixa("granito", [0.02, 0.08, bl], [x0 + 0.011, bt + 0.04, bz0 + bl / 2], { r: 2e-3, gi: false });
  m.caixa("inox", [0.36, 6e-3, 0.46], [x0 + 0.24, bt + 1e-3, 2.4], { r: 2e-3, gi: false });
  m.caixa("inox", [0.31, 2e-3, 0.4], [x0 + 0.24, bt + 45e-4, 2.4], { r: 8e-4, gi: false });
  m.em(x0 + 0.09, bt, 2.4, () => m.tubo("cromo", [[0, 0, 0], [0, 0.12, 0], [0.03, 0.17, 0], [0.1, 0.18, 0], [0.15, 0.15, 0], [0.155, 0.11, 0]], 95e-4, { n: 40 }));
  m.em(x0 + 0.27, bt, 1.99, () => {
    m.caixa("preto_liso", [0.3, 0.3, 0.25], [0, 0.155, 0], { r: 0.05, s: 5, L: 0.12 });
    m.caixa("prata", [6e-3, 0.13, 0.16], [0.151, 0.215, 0], { r: 3e-3, gi: false });
    for (const y of [0.245, 0.185]) m.em(0.154, y, 0, () => {
      m.cilindro("prata", 0.02, 0.012, { seg: 28, gi: false });
      m.caixa("preto_fosco", [5e-3, 0.014, 0.03], [0, 0, 0], { r: 2e-3, gi: false });
    }, [0, 0, -PI / 2]);
    m.caixa("prata", [0.05, 0.1, 0.03], [0.172, 0.09, 0], { r: 0.01, s: 3, gi: false });
  });
  m.em(x0 + 0.16, bt + 0.305, 1.96, () => m.revolve("oleo", [[0, 0], [0.034, 0], [0.036, 4e-3], [0.036, 0.13], [0.028, 0.17], [0.013, 0.2], [0.013, 0.225], [0, 0.226]], { seg: 28, gi: false }));
  m.em(-0.215, 0, 1.175, () => {
    m.revolve("inox", [[0, 8e-3], [0.098, 8e-3], [0.1, 0.014], [0.104, 0.345]], { seg: 52, gs: 12 });
    m.revolve("preto_liso", [[0.104, 0.345], [0.109, 0.348], [0.109, 0.366], [0.102, 0.374], [0, 0.376]], { seg: 52, gs: 12 });
    m.caixa("preto_liso", [0.012, 0.34, 0.03], [0.1015, 0.18, 0.03], { r: 3e-3, gi: false });
  });
  m.em(-0.33, 0, 1.9, () => {
    m.revolve("inox", [[0, 8e-3], [0.128, 8e-3], [0.131, 0.014], [0.131, 0.235]], { seg: 56, gs: 12 });
    m.revolve("preto_liso", [[0.131, 0.235], [0.135, 0.238], [0.135, 0.262], [0.128, 0.285], [0.08, 0.297], [0, 0.3]], { seg: 56, gs: 12 });
  });
  trapo(m, "pano_verde", -0.6, 2e-3, 1.36, 0.42, 0.26, 0.035, 3, 0.35);
  m.em(-0.9, h - 4e-3, 1.9, () => m.caixa("branco_fosco", [0.24, 6e-3, 0.24], [0, 0, 0], { r: 2e-3, gi: false }));
  sobra(m, (x0 + x1) / 2, h - 0.03, 1.75, LV.coz);
  m.luz({ tipo: 0, g: 7, p: [(x0 + x1) / 2, h - 0.02, 1.9], u: [0.12, 0, 0], v: [0, 0, 0.12], n: [0, -1, 0], c: [0.9, 0.92, 1], area: 0.0576, r: 0.01 });
  return fechaCom(m, MV());
}
function banheiro() {
  const m = new Molde("ban");
  m.L = 0.2;
  const x0 = -1.745, x1 = -e, z0 = -1.05, z1 = 0.86, h = 2.5;
  caixa(m, [x0, 0, z0], [x1, h, z1], { piso: "piso", xa: "azulejo", za: "azulejo", zb: "azulejo", xb: null, L: 0.42 });
  comVao(m, "azulejo", x1 - 1e-3, z0, z1, S.P2.a, S.P2.b, S.P2.h + 0.04, h);
  m.em(-1.53, 0, 0.265, () => {
    m.revolve("louca", [[0, 0], [0.095, 0], [0.1, 0.01], [0.085, 0.05], [0.062, 0.2], [0.06, 0.5], [0.075, 0.66], [0.1, 0.72]], { seg: 40, gs: 12 });
    m.superficie("louca", (u, v2) => {
      const a = u * PI * 2, c = Math.cos(a), s = Math.sin(a), n = 2.6, k = Math.pow(Math.abs(c) ** n + Math.abs(s) ** n, -1 / n);
      const r = v2 < 0.45 ? 0.42 + 0.58 * Math.sin(v2 / 0.45 * PI / 2) : v2 < 0.62 ? 1 : v2 < 0.72 ? 1 - (v2 - 0.62) / 0.1 * 0.12 : 0.88 * (1 - (v2 - 0.72) / 0.28);
      const y = v2 < 0.45 ? 0.7 + 0.13 * (v2 / 0.45) ** 1.6 : v2 < 0.62 ? 0.83 + (v2 - 0.45) / 0.17 * 0.02 : v2 < 0.72 ? 0.85 : 0.85 - 0.1 * Math.sin((v2 - 0.72) / 0.28 * PI / 2);
      return [c * k * 0.2 * r, y, -s * k * 0.24 * r];
    }, { nu: 56, nv: 40, gu: 12, gv: 7, ciclo: true });
    m.em(-0.14, 0.85, 0, () => {
      m.cilindro("cromo", 0.018, 0.06, { gi: false, seg: 24 });
      m.tubo("cromo", [[0, 0.05, 0], [0.05, 0.065, 0], [0.1, 0.05, 0]], 0.01, { n: 18 });
    });
    m.caixa("amarelo", [0.05, 0.022, 0.1], [-0.1, 0.862, -0.14], { r: 6e-3, gi: false });
  });
  m.em(x0 + 4e-3, 1.642, 0.228, () => {
    m.caixa("branco_liso", [0.022, 0.375, 0.31], [0.011, 0, 0], { r: 7e-3, s: 3, L: 0.2 });
    m.face("espelho_mal", [0.0228, -0.158, 0.125], [0, 0, -0.25], [0, 0.316, 0], { nu: 2, nv: 2 });
  });
  const xb = -0.98, zb = -0.316, yh = 1.92;
  for (const [c, l, q] of [[[(x0 + xb) / 2, zb], xb - x0, 0], [[xb, (z0 + zb) / 2], zb - z0, 1]]) m.em(c[0], 0, c[1], () => {
    m.caixa("granito", [l + 0.05, 0.05, 0.075], [0, 0.025, 0], { r: 4e-3, L: 0.3 });
    m.caixa("alum_nat", [l + 0.02, 0.055, 0.045], [0, yh, 0], { r: 0.018, s: 3, L: 0.3 });
    m.caixa("alum_nat", [l, 0.018, 0.03], [0, 0.058, 0], { r: 3e-3, gi: false });
    for (const k of [0, 1]) {
      m.face("vidro_box", [-l / 2 + (k ? l * 0.42 : 0), 0.065, k ? 0.01 : -0.01], [l * 0.58, 0, 0], [0, yh - 0.09, 0], { gi: false, nu: 1, nv: 1 });
    }
    for (const x of [-l / 2 + 0.01, l / 2 - 0.01, l * 0.08]) m.caixa("alum_nat", [0.022, yh - 0.08, 0.022], [x, yh / 2 + 0.03, 0], { r: 3e-3, gi: false });
  }, [0, q * PI / 2, 0]);
  m.em(x0 + 0.05, 2.05, -0.7, () => {
    m.tubo("cromo", [[0, 0, 0], [0.14, 0.03, 0], [0.22, -0.02, 0]], 0.01, { n: 16 });
    m.em(0.22, -0.05, 0, () => m.revolve("branco_liso", [[0, -0.03], [0.07, -0.03], [0.075, -0.02], [0.04, 0.03], [0, 0.035]], { seg: 30, gi: false }));
  });
  m.em(x0 + 0.02, 1.5, -0.09, () => {
    m.caixa("branco_liso", [0.04, 0.085, 0.2], [0, 0, 0], { r: 8e-3, s: 3, gi: false });
    m.caixa("preto_brilho", [2e-3, 0.034, 0.055], [0.0205, 0.012, -0.06], { r: 8e-4, gi: false });
  });
  m.caixa("tap_azul", [0.42, 0.014, 0.5], [-1.07, 8e-3, 0.165], { r: 6e-3, L: 0.25 });
  m.em(-0.45, 3e-3, 0.2, () => {
    const f3 = retangulo(0.6, 0.4, 0.19);
    m.extrude("tap_cinza", f3, 8e-3, { b: 3e-3, L: 0.25 });
  }, [-PI / 2, 0, 0]);
  sobra(m, -0.95, h - 0.03, 0.25, LV.ban);
  m.luz({ tipo: 0, g: 7, p: [(x0 + x1) / 2, h - 0.02, 0.45], u: [0.1, 0, 0], v: [0, 0, 0.1], n: [0, -1, 0], c: [0.45, 0.47, 0.5], area: 0.04, r: 0.01 });
  return fechaCom(m, MV());
}
function quarto() {
  const m = new Molde("qua");
  m.L = 0.24;
  const x0 = 0.17, x1 = 3.13, z0 = -e - 2.9, z1 = -e, h = 2.55;
  caixa(m, [x0, 0, z0], [x1, h, z1], { piso: "piso", xa: "par", xb: "par", za: "azul_marinho", zb: null, L: 0.45 });
  {
    const f3 = (a, b, y0, y1) => b - a > 0.02 && m.face("par", [b, y0, z1 - 1e-3], [a - b, 0, 0], [0, y1 - y0, 0], { L: 0.45 });
    f3(x0, S.P1.a, 0, h);
    f3(S.P1.b, x1, 0, h);
    f3(S.P1.a, S.P1.b, S.P1.h + 0.04, h);
  }
  m.caixa("branco", [x1 - x0, 0.07, 0.05], [(x0 + x1) / 2, h - 0.035, z0 + 0.025], { r: 0.01, L: 0.5 });
  m.caixa("rodape", [0.01, 0.09, z1 - z0], [x0 + 5e-3, 0.045, (z0 + z1) / 2], { r: 1e-3, L: 0.5 });
  m.em(2, 0, z0 + 0.785, () => {
    m.caixa("madeira_preta", [1.02, 0.1, 1.94], [0, 0.3, 0], { r: 6e-3, L: 0.3 });
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.em(a * 0.46, 0, b * 0.92, () => m.cilindro("cromo", 0.016, 0.25, { gi: false, seg: 18 }));
    m.caixa("colchao", [0.98, 0.24, 1.88], [0, 0.47, 0], { r: 0.05, s: 4, L: 0.22 });
    m.caixa("lencol", [1.02, 0.07, 1.25], [0, 0.6, 0.28], { r: 0.03, s: 4, L: 0.22 });
    m.caixa("fronha", [0.62, 0.12, 0.38], [0, 0.64, -0.7], { r: 0.055, s: 5, L: 0.18 });
    m.caixa("madeira_preta", [1.04, 0.62, 0.05], [0, 0.62, -0.97], { r: 6e-3, L: 0.3 });
  }, [0, -Math.PI / 2, 0]);
  m.em(0.215, 0, -1.3, () => {
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.caixa("ferro", [0.03, 0.7, 0.03], [a * 0.193, 0.35, b * 0.424], { r: 2e-3, gi: false });
    m.caixa("carvalho", [0.42, 0.02, 0.88], [0, 0.7, 0], { r: 2e-3, L: 0.25 });
    for (const b of [-1, 1]) m.caixa("ferro", [0.4, 0.03, 0.03], [0, 0.045, b * 0.424], { r: 2e-3, gi: false });
    m.caixa("ferro", [0.42, 0.035, 0.88], [0, 0.675, 0], { r: 3e-3, gi: false });
    const cs = ["roupa1", "roupa3", "roupa2", "roupa1", "lencol", "roupa2", "roupa1", "lencol"];
    for (let k = 0; k < 8; k++) for (let i = 0; i < 2; i++) roupa(m, cs[(k + i * 3) % 8], (k % 3 - 1) * 0.02, 0.71 + k * 0.074, -0.21 + i * 0.42 + k % 2 * 0.03, 0.4 + 0.05 * (k % 2), 0.44, 0.105, k * 3.1 + i * 1.7, (k * 7 % 5 - 2) * 0.09);
    m.em(0, 0.012, 0.17, () => {
      m.superficie("sacola", (u, v2) => {
        const a = u * PI * 2, c = Math.cos(a), q = Math.sin(a), n = 3, k = Math.pow(Math.abs(c) ** n + Math.abs(q) ** n, -1 / n);
        const b = 1 + 0.1 * Math.sin(v2 * PI) + 0.12 * ruido(u * 7, v2 * 3, 4) - 0.35 * Math.max(0, v2 - 0.75);
        return [c * k * 0.155 * b, v2 * 0.42 + 0.03 * ruido(u * 6, v2 * 2, 2) * v2, -q * k * 0.12 * b];
      }, { nu: 60, nv: 24, gu: 8, gv: 4, ciclo: true, dupla: true });
      m.em(0.02, 0.13, 0.128, () => {
        m.caixa("branco_liso", [0.13, 0.012, 15e-4], [0, 0.02, 6e-3], { r: 5e-4, gi: false });
        m.caixa("branco_liso", [0.1, 0.012, 15e-4], [0, -0.012, 6e-3], { r: 5e-4, gi: false });
      }, [0, 0.05, 0]);
    });
  });
  m.em(x0 + 4e-3, 2.07, -1, () => m.caixa("branco_liso", [8e-3, 0.115, 0.075], [0, 0, 0], { r: 3e-3, gi: false }));
  m.em(x0 + 0.03, 0, z0 + 0.62, () => {
    m.caixa("mdf_preto", [0.04, 2.1, 0.05], [0, 1.05, -0.4], { r: 3e-3 });
    m.caixa("mdf_preto", [0.04, 2.1, 0.05], [0, 1.05, 0.4], { r: 3e-3 });
    for (let i = 0; i < 34; i++) m.em(0, 0.08 + i * 0.0595, 0, () => m.caixa("mdf_preto", [0.012, 0.055, 0.76], [0, 0, 0], { r: 2e-3, gi: i % 4 === 0, s: 1 }), [0, 0, 0.55]);
  });
  sobra(m, 0.95, h - 0.03, -1.1, LV.qua);
  m.luz({ tipo: 0, g: 7, p: [1.5, h - 0.02, -1.7], u: [0.12, 0, 0], v: [0, 0, 0.12], n: [0, -1, 0], c: [1.1, 1.06, 1], area: 0.0576, r: 0.01 });
  return fechaCom(m, MV());
}
function fora() {
  const m = new Molde("fora");
  m.L = 0.4;
  const x0 = -4.35, x1 = 3.17, z0 = D + e, z1 = D + e + 1.55, h = 2.7;
  m.plano("piso_cor", [x0, 0, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], { res: 0.12, uvm: (p2) => [p2[2] - z0, p2[0] - x0] });
  caixa(m, [x0, 0, z0], [x1, h, z1], { piso: null, teto: "gesso", xa: "bege_ext", xb: "bege_ext", zb: "bege_ext", za: null, L: 0.5 });
  m.caixa("rod_cor", [x1 - x0, 0.08, 0.01], [(x0 + x1) / 2, 0.04, z1 - 5e-3], { r: 1e-3, L: 0.5 });
  for (const [q, y] of [[0.075, 0.02], [0.045, 0.06]]) m.caixa("gesso", [x1 - x0, 0.04, q], [(x0 + x1) / 2, h - y, z1 - q / 2], { r: 6e-3, L: 0.5 });
  m.face("ceu_jan", [x1 - 4e-3, 1.24, z0 + 0.06], [0, 0, 1.43], [0, 1.18, 0], { gi: false, nu: 1, nv: 1 });
  for (let i = 0; i <= 4; i++) m.caixa("alum_nat", [0.03, 1.2, 0.03], [x1 - 0.02, 1.84, z0 + 0.06 + 1.43 * i / 4], { r: 2e-3, gi: false });
  for (const y of [1.24, 2.08, 2.44]) m.caixa("alum_nat", [0.03, 0.035, 1.46], [x1 - 0.02, y, z0 + 0.775], { r: 2e-3, gi: false });
  const lx = 1, lz = z0 + 0.775;
  m.em(lx, h, lz, () => {
    m.revolve("branco_liso", [[0, -0.052], [0.024, -0.05], [0.027, -0.026], [0.05, -0.016], [0.053, 0]], { seg: 40, gi: false });
    m.revolve("bulbo_cor", [[0, -0.172], [0.012, -0.171], [0.026, -0.162], [0.0335, -0.143], [0.031, -0.12], [0.021, -0.092], [0.0165, -0.05]], { seg: 36, gi: false });
  });
  m.luz({ tipo: 0, g: 7, p: [x1 - 0.05, 1.84, lz], u: [0, 0, 0.7], v: [0, 0.58, 0], n: [-1, 0, 0], c: [3.6, 3.9, 4.3], area: 1.62, r: 0.02 });
  m.luz({ tipo: 0, g: 13, p: [lx, h - 0.18, lz], u: [0.05, 0, 0], v: [0, 0, 0.05], n: [0, -1, 0], c: [26, 25.6, 25], area: 0.01, r: 0.03 });
  return fechaCom(m, MV());
}
var MV = () => ({ piso_cor: { tex: "cor_piso", esc: [0.6, 0.6], cor: "#8a6353", rug: 0.42, nor: 0.9, f0: 0.045, det: "madeira", detA: 0.35, piso: { l: [0.6, 0.6], o: [0.12, 0.05], tipo: 1, rejunte: 18e-4, cor: "#6a5c52", varia: 0.1 } }, rod_cor: { cor: "#4b352c", rug: 0.42, det: "madeira" }, ceu_jan: { cor: "#000", rug: 1, emi: "#cfe0ee", emiI: 2.2, grupo: 7 }, bulbo_cor: { cor: "#f6f4ee", rug: 0.35, emi: "#ffffff", emiI: 7, grupo: 13 }, piso: { ...MAT.piso, planar: 0 }, par: { cor: "#d9d6d0", rug: 0.9, det: "pintura" }, rodape: MAT.rodape, creme: { cor: "#ddd6bd", rug: 0.4, det: "plastico" }, ferrugem: { cor: "#7d4a28", rug: 0.9 }, vidro_forno: { cor: "#26282a", rug: 0.1, det: null, f0: 0.05 }, oleo: { cor: "#a8842a", rug: 0.12, det: null, f0: 0.06 }, pano_verde: { cor: "#2f6f6a", rug: 0.95, det: "linho", pelo: 0.3, dupla: 1 }, pano_est: { cor: "#b9a06a", rug: 0.95, det: "linho", pelo: 0.3, dupla: 1 }, sacola: { cor: "#6f8a2a", rug: 0.35, det: "plastico", dupla: 1, f0: 0.05 }, esmalte: { cor: "#d9e1e8", rug: 0.22, det: "polido", f0: 0.05 }, plast_br: { cor: "#e9e7e0", rug: 0.4, det: "plastico" }, botijao: { cor: "#4f4f4b", rug: 0.5, det: "plastico", met: 0, f0: 0.06 }, prata: { cor: "#a9abad", rug: 0.3, det: "escovado", met: 1 }, granito_bege: { tex: "granito", cor: "#fff", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido" }, espelho_mal: { cor: "#c7cdcf", rug: 0.12, met: 1 }, tap_azul: { cor: "#141a2c", rug: 0.95, det: "veludo", pelo: 0.4 }, tap_cinza: { cor: "#4a4c4d", rug: 0.95, det: "veludo", pelo: 0.4 }, colchao: { cor: "#cfc9bd", rug: 0.92, det: "linho", pelo: 0.3 }, lencol: { cor: "#7a7466", rug: 0.93, det: "linho", pelo: 0.3, dupla: 1 }, fronha: { cor: "#d6d1c7", rug: 0.92, det: "linho", pelo: 0.3 }, roupa1: { cor: "#1c1e24", rug: 0.94, det: "linho", pelo: 0.3, dupla: 1 }, roupa2: { cor: "#6d6f72", rug: 0.94, det: "linho", pelo: 0.3, dupla: 1 }, roupa3: { cor: "#c9c7c1", rug: 0.94, det: "linho", pelo: 0.3, dupla: 1 }, bege_ext: { cor: "#e6d9bd", rug: 0.88, det: "pintura" }, piso_verm: { cor: "#6b2f20", rug: 0.35, det: "polido" } });

// v2/js/sala/aberturas.js
var PI2 = Math.PI;
var { D: D2, e: e2 } = S;
var cJ = (S.J.a + S.J.b) / 2;
var zJ = D2 + 0.07;
var xJ = janelaM.w / 2 - 0.028 - janelaM.fw / 2;
var POS = { p3q: [(S.P3.a + S.P3.b) / 2, 0, D2 + 0.05], janq: [cJ, S.J.y0, zJ], jan1: [cJ - xJ, S.J.y0, zJ + 0.013], jan2: [cJ + xJ, S.J.y0, zJ - 0.013] };
var ABRE = { P1: { nome: "Porta do quarto", max: 1.75, item: "fp1" }, P2: { nome: "Porta do banheiro", max: 1.66, item: "fp2" }, P3: { nome: "Porta de alumínio", max: 1.5, item: "p3f" }, post: { nome: "Vidro da porta", max: 1.3, item: "p3v" }, jan: { nome: "Janela", max: 1, item: "jan2" } };
var Aberturas = class {
  constructor(cena) {
    this.cena = cena;
    this.v = { P1: 0, P2: 0, P3: 0, post: 0, jan: 0 };
    this.t = { ...this.v };
    this.vel = { P1: 0, P2: 0, P3: 0, post: 0, jan: 0 };
    this.mex = /* @__PURE__ */ new Set();
    this.aoMudar = null;
  }
  // folhas, quadros e esquadrias a partir do modelo escolhido
  descreve(e3) {
    const M2 = e3.modelos || {};
    this.janX = cJ + xJ;
    return Object.keys(pecaPorta).map((k) => {
      const m = M2[DONO[k]] || { o: "atual", c: null };
      return { k, s: JSON.stringify(m), modo: 2, pos: POS[k], porta: true, faz: () => pecaPorta[k](m) };
    });
  }
  posiciona() {
    const g = (k) => this.cena.itens.get(k)?.g, v2 = this.v;
    let o;
    if (o = g("fp1")) {
      o.position.set(S.P1.a + 0.026, 0, -e2 + 4e-3);
      o.rotation.y = v2.P1 * ABRE.P1.max;
    }
    if (o = g("fp2")) {
      o.position.set(-e2 + 4e-3, 0, S.P2.b - 0.026);
      o.rotation.y = PI2 / 2 + v2.P2 * ABRE.P2.max;
    }
    if (o = g("p3f")) {
      const a = v2.P3 * ABRE.P3.max;
      o.position.set(S.P3.a + 0.038, 0, D2 + 0.034);
      o.rotation.y = a;
      const q = g("p3v");
      if (q) {
        const lx = P3M.q + 7e-3, lz = 4e-3, c = Math.cos(a), s = Math.sin(a);
        q.position.set(o.position.x + lx * c + lz * s, P3M.y0 + 3e-3, o.position.z - lx * s + lz * c);
        q.rotation.y = a + v2.post * ABRE.post.max;
      }
    }
    if (o = g("jan2")) o.position.x = this.janX - v2.jan * janelaM.curso;
  }
  // valor de 0 (fechado) a 1 (aberto)
  vai(k, x) {
    if (!(k in this.t)) return;
    this.t[k] = Math.max(0, Math.min(1, x));
    const its = k === "P3" ? ["p3f", "p3v"] : [ABRE[k].item];
    if (!this.mex.has(k)) {
      for (const i of its) if (![...this.mex].some((q) => (q === "P3" ? ["p3f", "p3v"] : [ABRE[q].item]).includes(i))) this.cena.comecaMov(i);
      this.mex.add(k);
    }
    if (!this.viva) {
      this.viva = (dt) => this.passo(dt);
      this.cena.anims.add(this.viva);
    }
    if (this.aoMudar) this.aoMudar(k, this.t[k]);
  }
  ja(o) {
    Object.assign(this.v, o);
    Object.assign(this.t, o);
    this.posiciona();
  }
  alterna(k) {
    this.vai(k, this.t[k] > 0.5 ? 0 : 1);
    return this.t[k] > 0.5;
  }
  passo(dt) {
    const n = Math.max(3, Math.ceil(dt / 0.015));
    for (const k of [...this.mex]) {
      const w = k === "jan" ? 5.2 : 4.2, z = 0.92;
      for (let i = 0; i < n; i++) {
        const h = dt / n, a = w * w * (this.t[k] - this.v[k]) - 2 * z * w * this.vel[k];
        this.vel[k] += a * h;
        this.v[k] += this.vel[k] * h;
      }
      if (this.v[k] < 0) {
        this.v[k] = 0;
        this.vel[k] *= -0.12;
      }
      if (Math.abs(this.t[k] - this.v[k]) < 12e-4 && Math.abs(this.vel[k]) < 4e-3) {
        this.v[k] = this.t[k];
        this.vel[k] = 0;
        this.mex.delete(k);
        for (const i of k === "P3" ? ["p3f", "p3v"] : [ABRE[k].item]) if (![...this.mex].some((q) => (q === "P3" ? ["p3f", "p3v"] : [ABRE[q].item]).includes(i))) this.cena.fimMov(i);
      }
    }
    this.posiciona();
    if (!this.mex.size) {
      this.viva = null;
      return false;
    }
  }
  // quanto vento entra (0..1): janela, porta de alumínio e postigo
  get vento() {
    const v2 = this.v;
    return Math.min(1, v2.jan * 0.8 + v2.P3 * 0.9 + v2.post * 0.45);
  }
};

// v2/js/pecas/objetos.js
var PI3 = Math.PI;
var p = (cor, rug, o = {}) => ({ cor, rug, det: "plastico", detA: 0.5, f0: 0.045, ...o });
var M = { lar: p("#e8641c", 0.46), lar_base: p("#ea6a20", 0.62), alca: p("#1b1b1d", 0.5), aco_esc: { cor: "#b7b8b9", rug: 0.24, det: "escovado", met: 1 }, aco_int: { cor: "#8f9091", rug: 0.42, det: "polido", met: 1 }, cristal: { cor: "#e8eef6", rug: 0.05, vidro: 1, op: 0.16 }, azulado: { cor: "#7f8fe0", rug: 0.08, vidro: 1, op: 0.5 }, junta: p("#dfe3ea", 0.4, { op: 0.8 }), gaze: { cor: "#eeeeea", rug: 0.95, det: "linho", pelo: 0.6, dupla: 1 }, algodao: { cor: "#f0eee8", rug: 0.98, det: "laco", pelo: 0.9 }, amar: p("#e3bd1d", 0.4), amar_fr: p("#e2ac12", 0.3), azul: p("#1f63c8", 0.42), cobre_v: { cor: "#8a6236", rug: 0.4, met: 1, det: "escovado" }, papel: p("#e9ebee", 0.85, { f0: 0.03 }), preto: p("#141416", 0.42), preto_br: p("#0c0c0e", 0.12), cinza: p("#b9b5ac", 0.5), cinza_esc: p("#77746d", 0.45), verde_gr: p("#5fb224", 0.3), verde_esc: p("#2e7a3a", 0.3), roxo: p("#5b2f86", 0.24), dour: { cor: "#cfae6a", rug: 0.28, met: 1, det: "escovado" }, rot: p("#7cc41e", 0.55), lona: { cor: "#3b3a26", rug: 0.95, det: "linho", pelo: 0.3 }, lona2: { cor: "#23231a", rug: 0.95, det: "linho", pelo: 0.3 }, pagina: { cor: "#7fbfa0", rug: 0.8, det: "linho", detA: 0.7 }, branco: p("#e9e7e1", 0.42), aram: { cor: "#c9cacc", rug: 0.22, met: 1, det: "polido" }, vermelho: p("#b5474a", 0.6) };
var f = (m) => feito(m, M);
function caneca() {
  const m = new Molde("caneca"), r = 0.0445, h = 0.188;
  m.revolve("lar", [[r - 1e-3, 0.04], [r - 12e-4, 0.042], [r - 22e-4, 0.1], [r - 3e-3, h - 0.0175]], { seg: 96, gs: 16, L: 0.04 });
  m.revolve("aco_esc", [[r - 3e-3, h - 0.0175], [r - 24e-4, h - 0.0168], [r - 24e-4, h - 3e-3], [r - 31e-4, h - 8e-4], [r - 46e-4, h], [r - 6e-3, h - 1e-3], [r - 68e-4, h - 4e-3]], { seg: 96, gs: 16, L: 0.04 });
  m.revolve("aco_int", [[r - 68e-4, h - 4e-3], [r - 74e-4, h - 0.02], [r - 85e-4, 0.03], [r - 0.014, 0.018], [0, 0.016]], { seg: 72, gs: 14, L: 0.05 });
  m.revolve("lar_base", [[0, 8e-4], [r - 6e-3, 8e-4], [r - 25e-4, 16e-4], [r + 12e-4, 5e-3], [r + 28e-4, 0.011], [r + 3e-3, 0.029], [r + 22e-4, 0.0345], [r - 4e-4, 0.04]], { seg: 96, gs: 16, L: 0.04 });
  const C = [[r - 4e-3, 0.15, 0], [r + 0.01, 0.1535, 0], [r + 0.026, 0.1525, 0], [r + 0.0345, 0.146, 0], [r + 0.0375, 0.134, 0], [r + 0.036, 0.105, 0], [r + 0.0335, 0.078, 0], [r + 0.031, 0.066, 0], [r + 0.022, 0.0595, 0], [r + 9e-3, 0.06, 0], [r - 3e-3, 0.063, 0]], K = new CatmullRomCurve3(C.map((q) => new Vector3(...q)), false, "centripetal");
  varre(m, "alca", (v2) => K.getPoint(v2).toArray(), () => [0, 0, 1], (v2) => 98e-4 - 12e-4 * Math.sin(v2 * PI3), (v2) => 56e-4 + 18e-4 * Math.max(0, 1 - Math.min(v2, 1 - v2) * 9), { nu: 32, nv: 96, gu: 6, gv: 14, n: 5 });
  return f(m);
}
function tampaAcrilica() {
  const m = new Molde("tampa_ac"), r = 0.04;
  m.revolve("cristal", [[r - 6e-3, 2e-3], [r - 2e-3, 2e-3], [r - 2e-3, 0.018], [r + 2e-3, 0.019], [r + 3e-3, 0.022], [r + 2e-3, 0.0245], [r - 2e-3, 0.025], [r - 4e-3, 0.02], [0, 0.019]], { seg: 72 });
  m.revolve("junta", [[r - 2e-3, 9e-3], [r + 6e-4, 0.01], [r + 6e-4, 0.0125], [r - 2e-3, 0.0135]], { seg: 72, gi: false });
  m.em(-2e-3, 0.0205, 0, () => m.caixa("azulado", [0.02, 35e-4, 0.046], [0, 15e-4, 0], { r: 15e-4, gi: false }));
  m.revolve("azulado", [[r + 2e-3, 0.0195], [r + 34e-4, 0.022], [r + 24e-4, 0.0243]], { seg: 72, gi: false });
  return f(m);
}
function gaze() {
  const m = new Molde("gaze");
  const b = [[0, 0, 0.026, 0.018, 1], [-0.019, 6e-3, 0.016, 0.012, 2], [0.02, -4e-3, 0.018, 0.015, 3], [4e-3, 0.018, 0.013, 9e-3, 4]];
  for (const [x, z, r, h, s] of b) m.superficie("gaze", (u, v2) => {
    const a = u * PI3 * 2, e3 = v2 * PI3 * 0.5, k = 1 + 0.62 * ruido(Math.cos(a) * 2.2 + s * 9, v2 * 3.1, Math.sin(a) * 2.2) + 0.12 * ruido(a * 4, v2 * 9, s);
    return [x + Math.cos(a) * Math.cos(e3) * r * k, Math.max(6e-4, Math.sin(e3) * h * k), z - Math.sin(a) * Math.cos(e3) * r * k];
  }, { nu: 60, nv: 26, gu: 7, gv: 4, ciclo: true, esc: [0.12, 0.05] });
  m.tubo("amar", [[-0.016, 0.012, 0.01], [-8e-3, 0.017, 0.013], [0, 0.014, 0.016], [7e-3, 0.018, 0.012], [0.013, 0.013, 0.013]], 11e-4, { n: 40, lados: 8 });
  m.tubo("amar", [[-3e-3, 0.016, 0.013], [1e-3, 0.021, 0.012], [4e-3, 0.015, 0.017], [-1e-3, 0.012, 0.02], [-6e-3, 8e-3, 0.022]], 11e-4, { n: 36, lados: 8 });
  return f(m);
}
function moeda() {
  const m = new Molde("moeda");
  m.cilindro("cobre_v", 0.0125, 21e-4, { b: 4e-4, seg: 64 });
  m.revolve("cobre_v", [[0.0124, 2e-3], [0.0122, 25e-4], [0.0111, 25e-4], [0.0108, 21e-4]], { seg: 64, gi: false });
  m.em(0, 21e-4, 0, () => m.caixa("cobre_v", [7e-3, 4e-4, 9e-3], [0, 1e-4, 0], { r: 2e-4, gi: false }));
  return f(m);
}
function caneta() {
  const m = new Molde("caneta");
  m.em(0, 42e-4, 0, () => {
    m.revolve("cristal", [[38e-4, -0.07], [41e-4, -0.069], [41e-4, 0.052], [3e-3, 0.058]], { seg: 6, suave: 10, gi: false });
    m.revolve("branco", [[14e-4, -0.066], [14e-4, 0.056]], { seg: 12 });
    m.revolve("azul", [[0, -0.0745], [3e-3, -0.0742], [41e-4, -0.07], [41e-4, -0.064]], { seg: 20 });
    m.revolve("dour", [[3e-3, 0.056], [22e-4, 0.064], [6e-4, 0.071], [0, 0.0713]], { seg: 20 });
  }, [0, 0, -PI3 / 2]);
  return f(m);
}
function clipe() {
  const m = new Molde("clipe");
  m.tubo("aram", [[-0.01, 6e-4, 32e-4], [0.011, 6e-4, 34e-4], [0.0146, 6e-4, 0], [0.011, 6e-4, -34e-4], [-0.012, 6e-4, -36e-4], [-0.0158, 6e-4, -2e-4], [-0.012, 12e-4, 22e-4], [7e-3, 12e-4, 21e-4], [92e-4, 12e-4, 0], [7e-3, 12e-4, -21e-4], [-6e-3, 12e-4, -21e-4]], 48e-5, { n: 90, lados: 8 });
  return f(m);
}
function alicate() {
  const m = new Molde("alicate");
  for (const s of [-1, 1]) {
    m.tubo("amar", [[-0.085, 0.012, s * 0.02], [-0.05, 0.013, s * 0.023], [-0.015, 0.012, s * 0.014], [6e-3, 0.011, s * 4e-3]], (t) => 85e-4 - 2e-3 * Math.abs(t - 0.35), { n: 40, gi: true });
    m.esfera && m.em(-0.088, 0.012, s * 0.02, () => m.esfera(s > 0 ? "azul" : "preto", 98e-4, { seg: 28, gi: false }));
  }
  m.em(0.016, 0.011, 0, () => m.caixa("aco_int", [0.026, 0.012, 0.02], [0, 0, 0], { r: 3e-3 }));
  m.em(0.045, 0.011, 0, () => m.caixa("aco_int", [0.036, 0.01, 0.012], [0, 0, 0], { r: 3e-3, gi: false }));
  return f(m);
}
function chaveFenda() {
  const m = new Molde("chave");
  m.em(0, 0.0145, 0, () => {
    m.revolve("azul", [[0, -0.052], [9e-3, -0.051], [0.0135, -0.045], [0.0142, -0.036], [0.0125, -0.028]], { seg: 40 });
    m.revolve("preto", [[0.0125, -0.028], [0.0132, -0.018], [0.0126, 0.018], [0.01, 0.034], [0.0108, 0.04], [8e-3, 0.045], [0, 0.0455]], { seg: 40 });
    m.revolve("aram", [[28e-4, 0.045], [28e-4, 0.125], [1e-3, 0.132], [0, 0.132]], { seg: 18, gi: false });
  }, [0, 0, -PI3 / 2]);
  return f(m);
}
function papeis() {
  const m = new Molde("papeis");
  for (let i = 0; i < 5; i++) {
    const s = i * 0.37;
    m.em(2e-3 * Math.sin(s * 7), 12e-4 + i * 11e-4, 2e-3 * Math.cos(s * 5), () => m.superficie("papel", (u, v2) => [(u - 0.5) * 0.105, 4e-3 * Math.pow(Math.max(0, u - 0.55), 2) * (i + 1) + 6e-4 * ruido(u * 5, v2 * 5, i), (0.5 - v2) * 0.075], { nu: 18, nv: 10, gu: 2, gv: 2, dupla: true, gi: i === 4 }), [0, s * 0.05 - 0.08, 0]);
  }
  return f(m);
}
function algodao() {
  const m = new Molde("algodao");
  m.superficie("algodao", (u, v2) => {
    const a = u * PI3 * 2, e3 = (v2 - 0.5) * PI3, c = Math.cos(e3), k = 1 + 0.34 * ruido(Math.cos(a) * c * 2 + 3, v2 * 4, Math.sin(a) * c * 2) + 0.13 * ruido(Math.cos(a) * c * 7, v2 * 11, Math.sin(a) * c * 7) + (u > 0.02 && u < 0.13 && v2 > 0.6 ? 0.35 * (v2 - 0.6) : 0);
    return [Math.cos(a) * c * 0.03 * k, Math.max(5e-4, 0.018 + Math.sin(e3) * 0.02 * k), -Math.sin(a) * c * 0.024 * k];
  }, { nu: 90, nv: 50, gu: 8, gv: 6, ciclo: true, esc: [0.18, 0.08] });
  return f(m);
}
function caboBranco({ queda = 0.135, frente = 0.12 } = {}) {
  const m = new Molde("cabo_br");
  m.tubo("branco", [[-0.012, 0.022, 4e-3], [-0.02, 0.046, -4e-3], [-0.028, 0.03, -0.01], [-0.018, 0.01, 0.01], [-0.03, 4e-3, 0.05], [-0.052, 4e-3, frente - 0.012], [-0.058, -4e-3, frente + 6e-3], [-0.058, -queda * 0.45, frente + 0.012], [-0.054, -queda * 0.8, frente + 0.01], [-0.046, -queda, frente + 0.012]], 21e-4, { n: 140, lados: 12 });
  m.em(-0.044, -queda - 0.012, frente + 0.012, () => {
    m.caixa("branco", [68e-4, 0.022, 58e-4], [0, 0, 0], { r: 16e-4, gi: false });
    m.caixa("aram", [58e-4, 8e-3, 22e-4], [0, -0.0145, 0], { r: 8e-4, gi: false });
  }, [0, 0.2, 0.18]);
  return f(m);
}
function gimbal() {
  const m = new Molde("gimbal");
  m.em(0, 0.0205, 0, () => {
    m.superficie("cinza", (u, v2) => {
      const a = u * PI3 * 2, x = -0.088 + 0.15 * v2, b = v2 < 0.02 || v2 > 0.985 ? 0.82 : 1, w = (0.0195 - 2e-3 * Math.sin(v2 * PI3) + (v2 > 0.68 ? 45e-4 * Math.sin((v2 - 0.68) / 0.32 * PI3 / 2) : 0)) * b, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.abs(c) ** 3 + Math.abs(s) ** 3, -1 / 3);
      return [x, -c * k * w, s * k * w * 0.92];
    }, { nu: 48, nv: 60, gu: 8, gv: 8, ciclo: true });
    for (const x of [-0.088, 0.062]) m.em(x, 0, 0, () => m.cilindro("cinza_esc", 0.0172, 16e-4, { y: -8e-4, seg: 40, gi: false }), [0, 0, PI3 / 2]);
    const Z = 0.0205;
    m.em(0.028, 3e-3, Z, () => {
      m.cilindro("cinza_esc", 0.0112, 22e-4, { seg: 40, gi: false });
      m.cilindro("branco", 82e-4, 62e-4, { b: 16e-4, seg: 40, gi: false });
    }, [PI3 / 2, 0, 0]);
    for (const [x, y] of [[0.018, -0.0135], [0.031, -0.014]]) m.em(x, y, Z - 15e-4, () => m.cilindro("branco", 42e-4, 35e-4, { b: 1e-3, seg: 28, gi: false }), [PI3 / 2, 0, 0]);
    m.em(0.049, 1e-3, Z - 6e-4, () => m.caixa("preto_br", [9e-3, 0.026, 16e-4], [0, 0, 0], { r: 7e-4, gi: false }));
    m.em(0.03, 0.0225, 0, () => {
      m.cilindro("branco", 78e-4, 78e-4, { b: 1e-3, seg: 36, gi: false });
      m.cilindro("vermelho", 805e-5, 1e-3, { y: 45e-4, seg: 36, gi: false });
    });
    m.em(0.084, 0, 0, () => {
      m.cilindro("cinza", 0.0235, 0.036, { y: -0.018, b: 3e-3, seg: 56 });
      m.cilindro("cinza_esc", 0.0237, 14e-4, { y: 4e-3, seg: 56, gi: false });
    }, [0, 0, PI3 / 2]);
    m.tubo("cinza", [[0.092, 0.016, -4e-3], [0.09, 0.034, -4e-3], [0.098, 0.046, -2e-3], [0.116, 0.047, 0]], 88e-4, { n: 36, gi: true });
    m.em(0.118, 0.034, 0, () => m.cilindro("cinza", 0.0138, 0.03, { y: -4e-3, b: 3e-3, seg: 44 }));
    m.cilindro && m.em(0.121, 0.045, 0.012, () => m.cilindro("preto", 42e-4, 0.012, { b: 1e-3, seg: 24, gi: false }), [PI3 / 2, 0, 0]);
  });
  return f(m);
}
function borrifador() {
  const m = new Molde("borrif");
  m.revolve("verde_liq", [[0, 2e-3], [0.019, 2e-3], [0.0225, 6e-3], [0.0225, 0.074], [0, 0.0745]], { seg: 44, gi: false });
  m.revolve("cristal", [[0, 0], [0.021, 0], [0.024, 4e-3], [0.024, 0.076], [0.021, 0.086], [0.011, 0.093]], { seg: 56, L: 0.05 });
  m.revolve("branco", [[0.0125, 0.09], [0.0132, 0.091], [0.0132, 0.103], [0.0118, 0.1035], [0.0118, 0.118], [0.0105, 0.1195], [0, 0.1195]], { seg: 44, L: 0.05 });
  m.superficie("rot", (u, v2) => {
    const a = (u - 0.5) * 1.9;
    return [Math.sin(a) * 0.0243, 0.018 + v2 * 0.045, Math.cos(a) * 0.0243];
  }, { nu: 24, nv: 2, gu: 3, gv: 1, gi: false });
  return feito(m, { ...M, verde_liq: { cor: "#2f7a35", rug: 0.05, vidro: 1, op: 0.45 } });
}
function livroEstojo() {
  const m = new Molde("livro"), w = 0.168, h = 0.052, d = 0.125, R = alea(4);
  m.superficie("pagina", (u, v2) => {
    const t = 7e-4 * Math.sin(v2 * 190) + 12e-4 * ruido(u * 9, v2 * 30);
    return [(u - 0.5) * (w - 0.03), 8e-3 + v2 * (h - 0.02) + 4e-3 * Math.sin(u * PI3) * (v2 - 0.4), d / 2 - 0.012 + t];
  }, { nu: 70, nv: 44, gu: 4, gv: 2, esc: [0.14, 0.035] });
  for (let i = 0; i < 8; i++) {
    const x = -0.058 + i * 0.0165, y = 0.013 + i % 3 * 9e-3;
    m.em(x, y, d / 2 - 0.0115, () => m.cilindro("lona2", 52e-4, 8e-4, { seg: 20, gi: false }), [PI3 / 2, 0, 0]);
  }
  const capa = (y0, s) => m.superficie("lona", (u, v2) => {
    const X = (u - 0.5) * w, Z = (0.5 - v2) * d, e3 = Math.min(u, 1 - u, v2, 1 - v2), q = Math.min(1, e3 * 9);
    return [X * (1 + 0.02 * ruido(v2 * 5, 2)), y0 + s * (55e-4 * Math.sqrt(q) + 35e-4 * ruido(u * 6, v2 * 6, s + 2)), Z];
  }, { nu: 44, nv: 36, gu: 5, gv: 4, dupla: true, esc: [0.2, 0.15] });
  capa(65e-4, -1);
  capa(h - 4e-3, 1);
  for (const x of [-1, 1]) m.superficie("lona", (u, v2) => [x * (w / 2 - 4e-3 + 4e-3 * Math.sin(v2 * PI3)), 5e-3 + v2 * (h - 0.01), (0.5 - u) * d * x], { nu: 20, nv: 14, gu: 3, gv: 2, dupla: true, esc: [0.12, 0.05] });
  const z = (pts, r) => m.tubo("lona2", pts, r, { n: 80, lados: 10 });
  z([[-w / 2, 0.044, d / 2 - 0.02], [-0.07, 0.04, d / 2 - 2e-3], [-0.02, 0.028, d / 2 + 4e-3], [0.035, 0.026, d / 2 + 4e-3], [0.074, 0.04, d / 2 - 2e-3], [w / 2, 0.046, d / 2 - 0.022]], 32e-4);
  z([[-w / 2 + 4e-3, 8e-3, d / 2 - 6e-3], [0, 65e-4, d / 2 + 1e-3], [w / 2 - 4e-3, 9e-3, d / 2 - 6e-3]], 3e-3);
  m.em(4e-3, 5e-3, d / 2 + 4e-3, () => {
    const s = retangulo(0.013, 9e-3, 2e-3);
    furo(s, 0, 0, 8e-3, 5e-3, 1e-3);
    m.extrude("dour", s, 18e-4, { b: 4e-4, gi: false });
  });
  return f(m);
}
function notebookFechado() {
  const m = new Molde("note"), w = 0.34, d = 0.235;
  m.caixa("preto", [w, 0.017, d], [0, 0.0125, 0], { r: 6e-3, s: 4, L: 0.09 });
  m.caixa("preto_br", [w - 4e-3, 85e-4, d - 6e-3], [0, 0.0258, 0], { r: 42e-4, s: 4, L: 0.09 });
  m.caixa("aram", [0.014, 32e-4, 12e-4], [-w / 2 + 0.032, 0.013, d / 2], { r: 4e-4, gi: false });
  for (const z of [0.05, 0.075]) m.em(-w / 2 - 2e-4, 0.0125, z, () => {
    m.caixa("aram", [8e-4, 58e-4, 0.0135], [0, 0, 0], { r: 3e-4, gi: false });
    m.caixa("preto_br", [1e-3, 34e-4, 0.0112], [0, 3e-4, 0], { r: 2e-4, gi: false });
  });
  for (const x of [-0.13, 0.13]) for (const z of [-0.09, 0.09]) m.em(x, 0, z, () => m.cilindro("preto", 8e-3, 45e-4, { seg: 20, gi: false }));
  return f(m);
}
function bisnaga(cor = "verde_gr", { h = 0.165, w = 0.052, nome = "GRANADO", sub = "creme" } = {}) {
  const m = new Molde("bisnaga"), c = 0.022;
  m.revolve(cor, [[0, 0], [0.0165, 0], [0.0175, 15e-4], [0.0168, c]], { seg: 48, L: 0.05 });
  m.superficie(cor, (u, v2) => {
    const a = u * PI3 * 2, t = Math.pow(v2, 1.25), rx = 0.0205 + (w / 2 - 0.0205) * t, rz = 0.0205 * (1 - t) + 11e-4;
    return [Math.cos(a) * rx, c + 5e-4 + v2 * (h - c), -Math.sin(a) * rz];
  }, { nu: 64, nv: 40, gu: 8, gv: 4, ciclo: true });
  m.caixa(cor, [w, 0.011, 21e-4], [0, h - 45e-4, 0], { r: 6e-4, gi: false });
  for (const [t, q, y] of [[nome, 58e-4, 0.095], [sub, 36e-4, 0.083]]) {
    const k = Math.pow((y - c) / (h - c), 1.25);
    rotula(m, "papel", t, q, [0.0205 + (w / 2 - 0.0205) * k, 0.0205 * (1 - k) + 11e-4], y, { inc: -0.15 });
  }
  m.em(-6e-3, 0.075, 0.0165, () => m.caixa("papel", [9e-3, 9e-3, 3e-4], [0, 0, 0], { r: 1e-4, gi: false }), [-0.09, 0, 0]);
  return f(m);
}
function frascoCurvo({ cor = "roxo", tampa = "roxo", h = 0.23, w = 0.068, d = 0.036 } = {}) {
  const m = new Molde("frasco"), ht = 0.036, hb = h - ht;
  m.superficie(cor, (u, v2) => {
    const a = u * PI3 * 2, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.abs(c) ** 2.6 + Math.abs(s) ** 2.6, -1 / 2.6);
    let q = v2 < 0.04 ? 0.86 + 0.14 * Math.sqrt(v2 / 0.04) : 1 - 0.13 * Math.sin(Math.min(1, v2 / 0.8) * PI3);
    const t = v2 > 0.8 ? Math.pow((v2 - 0.8) / 0.2, 1.5) : 0;
    const x = w / 2 * q * (1 - t) + 0.0145 * t, z = d / 2 * (0.92 + 0.08 * q) * (1 - t) + 0.0145 * t;
    return [c * k * x + 4e-3 * Math.sin(v2 * PI3 * 1.6) * (1 - t), v2 * hb, -s * k * z];
  }, { nu: 72, nv: 60, gu: 10, gv: 6, ciclo: true });
  rotula(m, "papel", "monange", 92e-4, [w / 2 * 0.88, d / 2 * 0.992, 2.6], hb * 0.5, { cx: 24e-4 });
  rotula(m, "papel", "hidratante", 4e-3, [w / 2 * 0.87, d / 2 * 0.992, 2.6], hb * 0.42, { cx: 34e-4 });
  m.cilindro(cor, w * 0.36, 2e-3, { gi: false });
  m.revolve(tampa, [[0.015, hb - 1e-3], [0.0156, hb], [0.0148, h - 4e-3], [0.0135, h - 1e-3], [0, h]], { seg: 48, L: 0.04 });
  return f(m);
}
function amarelo() {
  const m = new Molde("fr_am");
  m.revolve("amar_fr", [[0, 0], [0.022, 0], [0.0245, 3e-3], [0.0245, 0.112], [0.0225, 0.122], [0.0135, 0.128]], { seg: 64, L: 0.05 });
  rotula(m, "preto", "SALON LINE", 58e-4, [0.0245], 0.103);
  m.revolve("branco", [[0.014, 0.126], [0.014, 0.146], [0.0128, 0.149], [0, 0.1495]], { seg: 48, L: 0.05 });
  for (const [y, l] of [[0.034, 0.6], [0.051, 0.5], [0.068, 0.64], [0.085, 0.42]]) m.superficie("preto", (u, v2) => {
    const a = (u - 0.5) * l * 2;
    return [Math.sin(a) * 0.0247, y + v2 * 95e-4, Math.cos(a) * 0.0247];
  }, { nu: 16, nv: 1, gu: 1, gv: 1, gi: false });
  return f(m);
}
function contaGotas() {
  const m = new Molde("conta");
  m.revolve("preto_br", [[0, 0], [0.015, 0], [0.0168, 2e-3], [0.0168, 0.056], [0.013, 0.063], [85e-4, 0.066]], { seg: 52, L: 0.05 });
  m.superficie("rot", (u, v2) => {
    const a = (u - 0.5) * 4.6;
    return [Math.sin(a) * 0.01695, 8e-3 + v2 * 0.042, Math.cos(a) * 0.01695];
  }, { nu: 48, nv: 1, gu: 5, gv: 1 });
  for (const [y, l] of [[0.037, 0.5], [0.031, 0.42]]) m.superficie("papel", (u, v2) => {
    const a = (u - 0.55) * l * 2;
    return [Math.sin(a) * 0.0171, y + v2 * 28e-4, Math.cos(a) * 0.0171];
  }, { nu: 10, nv: 1, gu: 1, gv: 1, gi: false });
  rotula(m, "papel", "PHEBO", 52e-4, [0.01695], 0.045);
  m.revolve("preto", [[0.01, 0.064], [0.0106, 0.065], [0.0106, 0.08], [85e-4, 0.081], [72e-4, 0.084], [66e-4, 0.1], [45e-4, 0.106], [0, 0.1075]], { seg: 40 });
  return f(m);
}
function tampaDourada() {
  const m = new Molde("perf");
  m.em(0, 0.0225, 0, () => {
    m.revolve("preto_br", [[0, -0.026], [0.02, -0.026], [0.0215, -0.024], [0.0215, 0.022]], { seg: 56, L: 0.05 });
    m.revolve("dour", [[0.0215, 0.022], [0.0222, 0.0225], [0.0222, 0.0275], [0.02, 0.029], [0.0185, 0.0282], [0, 0.0278]], { seg: 56, gi: false });
  }, [PI3 / 2, 0, 0]);
  escreve(m, "preto", "NATURA", 5e-3, [0, 0.0225, 0.0279]);
  return f(m);
}
function powerbank() {
  const m = new Molde("pb");
  m.caixa("preto", [0.069, 0.148, 0.027], [0, 0.074, 0], { r: 85e-4, s: 5, L: 0.05 });
  m.em(0, 0.105, 0.0136, () => m.revolve("aram", [[0.0258, 0], [0.0256, 4e-4], [0.024, 4e-4], [0.0238, 0]], { seg: 80, gi: false }), [PI3 / 2, 0, 0]);
  for (const y of [0.11, 0.104]) m.caixa("cinza_esc", [0.018, 12e-4, 3e-4], [0, y, 0.0136], { r: 1e-4, gi: false });
  escreve(m, "papel", "i2GO", 85e-4, [0, 0.04, 0.0136]);
  return f(m);
}
var OBJETOS = ({ X0 = 1.205, yb = 0.9565, yn = 0.8225, yp = 1.907 } = {}) => {
  const B = (id, fn, x, z, r = 0) => [id, fn, { pos: [x, yb, z], rot: r }], N2 = (id, fn, x, z, r = 0) => [id, fn, { pos: [x, yn, z], rot: r }], P = (id, fn, x, z, r = 0) => [id, fn, { pos: [x, yp, z], rot: r }];
  return [
    B("caneca", caneca, X0 + 0.19, 0.205, -0.12),
    B("gaze", gaze, X0 + 0.395, 0.185, 0.4),
    B("moeda", moeda, X0 + 0.33, 0.278),
    B("caneta", caneta, X0 + 0.115, 0.085, -0.1),
    B("clipe", clipe, X0 + 0.085, 0.17, 0.55),
    B("pote", tampaAcrilica, 2.31, 0.205, 0.3),
    N2("alicate", alicate, X0 + 0.135, 0.2, 0.12),
    N2("chave", chaveFenda, X0 + 0.165, 0.235, 2.6),
    N2("papeis", papeis, X0 + 0.145, 0.215, 0.35),
    N2("algodao", algodao, X0 + 0.255, 0.195, 0.3),
    N2("cabo_br", caboBranco, X0 + 0.255, 0.195),
    N2("gimbal", gimbal, X0 + 0.39, 0.2, 0.03),
    N2("borrif", borrifador, X0 + 0.5, 0.14, 0.25),
    N2("livro", livroEstojo, 2.286, 0.175, 0.04),
    N2("note", notebookFechado, 2.625, 0.165, -0.03),
    P("tubo1", () => bisnaga("verde_esc"), 1.222, 0.092, 0.1),
    P("tubo2", () => bisnaga("verde_gr", { h: 0.158, nome: "Skala", sub: "babosa" }), 1.268, 0.102, -0.18),
    P("frasco1", () => frascoCurvo(), 1.334, 0.09, 0.05),
    P("frasco2", amarelo, 1.391, 0.1, -0.25),
    P("perf", tampaDourada, 1.452, 0.105, 0.1),
    P("pb", powerbank, 1.514, 0.085, -0.1),
    P("conta", contaGotas, 1.573, 0.108, 0.1)
  ];
};

// v2/js/sala/medidas.js
var MED = {
  "painel": [[1.8, 1.299, 0.304], [0, 1.405, 0.164]],
  "tom_painel": [[0.117, 0.117, 0.055], [0, 0, 0.027]],
  "tom_quebrada": [[0.125, 0.125, 0.019], [0, 0, 4e-3]],
  "cx_dir": [[0.104, 0.319, 0.024], [2e-3, -0.106, 0.011]],
  "tom_jan": [[0.077, 0.117, 0.015], [0, 0, 7e-3]],
  "interruptor": [[0.077, 0.117, 0.019], [0, 0, 9e-3]],
  "quadro": [[0.376, 0.362, 0.028], [0, 0, 0.014]],
  "tapete": [[2.083, 0.048, 2.352], [-1e-3, 0.028, 4e-3]],
  "sofa": [[1.217, 0.861, 1.135], [0.047, 0.429, -0.108]],
  "cadeira": [[0.672, 0.929, 0.648], [0, 0.465, -3e-3]],
  "mesa": [[0.69, 0.7, 0.56], [0, 0.35, 0]],
  "espelho": [[0.202, 1.023, 2.155], [-0.088, 0.51, 1.076]],
  "vent1": [[0.47, 0.7, 0.4], [0, 0, 0]],
  "vent2": [[0.345, 0.543, 0.3], [0, 0, 0]],
  "caneca": [[0.135, 0.187, 0.095], [0.02, 0.094, 0]],
  "gaze": [[0.085, 0.025, 0.071], [1e-3, 0.013, 4e-3]],
  "moeda": [[0.025, 2e-3, 0.025], [0, 1e-3, 0]],
  "caneta": [[0.146, 8e-3, 8e-3], [-2e-3, 4e-3, 0]],
  "clipe": [[0.031, 2e-3, 8e-3], [-1e-3, 1e-3, 0]],
  "pote": [[0.087, 0.023, 0.087], [0, 0.014, 0]],
  "alicate": [[0.161, 0.02, 0.063], [-0.017, 0.012, 0]],
  "chave": [[0.184, 0.028, 0.028], [0.04, 0.014, 0]],
  "papeis": [[0.112, 0.01, 0.085], [0, 5e-3, 1e-3]],
  "algodao": [[0.063, 0.047, 0.054], [-4e-3, 0.024, -2e-3]],
  "cabo_br": [[0.051, 0.214, 0.148], [-0.035, -0.059, 0.061]],
  "gimbal": [[0.221, 0.084, 0.05], [0.021, 0.039, 1e-3]],
  "borrif": [[0.048, 0.119, 0.048], [0, 0.06, 0]],
  "livro": [[0.173, 0.059, 0.133], [0, 0.027, 4e-3]],
  "note": [[0.341, 0.03, 0.236], [0, 0.015, 0]],
  "tubo1": [[0.052, 0.166, 0.043], [0, 0.083, 0]],
  "tubo2": [[0.052, 0.159, 0.043], [0, 0.079, 0]],
  "frasco1": [[0.071, 0.23, 0.049], [-1e-3, 0.115, 0]],
  "frasco2": [[0.049, 0.149, 0.049], [0, 0.075, 0]],
  "perf": [[0.044, 0.044, 0.055], [0, 0.023, 1e-3]],
  "pb": [[0.069, 0.148, 0.028], [0, 0.074, 0]],
  "conta": [[0.034, 0.108, 0.034], [0, 0.054, 0]],
  "lata": [[0.066, 0.12, 0.066], [0, 0.062, 0]],
  "cabo2": [[0.278, 0.03, 0.174], [6e-3, 0.015, 0.015]],
  "toalha": [[0.408, 0.091, 0.336], [0.015, 0.052, -0.01]],
  "bone": [[0.232, 0.105, 0.274], [0, 0.054, 0.034]],
  "blusa": [[0.228, 0.049, 0.164], [-3e-3, 0.03, -6e-3]],
  "tenis1": [[0.113, 0.109, 0.285], [0.01, 0.055, 0]],
  "tenis2": [[0.113, 0.109, 0.285], [-0.01, 0.055, 0]],
  "regua": [[0.099, 0.039, 0.106], [2e-3, 0.019, 0.018]],
  "cabo_porta": [[0.256, 0.018, 0.628], [0.725, 9e-3, 0.013]],
  "cabo_v1": [[0.306, 0.018, 0.599], [0.709, 8e-3, 0.656]],
  "cabo_v2": [[0.184, 0.038, 0.33], [0.929, 0.018, 0.539]],
  "vassoura": [[0.296, 1.406, 0.096], [-0.024, 0.689, 0]],
  "pa": [[0.27, 1.193, 0.283], [0, 0.603, -0.021]],
  "deterg": [[0.068, 0.196, 0.052], [0, 0.098, 0]],
  "fio_vent": [[0.038, 0.438, 0.374], [1.735, 0.222, 0.214]],
  "luzinhas": [[1.614, 0.164, 0.044], [2.041, 0.72, 0.024]],
  "luz_ctrl": [[0.49, 0.529, 0.039], [1.477, 0.556, 0.032]]
};

// v2/js/sala/hoje.js
var PI4 = Math.PI;
var xp = S.painel.x;
function caixaAberta() {
  const m = new Molde("cx");
  const f3 = retangulo(0.125, 0.125, 4e-3);
  furo(f3, 0.012, -4e-3, 0.056, 0.05, 0.018);
  m.extrude("remendo", f3, 3e-3, { b: 8e-4, L: 0.05 });
  m.em(0.012, -4e-3, 6e-4, () => m.face("fundo_preto", [-0.03, -0.027, 0], [0.06, 0, 0], [0, 0.054, 0], { nu: 1, nv: 1 }));
  for (const [x, y, r] of [[-0.01, -0.026, 0.5], [0.02, -0.024, -0.3], [0.032, -0.012, 0.9]]) m.em(x + 6e-3, y + 4e-3, 18e-4, () => m.caixa("duto", [0.026, 0.013, 16e-4], [0, 0, 0], { r: 6e-4, gi: false }), [0.2, 0.1, r]);
  m.em(0.012, 4e-3, 2e-3, () => m.tubo("duto", [[0, 0, -2e-3], [3e-3, 4e-3, 3e-3], [0.012, 2e-3, 4e-3]], 8e-3, { n: 10, lados: 12 }));
  return feito(m, { remendo: { cor: "#8f9699", rug: 0.8, det: "cimento" }, duto: { cor: "#c8a43a", rug: 0.5, det: "plastico" } });
}
var fio = (id, mat, pts, r = 34e-4, n = 90) => {
  const m = new Molde(id);
  m.tubo(mat, pts, r, { n, lados: 10 });
  return feito(m);
};
var LISTA = () => [
  ["painel", () => painelAtual(), { pos: [xp, 0, 0] }],
  ["tom_painel", () => tomada({ cols: 2, mods: ["T", "T", "T", "T"], plug: [0] }), { pos: [TOMADAS[0].x, TOMADAS[0].y, 0] }],
  ["tom_quebrada", caixaAberta, { pos: [TOMADAS[1].x, TOMADAS[1].y, 0] }],
  ["cx_dir", caixaSemTampa, { pos: [S.W, TOMADAS[2].y, TOMADAS[2].z], rot: -PI4 / 2 }],
  ["tom_jan", () => tomada({ mods: ["T"] }), { pos: [TOMADAS[3].x, TOMADAS[3].y, S.D], rot: PI4 }],
  ["interruptor", () => tomada({ mods: ["I", "I", "I"] }), { pos: [S.interruptor.x, S.interruptor.y, S.D], rot: PI4 }],
  ["quadro", quadroVivo, { pos: [0, S.quadro.y, S.quadro.z], rot: PI4 / 2 }],
  ["tapete", () => tapeteFelpudo({ w: 1.95, d: 2.225 }), { pos: [1.93, 0, 1.278] }],
  ["sofa", () => sofaAtual(), { pos: [1.388, 0, 2.075], rot: -0.1 }],
  ["cadeira", () => cadeiraPlastica({ pilha: 2 }), { pos: [2.65, 0, 2.415], rot: -1.62 }],
  ["mesa", () => mesaPlastica({ w: 0.69, d: 0.56 }), { pos: [2.685, 0, 2.975] }],
  ["espelho", () => espelhoAtual({ l: 2.118, h: 1.03 }), { pos: [S.W - 4e-3, 0, 0.094] }],
  ["vent1", () => ventilador({ id: "vent1", d: 0.47, h: 0.7, cubo: "cromo", base: "hex", corPa: { cor: "#a4a7a9", rug: 0.28, det: "polido", f0: 0.05 } }), { pos: [0.792, 0, 1.108], rot: 0.73 }],
  ["vent2", () => ventilador({ id: "vent2", d: 0.345, h: 0.543, grade: "raios", incl: -0.3, cor: { cor: "#2b2d30", rug: 0.24, det: "polido", f0: 0.05 } }), { pos: [1.722, 0, 0.565], rot: -0.15 }],
  // objetos pequenos: posição relativa ao painel (X0 = ponta esquerda da bancada)
  ...OBJETOS({ X0: xp - 0.9 + 0.122, yb: 0.9715, yn: 0.8355, yp: 1.9375 }).map(([k, f3, o]) => {
    const d = { pote: 0.038, livro: 0.036, note: 0.04, tubo1: 0.028, tubo2: 0.029, frasco1: 0.029, frasco2: 0.029, perf: 0.028, pb: 0.027, conta: 0.039 }[k] || 0;
    return [k, f3, { ...o, pos: [o.pos[0] + d, o.pos[1], o.pos[2]] }];
  }),
  ["lata", () => lata(), { pos: [2.715, 0.7, 2.69] }],
  ["cabo2", () => carregador(), { pos: [2.59, 0.7, 2.88], rot: 2 }],
  ["toalha", () => amontoado({ w: 0.4, d: 0.36, alt: 0.085, s: 5 }), { pos: [1.33, 0.372, 1.93], rot: 0.5 }],
  ["bone", () => bone(), { pos: [1.72, 0.372, 2.03], rot: 2.5 }],
  ["blusa", () => amontoado({ w: 0.22, d: 0.17, alt: 0.045, s: 9, mat: MAT.brim }), { pos: [2.5, 0.7, 3.12], rot: 0.3 }],
  ["tenis1", () => tenis({ lado: 1 }), { pos: [2.905, 0, 2.335], rot: PI4 + 0.12 }],
  ["tenis2", () => tenis({ lado: -1 }), { pos: [2.79, 0, 2.355], rot: PI4 - 0.05 }],
  ["regua", () => regua(), { pos: [0.872, 0, 0.345], rot: 0.5 }],
  ["cabo_porta", () => caboTorcido("cabo_porta", [[0.85, 0.012, 0.325], [0.8, 2e-3, 0.27], [0.74, 2e-3, 0.2], [0.7, 2e-3, 0.1], [0.69, 0.01, -0.02], [0.68, 0.012, -0.12], [0.6, 2e-3, -0.3]]), {}],
  ["cabo_v1", () => fio("cabo_v1", "preto_fosco", [[0.86, 0.014, 0.36], [0.78, 36e-4, 0.47], [0.62, 36e-4, 0.56], [0.56, 36e-4, 0.45], [0.66, 75e-4, 0.36], [0.78, 36e-4, 0.42], [0.8, 36e-4, 0.62], [0.74, 36e-4, 0.82], [0.752, 0.01, 0.955]], 32e-4, 160), {}],
  ["cabo_v2", () => fio("cabo_v2", "preto_fosco", [[0.875, 0.014, 0.375], [0.9, 36e-4, 0.46], [0.84, 36e-4, 0.62], [0.93, 0.02, 0.7], [1.02, 0.034, 0.66]], 3e-3, 90), {}],
  ["vassoura", () => vassoura(), { pos: [0.19, 0, 2.385], rot: 0 }],
  ["pa", () => pazinha(), { pos: [0.18, 0, 2.48], rot: PI4 / 2 + 0.25 }],
  ["deterg", () => frasco({ cor: "verde_det", h: 0.2, w: 0.066, d: 0.05, tampa: "azul", ht: 0.035 }), { pos: [0.108, 0, 2.698], rot: 0.6 }],
  ["fio_vent", () => fio("fio_vent", "preto_fosco", [[1.728, 0.439, 0.03], [1.741, 0.37, 0.075], [1.751, 0.18, 0.07], [1.744, 0.05, 0.075], [1.73, 0.012, 0.12], [1.72, 0.01, 0.25], [1.72, 0.045, 0.4]]), {}],
  ["luzinhas", () => fioLuz([[1.235, 0.8, 0.045], [1.3, 0.742, 0.03], [1.52, 0.69, 0.01], [1.82, 0.664, 0.01], [2.1, 0.676, 0.01], [2.38, 0.69, 0.01], [2.62, 0.672, 0.01], [2.79, 0.715, 0.012], [2.845, 0.8, 0.045]]), {}],
  ["luz_ctrl", () => fio("luz_ctrl", "branco_fosco", [[1.235, 0.82, 0.05], [1.235, 0.67, 0.022], [1.255, 0.51, 0.016], [1.38, 0.385, 0.014], [1.575, 0.294, 0.014], [1.7, 0.345, 0.018], [1.72, 0.4, 0.028]], 16e-4), {}]
];
var PRESOS = ["tom_painel", "tom_quebrada", "cx_dir", "tom_jan", "interruptor", "quadro"];
var FIOS = { cabo_porta: "regua", cabo_v1: "vent1", cabo_v2: "regua", fio_vent: "vent2", luz_ctrl: "luzinhas", cabo_br: "algodao" };
var ob = (nome, x = {}) => ({ nome, classe: "decor", apoio: "mesa", troca: "objeto", ...x });
var N = {
  tapete: { nome: "Seu tapete felpudo preto", classe: "tapete", apoio: "tapete", troca: "tapete" },
  sofa: { nome: "Seu módulo de sofá cinza", classe: "sofa", apoio: "chao", troca: "sofa", gira: PI4, assento: 0.42, frente: 0.6, tampos: [{ y: 0.372, w: 1, d: 0.66, z: 0.13, livre: 0.4, macio: true }] },
  cadeira: { nome: "Suas 2 cadeiras empilhadas", classe: "cadeira", apoio: "chao", troca: "poltrona", assento: 0.47 },
  mesa: { nome: "Sua mesa plástica", classe: "mesa", apoio: "chao", troca: "mesa" },
  espelho: { nome: "Seu espelho", classe: "espelho", apoio: "chao", troca: "quadro", gira: PI4 / 2 },
  vent1: { nome: "Seu ventilador grande", classe: "ventilador", apoio: "chao", troca: "clima", W: 126, plug: 10, bocas: 1, cabo: 1.5 },
  vent2: { nome: "Seu ventilador pequeno", classe: "ventilador", apoio: "chao", troca: "clima", W: 60, plug: 10, bocas: 1, cabo: 1.4 },
  regua: { nome: "Seu benjamim", classe: "decor", apoio: "chao", troca: "objeto" },
  luzinhas: { nome: "Seu cordão de luzinhas", classe: "fita", apoio: "parede", troca: "led", lm: 60, K: 2700, W: 5, bocas: 0, preso: "painel" },
  vassoura: { nome: "Vassoura", classe: "decor", apoio: "chao", troca: "objeto" },
  pa: { nome: "Pá de lixo", classe: "decor", apoio: "chao", troca: "objeto" },
  deterg: { nome: "Detergente", classe: "decor", apoio: "chao", troca: "objeto" },
  toalha: ob("Toalha marrom", { classe: "manta", macio: true }),
  bone: ob("Boné", { macio: true }),
  blusa: ob("Pano preto", { macio: true }),
  tenis1: { nome: "Tênis (pé direito)", classe: "decor", apoio: "chao", troca: "objeto" },
  tenis2: { nome: "Tênis (pé esquerdo)", classe: "decor", apoio: "chao", troca: "objeto" },
  caneca: ob("Caneca"),
  gaze: ob("Rolo de gaze"),
  moeda: ob("Moeda"),
  caneta: ob("Caneta"),
  clipe: ob("Clipe"),
  pote: ob("Tampa acrílica"),
  alicate: ob("Alicate"),
  chave: ob("Chave de fenda"),
  papeis: ob("Papéis"),
  algodao: ob("Algodão"),
  gimbal: ob("Estabilizador de celular"),
  borrif: ob("Borrifador"),
  livro: ob("Livro com estojo"),
  note: ob("Notebook fechado"),
  tubo1: ob("Bisnaga"),
  tubo2: ob("Bisnaga"),
  frasco1: ob("Frasco"),
  frasco2: ob("Frasco"),
  perf: ob("Perfume"),
  pb: ob("Carregador portátil"),
  conta: ob("Conta-gotas"),
  lata: ob("Lata"),
  cabo2: ob("Carregador e cabo")
};
var CAT_ATUAL = {};
var ITENS = [];
var FIXOS = [];
for (const [k, f3, o] of LISTA()) {
  const p2 = o.pos || [0, 0, 0], r = o.rot || 0;
  if (k === "painel") continue;
  if (PRESOS.includes(k) || FIOS[k]) {
    FIXOS.push({ k, f: f3, pos: p2, rot: r, de: FIOS[k] || null });
    continue;
  }
  const n = N[k] || ob(k), [d, c] = MED[k] || [[0.3, 0.1, 0.3], [0, 0.05, 0]], g = n.gira || 0, lado = Math.abs(Math.sin(g)) > 0.5, par = n.apoio === "parede", C = [c[0], par ? c[1] : 0, par ? 0 : c[2]];
  CAT_ATUAL["at_" + k] = { kg: 1, cat: "meus", oculto: false, amb: ["sala"], estilos: [], txt: "É seu, medido nas fotos.", ...n, dim: lado ? [d[2], d[1], d[0]] : d, centro: C, faz: async () => f3() };
  const s = Math.sin(r), q = Math.cos(r);
  let y = r - g;
  if (y < -PI4) y += 2 * PI4;
  const it = { id: k, o: "at_" + k, x: +(p2[0] + C[0] * q + C[2] * s).toFixed(4), y: +(p2[1] + C[1]).toFixed(4), z: +(p2[2] - C[0] * s + C[2] * q).toFixed(4), r: y, real: true };
  if (n.apoio === "mesa") it.sobre = k === "lata" || k === "cabo2" || k === "blusa" ? "mesa" : k === "toalha" || k === "bone" ? "sofa" : "painel";
  if (n.preso) it.sobre = n.preso;
  if (/^vent/.test(k)) it.on = false;
  ITENS.push(it);
}

// v2/js/estilos.js
var ESTILOS = [
  { "id": "cinema", "nome": "Cinema em casa", "frase": "Tudo escuro em volta da tela: a imagem parece maior e o som não volta.", "estado": { "estilo": "cinema", "piso": { "o": "carpete", "c": null }, "paredes": { "fun": { "o": "preto", "c": null }, "dir": { "o": "grafite", "c": "#ece9e2" }, "tras": { "o": "grafite", "c": "#ece9e2" }, "esq": { "o": "grafite", "c": "#ece9e2" } }, "teto": { "o": "cinema", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "liso_led", "c": null, "led": null }, "cortina": { "o": "blackout", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": 1, "int": 1, "k": 3e3, "cor": null }, { "on": 1, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "sofa_retratil", "o": "sofa_retratil", "r": 3.142, "x": 2, "z": 2.5, "y": 0 }, { "id": "tv75", "o": "tv75", "r": 0, "x": 1.987, "z": 0.06, "par": "fun", "y": 1.36 }, { "id": "soundbar95", "o": "soundbar95", "r": 0, "x": 2, "y": 0.629, "z": 0.18, "sobre": "painel" }, { "id": "subwoofer", "o": "subwoofer", "r": 0, "x": 1.923, "z": 0.561, "y": 0 }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 0.65, "par": "dir", "y": 2.216 }, { "id": "lat_preta", "o": "lat_preta", "r": -1.571, "x": 2.82, "z": 0.6, "y": 0 }, { "id": "assistente", "o": "assistente", "r": 0, "x": 2.6, "y": 0.629, "z": 0.18, "sobre": "painel" }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 0.65, "y": 2.1660000000000004, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "gamer", "nome": "Gamer", "frase": "Setup completo com luz que acompanha o jogo, sem fio aparecendo.", "estado": { "estilo": "gamer", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "hexa", "c": null, "led": null }, "cortina": { "o": "rolo_preto", "c": null, "abre": 0.25 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.7, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": "#7a5cff" }, { "on": true, "int": 1, "k": 3e3, "cor": "#38b6ff" }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "mesa_gamer", "o": "mesa_gamer", "r": -1.571, "x": 2.735, "z": 1.045, "y": 0 }, { "id": "monitor34", "o": "monitor34", "r": 0, "x": 2, "y": 0.609, "z": 0.182, "sobre": "painel" }, { "id": "teclado", "o": "teclado", "r": -1.571, "x": 2.735, "y": 0.74, "z": 1.045, "sobre": "mesa_gamer" }, { "id": "tv55", "o": "tv55", "r": 0, "x": 2.015, "z": 0.06, "par": "fun", "y": 1.6 }, { "id": "ps5", "o": "ps5", "r": 0, "pose": "pe", "x": 1.413, "y": 0.609, "z": 0.182, "sobre": "painel" }, { "id": "pc_gamer", "o": "pc_gamer", "r": 1.571, "x": 2.662, "y": 0.609, "z": 0.182, "sobre": "painel" }, { "id": "gamer_alta", "o": "gamer_alta", "r": 1.571, "x": 2.64, "z": 1.045, "y": 0 }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 2.2, "par": "dir", "y": 2.216 }, { "id": "bean_cinza", "o": "bean_cinza", "r": 3.142, "x": 2.06, "z": 2.67, "y": 0 }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_tv55", "nome": "tomada nova (TV de 55 polegadas na parede)", "parede": "fun", "x": 2.015, "z": 0, "y": 1.6, "bocas": 2, "A": 10, "circ": "novo", "ok": true, "certeza": "proposta" }, { "id": "nova_pc_gamer", "nome": "tomada nova (Computador gamer)", "parede": "fun", "x": 2.67, "z": 0, "y": 1, "bocas": 2, "A": 20, "circ": "novo", "ok": true, "certeza": "proposta" }, { "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 2.2, "y": 2.1660000000000004, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "tech", "nome": "Casa inteligente", "frase": "Linhas de luz, tons frios e tudo por voz.", "estado": { "estilo": "tech", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "fun": { "o": "cinza", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "aluminio", "c": null }, "painel": { "o": "moldura_led", "c": null, "led": null }, "cortina": { "o": "rolo_claro", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.7, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "sofa_cama", "o": "sofa_cama", "r": 3.142, "x": 2.074, "z": 2.665, "y": 0 }, { "id": "tv65", "o": "tv65", "r": 0, "x": 1.976, "z": 0.06, "par": "fun", "y": 1.36 }, { "id": "soundbar95", "o": "soundbar95", "r": 0, "x": 2, "y": 0.609, "z": 0.191, "sobre": "painel" }, { "id": "assistente", "o": "assistente", "r": 0, "x": 2.6, "y": 0.609, "z": 0.191, "sobre": "painel" }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 1.7, "par": "dir", "y": 2.216 }, { "id": "robo", "o": "robo", "r": 0, "x": 1.506, "z": 0.185, "y": 0 }, { "id": "centro_preta", "o": "centro_preta", "r": 0, "x": 1.723, "z": 0.762, "y": 0 }, { "id": "planta_espada", "o": "planta_espada", "r": -1.571, "x": 2.825, "z": 0.6, "y": 0 }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 1.7, "y": 2.1660000000000004, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "hotel", "nome": "Suíte de hotel", "frase": "Greige, mármore e luz baixa: calma de quarto de hotel.", "estado": { "estilo": "hotel", "piso": { "o": "madeira_nogueira", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "greige", "c": null }, "tras": { "o": "greige", "c": null }, "esq": { "o": "greige", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco15", "c": null }, "painel": { "o": "marmore", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tap_creme", "o": "tap_creme", "r": 0, "y": 0, "x": 1.52, "z": 1.65 }, { "id": "sofa_nuvem", "o": "sofa_nuvem", "r": 3.142, "x": 1.75, "z": 2.5, "y": 0 }, { "id": "tv65", "o": "tv65", "r": 0, "x": 1.976, "z": 0.06, "par": "fun", "y": 1.36 }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 0.65, "par": "dir", "y": 2.065 }, { "id": "centro_marm", "o": "centro_marm", "r": 0, "x": 1.536, "z": 0.768, "y": 0 }, { "id": "abajur_cogumelo", "o": "abajur_cogumelo", "r": 0, "x": 1.432, "y": 0.589, "z": 0.192, "sobre": "painel" }, { "id": "lat_pedestal", "o": "lat_pedestal", "r": -1.571, "x": 2.825, "z": 0.6, "y": 0 }, { "id": "planta_folha", "o": "planta_folha", "r": -1.571, "x": 2.685, "z": 1.17, "y": 0 }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 0.65, "y": 2.015, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "japandi", "nome": "Japandi", "frase": "Madeira clara, linho e só o que importa.", "estado": { "estilo": "japandi", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "textura", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "ilha", "c": null }, "rodape": { "o": "madeira", "c": null }, "painel": { "o": "baixo", "c": null, "led": null }, "cortina": { "o": "linho_trilho", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tapete_liso", "o": "tapete_liso", "r": 0, "y": 0, "x": 1.52, "z": 1.65 }, { "id": "sofa_apex", "o": "sofa_apex", "r": 3.142, "x": 2.045, "z": 2.645, "y": 0 }, { "id": "tv55", "o": "tv55", "r": 0, "x": 2.015, "z": 0, "par": "fun", "y": 1.36 }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 1.7, "par": "dir", "y": 2.065 }, { "id": "centro_organica", "o": "centro_organica", "r": 0, "x": 1.5, "z": 0.7, "y": 0 }, { "id": "planta_jiboia", "o": "planta_jiboia", "r": 0, "x": 2, "y": 0.529, "z": 0.18, "sobre": "painel" }, { "id": "arte_linhas", "o": "arte_linhas", "r": -1.571, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 1.7, "y": 2.015, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "grafite", "nome": "Grafite e nogueira", "frase": "Preto, cinza e madeira escura. Moderno sem ficar frio.", "estado": { "estilo": "grafite", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "cinza", "c": "#ece9e2" }, "tras": { "o": "cinza", "c": "#ece9e2" }, "esq": { "o": "cinza", "c": "#ece9e2" } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "grafite10", "c": null }, "painel": { "o": "ripado_nog", "c": null, "led": null }, "cortina": { "o": "blackout", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tapete_borda", "o": "tapete_borda", "r": 0, "y": 0, "x": 1.52, "z": 1.65 }, { "id": "sofa_encosto_couro", "o": "sofa_encosto_couro", "r": 3.142, "x": 2, "z": 2.645, "y": 0 }, { "id": "tv65", "o": "tv65", "r": 0, "x": 1.976, "z": 0.06, "par": "fun", "y": 1.36 }, { "id": "ps5", "o": "ps5", "r": 0, "x": 2, "y": 0.609, "z": 0.199, "sobre": "painel" }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 1.7, "par": "dir", "y": 2.216 }, { "id": "centro_oval", "o": "centro_oval", "r": 0, "x": 1.5, "z": 1.1, "y": 0 }, { "id": "q_abs_preto", "o": "q_abs_preto", "r": -1.571, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 1.7, "y": 2.1660000000000004, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "verde", "nome": "Verde urbano", "frase": "Sálvia, madeira e plantas para respirar.", "estado": { "estilo": "verde", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "verde", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "madeira_ilha", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "ripado_nog", "c": null, "led": null }, "cortina": { "o": "voal", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tapete_liso", "o": "tapete_liso", "r": 0, "y": 0, "x": 1.52, "z": 1.65 }, { "id": "sofa_chaise", "o": "sofa_chaise", "r": 3.142, "x": 2, "z": 2.25, "y": 0 }, { "id": "tv55", "o": "tv55", "r": 0, "x": 2.015, "z": 0.06, "par": "fun", "y": 1.36 }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 0.65, "par": "dir", "y": 2.045 }, { "id": "planta_alta", "o": "planta_alta", "r": -1.571, "x": 2.7, "z": 0.7, "y": 0 }, { "id": "planta_mesa", "o": "planta_mesa", "r": 0, "x": 2, "y": 0.609, "z": 0.199, "sobre": "painel" }, { "id": "q_monstera", "o": "q_monstera", "r": -1.571, "x": 3.04, "z": 1.63, "par": "dir", "y": 1.5 }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 0.65, "y": 1.9949999999999999, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "claro", "nome": "Claro e amplo", "frase": "Branco e espelho: a sala parece ter o dobro do tamanho.", "estado": { "estilo": "claro", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "marmore_claro", "c": null, "led": null }, "cortina": { "o": "voal", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.7, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "tapete_grande", "o": "tapete_grande", "r": 0, "y": 0, "x": 1.52, "z": 1.65 }, { "id": "sofa_bloco", "o": "sofa_bloco", "r": 3.142, "x": 2, "z": 2.5, "y": 0 }, { "id": "tv55", "o": "tv55", "r": 0, "x": 2.015, "z": 0.06, "par": "fun", "y": 1.36 }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 0.65, "par": "dir", "y": 2.216 }, { "id": "centro_retang", "o": "centro_retang", "r": 0, "x": 1.5, "z": 0.7, "y": 0 }, { "id": "esp_corpo", "o": "esp_corpo", "r": -1.571, "x": 3.04, "z": 1.655, "par": "dir", "y": 1.07 }, { "id": "planta_jiboia", "o": "planta_jiboia", "r": 0, "x": 2, "y": 0.589, "z": 0.192, "sobre": "painel" }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 0.65, "y": 2.1660000000000004, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "loft", "nome": "Loft de concreto", "frase": "Tijolo, concreto e trilho preto no teto.", "estado": { "estilo": "loft", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "tijolo", "c": null }, "dir": { "o": "concreto", "c": "#ece9e2" }, "tras": { "o": "branco", "c": "#ece9e2" }, "esq": { "o": "branco", "c": "#ece9e2" } }, "teto": { "o": "trilho", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "baixo", "c": null, "led": null }, "cortina": { "o": "lamina_preta", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "sofa_couro", "o": "sofa_couro", "r": 3.142, "x": 1.98, "z": 2.054, "y": 0 }, { "id": "tv65", "o": "tv65", "r": 0, "x": 1.976, "z": 0, "par": "fun", "y": 1.36 }, { "id": "soundbar95", "o": "soundbar95", "r": 0, "x": 2, "y": 0.529, "z": 0.18, "sobre": "painel" }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 0.65, "par": "dir", "y": 2.216 }, { "id": "centro_madeira", "o": "centro_madeira", "r": 1.571, "x": 1.5, "z": 0.7, "y": 0 }, { "id": "piso_arco", "o": "piso_arco", "r": 0, "x": 2.3, "z": 0.7, "y": 0 }, { "id": "q_floresta", "o": "q_floresta", "r": -1.571, "x": 3.04, "z": 1.655, "par": "dir", "y": 1.5 }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 0.65, "y": 2.1660000000000004, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } },
  { "id": "flex", "nome": "Sala que vira quarto", "frase": "Sofá-cama, luz suave e lugar para guardar.", "estado": { "estilo": "flex", "piso": { "o": "madeira_cinza", "c": null }, "paredes": { "fun": { "o": "azul", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "nichos", "c": null, "led": null }, "cortina": { "o": "blackout", "c": null, "abre": 0 }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "itens": [{ "id": "cama_revolve", "o": "cama_revolve", "r": 3.142, "x": 2.055, "z": 2.655, "y": 0 }, { "id": "tv55", "o": "tv55", "r": 0, "x": 2.015, "z": 0.06, "par": "fun", "y": 1.36 }, { "id": "ps5", "o": "ps5", "r": 0, "x": 2, "y": 0.629, "z": 0.182, "sobre": "painel" }, { "id": "split", "o": "split", "r": -1.571, "x": 3.04, "z": 1.7, "par": "dir", "y": 2.065 }, { "id": "lat_gaveta", "o": "lat_gaveta", "r": -1.571, "x": 2.8, "z": 0.625, "y": 0 }, { "id": "abajur_cogumelo", "o": "abajur_cogumelo", "r": 0, "x": 2.36, "y": 0.629, "z": 0.182, "sobre": "painel" }, { "id": "arte_montes", "o": "arte_montes", "r": -1.571, "x": 3.04, "z": 1.65, "par": "dir", "y": 1.5 }, { "id": "umidificador", "o": "umidificador", "r": 0, "x": 1.64, "y": 0.629, "z": 0.182, "sobre": "painel" }], "eletrica": { "reguas": {}, "novas": [{ "id": "nova_split", "nome": "tomada nova (Ar-condicionado split 9.000 BTU)", "parede": "dir", "x": 3.04, "z": 1.7, "y": 2.015, "bocas": 1, "A": 20, "circ": "exclusivo_split", "ok": true, "certeza": "proposta" }] } } }
];

// v2/js/projetos/sala.js
var v = S.painel;
var f2 = (id, nome, parede, tipo, q, o = {}) => ({ id, nome, parede, tipo, a: q.a, b: q.b, y0: q.y0 || 0, y1: q.h || q.y1, ...o });
var inicial = vazio("sala");
inicial.itens = ITENS;
inicial.luz.g[2] = { on: false, int: 1, k: 2700, cor: null };
var sala_default = {
  id: "sala",
  nome: "Minha sala",
  tipo: "sala",
  W: S.W,
  D: S.D,
  H: S.H,
  HL: S.HL,
  corte: S.corte,
  paredes: ["fun", "dir", "tras", "esq"],
  tensao: 127,
  furos: [f2("P1", "porta do quarto", "fun", "porta", S.P1, { abre: { lado: "a", raio: 0.75, para: "fora" } }), f2("P2", "porta do banheiro", "esq", "porta", S.P2, { abre: { lado: "b", raio: 0.6, para: "fora" } }), f2("C", "passagem da cozinha", "esq", "vao", S.C, { entrada: true }), f2("P3", "porta de alumínio", "tras", "porta", S.P3, { ext: true, abre: { lado: "a", raio: 0.8, para: "fora" } }), f2("jan", "janela", "tras", "janela", S.J, { ext: true })],
  tomadas: TOMADAS,
  quadro: { parede: "esq", ...S.quadro },
  painel: { x: v.x, y0: v.y0, y1: v.y1, w: v.w },
  cortina: { x0: 0, x1: S.W, prof: 0.16 },
  lampada: { x: S.luz.x, z: S.luz.z },
  vistas: [{ nome: "Entrada", p: [0.45, 1.5, S.D - 0.35], a: [1.9, 0.85, 0.5] }, { nome: "Painel", p: [1.6, 1.35, 2.2], a: [1.95, 1.05, 0] }, { nome: "Sofá", p: [2.5, 1.4, 0.5], a: [1.2, 0.6, 2.2] }, { nome: "Vista de cima", p: [S.W / 2, 6.2, S.D / 2 + 0.02], a: [S.W / 2, 0, S.D / 2] }],
  inicial
};

// v2/js/ambientes/sala.js
var S2 = S;
var at = { nome: "Como é hoje" };
var sala_default2 = {
  id: "sala",
  nome: "Sala",
  proj: sala_default,
  S: S2,
  casca: casca_exports,
  vizinhos: [["coz", cozinha], ["ban", banheiro], ["qua", quarto], ["fora", fora]],
  aberturas: (cena) => new Aberturas(cena),
  atrasCortina: ["P3", "post"],
  parAtual: { fun: MAT.queimado, dir: MAT.branco, tras: MAT.branco, esq: MAT.branco },
  cortina: (mat, abre) => [["varao", varao({})], ["cort1", cortina({ id: "cort1", a: 1.33, b: Math.min(2.78, S2.W - 0.2), lado: 1, larg: 2.05, dobras: 7, seed: 2, mat, abre })], ["cort2", cortina({
    id: "cort2",
    a: 0.06,
    b: 1.06,
    lado: 1,
    ap: [0.955, 1.255],
    /* junta do lado oposto à dobradiça: a porta gira livre */
    larg: 1.75,
    dobras: 7,
    seed: 5,
    mat,
    abre
  })]],
  abas: ["estilos", "pecas", "painel", "teto", "paredes", "piso", "cortina", "portas", "luz", "energia", "dicas"],
  paredes: { fun: "Do painel", dir: "Direita", tras: "Da janela", esq: "Esquerda" },
  nomesP: { fun: "parede do painel", dir: "parede direita", tras: "parede da janela", esq: "parede esquerda" },
  portas: { P1: { nome: "Porta do quarto", curto: "Quarto", T: "PORTAS", item: "fp1", toca: ["fp1"] }, P2: { nome: "Porta do banheiro", curto: "Banheiro", T: "PORTAS", item: "fp2", toca: ["fp2"] }, P3: { nome: "Porta de alumínio", curto: "Alumínio", T: "ALUMINIOS", item: "p3f", toca: ["p3f", "p3v", "p3q"], extra: "post", extraNome: "o vidro" }, jan: { nome: "Janela", curto: "Janela", T: "ALUMINIOS", item: "jan2", toca: ["jan1", "jan2", "janq"] } },
  iguais: [["P1", "P2", "Usar este modelo nas duas portas"], ["P3", "jan", "Usar esta cor na porta e na janela"]],
  raiox: () => import("./raiox.js").then((m) => m.raiox),
  grupos: {},
  analisa,
  arruma,
  lib: { CAT: comMedida({ ...emprestadas("sala", CAT), ...CAT_ATUAL, ...CAT }), FIXOS, ITENS0: ITENS, CATS: [...CATS, { id: "meus", nome: "Os seus de hoje" }], PISOS: { atual: at, ...PISOS }, PAREDES: { atual: at, ...PAREDES }, RODAPES: { atual: at, ...RODAPES }, CORTINAS: { atual: at, ...CORTINAS }, PORTAS, ALUMINIOS, PAINEIS: { atual: { nome: "Como é hoje", faz: () => painelAtual() }, ...PAINEIS }, TETOS, ESTILOS: [...ESTILOS, ...MAIS] }
};
export {
  sala_default2 as default
};
