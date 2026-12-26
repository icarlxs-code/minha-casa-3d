import {
  el
} from "./c_app_ui.js";
import "./c_app_estado.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import {
  CASA,
  LAJE
} from "./c_casa_planta.js";
import "./c_regras_energia.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/casa/encanamento.js
var PONTO = { chuveiro: ["Chuveiro", 2.05, 4.5, 50], lavatorio: ["Pia do banheiro", 0.6, 6, 40], bacia: ["Vaso", 0.22, 6, 100], duchinha: ["Ducha higiênica", 0.54, 4, 0], torneira: ["Pia da cozinha", 1.05, 8, 50], purificador: ["Purificador", 1.1, 1.5, 0], tanque: ["Tanque", 1.13, 10, 50], maquina: ["Máquina de lavar", 0.75, 9, 50] };
var CAIXA_L = 500;
var mede = (P) => {
  const L = [0];
  for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(...P[i].map((v, k) => v - P[i - 1][k])));
  return L;
};
var limpa = (P) => P.filter((p, i) => !i || Math.hypot(...p.map((v, k) => v - P[i - 1][k])) > 0.02);
function encanamento(estado, cat, pe = LAJE) {
  const pts = [], G = [];
  for (const c of CASA) {
    const e = estado(c.id), C = cat(c.id);
    if (!e || !C) continue;
    const vistos = /* @__PURE__ */ new Set();
    for (const i of e.itens) {
      const k = C[i.o]?.classe, P = PONTO[k];
      if (!P || vistos.has(k) || i.x == null) continue;
      vistos.add(k);
      pts.push({ id: c.id + "/" + i.id, comodo: c.id, item: i.id, nm: P[0], k, x: c.x + i.x, z: c.z + i.z, y: k === "chuveiro" ? Math.max(1.9, i.y || P[1]) : P[1], lpm: P[2], esg: P[3], on: i.on === true, c });
    }
    if (/cozinha/i.test(c.nome) && !vistos.has("torneira")) {
      const b = e.itens.find((i) => C[i.o]?.classe === "bancada" && i.x != null);
      if (b) {
        const P = PONTO.torneira;
        pts.push({ id: c.id + "/" + b.id, comodo: c.id, item: b.id, nm: P[0], k: "torneira", x: c.x + b.x, z: c.z + b.z, y: P[1], lpm: P[2], esg: P[3], on: false, c });
      }
    }
  }
  if (!pts.length) return null;
  const X0 = Math.min(...CASA.map((c) => c.x)), mx = pts.reduce((a, p) => a + p.x, 0) / pts.length, mz = pts.reduce((a, p) => a + p.z, 0) / pts.length;
  const T = [mx, pe + 0.62, mz], xc = Math.min(...pts.map((p) => p.c.x)) - 0.32, zi = Math.max(...pts.map((p) => p.z)) + 1.1, CI = [xc, -0.42, zi], RUA = [Math.min(X0, xc) - 0.9, -0.56, zi], L = pe + 0.1;
  const ramal = [], esgoto = [], registros = [];
  const por = {};
  for (const p of pts) (por[p.comodo] ||= []).push(p);
  let n = 0;
  for (const id in por) {
    const g = por[id], c = g[0].c, s = n++ * 0.05, pd = (p) => {
      const d = [[p.x - c.x, "e"], [c.x + c.W - p.x, "d"], [p.z - c.z, "f"], [c.z + c.D - p.z, "t"]].sort((a, b) => a[0] - b[0])[0][1];
      return d === "e" ? [c.x - 0.05, p.z] : d === "d" ? [c.x + c.W + 0.05, p.z] : d === "f" ? [p.x, c.z - 0.05] : [p.x, c.z + c.D + 0.05];
    };
    const m = g.map((p) => ({ p, w: pd(p) })), w0 = m.slice().sort((a, b) => b.p.y - a.p.y)[0].w;
    registros.push({ id, p: [w0[0], 1.8, w0[1]], nome: c.nome });
    for (const { p, w } of m) {
      const alto = Math.min(1.8, Math.max(0.5, p.y)), q = [[T[0], T[1] - 0.28, T[2]], [T[0], L + s, T[2]], [w0[0], L + s, T[2]], [w0[0], L + s, w0[1]], [w0[0], alto, w0[1]]];
      if (Math.abs(w[0] - w0[0]) > 0.02 && Math.abs(w[1] - w0[1]) > 0.02) {
        const naE = Math.abs(w0[0] - c.x) < 0.1 || Math.abs(w0[0] - c.x - c.W) < 0.1;
        q.push(naE ? [w0[0], alto, w[1]] : [w[0], alto, w0[1]]);
      }
      q.push([w[0], alto, w[1]], [w[0], p.y, w[1]], [p.x + (w[0] - p.x) * 0.35, p.y, p.z + (w[1] - p.z) * 0.35]);
      const P = limpa(q);
      ramal.push({ p, pts: P, L: mede(P) });
      if (p.esg) {
        const y0 = -0.1, q2 = [[p.x, p.k === "chuveiro" || p.esg === 100 ? -0.01 : 0.42, p.z], [p.x, y0, p.z]];
        const cai = p.esg === 100 ? 0.01 : 0.02, d1 = Math.abs(p.x - xc), d2 = Math.abs(p.z - zi);
        q2.push([xc, y0 - d1 * cai, p.z], [xc, Math.max(CI[1] + 0.04, y0 - d1 * cai - d2 * 0.01 - 0.03), zi]);
        const P2 = limpa(q2);
        esgoto.push({ p, pts: P2, L: mede(P2), mm: p.esg });
        if (p.k === "torneira") G.push([xc, y0 - d1 * cai, p.z]);
      }
    }
  }
  const rua = [[RUA[0], -0.3, zi + 0.28], [xc - 0.12, -0.3, zi + 0.28], [xc - 0.12, 0.75, zi + 0.28], [xc - 0.12, T[1] + 0.12, zi + 0.28], [xc - 0.12, T[1] + 0.12, T[2]], [T[0] - 0.2, T[1] + 0.12, T[2]]], vaso = pts.find((p) => p.k === "bacia"), vent = vaso ? [[vaso.x, -0.1, vaso.z], [xc - 0.02, -0.12, vaso.z], [xc - 0.02, pe + 0.95, vaso.z]] : null;
  return { pts, ramal, esgoto, registros, caixa: T, inspecao: CI, gordura: G[0] || null, rua: { pts: rua, L: mede(rua) }, saida: { pts: [CI, RUA], L: mede([CI, RUA]) }, vent };
}

// v2/js/app/mapa_agua.js
var n1 = (x) => x.toFixed(1).replace(".", ",");
var FRIA = "#4db8ff";
var ESG = "#c08a52";
var VENT = "#9aa4ae";
var REDE = "#7be0d0";
function abreAgua({ estado, cat, aqui, usa, energia, meu = true }) {
  document.getElementById("mapa")?.remove();
  const R = encanamento(estado, cat);
  const cv = el("canvas", { "aria-label": "Mapa da água da casa. Arraste para girar.", role: "img" }), lista = el("div", { class: "mapa-l" }), txt = el("p", { id: "mapa-t", "aria-live": "polite", textContent: R ? "Abra uma peça na lista ou toque nela no desenho e veja por onde a água passa." : "Nenhum cômodo desta casa tem ponto de água montado ainda." }), conta = el("p", { class: "agua-c" });
  let vivo = true;
  const fora = () => {
    vivo = false;
    d.remove();
  };
  const d = el("section", { id: "mapa", class: "agua", role: "dialog", "aria-label": "Água da casa" }, el("div", { class: "mapa-c" }, el("div", { class: "mapa-x" }, el("button", { textContent: "Energia", onclick: () => {
    fora();
    energia();
  } }), el("button", { textContent: "Água", "aria-current": "true" })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: fora })), cv, el("div", { class: "mapa-b" }, txt, conta, lista, el("ul", { class: "agua-l" }, ...[[FRIA, "Água limpa, da caixa até a peça"], [ESG, "Esgoto, descendo até a rua"], [REDE, "Entrada da rua para a caixa"], [VENT, "Respiro: solta o ar e segura o cheiro"]].map(([c, t2]) => el("li", {}, el("i", { style: { background: c } }), t2))), el("p", { class: "mini", textContent: (meu ? "As peças estão no lugar das fotos. " : "") + "Os canos ficam dentro da parede e do piso, então o caminho, a caixa d’água e as caixas do esgoto são os mais prováveis. Antes de furar, um encanador confirma." })));
  document.body.append(d);
  if (!R) return { fora };
  const on = new Set(R.pts.filter((p) => p.on).map((p) => p.id)), abre = {};
  for (const p of R.pts) abre[p.id] = on.has(p.id) ? 1 : 0;
  let foco = null;
  const troca = (p) => {
    const v = !on.has(p.id);
    v ? on.add(p.id) : on.delete(p.id);
    foco = v ? p.id : null;
    usa?.(p.comodo, p.item, v);
    const e = R.esgoto.find((q) => q.p === p), m = R.ramal.find((q) => q.p === p);
    txt.textContent = v ? `${p.nm}: ${n1(m.L.at(-1))} m de cano da caixa até aqui, ${p.lpm.toString().replace(".", ",")} litros por minuto.` + (e ? ` Volta por um cano de ${e.mm} mm` + (p.k === "torneira" ? ", passando pela caixa de gordura." : ".") : "") : `${p.nm}: água fechada.`;
    pinta();
  };
  const pinta = () => {
    lista.replaceChildren(...R.pts.map((p) => el("button", { class: "dj", "aria-pressed": String(on.has(p.id)), onclick: () => troca(p) }, el("i", { style: { background: FRIA } }), el("span", {}, p.nm, el("small", { textContent: `${p.c.nome} · ${on.has(p.id) ? p.lpm.toString().replace(".", ",") + " L por minuto" : "sem água correndo"}` })), el("em", { class: on.has(p.id) ? "on" : "" }))));
    const q = R.pts.filter((p) => on.has(p.id)).reduce((a, p) => a + p.lpm, 0);
    conta.textContent = q ? `Saindo agora: ${n1(q)} litros por minuto. Se faltar água na rua, uma caixa de ${CAIXA_L} litros dura ${Math.round(CAIXA_L / q)} minutos assim.` : "Tudo fechado: nenhuma água correndo.";
  };
  let ang = -0.62, alvo = ang, inc = 0.95, t = 0, t0 = 0, nasce = 0, mao = null, esc = 1, ox = 0, oy = 0;
  const x = cv.getContext("2d"), TD = [...R.ramal, ...R.esgoto, R.rua].flatMap((f) => f.pts).concat([R.caixa, R.saida.pts[1]]), B = [0, 1, 2].map((k) => [Math.min(...TD.map((p) => p[k])), Math.max(...TD.map((p) => p[k]))]), C = B.map(([a, b]) => (a + b) / 2), RAIO = Math.max(1.8, ...TD.map((p) => Math.hypot(p[0] - C[0], p[1] - C[1], p[2] - C[2])));
  const P = (p) => {
    const a = p[0] - C[0], b = p[1] - C[1], c = p[2] - C[2], X = a * Math.cos(ang) - c * Math.sin(ang), Z = a * Math.sin(ang) + c * Math.cos(ang);
    return [ox + X * esc, oy + (Z * Math.sin(inc) - b * Math.cos(inc)) * esc];
  };
  const traco = (L) => {
    x.beginPath();
    L.forEach((p, i) => {
      const q = P(p);
      i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]);
    });
  }, linha = (L, cor, w, al = 1, tr) => {
    x.globalAlpha = al;
    x.strokeStyle = cor;
    x.lineWidth = w;
    x.lineJoin = x.lineCap = "round";
    if (tr) x.setLineDash(tr);
    traco(L);
    x.stroke();
    x.setLineDash([]);
    x.globalAlpha = 1;
  }, face = (L, cor, al) => {
    x.globalAlpha = al;
    x.fillStyle = cor;
    traco(L);
    x.closePath();
    x.fill();
    x.globalAlpha = 1;
  };
  const ate = (f, k) => {
    const fim = f.L.at(-1) * k, S = [];
    for (let i = 0; i < f.pts.length; i++) {
      if (f.L[i] <= fim) S.push(f.pts[i]);
      else {
        const a = f.pts[i - 1], b = f.pts[i], v = (fim - f.L[i - 1]) / (f.L[i] - f.L[i - 1]);
        S.push(a.map((p, j) => p + (b[j] - p) * v));
        break;
      }
    }
    return S;
  };
  const cano = (f, cor, mm, ab, u, al = 1) => {
    const w = Math.max(2.2 * u, mm / 1e3 * esc * 1.35), S = ate(f, Math.max(1e-4, nasce));
    linha(S, "#0b0e12", w + 1.6 * u, 0.8 * al);
    linha(S, cor, w, (ab > 0.02 ? 1 : 0.62) * al);
    linha(S, "#ffffff", Math.max(0.7 * u, w * 0.22), 0.3 * al);
    if (ab > 0.02 && nasce >= 1) {
      x.save();
      x.lineDashOffset = -(t * (0.55 + 0.3 * Math.min(1, ab)) * esc) % (0.34 * esc);
      linha(f.pts, "#eaf7ff", w * 0.5, 0.85 * ab * al, [0.1 * esc, 0.24 * esc]);
      x.restore();
    }
  };
  const caixa = (c, s, cor, nm, u, nivel) => {
    const [w, h, k] = s, b = (y) => [[c[0] - w / 2, y, c[2] - k / 2], [c[0] + w / 2, y, c[2] - k / 2], [c[0] + w / 2, y, c[2] + k / 2], [c[0] - w / 2, y, c[2] + k / 2]], A = b(c[1] - h / 2), B2 = b(c[1] + h / 2);
    if (nivel) {
      const N = b(c[1] - h / 2 + h * nivel);
      for (let i = 0; i < 4; i++) face([A[i], A[(i + 1) % 4], N[(i + 1) % 4], N[i]], FRIA, 0.3);
      face(N, "#a9defc", 0.55);
    } else for (let i = 0; i < 4; i++) face([A[i], A[(i + 1) % 4], B2[(i + 1) % 4], B2[i]], cor, 0.35);
    for (let i = 0; i < 4; i++) {
      linha([A[i], B2[i]], cor, 1.3 * u, 0.9);
      linha([A[i], A[(i + 1) % 4]], cor, 1.3 * u, 0.9);
      linha([B2[i], B2[(i + 1) % 4]], cor, 1.3 * u, 0.9);
    }
    const q = P([c[0], c[1] + h / 2, c[2]]);
    nome(nm, q[0], q[1] - 9 * u, u, cor);
  };
  const nome = (s, X, Y, u, cor = "#e9edf2", w = 600, k = 12) => {
    x.font = `${w} ${k * u}px system-ui,sans-serif`;
    x.textAlign = "center";
    x.lineWidth = 3.5 * u;
    x.strokeStyle = "#0d0f12d0";
    x.lineJoin = "round";
    x.strokeText(s, X, Y);
    x.fillStyle = cor;
    x.fillText(s, X, Y);
  };
  const des = (T) => {
    if (!vivo) return;
    requestAnimationFrame(des);
    const dt = Math.min(0.05, (T - t0) / 1e3 || 0.016);
    t0 = T;
    t += dt;
    nasce = Math.min(1, nasce + dt / 1.5);
    ang += (alvo - ang) * Math.min(1, dt * 7);
    for (const p of R.pts) abre[p.id] += ((on.has(p.id) ? 1 : 0) - abre[p.id]) * Math.min(1, dt * 4);
    const w = cv.clientWidth, h = cv.clientHeight, u = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(w * u) || cv.height !== Math.round(h * u)) {
      cv.width = Math.round(w * u);
      cv.height = Math.round(h * u);
    }
    esc = Math.min(cv.width / (RAIO * 2.05), cv.height / (RAIO * 2));
    ox = cv.width / 2;
    oy = cv.height * 0.475;
    x.clearRect(0, 0, cv.width, cv.height);
    const tudo = Math.max(0, ...R.pts.map((p) => abre[p.id])), es = Math.max(0, ...R.esgoto.map((f) => abre[f.p.id]));
    cano(R.saida, ESG, 100, es, u);
    if (R.vent) linha(R.vent, VENT, Math.max(2 * u, 0.05 * esc), 0.55 * nasce);
    for (const f of R.esgoto.slice().sort((a, b) => abre[a.p.id] - abre[b.p.id])) cano(f, ESG, f.mm, abre[f.p.id], u);
    for (const c of CASA) {
      const A = [[c.x, 0, c.z], [c.x + c.W, 0, c.z], [c.x + c.W, 0, c.z + c.D], [c.x, 0, c.z + c.D]], cz = c.id === aqui(), mol = R.pts.some((p) => p.c === c);
      face(A, mol ? "#33475a" : "#3a3d42", mol ? 0.34 : 0.42);
      const h1 = 0.95;
      for (let i = 0; i < 4; i++) {
        const a = A[i], b = A[(i + 1) % 4];
        face([a, b, [b[0], h1, b[2]], [a[0], h1, a[2]]], "#c9d2dc", 0.05);
        linha([[a[0], h1, a[2]], [b[0], h1, b[2]]], "#dfe6ee", 1.1 * u, 0.38);
        linha([a, b], "#dfe6ee", 1 * u, 0.28);
      }
      if (!mol) {
        const n = P([c.x + c.W / 2, 0.02, c.z + c.D / 2]);
        nome(c.nome, n[0], n[1], u, cz ? "#ffe3a1" : "#aeb6bf", 500);
      }
    }
    cano(R.rua, REDE, 25, tudo * 0.7, u, 0.8);
    for (const f of R.ramal.slice().sort((a, b) => abre[a.p.id] - abre[b.p.id])) cano(f, FRIA, 25, abre[f.p.id], u, foco && f.p.id !== foco && !on.has(f.p.id) ? 0.6 : 1);
    for (const g of R.registros) {
      const q = P(g.p);
      x.fillStyle = "#d9dde2";
      x.strokeStyle = "#0b0e12";
      x.lineWidth = 1.5 * u;
      x.beginPath();
      x.arc(q[0], q[1], 5.5 * u, 0, 7);
      x.fill();
      x.stroke();
      x.strokeStyle = "#c63b32";
      x.lineWidth = 2.4 * u;
      x.beginPath();
      x.moveTo(q[0] - 4 * u, q[1]);
      x.lineTo(q[0] + 4 * u, q[1]);
      x.stroke();
    }
    if (nasce > 0.6) {
      caixa(R.caixa, [0.95, 0.56, 0.95], "#8fd0ff", "Caixa d’água", u, 0.78 + 8e-3 * Math.sin(t * 2.2) * (tudo > 0.05 ? 1 : 0.2));
      caixa(R.inspecao, [0.42, 0.3, 0.42], ESG, "Inspeção", u);
      if (R.gordura) caixa(R.gordura, [0.34, 0.26, 0.34], "#d9b26a", "Gordura", u);
      const s = P(R.saida.pts[1]);
      nome("Rua", s[0], s[1] + 16 * u, u, "#d5dbe2");
    }
    for (const f of R.ramal) {
      const q = P(f.pts.at(-1)), a = abre[f.p.id];
      if (a > 0.03) {
        x.globalAlpha = 0.5 * a;
        x.fillStyle = "#bfe8ff";
        x.beginPath();
        x.arc(q[0], q[1], (7 + 4 * (t * 1.3 % 1)) * u, 0, 7);
        x.fill();
        x.globalAlpha = 1;
      }
      x.fillStyle = a > 0.5 ? "#eaf7ff" : FRIA;
      x.strokeStyle = "#0b0e12";
      x.lineWidth = 1.5 * u;
      x.beginPath();
      x.arc(q[0], q[1], 5 * u, 0, 7);
      x.fill();
      x.stroke();
    }
    const postos = [];
    for (const f of R.ramal.map((f2) => ({ f: f2, q: P(f2.pts.at(-1)) })).sort((a, b) => a.q[1] - b.q[1])) {
      let Y = f.q[1] - 10 * u;
      for (let k = 0; k < 6 && postos.some((o) => Math.abs(o[0] - f.q[0]) < 95 * u && Math.abs(o[1] - Y) < 14 * u); k++) Y += 14 * u;
      postos.push([f.q[0], Y]);
      nome(f.f.p.nm, f.q[0], Y, u, on.has(f.f.p.id) ? "#bfe8ff" : "#e9edf2", on.has(f.f.p.id) ? 700 : 500, 11.5);
    }
  };
  cv.onpointerdown = (e) => {
    mao = { x: e.clientX, a: alvo, X: e.clientX, Y: e.clientY, y: e.clientY, m: 0 };
    cv.setPointerCapture(e.pointerId);
  };
  cv.onpointermove = (e) => {
    if (!mao) return;
    mao.m = Math.max(mao.m, Math.abs(e.clientX - mao.X), Math.abs(e.clientY - mao.Y));
    alvo = mao.a - (e.clientX - mao.X) * 8e-3;
    inc = Math.max(0.45, Math.min(1.35, inc + (e.clientY - mao.y) * 4e-3));
    mao.y = e.clientY;
  };
  cv.onpointercancel = () => {
    mao = null;
  };
  cv.onpointerup = (e) => {
    const m = mao;
    mao = null;
    if (!m || m.m > 8) return;
    const r = cv.width / cv.clientWidth, b = cv.getBoundingClientRect(), X = (e.clientX - b.left) * r, Y = (e.clientY - b.top) * r;
    let k = null, dm = 30 * r;
    for (const f of R.ramal) {
      const p = P(f.pts.at(-1)), s = Math.hypot(p[0] - X, p[1] - Y);
      if (s < dm) {
        dm = s;
        k = f.p;
      }
    }
    if (k) troca(k);
  };
  pinta();
  requestAnimationFrame(des);
  return { fora, R, troca };
}
export {
  abreAgua
};
