import {
  feito,
  marca,
  varre
} from "./c_pecas_marcas.js";
import {
  F
} from "./c_pecas_fotos.js";
import {
  Molde,
  alea,
  contorno,
  fofo,
  ruido
} from "./c_nucleo_malha.js";
import {
  CanvasTexture,
  Color,
  LinearMipmapLinearFilter,
  SRGBColorSpace,
  Shape
} from "./c_build_three.module.js";

// v2/js/app/videos.js
var VIDEOS = [
  { id: "jogo_vasco", nome: "Vasco" },
  { id: "jogo_fla", nome: "Flamengo" },
  { id: "jogo_flu", nome: "Fluminense" },
  { id: "jogo_bota", nome: "Botafogo" },
  { id: "jogo", nome: "Jogo" },
  { id: "herois", nome: "Heróis" },
  { id: "titanic", nome: "Titanic" }
];
var banco = () => new Promise((ok, ruim) => {
  const r = indexedDB.open("casa-videos", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("v", { keyPath: "id", autoIncrement: true });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => ruim(r.error);
});
var noBanco = async (modo, f) => {
  const d = await banco();
  return new Promise((ok, ruim) => {
    const t = d.transaction("v", modo), q = f(t.objectStore("v"));
    t.oncomplete = () => {
      d.close();
      ok(q?.result);
    };
    t.onerror = t.onabort = () => {
      d.close();
      ruim(t.error);
    };
  });
};
var MEUS = /* @__PURE__ */ new Map();
var ordem = [];
var ehMeu = (id) => /^meu_/.test(id);
var url = (id) => MEUS.get(id)?.url || globalThis.CASA?.videos?.[id] || new URL(`../../video/${id}.mp4`, import.meta.url).href;
var LISTA = VIDEOS.map((v) => v.id);
var nomeDe = (id) => MEUS.get(id)?.nome || VIDEOS.find((v) => v.id === id)?.nome || "";
var ehVideo = (p) => p === "videos" || LISTA.includes(p) || ehMeu(p);
var Tocador = class {
  constructor() {
    this.els = [];
    this.i = 4;
    this.a = 0;
    this.uso = /* @__PURE__ */ new Map();
    this.som = false;
    this.falhas = 0;
    this.pronto = false;
    this.sem = /#semvideo/.test(globalThis.location?.hash || "") || !!globalThis.CASA?.semVideo;
  }
  // no site aberto a TV só tem o que a pessoa colocar; no programa os vídeos dela já vêm junto
  get meus() {
    return ordem.filter((id) => MEUS.has(id)).map((id) => ({ id, nome: MEUS.get(id).nome }));
  }
  get prontos() {
    return this.semProntos ? [] : VIDEOS;
  }
  _soMeus() {
    if (this.semProntos) return;
    this.semProntos = true;
    for (let i = LISTA.length - 1; i >= 0; i--) if (!ehMeu(LISTA[i])) LISTA.splice(i, 1);
    this.i = 0;
  }
  _entra(m) {
    const id = "meu_" + m.id;
    if (MEUS.has(id)) return id;
    MEUS.set(id, { nome: m.nome, url: URL.createObjectURL(m.arq), n: m.id });
    ordem.push(id);
    LISTA.push(id);
    return id;
  }
  async inicia() {
    if (this.lidos) return this.lidos;
    return this.lidos = (async () => {
      if (!globalThis.programa && !globalThis.CASA?.videos) {
        const ok = await fetch(url("jogo"), { method: "HEAD" }).then((r) => r.ok).catch(() => false);
        if (!ok) this._soMeus();
      }
      try {
        for (const m of await noBanco("readonly", (s) => s.getAll())) this._entra(m);
      } catch {
      }
      this.sem = !LISTA.length;
      if (this.els.length && LISTA.length) this._recomeca();
      this.aoMudar?.();
      return this;
    })();
  }
  _recomeca(k = 0) {
    this.falhas = 0;
    this.erro = null;
    this.sem = false;
    this._cria();
    const v = this.els[this.a];
    if (!v) return;
    this.i = Math.min(k, LISTA.length - 1);
    v.dataset.v = LISTA[this.i];
    v.src = url(LISTA[this.i]);
    this._ajusta();
  }
  async poe(arqs) {
    await this.inicia();
    let n = 0, cheio = false, id0 = null;
    for (const a of arqs) {
      if (!/^video\//.test(a.type) && !/\.(mp4|mov|m4v|webm|mkv)$/i.test(a.name)) continue;
      const m = { nome: a.name.replace(/\.[^.]+$/, "").replace(/_/g, " ").slice(0, 28), arq: a };
      try {
        m.id = await noBanco("readwrite", (s) => s.add({ nome: m.nome, arq: a }));
      } catch {
        cheio = true;
        m.id = "t" + Math.random().toString(36).slice(2);
      }
      const id = this._entra(m);
      id0 ||= id;
      n++;
    }
    if (n) {
      navigator.storage?.persist?.().catch(() => {
      });
      this._recomeca(LISTA.indexOf(id0));
    }
    return { n, id: id0, cheio };
  }
  async tira(id) {
    const m = MEUS.get(id);
    if (!m) return;
    MEUS.delete(id);
    ordem.splice(ordem.indexOf(id), 1);
    const era = LISTA.indexOf(id);
    LISTA.splice(era, 1);
    if (typeof m.n === "number") noBanco("readwrite", (s) => s.delete(m.n)).catch(() => {
    });
    if (!LISTA.length) {
      this.sem = true;
      this.els[this.a]?.pause();
      this.i = 0;
    } else if (era === this.i) this._recomeca(0);
    else if (era < this.i) this.i--;
    setTimeout(() => URL.revokeObjectURL(m.url), 2e3);
  }
  _cria() {
    if (this.sem || !LISTA.length || this.els.length || typeof document === "undefined") return;
    for (let k = 0; k < 2; k++) {
      const v = document.createElement("video");
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("muted", "");
      v.preload = k ? "metadata" : "auto";
      v.tabIndex = -1;
      v.setAttribute("aria-hidden", "true");
      v.style.cssText = "position:fixed;left:0;top:0;width:2px;height:2px;opacity:.01;pointer-events:none;z-index:-1";
      v.addEventListener("ended", () => {
        if (v === this.els[this.a]) this.proximo();
      });
      v.addEventListener("timeupdate", () => {
        if (v === this.els[this.a] && v.duration - v.currentTime < 12) this._prepara();
      });
      v.addEventListener("playing", () => {
        this.falhas = 0;
        this.sem = false;
      });
      v.addEventListener("error", () => {
        this.erro = v.error?.code;
        if (v === this.els[this.a] && ++this.falhas >= 3) this.sem = true;
        if (v === this.els[this.a] && this.falhas < 9) setTimeout(() => this.proximo(), 800);
      });
      document.body.append(v);
      this.els.push(v);
    }
    this.els[0].src = url(LISTA[this.i]);
    const t = () => {
      if (this._quer()) this._toca();
    };
    addEventListener("pointerdown", t, { passive: true });
    addEventListener("keydown", t);
    document.addEventListener("visibilitychange", () => this._ajusta());
    setInterval(() => this.vigia(), 1e3);
  }
  _segue() {
    const fixo = [...this.uso.values()].find((m) => LISTA.includes(m));
    return fixo ? LISTA.indexOf(fixo) : (this.i + 1) % LISTA.length;
  }
  _prepara() {
    const b = this.els[1 - this.a], id = LISTA[this._segue()];
    if (b.dataset.v === id) return;
    b.dataset.v = id;
    b.preload = "auto";
    b.src = url(id);
  }
  _toca() {
    const v = this.els[this.a];
    if (!v || !v.paused) return;
    v.muted = !this.som;
    v.play().catch(() => {
      v.muted = true;
      v.play().catch(() => {
      });
    });
  }
  _quer() {
    return this.uso.size > 0 && !document.hidden;
  }
  _ajusta() {
    const v = this.els[this.a];
    if (!v) return;
    if (this._quer()) this._toca();
    else v.pause();
  }
  proximo(id) {
    this._cria();
    if (!this.els.length) return;
    if (!LISTA.length) {
      this.sem = true;
      return;
    }
    const n = id ? Math.max(0, LISTA.indexOf(id)) : this._segue() % LISTA.length, velho = this.els[this.a], novo = this.els[1 - this.a];
    if (novo.dataset.v !== LISTA[n]) {
      novo.dataset.v = LISTA[n];
      novo.src = url(LISTA[n]);
    } else if (novo.currentTime > 0) novo.currentTime = 0;
    this.i = Math.max(0, n);
    this.a = 1 - this.a;
    velho.pause();
    velho.dataset.v = "";
    this._ajusta();
  }
  // cada tela ligada se inscreve; sem tela ligada o vídeo para e não gasta bateria
  usa(quem, modo) {
    const antes = this.uso.get(quem);
    if (antes === modo) return;
    this._cria();
    if (modo) this.uso.set(quem, modo);
    else this.uso.delete(quem);
    if (modo && LISTA.includes(modo) && LISTA[this.i] !== modo) this.proximo(modo);
    else this._ajusta();
  }
  comSom(s) {
    this._cria();
    this.som = s;
    for (const v of this.els) v.muted = !s;
    this._ajusta();
  }
  quadro() {
    const v = this.els[this.a];
    if (v && v.readyState >= 2 && v.videoWidth) return v;
    const w = this.els[1 - this.a];
    return w && w.readyState >= 2 && w.videoWidth ? w : null;
  }
  atual() {
    return LISTA[this.i];
  }
  // ligado e parado no mesmo ponto por 4 s: abre de novo; se não adiantar, passa para o próximo
  vigia() {
    const v = this.els[this.a];
    if (!v || !this._quer() || this.sem) {
      this.vg = null;
      return;
    }
    const n = performance.now(), g = this.vg;
    if (!g || g.v !== v || Math.abs(v.currentTime - g.t) > 0.05) {
      this.vg = { v, t: v.currentTime, n };
      if (g && g.v === v) this.tent = 0;
      return;
    }
    if (n - g.n < 4e3) return;
    this.vg = null;
    this.tent = (this.tent || 0) + 1;
    if (this.tent % 2) {
      const t = v.currentTime;
      v.load();
      if (t > 1) v.addEventListener("loadedmetadata", () => {
        v.currentTime = t;
      }, { once: true });
      this._toca();
    } else this.proximo();
  }
  estado() {
    const v = this.els[this.a], n = nomeDe(LISTA[this.i]);
    if (!this.uso.size) return "nenhuma TV ligada neste cômodo";
    if (this.sem) return "não consegui abrir os vídeos (erro " + (this.erro || "?") + ")";
    if (!v || v.error) return "erro " + (v?.error?.code || "?") + " em " + n;
    return (v.paused ? "parada em " : v.readyState < 2 ? "abrindo " : "passando ") + n;
  }
};
var tocador = new Tocador();

// v2/js/pecas/moderno.js
var PARADA = /#semvideo/.test(globalThis.location?.hash || "");
var PI = Math.PI;
var H2 = PI / 2;
var corLed = (c, k = 1) => {
  const q = new Color(c);
  const m = Math.max(q.r, q.g, q.b);
  return [q.r / m * k / 1.55, q.g / m * k / 0.95, q.b / m * k / 0.42];
};
var pol = (p) => [p * 0.0254 * 0.8716, p * 0.0254 * 0.4903];
var PROG = {
  paisagem(x, w, h, t) {
    const g = x.createLinearGradient(0, 0, 0, h);
    const q = 0.5 + 0.5 * Math.sin(t * 0.05);
    g.addColorStop(0, `hsl(${212 + q * 24},52%,${20 + q * 18}%)`);
    g.addColorStop(0.55, `hsl(${24 + q * 14},76%,${52 + q * 8}%)`);
    g.addColorStop(1, "#26323f");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    const sx = w * 0.64, sy = h * (0.42 + 0.05 * Math.sin(t * 0.05));
    const r = x.createRadialGradient(sx, sy, 2, sx, sy, h * 0.5);
    r.addColorStop(0, "rgba(255,240,205,.95)");
    r.addColorStop(0.1, "rgba(255,214,150,.75)");
    r.addColorStop(1, "rgba(255,170,90,0)");
    x.fillStyle = r;
    x.fillRect(0, 0, w, h);
    for (let c = 0; c < 4; c++) {
      x.beginPath();
      x.moveTo(0, h);
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        x.lineTo(u * w, h * (0.5 + c * 0.1 - 0.15 * Math.max(0, ruido(u * (2.4 + c) + t * 0.012 * (c + 1) + c * 7, c * 3, 1) + 0.35)));
      }
      x.lineTo(w, h);
      x.fillStyle = ["#7a5a66", "#54475c", "#33354a", "#181e2b"][c];
      x.fill();
    }
    x.fillStyle = "rgba(255,225,180,.20)";
    for (let i = 0; i < 16; i++) {
      const y = h * (0.9 + i * 7e-3);
      x.fillRect(sx - w * 0.12 + Math.sin(t * 1.3 + i) * w * 0.03, y, w * 0.24 * (0.6 + 0.4 * Math.sin(i * 2.1 + t)), 1.4);
    }
  },
  corrida(x, w, h, t) {
    x.fillStyle = "#0c1426";
    x.fillRect(0, 0, w, h * 0.5);
    const g = x.createLinearGradient(0, h * 0.2, 0, h * 0.5);
    g.addColorStop(0, "rgba(20,30,60,0)");
    g.addColorStop(1, "#d8703e");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h * 0.5);
    for (let i = 0; i < 26; i++) {
      const a = i * 37 % 100 / 100 * w, b = h * (0.08 + 0.24 * (i * 53 % 97) / 97);
      x.fillStyle = i % 3 ? "#16203a" : "#1d2a49";
      x.fillRect(a, h * 0.5 - b, w * 0.05, b);
      x.fillStyle = "rgba(255,215,150,.6)";
      for (let k = 0; k < 4; k++) if ((i * k + k) % 3) x.fillRect(a + w * 8e-3 + k % 2 * w * 0.02, h * 0.5 - b + 4 + k * 6, 3, 2);
    }
    const cu = Math.sin(t * 0.4) * w * 0.22;
    for (let i = 60; i > 0; i--) {
      const z0 = i / 60, y = h * 0.5 + h * 0.5 * Math.pow(1 - z0, 2.2), y1 = h * 0.5 + h * 0.5 * Math.pow(1 - (i - 1) / 60, 2.2);
      const c = w / 2 + cu * z0 * z0, l = w * 0.03 + w * 0.62 * Math.pow(1 - z0, 2.2);
      const k = Math.floor(1 / (1 - z0 + 0.06) * 2.2 - t * 9) & 1;
      x.fillStyle = k ? "#22402f" : "#1b3527";
      x.fillRect(0, y, w, y1 - y + 1);
      x.fillStyle = k ? "#c9c9cf" : "#a92f2b";
      x.fillRect(c - l * 1.12, y, l * 2.24, y1 - y + 1);
      x.fillStyle = k ? "#3b3d44" : "#35373d";
      x.fillRect(c - l, y, l * 2, y1 - y + 1);
      if (k) {
        x.fillStyle = "#d9d9dc";
        x.fillRect(c - l * 0.02, y, l * 0.04, y1 - y + 1);
      }
    }
    const cx = w / 2 + Math.sin(t * 0.9) * w * 0.05;
    x.fillStyle = "#101114";
    x.fillRect(cx - w * 0.085, h * 0.8, w * 0.17, h * 0.1);
    x.fillStyle = "#c2d4e2";
    x.fillRect(cx - w * 0.055, h * 0.75, w * 0.11, h * 0.06);
    x.fillStyle = "#ff3b2f";
    x.fillRect(cx - w * 0.08, h * 0.815, w * 0.03, h * 0.018);
    x.fillRect(cx + w * 0.05, h * 0.815, w * 0.03, h * 0.018);
    x.fillStyle = "#fff";
    x.font = `600 ${h * 0.07}px sans-serif`;
    x.fillText((212 + Math.sin(t) * 18 | 0) + " km/h", w * 0.77, h * 0.94);
  },
  lareira(x, w, h, t) {
    x.fillStyle = "#0a0605";
    x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = "lighter";
    for (let i = 0; i < 70; i++) {
      const f = (t * (0.45 + 0.3 * (i % 7) / 7) + i * 0.137) % 1, a = i * 0.618 % 1;
      const px = w * (0.18 + 0.64 * a) + Math.sin(t * 3 + i) * w * 0.02 * f, py = h * (0.92 - 0.72 * f * (1 - 0.7 * Math.abs(a - 0.5))), r = h * (0.17 * (1 - f) + 0.02);
      const g = x.createRadialGradient(px, py, 1, px, py, r);
      g.addColorStop(0, `rgba(255,${190 - 120 * f | 0},${70 - 60 * f | 0},${0.34 * (1 - f)})`);
      g.addColorStop(1, "rgba(180,30,0,0)");
      x.fillStyle = g;
      x.fillRect(px - r, py - r, r * 2, r * 2);
    }
    x.globalCompositeOperation = "source-over";
    x.fillStyle = "#1c100a";
    for (let i = 0; i < 4; i++) {
      x.save();
      x.translate(w * (0.28 + i * 0.15), h * 0.9);
      x.rotate((i % 2 ? 1 : -1) * 0.12);
      x.fillRect(-w * 0.14, -h * 0.035, w * 0.28, h * 0.07);
      x.restore();
    }
  },
  mar(x, w, h, t) {
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#9ccbe4");
    g.addColorStop(0.42, "#dcecf0");
    g.addColorStop(0.43, "#2b86a4");
    g.addColorStop(1, "#0c4f68");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 34; i++) {
      const k = i / 34, y = h * (0.44 + 0.56 * k * k);
      x.strokeStyle = `rgba(235,250,252,${0.08 + 0.3 * k * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 1.7))})`;
      x.lineWidth = 0.6 + k * 3.4;
      x.beginPath();
      for (let u = 0; u <= 24; u++) x.lineTo(u / 24 * w, y + Math.sin(u * 0.7 * (1.4 - k) + t * (1 + k) + i * 2) * h * 6e-3 * (1 + 3 * k));
      x.stroke();
    }
  }
};
var EH_VIDEO = /* @__PURE__ */ new Set(["videos", ...VIDEOS.map((v) => v.id)]);
var PROGRAMAS = [...EH_VIDEO, ...Object.keys(PROG)];
var ZX = 4;
var ZY = 2;
var CEL = typeof matchMedia !== "undefined" && matchMedia("(pointer:coarse)").matches;
var TelaViva = class {
  constructor(prog = "videos", w = CEL ? 768 : 1024, h = CEL ? 432 : 576) {
    this.asp = 16 / 9;
    this.c = document.createElement("canvas");
    this.c.width = w;
    this.c.height = h;
    this.x = this.c.getContext("2d", { willReadFrequently: false });
    this.p = prog;
    this.t = Math.random() * 20;
    this.ac = 1;
    this.on = 1;
    this.br = 1;
    this.tx = new CanvasTexture(this.c);
    this.tx.colorSpace = SRGBColorSpace;
    this.tx.flipY = true;
    this.tx.generateMipmaps = true;
    this.tx.minFilter = LinearMipmapLinearFilter;
    this.tx.anisotropy = Math.min(4, globalThis.ANISO || 16);
    this.zonas = new Float32Array(ZX * ZY * 3);
    this.r = document.createElement("canvas");
    this.r.width = 32;
    this.r.height = 18;
    this.rx = this.r.getContext("2d");
    this.m = document.createElement("canvas");
    this.m.width = 8;
    this.m.height = 6;
    this.mx = this.m.getContext("2d", { willReadFrequently: true });
    this.media = [0.3, 0.3, 0.3];
    this.passo(0, true);
  }
  passo(dt, ja) {
    this.t += dt;
    this.ac += dt;
    const alvo = this.on;
    this.br += (alvo - this.br) * Math.min(1, dt * 4);
    if (!alvo && this.br < 0.02) this.br = 0;
    const video = ehVideo(this.p);
    if (!ja) tocador.usa(this, video && alvo ? this.p : null);
    if (!ja && (this.ac < (video ? 0.032 : 0.05) || PARADA && this.t > 1.5 && this.br > 0.999)) return false;
    this.ac = 0;
    const { x } = this, w = this.c.width, h = this.c.height;
    x.globalAlpha = 1;
    const v = video && tocador.quadro();
    if (v) {
      const a = v.videoWidth / v.videoHeight, b = this.asp;
      let sw = v.videoWidth, sh = v.videoHeight;
      if (a > b) sw = sh * b;
      else sh = sw / b;
      x.drawImage(v, (v.videoWidth - sw) / 2, (v.videoHeight - sh) / 2, sw, sh, 0, 0, w, h);
    } else if (video && !tocador.sem) {
      x.fillStyle = "#07080a";
      x.fillRect(0, 0, w, h);
    } else PROG[video ? "paisagem" : this.p](x, w, h, this.t);
    if (this.br < 0.995) {
      x.fillStyle = `rgba(0,0,0,${1 - this.br})`;
      x.fillRect(0, 0, w, h);
    }
    this.tx.needsUpdate = true;
    if (!ja && (this.lq = (this.lq || 0) + 1) % 3) return true;
    this.rx.imageSmoothingQuality = "high";
    this.rx.drawImage(this.c, 0, 0, 32, 18);
    this.mx.drawImage(this.r, 0, 0, 8, 6);
    const d = this.mx.getImageData(0, 0, 8, 6).data, s = [0, 0, 0], Z = this.zonas.fill(0);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) {
      const q = (j * 8 + i) * 4, z = ((j / 3 | 0) * ZX + (i >> 1)) * 3;
      for (let k = 0; k < 3; k++) {
        const l = Math.pow(d[q + k] / 255, 2.2);
        s[k] += l / 48;
        Z[z + k] += l / 6;
      }
    }
    this.media = s;
    return true;
  }
  solta() {
    tocador.usa(this, null);
    this.tx.dispose();
  }
};
var NIT = 2.3;
function telaDe(m, w, h, z, prog, y = 0) {
  const tv2 = new TelaViva(prog);
  tv2.asp = w / h;
  tv2.ret = { o: [-w / 2, y - h / 2, z], u: [w, 0, 0], v: [0, h, 0] };
  m.face("tela", [-w / 2, y - h / 2, z], [w, 0, 0], [0, h, 0], { gi: false, nu: 1, nv: 1, eu: 1 / w, ev: 1 / h, uv: [0, 0] });
  m.luz({ tipo: 0, g: 6, p: [0, y, z + 4e-3], u: [w / 2, 0, 0], v: [0, h / 2, 0], n: [0, 0, 1], c: [NIT, NIT, NIT], area: w * h, r: 2e-3 });
  return { tv: tv2, mat: { cor: "#040405", rug: 0.16, f0: 0.05, det: null, tela: tv2.tx, emi: [NIT, NIT, NIT], grupo: -1 } };
}
var vivaTela = (p, q) => {
  p.tela = q.tv;
  p.aoVivo = (dt) => q.tv.passo(dt) ? "tela" : false;
  p.solta = () => q.tv.solta();
  return p;
};
function tv({ pol: p = 65, modo = "parede", prog = "videos" } = {}) {
  const [w, h] = pol(p), b = 6e-3;
  const m = new Molde("tv");
  const pe = modo === "pe", y0 = pe ? h / 2 + 0.075 : 0, z = pe ? 0 : 0.062;
  m.em(0, y0, z, () => {
    m.caixa("preto_liso", [w + b * 2, h + b * 2, 0.012], [0, 0, 6e-3], { r: 3e-3, L: 0.2 });
    m.caixa("preto_fosco", [w * 0.72, h * 0.52, 0.028], [0, -h * 0.12, -0.013], { r: 8e-3, L: 0.2 });
    for (const s of [-1, 1]) for (let i = 0; i < 9; i++) m.caixa("preto_liso", [w * 0.2, 22e-4, 12e-4], [s * w * 0.21, h * 0.085 - i * 62e-4, -0.0272], { r: 4e-4, s: 1, gi: false });
    for (let i = 0; i < 4; i++) {
      const y = -h * 0.12 + 0.045 - i * 0.026;
      m.caixa("ferro", [0.0145, 52e-4, 4e-3], [-w * 0.36 + 0, y, -0.014], { r: 6e-4, s: 1, gi: false });
    }
    m.caixa("preto_liso", [0.03, 0.02, 0.018], [w * 0.3, -h * 0.3, -0.034], { r: 3e-3, s: 2, gi: false });
    m.tubo("preto_liso", [[w * 0.3, -h * 0.3, -0.04], [w * 0.3, -h * 0.34, -0.046], [w * 0.27, -h * 0.42, -0.04], [w * 0.262, -h * 0.47, -0.03]], 32e-4, { n: 24, lados: 10, gi: false });
    m.tubo("preto_liso", [[-w * 0.36, -h * 0.12 + 0.045, -0.016], [-w * 0.375, -h * 0.16, -0.03], [-w * 0.3, -h * 0.34, -0.036], [-w * 0.262, -h * 0.47, -0.03]], 28e-4, { n: 28, lados: 10, gi: false });
    m.caixa("grafite_met", [w + b * 2, 4e-3, 0.0135], [0, -h / 2 - b + 2e-3, 66e-4], { r: 1e-3, gi: false });
    marca(m, "marca_tv", "samsung", 58e-4, [0, -h / 2 - b * 0.5 + 4e-4, 0.0121], { alto: 3e-4 });
  });
  let q;
  m.em(0, y0, 0, () => {
    q = telaDe(m, w, h, z + 0.0126, prog);
    q.tv.ret.o[1] += y0;
  });
  if (pe) for (const s of [-1, 1]) {
    m.em(s * w * 0.36, 0, 0, () => {
      m.tubo("grafite_met", [[0, 0.085, 0], [0, 0.03, 0.01], [0, 6e-3, 0.12]], 65e-4, { n: 16, lados: 10 });
      m.tubo("grafite_met", [[0, 0.085, 0], [0, 0.03, -0.01], [0, 6e-3, -0.11]], 65e-4, { n: 16, lados: 10 });
    });
  }
  else {
    const vx = p >= 60 ? 0.2 : p >= 48 ? 0.15 : 0.1, vy = Math.min(0.2, h * 0.26), yc = -h * 0.05, tw = vx * 2 + 0.1;
    for (const s of [-1, 1]) {
      m.caixa("ferro", [tw, 0.034, 25e-4], [0, yc + s * vy * 0.55, 125e-5], { r: 6e-4, s: 2, gi: false });
      for (const q2 of [-1, 1]) m.caixa("ferro", [tw, 25e-4, 0.013], [0, yc + s * vy * 0.55 + q2 * 0.0158, 65e-4], { r: 6e-4, s: 2, gi: false });
      for (const q2 of [-1, 1]) {
        m.caixa("ferro", [0.03, vy * 1.1, 22e-4], [q2 * vx * 0.55, yc, 11e-4], { r: 5e-4, s: 1, gi: false });
        m.em(q2 * (vx - 0.012), yc + s * vy * 0.55, 25e-4, () => {
          m.cilindro("cromo", 85e-4, 14e-4, { b: 3e-4, seg: 28, gi: false });
          m.cilindro("cromo", 62e-4, 62e-4, { y: 14e-4, b: 7e-4, seg: 6, gi: false });
          m.cilindro("ferro", 26e-4, 66e-4, { y: 13e-4, b: 2e-4, seg: 12, gi: false });
        }, [Math.PI / 2, 0, 0]);
        for (let k = 0; k < 3; k++) m.caixa("fundo_preto", [0.016, 62e-4, 3e-4], [q2 * (0.022 + k * 0.034), yc + s * vy * 0.55, 265e-5], { r: 1e-4, s: 1, gi: false });
      }
    }
    for (const q2 of [-1, 1]) {
      const x = q2 * vx;
      m.caixa("ferro", [0.024, vy * 2 + 0.05, 22e-4], [x, yc, 0.0338], { r: 6e-4, s: 2, gi: false });
      for (const e of [-1, 1]) m.caixa("ferro", [22e-4, vy * 2 + 0.05, 0.018], [x + e * 0.0109, yc, 0.0252], { r: 5e-4, s: 1, gi: false });
      for (const s of [-1, 1]) {
        m.caixa("ferro", [0.026, 0.012, 22e-4], [x, yc + s * vy * 0.55 + 0.021, 0.015], { r: 5e-4, s: 1, gi: false });
        m.em(x, yc + s * vy, 0.0326, () => {
          m.cilindro("cromo", 78e-4, 12e-4, { b: 3e-4, seg: 28, gi: false });
          m.cilindro("cromo", 56e-4, 5e-3, { y: 12e-4, b: 12e-4, seg: 30, gi: false });
        }, [-Math.PI / 2, 0, 0]);
      }
      m.em(x, yc - vy - 0.018, 0.02, () => m.cilindro("cromo", 3e-3, 0.012, { b: 4e-4, seg: 16, gi: false }), [-Math.PI / 2, 0, 0]);
      m.tubo("preto_liso", [[x, yc - vy - 0.022, 0.018], [x + 4e-3, yc - vy - 0.05, 0.018], [x - 2e-3, yc - vy - 0.075, 0.018]], 8e-4, { n: 10, lados: 6, gi: false });
    }
  }
  return vivaTela(feito(m, { tela: q.mat }, { dim: [w + 0.012, h + 0.012 + (pe ? 0.075 : 0), pe ? 0.24 : 0.078], kg: Math.round(p * p * 55e-4 + p * 0.05) }), q);
}
function monitor({ pol: p = 34, curvo = 1, prog = "corrida" } = {}) {
  const w = p * 0.0254 * 0.92, h = p * 0.0254 * 0.39, m = new Molde("mon");
  const y = 0.34;
  let q;
  m.em(0, y, 0, () => {
    m.caixa("preto_fosco", [w + 0.012, h + 0.018, 0.022], [0, -2e-3, -2e-3], { r: 5e-3, L: 0.15 });
    m.caixa("preto_fosco", [w * 0.55, h * 0.6, 0.03], [0, 0, -0.026], { r: 0.012, gi: false });
    q = telaDe(m, w, h, 0.0102, prog);
    q.tv.ret.o[1] += y;
  });
  m.caixa("grafite_met", [0.05, 0.3, 0.022], [0, 0.19, -0.05], { r: 4e-3, L: 0.15 });
  m.caixa("grafite_met", [0.26, 0.01, 0.2], [0, 5e-3, -0.02], { r: 4e-3, s: 3, L: 0.15 });
  return vivaTela(feito(m, { tela: q.mat }, { dim: [w + 0.012, y + h / 2, 0.2], kg: 7 }), q);
}
function soundbar({ w = 0.95 } = {}) {
  const m = new Molde("sb");
  m.caixa("tecido_som", [w, 0.062, 0.095], [0, 0.034, 0], { r: 0.02, s: 5, L: 0.12 });
  m.caixa("preto_liso", [w - 0.05, 3e-3, 0.07], [0, 0.0655, 0], { r: 1e-3, gi: false });
  for (const x of [-w * 0.35, w * 0.35]) m.caixa("borracha", [0.08, 4e-3, 0.06], [x, 2e-3, 0], { r: 1e-3, gi: false });
  return feito(m, { tecido_som: { cor: "#1a1b1d", rug: 0.92, det: "linho", detA: 1 } }, { dim: [w, 0.066, 0.095], kg: 3 });
}
function subwoofer() {
  const m = new Molde("sub");
  m.caixa("preto_fosco", [0.2, 0.36, 0.36], [0, 0.19, 0], { r: 0.012, s: 4, L: 0.14 });
  m.caixa("tecido_som", [0.176, 0.336, 6e-3], [0, 0.19, 0.181], { r: 2e-3, L: 0.14 });
  for (const x of [-0.07, 0.07]) for (const z of [-0.14, 0.14]) m.em(x, 0, z, () => m.cilindro("borracha", 0.012, 0.012, { gi: false, seg: 18 }));
  return feito(m, { tecido_som: { cor: "#141517", rug: 0.94, det: "linho" } }, { dim: [0.2, 0.37, 0.37], kg: 7 });
}
function caixaTeto({ r = 0.105 } = {}) {
  const m = new Molde("cxt");
  m.em(0, -1e-3, 0, () => {
    m.revolve("branco_fosco", [[r + 4e-3, 2e-3], [r + 4e-3, -4e-3], [r - 2e-3, -6e-3], [r - 4e-3, -4e-3]].reverse(), { seg: 56, gi: false });
    m.revolve("grade_som", [[0, -35e-4], [r - 4e-3, -35e-4]], { seg: 56, gs: 10 });
  });
  return feito(m, { grade_som: { cor: "#dedcd8", rug: 0.85, det: "linho" } }, { dim: [r * 2, 0.01, r * 2], kg: 2 });
}
function assistente({ cor = "#26282b" } = {}) {
  const m = new Molde("eco");
  const r = 0.072;
  m.esfera("malha", r, { y: r * 0.93, seg: 52 });
  m.revolve("anel", [[r * 0.52, 65e-4], [r * 0.6, 45e-4], [r * 0.72, 85e-4], [r * 0.66, 0.011]], { seg: 52, gi: false });
  m.cilindro("borracha", r * 0.5, 6e-3, { gi: false, seg: 40 });
  m.luz({ tipo: 2, g: 5, p: [0, 0.012, r * 0.9], c: corLed("#37b6ff", 6e-3), r: 0.02 });
  const p = feito(m, { malha: { cor, rug: 0.95, det: "linho", detA: 1 }, anel: { cor: "#fff", rug: 0.5, emi: corLed("#37b6ff"), emiI: 3, grupo: 5 } }, { dim: [0.145, 0.14, 0.145], kg: 1 });
  p.on = true;
  let t = 0, a0 = null, us = null;
  p.aoVivo = (dt, it) => {
    if (!it.falando) {
      if (us) {
        us.forEach((u, i) => u.value.copy(a0[i]));
        us = null;
        return true;
      }
      return false;
    }
    t += dt || 0.016;
    if (!us) {
      us = (it.malhas || []).map((m2) => m2.material.uniforms?.uEmi).filter((u) => u && u.value.length() > 0.5);
      a0 = us.map((u) => u.value.clone());
    }
    const k = 1.5 + 1.2 * Math.sin(t * 11) * Math.sin(t * 3.7);
    us.forEach((u, i) => u.value.copy(a0[i]).multiplyScalar(k));
    return "mini";
  };
  return p;
}
function consoleJogo({ pose = "deitado", slim = false } = {}) {
  const [a, b, c] = slim ? [0.358, 0.096, 0.216] : [0.39, 0.104, 0.26];
  const m = new Molde("cons");
  const corpo = () => {
    const n = b * 0.6;
    m.caixa("preto_brilho", [a * 0.955, n, c * 0.93], [0, b * 0.5, -2e-3], { r: 0.011, s: 5, L: 0.1 });
    for (const s of [1, -1]) varre(m, "casca", (v) => [0, b * 0.5 + s * (b * 0.385 + 0.0125 * Math.pow(Math.max(0, v - 0.45) / 0.55, 2) + 4e-3 * Math.pow(1 - Math.min(1, v / 0.2), 2)), (v - 0.5) * c], () => [1, 0, 0], (v) => a / 2 * (1 - 0.05 * Math.pow(Math.abs(v - 0.5) * 2, 5)), (v) => 52e-4 * Math.pow(Math.max(0, Math.sin(Math.min(1, Math.min(v, 1 - v) * 14) * H2)), 0.6) + 2e-4, { nu: 72, nv: 56, gu: 12, gv: 6, n: 7, esc: [0.8, 0.3], dobra: s > 0 ? -0.055 : 0.055 });
    for (const s of [1, -1]) m.caixa("azul_led", [a * 0.9, 16e-4, 16e-4], [0, b * 0.5 + s * (n / 2 - 35e-4), c * 0.462], { r: 4e-4, gi: false });
    for (let i = 0; i < 34; i++) for (const s of [1, -1]) m.caixa("fundo_preto", [52e-4, 22e-4, 2e-3], [(i - 16.5) * a * 0.026, b * 0.5 + s * n * 0.3, c * 0.4634], { r: 4e-4, gi: false, s: 1 });
    for (const x of [-0.012, 0.012]) m.caixa("grafite", [95e-4, 35e-4, 16e-4], [x + a * 0.18, b * 0.5, c * 0.4635], { r: 8e-4, gi: false });
    m.caixa("grafite", [0.013, 55e-4, 14e-4], [-a * 0.16, b * 0.5, c * 0.4635], { r: 8e-4, gi: false });
    m.em(a * 0.36, b * 0.5, c * 0.4632, () => m.cilindro("grafite", 45e-4, 12e-4, { seg: 26, gi: false }), [H2, 0, 0]);
    marca(m, "marca_ps", "playstation", 0.0165, [a * 0.4, b * 0.5 + n / 2 + 62e-4, -c * 0.3], { alto: 8e-4, rot: [-H2, 0, 0] });
    m.luz({ tipo: 2, g: 5, p: [0, b * 0.5, c / 2 + 0.03], c: corLed("#6db4ff", 35e-4), r: 0.02 });
  };
  if (pose === "pe") {
    m.cilindro("preto_fosco", 0.07, 0.01, { seg: 52 });
    m.em(0, 0.01, 0, () => m.em(b * 0.5, a / 2, 0, corpo, [0, 0, H2]));
  } else {
    corpo();
    for (const x of [-0.12, 0.12]) for (const z of [-0.07, 0.07]) m.caixa("borracha", [0.03, 0.01, 0.012], [x, 7e-3, z], { r: 2e-3, gi: false });
  }
  const d = pose === "pe" ? [b + 0.02, a + 0.01, c] : [a, b + 0.012, c];
  return feito(m, { casca: { cor: "#e9e8e5", rug: 0.46, det: "plastico", detA: 1.2 }, azul_led: { cor: "#cfe4ff", rug: 0.4, emi: corLed("#e9f1ff"), emiI: 2.4, grupo: 5 }, marca_ps: { cor: "#17181a", rug: 0.28, det: "polido" } }, {
    dim: d,
    kg: slim ? 3.2 : 4.2,
    ventila: 0.1,
    on: 1,
    sozinha: true,
    // azul pulsando enquanto acorda, branco depois; ao desligar pisca e apaga no laranja do repouso
    aoVivo(dt, it) {
      const p = it.peca, on = !!p.on;
      if (p._on === void 0) {
        p._on = on;
        p._t = 99;
      }
      if (p._on !== on) {
        p._on = on;
        p._t = 0;
      }
      if (p._t > 6) return false;
      p._t += Math.min(dt, 0.1);
      const T = p._t, B = [0.1, 0.32, 1], W = [0.86, 0.93, 1], L = [1, 0.42, 0.06], mix = (a2, b2, k) => a2.map((x, i) => x + (b2[i] - x) * Math.max(0, Math.min(1, k)));
      let c2 = W, f = 1;
      if (on) {
        const pul = 0.5 - 0.5 * Math.cos((T - 0.25) * PI * 2 / 0.95);
        c2 = mix(B, W, (T - 2.9) / 0.8);
        f = T < 0.25 ? 0 : T < 2.65 ? 0.12 + 0.95 * pul : Math.min(1, 0.2 + (T - 2.65) * 1.2);
      } else if (T < 2.1) {
        f = 0.18 + 0.82 * (0.5 + 0.5 * Math.cos(T * PI * 2 / 0.7));
      } else {
        c2 = L;
        f = T < 4.2 ? Math.min(0.8, (T - 2.1) * 2) : Math.max(0, 0.8 * (1 - (T - 4.2) / 1.2));
      }
      if (T > 6) {
        c2 = W;
        f = on ? 1 : 0;
      }
      for (const g of it.malhas) if (g.parte.mat === "azul_led") {
        const u = g.material.uniforms;
        g.e0 ||= u.uEmi.value.clone();
        const s = Math.max(g.e0.x, g.e0.y, g.e0.z);
        u.uEmi.value.set(c2[0] * s, c2[1] * s * 0.72, c2[2] * s * 0.72);
        u.uLig.value = f;
      }
      it.tom = { f, cor: c2 };
      return "mini";
    }
  });
}
function controle() {
  const m = new Molde("ctrl");
  const y = 0.028;
  m.em(0, y, -0.012, () => m.superficie("casca", (u, v) => {
    const A = u * PI * 2, t = (v - 0.5) * PI, r = Math.pow(Math.cos(t), 0.55), c = Math.cos(A), s = Math.sin(A), k = Math.pow(Math.abs(c) ** 3.2 + Math.abs(s) ** 3.2, -1 / 3.2);
    return [c * k * 0.066 * r, Math.sin(t) * 0.0165 - 0.05 * (c * k) ** 2 * 0.1, -s * k * 0.031 * r];
  }, { nu: 64, nv: 26, gu: 10, gv: 4, ciclo: true }));
  for (const q of [-1, 1]) {
    const C = (v) => {
      const t = v;
      return [q * (0.049 + 0.026 * Math.sin(t * H2 * 0.95)), y - 2e-3 - 0.016 * t * t, -0.022 + 0.082 * t];
    };
    varre(m, "casca", C, () => [1, 0, -0.25 * q], (v) => 0.0225 * Math.pow(Math.max(0, Math.sin(Math.min(1, (v * 1 + 0.1) * 3) * H2)), 0.5) * Math.pow(Math.max(0, Math.cos(Math.max(0, (v - 0.72) / 0.28) * H2)), 0.55) * (1 - 0.24 * v) + 3e-4, (v) => 0.017 * Math.pow(Math.max(0, Math.sin(Math.min(1, (v + 0.1) * 3) * H2)), 0.5) * Math.pow(Math.max(0, Math.cos(Math.max(0, (v - 0.72) / 0.28) * H2)), 0.55) * (1 - 0.12 * v) + 3e-4, { nu: 36, nv: 44, gu: 7, gv: 5, n: 2.3, esc: [0.12, 0.1] });
  }
  m.caixa("preto_fosco", [0.048, 0.01, 0.03], [0, y + 0.0118, -6e-3], { r: 4e-3, s: 4, gi: false });
  m.caixa("casca", [0.054, 4e-3, 0.03], [0, y + 0.0162, -0.024], { r: 18e-4, s: 3, gi: false });
  m.caixa("azul_led", [0.055, 12e-4, 0.0305], [0, y + 0.0145, -0.024], { r: 5e-4, gi: false });
  for (const q of [-1, 1]) {
    m.em(q * 0.0235, y + 0.013, 8e-3, () => {
      m.cilindro("preto_brilho", 0.0125, 22e-4, { gi: false, seg: 36 });
      m.cilindro("preto_fosco", 52e-4, 8e-3, { gi: false, seg: 22 });
      m.revolve("borracha", [[52e-4, 7e-3], [85e-4, 88e-4], [92e-4, 0.0105], [88e-4, 0.0118], [68e-4, 0.0112], [0, 0.0104]], { seg: 36, gi: false });
    });
    m.em(q * 0.048, y + 0.0142, -0.017, () => {
      for (let i = 0; i < 4; i++) {
        const a = i * H2;
        q > 0 ? m.em(Math.cos(a) * 95e-4, 0, Math.sin(a) * 95e-4, () => m.revolve("botao", [[46e-4, 0], [46e-4, 26e-4], [4e-3, 33e-4], [0, 35e-4]], { seg: 26, gi: false })) : m.em(Math.cos(a) * 72e-4, 12e-4, Math.sin(a) * 72e-4, () => m.caixa("botao", [85e-4, 34e-4, 66e-4], [0, 0, 0], { r: 14e-4, s: 3, gi: false }), [0, -a, 0]);
      }
    });
    m.caixa("preto_fosco", [0.03, 0.01, 0.01], [q * 0.045, y + 4e-3, -0.041], { r: 42e-4, s: 4, gi: false });
  }
  return feito(m, { casca: { cor: "#e6e5e2", rug: 0.5, det: "plastico", detA: 1.3 }, botao: { cor: "#c9cace", rug: 0.3, det: "polido" }, azul_led: { cor: "#cfe4ff", rug: 0.4, emi: corLed("#4c9dff"), emiI: 2, grupo: 5 } }, { dim: [0.16, 0.058, 0.106], kg: 0.3 });
}
function split({ marca: M = "samsung" } = {}) {
  const lg = M === "lg", [w, h, d] = lg ? [0.837, 0.308, 0.189] : [0.82, 0.299, 0.215], m = new Molde("split_" + M), k = h / 0.299, q = d / 0.215, S = Shape;
  const P = (z, y) => [-z * q, y * k], fig = (L2) => {
    const f = new S();
    L2.forEach((a, i) => a.length === 2 ? f[i ? "lineTo" : "moveTo"](...P(...a)) : f.quadraticCurveTo(...P(a[0], a[1]), ...P(a[2], a[3])));
    return f;
  };
  const aberto = fig([[0, -0.1495], [0.088, -0.1495], [0.093, -0.1455], [0.08, -0.118], [0.075, -0.085, 0.1, -0.066], [0.15, -0.056], [0.192, -0.056], [0.196, -0.052], [0.196, 0.12], [0.196, 0.1475, 0.166, 0.1495], [0, 0.1495]]), lado = fig([[0, -0.1495], [0.092, -0.1495], [0.11, -0.149, 0.124, -0.137], [0.196, -0.074], [0.204, -0.066, 0.204, -0.052], [0.204, 0.118], [0.204, 0.1495, 0.172, 0.1495], [0, 0.1495]]), b = 0.011;
  m.em(-w / 2 + b, 0, 0, () => m.extrude("branco_liso", aberto, w - 2 * b, { b: 0, L: 0.1 }), [0, H2, 0]);
  for (const x of [-w / 2, w / 2 - b]) m.em(x, 0, 0, () => m.extrude("branco_liso", lado, b, { b: 25e-4, s: 4, L: 0.14 }), [0, H2, 0]);
  const zf = 0.2 * q;
  m.superficie("frente", (u, v) => {
    const y = (-0.05 + 0.186 * v) * k, x = (u - 0.5) * (w - 2 * b - 24e-4);
    const t2 = Math.max(0, (v - 0.86) / 0.14);
    return [x, y + t2 * t2 * 4e-3, zf + 16e-4 - 0.02 * t2 * t2 * q + 22e-4 * Math.sin(v * PI)];
  }, { nu: 4, nv: 40, gu: 8, gv: 4 });
  m.caixa("frente", [w - 2 * b - 24e-4, 22e-4, 0.01 * q], [0, -0.0502 * k, zf - 32e-4], { r: 8e-4, gi: false });
  for (let i = 0; i < 9; i++) m.caixa("sombra_ar", [w - 0.09, 8e-4, 62e-4 * q], [0, h / 2 + 1e-4, (0.03 + i * 0.0135) * q], { r: 2e-4, s: 1, gi: false });
  for (const x of [-0.25, 0, 0.25]) m.caixa("branco_liso", [6e-3, 16e-4, 0.122 * q], [x, h / 2 + 3e-4, 0.084 * q], { r: 4e-4, s: 1, gi: false });
  m.caixa("sombra_ar", [w - 2 * b, 2e-3, 0.09 * q], [0, -0.0585 * k, 0.142 * q], { r: 0, gi: false });
  m.no("turb", [0, -0.094 * k, 0.103 * q], () => {
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * PI * 2;
      m.em(0, Math.cos(a) * 0.02, Math.sin(a) * 0.02, () => m.caixa("turbina", [w - 0.06, 12e-4, 0.01], [0, 0, 0], { r: 3e-4, s: 1, gi: false }), [a + 0.6, 0, 0]);
    }
  });
  const nl = 12;
  for (let i = 0; i < nl; i++) {
    const x = -w / 2 + 0.055 + i * (w - 0.11) / (nl - 1);
    m.no("lam" + i, [x, -0.099 * k, 0.128 * q], () => {
      m.extrude("cinza_claro", (() => {
        const f = new S();
        f.moveTo(0, -0.017);
        f.quadraticCurveTo(-0.03, -0.019, -0.034, -4e-3);
        f.lineTo(-0.03, 0.014);
        f.lineTo(0, 0.017);
        f.closePath();
        return f;
      })(), 16e-4, { b: 4e-4, s: 1, gi: false });
    });
  }
  const c0 = [0.0955 * q, -0.1465 * k], c1 = [0.1985 * q, -0.056 * k], L = Math.hypot(c1[0] - c0[0], c1[1] - c0[1]), an = Math.atan2(c1[1] - c0[1], c1[0] - c0[0]);
  m.no("aba", [0, c0[1], c0[0]], () => m.em(0, 0, 0, () => {
    for (const [off, inv, mat] of [[-62e-4, false, "frente"], [-28e-4, true, "cinza_claro"]]) m.superficie(mat, (u, v) => {
      const t2 = 4e-3 + v * (L - 6e-3);
      return [(u - 0.5) * (w - 2 * b - 6e-3), off - 75e-4 * Math.sin(v * PI), t2];
    }, { nu: 4, nv: 18, gu: 8, gv: 2, inv, dupla: false, gi: !inv });
    for (const v of [4e-3, L - 2e-3]) m.caixa("frente", [w - 2 * b - 6e-3, 36e-4, 14e-4], [0, -45e-4, v], { r: 6e-4, gi: false });
    for (const x of [-0.5, 0.5]) m.caixa("frente", [14e-4, 62e-4, L - 8e-3], [x * (w - 2 * b - 7e-3), -75e-4, L / 2], { r: 5e-4, gi: false });
    for (let i = 0; i < 5; i++) m.caixa("cinza_claro", [22e-4, 6e-3, L * 0.55], [(i - 2) * (w - 0.12) / 4, -45e-4, L * 0.42], { r: 6e-4, gi: false });
    if (!lg) for (const y of [L * 0.3]) m.caixa("sombra_ar", [w - 0.1, 6e-4, 1e-3], [0, -0.0128, y], { r: 0, gi: false });
  }, [-an, 0, 0]));
  m.no("aba2", [0, -0.092 * k, 0.148 * q], () => m.em(0, 0, 0, () => m.caixa("cinza_claro", [w - 0.05, 26e-4, 0.038], [0, 0, 0.013], { r: 12e-4, s: 3, gi: false }), [-0.55, 0, 0]));
  const SEG = [[0, 1, 0], [1, 0.5, 1], [1, -0.5, 1], [0, -1, 0], [-1, -0.5, 1], [-1, 0.5, 1], [0, 0, 0]], N = { 2: "1101101", 3: "1111001" }, zd = zf + 16e-4 + 2e-3;
  const dig = (n, x) => SEG.forEach(([a, e, v], i) => {
    if (N[n][i] === "1") m.caixa("num_led", v ? [21e-4, 88e-4, 3e-4] : [88e-4, 21e-4, 3e-4], [x + a * 52e-4, e * 0.0102 + 0.018 * k, zd], { r: 1e-4, s: 1, gi: false });
  });
  dig(2, w / 2 - 0.082);
  dig(3, w / 2 - 0.064);
  m.em(w / 2 - 0.0525, 0.0265 * k, zd, () => m.revolve("num_led", [[9e-4, 0], [19e-4, 0], [19e-4, 3e-4], [9e-4, 3e-4]], { seg: 18, gi: false }), [H2, 0, 0]);
  m.em(w / 2 - 0.03, 0.018 * k, zd - 1e-4, () => m.cilindro("num_led", 16e-4, 4e-4, { seg: 18, gi: false, b: 1e-4 }), [H2, 0, 0]);
  if (lg) marca(m, "marca_ar", "lg", 0.02, [0, 0.012 * k, zf + 34e-4]);
  else marca(m, "marca_ar", "samsung", 0.0125, [-w / 2 + 0.09, 0.018 * k, zf + 34e-4]);
  m.caixa("sombra_ar", [6e-3, 0.03, 4e-4], [w / 2 - 0.0105, -0.02 * k, zf + 4e-3], { r: 0, gi: false });
  let t = 0, ba = 0;
  return feito(m, { num_led: { cor: "#8b9190", rug: 0.4, emi: [0.7, 1, 0.95], emiI: 3.2, grupo: -1 }, frente: { cor: "#efefec", rug: 0.22, det: "polido", f0: 0.045 }, sombra_ar: { cor: "#23262a", rug: 0.8 }, turbina: { cor: "#31363b", rug: 0.5, det: "plastico" }, marca_ar: { cor: lg ? "#8c8f93" : "#9a9da1", rug: 0.3, met: 0.6 } }, {
    dim: [w, h, d],
    kg: lg ? 8.7 : 9.5,
    on: 1,
    sozinha: true,
    ar: { larg: w, vel: 1, incl: 0 },
    marca: M,
    // abre devagar como motor de passo, só depois a turbina ganha força; ao desligar seca a turbina e fecha
    aoVivo(dt, it) {
      const p = it.peca, n = it.nos, liga = p.on ? 1 : 0;
      dt = Math.min(dt, 0.05);
      if (p._f === void 0) {
        p._f = liga;
        p._v = liga;
        p._l = liga;
      }
      const quer = liga || p._v > 0.12 ? 1 : 0, vf = 0.42 * dt;
      p._f += Math.max(-vf, Math.min(vf, quer - p._f));
      p._v += ((liga && p._f > 0.7 ? 1 : 0) - p._v) * Math.min(1, dt * (liga ? 0.9 : 0.7));
      p._l += (liga - p._l) * Math.min(1, dt * 6);
      t += dt * p._v;
      const f = p._f * p._f * (3 - 2 * p._f);
      n.aba.rotation.x = f * (an + 0.16 + 0.3 * p._v * (1 + Math.sin(t * 0.75)));
      n.aba2.rotation.x = f * (0.55 + 0.22 * p._v * (1 + Math.sin(t * 0.75 - 0.4)));
      ba += dt * p._v * 26;
      n.turb.rotation.x = ba;
      for (let i = 0; i < nl; i++) n["lam" + i].rotation.y = 0.5 * p._v * Math.sin(t * 0.42);
      for (const g of it.malhas) if (g.parte.mat === "num_led") g.material.uniforms.uLig.value = p._l * (p._f < 0.98 && liga ? 0.55 + 0.45 * Math.sin(p._f * 40) : 1);
      p.ar.vel = p._v * f;
      p.ar.incl = n.aba.rotation.x - an;
      return liga || p._f > 0 || p._l > 0.01 || p._v > 0.02 ? "mini" : false;
    }
  });
}
function umidificador({ cor = "#e9e6df" } = {}) {
  const m = new Molde("umi");
  m.revolve("corpo", [[0, 0], [0.06, 0], [0.066, 6e-3], [0.07, 0.05], [0.066, 0.15], [0.05, 0.195], [0.022, 0.212], [0.013, 0.216]], { seg: 52, gs: 14 });
  m.revolve("anel", [[0.0655, 0.03], [0.0715, 0.034], [0.0712, 0.04], [0.0668, 0.044]], { seg: 52, gi: false });
  m.revolve("fundo_preto", [[0, 0.2125], [0.013, 0.2145]], { seg: 24, gi: false });
  m.luz({ tipo: 2, g: 5, p: [0, 0.04, 0.1], c: [6e-3, 42e-4, 26e-4], r: 0.03 });
  return feito(m, { corpo: { cor, rug: 0.35, det: "polido" }, anel: { cor: "#fff", rug: 0.5, emi: [1, 0.7, 0.42], emiI: 3, grupo: 5 } }, { dim: [0.143, 0.216, 0.143], kg: 1.6, vapor: [0, 0.22, 0] });
}
function projetor() {
  const m = new Molde("proj");
  m.caixa("branco_fosco", [0.36, 0.13, 0.27], [0, 0.068, 0], { r: 0.03, s: 5, L: 0.12 });
  m.em(0.09, 0.07, 0.128, () => {
    m.revolve("preto_brilho", [[0, 0], [0.04, 0], [0.042, 4e-3], [0.04, 0.022], [0.034, 0.024], [0.03, 0.014], [0, 0.012]], { seg: 44, gi: false });
  }, [H2, 0, 0]);
  for (let i = 0; i < 9; i++) for (const q of [-1, 1]) m.caixa("fundo_preto", [16e-4, 35e-4, 0.12], [q * 0.1797, 0.044 + i * 65e-4, -0.02], { r: 5e-4, gi: false });
  for (let i = 0; i < 8; i++) m.caixa("fundo_preto", [0.1, 3e-3, 2e-3], [-0.09, 0.04 + i * 8e-3, 0.1345], { r: 5e-4, gi: false });
  return feito(m, {}, { dim: [0.36, 0.135, 0.27], kg: 4 });
}
function telaProjecao({ pol: p = 100, prog = "mar" } = {}) {
  const [w, h] = pol(p), m = new Molde("tproj");
  m.caixa("branco_fosco", [w + 0.16, 0.075, 0.08], [0, h / 2 + 0.09, 0.045], { r: 0.018, s: 4, L: 0.2 });
  m.caixa("fundo_preto", [w + 0.06, h + 0.12, 16e-4], [0, 0, 0.04], { r: 4e-4, L: 0.2 });
  m.caixa("branco_fosco", [w + 0.07, 0.022, 0.022], [0, -h / 2 - 0.065, 0.04], { r: 8e-3, L: 0.2 });
  let q;
  m.em(0, 0, 0, () => {
    q = telaDe(m, w, h, 0.0415, prog);
  });
  q.mat.emi = [1, 1, 1];
  q.mat.cor = "#cfcfcf";
  q.mat.rug = 0.95;
  for (const l of m.luzes || []) if (l.g === 6) l.c = [1, 1, 1];
  return vivaTela(feito(m, { tela: q.mat }, { dim: [w + 0.16, h + 0.22, 0.09], kg: 8 }), q);
}
function mouse() {
  const m = new Molde("mou");
  m.superficie("grafite", (u, v) => {
    const a = u * PI * 2, t = v * H2, r = Math.cos(t);
    return [Math.cos(a) * 0.031 * Math.pow(r, 0.7), 2e-3 + 0.036 * Math.sin(t) * (1 - 0.12 * Math.sin(a)), -Math.sin(a) * 0.06 * Math.pow(r, 0.7)];
  }, { nu: 36, nv: 14, gu: 8, gv: 3, ciclo: true });
  m.caixa("preto_brilho", [4e-3, 4e-3, 0.016], [0, 0.036, -0.024], { r: 15e-4, gi: false });
  return feito(m, {}, { dim: [0.062, 0.038, 0.12], kg: 0.1 });
}
function mousepad({ w = 0.8, d = 0.32, cor = "#17181b" } = {}) {
  const m = new Molde("mpad");
  m.caixa("pad", [w, 4e-3, d], [0, 2e-3, 0], { r: 15e-4, L: 0.12 });
  return feito(m, { pad: { cor, rug: 0.95, det: "linho" } }, { dim: [w, 4e-3, d], plano: true, kg: 0.4 });
}
function robo({ cor = "#1b1c1e" } = {}) {
  const m = new Molde("robo");
  const r = 0.168;
  m.revolve("corpo", [[0, 0.012], [r - 0.012, 0.012], [r, 0.022], [r + 2e-3, 0.05], [r, 0.078], [r - 8e-3, 0.085], [0, 0.086]], { seg: 72, gs: 18 });
  m.em(0, 0.086, -0.05, () => m.revolve("preto_brilho", [[0, 0], [0.042, 0], [0.042, 0.012], [0.038, 0.016], [0, 0.016]].slice(1), { seg: 48, gs: 8 }));
  m.caixa("preto_brilho", [0.05, 12e-4, 0.016], [0, 0.0865, 0.09], { r: 4e-4, gi: false });
  return feito(m, { corpo: { cor, rug: 0.3, det: "polido" } }, { dim: [0.34, 0.102, 0.34], kg: 3.5 });
}
function hexagonos({ n = 7, cor = "#ffb56b" } = {}) {
  const m = new Molde("hex");
  const r = 0.098, P = [[0, 0], [1, 0], [2, 0], [0.5, 1], [1.5, 1], [2.5, 1], [1, -1], [2, -1], [3, 0], [0, 1]].slice(0, n);
  const cx = P.reduce((s, p) => s + p[0], 0) / n, cy = P.reduce((s, p) => s + p[1], 0) / n;
  for (const [a, b] of P) {
    const x = (a - cx) * r * 1.76, y = (b - cy) * r * 1.53;
    const f = new Shape();
    for (let i = 0; i < 6; i++) {
      const t = PI / 6 + i * PI / 3;
      f[i ? "lineTo" : "moveTo"](Math.cos(t) * r, Math.sin(t) * r);
    }
    f.closePath();
    m.em(x, y, 0, () => {
      m.extrude("hexa", f, 0.012, { b: 4e-3, s: 3, gi: false });
      m.luz({ tipo: 0, g: 5, p: [0, 0, 0.014], u: [r * 0.8, 0, 0], v: [0, r * 0.8, 0], n: [0, 0, 1], c: corLed(cor, 0.55), area: r * r * 2.4, r: 4e-3 });
    });
  }
  return feito(m, { hexa: { cor: "#ffffff", rug: 0.6, emi: corLed(cor, 1), emiI: 0.95, grupo: 5 } }, { dim: [3.2 * r * 1.9, r * 4, 0.014], kg: 1 });
}
function barraLed({ h = 1.3, cor = "#ffd0a0" } = {}) {
  const m = new Molde("bled");
  m.cilindro("preto_fosco", 0.11, 0.012, { seg: 52 });
  m.caixa("preto_fosco", [0.022, h, 0.02], [0, h / 2 + 0.01, -0.012], { r: 3e-3, L: 0.2 });
  m.caixa("barra", [0.014, h - 0.02, 6e-3], [0, h / 2 + 0.01, 1e-3], { r: 2e-3, gi: false });
  m.luz({ tipo: 3, g: 5, p: [0, 0.03, 0.01], u: [0, h - 0.04, 0], n: [0, 0, 1], a: 1, c: corLed(cor, 1.9), area: h, r: 5e-3, b: 0.02 });
  return feito(m, { barra: { cor: "#fff", rug: 0.6, emi: corLed(cor, 1), emiI: 11, grupo: 5 } }, { dim: [0.22, h + 0.02, 0.22], kg: 2 });
}
function arandelaDupla({ cor = "#141415" } = {}) {
  const m = new Molde("ard");
  m.caixa("corpo", [0.075, 0.16, 0.07], [0, 0, 0.04], { r: 4e-3, s: 3, L: 0.1 });
  for (const s of [1, -1]) {
    m.em(0, s * 0.0803, 0.042, () => m.caixa("led_dec", [0.045, 1e-3, 0.04], [0, 0, 0], { r: 2e-4, gi: false }));
    m.luz({ tipo: 1, g: 5, p: [0, s * 0.086, 0.045], n: [0, s, 0], a: 0.62, b: 0.93, c: [2.1, 2.1, 2.1], r: 0.018 });
  }
  return feito(m, { corpo: { cor, rug: 0.5, det: "plastico" } }, { dim: [0.075, 0.16, 0.075], kg: 0.6 });
}
var folhaLonga = (m, mat, b, dir, L, larg, curva, torc = 0, nu = 5, nv = 16) => m.superficie(mat, (u, v) => {
  const a = (u - 0.5) * 2;
  const w = larg * Math.sin(Math.min(1, v * 1.02 + 0.04) * PI) ** 0.62 * (v > 0.98 ? 0.2 : 1);
  const q = v * L, c = curva * v * v;
  const y = b[1] + q * Math.cos(c), r = q * Math.sin(c);
  const t = torc * v;
  const dx = Math.cos(dir), dz = Math.sin(dir), px = -dz, pz = dx;
  return [b[0] + dx * (r + a * w * Math.sin(t)) + px * a * w * Math.cos(t), y + 0.18 * w * a * a, b[2] + dz * (r + a * w * Math.sin(t)) + pz * a * w * Math.cos(t)];
}, { nu, nv, gu: 1, gv: 3, dupla: true, esc: [larg * 2, L] });
var vasoP = (m, r, h, mat = "vaso") => {
  m.revolve(mat, [[0, 0], [r * 0.7, 0], [r * 0.76, 4e-3], [r * 0.98, h * 0.9], [r, h - 6e-3], [r - 4e-3, h], [r - 0.012, h], [r - 0.016, h - 0.02]], { seg: 56, gs: 14 });
  m.revolve("terra", [[r - 0.014, h - 0.024], [r * 0.5, h - 0.019], [0, h - 0.022]], { seg: 36, gs: 10 });
};
function espadaSaoJorge({ vaso = "#e6e3dc" } = {}) {
  const m = new Molde("esp_sj"), r = alea(5);
  vasoP(m, 0.13, 0.22);
  for (let i = 0; i < 17; i++) {
    const a = r() * PI * 2, q = 0.015 + r() * 0.07;
    folhaLonga(m, i % 3 ? "folha_sj" : "folha_sj2", [Math.cos(a) * q, 0.19, Math.sin(a) * q], a, 0.36 + r() * 0.38, 0.022 + r() * 0.013, 0.1 + r() * 0.22, (r() - 0.5) * 1.8);
  }
  return feito(m, { vaso: { cor: vaso, rug: 0.5, det: "polido" }, terra: { cor: "#2b1d14", rug: 0.98, det: "pelo" }, folha_sj: { cor: "#3f5f38", rug: 0.42, det: "couro", dupla: 1 }, folha_sj2: { cor: "#6f8446", rug: 0.42, det: "couro", dupla: 1 } }, { dim: [0.3, 0.92, 0.3], kg: 7 });
}
var folhaMonstera = (m, mat, L, r) => {
  const alt = (x, z) => -0.3 * x * x / L - 0.34 * (z / L) ** 2 * L * 0.5 + 0.06 * Math.abs(x);
  const N = 7;
  for (const q of [-1, 1]) for (let k = 0; k < N; k++) {
    const t = k / (N - 1), z0 = L * (0.02 + 0.86 * t), th = 1.92 - 1.55 * Math.pow(t, 0.9), l = L * (0.5 + 0.16 * Math.sin(t * PI * 0.9) - 0.3 * t * t) * (1 + 0.05 * (r() - 0.5)), W = L * (0.098 - 0.022 * t);
    const dx = Math.sin(th), dz = Math.cos(th);
    m.superficie(mat, (u, v) => {
      const s = (u - 0.5) * 2, w = W * (v < 0.72 ? 1.05 - 0.16 * Math.sin(v / 0.72 * PI) * (k ? 1 : 0.4) : Math.sqrt(Math.max(0, 1 - ((v - 0.72) / 0.28) ** 2)) * 1.05 + 1e-4), cv = 0.1 * L * v * v;
      const x = dx * v * l + dz * s * w, z = z0 + dz * v * l - dx * s * w + cv;
      return [q * Math.max(0, x), alt(x, z) - 0.02 * L * (1 - Math.min(1, Math.abs(s) * 7)) * (1 - v) - 0.01 * L * Math.abs(s) * v, z];
    }, { nu: 10, nv: 32, gu: 2, gv: 2, dupla: true, inv: q < 0, esc: [W * 2, l] });
  }
  m.superficie(mat, (u, v) => {
    const z = L * (-0.03 + 0.95 * v), w = L * 0.115 * Math.sin(Math.min(1, 0.18 + v * 1.5) * PI / 2) * Math.sqrt(Math.max(0, 1 - v ** 3)), x = (u - 0.5) * 2 * w;
    return [x, alt(x, z) - 35e-4 - 0.02 * L * Math.max(0, 1 - Math.abs(x) / L * 14) * (1 - v) * 0.6, z];
  }, { nu: 8, nv: 18, gu: 2, gv: 3, dupla: true, esc: [L * 0.2, L] });
  m.tubo("talo", Array.from({ length: 7 }, (_, i) => [0, alt(0, i / 6 * L) + 5e-4, i / 6 * L]), (t) => 26e-4 * (1 - 0.8 * t), { n: 14, lados: 6 });
};
function costelaAdao({ vaso = "#2a2b2d" } = {}) {
  const m = new Molde("monst"), r = alea(9);
  vasoP(m, 0.17, 0.3);
  const n = 12;
  for (let i = 0; i < n; i++) {
    const a = i * 2.399 + r() * 0.4, q = i / (n - 1), h = 0.3 + 0.62 * q + r() * 0.05, R = 0.16 + 0.17 * (1 - q * 0.75) + r() * 0.04;
    const B = [Math.cos(a) * 0.03, 0.27, Math.sin(a) * 0.03], T = [Math.cos(a) * R, 0.27 + h, Math.sin(a) * R];
    m.tubo("talo", [B, [Math.cos(a) * R * 0.4, 0.27 + h * 0.62, Math.sin(a) * R * 0.4], T], (t) => 58e-4 - 22e-4 * t, { n: 22, lados: 9 });
    const S = 0.25 + 0.07 * r() - (q > 0.85 ? 0.07 : 0);
    m.em(T[0], T[1], T[2], () => folhaMonstera(m, i % 4 === 3 ? "folha_n" : "folha_m", S, r), [0.42 + 0.3 * (1 - q) + r() * 0.16, H2 - a + (r() - 0.5) * 0.5, (r() - 0.5) * 0.3]);
  }
  return feito(m, { vaso: { cor: vaso, rug: 0.6, det: "polido" }, terra: { cor: "#2b1d14", rug: 0.98, det: "pelo" }, talo: { cor: "#5c7a3d", rug: 0.5, det: "plastico" }, folha_m: { cor: "#2c5429", rug: 0.44, det: "pintura", detA: 0.25, detN: 0.35, dupla: 1, f0: 0.04 }, folha_n: { cor: "#4f7a35", rug: 0.44, det: "pintura", detA: 0.25, detN: 0.35, dupla: 1, f0: 0.04 } }, { dim: [0.92, 1.22, 0.92], kg: 14 });
}
function jiboia({ comp = 0.62 } = {}) {
  const m = new Molde("jib"), r = alea(3);
  vasoP(m, 0.075, 0.12);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * PI * 2 + r() * 0.5, L = comp * (0.45 + 0.6 * r());
    const f = (k) => {
      const q = Math.min(1, k * 3);
      return [Math.cos(a) * (0.05 + 0.055 * q + 0.02 * k), Math.max(0.02 + 8e-3 * (i % 3), 0.115 + 0.035 * Math.sin(q * PI * 0.7) - Math.max(0, k - 0.22) * L), Math.abs(Math.sin(a)) * (0.05 + 0.05 * q) * (Math.sin(a) < 0 ? -0.25 : 1)];
    };
    m.tubo("talo", Array.from({ length: 10 }, (_, k) => f(k / 9)), 16e-4, { n: 26, lados: 5 });
    for (let k = 1; k < 10; k++) {
      const p = f(k / 10), s = k % 2 ? 1 : -1, z = 0.026 + 0.014 * r();
      m.em(...p, () => m.superficie(k % 4 ? "folha" : "folha2", (u, v) => {
        const t = (u - 0.5) * 2, w = z * Math.sin(Math.pow(v, 0.6) * PI) * 1.02;
        return [t * w, -0.2 * v * z + 0.25 * Math.abs(t) * w, v * z * 2.3];
      }, { nu: 6, nv: 9, gi: false, dupla: true, esc: [0.05, 0.08] }), [0.5 + r() * 0.4, H2 - a + s * 0.8, 0]);
    }
  }
  return feito(m, { vaso: { cor: "#efece6", rug: 0.35, det: "polido" }, terra: { cor: "#2b1d14", rug: 0.98, det: "pelo" }, talo: { cor: "#5a7a3a", rug: 0.5, det: "plastico" }, folha: { cor: "#4a7a35", rug: 0.38, det: "couro", dupla: 1 }, folha2: { cor: "#9bb05a", rug: 0.38, det: "couro", dupla: 1 } }, { dim: [0.24, 0.16, 0.22], kg: 1.2, desce: 0 });
}
var bloco = (m, T, d, c, o = {}) => m.caixa(T, d, c, { r: o.r ?? 0.045, s: 5, L: 0.13, Ld: 0.035, gi: o.gi ?? true, disp: fofo(d, { b: o.b ?? 0.018, ruga: 35e-4, esc: 6, s: o.s ?? 2 }) });
var vivo = (m, T, w, d, y, r = 0.05) => m.tubo(T, contorno(w, d, r, 6).map((p) => [p[0], y, p[1]]), 32e-4, { fechado: true, n: 130, lados: 7 });
function sofaRetratil({ w = 2, lug = 2, mat = null, aberto = 0, id = "sretr" } = {}) {
  const v0 = aberto;
  const m = new Molde(id), T = "tec";
  const d = 0.95, br = 0.16, wi = (w - br * 2) / lug, hs = 0.44;
  m.caixa(T, [w - 0.02, 0.17, d - 0.06], [0, 0.055 + 0.085, 0], { r: 0.02, s: 3, L: 0.18 });
  for (const s of [-1, 1]) {
    bloco(m, T, [br, 0.4, d], [s * (w / 2 - br / 2), 0.055 + 0.28, 0], { r: 0.05, b: 8e-3, s: s + 3 });
  }
  bloco(m, T, [w - 0.04, 0.46, 0.16], [0, 0.46, -d / 2 + 0.08], { r: 0.05, b: 6e-3 });
  for (const s of [-1, 1]) for (const z of [-1, 1]) m.cilindro("preto_fosco", 0.022, 0.055, { gi: false, seg: 20 });
  for (const s of [-1, 1]) for (const z of [-1, 1]) m.em(s * (w / 2 - 0.09), 0, z * (d / 2 - 0.09), () => m.cilindro("preto_fosco", 0.022, 0.055, { gi: false, seg: 20 }));
  for (let i = 0; i < lug; i++) {
    const x = -w / 2 + br + wi * (i + 0.5);
    m.no("assento" + i, [x, 0, aberto * 0.36], () => {
      bloco(m, T, [wi + 0.01, 0.17, d - 0.16], [0, hs - 0.085, 0.055], { s: i + 5, b: 0.024, r: 0.03 });
      m.em(0, 0, 0.055, () => vivo(m, T, wi - 4e-3, d - 0.172, hs - 4e-3, 0.03));
      m.caixa(T, [wi - 0.02, 0.12, d - 0.32], [0, 0.29, 0.1], { r: 0.01, s: 2, L: 0.2 });
    });
    m.no("encosto" + i, [x, hs + 0.02 - aberto * 0.02, -d / 2 + 0.21 + aberto * 0.17], () => {
      m.em(0, 0, 0, () => {
        m.em(0, 0.195, 0, () => {
          bloco(m, T, [wi + 8e-3, 0.45, 0.2], [0, 0, 0], { s: i + 9, b: 0.034, r: 0.045 });
          m.em(0, 0, 0, () => m.tubo(T, contorno(wi - 0.018, 0.424, 0.045, 6).map((q) => [q[0], q[1], 0.092]), 32e-4, { fechado: true, n: 130, lados: 7 }));
        }, [-0.16, 0, 0]);
        m.em(0, 0.46, -0.05, () => bloco(m, T, [wi - 6e-3, 0.22, 0.15], [0, 0, 0], { s: i + 12, b: 0.022, r: 0.05 }), [-0.1, 0, 0]);
      }, [-aberto * 0.38, 0, 0]);
    });
  }
  const p = feito(m, { tec: mat || F.tecido("#8d8882") }, { dim: [w, 1.02, d], assento: hs, extra: 0.36, kg: 62 + lug * 8, retratil: true });
  p.aberto = aberto;
  p._v = aberto;
  const poe = (it) => {
    for (let i = 0; i < lug; i++) {
      const a = it.nos["assento" + i], e = it.nos["encosto" + i];
      if (a) a.position.z = a.pos0.z + (p._v - v0) * 0.36;
      if (e) {
        e.rotation.x = -(p._v - v0) * 0.38;
        e.position.z = e.pos0.z + (p._v - v0) * 0.17;
        e.position.y = e.pos0.y - (p._v - v0) * 0.02;
      }
    }
  };
  p.aoVivo = (dt, it) => {
    const D = p.aberto - p._v;
    if (Math.abs(D) < 2e-3) {
      if (p._v !== p.aberto || !p._ini) {
        p._ini = 1;
        p._v = p.aberto;
        poe(it);
        return true;
      }
      return false;
    }
    p._v += Math.sign(D) * Math.min(Math.abs(D), dt * 0.55 * (0.25 + Math.min(1, Math.abs(D) * 4)));
    poe(it);
    return true;
  };
  return p;
}
function sofaCama({ w = 1.85, mat = null, aberto = 0 } = {}) {
  const v0 = aberto, sob = (v) => Math.max(0, v - 0.7) / 0.3 * 0.155;
  const m = new Molde("scama"), T = "tec", d = 0.92, hs = 0.42;
  for (const s of [-1, 1]) for (const z of [-1, 1]) m.em(s * (w / 2 - 0.1), 0, z * (d / 2 - 0.12), () => m.revolve("carvalho", [[0, 0], [0.014, 0], [0.022, 0.13], [0, 0.13]], { seg: 22, gi: false }));
  m.caixa(T, [w, 0.12, d - 0.1], [0, 0.19, 0], { r: 0.02, s: 3, L: 0.2 });
  m.no("cama", [0, sob(aberto), aberto * 0.68], () => {
    bloco(m, T, [w - 0.02, 0.13, 0.72], [0, 0.185, 0.06], { b: 0.012, s: 8, gi: !!aberto, r: 0.03 });
    m.em(0, 0, 0.06, () => vivo(m, T, w - 0.03, 0.706, 0.246, 0.03));
    for (const s of [-1, 1]) m.caixa("preto_fosco", [0.03, 0.12 + sob(aberto), 0.03], [s * (w / 2 - 0.12), 0.06 - sob(aberto) / 2, 0.34], { r: 4e-3, gi: false });
  });
  for (let i = 0; i < 3; i++) {
    const g = w / 3, x = -w / 2 + g * (i + 0.5);
    bloco(m, T, [g + 0.01, 0.17, 0.74], [x, hs - 0.085, 0.08], { b: 0.014, s: i + 3, r: 0.024 });
    m.em(x, 0, 0.08, () => vivo(m, T, g - 4e-3, 0.728, hs - 3e-3, 0.026));
  }
  m.no("dorso", [0, hs, -d / 2 + 0.23], () => {
    m.em(0, 0.195, -0.1, () => {
      for (let i = 0; i < 3; i++) {
        const g = w / 3, x = -w / 2 + g * (i + 0.5);
        bloco(m, T, [g + 0.01, 0.47, 0.17], [x, 0, 0], { b: 0.016, s: i + 5, r: 0.026 });
        m.tubo(T, contorno(g - 6e-3, 0.454, 0.026, 6).map((q) => [x + q[0], q[1], 0.0815]), 3e-3, { fechado: true, n: 120, lados: 7 });
      }
    }, [-0.2, 0, 0]);
  });
  const tc = mat || F.linho("#747d84");
  const p = feito(m, { tec: tc, costura: { cor: "#4b5054", rug: 0.9 } }, { dim: [w, 0.86, d], assento: hs, extra: 0.62, kg: 55, retratil: true });
  p.aberto = aberto;
  p._v = aberto;
  p.aoVivo = (dt, it) => {
    const D = p.aberto - p._v;
    const po = () => {
      const a = it.nos.cama;
      if (a) {
        a.position.z = a.pos0.z + (p._v - v0) * 0.68;
        a.position.y = a.pos0.y + sob(p._v) - sob(v0);
      }
    };
    if (Math.abs(D) < 2e-3) {
      if (!p._ini || p._v !== p.aberto) {
        p._ini = 1;
        p._v = p.aberto;
        po();
        return true;
      }
      return false;
    }
    p._v += Math.sign(D) * Math.min(Math.abs(D), dt * 0.5);
    po();
    return true;
  };
  return p;
}
function banqueta({ h = 0.46, cor = "#c9b79c", pe = "preto_fosco" } = {}) {
  const m = new Molde("banq");
  m.superficie("est", (u, v) => {
    const a = u * PI * 2, k = v < 0.5 ? 1 : Math.cos((v - 0.5) * 2 * H2);
    const y = v < 0.5 ? h - 0.085 + v * 2 * 0.055 : h - 0.03 + Math.sin((v - 0.5) * 2 * H2) * 0.03;
    const r = 0.185 * (v < 0.06 ? 0.94 + v : 1);
    return [Math.cos(a) * r * Math.max(k, 0), y, -Math.sin(a) * r * Math.max(k, 0)];
  }, { nu: 60, nv: 24, gu: 12, gv: 4, ciclo: true });
  m.cilindro("preto_fosco", 0.17, 0.012, { y: h - 0.095, gi: false, seg: 44 });
  for (let i = 0; i < 4; i++) {
    const a = PI / 4 + i * H2;
    m.tubo(pe, [[Math.cos(a) * 0.13, h - 0.09, Math.sin(a) * 0.13], [Math.cos(a) * 0.185, 4e-3, Math.sin(a) * 0.185]], 85e-4, { reto: true, lados: 12, gi: true });
  }
  m.tubo(pe, Array.from({ length: 28 }, (_, i) => {
    const a = i / 28 * PI * 2;
    return [Math.cos(a) * 0.168, 0.16, Math.sin(a) * 0.168];
  }), 55e-4, { fechado: true, n: 60, lados: 8 });
  return feito(m, { est: F.linho(cor) }, { dim: [0.38, h, 0.38], kg: 3.5, assento: h });
}

export {
  tocador,
  corLed,
  PROGRAMAS,
  ZX,
  ZY,
  TelaViva,
  NIT,
  tv,
  monitor,
  soundbar,
  subwoofer,
  caixaTeto,
  assistente,
  consoleJogo,
  controle,
  split,
  umidificador,
  projetor,
  telaProjecao,
  mouse,
  mousepad,
  robo,
  hexagonos,
  barraLed,
  arandelaDupla,
  espadaSaoJorge,
  costelaAdao,
  jiboia,
  sofaRetratil,
  sofaCama,
  banqueta
};
