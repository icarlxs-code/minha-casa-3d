import {
  el
} from "./c_app_ui.js";
import "./c_app_estado.js";
import {
  CASA,
  CENTRO,
  CORES_CIRC,
  QUADRO,
  caminhos
} from "./c_casa_planta.js";
import {
  CIRC,
  PAPEL
} from "./c_regras_energia.js";
import "./c_nucleo_shader.js";
import "./c_build_three.module.js";
import "./c_chunk-DHKZ6NEG.js";

// v2/js/app/mapa.js
function abreMapa({ tensao = 127, meu = true, disj, estado, cargas, aqui, vai, ouvem, agua }) {
  const velho = document.getElementById("mapa");
  velho?.remove();
  const cv = el("canvas", { "aria-label": "Mapa da energia da casa. Arraste para girar.", role: "img" }), lista = el("div", { class: "mapa-l" }), txt = el("p", { id: "mapa-t", "aria-live": "polite", textContent: "Toque em um disjuntor para desligar e veja o que apaga. Toque em um ponto para saber o que ele alimenta." });
  const fora = () => {
    vivo = false;
    ouvem?.delete(pinta);
    d.remove();
  };
  const d = el("section", { id: "mapa", role: "dialog", "aria-label": "Energia da casa" }, el("div", { class: "mapa-c" }, el("div", { class: "mapa-x" }, el("button", { textContent: "Energia", "aria-current": "true" }), el("button", { textContent: "Água", onclick: () => {
    fora();
    agua();
  } })), el("button", { class: "fecha", "aria-label": "Fechar", textContent: "✕", onclick: fora })), cv, el("div", { class: "mapa-b" }, txt, lista, el("p", { class: "mini", textContent: meu ? "Tudo em 127 V, direto do quadro. O caminho dentro da laje é o mais provável; só o que tem etiqueta no quadro é certo. Um eletricista confirma desligando um por um." : `Rede de ${tensao} V. Divisão proposta para este imóvel, com os fios pelo teto. O que já existe na parede só um eletricista confirma.` })));
  document.body.append(d);
  const F = caminhos().map((c) => {
    const L = [0];
    for (let i = 1; i < c.pts.length; i++) L.push(L[i - 1] + Math.hypot(...c.pts[i].map((v, k) => v - c.pts[i - 1][k])));
    return { ...c, L };
  });
  const on = (i) => {
    const D = estado();
    return !D || D[0] !== 0 && D[i] !== 0;
  };
  let vivo = true, ang = -0.62, alvo = ang, inc = 0.72, t = 0, t0 = 0, foco = null, nasce = 0;
  const x = cv.getContext("2d"), C = CENTRO;
  let esc = 1, ox = 0, oy = 0;
  const P = (p) => {
    const a = p[0] - C[0], b = p[1] - C[1], c = p[2] - C[2], X = a * Math.cos(ang) - c * Math.sin(ang), Z = a * Math.sin(ang) + c * Math.cos(ang);
    return [ox + X * esc, oy + (Z * Math.sin(inc) - b * Math.cos(inc)) * esc, Z];
  };
  const brilho = {};
  const bola = (c) => brilho[c] ||= (() => {
    const q = document.createElement("canvas");
    q.width = q.height = 48;
    const g = q.getContext("2d"), r = g.createRadialGradient(24, 24, 0, 24, 24, 24);
    r.addColorStop(0, "#fff");
    r.addColorStop(0.2, c);
    r.addColorStop(0.45, c + "55");
    r.addColorStop(1, c + "00");
    g.fillStyle = r;
    g.fillRect(0, 0, 48, 48);
    return q;
  })();
  const linha = (L, cor, w, al = 1) => {
    x.globalAlpha = al;
    x.strokeStyle = cor;
    x.lineWidth = w;
    x.lineJoin = "round";
    x.beginPath();
    L.forEach((p, i) => {
      const q = P(p);
      i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]);
    });
    x.stroke();
    x.globalAlpha = 1;
  };
  const face = (L, cor, al) => {
    x.globalAlpha = al;
    x.fillStyle = cor;
    x.beginPath();
    L.forEach((p, i) => {
      const q = P(p);
      i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]);
    });
    x.closePath();
    x.fill();
    x.globalAlpha = 1;
  };
  function pinta() {
    const q = cargas();
    lista.replaceChildren(...CIRC.map((c, i) => {
      const lig = estado()?.[i] !== 0, W = i ? q[i] || 0 : q.reduce((a, b) => a + (b || 0), 0), A = W / tensao / 0.92;
      return el("button", { class: "dj", "aria-pressed": String(lig), onclick: () => {
        disj(i);
        foco = i;
        txt.textContent = (estado()?.[i] === 0 ? "Desligado: " : "Ligado: ") + c.nome + ". Alimenta " + c.o + (c.certo ? "." : ", pela leitura mais provável.");
        pinta();
      } }, el("i", { style: { background: CORES_CIRC[i] } }), el("span", {}, c.nome, el("small", { textContent: `${c.In} A · ${on(i) ? A < 0.05 ? "sem consumo agora" : A.toFixed(1).replace(".", ",") + " A agora" : "desligado"}` })), el("em", { class: lig ? "on" : "" }));
    }));
  }
  const des = (T) => {
    if (!vivo) return;
    requestAnimationFrame(des);
    const dt = Math.min(0.05, (T - t0) / 1e3 || 0.016);
    t0 = T;
    t += dt;
    nasce = Math.min(1, nasce + dt / 1.6);
    if (!mao) alvo += dt * 0.035;
    ang += (alvo - ang) * Math.min(1, dt * 7);
    const w = cv.clientWidth, h = cv.clientHeight, r = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) {
      cv.width = Math.round(w * r);
      cv.height = Math.round(h * r);
    }
    esc = Math.min(cv.width / C[3], cv.height / (C[3] * 0.974));
    ox = cv.width / 2;
    oy = cv.height * 0.53;
    x.clearRect(0, 0, cv.width, cv.height);
    const u = r, q = cargas.ult || cargas();
    for (const c of CASA) {
      const A = [[c.x, 0, c.z], [c.x + c.W, 0, c.z], [c.x + c.W, 0, c.z + c.D], [c.x, 0, c.z + c.D]], l2 = on(PAPEL.luz), cz = c.id === aqui();
      face(A, l2 ? cz ? "#6b5d3f" : "#4a4436" : "#1d2024", 1);
      if (l2) {
        const p = P([c.x + c.luz[0], 0, c.z + c.luz[1]]), R = 1.5 * esc, g = x.createRadialGradient(p[0], p[1], 0, p[0], p[1], R);
        g.addColorStop(0, "#ffe9b855");
        g.addColorStop(1, "#ffe9b800");
        x.save();
        x.beginPath();
        A.forEach((p2, i) => {
          const q2 = P(p2);
          i ? x.lineTo(q2[0], q2[1]) : x.moveTo(q2[0], q2[1]);
        });
        x.clip();
        x.fillStyle = g;
        x.fillRect(p[0] - R, p[1] - R, R * 2, R * 2);
        x.restore();
      }
      const h1 = 0.95, B = A.map((p) => [p[0], h1, p[2]]), nm = ["f", "d", "t", "e"];
      for (let i = 0; i < 4; i++) {
        const a2 = A[i], b = A[(i + 1) % 4], va = c.vaos.filter((v) => v[0] === nm[i]);
        const lat = i % 2 === 0, N = lat ? c.W : c.D;
        const S = [];
        let p0 = 0;
        const vs = va.map((v) => [v[1], v[2]]).sort((m, n2) => m[0] - n2[0]);
        for (const [m, n2] of vs) {
          S.push([p0, m]);
          p0 = n2;
        }
        S.push([p0, N]);
        for (const [m, n2] of S) {
          if (n2 - m < 0.03) continue;
          const pt = (k) => lat ? [c.x + k, 0, i === 0 ? c.z : c.z + c.D] : [i === 1 ? c.x + c.W : c.x, 0, c.z + k];
          const s = pt(m), f = pt(n2);
          face([s, f, [f[0], h1, f[2]], [s[0], h1, s[2]]], "#c9d2dc", 0.075);
          linha([[s[0], h1, s[2]], [f[0], h1, f[2]]], "#dfe6ee", 1.3 * u, 0.55);
          linha([s, f], "#dfe6ee", 1 * u, 0.25);
        }
      }
      const n = P([c.x + c.W / 2, 0.02, c.z + c.D * 0.5]);
      x.font = `${cz ? 700 : 600} ${13 * u}px system-ui,sans-serif`;
      x.textAlign = "center";
      x.fillStyle = cz ? "#ffe3a1" : "#e9edf2";
      x.fillText(c.nome, n[0], n[1]);
    }
    for (const f of F) {
      const l2 = on(f.i), d_ = foco != null && foco !== 0 && foco !== f.i, cor = CORES_CIRC[f.i], k = Math.max(1e-4, nasce), fim = f.L.at(-1) * k;
      const L = [];
      for (let i = 0; i < f.pts.length; i++) {
        if (f.L[i] <= fim) L.push(f.pts[i]);
        else {
          const a2 = f.pts[i - 1], b = f.pts[i], v = (fim - f.L[i - 1]) / (f.L[i] - f.L[i - 1]);
          L.push(a2.map((p, j) => p + (b[j] - p) * v));
          break;
        }
      }
      linha(L, l2 ? cor : "#5b626b", (foco === f.i ? 2.6 : 1.6) * u, l2 ? d_ ? 0.22 : 0.75 : 0.35);
      if (l2 && nasce >= 1) {
        const W = q[f.i] || 0, A = W / 117, ps = Math.max(0.16, 0.52 - 0.03 * A), v = 0.55 + 0.09 * Math.min(A, 18), b = bola(cor);
        x.globalCompositeOperation = "lighter";
        let i = 1;
        for (let s = (t * v + f.fim[0]) % ps; s < f.L.at(-1); s += ps) {
          while (i < f.L.length - 1 && f.L[i] < s) i++;
          const a2 = f.pts[i - 1], c = f.pts[i], m = (s - f.L[i - 1]) / (f.L[i] - f.L[i - 1]), p = P(a2.map((z, j) => z + (c[j] - z) * m)), R = (foco === f.i ? 9 : 6.5) * u;
          x.globalAlpha = d_ ? 0.18 : 0.95;
          x.drawImage(b, p[0] - R, p[1] - R, R * 2, R * 2);
        }
        x.globalAlpha = 1;
        x.globalCompositeOperation = "source-over";
      }
      const e = P(f.fim);
      x.globalAlpha = Math.max(0, nasce * 2 - 1) * (d_ ? 0.35 : 1);
      x.fillStyle = l2 ? cor : "#5b626b";
      x.beginPath();
      if (f.i === PAPEL.luz) x.arc(e[0], e[1], 5 * u, 0, 7);
      else x.roundRect(e[0] - 4.5 * u, e[1] - 4.5 * u, 9 * u, 9 * u, 2 * u);
      x.fill();
      x.globalAlpha = 1;
    }
    const a = P([QUADRO[0], QUADRO[1], QUADRO[2]]), l = estado()?.[0] !== 0;
    x.fillStyle = "#14171b";
    x.strokeStyle = l ? "#ffd27a" : "#7a828c";
    x.lineWidth = 2 * u;
    x.beginPath();
    x.roundRect(a[0] - 15 * u, a[1] - 18 * u, 30 * u, 36 * u, 4 * u);
    x.fill();
    x.stroke();
    {
      const m = CIRC.length - 1, k = Math.max(4, Math.ceil(m / 2)), w2 = 24 / k;
      for (let i = 1; i <= m; i++) {
        x.fillStyle = on(i) ? CORES_CIRC[i] : "#4a5058";
        x.fillRect(a[0] + (-11.5 + (i - 1) % k * w2) * u, a[1] + (i <= k ? -10 : 2) * u, (w2 - 1.8) * u, 8 * u);
      }
    }
  };
  let mao = null;
  cv.onpointerdown = (e) => {
    mao = { x: e.clientX, y: e.clientY, a: alvo, m: 0 };
    cv.setPointerCapture(e.pointerId);
  };
  cv.onpointermove = (e) => {
    if (!mao) return;
    const dx = e.clientX - mao.x;
    mao.m = Math.max(mao.m, Math.abs(dx), Math.abs(e.clientY - mao.y));
    alvo = mao.a - dx * 8e-3;
    inc = Math.max(0.45, Math.min(1.25, inc + (e.movementY || 0) * 4e-3));
  };
  cv.onpointerup = (e) => {
    const m = mao;
    mao = null;
    if (!m || m.m > 8) return;
    const r = cv.width / cv.clientWidth, b = cv.getBoundingClientRect(), X = (e.clientX - b.left) * r, Y = (e.clientY - b.top) * r;
    let k = null, dm = 26 * r;
    for (const f of F) {
      const p = P(f.fim), s = Math.hypot(p[0] - X, p[1] - Y);
      if (s < dm) {
        dm = s;
        k = f;
      }
    }
    if (k) {
      foco = k.i;
      const c = CASA.find((c2) => c2.id === k.comodo);
      txt.textContent = `${c.nome}: ${k.nome === "luz" ? "luz do teto" : "tomada " + (/^(atrás|abaixo|embaixo|perto|ao|na|da)/.test(k.nome) ? k.nome : "do " + k.nome)}. Disjuntor ${CIRC[k.i].nome}, ${CIRC[k.i].In} A.`;
      pinta();
    } else foco = null;
  };
  ouvem?.add(pinta);
  pinta();
  requestAnimationFrame(des);
  return { fora, F };
}
export {
  abreMapa
};
