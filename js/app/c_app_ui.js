import {
  GRUPOS
} from "./c_app_estado.js";
import {
  CIRC,
  circuito,
  comEnergia
} from "./c_regras_energia.js";
import {
  imagem
} from "./c_nucleo_shader.js";

// v2/js/regras/consumo.js
var H = [[/^geladeira/, 9.6], [/^ar$/, 5], [/^vent/, 8], [/^tv$/, 5], [/^monitor|^pc$|computador/, 4], [/^console/, 1.5], [/^chuveiro/, 0.4], [/^fritadeira|^forno/, 0.35], [/^panela/, 0.4], [/^micro/, 0.2], [/^liquidificador/, 0.05], [/^cafeteira|^torradeira/, 0.1], [/^maquina/, 0.6], [/^fogao|^cooktop/, 0.05], [/^coifa/, 0.8], [/^purificador/, 8], [/^roteador|^alexa|^som/, 24], [/^ledtv|^decor|lumin|abajur|^luz|^pend|^spot/, 4]];
var horas = (c) => {
  for (const [r, h] of H) if (r.test(c.classe || "")) return h;
  return c.lm ? 5 : 1;
};
function consumo(e, CAT) {
  const L = [];
  L.push({ id: "teto", nome: "Luz do teto", W: 20, h: 5, kwh: 20 * 5 * 0.03 });
  for (const i of e.itens) {
    const c = CAT[i.o];
    if (!c || circuito(c, e.proj) == null) continue;
    const W = c.W || c.lm / 90 || 0;
    if (W <= 0) continue;
    const h = horas(c);
    L.push({ id: i.id, nome: c.nome, W, h, kwh: W * h * 0.03 });
  }
  return { L, kwh: L.reduce((a, b) => a + b.kwh, 0) };
}

// v2/js/app/ui.js
var urls = /* @__PURE__ */ new Map();
var el = (t, p = {}, ...f) => {
  const e = document.createElement(t);
  for (const k in p) {
    const v = p[k];
    if (v == null) continue;
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "style") Object.assign(e.style, v);
    else if (k in e && !k.includes("-")) e[k] = v;
    else e.setAttribute(k, v);
  }
  for (const x of f.flat()) if (x != null) e.append(x);
  return e;
};
var TONS = ["#f1eee6", "#d8d0c2", "#b7a88f", "#8d7a66", "#c9cbcc", "#8f9499", "#55585c", "#232427", "#5c6f60", "#2f4a45", "#34506e", "#8c3b2c", "#c98a4b"];
var LUZES = [[2700, "Aconchego"], [3e3, "Quente"], [4e3, "Neutra"], [5e3, "Fria"], [6500, "Dia"]];
var TURMAS = [["prontos", "Projetos", ["estilos", "varanda"]], ["moveis", "Móveis", ["pecas"]], ["acaba", "Acabamentos", ["piso", "paredes", "teto", "painel", "cortina", "portas"]], ["luzes", "Luz", ["luz", "energia"]], ["ajuda", "Dicas", ["dicas"]]];
var CLIMAS = [["Dia a dia", 1, 0.8, 4e3, null, 1], ["Aconchego", 0.35, 0.8, 2700, null, 0], ["Jantar", 0.55, 0.6, 3e3, null, 0], ["Leitura", 0.9, 1, 4e3, null, 0.8], ["Cinema", 0, 0.22, 2700, null, 0], ["Limpeza", 1.3, 1.2, 5e3, null, 1], ["Festa", 0, 1, 2700, "#a13cff", 0], ["Dormir", 0, 0.1, 2700, "#ff7a2a", 0]];
var Painel = class {
  constructor({ abas, corpo, mem, lib, api, mini, amb }) {
    Object.assign(this, { abas, corpo, mem, lib, api, mini, amb });
    this._monta();
  }
  // cada cômodo mostra só as abas que fazem sentido nele
  entra(amb, mem) {
    this.amb = amb;
    this.lib = amb.lib;
    this.mem = mem;
    this._monta();
  }
  _monta() {
    const lib = this.lib;
    this.cat = null;
    this.porta = null;
    this.par = Object.keys(this.amb.paredes)[0];
    this.fila = null;
    this.T = [["estilos", "Decorações"], ["varanda", "Varanda"], ["pecas", "Móveis e objetos"], ["painel", "Painel"], ["teto", "Teto"], ["paredes", "Paredes"], ["piso", "Piso"], ["cortina", "Cortina"], ["portas", "Portas e janela"], ["luz", "Luz"], ["energia", "Energia"], ["dicas", "Dicas"]].filter(([k]) => this.amb.abas.includes(k) && (k !== "estilos" || lib.ESTILOS.length)).map(([k, n]) => [k, this.amb.nomesAbas?.[k] || n]);
    this.at = this.T[0][0];
    this.G = TURMAS.map(([g, n, L]) => [g, n, this.T.filter(([k]) => L.includes(k))]).filter((q) => q[2].length);
    this.ult = {};
    this.subs ||= document.getElementById("subs");
    this.abas.replaceChildren();
    for (const [g, n, L] of this.G) this.abas.append(el("button", { role: "tab", id: "turma-" + g, textContent: n, onclick: () => this.abre(L.some((q) => q[0] === this.ult[g]) ? this.ult[g] : L[0][0]) }));
    this.abre(this.at);
  }
  abre(k) {
    this.at = k;
    const T = this.G.find((q) => q[2].some((z) => z[0] === k));
    for (const b of this.abas.children) {
      const s = b.id === "turma-" + T?.[0];
      b.setAttribute("aria-selected", s);
      if (s) b.scrollIntoView?.({ block: "nearest", inline: "center" });
    }
    if (T) {
      this.ult[T[0]] = k;
      this.subs.hidden = T[2].length < 2;
      this.subs.replaceChildren(...T[2].length < 2 ? [] : T[2].map(([q, n]) => el("button", { role: "tab", id: "aba-" + q, "aria-selected": String(q === k), textContent: n, onclick: () => this.abre(q) })));
      this.subs.querySelector("[aria-selected=true]")?.scrollIntoView?.({ block: "nearest", inline: "center" });
    }
    this.corpo.scrollTop = 0;
    this.pinta();
  }
  pinta() {
    const f = this.fila?.scrollLeft || 0, y = this.corpo.scrollTop;
    this.corpo.replaceChildren(...[this["v_" + this.at]()].flat().filter(Boolean));
    this.fila = this.corpo.querySelector(".fila.g");
    if (this.fila) this.fila.scrollLeft = this.antes === this.at ? f : 0;
    this.antes = this.at;
    this.corpo.scrollTop = y;
  }
  _ops(T, at, f, cl = "g", px = "") {
    return el("div", { class: "fila " + cl }, Object.entries(T).map(([k, o]) => el("button", { class: "op", "aria-pressed": String(k === at), title: o.txt || "", ...cl === "g arr" ? { onpointerdown: (e) => this._pega(e, k, o) } : {}, onclick: () => {
      if (this.soltou) {
        this.soltou = false;
        return;
      }
      f(k);
    } }, this._im(px + k, o), o.nome)));
  }
  // arrastar da galeria para a cena. No celular a fila corre para os lados; puxar para cima pega a peça
  _pega(e, k, o) {
    if (e.button > 0) return;
    const x0 = e.clientX, y0 = e.clientY, id = e.pointerId, toque = e.pointerType !== "mouse", col = innerWidth >= 900;
    let g = null;
    const alvo = e.currentTarget;
    const anda = (q) => {
      if (q.pointerId !== id) return;
      const dx = q.clientX - x0, dy = q.clientY - y0;
      if (!g) {
        if (Math.hypot(dx, dy) < 9) return;
        if (toque && (col ? Math.abs(dy) > Math.abs(dx) : Math.abs(dx) > Math.abs(dy) * 1.1 || dy > 0)) return fim();
        g = el("div", { class: "fantasma" }, this._im(k, o), el("b", { textContent: "" }));
        document.body.append(g);
        this.soltou = true;
        try {
          alvo.setPointerCapture(id);
        } catch (_) {
        }
        document.body.classList.add("levando");
      }
      q.preventDefault();
      g.style.transform = `translate(${q.clientX}px,${q.clientY}px)`;
      if (!anda.t || performance.now() - anda.t > 60) {
        anda.t = performance.now();
        const h = this.api.sobreCena(k, q.clientX, q.clientY);
        g.lastChild.textContent = h ? h.sobre ? "Trocar por esta" : "Soltar aqui" : "";
      }
    };
    const solta = (q) => {
      if (q.pointerId !== id) return;
      const era = !!g;
      fim();
      if (era && q.type === "pointerup") this.api.solta(k, q.clientX, q.clientY);
      if (era) setTimeout(() => {
        this.soltou = false;
      }, 80);
    };
    const fim = () => {
      g?.remove();
      g = null;
      document.body.classList.remove("levando");
      removeEventListener("pointermove", anda);
      removeEventListener("pointerup", solta);
      removeEventListener("pointercancel", solta);
    };
    addEventListener("pointermove", anda, { passive: false });
    addEventListener("pointerup", solta);
    addEventListener("pointercancel", solta);
  }
  _im(k, o) {
    const s = el("span", { class: "im" });
    const m = this.mini?.[(this.amb.base || this.amb.id) + "/" + k.split("@")[0]] || this.mini?.[k.split("@")[0]];
    if (m) {
      s.style.backgroundImage = `url(thumb/${m[0]}.webp)`;
      s.style.backgroundSize = `${m[3] * 100}% ${m[4] * 100}%`;
      s.style.backgroundPosition = `${m[1] / (m[3] - 1) * 100}% ${m[2] / (m[4] - 1) * 100}%`;
    } else if (o.img) {
      s.style.background = "#111";
      imagem(o.img + "_c").then((b) => {
        const u = urls.get(o.img) || URL.createObjectURL(b);
        urls.set(o.img, u);
        s.style.background = `#111 url(${u}) center/cover`;
      }).catch(() => {
      });
    } else if (o.pal) {
      const [pa, pi, mo, de] = o.pal;
      s.style.background = `linear-gradient(${mo},${mo}) 50% 74%/58% 22% no-repeat,linear-gradient(${de},${de}) 24% 24%/20% 26% no-repeat,linear-gradient(${pa} 0 66%,${pi} 66%)`;
    } else if (o.cores?.[0]) s.style.background = o.cores[0].c || o.cores[0];
    return s;
  }
  _cores(at, f, cores) {
    const L = (cores?.length ? cores : TONS).map((c) => typeof c === "string" ? { n: c, c } : c);
    const x = el("span", { class: "cor", title: "Outra cor", style: { background: "conic-gradient(#c33,#cc3,#3a5,#39c,#63c,#c33)" } }, el("input", { type: "color", "aria-label": "Outra cor", value: at && /^#/.test(at) ? at : "#888888", oninput: (e) => f(e.target.value, true) }));
    return el("div", { class: "fila" }, el("button", { class: "chip", "aria-pressed": String(!at), textContent: "Original", onclick: () => f(null) }), L.map((c) => el("button", { class: "cor", title: c.n, "aria-label": "Cor " + c.n, "aria-pressed": String(at === c.c), style: { background: c.c }, onclick: () => f(c.c) })), x);
  }
  _parte(T, cam, tit, ext = [], fixa = null) {
    const mk = fixa ? (f) => this.api.estrutura(fixa, f) : (f) => this.api.muda((n) => f(cam(n)));
    const e = this.mem.e, v = cam(e), o = T[v.o] || T.atual;
    return [this._ops(T, v.o, (k) => mk((q) => {
      q.o = k;
      q.c = null;
    }), "g", T === this.lib.PISOS ? "piso:" : T === this.lib.PAREDES ? "parede:" : T === this.lib.PAINEIS ? "painel:" : T === this.lib.TETOS ? "teto:" : T === this.lib.CORTINAS ? "cortina:" : ""), el("h2", { textContent: tit }), this._cores(v.c, (c, j) => this.api.muda((n) => {
      cam(n).c = c;
    }, j ? { junta: "cor" + tit } : {}), o?.cores), o?.txt ? el("p", { textContent: o.txt }) : null, ...ext];
  }
  v_varanda() {
    const K = this.lib.KITS, v = this.mem.e.varanda || "atual";
    return [el("p", { textContent: "Escolha como fica a varanda. O piso e as cores seguem o corredor." }), this._ops(K, v, (k) => {
      this.api.muda((n) => {
        n.varanda = k;
      });
      this.api.vista?.("Varanda e praia");
    }, "g", "varanda:"), el("p", { textContent: (K[v] || K.atual).txt })];
  }
  v_piso() {
    const L = this.lib;
    return [...this._parte(L.PISOS, (e) => e.piso, "Cor do piso"), el("button", { class: "bt s", textContent: "Usar este piso na casa toda", onclick: () => this.api.pisoCasa() }), el("h2", { textContent: "Rodapé" }), ...this._parte(L.RODAPES, (e) => e.rodape, "Cor do rodapé").filter(Boolean)];
  }
  v_teto() {
    return this._parte(this.lib.TETOS, (e) => e.teto, "Cor do teto", [], "teto");
  }
  v_painel() {
    return this._parte(this.lib.PAINEIS, (e) => e.painel, "Cor do painel", [], "painel");
  }
  v_paredes() {
    const N = this.amb.paredes;
    return [el("div", { class: "fila" }, Object.entries(N).map(([k, n]) => el("button", { class: "chip", "aria-pressed": String(this.par === k), textContent: n, onclick: () => {
      this.par = k;
      this.api.olhaParede(k);
      this.pinta();
    } })), el("button", { class: "chip", textContent: "Repetir em todas", onclick: () => this.api.muda((n) => {
      for (const k in N) n.paredes[k] = { ...n.paredes[this.par] };
    }) })), ...this._parte(this.lib.PAREDES, (e) => e.paredes[this.par], "Cor da parede")];
  }
  _regua(id, rot, v, a, b, f, txt) {
    const s = el("output", { textContent: txt(v) });
    return el("div", { class: "linha" }, el("label", { htmlFor: id, textContent: rot }), s, el("div", { class: "ct" }, el("input", { id, type: "range", min: a, max: b, step: (b - a) / 200, value: v, oninput: (e) => {
      const x = +e.target.value;
      s.textContent = txt(x);
      this.quieto = true;
      f(x);
      this.quieto = false;
    } })));
  }
  v_cortina() {
    const e = this.mem.e, P = /^(rolo|lamina)/.test(e.cortina.o);
    return [...this._parte(this.lib.CORTINAS, (q) => q.cortina, "Cor da cortina", [], "cortina"), e.cortina.o === "sem" ? null : this._regua("r-cort", P ? "Subir a persiana" : "Abrir a cortina", e.cortina.abre, 0, 1, (x) => this.api.cortinaAbre(x, { junta: "cort" }), (x) => Math.round(x * 100) + "%")];
  }
  v_portas() {
    const e = this.mem.e, PO = this.amb.portas, N = Object.fromEntries(Object.entries(PO).map(([q, o]) => [q, o.curto])), k = this.porta || (this.porta = Object.keys(PO)[0]), D = PO[k], al = D.T === "ALUMINIOS", L = this.lib, T = L[D.T], ig = (this.amb.iguais || []).find((q) => q[0] === k || q[1] === k), v = e.modelos[k], pc = (x) => x < 0.02 ? "fechada" : Math.round(x * 100) + "%";
    const poe = (f, j) => this.api.muda((n) => {
      f(n.modelos[k]);
    }, j ? { junta: j } : {});
    return [
      el("div", { class: "fila" }, Object.entries(N).map(([q, n]) => el("button", { class: "chip", "aria-pressed": String(q === k), textContent: n, onclick: () => {
        this.porta = q;
        this.antes = null;
        this.pinta();
      } }))),
      this._ops(T, v.o, (o) => poe((q) => {
        q.o = o;
        q.c = null;
      }), "g", al ? "alu:" : "porta:"),
      el("p", { textContent: (T[v.o] || T.atual).txt }),
      el("h2", { textContent: "Cor" }),
      this._cores(v.c, (c, j) => poe((q) => {
        q.c = c;
      }, j ? "cp" + k : null), al ? Object.values(T).filter((q) => q.c).map((q) => ({ n: q.nome, c: q.c })) : (T[v.o] || T.atual).cores),
      ig ? el("button", { class: "bt s", textContent: ig[2], onclick: () => this.api.muda((n) => {
        n.modelos[ig[0]] = { ...v };
        n.modelos[ig[1]] = { ...v };
      }) }) : null,
      el("h2", { textContent: "Abrir e fechar" }),
      ...(v.o === "sem" ? [] : D.extra ? [[k, D.nome], [D.extra, "Só " + D.extraNome]] : [[k, N[k]]]).map(([q, n]) => this._regua("r-" + q, n, e.portas[q], 0, 1, (x) => this.api.muda((z) => {
        if (x > 0.04 && (this.amb.atrasCortina || []).includes(q) && z.cortina.o !== "sem" && z.cortina.abre < 0.86) z.cortina.abre = 1;
        z.portas[q] = x;
      }, { junta: "p" + q }), pc))
    ];
  }
  // um cartão por aparelho: ligado ou não, potência de agora e gasto do mês. Ideia dos cartões de skyrotter (MIT), desenho próprio
  _aparelhos(e) {
    const C = this.lib.CAT, ce = comEnergia(e, C), { L } = consumo(e, C);
    let tar = 0.95;
    try {
      tar = +localStorage.getItem("casa-tarifa") || 0.95;
    } catch {
    }
    const vivo = (q) => q.id === "teto" ? e.luz.g[0].on && e.disj[2] !== 0 && e.disj[0] !== 0 : ce.itens.find((i) => i.id === q.id)?.on !== false, n = (x, d = 0) => x.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d }), R = (k) => "R$ " + n(k * tar, 2), U = L.map((q) => ({ ...q, on: !!vivo(q) })).sort((a, b) => b.on - a.on || b.kwh - a.kwh), W = U.reduce((s, q) => s + (q.on ? q.W : 0), 0), K = U.reduce((s, q) => s + q.kwh, 0);
    return [
      el("h2", { textContent: "Aparelhos deste cômodo" }),
      el("div", { class: "gasto" }, el("div", {}, el("strong", { textContent: n(W) + " W" }), el("small", { textContent: "ligado agora" })), el("div", {}, el("strong", { textContent: n(K, 1) + " kWh" }), el("small", { textContent: "por mês, em média" })), el("div", {}, el("strong", { textContent: R(K) }), el("small", { textContent: "por mês, em média" }))),
      el("div", { class: "apar" }, U.map((q) => {
        const i = e.itens.find((z) => z.id === q.id), f = () => this.api.muda((z) => {
          if (!i) z.luz.g[0].on = !q.on;
          else z.itens.find((y) => y.id === q.id).on = i.on === false;
        });
        return el("button", { "aria-pressed": String(q.on), onclick: f }, el("i", { style: { animationDuration: Math.max(0.5, 2.6 - Math.log10(q.W + 1) * 0.6).toFixed(2) + "s" } }), el("span", {}, el("b", { textContent: q.nome }), el("small", { textContent: (q.on ? n(q.W) + " W agora" : i && i.on !== false ? "sem energia" : "desligado") + " · " + n(q.kwh, 1) + " kWh · " + R(q.kwh) + " por mês" })));
      })),
      el("label", { class: "tarifa" }, "Preço do kWh na sua conta: R$ ", el("input", { type: "number", min: "0.1", max: "5", step: "0.01", value: tar.toFixed(2), inputmode: "decimal", onchange: (x) => {
        const v = +x.target.value;
        if (v > 0) try {
          localStorage.setItem("casa-tarifa", v);
        } catch {
        }
        this.pinta();
      } })),
      el("p", { class: "mini", textContent: "É uma média por tempo de uso comum, não a sua conta de luz." })
    ];
  }
  v_energia() {
    const e = this.mem.e;
    return [el("p", { textContent: "Cada chave é um disjuntor do seu quadro. Desligou, apaga de verdade." }), el("div", { class: "disj" }, CIRC.map((c, i) => el("button", { role: "switch", "aria-checked": String(e.disj[i] !== 0), onclick: () => this.api.disj(i) }, el("i"), el("span", {}, el("b", { textContent: c.nome + " · " + c.In + " A" }), el("small", { textContent: c.o[0].toUpperCase() + c.o.slice(1) + (c.certo ? "" : " (provável)") }))))), ...this._aparelhos(e), el("div", { class: "fila" }, el("button", { class: "bt", textContent: "Ver a casa toda", onclick: () => this.api.mapa() }), el("button", { class: "bt", textContent: "Ver a água e os canos", onclick: () => this.api.agua() }), el("button", { class: "bt", textContent: "Ver por dentro da parede", onclick: () => this.api.raioX() }), e.disj.includes(0) ? el("button", { class: "bt s", textContent: "Ligar tudo", onclick: () => this.api.muda((n) => {
      n.disj = n.disj.map(() => 1);
    }) }) : null), el("p", { textContent: "“Provável”: a etiqueta não diz o que alimenta. Para confirmar, desligue um por um em casa e veja o que apaga." })];
  }
  _clima([n, teto, det, k, cor, fora], us) {
    const so = ![1, 2, 4].some((i) => us.has(i));
    if (so) teto = Math.max(teto, Math.min(0.35, det * 0.4), 0.06);
    this.api.muda((z) => {
      z.luz.g.forEach((g, i) => {
        if (i === 6) return;
        const v = i === 7 ? fora : i === 0 ? teto : det;
        g.on = v > 0;
        if (v > 0) g.int = v;
        if (i !== 7) {
          g.k = k;
          g.cor = (i || so) && cor || null;
        }
      });
      for (const i of z.itens) {
        const c = this.lib.CAT[i.o];
        if (!c?.lm || /vent/.test(c.classe || "")) continue;
        i.on = det > 0;
      }
    });
    this.pinta();
  }
  _luzGeral(us) {
    const e = this.mem.e, V = e.luz.g.map((g, i) => us.has(i) && g.on && i !== 6 ? g.int : 0), mx = Math.max(...V, 0.01), ini = V.slice();
    return [el("h2", { textContent: "Clima" }), el("div", { class: "fila" }, CLIMAS.map((c) => el("button", { class: "chip", textContent: c[0], onclick: () => this._clima(c, us) }))), this._regua("r-geral", "Brilho de tudo", mx, 0.05, 1.6, (x) => this.api.muda((z) => {
      z.luz.g.forEach((g, i) => {
        if (ini[i]) g.int = Math.max(0.03, Math.min(1.6, ini[i] * x / mx));
      });
    }, { junta: "geral" }), (x) => Math.round(x * 100) + "%")];
  }
  // deixa só uma luz acesa para ver o efeito dela; tocar de novo devolve as outras
  _so(i) {
    if (this.solo?.i === i && this.solo.amb === this.amb.id) {
      const v = this.solo.v;
      this.solo = null;
      this.api.muda((z) => {
        z.luz.g.forEach((g, j) => {
          g.on = v[j];
        });
      });
    } else {
      const v = this.solo?.amb === this.amb.id ? this.solo.v : this.mem.e.luz.g.map((g) => g.on);
      this.solo = { i, v, amb: this.amb.id };
      this.api.muda((z) => {
        z.luz.g.forEach((g, j) => {
          g.on = j === i;
        });
      });
    }
    this.pinta();
  }
  v_luz() {
    const e = this.mem.e, us = this.api.gruposEmUso(), ap = e.itens.filter((i) => {
      const c = this.lib.CAT[i.o];
      return c && this.api.temChave(c);
    }), liga = (v) => this.api.muda((n) => {
      n.luz.g.forEach((g, i) => {
        if (i !== 7) g.on = v;
      });
      for (const i of n.itens) {
        const c = this.lib.CAT[i.o];
        if (!c || !c.lm && c.classe !== "tv" && c.classe !== "monitor") continue;
        if (/vent/.test(c.classe || "")) i.luz = v;
        else i.on = v;
      }
    });
    return [...this._luzGeral(us), el("div", { class: "fila" }, el("button", { class: "chip", textContent: "Apagar tudo", onclick: () => liga(false) }), el("button", { class: "chip", textContent: "Acender tudo", onclick: () => liga(true) })), ap.length ? el("h2", { textContent: "Aparelhos" }) : null, ...ap.map((i) => {
      const c = this.lib.CAT[i.o], on = i.on !== false;
      return el("div", { class: "linha" }, el("b", { textContent: c.nome }), el("button", { class: "liga", role: "switch", "aria-checked": String(on), "aria-label": c.nome, onclick: () => this.api.muda((n) => {
        n.itens.find((q) => q.id === i.id).on = !on;
      }) }));
    }), el("h2", { textContent: "Luzes fixas" }), this._regua("r-exp", "Claridade da câmera", e.luz.exp, -1.5, 1.5, (x) => this.api.muda((n) => {
      n.luz.exp = x;
    }, { junta: "exp" }), (x) => (x > 0 ? "+" : "") + x.toFixed(1)), ...GRUPOS.map((G0, i) => {
      const G = this.amb.grupos?.[i] || G0;
      if (!us.has(i)) return null;
      const g = e.luz.g[i];
      const m = (f, j) => this.api.muda((n) => {
        f(n.luz.g[i]);
      }, { junta: j });
      return el("div", { class: "linha tres" }, el("div", {}, el("b", { textContent: G.nome }), el("p", { textContent: G.txt, style: { margin: 0 } })), el("button", { class: "so1", "aria-pressed": String(this.solo?.i === i && this.solo.amb === this.amb.id), textContent: "Só esta", onclick: () => this._so(i) }), el("button", { class: "liga", role: "switch", "aria-checked": String(g.on), "aria-label": G.nome, onclick: () => m((q) => {
        q.on = !q.on;
      }) }), i === 0 && e.teto.o === "atual" ? el("p", { class: "ct", textContent: "A luminária de hoje só liga e desliga. Troque o teto ou a luz para ter regulagem." }) : el("div", { class: "ct" }, el("input", { type: "range", min: 0.03, max: 1.6, step: 0.01, value: g.int, "aria-label": "Intensidade: " + G.nome, oninput: (ev) => {
        const x = +ev.target.value;
        this.quieto = true;
        m((q) => {
          q.int = x;
          q.on = true;
        }, "int" + i);
        this.quieto = false;
      } })), i === 6 || i === 0 && e.teto.o === "atual" ? null : el("div", { class: "ct fila" }, LUZES.map(([k, n]) => el("button", { class: "chip", "aria-pressed": String(!g.cor && g.k === k), textContent: n, onclick: () => m((q) => {
        q.k = k;
        q.cor = null;
      }) })), i === 7 ? null : el("span", { class: "cor", title: "Luz colorida", style: { background: g.cor || "conic-gradient(#f44,#ff4,#4f8,#4af,#a4f,#f44)" } }, el("input", { type: "color", "aria-label": "Cor da luz: " + G.nome, value: g.cor || "#ff8844", oninput: (ev) => {
        this.quieto = true;
        m((q) => {
          q.cor = ev.target.value;
          q.on = true;
        }, "cor" + i);
        this.quieto = false;
      } }))), i < 1 || i > 5 ? null : el("div", { class: "ct fila", role: "group", "aria-label": "Efeito: " + G.nome }, [[null, "Fixa"], ["respira", "Respirar"], ["pulsa", "Pulsar"], ["cores", "Trocar de cor"], ["musica", "No ritmo da música"]].map(([f, n]) => el("button", { class: "chip", "aria-pressed": String((g.fx || null) === f), textContent: n, onclick: () => this.api.muda((z) => {
        for (const q of z.luz.g) delete q.fx;
        if (f) {
          z.luz.g[i].fx = f;
          z.luz.g[i].on = true;
        }
      }) }))));
    })];
  }
  v_pecas() {
    const { CATS, CAT } = this.lib;
    const uso = CATS.filter((c) => Object.values(CAT).some((o) => o.cat === c.id && !o.oculto));
    if (!uso.some((c) => c.id === this.cat)) this.cat = uso[0]?.id;
    const T = Object.fromEntries(Object.entries(CAT).filter(([, o]) => o.cat === this.cat && !o.oculto));
    const troca = this.api.trocando();
    return [troca ? el("p", { textContent: "Escolha o que entra no lugar de: " + troca }) : null, el("div", { class: "fila" }, uso.map((c) => el("button", { class: "chip", "aria-pressed": String(c.id === this.cat), textContent: c.nome, onclick: () => {
      this.cat = c.id;
      this.antes = null;
      this.pinta();
    } }))), el("p", { class: "mini", textContent: "Toque para colocar ou arraste para a cena. Em cima de uma peça parecida, ela é trocada." }), this._ops(T, null, (k) => this.api.poe(k), "g arr")];
  }
  v_estilos() {
    const { ESTILOS, PEDACOS: P } = this.lib, at = (this.mem.e.estilo || "").replace(/^int_(sg_\w+)$/, "mx~$1~$1~$1"), b = (s, on, f) => el("button", { class: "op", title: s.frase, "aria-pressed": String(on), onclick: f }, this._im(s.min || "estilo_" + s.id, s), s.nome), V = ESTILOS.filter((s) => !s.oculto);
    const sub = (t) => el("b", { class: "pr-t", textContent: t }), fi = (L) => el("div", { class: "fila g" }, L.map((s) => b(s, at === s.id, () => this.api.estilo(s)))), K = V.filter((s) => s.col), O = V.filter((s) => !s.col), n1 = P ? { sala: "sala", cozinha: "cozinha", quarto: "quarto" } : null, jt = P && P.tipos.map((t) => n1[t]).join(", ").replace(/, (\w+)$/, " e $1"), cs = K.length ? this.api.casaToda?.(at) : null;
    const topo = K.length ? [sub(jt ? jt[0].toUpperCase() + jt.slice(1) + " juntas".replace("juntas", P.tipos.includes("quarto") ? "juntos" : "juntas") : "Projetos completos"), fi(K), cs ? el("button", { class: "bt", textContent: "Levar este projeto para a casa inteira", onclick: cs }) : null, O.length ? sub("Mais projetos") : null, O.length ? fi(O) : null] : [fi(V)];
    if (!P) return topo;
    const p = P.partes(at), N = { sala: "Trocar só a sala", cozinha: "Trocar só a cozinha", quarto: "Trocar só o quarto" };
    return [...topo, ...P.tipos.flatMap((t) => [sub(N[t]), el("div", { class: "fila g" }, P.opcoes(t).map((s) => b(s, p[t] === s.id && at !== "atual", () => {
      const n = P.troca(this.mem.e.estilo, t, s.id);
      this.api.estilo({ id: n.id, frase: s.frase, estado: n.estado });
    })))])];
  }
  v_dicas() {
    const a = this.api.analisa();
    if (!a) return el("p", { textContent: "As dicas aparecem quando o cômodo termina de abrir." });
    return [el("div", { class: "nota" }, el("strong", { textContent: Math.round(a.nota) }), el("span", { textContent: "de 100 para este cômodo" })), el("button", { class: "bt", textContent: "Arrumar para mim", onclick: () => this.api.arruma() }), ...a.dicas.map((d) => el("div", { class: "dica", "data-g": d.grav }, el("b", { textContent: d.titulo }), el("p", { textContent: d.txt }), d.corrige || d.alvo ? el("div", { class: "fila" }, d.corrige ? el("button", { class: "bt", textContent: "Corrigir", onclick: () => this.api.corrige(d) }) : null, d.alvo ? el("button", { class: "bt s", textContent: "Mostrar", onclick: () => this.api.mostra(d.alvo) }) : null) : null))];
  }
};

export {
  el,
  Painel
};
