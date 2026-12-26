import {
  todas
} from "./c_banco_receitas.js";
import {
  criaCasca,
  fechaCom
} from "./c_comodo_casca.js";
import {
  MOLD,
  S,
  fechaCom as fechaCom2,
  folhaMadeira,
  janelaFolha,
  janelaQuadro,
  p3Folha,
  p3Postigo,
  p3Quadro
} from "./c_sala_casca.js";
import {
  feito
} from "./c_pecas_marcas.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  MAT
} from "./c_pecas_vida.js";
import {
  Molde,
  furo,
  retangulo,
  ruido
} from "./c_nucleo_malha.js";

// v2/js/banco/comidas.js
var Co = () => import("./comida.js");
var CATS_COMIDA = [{ id: "comida", nome: "Comida e panelas", icone: "mesa" }];
var PA = { feijao: ["Panela de feijão", "Panela de alumínio com feijão, linguiça e louro. Em cima da boca acesa, levanta fervura e solta vapor.", [0.276, 0.19, 0.21], 2.4], arroz: ["Panela de arroz", "Panela vermelha com arroz cozinhando. Borbulha quando a boca acende.", [0.256, 0.095, 0.192], 1.6], macarrao: ["Caldeirão de macarrão", "Caldeirão de inox com espaguete na água fervendo.", [0.29, 0.134, 0.224], 3], ovo: ["Frigideira com ovos", "Dois ovos fritando no óleo.", [0.42, 0.07, 0.245], 1.1] };
var PR = { frango: ["Frango assado", "Assado inteiro com batatas e alecrim.", [0.32, 0.11, 0.24], 2.2], lasanha: ["Lasanha", "Gratinada, na travessa de vidro.", [0.3, 0.062, 0.18], 1.8], pizza: ["Pizza de calabresa", "Com cebola e azeitona preta.", [0.33, 0.03, 0.33], 0.9], tender: ["Tender com cravos", "Capa em losangos, cravo e frutas em volta.", [0.34, 0.12, 0.24], 1.8], arroz: ["Tigela de arroz", "Arroz branco soltinho.", [0.21, 0.08, 0.21], 0.9], arrozPassas: ["Arroz com passas", "O arroz da ceia.", [0.22, 0.08, 0.22], 1], feijaoTig: ["Tigela de feijão", "Feijão de caldo grosso.", [0.2, 0.06, 0.2], 1], farofa: ["Farofa", "Com calabresa e cheiro-verde.", [0.19, 0.065, 0.19], 0.6], salada: ["Salada verde", "Folhas, tomate-cereja e pepino.", [0.25, 0.1, 0.25], 0.7], salpicao: ["Salpicão", "Com batata palha por cima.", [0.22, 0.07, 0.22], 1], rabanada: ["Rabanadas", "Passadas no açúcar com canela.", [0.3, 0.052, 0.21], 0.7], panetone: ["Panetone aberto", "Uma fatia já saiu.", [0.26, 0.115, 0.26], 0.7], bolo: ["Bolo de chocolate", "Com cobertura escorrida.", [0.27, 0.09, 0.27], 1.1], pudim: ["Pudim de leite", "Com calda de caramelo.", [0.25, 0.066, 0.25], 1], frutas: ["Fruteira", "Maçã, laranja, uva e banana.", [0.27, 0.15, 0.27], 1.6], nozes: ["Tigela de nozes", "Nozes com casca.", [0.15, 0.062, 0.15], 0.3] };
var PANELAS = Object.entries(PA).map(([k, q]) => [k, q[0]]);
function serve(CAT7, amb = ["sala", "cozinha", "jantar"]) {
  for (const k in PA) {
    const [n, t, d, kg] = PA[k];
    CAT7["pan_" + k] = { nome: n, cat: "comida", classe: "panelafogo", dim: d, kg, apoio: "mesa", frente: 0, estilos: [], amb, txt: t, livre: true, som: "metal", faz: async () => (await Co()).panela({ tipo: k }) };
  }
  for (const k in PR) {
    const [n, t, d, kg] = PR[k];
    CAT7["com_" + k] = { nome: n, cat: "comida", classe: "comida", dim: d, kg, apoio: "mesa", frente: 0, estilos: [], amb, txt: t, livre: true, som: "louca", faz: async () => (await Co()).pratoSo({ qual: k }) };
  }
  CAT7.ceia = { nome: "Ceia de Natal completa", cat: "comida", classe: "comida", dim: [1.56, 0.32, 0.88], kg: 18, apoio: "mesa", frente: 0, estilos: [], amb, txt: "Peru, tender, arroz com passas, farofa, salpicão, rabanada, panetone, frutas, velas e quatro lugares postos. Pede uma mesa de 1,60 m × 90 cm ou maior.", livre: true, som: "louca", faz: async () => (await Co()).ceia({}) };
  CAT7.almoco = { nome: "Almoço servido para quatro", cat: "comida", classe: "comida", dim: [1.3, 0.21, 0.78], kg: 9, apoio: "mesa", frente: 0, estilos: [], amb, txt: "Arroz, feijão, frango assado, salada e farofa, com quatro lugares postos.", livre: true, som: "louca", faz: async () => (await Co()).ceia({ tipo: "almoco" }) };
  return CAT7;
}

// v2/js/catalogo.js
var Pc = () => import("./pc.js");
var Ga = () => import("./gamer.js");
var At = () => import("./atual.js");
var Mo = () => import("./moderno.js");
var Lu = () => import("./luzes.js");
var De = () => import("./decor.js");
var Es = () => import("./estofados.js");
var Cx = () => import("./caixas.js");
var Ut = () => import("./utilidades.js");
var CATS = [{ id: "tv", nome: "TV e projetor", icone: "tv" }, { id: "jogos", nome: "Videogame e PC", icone: "jogo" }, { id: "som", nome: "Som e automação", icone: "som" }, { id: "clima", nome: "Ar e ventilador", icone: "ar" }, { id: "sofa", nome: "Sofás", icone: "sofa" }, { id: "poltrona", nome: "Poltronas e cadeiras", icone: "poltrona" }, { id: "mesa", nome: "Mesas", icone: "mesa" }, { id: "rack", nome: "Racks e estantes", icone: "rack" }, { id: "tapete", nome: "Tapetes", icone: "tapete" }, { id: "luz", nome: "Luminárias", icone: "luz" }, { id: "led", nome: "LED e gamer", icone: "led" }, { id: "quadro", nome: "Quadros e espelhos", icone: "quadro" }, { id: "planta", nome: "Plantas e vasos", icone: "planta" }, { id: "objeto", nome: "Objetos", icone: "objeto" }, ...CATS_COMIDA];
var CAT = {};
var AMB = ["sala", "quarto", "escritorio"];
var p = (k, nome, cat, classe, dim, kg, apoio, txt, faz, o = {}) => {
  CAT[k] = { nome, cat, classe, dim, kg, apoio, frente: 0, estilos: [], amb: AMB, txt, faz, ...o };
};
var cor = (...a) => a.map((s) => {
  const [n, c] = s.split("#");
  return { n: n.trim(), c: "#" + c };
});
var T = (y, w, d, o = {}) => ({ y, w, d, ...o });
var TVK = { 43: [8, 110], 50: [11, 135], 55: [15, 150], 65: [21, 190], 75: [32, 240], 85: [43, 320], 98: [57, 400], 100: [60, 420] };
var wTV = (q) => +(q * 0.02214 + 0.012).toFixed(3);
var hTV = (q) => +(q * 0.012453 + 0.012).toFixed(3);
var DI = (q) => `Distância boa: de ${(q * 0.0254 * 1.2).toFixed(1).replace(".", ",")} a ${(q * 0.0254 * 1.8).toFixed(1).replace(".", ",")} m.`;
var NT = { 43: "Cabe até entre os nichos.", 50: "Tamanho equilibrado para esta sala.", 55: "O melhor meio-termo entre preço e imersão aqui.", 65: "O maior tamanho confortável para a distância desta sala.", 75: "Imersão de cinema; sente-se o mais longe possível.", 85: "Ocupa o painel inteiro: para quem quer cinema de verdade. Pede reforço.", 98: "Tem 2,18 m de largura: só cabe na parede lateral, com reforço na alvenaria.", 100: "Tem 2,23 m de largura e uns 60 kg: só na parede lateral, com estrutura reforçada." };
for (const q of [43, 50, 55, 65, 75, 85, 98, 100]) p("tv" + q, `TV de ${q} polegadas na parede`, "tv", "tv", [wTV(q), hTV(q), 0.076], TVK[q][0], "parede", NT[q] + " " + DI(q), async (o = {}) => (await Mo()).tv({ pol: q, prog: o.prog || "videos" }), { pol: q, y0: q > 80 ? 1.25 : 1.36, W: TVK[q][1], plug: 10, bocas: 1, cabo: 1.5, hdmi: 4, rede: true, frente: 0.6, prog: true, estilos: ["todos"], precisa: { fixacao: q >= 85 ? "reforco" : "suporte", tomada: "atras" } });
for (const q of [43, 55]) p("tv" + q + "_pe", `TV de ${q} polegadas com pés`, "tv", "tv", [wTV(q), hTV(q) + 0.075, 0.24], TVK[q][0] + 1, "mesa", "Fica em cima do rack, sem furar a parede. " + DI(q), async (o = {}) => (await Mo()).tv({ pol: q, modo: "pe", prog: o.prog || "videos" }), { pol: q, W: TVK[q][1], plug: 10, bocas: 1, cabo: 1.5, hdmi: 4, rede: true });
for (const q of [75, 90]) p("telao" + q, `Tela de projeção de ${q} polegadas`, "tv", "tela", [+(q * 0.02214 + 0.16).toFixed(3), +(q * 0.012453 + 0.22).toFixed(3), 0.09], q > 80 ? 7 : 6, "parede", "Desce só na hora do filme. Pede sala escura e projetor no teto ou na estante. " + DI(q), async (o = {}) => (await Mo()).telaProjecao({ pol: q, prog: o.prog || "videos" }), { pol: q, y0: 1.45, W: 30, plug: 10, bocas: 1, cabo: 2, precisa: { fixacao: "bucha", tomada: "alto" } });
p("projetor", "Projetor compacto", "tv", "projetor", [0.36, 0.135, 0.27], 4, "mesa", "Imagem gigante sem ocupar parede. Deixe 30 cm livres atrás para o ar quente sair.", async () => (await Mo()).projetor(), { W: 220, plug: 10, bocas: 1, cabo: 1.8, hdmi: 5, ventila: 0.3, estilos: ["cinema"] });
p("ps5", "Console de nova geração", "jogos", "console", [0.39, 0.116, 0.26], 4.2, "mesa", "Deite na bancada ou fique em pé. Deixe 10 cm livres em volta: ele puxa muito ar.", async (o = {}) => {
  const M2 = await Mo();
  return o.pose === "pe" ? M2.consoleJogo({ pose: "pe" }) : o.pose === "slim" ? M2.consoleJogo({ pose: "pe", slim: true }) : M2.consoleJogo({ pose: "deitado" });
}, { poses: { deitado: { dim: [0.39, 0.116, 0.26], nome: "Deitado" }, pe: { dim: [0.156, 0.403, 0.26], nome: "Em pé" }, slim: { dim: [0.156, 0.372, 0.216], nome: "Versão fina em pé" } }, W: 220, plug: 10, bocas: 1, cabo: 1.5, hdmi: 2, rede: true, ventila: 0.1, estilos: ["gamer", "tech", "cinema"] });
p("controle", "Controle sem fio", "jogos", "controle", [0.17, 0.058, 0.112], 0.28, "mesa", "O segundo controle carrega na base da bancada.", async () => (await Mo()).controle(), { estilos: ["gamer"] });
p("pc_gamer", "Computador gamer", "jogos", "pc", [0.23, 0.472, 0.455], 14, "mesa", "Vidro lateral e ventoinhas com luz. Em cima da mesa ele respira melhor que no chão.", async (o = {}) => (await Pc()).gabinete(o.c ? { rgb: o.c } : {}), { chaoOk: true, cores: cor("Azul #38b6ff", "Roxo #8a5cff", "Verde #3dff9a", "Vermelho #ff3b4e", "Branco #ffffff"), W: 550, plug: 20, bocas: 1, cabo: 1.8, rede: true, ventila: 0.12, estilos: ["gamer", "tech"] });
p("monitor34", "Monitor curvo ultralargo de 34", "jogos", "monitor", [0.807, 0.52, 0.2], 7, "mesa", "Vale por dois monitores. Olhos na altura do terço de cima da tela.", async (o = {}) => (await Mo()).monitor({ pol: 34, curvo: 1, prog: o.prog || "corrida" }), { pol: 34, W: 55, plug: 10, bocas: 1, cabo: 1.8, hdmi: 2, estilos: ["gamer", "tech"] });
p("teclado", "Teclado mecânico iluminado", "jogos", "teclado", [0.3, 0.036, 0.122], 0.95, "mesa", "Tamanho compacto: sobra mesa para o mouse.", async (o = {}) => (await Pc()).teclado(o.c ? { rgb: o.c } : {}), { cores: cor("Gelo #7fd4ff", "Roxo #8a5cff", "Verde #3dff9a", "Vermelho #ff3b4e"), estilos: ["gamer", "tech"] });
p("mouse", "Mouse sem fio", "jogos", "mouse", [0.062, 0.038, 0.12], 0.08, "mesa", "Leve e sem fio sobrando na mesa.", async () => (await Mo()).mouse(), { estilos: ["gamer", "tech"] });
p("mousepad", "Mousepad grande", "jogos", "mousepad", [0.8, 4e-3, 0.32], 0.4, "mesa", "Cobre teclado e mouse e protege o tampo.", async (o = {}) => (await Mo()).mousepad(o.c ? { cor: o.c } : {}), { cores: cor("Preto #17181b", "Cinza #6e7075", "Azul #24344f"), estilos: ["gamer", "tech"] });
p("suporte_fone", "Suporte com fone", "jogos", "decor", [0.18, 0.27, 0.13], 0.7, "mesa", "Fone sempre à mão, com luz na base.", async (o = {}) => (await De()).suporteFone(o.c ? { rgb: o.c } : {}), { cores: cor("Roxo #7a5cff", "Azul #38b6ff", "Verde #3dff9a"), W: 3, estilos: ["gamer"] });
p("luz_monitor", "Barra de luz do monitor", "jogos", "luminaria", [0.45, 0.056, 0.055], 0.5, "mesa", "Ilumina o teclado sem refletir na tela.", async () => (await Lu()).luminariaMonitor(), { lm: 300, K: 4e3, W: 5, estilos: ["tech", "gamer"] });
p("soundbar95", "Barra de som", "som", "soundbar", [0.95, 0.066, 0.095], 3, "mesa", "Alinhe com a borda da frente da bancada: se ficar para trás, o som bate no móvel.", async () => (await Mo()).soundbar({ w: 0.95 }), { W: 60, plug: 10, bocas: 1, cabo: 1.5, hdmi: 1.5, frente: 0.1, estilos: ["cinema", "todos"] });
p("subwoofer", "Subwoofer sem fio", "som", "sub", [0.2, 0.37, 0.37], 7, "mesa", "Perto de um canto o grave cresce. Se ficar exagerado, afaste 20 cm.", async () => (await Mo()).subwoofer(), { chaoOk: true, W: 80, plug: 10, bocas: 1, cabo: 1.5, estilos: ["cinema", "gamer"] });
p("caixa_estante", "Caixa de som de estante", "som", "decor", [0.17, 0.29, 0.215], 4, "mesa", "Compre o par: uma de cada lado da TV, viradas para o sofá.", async (o = {}) => (await De()).caixaSom(o.pose === "madeira" ? { cor: "mad" } : {}), { poses: { preta: { dim: [0.17, 0.29, 0.215] }, madeira: { dim: [0.17, 0.29, 0.215] } }, W: 40, plug: 10, bocas: 1, cabo: 2, estilos: ["cinema", "hotel"] });
p("jbl_charge", "JBL Charge 5", "som", "caixa", [0.223, 0.0965, 0.094], 0.96, "mesa", "A bateria dura até 20 horas. Encostada na parede, o grave cresce.", async (o = {}) => (await Cx()).jblCharge(o.c ? { cor: o.c } : {}), { cores: cor("Preta #17181a", "Vermelha #8f1f22", "Azul #1d3a6b", "Verde #3a4a3c", "Rosa #b98a92"), W: 15, caixa: "decor", estilos: ["jovem", "ape"] });
p("jbl_boombox", "JBL Boombox 3", "som", "caixa", [0.481, 0.257, 0.2], 6.7, "mesa", "Grave forte: deixe no chão ou num móvel firme, longe de copo.", async () => (await Cx()).jblBoombox(), { chaoOk: true, W: 80, caixa: "caixaforte", estilos: ["jovem", "ape"] });
p("lg_xboom", "LG XBOOM Go XG7", "som", "caixa", [0.261, 0.098, 0.095], 1.1, "mesa", "As pontas acendem na cor da festa.", async (o = {}) => (await Cx()).lgXboom(o.c ? { luz: o.c } : {}), { cores: cor("Violeta #7a4bff", "Azul #2a9dff", "Rosa #ff3d8a", "Verde #35e08a"), W: 20, caixa: "decor", estilos: ["jovem", "gamer"] });
p("philco_torre", "Philco Bluetooth com luz", "som", "caixa", [0.224, 0.384, 0.145], 2.6, "chao", "No canto do cômodo o grave cresce sem ocupar passagem.", async (o = {}) => (await Cx()).philcoTorre(o.c ? { luz: o.c } : {}), { cores: cor("Rosa #ff2e7a", "Azul #22a8ff", "Violeta #8a4bff", "Verde #35e08a"), W: 60, caixa: "decor", plug: 10, bocas: 1, cabo: 1.5, estilos: ["jovem"] });
p("samsung_torre", "Samsung Sound Tower", "som", "caixa", [0.296, 0.575, 0.26], 9.2, "chao", "Som de festa: em apartamento, use com o volume baixo.", async (o = {}) => (await Cx()).samsungTorre(o.c ? { luz: o.c } : {}), { cores: cor("Azul #22a8ff", "Violeta #8a4bff", "Rosa #ff2e7a", "Âmbar #ff9a2e"), W: 160, caixa: "caixaforte", plug: 10, bocas: 1, cabo: 1.5, estilos: ["jovem", "cinema"] });
p("caixa_teto", "Caixa de som embutida no teto", "som", "caixateto", [0.222, 0.012, 0.222], 2, "teto", "Som em volta sem ocupar espaço. Passe os fios antes de fechar o gesso.", async () => (await Mo()).caixaTeto(), { W: 30, estilos: ["cinema"] });
p("assistente", "Alexa Echo Dot", "som", "assistente", [0.145, 0.14, 0.145], 1, "mesa", "Toque nela para conversar: acende a luz, liga a TV e toca as suas músicas. Deixe 20 cm longe da parede para ouvir melhor você.", async (o = {}) => (await Mo()).assistente(o.c ? { cor: o.c } : {}), { cores: cor("Grafite #26282b", "Branco #d9d8d4", "Azul #33475e"), W: 15, plug: 10, bocas: 1, cabo: 1.5, rede: true, estilos: ["tech", "todos"] });
p("relogio_digital", "Relógio digital de mesa", "som", "decor", [0.19, 0.075, 0.045], 0.3, "mesa", "Mostra a hora de verdade.", async (o = {}) => (await De()).relogioDigital(o.c ? { cor: o.c } : {}), { W: 3, plug: 10, bocas: 1, cabo: 1.2, cores: cor("Preto #1a1b1d", "Cinza #8d9094", "Branco #deddd8"), estilos: ["tech", "minimal"] });
p("robo", "Robô aspirador", "som", "robo", [0.34, 0.102, 0.34], 3.5, "chao", "Precisa de 10 cm livres embaixo dos móveis para passar.", async (o = {}) => (await Mo()).robo(o.c ? { cor: o.c } : {}), { cores: cor("Preto #1b1c1e", "Branco #e4e3df"), W: 35, plug: 10, bocas: 1, cabo: 1.2, estilos: ["tech", "ape"] });
p("robo_torre", "Robô que se esvazia sozinho", "som", "robo", [0.344, 0.354, 0.545], 7.2, "chao", "Volta para a torre, descarrega a sujeira e recarrega. Você só troca o saco a cada dois meses.", async (o = {}) => (await Ut()).roboTorre(o.c ? { cor: o.c } : {}), { cores: cor("Branco #e8e7e3", "Preto #1b1c1e"), W: 60, plug: 10, bocas: 1, cabo: 1.3, estilos: ["tech", "ape"] });
p("aspirador", "Aspirador vertical sem fio Electrolux", "som", "aspirador", [0.265, 1.145, 0.2], 3.6, "chao", "Fica em pé na base, sempre carregado. O copo é transparente: dá para ver quando esvaziar.", async (o = {}) => (await Ut()).aspirador(o.c ? { cor: o.c } : {}), { cores: cor("Azul #23406b", "Vermelho #8d1f1c", "Grafite #2b2d31", "Branco #e6e5e1"), W: 25, plug: 10, bocas: 1, cabo: 1.4, estilos: ["todos"] });
p("vaporizador", "Vaporizador de roupas de pé", "som", "vaporizador", [0.4, 1.5, 0.28], 4.4, "chao", "Desamassa a roupa no cabide, sem tábua. Usa 1.500 W: ligue sozinho na tomada.", async (o = {}) => (await Ut()).vaporizador(o.c ? { cor: o.c } : {}), { cores: cor("Branco #e6e4df", "Verde #8ea39a", "Grafite #33363a"), W: 1500, plug: 10, bocas: 1, cabo: 1.8 });
p("recarga", "Carregador sem fio 3 em 1", "som", "decor", [0.15, 0.185, 0.085], 0.6, "mesa", "Celular, relógio e fone num lugar só, com um cabo só.", async () => (await Ut()).recarga(), { W: 25, plug: 10, bocas: 1, cabo: 1.2, estilos: ["tech", "ape"] });
p("fonte_mesa", "Fonte de água de mesa", "objeto", "fonte", [0.276, 0.242, 0.276], 2.8, "mesa", "A água corre de uma taça para a outra. Ligue para ver.", async (o = {}) => (await Ut()).fonte(o.c ? { cor: o.c } : {}), { cores: cor("Ardósia #4a4c4d", "Areia #b7a98f", "Branco #dcd9d2"), W: 5, plug: 10, bocas: 1, cabo: 1.4, liga: ["Ligar a água", "Desligar a água"], bits: ["Taça de cima", "Taça do meio", "Taça de baixo"], estilos: ["todos"] });
p("relogio_parede", "Relógio de parede de madeira", "quadro", "relogio", [0.36, 0.36, 0.03], 1.1, "parede", "Aro de madeira e ponteiro fino. Anda na hora certa.", async (o = {}) => (await Ut()).relogio(o.c ? { cor: o.c } : {}), { y0: 1.8, cores: cor("Nogueira #70503a", "Carvalho #c8a77c", "Preto #2a2827"), estilos: ["todos"] });
p("split_lg", "Ar LG Dual Inverter 9.000 BTU", "clima", "ar", [0.837, 0.308, 0.21], 8.7, "parede", "Compressor inverter: gasta menos ficando ligado direto do que ligando e desligando.", async () => (await Mo()).split({ marca: "lg" }), { y0: 2.17, W: 780, plug: 20, bocas: 1, cabo: 1, frente: 1.2, precisa: { fixacao: "suporte", tomada: "exclusiva", dreno: true }, estilos: ["todos"] });
p("split", "Ar Samsung Digital Inverter 9.000 BTU", "clima", "ar", [0.82, 0.299, 0.225], 9.5, "parede", "9.000 BTU chegam para esta sala. Pede circuito só dele, de 20 A, e saída para o dreno.", async () => (await Mo()).split(), { y0: 2.17, W: 820, plug: 20, bocas: 1, cabo: 1, frente: 1.2, precisa: { fixacao: "suporte", tomada: "exclusiva", dreno: true }, estilos: ["todos"] });
p("vent_mondial", "Ventilador Mondial Super Power 40 cm", "clima", "ventilador", [0.45, 0.625, 0.4], 2.5, "chao", "Seis pás e 140 W. Aponte para a cortina e veja o tecido responder.", async (o = {}) => (await At()).ventilador({ id: "vmon", d: 0.45, h: 0.625, marcaN: "mondial", cubo: "cromo", cor: o.c ? { cor: o.c, rug: 0.24, det: "polido", f0: 0.05 } : null }), { cores: cor("Preto #0d0d0e", "Branco #e9e8e4"), W: 140, plug: 10, bocas: 1, cabo: 1.5, estilos: ["todos"] });
p("vent_arno", "Ventilador de coluna Arno 40 cm", "clima", "ventilador", [0.45, 1.3, 0.45], 4.6, "chao", "De pé, sopra na altura de quem está no sofá.", async (o = {}) => (await At()).ventilador({ id: "varn", d: 0.44, h: 0.62, coluna: 0.68, marcaN: "arno", grade: "raios", cor: o.c ? { cor: o.c, rug: 0.26, det: "polido", f0: 0.05 } : null }), { cores: cor("Preto #0d0d0e", "Branco #e9e8e4"), W: 126, plug: 10, bocas: 1, cabo: 1.5, estilos: ["todos"] });
p("ar_portatil", "Climatizador portátil", "clima", "ar", [0.451, 0.7, 0.36], 24, "chao", "Sem obra: a mangueira sai pela janela. Faz mais barulho que o split.", async () => (await Es()).real("ar_portatil"), { credito: "abo", W: 1100, plug: 20, bocas: 1, cabo: 1.8, frente: 0.4 });
p("vent_torre", "Ventilador de torre", "clima", "ventilador", [0.296, 0.95, 0.296], 4.2, "chao", "Fino e sem pá aparente: cabe no canto e vai girando de um lado para o outro.", async (o = {}) => (await Ut()).torreVento(o.c ? { cor: o.c } : {}), { cores: cor("Preto #1a1b1e", "Branco #e6e5e1"), W: 55, plug: 10, bocas: 1, cabo: 1.6, estilos: ["tech", "ape"] });
p("purif_ar", "Purificador de ar", "clima", "purificador_ar", [0.23, 0.423, 0.23], 3.4, "chao", "Filtra poeira, pólen e pelo. O anel fica azul quando o ar está limpo.", async (o = {}) => (await Ut()).purifAr(o.c ? { cor: o.c } : {}), { cores: cor("Branco #eceae5", "Preto #1b1c1e"), W: 38, plug: 10, bocas: 1, cabo: 1.6, estilos: ["todos"] });
p("umidificador", "Umidificador de ar", "clima", "umidificador", [0.143, 0.216, 0.143], 1.6, "mesa", "Deixe a pelo menos 1 m da TV e do videogame: a névoa é água.", async (o = {}) => (await Mo()).umidificador(o.c ? { cor: o.c } : {}), { cores: cor("Branco #e9e6df", "Preto #26272a", "Verde #8f9c86"), W: 25, plug: 10, bocas: 1, cabo: 1.5, estilos: ["todos"] });
for (const [k, n, d, t] of [["vent_madeira", "Ventilador de teto em madeira", [1.14, 0.35, 1.14], "Pás de madeira clara: refresca e decora."], ["vent_preto", "Ventilador de teto preto com luz", [1.07, 0.3, 1.07], "Compacto: folga de 50 cm até as paredes."], ["vent_reto", "Ventilador de teto 1,32 m", [1.32, 0.41, 1.32], "Move mais ar girando devagar, com menos ruído."]]) p(k, n, "clima", "ventteto", d, 6, "teto", t + " Com o teto a 2,47 m, prefira haste curta: as pás devem ficar a 2,20 m ou mais.", async () => (await Es()).real(k, {}, [{ tipo: 2, g: 0, p: [0, -0.02, 0], c: [0.9, 0.9, 0.9], r: 0.06 }]), { credito: "abo", centro: [0, d[1], 0], W: 65, lm: 1100, K: 4e3, estilos: ["industrial", "japandi"] });
p("sofa_retratil", "Sofá retrátil e reclinável", "sofa", "sofa", [2.02, 1.02, 0.95], 78, "chao", "O assento avança 36 cm e o encosto deita. Aberto, ainda sobra passagem até a TV.", async (o = {}) => (await Mo()).sofaRetratil({ aberto: o.pose === "aberto" ? 1 : 0, ...o.c ? { mat: (await import("./fotos.js")).F.tecido(o.c) } : {} }), { poses: { fechado: { dim: [2.02, 1.02, 0.95], nome: "Fechado" }, aberto: { dim: [2.02, 0.98, 1.32], nome: "Aberto" } }, abre: { dir: "frente", extra: 0.36 }, assento: 0.45, bracos: 0.62, frente: 0.6, cores: cor("Grafite #55575c", "Cinza #8e9094", "Areia #b8ab97", "Caramelo #9a6a46", "Verde #5c6a58", "Azul #3a4a60"), estilos: ["cinema", "cinza", "ape"] });
p("sofa_cama", "Sofá-cama", "sofa", "sofacama", [1.88, 0.86, 0.92], 55, "chao", "Vira cama de casal em segundos: bom para receber visita.", async (o = {}) => (await Mo()).sofaCama({ aberto: o.pose === "aberto" ? 1 : 0, ...o.c ? { mat: (await import("./fotos.js")).F.linho(o.c) } : {} }), { poses: { fechado: { dim: [1.88, 0.86, 0.92], nome: "Sofá" }, aberto: { dim: [1.88, 0.86, 1.45], nome: "Cama aberta" } }, abre: { dir: "frente", extra: 0.55 }, assento: 0.43, frente: 0.6, cores: cor("Cinza #8b8d91", "Grafite #4d4f54", "Areia #c4b8a4", "Azul #435670", "Verde #68755f"), estilos: ["ape", "cinza"] });
var abo = (k, o = {}, l = null) => async (q = {}) => (await Es()).real(k, { ...o, ...q.c ? { cor: q.c } : {} }, l);
var origem = (ap2, d) => ap2 === "parede" ? [0, d[1] / 2, -d[2] / 2] : ap2 === "teto" ? [0, d[1], 0] : null;
var desl = (L3, c) => L3 && c ? L3.map((l) => ({ ...l, p: l.p.map((x, i) => x + c[i]) })) : L3;
var A = (k, n, cat, cl, d, kg, ap2, t, o = {}, m = {}) => {
  const c = origem(ap2, d);
  p(k, n, cat, cl, d, kg, ap2, t, abo(k, m, desl(o.luz, c)), { credito: "abo", ...c ? { centro: c } : {}, ...o });
};
var tec = { det: "linho", detA: 0.55, pelo: 0.3 };
var cou = { det: "couro", detA: 0.5 };
var mad = { det: "madeira", detA: 0.5 };
A("sofa_chaise", "Sofá com chaise", "sofa", "sofa", [2.06, 0.96, 1.67], 70, "chao", "A chaise ocupa o canto da janela. Confira a passagem antes de escolher.", { assento: 0.45, frente: 0.6, estilos: ["cinza", "minimal"] }, tec);
A("sofa_nuvem", "Sofá macio de linho", "sofa", "sofa", [1.91, 0.84, 1.09], 52, "chao", "Almofadas soltas e linho claro, para afundar.", { assento: 0.45, frente: 0.6, estilos: ["japandi", "verde"] }, tec);
A("sofa_apex", "Sofá compacto de linhas retas", "sofa", "sofa", [1.69, 0.66, 0.96], 45, "chao", "Baixo e estreito: libera a parede e a circulação.", { assento: 0.41, frente: 0.6, estilos: ["minimal", "ape", "japandi"] }, tec);
A("sofa_bloco", "Sofá baixo em bloco", "sofa", "sofa", [2, 0.68, 1.04], 55, "chao", "Encosto baixo deixa a sala parecer mais alta.", { assento: 0.41, frente: 0.6, estilos: ["minimal", "grafite", "hotel"] }, tec);
A("sofa_couro", "Sofá de couro", "sofa", "sofa", [2.09, 0.7, 1.1], 62, "chao", "Couro limpa fácil e envelhece bem. Longe do sol da janela ele não resseca.", { assento: 0.42, frente: 0.6, estilos: ["industrial", "hotel"] }, cou);
A("sofa_encosto_couro", "Sofá pequeno de couro", "sofa", "sofa", [1.6, 0.92, 0.96], 42, "chao", "Dois lugares confortáveis para sala estreita.", { assento: 0.45, frente: 0.6, estilos: ["industrial", "ape"] }, cou);
A("sofa_cyprus", "Sofá de três lugares", "sofa", "sofa", [1.88, 0.75, 0.91], 50, "chao", "Pés aparentes: o piso continua embaixo e a sala respira.", { assento: 0.43, frente: 0.6, estilos: ["cinza", "tech"] }, tec);
A("cama_cinza", "Futon que vira cama", "sofa", "sofacama", [1.82, 0.77, 0.82], 34, "chao", "O encosto deita e vira uma cama de solteiro larga.", { assento: 0.41, frente: 0.6, abre: { dir: "frente", extra: 0.35 }, estilos: ["ape", "cinza"] }, tec);
A("cama_compacta", "Sofá-cama compacto", "sofa", "sofacama", [1.22, 0.91, 0.91], 30, "chao", "Cabe em 1,22 m e ainda abre para uma visita.", { assento: 0.44, frente: 0.6, abre: { dir: "frente", extra: 0.95 }, estilos: ["ape"] }, tec);
A("cama_revolve", "Sofá-cama de linhas retas", "sofa", "sofacama", [1.71, 0.89, 0.94], 46, "chao", "Parece sofá comum; ninguém percebe que vira cama.", { assento: 0.44, frente: 0.6, abre: { dir: "frente", extra: 0.3 }, estilos: ["ape", "minimal"] }, tec);
var SE = "poltrona";
A("polt_giro_creme", "Poltrona giratória creme", SE, "poltrona", [0.79, 0.77, 0.81], 22, "chao", "Gira para a TV ou para a conversa.", { assento: 0.43, frente: 0.45, estilos: ["japandi", "minimal", "hotel"] }, tec);
A("polt_giro_cinza", "Poltrona giratória cinza", SE, "poltrona", [0.82, 0.86, 0.99], 25, "chao", "Encosto envolvente, boa para ler e jogar.", { assento: 0.43, frente: 0.45, estilos: ["cinza", "tech"] }, tec);
A("polt_aberta", "Poltrona leve", SE, "poltrona", [0.69, 0.72, 0.66], 11, "chao", "Pequena e vazada: não pesa no canto da janela.", { assento: 0.41, frente: 0.4, estilos: ["ape", "japandi"] }, tec);
A("polt_lounge", "Poltrona de descanso", SE, "poltrona", [0.76, 0.81, 0.73], 14, "chao", "Encosto inclinado para o fim do dia.", { assento: 0.4, frente: 0.45, estilos: ["hotel", "verde"] }, tec);
p("polt_madeira", "Poltrona de madeira e couro", SE, "poltrona", [0.82, 1.03, 1], 16, "chao", "Estrutura de madeira aparente e couro macio.", async () => (await Es()).junta("ph_polt", [["ph_polt_0", 0, 0, -75e-4], ["ph_polt_1", 17e-4, 0.3471, 0.0135]]), { credito: "cc0", assento: 0.42, frente: 0.45, estilos: ["verde", "japandi", "industrial"] });
p("polt_concha", "Poltrona concha com braços largos", SE, "poltrona", [1.01, 1.17, 1.19], 28, "chao", "A mais confortável do catálogo e também a que mais ocupa.", abo("ph_polt_lounge"), { credito: "cc0", assento: 0.42, frente: 0.45, estilos: ["hotel"] });
p("gamer_alta", "Cadeira gamer preta", SE, "cadeira", [0.74, 1.35, 0.75], 20, "chao", "Ajuste os braços na altura da mesa para não forçar o ombro.", async (o = {}) => (await Ga()).cadeiraGamer({ ...{ cor: "#17181b", faixa: "#e9e8e5" }, ...o.c ? { faixa: o.c } : {} }), { centro: [0, 0, -0.035], ...{ assento: 0.48, frente: 0.5, estilos: ["gamer"] }, cores: cor("Branco #e9e8e5", "Vermelho #b3202a", "Azul #1f5fbf", "Verde #2f8f4e", "Preto #1d1e21") });
p("gamer_branca", "Cadeira gamer branca", SE, "cadeira", [0.74, 1.35, 0.75], 20, "chao", "Visual limpo para a estação de jogo clara.", async (o = {}) => (await Ga()).cadeiraGamer({ ...{ cor: "#e8e7e3", faixa: "#1d1e21" }, ...o.c ? { faixa: o.c } : {} }), { centro: [0, 0, -0.035], ...{ assento: 0.48, frente: 0.5, estilos: ["gamer", "tech"] }, cores: cor("Branco #e9e8e5", "Vermelho #b3202a", "Azul #1f5fbf", "Verde #2f8f4e", "Preto #1d1e21") });
p("gamer_cinza", "Cadeira gamer cinza", SE, "cadeira", [0.74, 1.35, 0.75], 21, "chao", "Encosto alto com apoio de cabeça.", async (o = {}) => (await Ga()).cadeiraGamer({ ...{ cor: "#5a5d62", faixa: "#1b1c1f" }, ...o.c ? { faixa: o.c } : {} }), { centro: [0, 0, -0.035], ...{ assento: 0.48, frente: 0.5, estilos: ["gamer", "cinza"] }, cores: cor("Branco #e9e8e5", "Vermelho #b3202a", "Azul #1f5fbf", "Verde #2f8f4e", "Preto #1d1e21") });
A("esc_cinza", "Cadeira de escritório", SE, "cadeira", [0.64, 0.83, 0.57], 11, "chao", "Baixa o suficiente para sumir embaixo da mesa.", { assento: 0.47, frente: 0.45, estilos: ["tech", "ape"] }, tec);
p("banqueta", "Banqueta estofada", SE, "banqueta", [0.38, 0.46, 0.38], 3.5, "chao", "Senta visita e guarda embaixo da mesa.", async (o = {}) => (await Mo()).banqueta(o.c ? { cor: o.c } : {}), { assento: 0.46, cores: cor("Areia #c9b79c", "Grafite #4d4f54", "Verde #6f7c66", "Terracota #b0704f"), estilos: ["ape", "japandi"] });
A("puff_bege", "Puff redondo de tecido", SE, "puff", [0.6, 0.45, 0.6], 6, "chao", "Apoia os pés ou vira lugar extra.", { assento: 0.45, estilos: ["japandi", "hotel", "verde"] }, tec);
A("puff_cubo", "Puff cubo", SE, "puff", [0.44, 0.49, 0.45], 5, "chao", "Encosta no sofá e ocupa meio metro.", { assento: 0.49, estilos: ["cinza", "ape"] }, tec);
p("puff_canelado", "Puff canelado", SE, "puff", [0.462, 0.426, 0.462], 4, "chao", "Tecido canelado que aparece bem com luz lateral.", async (o = {}) => (await De()).puffRedondo(o.c ? { c: o.c } : {}), { assento: 0.42, cores: cor("Fendi #a89c8a", "Grafite #55575c", "Verde #68755f", "Terracota #a9694b", "Azul #3a4a60"), estilos: ["hotel", "verde", "grafite"] });
A("bean_cinza", "Pufe gota para jogar", SE, "puff", [0.92, 0.62, 0.91], 7, "chao", "Perto da tela, solto e barato: o lugar preferido de quem joga.", { assento: 0.35, estilos: ["gamer", "ape"] }, tec);
var me = (h, w, d) => [T(h, w - 0.03, d - 0.03)];
p("mesa_gamer", "Mesa gamer", "mesa", "mesa", [1.29, 0.74, 0.6], 27, "chao", "Tampo com recorte para o corpo, passa-fio e calha para esconder os cabos.", async (o = {}) => (await Ga()).mesaGamer(o.c ? { rgb: o.c } : {}), { tampos: [T(0.74, 1.2, 0.5, { livre: 0.8 })], frente: 0.6, cores: cor("Azul #38b6ff", "Roxo #8a5cff", "Vermelho #ff3b4e", "Branco #ffffff"), W: 8, estilos: ["gamer"] });
A("mesa_branca", "Escrivaninha branca", "mesa", "mesa", [1.4, 0.76, 0.55], 27, "chao", "Tampo largo para monitor e notebook.", { tampos: me(0.76, 1.4, 0.55), frente: 0.6, estilos: ["minimal", "tech", "ape"] });
A("mesa_nogueira", "Escrivaninha nogueira", "mesa", "mesa", [1.2, 0.75, 0.6], 24, "chao", "Cabe embaixo da janela, com luz do dia de lado.", { tampos: me(0.75, 1.2, 0.6), frente: 0.6, estilos: ["verde", "hotel", "industrial"] }, mad);
A("mesa_oak", "Escrivaninha carvalho", "mesa", "mesa", [1.2, 0.75, 0.6], 24, "chao", "Madeira clara que combina com paredes brancas.", { tampos: me(0.75, 1.2, 0.6), frente: 0.6, estilos: ["japandi", "ape"] }, mad);
A("centro_marm", "Mesa de centro redonda clara", "mesa", "centro", [0.8, 0.45, 0.8], 18, "chao", "Redonda: ninguém bate a canela na quina.", { tampos: me(0.45, 0.66, 0.66), frente: 0, estilos: ["hotel", "minimal"] });
A("centro_preta", "Mesa de centro redonda preta", "mesa", "centro", [0.8, 0.45, 0.8], 16, "chao", "Preta e leve, some em cima de tapete escuro.", { tampos: me(0.45, 0.66, 0.66), estilos: ["grafite", "cinema", "industrial"] });
A("centro_oval", "Mesa de centro oval", "mesa", "centro", [1.08, 0.39, 0.54], 16, "chao", "Estreita: deixa 40 cm livres até o sofá.", { tampos: me(0.39, 0.84, 0.42), estilos: ["japandi", "verde"] }, mad);
A("centro_retang", "Mesa de centro retangular", "mesa", "centro", [1.19, 0.33, 0.61], 22, "chao", "Baixa e comprida, alinhada com o sofá.", { tampos: me(0.33, 1.19, 0.61), estilos: ["minimal", "cinza"] }, mad);
p("centro_madeira", "Mesa de centro de madeira maciça", "mesa", "centro", [0.6, 0.39, 1.202], 20, "chao", "Madeira fotografada com veio de verdade.", abo("ph_centro_ret", mad), { credito: "cc0", tampos: me(0.39, 0.6, 1.2), estilos: ["industrial", "verde"] });
p("centro_organica", "Mesa de centro orgânica", "mesa", "centro", [0.97, 0.34, 0.56], 16, "chao", "Curvas suaves que facilitam a passagem na sala estreita.", async (o = {}) => (await De()).mesaOrganica(o.pose === "nogueira" ? { mad: "nogueira" } : o.c ? { cor: o.c } : {}), { poses: { lisa: { dim: [0.97, 0.34, 0.56] }, nogueira: { dim: [0.97, 0.34, 0.56] } }, cores: cor("Off-white #ece8e0", "Areia #cdbfa9", "Preto #242527", "Verde #6f7c66"), tampos: me(0.34, 0.66, 0.36), estilos: ["japandi", "minimal", "hotel"] });
A("lat_preta", "Mesa lateral preta", "mesa", "lateral", [0.4, 0.55, 0.41], 6, "chao", "Na altura do braço do sofá: copo e controle à mão.", { tampos: me(0.55, 0.36, 0.36), estilos: ["cinema", "industrial", "grafite"] });
A("lat_gaveta", "Mesa lateral com gaveta", "mesa", "lateral", [0.45, 0.53, 0.45], 10, "chao", "Esconde carregador e controle.", { tampos: me(0.53, 0.45, 0.45), estilos: ["cinza", "ape"] }, mad);
p("lat_pedestal", "Mesa lateral de pé central", "mesa", "lateral", [0.4, 0.474, 0.4], 7, "chao", "Base fina, encosta em qualquer canto.", async (o = {}) => (await De()).mesaPebble(o.c ? { cor: o.c } : {}), { cores: cor("Grafite #2a2b2d", "Off-white #e6e1d7", "Terracota #a9694b", "Verde #68755f"), tampos: me(0.474, 0.28, 0.28), estilos: ["minimal", "hotel", "verde"] });
p("mesa_c", "Mesa C para o sofá", "mesa", "lateral", [0.45, 0.61, 0.28], 5, "chao", "A base entra embaixo do sofá: notebook ou lanche no colo.", async (o = {}) => (await De()).mesaC(o.pose === "nogueira" ? { mad: "nogueira" } : {}), { poses: { carvalho: { dim: [0.45, 0.61, 0.28] }, nogueira: { dim: [0.45, 0.61, 0.28] } }, tampos: me(0.61, 0.45, 0.28), estilos: ["ape", "tech", "industrial"] });
var ra = (y, w, d) => [T(y, w - 0.03, d - 0.03, { livre: 1.5 })];
A("rack_susp", "Rack suspenso", "rack", "rack", [1.47, 0.42, 0.4], 26, "chao", "Linhas retas para embaixo da TV.", { tampos: ra(0.42, 1.47, 0.4), frente: 0.5, estilos: ["minimal", "tech"] });
A("rack_nog", "Rack nogueira", "rack", "rack", [1.65, 0.5, 0.4], 32, "chao", "Portas fecham a bagunça de fios.", { tampos: ra(0.5, 1.65, 0.4), frente: 0.5, estilos: ["hotel", "verde"] }, mad);
A("rack_oak", "Rack carvalho", "rack", "rack", [1.55, 0.6, 0.4], 30, "chao", "Madeira clara com espaço para o console.", { tampos: ra(0.6, 1.55, 0.4), frente: 0.5, estilos: ["japandi", "ape"] }, mad);
A("rack_branco", "Rack branco comprido", "rack", "rack", [1.85, 0.31, 0.42], 30, "chao", "Baixinho: a TV sobe e a parede aparece.", { tampos: ra(0.31, 1.85, 0.42), frente: 0.5, estilos: ["minimal", "tech"] });
A("rack_preto", "Rack preto", "rack", "rack", [1.31, 0.52, 0.39], 22, "chao", "Compacto e fosco, não reflete a tela.", { tampos: ra(0.52, 1.31, 0.39), frente: 0.5, estilos: ["cinema", "gamer", "grafite"] }, mad);
p("rack_flutuante", "Rack flutuante com LED", "rack", "rack", [1.6, 0.3, 0.36], 24, "parede", "Preso na parede, com luz embaixo: o piso continua e o robô passa.", async (o = {}) => (await De()).rackSuspenso(o.pose === "preto" ? { mad: "laca", c: "#17181a" } : o.pose === "carvalho" ? { mad: "carvalho" } : {}), { poses: { nogueira: { dim: [1.6, 0.3, 0.36] }, carvalho: { dim: [1.6, 0.3, 0.36] }, preto: { dim: [1.6, 0.3, 0.36] } }, y0: 0.45, tampos: [T(0.15, 1.58, 0.34, { z: 0.18, livre: 1 })], lm: 400, K: 3e3, W: 12, frente: 0.5, precisa: { fixacao: "bucha" }, estilos: ["hotel", "cinema", "tech", "verde"] });
p("armario_baixo", "Aparador de madeira", "rack", "rack", [2.44, 0.68, 0.52], 48, "chao", "Muito espaço para guardar; precisa de uma parede inteira livre.", abo("ph_armario", mad), { credito: "cc0", tampos: ra(0.68, 2.44, 0.52), frente: 0.5, estilos: ["hotel", "verde"] });
A("estante_fina", "Estante fina", "rack", "estante", [0.77, 1.5, 0.35], 16, "chao", "Vazada, não fecha a sala. Prenda na parede para não tombar.", { frente: 0.4, tampos: [T(1.5, 0.74, 0.32)], precisa: { fixacao: "antitombo" }, estilos: ["japandi", "ape"] }, mad);
A("estante_metal", "Estante de metal e madeira", "rack", "estante", [0.77, 1.85, 0.35], 22, "chao", "Prateleiras fortes para livros e plantas. Prenda na parede.", { frente: 0.4, precisa: { fixacao: "antitombo" }, estilos: ["industrial", "grafite"] }, mad);
p("estante_exib", "Estante alta de carvalho", "rack", "estante", [1.078, 1.556, 0.371], 34, "chao", "Prateleiras de carvalho com veio aparente. Prenda na parede.", abo("ph_exib", mad), { credito: "cc0", frente: 0.4, tampos: [T(1.556, 1.05, 0.34)], precisa: { fixacao: "antitombo" }, estilos: ["verde", "hotel"] });
p("prateleira_led", "Prateleira com LED embaixo", "rack", "prateleira", [0.9, 0.032, 0.2], 3.4, "parede", "Luz quente que lava a parede e destaca o que você expõe.", async (o = {}) => (await De()).prateleira(o.pose === "carvalho" ? { mad: "carvalho" } : o.pose === "preta" ? { mad: "laca", c: "#17181a" } : {}), { poses: { nogueira: { dim: [0.9, 0.032, 0.2] }, carvalho: { dim: [0.9, 0.032, 0.2] }, preta: { dim: [0.9, 0.032, 0.2] } }, y0: 1.55, tampos: [T(0.015, 0.88, 0.18, { z: 0.1, livre: 0.5 })], lm: 250, K: 3e3, W: 8, estilos: ["tech", "hotel", "verde"] });
p("nicho_led", "Nicho iluminado", "rack", "prateleira", [0.45, 0.45, 0.18], 4, "parede", "Um de cada tamanho na parede vira vitrine.", async (o = {}) => (await De()).nicho(o.pose === "nogueira" ? { mad: "nogueira" } : o.pose === "preto" ? { mad: "laca", c: "#17181a" } : {}), { poses: { clara: { dim: [0.45, 0.45, 0.18] }, nogueira: { dim: [0.45, 0.45, 0.18] }, preto: { dim: [0.45, 0.45, 0.18] } }, y0: 1.55, tampos: [T(-0.207, 0.4, 0.15, { z: 0.09, livre: 0.36 })], lm: 180, K: 3e3, W: 6, estilos: ["japandi", "gamer", "ape"] });
var tp = (k, n, w, d, pad, cs, t, est, cores = null, red = false) => p(k, n, "tapete", "tapete", [w, 0.018, d], +(w * d * 2.4).toFixed(1), "tapete", t, async (o = {}) => (await De()).tapete({ w, d, padrao: pad, cores: cs, redondo: red, c: o.c || null }), { cores, estilos: est });
var CT = cor("Areia #cfc8bb", "Cinza #8f9194", "Grafite #47494d", "Verde #5d6a58", "Azul #33435a", "Terracota #a4664a");
tp("tapete_liso", "Tapete liso felpudo", 2, 1.5, "liso", ["#cfc8bb"], "Junta o sofá e a mesa num grupo só e tira o eco.", ["minimal", "japandi", "cinza", "cinema"], CT);
tp("tapete_grande", "Tapete liso grande", 2.4, 1.8, "liso", ["#8f9194"], "Os pés da frente do sofá ficam em cima dele: a sala parece maior.", ["cinza", "hotel", "cinema"], CT);
tp("tapete_borda", "Tapete com moldura", 2, 1.5, "borda", ["#d8d1c4", "#3d3f42"], "Moldura fina que organiza o olhar.", ["hotel", "minimal"]);
tp("tapete_losango", "Tapete de losangos", 2, 1.4, "linhas", ["#e3ddd1", "#35373a"], "Desenho em linhas pretas sobre lã clara.", ["japandi", "ape"]);
tp("tapete_arcos", "Tapete de arcos", 2, 1.4, "arcos", ["#d9cfbf", "#a4664a"], "Geometria quente para sala neutra.", ["verde", "ape"]);
tp("tapete_blocos", "Tapete de blocos", 2, 1.4, "blocos", ["#c9c4ba", "#4a4d52", "#8c9296", "#b98c5f"], "Quatro tons que ligam sofá, madeira e parede.", ["cinza", "tech", "grafite"]);
tp("tapete_onda", "Tapete de ondas", 2, 1.4, "onda", ["#2b2d31", "#777b82"], "Ondas claras em fundo escuro; esconde sujeira.", ["gamer", "grafite", "cinema"]);
tp("tapete_degrade", "Tapete em degradê", 2, 1.4, "degrade", ["#3b4a63", "#b9bfc8"], "Vai do azul ao cinza e acompanha o LED.", ["tech", "gamer"]);
tp("tapete_redondo", "Tapete redondo", 1.6, 1.6, "liso", ["#cfc8bb"], "Amacia a sala cheia de linhas retas.", ["japandi", "verde", "hotel"], CT, true);
A("tap_creme", "Tapete creme de fibra", "tapete", "tapete", [2.24, 0.02, 1.53], 8, "tapete", "Trama fina fotografada, fácil de aspirar.", { estilos: ["japandi", "minimal"] }, { det: "laco", detA: 0.6 });
A("tap_ondas", "Tapete com ondas claras", "tapete", "tapete", [1.85, 0.012, 1.24], 5, "tapete", "Fino: a porta passa por cima sem prender.", { estilos: ["ape", "verde"] }, { det: "laco", detA: 0.6 });
var luz = (k, n, cl, d, kg, ap2, t, f, lm, K, W9, o = {}) => p(k, n, "luz", cl, d, kg, ap2, t, f, { lm, K, W: W9, ...o });
var CL = cor("Preto #1a1a1b", "Branco #e6e4df", "Latão #b08d57");
luz("pend_globo", "Pendente globo", "pendente", [0.2, 0.8, 0.2], 1.2, "teto", "Vidro leitoso que não ofusca. Pendure sobre a mesa ou num canto, fora da passagem.", async (o = {}) => (await Lu()).pendGlobo(o.c ? { cor: o.c } : {}), 700, 2700, 8, { cores: CL, estilos: ["hotel", "japandi"] });
luz("pend_globo3", "Pendente de três globos", "pendente", [0.5, 0.92, 0.38], 3.6, "teto", "Três alturas num ponto só do teto.", async (o = {}) => (await Lu()).pendGlobo({ n: 3, d: 0.16, ...o.c ? { cor: o.c } : {} }), 1200, 2700, 14, { cores: CL, estilos: ["hotel"] });
luz("pend_cilindro", "Pendente cilindro", "pendente", [0.06, 0.98, 0.06], 0.7, "teto", "Fino e com foco para baixo: perfeito ao lado do sofá.", async (o = {}) => (await Lu()).pendCilindro(o.c ? { cor: o.c } : {}), 430, 3e3, 6, { cores: CL, estilos: ["minimal", "tech", "cinema"] });
luz("pend_cilindro3", "Trio de cilindros", "pendente", [0.32, 1.1, 0.2], 2.1, "teto", "Três focos em alturas diferentes.", async (o = {}) => (await Lu()).pendCilindro({ n: 3, ...o.c ? { cor: o.c } : {} }), 1300, 3e3, 18, { cores: CL, estilos: ["grafite", "hotel"] });
luz("pend_anel", "Anel de LED", "pendente", [0.603, 0.77, 0.603], 2.4, "teto", "Luz difusa para a sala toda, com visual de peça de design.", async (o = {}) => (await Lu()).pendAnel({ h: 0.45, ...o.c ? { cor: o.c } : {} }), 2400, 3e3, 28, { dim: [0.603, 0.47, 0.603], cores: CL, estilos: ["tech", "hotel", "grafite"] });
luz("pend_linear", "Pendente linear", "pendente", [1, 0.76, 0.05], 1.8, "teto", "Um risco de luz sobre a mesa ou a bancada.", async (o = {}) => (await Lu()).pendLinear(o.c ? { cor: o.c } : {}), 1900, 3e3, 22, { cores: CL, estilos: ["tech", "industrial"] });
luz("pend_tecido", "Pendente de linho", "pendente", [0.45, 0.49, 0.45], 1.5, "teto", "Cúpula de tecido: luz macia, sem sombra dura.", async (o = {}) => (await Lu()).pendTecido({ h: 0.25, ...o.c ? { cor: o.c } : {} }), 1300, 2700, 14, { cores: cor("Cru #d9d2c5", "Preto #2a2a2b", "Areia #b9a88e"), estilos: ["japandi", "verde", "ape"] });
A("pend_concreto", "Pendente de concreto", "luz", "pendente", [0.15, 0.76, 0.15], 1.6, "teto", "Copo de concreto com foco fechado.", { lm: 450, K: 2700, W: 6, estilos: ["industrial"], luz: [{ tipo: 1, g: 5, p: [0, -0.73, 0], n: [0, -1, 0], a: 0.6, b: 0.88, c: [3.4, 3.4, 3.4], r: 0.03 }] }, { det: "cimento", detA: 0.5 });
A("pend_domo", "Pendente domo", "luz", "pendente", [0.57, 1.45, 0.57], 2.2, "teto", "Cúpula larga. É comprido: só acima de mesa.", { lm: 900, K: 2700, W: 10, estilos: ["industrial", "ape"], luz: [{ tipo: 1, g: 5, p: [0, -1.36, 0], n: [0, -1, 0], a: 0.25, b: 0.7, c: [3.2, 3.2, 3.2], r: 0.05 }] });
p("pend_cilindro_metal", "Pendente cilíndrico de metal", "luz", "pendente", [0.432, 0.952, 0.432], 3, "teto", "Metal fotografado, com marcas de uso discretas.", async () => {
  const q = await (await Es()).junta("ph_pend", [["ph_pend_0", 0, 0, 0], ["ph_pend_1", 0, 0.1558, 0]]);
  return q;
}, { credito: "cc0", centro: [0, 0.952, 0], lm: 800, K: 2700, W: 9, estilos: ["industrial"] });
luz("trilho4", "Trilho com quatro spots", "spot", [1.5, 0.2, 0.1], 2, "teto", "Usa o ponto de luz que já existe e ilumina quatro coisas diferentes.", async (o = {}) => (await Lu()).trilho(o.c ? { cor: o.c } : {}), 1920, 3e3, 28, { cores: cor("Preto #141415", "Branco #e6e4df"), estilos: ["industrial", "tech", "grafite"] });
luz("trilho6", "Trilho com seis spots", "spot", [2.2, 0.2, 0.1], 2.7, "teto", "Cobre a sala de ponta a ponta.", async (o = {}) => (await Lu()).trilho({ w: 2.2, n: 6, ...o.c ? { cor: o.c } : {} }), 2880, 3e3, 42, { cores: cor("Preto #141415", "Branco #e6e4df"), estilos: ["industrial", "grafite"] });
luz("spot_sobrepor", "Spot de sobrepor", "spot", [0.08, 0.1, 0.08], 0.5, "teto", "Não precisa cortar o gesso.", async (o = {}) => (await Lu()).spotSobrepor(o.c ? { cor: o.c } : {}), 620, 3e3, 8, { cores: cor("Preto #141415", "Branco #e6e4df"), estilos: ["minimal", "cinema"] });
luz("plafon_redondo", "Plafon redondo de LED", "plafon", [0.4, 0.045, 0.4], 1.3, "teto", "Troca direta da luz de hoje: o dobro de claridade, sem obra.", async () => (await Lu()).plafon({}), 2200, 4e3, 24, { estilos: ["minimal", "ape", "cinza"] });
luz("plafon_quadrado", "Plafon quadrado de LED", "plafon", [0.4, 0.045, 0.4], 1.3, "teto", "Quadrado, acompanha a moldura do teto.", async () => (await Lu()).plafon({ forma: "quadrado" }), 2200, 4e3, 24, { estilos: ["minimal", "cinza"] });
luz("aran_disco", "Arandela eclipse", "arandela", [0.24, 0.24, 0.05], 0.7, "parede", "A luz escapa por trás e desenha um halo na parede.", async (o = {}) => (await Lu()).arandelaDisco(o.c ? { cor: o.c } : {}), 520, 3e3, 8, { y0: 1.65, cores: cor("Branca #e5e2dc", "Preta #1b1b1c", "Areia #c9b99f"), estilos: ["hotel", "japandi", "minimal"] });
luz("aran_barra", "Arandela barra vertical", "arandela", [0.042, 0.6, 0.06], 0.8, "parede", "Linha de luz fina para ladear a TV ou o espelho.", async (o = {}) => (await Lu()).arandelaBarra(o.c ? { cor: o.c } : {}), 620, 3e3, 8, { y0: 1.6, cores: cor("Preta #141415", "Dourada #b08d57"), estilos: ["tech", "grafite", "cinema"] });
luz("aran_globo", "Arandela globo", "arandela", [0.15, 0.26, 0.18], 0.9, "parede", "Metal escovado com vidro leitoso.", async (o = {}) => (await Lu()).arandelaGlobo(o.c ? { cor: o.c } : {}), 420, 2700, 6, { y0: 1.65, cores: cor("Latão #b08d57", "Grafite #55575b"), estilos: ["hotel"] });
luz("aran_dupla", "Arandela cima e baixo", "arandela", [0.075, 0.16, 0.08], 0.6, "parede", "Dois fachos que alongam a parede.", async (o = {}) => (await Mo()).arandelaDupla(o.c ? { cor: o.c } : {}), 500, 3e3, 7, { y0: 1.7, cores: cor("Preta #141415", "Branca #e6e4df"), estilos: ["cinema", "industrial", "grafite"] });
A("aran_concreto", "Arandela de concreto", "luz", "arandela", [0.12, 0.12, 0.14], 1.2, "parede", "Cubo de concreto com luz para baixo.", { y0: 1.65, lm: 350, K: 3e3, W: 5, estilos: ["industrial"], luz: [{ tipo: 1, g: 5, p: [0, -0.07, 0.075], n: [0, -1, 0], a: 0.5, b: 0.85, c: [2.2, 2.2, 2.2], r: 0.03 }] }, { det: "cimento", detA: 0.5 });
var LP = (k, n, d, t, luzes, o) => A(k, n, "luz", "luminaria", d, o.kg || 5, "chao", t, { plug: 10, bocas: 1, cabo: 1.8, ...o, luz: luzes });
LP("piso_arco", "Luminária de piso em arco", [0.25, 1.53, 0.43], "Fica ao lado do sofá e ilumina a leitura.", [{ tipo: 1, g: 5, p: [0, 1.36, 0.16], n: [0, -1, 0.1], a: 0.3, b: 0.75, c: [3, 3, 3], r: 0.05 }], { lm: 600, K: 2700, W: 8, estilos: ["minimal", "hotel"] });
LP("piso_curva", "Arco grande de piso", [0.33, 2.1, 1.36], "Leva luz para o meio da sala sem mexer no teto.", [{ tipo: 1, g: 5, p: [0, 1.72, 0.6], n: [0, -1, 0], a: 0.25, b: 0.72, c: [3.6, 3.6, 3.6], r: 0.08 }], { kg: 14, lm: 800, K: 2700, W: 10, estilos: ["hotel", "japandi"] });
LP("piso_globo", "Luminária de piso globo", [0.23, 1.75, 0.23], "Luz para todos os lados, ótima de canto.", [{ tipo: 2, g: 5, p: [0, 1.63, 0], c: [0.55, 0.55, 0.55], r: 0.1 }], { lm: 650, K: 2700, W: 8, estilos: ["hotel", "japandi", "verde"] });
LP("piso_led", "Luminária de piso LED", [0.2, 1.6, 0.3], "Haste fina com foco regulável.", [{ tipo: 1, g: 5, p: [0, 1.5, 0.1], n: [0, -0.95, 0.3], a: 0.3, b: 0.78, c: [2.8, 2.8, 2.8], r: 0.04 }], { lm: 550, K: 3e3, W: 8, estilos: ["tech", "minimal"] });
luz("abajur_cogumelo", "Abajur cogumelo", "luminaria", [0.245, 0.293, 0.245], 1.6, "mesa", "Luz baixa e quente para a noite. Bonito também apagado.", async (o = {}) => (await Lu()).abajurCogumelo(o.c ? { cor: o.c } : {}), 420, 2700, 6, { plug: 10, bocas: 1, cabo: 1.5, cores: cor("Areia #d9d4ca", "Terracota #b0573a", "Preto #202123", "Verde #5d6a58"), estilos: ["japandi", "hotel", "ape", "verde"] });
var led = (k, n, d, kg, ap2, t, f, o = {}) => p(k, n, "led", "luminaria", d, kg, ap2, t, f, o);
var RGB = cor("Azul #5f8dff", "Roxo #8a5cff", "Rosa #ff4fa0", "Verde #3dff9a", "Laranja #ff8a3c", "Branco #ffffff");
led("hexagonos", "Hexágonos de luz", [0.6, 0.52, 0.014], 1, "parede", "Painéis que encaixam no desenho que você quiser.", async (o = {}) => (await Mo()).hexagonos(o.c ? { cor: o.c } : {}), { y0: 1.6, cores: RGB, lm: 400, W: 20, plug: 10, bocas: 1, cabo: 2, estilos: ["gamer", "tech"] });
led("barra_led", "Barra de LED de canto", [0.22, 1.32, 0.22], 2, "chao", "Colore o canto inteiro da sala.", async (o = {}) => (await Mo()).barraLed(o.c ? { cor: o.c } : {}), { cores: RGB, lm: 500, W: 15, plug: 10, bocas: 1, cabo: 2, estilos: ["gamer", "tech", "cinema"] });
for (const q of [55, 65, 75]) led("led_tv" + q, `Luz atrás da TV de ${q}`, [+(wTV(q) - 0.14).toFixed(2), +(hTV(q) - 0.14).toFixed(2), 0.014], 0.2, "parede", "Luz de apoio que descansa os olhos no escuro.", async (o = {}) => (await Lu()).ledTv({ w: +(wTV(q) - 0.14).toFixed(2), h: +(hTV(q) - 0.14).toFixed(2), ...o.c ? { cor: o.c } : {} }), { classe: "ledtv", atrasTV: q, y0: 1.36, cores: RGB, W: 12, estilos: ["cinema", "gamer", "tech"] });
led("fita_led", "Perfil de LED de 1,20 m", [1.2, 0.017, 0.011], 0.3, "parede", "Alumínio com difusor: a luz sai contínua, sem pontinhos.", async (o = {}) => (await Lu()).fitaPerfil({ ...o.pose === "vertical" ? { vertical: true } : {}, ...o.c ? { cor: o.c } : {} }), { poses: { horizontal: { dim: [1.2, 0.017, 0.011] }, vertical: { dim: [0.017, 1.2, 0.011] } }, y0: 1.5, cores: RGB, lm: 600, W: 14, estilos: ["gamer", "tech", "cinema"] });
var qd = (k, n, o, t, est, cores) => {
  const w = o.w || 0.6, h = o.h || 0.8;
  p(k, n, "quadro", "quadro", [w, h, o.canvas ? 0.033 : 0.027], +(w * h * 5 + 0.5).toFixed(1), "parede", t, async (q = {}) => (await De()).quadro({ ...o, ...q.c ? { moldura: q.c, madeira: null } : {} }), { y0: 1.5, cores: cores === null ? null : cor("Preta #17171a", "Branca #ebe9e4", "Grafite #55575b"), estilos: est });
};
qd("arte_arcos", "Gravura de arcos", { arte: "arcos", pal: "terra", madeira: "carvalho" }, "Tons de terra em papel, com moldura de carvalho.", ["japandi", "verde", "ape"]);
qd("arte_linhas", "Gravura de linhas", { arte: "linhas", pal: "mono" }, "Relevo desenhado só com linhas finas.", ["minimal", "tech", "cinza"]);
qd("arte_formas", "Gravura de formas soltas", { arte: "formas", pal: "verde", madeira: "carvalho" }, "Verdes e areia que conversam com as plantas.", ["verde", "japandi"]);
qd("arte_montes", "Quadro de montanhas", { arte: "montes", pal: "azul", w: 1, h: 0.7, canvas: true }, "Tela larga que dá profundidade à parede do sofá.", ["tech", "cinza", "hotel"]);
qd("arte_tinta", "Gravura de pincel", { arte: "tinta", pal: "mono", w: 0.7, h: 1 }, "Três pinceladas pretas em papel claro.", ["minimal", "grafite", "hotel"]);
qd("arte_grade", "Quadro geométrico", { arte: "grade", pal: "quente", w: 0.7, h: 0.7, canvas: true }, "Módulos coloridos para uma sala neutra.", ["ape", "industrial"]);
qd("arte_topo", "Gravura de relevo do terreno", { arte: "topo", pal: "azul", w: 0.6, h: 0.8 }, "Curvas de nível em azul profundo.", ["tech", "cinza"]);
qd("arte_sol", "Gravura de pôr do sol", { arte: "sol", pal: "quente", w: 0.5, h: 0.7 }, "Cor quente num formato pequeno.", ["ape", "verde", "gamer"]);
qd("arte_folha", "Gravura de folha", { arte: "folha", pal: "verde", w: 0.5, h: 0.7, madeira: "nogueira" }, "Verde sem precisar regar.", ["verde", "japandi", "hotel"]);
qd("arte_circuito", "Quadro de circuito", { arte: "circuito", pal: "azul", w: 0.6, h: 0.8, canvas: true }, "Desenho de placa eletrônica para o canto de jogos.", ["gamer", "tech"]);
var TIMES = [["time_vasco", "Vasco: escudo na faixa", 0.54, 0.94], ["time_fla_escudo", "Flamengo: escudo", 0.63, 0.93], ["time_fla_crf", "Flamengo: CRF", 0.52, 0.94], ["time_flu_faixas", "Fluminense: tricolor", 0.63, 0.93], ["time_flu_diagonal", "Fluminense: faixa diagonal", 0.54, 0.94], ["time_flu_arte", "Fluminense: vai jogar", 0.53, 0.94], ["time_bota_estrela", "Botafogo: estrela", 0.54, 0.94], ["time_bota_coracao", "Botafogo: coração", 0.54, 0.94]];
for (const [k, n, w, h] of TIMES) {
  qd(k, n, { foto: k, w, h, passe: 0 }, "Impresso em papel fotográfico, com vidro e moldura preta.", ["gamer", "todos"]);
  CAT[k].img = k;
}
for (const [k, n, w, h, t, e5] of [["q_abs_preto", "Abstrato preto e branco", 0.6, 0.92, "Contraste forte para parede clara.", ["grafite", "minimal"]], ["q_agata", "Ágata", 0.61, 0.61, "Pedra em camadas, tons frios.", ["hotel"]], ["q_azul_ouro", "Abstrato azul e dourado", 1.06, 1.06, "Grande: sozinho resolve a parede do sofá.", ["hotel", "tech"]], ["q_floresta", "Floresta na névoa", 0.91, 0.61, "Foto calma que abre a parede.", ["verde", "cinza"]], ["q_montanha", "Montanha", 0.96, 0.66, "Horizonte largo para sala estreita.", ["cinza", "tech"]], ["q_ondas", "Ondas", 1.22, 0.92, "Movimento e azul em formato grande.", ["hotel", "ape"]], ["q_monstera", "Folha de monstera", 0.36, 0.51, "Pequeno: use em dupla.", ["verde", "ape"]]]) A(k, n, "quadro", "quadro", [w, h, 0.04], +(w * h * 5 + 0.6).toFixed(1), "parede", t, { y0: 1.5, estilos: e5 });
A("esp_corpo", "Espelho de corpo inteiro", "quadro", "espelho", [0.81, 2.03, 0.03], 18, "parede", "Dobra a profundidade da sala. Não ponha de frente para a TV.", { y0: 1.07, precisa: { fixacao: "bucha" }, estilos: ["hotel", "grafite"] }, { rug: 0.25 });
A("esp_organico", "Espelho orgânico", "quadro", "espelho", [0.72, 1.07, 0.04], 10, "parede", "Contorno irregular que quebra as linhas retas.", { y0: 1.5, estilos: ["japandi", "minimal", "hotel"] }, { rug: 0.25 });
A("esp_pilula", "Espelho pílula", "quadro", "espelho", [0.22, 0.99, 0.03], 4, "parede", "Fino: cabe entre as portas.", { y0: 1.5, estilos: ["ape", "minimal"] }, { rug: 0.25 });
p("esp_led", "Espelho redondo com LED", "quadro", "espelho", [0.7, 0.7, 0.032], 5, "parede", "Halo de luz em volta, bom perto da entrada.", async () => (await De()).espelhoLed({}), { y0: 1.55, lm: 500, K: 4e3, W: 10, estilos: ["tech", "hotel"] });
p("esp_alto", "Espelho alto de moldura fina", "quadro", "espelho", [0.6, 1.7, 0.026], 14, "parede", "Cantos arredondados e moldura preta de 1 cm.", async (o = {}) => (await De()).espelhoAlto(o.c ? { cor: o.c } : {}), { y0: 1.05, cores: cor("Preta #141415", "Dourada #b08d57", "Branca #e6e4df"), estilos: ["industrial", "ape", "minimal"] });
A("relogio", "Relógio de parede", "quadro", "relogio", [0.45, 0.45, 0.04], 1.2, "parede", "Visível do sofá e da porta.", { y0: 1.8, estilos: ["minimal", "industrial"] });
p("planta_monstera", "Costela-de-adão", "planta", "planta", [1.05, 1.24, 1.02], 14, "chao", "Gosta de claridade sem sol direto: perto da janela, fora do varão.", async (o = {}) => (await Mo()).costelaAdao(o.c ? { vaso: o.c } : {}), { cores: cor("Vaso grafite #2a2b2d", "Vaso branco #e6e3dc", "Vaso argila #a9694b"), estilos: ["verde", "japandi", "hotel"] });
p("planta_espada", "Espada-de-são-jorge", "planta", "planta", [0.4, 0.92, 0.4], 7, "chao", "Quase não pede água e aceita pouca luz.", async (o = {}) => (await Mo()).espadaSaoJorge(o.c ? { vaso: o.c } : {}), { cores: cor("Vaso branco #e6e3dc", "Vaso grafite #2a2b2d", "Vaso argila #a9694b"), estilos: ["minimal", "cinza", "ape", "tech"] });
p("planta_jiboia", "Jiboia pendente", "planta", "planta", [0.34, 0.16, 0.26], 1.2, "mesa", "Cai da beirada da prateleira e cresce rápido.", async (o = {}) => (await Mo()).jiboia({}), { estilos: ["verde", "ape"] });
p("planta_alta", "Planta alta em vaso", "planta", "planta", [0.6, 1.336, 0.65], 12, "chao", "Folhas fotografadas. Preenche o canto da janela.", async () => (await Es()).junta("ph_planta_alta", [["ph_planta_alta_0", 0, 0.5831, 0], ["ph_planta_alta_1", 0.0439, 0, 0.0469]]), { credito: "cc0", estilos: ["verde", "hotel", "japandi"] });
p("planta_folha", "Planta de folha larga", "planta", "planta", [0.74, 0.84, 0.68], 10, "chao", "Volume verde ao lado do sofá.", async () => (await Es()).junta("ph_planta_folha", [["ph_planta_folha_0", 0.046, 0, 0.0916], ["ph_planta_folha_1", 0, 0.2091, -64e-4]]), { credito: "cc0", estilos: ["verde", "ape"] });
p("planta_mesa", "Planta de mesa", "planta", "planta", [0.168, 0.267, 0.184], 0.8, "mesa", "Um toque de verde na bancada.", abo("ph_planta_mesa"), { credito: "cc0", estilos: ["todos"] });
p("musgo", "Jardim de musgo", "planta", "quadro", [1, 0.6, 0.08], 6, "parede", "Musgo preservado: não rega, não suja e abafa o som.", async () => (await De()).musgo({}), { y0: 1.55, estilos: ["verde", "tech"] });
for (const [k, n, d, t] of [["vaso_alto", "Vaso alto", [0.14, 0.32, 0.14], "Sozinho na bancada já basta."], ["vaso_branco", "Vaso branco", [0.2, 0.28, 0.2], "Cerâmica clara e curva."], ["vaso_par", "Par de vasos", [0.19, 0.13, 0.12], "Baixos, não tampam a TV."], ["vaso_preto", "Vaso preto", [0.14, 0.29, 0.14], "Fosco, para bancada clara."], ["vaso_trio", "Trio de vasos", [0.31, 0.25, 0.2], "Três alturas prontas."]]) A(k, n, "planta", "vaso", d, 1, "mesa", t, { estilos: ["minimal", "hotel", "japandi"] });
for (const [k, a, n, d, t] of [["vaso_ceramica", "ph_vaso_cer", "Vaso de cerâmica artesanal", [0.204, 0.4, 0.203], "Marcas de torno de verdade, vistas de perto."], ["vaso_latao", "ph_vaso_latao", "Vaso de latão", [0.227, 0.692, 0.227], "Metal quente que pega a luz do spot."]]) p(k, n, "planta", "vaso", d, 1.5, "mesa", t, abo(a), { credito: "cc0", estilos: ["hotel", "industrial", "verde"] });
var al = (k, n, m, c, t, e5) => p(k, n, "objeto", "almofada", [0.45, 0.45, 0.15], 0.6, "mesa", t, async (o = {}) => (await De()).almofada({ mat: m, c: o.c || c, s: k.length }), { cores: cor("Fendi #b7ab98", "Grafite #4a4c50", "Verde #5d6a58", "Terracota #a9694b", "Azul #33435a", "Mostarda #b98a3a"), estilos: e5 });
al("almo_linho", "Almofada de linho", "linho", "#b7ab98", "Trama aberta e toque seco.", ["japandi", "ape"]);
al("almo_la", "Almofada de lã", "la", "#6f7174", "Trama grossa que aparece de perto.", ["cinza", "verde"]);
al("almo_veludo", "Almofada de veludo", "veludo", "#3f5146", "Brilho macio que muda com o ângulo.", ["hotel"]);
al("almo_canelada", "Almofada canelada", "canelado", "#a9694b", "Riscos finos em relevo.", ["verde", "ape"]);
for (const [k, n] of [["almo_geo", "Almofada geométrica"], ["almo_marinho", "Almofada azul-marinho"], ["almo_mosaico", "Almofada mosaico"], ["almo_zig", "Almofada zigue-zague"]]) A(k, n, "objeto", "almofada", [0.48, 0.48, 0.18], 0.6, "mesa", "Tecido fotografado, bom para dar cor ao sofá.", { estilos: ["ape", "cinza"] }, { det: "linho", detA: 0.5 });
p("livros", "Pilha de livros", "objeto", "decor", [0.29, 0.118, 0.23], 2.8, "mesa", "Levanta o abajur ou o vaso.", async () => (await De()).livros({}), { estilos: ["hotel", "japandi", "grafite"] });
p("bandeja", "Bandeja de nogueira", "objeto", "decor", [0.4, 0.06, 0.24], 0.9, "mesa", "Junta controle, vela e copo num lugar só.", async () => (await De()).bandeja({}), { tampos: [T(0.01, 0.33, 0.19, { livre: 0.5 })], estilos: ["hotel", "verde"] });
p("lua", "Lua que flutua", "luz", "luminaria", [0.15, 0.2, 0.15], 0.9, "mesa", "Ímã na base: ela gira no ar, sem fio nenhum, com luz quente.", async () => (await Ut()).lua(), { lm: 90, K: 2700, W: 6, plug: 10, bocas: 1, cabo: 1.4, estilos: ["jovem", "tech"] });
p("por_do_sol", "Luminária pôr do sol", "luz", "luminaria", [0.1, 0.245, 0.1], 0.45, "mesa", "Joga um disco laranja na parede, como fim de tarde. Aponte para uma parede clara.", async () => (await Ut()).porDoSol(), { lm: 140, K: 2200, W: 6, plug: 10, bocas: 1, cabo: 1.4, estilos: ["jovem", "gamer"] });
p("vela", "Vela em copo", "objeto", "decor", [0.078, 0.084, 0.078], 0.3, "mesa", "Chama que se mexe de verdade. Longe da cortina, sempre.", async () => (await De()).vela(), { lm: 12, K: 1900, estilos: ["hotel", "japandi"] });
p("ripado_solto", "Ripado de madeira na parede", "objeto", "quadro", [0.9, 2.1, 0.032], 17, "parede", "Marca o canto da mesa ou do sofá e diminui o eco.", async (o = {}) => (await De()).ripado(o.pose === "carvalho" ? { mad: "carvalho", led: true } : o.pose === "preto" ? { mad: "laca", c: "#17181a", led: true } : { led: true }), { classe: "revestimento", poses: { nogueira: { dim: [0.9, 2.1, 0.032] }, carvalho: { dim: [0.9, 2.1, 0.032] }, preto: { dim: [0.9, 2.1, 0.032] } }, y0: 1.15, estilos: ["verde", "hotel", "tech"] });
var CHAVES = Object.keys(CAT);
serve(CAT);

// v2/js/comodo/aberturas.js
var AberturasLivre = class {
  constructor(cena, defs) {
    this.cena = cena;
    this.defs = defs;
    this.v = {};
    this.t = {};
    this.vel = {};
    for (const d of defs) {
      this.v[d.k] = 0;
      this.t[d.k] = 0;
      this.vel[d.k] = 0;
    }
    this.mex = /* @__PURE__ */ new Set();
    this.aoMudar = null;
  }
  descreve(e5) {
    this.e = e5;
    const L3 = [];
    for (const d of this.defs) {
      const M2 = e5.modelos?.[d.modelo || d.k] || { o: "atual", c: null };
      for (const k in d.pecas) {
        const p7 = d.pecas[k];
        if (p7.tem && !p7.tem(M2)) continue;
        L3.push({ k, s: JSON.stringify(M2), modo: 2, pos: p7.pos, rot: p7.rot, porta: true, faz: async () => p7.faz(M2) });
      }
    }
    return L3;
  }
  posiciona() {
    const g = (k) => this.cena.itens.get(k);
    for (const d of this.defs) d.move(this.v[d.k], g, this.v);
  }
  _it(k) {
    return this.defs.find((d) => d.k === k).itens;
  }
  _livre(i, menos) {
    return ![...this.mex].some((q) => q !== menos && this._it(q).includes(i));
  }
  vai(k, x) {
    if (!(k in this.t)) return;
    this.t[k] = Math.max(0, Math.min(1, x));
    if (!this.mex.has(k)) {
      for (const i of this._it(k)) if (this._livre(i, k)) this.cena.comecaMov(i);
      this.mex.add(k);
    }
    if (!this.viva) {
      this.viva = (dt) => this.passo(dt);
      this.cena.anims.add(this.viva);
    }
    this.aoMudar?.(k, this.t[k]);
  }
  ja(o) {
    for (const k in o) if (k in this.v) this.v[k] = this.t[k] = o[k];
    this.posiciona();
  }
  passo(dt) {
    const n = Math.max(3, Math.ceil(dt / 0.015));
    for (const k of [...this.mex]) {
      const w = this.defs.find((d) => d.k === k).w0 || 4.4, z = 0.92;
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
        for (const i of this._it(k)) if (this._livre(i)) this.cena.fimMov(i);
      }
    }
    this.posiciona();
    if (!this.mex.size) {
      this.viva = null;
      return false;
    }
  }
  get vento() {
    let s = 0;
    for (const d of this.defs) s += (d.vento || 0) * this.v[d.k];
    return Math.min(1, s);
  }
};

// v2/js/sala/portas.js
var PI = Math.PI;
var T2 = 0.035;
var laca = (c) => ({ cor: c, rug: 0.42, det: "plastico", detE: 0.01, detA: 0.25, f0: 0.045 });
var mad2 = (f, c) => F[f](c, { veio: "y" });
function macaneta(m, W9, y = 1) {
  for (const s of [0, -T2]) {
    const q = s === 0 ? 1 : -1, z = s;
    m.em(W9 - 0.058, y, z, () => {
      m.em(0, 0, 0, () => m.cilindro("met", 0.026, 7e-3, { seg: 48, b: 15e-4, gi: false }), [q * PI / 2, 0, 0]);
      m.em(0, 0, 0, () => m.cilindro("met", 95e-4, 0.046, { seg: 32, b: 1e-3, gi: false }), [q * PI / 2, 0, 0]);
      m.caixa("met", [0.128, 0.018, 0.011], [-0.054, 0, q * 0.046], { r: 35e-4, s: 4, gi: false });
      m.em(0, -0.075, 0, () => m.cilindro("met", 0.026, 6e-3, { seg: 48, b: 15e-4, gi: false }), [q * PI / 2, 0, 0]);
      m.caixa("furo", [4e-3, 0.012, 6e-4], [0, -0.078, q * 62e-4], { r: 2e-4, s: 1, gi: false });
      m.em(0, -0.071, q * 58e-4, () => m.cilindro("furo", 36e-4, 8e-4, { seg: 20, b: 2e-4, gi: false }), [q * PI / 2, 0, 0]);
    });
  }
}
var dobradicas = (m, h) => {
  for (const y of [0.22, h / 2, h - 0.22]) m.em(-4e-3, y, -2e-3, () => {
    for (let k = 0; k < 3; k++) m.cilindro("met", 62e-4, 0.0296, { y: -0.045 + k * 0.0302, b: 6e-4, seg: 24, gi: false });
    m.caixa("met", [0.03, 0.09, 16e-4], [0.016, 0, 6e-4], { r: 4e-4, gi: false });
    for (const a of [-0.03, 0, 0.03]) m.em(0.02, a, 14e-4, () => m.cilindro("furo", 34e-4, 4e-4, { seg: 16, b: 1e-4, gi: false }), [PI / 2, 0, 0]);
  });
};
function folhaNova(w, { h = S.P1.h - 0.03, tipo = "lisa", mats = {} } = {}) {
  const m = new Molde("folha_" + tipo), W9 = w - 0.052, y0 = 0.01;
  m.em(0, 0, T2, () => {
    const cx2 = W9 / 2, cy = y0 + h / 2;
    if (tipo === "lisa" || tipo === "frisos") m.sombra([0.5, 0.5, 0.5], [W9 - 4e-3, h - 4e-3, T2 - 6e-3], [cx2, cy, -T2 / 2]);
    if (tipo === "lisa") m.caixa("f", [W9, h, T2], [cx2, cy, -T2 / 2], { r: 18e-4, s: 3, veio: "y", L: 0.24 });
    if (tipo === "frisos") {
      m.caixa("sulco", [W9 - 4e-3, h - 4e-3, T2 - 9e-3], [cx2, cy, -T2 / 2], { r: 1e-3, gi: false, veio: "y" });
      const n = 5, g = 36e-4;
      for (const s of [1, -1]) for (let j = 0; j < n; j++) {
        const a = y0 + h * j / n + (j ? g / 2 : 0), b = y0 + h * (j + 1) / n - (j < n - 1 ? g / 2 : 0);
        m.caixa("f", [W9, b - a, 62e-4], [cx2, (a + b) / 2, s > 0 ? -31e-4 : -T2 + 31e-4], { r: 16e-4, s: 3, veio: "y", L: 0.24 });
      }
      for (const x of [5e-4, W9 - 5e-4]) m.caixa("f", [1e-3, h, T2 - 8e-3], [x, cy, -T2 / 2], { r: 3e-4, s: 1, gi: false, veio: "y" });
    }
    if (tipo === "moldura") {
      const b = 0.105;
      m.caixa("f", [W9 - 0.02, h - 0.02, T2 - 0.016], [cx2, cy, -T2 / 2], { r: 1e-3, veio: "y", L: 0.24 });
      for (const x of [b / 2, W9 - b / 2]) m.caixa("f", [b, h, T2], [x, cy, -T2 / 2], { r: 28e-4, s: 3, veio: "y", L: 0.24 });
      for (const [y, a] of [[y0 + 0.09, 0.18], [y0 + h * 0.44, 0.12], [y0 + h - b / 2, b]]) m.caixa("f", [W9 - 2 * b + 1e-3, a, T2], [cx2, y, -T2 / 2], { r: 28e-4, s: 3, veio: "x", L: 0.24 });
    }
    if (tipo === "ripada") {
      m.caixa("sulco", [W9, h, T2 - 0.018], [cx2, cy, -T2 / 2], { r: 1e-3, veio: "y", L: 0.24 });
      const n = Math.round(W9 / 0.034), p7 = W9 / n;
      for (const s of [1, -1]) {
        m.frente = [0, 0, s];
        for (let i = 0; i < n; i++) m.caixa("f", [p7 * 0.66, h, 95e-4], [p7 * (i + 0.5), cy, s > 0 ? -47e-4 : -T2 + 47e-4], { r: 22e-4, s: 3, veio: "y", L: 0.6, gi: false });
      }
      m.frente = null;
    }
    if (tipo === "canelado" || tipo === "grade") {
      const b = tipo === "grade" ? 0.038 : 0.052;
      for (const x of [b / 2, W9 - b / 2]) m.caixa("perfil", [b, h, T2], [x, cy, -T2 / 2], { r: 22e-4, s: 3, veio: "y", L: 0.3 });
      for (const [y, a] of [[y0 + 0.05, 0.1], [y0 + h - b / 2, b]]) m.caixa("perfil", [W9 - 2 * b + 1e-3, a, T2], [cx2, y, -T2 / 2], { r: 22e-4, s: 3, veio: "x", L: 0.3 });
      const g0 = y0 + 0.1, g1 = y0 + h - b, gw = W9 - 2 * b;
      if (tipo === "grade") {
        m.face("vid", [b, g0, -T2 / 2], [gw, 0, 0], [0, g1 - g0, 0], { gi: false, nu: 1, nv: 1 });
        for (let k = 1; k < 5; k++) for (const z of [-T2 / 2 + 7e-3, -T2 / 2 - 7e-3]) m.caixa("perfil", [gw, 0.018, 0.01], [cx2, g0 + (g1 - g0) * k / 5, z], { r: 2e-3, s: 2, gi: false });
        for (const z of [-T2 / 2 + 7e-3, -T2 / 2 - 7e-3]) m.caixa("perfil", [0.018, g1 - g0, 0.01], [cx2, (g0 + g1) / 2, z], { r: 2e-3, s: 2, gi: false });
      } else {
        const n = Math.round(gw / 0.0125);
        m.superficie("vid", (u, v) => [b + u * gw, g0 + v * (g1 - g0), -T2 / 2 + 22e-4 * Math.abs(Math.sin(u * n * PI))], { nu: n * 10, nv: 1, gi: false, esc: [gw, g1 - g0] });
        m.caixa("perfil", [gw, 0.03, T2 - 4e-3], [cx2, y0 + h * 0.47, -T2 / 2], { r: 2e-3, s: 3, gi: false });
      }
    }
    dobradicas(m, h);
    if (tipo === "ripada" || tipo === "grade") for (const s of [0, -T2]) {
      const q = s === 0 ? 1 : -1;
      m.em(W9 - (tipo === "grade" ? 0.019 : 0.045), 1.05, s, () => {
        for (const y of [-0.17, 0.17]) m.em(0, y, 0, () => m.cilindro("met", 7e-3, 0.036, { seg: 24, b: 8e-4, gi: false }), [q * PI / 2, 0, 0]);
        m.caixa("met", [0.018, 0.44, 0.012], [0, 0, q * 0.041], { r: 4e-3, s: 4, gi: false });
      });
    }
    else macaneta(m, W9);
  });
  return fechaCom2(m, { met: { cor: "#1a1b1c", rug: 0.42, det: "plastico", detE: 0.01, f0: 0.05 }, furo: { cor: "#070707", rug: 0.9 }, sulco: { cor: "#1c1512", rug: 0.8 }, perfil: { cor: "#18191a", rug: 0.46, det: "plastico", detE: 0.012, f0: 0.05 }, vid: { cor: "#e6efec", rug: 0.06, vidro: 1, op: 0.2, dupla: 1 }, ...mats });
}
var c4 = (...a) => a.map(([n, c]) => ({ n, c }));
var PRE = c4(["Preto", "#1c1d1f"], ["Grafite", "#4a4d51"], ["Branco", "#eceae5"], ["Cinza", "#a7a9ab"], ["Azul-petróleo", "#2f4a57"], ["Verde sálvia", "#8f9c86"]);
var D = (nome, txt, faz, cores = PRE) => ({ nome, txt, cores, faz });
var nova = (tipo, mats) => ({ w, h, c }) => folhaNova(w, { h, tipo, mats: mats(c) });
var PORTAS = {
  atual: { nome: "A sua porta de hoje", txt: "Madeira escura com frisos claros e maçaneta de latão.", cores: c4(["Clara", "#e8d8c4"], ["Mel", "#d9a86c"], ["Preta", "#4a4644"]), faz: ({ w, h, c, ban }) => folhaMadeira(w, { h, ...ban ? { mat: "porta_ban" } : {}, mats: c ? { porta: { ...MAT.porta, cor: c }, porta_ban: { ...MAT.porta_ban, cor: c } } : {} }) },
  lisa: D("Lisa laqueada", "Folha lisa com laca fosca: some na parede e é fácil de limpar.", nova("lisa", (c) => ({ f: laca(c || "#eceae5") }))),
  frisos: D("Com frisos", "Quatro frisos finos dão acabamento de projeto sem pesar.", nova("frisos", (c) => ({ f: laca(c || "#eceae5"), sulco: laca(c || "#d5d2cb") }))),
  moldura: D("Moldura reta", "Dois quadros rebaixados de canto reto, estilo shaker atual.", nova("moldura", (c) => ({ f: laca(c || "#eceae5") }))),
  preta: D("Preta fosca", "Contraste forte com parede clara; combina com esquadria e painel pretos.", nova("lisa", (c) => ({ f: laca(c || "#1c1d1f") }))),
  carvalho: D("Carvalho natural", "Lâmina de carvalho com veio em pé; esquenta sem escurecer.", nova("lisa", (c) => ({ f: mad2("carvalho", c) })), c4(["Natural", "#ffffff"], ["Mel", "#e2bd8d"], ["Lavado", "#f3ede2"])),
  nogueira: D("Nogueira", "Madeira escura e uniforme, combina com painel ripado.", nova("lisa", (c) => ({ f: mad2("nogueira", c) })), c4(["Natural", "#ffffff"], ["Tabaco", "#c79a76"])),
  ripada: D("Ripada de nogueira", "Ripas verticais nos dois lados e puxador reto de 44 cm.", nova("ripada", (c) => ({ f: mad2("nogueira", c) })), c4(["Nogueira", "#ffffff"], ["Clara", "#ffe0b8"], ["Escura", "#8c7566"])),
  canelado: D("Vidro canelado", "Passa claridade de um cômodo para o outro sem mostrar quem está dentro.", nova("canelado", (c) => ({ perfil: { cor: c || "#18191a", rug: 0.46, det: "plastico", detE: 0.012, f0: 0.05 } })), PRE),
  grade: D("Industrial de vidro", "Perfil preto fino com vidro claro em quadros. Deixa o ambiente integrado.", nova("grade", (c) => ({ perfil: { cor: c || "#18191a", rug: 0.46, det: "plastico", detE: 0.012, f0: 0.05 }, vid: { cor: "#e9f2f0", rug: 0.03, vidro: 1, op: 0.07, dupla: 1 } })), PRE)
};
var alu = (c) => c ? { alum_nat: { cor: c, rug: 0.5, det: "plastico", detE: 0.012, f0: 0.05 } } : {};
var ALUMINIOS = { atual: { nome: "Alumínio natural de hoje", txt: "O acabamento que está aí.", c: null }, preto: { nome: "Preto fosco", txt: "Some à noite e recorta a paisagem de dia.", c: "#1b1c1e" }, branco: { nome: "Branco", txt: "Clareia a parede da janela.", c: "#ebeae6" }, bronze: { nome: "Bronze", txt: "Quente, conversa com madeira.", c: "#4a3a2c" }, grafite: { nome: "Grafite", txt: "Neutro e atual.", c: "#4b4e52" } };
var wP = (k) => S[k].b - S[k].a;
var pecaPorta = {
  fp1: (M2) => (PORTAS[M2.o] || PORTAS.atual).faz({ w: wP("P1"), h: S.P1.h - 0.03, c: M2.c }),
  fp2: (M2) => (PORTAS[M2.o] || PORTAS.atual).faz({ w: wP("P2"), h: S.P2.h - 0.03, c: M2.c, ban: 1 }),
  p3q: (M2) => p3Quadro("alum_nat", alu(M2.c || ALUMINIOS[M2.o]?.c)),
  p3f: (M2) => p3Folha("alum_nat", alu(M2.c || ALUMINIOS[M2.o]?.c)),
  p3v: (M2) => p3Postigo("alum_nat", alu(M2.c || ALUMINIOS[M2.o]?.c)),
  janq: (M2) => janelaQuadro("alum_nat", alu(M2.c || ALUMINIOS[M2.o]?.c)),
  jan1: (M2) => janelaFolha("alum_nat", alu(M2.c || ALUMINIOS[M2.o]?.c)),
  jan2: (M2) => janelaFolha("alum_nat", alu(M2.c || ALUMINIOS[M2.o]?.c), true)
};
var DONO = { fp1: "P1", fp2: "P2", p3q: "P3", p3f: "P3", p3v: "P3", janq: "jan", jan1: "jan", jan2: "jan" };

// v2/js/sala/teto.js
function criaTeto(S6) {
  const { W: W9, D: D10, H: H6, HL, corte } = S6;
  const radPainel2 = (lm, area) => lm / (Math.PI * area) / 100;
  function luzQuadrada2(m, x, z, l, lm, { y = H6, g = 0, moldura = "branco_fosco", emb = true, giro = 0 } = {}) {
    const L3 = radPainel2(lm, l * l);
    m.em(x, y, z, () => {
      const f = retangulo(l + 0.03, l + 0.03, 4e-3);
      furo(f, 0, 0, l - 0.016, l - 0.016, 3e-3);
      m.em(0, -6e-3, 0, () => m.extrude(moldura, f, 0.012, { b: 15e-4, gi: false }), [Math.PI / 2, 0, 0]);
      m.face("led" + (g === 1 ? "_spot" : ""), [-l / 2, -35e-4, -l / 2], [l, 0, 0], [0, 0, l], { gi: false, nu: 1, nv: 1 });
      m.luz({ tipo: 0, g, p: [0, -0.012, 0], u: [l / 2, 0, 0], v: [0, 0, l / 2], n: [0, -1, 0], c: [L3, L3, L3], area: l * l, r: 3e-3 });
    }, [0, giro, 0]);
  }
  function spot2(m, x, z, { y = H6, lm = 550, ang = 38, g = 1, r = 0.034, aro = "branco_fosco", n = [0, -1, 0] } = {}) {
    const c0 = Math.cos((ang / 2 + 9) * Math.PI / 180), c1 = Math.cos((ang / 2 - 5) * Math.PI / 180);
    const sr = 2 * Math.PI * (1 - Math.cos(ang / 2 * Math.PI / 180));
    const cd = lm / sr / 100 * 0.85;
    m.em(x, y, z, () => {
      m.revolve(aro, [[r, 0.02], [r, 0], [r + 1e-3, -2e-3], [r + 0.012, -3e-3], [r + 0.016, -15e-4], [r + 0.017, 0]].reverse(), { seg: 40, gi: false });
      m.revolve("fundo_preto", [[r - 0.012, 0.03], [r, 1e-3]].reverse(), { seg: 32, gi: false });
      m.em(0, 0.018, 0, () => m.revolve("led_spot", [[0, 0], [r - 0.01, 0]].reverse(), { seg: 28, gi: false }));
      m.luz({ tipo: 1, g, p: [0, -0.01, 0], n, a: c0, b: c1, c: [cd, cd, cd], r: 0.022 });
    });
  }
  function fita2(m, a, b, n, g, lmM = 600, { mat, visivel = true, larg = 8e-3, lobo = 1 } = {}) {
    const u = b.map((x, i) => x - a[i]), l = Math.hypot(...u);
    const I = lmM / Math.PI / 100;
    m.luz({ tipo: 3, g, p: a, u, n, a: lobo, c: [I, I, I], area: l, r: 4e-3, b: 0.014 });
    if (visivel) {
      const t = u.map((x) => x / l);
      const w = [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]].map((x) => x * larg);
      m.face(mat || ["led", "led_spot", "led_sanca", "led_cort", "led_painel", "led_dec"][g], a.map((x, i) => x - w[i] / 2), u, w, { gi: false, nu: 1, nv: 1 });
    }
  }
  function cortineiro2(m, { mat = "gesso", lm = 420 } = {}) {
    if (corte >= D10 - 0.01) return;
    m.plano(mat, [0, HL, corte - 0.02], [W9, 0, 0], [0, 0, D10 - corte + 0.02], { res: 0.05 });
    m.face(mat, [0, H6, corte], [W9, 0, 0], [0, HL - H6, 0], { L: 0.16 });
    fita2(m, [0.05, H6 + 0.075, corte + 0.028], [W9 - 0.05, H6 + 0.075, corte + 0.028], [0, -0.42, 0.907], 3, lm, {});
    m.caixa("branco_fosco", [W9 - 0.08, 6e-3, 0.022], [W9 / 2, H6 + 0.066, corte + 0.016], { r: 1e-3, gi: false });
  }
  const plano2 = (m, mat, x0, z0, x1, z1, y, o = {}) => m.plano(mat, [x0, y, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], { res: 0.05, ...o });
  const TETOS6 = {
    atual: { nome: "Como está hoje", txt: "Gesso liso a 2,44 m, moldura em degraus e um painel de LED pequeno, de uns 12 W.", f() {
      const m = new Molde("teto");
      plano2(m, "gesso", 0, 0, W9, corte, H6);
      cortineiro2(m);
      luzQuadrada2(m, S6.luz.x, S6.luz.z, S6.luz.l, 1e3, { moldura: "branco_fosco", giro: -S6.luz.giro });
      if (S6.sancaAm) fita2(m, [0.3, H6 - S6.mold[0] - 4e-3, S6.mold[1] + 4e-3], [W9 - 0.3, H6 - S6.mold[0] - 4e-3, S6.mold[1] + 4e-3], [0, -0.94, 0.34], 2, 300, { larg: 6e-3 });
      m.perfil("gesso", MOLD, [[0, corte], [0, 0], [W9, 0], [W9, corte]], H6, { fechado: true, pg: [[0, -S6.mold[0]], [S6.mold[1], 0]], L: 0.16, suave: 20 });
      return fechaCom2(m, {});
    } }
  };
  return { radPainel: radPainel2, luzQuadrada: luzQuadrada2, spot: spot2, fita: fita2, TETOS: TETOS6, MOLD, cortineiro: cortineiro2, plano: plano2 };
}
var { radPainel, luzQuadrada, spot, fita, TETOS, cortineiro, plano } = criaTeto(S);

// v2/js/sala/tetos.js
function criaTetos(S6) {
  const T5 = criaTeto(S6), { W: W9, H: H6, HL } = S6, C = S6.corte, A4 = HL - 0.025;
  const pl = T5.plano, PI10 = Math.PI;
  const cinta = (m, mat, x0, z0, x1, z1, y0, y1, dentro = true, lados = "xXzZ") => {
    const h = [0, y1 - y0, 0], o = { L: 0.16 };
    if (lados.includes("z")) dentro ? m.face(mat, [x0, y0, z0], [x1 - x0, 0, 0], h, o) : m.face(mat, [x1, y0, z0], [x0 - x1, 0, 0], h, o);
    if (lados.includes("Z")) dentro ? m.face(mat, [x1, y0, z1], [x0 - x1, 0, 0], h, o) : m.face(mat, [x0, y0, z1], [x1 - x0, 0, 0], h, o);
    if (lados.includes("x")) dentro ? m.face(mat, [x0, y0, z1], [0, 0, z0 - z1], h, o) : m.face(mat, [x0, y0, z0], [0, 0, z1 - z0], h, o);
    if (lados.includes("X")) dentro ? m.face(mat, [x1, y0, z0], [0, 0, z1 - z0], h, o) : m.face(mat, [x1, y0, z1], [0, 0, z0 - z1], h, o);
  };
  const anel = (m, mat, y, x0, z0, x1, z1) => {
    pl(m, mat, 0, 0, W9, z0, y);
    pl(m, mat, 0, z1, W9, C, y);
    pl(m, mat, 0, z0, x0, z1, y);
    pl(m, mat, x1, z0, W9, z1, y);
  };
  const cort = (m, mat = "gesso") => T5.cortineiro(m, { mat });
  const spots = (m, L3, o = {}) => {
    for (const [x, z] of L3) T5.spot(m, x, z, { y: H6, lm: 520, ang: 40, ...o });
  };
  const mt2 = (c, cl = null) => ({ gesso: { ...MAT.gesso, ...c ? { cor: c } : {} }, ...cl ? { claro: { ...MAT.gesso, cor: cl } } : {} });
  const fim = (m, mats, luzes) => {
    const p7 = fechaCom2(m, mats || {});
    p7.lamps = luzes;
    return p7;
  };
  const grade = (p7 = 1.7) => {
    const nx = Math.max(2, Math.round((W9 - 0.4) / p7)), nz = Math.max(2, Math.round((C - 0.4) / p7)), q = [];
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) q.push([0.55 + (W9 - 1.1) * i / (nx - 1), 0.55 + (C - 1.1) * j / (nz - 1)]);
    return q;
  }, grande = W9 > 3.9 || C > 4.3;
  const G4 = () => grande ? grade(2.3) : [[0.55, 0.55], [W9 - 0.55, 0.55], [0.55, C - 0.55], [W9 - 0.55, C - 0.55]];
  const G6 = () => grande ? grade() : [[0.55, 0.5], [W9 - 0.55, 0.5], [0.55, C / 2], [W9 - 0.55, C / 2], [0.55, C - 0.45], [W9 - 0.55, C - 0.45]];
  const LZ = (L3, lm, K, g) => L3.map(([x, z]) => ({ x, z, lm, K, g }));
  const rasgo = (m, a, b, { lm = 900, g = 0, larg = 0.03, y = H6 } = {}) => {
    const u = [b[0] - a[0], 0, b[1] - a[1]], L3 = Math.hypot(u[0], u[2]);
    const t = [u[0] / L3, 0, u[2] / L3], n = [t[2], 0, -t[0]];
    const p7 = [a[0], y - 6e-4, a[1]];
    const w = n.map((q) => q * larg);
    const v = u[2] * w[0] - u[0] * w[2] < 0 ? w : w.map((q) => -q);
    const o = p7.map((q, i) => q - v[i] / 2);
    m.face(g === 2 ? "led_sanca" : "led_risco", o, u, v, { gi: false, nu: 1, nv: 1 });
    const I = lm / PI10 / 100;
    m.luz({ tipo: 3, g, p: [a[0], y - 6e-3, a[1]], u, n: [0, -1, 0], a: 1, c: [I, I, I], area: L3, r: 8e-3, b: 0.022 });
    for (const s of [-1, 1]) m.caixa("branco_fosco", [Math.abs(u[0]) + Math.abs(t[2]) * 3e-3 + 1e-3, 3e-3, Math.abs(u[2]) + Math.abs(t[0]) * 3e-3 + 1e-3], [p7[0] + u[0] / 2 + n[0] * s * (larg / 2 + 15e-4), y - 8e-4, p7[2] + u[2] / 2 + n[2] * s * (larg / 2 + 15e-4)], { r: 5e-4, gi: false });
  };
  const RISCO = { led_risco: { cor: "#fff", rug: 0.6, emi: "#ffffff", emiI: 9, grupo: 0 } };
  const centro = (m, l = 0.3, lm = 2e3, o = {}) => T5.luzQuadrada(m, S6.luz.x, S6.luz.z, l, lm, o);
  const som = (m, x, z, r = 0.105) => m.em(x, H6 - 1e-3, z, () => {
    m.revolve("branco_fosco", [[r - 4e-3, -3e-3], [r - 1e-3, -6e-3], [r + 5e-3, -4e-3], [r + 6e-3, 0]], { seg: 56, gi: false });
    m.revolve("grade_som", [[0, -35e-4], [r - 4e-3, -35e-4]], { seg: 56, gi: false });
  });
  const SOM = { grade_som: { cor: "#dedcd8", rug: 0.85, det: "tela" } };
  const MAD2 = { nogueira: () => F.nogueira(), carvalho: () => F.carvalho(), preto: () => ({ cor: "#161617", rug: 0.6, det: "madeira", detA: 0.5 }) };
  const TETOS6 = {
    atual: { ...T5.TETOS.atual, rebaixo: 0, luzes: [{ x: S6.luz.x, z: S6.luz.z, lm: 1e3, K: 6e3, g: 0 }] },
    liso: { nome: "Liso com luz central maior", txt: "Tira a moldura em degraus e troca a lampadinha por um painel de 30 cm: mais luz e visual limpo.", rebaixo: 0, luzes: [{ x: S6.luz.x, z: S6.luz.z, lm: 2200, K: 4e3, g: 0 }], f({ c } = {}) {
      const m = new Molde("teto");
      pl(m, "gesso", 0, 0, W9, C, H6);
      cort(m);
      centro(m, 0.3, 2200);
      return fim(m, mt2(c));
    } },
    sanca_aberta: { nome: "Sanca aberta com LED", txt: "A borda desce e esconde a fita: a luz lava o teto e a sala parece mais alta.", rebaixo: HL - H6, luzes: [{ x: W9 / 2, z: C / 2, lm: 3400, K: 3e3, g: 2 }], f({ c } = {}) {
      const m = new Molde("teto"), b = 0.42, x0 = b, x1 = W9 - b, z0 = b, z1 = C - 0.36;
      anel(m, "gesso", H6, x0, z0, x1, z1);
      const l = 0.05;
      cinta(m, "gesso", x0, z0, x1, z1, H6, H6 + l);
      pl(m, "gesso", x0 - 0.13, z0 - 0.13, x1 + 0.13, z1 + 0.13, A4);
      for (const [a, b2, n] of [[[x0, H6 + l + 0.012, z0 - 0.035], [x1, H6 + l + 0.012, z0 - 0.035], [0, 0.8, 0.6]], [[x0, H6 + l + 0.012, z1 + 0.035], [x1, H6 + l + 0.012, z1 + 0.035], [0, 0.8, -0.6]], [[x0 - 0.035, H6 + l + 0.012, z0], [x0 - 0.035, H6 + l + 0.012, z1], [0.6, 0.8, 0]], [[x1 + 0.035, H6 + l + 0.012, z0], [x1 + 0.035, H6 + l + 0.012, z1], [-0.6, 0.8, 0]]]) T5.fita(m, a, b2, n, 2, 520, { visivel: false });
      cinta(m, "gesso", x0 - 0.13, z0 - 0.13, x1 + 0.13, z1 + 0.13, H6 + 0.03, A4);
      spots(m, [[0.21, 0.21], [W9 - 0.21, 0.21], [0.21, C - 0.18], [W9 - 0.21, C - 0.18]], { lm: 380, ang: 36 });
      cort(m);
      return fim(m, mt2(c));
    } },
    ilha: { nome: "Ilha flutuante", txt: "O centro desce e solta uma linha de luz em volta; as paredes ganham brilho suave.", rebaixo: HL - H6, luzes: [{ x: W9 / 2, z: C / 2, lm: 3600, K: 3e3, g: 2 }, ...LZ([[W9 * 0.3, C * 0.3], [W9 * 0.7, C * 0.3], [W9 * 0.3, C * 0.7], [W9 * 0.7, C * 0.7]], 480, 3e3, 1)], f({ c } = {}) {
      const m = new Molde("teto"), b = 0.24, x0 = b, x1 = W9 - b, z0 = b, z1 = C - 0.2;
      pl(m, "gesso", 0, 0, W9, C, A4);
      m.face("gesso", [W9, H6, C], [-W9, 0, 0], [0, A4 - H6, 0], { L: 0.16 });
      pl(m, "gesso", x0, z0, x1, z1, H6);
      cinta(m, "gesso", x0, z0, x1, z1, H6, H6 + 0.05, false);
      const y = H6 + 0.062;
      for (const [a, b2, n] of [[[x0, y, z0 + 0.03], [x1, y, z0 + 0.03], [0, 0.55, -0.84]], [[x0, y, z1 - 0.03], [x1, y, z1 - 0.03], [0, 0.55, 0.84]], [[x0 + 0.03, y, z0], [x0 + 0.03, y, z1], [-0.84, 0.55, 0]], [[x1 - 0.03, y, z0], [x1 - 0.03, y, z1], [0.84, 0.55, 0]]]) T5.fita(m, a, b2, n, 2, 560, { visivel: false });
      spots(m, [[W9 * 0.3, C * 0.3], [W9 * 0.7, C * 0.3], [W9 * 0.3, C * 0.7], [W9 * 0.7, C * 0.7]]);
      cort(m);
      return fim(m, mt2(c));
    } },
    tabica: { nome: "Tabica com spots", txt: "Vão escuro de 2 cm em volta do teto e seis pontos de luz: moderno, discreto e barato.", rebaixo: 0, luzes: LZ(G6(), 520, 3e3, 1), f({ c } = {}) {
      const m = new Molde("teto"), t = 0.022;
      pl(m, "gesso", t, t, W9 - t, C, H6);
      cinta(m, "gesso", t, t, W9 - t, C, H6, H6 + 0.03, false, "xXz");
      pl(m, "fundo_preto", 0, 0, W9, t, H6 + 0.028);
      pl(m, "fundo_preto", 0, t, t, C, H6 + 0.028);
      pl(m, "fundo_preto", W9 - t, t, W9, C, H6 + 0.028);
      spots(m, G6());
      cort(m);
      return fim(m, mt2(c));
    } },
    madeira_ilha: { nome: "Ilha de madeira ripada", txt: "Um tapete de ripas no teto, com luz em volta, marca o lugar de estar e absorve o eco.", rebaixo: HL - H6 + 0.02, luzes: [{ x: W9 / 2, z: C / 2, lm: 2600, K: 2900, g: 2 }, ...LZ([[W9 / 2 - 0.55, 0.42], [W9 / 2 + 0.55, 0.42]], 480, 3e3, 1)], f({ c, mad: mad3 = "nogueira" } = {}) {
      const m = new Molde("teto"), x0 = 0.55, x1 = W9 - 0.4, z0 = 0.72, z1 = C - 0.42;
      pl(m, "gesso", 0, 0, W9, C, H6);
      const y = H6 - 0.012, p7 = 0.075;
      m.caixa("fundo_r", [x1 - x0, 0.012, z1 - z0], [(x0 + x1) / 2, H6 - 0.034, (z0 + z1) / 2], { r: 5e-4, L: 0.16 });
      const n = Math.floor((x1 - x0) / p7);
      for (let i = 0; i < n; i++) m.caixa("mad", [p7 * 0.62, 0.034, z1 - z0], [x0 + p7 * (i + 0.5), H6 - 0.055, (z0 + z1) / 2], { r: 2e-3, s: 1, veio: "z", L: 0.3 });
      const q = H6 - 0.02;
      for (const [a, b, k] of [[[x0, q, z0 + 0.02], [x1, q, z0 + 0.02], [0, 0.35, -0.93]], [[x0, q, z1 - 0.02], [x1, q, z1 - 0.02], [0, 0.35, 0.93]], [[x0 + 0.02, q, z0], [x0 + 0.02, q, z1], [-0.93, 0.35, 0]], [[x1 - 0.02, q, z0], [x1 - 0.02, q, z1], [0.93, 0.35, 0]]]) T5.fita(m, a, b, k, 2, 430, { visivel: false });
      spots(m, [[W9 / 2 - 0.55, 0.36], [W9 / 2 + 0.55, 0.36]]);
      cort(m);
      return fim(m, { ...mt2(c), mad: MAD2[mad3](), fundo_r: { cor: "#111112", rug: 0.95, det: "linho" } });
    } },
    ripado: { nome: "Ripado de ponta a ponta", txt: "Ripas correndo até a janela alongam a sala; o teto vira a peça principal.", rebaixo: 0.05, luzes: LZ(G6(), 480, 3e3, 1), f({ c, mad: mad3 = "carvalho" } = {}) {
      const m = new Molde("teto"), y = H6 - 0.012, p7 = 0.1;
      pl(m, "fundo_r", 0, 0, W9, C, H6);
      const n = Math.round(W9 / p7), q = W9 / n;
      const J = [W9 * 0.25, W9 * 0.75];
      for (let i = 0; i < n; i++) m.caixa("mad", [q * 0.6, 0.034, C], [q * (i + 0.5), H6 - 0.017, C / 2], { r: 2e-3, s: 1, veio: "z", L: 0.3 });
      for (const x of J) {
        const k = q * Math.round(x / q);
        for (const z of [0.55, C / 2, C - 0.5]) m.em(k, H6 - 0.036, z, () => {
          m.cilindro("preto_fosco", 0.044, 0.034, { y: 0, seg: 40, gi: false });
          T5.spot(m, 0, 0, { y: -1e-3, lm: 520, ang: 42, aro: "preto_fosco" });
        });
      }
      m.face("mad", [0, H6 - 0.034, C], [W9, 0, 0], [0, 0.034, 0], { L: 0.2 });
      cort(m);
      return fim(m, { ...mt2(c), mad: MAD2[mad3](), fundo_r: { cor: "#141415", rug: 0.95, det: "linho" } });
    } },
    linhas: { nome: "Rasgos de luz", txt: "Três riscos de luz contínua cortam o gesso liso: claro, uniforme e com cara de projeto novo.", rebaixo: 0, luzes: [{ x: W9 * 0.25, z: C / 2, lm: 1500, K: 4e3, g: 0 }, { x: W9 * 0.75, z: C / 2, lm: 1500, K: 4e3, g: 0 }, { x: W9 / 2, z: 0.5, lm: 900, K: 4e3, g: 0 }], f({ c } = {}) {
      const m = new Molde("teto");
      pl(m, "gesso", 0, 0, W9, C, H6);
      rasgo(m, [W9 * 0.22, 0.34], [W9 * 0.22, C - 0.3]);
      rasgo(m, [W9 * 0.78, 0.34], [W9 * 0.78, C - 0.3]);
      rasgo(m, [W9 * 0.22, 0.34], [W9 * 0.78, 0.34], { lm: 620 });
      cort(m);
      return fim(m, { ...mt2(c), ...RISCO });
    } },
    quadro_luz: { nome: "Moldura de luz", txt: "Um retângulo de luz fina desenhado no teto, com spots por dentro para as cenas.", rebaixo: 0, luzes: [{ x: W9 / 2, z: C / 2, lm: 3300, K: 3500, g: 0 }, ...LZ([[W9 / 2 - 0.45, C / 2], [W9 / 2 + 0.45, C / 2]], 480, 3e3, 1)], f({ c } = {}) {
      const m = new Molde("teto"), a = 0.48, b = C - 0.42;
      pl(m, "gesso", 0, 0, W9, C, H6);
      rasgo(m, [a, a], [W9 - a, a], { lm: 460 });
      rasgo(m, [a, b], [W9 - a, b], { lm: 460 });
      rasgo(m, [a, a], [a, b], { lm: 460 });
      rasgo(m, [W9 - a, a], [W9 - a, b], { lm: 460 });
      spots(m, [[W9 / 2 - 0.45, C / 2 - 0.5], [W9 / 2 + 0.45, C / 2 - 0.5], [W9 / 2 - 0.45, C / 2 + 0.5], [W9 / 2 + 0.45, C / 2 + 0.5]], { lm: 420 });
      cort(m);
      return fim(m, { ...mt2(c), ...RISCO });
    } },
    moldura_spots: { nome: "Moldura de hoje + spots", txt: "Mantém a moldura que já está pronta e ganha quatro spots dirigidos: a reforma mais simples.", rebaixo: 0, luzes: [{ x: S6.luz.x, z: S6.luz.z, lm: 1e3, K: 4e3, g: 0 }, ...LZ(G4(), 520, 3e3, 1)], f({ c } = {}) {
      const m = new Molde("teto");
      pl(m, "gesso", 0, 0, W9, C, H6);
      cort(m);
      m.perfil("gesso", T5.MOLD, [[0, C], [0, 0], [W9, 0], [W9, C]], H6, { pg: [[0, -0.072], [0.066, 0]], L: 0.16, suave: 20 });
      centro(m, 0.18, 1e3);
      spots(m, G4());
      return fim(m, mt2(c));
    } },
    cinema: { nome: "Teto preto de cinema", txt: "Preto fosco não devolve a luz da TV: o contraste sobe e o teto some no escuro.", rebaixo: 0, luzes: [{ x: W9 * 0.18, z: C / 2, lm: 900, K: 3e3, g: 2 }, { x: W9 * 0.82, z: C / 2, lm: 900, K: 3e3, g: 2 }, ...LZ(G4(), 420, 2700, 1)], f({ c } = {}) {
      const m = new Molde("teto");
      pl(m, "gesso", 0, 0, W9, C, H6);
      rasgo(m, [0.2, 0.2], [0.2, C - 0.16], { lm: 300, g: 2, larg: 0.012 });
      rasgo(m, [W9 - 0.2, 0.2], [W9 - 0.2, C - 0.16], { lm: 300, g: 2, larg: 0.012 });
      rasgo(m, [0.2, 0.2], [W9 - 0.2, 0.2], { lm: 300, g: 2, larg: 0.012 });
      spots(m, G4(), { lm: 420, ang: 32, aro: "preto_fosco" });
      cort(m);
      return fim(m, { gesso: { cor: c || "#191a1c", rug: 0.95, det: "pintura" }, branco_fosco: MAT.preto_fosco });
    } },
    som_projetor: { nome: "Cinema em casa: som e projetor", txt: "Quatro caixas de som embutidas e um nicho para o projetor no alinhamento da TV.", rebaixo: HL - H6, luzes: LZ(G6(), 480, 3e3, 1), f({ c } = {}) {
      const m = new Molde("teto"), px = S6.painel.x, a = [px - 0.24, C - 0.62, px + 0.24, C - 0.22];
      pl(m, "gesso", 0, 0, W9, a[1], H6);
      pl(m, "gesso", 0, a[1], a[0], a[3], H6);
      pl(m, "gesso", a[2], a[1], W9, a[3], H6);
      pl(m, "gesso", 0, a[3], W9, C, H6);
      cinta(m, "preto_fosco", ...a, H6, A4);
      pl(m, "preto_fosco", ...a, A4);
      for (const [x, z] of [[0.75, 0.42], [W9 - 0.35, 0.42], [0.55, C - 0.62], [W9 - 0.28, C - 1]]) som(m, x, z);
      spots(m, [[0.55, 0.95], [W9 - 0.55, 0.95], [0.55, 1.7], [W9 - 0.55, 1.7]], { lm: 480 });
      rasgo(m, [0.18, 0.18], [W9 - 0.18, 0.18], { lm: 420, g: 2, larg: 0.016 });
      cort(m);
      return fim(m, { ...mt2(c), ...SOM });
    } },
    trilho: { nome: "Trilho preto com spots", txt: "Um trilho de sobrepor alimentado pelo ponto que já existe; cada foco gira para onde você quiser.", rebaixo: 0, luzes: LZ([[S6.luz.x - 0.6, S6.luz.z], [S6.luz.x + 0.6, S6.luz.z]], 1e3, 3e3, 1), f({ c } = {}) {
      const m = new Molde("teto");
      pl(m, "gesso", 0, 0, W9, C, H6);
      cort(m);
      const z = S6.luz.z, x = W9 / 2;
      m.caixa("trilho", [2.2, 0.02, 0.036], [x, H6 - 0.01, z], { r: 15e-4, L: 0.3 });
      for (let i = 0; i < 6; i++) {
        const q = x - 1 + i * 0.4, ti = (i % 2 ? 1 : -1) * 0.42;
        m.em(q, H6 - 0.02, z, () => {
          m.cilindro("trilho", 6e-3, 0.03, { y: -0.03, gi: false, seg: 16 });
          m.em(0, -0.034, 0, () => {
            m.revolve("trilho", [[0.024, -0.1], [0.028, -0.1], [0.028, -2e-3], [0, 0]], { seg: 40, gs: 8 });
            m.revolve("fundo_preto", [[0.018, -0.075], [0.024, -0.1]], { seg: 36, gi: false });
            m.revolve("led_spot", [[0, -0.076], [0.019, -0.076]], { seg: 28, gi: false });
            const cd = 460 / 0.38 / 100 * 0.8;
            m.luz({ tipo: 1, g: 1, p: [0, -0.106, 0], n: [0, -1, 0], a: 0.9, b: 0.982, c: [cd, cd, cd], r: 0.018 });
          }, [ti, 0, (i - 2.5) * 0.1]);
        });
      }
      return fim(m, { ...mt2(c), trilho: { cor: "#141415", rug: 0.5, det: "plastico" } });
    } }
  };
  return TETOS6;
}
var TETOS2 = criaTetos(S);

// v2/js/quarto/planta.js
var PI2 = Math.PI;
var E = PI2 / 2;
var S2 = {
  W: 2.96,
  D: 2.9,
  H: 2.55,
  HL: 2.55,
  e: 0.132,
  corte: 2.65,
  desl: [0.17, -3.032],
  semRodape: [],
  guarn: 0.05,
  mold: [0.055, 0.06],
  luz: { x: 1.48, z: 1.45, l: 0.3, giro: 0 },
  C: { a: 0.05, b: 0.791, h: 2.137 },
  A: { a: 0.14, b: 0.84, h: 2.1 },
  furos: [{ id: "C", parede: "tras", a: 0.05, b: 0.791, y0: 0, y1: 2.137 }, { id: "A", parede: "esq", a: 0.14, b: 0.84, y0: 0, y1: 2.1 }]
};
var TOMADAS = [
  { id: "cama", nome: "tomada ao lado da cama", parede: "fun", x: 2.71, y: 0.8, z: 0, bocas: 1, ok: true, circ: "7", disj: 20 },
  { id: "cabec", nome: "tomada da cabeceira", parede: "dir", x: S2.W, y: 0.8, z: 0.25, bocas: 1, ok: true, circ: "7", disj: 20 },
  { id: "alta", nome: "tomada alta", parede: "esq", x: 0, y: 1.8, z: 1.78, bocas: 1, ok: true, circ: "7", disj: 20 },
  { id: "nicho", nome: "tomada embaixo do nicho", parede: "dir", x: S2.W, y: 0.445, z: 2.53, bocas: 1, ok: true, circ: "7", disj: 20 }
];
var C0 = criaCasca(S2);
var { W, D: D2, H, e } = S2;
var az = (t, l) => ({ tex: t, esc: [l, 2.55], cor: "#d3d4d8", rug: 1, nor: 1, f0: 0.045, det: "pintura", detA: 0.35 });
var AZUL = { fun: az("azul_fun", 2.87), dir: az("azul_dir", D2) };
var BRANCA = { cor: "#dcdad5", rug: 0.88, det: "pintura", detA: 0.7, suj: 0.1 };
function vaos() {
  const m = new Molde("vaos");
  m.L = 0.15;
  C0.noVao(m, S2.furos[0], (w, h) => {
    const b = 0.03, p7 = e + 0.012;
    for (const s of [-1, 1]) {
      m.caixa("batente_in", [b, h - 2e-3, p7], [s * (w / 2 - b / 2 + 1e-3), h / 2, -p7 / 2 + 6e-3], { r: 3e-3, s: 3, L: 0.2 });
      m.caixa("batente", [0.05, h + 0.05, 0.014], [s * (w / 2 + 0.022), (h + 0.05) / 2, 7e-3], { r: 4e-3, s: 3, L: 0.2 });
    }
    m.caixa("batente_in", [w - 2 * b + 2e-3, b, p7], [0, h - b / 2, -p7 / 2 + 6e-3], { r: 3e-3, s: 3 });
    m.caixa("batente", [w - 4e-3, 0.05, 0.014], [0, h + 0.025, 7e-3], { r: 4e-3, s: 3 });
    for (const s of [-1, 1]) m.caixa("batente", [0.012, h - 0.03, 0.02], [s * (w / 2 - b - 4e-3), (h - 0.03) / 2, -0.062], { r: 2e-3, gi: false });
    m.caixa("granito_s", [w, 0.014, e + 0.03], [0, 4e-3, -e / 2], { r: 2e-3 });
  });
  C0.noVao(m, S2.furos[1], (w, h) => {
    C0.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w, 0.014, e + 0.01], [0, 4e-3, -e / 2], { r: 2e-3 });
    for (const s of [-1, 1]) m.caixa("alu", [0.024, h - 0.012, 0.052], [s * (w / 2 - 0.013), h / 2 + 4e-3, -0.034], { r: 2e-3, s: 3, L: 0.2 });
    m.caixa("alu", [w - 0.05, 0.024, 0.052], [0, h - 0.014, -0.034], { r: 2e-3, s: 3 });
  });
  return fechaCom(m, { cal: { ...BRANCA }, alu: { cor: "#b6b8b9", rug: 0.44, met: 1, det: "escovado", detA: 0.5 }, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 } });
}
var casca = { ...C0, vaos };
function veneziana({ w = 0.7, h = 2.07, c = null } = {}) {
  const m = new Molde("venez"), A4 = "alu", W0 = w - 0.052, t = 0.03, b = 0.062;
  m.L = 0.14;
  m.em(0, 0.012, t, () => {
    for (const x of [b / 2, W0 - b / 2]) m.caixa(A4, [b, h, t], [x, h / 2, -t / 2], { r: 3e-3, s: 3, L: 0.2 });
    for (const [y, q] of [[0.075, 0.15], [h - 0.04, 0.08], [h * 0.47, 0.09]]) m.caixa(A4, [W0 - 2 * b + 4e-3, q, t - 4e-3], [W0 / 2, y, -t / 2], { r: 2e-3, s: 3 });
    const pl = (y0, y1) => {
      const n = Math.round((y1 - y0) / 0.046), p7 = (y1 - y0) / n;
      for (let i = 0; i < n; i++) m.em(W0 / 2, y0 + p7 * (i + 0.5), -t / 2, () => {
        m.caixa(A4, [W0 - 2 * b + 2e-3, 0.052, 3e-3], [0, 0, 0], { r: 12e-4, s: 2, gi: i % 4 === 0 });
        for (const s of [-1, 1]) m.caixa(A4, [W0 - 2 * b + 2e-3, 45e-4, 5e-3], [0, s * 0.025, s * 14e-4], { r: 1e-3, s: 2, gi: false });
      }, [-0.52, 0, 0]);
    };
    pl(0.15, h * 0.47 - 0.045);
    pl(h * 0.47 + 0.045, h - 0.08);
    for (const [s, z] of [[1, 0], [-1, -t]]) {
      m.caixa(A4, [0.04, 0.19, 0.01], [W0 - 0.031, 1.03, z + s * 5e-3], { r: 3e-3, s: 3, gi: false });
      m.em(W0 - 0.031, 1.075, z + s * 0.012, () => m.caixa(A4, [0.018, 0.022, 0.03], [0, 0, s * 0.01], { r: 4e-3, s: 3, gi: false }));
      m.caixa(A4, [0.105, 0.016, 0.01], [W0 - 0.075, 1.075, z + s * 0.034], { r: 4e-3, s: 4, gi: false });
      m.em(W0 - 0.031, 0.985, z + s * 0.0102, () => m.revolve("fundo_preto", [[7e-3, 0], [0, 3e-4]], { seg: 20, gi: false }), [s * E, 0, 0]);
    }
    for (const y of [0.25, h / 2, h - 0.25]) m.em(-4e-3, y, -t, () => m.cilindro(A4, 7e-3, 0.075, { y: -0.037, seg: 20, gi: false }));
  });
  return feito(m, { alu: c ? { cor: c, rug: 0.5, det: "plastico", detE: 0.012, f0: 0.05 } : { cor: "#bcbebf", rug: 0.44, met: 1, det: "escovado", detA: 0.5 } });
}
var { atual: _a, ...NOVAS } = PORTAS;
var PORTASQ = { atual: { nome: "A sua, de alumínio", txt: "Veneziana de alumínio natural: ventila mesmo fechada, mas deixa passar luz e barulho da máquina.", cores: [{ n: "Preta", c: "#1b1c1e" }, { n: "Branca", c: "#ebeae6" }, { n: "Bronze", c: "#4a3a2e" }], faz: veneziana }, ...NOVAS, lisa: { ...NOVAS.lisa, txt: "Fecha a luz e o barulho da lavanderia. Pinte da cor da parede e ela some." } };
var wC = S2.C.b - S2.C.a;
var wA = S2.A.b - S2.A.a;
var aberturas = (cena) => new AberturasLivre(cena, [
  { k: "PQ", vento: 0.2, pecas: { pqf: { faz: (M2) => (PORTAS[M2.o] || PORTAS.atual).faz({ w: wC, h: S2.C.h - 0.03, c: M2.c }), pos: [S2.C.a + 0.026, 0, D2 + 4e-3], rot: 0 } }, itens: ["pqf"], move: (v, g) => {
    const b = g("pqf");
    if (b) b.g.rotation.y = v * 1.54;
  } },
  { k: "PL", vento: 0.3, pecas: { plf: { faz: (M2) => (PORTASQ[M2.o] || PORTASQ.atual).faz({ w: wA, h: S2.A.h - 0.034, c: M2.c }), pos: [-4e-3, 0, S2.A.a + 0.026], rot: -E } }, itens: ["plf"], move: (v, g) => {
    const b = g("plf");
    if (b) b.g.rotation.y = -E + v * 1.5;
  } }
]);
var caixaV = (m, [x0, y0, z0], [x1, y1, z1], M2) => {
  const L3 = { L: 0.35 };
  if (M2.piso) m.face(M2.piso, [x0, y0, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], L3);
  if (M2.teto) m.face(M2.teto, [x0, y1, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], L3);
  if (M2.za) m.face(M2.za, [x0, y0, z0], [x1 - x0, 0, 0], [0, y1 - y0, 0], L3);
  if (M2.zb) m.face(M2.zb, [x1, y0, z1], [x0 - x1, 0, 0], [0, y1 - y0, 0], L3);
  if (M2.xa) m.face(M2.xa, [x0, y0, z1], [0, 0, z0 - z1], [0, y1 - y0, 0], L3);
  if (M2.xb) m.face(M2.xb, [x1, y0, z0], [0, 0, z1 - z0], [0, y1 - y0, 0], L3);
};
function sala() {
  const m = new Molde("sala"), z0 = D2 + e, x0 = -0.17, x1 = x0 + 3.04, z1 = z0 + 3.3, h = 2.509;
  caixaV(m, [x0, 0, z0], [x1, h, z1], { piso: "piso", teto: "par", xa: "par", xb: "par", zb: "par" });
  const f = (a, b, y0, y1) => b - a > 0.01 && m.face("queim", [a, y0, z0], [b - a, 0, 0], [0, y1 - y0, 0], { L: 0.4 });
  f(x0, S2.C.a, 0, h);
  f(S2.C.b, x1, 0, h);
  f(S2.C.a, S2.C.b, S2.C.h, h);
  m.caixa("tap", [1.95, 0.03, 2.22], [x0 + 1.93, 0.016, z0 + 1.28], { r: 0.012, L: 0.3 });
  m.em(x0 + 1.39, 0, z0 + 2.07, () => {
    m.caixa("sofa", [1.16, 0.3, 1], [0, 0.21, 0], { r: 0.05, s: 4, L: 0.25 });
    m.caixa("sofa", [1.16, 0.46, 0.26], [0, 0.6, 0.37], { r: 0.08, s: 4, L: 0.25 });
    for (const s of [-1, 1]) m.caixa("sofa", [0.13, 0.4, 0.86], [s * 0.55, 0.36, 0], { r: 0.05, s: 4, L: 0.25 });
  }, [0, -0.1, 0]);
  m.face("esc2", [x0 + 2e-3, 0, z0 + 1.84], [0, 0, -0.81], [0, 2.05, 0], { L: 0.4 });
  m.caixa("gel", [0.06, 1.7, 0.6], [x0 + 0.03, 0.85, z0 + 1.45], { r: 0.01, L: 0.3 });
  m.luz({ tipo: 0, g: 7, p: [x0 + 1.32, h - 0.02, z0 + 1.55], u: [0.091, 0, 0], v: [0, 0, 0.091], n: [0, -1, 0], c: [62, 64, 66], area: 0.0331, r: 0.01 });
  return fechaCom(m, { piso: { ...MAT.piso, planar: 0 }, par: { ...BRANCA }, queim: { ...MAT.queimado }, tap: { cor: "#17181a", rug: 0.97, det: "veludo", pelo: 0.5 }, sofa: { cor: "#55575b", rug: 0.94, det: "linho", pelo: 0.3 }, esc2: { cor: "#8d8a85", rug: 0.9 }, gel: { cor: "#e2e2df", rug: 0.35, det: "plastico" } });
}
function lavanderia() {
  const m = new Molde("lav");
  m.L = 0.3;
  const x1 = -e, x0 = x1 - 1.6, z0 = 0.132, z1 = z0 + 1.55, h = 2.75;
  m.face("piso", [x0, 0, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], {});
  m.face("esc", [x0, h, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], {});
  const par = (o, u) => {
    m.face("esc", o, u, [0, h, 0], {});
  };
  par([x0, 0, z0], [x1 - x0, 0, 0]);
  par([x1, 0, z1], [x0 - x1, 0, 0]);
  par([x0, 0, z1], [0, 0, z0 - z1]);
  const f = (a, b, y0, y1) => b - a > 0.01 && m.face("esc", [x1, y0, a], [0, 0, b - a], [0, y1 - y0, 0], { L: 0.3 });
  f(z0, S2.A.a, 0, h);
  f(S2.A.b, z1, 0, h);
  f(S2.A.a, S2.A.b, S2.A.h, h);
  m.caixa("tan", [0.5, 0.3, 0.55], [x0 + 0.28, 0.72, 0.62], { r: 0.03, s: 4 });
  m.caixa("tan", [0.18, 0.58, 0.2], [x0 + 0.16, 0.29, 0.62], { r: 0.02, s: 3 });
  m.caixa("maq", [0.6, 0.95, 0.6], [x0 + 0.34, 0.475, 1.34], { r: 0.03, s: 4 });
  m.luz({ tipo: 0, g: 7, p: [x0 + 0.8, h - 0.03, z0 + 0.78], u: [0.45, 0, 0], v: [0, 0, 0.35], n: [0, -1, 0], c: [0.16, 0.18, 0.23], area: 0.63, r: 0.01 });
  return fechaCom(m, { piso: { ...MAT.piso, planar: 0 }, esc: { cor: "#42454b", rug: 0.9, det: "pintura" }, tan: { cor: "#e6e4de", rug: 0.25, det: "polido" }, maq: { cor: "#e4e4e2", rug: 0.35, det: "plastico" } });
}
var T3 = criaTeto(S2);
var A2 = criaTetos(S2);
var MD = [[0, 0], [S2.mold[1], 0], [S2.mold[1], -0.01], [S2.mold[1] - 0.012, -0.014], [S2.mold[1] - 0.016, -0.024], [0.026, -0.034], [0.02, -0.044], [0.01, -0.048], [0.01, -S2.mold[0]], [0, -S2.mold[0]]].reverse();
var hoje = () => {
  const m = new Molde("teto");
  T3.plano(m, "gesso", 0, 0, W, D2, H);
  T3.luzQuadrada(m, S2.luz.x, S2.luz.z, S2.luz.l, 2100, { emb: false });
  for (const [a, b, r, l] of [[W / 2, 0, 0, W], [W, D2 / 2, -E, D2], [W / 2, D2, PI2, W], [0, D2 / 2, E, D2]]) m.em(a, H, b, () => {
    const p7 = [[0, -S2.mold[0]], [0.01, -S2.mold[0]], [0.012, -0.044], [0.022, -0.04], [0.03, -0.026], [0.04, -0.018], [0.05, -0.014], [S2.mold[1], -8e-3], [S2.mold[1], 0]];
    let c = 0;
    for (let i = 0; i < p7.length - 1; i++) {
      const [z0, y0] = p7[i], [z1, y1] = p7[i + 1];
      m.face("gesso", [-l / 2, y0, z0], [l, 0, 0], [0, y1 - y0, z1 - z0], { L: 0.3, gi: i % 3 === 1, nu: 2, nv: 1 });
      c += 1;
    }
    void c;
  }, [0, r, 0]);
  return fechaCom(m, { gesso: { ...MAT.gesso, cor: "#dedcd7" } });
};
var TETOS3 = { atual: { nome: "Como está hoje", txt: "Teto liso com moldura branca e um painel de LED quadrado, luz fria.", rebaixo: 0, luzes: [{ x: S2.luz.x, z: S2.luz.z, lm: 2100, K: 6e3, g: 0 }], f: hoje } };
for (const k in A2) if (k !== "atual" && k !== "moldura_spots" && k !== "som_projetor") TETOS3[k] = A2[k];

// v2/js/quarto/novas.js
var M = () => import("./moveis.js");
var PI3 = Math.PI;
var E2 = PI3 / 2;
var W2 = S2.W;
var D3 = S2.D;
var CAT2 = {};
var CATS2 = [{ id: "cama", nome: "Camas" }, { id: "guarda", nome: "Guarda-roupas e armários" }, { id: "criado", nome: "Criados-mudos" }, { id: "painel", nome: "Cabeceira e painéis" }, { id: "mesa", nome: "Estudo e trabalho" }, { id: "luz", nome: "Luz" }, { id: "tapete", nome: "Tapetes" }, { id: "tv", nome: "TV e jogos" }, { id: "clima", nome: "Ar e ventilador" }, { id: "quadro", nome: "Espelhos e quadros" }, { id: "objeto", nome: "Plantas e objetos" }];
var p2 = (k, nome, cat, classe, dim, kg, apoio, txt, faz, o = {}) => {
  CAT2[k] = { nome, cat, classe, dim, kg, apoio, frente: 0, estilos: [], amb: ["quarto"], txt, faz, troca: cat, ...o };
};
var CF = [["Branco", "#eceae5"], ["Off-white", "#ddd6c8"], ["Greige", "#b9ae9f"], ["Verde sálvia", "#8b9883"], ["Verde floresta", "#35483d"], ["Azul-petróleo", "#2f4a57"], ["Grafite", "#46494d"], ["Preto", "#1c1d1f"], ["Terracota", "#a9694b"], ["Carvalho", "#c8a77c"], ["Nogueira", "#70503a"]].map(([n, c]) => ({ n, c }));
var TEC = [["Greige", "#b9ae9f"], ["Cinza", "#8d8c89"], ["Grafite", "#45484c"], ["Off-white", "#e2dccf"], ["Verde", "#6c7a6a"], ["Azul-marinho", "#33445c"], ["Terracota", "#a4654a"], ["Caramelo", "#a97c50"]].map(([n, c]) => ({ n, c }));
var MAD = [{ n: "Carvalho", c: "#c8a77c" }, { n: "Nogueira", c: "#70503a" }, { n: "Preto", c: "#1c1d1f" }, { n: "Branco", c: "#eceae5" }];
var RN = { branco: "Branca com manta bege", areia: "Linho areia", verde: "Verde-sálvia", azul: "Azul-marinho", terracota: "Terracota", grafite: "Grafite" };
var SAI = ["cama", "guardado", "cesto", "cadeira", "lateral", "criado", "fio", "roupa"];
var cama = (k, nome, tipo, w, h, txt, o = {}, x = {}) => {
  const baixa = tipo === "baixa", lg = w + (baixa ? 0.242 : 0.156), l = baixa ? 2.13 : tipo === "palha" ? 2.005 : 2.05, dim = [lg, h, l], topo = (baixa ? 0.2 : tipo === "bau" ? 0.36 : 0.31) + 0.24 + 0.055;
  p2(k, nome, "cama", "cama", dim, 60 + w * 30, "chao", txt, async (q = {}) => (await M()).camaNova({ w, tipo, cor: q.c || null, roupa: q.pose || o.roupa || "branco" }), { poses: Object.fromEntries(Object.entries(RN).map(([a, n]) => [a, { dim, nome: n }])), pose0: o.roupa || "branco", toma: SAI, frente: 0.45, lados: 0.5, caixas: [{ c: [0, topo / 2, 0.03], d: [lg, topo, l - 0.06] }, { c: [0, h / 2, -l / 2 + 0.05], d: [w + 0.06, h, 0.1] }], tampos: [{ y: topo + 0.012, w: w - 0.3, d: 0.7, z: 0.25 }], lugares: [{ x: W2 - l / 2 - 4e-3, y: 0, z: lg / 2 + 4e-3, r: -E2 }, { x: W2 - l / 2 - 4e-3, y: 0, z: lg / 2 + 0.085, r: -E2 }, { x: W2 - l / 2 - 4e-3, y: 0, z: D3 - lg / 2 - 0.6, r: -E2 }], ...x });
};
var LL = { lm: 420, K: 2700, W: 6 };
cama("cam_estof", "Cama estofada em três placas", "estofada", 1.38, 1.08, "Cabeceira de linho em três placas grossas: dá para sentar e ler encostado.", { roupa: "branco" }, { cores: TEC });
cama("cam_canel", "Cama de veludo canelado", "canelada", 1.38, 1.22, "Gomos verticais altos em veludo. É a peça que decora o quarto sozinha.", { roupa: "areia" }, { cores: TEC });
cama("cam_ripa", "Cama com cabeceira ripada e LED", "ripada", 1.38, 1.122, "Ripas de madeira com uma linha de luz escondida em cima, boa para ler.", { roupa: "branco" }, { cores: MAD, ...LL });
cama("cam_bau", "Cama com dois gavetões", "bau", 1.38, 1.08, "Dois gavetões de 1 m do lado de quem levanta: some com roupa de cama, casaco e mochila.", { roupa: "grafite" }, { cores: TEC, abrivel: "gavetas", guarda: 1 });
cama("cam_led", "Cama flutuante com luz embaixo", "led", 1.38, 1.08, "O pé fica recuado e a luz corre por baixo: parece solta do chão e guia o caminho à noite.", { roupa: "grafite" }, { cores: CF, ...LL, lm: 760, W: 11 });
cama("cam_palha", "Cama de palhinha", "palha", 1.38, 1.08, "Moldura fina de madeira e palhinha de verdade, com furos que deixam a parede aparecer.", { roupa: "terracota" }, { cores: MAD });
cama("cam_baixa", "Cama baixa japonesa", "baixa", 1.28, 0.861, "Estrado largo a 14 cm do chão. O teto parece mais alto.", { roupa: "areia" }, { cores: MAD });
cama("cam_painel", "Cama de madeira lisa", "painel", 1.38, 1.1, "Três tábuas largas na cabeceira, sem nada sobrando.", { roupa: "verde" }, { cores: MAD });
cama("cam_solt", "Cama de solteiro flutuante", "led", 0.88, 1.08, "Com 1,03 m de largura, abre espaço para uma mesa de estudo de verdade.", { roupa: "azul" }, { cores: CF, ...LL, lm: 760, W: 11 });
cama("cam_soltbau", "Cama de solteiro com gavetões", "bau", 0.88, 1.08, "Guarda tanto quanto uma cômoda e libera a parede da mesa.", { roupa: "grafite" }, { cores: TEC, abrivel: "gavetas", guarda: 1 });
var SG = ["estante", "guardaroupa", "arara", "roupa", "bagunca", "cadeira", "lateral", "criado"];
var gr = (k, nome, l, portas, txt, o = {}, x = {}) => p2(k, nome, "guarda", "guardaroupa", [l, 2.3, 0.55], 70 + l * 38, "chao", txt, async (q = {}) => (await M()).guardaRoupa({ l, h: 2.3, portas, ...o, cor: q.c || o.cor || "#eceae5" }), { cores: CF, guarda: 1, toma: SG, frente: 0.45, abrivel: portas === "aberto" ? "gavetas" : "portas", lm: 520, K: 3e3, W: 9, lugares: [{ x: W2 - l / 2 - 4e-3, y: 0, z: D3 - 0.279, r: PI3 }], precisa: { fixacao: "antitombo" }, ...x });
gr("gr_liso", "Guarda-roupa de correr liso", 1.78, "correr", "Porta de correr não ocupa o corredor de 50 cm. LED por dentro em cada vão.");
gr("gr_espelho", "Guarda-roupa de espelho", 1.78, "espelho", "Dobra o quarto de tamanho e resolve o espelho de corpo inteiro sem gastar parede.");
gr("gr_vidro", "Guarda-roupa de vidro canelado", 1.78, "vidro", "Vidro fumê canelado com a luz de dentro acesa: as roupas viram sombra.", { cor: "#70503a" });
gr("gr_abrir", "Guarda-roupa de abrir", 1.78, "abrir", "Abre a metade de uma vez. Cada porta tem 44 cm e cabe no corredor.", {}, { dim: [1.78, 2.3, 0.567], lugares: [{ x: W2 - 0.894, y: 0, z: D3 - 0.288, r: PI3 }] });
gr("gr_closet", "Closet aberto com luz", 1.78, "aberto", "Tudo à vista e iluminado, como na sua arara, só que com gavetas. Pede organização.", { cor: "#c8a77c" });
gr("gr_teto", "Guarda-roupa de canto a canto", 2.04, "correr", "26 cm a mais de cabide. Fica na frente do interruptor: é preciso mudar ele de lugar.", { cor: "#ddd6c8" }, { tapaInterruptor: 1 });
gr("gr_mini", "Guarda-roupa estreito", 1.18, "correr", "Sobra parede ao lado para um espelho ou uma bancada.");
p2("ponte_c", "Armário por cima da cama", "guarda", "aereo", [1.53, 0.528, 0.36], 28, "parede", "Três portas que sobem e luz de leitura embaixo. Entra no lugar das prateleiras de alvenaria.", async (q = {}) => (await M()).ponte({ l: 1.53, cor: q.c || "#eceae5" }), { cores: CF, guarda: 1, abrivel: "portas", lm: 520, K: 3e3, W: 8, y0: 2, caixas: [{ c: [0, 0, 0.18], d: [1.53, 0.53, 0.36] }], toma: ["estante", "prateleira", "decor"], lugares: [{ x: W2, y: 2, z: 0.772, r: -E2, par: "dir" }], precisa: { fixacao: "bucha" } });
p2("nichos_p", "Duas prateleiras com luz", "guarda", "prateleira", [0.95, 0.583, 0.21], 9, "parede", "Livros, um vaso e uma planta, com LED embaixo de cada tábua.", async (q = {}) => (await M()).nichosParede({ cor: q.c || "#c8a77c" }), { cores: MAD, guarda: 1, lm: 300, K: 3e3, W: 4, y0: 1.6, tampos: [{ y: 0.013 + 0.17, x: 0.22, z: 0.1, w: 0.3, d: 0.16, livre: 0.3 }], toma: ["prateleira"], lugares: [{ x: W2, y: 1.62, z: 1.53, r: -E2, par: "dir" }, { x: 1.45, y: 1.62, z: 0, r: 0, par: "fun" }], precisa: { fixacao: "bucha" } });
var cr = (k, nome, tipo, dim, txt, o = {}) => p2(k, nome, "criado", "criado", dim, 9, "chao", txt, async (q = {}) => (await M()).criado({ tipo, cor: q.c || o.c0 || "#eceae5" }), { cores: CF, centro: [0, 0, dim[2] / 2], toma: ["criado", "lateral", "bagunca", "cadeira"], tampos: [{ y: dim[1] + 5e-4, w: dim[0] - 0.06, d: dim[2] - 0.08 }], lugares: [{ x: W2 - dim[2] / 2 - 4e-3, y: 0, z: 1.56 + dim[0] / 2, r: -E2 }, { x: W2 - dim[2] / 2 - 4e-3, y: 0, z: 1.08 + dim[0] / 2, r: -E2 }], ...o });
cr("cri_gav", "Criado de duas gavetas", "gavetas", [0.42, 0.46, 0.354], "Celular, carregador e livro fora do chão.", { abrivel: "gavetas", guarda: 1 });
cr("cri_nicho", "Criado aberto com luz", "nicho", [0.42, 0.5, 0.34], "Dois nichos com LED: serve de luz de cabeceira fraca.", { c0: "#c8a77c", lm: 150, K: 2700, W: 2 });
cr("cri_redondo", "Mesinha redonda", "redondo", [0.38, 0.5, 0.38], "Pé de coluna: ocupa menos e não tem quina.", { c0: "#1c1d1f" });
p2("cri_susp", "Criado suspenso", "criado", "criado", [0.42, 0.243, 0.354], 7, "parede", "Preso na parede: o chão fica livre e a vassoura passa por baixo.", async (q = {}) => (await M()).criado({ tipo: "suspenso", cor: q.c || "#eceae5" }), { cores: CF, abrivel: "gaveta", guarda: 1, lm: 160, K: 2700, W: 2, y0: 0.45, toma: ["criado", "lateral", "estante", "bagunca"], tampos: [{ y: 0.1205, z: 0.17, w: 0.36, d: 0.27 }], lugares: [{ x: W2, y: 0.47, z: 1.77, r: -E2, par: "dir" }, { x: W2, y: 0.47, z: 1.3, r: -E2, par: "dir" }], precisa: { fixacao: "bucha" } });
var pn = (k, nome, l, tipo, txt, c0, cores) => p2(k, nome, "painel", "painelcab", [l, 1.03, 0.075], 20, "parede", txt, async (q = {}) => (await M()).painelCab({ l, h: 1, tipo, cor: q.c || c0 }), { cores, lm: 1200, K: 2700, W: 16, y0: 1.745, caixas: [{ c: [0, 5e-3, 0.037], d: [l, 1.02, 0.075] }], toma: ["estante", "prateleira", "aereo", "arandela", "painelcab"], lugares: [{ x: W2, y: 1.745, z: l / 2 + 4e-3, r: -E2, par: "dir" }, { x: W2, y: 1.85, z: l / 2 + 4e-3, r: -E2, par: "dir" }], precisa: { fixacao: "bucha" } });
pn("pc_ripa", "Painel ripado com luz no topo", 2.03, "ripado", "Vai da parede do fundo até o guarda-roupa. A luz sai por cima e lava o teto.", "#c8a77c", MAD);
pn("pc_estof", "Painel estofado em placas", 2.03, "estofado", "Placas de linho de 40 cm: abafam o barulho da casa e aquecem a parede.", "#8d8c89", TEC);
pn("pc_ripa_c", "Painel ripado da largura da cama", 1.53, "ripado", "Marca a cama sem fechar a parede toda.", "#70503a", MAD);
var bn = (k, nome, esp2, txt) => p2(k, nome, "mesa", "mesa", [0.95, esp2 ? 1.522 : 0.75, 0.428], 18, "chao", txt, async (q = {}) => (await M()).bancada({ cor: q.c || "#c8a77c", espelho: esp2 }), { cores: MAD, abrivel: "gaveta", frente: 0.5, caixas: [{ c: [0, 0.7, 0], d: [0.95, 0.1, 0.428] }, { c: [-0.44, 0.35, 0], d: [0.04, 0.7, 0.4] }, { c: [0.44, 0.35, 0], d: [0.04, 0.7, 0.4] }, ...esp2 ? [{ c: [0, 1.22, -0.19], d: [0.6, 0.6, 0.03] }] : []], tampos: [{ y: 0.7505, w: 0.88, d: 0.36 }], toma: ["mesa", "criado", "lateral", "cadeira", "bagunca"], ...esp2 ? { lm: 700, K: 4e3, W: 9 } : {}, lugares: [{ x: W2 - 0.216, y: 0, z: 1.545, r: -E2 }, { x: 0.218, y: 0, z: 1.38, r: E2 }] });
bn("banc_est", "Bancada de estudo com gaveta", false, "95 cm de tampo com gaveta. Com cama de solteiro cabe cadeira de verdade na frente.");
bn("banc_esp", "Penteadeira com espelho de luz", true, "Espelho redondo de 60 cm com anel de luz branca neutra: não muda a cor da pele.");
p2("leao_par", "Seu leão na parede", "quadro", "quadro", [0.9, 0.6, 0.03], 2.4, "parede", "O seu quadro, pendurado do lado certo, com a frase na altura dos olhos.", async () => (await M()).leaoParede(), { y0: 1.55, toma: ["quadro"], lugares: [{ x: 1.72, y: 1.62, z: 0, r: 0, par: "fun" }, { x: 1.45, y: 1.55, z: 0, r: 0, par: "fun" }], precisa: { fixacao: "prego" } });
var DE = {
  luz: ["pend_globo", "pend_cilindro", "pend_cilindro3", "pend_anel", "pend_tecido", "pend_concreto", "trilho4", "spot_sobrepor", "plafon_redondo", "plafon_quadrado", "aran_disco", "aran_barra", "aran_globo", "aran_dupla", "aran_concreto", "abajur_cogumelo", "piso_globo", "piso_led", "fita_led", "barra_led"],
  tv: ["tv43", "tv50", "ps5", "controle", "soundbar95", "assistente", "relogio_digital", "monitor34", "teclado", "mouse", "mousepad", "suporte_fone", "luz_monitor", "pc_gamer"],
  clima: ["split_lg", "split", "vent_mondial", "vent_arno", "vent_madeira", "vent_preto", "vent_reto", "umidificador"],
  mesa: ["gamer_alta", "gamer_branca", "gamer_cinza", "esc_cinza", "banqueta", "puff_cubo", "puff_canelado"],
  tapete: ["tapete_liso", "tapete_borda", "tapete_losango", "tapete_arcos", "tapete_blocos", "tapete_onda", "tapete_degrade", "tapete_redondo", "tap_ondas"],
  quadro: ["time_vasco", "time_fla_escudo", "time_fla_crf", "time_flu_faixas", "time_flu_diagonal", "time_flu_arte", "time_bota_estrela", "time_bota_coracao", "esp_alto", "esp_corpo", "esp_organico", "esp_pilula", "esp_led", "relogio", "arte_arcos", "arte_linhas", "arte_formas", "arte_montes", "arte_tinta", "arte_grade", "arte_topo", "arte_sol", "arte_folha", "q_abs_preto", "q_agata", "q_floresta", "q_montanha", "q_monstera"],
  objeto: ["planta_espada", "planta_jiboia", "planta_mesa", "musgo", "vaso_branco", "vaso_par", "vaso_preto", "vaso_trio", "vaso_ceramica", "almo_linho", "almo_la", "almo_veludo", "almo_canelada", "almo_geo", "almo_marinho", "almo_mosaico", "almo_zig", "livros", "bandeja", "vela", "hexagonos"]
};
for (const cat in DE) for (const k of DE[cat]) {
  const c = CAT[k];
  if (!c) continue;
  const n = CAT2[k] = { ...c, cat, troca: c.classe === "cadeira" || /^gamer|^esc_/.test(k) ? "cadeira" : ["luz", "tapete", "quadro", "clima"].includes(cat) ? cat : c.troca }, [w, h] = c.dim;
  delete n.lugares;
  if (cat === "tapete") {
    n.lugares = [{ x: 1.8, y: 0, z: 1.33, r: 0 }];
    n.toma = ["tapete"];
  }
  if (cat === "quadro" && c.apoio === "parede") {
    n.lugares = /^esp_(alto|corpo)/.test(k) ? [{ x: 0, y: h / 2 + 0.15, z: 1.38, r: E2, par: "esq" }] : [1.72, 1.45].map((x) => ({ x, y: Math.min(1.62, 2.42 - h / 2), z: 0, r: 0, par: "fun" }));
    n.toma = ["quadro"];
  }
  if (/^tv\d+$/.test(k)) n.lugares = [{ x: 0, y: 1.34, z: 0.85 + w / 2 + 0.02, r: E2, par: "esq" }, { x: 0, y: 1.34, z: 1.42, r: E2, par: "esq" }];
  if (/^split/.test(k)) {
    n.lugares = [{ x: 0.72, y: 2.17, z: 0, r: 0, par: "fun" }, { x: 0.72, y: 2.12, z: 0, r: 0, par: "fun" }];
    n.toma = ["ar", "guardado"];
  }
  if (/^aran/.test(k)) n.lugares = [{ x: W2, y: 1.42, z: 1.66, r: -E2, par: "dir" }, { x: 2.45, y: 1.45, z: 0, r: 0, par: "fun" }];
  if (n.troca === "cadeira") {
    n.lugares = [{ x: 2.16, y: 0, z: 1.545, r: E2 }, { x: 0.8, y: 0, z: 1.38, r: -E2 }];
    n.toma = ["cadeira"];
  }
}

// v2/js/cozinha/planta.js
var PI4 = Math.PI;
var S3 = {
  W: 1.55,
  D: 2.12,
  H: 2.5,
  HL: 2.5,
  e: 0.132,
  corte: 2.12,
  desl: [-1.687, 0.88],
  semRodape: ["esq"],
  mold: [0.042, 0.053],
  luz: { x: 0.775, z: 1.06, l: 0.3, giro: 0 },
  C: { a: 0.155, b: 0.955, h: 2.134 },
  J: { a: 0.42, b: 1.02, y0: 1.5, y1: 2.1 },
  furos: [{ id: "C", parede: "dir", a: 0.155, b: 0.955, y0: 0, y1: 2.134 }, { id: "J", parede: "tras", a: 0.42, b: 1.02, y0: 1.5, y1: 2.1 }]
};
var TOMADAS2 = [
  { id: "fogao", nome: "tomada atrás do fogão", parede: "esq", x: 0, y: 0.55, z: 0.3, bocas: 1, ok: true, circ: "6", disj: 20 },
  { id: "lixeira", nome: "tomada perto da lixeira", parede: "fun", x: 1.15, y: 0.38, z: 0, bocas: 2, ok: true, circ: "6", disj: 20 },
  { id: "bancada", nome: "tomada da bancada, atrás da fritadeira", parede: "esq", x: 0, y: 1.05, z: 1, bocas: 2, ok: true, circ: "5", A: 20, disj: 25 },
  { id: "loucas", nome: "tomada acima da bancada, perto das louças", parede: "esq", x: 0, y: 1.2, z: 1.93, bocas: 2, ok: true, circ: "5", disj: 25 },
  { id: "geladeira", nome: "tomada atrás da geladeira", parede: "dir", x: S3.W, y: 0.12, z: 1.42, bocas: 1, ok: true, circ: "6", disj: 20 }
];
var C02 = criaCasca(S3);
var { W: W3, D: D4, H: H2, e: e2 } = S3;
var AZULEJO = { ...MAT.azulejo, tex: "flor", cor: "#ffffff", esc: [0.555, 0.33], rug: 0.42, nor: 0.35, suj: 0.16, piso: { ...MAT.azulejo.piso, l: [0.555, 0.33], o: [0, 0], rejunte: 26e-4, cor: "#cfc9ba", varia: 0.015 } };
var CHAPISCO = { tex: "chapisco", esc: [0.6, 0.6], cor: "#ebe9e4", rug: 0.95, nor: 1, f0: 0.04 };
function vaos2() {
  const m = new Molde("vaos");
  m.L = 0.15;
  C02.noVao(m, S3.furos[0], (w, h) => C02.requadro(m, w, h, { par: "ch", baixo: "granito_s" }));
  C02.noVao(m, S3.furos[1], (w, h) => {
    C02.requadro(m, w, h, { par: "ch" });
    m.caixa("granito_s", [w + 6e-3, 0.02, e2 + 0.03], [0, 0, -e2 / 2 + 0.012], { r: 3e-3 });
  });
  return fechaCom(m, { ch: CHAPISCO, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 } });
}
var casca2 = { ...C02, vaos: vaos2 };
function basculante(cor3, J = S3.J) {
  const m = new Molde("bas"), w = J.b - J.a - 6e-3, h = J.y1 - J.y0 - 0.028, A4 = "alu", n = 4, b = 0.022, y0 = 0.022, ph = (h - 0.012) / n;
  for (const s of [-1, 1]) m.caixa(A4, [b, h, 0.042], [s * (w / 2 - b / 2), y0 + h / 2, 0], { r: 25e-4, s: 3, L: 0.12 });
  for (const y of [y0 + b / 2, y0 + h - b / 2]) m.caixa(A4, [w - 2 * b + 2e-3, b, 0.042], [0, y, 0], { r: 25e-4, s: 3, L: 0.12 });
  for (let i = 0; i < n; i++) {
    const y = y0 + b * 0.6 + ph * (i + 0.5) - 4e-3;
    m.no("v" + i, [0, y, 0], () => m.em(0, -y, 0, () => {
      const H22 = ph / 2 - 4e-3, ww = w - 2 * b - 0.012;
      for (const q of [-1, 1]) m.caixa(A4, [ww, 0.0135, 0.017], [0, y + q * (H22 - 65e-4), 0], { r: 2e-3, s: 3, gi: false });
      for (const q of [-1, 1]) m.caixa(A4, [0.0115, 2 * H22, 0.0155], [q * (ww / 2 - 58e-4), y, 0], { r: 2e-3, s: 3, gi: false });
      const gw = ww - 0.018, gh = 2 * H22 - 0.022, k = Math.round(gw / 0.0105);
      m.superficie("can", (u, v) => [(u - 0.5) * gw, y + (v - 0.5) * gh, 22e-4 * Math.abs(Math.sin(u * k * PI4))], { nu: k * 10, nv: 1, gi: false, esc: [gw, gh] });
      m.superficie("__vid", (u, v) => [(u - 0.5) * gw, y + (v - 0.5) * gh, 0], { nu: 2, nv: 1, gu: 3, gv: 1, dupla: true });
      for (const q of [-1, 1]) m.em(q * (ww / 2 + 3e-3), y, 0, () => m.cilindro(A4, 42e-4, 0.01, { gi: false, seg: 16, y: -5e-3 }), [0, 0, PI4 / 2]);
    }));
  }
  m.caixa(A4, [0.011, h * 0.86, 35e-4], [w / 2 - b - 4e-3, y0 + h * 0.49, 0.026], { r: 1e-3, gi: false });
  m.no("alav", [w / 2 - b - 4e-3, y0 + h * 0.18, 0.028], () => {
    m.caixa(A4, [0.014, 0.105, 5e-3], [0, -0.045, 6e-3], { r: 2e-3, s: 3, gi: false });
    m.em(0, -0.095, 0.01, () => m.esfera("pre", 85e-4, { seg: 20, gi: false }));
  });
  return feito(m, { alu: cor3 ? { cor: cor3, rug: 0.5, det: "plastico", detE: 0.012, f0: 0.05 } : { cor: "#9c9d9d", rug: 0.5, met: 1, det: "escovado", detA: 0.6 }, can: { cor: "#c9d3d0", rug: 0.1, vidro: 1, op: 0.34, dupla: 1 }, pre: MAT.preto_fosco });
}
var wP2 = S3.C.b - S3.C.a;
var hP = S3.C.h;
function folhaCorrer(M2) {
  const m = new Molde("correr"), n = 2, w = wP2 / n + 0.02, h = hP - 0.045, A4 = "perf";
  m.caixa(A4, [wP2 - 4e-3, 0.04, 0.075], [0, hP - 0.02, 0], { r: 3e-3, L: 0.2 });
  m.caixa(A4, [wP2 - 4e-3, 6e-3, 0.06], [0, 0.013, 0], { r: 15e-4, gi: false });
  for (let i = 0; i < n; i++) {
    const x = (i - 0.5) * (wP2 / 2 - 0.012);
    m.no("f" + i, [x, 0, (i ? -1 : 1) * 0.018], () => {
      const b = 0.03;
      for (const s of [-1, 1]) m.caixa(A4, [b, h, 0.026], [s * (w / 2 - b / 2), h / 2 + 0.016, 0], { r: 2e-3, s: 3, L: 0.2 });
      for (const y of [0.016 + b, h * 0.47, h + 0.016 - b / 2]) m.caixa(A4, [w - 2 * b + 2e-3, y < 0.1 ? 0.075 : b, 0.026], [0, y, 0], { r: 2e-3, s: 3, L: 0.2 });
      const gw = w - 2 * b, k = Math.round(gw / 0.0125);
      m.superficie("can", (u, v) => [(u - 0.5) * gw, 0.09 + v * (h - 0.12), 2e-3 * Math.abs(Math.sin(u * k * PI4))], { nu: k * 8, nv: 1, gi: false, esc: [gw, h] });
      m.caixa(A4, [0.014, 0.34, 0.018], [(i ? 1 : -1) * -(w / 2 - 0.045), 1.05, 0.02], { r: 4e-3, s: 3, gi: false });
    });
  }
  return feito(m, { perf: { cor: M2.c || "#1b1c1e", rug: 0.46, det: "plastico", detE: 0.012, f0: 0.05 }, can: { cor: "#dfe9e6", rug: 0.1, vidro: 1, op: 0.26, dupla: 1 } });
}
var PORTASC = { atual: { nome: "Passagem livre, como hoje", txt: "Sem porta: a cozinha e a sala ficam integradas.", cores: [] }, correr: { nome: "Vidro canelado de correr", txt: "Duas folhas correm dentro do vão. Segura o cheiro da fritura sem tirar a claridade e não ocupa espaço ao abrir.", cores: [{ n: "Preto", c: "#1b1c1e" }, { n: "Branco", c: "#e9e7e2" }, { n: "Bronze", c: "#4a3a2c" }] }, ...Object.fromEntries(["lisa", "frisos", "carvalho", "nogueira", "ripada", "canelado", "grade"].map((k) => [k, { ...PORTAS[k], txt: PORTAS[k].txt + " Abre para a sala." }])) };
var aberturas2 = (cena) => new AberturasLivre(cena, [
  { k: "bas", vento: 0.35, w0: 6, pecas: { bas: { faz: (M2) => basculante(M2.c), pos: [(S3.J.a + S3.J.b) / 2, S3.J.y0, D4 + 0.07], rot: PI4 } }, itens: ["bas"], move: (v, g) => {
    const it = g("bas");
    if (!it?.nos) return;
    for (let i = 0; i < 4; i++) if (it.nos["v" + i]) it.nos["v" + i].rotation.x = v * 1.15;
    if (it.nos.alav) it.nos.alav.rotation.x = -0.5 + v * 1.3;
  } },
  {
    k: "PC",
    vento: 0.2,
    pecas: { pcor: { tem: (M2) => M2.o === "correr", faz: folhaCorrer, pos: [W3 + e2 / 2, 0, (S3.C.a + S3.C.b) / 2], rot: -PI4 / 2 }, pcf: { tem: (M2) => M2.o !== "atual" && M2.o !== "correr", faz: (M2) => PORTASC[M2.o].faz({ w: wP2, h: hP - 0.03, c: M2.c }), pos: [W3 + e2 - 4e-3, 0, S3.C.b - 0.026], rot: PI4 / 2 } },
    itens: ["pcor", "pcf"],
    move: (v, g) => {
      const a = g("pcor"), b = g("pcf");
      if (a?.nos) {
        for (const i of [0, 1]) if (a.nos["f" + i]) a.nos["f" + i].position.x = a.nos["f" + i].pos0.x + (i ? -1 : 0) * v * (wP2 / 2 - 0.012);
      }
      if (b) b.g.rotation.y = PI4 / 2 + v * 1.62;
    }
  }
]);
var cx = (m, [x0, y0, z0], [x1, y1, z1], { piso = "piso", teto = "gesso", xa, xb, za, zb, L: L3 = 0.45 } = {}) => {
  const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
  if (piso) m.face(piso, [x0, y0, z1], [dx, 0, 0], [0, 0, -dz], { L: L3 });
  if (teto) m.face(teto, [x0, y1, z0], [dx, 0, 0], [0, 0, dz], { L: L3 });
  if (za) m.face(za, [x0, y0, z0], [dx, 0, 0], [0, dy, 0], { L: L3 });
  if (zb) m.face(zb, [x1, y0, z1], [-dx, 0, 0], [0, dy, 0], { L: L3 });
  if (xa) m.face(xa, [x0, y0, z1], [0, 0, -dz], [0, dy, 0], { L: L3 });
  if (xb) m.face(xb, [x1, y0, z0], [0, 0, dz], [0, dy, 0], { L: L3 });
};
var sala2 = () => salaDe(S3);
function salaDe(S6) {
  const { W: W9 } = S6, m = new Molde("sala");
  m.L = 0.24;
  const x0 = W9 + e2, x1 = x0 + 3.04, z0 = -S6.desl[1], z1 = z0 + 3.3, h = 2.509;
  cx(m, [x0, 0, z0], [x1, h, z1], { za: "queim", xb: "par", zb: "par" });
  const f = (a, b, y0, y1) => b - a > 0.01 && m.face("par", [x0 + 1e-3, y0, b], [0, 0, a - b], [0, y1 - y0, 0], { L: 0.4 });
  f(z0, S6.C.a, 0, h);
  f(S6.C.b, z1, 0, h);
  f(S6.C.a, S6.C.b, S6.C.h, h);
  m.em(x0 + 2, 0, z0, () => {
    m.caixa("mdf_preto", [1.8, 1.253, 0.03], [0, 1.38, 0.015], { r: 3e-3 });
    m.caixa("mdf_preto", [1.605, 0.018, 0.281], [0.02, 0.9625, 0.17], { r: 2e-3 });
    m.caixa("mdf_preto", [1.605, 0.018, 0.281], [0.02, 0.8265, 0.17], { r: 2e-3 });
    m.caixa("mdf_preto", [1.67, 0.045, 0.12], [0.06, 1.93, 0.09], { r: 2e-3 });
    for (const x of [-0.77, 0.34, 0.81]) m.caixa("mdf_preto", [0.018, 0.12, 0.281], [x, 0.89, 0.17], { r: 2e-3, gi: false });
  });
  m.caixa("tap", [1.95, 0.03, 2.22], [x0 + 1.93, 0.016, z0 + 1.28], { r: 0.012, L: 0.3 });
  m.em(x0 + 1.39, 0, z0 + 2.07, () => {
    m.caixa("sofa", [1.16, 0.3, 1], [0, 0.21, 0], { r: 0.05, s: 4, L: 0.25 });
    m.caixa("sofa", [1.16, 0.46, 0.26], [0, 0.6, 0.37], { r: 0.08, s: 4, L: 0.25 });
    for (const s of [-1, 1]) m.caixa("sofa", [0.13, 0.4, 0.86], [s * 0.55, 0.36, 0], { r: 0.05, s: 4, L: 0.25 });
  }, [0, -0.1, 0]);
  m.em(x1 - 0.36, 0, z1 - 0.33, () => {
    m.caixa("plb", [0.69, 0.03, 0.56], [0, 0.69, 0], { r: 0.012, s: 3 });
    for (const a of [-1, 1]) for (const b of [-1, 1]) m.caixa("plb", [0.05, 0.68, 0.05], [a * 0.3, 0.34, b * 0.24], { r: 0.01, gi: false });
  });
  m.em(x1 - 0.03, 0.52, z0 + 1.17, () => m.caixa("esp", [0.03, 1, 2.1], [0, 0, 0], { r: 6e-3, L: 0.3 }));
  m.caixa("rodape", [3, 0.09, 0.01], [x0 + 1.52, 0.045, z0 + 6e-3], { r: 1e-3, L: 0.5 });
  m.luz({ tipo: 0, g: 7, p: [x0 + 1.32, h - 0.02, z0 + 1.55], u: [0.091, 0, 0], v: [0, 0, 0.091], n: [0, -1, 0], c: [62, 64, 66], area: 0.0331, r: 0.01 });
  return fechaCom(m, MV);
}
function fora() {
  const m = new Molde("fora");
  m.L = 0.35;
  const z0 = D4 + e2, z1 = z0 + 1.35;
  cx(m, [-0.6, 0.9, z0], [2.4, 2.9, z1], { piso: null, teto: "esc", xa: "ext", xb: "ext", zb: "ext", L: 0.4 });
  m.face("ext", [2.4, 0.9, z1], [-3, 0, 0], [0, 0, -1.35], { L: 0.5 });
  m.luz({ tipo: 0, g: 7, p: [0.72, 2.84, z0 + 0.75], u: [0.45, 0, 0], v: [0, 0, 0.28], n: [0, -1, 0], c: [0.22, 0.24, 0.28], area: 0.5, r: 0.01 });
  return fechaCom(m, MV);
}
var MV = { piso: { ...MAT.piso, planar: 0 }, par: { cor: "#d9d6d0", rug: 0.9, det: "pintura" }, queim: { ...MAT.queimado }, rodape: MAT.rodape, tap: { cor: "#17181a", rug: 0.97, det: "veludo", pelo: 0.5 }, sofa: { cor: "#55575b", rug: 0.94, det: "linho", pelo: 0.3 }, plb: { cor: "#dedbd2", rug: 0.45, det: "plastico" }, esp: { cor: "#a9b0b3", rug: 0.14, met: 1 }, ext: { cor: "#a9a49a", rug: 0.92, det: "cimento" }, esc: { cor: "#6b6862", rug: 0.9 } };

// v2/js/cozinha/novas.js
var Ma = () => import("./marcenaria.js");
var Ap = () => import("./aparelhos.js");
var PI5 = Math.PI;
var E3 = PI5 / 2;
var W4 = S3.W;
var D5 = S3.D;
var CAT3 = {};
var CATS3 = [{ id: "bancada", nome: "Bancadas planejadas" }, { id: "aereo", nome: "Armários de cima" }, { id: "fogao", nome: "Fogões e cooktops" }, { id: "geladeira", nome: "Geladeiras" }, { id: "jantar", nome: "Mesa e cadeiras" }, { id: "preparo", nome: "Aparelhos" }, { id: "lixo", nome: "Lixeiras" }, { id: "luz", nome: "Luz" }, { id: "organiza", nome: "Organização" }, { id: "tapete", nome: "Tapetes" }, ...CATS_COMIDA];
var p3 = (k, nome, cat, classe, dim, kg, apoio, txt, faz, o = {}) => {
  CAT3[k] = { nome, cat, classe, dim, kg, apoio, frente: 0, estilos: [], amb: ["cozinha"], txt, faz, circ: o.W || o.lm ? 5 : void 0, ...o };
};
var CF2 = [["Branco", "#eceae5"], ["Off-white", "#ddd6c8"], ["Greige", "#b9ae9f"], ["Verde sálvia", "#8b9883"], ["Verde floresta", "#35483d"], ["Azul-petróleo", "#2f4a57"], ["Grafite", "#46494d"], ["Preto", "#1c1d1f"], ["Terracota", "#a9694b"], ["Carvalho", "#c8a77c"], ["Nogueira", "#70503a"]].map(([n, c]) => ({ n, c }));
var PD = { quartzo: "Quartzo branco", calacatta: "Calacatta", nero: "Pedra preta", cinza: "Cinza concreto", travertino: "Travertino", granilite: "Granilite", granito: "Granito de hoje" };
var pedras = (d) => Object.fromEntries(Object.entries(PD).map(([k, n]) => [k, { dim: d, nome: n }]));
var bal = (k, nome, l, d, z, txt, o, x = {}) => {
  const dim = [l, 0.9, d], cx2 = o.cubaX, cw = (o.cubaW || 0.42) + 0.03, y = 0.9002, t = [];
  if (cx2 != null) {
    const a = -l / 2, b = cx2 - cw / 2, c = cx2 + cw / 2, e5 = l / 2;
    t.push({ y, x: (a + b) / 2, w: b - a, d: d - 0.02 }, { y, x: (c + e5) / 2, w: e5 - c, d: d - 0.02 });
  } else t.push({ y, w: l, d: d - 0.02 });
  p3(k, nome, "bancada", "bancada", dim, 60 + l * 45, "chao", txt, async (q = {}) => (await Ma()).balcao({ l, d, cor: q.c || "#eceae5", pedra: q.pose || "quartzo", ...o }), { poses: pedras(dim), pose0: "quartzo", cores: CF2, tampos: t, agua: cx2 != null, frente: 0.7, troca: "bancada", abrivel: "portas", toma: ["bancada", "fogao", "botijao", "torneira", "liquidificador"], lugares: [{ x: d / 2 + 2e-3, y: 0, z, r: E3 }], ...x });
};
bal("bal_212", "Bancada de ponta a ponta, 2,12 m", 2.12, 0.55, 1.06, "Usa a parede inteira: gavetas, lixeira embutida, pia, forno embutido e porta-temperos de 16 cm. Pede cooktop no tampo e gás por fora.", { cubaX: -0.02, mods: [{ t: "g3", w: 0.42 }, { t: "lixo", w: 0.3 }, { t: "p2", w: 0.64 }, { t: "forno", w: 0.6 }, { t: "p1e", w: 0.16 }] }, { W: 1500, plug: 20, bocas: 1, cabo: 1, circ: 6, cook: [0.6, 0.012] });
bal("bal_212gas", "Bancada de 2,12 m com lugar do botijão", 2.12, 0.55, 1.06, "A mesma bancada, com um módulo ventilado para o botijão embaixo da janela, longe do fogo.", { cubaX: -0.02, mods: [{ t: "gas", w: 0.44 }, { t: "g3", w: 0.28 }, { t: "p2", w: 0.64 }, { t: "forno", w: 0.6 }, { t: "p1e", w: 0.16 }] }, { W: 1500, plug: 20, bocas: 1, cabo: 1, circ: 6, cook: [0.6, 0.012] });
bal("bal_152", "Bancada de 1,52 m para torre", 1.52, 0.55, 1.36, "Para usar com a torre de forno: gavetas, pia e armário das panelas embaixo do cooktop.", { cubaX: -0.14, mods: [{ t: "g3", w: 0.36 }, { t: "p2", w: 0.52 }, { t: "g2p", w: 0.64 }] }, { cook: [0.43, 0.012], toma: ["bancada", "botijao", "torneira", "liquidificador", "fogao"] });
bal("bal_158", "Bancada de 1,58 m ao lado do fogão", 1.58, 0.52, 1.328, "Mantém um fogão de piso no canto e esconde o botijão num módulo ventilado.", { cubaX: -0.01, mods: [{ t: "g3", w: 0.42 }, { t: "p2", w: 0.72 }, { t: "gas", w: 0.44 }] }, { toma: ["bancada", "botijao", "torneira", "liquidificador"] });
bal("bal_117", "Gabinete no lugar da pia de hoje", 1.17, 0.5, 1.533, "Entra exatamente onde está a pia atual, sem mexer no encanamento nem no fogão.", { cubaX: 0.06, mods: [{ t: "g3", w: 0.37 }, { t: "p2", w: 0.8 }] }, { toma: ["bancada", "torneira"] });
bal("bal_madeira", "Bancada com nichos de madeira", 1.58, 0.52, 1.328, "Uma parte aberta em madeira para panelas bonitas e o resto fechado.", { cubaX: 0.1, cor2: "nogueira", pux: "perfil", mods: [{ t: "aberto", w: 0.42 }, { t: "p2", w: 0.72 }, { t: "gas", w: 0.44 }] }, { toma: ["bancada", "botijao", "torneira", "liquidificador"] });
var aer = (k, nome, l, h, z, y, txt, o, x = {}) => p3(k, nome, "aereo", "aereo", [l, h, x.d || 0.33], 12 + l * 24, "parede", txt, async (q = {}) => (await Ma()).aereo({ l, h, d: x.d || 0.33, cor: q.c || "#eceae5", ...o }), { cores: CF2, y0: y, troca: "aereo", abrivel: "portas", precisa: { fixacao: "bucha" }, lugares: [{ x: 0, y, z, r: E3, par: "esq" }], toma: ["aereo", "coifa", "gancho", "organizador"], ...x });
aer("aer_212", "Armários de cima, 2,12 m com depurador", 2.12, 0.7, 1.06, 1.9, "Vai de uma parede à outra, com depurador embutido sobre o fogo e LED iluminando a bancada.", { mods: [{ t: "p2", w: 0.68 }, { t: "p2", w: 0.68 }, { t: "coifa", w: 0.6 }, { t: "p1e", w: 0.16 }] }, { lm: 1100, K: 4e3, W: 190, plug: 10, bocas: 1, cabo: 1 });
aer("aer_212vidro", "Armários de cima com vidro fumê", 2.12, 0.7, 1.06, 1.9, "O módulo do meio em vidro fumê quebra o bloco e mostra as louças.", { mods: [{ t: "p2", w: 0.6 }, { t: "vidro", w: 0.76 }, { t: "coifa", w: 0.6 }, { t: "p1e", w: 0.16 }] }, { lm: 1100, K: 4e3, W: 190, plug: 10, bocas: 1, cabo: 1 });
aer("aer_158", "Armários de cima, 1,58 m", 1.58, 0.7, 1.328, 1.9, "Cobre a bancada e deixa o canto do fogão livre para a coifa.", { mods: [{ t: "p2", w: 0.72 }, { t: "p2", w: 0.86 }] }, { lm: 950, K: 4e3, W: 18 });
aer("aer_158micro", "Armários com nicho de micro-ondas", 1.58, 0.76, 1.328, 1.89, "O micro-ondas sai da bancada e fica na altura dos olhos.", { cor2: "nogueira", mods: [{ t: "aberto", w: 0.26 }, { t: "p2", w: 0.76 }, { t: "micro", w: 0.56 }] }, { lm: 600, K: 4e3, W: 1250, plug: 20, bocas: 1, cabo: 1 });
aer("aer_152", "Armários de cima, 1,52 m com depurador", 1.52, 0.7, 1.36, 1.9, "Par da bancada de 1,52 m: dois módulos fechados e o depurador sobre o cooktop.", { mods: [{ t: "p2", w: 0.86 }, { t: "coifa", w: 0.66 }] }, { lm: 700, K: 4e3, W: 190, plug: 10, bocas: 1, cabo: 1 });
aer("aer_canelado", "Armário de vidro canelado", 0.9, 0.6, 1.45, 1.9, "Leve e com luz: some com a bagunça sem pesar.", { mods: [{ t: "canel", w: 0.9 }] }, { lm: 520, K: 3e3, W: 9 });
aer("aer_gel", "Armário sobre a geladeira", 0.5, 0.46, D5, 2.08, "Aproveita o vão até o teto para o que se usa pouco.", { led: false, mods: [{ t: "basc", w: 0.5 }] }, { d: 0.4, lugares: [{ x: 1.285, y: 2.08, z: D5, r: PI5, par: "tras" }], toma: ["aereo"] });
p3("torre_forno", "Torre com forno e micro-ondas", "aereo", "torre", [0.58, 2.24, 0.55], 95, "chao", "Forno na altura da cintura, micro-ondas acima e armário até o alto. Ocupa o canto onde hoje está o fogão.", async (q = {}) => (await Ma()).torre({ l: 0.58, d: 0.55, h: 2.24, cor: q.c || "#eceae5", cor2: "nogueira", mods: [{ t: "g", h: 0.3 }, { t: "g", h: 0.28 }, { t: "forno", h: 0.6 }, { t: "micro", h: 0.36 }, { t: "p2", h: 0.6 }] }), { cores: CF2, W: 2400, plug: 20, bocas: 2, cabo: 1, circ: 6, frente: 0.7, troca: "aereo", abrivel: "portas", precisa: { fixacao: "antitombo" }, toma: ["fogao", "botijao", "aereo", "coifa", "liquidificador", "bancada", "cooktop"], lugares: [{ x: 0.277, y: 0, z: 0.294, r: E3 }] });
p3("torre_despensa", "Despensa estreita", "aereo", "torre", [0.3, 2.1, 0.4], 45, "chao", "Trinta centímetros que guardam o mês inteiro.", async (q = {}) => (await Ma()).torre({ l: 0.3, d: 0.4, h: 2.1, cor: q.c || "#eceae5", mods: [{ t: "p1", h: 0.9 }, { t: "p1", h: 1.1 }] }), { cores: CF2, frente: 0.5, troca: "aereo", abrivel: "portas", precisa: { fixacao: "antitombo" } });
var CI = [["Inox", "#b6b8ba", "inox"], ["Preto", "#17181a", "preto"], ["Branco", "#eeedea", "branco"]];
var cz = CI.map(([n, c]) => ({ n, c }));
var qc = (c, z = "inox") => (CI.find((q) => q[1] === c) || [0, 0, z])[2];
var F0 = { x: 0.302, y: 0, z: 0.268, r: E3 };
p3("fogao4", "Fogão Brastemp de 4 bocas", "fogao", "fogao", [0.51, 0.93, 0.6], 36, "chao", "Mesmo tamanho do seu, com acendimento automático e forno maior.", async (q = {}) => (await Ap()).fogaoNovo({ cor: qc(q.c) }), { cores: cz, desl: true, W: 35, plug: 10, bocas: 1, cabo: 1.2, circ: 6, gas: 1, frente: 0.8, abrivel: "forno", lugares: [F0], toma: ["fogao", "cooktop"], tampos: [{ y: 0.9428, w: 0.44, d: 0.46 }], pt0: 16, partes: ["Boca de trás, esquerda", "Boca da frente, esquerda", "Boca de trás, direita", "Boca da frente, direita", "Forno"] });
p3("fogao5", "Fogão Brastemp de 5 bocas", "fogao", "fogao", [0.76, 0.93, 0.62], 48, "chao", "Boca central potente. Pede 78 cm de parede: só cabe sem o botijão ao lado.", async (q = {}) => (await Ap()).fogaoNovo({ w: 0.76, d: 0.62, bocas: 5, cor: qc(q.c) }), { cores: cz, desl: true, W: 35, plug: 10, bocas: 1, cabo: 1.2, circ: 6, gas: 1, frente: 0.8, abrivel: "forno", lugares: [{ x: 0.312, y: 0, z: 0.392, r: E3 }], toma: ["fogao", "botijao", "cooktop", "liquidificador"], tampos: [{ y: 0.9428, w: 0.7, d: 0.46 }], pt0: 32, partes: ["Boca de trás, esquerda", "Boca da frente, esquerda", "Boca de trás, direita", "Boca da frente, direita", "Boca do meio", "Forno"] });
for (const [k, n, o, W0, t, x] of [["cook4", "Cooktop Fischer a gás de 4 bocas", {}, 5, "Vidro preto rente ao tampo: um pano resolve a limpeza.", { gas: 1 }], ["cook_ind", "Cooktop Tramontina de indução", { tipo: "inducao" }, 3500, "Não tem chama e esquenta só a panela. Quase todos são 220 V: a sua casa é 127 V, então pede um circuito novo.", { V: 220 }]]) p3(k, n, "fogao", "cooktop", [0.58, 0.05, 0.48], 9, "mesa", t, async () => (await Ap()).cooktop(o), { desl: true, W: W0, plug: W0 > 2500 ? 20 : 10, bocas: 1, cabo: 1, circ: 6, troca: "fogao", sobreCook: true, ...x });
p3("coifa60", "Coifa de parede 60 cm", "fogao", "coifa", [0.6, 0.8, 0.48], 13, "parede", "Fica a 65 cm do fogo e leva a fumaça para fora pela parede da janela.", async (q = {}) => (await Ap()).coifa({ cor: qc(q.c) }), { cores: cz.slice(0, 2), y0: 1.98, lm: 500, K: 4e3, W: 200, plug: 10, bocas: 1, cabo: 1, precisa: { fixacao: "bucha" }, lugares: [{ x: 0, y: 1.98, z: 0.305, r: E3, par: "esq" }], toma: ["coifa", "aereo"] });
p3("coifa_vidro", "Coifa de vidro curvo", "fogao", "coifa", [0.6, 0.8, 0.48], 12, "parede", "Aba de vidro: some no ambiente pequeno.", async (q = {}) => (await Ap()).coifa({ cor: qc(q.c), vidro: true }), { cores: cz.slice(0, 2), y0: 1.98, lm: 500, K: 4e3, W: 200, plug: 10, bocas: 1, cabo: 1, precisa: { fixacao: "bucha" }, lugares: [{ x: 0, y: 1.98, z: 0.305, r: E3, par: "esq" }], toma: ["coifa", "aereo"] });
var gel = (k, n, w, h, d, o, t, W0 = 120) => p3(k, n, "geladeira", "geladeira", [w, h, d + (o.cor === "branca" ? 0 : 0.04)], 62, "chao", t, async () => (await Ap()).geladeiraNova({ w, h, d, ...o }), { W: W0, plug: 10, bocas: 1, cabo: 1.4, circ: 6, frente: 0.6, abrivel: "portas", centro: [0, 0, o.cor === "branca" ? 0 : 0.02], toma: ["geladeira", "decor"], lugares: [{ x: W4 - w / 2 - 0.02, y: 0, z: D5 - (d + 0.04) / 2 - 0.03, r: PI5 }], tampos: [{ y: h, w: w - 0.04, d: 0.5 }] });
gel("gel_inox", "Geladeira Electrolux inox, freezer embaixo", 0.6, 1.76, 0.65, { logo: "Electrolux", cor: "inox", tipo: "inverse" }, "O que você mais usa fica na altura dos olhos. Compressor inverter gasta menos.");
gel("gel_preta", "Geladeira Samsung preta duplex", 0.6, 1.76, 0.65, { cor: "preta", tipo: "duplex" }, "Acabamento escuro que não marca dedo e combina com marcenaria grafite.");
gel("gel_branca", "Geladeira Consul branca frost free", 0.55, 1.7, 0.62, { logo: "CONSUL", cor: "branca", tipo: "duplex", visor: false }, "Mesma largura da sua: entra sem mudar nada.");
gel("gel_uma", "Geladeira Brastemp compacta de uma porta", 0.55, 1.45, 0.58, { logo: "BRASTEMP", cor: "inox", tipo: "uma", visor: false }, "Mais baixa: sobra um armário grande em cima.", 90);
var ap = (k, n, cl, d, kg, W0, t, f, x = {}) => p3(k, n, "preparo", cl, d, kg, "mesa", t, f, { ...W0 ? { W: W0, plug: W0 > 1400 ? 20 : 10, bocas: 1, cabo: 1 } : {}, ...x });
ap("micro", "Micro-ondas LG 20 litros", "micro", [0.46, 0.27, 0.38], 12, 1200, "Na bancada ocupa 46 cm. Num nicho libera o preparo.", async (q = {}) => (await Ap()).microondas({ cor: qc(q.c, "inox") }), { cores: cz, abrivel: "porta", centro: [0, 0, 0.01] });
ap("airfryer", "Fritadeira Mondial sem óleo digital", "fritadeira", [0.275, 0.31, 0.36], 5, 1500, "Precisa de 10 cm livres atrás para o ar quente sair.", async (q = {}) => (await Ap()).airfryer({ cor: qc(q.c, "preto") }), { cores: cz, abrivel: "gaveta", ventila: 0.1, centro: [0, 0, 0.03] });
ap("cafeteira", "Cafeteira TRES de cápsulas", "cafeteira", [0.115, 0.29, 0.32], 3, 1300, "Onze centímetros de largura.", async (q = {}) => (await Ap()).cafeteira(q.c ? { cor: q.c } : {}), { cores: [{ n: "Preta", c: "#17181a" }, { n: "Vermelha", c: "#8c1c1a" }, { n: "Creme", c: "#dcd3c0" }] });
ap("liquidificador", "Liquidificador", "liquidificador", [0.19, 0.38, 0.18], 2.6, 800, "Copo de vidro que não pega cheiro.", async (q = {}) => (await Ap()).liquidificador(q.c ? { cor: q.c } : {}), { cores: [{ n: "Preto", c: "#17181a" }, { n: "Vermelho", c: "#8c1c1a" }, { n: "Branco", c: "#e8e6e0" }] });
ap("chaleira", "Chaleira", "chaleira", [0.28, 0.215, 0.15], 1.2, 0, "Bico fino para café coado.", async (q = {}) => (await Ap()).chaleira(q.c ? { cor: q.c } : {}), { cores: [{ n: "Preta", c: "#1c1d1f" }, { n: "Verde", c: "#5c6b58" }, { n: "Creme", c: "#dcd3c0" }] });
ap("torradeira", "Torradeira", "torradeira", [0.33, 0.21, 0.155], 1.5, 850, "Duas fatias por vez.", async (q = {}) => (await Ap()).torradeira({ cor: qc(q.c) }), { cores: cz });
ap("purificador", "Purificador de água", "purificador", [0.2, 0.38, 0.36], 4, 100, "Substitui o filtro da torneira e gela a água.", async (q = {}) => (await Ap()).purificador({ cor: qc(q.c, "branco") }), { cores: cz.slice(1) });
p3("lix_sensor", "Lixeira com sensor", "lixo", "lixeira", [0.24, 0.62, 0.33], 3.4, "chao", "Abre sozinha e cabe no canto ao lado da passagem.", async (q = {}) => (await Ap()).lixeiraSensor({ cor: qc(q.c) }), { cores: cz, pilha: true, abrivel: "tampa", lugares: [{ x: 1.41, y: 0, z: 0.175, r: 0 }] });
p3("lix_dupla", "Lixeira dupla para reciclar", "lixo", "lixeira", [0.4, 0.5, 0.34], 5, "chao", "Separa orgânico e reciclável em 40 cm.", async () => (await Ap()).lixeiraDupla(), { abrivel: "tampa" });
p3("escorredor", "Escorredor de louça", "organiza", "decor", [0.42, 0.25, 0.28], 2, "mesa", "Ao lado da cuba, do lado da janela, seca mais rápido.", async () => (await Ap()).escorredor());
p3("temperos", "Prateleira de temperos", "organiza", "organizador", [0.36, 0.16, 0.09], 1.2, "parede", "Longe do vapor do fogão eles duram mais.", async () => (await Ap()).temperos(), { y0: 1.34 });
p3("facas", "Barra magnética com facas", "organiza", "organizador", [0.38, 0.33, 0.03], 1.3, "parede", "Libera a gaveta e protege o fio.", async () => (await Ap()).facas(), { y0: 1.3 });
p3("ganchos", "Barra com utensílios", "organiza", "organizador", [0.6, 0.26, 0.075], 1, "parede", "Colher e espátula na mão de quem cozinha.", async () => (await Ma()).barraGanchos(), { y0: 1.34 });
p3("prat_nog", "Prateleira de nogueira com LED", "organiza", "prateleira", [0.8, 0.03, 0.18], 5, "parede", "Rasa: não atrapalha quem entra pela passagem.", async () => (await Ma()).prateleiraLed({ l: 0.8, d: 0.18 }), { y0: 1.6, lm: 300, K: 3e3, W: 5, tampos: [{ y: 0.0302, w: 0.78, d: 0.17, z: 0 }], precisa: { fixacao: "bucha" }, lugares: [{ x: 0.62, y: 1.6, z: 0, r: 0, par: "fun" }] });
p3("fruteira", "Fruteira de cerâmica", "organiza", "decor", [0.256, 0.145, 0.256], 1.4, "mesa", "Fruta à vista é fruta comida.", async () => (await Ap()).fruteira());
p3("ervas", "Vasos de temperos", "organiza", "planta", [0.445, 0.26, 0.16], 4, "mesa", "Manjericão, hortelã e salsinha pedem 4 horas de sol: o peitoril é o lugar.", async () => (await Ap()).ervas(), {});
p3("ervas2", "Dois vasinhos de tempero", "organiza", "planta", [0.27, 0.26, 0.13], 2.6, "mesa", "Cabem no peitoril da janela.", async () => (await Ap()).ervas({ n: 2 }));
p3("papel", "Suporte de papel-toalha", "organiza", "decor", [0.15, 0.326, 0.15], 0.8, "mesa", "Perto da pia e longe do fogo.", async () => (await Ap()).suporteToalha());
p3("passadeira", "Passadeira", "tapete", "tapete", [0.5, 8e-3, 1.3], 1.2, "tapete", "Protege o piso em frente à pia. Escolha com base antiderrapante.", async (q = {}) => (await Ap()).passadeira(q.c ? { cor: q.c } : {}), { cores: [{ n: "Areia", c: "#8f8a80" }, { n: "Grafite", c: "#46484c" }, { n: "Verde", c: "#6b7a66" }, { n: "Terracota", c: "#a3694c" }], lugares: [{ x: 0.86, y: 0, z: 1.15, r: 0 }] });
var Il = () => import("./ilha.js");
var TEC2 = [["Cinza", "#8d8c89"], ["Areia", "#cfc3ad"], ["Grafite", "#3c3e42"], ["Verde", "#5c6b58"], ["Azul", "#35506a"], ["Terracota", "#a3694c"], ["Preto", "#1d1e20"]].map(([n, c]) => ({ n, c }));
for (const [k, n, f, d, h, t, z] of [["pen_meia", "Meia-parede com tampo de pedra", "meiaParede", 0.44, 1.05, "O que sobra da parede vira balcão: esconde a pia e aproxima quem cozinha de quem está no sofá.", 0.03], ["pen_ilha", "Ilha com armário e tampo de pedra", "ilha", 0.88, 0.92, "Gavetões do lado da cozinha, ripado e lugar para sentar do lado da sala.", 0], ["pen_bar", "Balcão de pedra que desce até o chão", "bar", 0.46, 1.05, "Leve: dá para ver o piso por baixo e separa sem fechar.", 0]]) {
  const dim = [1.5, h, d];
  p3(k, n, "bancada", "peninsula", dim, 95, "chao", t, async (q = {}) => (await Il())[f]({ w: 1.5, cor: q.c || "#eceae5", pedra: q.pose || "quartzo" }), { poses: pedras(dim), pose0: "quartzo", cores: CF2, tampos: [{ y: h + 2e-4, w: 1.46, d: d - 0.04, z: 0 }], lm: 300, K: 3e3, W: 8, frente: 0.5, ...k === "pen_bar" ? { caixas: [{ c: [0, h - 0.02, 0], d: [1.5, 0.04, d] }, { c: [-0.73, h / 2, 0], d: [0.04, h, d] }, { c: [0.73, h / 2, 0], d: [0.04, h, d] }] } : {} });
}
var Ja = () => import("./jantar.js");
var pedraMesa = (dim) => ({ madeira: { nome: "Madeira", dim }, calacatta: { nome: "Tampo calacatta", dim }, travertino: { nome: "Tampo travertino", dim }, nero: { nome: "Tampo preto", dim } });
var MADC = CF2.filter((q) => /Nogueira|Carvalho|Preto|Off/.test(q.n)).reverse();
var pm = (q) => q.pose && q.pose !== "madeira" ? q.pose : null;
{
  const dim = [1.6, 0.75, 0.9];
  p3("mesa_jantar", "Mesa de jantar para seis", "jantar", "mesa", dim, 38, "chao", "Conte 60 cm por pessoa e 90 cm de passagem atrás das cadeiras.", async (q = {}) => (await Ja()).mesaJantar({ cor: q.c || "#70503a", pedra: pm(q) }), { poses: pedraMesa(dim), pose0: "madeira", cores: MADC, tampos: [{ y: 0.7502, w: 1.52, d: 0.82 }], caixas: [{ c: [0, 0.725, 0], d: [1.6, 0.05, 0.9] }, { c: [-0.56, 0.35, 0], d: [0.08, 0.7, 0.7] }, { c: [0.56, 0.35, 0], d: [0.08, 0.7, 0.7] }] });
}
{
  const dim = [1.2, 0.75, 1.2];
  p3("mesa_redonda", "Mesa redonda para quatro", "jantar", "mesa", dim, 34, "chao", "Sem quina, passa mais gente em volta e todo mundo se vê.", async (q = {}) => (await Ja()).mesaRedonda({ cor: q.c || "#70503a", pedra: pm(q) }), { poses: pedraMesa(dim), pose0: "madeira", cores: MADC, tampos: [{ y: 0.7502, w: 0.84, d: 0.84 }], caixas: [{ c: [0, 0.725, 0], d: [1.02, 0.05, 1.02] }, { c: [0, 0.35, 0], d: [0.4, 0.7, 0.4] }] });
}
p3("cad_jantar", "Cadeira estofada de jantar", "jantar", "cadeira", [0.5, 0.86, 0.54], 5.5, "chao", "Encosto que abraça e tecido que limpa com pano úmido.", async (q = {}) => (await Ja()).cadeiraJantar({ cor: q.c || "#cfc3ad" }), { cores: TEC2, assento: 0.46 });
p3("banco_jantar", "Banco de madeira para a mesa", "jantar", "banqueta", [1.4, 0.45, 0.36], 14, "chao", "Some embaixo da mesa quando ninguém está usando.", async (q = {}) => (await Ja()).bancoJantar({ cor: q.c || "#70503a" }), { cores: MADC, assento: 0.45 });
p3("banq_alta", "Banqueta para o balcão", "bancada", "banqueta", [0.44, 0.86, 0.44], 6, "chao", "Assento a 66 cm: serve para tampo de 90 a 95 cm.", async (q = {}) => (await Il()).banqueta({ cor: q.c || "#8d8c89" }), { cores: TEC2, assento: 0.66 });
p3("banq_bar", "Banqueta de bar", "bancada", "banqueta", [0.44, 0.98, 0.44], 6.5, "chao", "Assento a 78 cm: serve para balcão de 1,05 m.", async (q = {}) => (await Il()).banqueta({ h: 0.78, cor: q.c || "#8d8c89" }), { cores: TEC2, assento: 0.78 });
for (const k of ["pend_globo", "pend_cilindro", "pend_tecido", "plafon_redondo", "plafon_quadrado", "spot_sobrepor", "trilho4", "aran_disco", "aran_barra", "relogio", "assistente", "planta_jiboia", "planta_mesa", "vela"]) if (CAT[k]) {
  const c = CAT[k];
  CAT3[k] = { ...c, amb: ["cozinha"], cat: /planta|relogio|assist|vela/.test(k) ? "organiza" : "luz" };
}
serve(CAT3);

// v2/js/banheiro/planta.js
var PI6 = Math.PI;
var S4 = {
  W: 1.67,
  D: 1.52,
  H: 2.5,
  HL: 2.5,
  e: 0.132,
  corte: 1.52,
  desl: [-1.802, -0.77],
  semRodape: ["fun", "dir", "tras", "esq"],
  mold: [0.03, 0.04],
  luz: { x: 0.93, z: 0.84, l: 0.28, giro: 0 },
  C: { a: 0.836, b: 1.43, h: 2.15 },
  J: { a: 0.88, b: 1.44, y0: 1.55, y1: 2.1 },
  furos: [{ id: "C", parede: "dir", a: 0.836, b: 1.43, y0: 0, y1: 2.15 }, { id: "J", parede: "fun", a: 0.88, b: 1.44, y0: 1.55, y1: 2.1 }]
};
var TOMADAS3 = [
  { id: "espelho", nome: "tomada embaixo do espelho", parede: "esq", x: 0, y: 1.29, z: 1.205, bocas: 1, ok: true, circ: "8", disj: 20 },
  { id: "chuveiro", nome: "ligação do chuveiro", parede: "esq", x: 0, y: 2.2, z: 0.255, bocas: 0, ok: true, circ: "1", A: 32, disj: 32 }
];
var C03 = criaCasca(S4);
var { W: W5, D: D6, H: H3, e: e3 } = S4;
var AZULEJO2 = { ...MAT.azulejo, tex: "flor2", cor: "#ffffff", esc: [0.57, 0.33], rug: 0.42, nor: 0.35, suj: 0.1, piso: { ...MAT.azulejo.piso, rejunte: 26e-4, cor: "#c9c4b8", varia: 0.015 } };
var PISO = { ...MAT.piso, cor: "#ffffff", nor: 0.5, suj: 0.12 };
function vaos3() {
  const m = new Molde("vaos");
  m.L = 0.15;
  C03.noVao(m, S4.furos[0], (w, h) => {
    const b = 0.03, p7 = e3 + 0.012;
    for (const s of [-1, 1]) {
      m.caixa("batente_in", [b, h - 2e-3, p7], [s * (w / 2 - b / 2 + 1e-3), h / 2, -p7 / 2 + 6e-3], { r: 3e-3, s: 3, L: 0.2 });
      m.caixa("batente", [0.05, h + 0.05, 0.014], [s * (w / 2 + 0.022), (h + 0.05) / 2, 7e-3], { r: 4e-3, s: 3, L: 0.2 });
    }
    m.caixa("batente_in", [w - 2 * b + 2e-3, b, p7], [0, h - b / 2, -p7 / 2 + 6e-3], { r: 3e-3, s: 3 });
    m.caixa("batente", [w - 4e-3, 0.05, 0.014], [0, h + 0.025, 7e-3], { r: 4e-3, s: 3 });
    for (const s of [-1, 1]) m.caixa("batente", [0.012, h - 0.03, 0.02], [s * (w / 2 - b - 4e-3), (h - 0.03) / 2, -0.06], { r: 2e-3, gi: false });
    m.caixa("granito_s", [w, 0.014, e3 + 0.03], [0, 4e-3, -e3 / 2], { r: 2e-3 });
  });
  C03.noVao(m, S4.furos[1], (w, h) => {
    C03.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w + 0.03, 0.022, e3 + 0.03], [0, 0, -e3 / 2 + 0.013], { r: 4e-3, s: 3 });
  });
  return fechaCom(m, { cal: { cor: "#dcdad6", rug: 0.9, det: "pintura", detA: 0.6 }, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 } });
}
var casca3 = { ...C03, vaos: vaos3, piso: (mat) => C03.piso(mat || PISO) };
function basculante2(cor3) {
  const m = new Molde("bas"), w = S4.J.b - S4.J.a - 6e-3, h = S4.J.y1 - S4.J.y0 - 0.028, A4 = "alu", n = 2, b = 0.02, y0 = 0.022, ph = (h - 0.012) / n;
  for (const s of [-1, 1]) m.caixa(A4, [b, h, 0.042], [s * (w / 2 - b / 2), y0 + h / 2, 0], { r: 25e-4, s: 3, L: 0.12 });
  for (const y of [y0 + b / 2, y0 + h - b / 2]) m.caixa(A4, [w - 2 * b + 2e-3, b, 0.042], [0, y, 0], { r: 25e-4, s: 3, L: 0.12 });
  for (let i = 0; i < n; i++) {
    const y = y0 + b * 0.6 + ph * (i + 0.5) - 4e-3;
    m.no("v" + i, [0, y, 0], () => m.em(0, -y, 0, () => {
      const H22 = ph / 2 - 4e-3, ww = w - 2 * b - 0.012;
      for (const q of [-1, 1]) m.caixa(A4, [ww, 0.016, 0.018], [0, y + q * (H22 - 8e-3), 0], { r: 2e-3, s: 3, gi: false });
      for (const q of [-1, 1]) m.caixa(A4, [0.013, 2 * H22, 0.0165], [q * (ww / 2 - 66e-4), y, 0], { r: 2e-3, s: 3, gi: false });
      const gw = ww - 0.022, gh = 2 * H22 - 0.026, k = Math.round(gw / 0.017);
      m.superficie("can", (u, v) => [(u - 0.5) * gw, y + (v - 0.5) * gh, 28e-4 * Math.abs(Math.sin(u * k * PI6))], { nu: k * 12, nv: 1, gi: false, esc: [gw, gh] });
      m.superficie("__vid", (u, v) => [(u - 0.5) * gw, y + (v - 0.5) * gh, 0], { nu: 2, nv: 1, gu: 3, gv: 2, dupla: true });
      for (const q of [-1, 1]) m.em(q * (ww / 2 + 3e-3), y, 0, () => m.cilindro(A4, 45e-4, 0.01, { gi: false, seg: 16, y: -5e-3 }), [0, 0, PI6 / 2]);
    }));
  }
  m.caixa(A4, [0.011, h * 0.82, 35e-4], [w / 2 - b - 4e-3, y0 + h * 0.49, 0.026], { r: 1e-3, gi: false });
  m.no("alav", [w / 2 - b - 4e-3, y0 + h * 0.3, 0.028], () => {
    m.caixa(A4, [0.015, 0.12, 6e-3], [0, -0.05, 6e-3], { r: 2e-3, s: 3, gi: false });
    m.em(0, -0.108, 0.01, () => m.esfera(A4, 9e-3, { seg: 20, gi: false }));
  });
  return feito(m, { alu: cor3 ? { cor: cor3, rug: 0.5, det: "plastico", detE: 0.012, f0: 0.05 } : { cor: "#b4b5b6", rug: 0.46, met: 1, det: "escovado", detA: 0.6 }, can: { cor: "#b9c4c8", rug: 0.1, vidro: 1, op: 0.38, dupla: 1 } });
}
var wP3 = S4.C.b - S4.C.a;
var hP2 = S4.C.h;
var PORTASB = { ...PORTAS, ...Object.fromEntries(["canelado", "grade"].map((k) => [k, { ...PORTAS[k], txt: k === "grade" ? "Só com película leitosa: vidro claro não dá privacidade num banheiro." : PORTAS[k].txt + " Bom aqui: leva luz e embaça a vista." }])) };
var aberturas3 = (cena) => new AberturasLivre(cena, [
  { k: "bas", vento: 0.3, w0: 6, pecas: { bas: { faz: (M2) => basculante2(M2.c), pos: [(S4.J.a + S4.J.b) / 2, S4.J.y0, -0.085], rot: 0 } }, itens: ["bas"], move: (v, g) => {
    const it = g("bas");
    if (!it?.nos) return;
    for (let i = 0; i < 2; i++) if (it.nos["v" + i]) it.nos["v" + i].rotation.x = -v * 1 * (i ? 1 : 0.12);
    if (it.nos.alav) it.nos.alav.rotation.x = -0.5 + v * 1.3;
  } },
  { k: "PB", vento: 0.2, pecas: { pbf: { faz: (M2) => (PORTASB[M2.o] || PORTASB.atual).faz({ w: wP3, h: hP2 - 0.03, c: M2.c, ban: 1 }), pos: [W5 + 4e-3, 0, S4.C.b - 0.026], rot: PI6 / 2 } }, itens: ["pbf"], move: (v, g) => {
    const b = g("pbf");
    if (b) b.g.rotation.y = PI6 / 2 + v * 1.6;
  } }
]);
var sala3 = () => salaDe(S4);
function lavanderia2() {
  const m = new Molde("lav");
  m.L = 0.3;
  const x0 = 0.242, x1 = 1.842, z1 = -e3 - 0.012, z0 = -1.83, h = 2.75, A4 = { azl: { ...MAT.azulejo }, esc: { cor: "#45474b", rug: 0.9, det: "pintura" }, pis: { ...MAT.piso, planar: 0 }, tan: { cor: "#e6e4de", rug: 0.25, det: "polido" } };
  m.face("pis", [x0, 0, z1], [x1 - x0, 0, 0], [0, 0, z0 - z1], {});
  m.face("esc", [x0, h, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], {});
  m.face("azl", [x0, 0, z0], [x1 - x0, 0, 0], [0, 1.5, 0], { uv: [0, 0] });
  m.face("esc", [x0, 1.5, z0], [x1 - x0, 0, 0], [0, h - 1.5, 0], {});
  for (const [x, s] of [[x0, 1], [x1, -1]]) {
    m.face("azl", s > 0 ? [x, 0, z1] : [x, 0, z0], [0, 0, s > 0 ? z0 - z1 : z1 - z0], [0, 1.5, 0], {});
    m.face("esc", s > 0 ? [x, 1.5, z1] : [x, 1.5, z0], [0, 0, s > 0 ? z0 - z1 : z1 - z0], [0, h - 1.5, 0], {});
  }
  m.caixa("tan", [0.55, 0.3, 0.5], [1.1, 0.75, z0 + 0.27], { r: 0.03, s: 4 });
  m.luz({ tipo: 0, g: 7, p: [1, h - 0.03, -0.95], u: [0.45, 0, 0], v: [0, 0, 0.35], n: [0, -1, 0], c: [0.9, 0.95, 1.05], area: 0.63, r: 0.01 });
  return fechaCom(m, A4);
}
var T4 = criaTeto(S4);
var R = 0.12;
var A3 = criaTetos({ ...S4, H: S4.H - R, HL: S4.H });
var hoje2 = (l, lm) => ({ c } = {}) => {
  const m = new Molde("teto");
  T4.plano(m, "gesso", 0, 0, W5, D6, H3);
  T4.luzQuadrada(m, S4.luz.x, S4.luz.z, l, lm, { emb: false });
  return fechaCom(m, c ? { gesso: { ...MAT.gesso, cor: c } } : { gesso: { ...MAT.gesso, cor: "#dcdbd7" } });
};
var TETOS4 = { atual: { nome: "Como está hoje", txt: "Laje lisa com um painel de LED quadrado, luz fria.", rebaixo: 0, luzes: [{ x: S4.luz.x, z: S4.luz.z, lm: 1800, K: 6e3, g: 0 }], f: hoje2(0.28, 1800) } };
for (const k of ["liso", "sanca_aberta", "tabica", "linhas", "quadro_luz", "ripado"]) if (A3[k]) TETOS4[k] = { ...A3[k], rebaixo: (A3[k].rebaixo || 0) + R - (k === "sanca_aberta" ? R : 0) };
TETOS4.liso.nome = "Gesso liso com luz central";
TETOS4.liso.txt = "Use placa verde, resistente à umidade: gesso comum mofa em cima do box.";

// v2/js/banheiro/novas.js
var L = () => import("./loucas.js");
var PI7 = Math.PI;
var E4 = PI7 / 2;
var W6 = S4.W;
var D7 = S4.D;
var CAT4 = {};
var CATS4 = [{ id: "gabinete", nome: "Pias e gabinetes" }, { id: "espelho", nome: "Espelhos" }, { id: "bacia", nome: "Vasos" }, { id: "box", nome: "Box" }, { id: "chuveiro", nome: "Chuveiros" }, { id: "guarda", nome: "Armários e nichos" }, { id: "metal", nome: "Metais e lixeira" }, { id: "tapete", nome: "Tapetes" }, { id: "luz", nome: "Luz" }, { id: "decor", nome: "Decoração" }];
var p4 = (k, nome, cat, classe, dim, kg, apoio, txt, faz, o = {}) => {
  CAT4[k] = { nome, cat, classe, dim, kg, apoio, frente: 0, estilos: [], amb: ["banheiro"], txt, faz, circ: o.W || o.lm ? 8 : void 0, troca: cat, ...o };
};
var MT = [["Preto fosco", "#1a1b1c"], ["Cromado", "#d2d4d6"], ["Dourado escovado", "#b8935a"], ["Cobre", "#b87a5c"]].map(([n, c]) => ({ n, c }));
var CF3 = [["Branco", "#eceae5"], ["Off-white", "#ddd6c8"], ["Greige", "#b9ae9f"], ["Verde sálvia", "#8b9883"], ["Verde floresta", "#35483d"], ["Azul-petróleo", "#2f4a57"], ["Grafite", "#46494d"], ["Preto", "#1c1d1f"], ["Terracota", "#a9694b"], ["Carvalho", "#c8a77c"], ["Nogueira", "#70503a"]].map(([n, c]) => ({ n, c }));
var PD2 = { quartzo: "Quartzo branco", calacatta: "Calacatta", nero: "Pedra preta", cinza: "Cinza concreto", travertino: "Travertino", granilite: "Granilite", granito: "Granito escuro" };
var TOR = ["Abrir a torneira", "Fechar a torneira"];
var SAI2 = ["lavatorio", "limpeza"];
var gab = (k, nome, l, txt, o = {}, x = {}) => {
  const d = o.d || 0.42, h = o.h || 0.46, y0 = o.y0 ?? 0.4, y = y0 + h + 0.03, cw = Math.min(0.4, l - 0.2), q = (l - cw) / 2, dim = [l, y + 0.1, d];
  p4(k, nome, "gabinete", "lavatorio", dim, 18 + l * 40, "chao", txt, async (z = {}) => (await L()).gabinete({ l, ...o, cor: z.c || o.cor || "#eceae5", pedra: (z.pose || o.pedra || "quartzo").split("_")[0], mtl: { preto: "#1a1b1c", ouro: "#b8935a", cobre: "#b87a5c" }[(z.pose || "").split("_")[1]] || o.mtl || "#d2d4d6" }), { poses: Object.fromEntries(Object.entries(PD2).flatMap(([a, n]) => [[a, { dim, nome: n }], [a + "_preto", { dim, nome: n + ", torneira preta" }], [a + "_ouro", { dim, nome: n + ", torneira dourada" }], [a + "_cobre", { dim, nome: n + ", torneira cobre" }]])), duplas: { "": "Torneira cromada", preto: "Torneira preta", ouro: "Torneira dourada", cobre: "Torneira cobre" }, pose0: o.pedra || "quartzo", cores: CF3, liga: TOR, desl: true, agua: 1, led: o.led !== false && !o.pes, abrivel: "gavetas", caixas: [{ c: [0, y0 + h / 2 + 0.015, 0], d: [l, h + 0.03, d] }, { c: [0, y + 0.05, -d / 2 + 0.06], d: [0.08, 0.1, 0.12] }], tampos: [-1, 1].map((s) => ({ y: y + 2e-4, x: s * (l / 2 - q / 2), w: q, d: d - 0.03, z: 8e-3 })), toma: SAI2, frente: 0.5, lugares: [{ x: d / 2 + 2e-3, y: 0, z: D7 - 0.012 - l / 2, r: E4 }], precisa: { fixacao: "bucha" }, ...x });
};
gab("gab_68", "Gabinete de 68 cm, parede inteira", 0.68, "Vai do box até a parede: duas gavetas largas, cuba esculpida e fita de LED embaixo. Solto do chão, facilita a limpeza.");
gab("gab_68nicho", "Gabinete com nicho de toalhas", 0.68, "Duas gavetas e um nicho aberto de nogueira para toalha e papel.", { nicho: 0.2 });
gab("gab_60", "Gabinete de 60 cm", 0.6, "Deixa 8 cm de respiro ao lado do box. Cuba esculpida na própria pedra.");
gab("gab_60apoio", "Gabinete com cuba de apoio", 0.6, "A cuba fica por cima do tampo e a torneira é alta.", { cuba: "apoio", h: 0.36, y0: 0.4 });
gab("gab_50", "Gabinete compacto de 50 cm", 0.5, "Para quem quer passar folgado na porta. Fundo de 38 cm.", { d: 0.38 });
gab("gab_metal", "Bancada sobre estrutura de metal", 0.68, "Pedra apoiada em perfil preto, com uma gaveta. Leve e industrial.", { h: 0.2, y0: 0.62, gav: 1, pes: true, mtl: "#1a1b1c" }, {});
p4("lav_piso", "Cuba de piso redonda", "gabinete", "lavatorio", [0.4, 1.05, 0.4], 38, "chao", "Uma peça só de louça até o chão, com torneira de parede. Bonita, mas não guarda nada.", async (q = {}) => (await L()).lavatorioPiso({ cor: q.c }), { cores: [{ n: "Branca", c: "#f3f2ee" }, { n: "Preta", c: "#26272a" }, { n: "Argila", c: "#b9a48e" }, { n: "Sálvia", c: "#94a08c" }], liga: TOR, desl: true, agua: 1, caixas: [{ c: [0, 0.425, 0], d: [0.4, 0.85, 0.4] }], toma: SAI2, frente: 0.5, lugares: [{ x: 0.218, y: 0, z: 1.15, r: E4 }] });
var esp = (k, nome, dim, kg, txt, f, o = {}) => p4(k, nome, "espelho", "espelho", dim, kg, "parede", txt, f, { y0: 1.37 + dim[1] / 2 + 0.01, precisa: { fixacao: "bucha" }, toma: ["espelho"], lugares: [{ x: 0, y: 1.38 + dim[1] / 2, z: D7 - 0.012 - Math.max(dim[0], 0.6) / 2, r: E4, par: "esq" }], ...o });
esp("esp_led60", "Espelho com luz 60 × 80", [0.6, 0.8, 0.03], 9, "Luz de frente nos dois lados e halo atrás: não faz sombra no rosto.", async () => (await L()).espelhoRet({ w: 0.6, h: 0.8 }), { lm: 1100, K: 4e3, W: 18, troca: "espelho" });
esp("esp_led68", "Espelho com luz 68 × 90", [0.68, 0.9, 0.03], 12, "Da mesma largura do gabinete. Dobra o banheiro para quem entra.", async () => (await L()).espelhoRet({ w: 0.68, h: 0.9 }), { lm: 1300, K: 4e3, W: 20 });
esp("arm_esp60", "Armário com espelho 60 cm", [0.6, 0.72, 0.13], 14, "Duas portas espelhadas, três prateleiras e LED em cima e embaixo.", async (q = {}) => (await L()).armarioEspelho({ l: 0.6, cor: q.c || "#eceae5" }), { cores: CF3, lm: 800, K: 4e3, W: 12, abrivel: "portas", guarda: 1 });
esp("arm_esp68", "Armário com espelho 68 cm", [0.68, 0.72, 0.13], 16, "Some com escova, creme e remédio. Ocupa a parede toda acima da pia.", async (q = {}) => (await L()).armarioEspelho({ l: 0.68, cor: q.c || "#eceae5" }), { cores: CF3, lm: 900, K: 4e3, W: 13, abrivel: "portas", guarda: 1 });
esp("esp_moldura", "Espelho de moldura fina", [0.516, 0.816, 0.03], 8, "Moldura de 8 mm na cor dos metais.", async (q = {}) => (await L()).espelhoRet({ w: 0.5, h: 0.8, led: false, mtl: q.c || "#1a1b1c" }), { cores: MT });
var CB = [{ n: "Branco", c: "#f3f2ee" }, { n: "Preto fosco", c: "#26272a" }, { n: "Cinza", c: "#a3a5a6" }];
var bac = (k, n, dim, kg, txt, tipo, o = {}) => p4(k, n, "bacia", "bacia", dim, kg, "chao", txt, async (q = {}) => (await L()).bacia({ tipo, cor: q.c, mtl: q.c === "#26272a" ? "#1a1b1c" : "#d2d4d6" }), { cores: CB, abrivel: "tampa", liga: ["Dar descarga", "Descarga correndo"], pulso: 6, frente: 0.6, toma: ["bacia", "limpeza"], ...o });
bac("bacia_mono", "Vaso Deca monobloco", [0.366, 0.666, 0.61], 42, "Peça única, sem emenda entre caixa e bacia. Duplo acionamento de 3 e 6 litros.", "mono", { caixas: [{ c: [0, 0.215, 0], d: [0.366, 0.43, 0.6] }, { c: [0, 0.52, -0.235], d: [0.366, 0.3, 0.18] }], lugares: [{ x: 1.215, y: 0, z: 0.327, r: 0 }], tampos: [{ y: 0.6665, w: 0.35, d: 0.15, z: -0.235 }] });
bac("bacia_acop", "Vaso Deca com caixa acoplada reta", [0.38, 0.776, 0.61], 36, "Linhas retas e tampa que desce devagar. Troca direta pelo seu, sem obra.", "acoplado", { caixas: [{ c: [0, 0.215, 0], d: [0.366, 0.43, 0.6] }, { c: [0, 0.58, -0.235], d: [0.38, 0.4, 0.18] }], lugares: [{ x: 1.215, y: 0, z: 0.327, r: 0 }], tampos: [{ y: 0.7765, w: 0.36, d: 0.15, z: -0.235 }] });
bac("bacia_susp", "Vaso suspenso com caixa embutida", [0.4, 0.98, 0.545], 32, "Chão livre por baixo. A caixa entra num painel na parede, o que pede obra.", "suspenso", { caixas: [{ c: [0, 0.225, 0], d: [0.37, 0.33, 0.53] }, { c: [0, 0.55, -0.264], d: [0.4, 0.86, 0.012] }], lugares: [{ x: 1.215, y: 0, z: 0.272, r: 0 }], obra: 1 });
var FB = [{ c: [0, 0.98, 0.39], d: [0.8, 1.95, 0.05] }, { c: [0.4, 0.98, 0], d: [0.05, 1.95, 0.78] }];
var VI = { claro: "Vidro claro", fume: "Vidro fumê", canelado: "Vidro canelado" };
var bx = (k, n, txt, tipo, o = {}) => {
  const dim = [0.86, 1.99, 0.84];
  p4(k, n, "box", "box", dim, 46, "chao", txt, async (q = {}) => (await L()).boxNovo({ tipo, mtl: q.c || "#1a1b1c", vidro: q.pose || o.v || "claro" }), { poses: Object.fromEntries(Object.entries(VI).map(([a, b]) => [a, { dim, nome: b, caixas: o.cx || FB }])), pose0: o.v || "claro", cores: MT, caixas: o.cx || FB, abrivel: tipo === "walkin" ? void 0 : "box", toma: ["box", "limpeza"], lugares: [{ x: 0.4, y: 0, z: 0.39, r: 0 }] });
};
bx("box_canto", "Box de canto com roldana aparente", "Duas folhas correm e abrem 48 cm no canto. Vidro de 8 mm temperado.", "canto");
bx("box_curvo", "Box curvo", "Sem quina no caminho: ganha passagem entre a pia e o vaso.", "curvo", { cx: [{ c: [-0.24, 0.98, 0.39], d: [0.32, 1.95, 0.05] }, { c: [0.4, 0.98, -0.23], d: [0.05, 1.95, 0.32] }, { c: [0.17, 0.98, 0.17], d: [0.3, 1.95, 0.05] }] });
bx("box_pivo", "Box com porta de abrir", "Sem trilho em cima nem embaixo para juntar sujeira. A porta abre para fora.", "pivo");
bx("box_walkin", "Vidro fixo, sem porta", "Entrada livre de um lado. Precisa de caimento bom no piso.", "walkin", { cx: [{ c: [0, 0.98, 0.39], d: [0.8, 1.95, 0.04] }] });
var ch = (k, n, dim, txt, tipo, o = {}) => p4(k, n, "chuveiro", "chuveiro", dim, 4, "parede", txt, async (q = {}) => (await L()).duchaNova({ tipo, mtl: q.c || "#1a1b1c" }), { cores: MT, liga: ["Abrir o chuveiro", "Fechar o chuveiro"], desl: true, agua: 1, y0: 2.05, toma: ["chuveiro"], lugares: [{ x: 0, y: 2.05, z: 0.36, r: E4, par: "esq" }], ...o });
ch("duc_eletr", "Ducha eletrônica quadrada", [0.215, 0.05, 0.37], "Controla a temperatura grau a grau. Entra na ligação que já existe.", "eletronica", { W: 5500, circ: 1, plug: 0 });
ch("duc_quad", "Chuveiro quadrado de 25 cm", [0.25, 0.06, 0.45], "Chuva larga. Não esquenta: pede aquecedor a gás ou boiler.", "quadrada", { frio: 1 });
ch("duc_coluna", "Coluna com ducha de mão", [0.32, 1.24, 0.42], "Chuveiro fixo e ducha de mão na mesma coluna. Pede água quente de aquecedor.", "coluna", { frio: 1, caixas: [{ c: [0, -0.45, 0.06], d: [0.3, 1.2, 0.1] }, { c: [0, 0.15, 0.3], d: [0.22, 0.06, 0.22] }], lugares: [{ x: 0, y: 2.05, z: 0.215, r: E4, par: "esq" }] });
p4("arm_alto", "Armário alto de 24 cm", "guarda", "torre", [0.24, 1.86, 0.293], 22, "chao", "Usa o vão entre o vaso e a parede, que hoje só tem o cesto de lixo.", async (q = {}) => (await L()).armarioAlto({ cor: q.c || "#eceae5" }), { cores: CF3, abrivel: "portas", guarda: 1, lm: 120, K: 3e3, W: 2, toma: ["lixeira"], lugares: [{ x: 1.547, y: 0, z: 0.148, r: 0 }], precisa: { fixacao: "antitombo" } });
p4("prat_vaso", "Prateleiras sobre o vaso", "guarda", "prateleira", [0.5, 0.42, 0.14], 6, "parede", "Duas tábuas embaixo da janela, com toalha e papel à mão.", async (q = {}) => (await L()).prateleiras({ l: 0.5, mad: q.c === "#eceae5" ? "branco" : q.c === "#c8a77c" ? "carvalho" : "nogueira" }), { cores: CF3.filter((c) => /Nog|Carv|Bran/.test(c.n)).reverse(), guarda: 1, y0: 1.24, tampos: [], lugares: [{ x: 1.155, y: 1.24, z: 0, r: 0, par: "fun" }], precisa: { fixacao: "bucha" } });
p4("nicho_box", "Nicho iluminado do box", "guarda", "nicho", [0.6, 0.3, 0.09], 8, "parede", "Xampu e sabonete fora do chão. LED protegido contra água (IP65).", async (q = {}) => (await L()).nichoLed({ pedra: q.pose || "quartzo" }), { poses: Object.fromEntries(Object.entries(PD2).map(([a, n]) => [a, { dim: [0.6, 0.3, 0.09], nome: n }])), pose0: "quartzo", guarda: 1, lm: 260, K: 3e3, W: 4, y0: 1.3, tampos: [], toma: ["organizador", "decor", "espelho"], lugares: [{ x: 0.4, y: 1.3, z: 0, r: 0, par: "fun" }] });
p4("cesto", "Cesto de roupa", "guarda", "cesto", [0.356, 0.52, 0.266], 1.6, "chao", "Roupa suja sai do chão. Fibra trançada com saco de algodão.", async (q = {}) => (await L()).cestoRoupa(q.c ? { cor: q.c } : {}), { cores: [{ n: "Natural", c: "#c9b28c" }, { n: "Cinza", c: "#8d8c89" }, { n: "Preto", c: "#2a2a2b" }], guarda: 1, toma: ["lixeira", "limpeza"] });
p4("banquinho", "Banquinho de carvalho", "guarda", "banqueta", [0.34, 0.42, 0.26], 4, "chao", "Apoio para a toalha limpa ou para sentar.", async () => (await L()).banquinho(), { tampos: [] });
var me2 = (k, n, dim, txt, f, o = {}) => p4(k, n, "metal", "metal", dim, 1, "parede", txt, async (q = {}) => f(await L(), q.c || "#1a1b1c"), { cores: MT, ...o });
me2("toalheiro", "Toalheiro com toalha", [0.5, 0.5, 0.085], "Na parede lisa, fora do giro da porta.", (l, c) => l.toalheiro({ mtl: c }), { y0: 1.3, caixas: [{ c: [0, -0.22, 0.042], d: [0.5, 0.5, 0.085] }], lugares: [{ x: 0.76, y: 1.42, z: D7, r: PI7, par: "tras" }] });
me2("termico", "Toalheiro aquecido", [0.45, 0.82, 0.09], "Toalha seca e quente. 127 V, 80 W.", (l, c) => l.toalheiroTermico({ mtl: c }), { y0: 1.25, W: 80, plug: 10, bocas: 1, cabo: 1, lugares: [{ x: 0.76, y: 1.22, z: D7, r: PI7, par: "tras" }] });
me2("pap_nova", "Papeleira com prateleira", [0.17, 0.16, 0.11], "Apoio em cima para o celular.", (l, c) => l.papeleiraNova({ mtl: c }), { y0: 0.68, lugares: [{ x: W6, y: 0.7, z: 0.42, r: -E4, par: "dir" }] });
me2("duchinha", "Ducha higiênica reta", [0.06, 0.5, 0.09], "Mesmo ponto de água da sua.", (l, c) => l.duchinha({ mtl: c }), { y0: 0.62, caixas: [{ c: [0, -0.1, 0.045], d: [0.06, 0.5, 0.09] }], lugares: [{ x: 0.93, y: 0.62, z: 0, r: 0, par: "fun" }] });
me2("ganchos_b", "Dois ganchos", [0.13, 0.04, 0.05], "Roupão e toalha de rosto.", (l, c) => l.ganchos({ mtl: c }), { y0: 1.7 });
p4("lix_pedal", "Lixeira de pedal", "metal", "lixeira", [0.174, 0.3, 0.21], 1.4, "chao", "Tampa que abre com o pé e saco escondido.", async (q = {}) => (await L()).lixeiraPedal({ cor: q.c || "#1a1b1c" }), { cores: MT, abrivel: "tampa", lugares: [{ x: 1.545, y: 0, z: 0.13, r: 0 }, { x: 1.56, y: 0, z: 0.42, r: -E4 }] });
p4("kit_pia", "Bandeja da pia", "metal", "decor", [0.21, 0.21, 0.085], 0.9, "mesa", "Sabonete, escovas e uma suculenta numa bandeja só.", async (q = {}) => (await L()).kitPia(q.c ? { mtl: q.c } : {}), { cores: MT });
var U = () => import("./utilidades.js");
p4("toalheiro_term", "Toalheiro elétrico aquecido", "metal", "toalheiro", [0.45, 0.5, 0.09], 2.1, "parede", "Seca e esquenta a toalha enquanto você toma banho. Consome como uma lâmpada antiga: 60 W.", async (q = {}) => (await U()).toalheiroTermico(q.c ? { mtl: q.c } : {}), { cores: [{ n: "Inox polido", c: "#c3c6c9" }, { n: "Preto fosco", c: "#1a1b1c" }, { n: "Dourado", c: "#b8935a" }], y0: 1.42, W: 60, plug: 10, bocas: 1, cabo: 1.2, troca: "toalheiro", lugares: [{ x: 0.76, y: 1.42, z: D7, r: PI7, par: "tras" }] });
p4("sabonete_auto", "Saboneteira automática", "metal", "decor", [0.076, 0.187, 0.127], 0.45, "mesa", "A mão chega, a espuma sai. Funciona com pilha.", async (q = {}) => (await U()).sabonete(q.c ? { cor: q.c } : {}), { cores: [{ n: "Branca", c: "#eceae5" }, { n: "Preta", c: "#1b1c1e" }, { n: "Sálvia", c: "#93a18f" }], pilha: true });
p4("pasta_auto", "Dispenser de pasta com luz UV", "metal", "decor", [0.205, 0.2, 0.068], 0.7, "parede", "Solta a pasta na medida e guarda as escovas fechadas, longe do vaso.", async (q = {}) => (await U()).pastaAuto(q.c ? { cor: q.c } : {}), { cores: [{ n: "Branco", c: "#eceae5" }, { n: "Preto", c: "#1b1c1e" }], y0: 1.3, pilha: true });
p4("balanca", "Balança de vidro digital", "metal", "balanca", [0.28, 0.024, 0.28], 1.6, "chao", "Vidro temperado e visor aceso. Guarde encostada quando não usar.", async (q = {}) => (await U()).balanca(q.c ? { cor: q.c } : {}), { cores: [{ n: "Preta", c: "#101215" }, { n: "Branca", c: "#e4e6e6" }], pilha: true, lugares: [{ x: 0.95, y: 0, z: 1.32, r: PI7 }, { x: 0.72, y: 0, z: 1.1, r: E4 }] });
var TC = [{ n: "Areia", c: "#8f8a80" }, { n: "Grafite", c: "#46484c" }, { n: "Verde", c: "#6b7a66" }, { n: "Terracota", c: "#a3694c" }, { n: "Off-white", c: "#cfc8ba" }];
p4("tap_felpa", "Tapete felpudo canelado", "tapete", "tapete", [0.6, 0.02, 0.42], 0.8, "tapete", "Seca o pé e vai na máquina. Use com base antiderrapante.", async (q = {}) => (await L()).tapeteBanho({ cor: q.c || "#8f8a80" }), { cores: TC, lugares: [{ x: 0.72, y: 0, z: 1.1, r: E4 }] });
p4("tap_ripa", "Deck de nogueira", "tapete", "tapete", [0.6, 0.026, 0.42], 3, "tapete", "Madeira tratada em ripas: a água escorre por baixo.", async () => (await L()).tapeteBanho({ tipo: "madeira" }), { lugares: [{ x: 0.74, y: 0, z: 1.1, r: E4 }] });
for (const k of ["plafon_redondo", "plafon_quadrado", "spot_sobrepor", "pend_globo", "pend_cilindro", "aran_disco", "aran_barra", "aran_globo", "esp_led", "esp_pilula", "esp_organico", "planta_jiboia", "planta_mesa", "vela"]) if (CAT[k]) {
  const c = CAT[k], e5 = /^esp/.test(k);
  CAT4[k] = { ...c, amb: ["banheiro"], cat: e5 ? "espelho" : /planta|vela/.test(k) ? "decor" : "luz", troca: e5 ? "espelho" : c.troca, ...e5 ? { y0: 1.38 + c.dim[1] / 2, toma: ["espelho"], lugares: [{ x: 0, y: Math.min(1.38 + c.dim[1] / 2, 1.9), z: 1.16, r: E4, par: "esq" }] } : {} };
}

// v2/js/lavanderia/planta.js
var PI8 = Math.PI;
var S5 = {
  W: 1.6,
  D: 1.55,
  H: 2.75,
  HL: 2.75,
  e: 0.132,
  corte: 1.55,
  desl: [-1.56, -2.92],
  semRodape: ["fun", "dir", "tras", "esq"],
  guarn: 0,
  mold: [0.03, 0.04],
  luz: { x: 1.05, z: 0.98, l: 0.28, giro: 0 },
  A: { a: 0.028, b: 0.728, h: 2.1 },
  J: { a: 0.638, b: 1.198, y0: 1.55, y1: 2.1 },
  CL: { x0: 0, x1: 1.16, z0: 0, z1: 0.52 },
  M: { w: 0.62, d: 0.6, h: 0.92, e: 0.115 },
  furos: [{ id: "A", parede: "dir", a: 0.028, b: 0.728, y0: 0, y1: 2.1 }, { id: "J", parede: "tras", a: 0.638, b: 1.198, y0: 1.55, y1: 2.1 }]
};
var TOMADAS4 = [{ id: "maquina", nome: "tomada da máquina de lavar", parede: "tras", x: 0.98, y: 0.72, z: S5.D, bocas: 1, ok: true, circ: "7", disj: 20 }];
var C04 = criaCasca(S5);
var { W: W7, D: D8, H: H4, e: e4 } = S5;
var ESCURA = { tex: "lav_escura", esc: [1.05, 0.72], cor: "#ffffff", rug: 0.86, nor: 1.1, f0: 0.045, suj: 0.1 };
var AZL = { ...AZULEJO2, tex: "flor" };
var ALVO = { cor: "#cfccc4", rug: 0.92, det: "cimento", detA: 0.6 };
var PISO2 = { ...MAT.piso, cor: "#ffffff", nor: 0.5, suj: 0.3 };
function vaos4() {
  const m = new Molde("vaos");
  m.L = 0.15;
  C04.noVao(m, S5.furos[0], (w, h) => {
    C04.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w, 0.014, e4 + 0.01], [0, 4e-3, -e4 / 2], { r: 2e-3 });
    for (const s of [-1, 1]) m.caixa("alu", [0.024, h - 0.012, 0.052], [s * (w / 2 - 0.013), h / 2 + 4e-3, -e4 + 0.034], { r: 2e-3, s: 3, L: 0.2 });
    m.caixa("alu", [w - 0.05, 0.024, 0.052], [0, h - 0.014, -e4 + 0.034], { r: 2e-3, s: 3 });
  });
  C04.noVao(m, S5.furos[1], (w, h) => {
    C04.requadro(m, w, h, { par: "cal" });
    m.caixa("granito_s", [w + 0.05, 0.022, e4 + 0.034], [0, 0, -e4 / 2 + 0.017], { r: 4e-3, s: 3 });
  });
  return fechaCom(m, { cal: { cor: "#8f8c86", rug: 0.93, det: "cimento", detA: 0.7 }, alu: { cor: "#b6b8b9", rug: 0.44, met: 1, det: "escovado", detA: 0.5 }, granito_s: { tex: "dono_granito", esc: [0.6, 0.6], rug: 1, f0: 0.05, det: "polido", detA: 0.15 } });
}
var casca4 = { ...C04, vaos: vaos4, piso: (mat) => C04.piso(mat || PISO2) };
var wA2 = S5.A.b - S5.A.a;
var aberturas4 = (cena) => new AberturasLivre(cena, [
  { k: "PL", vento: 0.2, pecas: { plf: { faz: (M2) => (PORTASQ[M2.o] || PORTASQ.atual).faz({ w: wA2, h: S5.A.h - 0.03, c: M2.c }), pos: [W7 + e4 - 4e-3, 0, S5.A.b], rot: Math.PI / 2 } }, itens: ["plf"], move: (v, g) => {
    const b = g("plf");
    if (b) b.g.rotation.y = Math.PI / 2 + v * 1.5;
  } },
  { k: "bas", vento: 0.2, w0: 6, pecas: { bas: { faz: (M2) => basculante2(M2.c), pos: [(S5.J.a + S5.J.b) / 2, S5.J.y0, D8 + 0.05], rot: 0 } }, itens: ["bas"], move: (v, g) => {
    const it = g("bas");
    if (!it?.nos) return;
    for (let i = 0; i < 2; i++) if (it.nos["v" + i]) it.nos["v" + i].rotation.x = -v * 1 * (i ? 1 : 0.12);
    if (it.nos.alav) it.nos.alav.rotation.x = -0.5 + v * 1.3;
  } }
]);
function quarto() {
  const m = new Molde("viq");
  m.L = 0.35;
  const x0 = W7 + e4, x1 = x0 + 2.96, z0 = -0.112, z1 = z0 + 2.9, h = 2.55;
  m.face("piso", [x0, 0, z1], [2.96, 0, 0], [0, 0, -2.9], {});
  m.face("par", [x0, h, z0], [2.96, 0, 0], [0, 0, 2.9], {});
  m.face("azf", [x0, 0, z0], [2.96, 0, 0], [0, h, 0], { uv: [0, 0] });
  m.face("azd", [x1, 0, z0], [0, 0, 2.9], [0, h, 0], { uv: [0, 0] });
  m.face("par", [x1, 0, z1], [-2.96, 0, 0], [0, h, 0], {});
  m.face("par", [x0 + 2e-3, 0, z1], [0, 0, -(z1 - S5.A.b)], [0, h, 0], {});
  m.face("par", [x0 + 2e-3, S5.A.h, S5.A.b], [0, 0, S5.A.a - S5.A.b], [0, h - S5.A.h, 0], {});
  m.caixa("par", [0.35, 0.085, 2.89], [x1 - 0.175, 2.037, z0 + 1.45], { L: 0.3 });
  m.caixa("par", [0.35, 0.085, 2.89], [x1 - 0.175, 1.622, z0 + 1.45], { L: 0.3 });
  m.caixa("mad", [2.2, 0.34, 1.4], [x0 + 1.845, 0.2, z0 + 0.785], { r: 0.01, L: 0.3 });
  m.caixa("col", [2.1, 0.2, 1.34], [x0 + 1.845, 0.44, z0 + 0.785], { r: 0.05, s: 4, L: 0.25 });
  m.luz({ tipo: 0, g: 7, p: [x0 + 1.48, h - 0.02, z0 + 1.45], u: [0.3, 0, 0], v: [0, 0, 0.3], n: [0, -1, 0], c: [3.4, 3.5, 3.7], area: 0.36, r: 0.01 });
  return fechaCom(m, { piso: { ...MAT.piso, planar: 0 }, par: { cor: "#d8d6d0", rug: 0.9 }, azf: { tex: "azul_fun", esc: [2.87, 2.5], cor: "#d3d4d8", rug: 1 }, azd: { tex: "azul_dir", esc: [2.9, 2.55], cor: "#d3d4d8", rug: 1 }, mad: { cor: "#4a2c20", rug: 0.6 }, col: { tex: "cama_dono", esc: [2, 1.36], cor: "#ece6da", rug: 0.95 } });
}
function banheiro() {
  const m = new Molde("vib");
  m.L = 0.3;
  const z = D8 + e4 + 4e-3;
  m.face("azl", [2, 0.8, z + 1.52], [-1.67, 0, 0], [0, 1.7, 0], { uv: [0, 0] });
  m.face("azl", [0.24, 0.8, z + 1.52], [0, 0, -1.52], [0, 1.7, 0], {});
  m.face("azl", [1.91, 0.8, z], [0, 0, 1.52], [0, 1.7, 0], {});
  m.face("gs", [0.24, 2.5, z], [1.67, 0, 0], [0, 0, 1.52], {});
  m.luz({ tipo: 0, g: 7, p: [1.1, 2.48, z + 0.8], u: [0.12, 0, 0], v: [0, 0, 0.12], n: [0, -1, 0], c: [0.5, 0.52, 0.56], area: 0.06, r: 0.01 });
  return fechaCom(m, { azl: { ...AZL }, gs: { cor: "#d6d5d1", rug: 0.9 } });
}
function claraboia(m, y, novo = false) {
  const { x0, x1, z0, z1 } = S5.CL, t = 0.14, Y = H4 + t, b = novo ? "gesso" : "borda";
  for (const [o, u] of [[[x0, y, z1], [x1 - x0, 0, 0]]]) m.face(b, o, u, [0, Y - y, 0], { L: 0.12 });
  m.face(b, [x1, y, z0], [0, 0, z1 - z0], [0, Y - y, 0], { L: 0.12 });
  m.face(b, [x1, y, z0 + 5e-4], [x0 - x1, 0, 0], [0, Y - y, 0], { L: 0.12, fl: 1 });
  m.face(b, [x0 + 5e-4, y, z1], [0, 0, z0 - z1], [0, Y - y, 0], { L: 0.12 });
  if (novo) {
    m.face("vidroc", [x0, Y + 0.01, z0], [x1 - x0, 0, 0], [0, 0, z1 - z0], { L: 0.3 });
    for (const x of [x0 + 0.02, (x0 + x1) / 2, x1 - 0.02]) m.caixa("perf", [0.035, 0.045, z1 - z0], [x, Y + 0.02, (z0 + z1) / 2], { r: 3e-3 });
    for (const z of [z0 + 0.018, z1 - 0.018]) m.caixa("perf", [x1 - x0, 0.045, 0.035], [(x0 + x1) / 2, Y + 0.02, z], { r: 3e-3 });
    m.face("ceu", [x0 - 0.4, Y + 0.8, z0 - 0.3], [x1 - x0 + 0.8, 0, 0], [0, 0, z1 - z0 + 0.6], { L: 0.3 });
  } else {
    const X = x0 + 0.44, n = 0.177;
    m.superficie("telha", (u, v) => {
      const x = X + u * (x1 - X + 0.1), z = z0 - 0.1 + v * (z1 - z0 + 0.26);
      return [x, Y + 0.1 + 0.1 * u + 0.024 * Math.cos(x / n * 2 * PI8), z];
    }, { nu: 90, nv: 4, gu: 8, gv: 3, dupla: true, inv: true, esc: [1, 0.8] });
    m.superficie("fibro", (u, v) => {
      const x = X - 0.02 + u * (x1 - X + 0.16), z = z1 + 0.05 + v * 0.05;
      return [x, Y + 0.085 + 0.1 * u + 0.026 * Math.cos(x / n * 2 * PI8) - 4e-3 * v, z];
    }, { nu: 70, nv: 3, gu: 6, gv: 1, dupla: true, inv: true });
    m.caixa("mad", [x1 - X + 0.1, 0.055, 0.03], [(X + x1) / 2, Y + 0.035, z1 + 0.028], { r: 3e-3, s: 2, veio: "x" });
    m.face("ceu", [x0 - 0.6, Y + 0.75, z0 - 0.6], [X - x0 + 1.1, 0, 0], [0, 0, z1 - z0 + 1.2], { L: 0.3 });
  }
  m.luz({ tipo: 0, g: 7, p: [(x0 + x1) / 2, Y + 0.05, (z0 + z1) / 2], u: [(x1 - x0) / 2, 0, 0], v: [0, 0, (z1 - z0) / 2], n: [0, -1, 0], c: novo ? [8.2, 8.9, 9.8] : [7.2, 7.5, 7.6], area: (x1 - x0) * (z1 - z0), r: 0.01 });
}
var CEU = { cor: "#9cc0ee", rug: 1, emi: "#a9c9f2", emiI: 7.5, grupo: 7, dupla: 1 };
var VC = { cor: "#dfe9ec", rug: 0.12, vidro: 1, op: 0.18, dupla: 1 };
var hoje3 = () => {
  const m = new Molde("teto");
  const C = S5.CL;
  m.plano("esc", [0, H4, 0], [W7, 0, 0], [0, 0, D8], { res: 0.04, furos: [[C.x0, C.z0, C.x1, C.z1]], uvm: (p7) => [p7[0], p7[2]] });
  claraboia(m, H4);
  m.em(S5.luz.x + 0.38, H4 - 8e-4, S5.luz.z - 0.3, () => {
    m.superficie("reb", (u, v) => {
      const a = u * PI8 * 2, r = (0.034 + 0.03 * v) * (1 + 0.22 * ruido(u * 7, v, 4));
      return [Math.cos(a) * r, -12e-4 * (1 - v), Math.sin(a) * r];
    }, { nu: 40, nv: 2, gu: 4, gv: 1, ciclo: true, dupla: true, gi: false });
    m.superficie("furo", (u, v) => {
      const a = u * PI8 * 2, r = 0.036 * v * (1 + 0.18 * ruido(u * 7, 1, 4));
      return [Math.cos(a) * r, -4e-4, Math.sin(a) * r];
    }, { nu: 40, nv: 2, gu: 3, gv: 1, ciclo: true, dupla: true, gi: false });
  });
  return fechaCom(m, { esc: { ...ESCURA, cor: "#f0ece6" }, borda: ALVO, telha: { tex: "lav_telha", esc: [1, 0.8], cor: "#ffffff", rug: 0.6, nor: 0.8, emi: "#d9cba8", emiI: 2.6, grupo: 7, dupla: 1 }, fibro: { cor: "#4a4742", rug: 0.95, det: "cimento", dupla: 1 }, mad: { cor: "#3c2c20", rug: 0.85, det: "madeira" }, ceu: CEU, reb: { cor: "#cbbfa8", rug: 0.95 }, furo: { cor: "#1d1612", rug: 1 } });
};
var TETOS5 = { atual: { nome: "Como está hoje", txt: "Laje escura com um rasgo de claraboia: telha translúcida e um pedaço aberto para o céu. O ponto de luz está sem lâmpada.", rebaixo: 0, luzes: [], f: hoje3 } };
var claro = (nome, txt, lm, L3, o = {}) => ({ nome, txt, rebaixo: 0, luzes: L3.map(([x, z]) => ({ x, z, lm, K: 4e3, g: o.g ?? 0 })), f: ({ c } = {}) => {
  const m = new Molde("teto"), C = S5.CL;
  m.plano("gesso", [0, H4, 0], [W7, 0, 0], [0, 0, D8], { res: 0.04, furos: [[C.x0, C.z0, C.x1, C.z1]], uvm: (p7) => [p7[0], p7[2]] });
  claraboia(m, H4, true);
  const I = lm / PI8;
  for (const [x, z, l = 0.28, w = l] of L3) {
    m.caixa("perf", [l + 0.014, 0.012, w + 0.014], [x, H4 - 6e-3, z], { r: 2e-3, s: 3, gi: false });
    m.face("led", [x - l / 2, H4 - 0.0125, z - w / 2], [l, 0, 0], [0, 0, w], { gi: false });
    m.luz({ tipo: 0, g: 0, p: [x, H4 - 0.014, z], u: [l / 2, 0, 0], v: [0, 0, w / 2], n: [0, -1, 0], c: [I / (l * w), I / (l * w), I / (l * w)], area: l * w, r: 0.01 });
  }
  return fechaCom(m, { gesso: { ...MAT.gesso, cor: c || "#e4e2dd" }, perf: { cor: o.p || "#e8e8e6", rug: 0.45, det: "plastico" }, led: { cor: "#ffffff", rug: 0.6, emi: "#ffffff", emiI: 9, grupo: 0 }, ceu: CEU, vidroc: VC });
} });
TETOS5.painel = claro("Teto claro com painel de LED", "Laje lixada e pintada de branco, claraboia fechada com vidro e um painel de 28 cm.", 1800, [[1.05, 1.02]]);
TETOS5.dois = claro("Teto claro com dois painéis", "Um painel em cima do tanque e outro na bancada: não faz sombra na roupa.", 1e3, [[0.38, 1.08, 0.22], [1.18, 1.08, 0.22]]);
TETOS5.linha = claro("Teto claro com linha de luz", "Um perfil preto de 1,40 m por cima da bancada.", 1900, [[0.8, 1.18, 1.4, 0.03]], { p: "#17181a" });
TETOS5.escuro = { ...claro("Teto grafite com linha de luz", "Mantém o escuro que você já tem, agora liso, com vidro na claraboia.", 2100, [[0.8, 1.18, 1.4, 0.03]], { p: "#17181a" }) };
{
  const f = TETOS5.escuro.f;
  TETOS5.escuro.f = ({ c } = {}) => f({ c: c || "#3b3d41" });
}

// v2/js/lavanderia/novas.js
var L2 = () => import("./pecas.js");
var PI9 = Math.PI;
var E5 = PI9 / 2;
var { W: W8, D: D9, H: H5 } = S5;
var CAT5 = {};
var CATS5 = [{ id: "tanque", nome: "Tanques" }, { id: "maquina", nome: "Lava e seca" }, { id: "varal", nome: "Varais" }, { id: "mureta", nome: "Poço de luz" }, { id: "movel", nome: "Bancada e armários" }, { id: "luz", nome: "Luz" }, { id: "decor", nome: "Decoração" }];
var p5 = (k, nome, cat, classe, dim, kg, apoio, txt, faz, o = {}) => {
  CAT5[k] = { nome, cat, classe, dim, kg, apoio, frente: 0, estilos: [], amb: ["lavanderia"], txt, faz, circ: o.W ? 7 : void 0, troca: cat, ...o };
};
var LOU = [{ n: "Branco", c: "#f1efe9" }, { n: "Preto fosco", c: "#26272a" }, { n: "Cinza", c: "#9c9ea0" }, { n: "Azul-petróleo", c: "#2f4a57" }, { n: "Verde sálvia", c: "#94a08c" }, { n: "Areia", c: "#cbbda6" }];
var TOR2 = ["Abrir a torneira", "Fechar a torneira"];
var TQ = (d) => [{ x: 0.3, y: 0, z: D9 - d / 2 - 2e-3, r: PI9 }];
var tq = (k, n, w, d, txt, o = {}, x = {}) => p5(k, n, "tanque", "tanque", [w, 0.86 + 0.33, d], o.gab ? 38 : 22, "chao", txt, async (q = {}) => (await L2()).tanque({ w, d, ...o, cor: q.c || "#f1efe9", mtl: q.pose === "preto" ? "#1a1b1c" : q.pose === "ouro" ? "#b8935a" : null }), { cores: LOU, poses: { cromo: { dim: [w, 1.19, d], nome: "Torneira cromada" }, preto: { dim: [w, 1.19, d], nome: "Torneira preta" }, ouro: { dim: [w, 1.19, d], nome: "Torneira dourada" } }, pose0: "cromo", liga: TOR2, agua: 1, frente: 0.55, caixas: o.gab ? [{ c: [0, 0.43, 0], d: [w, 0.86, d] }] : [{ c: [0, 0.73, 0], d: [w, 0.26, d] }, { c: [0, 0.3, -0.05], d: [0.21, 0.6, 0.19] }], lugares: TQ(d), toma: ["tanque"], ...x });
tq("tq_coluna", "Tanque de louça com coluna", 0.52, 0.44, "Do tamanho do seu, com louça nova. Seis cores e três torneiras.");
tq("tq_p", "Tanque compacto de 45 cm", 0.45, 0.38, "Libera 7 cm de passagem ao lado da máquina.");
tq("tq_gab", "Tanque com gabinete", 0.56, 0.46, "Fecha embaixo com duas portas: balde, sabão e panos somem de vista.", { gab: "#eceae5" }, { abrivel: "portas", guarda: 1 });
tq("tq_gabnog", "Tanque com gabinete grafite", 0.56, 0.46, "Gabinete escuro para lavanderia moderna.", { gab: "#3a3d41" }, { abrivel: "portas", guarda: 1 });
var mq = (k, M2, n, txt, cores) => p5(k, n, "maquina", "maquina", [0.6, 0.85, 0.58], 68, "chao", txt, async (q = {}) => (await L2()).lavaSeca({ marca: M2, cor: q.c || cores[0].c }), { cores, W: 1700, plug: 1, bocas: 1, cabo: 1.4, liga: ["Ligar a lavagem", "Parar a lavagem"], agua: 1, abrivel: "porta", frente: 0.45, som: "maquina", lugares: [{ x: 1.268, y: 0, z: D9 - 0.3, r: PI9 }], tampos: [{ y: 0.851, w: 0.56, d: 0.5 }], toma: ["maquina"] });
mq("ls_samsung", "samsung", "Lava e seca Samsung 11 kg", "Lava e seca no mesmo tambor: dispensa varal nos dias de chuva.", [{ n: "Branca", c: "#eceded" }, { n: "Inox escuro", c: "#4a4d51" }]);
mq("ls_lg", "lg", "Lava e seca LG 11 kg", "Motor direto no tambor: vibra menos em laje.", [{ n: "Branca", c: "#edeeee" }, { n: "Preta", c: "#232427" }]);
var CV = [{ n: "Preto", c: "#1a1b1c" }, { n: "Branco", c: "#e8e7e3" }];
p5("vr_teto", "Varal de teto com roupas", "varal", "varal", [1.2, 1.35, 0.5], 4, "teto", "Seis varas que descem uma a uma por cordinha. A roupa seca em cima e o chão fica livre.", async (q = {}) => (await L2()).varalTeto({ cor: q.c || "#1a1b1c" }), { cores: CV, lugares: [{ x: 0.93, y: H5, z: 0.86, r: 0 }], caixas: [{ c: [0, -0.03, 0], d: [1.2, 0.06, 0.5] }, { c: [0, -0.72, 0.06], d: [1, 1.24, 0.54] }] });
p5("vr_tetov", "Varal de teto recolhido", "varal", "varal", [1.2, 0.09, 0.5], 3, "teto", "O mesmo varal com as varas em cima.", async (q = {}) => (await L2()).varalTeto({ cor: q.c || "#1a1b1c", cheio: false, desce: 0.05 }), { cores: CV, lugares: [{ x: 0.93, y: H5, z: 0.86, r: 0 }] });
p5("vr_chao", "Varal de chão dobrável", "varal", "varal", [0.96, 0.95, 0.5], 2.5, "chao", "Menor que o seu e guarda fechado atrás da porta.", async () => (await L2()).varalX({ w: 0.96, d: 0.5, cheio: false }), { caixas: [{ c: [0, 0.86, 0], d: [0.96, 0.16, 0.5] }] });
var MR = [{ x: 0.317, y: 0, z: 0.307, r: 0 }];
var mr = (k, n, t, txt, cs, o = {}) => p5(k, n, "mureta", "mureta", [0.632, 0.95, 0.612], 300, "chao", txt, async (q = {}) => (await L2()).mureta({ tipo: t, cor: q.c || cs[0].c }), { cores: cs, lugares: MR, desl: false, tampos: [{ y: 0.951, w: 0.58, d: 0.54 }], toma: ["mureta"], ...o });
mr("mu_reves", "Mureta revestida com tampo", "tampo", "Fecha o poço com pedra e uma tampa de visita para o registro. Vira apoio de 60 cm.", [{ n: "Branco", c: "#e9e6df" }, { n: "Grafite", c: "#3b3d41" }, { n: "Sálvia", c: "#94a08c" }, { n: "Areia", c: "#cbbda6" }]);
mr("mu_arm", "Armário sobre o poço", "armario", "Porta de visita na frente e tampo de granito em cima. O registro continua acessível.", CF2, { abrivel: "porta" });
var PD3 = { quartzo: "Quartzo branco", granito: "Granito escuro", madeira: "Nogueira" };
p5("bc_maq", "Bancada sobre a máquina", "movel", "bancada", [0.7, 0.98, 0.62], 28, "chao", "Apoio para dobrar roupa na altura certa, com a máquina embaixo.", async (q = {}) => (await L2()).bancada({ pedra: q.pose || "quartzo" }), { poses: Object.fromEntries(Object.entries(PD3).map(([a, n]) => [a, { dim: [0.7, 0.98, 0.62], nome: n }])), pose0: "quartzo", caixas: [{ c: [0, 0.885, 0], d: [0.7, 0.03, 0.62] }, { c: [-0.341, 0.43, 0], d: [0.018, 0.86, 0.58] }, { c: [0.341, 0.43, 0], d: [0.018, 0.86, 0.58] }], lugares: [{ x: W8 - 0.352, y: 0, z: D9 - 0.312, r: PI9 }], tampos: [{ y: 0.901, w: 0.66, d: 0.56 }] });
var ar = (k, n, w, h, nicho, txt) => p5(k, n, "movel", "aereo", [w, h, 0.34], 16 + w * 12, "parede", txt, async (q = {}) => (await L2()).armario({ w, h, nicho, cor: q.c || "#eceae5" }), { cores: CF2, centro: [0, h / 2, 0], y0: 1.7 + h / 2, abrivel: "portas", guarda: 1, lugares: [{ x: 0, y: 1.7 + h / 2, z: D9 - 0.02 - w / 2, r: E5, par: "esq" }] });
ar("ar_90", "Armário de cima 90 cm", 0.9, 0.6, false, "Duas portas acima do tanque, fora do alcance de criança.");
ar("ar_90n", "Armário com nicho para sabão", 0.9, 0.8, true, "O nicho aberto deixa o sabão à mão; o resto fica atrás das portas.");
ar("ar_60", "Armário de cima 60 cm", 0.6, 0.6, false, "Para a parede ao lado da porta.");
p5("ct_vime", "Cesto de roupa", "movel", "cesto", [0.4, 0.6, 0.4], 4, "chao", "Trançado com forro de algodão que sai para lavar.", async (q = {}) => (await L2()).cesto({ cor: q.c || "#c9b28c" }), { cores: [{ n: "Natural", c: "#c9b28c" }, { n: "Café", c: "#7a5a3e" }, { n: "Branco", c: "#e3ddd0" }] });
for (const k of ["aran_disco", "aran_barra", "plafon_redondo", "plafon_quadrado", "spot_sobrepor", "planta_jiboia", "planta_mesa", "planta_espada", "musgo", "relogio"]) if (CAT[k]) CAT5[k] = { ...CAT[k], lugares: void 0, cat: /^(aran|plaf|spot)/.test(k) ? "luz" : "decor", amb: ["lavanderia"], troca: /^(aran|plaf|spot)/.test(k) ? "luz" : "decor" };

// v2/js/banco/vivos.js
var Na = () => import("./natureza.js");
var Aq = () => import("./aquario.js");
var Co2 = () => import("./coifa_ilha.js");
var CAT6 = {};
var CATS6 = [{ id: "vivos", nome: "Aquários e plantas", icone: "planta" }];
var cor2 = (...L3) => L3.map((s) => {
  const i = s.lastIndexOf(" ");
  return { n: s.slice(0, i), c: s.slice(i + 1) };
});
var MOV = cor2("Azul-petróleo #2f4a57", "Grafite #46494d", "Preto #1c1d1f", "Branco #eceae5", "Nogueira #70503a", "Carvalho #c8a77c", "Verde floresta #35483d", "Off-white #ddd6c8");
var p6 = (k, nome, classe, dim, kg, apoio, txt, faz, o = {}) => {
  CAT6[k] = { nome, cat: "vivos", classe, dim, kg, apoio, frente: 0, estilos: [], amb: ["sala", "cozinha", "quarto"], txt, faz, ...o };
};
var aq = (k, nome, a, txt, x = {}) => {
  const mv = a.movel ?? 0.78, dim = [a.w + 0.02, +(mv + a.h).toFixed(3), a.d + 0.02];
  p6(k, nome, mv < 0.01 ? "decor" : "aquario", dim, Math.round(a.w * a.h * a.d * 1e3 + mv * 60), mv < 0.01 ? "mesa" : "chao", txt, async (q = {}) => (await Aq()).aquario({ ...a, ...q.c ? { cor: q.c } : {} }), { cores: mv < 0.01 ? void 0 : MOV, liga: ["Ligar a bomba e a luz", "Desligar a bomba e a luz"], lm: 900, W: 60, plug: 10, bocas: 1, cabo: 1.5, ...x });
};
aq("aqua_mar", "Aquário de recife, 1,50 m", { w: 1.5, h: 0.62, d: 0.45, tema: "mar" }, "Corais escaneados de verdade e peixes de água salgada: tang, palhaço, anthias e donzela. São 418 litros: o piso precisa aguentar cerca de 500 kg.");
aq("aqua_rio", "Aquário plantado, 1,20 m", { w: 1.2, h: 0.55, d: 0.42, tema: "doce" }, "Tronco, pedra e folhagem escaneados, com discos, neons e guppies.");
aq("aqua_ilha", "Aquário de recife que divide o ambiente", { w: 1.6, h: 0.7, d: 0.46, tema: "mar", dois: true }, "Vidro dos dois lados: quem cozinha e quem está no sofá veem os mesmos peixes. São 515 litros.");
aq("aqua_ilha_rio", "Aquário plantado que divide o ambiente", { w: 1.6, h: 0.7, d: 0.46, tema: "doce", dois: true }, "Uma floresta dentro da água, vista dos dois lados.");
aq("aqua_nicho", "Aquário de parede a parede, 1,28 m", { w: 1.28, h: 0.95, d: 0.55, movel: 0.7, tema: "mar" }, "Alto e fundo, para encher um nicho inteiro de recife.");
aq("aqua_nicho_rio", "Aquário plantado de parede a parede, 1,28 m", { w: 1.28, h: 0.95, d: 0.55, movel: 0.7, tema: "doce" }, "Alto e fundo, para encher um nicho inteiro de verde.");
aq("aqua_mesa", "Aquário pequeno para bancada", { w: 0.6, h: 0.36, d: 0.32, movel: 1e-4, tema: "doce", dois: true }, "Sessenta litros, com neons e plantas.");
for (const [k, w] of [["agua_100", 1], ["agua_130", 1.3]]) p6(k, `Cascata de pedra, ${String(w.toFixed(2)).replace(".", ",")} m`, "fonte", [w, 2.2, 0.32], Math.round(w * 110), "chao", "A água escorre pela pedra lascada até um leito de seixos com luz. A bomba fica no pé.", async (q = {}) => (await Na()).paredeAgua({ w, ...q.c ? { pedra: q.c } : {} }), { cores: cor2("Grafite #3a3d40", "Areia #b5a68c", "Preta #1d1f21"), liga: ["Abrir a cascata", "Fechar a cascata"], lm: 500, W: 45, plug: 10, bocas: 1, cabo: 1.5 });
for (const [k, w, h] of [["verde_160", 1.6, 2.2], ["verde_240", 2.4, 2.2]]) p6(k, `Parede verde, ${String(w.toFixed(2)).replace(".", ",")} m`, "jardim", [w, h, 0.24], Math.round(w * h * 32), "parede", "Samambaia, antúrio e folhagem em faixas, com luz de cima e irrigação por gotejo.", async (q = {}) => (await Na()).paredeVerde({ w, h, ...q.c ? { mold: q.c } : {} }), { y0: 1.22, cores: cor2("Preta #17181a", "Nogueira #5b4230", "Branca #e6e3dc"), lm: 600, W: 24, plug: 10, bocas: 1, cabo: 1.5 });
for (const [k, w] of [["canteiro_120", 1.2], ["canteiro_180", 1.8]]) p6(k, `Canteiro de plantas, ${String(w.toFixed(2)).replace(".", ",")} m`, "planta", [w, 0.8, 0.4], Math.round(w * 55), "chao", "Folhagens misturadas, seixos e luz rasante no pé. Divide sem fechar.", async (q = {}) => (await Na()).canteiro({ w, ...q.c ? { cor: q.c } : {} }), { cores: cor2("Grafite #46494d", "Concreto #9a978f", "Branco #e6e3dc", "Terracota #a9694b"), lm: 200, W: 8, plug: 10, bocas: 1, cabo: 1.5, caixas: [{ c: [0, 0.17, 0], d: [w, 0.34, 0.34] }] });
p6("oliveira", "Oliveira de vaso", "planta", [0.95, 1.95, 0.95], 38, "chao", "Tronco torcido e copa de folha prateada. Precisa de muita claridade.", async (q = {}) => (await Na()).oliveira(q.c ? { vaso: q.c } : {}), { cores: cor2("Areia #d8ccb4", "Terracota #a9694b", "Grafite #46494d"), caixas: [{ c: [0, 0.19, 0], d: [0.45, 0.38, 0.45] }, { c: [0, 1.5, 0], d: [0.7, 0.8, 0.7] }] });
p6("pachira", "Pachira, a árvore do dinheiro", "planta", [0.86, 1.9, 0.82], 34, "chao", "Escaneada de uma planta de verdade.", async (q = {}) => (await Na()).pachira(q.c ? { vaso: q.c } : {}), { cores: cor2("Concreto #8d8a84", "Branco #e6e3dc", "Grafite #46494d"), caixas: [{ c: [0, 0.18, 0], d: [0.42, 0.36, 0.42] }, { c: [0, 1.35, 0], d: [0.66, 1, 0.66] }] });
p6("jardim_susp", "Jardim suspenso com luz", "jardim", [1.4, 1, 0.42], 14, "teto", "Quadro de metal preso no teto, com folhagem caindo e luz em cima da bancada.", async (q = {}) => (await Na()).jardimSuspenso(q.c ? { cor: q.c } : {}), { cores: cor2("Preto #1b1c1e", "Branco #e6e3dc", "Dourado #b8935a"), lm: 1200, W: 18, K: 3e3, caixas: [{ c: [0, -0.62, 0], d: [1.4, 0.45, 0.36] }] });
p6("horta", "Horta de dentro de casa", "horta", [0.6, 1.8, 0.4], 58, "chao", "Quatro andares de verdura e tempero com luz própria e água que circula sozinha.", async (q = {}) => (await Na()).horta(q.c ? { cor: q.c } : {}), { cores: MOV, abrivel: "porta", lm: 900, W: 70, plug: 10, bocas: 1, cabo: 1.5, frente: 0.5 });
p6("adega", "Adega climatizada", "adega", [0.6, 1.8, 0.56], 82, "chao", "Quarenta e tantas garrafas deitadas em ripas de nogueira, com luz âmbar e porta de vidro.", async (q = {}) => (await Na()).adega(q.c ? { cor: q.c } : {}), { cores: MOV, abrivel: "porta", lm: 200, W: 130, plug: 10, bocas: 1, cabo: 1.5, frente: 0.5 });
p6("coifa_ilha", "Coifa de ilha", "coifa", [0.9, 0.8, 0.55], 19, "teto", "Desce do teto em cima do cooktop da ilha, com duas luzes.", async (q = {}) => (await Co2()).coifaIlha(q.c ? { cor: q.c } : {}), { cores: cor2("Preto #1b1c1e", "Branco #eceae5", "Cobre #a9694b"), lm: 500, W: 200, plug: 10, bocas: 1, cabo: 1 });
for (const [k, w] of [["painel_tv24", 2.4], ["painel_tv30", 3]]) p6(k, `Painel de TV planejado, ${String(w.toFixed(2)).replace(".", ",")} m`, "rack", [w, 2.35, 0.4], Math.round(w * 32), "chao", "Ripado com luz nas bordas e gaveteiro suspenso. A TV vai no vão liso do meio.", async (q = {}) => (await Na()).painelTV({ w, ...q.c ? { cor: q.c } : {} }), { cores: cor2("Carvalho #c8a77c", "Nogueira #70503a", "Preto #1c1d1f", "Greige #b9ae9f"), abrivel: "gavetas", centro: [0, 0, 0.2], lm: 400, W: 30, plug: 10, bocas: 1, cabo: 1.5, caixas: [{ c: [0, 0.39, 0.02], d: [w, 0.3, 0.36] }], tampos: [{ y: 0.54, z: 0.02, w: w - 0.04, d: 0.34 }] });
p6("sob_escada", "Armário planejado embaixo da escada", "armario", [3.06, 2.56, 0.04], 140, "chao", "Aproveita o vão inteiro: portas cortadas na inclinação, prateleiras por dentro e um nicho aceso para livros e vasos.", async (q = {}) => (await import("./sob_escada.js")).sobEscada(q.c ? { cor: q.c } : {}), { cat: "rack", cores: MOV, abrivel: "portas", lm: 200, W: 8, frente: 0.5, fixaGiro: 1, oculto: 1, caixas: [{ c: [0, 0.55, 0.012], d: [3, 1, 0.024] }] });

// v2/js/banco/sobmedida.js
var Ma2 = () => import("./marcenaria.js");
var Mq = () => import("./moveis.js");
var Lo = () => import("./loucas.js");
var lim = (v, a, b) => Math.max(a, Math.min(b, v));
var cm = (x) => Math.round(x * 100);
var mt = (x) => x.toFixed(2).replace(".", ",") + " m";
var nomeSem = (n) => n.replace(/(,| de)? ?\d+(,\d+)? ?(m|cm)\b/g, "").replace(/ de ponta a ponta|, parede inteira| de canto a canto/g, "").replace(/ no lugar da pia de hoje/, " da pia").replace(/\s+,/g, ",").trim();
function modulos(w, { fogo, gas, forno, lixo, aberto, seco, meio }) {
  const M2 = [], F2 = fogo === "cook" ? 0.6 : 0;
  let r = w - F2;
  const cuba = seco ? 0 : lim(r > 0.85 ? 0.72 : r, 0.45, 0.8);
  r -= cuba;
  const antes = [], dep = [];
  if (gas && r >= 0.4) {
    antes.push({ t: "gas", w: 0.42 });
    r -= 0.42;
  }
  if (aberto && r >= 0.4) {
    antes.push({ t: "aberto", w: 0.42 });
    r -= 0.42;
  }
  if (r >= 0.34) {
    antes.push({ t: "g3", w: Math.min(0.45, r) });
    r -= antes.at(-1).w;
  }
  if (lixo && r >= 0.3) {
    antes.push({ t: "lixo", w: 0.3 });
    r -= 0.3;
  }
  while (r >= 0.8) {
    dep.push({ t: dep.length % 2 ? "g2p" : "p2", w: 0.8 });
    r -= 0.8;
  }
  if (r >= 0.4) {
    dep.push({ t: r > 0.6 ? "p2" : "p1", w: r });
    r = 0;
  }
  const pia = cuba ? [{ t: "p2", w: cuba, cuba: 1 }] : [], L3 = [...antes, ...meio ? [] : pia, ...meio ? [] : dep.filter((_, i) => i % 2 === 0), ...F2 ? [{ t: forno ? "forno" : "g2p", w: F2, fogo: 1 }] : [], ...meio ? dep.filter((_, i) => i % 2 === 0) : [], ...meio ? pia : [], ...dep.filter((_, i) => i % 2 === 1)];
  if (r > 0.02) (L3.find((q) => q.cuba) || L3.at(-1)).w += r;
  let x = -w / 2;
  for (const m of L3) {
    m.x = x + m.w / 2;
    x += m.w;
    M2.push(m);
  }
  return M2;
}
function bancada(base, w, op = {}) {
  const l = +w.toFixed(3), d = base.dim[2], mods = modulos(l, op), c = mods.find((m) => m.cuba), f = mods.find((m) => m.fogo), cx2 = c ? c.x : null, cw = 0.45, y = 0.9002, a = -l / 2, b = cx2 - cw / 2, e5 = cx2 + cw / 2, z = l / 2, dim = [l, 0.9, d];
  return {
    ...base,
    nome: `${nomeSem(base.nome)}, ${mt(l)}`,
    dim,
    kg: 60 + l * 45,
    poses: base.poses && Object.fromEntries(Object.entries(base.poses).map(([k, v]) => [k, { ...v, dim }])),
    tampos: (c ? [{ y, x: (a + b) / 2, w: b - a, d: d - 0.02 }, { y, x: (e5 + z) / 2, w: z - e5, d: d - 0.02 }] : [{ y, w: l, d: d - 0.02 }]).filter((t) => t.w > 0.08),
    agua: !!c,
    cook: f ? [f.x, 0.012] : void 0,
    cubaX: cx2,
    medida: 1,
    txt: `Feita para esta parede: ${mt(l)} de ponta a ponta, com ${mods.length} módulos.`,
    faz: async (q = {}) => (await Ma2()).balcao({ l, d, cor: q.c || "#eceae5", pedra: q.pose || "quartzo", cubaX: cx2, ...op.aberto ? { cor2: "nogueira", pux: "perfil" } : {}, mods: mods.map(({ t, w: w2 }) => ({ t, w: w2 })) }),
    lugares: void 0
  };
}
function aereo(base, w, { coifa = null, vidro = false, micro = false, h = base.dim[1] } = {}) {
  const l = +w.toFixed(3), d = base.dim[2], mods = [];
  const enche = (L3) => {
    const R2 = [];
    let r = L3;
    while (r > 1) {
      R2.push({ t: "p2", w: 0.75 });
      r -= 0.75;
    }
    if (r > 0.05) R2.push({ t: r > 0.45 ? "p2" : "p1", w: r });
    return R2;
  };
  if (coifa != null) {
    const a = lim(coifa - 0.3, -l / 2, l / 2 - 0.6);
    mods.push(...enche(a + l / 2), { t: "coifa", w: 0.6 }, ...enche(l / 2 - a - 0.6));
  } else mods.push(...enche(l));
  if (vidro) {
    const i = mods.findIndex((m) => m.t === "p2" && m.w > 0.5);
    if (i >= 0) mods[i].t = "vidro";
  }
  if (micro) {
    const i = mods.findIndex((m) => m.t === "p2" && m.w > 0.52);
    if (i >= 0) {
      const m = mods[i];
      mods.splice(i, 1, { t: "micro", w: 0.56 }, ...m.w > 0.75 ? [{ t: "p1", w: m.w - 0.56 }] : []);
      if (mods[i].w < 0.56) mods[i].w = 0.56;
    }
  }
  return { ...base, nome: `${nomeSem(base.nome)}, ${mt(l)}`, dim: [l, h, d], kg: 12 + l * 24, medida: 1, caixas: void 0, txt: `Feito para esta parede, com ${mods.length} módulos${coifa != null ? " e depurador em cima do fogo" : ""}.`, faz: async (q = {}) => (await Ma2()).aereo({ l, h, d, cor: q.c || "#eceae5", cor2: "nogueira", mods }), lugares: void 0 };
}
function guardaRoupa(base, k, w, h) {
  const l = +w.toFixed(3), H6 = +h.toFixed(3), portas = { gr_liso: "correr", gr_espelho: "espelho", gr_vidro: "vidro", gr_abrir: "abrir", gr_closet: "aberto", gr_teto: "correr", gr_mini: "correr" }[k], d = base.dim[2];
  return { ...base, nome: `${nomeSem(base.nome)}, ${mt(l)}`, dim: [l, H6, d], kg: 70 + l * 38, medida: 1, tapaInterruptor: void 0, txt: `Feito para esta parede: ${mt(l)} de largura e ${mt(H6)} de altura.`, faz: async (q = {}) => (await Mq()).guardaRoupa({ l, h: H6, portas, cor: q.c || "#eceae5" }), lugares: [] };
}
function cabeceira(base, k, w) {
  const l = +w.toFixed(3), tipo = /estof/.test(k) ? "estofado" : "ripado", c0 = { pc_ripa: "#c8a77c", pc_estof: "#8d8c89", pc_ripa_c: "#70503a" }[k];
  return { ...base, nome: `${nomeSem(base.nome)}, ${mt(l)}`, dim: [l, 1.03, 0.075], medida: 1, caixas: [{ c: [0, 5e-3, 0.037], d: [l, 1.02, 0.075] }], faz: async (q = {}) => (await Mq()).painelCab({ l, h: 1, tipo, cor: q.c || c0 }), lugares: void 0 };
}
function escrivaninha(base, k, w) {
  const l = +w.toFixed(3), esp2 = k === "banc_esp";
  return { ...base, nome: `${nomeSem(base.nome)}, ${mt(l)}`, dim: [l, base.dim[1], base.dim[2]], medida: 1, tampos: (base.tampos || []).map((t) => ({ ...t, w: l - 0.04 })), caixas: base.caixas?.map((c) => ({ ...c, d: [c.d[0] > 0.5 ? l : c.d[0], c.d[1], c.d[2]], c: [c.d[0] > 0.5 ? c.c[0] : c.c[0] * l / base.dim[0], c.c[1], c.c[2]] })), faz: async (q = {}) => (await Mq()).bancada({ w: l, cor: q.c || "#c8a77c", espelho: esp2 }), lugares: [] };
}
function box(base, k, X, Z) {
  const tipo = { box_canto: "canto", box_curvo: "curvo", box_pivo: "pivo", box_walkin: "walkin" }[k], x = +X.toFixed(3), z = +Z.toFixed(3), dim = [x + 0.06, 1.99, z + 0.06], cx2 = tipo === "walkin" ? [{ c: [0, 0.98, z / 2], d: [x, 1.95, 0.04] }] : tipo === "curvo" ? [{ c: [-x * 0.3, 0.98, z / 2], d: [x * 0.4, 1.95, 0.05] }, { c: [x / 2, 0.98, -z * 0.295], d: [0.05, 1.95, z * 0.41] }, { c: [x * 0.21, 0.98, z * 0.22], d: [x * 0.375, 1.95, 0.05] }] : [{ c: [0, 0.98, z / 2], d: [x, 1.95, 0.05] }, { c: [x / 2, 0.98, 0], d: [0.05, 1.95, z] }];
  return { ...base, nome: `${base.nome}, ${cm(x)} × ${cm(z)}`, dim, medida: 1, caixas: cx2, poses: Object.fromEntries(Object.entries(base.poses).map(([a, p7]) => [a, { ...p7, dim, caixas: cx2 }])), faz: async (q = {}) => (await Lo()).boxNovo({ tipo, X: x, Z: z, mtl: q.c || "#1a1b1c", vidro: q.pose || "claro" }), lugares: void 0 };
}
function gabinete(base, k, w) {
  const l = +w.toFixed(3), d = base.dim[2], o = { gab_68: {}, gab_68nicho: { nicho: 0.2 * l / 0.68 }, gab_60: {}, gab_60apoio: { cuba: "apoio", h: 0.36, y0: 0.4 }, gab_50: { d: 0.38 }, gab_metal: { h: 0.2, y0: 0.62, gav: 1, pes: true, mtl: "#1a1b1c" } }[k], h = o.h || 0.46, y0 = o.y0 ?? 0.4, y = y0 + h + 0.03, cw = Math.min(0.4, l - 0.2), q = (l - cw) / 2, dim = [l, y + 0.1, d];
  return {
    ...base,
    nome: `${nomeSem(base.nome)}, ${cm(l)} cm`,
    dim,
    kg: 18 + l * 40,
    medida: 1,
    poses: Object.fromEntries(Object.entries(base.poses).map(([a, p7]) => [a, { ...p7, dim }])),
    caixas: [{ c: [0, y0 + h / 2 + 0.015, 0], d: [l, h + 0.03, d] }, { c: [0, y + 0.05, -d / 2 + 0.06], d: [0.08, 0.1, 0.12] }],
    tampos: [-1, 1].map((s) => ({ y: y + 2e-4, x: s * (l / 2 - q / 2), w: q, d: d - 0.03, z: 8e-3 })),
    lugares: [],
    faz: async (z = {}) => (await Lo()).gabinete({ l, ...o, cor: z.c || "#eceae5", pedra: (z.pose || "quartzo").split("_")[0], mtl: { preto: "#1a1b1c", ouro: "#b8935a", cobre: "#b87a5c" }[(z.pose || "").split("_")[1]] || o.mtl || "#d2d4d6" })
  };
}
function peninsula(base, k, w, op = {}) {
  const l = +w.toFixed(3), [, h, d] = base.dim, dim = [l, h, d], f = { pen_meia: "meiaParede", pen_ilha: "ilha", pen_bar: "bar" }[k];
  return { ...base, nome: `${nomeSem(base.nome)}, ${mt(l)}`, dim, kg: 40 + l * 42, medida: 1, poses: Object.fromEntries(Object.entries(base.poses).map(([a, p7]) => [a, { ...p7, dim }])), tampos: base.tampos.map((t) => ({ ...t, w: l - 0.04 })), cook: op.cook ? [0, -0.15, Math.PI] : void 0, caixas: k === "pen_bar" ? [{ c: [0, h - 0.02, 0], d: [l, 0.04, d] }, { c: [-l / 2 + 0.02, h / 2, 0], d: [0.04, h, d] }, { c: [l / 2 - 0.02, h / 2, 0], d: [0.04, h, d] }] : void 0, faz: async (q = {}) => (await import("./ilha.js"))[f]({ w: l, cor: q.c || "#eceae5", pedra: q.pose || "quartzo" }) };
}

// v2/js/banco/medida.js
var N = (s) => +s;
function sobMedida(C, k) {
  const [b, m] = k.split("@"), base = C[b];
  if (!base || !m) return;
  const [d, ...o] = m.split("+"), [w, h] = d.split("x").map(N), op = Object.fromEntries(o.map((q) => {
    const [a, v] = q.split(":");
    return [a, v == null ? true : N(v)];
  }));
  if (!(w > 0.2 && w < 9)) return;
  if (/^bal_/.test(b)) return bancada(base, w, { fogo: op.cook ? "cook" : "piso", ...op });
  if (/^aer_/.test(b)) return aereo(base, w, { ...op, ...h ? { h } : {} });
  if (/^gr_/.test(b)) return guardaRoupa(base, b, w, h || 2.3);
  if (/^pc_/.test(b)) return cabeceira(base, b, w);
  if (/^banc_/.test(b)) return escrivaninha(base, b, w);
  if (/^gab_/.test(b)) return gabinete(base, b, w);
  if (/^pen_/.test(b)) return peninsula(base, b, w, op);
  if (/^box_/.test(b)) return box(base, b, w, h || w);
}
var comMedida = (C) => new Proxy(C, { get(t, k) {
  if (k in t || typeof k !== "string" || !k.includes("@")) return t[k];
  const c = sobMedida(t, k);
  if (c) Object.defineProperty(t, k, { value: c, enumerable: false, configurable: true });
  return c;
} });

// v2/js/banco/acervo.js
var solta = (C) => Object.fromEntries(Object.entries(C).map(([k, c]) => [k, c.lugares ? { ...c, lugares: c.apoio === "parede" ? void 0 : [], y0: c.y0 ?? c.lugares[0]?.y, toma: c.toma } : c]));
var TODAS = { ...solta(CAT6), ...solta(CAT5), ...solta(CAT), ...solta(CAT4), ...solta(CAT3), ...solta(CAT2) };
var junta = (...L3) => {
  const R2 = [], ja = /* @__PURE__ */ new Set();
  for (const l of L3) for (const c of l) if (!ja.has(c.id)) {
    ja.add(c.id);
    R2.push(c);
  }
  return R2;
};
var so = (...L3) => Object.assign({}, ...L3.map(solta));
var TIPOS = { sala: [() => so(CAT, CAT6), junta(CATS, CATS6)], quarto: [() => so(CAT2, CAT6), junta(CATS2, CATS6)], cozinha: [() => so(CAT3, CAT6), junta(CATS3, CATS6)], banheiro: [() => so(CAT4), CATS4], lavanderia: [() => Object.fromEntries(Object.entries(so(CAT5)).filter(([k]) => !/^mu_/.test(k))), CATS5] };
var nomes = { sala: "Sala", quarto: "Quarto", cozinha: "Cozinha", banheiro: "Banheiro", lavanderia: "Lavanderia" };
var emprestadas = (base, C) => {
  const R2 = {};
  for (const r of todas[base] || []) for (const [o] of r.pecas) if (!C[o] && TODAS[o]) R2[o] = TODAS[o];
  return R2;
};
function catalogo(base) {
  const T5 = TIPOS[base];
  if (T5) {
    const C = T5[0]();
    return { CAT: comMedida({ ...emprestadas(base, C), ...C }), CATS: T5[1] };
  }
  return { CAT: comMedida({ ...TODAS }), CATS: junta(CATS, CATS6, CATS2.filter((c) => ["cama", "guarda", "mesa"].includes(c.id)), CATS3.filter((c) => ["bancada", "aereo", "fogao", "geladeira", "preparo", "organiza"].includes(c.id)), CATS4.filter((c) => ["gabinete", "bacia"].includes(c.id))) };
}

export {
  CATS,
  CAT,
  AberturasLivre,
  PORTAS,
  ALUMINIOS,
  pecaPorta,
  DONO,
  criaTeto,
  criaTetos,
  TETOS2 as TETOS,
  S2 as S,
  TOMADAS,
  AZUL,
  BRANCA,
  casca,
  PORTASQ,
  aberturas,
  sala,
  lavanderia,
  TETOS3 as TETOS2,
  CAT2,
  CATS2,
  S3 as S2,
  TOMADAS2,
  AZULEJO,
  CHAPISCO,
  casca2,
  basculante,
  PORTASC,
  aberturas2,
  sala2,
  fora,
  CAT3,
  CATS3,
  S4 as S3,
  TOMADAS3,
  AZULEJO2,
  casca3,
  PORTASB,
  aberturas3,
  sala3,
  lavanderia2,
  TETOS4 as TETOS3,
  CAT4,
  CATS4,
  S5 as S4,
  TOMADAS4,
  ESCURA,
  AZL,
  casca4,
  aberturas4,
  quarto,
  banheiro,
  TETOS5 as TETOS4,
  CAT5,
  CATS5,
  sobMedida,
  comMedida,
  TODAS,
  nomes,
  emprestadas,
  catalogo
};
