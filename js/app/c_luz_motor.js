import {
  G
} from "./c_nucleo_shader.js";
import {
  AddEquation,
  Box3,
  BufferAttribute,
  BufferGeometry,
  Camera,
  Color,
  ConstantAlphaFactor,
  CustomBlending,
  DataArrayTexture,
  DataTexture,
  DepthTexture,
  DoubleSide,
  FloatType,
  Frustum,
  GLSL3,
  HalfFloatType,
  LinearFilter,
  LinearMipmapLinearFilter,
  LinearSRGBColorSpace,
  Matrix3,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  NearestFilter,
  NoBlending,
  NoColorSpace,
  NoToneMapping,
  OneFactor,
  OneMinusConstantAlphaFactor,
  PerspectiveCamera,
  RGBAFormat,
  RGBFormat,
  RawShaderMaterial,
  RedFormat,
  RepeatWrapping,
  Scene,
  Sphere,
  Texture,
  UnsignedByteType,
  UnsignedIntType,
  Vector2,
  Vector3,
  Vector4,
  WebGLCubeRenderTarget,
  WebGLRenderTarget,
  WebGLRenderer
} from "./c_build_three.module.js";
import {
  TIPO
} from "./c_luz_wasm.js";
import {
  vizinhas
} from "./c_luz_vizinhas.js";

// v2/js/luz/motor.js
var NG = 14;
var VS = `in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}`;
var DEC = `vec4 dd(vec4 t){return vec4(t.xyz*2.0078740-1.0039370,t.w);}`;
var MAXD = 4;
var MAXC = 40;
var MAXL = 40;
var telaCheia = (() => {
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  g.boundingSphere = new Sphere(new Vector3(), 1e9);
  return g;
})();
var Passe = class {
  // um desenho de tela cheia
  constructor(fs, uniforms, extra = {}) {
    this.mat = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VS, fragmentShader: "precision highp float;precision highp int;precision highp sampler2D;\n" + fs, uniforms, depthTest: false, depthWrite: false, blending: NoBlending, ...extra });
    this.m = new Mesh(telaCheia, this.mat);
    this.m.frustumCulled = false;
    this.c = new Scene();
    this.c.add(this.m);
    this.c.matrixWorldAutoUpdate = false;
    this.cam = new Camera();
    this.u = uniforms;
  }
  vai(r, rt) {
    r.setRenderTarget(rt);
    r.render(this.c, this.cam);
  }
};
var MotorLuz = class {
  constructor(rend, { TW = 1024, TH = 208, K = 3, celular = false, comum = null } = {}) {
    this.r = rend;
    this.TW = TW;
    this.TH = TH;
    this.K = K;
    this.celular = celular;
    this.v = 0;
    this.t = 1;
    this.dur = 0.3;
    this.livre = [];
    this.pecas = /* @__PURE__ */ new Map();
    this.novos = /* @__PURE__ */ new Set();
    this.linhas = 0;
    this.sujo = true;
    this.aoLuz = null;
    this.medias = Array.from({ length: NG }, () => [0, 0, 0]);
    this.temB = new Uint8Array(NG);
    this.temA = new Uint8Array(NG);
    this.fila = null;
    this.ocupado = false;
    this.recebidos = 0;
    this.fim = true;
    const alvo2 = (w, h) => {
      const t = new WebGLRenderTarget(w, h, { count: 2, type: HalfFloatType, format: RGBAFormat, minFilter: NearestFilter, magFilter: NearestFilter, depthBuffer: false, generateMipmaps: false });
      t.textures.forEach((x) => {
        x.colorSpace = NoColorSpace;
      });
      return t;
    };
    this.mix = alvo2(TW, TH);
    this.mix6 = alvo2(TW, TH);
    for (const m of [this.mix, this.mix6]) m.textures.forEach((t) => {
      t.minFilter = t.magFilter = LinearFilter;
    });
    this.so6 = { value: 0 };
    this.uV = { value: 6 };
    const M = this.M = comum || { A: null, Q: null, F: null, ops: null, atual: null, espera: /* @__PURE__ */ new Set(), v: 0, erro: null };
    this.ativo = !comum;
    if (!comum) {
      M.A = [alvo2(TW, TH * NG), alvo2(TW, TH * NG)];
      for (const a of M.A) {
        a.textures[1].type = UnsignedByteType;
        a.textures[0].format = RGBFormat;
        a.textures[0].internalFormat = "R11F_G11F_B10F";
      }
    }
    this.A = M.A;
    const gl = this.gl = rend.getContext();
    const cria = (int, fmt, tp) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texStorage2D(gl.TEXTURE_2D, 1, int, TW, TH * NG);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      const x = new Texture();
      const p = rend.properties.get(x);
      p.__webglTexture = t;
      p.__webglInit = true;
      x.isRenderTargetTexture = true;
      return { t, x, fmt, tp };
    };
    if (!comum) {
      M.criaPares = () => {
        for (const n of ["Q", "F"]) M[n] = { BE: cria(gl.RGB9_E5, gl.RGB, gl.UNSIGNED_INT_5_9_9_9_REV), BD: cria(gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE), tem: new Uint8Array(NG), dono: null };
        rend.resetState();
      };
      M.criaPares();
    }
    this.novoTex = M.novoTex ||= new DataTexture(new Uint8Array(TW * TH), TW, TH, RedFormat, UnsignedByteType);
    this.novoTex.needsUpdate = true;
    const fl = (fmt, tp, A) => {
      const t = new DataTexture(new A(TW * TH * (fmt === RedFormat ? 1 : 4)), TW, TH, fmt, tp);
      t.minFilter = t.magFilter = NearestFilter;
      return t;
    };
    this.tP = M.tP ||= fl(RGBAFormat, FloatType, Float32Array);
    this.tN = M.tN ||= fl(RGBAFormat, FloatType, Float32Array);
    this.tS = fl(RedFormat, UnsignedByteType, Uint8Array);
    this.tS.image.data.fill(128);
    this.tS.needsUpdate = true;
    this.dinA = 0;
    this.dinB = 0;
    this.din = [];
    this.sondas = null;
    const uAB = { AE: { value: null }, AD: { value: null }, BE: { value: M.Q.BE.x }, BD: { value: M.Q.BD.x }, t: { value: 1 } };
    this.pCongela = new Passe(`${DEC}uniform sampler2D AE,AD,BE,BD;uniform float t;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){ivec2 p=ivec2(gl_FragCoord.xy);o0=vec4(mix(texelFetch(AE,p,0).rgb,texelFetch(BE,p,0).rgb,t),1.);o1=mix(texelFetch(AD,p,0),texelFetch(BD,p,0),t);}`, uAB);
    this.pNovo = new Passe(`uniform sampler2D BE,BD,N;uniform int TH;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;void main(){ivec2 p=ivec2(gl_FragCoord.xy);if(texelFetch(N,ivec2(p.x,p.y%TH),0).r<.5)discard;o0=vec4(texelFetch(BE,p,0).rgb,1.);o1=texelFetch(BD,p,0);}`, { BE: { value: M.Q.BE.x }, BD: { value: M.Q.BD.x }, N: { value: this.novoTex }, TH: { value: TH } });
    this.uG = Array.from({ length: NG }, () => new Vector3());
    const uD = this.uD = {
      tP: { value: this.tP },
      tN: { value: this.tN },
      uND: { value: 0 },
      uNL: { value: 0 },
      uQ: { value: new Vector2() },
      uFr: { value: 0 },
      uDW: { value: Array.from({ length: MAXD }, () => new Matrix4()) },
      uDE: { value: Array.from({ length: MAXD }, () => new Vector4()) },
      uDR: { value: Array.from({ length: MAXD }, () => new Vector4()) },
      uDC: { value: Array.from({ length: MAXD }, () => new Vector3()) },
      uCc: { value: Array.from({ length: MAXC }, () => new Vector3()) },
      uCh: { value: Array.from({ length: MAXC }, () => new Vector3()) },
      uL0: { value: Array.from({ length: MAXL }, () => new Vector4()) },
      uL1: { value: Array.from({ length: MAXL }, () => new Vector4()) },
      uL2: { value: Array.from({ length: MAXL }, () => new Vector4()) },
      uL3: { value: Array.from({ length: MAXL }, () => new Vector4()) },
      uL4: { value: Array.from({ length: MAXL }, () => new Vector4()) }
    };
    const cab = `${DEC}uniform sampler2D AE,AD,BE,BD;uniform float t;uniform vec3 uG[${NG}];uniform int TH;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;`;
    this.pMix = new Passe(cab + `uniform int so6,uV;void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec3 E=vec3(0.);vec3 D=vec3(0.);float R=0.,F=0.;for(int g=0;g<${NG};g++){if((g==uV)!=(so6==1))continue;vec3 k=so6==1?vec3(1.):uG[g];if(k.x+k.y+k.z<=0.)continue;ivec2 q=ivec2(p.x,p.y+g*TH);vec3 e;vec4 d;
        if(t<1.){e=mix(texelFetch(AE,q,0).rgb,texelFetch(BE,q,0).rgb,t);d=dd(mix(texelFetch(AD,q,0),texelFetch(BD,q,0),t));}else{e=texelFetch(BE,q,0).rgb;d=dd(texelFetch(BD,q,0));}
        e*=k;float r=dot(e,vec3(.2126,.7152,.0722));E+=e;D+=d.xyz*r;R+=r;F+=d.w*r;}o0=vec4(E,F/max(R,1e-6));o1=vec4(D/max(R,1e-6),1.);}`, { ...uAB, uG: { value: this.uG }, TH: { value: TH }, so6: this.so6, uV: this.uV });
    this.pMixD = new Passe(cab + `uniform highp sampler2D tP,tN;uniform int uND,uNL;uniform vec2 uQ;uniform float uFr;uniform mat4 uDW[${MAXD}];uniform vec4 uDE[${MAXD}],uDR[${MAXD}];uniform vec3 uDC[${MAXD}],uCc[${MAXC}],uCh[${MAXC}];uniform vec4 uL0[${MAXL}],uL1[${MAXL}],uL2[${MAXL}],uL3[${MAXL}],uL4[${MAXL}];
      int bate(vec3 o,vec3 d,float T,float eu){for(int i=0;i<uND;i++){if(uDR[i].z==eu)continue;vec3 m=uDE[i].xyz-o;float b=dot(m,d),c=dot(m,m)-uDE[i].w*uDE[i].w;if(c>0.&&(b<0.||b*b<c))continue;if(b-uDE[i].w>T)continue;
          vec3 ol=(uDW[i]*vec4(o,1.)).xyz,dl=mat3(uDW[i])*d;vec3 iv=1./(dl+vec3(lessThan(abs(dl),vec3(1e-6)))*1e-6);for(int k=int(uDR[i].x);k<int(uDR[i].y);k++){vec3 a=(uCc[k]-uCh[k]-ol)*iv,z=(uCc[k]+uCh[k]-ol)*iv;vec3 n=min(a,z),f=max(a,z);float t0=max(max(n.x,n.y),n.z),t1=min(min(f.x,f.y),f.z);if(t1>max(t0,0.)&&t0<T&&t1>.004)return i;}}return -1;}
      void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 Pz=texelFetch(tP,p,0),Nz=texelFetch(tN,p,0);vec3 P=Pz.xyz,N=Nz.xyz;float eu=Pz.w;
        float V[${NG}],W[${NG}];for(int g=0;g<${NG};g++){V[g]=0.;W[g]=1e-5;}float oc=0.;vec3 cor=vec3(0.);
        float perto=0.;if(Nz.w>.5)for(int i=0;i<uND;i++){float r=uDE[i].w,d=max(distance(P,uDE[i].xyz),r);perto=max(perto,r*r/(d*d));}
        if(perto>.004&&uND>0){float ru=fract(52.9829189*fract(dot(vec2(p)+5.588238*uFr,vec2(.06711056,.00583715))));vec3 O=P+N*.006;
          for(int l=0;l<uNL;l++){int tp=int(uL0[l].w),g=int(uL1[l].w);vec3 lp=uL0[l].xyz,ln=uL1[l].xyz;int S=tp==1||tp==2?2:4;
            for(int s=0;s<S;s++){float a=fract(ru+float(s)*.7548777+float(l)*.37),b=fract(ru*1.7+float(s)*.5698403+float(l)*.71);if(S==4){a=(float(s)+a)*.25;}vec3 y=lp;
              if(tp==0||tp==4)y+=uL2[l].xyz*(2.*a-1.)+uL3[l].xyz*(2.*b-1.);else if(tp==3)y+=uL2[l].xyz*a;else{float q=6.2831853*b;vec3 e=normalize(P-lp),u=normalize(cross(e,abs(e.y)<.9?vec3(0,1,0):vec3(1,0,0)));y+=(u*cos(q)+cross(e,u)*sin(q))*sqrt(a)*uL2[l].w;}
              vec3 w=y-P;float d2=dot(w,w),d=sqrt(d2);w/=d;float co=dot(w,N);if(co<=0.)continue;float cl=-dot(w,ln),ge;
              if(tp==0||tp==4)ge=max(cl,0.)/max(d2,.001)*(uL3[l].w>1.?pow(max(cl,1e-4),uL3[l].w-1.):1.);else if(tp==1){float f=clamp((cl-uL3[l].w)/max(uL4[l].w-uL3[l].w,1e-3),0.,1.);ge=f*f*(3.-2.*f)/max(d2,4e-4);}else if(tp==2)ge=1./max(d2,1e-3);else ge=(uL3[l].w>=0.?pow(max(cl,1e-4),uL3[l].w):1.)/max(d2,.002);
              ge*=co*uL4[l].x/float(S);if(ge<=0.)continue;W[g]+=ge;if(bate(O,w,d-.01,eu)<0)V[g]+=ge;}}
          vec3 u=normalize(abs(N.y)<.9?cross(N,vec3(0,1,0)):cross(N,vec3(1,0,0))),v=cross(N,u);for(int s=0;s<10;s++){float a=(float(s)+ru)*.1,q=6.2831853*fract(ru+float(s)*.618034);vec3 w=(u*cos(q)+v*sin(q))*sqrt(a)+N*sqrt(1.-a);int i=bate(O,w,3.,eu);if(i>=0){oc+=.1;cor+=uDC[i]*.1;}}}
        else for(int g=0;g<${NG};g++)V[g]=W[g];
        vec3 E=vec3(0.);vec3 D=vec3(0.);float R=0.,F=0.;for(int g=0;g<${NG};g++){if(g==6)continue;vec3 k=uG[g];if(k.x+k.y+k.z<=0.)continue;ivec2 q=ivec2(p.x,p.y+g*TH);vec3 a=texelFetch(AE,q,0).rgb,b=texelFetch(BE,q,0).rgb;vec4 da=dd(texelFetch(AD,q,0)),db=dd(texelFetch(BD,q,0));float vg=clamp(V[g]/W[g],0.,1.);if(W[g]<2e-5)vg=1.;
          a*=mix(1.,da.w*vg+(1.-da.w)*(1.-oc),uQ.x);b*=mix(1.,db.w*vg+(1.-db.w)*(1.-oc),uQ.y);vec3 e=mix(a,b,t)*k;vec4 d=mix(da,db,t);float r=dot(e,vec3(.2126,.7152,.0722));E+=e;D+=d.xyz*r;R+=r;F+=d.w*r;}
        E+=cor*mix(uQ.x,uQ.y,t);o0=vec4(E,F/max(R,1e-6));o1=vec4(D/max(R,1e-6),1.);}`, { ...uAB, uG: { value: this.uG }, TH: { value: TH }, ...uD }, { blending: CustomBlending, blendSrc: ConstantAlphaFactor, blendDst: OneMinusConstantAlphaFactor, blendEquation: AddEquation, transparent: true });
    this.pMixD.mat.blendAlpha = 0.45;
    this.uAB = uAB;
    this.limpaTudo(!comum);
  }
  // os operários nascem quando há conta para fazer e vão embora quando ela termina: parados, seguravam centenas de MB
  async inicia(url) {
    this.M.url = url;
    this._chama();
  }
  _chama() {
    const { K, M } = this;
    clearTimeout(M.folga);
    if (M.ops) {
      this.ops = M.ops;
      return;
    }
    const ops = this.ops = M.ops = [];
    for (let k = 0; k < K; k++) {
      const w = new Worker(M.url, { type: "module" });
      w.onerror = (e) => {
        if (M.ops !== ops) return;
        M.erro = e.message || "erro";
        M.atual?._caiu();
      };
      ops.push(w);
    }
    ops[0].onmessage = (e) => M.atual?._msg(e.data);
    const portas = [];
    for (let k = 1; k < K; k++) {
      const c = new MessageChannel();
      portas.push(c.port1);
      ops[k].onmessage = (e) => M.atual?._msg(e.data);
      ops[k].postMessage({ t: "inicio", k, K, portas: [c.port2] }, [c.port2]);
    }
    ops[0].postMessage({ t: "inicio", k: 0, K, portas }, portas);
    this._solta();
  }
  _solta() {
    const M = this.M;
    clearTimeout(M.folga);
    M.folga = setTimeout(() => {
      if (M.atual || M.espera.size) {
        this._solta();
        return;
      }
      for (const w of M.ops || []) w.terminate();
      M.ops = null;
    }, 1500);
  }
  // faltou memória ou um operário caiu: o cômodo fica com a luz que já tem e a conta é refeita uma vez, com menos passos
  _caiu() {
    const M = this.M;
    for (const w of M.ops || []) w.terminate();
    M.ops = null;
    clearTimeout(M.folga);
    this.ocupado = false;
    M.atual = null;
    const f = this._ult;
    if (f && !this.poupa) {
      this.poupa = true;
      setTimeout(() => {
        if (!this.ocupado && this.pecas.size) this.resolve(...f);
      }, 600);
    } else this._proximo();
  }
  get erro() {
    return this.M.erro;
  }
  limpaTudo(tudo = true) {
    const r = this.r, c = new Color(), a = r.getClearAlpha();
    r.getClearColor(c);
    r.setClearColor(0, 0);
    for (const t of [...tudo ? this.A : [], this.mix, this.mix6]) {
      r.setRenderTarget(t);
      r.clear(true, false, false);
    }
    r.setRenderTarget(null);
    r.setClearColor(c, a);
  }
  // ---------- atlas
  // o atlas é um quadriculado de casas de 2 × 2: cada peça ocupa o primeiro lugar em que cabe, sem deixar vão perdido
  _acha(w, h) {
    const X = this.TW >> 1, Y = this.TH >> 1, M = this.mapa ||= new Uint8Array(X * Y), a = w + 1 >> 1, b = h + 1 >> 1, up = this.alt ||= new Uint16Array(X);
    up.fill(0);
    const k = a + "x" + b, ini = this.dica?.get(k) || 0;
    for (let y = ini; y < Y; y++) {
      const o = y * X;
      let run = 0;
      for (let x = 0; x < X; x++) {
        if (M[o + x]) up[x] = 0;
        else up[x]++;
        if (up[x] >= b) {
          if (++run === a) {
            const x0 = x - a + 1, y0 = y - b + 1;
            for (let r = y0; r <= y; r++) M.fill(1, r * X + x0, r * X + x0 + a);
            (this.dica ||= /* @__PURE__ */ new Map()).set(k, y0);
            this.linhas = Math.max(this.linhas, (y0 + b) * 2);
            return [x0 * 2, y0 * 2, a, b];
          }
        } else run = 0;
      }
    }
    if (ini) {
      this.dica.delete(k);
      return this._acha(w, h);
    }
    return null;
  }
  _apaga(x, y, w, h) {
    const X = this.TW >> 1, a = w + 1 >> 1, b = h + 1 >> 1;
    for (let r = y >> 1; r < (y >> 1) + b; r++) this.mapa.fill(0, r * X + (x >> 1), r * X + (x >> 1) + a);
    this.dica?.clear();
  }
  _linear(n) {
    const TW = this.TW, i = this.livre.findIndex((b) => b.n >= n);
    if (i >= 0) {
      const b = this.livre[i], r2 = b.r;
      b.r += n;
      b.n -= n;
      if (!b.n) this.livre.splice(i, 1);
      return r2;
    }
    const min = Math.ceil(n / TW);
    let q = null, lin = 0;
    for (const l of [Math.max(4, min + (min & 1)), min + (min & 1)]) {
      lin = l;
      q = this._acha(TW, l);
      if (q) break;
    }
    if (!q) throw new Error("atlas cheio");
    const r = q[1] * TW, s = lin * TW - n;
    if (s > 0) this._devolve(r + n, s);
    return r;
  }
  _ret(w, h) {
    const q = this._acha(w, h);
    if (!q) throw new Error("atlas cheio");
    return { x: q[0], y: q[1], w, h };
  }
  aloca(pc) {
    let a = this.pecas.get(pc.id);
    if (a && a.pc === pc) return a;
    if (a) this.solta(pc.id);
    a = { pc, n: pc.P ? pc.P.length / 3 : 0, r0: 0, g: [] };
    this.pecas.set(pc.id, a);
    try {
      if (a.n) {
        const n = a.n;
        a.n = 0;
        a.r0 = this._linear(n);
        a.n = n;
      }
      for (const g of pc.grades || []) a.g.push(this._ret(g.nu, g.nv));
    } catch (e) {
      this.solta(pc.id);
      throw e;
    }
    this.novos.add(pc.id);
    return a;
  }
  _devolve(r, n) {
    this.livre.push({ r, n });
    this.livre.sort((x, y) => x.r - y.r);
    for (let i = 0; i < this.livre.length - 1; i++) {
      const p = this.livre[i], q = this.livre[i + 1];
      if (p.r + p.n === q.r) {
        p.n += q.n;
        this.livre.splice(i + 1, 1);
        i--;
      }
    }
    const D = this.TW * 2;
    for (let i = this.livre.length - 1; i >= 0; i--) {
      const b = this.livre[i], y0 = Math.ceil(b.r / D), y1 = Math.floor((b.r + b.n) / D);
      if (y1 <= y0) continue;
      this._apaga(0, y0 * 2, this.TW, (y1 - y0) * 2);
      const s = [];
      if (y0 * D > b.r) s.push({ r: b.r, n: y0 * D - b.r });
      if (b.r + b.n > y1 * D) s.push({ r: y1 * D, n: b.r + b.n - y1 * D });
      this.livre.splice(i, 1, ...s);
    }
  }
  solta(id) {
    const a = this.pecas.get(id);
    if (!a) return;
    for (const f of [this.fila, this._ult && { q: this._ult }]) if (f) {
      if (f.q) f.q[0] = f.q[0].filter((i) => i.pc !== a.pc);
      else f.itens = f.itens.filter((i) => i.pc !== a.pc);
    }
    this.pecas.delete(id);
    this.novos.delete(id);
    if (!this.pecas.size) {
      this.linhas = 0;
      this.livre = [];
      this.mapa?.fill(0);
      this.dica?.clear();
      this.fora = [];
      return;
    }
    if (a.n) this._devolve(a.r0, a.n);
    for (const g of a.g) this._apaga(g.x, g.y, g.w, g.h);
  }
  // o quadro da luz ficou picado depois de muitas trocas: põe tudo lado a lado outra vez, do maior para o menor
  arruma() {
    const L2 = [...this.pecas.values()];
    this.linhas = 0;
    this.livre = [];
    this.mapa?.fill(0);
    this.dica?.clear();
    for (const a of L2.filter((a2) => a2.n).sort((x, y) => y.n - x.n)) a.r0 = this._linear(a.n);
    for (const g of L2.flatMap((a) => a.g).sort((x, y) => y.h - x.h || y.w - x.w)) {
      const q = this._ret(g.w, g.h);
      g.x = q.x;
      g.y = q.y;
    }
    for (const a of L2) this.novos.add(a.pc.id);
    this.sujo = true;
  }
  // ---------- resolver
  // itens: [{pc,m:Matrix4}]; luzes: [{tipo,g,p,u,v,n,c,...}] já no mundo
  // sem: ids que estão em movimento (não entram na cena; viram sombra dinâmica)
  resolve(itens, luzes, qual = "alta", sem = null) {
    this._ult = [itens, luzes, qual, sem];
    this.fila = { itens, luzes, qual, sem };
    const M = this.M, a = M.atual;
    if (a && a !== this) {
      if (!this.ativo) {
        M.espera.add(this);
        return;
      }
      a._cede();
    }
    if (!this.ocupado) this._envia();
  }
  _cede() {
    const M = this.M, [itens, luzes, qual, sem] = this._ult;
    this.ocupado = false;
    this.fila = { itens, luzes, qual, sem };
    M.espera.add(this);
    if (M.atual === this) M.atual = null;
  }
  _proximo() {
    const M = this.M;
    if (M.atual) return;
    for (const m of [...M.espera].sort((a, b) => (b.ativo ? 1 : 0) - (a.ativo ? 1 : 0))) {
      M.espera.delete(m);
      if (m.fila && m.pecas.size) {
        m._envia();
        return;
      }
    }
  }
  _envia() {
    this.M.atual = this;
    this.M.espera.delete(this);
    this.lugar_ = null;
    this.itU = this.fila.itens;
    const { luzes, qual, sem } = this.fila;
    const itens = this.fila.itens;
    this.fila = null;
    this.vDin = sem && sem.size ? 1 : 0;
    const { TW, K } = this;
    let nt = 0;
    const al = itens.map((i) => {
      const a = this.aloca(i.pc);
      if (sem && sem.has(i.pc.id)) return a;
      nt += i.pc.T ? i.pc.T.length / 3 : 0;
      for (const g of i.pc.grades || []) nt += g.tri ? g.tri.length / 9 : 2;
      return a;
    });
    const trechos = [], bG = [], bM = [];
    let nR = 0;
    itens.forEach((it, k) => {
      const a = al[k];
      if (sem && sem.has(it.pc.id)) return;
      if (it.pc.P) {
        bM[k] = nR;
        trechos.push([a.r0, nR, a.n]);
        nR += a.n;
      }
      bG[k] = (it.pc.grades || []).map((g, gi) => {
        const R = a.g[gi], b = nR;
        for (let j = 0; j < g.nv; j++) trechos.push([(R.y + j) * TW + R.x, b + j * g.nu, g.nu]);
        nR += g.nu * g.nv;
        return b;
      });
    });
    this.trechos = trechos;
    const nA = this.linhas * TW;
    const tri = new Float32Array(nt * 9), atrB = new ArrayBuffer(nt * 32), ai = new Int32Array(atrB), af = new Float32Array(atrB), rpos = new Float32Array(nR * 3), rnor = new Float32Array(nR * 3), rfl = new Int32Array(nR).fill(-1), grades = [], malhas = [];
    const ofs = new Int32Array(nR + 1);
    let nv = 0;
    for (const i of itens) if (i.pc.P && !(sem && sem.has(i.pc.id))) {
      this._viz(i.pc);
      nv += i.pc.viz.length;
    }
    const viz = new Int32Array(nv);
    const contagem = new Int32Array(nR);
    let t = 0;
    const porMalha = [];
    this.fora = [];
    itens.forEach((it, k) => {
      const { pc, m } = it, a = al[k], e = m.elements;
      if (sem && sem.has(pc.id)) {
        this.fora.push(a);
        return;
      }
      const tp = (x, y, z, o, j) => {
        o[j] = e[0] * x + e[4] * y + e[8] * z + e[12];
        o[j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
        o[j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      };
      const tn = (x, y, z) => {
        const X = e[0] * x + e[4] * y + e[8] * z, Y = e[1] * x + e[5] * y + e[9] * z, Z = e[2] * x + e[6] * y + e[10] * z, l = Math.hypot(X, Y, Z) || 1;
        return [X / l, Y / l, Z / l];
      };
      if (pc.P) {
        const n = a.n, r0 = bM[k];
        for (let i = 0; i < n; i++) {
          tp(pc.P[i * 3], pc.P[i * 3 + 1], pc.P[i * 3 + 2], rpos, (r0 + i) * 3);
          const q = tn(pc.N[i * 3], pc.N[i * 3 + 1], pc.N[i * 3 + 2]);
          rnor.set(q, (r0 + i) * 3);
          rfl[r0 + i] = pc.R ? pc.R[i] : pc.dupla ? 1 : 0;
          contagem[r0 + i] = pc.vofs[i + 1] - pc.vofs[i];
        }
        porMalha.push([r0, pc]);
        malhas.push([r0, r0 + n]);
        const nT = pc.T ? pc.T.length / 3 : 0, Q = pc.V || pc.P;
        for (let i = 0; i < nT; i++, t++) {
          for (let c = 0; c < 3; c++) {
            const v = pc.T[i * 3 + c];
            tp(Q[v * 3], Q[v * 3 + 1], Q[v * 3 + 2], tri, t * 9 + c * 3);
            ai[t * 8 + c] = r0 + v;
          }
          ai[t * 8 + 3] = pc.F ? pc.F[i] : pc.dupla ? 1 : 0;
          af[t * 8 + 4] = pc.C[i * 3];
          af[t * 8 + 5] = pc.C[i * 3 + 1];
          af[t * 8 + 6] = pc.C[i * 3 + 2];
        }
      }
      (pc.grades || []).forEach((g, gi) => {
        const b = bG[k][gi], id = grades.length;
        const o = [0, 0, 0];
        tp(g.o[0], g.o[1], g.o[2], o, 0);
        const p1 = [0, 0, 0], p2 = [0, 0, 0];
        tp(g.o[0] + g.u[0], g.o[1] + g.u[1], g.o[2] + g.u[2], p1, 0);
        tp(g.o[0] + g.v[0], g.o[1] + g.v[1], g.o[2] + g.v[2], p2, 0);
        const u = p1.map((x, i) => x - o[i]), v = p2.map((x, i) => x - o[i]);
        let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
        const L2 = Math.hypot(...n) * (g.inv ? -1 : 1);
        n = n.map((x) => x / L2);
        const lu = Math.hypot(...u), lv = Math.hypot(...v);
        grades.push({ o, u, v, nu: g.nu, nv: g.nv, r: b, ps: g.nu, tx: lu / (g.nu - 1) });
        const iu = Math.min(0.3, 4e-3 / lu * (g.nu - 1)), iv = Math.min(0.3, 4e-3 / lv * (g.nv - 1));
        for (let j = 0; j < g.nv; j++) for (let i = 0; i < g.nu; i++) {
          const s = (i === 0 ? iu : i === g.nu - 1 ? g.nu - 1 - iu : i) / (g.nu - 1), q = (j === 0 ? iv : j === g.nv - 1 ? g.nv - 1 - iv : j) / (g.nv - 1), r = b + j * g.nu + i;
          rpos[r * 3] = o[0] + u[0] * s + v[0] * q;
          rpos[r * 3 + 1] = o[1] + u[1] * s + v[1] * q;
          rpos[r * 3 + 2] = o[2] + u[2] * s + v[2] * q;
          rnor[r * 3] = n[0];
          rnor[r * 3 + 1] = n[1];
          rnor[r * 3 + 2] = n[2];
          rfl[r] = g.vaz && g.vaz.some((f) => s > f[0] && s < f[2] && q > f[1] && q < f[3]) ? -1 : id + 1 << 4;
        }
        const poeT = (x) => {
          for (let c2 = 0; c2 < 9; c2 += 3) tp(x[c2], x[c2 + 1], x[c2 + 2], tri, t * 9 + c2);
          ai[t * 8] = ~id;
          ai[t * 8 + 1] = ai[t * 8 + 2] = 0;
          ai[t * 8 + 3] = g.fl || 0;
          const c = g.cor;
          af[t * 8 + 4] = c[0];
          af[t * 8 + 5] = c[1];
          af[t * 8 + 6] = c[2];
          t++;
        };
        if (g.tri) {
          for (let i = 0; i < g.tri.length; i += 9) poeT(g.tri.subarray(i, i + 9));
        } else {
          const A = g.o, B = A.map((x, i) => x + g.u[i]), D = A.map((x, i) => x + g.v[i]), C = B.map((x, i) => x + g.v[i]);
          if (!g.inv) {
            poeT([...A, ...B, ...C]);
            poeT([...A, ...C, ...D]);
          } else {
            poeT([...A, ...C, ...B]);
            poeT([...A, ...D, ...C]);
          }
        }
      });
    });
    for (let i = 0, s = 0; i < nR; i++) {
      ofs[i] = s;
      s += contagem[i];
      ofs[i + 1] = s;
    }
    for (const [r0, pc] of porMalha) {
      const b = ofs[r0];
      for (let i = 0; i < pc.viz.length; i++) viz[b + i] = pc.viz[i] + r0;
    }
    this.indice = new Map(itens.map((it, k) => [it.pc.id, k + 1]));
    if (this.ativo) {
      this.M.donoP = this;
      const TPd = this.tP.image.data, TNd = this.tN.image.data;
      TNd.fill(0);
      const marca = new Float32Array(nR);
      itens.forEach((it, k) => {
        if (bM[k] != null) marca.fill(k + 1, bM[k], bM[k] + al[k].n);
      });
      for (const [A, B, n] of trechos) for (let i = 0; i < n; i++) {
        const r = B + i, q = (A + i) * 4;
        if (rfl[r] < 0) continue;
        TPd[q] = rpos[r * 3];
        TPd[q + 1] = rpos[r * 3 + 1];
        TPd[q + 2] = rpos[r * 3 + 2];
        TPd[q + 3] = marca[r];
        TNd[q] = rnor[r * 3];
        TNd[q + 1] = rnor[r * 3 + 1];
        TNd[q + 2] = rnor[r * 3 + 2];
        TNd[q + 3] = 1;
      }
      this.tP.needsUpdate = this.tN.needsUpdate = true;
    }
    this._luzesGPU(luzes);
    const usados = [...new Set(luzes.map((l) => l.g))].sort((a, b) => a - b);
    if (!usados.length) usados.push(0);
    this.usados = usados;
    const Lz = luzes.map((l) => ({ ...l, g: usados.indexOf(l.g) }));
    const ativos = [];
    for (let r = 0; r < nR; r++) if (rfl[r] >= 0) ativos.push(r);
    const listas = Array.from({ length: K }, () => []);
    {
      const seq = [];
      for (let k = 0; k < K; k++) for (let j = 0; j < (k === 0 && K > 1 ? K > 2 ? 5 : 6 : 9); j++) seq.push(k);
      seq.sort((x, y) => (x * 7 + 3) % K - (y * 7 + 3) % K);
      const n = seq.length;
      for (let i = 0; i < ativos.length; i++) listas[seq[(i >> 4) * 7 % n]].push(ativos[i]);
    }
    const P = this.passos || PASSOS[this.forca] || PASSOS[(this.celular ? "cel_" : "") + qual] || PASSOS.alta;
    this.v = ++this.M.v;
    this.vNovos = [...this.novos];
    this.novos.clear();
    this.ocupado = true;
    this.primeiro = true;
    this.info = { nR: ativos.length, nt, luzes: luzes.length, ng: usados.length, t0: performance.now() };
    let quente = null;
    const u0 = this.ult;
    if (u0 && u0.usados.join() === usados.join()) {
      quente = new Uint32Array(nR * usados.length);
      for (let g = 0; g < usados.length; g++) for (const [A, B, n] of trechos) if (A + n <= u0.nR) quente.set(u0.E.subarray(g * u0.nR + A, g * u0.nR + A + n), g * nR + B);
    }
    this.nA = nA;
    this._chama();
    const cena = { tri, atr: atrB, rpos, rnor, rfl, grades, malhas, viz, ofs, quente, luzes: Lz, NG: usados.length };
    this.ops.forEach((w, k) => w.postMessage({ t: "cena", v: this.v, cfg: { passos: P }, cena: { ...cena, lista: Int32Array.from(listas[k]) } }));
  }
  _viz(pc) {
    vizinhas(pc);
  }
  // luz que já veio calculada: espalha no atlas de agora e entra como solução final
  entrega(itens, luzes, A, us, E, D) {
    const { TW } = this;
    this.fila = null;
    this.v = ++this.M.v;
    this.ocupado = false;
    this.itU = itens;
    this.M.espera.delete(this);
    if (this.M.atual === this) {
      for (const w of this.M.ops || []) w.postMessage({ t: "pausa" });
      this.M.atual = null;
      this._proximo();
    }
    const nR = this.linhas * TW, ng = us.length, e = new Uint32Array(ng * nR), d = new Uint32Array(ng * nR);
    let o = 0;
    for (let j = 0; j < ng; j++) {
      const b = j * nR;
      const c = (r, n) => {
        e.set(E.subarray(o, o + n), b + r);
        d.set(D.subarray(o, o + n), b + r);
        o += n;
      };
      for (const a of A) {
        if (a.n) c(a.r0, a.n);
        for (const g of a.g) for (let y = 0; y < g.h; y++) c((g.y + y) * TW + g.x, g.w);
      }
    }
    this.usados = us;
    this.vNovos = [...this.novos];
    this.novos.clear();
    this.primeiro = true;
    this.vDin = 0;
    this.fora = itens.filter((i) => i.sai).map((i) => this.pecas.get(i.pc.id)).filter(Boolean);
    const m = { v: this.v, i: 0, fim: true, E: e, D: d, nR, NG: ng, pronta: true };
    this.info = { nR, ng, ms: 0, pronta: 1 };
    this.chegada = m;
    this._sobe(m);
    this.recebidos++;
    this._luzesGPU(luzes);
    if (this.ativo) this.lugar_ = this._lugares(itens.filter((i) => !i.sai), nR);
    this.aoLuz && this.aoLuz(m, this.vNovos);
  }
  // posição de cada ponto de luz no mundo (só a sombra de quem se mexe usa): preenchida aos poucos
  *_lugares(itens, nR) {
    this.M.donoP = this;
    const P = this.tP.image.data, N = this.tN.image.data, { TW } = this;
    const novoN = new Uint8Array(nR);
    this.indice = new Map(itens.map((it, k2) => [it.pc.id, k2 + 1]));
    let k = 0;
    for (const it of itens) {
      k++;
      const a = this.pecas.get(it.pc.id), e = it.m.elements, pc = it.pc;
      if (!a) continue;
      const tp = (x, y, z, j) => {
        P[j] = e[0] * x + e[4] * y + e[8] * z + e[12];
        P[j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
        P[j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
      };
      const tn = (x, y, z, j) => {
        const X = e[0] * x + e[4] * y + e[8] * z, Y = e[1] * x + e[5] * y + e[9] * z, Z = e[2] * x + e[6] * y + e[10] * z, l = Math.hypot(X, Y, Z) || 1;
        N[j] = X / l;
        N[j + 1] = Y / l;
        N[j + 2] = Z / l;
        N[j + 3] = 1;
      };
      if (pc.P) for (let i = 0; i < a.n; i++) {
        const j = (a.r0 + i) * 4;
        tp(pc.P[i * 3], pc.P[i * 3 + 1], pc.P[i * 3 + 2], j);
        P[j + 3] = k;
        tn(pc.N[i * 3], pc.N[i * 3 + 1], pc.N[i * 3 + 2], j);
        novoN[a.r0 + i] = 1;
        if ((i & 8191) === 8191) yield;
      }
      const gs = pc.grades || [];
      for (let q = 0; q < gs.length; q++) {
        const g = gs[q], R = a.g[q], s = g.inv ? -1 : 1, n = [(g.u[1] * g.v[2] - g.u[2] * g.v[1]) * s, (g.u[2] * g.v[0] - g.u[0] * g.v[2]) * s, (g.u[0] * g.v[1] - g.u[1] * g.v[0]) * s];
        for (let y = 0; y < g.nv; y++) for (let x = 0; x < g.nu; x++) {
          const r = (R.y + y) * TW + R.x + x, S = x / (g.nu - 1), Q = y / (g.nv - 1), j = r * 4;
          tp(g.o[0] + g.u[0] * S + g.v[0] * Q, g.o[1] + g.u[1] * S + g.v[1] * Q, g.o[2] + g.u[2] * S + g.v[2] * Q, j);
          P[j + 3] = 0;
          tn(n[0], n[1], n[2], j);
          novoN[r] = 1;
        }
        yield;
      }
      yield;
    }
    for (let r = 0; r < nR; r++) if (!novoN[r]) N[r * 4 + 3] = 0;
    for (let r = nR * 4 + 3; r < N.length; r += 4) N[r] = 0;
    this.tP.needsUpdate = this.tN.needsUpdate = true;
  }
  // do jeito enxuto dos operários para o lugar de cada ponto no atlas
  _espalha(m) {
    const N = this.nA, g = m.NG, E = new Uint32Array(N * g), D = new Uint32Array(N * g);
    for (let k = 0; k < g; k++) {
      const a = k * N, b = k * m.nR;
      for (const [A, B, n] of this.trechos) {
        E.set(m.E.subarray(b + B, b + B + n), a + A);
        D.set(m.D.subarray(b + B, b + B + n), a + A);
      }
    }
    m.E = E;
    m.D = D;
    m.nR = N;
  }
  _msg(m) {
    if (m.t === "erro") {
      this.M.erro = m.m;
      console.warn("luz:", m.m);
      this._caiu();
      return;
    }
    if (m.t !== "luz" || m.v !== this.v) return;
    this._espalha(m);
    this.chegada = m;
    if (m.i === 0 && this.fila) {
    }
    this._sobe(m);
    this.recebidos++;
    if (this.fila && (this.fila.qual === "arrasta" || m.i >= 0)) {
      this._envia();
    } else if (m.fim) {
      this.ocupado = false;
      this.info.ms = performance.now() - this.info.t0;
      this.M.atual = null;
      this._proximo();
      this._solta();
    }
    if (m.i === 0) this.info.ms1 = performance.now() - this.info.t0;
    this.aoLuz && this.aoLuz(m, this.vNovos);
  }
  // sobe para a placa só as linhas usadas de cada grupo
  _carrega(par, m, usados) {
    const { r, gl, TW, TH } = this, lin = m.nR / TW;
    r.state.unbindTexture?.();
    gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, null);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 0);
    gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0);
    gl.activeTexture(gl.TEXTURE0);
    const zera = new Uint32Array(m.nR), D8 = new Uint8Array(m.D.buffer, m.D.byteOffset, m.D.byteLength), z8 = new Uint8Array(zera.buffer);
    gl.bindTexture(gl.TEXTURE_2D, par.BE.t);
    for (let g = 0; g < NG; g++) {
      const k = usados.indexOf(g);
      if (k < 0 && !par.tem[g]) continue;
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, g * TH, TW, lin, par.BE.fmt, par.BE.tp, k < 0 ? zera : m.E.subarray(k * m.nR, (k + 1) * m.nR));
    }
    gl.bindTexture(gl.TEXTURE_2D, par.BD.t);
    for (let g = 0; g < NG; g++) {
      const k = usados.indexOf(g);
      if (k < 0 && !par.tem[g]) continue;
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, g * TH, TW, lin, par.BD.fmt, par.BD.tp, k < 0 ? z8 : D8.subarray(k * m.nR * 4, (k + 1) * m.nR * 4));
      par.tem[g] = k < 0 ? 0 : 1;
    }
    gl.bindTexture(gl.TEXTURE_2D, null);
    r.resetState();
    par.dono = this;
  }
  _usa(par) {
    this.uAB.BE.value = par.BE.x;
    this.uAB.BD.value = par.BD.x;
    const n = this.pNovo.u;
    n.BE.value = par.BE.x;
    n.BD.value = par.BD.x;
  }
  // a luz deste cômodo volta para a memória principal: só quando algo nele vai mudar. Entrar no cômodo não custa nada
  _esquenta() {
    const M = this.M;
    if (M.Q.dono === this) {
      this._usa(M.Q);
      return;
    }
    if (M.F.dono === this) [M.Q, M.F] = [M.F, M.Q];
    else if (this.ult) {
      this._carrega(M.Q, this.ult, this.ult.usados);
    } else M.Q.dono = this;
    this.t = 1;
    this._usa(M.Q);
  }
  _frio() {
    const M = this.M;
    if (M.Q.dono === this) {
      this._usa(M.Q);
      return;
    }
    if (M.F.dono !== this && this.ult) this._carrega(M.F, this.ult, this.ult.usados);
    this._usa(M.F);
  }
  acorda() {
    if (this.ativo) return;
    this.ativo = true;
    if (this.itU && this.M.donoP !== this && !this.ocupado && this.ult) this.lugar_ = this._lugares(this.itU.filter((i) => !i.sai && this.pecas.has(i.pc.id)), this.ult.nR);
  }
  dorme() {
    if (!this.ativo) return;
    if (this.t < 1) {
      this.t = 1;
      this.sujo = true;
      this.quadro(0, this.uG.map((u) => [u.x, u.y, u.z]));
    }
    this.ativo = false;
    this.lugar_ = null;
    this.rastro = 0;
  }
  descarta() {
    const M = this.M;
    this.fila = null;
    M.espera.delete(this);
    if (M.atual === this) {
      for (const w of M.ops || []) w.postMessage({ t: "pausa" });
      M.atual = null;
      this._proximo();
    }
    for (const k of ["Q", "F"]) if (M[k].dono === this) M[k].dono = null;
    for (const t of [this.mix, this.mix6, this.tS]) t.dispose();
    this.ult = this.chegada = null;
  }
  _medias(m) {
    for (const q of this.medias) q.fill(0);
    this.usados.forEach((g, k) => {
      let s = [0, 0, 0], n = 0;
      for (let r = m.v * 37 % 53; r < m.nR; r += 53) {
        const v = m.E[k * m.nR + r];
        if (!v) continue;
        const e = Math.pow(2, (v >>> 27) - 24);
        s[0] += (v & 511) * e;
        s[1] += (v >>> 9 & 511) * e;
        s[2] += (v >>> 18 & 511) * e;
        n++;
      }
      this.medias[g] = n ? s.map((x) => x / n) : [0, 0, 0];
    });
  }
  _sobe(m) {
    const { r, TW, TH, M } = this, quente = this.ativo;
    if (quente) {
      this._esquenta();
      this.uAB.AE.value = this.A[0].textures[0];
      this.uAB.AD.value = this.A[0].textures[1];
      this.uAB.t.value = this.recebidos ? this.t : 1;
      this.pCongela.vai(r, this.A[1]);
      this.A.reverse();
    }
    if (this.fora && this.fora.length && this.ult) {
      const u = this.ult;
      this.usados.forEach((g, k) => {
        const j = u.usados.indexOf(g);
        if (j < 0) return;
        const copia = (r0, n) => {
          if (r0 + n > u.nR || r0 + n > m.nR) return;
          m.E.set(u.E.subarray(j * u.nR + r0, j * u.nR + r0 + n), k * m.nR + r0);
          m.D.set(u.D.subarray(j * u.nR + r0, j * u.nR + r0 + n), k * m.nR + r0);
        };
        for (const a of this.fora) {
          if (a.n) copia(a.r0, a.n);
          for (const g2 of a.g) for (let y = 0; y < g2.h; y++) copia((g2.y + y) * TW + g2.x, g2.w);
        }
      });
    }
    this.ult = { E: m.E, D: m.D, nR: m.nR, usados: this.usados.slice() };
    for (let g = 0; g < NG; g++) this.temB[g] = this.usados.includes(g) ? 1 : 0;
    if (!quente) {
      const par = M.Q.dono === this ? M.Q : M.F;
      this._carrega(par, m, this.usados);
      this._usa(par);
      this.primeiro = false;
      this.t = 1;
      this.dinA = this.dinB = 0;
      this.sujo = true;
      this._medias(m);
      r.setRenderTarget(null);
      return;
    }
    this._carrega(M.Q, m, this.usados);
    this._usa(M.Q);
    if (this.primeiro) {
      this.primeiro = false;
      if (this.vNovos.length) {
        const d = this.novoTex.image.data;
        d.fill(0);
        for (const id of this.vNovos) {
          const a = this.pecas.get(id);
          if (!a) continue;
          if (a.n) d.fill(255, a.r0, a.r0 + a.n);
          for (const g of a.g) for (let y = 0; y < g.h; y++) d.fill(255, (g.y + y) * TW + g.x, (g.y + y) * TW + g.x + g.w);
        }
        this.novoTex.needsUpdate = true;
        const ac = r.autoClear;
        r.autoClear = false;
        this.pNovo.vai(r, this.A[0]);
        r.autoClear = ac;
      }
    }
    this.uAB.AE.value = this.A[0].textures[0];
    this.uAB.AD.value = this.A[0].textures[1];
    this.dinA = this.recebidos ? this.dinB : this.vDin;
    this.dinB = this.vDin;
    this.t = 0;
    this.dur = m.i === 0 ? 0.38 : 0.3;
    this.sujo = true;
    this._medias(m);
    r.setRenderTarget(null);
  }
  _luzesGPU(luzes) {
    const u = this.uD;
    const L2 = luzes.map((l) => {
      const c = l.c, a = l.area || 1, p = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      return { l, f: l.tipo === TIPO.SOL ? 0 : p * (l.tipo === TIPO.RET || l.tipo === TIPO.CEU || l.tipo === TIPO.LINHA ? a : 1) };
    }).filter((x) => x.f > 0).sort((a, b) => b.f - a.f).slice(0, MAXL);
    u.uNL.value = L2.length;
    L2.forEach(({ l, f }, i) => {
      const p = l.p || [0, 0, 0], n = l.n || [0, -1, 0], U2 = l.u || [0, 0, 0], V = l.v || [0, 0, 0];
      u.uL0.value[i].set(...p, l.tipo);
      u.uL1.value[i].set(...n, l.g);
      u.uL2.value[i].set(...U2, Math.max(l.r || 0, 0.02));
      u.uL3.value[i].set(...V, l.tipo === TIPO.SPOT || l.tipo === TIPO.LINHA || l.tipo === TIPO.RET ? l.a || 0 : 0);
      u.uL4.value[i].set(f, 0, 0, l.b || 0);
    });
  }
  // objetos em movimento: [{id,m:Matrix4,caixas:[{c:[],h:[]}],esfera:[x,y,z,r] local,cor:[r,g,b] radiosidade}]
  movendo(lista) {
    this.din = lista.slice(0, MAXD);
    const u = this.uD;
    u.uND.value = this.din.length;
    let k = 0;
    this.din.forEach((o, i) => {
      u.uDW.value[i].copy(o.m).invert();
      const c = new Vector3(o.esfera[0], o.esfera[1], o.esfera[2]).applyMatrix4(o.m);
      u.uDE.value[i].set(c.x, c.y, c.z, o.esfera[3]);
      const k0 = k;
      for (const b of o.caixas) {
        if (k >= MAXC) break;
        u.uCc.value[k].set(...b.c);
        u.uCh.value[k].set(...b.h);
        k++;
      }
      u.uDR.value[i].set(k0, k, this.indice?.get(o.id) || -7, 0);
      u.uDC.value[i].set(...o.cor);
    });
    this.sujo = true;
  }
  // ---------- por quadro. grupos: [[r,g,b]...] intensidade x cor de cada grupo
  quadro(dt, grupos) {
    if (this.lugar_) {
      const t0 = performance.now();
      while (performance.now() - t0 < 3) if (this.lugar_.next().done) {
        this.lugar_ = null;
        break;
      }
    }
    let muda = this.din.length > 0 || this.rastro > 0 ? 2 : this.sujo ? 1 : 0;
    const seis = muda || this.t < 1;
    if (this.t < 1) {
      this.t = Math.min(1, this.t + dt / this.dur);
      muda = muda || 1;
    }
    for (let g = 0; g < NG; g++) {
      const c = grupos[g] || [0, 0, 0], u = this.uG[g];
      if (Math.abs(u.x - c[0]) + Math.abs(u.y - c[1]) + Math.abs(u.z - c[2]) > 1e-5) {
        u.set(c[0], c[1], c[2]);
        if (g !== this.uV.value) muda = 2;
      }
    }
    if (!muda) return false;
    if (this.ult) {
      if (this.ativo) this._esquenta();
      else this._frio();
    }
    this.sujo = false;
    const s = this.t;
    this.uAB.t.value = s * s * (3 - 2 * s);
    const usaD = this.ativo && this.M.donoP === this && this.din.length > 0 && (this.dinA || this.dinB);
    if (usaD) this.rastro = 8;
    else if (this.rastro > 0) this.rastro--;
    const ac = this.r.autoClear;
    this.r.autoClear = false;
    const h = Math.max(1, this.linhas);
    for (const m of [this.mix, this.mix6]) {
      m.viewport.set(0, 0, this.TW, h);
      m.scissor.set(0, 0, this.TW, h);
    }
    if (seis && (this.temB[this.uV.value] || this.tinha6)) {
      this.tinha6 = this.temB[this.uV.value];
      this.so6.value = 1;
      this.pMix.vai(this.r, this.mix6);
      this.so6.value = 0;
    }
    if (usaD) {
      this.uD.uQ.value.set(this.dinA, this.dinB);
      this.uD.uFr.value = (this.uD.uFr.value + 1) % 64;
      this.pMixD.vai(this.r, this.mix);
    } else this.pMix.vai(this.r, this.mix);
    this.r.autoClear = ac;
    this.r.setRenderTarget(null);
    return muda;
  }
  vive(g) {
    if (this.uV.value === g) return false;
    this.uV.value = g;
    this.sujo = true;
    return true;
  }
  // irradiância lida na CPU (pacote mais recente): receptor r, com os dimmers atuais
  leE(r) {
    const m = this.ult;
    if (!m || r >= m.nR) return [0, 0, 0];
    const o = [0, 0, 0];
    m.usados.forEach((g, k) => {
      const v = m.E[k * m.nR + r], e = Math.pow(2, (v >>> 27) - 24), u = this.uG[g];
      o[0] += (v & 511) * e * u.x;
      o[1] += (v >>> 9 & 511) * e * u.y;
      o[2] += (v >>> 18 & 511) * e * u.z;
    });
    return o;
  }
  // sondas: grade 3D com 6 direções, para iluminar o que está em movimento
  criaSondas(lo, hi, n) {
    const P = [], N = [], viz = [], vofs = [0];
    const D = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    const [a, b, c] = n;
    const id = (i, j, k, d) => ((k * b + j) * a + i) * 6 + d;
    for (let k = 0; k < c; k++) for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) for (let d = 0; d < 6; d++) {
      P.push(lo[0] + (hi[0] - lo[0]) * i / (a - 1), lo[1] + (hi[1] - lo[1]) * j / (b - 1), lo[2] + (hi[2] - lo[2]) * k / (c - 1));
      N.push(...D[d]);
      if (i) viz.push(id(i - 1, j, k, d));
      if (i < a - 1) viz.push(id(i + 1, j, k, d));
      if (j) viz.push(id(i, j - 1, k, d));
      if (j < b - 1) viz.push(id(i, j + 1, k, d));
      if (k) viz.push(id(i, j, k - 1, d));
      if (k < c - 1) viz.push(id(i, j, k + 1, d));
      vofs.push(viz.length);
    }
    const pc = { id: "__sondas", P: Float32Array.from(P), N: Float32Array.from(N), viz: Int32Array.from(viz), vofs: Int32Array.from(vofs), sonda: true };
    this.sondas = { pc, lo, hi, n };
    return pc;
  }
  sonda(p, n) {
    const S = this.sondas, a = this.pecas.get("__sondas");
    if (!S || !a) return [1, 1, 1];
    const f = [0, 1, 2].map((k) => Math.max(0, Math.min(S.n[k] - 1.001, (p[k] - S.lo[k]) / (S.hi[k] - S.lo[k]) * (S.n[k] - 1)))), i = f.map(Math.floor), w = f.map((x, k) => x - i[k]);
    const o = [0, 0, 0];
    for (let c = 0; c < 8; c++) {
      const q = [c & 1, c >> 1 & 1, c >> 2 & 1], k = q.reduce((s, b2, j) => s * (b2 ? w[j] : 1 - w[j]), 1);
      if (k < 1e-4) continue;
      const b = ((i[2] + q[2]) * S.n[1] + i[1] + q[1]) * S.n[0] + i[0] + q[0];
      for (let e = 0; e < 3; e++) {
        const E = this.leE(a.r0 + b * 6 + e * 2 + (n[e] < 0 ? 1 : 0)), z = n[e] * n[e] * k;
        o[0] += E[0] * z;
        o[1] += E[1] * z;
        o[2] += E[2] * z;
      }
    }
    return o;
  }
  // guarda quanto a própria peça se faz sombra (razão exato/sonda) antes de sair do lugar
  solta_(id, m) {
    const a = this.pecas.get(id);
    if (!a || !a.n) return;
    const pc = a.pc, p = new Vector3(), n = new Vector3(), nm = new Matrix3().getNormalMatrix(m), d = this.tS.image.data;
    for (let i = 0; i < a.n; i++) {
      p.fromArray(pc.P, i * 3).applyMatrix4(m);
      n.fromArray(pc.N, i * 3).applyMatrix3(nm).normalize();
      const e = this.leE(a.r0 + i), q = this.sonda([p.x, p.y, p.z], [n.x, n.y, n.z]);
      const r = (e[0] + e[1] * 2 + e[2] * 0.5) / (q[0] + q[1] * 2 + q[2] * 0.5 + 1e-4);
      d[a.r0 + i] = Math.max(6, Math.min(255, r * 128));
    }
    this.tS.needsUpdate = true;
  }
  mediaE() {
    let s = 0;
    for (let g = 0; g < NG; g++) {
      const m = this.medias[g], u = this.uG[g];
      s += 0.2126 * m[0] * u.x + 0.7152 * m[1] * u.y + 0.0722 * m[2] * u.z;
    }
    return s;
  }
};
var PASSOS = {
  alta: [{ d: 2, i: 10, fI: 0.44, pI: 4, fD: 0.06 }, { d: 4, i: 24, fI: 0.32, pI: 4, fD: 0.03 }, { d: 8, i: 72, fI: 0.2, pI: 3, fD: 0.014 }, { d: 16, i: 160, fI: 0.15, pI: 3, fD: 5e-3 }, { d: 24, i: 256, fI: 0.12, pI: 3, fD: 3e-3 }],
  arrasta: [{ d: 1, i: 3, fI: 0.5, pI: 4, fD: 0.12 }],
  final: [{ d: 2, i: 12, fI: 0.44, pI: 4, fD: 0.06 }, { d: 6, i: 32, fI: 0.32, pI: 4, fD: 0.03 }, { d: 12, i: 96, fI: 0.2, pI: 3, fD: 0.014 }, { d: 24, i: 224, fI: 0.14, pI: 3, fD: 5e-3 }, { d: 40, i: 400, fI: 0.11, pI: 3, fD: 3e-3 }],
  cel_alta: [{ d: 2, i: 8, fI: 0.46, pI: 4, fD: 0.07 }, { d: 4, i: 20, fI: 0.34, pI: 4, fD: 0.035 }, { d: 8, i: 60, fI: 0.21, pI: 3, fD: 0.015 }, { d: 16, i: 128, fI: 0.15, pI: 3, fD: 6e-3 }, { d: 16, i: 200, fI: 0.13, pI: 3, fD: 4e-3 }],
  cel_arrasta: [{ d: 1, i: 2, fI: 0.55, pI: 4, fD: 0.14 }]
};

// v2/js/nucleo/sala.js
var V3 = (x = 0, y = 0, z = 0) => new Vector3(x, y, z);
var V4 = (x = 0, y = 0, z = 0, w = 0) => new Vector4(x, y, z, w);
var I4 = new Matrix4();
var LOCAIS = ["uVp", "uVd", "uMo", "uMoB", "uMoC", "uRalo", "tE", "tD", "tE6", "tD6", "uR6", "uViv", "tS", "uTam", "tCubo", "uCc", "uCmi", "uCma", "uG", "uS0", "uSn", "uSlo", "uShi", "uEm", "uTvA", "uTvO", "uTvU", "uTvV", "uTvN"];
var vazia = (ordem, transparente, f) => {
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(new Float32Array(9), 3));
  g.setDrawRange(0, 0);
  const m = new Mesh(g, new MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, transparent: transparente }));
  m.frustumCulled = false;
  m.renderOrder = ordem;
  m.layers.enableAll();
  m.matrixAutoUpdate = false;
  m.raycast = () => {
  };
  m.gancho = true;
  m.onBeforeRender = (r, s, cam) => f(cam);
  return m;
};
function criaSala(rd, op) {
  const s = Object.create(rd), dono = (n, value) => Object.defineProperty(s, n, { value, writable: true, configurable: true, enumerable: true });
  dono("base", rd);
  dono("sala_", s);
  dono("cena", new Scene());
  s.cena.matrixWorldAutoUpdate = false;
  dono("luz", new MotorLuz(rd.r, op));
  dono("espelhos", []);
  dono("grupos", Array.from({ length: NG }, () => [0, 0, 0]));
  dono("pesoG", {});
  dono("viva", 6);
  dono("corViva", null);
  dono("picoViva", 0);
  dono("wbIni", 0);
  dono("cubo", rd._novoCubo());
  dono("cuboSujo", 12);
  dono("face", 0);
  dono("casa", new Matrix4());
  dono("T", new Matrix4());
  dono("Ti", new Matrix4());
  dono("portas", []);
  dono("pronta", false);
  dono("viu", false);
  dono("versao", 0);
  const L2 = s.luz, U2 = { uVp: [0, 1, 2].map(() => V4()), uVd: [0, 1, 2].map(() => V4(0, 0, 1, 0.2)), uMo: V4(), uMoB: V4(), uMoC: V4(), uRalo: V4(), tE: L2.mix.textures[0], tD: L2.mix.textures[1], tE6: L2.mix6.textures[0], tD6: L2.mix6.textures[1], uR6: 0, uViv: 6, tS: L2.tS, uTam: new Vector2(L2.TW, L2.TH), tCubo: s.cubo.texture, uCc: V3(1.5, 1.2, 1.7), uCmi: V3(), uCma: V3(3, 2.4, 3.4), uG: Array.from({ length: NG }, () => V3()), uS0: 0, uSn: V3(2, 2, 2), uSlo: V3(), uShi: V3(3, 2.4, 3.4), uEm: 1, uTvA: 0, uTvO: V3(), uTvU: V3(), uTvV: V3(), uTvN: V3(0, 0, 1) };
  dono("U", Object.fromEntries(LOCAIS.map((k) => [k, { value: U2[k] }])));
  dono("tela", null);
  dono("alc", false);
  for (const n of ["acorda", "retem", "segura", "tamanho", "carregaDetalhe", "quadro", "mira"]) dono(n, (...a) => rd[n](...a));
  dono("prepara", (ms) => rd.prepara(ms, s.cena));
  let mu = true, fr = false;
  const avisa = (n) => (v) => {
    if (n === "mudou") mu = v;
    else fr = v;
    if (!v) return;
    if (n === "mudou") s.versao++;
    if (rd.sala === s || s.viu) rd[n] = true;
  };
  Object.defineProperty(s, "mudou", { get: () => mu, set: avisa("mudou") });
  Object.defineProperty(s, "fraco", { get: () => fr, set: avisa("fraco") });
  Object.defineProperty(s, "vigia", { get: () => rd.vigia, set: (v) => {
    rd.vigia = v;
  } });
  Object.defineProperty(s, "leve", { get: () => rd.leve, set: (v) => {
    rd.leve = v;
  } });
  s.cena.add(vazia(-1e9, false, (cam) => {
    if (cam.desenha) {
      cam.projectionMatrix.copy(cam.desenha);
      cam.projectionMatrixInverse.copy(cam.desenha).invert();
    }
  }), vazia(-1e9, true, (cam) => rd._alem(s, cam)));
  dono("descarta", () => {
    L2.descarta();
    s.cubo.dispose();
    s.pronta = false;
    s.portas = [];
  });
  return s;
}
var veste = (s) => {
  const U2 = s.U;
  for (const k of LOCAIS) G[k].value = U2[k].value;
};
var entre = (de, para, o = new Matrix4()) => o.copy(para.casa).invert().multiply(de.casa);

// v2/js/nucleo/pos.js
var alvo = (w, h, o = {}) => {
  const t = new WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, generateMipmaps: false, ...o });
  t.texture.colorSpace = NoColorSpace;
  return t;
};
var U = (v) => ({ value: v });
var L = `float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}`;
var Pos = class {
  constructor(r, { msaa = 4, celular = false } = {}) {
    this.r = r;
    this.msaa = msaa;
    this.cel = celular;
    this.n = 0;
    this.hist = 0;
    this.exp = 1;
    this.f = 0;
    const uP = { tC: U(null), tZ: U(null), tA: U(null), tH: U(null), px: U(new Vector2()), iP: U(new Matrix4()), P: U(new Matrix4()), pVP: U(new Matrix4()), iV: U(new Matrix4()), jt: U(new Vector2()), jr: U(new Vector2()), tC1: U(null), tH1: U(null), fr: U(0), raio: U(0.22), al: U(0.1), clam: U(1), nf: U(new Vector2(0.02, 40)) };
    this.u = uP;
    const VP = `uniform sampler2D tZ;uniform mat4 iP,P;uniform vec2 px;vec3 vp(vec2 u){u=(floor(u/px)+.5)*px;float z=textureLod(tZ,u,0.).r;vec4 q=iP*vec4(vec3(u,z)*2.-1.,1.);return q.xyz/q.w;}`;
    this.pAO = new Passe(`out vec4 o;${VP}uniform float fr,raio;
      void main(){vec2 u=(floor(gl_FragCoord.xy)*2.+.5)*px;float z0=textureLod(tZ,u,0.).r;if(z0>=1.){o=vec4(1.);return;}vec3 p=vp(u);vec2 e=px;vec3 a=vp(u+vec2(e.x,0))-p,b=p-vp(u-vec2(e.x,0)),c=vp(u+vec2(0,e.y))-p,d=p-vp(u-vec2(0,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));vec3 v=normalize(-p);
        /* 16 medidas diferentes num quadradinho 4x4: o filtro 4x4 soma todas e a trama some por completo */ivec2 g4=ivec2(gl_FragCoord.xy)&3;int gx4=g4.x^g4.y,b4=((gx4&1)<<3)|((g4.y&1)<<2)|((gx4&2))|((g4.y&2)>>1),v4=((b4&1)<<3)|((b4&2)<<1)|((b4&4)>>1)|((b4&8)>>3);float ru=fract((float(b4)+.5)/16.+fr*.7548777),r2=fract((float(v4)+.5)/16.+fr*.5698403);float rp=min(raio*P[1][1]*.5/max(-p.z,.02),.16);float s=0.;const int SL=2,ST=4;
        for(int i=0;i<SL;i++){float ph=(float(i)+ru)*3.14159265/float(SL);vec2 w=vec2(cos(ph),sin(ph));vec2 du=w*rp*vec2(P[0][0]/P[1][1],1.);vec3 dv=vec3(w,0.);vec3 od=dv-dot(dv,v)*v,ax=cross(dv,v);vec3 pn=n-ax*dot(n,ax)/max(dot(ax,ax),1e-6);float ln=length(pn),cn=clamp(dot(pn,v)/max(ln,1e-5),-1.,1.);float g=sign(dot(od,pn))*acos(cn);float h[2];
          for(int k=0;k<2;k++){float sg=k==0?-1.:1.,hc=-1.;for(int t=0;t<ST;t++){float q=(float(t)+r2)/float(ST);q=q*q+.012;vec3 q3=vp(u+sg*du*q)-p;float l=length(q3);float f=clamp((l/raio-.6)*2.5,0.,1.);hc=max(hc,mix(dot(q3/max(l,1e-5),v),-1.,f));}h[k]=acos(clamp(hc,-1.,1.));}
          float h0=g+max(-h[0]-g,-1.5707963),h1=g+min(h[1]-g,1.5707963);s+=ln*.25*((cn+2.*h0*sin(g)-cos(2.*h0-g))+(cn+2.*h1*sin(g)-cos(2.*h1-g)));}
        o=vec4(clamp(s/float(SL),0.,1.),-p.z,0.,1.);}`, uP);
    this.pZ = new Passe(`out vec4 o;uniform sampler2D tZ;uniform mat4 iP;uniform vec2 px;void main(){float z=texelFetch(tZ,ivec2(gl_FragCoord.xy)*2,0).r;if(z>=1.){o=vec4(1000.);return;}vec4 q=iP*vec4(vec3(gl_FragCoord.xy*2.*px,z)*2.-1.,1.);o=vec4(-q.z/q.w);}`, uP);
    this.pAB = new Passe(`out vec4 o;uniform sampler2D tA;uniform vec2 px;void main(){vec2 u=gl_FragCoord.xy*px;vec2 c=textureLod(tA,u,0.).rg;float s=0.,w=0.;/* acompanha a inclinação da parede e do teto: sem isso sobravam listras em quem é visto de raspão */float e0=textureLod(tA,u+vec2(px.x,0.),0.).g-c.g,e1=c.g-textureLod(tA,u-vec2(px.x,0.),0.).g,e2=textureLod(tA,u+vec2(0.,px.y),0.).g-c.g,e3=c.g-textureLod(tA,u-vec2(0.,px.y),0.).g;vec2 g=vec2(abs(e0)<abs(e1)?e0:e1,abs(e2)<abs(e3)?e2:e3);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 d=vec2(x,y)-.5;vec2 q=textureLod(tA,u+d*px,0.).rg;float k=exp(-abs(q.g-c.g-dot(g,d))/(.01+c.g*.012));s+=q.r*k;w+=k;}o=vec4(s/max(w,1e-4),c.g,0.,1.);}`, { tA: uP.tA, px: U(new Vector2()) });
    this.pTAA = new Passe(`layout(location=0) out vec4 o;layout(location=1) out vec4 oR;${L}uniform sampler2D tC,tH,tA,tZ,tC1,tH1;uniform vec2 px,pxS,jt,jr;uniform mat4 iP,iV,pVP;uniform float al,clam,uAO;float sA(vec2 u){return mix(1.,mix(textureLod(tA,u,0.).r,1.,.12),clamp(textureLod(tC,u,0.).a,0.,1.)*uAO);}vec3 cr(vec2 u){return textureLod(tC1,u,0.).rgb*sA(u);}vec3 cor(vec2 u){vec4 c=textureLod(tC,u,0.);float a=textureLod(tA,u,0.).r;return c.rgb*mix(1.,mix(a,1.,.12),clamp(c.a,0.,1.)*uAO);}
      /* ponto solto de um pixel, muito mais claro que os oito vizinhos, vira a luz do vizinho */float solto(sampler2D t,vec2 u,vec2 px){float l=dot(textureLod(t,u,0.).rgb,vec3(.2126,.7152,.0722)),m=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)if(x!=0||y!=0)m=max(m,dot(textureLod(t,u+vec2(x,y)*px,0.).rgb,vec3(.2126,.7152,.0722)));return l>m*2.2+.02?(m+.004)/l:1.;}vec3 T(vec3 c){return c/(1.+lum(c));}vec3 iT(vec3 c){return c/max(1.-lum(c),1e-3);}vec3 Y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 iY(vec3 c){float t=c.x-c.z;return vec3(t+c.y,c.x+c.z,t-c.y);}
      void main(){vec2 uS=gl_FragCoord.xy*pxS,u=uS-jt;vec3 c=T(cor(u)*solto(tC,u,px)),c1=T(cr(u)*solto(tC1,u,px));float z=1.;vec2 zu=u;for(int i=0;i<5;i++){vec2 q=u+(i==0?vec2(0.):i==1?vec2(px.x,0.):i==2?vec2(-px.x,0.):i==3?vec2(0.,px.y):vec2(0.,-px.y))*1.;float k=textureLod(tZ,q,0.).r;if(k<z){z=k;zu=q;}}
        vec4 p=iP*vec4(vec3(zu,z)*2.-1.,1.);p/=p.w;vec4 h=pVP*(iV*p);vec2 a=h.xy/h.w*.5+.5+(uS-zu)-jr;if(al>=1.||a.x<0.||a.y<0.||a.x>1.||a.y>1.){o=vec4(iT(c),1.);oR=vec4(iT(c1),1.);return;}vec3 H1=T(max(textureLod(tH1,a,0.).rgb,0.));
        vec3 H=T(max(textureLod(tH,a,0.).rgb,0.));if(clam>0.){vec3 m=vec3(0.),s=vec3(0.),n0=c1,n1=c1;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 q=Y(T(cor(u+vec2(x,y)*px)));m+=q;s+=q*q;if(x==0||y==0){vec3 w=T(cr(u+vec2(x,y)*px));n0=min(n0,w);n1=max(n1,w);}}H1=clamp(H1,n0,n1);m/=9.;s=sqrt(max(s/9.-m*m,0.));vec3 hy=Y(H),e=max(s*1.35,vec3(.0015)),d=hy-m,k=abs(d/e);float mk=max(k.x,max(k.y,k.z));if(mk>1.)hy=m+d/mk;H=iY(hy);}
        o=vec4(iT(max(mix(H,c,al),0.)),1.);oR=vec4(iT(max(mix(H1,c1,al),0.)),1.);}`, { ...uP, uAO: U(1), pxS: U(new Vector2()) });
    this.pParte = new Passe(`layout(location=0) out vec4 o;layout(location=1) out vec4 oR;uniform sampler2D tC,tC1,tA;uniform vec2 pxS;/* ponto solto de um pixel, muito mais claro que os oito vizinhos, vira a luz do vizinho */float solto(sampler2D t,vec2 u,vec2 px){float l=dot(textureLod(t,u,0.).rgb,vec3(.2126,.7152,.0722)),m=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)if(x!=0||y!=0)m=max(m,dot(textureLod(t,u+vec2(x,y)*px,0.).rgb,vec3(.2126,.7152,.0722)));return l>m*2.2+.02?(m+.004)/l:1.;}void main(){vec2 u=gl_FragCoord.xy*pxS;vec4 c=textureLod(tC,u,0.);float a=mix(1.,mix(textureLod(tA,u,0.).r,1.,.12),clamp(c.a,0.,1.));o=vec4(c.rgb*a*solto(tC,u,pxS),1.);oR=vec4(textureLod(tC1,u,0.).rgb*a*solto(tC1,u,pxS),1.);}`, { tC: uP.tC, tC1: uP.tC1, tA: uP.tA, pxS: this.pTAA.u.pxS }, { blending: CustomBlending, blendSrc: ConstantAlphaFactor, blendDst: OneMinusConstantAlphaFactor, blendEquation: AddEquation, transparent: true });
    this.pParte.mat.blendAlpha = 0.4;
    this.pJunta = new Passe(`out vec4 o;uniform sampler2D tB,tR,tZ;uniform mat4 iP,iV;uniform vec2 pxS;uniform float uTem,uA;uniform vec3 uMed,uO,uU,uV,uN,uC[8];void main(){vec2 u=gl_FragCoord.xy*pxS;vec3 c=textureLod(tB,u,0.).rgb;if(uTem>0.){vec3 r=textureLod(tR,u,0.).rgb,k=uMed;if(uA>0.){vec4 q=iP*vec4(vec3(u,textureLod(tZ,u,0.).r)*2.-1.,1.);vec3 P=(iV*vec4(q.xyz/q.w,1.)).xyz,s=vec3(0.);float t=1e-5;for(int j=0;j<2;j++)for(int i=0;i<4;i++){vec3 w=uO+uU*((float(i)+.5)*.25)+uV*(1.-(float(j)+.5)*.5)-P;float d2=dot(w,w);float f=max(-dot(uN,w)*inversesqrt(d2+1e-5),0.)/(d2+uA*.4);f*=f;s+=uC[j*4+i]*f;t+=f;}k=mix(uMed,s/t,.75*smoothstep(0.,.02,t));}c+=r*k;}o=vec4(c,1.);}`, { tB: U(null), tR: U(null), tZ: uP.tZ, iP: U(new Matrix4()), iV: uP.iV, pxS: this.pTAA.u.pxS, uTem: U(0), uA: U(0), uMed: U(new Vector3()), uO: U(new Vector3()), uU: U(new Vector3()), uV: U(new Vector3()), uN: U(new Vector3()), uC: U(Array.from({ length: 8 }, () => new Vector3())) });
    this.pDof = new Passe(`out vec4 o;uniform sampler2D tC,tZ;uniform mat4 iP;uniform vec2 px;uniform vec3 uD;uniform float fr;float dz(vec2 u){float z=textureLod(tZ,u,0.).r;vec4 q=iP*vec4(vec3(u,z)*2.-1.,1.);return -q.z/q.w;}float coc(float z){return clamp(uD.y*(z-uD.x)/z,-uD.z,uD.z);}
      void main(){vec2 u=gl_FragCoord.xy*px;float z=dz(u),c0=coc(z);vec4 b=textureLod(tC,u,0.);vec3 s=b.rgb;float w=1.;float ru=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*fr,vec2(.06711056,.00583715))));const int N=28;for(int i=0;i<N;i++){float r=sqrt((float(i)+.5)/float(N))*uD.z,a=float(i)*2.3999632+ru;vec2 q=u+vec2(cos(a),sin(a))*r*px;float zi=dz(q),ci=coc(zi);float k=smoothstep(r-1.5,r+1.,abs(ci));if(zi>z)k=min(k,smoothstep(r-1.5,r+1.,abs(c0)));vec3 t=min(textureLod(tC,q,0.).rgb,vec3(40.));s+=t*k;w+=k;}o=vec4(s/w,b.a);}`, { ...uP, uD: U(new Vector3(1, 0, 0)) });
    this.pB0 = new Passe(`out vec4 o;${L}uniform sampler2D tC;uniform vec2 px;uniform float pri;void main(){vec2 u=gl_FragCoord.xy*px*2.;vec3 s=vec3(0.);float w=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 c=min(textureLod(tC,u+vec2(x,y)*px*1.,0.).rgb,vec3(120.));float k=(x==0?2.:1.)*(y==0?2.:1.);if(pri>0.)k/=1.+lum(c)*.6;s+=c*k;w+=k;}o=vec4(s/w,1.);}`, { tC: U(null), px: U(new Vector2()), pri: U(0) });
    this.pB1 = new Passe(`out vec4 o;uniform sampler2D tC,tH;uniform vec2 px;uniform float k;void main(){vec2 u=gl_FragCoord.xy*px;vec2 d=px*.75;vec3 s=textureLod(tC,u+vec2(-d.x,d.y),0.).rgb+textureLod(tC,u+d,0.).rgb+textureLod(tC,u-d,0.).rgb+textureLod(tC,u+vec2(d.x,-d.y),0.).rgb;s+=2.*(textureLod(tC,u+vec2(d.x*2.,0.),0.).rgb+textureLod(tC,u-vec2(d.x*2.,0.),0.).rgb+textureLod(tC,u+vec2(0.,d.y*2.),0.).rgb+textureLod(tC,u-vec2(0.,d.y*2.),0.).rgb);o=vec4(mix(textureLod(tH,u,0.).rgb,s/12.,k),1.);}`, { tC: U(null), tH: U(null), px: U(new Vector2()), k: U(0.62) });
    this.pExp = new Passe(`out vec4 o;${L}uniform sampler2D tC,tH;uniform float dt,alvoF,ini;void main(){float s=0.,w=0.;for(int y=0;y<9;y++)for(int x=0;x<12;x++){vec2 u=(vec2(x,y)+.5)/vec2(12.,9.);float l=lum(textureLod(tC,u,0.).rgb);vec2 q=u-.5;float k=exp(-dot(q,q)*3.);s+=log2(clamp(l,.0012,30.))*k;w+=k;}float e=s/w;float a=texelFetch(tH,ivec2(0),0).r;float v=e>a?dt*3.2:dt*1.5;o=vec4(ini>.5?e:mix(a,e,clamp(1.-exp(-v),0.,1.)),0.,0.,1.);}`, { tC: U(null), tH: U(null), dt: U(0.016), alvoF: U(0.18), ini: U(1) });
    const AGX = `vec3 cv(vec3 x){vec3 a=x*x,b=a*a;return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232;}
      vec3 agx(vec3 v){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);v=M*max(v,1e-8);v=(clamp(log2(v),-12.47393,4.026069)+12.47393)/16.5;v=cv(v);v=pow(max(v,0.),vec3(uLk.x));float l=lum(v);v=l+uLk.y*(v-l);return clamp(I*v,0.,1.);}`;
    this.pFim = new Passe(`out vec4 o;${L}uniform sampler2D tC,tB,tE,tL;uniform float uSom;uniform vec2 px,pxS;uniform float ev,fr,uAuto,uBl,uVi,uGr,uNit,uMeio,uRef;uniform vec2 uLk;uniform float uCtr;uniform vec3 uWB;uniform vec4 uFl;float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}/* claridade em volta: leitura cúbica, sem degrau de quadradinho perto de LED */vec3 suave(sampler2D t,vec2 u){vec2 S=vec2(textureSize(t,0)),q=u*S-.5,f=fract(q);q-=f;vec2 g=1.-f,w0=g*g*g/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w2=(4.-6.*g*g+3.*g*g*g)/6.,w3=f*f*f/6.,a=w0+w1,b=w2+w3,p0=(q-.5+w1/a)/S,p1=(q+1.5+w3/b)/S;return(textureLod(t,vec2(p0.x,p0.y),0.).rgb*a.x+textureLod(t,vec2(p1.x,p0.y),0.).rgb*b.x)*a.y+(textureLod(t,vec2(p0.x,p1.y),0.).rgb*a.x+textureLod(t,vec2(p1.x,p1.y),0.).rgb*b.x)*b.y;}${AGX}
      void main(){vec2 u=gl_FragCoord.xy*pxS;vec2 d=u-.5;float r2=dot(d,d);vec2 ca=d*r2*.0008;vec3 c=vec3(textureLod(tC,u-ca,0.).r,textureLod(tC,u,0.).g,textureLod(tC,u+ca,0.).b);
        if(uNit>0.){vec3 v=(textureLod(tC,u+vec2(px.x,0.),0.).rgb+textureLod(tC,u-vec2(px.x,0.),0.).rgb+textureLod(tC,u+vec2(0.,px.y),0.).rgb+textureLod(tC,u-vec2(0.,px.y),0.).rgb)*.25;vec3 k=c+(c-v)*uNit;c=clamp(k,min(c,v)*.8,max(c,v)*1.2+.001);}
        vec3 b=textureLod(tB,u,0.).rgb;c=mix(c,b,uBl);float e=exp2(ev);if(uAuto>0.){float m=exp2(texelFetch(tE,ivec2(0),0).r);e*=mix(1.,clamp(uMeio/max(m,1e-4),.12,34.)*pow(clamp(max(m,1e-4)/uRef,.004,5.),.42),uAuto);}
        c*=e*uWB;{float lb=lum(suave(tL,u))*e;c*=clamp(pow(.34/(lb+.012),uSom),1.,2.5);}c*=1.-uVi*smoothstep(.12,.72,r2*1.25);c=agx(c);{float y=lum(c),t=y<.84?.84*pow(max(y,1e-4)/.84,uCtr):y;c*=mix(1.,t/max(y,1e-4),1.);c=clamp(c,0.,1.);}float g=h(gl_FragCoord.xy+fract(fr*.137)*517.)-h(gl_FragCoord.yx+fract(fr*.173)*311.);float l=lum(c);c+=g*uGr*(.35+.65*(1.-abs(2.*l-1.)));c+=(h(gl_FragCoord.xy*1.7+fr)-.5)/255.;c=mix(c,uFl.rgb,uFl.a);o=vec4(c,1.);}`, { tC: U(null), tB: U(null), tE: U(null), tL: U(null), uSom: U(0.36), px: U(new Vector2()), pxS: U(new Vector2()), ev: U(0), fr: uP.fr, uAuto: U(1), uBl: U(0.032), uVi: U(0.12), uGr: U(0.016), uCtr: U(1.34), uNit: U(0.6), uMeio: U(0.42), uRef: U(0.012), uLk: U(new Vector2(1.45, 1.14)), uWB: U(new Vector3(1, 1, 1)), uFl: U(new Vector4(0, 0, 0, 0)) });
    this.E = [alvo(1, 1), alvo(1, 1)];
    this.dof = { foco: 2, abre: 0, max: 0 };
    this.primeira = true;
  }
  // conjunto de alvos de um tamanho de desenho: 'mov' (em movimento) e 'fix' (parado, resolução total)
  _conj(w, h, samples) {
    const z = new DepthTexture(w, h, UnsignedIntType);
    z.minFilter = z.magFilter = NearestFilter;
    const r8 = { minFilter: LinearFilter, magFilter: LinearFilter };
    const cor = alvo(w, h, { count: 2, samples, depthBuffer: true, depthTexture: z });
    cor.textures.forEach((t) => {
      t.colorSpace = NoColorSpace;
    });
    return { w, h, samples, cor, ao: alvo(w / 2, h / 2, r8), ao2: alvo(w / 2, h / 2, r8), zA: alvo(w / 2, h / 2, { minFilter: NearestFilter, magFilter: NearestFilter, format: RedFormat }) };
  }
  _solta(c) {
    if (c) for (const t of [c.cor, c.ao, c.ao2, c.zA]) {
      t.depthTexture && t.depthTexture.dispose();
      t.dispose();
    }
  }
  conjunto(nome, w, h, samples = 0) {
    const c = this[nome];
    if (c && c.w === w && c.h === h && c.samples === samples) return c;
    this._solta(c);
    return this[nome] = this._conj(w, h, samples);
  }
  // tamanho da imagem final
  tamanho(w, h) {
    if (this.w === w && this.h === h) return;
    this.w = w;
    this.h = h;
    for (const t of [...this.H || [], this.J, ...this.B || [], ...this.Bu || []]) t && t.dispose();
    const hh = () => {
      const t = alvo(w, h, { count: 2 });
      t.textures.forEach((x) => {
        x.colorSpace = NoColorSpace;
      });
      return t;
    };
    this.H = [hh(), hh()];
    this.J = alvo(w, h);
    this.B = [];
    this.Bu = [];
    let a = w, b = h;
    for (let i = 0; i < 6; i++) {
      a = Math.max(2, a >> 1);
      b = Math.max(2, b >> 1);
      this.B.push(alvo(a, b));
      this.Bu.push(alvo(a, b));
    }
    this.pTAA.u.pxS.value.set(1 / w, 1 / h);
    this.hist = 0;
  }
  _usa(c, cam, P) {
    const u = this.u;
    this.at = c;
    u.px.value.set(1 / c.w, 1 / c.h);
    u.tC.value = c.cor.textures[0];
    u.tC1.value = c.cor.textures[1];
    u.tZ.value = c.cor.depthTexture;
    u.tA.value = c.ao2.texture;
    u.P.value.copy(P);
    u.iP.value.copy(P).invert();
    u.iV.value.copy(cam.matrixWorld);
  }
  // junta um desenho novo ao resultado. al: peso; P: projeção com o tremor; jt: tremor em uv
  acumula(c, cam, P, o) {
    for (const _ of this.passosAcumula(c, cam, P, o)) ;
  }
  *passosAcumula(c, cam, P, { al = 0.11, clam = 1, ao = true, jt = null } = {}) {
    const r = this.r, u = this.u;
    this.f = (this.f + 1) % 4096;
    u.fr.value = this.f % 64;
    this._usa(c, cam, P);
    const ac = r.autoClear;
    r.autoClear = false;
    if (ao) {
      this.pAO.vai(r, c.ao);
      this.pAB.u.px.value.set(2 / c.w, 2 / c.h);
      u.tA.value = c.ao.texture;
      this.pAB.vai(r, c.ao2);
      r.autoClear = ac;
      yield;
      r.autoClear = false;
      this._usa(c, cam, P);
      u.tA.value = c.ao2.texture;
    }
    this.pTAA.u.uAO.value = ao ? 1 : 0;
    u.jr.value.set((P.elements[8] - cam.projectionMatrix.elements[8]) * 0.5, (P.elements[9] - cam.projectionMatrix.elements[9]) * 0.5);
    if (jt) u.jt.value.copy(jt);
    else u.jt.value.set(0, 0);
    u.al.value = this.hist === 0 ? 1 : al;
    u.clam.value = clam;
    u.tH.value = this.H[0].textures[0];
    u.tH1.value = this.H[0].textures[1];
    this.pTAA.vai(r, this.H[1]);
    this.H.reverse();
    this.hist++;
    u.pVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    if (this.ssr) this.pZ.vai(r, c.zA);
    r.autoClear = ac;
  }
  parte(c, cam, P, q) {
    const r = this.r, ac = r.autoClear;
    r.autoClear = false;
    this._usa(c, cam, P);
    const h = this.H[0];
    h.viewport.set(q.x, q.y, q.w, q.h);
    this.pParte.mat.blending = CustomBlending;
    h.scissor.set(q.x, q.y, q.w, q.h);
    h.scissorTest = true;
    this.pParte.vai(r, h);
    h.viewport.set(0, 0, this.w, this.h);
    h.scissor.set(0, 0, this.w, this.h);
    h.scissorTest = false;
    r.autoClear = ac;
  }
  // imagem final: composição da tela, brilho, exposição e cor
  mostra(cam, dt, o) {
    for (const _ of this.passosMostra(cam, dt, o)) ;
  }
  *passosMostra(cam, dt, { telas = null, alvo: alvo2 = null, exp = true, poe = null, volta = null } = {}) {
    const r = this.r, ac = r.autoClear;
    r.autoClear = false;
    poe && poe();
    this.gr = ((this.gr || 0) + 1) % 64;
    const j = this.pJunta.u;
    j.tB.value = this.H[0].textures[0];
    j.tR.value = this.H[0].textures[1];
    j.iP.value.copy(cam.projectionMatrix).invert();
    this.pJunta.vai(r, this.J);
    if (telas) {
      r.setRenderTarget(this.J);
      telas(r);
    }
    volta && volta();
    r.autoClear = ac;
    yield;
    r.autoClear = false;
    const F = this.J.texture;
    let src = F;
    for (let i = 0; i < 6; i++) {
      const t = this.B[i], p2 = this.pB0;
      p2.u.tC.value = src;
      p2.u.px.value.set(0.5 / t.width, 0.5 / t.height);
      p2.u.pri.value = i === 0 ? 1 : 0;
      p2.vai(r, t);
      src = t.texture;
    }
    let up = this.B[5].texture;
    for (let i = 4; i >= 0; i--) {
      const p2 = this.pB1;
      p2.u.tC.value = up;
      p2.u.tH.value = this.B[i].texture;
      p2.u.px.value.set(1 / this.Bu[i].width, 1 / this.Bu[i].height);
      p2.vai(r, this.Bu[i]);
      up = this.Bu[i].texture;
    }
    r.autoClear = ac;
    yield;
    r.autoClear = false;
    const e = this.pExp;
    if (exp) {
      e.u.tC.value = this.B[3].texture;
      e.u.tH.value = this.E[0].texture;
      e.u.dt.value = dt;
      e.u.ini.value = this.primeira ? 1 : 0;
      e.vai(r, this.E[1]);
      this.E.reverse();
      this.primeira = false;
    }
    const p = this.pFim;
    this.u.fr.value = this.gr;
    p.u.pxS.value.set(1 / r.domElement.width, 1 / r.domElement.height);
    p.u.px.value.set(1 / this.w, 1 / this.h);
    p.u.tC.value = F;
    p.u.tB.value = up;
    p.u.tL.value = this.B[3].texture;
    p.u.tE.value = this.E[0].texture;
    p.vai(r, alvo2);
    r.autoClear = ac;
  }
};

// v2/js/nucleo/render.js
var CAM = { PISO: 1, ESPELHO: 2, SO_TELA: 3, OCULTA: 4 };
var Render = class {
  constructor(canvas, { celular = false, K, base = "", quali = {} } = {}) {
    this.cel = celular;
    const r = this.r = new WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, depth: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
    r.outputColorSpace = LinearSRGBColorSpace;
    r.toneMapping = NoToneMapping;
    r.autoClear = true;
    r.info.autoReset = false;
    r.setClearColor(0, 1);
    if (!/#confere/.test(globalThis.location?.hash || "")) r.debug.checkShaderErrors = false;
    this.gl = r.getContext();
    this.gl.getExtension("EXT_color_buffer_float") || this.gl.getExtension("EXT_color_buffer_half_float");
    this.base = this;
    this.cam = new PerspectiveCamera(50, 1, 0.02, 40);
    [1, 2, 3].forEach((l) => this.cam.layers.enable(l));
    K ??= Math.max(1, Math.min(celular ? 3 : 4, (navigator.hardwareConcurrency || 4) - 1));
    this.opLuz = { K, celular, TH: celular ? 240 : 288 };
    this.pos = new Pos(r, { celular });
    this.q = { msaa: 4, ssrMov: true, fatias: 1, amostras: 32, escala: 1, plano: celular ? 0.4 : 0.5, cubo: celular ? 128 : 256, ao: true, ssr: false, ...quali };
    this.pos.ssr = this.q.ssr;
    const c = this.q.cubo;
    this.cuboX = this._novoCubo();
    G.uCn.value = Math.log2(c);
    this.salas = /* @__PURE__ */ new Set();
    this.sala = this.novaSala();
    veste(this.sala);
    this.camC = [];
    const eixos = [[1, 0, 0, 0, -1, 0], [-1, 0, 0, 0, -1, 0], [0, 1, 0, 0, 0, 1], [0, -1, 0, 0, 0, -1], [0, 0, 1, 0, -1, 0], [0, 0, -1, 0, -1, 0]];
    for (const e of eixos) {
      const k = new PerspectiveCamera(90, 1, 0.03, 30);
      k.layers.enable(1);
      k.up.set(e[3], e[4], e[5]);
      k.dir = e;
      this.camC.push(k);
    }
    this.camP = new PerspectiveCamera();
    this.camP.matrixWorldAutoUpdate = false;
    this.camP.layers.enable(2);
    this.camE = new PerspectiveCamera();
    this.camE.matrixWorldAutoUpdate = false;
    this.camE.layers.enable(1);
    this.camV = [0, 1, 2, 3, 4, 5].map(() => {
      const k = new PerspectiveCamera();
      k.matrixWorldAutoUpdate = false;
      return k;
    });
    this.camS = new PerspectiveCamera();
    this.camS.matrixWorldAutoUpdate = false;
    this.pilha = [];
    this.tempo = 0;
    this.jit = 0;
    this.refPiso = 1;
    this.fora = false;
    this.mudou = true;
    this._vp = new Matrix4();
    this.fraco = false;
    this.am = 0;
    this.passos = null;
    this.vigia = 3;
    this.iMini = 0;
    this.quietos = 0;
    this.carregaDetalhe(base);
  }
  // ---- os cômodos. O da pessoa é o ativo: é dele que o desenho parte
  _novoCubo() {
    const t = new WebGLCubeRenderTarget(this.q.cubo, { type: HalfFloatType, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
    t.texture.colorSpace = NoColorSpace;
    return t;
  }
  novaSala() {
    const s = criaSala(this, { ...this.opLuz, comum: this.comumLuz || null });
    this.comumLuz = s.luz.M;
    this.salas.add(s);
    return s;
  }
  tiraSala(s) {
    this.salas.delete(s);
    for (const o of this.salas) o.portas = o.portas.filter((p) => p.para !== s);
    s.descarta();
  }
  get cena() {
    return this.sala.cena;
  }
  get luz() {
    return this.sala.luz;
  }
  get espelhos() {
    return this.sala.espelhos;
  }
  get grupos() {
    return this.sala.grupos;
  }
  get pesoG() {
    return this.sala.pesoG;
  }
  get viva() {
    return this.sala.viva;
  }
  get corViva() {
    return this.sala.corViva;
  }
  get picoViva() {
    return this.sala.picoViva;
  }
  get U() {
    return this.sala.U;
  }
  get cuboSujo() {
    return this.sala.cuboSujo;
  }
  set cuboSujo(v) {
    this.sala.cuboSujo = v;
  }
  get face() {
    return this.sala.face;
  }
  set face(v) {
    this.sala.face = v;
  }
  // a pessoa passou para outro cômodo: nada é refeito, só muda de onde se conta a posição
  ativa(s) {
    const a = this.sala;
    if (a === s) return;
    a.luz.dorme();
    this.sala = s;
    s.luz.acorda();
    for (const o of this.salas) {
      entre(o, s, o.T);
      o.Ti.copy(o.T).invert();
    }
    this._veste(s);
  }
  situa() {
    for (const o of this.salas) {
      entre(o, this.sala, o.T);
      o.Ti.copy(o.T).invert();
    }
  }
  // de quem é a luz que muda o tempo todo (TV ligada ou LED com efeito): do cômodo da pessoa ou do que aparece pela porta
  _acesa(s) {
    return s.U.uR6.value > 0 && Math.max(...s.corViva || s.grupos[6]) > 1e-4;
  }
  tvSala() {
    if (this._acesa(this.sala)) return this.sala;
    for (const o of this.salas) if (o.viu && o.pronta && this._acesa(o)) return o;
    return this.sala;
  }
  _r6(s) {
    const d = this.tvSala();
    return s === d ? s.U.uR6.value : this._acesa(s) && s.viva === 6 && d.viva === 6 ? 1 : 0;
  }
  // o olho se acostuma em parte com cada lugar: o cômodo ao lado, visto pela porta, não fica nem breu nem estourado
  _ganho(s) {
    if (s === this.sala) return 1;
    const a = this.sala.luz.mediaE(), b = s.luz.mediaE();
    return a > 1e-3 && b > 1e-3 ? Math.max(0.4, Math.min(2.2, Math.pow(a / b, a < b ? 0.72 : 0.5))) : 1;
  }
  _veste(s) {
    veste(s);
    G.uR6.value = this._r6(s);
    if (s !== this.sala) {
      const g = s.ganho || 1;
      s.uGv ||= s.U.uG.value.map((v) => v.clone());
      s.U.uG.value.forEach((v, i) => s.uGv[i].copy(v).multiplyScalar(g));
      G.uG.value = s.uGv;
    }
  }
  get r6() {
    return this.tvSala().U.uR6.value;
  }
  mundo(m, o) {
    const s = m.item?.sala;
    return s && s !== this.sala ? o.multiplyMatrices(s.T, m.matrixWorld) : o.copy(m.matrixWorld);
  }
  async carregaDetalhe(base) {
    const n = 512, k = 12, [a, b] = await Promise.all(["detalhe_n", "detalhe_r"].map((x2) => fetch(base + "tex/" + x2 + ".webp").then((r) => r.blob()).then((b2) => createImageBitmap(b2, { premultiplyAlpha: "none", colorSpaceConversion: "none" }))));
    const c = document.createElement("canvas");
    c.width = n;
    c.height = n;
    const x = c.getContext("2d", { willReadFrequently: true });
    const D = new Uint8Array(n * n * 4 * k);
    for (let i = 0; i < k; i++) {
      x.drawImage(a, 0, -i * n);
      const p = x.getImageData(0, 0, n, n).data;
      x.drawImage(b, 0, -i * n);
      const q = x.getImageData(0, 0, n, n).data;
      const o = i * n * n * 4;
      for (let j = 0; j < n * n * 4; j += 4) {
        D[o + j] = p[j];
        D[o + j + 1] = p[j + 1];
        D[o + j + 2] = p[j + 2];
        D[o + j + 3] = q[j];
      }
    }
    const t = new DataArrayTexture(D, n, n, k);
    t.format = RGBAFormat;
    t.wrapS = t.wrapT = RepeatWrapping;
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = Math.min(8, globalThis.ANISO || 16);
    t.needsUpdate = true;
    G.tDet.value = t;
    this.mudou = true;
  }
  tamanho(w, h, dpr) {
    this.W = w;
    this.H = h;
    this.dpr = dpr;
    this.r.setPixelRatio(1);
    const a = Math.max(2, Math.round(w * dpr)), b = Math.max(2, Math.round(h * dpr));
    this.r.setSize(a, b, false);
    this.rw = a;
    this.rh = b;
    this.pos.tamanho(a, b);
    this.cam.aspect = a / b;
    this.cam.updateProjectionMatrix();
    this.passos = null;
    this.am = 0;
    this.mudou = true;
  }
  // compila os materiais novos sem travar: a placa avisa quando terminou
  // que cômodos dá para ver daqui, e em que pedaço da tela
  mira() {
    const cam = this.cam;
    cam.updateMatrixWorld();
    for (const s of this.salas) {
      s.tela = null;
      s.alc = false;
    }
    const VP = new Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse), olho = new Vector3().setFromMatrixPosition(cam.matrixWorld);
    const vai = (s, VP2, olho2, q, P) => {
      for (const p of s.portas) {
        const b = p.para;
        if (!b.pronta || b.crua || b === this.sala || P.includes(b) || p.tapada?.()) continue;
        b.alc = true;
        let t = null;
        if (q) {
          t = this._vao(p, VP2, olho2);
          if (t) {
            t = [Math.max(t[0], q[0]), Math.max(t[1], q[1]), Math.min(t[2], q[2]), Math.min(t[3], q[3])];
            if (t[2] <= t[0] || t[3] <= t[1]) t = null;
          }
        }
        if (t) b.tela = b.tela ? [Math.min(b.tela[0], t[0]), Math.min(b.tela[1], t[1]), Math.max(b.tela[2], t[2]), Math.max(b.tela[3], t[3])] : t;
        if (P.length < 2) {
          const T = entre(b, s, new Matrix4());
          vai(b, VP2.clone().multiply(T), olho2.clone().applyMatrix4(T.invert()), t, [...P, s]);
        }
      }
    };
    vai(this.sala, VP, olho, [-1, -1, 1, 1], []);
    for (const s of this.salas) {
      if (s === this.sala) continue;
      if (s.alc && !s.viu) {
        s.viu = true;
        this.mudou = true;
      } else if (!s.alc && s.viu) s.viu = false;
    }
  }
  async prepara(ms = 2500, cena = this.cena) {
    if (!this.gl.getExtension("KHR_parallel_shader_compile")) return;
    const cs = this.cam.layers.mask;
    this.cam.layers.enableAll();
    try {
      const p = this.r.compileAsync(cena, this.cam);
      this.cam.layers.mask = cs;
      await Promise.race([p, new Promise((k) => setTimeout(k, ms))]);
    } catch (e) {
      console.warn(e);
    }
    this.cam.layers.mask = cs;
  }
  // reflexos do piso e do espelho, no tamanho do desenho atual
  _planos(nome, x, y) {
    const k = "p_" + nome, a = this[k];
    if (a && a.x === x && a.y === y) return a;
    if (a) {
      a.P.dispose();
      a.E.dispose();
      a.E1?.dispose();
    }
    const p = nome === "fix" ? Math.max(0.6, this.q.plano) : this.q.plano;
    const mk = (e, m, n) => {
      const t = new WebGLRenderTarget(Math.max(2, x * e | 0), Math.max(2, y * e | 0), { count: n, type: HalfFloatType, minFilter: m ? LinearMipmapLinearFilter : LinearFilter, magFilter: LinearFilter, generateMipmaps: m, depthBuffer: true, samples: 0 });
      t.textures.forEach((q) => {
        q.colorSpace = NoColorSpace;
      });
      return t;
    };
    return this[k] = { x, y, P: mk(p, true, 1), E: mk(nome === "fix" ? 1 : Math.min(1, p * 1.6), false, 2) };
  }
  // algo só da imagem final mudou: recompõe por um tempo, sem refazer a sala
  acorda(s = 1) {
    this.vigia = Math.max(this.vigia, s);
  }
  _reflete(c, n, d, m = this.cam) {
    const M = new Matrix4().set(1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.z, -2 * d * n.x, -2 * n.x * n.y, 1 - 2 * n.y * n.y, -2 * n.y * n.z, -2 * d * n.y, -2 * n.x * n.z, -2 * n.y * n.z, 1 - 2 * n.z * n.z, -2 * d * n.z, 0, 0, 0, 1);
    c.matrixWorldInverse.multiplyMatrices(m.matrixWorldInverse, M);
    c.matrixWorld.copy(c.matrixWorldInverse).invert();
    c.projectionMatrix.copy(m.projectionMatrix).premultiply(new Matrix4().makeScale(1, -1, 1));
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  }
  // olho se acostuma com a cor da luz: neutraliza ~80% do tom médio
  _brancos(dt) {
    const c = [1e-4, 1e-4, 1e-4];
    for (let g = 0; g < NG; g++) {
      if (g === 7 || g === 6) continue;
      const pg = g < 3 || g > 7 && this.pesoG?.[g] ? 1 : 0.12;
      const m = this.luz.medias[g], u = this.grupos[g];
      for (let i = 0; i < 3; i++) c[i] += m[i] * u[i] * pg;
    }
    if (this.tAcos > 0) {
      this.tAcos -= this.dtReal || 0.016;
      dt = this.dtReal || 0.016;
    }
    const l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    const f = this.wbF ?? 0.93, lr = Math.log(Math.max(c[0], 1e-4) / Math.max(c[1], 1e-4)), lb = Math.log(Math.max(c[2], 1e-4) / Math.max(c[1], 1e-4)), te = Math.max(-1, Math.min(1, (lr - lb) / 2)), ti = Math.max(-0.15, Math.min(0.15, (lr + lb) / 2));
    const w = [te + ti, 0, ti - te].map((x) => Math.exp(-x * f));
    const n = 0.2126 * w[0] + 0.7152 * w[1] + 0.0722 * w[2];
    const v = this.pos.pFim.u.uWB.value, k = this.wbIni ? Math.min(1, dt * 1.6) : 1;
    if (l > 2e-3) this.wbIni = 1;
    v.set(v.x + (w[0] / n - v.x) * k, v.y + (w[1] / n - v.y) * k, v.z + (w[2] / n - v.z) * k);
  }
  _passe(rt, cam, p, face, s = this.sala) {
    G.uPasse.value = p;
    const r = this.r, tx = rt.textures || [rt.texture], mip = tx.map((t) => t.generateMipmaps);
    r.setRenderTarget(rt, face);
    const aC = r.autoClear;
    if (this.mantem) {
      this.mantem = false;
      r.autoClear = false;
    } else r.clear();
    this.al = { rt, face, n: 0, tx, mip };
    this.pilha.length = 0;
    this._veste(s);
    const T = this._raizT;
    this._raizT = s;
    G.uPlano2.value.set(0, 0, 0, 1e3);
    if (cam.desenha === void 0) cam.desenha = null;
    try {
      r.render(s.cena, cam);
    } finally {
      this._raizT = T;
      r.autoClear = aC;
      this.al = null;
      tx.forEach((t, i) => {
        t.generateMipmaps = mip[i];
      });
      if (s !== this.sala) this._veste(this.sala);
    }
  }
  // retângulo do vão na tela (de -1 a 1). Dentro do vão, a tela toda
  _vao(p, VP, olho) {
    const n = p.n, d = olho.dot(n) - p.d;
    const V = this._vv ||= Array.from({ length: 4 }, () => new Vector4());
    if (d < 0.03) {
      if (d < -p.e - 0.08) return null;
      const q = this._vq ||= new Vector3();
      q.copy(olho).sub(p.c);
      if (Math.abs(q.dot(p.u)) > p.lu + 0.12) return null;
      return [-1, -1, 1, 1];
    }
    let x0 = 9, y0 = 9, x1 = -9, y1 = -9, atras = 0;
    for (let i = 0; i < 4; i++) {
      V[i].set(p.k[i].x, p.k[i].y, p.k[i].z, 1).applyMatrix4(VP);
      if (V[i].w < 0.02) atras++;
    }
    if (atras === 4) return null;
    const poe = (x, y, w) => {
      x /= w;
      y /= w;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    };
    for (let i = 0; i < 4; i++) {
      const a = V[i], b = V[(i + 1) % 4];
      if (a.w >= 0.02) poe(a.x, a.y, a.w);
      if (a.w >= 0.02 !== b.w >= 0.02) {
        const t = (0.02 - a.w) / (b.w - a.w);
        poe(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 0.02);
      }
    }
    x0 = Math.max(-1, x0);
    y0 = Math.max(-1, y0);
    x1 = Math.min(1, x1);
    y1 = Math.min(1, y1);
    return x1 - x0 > 1e-4 && y1 - y0 > 1e-4 ? [x0, y0, x1, y1] : null;
  }
  // continua o desenho pelos vãos: cada cômodo do outro lado é o de verdade, do jeito que está agora, só no pedaço de tela em que ele aparece
  _alem(s, cam) {
    const al = this.al;
    if (!al || !s.portas.length || al.n >= 4) return;
    const r = this.r, rt = al.rt, vp = rt.viewport, P = cam.desenha || cam.projectionMatrix, VP = new Matrix4().multiplyMatrices(P, cam.matrixWorldInverse), olho = new Vector3().setFromMatrixPosition(cam.matrixWorld), L2 = [];
    const st = rt.scissorTest, sc = rt.scissor.clone(), cl = st ? [Math.max(0, sc.x), Math.max(0, sc.y), Math.min(rt.width, sc.x + sc.z), Math.min(rt.height, sc.y + sc.w)] : [0, 0, rt.width, rt.height];
    for (const p of s.portas) {
      const b = p.para;
      if (!b.pronta || b.crua || b === this.pilha[this.pilha.length - 1] || this.pilha.includes(b) || p.tapada?.()) continue;
      const q = this._vao(p, VP, olho);
      if (!q) continue;
      const f = (v, a, n2, g) => g(a + (v * 0.5 + 0.5) * n2), x0 = Math.max(cl[0], f(q[0], vp.x, vp.z, Math.floor) - 1), x1 = Math.min(cl[2], f(q[2], vp.x, vp.z, Math.ceil) + 1), y0 = Math.max(cl[1], f(q[1], vp.y, vp.w, Math.floor) - 1), y1 = Math.min(cl[3], f(q[3], vp.y, vp.w, Math.ceil) + 1);
      if (x1 <= x0 || y1 <= y0) continue;
      const j = L2.find((o) => o.p.para === b && o.p.junto === p.junto);
      if (j) {
        j.x0 = Math.min(j.x0, x0);
        j.x1 = Math.max(j.x1, x1);
        j.y0 = Math.min(j.y0, y0);
        j.y1 = Math.max(j.y1, y1);
        j.P.push(p);
      } else L2.push({ p, P: [p], x0, x1, y0, y1 });
    }
    if (!L2.length) return;
    const n = al.n, k = this.camV[n], pl = G.uPlano.value.clone(), pl2 = G.uPlano2.value.clone(), pc = G.uPanC.value.clone(), pR = G.uPanR.value.clone(), ac = r.autoClear, d0 = cam.desenha;
    al.n++;
    this.pilha.push(s);
    r.autoClear = false;
    al.tx.forEach((t) => {
      t.generateMipmaps = false;
    });
    rt.scissorTest = true;
    for (const o of L2) {
      const b = o.p.para, T = entre(b, s, this._T1 ||= new Matrix4()).clone(), Ti = T.clone().invert(), R = new Matrix3().setFromMatrix4(T), x0 = (o.x0 - vp.x) / vp.z * 2 - 1, x1 = (o.x1 - vp.x) / vp.z * 2 - 1, y0 = (o.y0 - vp.y) / vp.w * 2 - 1, y1 = (o.y1 - vp.y) / vp.w * 2 - 1, sx = 2 / (x1 - x0), sy = 2 / (y1 - y0);
      k.layers.mask = cam.layers.mask;
      k.near = cam.near;
      k.far = cam.far;
      k.matrixWorldInverse.multiplyMatrices(cam.matrixWorldInverse, T);
      k.matrixWorld.multiplyMatrices(Ti, cam.matrixWorld);
      k.position.setFromMatrixPosition(k.matrixWorld);
      (k.desenha = k.desenha || new Matrix4()).copy(P);
      k.projectionMatrix.copy(P).premultiply(this._mR(sx, sy, -(x1 + x0) / (x1 - x0), -(y1 + y0) / (y1 - y0)));
      k.projectionMatrixInverse.copy(k.projectionMatrix).invert();
      const vira = (v, q) => {
        if (q.w >= 900) return v.copy(q);
        const m = new Vector3(q.x, q.y, q.z), d = q.w + m.dot(new Vector3().setFromMatrixPosition(T));
        m.applyMatrix3(R.clone().transpose());
        return v.set(m.x, m.y, m.z, d);
      };
      vira(G.uPlano.value, pl);
      G.uPlano2.value.copy(o.p.corte);
      G.uPanC.value.copy(pc).applyMatrix4(Ti);
      G.uPanR.value.copy(pR).multiply(R);
      const some = [];
      for (const p of o.P) for (const c of p.folhas()) {
        const g = c.g;
        if (g.visible) {
          g.visible = false;
          some.push(g);
        }
      }
      rt.scissor.set(o.x0, o.y0, o.x1 - o.x0, o.y1 - o.y0);
      r.setRenderTarget(rt, al.face);
      this._veste(b);
      try {
        r.render(b.cena, k);
      } finally {
        for (const g of some) g.visible = true;
      }
    }
    this.pilha.pop();
    al.n--;
    rt.scissorTest = st;
    rt.scissor.copy(sc);
    al.tx.forEach((t, i) => {
      t.generateMipmaps = n === 0 ? al.mip[i] : false;
    });
    r.setRenderTarget(rt, al.face);
    r.autoClear = ac;
    G.uPlano.value.copy(pl);
    G.uPlano2.value.copy(pl2);
    G.uPanC.value.copy(pc);
    G.uPanR.value.copy(pR);
    cam.desenha = d0;
    this._veste(s);
  }
  _mR(sx, sy, tx, ty) {
    return (this._mr ||= new Matrix4()).set(sx, 0, 0, tx, 0, sy, 0, ty, 0, 0, 1, 0, 0, 0, 0, 1);
  }
  _cubo(n, s = this.sala) {
    while (n-- > 0 && s.cuboSujo > 0) {
      const b = this.cuboX;
      if (this.cuboDe !== s) {
        this.cuboDe = s;
        s.face = 0;
        s.cuboSujo = Math.max(6, s.cuboSujo);
      }
      const f = s.face, k = this.camC[f], c = s.U.uCc.value;
      k.position.copy(c);
      k.lookAt(c.x + k.dir[0], c.y + k.dir[1], c.z + k.dir[2]);
      k.updateMatrixWorld();
      b.texture.generateMipmaps = f === 5;
      this.leve ? this.leve.rapido().face(b, k, f, s) : this._passe(b, k, 1, f, s);
      s.face = (f + 1) % 6;
      s.cuboSujo--;
      if (s.face === 0) {
        this.cuboX = s.cubo;
        s.cubo = b;
        s.U.tCubo.value = b.texture;
        this.cuboDe = null;
        if (s === this.sala) G.tCubo.value = b.texture;
      }
    }
  }
  _jit(i, X, Y) {
    const hal = (i2, b) => {
      let f = 1, q = 0;
      while (i2 > 0) {
        f /= b;
        q += f * (i2 % b);
        i2 = Math.floor(i2 / b);
      }
      return q;
    };
    return [(hal(i % 64 + 1, 2) - 0.5) * 2 / X, (hal(i % 64 + 1, 3) - 0.5) * 2 / Y];
  }
  // desenha com a projeção P (com tremor), só no retângulo q (em pixels) quando houver
  /* o primeiro material de cada receita não é descartado: enquanto ele existe, a placa reconhece a receita e não prepara outra igual */
  retem(m) {
    const R = this.receitas ||= /* @__PURE__ */ new Map(), k = m.vertexShader + m.fragmentShader;
    if (!R.has(k)) {
      R.set(k, m);
      return true;
    }
    return R.get(k) === m;
  }
  /* material já preparado pela placa fica guardado: voltar a um cômodo não prepara nada de novo */
  segura() {
    for (const p of this.r.info.programs || []) if (!p.guardado) {
      p.guardado = true;
      p.usedTimes++;
    }
  }
  _principal(c, P, q, face) {
    const cam = this.cam, P0 = this._p0 ||= new Matrix4(), rt = c.cor;
    P0.copy(cam.projectionMatrix);
    cam.projectionMatrix.copy(P);
    cam.desenha = null;
    if (face) {
      cam.desenha = (this._pf ||= new Matrix4()).copy(face.P);
      rt.viewport.set(-face.x, -face.y, face.n, face.n);
      rt.scissor.set(0, 0, c.w, c.h);
      rt.scissorTest = true;
    }
    if (q) {
      cam.desenha = (this._pq ||= new Matrix4()).copy(P);
      const x0 = q.x / c.w * 2 - 1, x1 = (q.x + q.w) / c.w * 2 - 1, y0 = q.y / c.h * 2 - 1, y1 = (q.y + q.h) / c.h * 2 - 1;
      const sx = 2 / (x1 - x0), sy = 2 / (y1 - y0);
      cam.projectionMatrix.premultiply(new Matrix4().set(sx, 0, 0, -(x1 + x0) / (x1 - x0), 0, sy, 0, -(y1 + y0) / (y1 - y0), 0, 0, 1, 0, 0, 0, 0, 1));
      rt.viewport.set(0, 0, c.w, c.h);
      rt.scissor.set(q.x, q.y, q.w, q.h);
      rt.scissorTest = true;
    }
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    G.uRes.value.set(c.w, c.h);
    G.uPlano.value.set(0, 0, 0, 1e3);
    this._passe(rt, cam, 0);
    cam.desenha = null;
    if (q || face) {
      rt.viewport.set(0, 0, c.w, c.h);
      rt.scissor.set(0, 0, c.w, c.h);
      rt.scissorTest = false;
    }
    cam.projectionMatrix.copy(P0);
    cam.projectionMatrixInverse.copy(P0).invert();
  }
  _comP(P, f) {
    const cam = this.cam, P0 = cam.projectionMatrix.clone();
    cam.projectionMatrix.copy(P);
    cam.projectionMatrixInverse.copy(P).invert();
    f();
    cam.projectionMatrix.copy(P0);
    cam.projectionMatrixInverse.copy(P0).invert();
  }
  _piso(R, P) {
    const cam = this.cam;
    if (this.refPiso > 0.02 && cam.position.y > 0) this._comP(P, () => {
      G.uRes.value.set(this._c.w, this._c.h);
      this._reflete(this.camP, new Vector3(0, 1, 0), 0);
      G.uPlano.value.set(0, 1, 0, 0);
      this._passe(R.P, this.camP, 2);
    });
    G.tPla.value = R.P.texture;
  }
  /* ponto na folha do espelho. Nunca a origem do móvel: ela fica no meio do corpo e o reflexo sairia de dentro do armário */
  _naFolha(e) {
    const g = e.m.geometry;
    g.boundingSphere || g.computeBoundingSphere();
    return new Vector3(...e.o || g.boundingSphere.center.toArray()).applyMatrix4(e.m.matrixWorld);
  }
  _espelho(R, P, vivo = null) {
    const cam = this.cam;
    this.espAt = null;
    let me = 1e9;
    const vistos = [], fr = new Frustum().setFromProjectionMatrix(this._vp), b = this._bE ||= new Sphere(), A0 = this.sala;
    const olha = (s, ret) => {
      for (const e of s.espelhos) {
        if (!e.m.visible || !e.m.parent) continue;
        const c = this._naFolha(e), n = new Vector3(...e.n).transformDirection(e.m.matrixWorld);
        b.copy(e.m.geometry.boundingSphere).applyMatrix4(e.m.matrixWorld);
        if (s !== A0) {
          c.applyMatrix4(s.T);
          n.transformDirection(s.T);
          b.applyMatrix4(s.T);
        }
        const v = cam.position.clone().sub(c);
        if (v.dot(n) <= 0.01 || !fr.intersectsSphere(b)) continue;
        if (ret) {
          const q = b.center.clone().applyMatrix4(cam.matrixWorldInverse), z = -q.z;
          if (z < 0.05) continue;
          const e0 = P.elements, x = q.x * e0[0] / z, y = q.y * e0[5] / z, rx = b.radius * e0[0] / z, ry = b.radius * e0[5] / z;
          if (x + rx < ret[0] || x - rx > ret[2] || y + ry < ret[1] || y - ry > ret[3]) continue;
        }
        const d = v.length() / (b.radius + 0.01) + (s === A0 ? 0 : 1);
        vistos.push({ e, c, n, s });
        if (d < me) {
          me = d;
          this.espAt = { e, c, n, s };
        }
      }
    };
    olha(A0, null);
    for (const p of A0.portas) {
      const o = p.para;
      if (!o.pronta || !o.espelhos.length || p.tapada?.()) continue;
      const q = this._vao(p, this._vp, cam.position);
      if (q) olha(o, q);
    }
    if (this.espAt) {
      const A2 = this.espAt;
      let f = A2, k = 0;
      for (const q of vistos) {
        const z = q.c.clone().sub(A2.c).dot(A2.n);
        if (q.s === A2.s && q.n.dot(A2.n) > 0.99995 && z > k && z < 0.05) {
          k = z;
          f = q;
        }
      }
      this.espAt = f;
    }
    const A = this.espAt;
    let nS = null, cS = null;
    if (A) {
      nS = new Vector3(...A.e.n).transformDirection(A.e.m.matrixWorld);
      cS = this._naFolha(A.e);
    }
    const mesmo = (e) => {
      if (A.e === e || A.e.plano && A.e.plano === e.plano) return true;
      const n = new Vector3(...e.n).transformDirection(e.m.matrixWorld);
      if (n.dot(nS) < 0.99995) return false;
      return Math.abs(this._naFolha(e).sub(cS).dot(nS)) < 0.05;
    };
    for (const s of this.salas) for (const e of s.espelhos) e.m.material.uniforms.uBri.value = A && s === A.s && mesmo(e) ? 1 : 0;
    if (A) this._comP(P, () => {
      G.uRes.value.set(this._c.w, this._c.h);
      const d = -nS.dot(cS);
      A.d = d;
      A.n = nS;
      let k = cam;
      if (A.s !== A0) {
        k = this.camS;
        k.layers.mask = cam.layers.mask;
        k.projectionMatrix.copy(cam.projectionMatrix);
        k.matrixWorldInverse.multiplyMatrices(cam.matrixWorldInverse, A.s.T);
        k.matrixWorld.multiplyMatrices(A.s.Ti, cam.matrixWorld);
      }
      this._reflete(this.camE, nS, d, k);
      G.uPlano.value.set(nS.x, nS.y, nS.z, d - 4e-3);
      if (vivo) {
        const T = R.E1 ||= new WebGLRenderTarget(R.E.width, R.E.height, { type: HalfFloatType, generateMipmaps: false, depthBuffer: true });
        vivo.espelho(T, this.camE, A.s, nS, d - 4e-3);
      } else this._passe(R.E, this.camE, 3, void 0, A.s);
    });
    G.tEsp.value = vivo && R.E1 ? R.E1.texture : R.E.textures[0];
    if (!vivo) G.tEsp6.value = R.E.textures[1];
  }
  _ssr(c, liga) {
    G.uSSR.value = liga && this.q.ssr && this.pos.hist > 0 && this.vpS && this.pos.at ? 1 : 0;
    G.tAnt.value = this.pos.H[0].textures[0];
    G.tZa.value = (this.pos.at || c).zA.texture;
    if (this.vpS) G.uVPa.value.copy(this.vpS);
  }
  // um desenho inteiro em resolução total, dividido em fatias: a página nunca trava esperando
  *_amostra() {
    const X = this.rw, Y = this.rh, c = this._c = this.pos.conjunto("fix", X, Y, this.leve && !this.leve.eco ? 4 : 0), R = this._planos("fix", X, Y);
    const j = this._jit(this.am, X, Y), P = this.cam.projectionMatrix.clone();
    P.elements[8] += j[0];
    P.elements[9] += j[1];
    G.uMip.value = this.leve && this.am === 0 ? -0.3 : this.q.nitido ?? -1;
    const muitas = this.q.fatias > 1;
    if (this.am % 2 === 0 || this.am < 2) {
      this._piso(R, P);
      if (muitas) yield;
      this._espelho(R, P);
      if (muitas && this.espAt) yield;
    } else {
      G.tPla.value = R.P.texture;
      G.tEsp.value = R.E.textures[0];
      G.tEsp6.value = R.E.textures[1];
    }
    G.uQd.value = this.am;
    this._ssr(c, true);
    const T = Math.max(1, this.q.fatias);
    if (T === 1) this._principal(c, P, null);
    else {
      const nx = Math.max(1, Math.round(Math.sqrt(T * X / Y))), ny = Math.max(1, Math.ceil(T / nx));
      for (let k = 0; k < nx * ny; k++) {
        const a = k % nx, b = k / nx | 0, x = Math.floor(X * a / nx), y = Math.floor(Y * b / ny);
        this.uTempo && (G.uT.value = this.uTempo);
        this._ssr(c, true);
        G.tPla.value = R.P.texture;
        this._principal(c, P, { x, y, w: Math.floor(X * (a + 1) / nx) - x, h: Math.floor(Y * (b + 1) / ny) - y });
        if (k < nx * ny - 1) yield;
      }
    }
    (this.vpS ||= new Matrix4()).copy(this._vp);
    yield* this.pos.passosAcumula(c, this.cam, P, { al: 1 / (this.am + (this.leve ? 1 : 1.4)), clam: 0, ao: this.q.ao });
    this.am++;
  }
  // retângulo na tela de uma peça que se mexe sozinha
  _ret(it) {
    const S_ = it.sala && it.sala !== this.sala ? it.sala : null;
    if (S_ && !S_.tela) return null;
    const b = new Box3(), v = new Vector3(), X = this.rw, Y = this.rh;
    let ns = Object.keys(it.nos).length ? Object.values(it.nos) : [it.g];
    let x0 = 1, x1 = -1, y0 = 1, y1 = -1;
    for (const n of ns) n.traverse((m) => {
      if (!m.isMesh) return;
      const MW = this.mundo(m, this._mw ||= new Matrix4());
      m.geometry.boundingBox || m.geometry.computeBoundingBox();
      b.copy(m.geometry.boundingBox);
      const C = [];
      for (let i = 0; i < 8; i++) C.push(new Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(MW).applyMatrix4(this.cam.matrixWorldInverse));
      const pt = [];
      for (let i = 0; i < 8; i++) {
        if (C[i].z < -0.02) pt.push(C[i].clone());
        for (const e2 of [1, 2, 4]) {
          const j = i ^ e2;
          if (j > i && C[i].z < -0.02 !== C[j].z < -0.02) pt.push(C[i].clone().lerp(C[j], (-0.02 - C[i].z) / (C[j].z - C[i].z)));
        }
      }
      if (!pt.length) return;
      let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
      for (const p of pt) {
        p.applyMatrix4(this.cam.projectionMatrix);
        a0 = Math.min(a0, p.x);
        a1 = Math.max(a1, p.x);
        b0 = Math.min(b0, p.y);
        b1 = Math.max(b1, p.y);
      }
      if (a0 > 1 || a1 < -1 || b0 > 1 || b1 < -1) return;
      x0 = Math.min(x0, a0);
      x1 = Math.max(x1, a1);
      y0 = Math.min(y0, b0);
      y1 = Math.max(y1, b1);
    });
    if (S_) {
      const q = S_.tela;
      x0 = Math.max(x0, q[0]);
      y0 = Math.max(y0, q[1]);
      x1 = Math.min(x1, q[2]);
      y1 = Math.min(y1, q[3]);
      if (x1 <= x0 || y1 <= y0) return null;
    }
    const a = Math.max(0, Math.floor((x0 * 0.5 + 0.5) * X) - 3), c = Math.min(X, Math.ceil((x1 * 0.5 + 0.5) * X) + 3), d = Math.max(0, Math.floor((y0 * 0.5 + 0.5) * Y) - 3), e = Math.min(Y, Math.ceil((y1 * 0.5 + 0.5) * Y) + 3);
    return c - a > 4 && e - d > 4 ? { x: a, y: d, w: c - a, h: e - d } : null;
  }
  // a imagem do vídeo entra por último, em resolução total, direta e no espelho
  _telas(cena, soEsp = false) {
    const L2 = [];
    for (const it of cena) for (const m of it.malhas) {
      const u = m.material.uniforms;
      if (u?.uTex?.value === 4 && m.visible && it.g.visible) L2.push(m);
    }
    if (!L2.length) return null;
    if (!this.mTela) {
      this.mTela = new RawShaderMaterial({
        glslVersion: GLSL3,
        depthTest: false,
        depthWrite: false,
        side: DoubleSide,
        transparent: true,
        blending: CustomBlending,
        blendSrc: OneFactor,
        blendDst: OneFactor,
        blendEquation: AddEquation,
        uniforms: { tEmi: { value: null }, tZ: { value: null }, tE: { value: null }, k: { value: new Vector3() }, M: { value: new Matrix4() }, VP: { value: new Matrix4() }, iVP: { value: new Matrix4() }, olho: { value: new Vector3() }, olhoE: { value: new Vector3() }, pl: { value: new Vector4() }, esp: { value: 0 }, iE: { value: new Matrix4() }, e0: { value: new Vector3() }, e1: { value: new Vector3() }, px: { value: new Vector2() }, pe: { value: new Vector2() }, corte: { value: new Vector4() }, corteP: { value: new Vector4() } },
        vertexShader: `precision highp float;in vec3 position;in vec2 uv;uniform mat4 M,VP;out vec2 u;out vec3 P;void main(){vec4 w=M*vec4(position,1.);P=w.xyz;u=uv;gl_Position=VP*w;}`,
        fragmentShader: `precision highp float;precision highp sampler2D;in vec2 u;in vec3 P;out vec4 o;uniform sampler2D tEmi,tZ,tE;uniform vec3 k,olho,olhoE;uniform vec4 pl,corte,corteP;uniform mat4 iVP,iE;uniform vec3 e0,e1;uniform float esp;uniform vec2 px,pe;vec3 em(vec2 s){vec4 q=iVP*vec4(vec3(s,textureLod(tZ,s,0.).r)*2.-1.,1.);return q.xyz/q.w;}
        void main(){if(corte.x>.5){vec3 q=P-corteP.xyz;float f=corte.x<1.5?length(q):corte.x<2.5?q.y:corte.x<3.5?-q.y:length(q.xz);float s=corte.y-f;if(corte.w>0.?s<0.:s>=0.)discard;}
          vec2 s=gl_FragCoord.xy*px;float v=0.;if(esp<.5){float d=distance(P,olho),t=.012+d*.006;for(int i=0;i<4;i++){vec2 q=s+(vec2(float(i&1),float(i>>1))-.5)*px;v+=step(d-t,distance(em(q),olho))*.25;}}
          else{vec3 q=em(s);if(abs(dot(pl.xyz,q)+pl.w)>.012)discard;vec3 l=(iE*vec4(q,1.)).xyz;if(any(lessThan(l,e0-.004))||any(greaterThan(l,e1+.004)))discard;vec2 z=vec2(s.x,1.-s.y);float d=distance(P,olhoE);for(int i=0;i<4;i++){float e=textureLod(tE,z+(vec2(float(i&1),float(i>>1))-.5)*pe,0.).a;v+=step(d-.03-d*.01,e)*.25;}v*=.9;}
          vec2 b=min(u,1.-u)/max(fwidth(u),vec2(1e-6));v*=clamp(min(b.x,b.y),0.,1.);if(v<=0.)discard;o=vec4(texture(tEmi,u,-.7).rgb*k*v,0.);}`
      });
      this.malhaT = new Mesh(new BufferGeometry(), this.mTela);
      this.malhaT.frustumCulled = false;
      this.malhaT.matrixAutoUpdate = false;
      this.cenaT = new Scene();
      this.cenaT.add(this.malhaT);
      this.cenaT.matrixWorldAutoUpdate = false;
      this.camT = new Camera();
    }
    return (r) => {
      const u = this.mTela.uniforms, cam = this.cam, at = this.pos.at;
      if (!at) return;
      for (const m of L2) {
        const s = m.material.uniforms;
        u.tEmi.value = s.tEmi.value;
        u.k.value.copy(s.uEmi.value).multiplyScalar(s.uLig.value);
        this.mundo(m, u.M.value);
        u.corte.value.copy(s.uCorte.value);
        u.corteP.value.copy(s.uCorteP.value);
        u.tZ.value = at.cor.depthTexture;
        u.px.value.set(1 / this.pos.w, 1 / this.pos.h);
        u.VP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
        u.iVP.value.copy(u.VP.value).invert();
        u.olho.value.setFromMatrixPosition(cam.matrixWorld);
        this.malhaT.geometry = m.geometry;
        if (!soEsp) {
          u.esp.value = 0;
          this.mTela.uniformsNeedUpdate = true;
          r.render(this.cenaT, this.camT);
        }
        if (this.espAt && this.espAt.s === this.sala && (m.item?.sala || this.sala) === this.sala) {
          const { n, d, e } = this.espAt, E = G.tEsp.value, g = e.m.geometry;
          g.boundingBox || g.computeBoundingBox();
          u.iE.value.copy(e.m.matrixWorld).invert();
          u.e0.value.copy(g.boundingBox.min);
          u.e1.value.copy(g.boundingBox.max);
          u.esp.value = 1;
          u.pl.value.set(n.x, n.y, n.z, d);
          u.tE.value = E;
          u.pe.value.set(1 / E.image.width, 1 / E.image.height);
          const M = new Matrix4().set(1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.z, -2 * d * n.x, -2 * n.x * n.y, 1 - 2 * n.y * n.y, -2 * n.y * n.z, -2 * d * n.y, -2 * n.x * n.z, -2 * n.y * n.z, 1 - 2 * n.z * n.z, -2 * d * n.z, 0, 0, 0, 1);
          u.VP.value.multiply(M);
          u.olhoE.value.copy(u.olho.value).applyMatrix4(M);
          this.mTela.uniformsNeedUpdate = true;
          r.render(this.cenaT, this.camT);
        }
      }
    };
  }
  // animando: algo grande se mexe · mini: peças que só mexem um pedacinho · telaNova: chegou quadro de vídeo
  // a luz de um cômodo com as lâmpadas dele de agora
  _ilumina(s, dt) {
    const lz = s.luz.quadro(dt, s.grupos), U2 = s.U;
    for (let g = 0; g < NG; g++) U2.uG.value[g].fromArray(s.grupos[g]);
    const S = s.luz.sondas, aS = s.luz.pecas.get("__sondas");
    if (S && aS) {
      U2.uS0.value = aS.r0;
      U2.uSn.value.set(...S.n);
      U2.uSlo.value.set(...S.lo);
      U2.uShi.value.set(...S.hi);
    }
    U2.uR6.value = s.luz.temB[s.viva] ? 1 : 0;
    U2.uViv.value = s.viva;
    U2.uEm.value = Math.max(0.02, s.luz.mediaE());
    return lz;
  }
  _comum(dt) {
    this.tempo += dt;
    this.uTempo = this.tempo % 1e3;
    G.uT.value = this.uTempo;
    this.r.info.reset();
    const s = this.sala, cam = this.cam, lz = this._ilumina(s, dt);
    this._veste(s);
    for (const o of this.salas) if (o.pronta) {
      const g = this._ganho(o);
      if (!o.ganho || Math.abs(g / o.ganho - 1) > 0.04) {
        if (o.ganho && o.viu && o !== s) this.mudou = true;
        o.ganho = g;
      }
    }
    const d = this.tvSala(), J = this.pos.pJunta.u;
    J.uTem.value = d.U.uR6.value;
    J.uMed.value.fromArray(d.corViva || d.grupos[6]);
    if (d !== s) J.uA.value = 0;
    this._brancos(dt);
    this.cena.updateMatrixWorld();
    cam.updateMatrixWorld();
    return lz;
  }
  _camMexeu() {
    const cam = this.cam;
    this._vp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const m = !this.vpA || this._vp.elements.some((v, i) => Math.abs(v - this.vpA.elements[i]) > 2e-5);
    if (m) this.vpA = (this.vpA || new Matrix4()).copy(this._vp);
    return m;
  }
  quadro(dt, op = {}) {
    if (this.leve) return this.leve.quadro(dt, op);
    const { animando = false, mini = [], telaNova = false, itens = [], sempre = false } = op, r = this.r, cam = this.cam, lz = this._comum(dt), camMexeu = this._camMexeu();
    const forte = camMexeu || animando || this.mudou || lz === 2, luzNova = lz === 1 || this.fraco;
    if (lz || animando || this.mudou || this.fraco) this.cuboSujo = Math.max(this.cuboSujo, 12);
    this.mudou = this.fraco = false;
    let base = false;
    if (forte) {
      this.passos = null;
      this.am = 0;
      this.quietos = 0;
      const e = this.q.escala, X = Math.max(2, Math.round(this.rw * e)), Y = Math.max(2, Math.round(this.rh * e)), c = this._c = this.pos.conjunto("mov", X, Y, e >= 1 ? this.q.msaa : 0), R = this._planos("mov", X, Y);
      if (!camMexeu || this.cuboSujo % 3 === 0 || e >= 1) this._cubo(1);
      else this.cuboSujo--;
      const j = this._jit(this.jit = (this.jit + 1) % 32, X, Y), P = cam.projectionMatrix.clone();
      P.elements[8] += j[0];
      P.elements[9] += j[1];
      G.uMip.value = e < 1 ? -1.1 : -0.6;
      G.uQd.value = this.jit;
      this._piso(R, P);
      this._espelho(R, P);
      this._ssr(c, this.q.ssrMov);
      this._principal(c, P, null);
      (this.vpS ||= new Matrix4()).copy(this._vp);
      this.pos.acumula(c, cam, P, { al: e < 1 ? 0.1 : 0.11, clam: 1, ao: this.q.ao, jt: new Vector2(j[0] * 0.5, j[1] * 0.5) });
      base = true;
    } else {
      this.quietos++;
      if (luzNova) this.am = Math.min(this.am, 3);
      if (this.passos || this.am < this.q.amostras || this.cuboSujo > 0) {
        if (!this.passos) {
          if (this.cuboSujo > 0) {
            const n = this.cuboSujo;
            this._cubo(this.q.fatias > 1 ? 1 : 2);
            if (n <= 6 && this.cuboSujo === 0) this.am = Math.min(this.am, 4);
          }
          if (this.q.fatias === 1 || !(this.cuboSujo > 0 && this.am >= this.q.amostras)) this.passos = this._amostra();
        }
        if (this.passos.next().done) {
          this.passos = null;
          base = true;
        }
      }
      if (mini.length && this.pos.fix && this.am > 0 && !(this.passos && this.q.fatias > 6 && this.quietos % 2)) {
        const it = mini[this.iMini++ % mini.length], q = this._ret(it);
        if (q && (q.w * q.h < this.rw * this.rh * 0.5 || this.quietos % 3 === 0)) {
          const c = this._c = this.pos.fix, j = this._jit(this.quietos, c.w, c.h), P = cam.projectionMatrix.clone();
          P.elements[8] += j[0];
          P.elements[9] += j[1];
          G.uQd.value = this.quietos % 64;
          this._principal(c, P, q);
          this.pos.parte(c, cam, P, q);
          base = true;
        }
      }
    }
    if (base || lz) this.vigia = Math.max(this.vigia, 1.5);
    this.vigia -= dt;
    const par = !forte && !this.passos && this.am >= this.q.amostras;
    if (base || telaNova || this.vigia > 0 || sempre) this.pos.mostra(cam, dt, { telas: this._telas(itens) });
    r.setRenderTarget(null);
    return par;
  }
};

export {
  Passe,
  entre,
  CAM,
  Render
};
