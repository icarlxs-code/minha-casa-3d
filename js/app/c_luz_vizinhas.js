// v2/js/luz/vizinhas.js
function vizinhas(pc) {
  if (pc.viz && (!pc.vT || pc.vT === pc.T)) return;
  const n = pc.P.length / 3, T = pc.T, g = new Int32Array(n + 1);
  for (let i = 0; i < T.length; i++) g[T[i] + 1] += 2;
  for (let i = 0; i < n; i++) g[i + 1] += g[i];
  const a = new Int32Array(g[n]), c = g.slice(0, n);
  for (let i = 0; i < T.length; i += 3) {
    const x = T[i], y = T[i + 1], z = T[i + 2];
    a[c[x]++] = y;
    a[c[x]++] = z;
    a[c[y]++] = x;
    a[c[y]++] = z;
    a[c[z]++] = x;
    a[c[z]++] = y;
  }
  const o = new Int32Array(n + 1);
  let k = 0;
  for (let i = 0; i < n; i++) {
    const k0 = k;
    for (let q = g[i]; q < g[i + 1]; q++) {
      const v = a[q];
      let ja = false;
      for (let w = k0; w < k; w++) if (a[w] === v) {
        ja = true;
        break;
      }
      if (!ja) a[k++] = v;
    }
    o[i + 1] = k;
  }
  pc.viz = a.slice(0, k);
  pc.vofs = o;
  pc.vT = T;
}

export {
  vizinhas
};
