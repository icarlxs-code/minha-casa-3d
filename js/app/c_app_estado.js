// v2/js/app/estado.js
var copia = (o) => JSON.parse(JSON.stringify(o));
var mescla = (a, b) => {
  const r = copia(a);
  for (const k in b) {
    const v = b[k];
    r[k] = v && typeof v === "object" && !Array.isArray(v) && r[k] && typeof r[k] === "object" && !Array.isArray(r[k]) ? mescla(r[k], v) : v === void 0 ? r[k] : copia(v);
  }
  return r;
};
var GRUPOS = [{ nome: "Luz do teto", txt: "painel central" }, { nome: "Spots", txt: "pontos de destaque" }, { nome: "Sanca", txt: "luz escondida no gesso" }, { nome: "Cortineiro", txt: "luz atrás da cortina" }, { nome: "Painel", txt: "LED atrás do painel" }, { nome: "Decorativa", txt: "luminárias e abajures" }, { nome: "Telas", txt: "brilho da TV e do monitor" }, { nome: "Claridade de fora", txt: "dia entrando pela janela e portas" }];
var luzPadrao = () => ({ exp: 0, g: [[1, 1, 5900], [1, 1, 3500], [1, 1, 3500], [1, 1, 3e3, "#ff8a55"], [1, 1, 3500], [1, 1, 3e3], [1, 1, 6500], [1, 1, 4e3]].map(([on, int, k, cor]) => ({ on: !!on, int, k, cor: cor || null })) });
var vazio = (proj) => ({ v: 3, proj, estilo: "atual", piso: { o: "atual", c: null }, paredes: { fun: { o: "atual", c: null }, dir: { o: "atual", c: null }, tras: { o: "atual", c: null }, esq: { o: "atual", c: null } }, teto: { o: "atual", c: null }, rodape: { o: "atual", c: null }, painel: { o: "atual", c: null, led: null }, cortina: { o: "atual", c: null, abre: 0 }, portas: { P1: 1, P2: 0.82, P3: 0, post: 0, jan: 0 }, modelos: { P1: { o: "atual", c: null }, P2: { o: "atual", c: null }, P3: { o: "atual", c: null }, jan: { o: "atual", c: null } }, quadro: 0, disj: [1, 1, 1, 1, 1, 1, 1, 1, 1], luz: luzPadrao(), itens: [] });
var CHAVE = "minha-sala-3d-v2";
var ANTIGA = "minha-sala-3d-v1";
var casa = { disj: null, reg: null, piso: {}, ...(() => {
  try {
    return JSON.parse(localStorage.getItem("minha-casa-3d") || "{}");
  } catch (e) {
    return {};
  }
})() };
var CASA_ = "minha-casa-3d";
var guardaCasa = () => {
  try {
    localStorage.setItem(CASA_, JSON.stringify(casa));
  } catch (e) {
  }
};
function trocaCasa(id) {
  CASA_ = "minha-casa-3d" + (id ? "-" + id : "");
  for (const k in casa) delete casa[k];
  Object.assign(casa, { disj: null, reg: null, piso: {} });
  try {
    Object.assign(casa, JSON.parse(localStorage.getItem(CASA_) || "{}"));
  } catch (e) {
  }
}
var Memoria = class {
  constructor(inicial) {
    this.chave = inicial.proj === "sala" ? CHAVE : CHAVE + "-" + inicial.proj;
    this.inicial = copia(inicial);
    this.e = copia(inicial);
    this.voltas = [];
    this.idas = [];
    this.ouvintes = /* @__PURE__ */ new Set();
    this.salvos = [];
    this._le();
  }
  _le() {
    try {
      const s = JSON.parse(localStorage.getItem(this.chave) || "null");
      if (s && s.e && s.e.v === 3 && s.e.proj === this.inicial.proj && (s.e.geo || 0) === (this.inicial.geo || 0)) this.e = mescla(this.inicial, s.e);
      if (s && Array.isArray(s.salvos) && (!this.inicial.geo || s.e?.geo === this.inicial.geo)) this.salvos = s.salvos;
      else if (this.inicial.proj === "sala") this._daAntiga();
    } catch (e) {
      console.warn("memória", e.message);
    }
  }
  // o que dá para aproveitar da primeira versão do site: portas, cortina e luzes
  _daAntiga() {
    const a = JSON.parse(localStorage.getItem(ANTIGA) || "null");
    if (!a) return;
    if (typeof a.cortina === "number") this.e.cortina.abre = a.cortina;
    if (a.luz && typeof a.luz.int === "number") this.e.luz.g[0].int = Math.max(0.05, Math.min(1.5, a.luz.int));
  }
  guarda() {
    clearTimeout(this.t);
    this.t = setTimeout(() => {
      try {
        localStorage.setItem(this.chave, JSON.stringify({ e: this.e, salvos: this.salvos }));
      } catch (e) {
      }
    }, 250);
  }
  // grava agora, sem esperar
  ja() {
    clearTimeout(this.t);
    try {
      localStorage.setItem(this.chave, JSON.stringify({ e: this.e, salvos: this.salvos }));
    } catch {
    }
  }
  // f altera uma cópia; junta: mudanças seguidas com o mesmo nome viram um passo só
  muda(f, { junta = null } = {}) {
    const n2 = copia(this.e);
    const r = f(n2) || n2;
    if (JSON.stringify(r) === JSON.stringify(this.e)) return false;
    const agora = Date.now();
    if (!(junta && this.junta === junta && agora - this.quando < 1500)) {
      this.voltas.push(this.e);
      if (this.voltas.length > 80) this.voltas.shift();
    }
    this.junta = junta;
    this.quando = agora;
    this.idas = [];
    this.e = r;
    this._avisa("muda");
    return true;
  }
  desfaz() {
    if (!this.voltas.length) return false;
    this.idas.push(this.e);
    this.e = this.voltas.pop();
    this.junta = null;
    this._avisa("desfaz");
    return true;
  }
  refaz() {
    if (!this.idas.length) return false;
    this.voltas.push(this.e);
    this.e = this.idas.pop();
    this.junta = null;
    this._avisa("refaz");
    return true;
  }
  salva(nome) {
    this.salvos = this.salvos.filter((s) => s.nome !== nome);
    this.salvos.unshift({ nome, quando: Date.now(), e: copia(this.e) });
    this.salvos = this.salvos.slice(0, 20);
    this.guarda();
  }
  apaga(nome) {
    this.salvos = this.salvos.filter((s) => s.nome !== nome);
    this.guarda();
  }
  _avisa(q) {
    this.guarda();
    for (const f of this.ouvintes) f(this.e, q);
  }
};
var n = 0;
var novoId = (o) => o.replace(/[^a-z0-9]/gi, "") + "_" + Date.now().toString(36) + (n++).toString(36);

export {
  copia,
  mescla,
  GRUPOS,
  vazio,
  casa,
  guardaCasa,
  trocaCasa,
  Memoria,
  novoId
};
