// v2/js/banco/receitas.js
var RECEITAS = {
  sala: [
    { "id": "cinema", "nome": "Cinema em casa", "frase": "Tudo escuro em volta da tela: a imagem parece maior e o som não volta.", "piso": { "o": "carpete", "c": null }, "paredes": { "fun": { "o": "preto", "c": null }, "dir": { "o": "grafite", "c": null }, "tras": { "o": "grafite", "c": null }, "esq": { "o": "grafite", "c": null } }, "teto": { "o": "cinema", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "liso_led", "c": null }, "cortina": { "o": "blackout", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["sofa_retratil"], ["tv75"], ["soundbar95"], ["subwoofer"], ["split"], ["lat_preta"], ["assistente"]] },
    { "id": "gamer", "nome": "Gamer", "frase": "Setup completo com luz que acompanha o jogo, sem fio aparecendo.", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "hexa", "c": null }, "cortina": { "o": "rolo_preto", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.7, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": "#7a5cff" }, { "on": true, "int": 1, "k": 3e3, "cor": "#38b6ff" }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["mesa_gamer"], ["monitor34"], ["teclado"], ["tv55"], ["ps5"], ["pc_gamer"], ["gamer_alta"], ["split"], ["bean_cinza"]] },
    { "id": "tech", "nome": "Casa inteligente", "frase": "Linhas de luz, tons frios e tudo por voz.", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "fun": { "o": "cinza", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "aluminio", "c": null }, "painel": { "o": "moldura_led", "c": null }, "cortina": { "o": "rolo_claro", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.7, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["sofa_cama"], ["tv65"], ["soundbar95"], ["assistente"], ["split"], ["robo"], ["centro_preta"], ["planta_espada"]] },
    { "id": "hotel", "nome": "Suíte de hotel", "frase": "Greige, mármore e luz baixa: calma de quarto de hotel.", "piso": { "o": "madeira_nogueira", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "greige", "c": null }, "tras": { "o": "greige", "c": null }, "esq": { "o": "greige", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco15", "c": null }, "painel": { "o": "marmore", "c": null }, "cortina": { "o": "linho_trilho", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["tap_creme"], ["sofa_nuvem"], ["tv65"], ["split"], ["centro_marm"], ["abajur_cogumelo"], ["lat_pedestal"], ["planta_folha"]] },
    { "id": "japandi", "nome": "Japandi", "frase": "Madeira clara, linho e só o que importa.", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "textura", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "ilha", "c": null }, "rodape": { "o": "madeira", "c": null }, "painel": { "o": "baixo", "c": null }, "cortina": { "o": "linho_trilho", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["tapete_liso"], ["sofa_apex"], ["tv55"], ["split"], ["centro_organica"], ["planta_jiboia"], ["arte_linhas"]] },
    { "id": "grafite", "nome": "Grafite e nogueira", "frase": "Preto, cinza e madeira escura. Moderno sem ficar frio.", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "cinza", "c": null }, "tras": { "o": "cinza", "c": null }, "esq": { "o": "cinza", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "grafite10", "c": null }, "painel": { "o": "ripado_nog", "c": null }, "cortina": { "o": "blackout", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["tapete_borda"], ["sofa_encosto_couro"], ["tv65"], ["ps5"], ["soundbar95"], ["split"], ["centro_oval"], ["q_abs_preto"]] },
    { "id": "verde", "nome": "Verde urbano", "frase": "Sálvia, madeira e plantas para respirar.", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "verde", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "madeira_ilha", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "ripado_nog", "c": null }, "cortina": { "o": "voal", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["tapete_liso"], ["sofa_chaise"], ["tv55"], ["split"], ["planta_alta"], ["planta_mesa"], ["q_monstera"]] },
    { "id": "claro", "nome": "Claro e amplo", "frase": "Branco e espelho: a sala parece ter o dobro do tamanho.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "marmore_claro", "c": null }, "cortina": { "o": "voal", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.7, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["tapete_grande"], ["sofa_bloco"], ["tv55"], ["split"], ["centro_retang"], ["esp_corpo"], ["planta_jiboia"]] },
    { "id": "loft", "nome": "Loft de concreto", "frase": "Tijolo, concreto e trilho preto no teto.", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "tijolo", "c": null }, "dir": { "o": "concreto", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "trilho", "c": null }, "rodape": { "o": "preto7", "c": null }, "painel": { "o": "baixo", "c": null }, "cortina": { "o": "lamina_preta", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["sofa_couro"], ["tv65"], ["soundbar95"], ["split"], ["centro_madeira"], ["piso_arco"], ["q_floresta"]] },
    { "id": "flex", "nome": "Sala que vira quarto", "frase": "Sofá-cama, luz suave e lugar para guardar.", "piso": { "o": "madeira_cinza", "c": null }, "paredes": { "fun": { "o": "azul", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco10", "c": null }, "painel": { "o": "nichos", "c": null }, "cortina": { "o": "blackout", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.7, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cama_revolve"], ["tv55"], ["ps5"], ["split"], ["lat_gaveta"], ["abajur_cogumelo"], ["arte_montes"], ["umidificador"]] }
  ],
  quarto: [
    { "id": "qua_hotel", "nome": "Hotel noturno", "frase": "Cabeceira em placas, painel de nogueira e luz só nas bordas.", "piso": { "o": "madeira_nogueira", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "greige", "c": null }, "tras": { "o": "greige", "c": null }, "esq": { "o": "greige", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "cor_parede", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.35, "k": 2700, "cor": null }, { "on": true, "int": 0.8, "k": 2700, "cor": null }, { "on": true, "int": 0.8, "k": 2700, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_estof", "#b9ae9f", "branco"], ["gr_espelho", "#70503a"], ["pc_ripa", "#70503a"], ["cri_susp", "#70503a"], ["split_lg"], ["tv43"], ["tapete_liso"], ["q_agata"]] },
    { "id": "qua_japandi", "nome": "Japandi", "frase": "Cama baixa, linho areia e carvalho claro. Nada acima da linha dos olhos.", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "fun": { "o": "textura", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "madeira", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_baixa", "#c8a77c", "areia"], ["gr_vidro", "#c8a77c"], ["split_lg"], ["pend_tecido"], ["arte_sol"], ["aran_disco", "#c9b99f"]] },
    { "id": "qua_azul", "nome": "Azul que ficou", "frase": "O seu azul, agora sem mancha, com caramelo e madeira.", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "azul", "c": "#243548" }, "dir": { "o": "azul", "c": "#243548" }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.55, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_ripa", "#c8a77c", "azul"], ["gr_liso", "#eceae5"], ["cri_nicho", "#c8a77c"], ["split_lg"], ["leao_par"], ["tv43"], ["aran_globo"], ["tapete_borda"]] },
    { "id": "qua_grafite", "nome": "Grafite e LED", "frase": "Cama flutuante, paredes escuras e luz por baixo de tudo.", "piso": { "o": "cimento", "c": null }, "paredes": { "fun": { "o": "grafite", "c": null }, "dir": { "o": "grafite", "c": null }, "tras": { "o": "cinza", "c": null }, "esq": { "o": "cinza", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.5, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_led", "#1c1d1f", "grafite"], ["gr_vidro", "#1c1d1f"], ["pc_estof", "#45484c"], ["cri_susp", "#1c1d1f"], ["split_lg"], ["tv43"], ["q_montanha"], ["tapete_liso"]] },
    { "id": "qua_verde", "nome": "Verde-sálvia", "frase": "Veludo canelado, armário sálvia e luz de latão.", "piso": { "o": "espinha", "c": null }, "paredes": { "fun": { "o": "verde", "c": null }, "dir": { "o": "verde", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco15", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.55, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_canel", "#6c7a6a", "verde"], ["gr_liso", "#8b9883"], ["cri_redondo", "#70503a"], ["split_lg"], ["pend_globo"], ["arte_folha"], ["tapete_arcos"], ["tv43"]] },
    { "id": "qua_terracota", "nome": "Terracota e palha", "frase": "Palhinha de verdade sobre parede de barro.", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "terracota", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "madeira", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.55, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_palha", "#70503a", "terracota"], ["gr_liso", "#ddd6c8"], ["cri_gav", "#70503a"], ["split_lg"], ["aran_concreto"], ["arte_montes"], ["tapete_losango"], ["esp_alto"]] },
    { "id": "qua_branco", "nome": "Branco que cresce", "frase": "Espelho, armário por cima da cama e gavetões. O que mais guarda e o que mais parece grande.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.6, "k": 3500, "cor": null }, { "on": true, "int": 0.8, "k": 3500, "cor": null }, { "on": true, "int": 0.8, "k": 3500, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_bau", "#8d8c89", "branco"], ["gr_espelho", "#eceae5"], ["ponte_c", "#eceae5"], ["cri_susp", "#eceae5"], ["split_lg"], ["tv43"], ["tapete_liso"]] },
    { "id": "qua_estudo", "nome": "Dormir e estudar", "frase": "Cama de solteiro com gavetão, bancada, prateleiras com luz e cadeira.", "piso": { "o": "madeira_cinza", "c": null }, "paredes": { "fun": { "o": "azul", "c": "#33485c" }, "dir": { "o": "cinza", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.6, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.8, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_soltbau", "#45484c", "azul"], ["gr_liso", "#eceae5"], ["banc_est", "#c8a77c"], ["nichos_p", "#c8a77c"], ["esc_cinza"], ["split_lg"], ["leao_par"], ["tv43"]] },
    { "id": "qua_closet", "nome": "Closet e penteadeira", "frase": "Roupa à vista e iluminada, cama solta do chão e espelho de luz.", "piso": { "o": "marmore", "c": null }, "paredes": { "fun": { "o": "greige", "c": null }, "dir": { "o": "greige", "c": null }, "tras": { "o": "branco", "c": null }, "esq": { "o": "branco", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco15", "c": null }, "luz": { "exp": 0.35, "g": [{ "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.8, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 2700, "cor": null }, { "on": true, "int": 0.9, "k": 2700, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["cam_solt", "#b9ae9f", "areia"], ["gr_closet", "#c8a77c"], ["banc_esp", "#c8a77c"], ["puff_canelado"], ["split_lg"], ["q_abs_preto"], ["esp_alto"]] }
  ],
  cozinha: [
    { "id": "salvia", "nome": "Sálvia e carvalho", "frase": "Verde calmo, madeira clara e pedra branca de parede a parede.", "piso": { "o": "madeira_clara", "c": null }, "paredes": { "esq": { "o": "kitkat", "c": "#eae6dc" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["bal_212gas", "#8b9883", "quartzo"], ["aer_212", "#c8a77c"], ["gel_inox"], ["aer_gel", "#8b9883"], ["cafeteira", "#dcd3c0"], ["airfryer", "#eeedea"], ["fruteira"], ["prat_nog"], ["ervas"], ["lix_sensor", "#eeedea"], ["passadeira", "#8f8a80"]] },
    { "id": "grafite", "nome": "Grafite e nogueira", "frase": "Escura, com LED embaixo dos armários desenhando a pedra.", "piso": { "o": "porc_cinza", "c": null }, "paredes": { "esq": { "o": "nero", "c": null }, "fun": { "o": "cinza", "c": null }, "dir": { "o": "cinza", "c": null }, "tras": { "o": "cinza", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 0.95, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["bal_212", "#46494d", "nero"], ["aer_212vidro", "#70503a"], ["gel_preta"], ["aer_gel", "#46494d"], ["micro", "#17181a"], ["cafeteira", "#17181a"], ["facas"], ["prat_nog"], ["ervas2"], ["lix_sensor", "#17181a"], ["passadeira", "#46484c"]] },
    { "id": "torre", "nome": "Forno em torre", "frase": "Forno e micro-ondas na altura certa, sem abaixar para nada.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "calacatta", "c": null }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["torre_forno", "#b9ae9f"], ["bal_152", "#b9ae9f", "calacatta"], ["aer_152", "#eceae5"], ["gel_inox"], ["aer_gel", "#b9ae9f"], ["cafeteira", "#17181a"], ["purificador", "#eeedea"], ["ervas2"], ["fruteira"], ["lix_sensor", "#b6b8ba"]] },
    { "id": "azul", "nome": "Azul-petróleo", "frase": "Cor forte embaixo, branco em cima: ganha profundidade sem fechar.", "piso": { "o": "marmore", "c": null }, "paredes": { "esq": { "o": "metro", "c": "#f2f0ea" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["fogao4", "#b6b8ba"], ["coifa60", "#b6b8ba"], ["bal_158", "#2f4a57", "quartzo"], ["aer_158", "#eceae5"], ["gel_inox"], ["aer_gel", "#eceae5"], ["airfryer", "#17181a"], ["ganchos"], ["fruteira"], ["ervas"], ["lix_sensor", "#b6b8ba"], ["passadeira", "#46484c"]] },
    { "id": "terracota", "nome": "Terracota e off-white", "frase": "Quente e brasileira, com bastões de cerâmica.", "piso": { "o": "madeira_carvalho", "c": null }, "paredes": { "esq": { "o": "kitkat", "c": "#b0704f" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["fogao4", "#eeedea"], ["coifa_vidro", "#b6b8ba"], ["bal_madeira", "#ddd6c8", "travertino"], ["aer_158", "#ddd6c8"], ["gel_branca"], ["aer_gel", "#ddd6c8"], ["chaleira", "#dcd3c0"], ["torradeira", "#eeedea"], ["fruteira"], ["ervas"], ["lix_sensor", "#eeedea"], ["passadeira", "#a3694c"]] },
    { "id": "minimal", "nome": "Branca sem puxador", "frase": "Tudo branco e liso: a cozinha parece ter o dobro do tamanho.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "porcelanato", "c": null }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["bal_212", "#eceae5", "quartzo"], ["aer_212", "#eceae5"], ["gel_branca"], ["aer_gel", "#eceae5"], ["purificador", "#eeedea"], ["airfryer", "#eeedea"], ["ervas2"], ["lix_sensor", "#eeedea"]] },
    { "id": "industrial", "nome": "Industrial", "frase": "Cimento, preto e madeira escura, com nicho para o micro-ondas.", "piso": { "o": "cimento", "c": null }, "paredes": { "esq": { "o": "cimenticio", "c": null }, "fun": { "o": "cimento", "c": null }, "dir": { "o": "cimento", "c": null }, "tras": { "o": "cimento", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["fogao4", "#17181a"], ["coifa60", "#17181a"], ["bal_madeira", "#1c1d1f", "cinza"], ["aer_158micro", "#1c1d1f"], ["gel_preta"], ["aer_gel", "#1c1d1f"], ["liquidificador", "#17181a"], ["ervas2"], ["prat_nog"], ["lix_sensor", "#17181a"], ["passadeira", "#46484c"]] },
    { "id": "floresta", "nome": "Verde floresta", "frase": "Verde profundo, metrô artesanal e travertino.", "piso": { "o": "espinha", "c": null }, "paredes": { "esq": { "o": "metro_verde", "c": null }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "ripado", "c": null }, "rodape": { "o": "branco10", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["bal_212gas", "#35483d", "travertino"], ["aer_212vidro", "#c8a77c"], ["gel_inox"], ["aer_gel", "#35483d"], ["cafeteira", "#17181a"], ["chaleira", "#5c6b58"], ["fruteira"], ["prat_nog"], ["ervas"], ["lix_sensor", "#17181a"], ["passadeira", "#6b7a66"]] },
    { "id": "chef", "nome": "Para quem cozinha muito", "frase": "Bancada livre, cooktop, forno em torre e tudo à mão na parede.", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "esq": { "o": "metro", "c": "#f2f0ea" }, "fun": { "o": "branco", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "painel60", "c": null }, "rodape": { "o": "preto7", "c": null }, "luz": { "exp": 0, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["torre_forno", "#1c1d1f"], ["bal_152", "#70503a", "granilite"], ["aer_152", "#1c1d1f"], ["gel_preta"], ["aer_gel", "#1c1d1f"], ["facas"], ["liquidificador", "#17181a"], ["papel"], ["ervas2"], ["lix_dupla"], ["passadeira", "#46484c"]] }
  ],
  banheiro: [
    { "id": "ban_spa", "nome": "Spa de nogueira", "frase": "Travertino, nogueira e luz baixa de hotel.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "travertino", "c": null }, "fun": { "o": "travertino", "c": null }, "dir": { "o": "travertino", "c": null }, "tras": { "o": "travertino", "c": null } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_walkin", "#1a1b1c"], ["duc_eletr", "#1a1b1c"], ["gab_68nicho", "#70503a", "travertino"], ["esp_led68"], ["bacia_susp", "#f3f2ee"], ["nicho_box", null, "travertino"], ["toalheiro", "#1a1b1c"], ["pap_nova", "#1a1b1c"], ["duchinha", "#1a1b1c"], ["arm_alto", "#70503a"], ["tap_ripa"], ["kit_pia", "#1a1b1c"]] },
    { "id": "ban_salvia", "nome": "Sálvia e kit-kat", "frase": "Bastões verdes no box, carvalho e metais dourados.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "kitkat", "c": "#93a08a" }, "fun": { "o": "kitkat", "c": "#93a08a" }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_curvo", "#b8935a"], ["duc_eletr", "#b8935a"], ["gab_68", "#c8a77c", "quartzo"], ["arm_esp68", "#c8a77c"], ["bacia_mono", "#f3f2ee"], ["nicho_box", null, "quartzo"], ["toalheiro", "#b8935a"], ["pap_nova", "#b8935a"], ["duchinha", "#b8935a"], ["arm_alto", "#8b9883"], ["tap_felpa", "#6b7a66"], ["kit_pia", "#b8935a"]] },
    { "id": "ban_preto", "nome": "Preto e pedra", "frase": "Lâmina preta com veio, vidro fumê e LED no espelho.", "piso": { "o": "porc_grafite", "c": null }, "paredes": { "esq": { "o": "nero", "c": null }, "fun": { "o": "nero", "c": null }, "dir": { "o": "cimenticio", "c": null }, "tras": { "o": "cimenticio", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_canto", "#1a1b1c", "fume"], ["duc_eletr", "#1a1b1c"], ["gab_60apoio", "#1c1d1f", "nero"], ["esp_led60"], ["bacia_susp", "#26272a"], ["nicho_box", null, "nero"], ["termico", "#1a1b1c"], ["pap_nova", "#1a1b1c"], ["duchinha", "#1a1b1c"], ["arm_alto", "#1c1d1f"], ["tap_felpa", "#46484c"], ["kit_pia", "#1a1b1c"]] },
    { "id": "ban_minimal", "nome": "Branco sem emenda", "frase": "Peças grandes, tudo suspenso. O menor número de linhas possível.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "porcelanato", "c": null }, "fun": { "o": "porcelanato", "c": null }, "dir": { "o": "porcelanato", "c": null }, "tras": { "o": "porcelanato", "c": null } }, "teto": { "o": "quadro_luz", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_pivo", "#d2d4d6"], ["duc_eletr", "#d2d4d6"], ["gab_68", "#eceae5", "quartzo"], ["arm_esp68", "#eceae5"], ["bacia_susp", "#f3f2ee"], ["nicho_box", null, "quartzo"], ["toalheiro", "#d2d4d6"], ["pap_nova", "#d2d4d6"], ["duchinha", "#d2d4d6"], ["arm_alto", "#eceae5"], ["tap_felpa", "#cfc8ba"], ["kit_pia", "#d2d4d6"]] },
    { "id": "ban_azul", "nome": "Azul-petróleo", "frase": "Metrô branco, gabinete azul e metais cromados.", "piso": { "o": "marmore", "c": null }, "paredes": { "esq": { "o": "metro", "c": "#f2f0ea" }, "fun": { "o": "metro", "c": "#f2f0ea" }, "dir": { "o": "metro", "c": "#f2f0ea" }, "tras": { "o": "metro", "c": "#f2f0ea" } }, "teto": { "o": "tabica", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.9, "k": 4e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_canto", "#d2d4d6"], ["duc_eletr", "#d2d4d6"], ["gab_68", "#2f4a57", "calacatta"], ["arm_esp68", "#2f4a57"], ["bacia_acop", "#f3f2ee"], ["nicho_box", null, "calacatta"], ["toalheiro", "#d2d4d6"], ["pap_nova", "#d2d4d6"], ["duchinha", "#d2d4d6"], ["arm_alto", "#2f4a57"], ["tap_felpa", "#46484c"], ["kit_pia", "#d2d4d6"]] },
    { "id": "ban_terracota", "nome": "Terracota", "frase": "Bastões de barro no box e off-white em volta. Quente sem escurecer.", "piso": { "o": "cimento", "c": null }, "paredes": { "esq": { "o": "kitkat", "c": "#b0704f" }, "fun": { "o": "kitkat", "c": "#b0704f" }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "liso", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_walkin", "#1a1b1c"], ["duc_eletr", "#1a1b1c"], ["gab_60apoio", "#c8a77c", "travertino"], ["esp_led60"], ["bacia_mono", "#f3f2ee"], ["nicho_box", null, "travertino"], ["toalheiro", "#1a1b1c"], ["pap_nova", "#1a1b1c"], ["duchinha", "#1a1b1c"], ["prat_vaso", "#c8a77c"], ["lix_pedal", "#1a1b1c"], ["tap_felpa", "#a3694c"], ["kit_pia", "#1a1b1c"]] },
    { "id": "ban_industrial", "nome": "Industrial", "frase": "Cimento, metal preto e bancada sobre estrutura aparente.", "piso": { "o": "cimento", "c": null }, "paredes": { "esq": { "o": "cimenticio", "c": null }, "fun": { "o": "cimenticio", "c": null }, "dir": { "o": "cimenticio", "c": null }, "tras": { "o": "cimenticio", "c": null } }, "teto": { "o": "linhas", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_pivo", "#1a1b1c"], ["duc_eletr", "#1a1b1c"], ["gab_metal", "#70503a", "cinza"], ["esp_moldura", "#1a1b1c"], ["aran_barra", "#141415"], ["bacia_acop", "#a3a5a6"], ["nicho_box", null, "cinza"], ["toalheiro", "#1a1b1c"], ["pap_nova", "#1a1b1c"], ["duchinha", "#1a1b1c"], ["arm_alto", "#46494d"], ["tap_ripa"], ["kit_pia", "#1a1b1c"]] },
    { "id": "ban_verde", "nome": "Verde-garrafa", "frase": "Metrô artesanal verde do piso ao teto no box, com dourado.", "piso": { "o": "espinha", "c": null }, "paredes": { "esq": { "o": "metro_verde", "c": null }, "fun": { "o": "metro_verde", "c": null }, "dir": { "o": "branco", "c": null }, "tras": { "o": "branco", "c": null } }, "teto": { "o": "ripado", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.9, "k": 3e3, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 3e3, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_curvo", "#b8935a"], ["duc_eletr", "#b8935a"], ["gab_68", "#70503a", "quartzo"], ["esp_led68"], ["bacia_mono", "#f3f2ee"], ["nicho_box", null, "quartzo"], ["toalheiro", "#b8935a"], ["pap_nova", "#b8935a"], ["duchinha", "#b8935a"], ["arm_alto", "#35483d"], ["tap_felpa", "#6b7a66"], ["kit_pia", "#b8935a"]] },
    { "id": "ban_calacatta", "nome": "Calacatta", "frase": "Lâminas de mármore com veio contínuo, greige e cobre.", "piso": { "o": "porc_claro", "c": null }, "paredes": { "esq": { "o": "calacatta", "c": null }, "fun": { "o": "calacatta", "c": null }, "dir": { "o": "calacatta", "c": null }, "tras": { "o": "calacatta", "c": null } }, "teto": { "o": "sanca_aberta", "c": null }, "rodape": { "o": "sem", "c": null }, "luz": { "exp": 0.5, "g": [{ "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.9, "k": 3500, "cor": null }, { "on": true, "int": 0.6, "k": 3e3, "cor": null }, { "on": true, "int": 0.62, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 3500, "cor": null }, { "on": true, "int": 1, "k": 6500, "cor": null }, { "on": true, "int": 1, "k": 4e3, "cor": null }] }, "pecas": [["box_canto", "#b87a5c"], ["duc_eletr", "#b87a5c"], ["gab_68nicho", "#b9ae9f", "calacatta"], ["arm_esp68", "#b9ae9f"], ["bacia_susp", "#f3f2ee"], ["nicho_box", null, "calacatta"], ["termico", "#b87a5c"], ["pap_nova", "#b87a5c"], ["duchinha", "#b87a5c"], ["arm_alto", "#b9ae9f"], ["tap_felpa", "#8f8a80"], ["kit_pia", "#b87a5c"]] }
  ]
};

// v2/js/banco/receitas2.js
var T = `
sala|americana|Americana de verdade|Sofá grande, tapete que abraça tudo e luz em três alturas: a sala dos filmes, na sua medida.|madeira_nogueira|greige,branco,branco,branco|moldura_spots|branco20|baixo|linho_trilho|2700:.5|sofa_retratil:#b8ab97 tapete_grande:#cfc8bb centro_madeira tv65 lat_gaveta abajur_cogumelo:#d9d4ca q_ondas planta_alta split_lg almo_marinho livros
sala|terra|Terracota e argila|Barro na parede, linho cru e cerâmica: quente mesmo com a luz apagada.|madeira_carvalho|terracota,branco,branco,branco|liso|madeira|baixo|linho_trilho|2700:.6|sofa_bloco tapete_arcos centro_organica:#cdbfa9 tv55 lat_pedestal arte_arcos vaso_ceramica planta_espada:#a9694b split_lg piso_arco
sala|marinho|Azul-marinho e nogueira|Azul profundo atrás da TV e madeira escura: a imagem salta e a sala acalma.|madeira_nogueira|azul#1f3044,branco,branco,branco|tabica|branco15|ripado_nog|linho_trilho|3000:.6|sofa_couro tapete_borda tv65 centro_oval soundbar95 q_azul_ouro lat_gaveta split_lg planta_folha aran_dupla
sala|escandinava|Escandinava|Branco, madeira clara e lã. O máximo de luz com o mínimo de coisa.|madeira_clara|branco,branco,textura,branco|liso|branco10|baixo|voal|3500:.9|sofa_apex tapete_liso:#cfc8bb rack_oak tv50 centro_madeira polt_madeira pend_tecido arte_linhas planta_jiboia almo_la split
sala|preto_branco|Preto no branco|Contraste de galeria de arte: poucas peças, todas com desenho forte.|porc_claro|branco,preto,branco,branco|quadro_luz|preto7|liso_led|lamina_preta|4000:.85|sofa_nuvem centro_preta tv65 lat_preta arte_grade q_abs_preto polt_giro_cinza tapete_blocos split_lg vaso_preto
sala|biblioteca|Leitura e vinil|Poltrona, luz de leitura e livro à mão. A TV existe, mas não manda.|espinha|verde#33463a,branco,branco,branco|madeira_ilha|madeira|nichos|linho_trilho|2700:.55|polt_lounge puff_cubo sofa_apex tapete_losango estante_exib tv43 piso_curva livros q_agata caixa_estante split_lg
sala|jogos|Sala de jogos|Tela de cinema, dois videogames, pufe no chão e luz que muda com a fase.|carpete|grafite,preto,grafite,grafite|cinema|preto7|hexa|blackout|3500:.5:#7a5cff|sofa_retratil:#55575c tv75 ps5 soundbar95 subwoofer bean_cinza barra_led hexagonos split_lg time_vasco
sala|torcedor|Torcedor|Tela grande para o jogo, escudos emoldurados e lugar para a turma.|porc_grafite|grafite,branco,branco,branco|som_projetor|grafite10|liso_led|blackout|3500:.7|sofa_retratil:#8e9094 tv75 soundbar95 subwoofer time_fla_escudo time_flu_faixas time_bota_estrela centro_preta puff_cubo split_lg
sala|marmore_latao|Mármore e latão|Pedra clara com veio dourado, veludo e brilho só onde a mão toca.|marmore_calacatta|branco,greige,branco,branco|sanca_aberta|branco15|marmore_claro|veludo|2700:.6|sofa_nuvem tap_creme centro_marm tv65 polt_giro_creme pend_globo3 vaso_latao q_azul_ouro lat_pedestal split_lg
sala|litoral|Casa de praia|Areia, azul claro e madeira lavada: férias o ano inteiro.|madeira_cinza|azul#8fb0bd,branco,branco,branco|ripado|branco15|baixo|voal|3500:.9|sofa_bloco tapete_onda centro_madeira tv55 rack_oak q_ondas planta_alta vent_madeira almo_marinho split
sala|tropical|Brasil tropical|Verde de mata, palha e madeira de lei, com planta de verdade em volta do sofá.|madeira_carvalho|verde#2f4a3a,branco,branco,branco|madeira_ilha|madeira|ripado_nog|linho_trilho|3000:.7|sofa_chaise tapete_redondo:#cfc8bb centro_oval tv55 planta_monstera planta_folha q_floresta vent_madeira musgo split_lg
sala|trabalho|Trabalho em casa|Mesa de frente para a luz, cadeira boa e sofá para encerrar o dia.|porc_cinza|branco,branco,cinza,branco|linhas|aluminio|moldura_led|rolo_claro|4000:1|mesa_oak monitor34 teclado mouse esc_cinza luz_monitor sofa_cama:#c4b8a4 planta_espada arte_formas robo split_lg
sala|festa|Receber amigos|Sofá, poltronas em roda, som bom e chão que se limpa num pano.|porc_claro|greige,branco,terracota#8f4a35,branco|trilho|branco10|ripado_preto|linho_trilho|3000:.7|sofa_cyprus polt_giro_creme polt_aberta centro_oval tv55 caixa_estante tapete_grande:#a4664a arte_tinta bandeja split_lg piso_globo
sala|cinza_moderno|Cinza contemporâneo|Cimento, grafite e linho cinza. Neutro que não cansa e não marca.|cimento|concreto,cinza,branco,branco|linhas|grafite10|cimento|rolo_claro|3500:.75|sofa_encosto_couro tapete_degrade centro_preta tv65 arte_topo lat_preta planta_espada:#2a2b2d split_lg soundbar95 vaso_alto
quarto|qua_americano|Americano clássico|Cabeceira alta, dois criados com abajur e tapete embaixo da cama toda.|madeira_nogueira|greige,branco,branco,branco|moldura_spots|branco20||linho_trilho|2700:.45|cam_canel:#e2dccf:branco gr_abrir:#eceae5 cri_gav:#eceae5 abajur_cogumelo:#d9d4ca tapete_borda arte_topo tv50 split_lg esp_alto almo_marinho
quarto|qua_marinho|Azul-marinho e latão|Noite na parede da cabeceira, branco no resto e luz de latão.|madeira_carvalho|azul#1c2c40,branco,branco,branco|tabica|branco15||veludo|2700:.5|cam_estof:#33445c:branco gr_liso:#eceae5 cri_susp:#70503a aran_globo q_ondas tapete_liso:#cfc8bb tv43 split_lg
quarto|qua_floresta|Mata à noite|Verde fechado, nogueira e folha emoldurada: escuro que dá sono bom.|madeira_nogueira|verde#26392e,branco,branco,branco|liso|nogueira||blackout|2700:.45|cam_ripa:#70503a:verde gr_liso:#35483d cri_nicho:#70503a pend_globo q_monstera tapete_liso:#5d6a58 split_lg planta_espada tv43
quarto|qua_nuvem|Tudo branco|Branco sobre branco com textura no lugar da cor. O quarto parece o dobro.|porc_claro|textura,branco,branco,branco|sanca_aberta|branco10||voal|3000:.7|cam_led:#eceae5:branco gr_espelho:#eceae5 cri_susp:#eceae5 tapete_liso:#cfc8bb arte_linhas split_lg pend_tecido tv43
quarto|qua_loft|Loft de tijolo|Tijolo, ferro e couro caramelo.|cimento|tijolo,branco,branco,branco|trilho|preto7||lamina_preta|3000:.6|cam_painel:#1c1d1f:grafite gr_vidro:#1c1d1f cri_nicho:#1c1d1f aran_barra q_montanha tapete_blocos tv43 split_lg vent_preto
quarto|qua_gamer|Quarto gamer|Cama solta do chão, setup inteiro e luz que você escolhe.|porc_grafite|grafite,grafite,branco,branco|linhas|preto7||blackout|4000:.6:#7a5cff|cam_solt:#1c1d1f:grafite gr_mini:#1c1d1f banc_est:#1c1d1f monitor34 teclado mouse pc_gamer gamer_alta ps5 hexagonos tv43 split_lg
quarto|qua_torcedor|Quarto do torcedor|O escudo iluminado na parede e o resto sóbrio, para não cansar.|madeira_cinza|grafite,branco,branco,branco|tabica|branco10||blackout|3000:.6|cam_bau:#45484c:grafite gr_liso:#46494d cri_susp:#1c1d1f time_vasco time_fla_crf tv50 tapete_liso:#47494d split_lg barra_led
quarto|qua_praia|Quarto de praia|Azul lavado, madeira clara e vento de teto.|madeira_clara|azul#9db8c2,branco,branco,branco|ripado|branco15||voal|3500:.8|cam_palha:#c8a77c:branco gr_liso:#ddd6c8 cri_nicho:#c8a77c vent_madeira tapete_onda q_ondas split tv43
quarto|qua_argila|Argila e linho|Tom de barro claro em volta, cama baixa e nada brilhando.|espinha|terracota#b98a70,greige,branco,branco|liso|cor_parede||linho_trilho|2700:.55|cam_baixa:#70503a:areia gr_liso:#ddd6c8 cri_redondo:#70503a pend_concreto arte_arcos tapete_redondo:#cfc8bb split_lg vaso_ceramica
quarto|qua_cinema|Cama e cinema|TV grande na frente da cama, som por baixo e escuro total.|carpete|preto,grafite,grafite,grafite|cinema|preto7||blackout|2700:.3|cam_estof:#45484c:grafite pc_estof:#45484c gr_liso:#1c1d1f cri_susp:#1c1d1f tv50 soundbar95 split_lg barra_led tapete_liso:#47494d
quarto|qua_casal|Suíte do casal|Cabeceira de nogueira de parede a parede, espelho no armário e luz só nas bordas.|marmore|greige,branco,branco,branco|sanca_aberta|branco15||linho_trilho|2700:.5|cam_estof:#b9ae9f:branco pc_ripa:#70503a gr_espelho:#b9ae9f cri_susp:#70503a aran_dupla q_agata tv50 tap_ondas split_lg
quarto|qua_infantil|Criança crescendo|Cama com gavetão, bancada de estudo e chão livre para brincar.|madeira_clara|verde#a9bda3,branco,branco,branco|liso|branco10||rolo_claro|3500:.9|cam_soltbau:#e2dccf:verde gr_liso:#eceae5 banc_est:#c8a77c puff_canelado nichos_p:#c8a77c tapete_redondo:#5d6a58 leao_par arte_sol split_lg
cozinha|coz_americana|Americana branca|Porta branca, metro na parede, bancada de pedra e tudo guardado.|madeira_nogueira|metro#f4f2ec,branco,branco,branco|moldura_spots|branco15|||3000:.8|bal_212gas:#eceae5:granito aer_212vidro:#eceae5 gel_inox aer_gel:#eceae5 cafeteira:#17181a torradeira:#b6b8ba fruteira papel ervas passadeira:#8f8a80
cozinha|coz_italiana|Italiana sem nada à vista|Greige de ponta a ponta, sem puxador e pedra que sobe pela parede.|porc_claro|travertino,greige,greige,greige|sanca_aberta|cor_parede|||3000:.75|bal_212:#b9ae9f:travertino aer_212:#b9ae9f gel_inox aer_gel:#b9ae9f purificador:#eeedea ervas2 lix_sensor:#b6b8ba
cozinha|coz_preta|Preta com pedra branca|Marcenaria preta, calacatta e uma linha de luz.|porc_grafite|calacatta,branco,branco,branco|linhas|preto7|||3500:.9|bal_212:#1c1d1f:calacatta aer_212vidro:#1c1d1f gel_preta aer_gel:#1c1d1f cafeteira:#17181a facas ervas2 lix_sensor:#17181a
cozinha|coz_carvalho|Carvalho por inteiro|Madeira clara embaixo e em cima, quartzo branco e muita luz.|porc_cinza|quadrado#f1efe9,branco,branco,branco|quadro_luz|branco10|||4000:.95|bal_212:#c8a77c:quartzo aer_212:#c8a77c gel_branca aer_gel:#c8a77c chaleira:#dcd3c0 airfryer:#eeedea fruteira ervas passadeira:#8f8a80
cozinha|coz_marinho|Azul e latão|Azul por baixo, branco por cima e metro cor de creme.|espinha|metro#efe8d8,branco,branco,branco|tabica|branco10|||3000:.85|bal_212:#2f4a57:calacatta aer_212:#eceae5 gel_inox aer_gel:#2f4a57 cafeteira:#17181a prat_nog ervas fruteira passadeira:#46484c
cozinha|coz_granilite|Granilite retrô|Granilite no tampo, sálvia nas portas e o azulejo quadrado da casa da avó, novo.|porc_claro|quadrado#dfe6da,branco,branco,branco|liso|branco10|||3500:.9|fogao4:#eeedea coifa_vidro:#b6b8ba bal_158:#8b9883:granilite aer_158:#eceae5 gel_branca aer_gel:#8b9883 torradeira:#eeedea chaleira:#dcd3c0 fruteira ervas passadeira:#6b7a66
cozinha|coz_concreto|Concreto e nogueira|Cinza de obra com madeira escura: loft de gente que cozinha.|cimento|cimenticio,cinza,cinza,cinza|trilho|grafite10|||3000:.8|bal_212:#70503a:cinza aer_158micro:#46494d gel_preta aer_gel:#46494d facas liquidificador:#17181a prat_nog lix_sensor:#17181a passadeira:#46484c
cozinha|coz_grega|Branco e azul do mar|Kit-kat azul, branco em tudo e tempero na janela.|porc_claro|kitkat#5b87a0,branco,branco,branco|liso|branco10|||4000:.95|bal_212gas:#eceae5:quartzo aer_212:#eceae5 gel_branca aer_gel:#eceae5 ervas fruteira purificador:#eeedea airfryer:#eeedea passadeira:#8f8a80
cozinha|coz_compacta|Pequena que faz tudo|Torre com forno e micro, bancada livre e nada em cima dela.|porc_cinza|porcelanato,branco,branco,branco|painel60|aluminio|||4000:1|torre_forno:#eceae5 bal_152:#eceae5:cinza aer_152:#eceae5 gel_uma aer_gel:#eceae5 purificador:#eeedea lix_dupla ganchos
cozinha|coz_vinho|Terracota e nogueira|Kit-kat de barro, madeira escura e luz de fim de tarde.|madeira_carvalho|kitkat#8f4f3a,branco,branco,branco|ripado|madeira|||2700:.8|bal_212:#70503a:travertino aer_212:#ddd6c8 gel_inox aer_gel:#70503a cafeteira:#17181a temperos fruteira ervas passadeira:#a3694c
banheiro|ban_americano|Hotel americano|Metro branco à meia-luz, espelho grande e metal preto.|marmore|metro#f4f2ec,metro#f4f2ec,branco,branco|moldura_spots|sem|||3000:.8|box_canto:#1a1b1c:claro duc_quad:#1a1b1c gab_68:#eceae5:quartzo_preto esp_led68 bacia_acop:#f3f2ee nicho_box toalheiro:#1a1b1c pap_nova:#1a1b1c duchinha:#1a1b1c arm_alto:#eceae5 tap_felpa:#cfc8ba kit_pia:#1a1b1c
banheiro|ban_onix|Preto e ouro|Pedra preta de alto a baixo e metal dourado: pequeno e caro.|porc_grafite|nero,nero,nero,nero|sanca_aberta|sem|||2700:.75|box_pivo:#b8935a:fume duc_quad:#b8935a gab_68:#1c1d1f:nero_ouro esp_led68 bacia_susp:#26272a nicho_box toalheiro:#b8935a pap_nova:#b8935a duchinha:#b8935a tap_felpa:#46484c kit_pia:#b8935a
banheiro|ban_areia|Areia e canelado|Travertino, vidro canelado e madeira clara: banho sem pressa.|porc_claro|travertino,travertino,greige,greige|tabica|sem|||3000:.8|box_canto:#d2d4d6:canelado duc_quad:#d2d4d6 gab_68:#c8a77c:travertino esp_organico bacia_mono:#f3f2ee nicho_box toalheiro:#d2d4d6 pap_nova:#d2d4d6 duchinha:#d2d4d6 arm_alto:#c8a77c tap_felpa:#8f8a80 kit_pia:#d2d4d6
banheiro|ban_mar|Azul de piscina|Kit-kat azul no banho e branco no resto. Acorda qualquer um.|porc_claro|kitkat#4f8aa3,kitkat#4f8aa3,branco,branco|quadro_luz|sem|||4000:1|box_walkin:#d2d4d6:claro duc_quad:#d2d4d6 gab_60:#eceae5:quartzo arm_esp60:#eceae5 bacia_susp:#f3f2ee nicho_box toalheiro:#d2d4d6 pap_nova:#d2d4d6 duchinha:#d2d4d6 tap_felpa:#cfc8ba kit_pia:#d2d4d6
banheiro|ban_granilite|Granilite inteiro|Granilite no chão e na parede, louça sálvia e metal cromado.|porc_cinza|granilite,granilite,branco,branco|liso|sem|||3500:.95|box_curvo:#d2d4d6:claro duc_eletr:#d2d4d6 gab_60:#8b9883:granilite arm_esp60:#8b9883 bacia_acop:#f3f2ee nicho_box toalheiro:#d2d4d6 pap_nova:#d2d4d6 duchinha:#d2d4d6 cesto:#c9b28c tap_felpa:#6b7a66 kit_pia:#d2d4d6
banheiro|ban_cobre|Concreto e cobre|Cimento liso, cobre escovado e luz baixa.|cimento|cimenticio,cimenticio,cinza,cinza|linhas|sem|||3000:.75|box_pivo:#b87a5c:claro duc_quad:#b87a5c gab_68nicho:#46494d:cinza_cobre esp_moldura:#b87a5c bacia_susp:#a3a5a6 nicho_box termico:#b87a5c pap_nova:#b87a5c duchinha:#b87a5c tap_felpa:#46484c kit_pia:#b87a5c
banheiro|ban_familia|Família inteira|Muito armário, toalha para todo mundo e chão que não escorrega.|porc_cinza|quadrado#f1efe9,quadrado#f1efe9,quadrado#f1efe9,quadrado#f1efe9|quadro_luz|sem|||4000:1|box_canto:#d2d4d6:claro duc_eletr:#d2d4d6 gab_68:#eceae5:quartzo arm_esp68:#eceae5 bacia_acop:#f3f2ee nicho_box toalheiro:#d2d4d6 pap_nova:#d2d4d6 duchinha:#d2d4d6 arm_alto:#eceae5 cesto:#c9b28c ganchos_b:#d2d4d6 tap_felpa:#8f8a80 kit_pia:#d2d4d6
banheiro|ban_jardim|Banho no jardim|Verde de mata, madeira e planta que gosta de vapor.|madeira_cinza|metro_verde,metro_verde,branco,branco|ripado|sem|||3000:.85|box_walkin:#1a1b1c:claro duc_quad:#1a1b1c gab_60apoio:#70503a:travertino_preto esp_pilula bacia_mono:#f3f2ee nicho_box toalheiro:#1a1b1c pap_nova:#1a1b1c duchinha:#1a1b1c tap_ripa planta_jiboia prat_vaso kit_pia:#1a1b1c
banheiro|ban_rosa|Barro claro|Kit-kat cor de argila, louça branca e latão.|marmore|kitkat#c79c86,kitkat#c79c86,branco,branco|tabica|sem|||2700:.85|box_curvo:#b8935a:canelado duc_quad:#b8935a gab_60:#ddd6c8:quartzo_ouro esp_organico bacia_susp:#f3f2ee nicho_box toalheiro:#b8935a pap_nova:#b8935a duchinha:#b8935a tap_felpa:#cfc8ba kit_pia:#b8935a
banheiro|ban_noite|Grafite e nogueira|Pedra cinza-escura, nogueira e LED atrás do espelho.|porc_grafite|cimenticio#6d7074,cimenticio#6d7074,grafite,grafite|linhas|sem|||3000:.7|box_canto:#1a1b1c:fume duc_quad:#1a1b1c gab_68nicho:#70503a:nero_preto esp_led68 bacia_susp:#26272a nicho_box termico:#1a1b1c pap_nova:#1a1b1c duchinha:#1a1b1c arm_alto:#70503a tap_felpa:#46484c kit_pia:#1a1b1c
corredor|cor_galeria|Galeria|Quadros em linha, luz em cima de cada um e chão contínuo.|madeira_carvalho|branco,branco,branco,branco|linhas|branco15|||3000:.8|arte_arcos arte_linhas arte_formas passadeira:#8f8a80 planta_espada
corredor|cor_escuro|Corredor de cinema|Paredes escuras e luz rente ao chão: a porta do fundo vira cena.|porc_grafite|grafite,grafite,grafite,grafite|cinema|preto7|||2700:.4|aran_barra aran_disco q_abs_preto arte_grade arte_tinta passadeira:#46484c
corredor|cor_verde|Corredor verde|Verde de cima a baixo, planta e madeira.|espinha|verde#3a5143,verde#3a5143,branco,branco|liso|madeira|||3000:.8|musgo planta_espada:#a9694b planta_alta esp_organico arte_formas arte_linhas passadeira:#6b7a66
corredor|cor_espelho|O dobro da largura|Espelho de corpo inteiro e branco com brilho: o corredor abre.|porc_claro|branco,branco,branco,branco|quadro_luz|branco10|||4000:1|esp_corpo esp_alto arte_linhas arte_formas planta_espada
corredor|cor_guarda|Corredor que guarda|Cabideiro, banco e sapato fora do caminho.|madeira_clara|greige,branco,branco,branco|tabica|branco15|||3000:.85|rack_flutuante esp_pilula relogio q_ondas passadeira:#8f8a80
corredor|cor_argila|Barro e latão|Terracota na parede comprida, arandela e tapete.|cimento|terracota,branco,branco,branco|liso|madeira|||2700:.75|aran_dupla arte_sol arte_arcos passadeira:#a3694c planta_espada:#a9694b
corredor|cor_praia|Corredor de praia|Branco, madeira clara e quadros de mar.|madeira_clara|branco,azul#9fb8c4,branco,branco|liso|branco15|||3500:.9|q_ondas arte_linhas rack_oak planta_folha passadeira:#8f8a80
corredor|cor_loft|Loft industrial|Tijolo à vista, trilho preto e cimento no chão.|cimento|branco,branco,tijolo,branco|trilho|preto7|||3000:.9|arte_grade q_abs_preto rack_preto planta_espada passadeira:#46484c
corredor|cor_hotel|Andar de hotel|Nogueira no chão, arandela entre os quadros e espelho alto.|madeira_nogueira|greige,greige,greige,greige|sanca_aberta|branco20|||2700:.8|aran_dupla q_azul_ouro esp_alto arte_sol passadeira:#6d6257
corredor|cor_marmore|Mármore e luz|Mármore claro de ponta a ponta e linha de luz no teto.|marmore_calacatta|branco,marmore,marmore,branco|linhas|aluminio|||4000:.9|aran_barra esp_organico planta_espada
varanda|var_verde|Varanda jardim|Planta em toda volta, poltrona e luz de noite.|madeira_cinza|branco,branco,branco,branco|liso|branco10|||2700:.7|polt_aberta polt_madeira lat_pedestal planta_monstera planta_folha planta_espada musgo piso_globo
varanda|var_gourmet|Varanda para receber|Mesa, bancos e música.|porc_cinza|tijolo_branco,branco,branco,branco|ripado|branco10|||3000:.8|mesa_oak banqueta banqueta puff_cubo planta_alta caixa_estante aran_barra
varanda|var_leitura|Canto de leitura|Uma poltrona funda, manta e café.|madeira_clara|textura,branco,branco,branco|liso|branco10|||2700:.7|polt_concha lat_pedestal tapete_redondo:#cfc8bb planta_jiboia planta_folha piso_led
varanda|var_preta|Varanda urbana|Preto, concreto e verde escuro.|cimento|concreto,branco,branco,branco|trilho|preto7|||3000:.7|polt_giro_cinza lat_preta planta_espada:#2a2b2d planta_alta aran_barra puff_cubo
escritorio|esc_claro|Foco claro|Mesa limpa, luz neutra e parede branca atrás de você na chamada.|porc_claro|branco,branco,cinza,branco|linhas|branco10|||4000:1|mesa_branca monitor34 teclado mouse esc_cinza luz_monitor estante_fina planta_espada arte_formas split_lg robo
escritorio|esc_nogueira|Escritório de sócio|Nogueira, couro e estante com os livros da casa.|madeira_nogueira|verde#2d4034,branco,branco,branco|madeira_ilha|nogueira|||3000:.8|mesa_nogueira esc_cinza monitor34 teclado estante_exib polt_lounge livros q_agata tapete_borda piso_arco split_lg
escritorio|esc_loft|Ateliê|Tijolo, ferro e luz de trilho.|cimento|tijolo,branco,branco,branco|trilho|preto7|||3500:.9|mesa_oak esc_cinza monitor34 teclado estante_metal quadro_ q_montanha planta_alta tapete_blocos split_lg
escritorio|esc_stream|Estúdio de gravação|Fundo iluminado, som abafado e mesa larga.|carpete|grafite,preto,grafite,grafite|cinema|preto7|||4000:.6:#38b6ff|mesa_gamer monitor34 teclado mouse pc_gamer gamer_alta hexagonos barra_led suporte_fone tapete_liso:#47494d split_lg
lavanderia|lav_clara|Clara com carvalho|Metro branco, piso de madeira que pode molhar e tudo guardado atrás das portas.|madeira_clara|metro,metro,branco,branco|quadro_luz|branco10|||4000:1|tq_gab:#f1efe9 ls_lg:#edeeee bc_maq ar_90:#c8a77c vr_tetov:#e8e7e3 ct_vime:#c9b28c planta_jiboia
lavanderia|lav_grafite|Grafite de verdade|Escuro, liso e bem iluminado, com louça preta.|porc_grafite|nero,grafite,grafite,grafite|linhas|preto7|||3500:.95|tq_coluna:#26272a ls_lg:#232427 bc_maq ar_90n:#46494d vr_teto:#1a1b1c ct_vime:#7a5a3e
lavanderia|lav_salvia|Verde sálvia|Kit-kat verde atrás do tanque, armário na mesma cor e quartzo claro.|porc_claro|kitkat#8fa08a,branco,branco,branco|liso|branco10|||3500:1|tq_gab:#f1efe9 ls_samsung:#eceded bc_maq ar_90n:#8b9883 vr_teto:#e8e7e3 ct_vime:#c9b28c planta_jiboia
lavanderia|lav_industrial|Industrial|Cimento queimado, varal preto no teto e nada escondido.|cimento|cimenticio,cinza,cinza,cinza|linhas|preto7|||3500:.95|tq_p:#9c9ea0 ls_samsung:#4a4d51 bc_maq ar_60:#1c1d1f vr_teto:#1a1b1c spot_sobrepor:#141415
lavanderia|lav_terracota|Terracota|Kit-kat de barro, madeira e luz quente.|madeira_carvalho|kitkat#b0704f,branco,branco,branco|liso|madeira|||3000:1|tq_gab:#cbbda6 ls_samsung:#eceded bc_maq ar_90:#70503a vr_teto:#e8e7e3 ct_vime:#7a5a3e planta_espada:#a9694b
lavanderia|lav_azul|Azul de sabão|Metro branco, armário azul e chão claro.|porc_claro|metro#f2f0ea,branco,branco,branco|quadro_luz|branco10|||4000:1|tq_coluna:#2f4a57 ls_lg:#edeeee bc_maq ar_90:#2f4a57 vr_tetov:#e8e7e3 ct_vime:#e3ddd0
lavanderia|lav_praia|Azulejo de praia|Kit-kat azul-claro, branco e palha. Roupa seca com cara de férias.|madeira_clara|kitkat#8fb7c4,branco,branco,branco|ripado|branco10|||4000:1|tq_gab:#f1efe9 ls_lg:#edeeee bc_maq ar_90:#eceae5 vr_tetov:#e8e7e3 ct_vime:#e3ddd0 planta_jiboia
lavanderia|lav_marmore|Calacatta|Pedra branca até o teto e marcenaria nogueira: ninguém diz que é lavanderia.|marmore|calacatta,calacatta,branco,branco|quadro_luz|branco10|||3500:1|tq_gabnog:#f1efe9 ls_samsung:#eceded bc_maq ar_90:#70503a vr_teto:#e8e7e3 ct_vime:#7a5a3e
lavanderia|lav_preta|Preta e madeira|Quadradinho preto, madeira clara e metal escuro.|porc_grafite|quadrado#232427,branco,branco,branco|linhas|preto7|||3500:1|tq_coluna:#26272a ls_samsung:#4a4d51 bc_maq ar_90:#c8a77c vr_teto:#1a1b1c ct_vime:#c9b28c planta_espada:#2a2b2d
lavanderia|lav_granilite|Granilite|Granilite com pontinhos coloridos e armário cor de areia.|porc_cinza|granilite,branco,branco,branco|liso|branco10|||4000:1|tq_gab:#f1efe9 ls_lg:#edeeee bc_maq ar_90n:#b9ae9f vr_tetov:#e8e7e3 ct_vime:#e3ddd0
closet|clo_carvalho|Closet aberto|Roupa à vista, luz em cada prateleira e puff no meio.|madeira_carvalho|branco,branco,greige,branco|sanca_aberta|branco15|||3000:.85|gr_closet:#c8a77c esp_corpo puff_canelado tapete_redondo:#cfc8bb pend_globo
closet|clo_preto|Closet de vitrine|Vidro fumê, preto e LED: a roupa vira exposição.|porc_grafite|grafite,grafite,grafite,grafite|linhas|preto7|||3000:.7|gr_vidro:#1c1d1f esp_led puff_cubo barra_led
closet|clo_espelho|Closet com penteadeira|Espelho com luz, gaveta e porta de espelho no armário.|marmore|greige,branco,branco,branco|quadro_luz|branco15|||3500:.9|gr_espelho:#ddd6c8 banc_esp:#eceae5 puff_canelado tapete_liso:#cfc8bb
closet|clo_branco|Closet que some|Portas brancas até o teto: parece parede.|madeira_clara|branco,branco,branco,branco|liso|branco10|||3500:.9|gr_liso:#eceae5 esp_alto puff_cubo tapete_redondo:#8f9194`;
var mat = (s) => {
  const [o, c] = s.split("#");
  return { o, c: c ? "#" + c : null };
};
var RECEITAS2 = {};
for (const l of T.trim().split("\n")) {
  const [b, id, nome, frase, piso, par, teto, rod, painel, cort, lz, pc] = l.split("|"), [k, f, cor] = lz.split(":"), P2 = par.split(","), K = +k, F = +f, q = (int, k2, cor2 = null) => ({ on: true, int, k: k2, cor: cor2 });
  (RECEITAS2[b] ||= []).push({ id, nome, frase, piso: mat(piso), paredes: Object.fromEntries(["fun", "dir", "tras", "esq"].map((q2, i) => [q2, mat(P2[i])])), teto: mat(teto), rodape: mat(rod || "branco10"), ...painel ? { painel: mat(painel) } : {}, ...cort ? { cortina: mat(cort) } : {}, luz: { exp: F < 0.6 ? 0.25 : 0, g: [q(F, K), q(Math.min(1, F + 0.15), K), q(0.9, Math.min(K, 3e3)), q(0.65, Math.min(K, 3e3)), q(1, Math.min(K, b === "cozinha" || b === "banheiro" ? 4e3 : 3e3), cor || null), q(1, 2700), q(1, 6500), q(1, 4e3)] }, pecas: pc.split(" ").filter((x) => x && !/_$/.test(x)).map((x) => {
    const [o, c, p] = x.split(":");
    return [o, c || null, ...p ? [p] : []];
  }) });
}

// v2/js/banco/colecao.js
var N = "#70503a";
var C = "#c8a77c";
var P = "#1a1b1c";
var O = "#b8935a";
var I = "#d2d4d6";
var B = "#b87a5c";
var COLECAO = [
  {
    id: "sg_nogueira",
    nome: "Nogueira e travertino",
    frase: "Madeira escura, pedra quente e linho cru. A mesma nogueira sai do painel da TV e vira o balcão da cozinha.",
    cor: ["#70503a", "#d6c7ae", "#ebe9e4"],
    piso: "porc_claro",
    mol: "porc_claro",
    f: "greige",
    b: "branco",
    rv: "travertino",
    i: N,
    s: "#ddd6c8",
    m: N,
    pd: "travertino",
    mt: O,
    bc: "#cfc3ad",
    tp: "#cfc8bb",
    teto: "sanca_aberta",
    rod: "branco15",
    pn: "ripado_nog",
    ct: "linho_trilho",
    k: 2700,
    l: 0.65,
    sala: "sofa_nuvem tap_creme centro_marm tv65 polt_madeira lat_pedestal:#d9d4ca planta_alta q_agata aran_dupla vaso_ceramica livros split_lg",
    cama: "cam_ripa:#70503a:areia",
    ban: "ban_calacatta"
  },
  {
    id: "sg_oliva",
    nome: "Verde-oliva e latão",
    frase: "Armário oliva, veio de calacatta e brilho de latão só onde a mão toca. Elegante de dia e de noite.",
    cor: ["#4b5443", "#b8935a", "#e9e7e3"],
    piso: "espinha",
    mol: "marmore_calacatta",
    f: "verde#4b5443",
    b: "branco",
    rv: "calacatta",
    i: "#4b5443",
    s: "#4b5443",
    m: N,
    pd: "calacatta",
    mt: O,
    bc: "#6b6f58",
    tp: "#cfc8bb",
    teto: "sanca_aberta",
    rod: "branco15",
    pn: "marmore_claro",
    ct: "linho_trilho",
    k: 2700,
    l: 0.7,
    sala: "sofa_cyprus tapete_grande:#cfc8bb centro_oval tv65 polt_giro_creme pend_globo3 vaso_latao arte_folha lat_gaveta planta_folha split_lg",
    cama: "cam_canel:#6c7a6a:verde",
    ban: "ban_verde"
  },
  {
    id: "sg_noite",
    nome: "Preto, nogueira e luz",
    frase: "Tudo escuro e nada pesado: linhas de luz desenham o teto, a bancada e o painel.",
    cor: ["#1c1d1f", "#70503a", "#e2b27a"],
    piso: "porc_grafite",
    mol: "porc_grafite",
    f: "grafite",
    b: "cinza",
    rv: "nero",
    i: "#1c1d1f",
    s: N,
    m: N,
    pd: "nero",
    mt: P,
    bc: "#3c3e42",
    tp: "#47494d",
    teto: "linhas",
    rod: "preto7",
    pn: "liso_led",
    ct: "blackout",
    k: 2700,
    l: 0.8,
    sala: "sofa_couro tapete_liso:#47494d centro_preta tv75 soundbar95 subwoofer lat_preta q_abs_preto piso_led split_lg",
    cama: "cam_led:#1c1d1f:grafite",
    ban: "ban_onix"
  },
  {
    id: "sg_areia",
    nome: "Areia e carvalho",
    frase: "Parede com textura de barro claro, carvalho e formas redondas. Silêncio para os olhos.",
    cor: ["#d8cbb6", "#c8a77c", "#efe9de"],
    piso: "madeira_clara",
    mol: "porc_claro",
    f: "textura",
    b: "branco",
    rv: "kitkat#eae6dc",
    i: "#d8cbb6",
    s: C,
    m: C,
    pd: "quartzo",
    mt: O,
    bc: "#cfc3ad",
    tp: "#cfc8bb",
    teto: "sanca_aberta",
    rod: "cor_parede",
    pn: "baixo",
    ct: "voal",
    k: 3e3,
    l: 0.8,
    sala: "sofa_bloco tapete_redondo:#cfc8bb centro_organica:#cdbfa9 rack_oak tv55 polt_giro_creme pend_tecido vaso_ceramica planta_monstera almo_la split_lg",
    cama: "cam_baixa:#c8a77c:areia",
    ban: "ban_areia"
  },
  {
    id: "sg_petroleo",
    nome: "Azul-petróleo e cobre",
    frase: "Um azul profundo de ponta a ponta, mármore claro e cobre polido. Presença de restaurante.",
    cor: ["#23434b", "#b87a5c", "#e9e7e3"],
    piso: "madeira_carvalho",
    mol: "marmore_calacatta",
    f: "azul#23434b",
    b: "branco",
    rv: "calacatta",
    i: "#23434b",
    s: "#eceae5",
    m: N,
    pd: "calacatta",
    mt: B,
    bc: "#a9694b",
    tp: "#cfc8bb",
    teto: "tabica",
    rod: "branco15",
    pn: "ripado_nog",
    ct: "veludo",
    k: 3e3,
    l: 0.7,
    sala: "sofa_encosto_couro tap_ondas centro_marm tv65 polt_giro_creme q_azul_ouro piso_curva vaso_latao lat_pedestal:#d9d4ca split_lg",
    cama: "cam_estof:#33445c:branco",
    ban: "ban_azul"
  },
  {
    id: "sg_barro",
    nome: "Mediterrâneo",
    frase: "Terracota, granilite e azulejo feito à mão. Sol de fim de tarde o ano inteiro.",
    cor: ["#b0704f", "#dcd9d2", "#c8a77c"],
    piso: "porc_claro",
    mol: "porc_claro",
    f: "terracota",
    b: "branco",
    rv: "kitkat#c79c86",
    i: "#b0704f",
    s: "#eceae5",
    m: C,
    pd: "granilite",
    mt: P,
    bc: "#a3694c",
    tp: "#a4664a",
    teto: "madeira_ilha",
    rod: "branco15",
    pn: "baixo",
    ct: "linho_varao",
    k: 2700,
    l: 0.8,
    sala: "sofa_nuvem tapete_arcos centro_madeira rack_oak tv55 polt_madeira arte_sol vaso_ceramica planta_espada:#a9694b pend_tecido split_lg",
    cama: "cam_palha:#c8a77c:branco",
    ban: "ban_terracota"
  },
  {
    id: "sg_caramelo",
    nome: "Concreto e caramelo",
    frase: "Cimento liso, couro cor de caramelo e preto fino. Loft de cinema, sem parecer obra.",
    cor: ["#a7a8a8", "#9a5f38", "#1c1d1f"],
    piso: "cimento",
    mol: "cimento",
    f: "cimento",
    b: "branco",
    rv: "cimenticio",
    i: "#46494d",
    s: C,
    m: C,
    pd: "cinza",
    mt: P,
    bc: "#9a5f38",
    tp: "#8f9194",
    teto: "trilho",
    rod: "sem",
    pn: "cimento",
    ct: "lamina_preta",
    k: 3e3,
    l: 0.85,
    sala: "sofa_couro tapete_degrade centro_retang tv65 polt_lounge piso_curva estante_metal q_montanha planta_alta split_lg",
    cama: "cam_solt:#1c1d1f:grafite",
    ban: "ban_industrial"
  },
  {
    id: "sg_branco",
    nome: "Branco de galeria",
    frase: "Branco sobre branco, sem puxador e sem fio à vista. Quem aparece é a luz, e um quadro.",
    cor: ["#f2f0ea", "#dcdad5", "#232427"],
    piso: "porc_claro",
    mol: "porc_claro",
    f: "branco",
    b: "branco",
    rv: "calacatta",
    i: "#eceae5",
    s: "#eceae5",
    m: C,
    pd: "calacatta",
    mt: I,
    bc: "#d9d6cf",
    tp: "#cfc8bb",
    teto: "quadro_luz",
    rod: "sem",
    pn: "marmore_claro",
    ct: "voal",
    k: 3500,
    l: 0.85,
    sala: "sofa_bloco tap_ondas centro_marm tv65 polt_giro_cinza arte_tinta piso_globo vaso_branco lat_pedestal:#d9d4ca split_lg",
    cama: "cam_estof:#e2dccf:branco",
    ban: "ban_minimal"
  },
  {
    id: "sg_vinho",
    nome: "Vinho e nogueira",
    frase: "Cor de vinho fosca, madeira escura e pedra clara. A casa inteira com clima de adega.",
    cor: ["#57292e", "#70503a", "#e9e3d8"],
    piso: "madeira_nogueira",
    mol: "marmore",
    f: "terracota#57292e",
    b: "greige",
    rv: "calacatta",
    i: "#57292e",
    s: N,
    m: N,
    pd: "calacatta",
    mt: O,
    bc: "#7a4043",
    tp: "#cfc8bb",
    teto: "sanca_aberta",
    rod: "nogueira",
    pn: "nichos",
    ct: "veludo",
    k: 2700,
    l: 0.65,
    sala: "sofa_cyprus tapete_borda centro_oval tv65 polt_lounge aran_dupla caixa_estante livros vaso_latao q_agata split_lg",
    cama: "cam_palha:#70503a:terracota",
    ban: "ban_calacatta"
  },
  {
    id: "sg_jardim",
    nome: "Jardim de inverno",
    frase: "Sálvia, carvalho e verde vivo em cada canto. A planta faz parte do projeto, não é enfeite.",
    cor: ["#8b9883", "#c8a77c", "#5d6f5b"],
    piso: "madeira_carvalho",
    mol: "porc_claro",
    f: "verde#a9b3a0",
    b: "branco",
    rv: "kitkat#93a08a",
    i: "#8b9883",
    s: C,
    m: C,
    pd: "quartzo",
    mt: O,
    bc: "#6b7a66",
    tp: "#5d6a58",
    teto: "ripado",
    rod: "madeira",
    pn: "baixo",
    ct: "linho_trilho",
    k: 3e3,
    l: 0.85,
    sala: "sofa_apex tapete_liso:#cfc8bb centro_madeira rack_oak tv55 musgo planta_monstera planta_alta planta_jiboia polt_madeira pend_tecido split_lg",
    cama: "cam_ripa:#c8a77c:verde",
    ban: "ban_jardim"
  },
  {
    id: "sg_contraste",
    nome: "Carvalho e preto",
    frase: "Madeira clara embaixo, preto em cima e uma pedra só ligando tudo. Moderno sem ficar frio.",
    cor: ["#c8a77c", "#1c1d1f", "#f2f0ea"],
    piso: "porc_cinza",
    mol: "porc_cinza",
    f: "preto",
    b: "branco",
    rv: "nero",
    i: C,
    s: "#1c1d1f",
    m: C,
    pd: "nero",
    mt: P,
    bc: "#1d1e20",
    tp: "#8f9194",
    teto: "linhas",
    rod: "preto7",
    pn: "ripado_preto",
    ct: "rolo_preto",
    k: 3e3,
    l: 0.85,
    sala: "sofa_apex tapete_blocos centro_preta tv65 polt_giro_cinza arte_grade piso_led lat_preta planta_espada:#2a2b2d split_lg",
    cama: "cam_solt:#1c1d1f:grafite",
    ban: "ban_preto"
  },
  {
    id: "sg_rose",
    nome: "Argila rosada",
    frase: "Tom de pele, travertino e curvas suaves. Delicado, quente e muito fotogênico.",
    cor: ["#c9a79a", "#d6c7ae", "#f1ece4"],
    piso: "porc_claro",
    mol: "porc_claro",
    f: "terracota#c9a79a",
    b: "branco",
    rv: "travertino",
    i: "#c2a094",
    s: "#e9e2d8",
    m: C,
    pd: "travertino",
    mt: O,
    bc: "#b98f80",
    tp: "#cfc8bb",
    teto: "sanca_aberta",
    rod: "branco10",
    pn: "baixo",
    ct: "voal",
    k: 2700,
    l: 0.8,
    sala: "sofa_nuvem tapete_redondo:#cfc8bb centro_organica:#cdbfa9 rack_branco tv55 polt_giro_creme esp_organico arte_arcos vaso_ceramica pend_globo planta_mesa split_lg",
    cama: "cam_canel:#e2dccf:branco",
    ban: "ban_rosa"
  },
  {
    id: "sg_cinema",
    nome: "Cinema e jantar",
    frase: "Tela de 85, som em volta e balcão de bar iluminado. Apagou a luz, virou sessão.",
    cor: ["#46484c", "#1c1d1f", "#e2b27a"],
    piso: "madeira_cinza",
    mol: "porc_grafite",
    f: "preto",
    b: "grafite",
    rv: "cimenticio#6d7074",
    i: "#46494d",
    s: "#46494d",
    m: N,
    pd: "nero",
    mt: P,
    bc: "#8d8c89",
    tp: "#47494d",
    teto: "cinema",
    rod: "preto7",
    pn: "liso_led",
    ct: "blackout",
    k: 2700,
    l: 0.75,
    sala: "sofa_retratil:#8e9094 tapete_grande:#8f9194 tv85 soundbar95 subwoofer lat_preta assistente q_ondas piso_led split_lg",
    cama: "cam_led:#1c1d1f:grafite",
    ban: "ban_noite"
  },
  {
    id: "sg_neon",
    nome: "Gamer de luxo",
    frase: "Setup completo de frente para o sofá e luz violeta que acompanha a bancada da cozinha.",
    cor: ["#2a2b2f", "#7a5cff", "#b9babc"],
    piso: "porc_grafite",
    mol: "porc_grafite",
    f: "grafite",
    b: "cinza",
    rv: "nero",
    i: "#1c1d1f",
    s: "#46494d",
    m: N,
    pd: "nero",
    mt: P,
    bc: "#2b2c30",
    tp: "#47494d",
    teto: "linhas",
    rod: "aluminio",
    pn: "hexa",
    ct: "rolo_preto",
    k: 4e3,
    l: 0.8,
    led: "#7a5cff",
    sala: "mesa_gamer monitor34 teclado mouse pc_gamer gamer_alta tv65 ps5 sofa_apex tapete_liso:#47494d hexagonos barra_led split_lg",
    cama: "cam_led:#1c1d1f:grafite",
    ban: "ban_noite"
  },
  {
    id: "sg_costa",
    nome: "Costa moderna",
    frase: "Azul de maré, madeira lavada e linho. Fresco como janela aberta.",
    cor: ["#8fb0bd", "#e9e3d8", "#8d857b"],
    piso: "madeira_cinza",
    mol: "porc_claro",
    f: "azul#9fb8c4",
    b: "branco",
    rv: "kitkat#8fb7c4",
    i: "#7f9eab",
    s: "#eceae5",
    m: C,
    pd: "quartzo",
    mt: I,
    bc: "#8fa6b0",
    tp: "#cfc8bb",
    teto: "ripado",
    rod: "branco15",
    pn: "baixo",
    ct: "voal",
    k: 3500,
    l: 0.9,
    sala: "sofa_bloco tapete_onda centro_madeira rack_oak tv55 q_ondas polt_madeira almo_marinho vent_madeira planta_folha split_lg",
    cama: "cam_ripa:#c8a77c:azul",
    ban: "ban_mar"
  },
  {
    id: "sg_hotel",
    nome: "Cobertura cinco estrelas",
    frase: "Greige, mármore com veio dourado e luz só nas bordas. Chegar em casa parece fazer check-in.",
    cor: ["#b9ae9f", "#e6e4e0", "#b8935a"],
    piso: "marmore_calacatta",
    mol: "marmore_calacatta",
    f: "greige",
    b: "greige",
    rv: "calacatta",
    i: "#b9ae9f",
    s: "#b9ae9f",
    m: N,
    pd: "calacatta",
    mt: O,
    bc: "#cfc3ad",
    tp: "#cfc8bb",
    teto: "sanca_aberta",
    rod: "cor_parede",
    pn: "moldura_led",
    ct: "veludo",
    k: 2700,
    l: 0.65,
    sala: "sofa_cyprus tapete_grande:#cfc8bb centro_marm tv75 polt_giro_creme pend_globo3 lat_pedestal:#d9d4ca vaso_latao arte_tinta aran_disco split_lg",
    cama: "cam_estof:#b9ae9f:branco",
    ban: "ban_calacatta"
  }
];
var V = (x) => {
  const [o, c] = x.split("#");
  return { o, c: c ? "#" + c : null };
};
var PC = (t) => t.split(" ").map((x) => {
  const [o, c, a] = x.split(":");
  return [o, c || null, ...a ? [a] : []];
});
var LZ = (g, k = 1) => ({ exp: 0, g: [[g.l * k, g.k], [Math.min(1, g.l * k + 0.15), g.k], [0.9, g.k], [0.65, Math.min(3e3, g.k)], [1, g.k, g.led || null], [1, 2700], [1, 6500], [1, 4e3]].map(([int, k2, cor = null]) => ({ on: true, int, k: k2, cor })) });
var esc = (c) => {
  const n = parseInt(c.slice(1), 16);
  return (n >> 16) * 0.3 + (n >> 8 & 255) * 0.59 + (n & 255) * 0.11 < 95;
};
var ARM = /^(gab|arm|ar_|tq_|gr_|pc_ripa|cri|clo|pq|banc_e|nichos_p|ponte)/;
var MET = /^(box|duc|toalheiro|pap_|termico|kit_pia|ganchos|esp_moldura)/;
var veste = (r, g, mol) => {
  if (!r) return null;
  const pd = (o) => /^(kitkat|metro|calacatta|travertino|marmore|nero|quadrado|granilite|porcelanato|cimenticio|concreto|tijolo)/.test(o);
  return {
    ...r,
    piso: V(mol ? g.mol : g.piso),
    paredes: Object.fromEntries(Object.entries(r.paredes).map(([k, v]) => [k, pd(v.o) ? V(g.rv) : k === "fun" ? V(g.f) : V(g.b)])),
    teto: r.teto,
    rodape: pd(r.paredes.fun?.o || "") ? r.rodape : V(g.rod),
    luz: LZ(g, 1.25),
    pecas: r.pecas.map(([o, c, a]) => MET.test(o) ? [o, g.mt, ...a ? [a] : []] : ARM.test(o) ? [o, /^gab/.test(o) ? g.i : g.s, ...a ? [/_(ouro|preto|cobre)$/.test(a) ? g.pd + a.match(/_\w+$/)[0] : g.pd] : []] : /^nicho_box/.test(o) ? [o, null, g.pd] : /^tap(ete)?_(liso|redondo|felpa)|passadeira/.test(o) ? [o, g.tp] : [o, c, ...a ? [a] : []])
  };
};
function poeColecao(T3) {
  const acha = (t, i) => T3[t]?.find((r) => r.id === i) || T3[t]?.[0], novo = Object.fromEntries(Object.keys(T3).map((t) => [t, []])), AC = [];
  for (const g of COLECAO) {
    const x = { id: g.id, nome: g.nome, frase: g.frase, col: 1 }, pa = (f, b = g.b) => ({ fun: V(f), dir: V(b), tras: V(b), esq: V(b) }), ge = { ...x, piso: V(g.piso), teto: V(g.teto), rodape: V(g.rod), cortina: V(g.ct), luz: LZ(g) }, px = esc(g.i) ? "#17181a" : "#eeedea", bal = [g.i === N || g.m === g.i ? "pen_ilha" : g.pn === "marmore_claro" || g.pn === "moldura_led" ? "pen_bar" : "pen_ilha", g.i, g.pd];
    novo.sala.push({ ...ge, paredes: pa(g.f), painel: V(g.pn), pecas: PC(g.sala) });
    novo.cozinha.push({ ...ge, piso: V(g.mol), paredes: pa(g.rv), luz: LZ(g, 1.2), balcao: bal, banco: g.bc, pecas: [["bal_212", g.i, g.pd], [esc(g.s) && g.s !== N ? "aer_212vidro" : "aer_212", g.s], [esc(g.i) ? "gel_preta" : "gel_inox"], ["aer_gel", g.s], ["cafeteira", px], [g.m === N ? "prat_nog" : "ervas"], ["facas"], ["fruteira"], ["passadeira", g.tp], ["lix_sensor", px]] });
    novo.quarto.push({ ...ge, paredes: pa(g.f), luz: LZ(g, 0.9), pecas: [...PC(g.cama), [esc(g.s) ? "gr_vidro" : "gr_espelho", g.s], ["cri_susp", g.m], ["aran_globo"], ["tapete_liso", g.tp], [{ sg_costa: "q_ondas", sg_vinho: "q_agata", sg_noite: "q_abs_preto", sg_barro: "arte_sol", sg_jardim: "arte_folha" }[g.id] || "arte_montes"], ["tv50"], ["split_lg"]] });
    const o = { banheiro: g.ban, lavanderia: esc(g.i) ? "lav_grafite" : "lav_clara", closet: esc(g.s) ? "clo_preto" : g.m === C ? "clo_carvalho" : "clo_espelho", escritorio: g.id === "sg_neon" ? "esc_stream" : g.m === N ? "esc_nogueira" : "esc_claro", corredor: esc(g.i) ? "cor_hotel" : "cor_galeria", varanda: g.id === "sg_jardim" ? "var_verde" : esc(g.s) ? "var_preta" : "var_gourmet" };
    for (const t in o) if (T3[t]?.length) novo[t].push({ ...veste(acha(t, o[t]), g, /banheiro|lavanderia|varanda/.test(t)), ...x, ...t === "closet" || t === "escritorio" ? { cortina: V(g.ct) } : {} });
    AC.push({ ...x, cor: g.cor, sala: g.id, cozinha: g.id, quarto: g.id, ...Object.fromEntries(Object.keys(o).map((t) => [t, g.id])), balcao: bal, banco: g.bc });
  }
  for (const t in novo) T3[t] = [...novo[t], ...T3[t]];
  return AC;
}

// v2/js/banco/extras.js
var T2 = {};
for (const b of /* @__PURE__ */ new Set([...Object.keys(RECEITAS), ...Object.keys(RECEITAS2)])) T2[b] = [...RECEITAS[b] || [], ...RECEITAS2[b] || []];
var CASA = poeColecao(T2);
var ACABAMENTOS = [
  ...CASA,
  { id: "claro", nome: "Claro e amplo", cor: ["#f2f0ea", "#d9c7a4", "#ffffff"], sala: "claro", cozinha: "minimal", banheiro: "ban_minimal", quarto: "qua_branco", lavanderia: "lav_clara", corredor: "cor_espelho", varanda: "var_leitura", escritorio: "esc_claro", closet: "clo_branco", balcao: ["pen_ilha", "#eceae5", "quartzo"], banco: "#cfc3ad" },
  { id: "japandi", nome: "Japandi", cor: ["#e8e0d2", "#c8a77c", "#8b9883"], sala: "japandi", cozinha: "coz_carvalho", banheiro: "ban_areia", quarto: "qua_japandi", lavanderia: "lav_clara", corredor: "cor_guarda", varanda: "var_leitura", escritorio: "esc_claro", closet: "clo_carvalho", balcao: ["pen_ilha", "#c8a77c", "quartzo"], banco: "#cfc3ad" },
  { id: "grafite", nome: "Grafite e nogueira", cor: ["#46494d", "#70503a", "#b9babc"], sala: "grafite", cozinha: "grafite", banheiro: "ban_noite", quarto: "qua_grafite", lavanderia: "lav_grafite", corredor: "cor_escuro", varanda: "var_preta", escritorio: "esc_nogueira", closet: "clo_preto", balcao: ["pen_ilha", "#46494d", "nero"], banco: "#3c3e42" },
  { id: "verde", nome: "Verde e madeira", cor: ["#35483d", "#c8a77c", "#f2f0ea"], sala: "tropical", cozinha: "floresta", banheiro: "ban_jardim", quarto: "qua_floresta", lavanderia: "lav_salvia", corredor: "cor_verde", varanda: "var_verde", escritorio: "esc_nogueira", closet: "clo_carvalho", balcao: ["pen_ilha", "#35483d", "travertino"], banco: "#5c6b58" },
  { id: "marinho", nome: "Azul e nogueira", cor: ["#1f3044", "#70503a", "#f2f0ea"], sala: "marinho", cozinha: "coz_marinho", banheiro: "ban_azul", quarto: "qua_marinho", lavanderia: "lav_clara", corredor: "cor_galeria", varanda: "var_leitura", escritorio: "esc_claro", closet: "clo_espelho", balcao: ["pen_ilha", "#2f4a57", "calacatta"], banco: "#35506a" },
  { id: "terra", nome: "Terracota e argila", cor: ["#a9694b", "#ddd6c8", "#c8a77c"], sala: "terra", cozinha: "terracota", banheiro: "ban_terracota", quarto: "qua_argila", lavanderia: "lav_terracota", corredor: "cor_argila", varanda: "var_verde", escritorio: "esc_nogueira", closet: "clo_carvalho", balcao: ["pen_ilha", "#ddd6c8", "travertino"], banco: "#a3694c" },
  { id: "loft", nome: "Loft industrial", cor: ["#8a5a44", "#8d8f91", "#1c1d1f"], sala: "loft", cozinha: "industrial", banheiro: "ban_industrial", quarto: "qua_loft", lavanderia: "lav_industrial", corredor: "cor_escuro", varanda: "var_preta", escritorio: "esc_loft", closet: "clo_preto", balcao: ["pen_meia", "#1c1d1f", "cinza"], banco: "#1d1e20" },
  { id: "hotel", nome: "Hotel cinco estrelas", cor: ["#b9ae9f", "#70503a", "#e9e3d8"], sala: "hotel", cozinha: "coz_italiana", banheiro: "ban_calacatta", quarto: "qua_casal", lavanderia: "lav_clara", corredor: "cor_galeria", varanda: "var_leitura", escritorio: "esc_nogueira", closet: "clo_espelho", balcao: ["pen_bar", "#b9ae9f", "calacatta"], banco: "#cfc3ad" },
  { id: "americana", nome: "Americana", cor: ["#eceae5", "#5b4030", "#b9ae9f"], sala: "americana", cozinha: "coz_americana", banheiro: "ban_americano", quarto: "qua_americano", lavanderia: "lav_clara", corredor: "cor_galeria", varanda: "var_gourmet", escritorio: "esc_nogueira", closet: "clo_branco", balcao: ["pen_ilha", "#eceae5", "granito"], banco: "#8d8c89" }
];
var uma = (b, id) => (T2[b] || []).find((r) => r.id === id);
var PAR = { cinema: "grafite", gamer: "coz_preta", tech: "minimal", hotel: "coz_italiana", japandi: "coz_carvalho", grafite: "grafite", verde: "floresta", claro: "minimal", loft: "industrial", flex: "coz_compacta", americana: "coz_americana", terra: "terracota", marinho: "coz_marinho", escandinava: "coz_carvalho", preto_branco: "coz_preta", biblioteca: "coz_concreto", jogos: "azul", torcedor: "grafite", marmore_latao: "coz_italiana", litoral: "coz_grega", tropical: "salvia", trabalho: "coz_carvalho", festa: "chef", cinza_moderno: "torre" };
var PARQ = { cinema: "qua_cinema", gamer: "qua_gamer", torcedor: "qua_torcedor", litoral: "qua_praia", hotel: "qua_casal", verde: "qua_verde", biblioteca: "qua_marinho", jogos: "qua_gamer" };
var PEDRA = /^(kitkat|metro|calacatta|travertino|marmore|nero|quadrado|granilite|porcelanato|cimenticio|concreto)/;
var soma = (zonas) => {
  const tem = (t) => zonas.some((z) => z.tipo === t);
  const junta = (id, nome, frase, s, k, q, a) => {
    const base = tem("sala") ? s : q || s, piso = base.piso.o === "carpete" ? { o: "porc_grafite", c: null } : base.piso, sala = [...s.pecas], Z = { sala, cozinha: k.pecas, quarto: q.pecas.filter((p) => !tem("sala") || !/^(split|tv)/.test(p[0]) && !sala.some((x) => x[0] === p[0])) }, b = k.pecas.find((p) => /^bal/.test(p[0])) || [], bal = a?.balcao || k.balcao || ["pen_ilha", b[1] || "#eceae5", b[2] || "quartzo"];
    return { ...base, id, nome, frase, piso, revest: a ? k.paredes.fun : Object.values(k.paredes).find((p) => PEDRA.test(p.o)) || k.paredes.fun, zonas: Z, pecas: [], balcao: bal, banqueta: [bal[0] === "pen_ilha" ? "banq_alta" : "banq_bar", a?.banco || k.banco || "#cfc3ad"], min: s.col ? "int/estilo_" + s.id : tem("sala") ? "estilo_" + s.id : null };
  };
  const mistura = (is, ik, iq) => {
    const s = uma("sala", is), k = uma("cozinha", ik), q = uma("quarto", iq) || uma("quarto", "qua_grafite");
    if (!s || !k) return null;
    return junta(["mx", is, ik, q.id].join("~"), s.nome, s.frase, s, k, q, null);
  };
  const parQ = (is) => /^sg_/.test(is) && is || PARQ[is] || ACABAMENTOS.find((a) => a.sala === is)?.quarto || "qua_grafite";
  const L = [...ACABAMENTOS.map((a) => ({ ...junta("int_" + a.id, a.nome, uma("sala", a.sala).frase, uma("sala", a.sala), uma("cozinha", a.cozinha), uma("quarto", a.quarto), a), oculto: 1 })), ...T2.sala.map((s) => mistura(s.id, s.col ? s.id : PAR[s.id] || "minimal", parQ(s.id)))];
  L.partes = (id) => {
    const m = /^mx~(.+?)~(.+?)~(.+)$/.exec(id || "");
    if (m) return { sala: m[1], cozinha: m[2], quarto: m[3] };
    const a = ACABAMENTOS.find((a2) => "int_" + a2.id === id) || ACABAMENTOS[0];
    return { sala: a.sala, cozinha: a.cozinha, quarto: a.quarto };
  };
  L.tipos = [...new Set(zonas.map((z) => z.tipo))].filter((t) => /^(sala|cozinha|quarto)$/.test(t));
  L.opcoes = (t) => T2[t];
  L.mistura = (p) => mistura(p.sala, p.cozinha, p.quarto);
  return L;
};
function receitas(base, c = null) {
  if (c?.zonas?.length) return soma(c.zonas);
  if (base === "lavanderia" || base === "deposito") return T2.lavanderia || [];
  return T2[base] || T2[{ jantar: "varanda", recepcao: "sala", salao: "sala", loja: "sala" }[base]] || T2.sala;
}
var todas = T2;

export {
  ACABAMENTOS,
  receitas,
  todas
};
