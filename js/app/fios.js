import {
  el
} from "./c_app_ui.js";
import "./c_app_estado.js";
import "./c_regras_energia.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/app/fios.js
var NS = "http://www.w3.org/2000/svg";
var S = (t, a, ...f) => {
  const e = document.createElementNS(NS, t);
  for (const k in a) e.setAttribute(k, a[k]);
  e.append(...f);
  return e;
};
var FIOS = [["Fase", "#c5201c", "Traz a energia do disjuntor. É o que muita gente chama de positivo: dá choque.", "Preto, vermelho ou branco"], ["Neutro", "#5fb4ec", "Leva a corrente de volta e fecha o circuito. É o “negativo” da conversa.", "Sempre azul-claro"], ["Terra", "#1f9a45", "Não trabalha no dia a dia. Se a carcaça der choque, a corrente foge por ele e o disjuntor cai.", "Verde, ou verde e amarelo"], ["Retorno", "#8d9094", "Vai do interruptor até a lâmpada. Só tem energia com a tecla ligada.", "Cinza ou outra cor livre"]];
var MM = [[1.5, 17.5, "10 A", "Lâmpadas"], [2.5, 24, "16 ou 20 A", "Tomadas"], [4, 32, "25 A", "Ar grande e forno"], [6, 41, "32 ou 40 A", "Chuveiro"], [10, 57, "50 A", "Do relógio ao quadro"]];
var fio = (c) => {
  const s = S("svg", { viewBox: "0 0 84 22", width: 84, height: 22, "aria-hidden": "true" });
  for (let i = 0; i < 4; i++) s.append(S("path", { d: `M60 ${7.5 + i * 2.4}C68 ${7.5 + i * 2.4} 72 ${6 + i * 3.2} 82 ${5 + i * 4}`, stroke: "#d98a4e", "stroke-width": 1.7, fill: "none", "stroke-linecap": "round" }));
  s.append(S("rect", { x: 0, y: 4, width: 62, height: 14, rx: 3, fill: c }), S("rect", { x: 0, y: 6, width: 62, height: 2.6, rx: 1.3, fill: "#fff", opacity: 0.28 }));
  if (c === "#1f9a45") s.append(S("path", { d: "M4 18L14 4h7L11 18zM26 18L36 4h7L33 18zM48 18L58 4h4v5L55 18z", fill: "#e8c51e" }));
  return s;
};
var corte = (mm) => {
  const r = Math.sqrt(mm / Math.PI) * 7.2, R = r + 5, n = mm < 4 ? 7 : 19, s = S("svg", { viewBox: "0 0 44 44", width: 44, height: 44, "aria-hidden": "true" }, S("circle", { cx: 22, cy: 22, r: R, fill: "#c5201c" }), S("circle", { cx: 22, cy: 22, r, fill: "#7c4320" }));
  const f = n === 7 ? r / 3 : r / 5, P = [[0, 0]];
  for (const [k, q] of n === 7 ? [[6, 2]] : [[6, 2], [12, 3.95]]) for (let i = 0; i < k; i++) P.push([Math.cos(i / k * 2 * Math.PI) * f * q, Math.sin(i / k * 2 * Math.PI) * f * q]);
  for (const [x, y] of P) s.append(S("circle", { cx: 22 + x, cy: 22 + y, r: f * 0.96, fill: "#d98a4e" }));
  return s;
};
var guiaFios = () => el(
  "div",
  { class: "fios" },
  el("ul", {}, ...FIOS.map(([n, c, t, q]) => el("li", {}, fio(c), el("span", {}, el("b", { textContent: n }), el("small", { textContent: t + " " + q + "." }))))),
  el("b", { class: "tt", textContent: "Grossura do fio, na proporção certa" }),
  el("ul", { class: "mm" }, ...MM.map(([m, a, d, u]) => el("li", {}, corte(m), el("span", {}, el("b", { textContent: String(m).replace(".", ",") + " mm²" }), el("small", { textContent: u }), el("small", { textContent: `Aguenta ${String(a).replace(".", ",")} A. Disjuntor de ${d.replaceAll(" ", " ")}.` }))))),
  el("p", { class: "mini", textContent: "Fio fino com disjuntor grande esquenta dentro da parede antes de o disjuntor cair. Valores da NBR 5410 para fio de cobre em conduíte embutido; quem fecha o projeto é o eletricista." })
);
export {
  guiaFios
};
