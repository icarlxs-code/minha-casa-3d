import {
  el
} from "./c_app_ui.js";
import "./c_app_estado.js";
import "./c_regras_energia.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/app/album.js
async function abreAlbum({ avisa }) {
  document.getElementById("album")?.remove();
  let G;
  try {
    const r = await fetch("fotos/indice.json");
    if (!r.ok) throw 0;
    G = await r.json();
  } catch {
    avisa("As fotos ficam no programa instalado no computador.");
    return;
  }
  const varias = new Set(G.map((g) => g.casa)).size > 1;
  const T = G.flatMap((g) => g.fotos.map((f) => ({ f: "fotos/" + f, nome: (varias && g.casa ? g.casa + ", " : "") + g.nome })));
  let i = -1;
  const volta = document.activeElement;
  const img = el("img", { alt: "" }), leg = el("p", { role: "status" }), X = (t, r, f) => el("button", { "aria-label": r, textContent: t, onclick: f }), ver = el("div", { class: "al-v", hidden: true }, img, leg, X("‹", "Foto anterior", () => vai(i - 1)), X("›", "Próxima foto", () => vai(i + 1)), X("✕", "Voltar para todas as fotos", () => sai()));
  const vai = (n2) => {
    i = (n2 + T.length) % T.length;
    img.src = T[i].f;
    img.alt = `${T[i].nome}, foto ${i + 1}`;
    leg.textContent = `${T[i].nome} · ${i + 1} de ${T.length}`;
    ver.hidden = false;
  };
  const sai = () => {
    ver.hidden = true;
    d.querySelectorAll(".al-g button")[i]?.focus();
  };
  let n = 0;
  const corpo = el("div", { class: "al-c" }, ...G.map((g) => el("section", {}, el("h2", { textContent: `${varias && g.casa ? g.casa + " · " : ""}${g.nome} (${g.fotos.length})` }), el("div", { class: "al-g" }, ...g.fotos.map((f, k) => {
    const q = n++;
    return el("button", { "aria-label": `${g.nome}, foto ${k + 1}`, onclick: () => vai(q) }, el("img", { src: "fotos/" + f, alt: "", loading: "lazy", decoding: "async" }));
  })))));
  const fecha = () => {
    d.remove();
    removeEventListener("keydown", tecla, true);
    volta?.focus?.();
  }, bf = X("✕", "Fechar", fecha);
  bf.className = "pj-i";
  const d = el("section", { id: "album", role: "dialog", "aria-label": "Fotos da casa" }, el("header", {}, el("h1", { textContent: "Fotos da casa" }), bf), corpo, ver);
  const tecla = (e) => {
    const k = e.key;
    if (k === "Escape") ver.hidden ? fecha() : sai();
    else if (!ver.hidden && k === "ArrowRight") vai(i + 1);
    else if (!ver.hidden && k === "ArrowLeft") vai(i - 1);
    else return;
    e.preventDefault();
    e.stopPropagation();
  };
  addEventListener("keydown", tecla, true);
  document.body.append(d);
  bf.focus();
}
export {
  abreAlbum
};
