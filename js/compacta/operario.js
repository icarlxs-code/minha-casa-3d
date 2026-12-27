import "../app/c_chunk-DHKZ6NEG.js";

// v2/js/compacta/astc.js
var Q2W3 = [0, 9, 18, 27, 37, 46, 55, 64];
var Q2W2 = [0, 21, 43, 64];
var V160 = new Uint8Array(160);
var C160 = new Uint8Array(256);
for (let q = 0; q < 5; q++) for (let m = 0; m < 32; m++) {
  const a = m & 1, e = m >> 4 & 1, B = m >> 1 << 5 | e, A = a ? 511 : 0;
  let T = q * 6 + B;
  T ^= A;
  V160[q << 5 | m] = A & 128 | T >> 2;
}
for (let v = 0; v < 256; v++) {
  let b = 0, d = 999;
  for (let i = 0; i < 160; i++) {
    const k = Math.abs(V160[i] - v);
    if (k < d) {
      d = k;
      b = i;
    }
  }
  C160[v] = b;
}
var QT = new Uint8Array(125);
for (let Q = 0; Q < 128; Q++) {
  const b = (i) => Q >> i & 1;
  let q0, q1, q2;
  if ((Q >> 1 & 3) === 3 && (Q >> 5 & 3) === 0) {
    q2 = b(0) << 2 | (b(4) & ~b(0) & 1) << 1 | b(3) & ~b(0) & 1;
    q1 = q0 = 4;
  } else {
    let C;
    if ((Q >> 1 & 3) === 3) {
      q2 = 4;
      C = (Q >> 3 & 3) << 3 | (~(Q >> 5) & 3) << 1 | b(0);
    } else {
      q2 = Q >> 5 & 3;
      C = Q & 31;
    }
    if ((C & 7) === 5) {
      q1 = 4;
      q0 = C >> 3;
    } else {
      q1 = C >> 3;
      q0 = C & 7;
    }
  }
  if (q0 < 5 && q1 < 5 && q2 < 5) QT[q0 + 5 * q1 + 25 * q2] = Q;
}
var inv3 = [0, 4, 2, 6, 1, 5, 3, 7];
var inv2 = [0, 2, 1, 3];
var lim = (v) => v < 0 ? 0 : v > 255 ? 255 : v + 0.5 | 0;
function comprime(px, w, h, fora, o0, relevo) {
  const bw = w + 3 >> 2, bh = h + 3 >> 2, R = new Float64Array(16), Gk = new Float64Array(16), B = new Float64Array(16), W1 = new Uint8Array(16), W2 = new Uint8Array(16), X = [R, Gk, B], wd = new Uint32Array(4), E0 = new Float64Array(3), E1 = new Float64Array(3), a = new Uint8Array(3), b = new Uint8Array(3);
  const poe = (v, n, p) => {
    const i = p >> 5, s = p & 31;
    wd[i] |= v << s;
    if (s + n > 32) wd[i + 1] |= v >>> 32 - s;
  };
  const reta = (L, n, Q, W) => {
    const k = L.length;
    let m0 = 0, m1 = 0, m2 = 0;
    const A0 = X[L[0]], A1 = k > 1 ? X[L[1]] : null, A2 = k > 2 ? X[L[2]] : null;
    for (let i = 0; i < 16; i++) {
      m0 += A0[i];
      if (A1) m1 += A1[i];
      if (A2) m2 += A2[i];
    }
    m0 /= 16;
    m1 /= 16;
    m2 /= 16;
    let c00 = 0, c01 = 0, c02 = 0, c11 = 0, c12 = 0, c22 = 0;
    for (let i = 0; i < 16; i++) {
      const x = A0[i] - m0, y = A1 ? A1[i] - m1 : 0, z = A2 ? A2[i] - m2 : 0;
      c00 += x * x;
      c01 += x * y;
      c02 += x * z;
      c11 += y * y;
      c12 += y * z;
      c22 += z * z;
    }
    let u = 1, v = 0, t = 0;
    if (k > 1) {
      if (c00 >= c11 && c00 >= c22) {
        u = c00;
        v = c01;
        t = c02;
      } else if (c11 >= c22) {
        u = c01;
        v = c11;
        t = c12;
      } else {
        u = c02;
        v = c12;
        t = c22;
      }
      for (let i = 0; i < 4; i++) {
        const x = c00 * u + c01 * v + c02 * t, y = c01 * u + c11 * v + c12 * t, z = c02 * u + c12 * v + c22 * t, l2 = Math.hypot(x, y, z) || 1;
        u = x / l2;
        v = y / l2;
        t = z / l2;
      }
      const l = Math.hypot(u, v, t);
      if (l < 1e-9) {
        u = 1;
        v = t = 0;
      } else {
        u /= l;
        v /= l;
        t /= l;
      }
    }
    let mi = 1e9, ma = -1e9;
    for (let i = 0; i < 16; i++) {
      const d = (A0[i] - m0) * u + (A1 ? (A1[i] - m1) * v : 0) + (A2 ? (A2[i] - m2) * t : 0);
      if (d < mi) mi = d;
      if (d > ma) ma = d;
    }
    const f = [u, v, t], m = [m0, m1, m2];
    for (let j = 0; j < k; j++) {
      E0[L[j]] = m[j] + f[j] * mi;
      E1[L[j]] = m[j] + f[j] * ma;
    }
    if (ma - mi < 0.75) {
      W.fill(0);
      for (let j = 0; j < k; j++) E0[L[j]] = E1[L[j]] = m[j];
      return;
    }
    const s = (n - 1) / (ma - mi);
    let aa = 0, ab = 0, bb = 0;
    const xa = [0, 0, 0], xb = [0, 0, 0];
    for (let i = 0; i < 16; i++) {
      const d = (A0[i] - m0) * u + (A1 ? (A1[i] - m1) * v : 0) + (A2 ? (A2[i] - m2) * t : 0), q = (d - mi) * s + 0.5 | 0, g = Q[q] / 64, e = 1 - g;
      W[i] = q;
      aa += e * e;
      ab += e * g;
      bb += g * g;
      for (let j = 0; j < k; j++) {
        const p = X[L[j]][i];
        xa[j] += e * p;
        xb[j] += g * p;
      }
    }
    const D = aa * bb - ab * ab;
    if (D > 1e-3) for (let j = 0; j < k; j++) {
      E0[L[j]] = (xa[j] * bb - xb[j] * ab) / D;
      E1[L[j]] = (xb[j] * aa - xa[j] * ab) / D;
    }
  };
  const passos = (L, n, Q, W) => {
    let l = 0;
    for (const c of L) l += (b[c] - a[c]) ** 2;
    if (l < 1) {
      W.fill(0);
      return;
    }
    for (let i = 0; i < 16; i++) {
      let d = 0;
      for (const c of L) d += (X[c][i] - a[c]) * (b[c] - a[c]);
      d /= l;
      W[i] = d <= 0 ? 0 : d >= 1 ? n - 1 : d * (n - 1) + 0.5 | 0;
    }
  };
  const T3 = [0, 1, 2], PA = [[1, 2], [0, 2], [0, 1]], S1 = [[0], [1], [2]];
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const q = (Math.min(h - 1, y * 4 + j) * w + Math.min(w - 1, x * 4 + i)) * 4, k2 = j * 4 + i;
      R[k2] = px[q];
      Gk[k2] = px[q + 1];
      B[k2] = px[q + 2];
    }
    wd[0] = wd[1] = wd[2] = wd[3] = 0;
    let dois = -1;
    if (relevo) {
      let m = [0, 0, 0], c = [0, 0, 0], k2 = [0, 0, 0];
      for (let i = 0; i < 16; i++) {
        m[0] += R[i];
        m[1] += Gk[i];
        m[2] += B[i];
      }
      for (let i = 0; i < 16; i++) {
        const r = R[i] - m[0] / 16, g = Gk[i] - m[1] / 16, z = B[i] - m[2] / 16;
        c[0] += r * r;
        c[1] += g * g;
        c[2] += z * z;
        k2[2] += r * g;
        k2[1] += r * z;
        k2[0] += g * z;
      }
      let me = 1e18;
      for (let s = 0; s < 3; s++) {
        const [p, q] = PA[s], t = c[p] + c[q], d = Math.max(0, t * t / 4 - (c[p] * c[q] - k2[s] * k2[s])), l2 = t / 2 - Math.sqrt(d), e = l2 + (t - l2 + c[s]) / 36;
        if (e < me) {
          me = e;
          dois = s;
        }
      }
      const tr = c[0] + c[1] + c[2], p2 = c[0] * c[1] - k2[2] * k2[2] + c[0] * c[2] - k2[1] * k2[1] + c[1] * c[2] - k2[0] * k2[0], l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - p2));
      if (tr - l1 + l1 / 200 < me) dois = -1;
    }
    if (dois < 0) {
      reta(T3, 8, Q2W3, W1);
      for (let c = 0; c < 3; c++) {
        a[c] = lim(E0[c]);
        b[c] = lim(E1[c]);
      }
      if (b[0] + b[1] + b[2] < a[0] + a[1] + a[2]) for (let c = 0; c < 3; c++) {
        const t = a[c];
        a[c] = b[c];
        b[c] = t;
      }
      passos(T3, 8, Q2W3, W1);
      poe(83 | 8 << 13, 17, 0);
      for (let c = 0; c < 3; c++) {
        poe(a[c], 8, 17 + c * 16);
        poe(b[c], 8, 25 + c * 16);
      }
      for (let i = 0; i < 16; i++) poe(inv3[W1[i]], 3, 125 - i * 3);
    } else {
      const L = PA[dois], S = S1[dois];
      reta(L, 4, Q2W2, W1);
      reta(S, 4, Q2W2, W2);
      for (let c = 0; c < 3; c++) {
        a[c] = C160[lim(E0[c])];
        b[c] = C160[lim(E1[c])];
      }
      const va = V160[a[0]] + V160[a[1]] + V160[a[2]], vb = V160[b[0]] + V160[b[1]] + V160[b[2]];
      if (vb < va) for (let c = 0; c < 3; c++) {
        const t = a[c];
        a[c] = b[c];
        b[c] = t;
      }
      const v = [a[0], b[0], a[1], b[1], a[2], b[2]];
      for (let c = 0; c < 3; c++) {
        a[c] = V160[a[c]];
        b[c] = V160[b[c]];
      }
      passos(L, 4, Q2W2, W1);
      passos(S, 4, Q2W2, W2);
      poe(66 | 1024 | 8 << 13, 17, 0);
      let p = 17;
      for (let t = 0; t < 6; t += 3) {
        const q = QT[(v[t] >> 5) + 5 * (v[t + 1] >> 5) + 25 * (v[t + 2] >> 5)];
        poe(v[t] & 31, 5, p);
        poe(q & 7, 3, p + 5);
        poe(v[t + 1] & 31, 5, p + 8);
        poe(q >> 3 & 3, 2, p + 13);
        poe(v[t + 2] & 31, 5, p + 15);
        poe(q >> 5 & 3, 2, p + 20);
        p += 22;
      }
      poe(dois, 2, 62);
      for (let i = 0; i < 16; i++) {
        poe(inv2[W1[i]], 2, 126 - i * 4);
        poe(inv2[W2[i]], 2, 124 - i * 4);
      }
    }
    const k = o0 + (y * bw + x) * 4;
    fora[k] = wd[0];
    fora[k + 1] = wd[1];
    fora[k + 2] = wd[2];
    fora[k + 3] = wd[3];
  }
}
var LIN = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  const c = i / 255;
  LIN[i] = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
var SR = new Uint8Array(4097);
for (let i = 0; i < 4097; i++) {
  const c = i / 4096;
  SR[i] = Math.round(255 * (c <= 31308e-7 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055));
}
function metade(px, w, h, cor) {
  const W = Math.max(1, w >> 1), H = Math.max(1, h >> 1), o = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) {
    const y0 = Math.min(h - 1, y * 2) * w, y1 = Math.min(h - 1, y * 2 + 1) * w;
    for (let x = 0; x < W; x++) {
      const x0 = Math.min(w - 1, x * 2), x1 = Math.min(w - 1, x * 2 + 1), a = (y0 + x0) * 4, b = (y0 + x1) * 4, c = (y1 + x0) * 4, d = (y1 + x1) * 4, k = (y * W + x) * 4;
      for (let j = 0; j < 3; j++) o[k + j] = cor ? SR[(LIN[px[a + j]] + LIN[px[b + j]] + LIN[px[c + j]] + LIN[px[d + j]]) * 1024 + 0.5 | 0] : px[a + j] + px[b + j] + px[c + j] + px[d + j] + 2 >> 2;
      o[k + 3] = 255;
    }
  }
  return { px: o, w: W, h: H };
}
function tudo(px, w, h, { cor, relevo }) {
  let t = 0;
  const N = [];
  for (let a = w, b = h; ; a = Math.max(1, a >> 1), b = Math.max(1, b >> 1)) {
    N.push([a, b, t]);
    t += (a + 3 >> 2) * (b + 3 >> 2) * 4;
    if (a === 1 && b === 1) break;
  }
  const f = new Uint32Array(t);
  let q = { px, w, h };
  for (let i = 0; i < N.length; i++) {
    if (i) q = metade(q.px, q.w, q.h, cor);
    comprime(q.px, q.w, q.h, f, N[i][2], relevo);
  }
  return { f, N };
}

// v2/js/compacta/operario.js
var cv = null;
onmessage = async (e) => {
  const { id, blob, cor, relevo } = e.data;
  try {
    const b = await createImageBitmap(blob, { premultiplyAlpha: "none", colorSpaceConversion: "none" }), w = b.width, h = b.height;
    cv ||= new OffscreenCanvas(1, 1);
    cv.width = w;
    cv.height = h;
    const x = cv.getContext("2d", { willReadFrequently: true });
    x.drawImage(b, 0, 0);
    b.close();
    const d = x.getImageData(0, 0, w, h).data;
    cv.width = cv.height = 1;
    const { f, N } = tudo(d, w, h, { cor, relevo });
    postMessage({ id, f, N, w, h }, [f.buffer]);
  } catch (er) {
    postMessage({ id, erro: er.message || "falhou" });
  }
};
