import {
  Color,
  CustomBlending,
  DataTexture,
  DoubleSide,
  FrontSide,
  GLSL3,
  LinearMipmapLinearFilter,
  Matrix3,
  Matrix4,
  NoBlending,
  NoColorSpace,
  OneFactor,
  OneMinusSrcAlphaFactor,
  RawShaderMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  Texture,
  Vector2,
  Vector3,
  Vector4,
  ZeroFactor
} from "./c_build_three.module.js";

// v2/js/nucleo/compacta.js
var Compacta = class {
  constructor() {
    this.on = false;
    this.esp = /* @__PURE__ */ new Map();
    this.fila = [];
    this.n = 0;
    this.W = [];
  }
  liga(rend, url, { n = 1 } = {}) {
    const g = rend.getContext();
    if (typeof OffscreenCanvas === "undefined" || !g.getExtension("WEBGL_compressed_texture_astc")) return false;
    this.rend = rend;
    this.url = url;
    this.max = n;
    return this.on = true;
  }
  _w() {
    let w = this.W.find((x) => !x.cheio);
    if (!w && this.W.length < this.max) {
      try {
        w = new Worker(this.url, { type: "module", name: "textura" });
      } catch {
        this.on = false;
        return null;
      }
      w.onmessage = (e) => {
        const q = this.esp.get(e.data.id);
        this.esp.delete(e.data.id);
        w.cheio = null;
        q && (e.data.erro ? q.no(new Error(e.data.erro)) : q.ok(e.data));
        this._anda();
      };
      w.onerror = (e) => {
        console.warn("compressor parado", e.message || "");
        this.on = false;
        for (const q of this.esp.values()) q.no(new Error("parado"));
        for (const q of this.fila) q.no(new Error("parado"));
        this.esp.clear();
        this.fila.length = 0;
      };
      this.W.push(w);
    }
    return w;
  }
  _anda() {
    while (this.fila.length) {
      const w = this._w();
      if (!w) return;
      const q = this.fila.shift();
      const id = ++this.n;
      this.esp.set(id, q);
      w.cheio = id;
      w.postMessage({ id, ...q.m });
    }
    clearTimeout(this.tF);
    this.tF = setTimeout(() => {
      if (!this.esp.size && !this.fila.length) {
        for (const w of this.W) w.terminate();
        this.W.length = 0;
      }
    }, 8e3);
  }
  // devolve true quando a textura já está na placa; false = use o caminho comum
  async poe(t, blob, { cor, relevo }) {
    if (!this.on) return false;
    let d;
    try {
      d = await new Promise((ok, no) => {
        this.fila.push({ ok, no, m: { blob, cor: !!cor, relevo: !!relevo } });
        this._anda();
      });
    } catch (e) {
      console.warn("textura sem compressão:", e.message);
      return false;
    }
    const r = this.rend, g = r.getContext();
    if (t.morta || g.isContextLost()) return true;
    const x = g.getExtension("WEBGL_compressed_texture_astc"), af = g.getExtension("EXT_texture_filter_anisotropic"), F = cor ? x.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : x.COMPRESSED_RGBA_ASTC_4x4_KHR, p = r.properties.get(t), v = p.__webglTexture, q = g.createTexture();
    r.state.activeTexture(g.TEXTURE0);
    r.state.bindTexture(g.TEXTURE_2D, q);
    g.texStorage2D(g.TEXTURE_2D, d.N.length, F, d.w, d.h);
    d.N.forEach(([w, h, o], i) => g.compressedTexSubImage2D(g.TEXTURE_2D, i, 0, 0, w, h, F, new Uint8Array(d.f.buffer, o * 4, (w + 3 >> 2) * (h + 3 >> 2) * 16)));
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    const wr = t.wrapS === RepeatWrapping ? g.REPEAT : g.CLAMP_TO_EDGE;
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, wr);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, wr);
    if (af) g.texParameterf(g.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(t.anisotropy || 1, r.capabilities.getMaxAnisotropy()));
    r.state.unbindTexture();
    p.__webglTexture = q;
    p.__webglInit = true;
    if (v && v !== q) g.deleteTexture(v);
    t.version = 0;
    t.image = { width: d.w, height: d.h };
    t.onUpdate = null;
    t.peso = d.f.byteLength / 1e6;
    this._cuida(t);
    return true;
  }
  // fora de poe(): escutador criado lá dentro prendia os dados da textura na memória para sempre
  _cuida(t) {
    if (t.compacta) return;
    t.compacta = true;
    t.addEventListener("dispose", () => {
      t.morta = true;
      const P = this.rend.properties, a = P.get(t).__webglTexture;
      if (a) {
        this.rend.getContext().deleteTexture(a);
        P.remove(t);
      }
    });
  }
};
var compacta = new Compacta();

// v2/js/nucleo/shader.js
var DET = { linho: 0, veludo: 1, couro: 2, madeira: 3, escovado: 4, plastico: 5, pintura: 6, cimento: 7, tela: 8, laco: 9, polido: 10, pelo: 11 };
var PAD = { linho: [0.024, 0.9, 0.55], veludo: [0.03, 0.8, 0.35], couro: [0.06, 0.8, 0.5], madeira: [0.1, 0.55, 0.55], escovado: [0.05, 0.35, 0.3], plastico: [0.02, 0.3, 0.25], pintura: [0.09, 0.5, 0.35], cimento: [0.12, 0.55, 0.5], tela: [0.022, 0.7, 0.4], laco: [0.045, 1, 0.75], polido: [0.22, 0.5, 0.6], pelo: [0.05, 1.2, 0.95] };
var G = {
  uVp: { value: [0, 1, 2].map(() => new Vector4()) },
  uVd: { value: [0, 1, 2].map(() => new Vector4(0, 0, 1, 0.2)) },
  /* banho: x mormaço no vidro, y gotas no vidro, z molhado dentro do box, w molhado fora · B retângulo do box · C onde a água cai (xz), ligado, tempo do escorrido */
  uMo: { value: new Vector4() },
  uMoB: { value: new Vector4() },
  uMoC: { value: new Vector4() },
  uRalo: { value: new Vector4() },
  tE: { value: null },
  tD: { value: null },
  tE6: { value: null },
  tD6: { value: null },
  tEsp6: { value: null },
  uR6: { value: 0 },
  uViv: { value: 6 },
  uQd: { value: 0 },
  uMip: { value: 0 },
  tS: { value: null },
  uTam: { value: new Vector2(1024, 208) },
  tCubo: { value: null },
  uCc: { value: new Vector3(1.5, 1.2, 1.7) },
  uCmi: { value: new Vector3(0, 0, 0) },
  uCma: { value: new Vector3(3, 2.4, 3.4) },
  uCn: { value: 8 },
  tDet: { value: null },
  tPla: { value: null },
  tEsp: { value: null },
  uRes: { value: new Vector2(1, 1) },
  uPasse: { value: 0 },
  uPlano: { value: new Vector4(0, 0, 0, 1) },
  uPlano2: { value: new Vector4(0, 0, 0, 1e3) },
  uPanR: { value: new Matrix3() },
  uT: { value: 0 },
  uG: { value: Array.from({ length: 14 }, () => new Vector3()) },
  uS0: { value: 0 },
  uSn: { value: new Vector3(2, 2, 2) },
  uSlo: { value: new Vector3() },
  uShi: { value: new Vector3(3, 2.4, 3.4) },
  uEm: { value: 1 },
  uDetOn: { value: 1 },
  tAnt: { value: null },
  tZa: { value: null },
  uVPa: { value: new Matrix4() },
  uSSR: { value: 0 },
  uPan: { value: 0 },
  uPanC: { value: new Vector3() },
  tPan: { value: null },
  uTvA: { value: 0 },
  uTvO: { value: new Vector3() },
  uTvU: { value: new Vector3() },
  uTvV: { value: new Vector3() },
  uTvN: { value: new Vector3(0, 0, 1) }
};
var VS = `precision highp float;precision highp int;precision highp sampler2D;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;in vec3 position;in vec3 normal;in vec2 uv;
uniform vec2 uTam;uniform sampler2D tE,tD,tS,tE6,tD6;uniform float uT,uR6;
out vec3 vP,vPl;centroid out vec3 vN,vNl;out vec2 vUv;centroid out float vCl;
#ifdef LM
in vec2 lm;uniform vec2 uLm;centroid out vec2 vLm;
#else
in uvec3 gi;in vec3 gw;in float cl;in vec4 ng;
#ifndef LEVE_V
centroid out vec3 vNg;
#endif
uniform int uR0;uniform float uMov;uniform float uS0;uniform vec3 uSn,uSlo,uShi;centroid out vec4 vE,vE6;
#ifndef LEVE_V
centroid out vec3 vD,vD6;
#elif defined(RELEVO)
centroid out vec3 vD;
#endif
ivec2 at(int r){int w=int(uTam.x);return ivec2(r%w,r/w);}
void sonda(sampler2D tE,sampler2D tD,vec3 P,vec3 N,out vec3 E,out vec3 D){vec3 f=clamp((P-uSlo)/(uShi-uSlo),0.,.9999)*(uSn-1.);ivec3 i=ivec3(f);vec3 w=f-vec3(i),n2=N*N;ivec3 s=ivec3(N.x<0.?1:0,N.y<0.?1:0,N.z<0.?1:0);E=vec3(0.);D=vec3(0.);float R=0.;ivec3 n=ivec3(uSn);
  for(int c=0;c<8;c++){ivec3 q=ivec3(c&1,(c>>1)&1,(c>>2)&1);vec3 k3=mix(1.-w,w,vec3(q));float k=k3.x*k3.y*k3.z;if(k<.0005)continue;ivec3 j=min(i+q,n-1);int b=int(uS0)+((j.z*n.y+j.y)*n.x+j.x)*6;for(int e=0;e<3;e++){int r=b+e*2+s[e];vec3 z=texelFetch(tE,at(r),0).rgb*n2[e]*k;E+=z;float l=dot(z,vec3(.21,.72,.07));D+=texelFetch(tD,at(r),0).xyz*l;R+=l;}}D/=max(R,1e-5);}
#endif
#ifdef VENTO
uniform vec4 uVento;
#endif
#ifdef TECIDO
in float ocl;
#endif
#if defined(SOPRO)||defined(VENTO)
uniform vec4 uVp[3],uVd[3];uniform vec3 uSopro;
// vento das fontes ligadas (ventilador, ar, janela): jato que abre, bate no chão e se espalha por ele, com rajadas que correm
vec3 sopra(vec3 P){vec3 s=vec3(0.);for(int i=0;i<3;i++){vec4 a=uVp[i];if(a.w<.01)continue;vec3 d=P-a.xyz,n=uVd[i].xyz;float al=dot(d,n),b=uVd[i].w,ph=dot(P.xz,normalize(n.xz+vec2(1e-4)));
  float gu=.62+.30*sin(ph*13.-uT*9.5+sin(P.x*5.+P.z*3.+uT*1.3)*1.4)+.22*sin(ph*31.-uT*17.+P.x*11.)+.14*sin(P.z*23.+uT*13.);
  if(al>0.){float r2=dot(d,d)-al*al,w=b+al*.2;s+=n*a.w/(1.+al*.45)*exp(-r2/(w*w))*gu;}
  if(n.y<-.06){float t=(a.y-.03)/-n.y;vec2 q=P.xz-(a.xz+n.xz*t);float R=length(q)+.01,w=b+t*.2;vec2 e=q/R*(1.-exp(-R*R/(w*w)))+n.xz*.7;s.xz+=e*a.w/(1.+t*.45)*min(1.,-n.y*1.8)*exp(-max(0.,R-w)/.8)*exp(-P.y*7.)*gu;}}return s;}
#endif
#ifdef FERVE
uniform float uFv;
#endif
void main(){vec3 p=position;
#ifdef FOGO
 /* uv.x = número da língua, uv.y = altura nela: cada uma treme no seu ritmo e puxa para fora */{float id=floor(uv.x),v=uv.y,n=fract(sin(id*91.7)*437.5),f=.45*sin(uT*(17.+n*8.)+n*40.)+.30*sin(uT*(31.+n*11.)+id*2.1)+.40*sin(uT*2.6+id*.55);p.y*=1.+.20*f*v;vec2 rd=normalize(p.xz+1e-5),tg=vec2(-rd.y,rd.x);p.xz+=(tg*.0024*sin(uT*13.+id*1.9-v*6.)+rd*.0020*sin(uT*9.+id*1.3-v*5.))*v*v;}
#endif
#ifdef FERVE
 {float a=p.x*61.3+p.z*83.7;p.y+=uFv*.0016*(sin(uT*15.+a)+.6*sin(uT*24.+a*1.7));p.xz+=uFv*.0007*vec2(sin(uT*11.+a*1.3),cos(uT*13.+a*.9));}
#endif
#ifdef PULA
 /* cada gota sai de onde a água bateu, sobe em parábola e cai de novo, sempre para outro lado */{float id=floor(uv.x),h=fract(sin(id*12.9898)*43758.5),T=.17+.17*h,q=uT/T*.55+h*7.,n=floor(q),t=fract(q)*T;vec2 a=fract(sin(vec2(id*3.1+n*7.7,id*5.3+n*2.9))*43758.5);float an=a.x*6.2832,vh=.15+.60*a.y;p+=vec3(cos(an)*vh*t,4.9*t*(T-t),sin(an)*vh*t);}
#endif
#ifdef VENTO
 float h=smoothstep(uVento.y,uVento.z,p.y);p.xz+=uVento.x*h*vec2(sin(uT*1.7+p.y*3.+p.x*5.)+.5*sin(uT*3.1+p.z*9.),cos(uT*1.3+p.x*4.)+.4*sin(uT*2.7+p.y*7.))*.5;
#endif
#if defined(SOPRO)||defined(VENTO)
 if(uVp[0].w>.01){vec3 s=transpose(mat3(modelMatrix))*sopra((modelMatrix*vec4(p,1.)).xyz);
#ifdef SOPRO
 float q=clamp((p.y-uSopro.y)/(uSopro.z-uSopro.y),0.,1.);q=pow(q,1.3);vec3 k=s*uSopro.x*q;float l=length(k.xz),m=abs(uSopro.z-uSopro.y)*.85;if(l>m)k.xz*=m/l;l=min(l,m);p.xz+=k.xz;p.y+=(uSopro.z>uSopro.y?-1.:1.)*l*l/(m*3.6);
#else
 p+=s*vec3(.05,.02,.05)*h;
#endif
 }
#endif
 vec4 w=modelMatrix*vec4(p,1.);vP=w.xyz;vPl=position;vNl=normal;vN=mat3(modelMatrix)*normal;vUv=uv;
#ifdef LM
 vLm=(lm+uLm+.5)/uTam;vCl=0.;
#else
#ifdef LEVE_V
 /* desenho rápido: só a cor da luz deste canto da peça */vCl=cl;
#ifdef RELEVO
 vD=vec3(0.);
#endif
 vec4 e=vec4(0.),e6=vec4(0.);if(uMov<.999){for(int k=0;k<3;k++){ivec2 q=at(uR0+int(gi[k]));e+=texelFetch(tE,q,0)*gw[k];
#ifdef RELEVO
 vD+=texelFetch(tD,q,0).xyz*gw[k];
#endif
 if(uR6>.5)e6+=texelFetch(tE6,q,0)*gw[k];}}
 if(uMov>.001){vec3 E,D;sonda(tE,tD,w.xyz,normalize(vN),E,D);float s=0.;for(int k=0;k<3;k++)s+=texelFetch(tS,at(uR0+int(gi[k])),0).r*gw[k];E*=min(s*1.9922,2.);e=mix(e,vec4(E,.5),uMov);
#ifdef RELEVO
 vD=mix(vD,D,uMov);
#endif
 if(uR6>.5){sonda(tE6,tD6,w.xyz,normalize(vN),E,D);E*=min(s*1.9922,2.);e6=mix(e6,vec4(E,.5),uMov);}}vE=e;vE6=e6;
#else
 vCl=cl;vNg=dot(ng.xyz,ng.xyz)>.2?mat3(modelMatrix)*ng.xyz:vN;vec4 e=vec4(0.),e6=vec4(0.);vec3 d=vec3(0.),d6=vec3(0.);
 if(uMov<.999){for(int k=0;k<3;k++){ivec2 q=at(uR0+int(gi[k]));e+=texelFetch(tE,q,0)*gw[k];d+=texelFetch(tD,q,0).xyz*gw[k];if(uR6>.5){e6+=texelFetch(tE6,q,0)*gw[k];d6+=texelFetch(tD6,q,0).xyz*gw[k];}}}
 if(uMov>.001){vec3 E,D;sonda(tE,tD,w.xyz,normalize(vN),E,D);float s=0.;for(int k=0;k<3;k++)s+=texelFetch(tS,at(uR0+int(gi[k])),0).r*gw[k];E*=min(s*1.9922,2.);e=mix(e,vec4(E,.5),uMov);d=mix(d,D,uMov);if(uR6>.5){sonda(tE6,tD6,w.xyz,normalize(vN),E,D);E*=min(s*1.9922,2.);e6=mix(e6,vec4(E,.5),uMov);d6=mix(d6,D,uMov);}}
 vE=e;vD=d;vE6=e6;vD6=d6;
#endif
#endif
#ifdef TECIDO
 vCl=ocl;
#endif
 gl_Position=projectionMatrix*viewMatrix*w;}`;
var FS = `#ifndef RAP
#define RAP 0
#endif
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;precision highp samplerCube;
uniform vec3 cameraPosition;uniform mat4 modelMatrix;uniform vec2 uTam,uRes;uniform sampler2D tE,tD,tE6,tD6,tEsp6,tAlb,tNor,tOrm,tEmi,tPla,tEsp;uniform samplerCube tCubo;uniform sampler2DArray tDet;
uniform vec3 uCc,uCmi,uCma,uCor,uEmi,uG[14];uniform float uCn,uT,uRug,uMet,uF0,uPelo,uOp,uSel,uLig,uEm,uDetOn,uBri,uSuj;uniform int uTex,uPasse,uEg,uViv;uniform vec4 uEsc,uDet,uDet2,uPlano,uPlano2,uCorte,uCorteP;uniform vec3 uCor2;uniform vec4 uM2,uMo,uMoB,uMoC,uRalo;uniform float uDit;uniform sampler2D tAnt,tZa;uniform mat4 uVPa;uniform float uSSR;
uniform float uTvA,uR6,uMip,uQd;uniform vec3 uTvO,uTvU,uTvV,uTvN;
in vec3 vP,vPl;centroid in vec3 vN,vNl;in vec2 vUv;centroid in float vCl;
#ifdef LM
centroid in vec2 vLm;
#else
/* centroid: em quina fina a luz é lida dentro da peça, nunca fora (sem ponto branco) */centroid in vec4 vE,vE6;centroid in vec3 vD,vD6,vNg;
#endif
#ifdef PISO
uniform vec4 uPiso,uRej;uniform vec3 uRejC;
#endif
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ruido(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 a=vec4(h21(i.xy+i.z*17.),h21(i.xy+vec2(1,0)+i.z*17.),h21(i.xy+vec2(0,1)+i.z*17.),h21(i.xy+vec2(1,1)+i.z*17.));i.z+=1.;vec4 b=vec4(h21(i.xy+i.z*17.),h21(i.xy+vec2(1,0)+i.z*17.),h21(i.xy+vec2(0,1)+i.z*17.),h21(i.xy+vec2(1,1)+i.z*17.));vec4 c=mix(a,b,f.z);return mix(mix(c.x,c.y,f.x),mix(c.z,c.w,f.x),f.y);}
vec3 EnvB(vec3 F0,float r,float nv){vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 AB=vec2(-1.04,1.04)*a+q.zw;return F0*AB.x+AB.y;}
#ifdef LM
/* curva suave entre os pontos de luz da parede: a leitura reta deixava degraus na borda de um facho forte. Nunca lê fora da própria parede */
uniform vec4 uLs;vec4 macia(sampler2D t,vec2 u){vec2 p=u*uTam-.5,i=floor(p),f=p-i,q=1.-f,w0=q*q*q/6.,w1=(4.+3.*f*f*(f-2.))/6.,w3=f*f*f/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,h0=i-1.+w1/g0,h1=i+1.+w3/g1;vec4 k=vec4(clamp(h0,uLs.xy,uLs.zw),clamp(h1,uLs.xy,uLs.zw));vec4 s=(k+.5)/uTam.xyxy;return(textureLod(t,s.xy,0.)*g0.x+textureLod(t,s.zy,0.)*g1.x)*g0.y+(textureLod(t,s.xw,0.)*g0.x+textureLod(t,s.zw,0.)*g1.x)*g1.y;}
#endif
vec3 cubo(vec3 P,vec3 R,float r){vec3 iv=1./(R+vec3(lessThan(abs(R),vec3(1e-5)))*1e-5);vec3 a=max((uCma-P)*iv,(uCmi-P)*iv);float d=max(min(a.x,min(a.y,a.z)),0.);vec3 q=P+R*d-uCc;float l=max(0.,uCn-1.+1.2*log2(max(r,.02)));return textureLod(tCubo,q,l).rgb;}
// reflexo traçado na tela: segue o raio de verdade sobre a imagem anterior. a = quanto confiar
vec4 raioTela(vec3 P,vec3 N,vec3 R,float r){float ru=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uQd,vec2(.06711056,.00583715))));float r2=fract(ru*7.13+.31);
 float a=r*r*.55*sqrt(ru),b=6.2831853*r2;vec3 t=normalize(cross(R,abs(R.y)<.9?vec3(0,1,0):vec3(1,0,0)));vec3 D=normalize(R+(t*cos(b)+cross(R,t)*sin(b))*a);if(dot(D,N)<.02)D=R;
 vec3 O=P+N*.004;float vz=2.5*fwidth(1./gl_FragCoord.w);const int n=26;float L=2.6,s0=0.;for(int i=0;i<n;i++){float k=(float(i)+ru)/float(n);float s=L*(k*k*.9+k*.1)+.004;vec4 q=uVPa*vec4(O+D*s,1.);if(q.w<=.02)break;vec2 u=q.xy/q.w*.5+.5;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)break;float z=textureLod(tZa,u,0.).r;float d=q.w-z;
  if(d>vz*exp(-s*6.)&&d<.02+(s-s0)*1.6){float lo=s0,hi=s;for(int j=0;j<5;j++){float m=(lo+hi)*.5;q=uVPa*vec4(O+D*m,1.);u=q.xy/q.w*.5+.5;if(q.w>textureLod(tZa,u,0.).r)hi=m;else lo=m;}vec2 e=smoothstep(vec2(0.),vec2(.09),u)*smoothstep(vec2(0.),vec2(.09),1.-u);float f=e.x*e.y*(1.-smoothstep(.7,1.,s/L));return vec4(min(textureLod(tAnt,u,0.).rgb,vec3(5.)),f);}s0=s;}return vec4(0.);}
// base local a partir das derivadas
void base(vec3 N,vec3 p,vec2 uv,out vec3 T,out vec3 B){vec3 a=dFdx(p),b=dFdy(p);vec2 u=dFdx(uv),v=dFdy(uv);vec3 c=cross(b,N),d=cross(N,a);T=c*u.x+d*v.x;B=c*u.y+d*v.y;float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20));T*=m;B*=m;}
// A fotografia dá a trama maior. A camada fina continua em escala própria.
// Ambas devolvem inclinação em RG, luminosidade relativa em B e rugosidade em A.
uniform vec4 uTrama;
vec4 amostra(vec2 p,vec2 dx,vec2 dy,float camada){
 // A foto de carvalho tem veios verticais e o detalhe fino tem veios horizontais.
 bool gira=uM2.z>.5;
 if(gira){p=p.yx;dx=dx.yx;dy=dy.yx;}
 vec3 c=textureGrad(tAlb,p,dx,dy).rgb;
 vec3 n=textureGrad(tNor,p,dx,dy).rgb;
 return vec4(gira?n.gr:n.rg,dot(c,vec3(.2126,.7152,.0722)),n.b);
}
// Projeção em metros, inclusive nas peças sem UV. Os pesos somam um mesmo nas quinas.
vec4 trm(vec4 q,vec3 p,vec3 n,out vec3 dn){
 vec3 w=pow(abs(n),vec3(6.));
 w*=step(vec3((q.x<0.?.12:.02)*dot(w,vec3(1.))),w);
 w/=max(dot(w,vec3(1.)),1e-6);
 vec4 s=vec4(0.);dn=vec3(0.);
 p/=q.y;
 float km=exp2(uMip);vec3 px=dFdx(p)*km,py=dFdy(p)*km;
 bool vertical=uM2.y>.5;
 if(w.x>0.){
   vec4 t=amostra(vertical?p.yz:p.zy,vertical?px.yz:px.zy,vertical?py.yz:py.zy,q.x);
   s+=t*w.x;dn.yz+=((vertical?t.rg:t.gr)*2.-1.)*w.x;
 }
 if(w.y>0.){
   vec4 t=amostra(p.xz,px.xz,py.xz,q.x);
   s+=t*w.y;dn.xz+=(t.rg*2.-1.)*w.y;
 }
 if(w.z>0.){
   vec4 t=amostra(vertical?p.yx:p.xy,vertical?px.yx:px.xy,vertical?py.yx:py.xy,q.x);
   s+=t*w.z;dn.xy+=((vertical?t.gr:t.rg)*2.-1.)*w.z;
 }
 return s;
}
// detalhe macro: projeta nos dois eixos principais, em metros
vec4 dtl(vec4 q,vec3 p,vec3 n,out vec3 dn){vec3 a=abs(n);float e=1./q.y;ivec3 o=a.x>a.y?(a.x>a.z?ivec3(0,1,2):ivec3(2,0,1)):(a.y>a.z?ivec3(1,2,0):ivec3(2,0,1));vec3 w=pow(a,vec3(6.));w/=w.x+w.y+w.z;vec4 s=vec4(0.);dn=vec3(0.);
 float km=exp2(uMip);vec3 px=dFdx(p)*km,py=dFdy(p)*km;
 if(uM2.y>.5){/* veio em pé */if(w.x>.02){vec4 t=textureGrad(tDet,vec3(p.yz*e,q.x),px.yz*e,py.yz*e);s+=t*w.x;dn+=vec3(0.,t.r*2.-1.,t.g*2.-1.)*w.x;}if(w.z>.02){vec4 t=textureGrad(tDet,vec3(p.yx*e,q.x),px.yx*e,py.yx*e);s+=t*w.z;dn+=vec3(t.g*2.-1.,t.r*2.-1.,0.)*w.z;}if(w.y>.02)s+=textureGrad(tDet,vec3(p.xz*e,q.x),px.xz*e,py.xz*e)*w.y;return s;}
 if(w.x>.02){vec4 t=textureGrad(tDet,vec3(p.zy*e,q.x),px.zy*e,py.zy*e);s+=t*w.x;dn+=vec3(0.,t.g*2.-1.,t.r*2.-1.)*w.x;}
 if(w.y>.02){vec4 t=textureGrad(tDet,vec3(p.xz*e,q.x),px.xz*e,py.xz*e);s+=t*w.y;dn+=vec3(t.r*2.-1.,0.,t.g*2.-1.)*w.y;}
 if(w.z>.02){vec4 t=textureGrad(tDet,vec3(p.xy*e,q.x),px.xy*e,py.xy*e);s+=t*w.z;dn+=vec3(t.r*2.-1.,t.g*2.-1.,0.)*w.z;}return s;}
float frente(vec3 P){vec3 d=P-uCorteP.xyz;if(uCorte.x<1.5)return length(d);if(uCorte.x<2.5)return d.y;if(uCorte.x<3.5)return -d.y;if(uCorte.x<4.5)return d.x;if(uCorte.x<5.5)return d.z;return length(d.xz);}
#ifdef FERVE
uniform float uFv,uFe;
#endif
#ifdef LAMPADA
uniform vec4 uLamp;uniform vec3 uLampC;
#endif
#if defined(LM)||defined(ESCOA)
float lamina(vec2 p){float t=uMoC.w,h=0.;vec2 r=p-uRalo.xy;float d=length(r)+1e-4,k=2.4*exp(-d*15.),c=cos(k),s=sin(k);vec2 u=mat2(c,-s,s,c)*r/d;float corre=uRalo.w*(.25+.75*exp(-d*1.6));
 h+=(ruido(vec3(u*(3.5+16.*d),d*15.+t*2.4))-.5)*corre;h+=(ruido(vec3(u*(8.+34.*d),d*34.+t*4.6+7.))-.5)*.42*corre;h+=(ruido(vec3(p*34.,t*5.))-.5)*.9*uMoC.z*exp(-distance(p,uMoC.xy)*5.);return h;}
#endif
#ifdef FOTO
uniform vec3 uFotoC,uFotoA;
#endif
float mGua=0.;uniform float uPan;uniform vec3 uPanC;uniform mat3 uPanR;uniform highp samplerCube tPan;
void main(){o1=vec4(0.);
#ifdef CHUVA
 /* fio de água caindo: perto do chuveiro é um cordão; a gravidade estica e parte em gotas. A gota mostra o cômodo de cabeça para baixo, como lente */{if(uPasse!=0)discard;float id=floor(vUv.x),h=h21(vec2(id,3.)),s=vUv.y,T=(sqrt(5.8+19.6*s)-2.4)/9.8,c=fract(uT*(9.+4.*h)-T*(25.+12.*h)+h*9.+.25*sin(id*7.+T*40.));float du=mix(.96,.40,smoothstep(.02,.95,s)),k=smoothstep(0.,.07,c)*(1.-smoothstep(du-.14,du,c));k=mix(1.,k,smoothstep(0.,.10,s));if(k<.03)discard;
 vec3 N=normalize(vN),V=normalize(cameraPosition-vP);float nv=abs(dot(N,V)),fr=pow(1.-nv,3.);vec3 r=cubo(vP,refract(-V,N,.76),.02)*.92+cubo(vP,reflect(-V,N),.05)*(.06+.8*fr);/* água é clara: só a beirada do fio escurece */{vec3 at=cubo(vP,-V,.75);r=mix(at*1.12,min(r,at*3.5+.02),.30+.45*pow(1.-nv,2.))+cubo(vP,reflect(-V,N),.05)*(.05+.6*fr);}o0=vec4(min(r,vec3(6.))*k*.46,k*mix(.46,.24,nv));return;}
#endif
#ifdef FOTO
 /* paisagem fotografada em volta de tudo: a direção do olhar escolhe o ponto da foto */{vec3 d=normalize(vP-uFotoC);float a=atan(d.x,-d.z)-uFotoA.x,b=asin(clamp(d.y,-1.,1.));vec2 q=vec2(fract(.5+a*.15915494),1.-clamp((b-uFotoA.y)/(uFotoA.z-uFotoA.y),.001,.999));vec2 tz=vec2(textureSize(tAlb,0));float lv=log2(max(fwidth(b)*tz.y/(uFotoA.z-uFotoA.y),1e-4))+uMip;vec3 c=textureLod(tAlb,q,max(lv,0.)).rgb*uEmi*uLig;if(uEg>=0)c*=uG[uEg];o1=vec4(0.);o0=vec4(c,uPasse==1?1.:uPasse==3?distance(vP,cameraPosition):0.);if(uPasse==2)o0.a=max(dot(vP,uPlano.xyz)+uPlano.w,0.);return;}
#endif
#ifdef FOGO
 /* gás de verdade não tem casca: a luz soma, mais densa no miolo e sumindo nas bordas e na ponta */{vec3 V=normalize(cameraPosition-vP);float nv=abs(dot(normalize(vN),V)),v=vUv.y,id=floor(vUv.x);float r=ruido(vec3(id*1.7,vPl.y*260.-uT*7.,uT*1.6));
#if FOGO==1
 float d=pow(nv,1.5)*smoothstep(0.,.16,v)*(1.-smoothstep(.50,1.,v+.16*(r-.5)));vec3 c=mix(vec3(.02,.10,1.),vec3(.10,.30,1.),smoothstep(.05,.7,v));c=mix(c,vec3(.42,.24,.85),smoothstep(.62,1.,v)*.55);float s=ruido(vec3(id*.9,uT*.9,3.));c=mix(c,vec3(1.7,.62,.10),smoothstep(.78,.92,s)*smoothstep(.35,.8,v)*.85);
#elif FOGO==3
 /* etanol e vela: amarelo que sobe, azul só no pé */float d=pow(nv,1.1)*smoothstep(0.,.10,v)*(1.-smoothstep(.45,1.,v+.35*(r-.5)));vec3 c=mix(vec3(.05,.12,.9),vec3(2.0,.95,.22),smoothstep(.04,.26,v));c=mix(c,vec3(1.7,.42,.05),smoothstep(.45,.95,v));
#else
 float d=pow(nv,.9)*smoothstep(0.,.10,v)*(1.-smoothstep(.55,1.,v));vec3 c=mix(vec3(.04,.30,1.),vec3(.20,.66,1.),v);
#endif
 o0=vec4(c*d*uEmi.x*uLig,d*.06);return;}
#endif
 if(uPlano.w<900.&&dot(vP,uPlano.xyz)+uPlano.w<0.)discard;if(uPlano2.w<900.&&dot(vP,uPlano2.xyz)+uPlano2.w<0.)discard;/* do outro lado da porta: a parede e o batente são desenhados uma vez só */
 float brilhoF=0.;if(uCorte.x>.5){float f=frente(vP)+(ruido(vP*9.)-.5)*uCorte.z;float s=uCorte.y-f;if(uCorte.w>0.?s<0.:s>=0.)discard;brilhoF=uCorte.w>0.?exp(-s*s*900./max(uCorte.z,.02)):0.;}
 vec3 N0=normalize(vN);vec3 V=normalize(cameraPosition-vP);
#if !defined(VIDRO)&&!defined(FOLHA)&&!defined(ESPELHO)&&RAP==0
 /* em movimento: se a imagem guardada viu exatamente este ponto, a cor final já existe (9 = usa a guardada). Só o que ela não viu é calculado */if(uPan>.5&&uPasse==0&&uDit<=0.&&uSel<=0.){vec3 q=vP-uPanC;float l=length(q),a=textureLod(tPan,uPanR*q,0.).a,cg=abs(dot(N0,q/l));/* com a luz pronta (2), o que ficaria ampliado ou visto de raspão na guardada é calculado de novo: nunca borrado */float fi=uPan<1.5?1.:smoothstep(.26,.5,cg/l*distance(cameraPosition,vP)/max(abs(dot(N0,V)),.05));if(fi>0.&&a>.02&&abs(a-l)<.008+l*.006/max(cg,.15)){if(fi>.99){/* um quadradinho a cada 16 é calculado mesmo assim: serve de régua para igualar o calculado com o guardado */ivec2 rg=ivec2(gl_FragCoord.xy)&14;if(uPan<1.5||rg!=ivec2(8)){o0=vec4(0.,0.,0.,9.);return;}mGua=2.;}else mGua=fi;}}
#endif
#if defined(DUPLA)&&!defined(TUFO)
 if(!gl_FrontFacing)N0=-N0;
#endif
 vec3 N=N0;vec3 alb=uCor;float rug=uRug,met=uMet,oc=1.,opa=uOp;vec4 qd=uDet;float f0=uF0;vec3 emi=uEmi;
 vec2 uv=vUv;
#ifdef PISO
#ifdef PARDE
 vec2 pz=vUv-uPiso.zw;
#else
 vec2 pz=vP.xz-uPiso.zw;
#endif
 vec2 L=uPiso.xy;vec2 dx=dFdx(pz),dy=dFdy(pz);vec2 lc,id,g1=dx,g2=dy;vec2 eix=vec2(1.,0.);float sentido=1.;float tp=uRej.y;
 if(tp>1.5&&tp<2.5){float s=.70710678;mat2 M=mat2(s,-s,s,s);vec2 q=M*pz;float n=floor(L.x/L.y+.5);vec2 c=floor(q/L.y),f=q-c*L.y;float k=mod(c.x-c.y,2.*n);if(k<n){lc=vec2(k*L.y+f.x,f.y);id=vec2(c.x-k,c.y);g1=M*dx;g2=M*dy;eix=vec2(s,s);}else{lc=vec2((2.*n-1.-k)*L.y+f.y,f.x);id=vec2(c.x,c.y-(2.*n-1.-k)+.5);g1=(M*dx).yx;g2=(M*dy).yx;eix=vec2(-s,s);sentido=-1.;}L.x=n*L.y;}
 else{float li=floor(pz.y/L.y);float de=tp<.5||tp>2.5?0.:tp<.8?mod(li,2.)*.5*L.x:h21(vec2(li,3.))*L.x;vec2 q=vec2(pz.x+de,pz.y);id=floor(q/L);lc=q-id*L;}
 float al=h21(id+.5),al2=h21(id+7.3);vec2 bd=min(lc,L-lc);float d=min(bd.x,bd.y);float fw=length(vec2(length(dx),length(dy)))*.6+1e-5;
 // Integra o filete por eixo. Longe da câmera um rejunte de 2 mm ocupa só uma fração do pixel.
 vec2 pixel=max(abs(g1)+abs(g2),vec2(.00001));
 vec2 cobertura=clamp((uRej.x*.5-bd)/pixel+.5,vec2(0.),min(vec2(1.),uRej.x/pixel));
 float rej=tp>2.5?0.:1.-(1.-cobertura.x)*(1.-cobertura.y);
 vec2 e2=uEsc.xy,orienta=vec2(1.);vec2 ut=lc/e2+(tp>2.5?vec2(0.):vec2(al,floor(al2*8.)*.2));if(uEsc.z>1.5)ut=(lc+L*floor(vec2(al,al2)*e2/L))/e2;else if(uEsc.z>.5){orienta=vec2(al2<.5?1.:-1.,al<.5?1.:-1.);ut=lc*orienta/e2+vec2(al*3.1,al2*2.7);g1*=orienta;g2*=orienta;}
 {float km=exp2(uMip);g1*=km;g2*=km;}vec4 ca=textureGrad(tAlb,ut,g1/e2,g2/e2);
#if RAP==1
 vec4 cn=vec4(.5,.5,.6,1.);
#else
 vec4 cn=textureGrad(tNor,ut,g1/e2,g2/e2);
#endif
 float var=tp>2.5?1.:1.+(al-.5)*uRej.w;alb*=ca.rgb*var;rug*=cn.b;
 vec2 nn=(cn.rg*2.-1.)*uRej.z*orienta;
#ifdef PARDE
 vec3 X,Z;base(N,vP,vUv,X,Z);
#else
 vec3 X=vec3(eix.x,0.,eix.y),Z=sentido*vec3(-eix.y,0.,eix.x);
#endif
 N=normalize(N+X*nn.x+Z*nn.y);
 float ch=1.-smoothstep(uRej.x*.5,uRej.x*.5+.0016,d);if(tp<2.5&&ch>0.){vec2 q=bd.x<bd.y?vec2(lc.x<L.x*.5?-1.:1.,0.):vec2(0.,lc.y<L.y*.5?-1.:1.);N=normalize(N+(X*q.x+Z*q.y)*ch*.55*(1.-rej)*(1.-smoothstep(.0,.004,fw)));}
 alb=mix(alb,uRejC,rej);rug=mix(rug,.82,rej);oc*=1.-.35*rej;if(rej>.5){qd=vec4(7.,.05,1.,.8);}
#else
 if(uTex==1){vec2 u2=(uEsc.w>.5?uv.yx:uv)/uEsc.xy;vec4 ca=texture(tAlb,u2,uMip);
#if RAP==1
  alb*=ca.rgb;rug*=.6;
#else
  vec4 cn=texture(tNor,u2,uMip);alb*=ca.rgb;rug*=cn.b;vec2 n=(cn.rg*2.-1.)*uEsc.z;vec3 T,B;base(N,vP,u2,T,B);N=normalize(N+T*n.x+B*n.y);
#endif
 }
 else if(uTex==2){vec4 ca=texture(tAlb,uv,uMip);alb*=ca.rgb;opa*=ca.a;
#if RAP!=1
  vec3 cn=texture(tNor,uv,uMip).xyz*2.-1.;vec3 T,B;base(N,vP,uv,T,B);N=normalize(N*max(cn.z,.05)+(T*cn.x-B*cn.y)*uEsc.z);
#endif
  vec3 q=texture(tOrm,uv,uMip).rgb;rug*=q.g;met*=q.b;oc*=mix(1.,q.r,uEsc.w);}
 else if(uTex==3){alb*=texture(tAlb,uv,uMip).rgb;}
#endif
#ifndef LM
 if(uM2.x>0.){float k=smoothstep(uM2.x+.004,uM2.x-.004,vPl.y);if(k>.5){qd=uDet2;}}
#endif
#ifdef FERVE
 if(uFv>.01&&uFe>0.){vec2 q=vPl.xz*uFe,c0=floor(q),g=vec2(0.);float br=0.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c=c0+vec2(i,j);float h=h21(c+3.),t=uT*(.8+h*1.2)+h*17.,ph=fract(t),ce=floor(t);if(h21(c+ce*1.7)>uFv*.8)continue;vec2 o=c+.5+.7*(vec2(h21(c+ce+3.1),h21(c+ce+9.7))-.5);float R=(.16+.40*h21(c+ce+5.5))*sqrt(ph);vec2 d=q-o;float l=length(d);if(ph<.88){if(l<R){float k=l/R;g+=d/R*k*1.5;br=max(br,smoothstep(.78,1.,k));}}else{float r=R*(1.+(ph-.88)*8.);g+=d/max(l,.01)*exp(-pow((l-r)*13.,2.))*.8*(1.-(ph-.88)*8.);}}N=normalize(N+mat3(modelMatrix)*vec3(g.x,0.,g.y)*uFv);alb=mix(alb,alb*1.7+.05,br*.6*uFv);}
#endif
 // Sem deslocar a cor escolhida nem tingir a luz rebatida.
#if RAP==1
 /* sem placa de vídeo: a trama vem de uma leitura só, no eixo principal da peça */
 if(uTex==5){vec3 a=abs(vNl);vec2 q=(a.y>=a.x&&a.y>=a.z?vPl.xz:a.x>a.z?vPl.zy:vPl.xy)/uTrama.x;if((uM2.y>.5)!=(uM2.z>.5)&&a.y<max(a.x,a.z))q=q.yx;else if(uM2.z>.5&&uM2.y<.5)q=q.yx;float b=dot(texture(tAlb,q).rgb,vec3(.2126,.7152,.0722));alb*=1.+clamp((b/uTrama.y-1.)*uTrama.z,-.38,.38);}
#else
 if(uTex==5&&uDetOn>.5&&uPasse==0&&length(fwidth(vPl))<uTrama.x*.09&&textureSize(tNor,0).x>1){
   vec3 dp;
   vec4 f=trm(vec4(-1.,uTrama.x,0.,0.),vPl,normalize(vNl),dp);
   dp=mat3(modelMatrix)*dp;
   N=normalize(N+(dp-N*dot(dp,N))*uTrama.w);
   alb*=1.+clamp((f.b/uTrama.y-1.)*uTrama.z,-.38,.38);
   rug=clamp(rug+(f.a-uEsc.w)*uEsc.z,.03,1.);
 }
#endif
#if RAP!=1
 // detalhe macro
 if(uDetOn>.5&&qd.y>0.&&uPasse==0){vec3 dn;vec3 pl=vPl,nl=normalize(vNl);
#ifdef LM
  pl=vP;nl=N0;
#endif
  /* de longe a trama já é uma cor só: lê a média pronta em vez de três fotos borradas */vec4 t;if(length(fwidth(pl))*exp2(uMip)>qd.y*.3){t=textureLod(tDet,vec3(.5,.5,qd.x),12.);dn=vec3(0.);}else t=dtl(qd,pl,nl,dn);
#ifndef LM
  dn=mat3(modelMatrix)*dn;
#endif
  dn-=N*dot(dn,N);N=normalize(N+dn*qd.z);alb*=mix(1.,t.b*1.25,qd.w);oc*=mix(1.,min(1.,t.b*1.2),qd.w*.5);rug=clamp(rug+(t.a-.5)*.55*qd.w,.03,1.);}
 // sujeira por causa: rodapé, pó em cima
 float mancha=ruido(vP*vec3(2.3,3.1,2.3));if(uSuj>0.&&uPasse==0){float pe_=1.-smoothstep(0.,.28,vP.y);alb*=1.-uSuj*(.10*pe_*mancha+.10*(mancha-.5));/* brilho nunca é igual na peça inteira: manchas largas de uso e limpeza, mais finas por cima */rug*=1.+uSuj*(.42*(ruido(vP*vec3(3.1,2.3,3.1)+9.)-.5)+.22*(ruido(vP*13.+4.)-.5));float po=smoothstep(.75,1.,N0.y)*uSuj*(.35+.65*ruido(vP*21.));rug=mix(rug,min(1.,rug+.22),po*.55);rug=clamp(rug+(ruido(vP*7.)-.5)*.10*uSuj,.03,1.);}
#endif
#if (defined(LM)||defined(ESCOA))&&RAP!=1
 {float px_=length(fwidth(vP));if(uMo.z+uMo.w>.002&&uPasse==0){vec2 e2=max(uMoB.xy-vP.xz,vP.xz-uMoB.zw);float fo=max(e2.x,e2.y),w=0.;
  if(N0.y>.7&&vP.y<.25){float n=ruido(vec3(vP.xz*8.,1.))*.62+ruido(vec3(vP.xz*29.,4.))*.38;if(fo<.0)w=smoothstep(n*.8,n*.8+.2,uMo.z);else{/* poça e pingos espalhados do lado de fora */float al=fo-uMo.w*(.50*n-.06);w=smoothstep(.03,-.03,al)*smoothstep(0.,.15,uMo.w);vec2 q=vP.xz/.034,c=floor(q);float h=h21(c);vec2 o=c+.5+.5*(vec2(h21(c+3.),h21(c+7.))-.5);if(h<uMo.w*.62*exp(-fo*2.6))w=max(w,smoothstep(.12+.22*h21(c+11.),.05+.2*h21(c+11.),length(q-o)));}
   vec3 dN_=vec3(0.);if(uMoC.z>.01&&fo<0.){vec2 q=vP.xz*17.,c0=floor(q),g=vec2(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c=c0+vec2(i,j);float h=h21(c+3.),t=uT*(1.6+h)+h*17.,ph=fract(t),ce=floor(t);vec2 o=c+.5+.8*(vec2(h21(c+ce+3.1),h21(c+ce+9.7))-.5),d=q-o;float l=length(d);if(distance(o/17.,uMoC.xy)<.19)g+=d/max(l,.02)*sin((l-ph*1.15)*22.)*exp(-pow((l-ph*1.15)*6.,2.))*(1.-ph);}dN_=vec3(g.x,0.,g.y)*.38*w*uMoC.z;}
   /* lâmina de água correndo para o ralo: mexe no reflexo, junta luz em riscos no fundo e leva espuma */float esp=0.;if(uRalo.w>.01&&fo<0.){float e=max(.0035,px_*1.5),h0=lamina(vP.xz),hx=lamina(vP.xz+vec2(e,0.)),hz=lamina(vP.xz+vec2(0.,e)),pe=1.-smoothstep(.008,.03,px_);vec2 g=vec2(hx-h0,hz-h0)/e*.011*uRalo.w*pe;g*=min(1.,.55/max(length(g),1e-3));dN_-=vec3(g.x,0.,g.y);float d=distance(vP.xz,uRalo.xy);float ca_=1.-abs(ruido(vec3(vP.xz*13.+g*1.5,uMoC.w*1.1))*2.-1.);alb*=1.+(pow(ca_,7.)*.24+smoothstep(-.1,.5,h0)*.16-.10)*uRalo.w*pe*w;
    float b=ruido(vec3(vP.xz*210.,uMoC.w*2.3))*.7+ruido(vec3(vP.xz*60.,uMoC.w*1.3))*.3,z=max(exp(-pow((d-.085)*22.,2.)),uMoC.z*exp(-pow(distance(vP.xz,uMoC.xy)*7.5,2.))*.8);esp=smoothstep(.80-.24*z,.90-.10*z,b)*smoothstep(.08,.5,z)*uRalo.w*pe;}
   alb*=mix(1.,.58,w);alb=mix(alb,vec3(.80),esp*.38);rug=mix(rug,.045+.30*esp,w);f0=mix(f0,.035,w);N=normalize(mix(N,N0,w*.86)+dN_);}
  else if(abs(N0.y)<.3&&fo<.05&&vP.y<2.05){/* parede do box: véu que escorre, gotas presas de vários tamanhos e gotas pesadas que descem deixando rastro */float u=vP.x+vP.z,di=distance(vP.xz,uMoC.xy),fz=exp(-max(0.,di-.18)*3.2)*uMo.z,baixo=smoothstep(.75,.05,vP.y),alt=smoothstep(2.02,1.45,vP.y),f2=fz*max(alt*.75,baixo);
   float s=ruido(vec3(u*46.+.5*sin(vP.y*7.),vP.y*1.6+uMoC.w*.55,2.));w=smoothstep(.66-.34*f2,.84,s)*min(1.,f2*1.5);vec3 T=vec3(-N0.z,0.,N0.x);T*=sign(T.x+T.z);vec2 g=vec2(0.);float cb=0.;
   for(int k=0;k<2;k++){float sz=k==0?.0105:.0050,ve=1.-smoothstep(.16,.42,px_/sz);if(ve<=0.)continue;vec2 q=vec2(u,vP.y)/sz,c=floor(q);vec2 o=c+.5+.5*(vec2(h21(c+5.),h21(c+9.))-.5);float hr=h21(c+2.);vec2 d=(q-o)/(.09+.25*hr*hr);d.y=d.y*.80-.12*d.x*d.x;float l=dot(d,d);if(h21(c+float(k)*31.)<f2*(k==0?.42:.60)&&l<1.){g=d*ve;cb=max(cb,(1.-smoothstep(.70,1.,l))*ve);}}
   for(int k=0;k<3;k++){float fk=float(k),wd=.047+.021*fk,id=floor(u/wd+fk*.37),h=h21(vec2(id,fk*7.+1.)),ve=1.-smoothstep(.0012,.0034,px_);if(h>f2*1.05||ve<=0.)continue;float h2=h21(vec2(id,fk*3.+5.)),t=uMoC.w*(.10+.26*h2)+h*9.;t+=.05*sin(t*10.);float yc=1.85-mod(t,2.1),xc=(id-fk*.37+.5+.5*(h2-.5))*wd+.0055*sin(vP.y*(12.+8.*h)+h*40.)+.0016*sin(vP.y*55.+h2*9.),dx=u-xc,dy=vP.y-yc;vec2 d=vec2(dx/.0030,dy/(dy>0.?.0068:.0036));float l=dot(d,d);if(l<1.){g=d*ve;cb=max(cb,(1.-smoothstep(.75,1.,l))*ve);}else if(dy>0.){float la=.0019*(1.-smoothstep(.08,.6,dy))+.0004,x=(1.-smoothstep(.5,1.,abs(dx)/la))*(1.-smoothstep(.35,.8,dy))*ve;if(x>w){w=x;if(cb<.01)g.x=dx/la*.35*x;}}}
   /* a gota é transparente: a borda de cima escurece, a de baixo junta a luz */alb*=mix(1.,.86,w);alb*=1.+cb*(-g.y*.34-.06);N=normalize(mix(N,N0,max(w,cb)*.8)+(T*g.x+vec3(0.,g.y,0.))*.62*max(cb,step(.001,w)*.6));w=max(w,cb);rug=mix(rug,.05,w);f0=mix(f0,.035,w);}}}
#endif
#ifdef MOLHA
 float cob=0.;if(uMo.x+uMo.y>.002&&uPasse==0&&dot(normalize(vN).xz,uMoC.xy-vP.xz)>0.){bool lz=abs(vNl.x)>abs(vNl.z);vec2 q=vec2(lz?vPl.z:vPl.x,vPl.y),g=vec2(0.);float tr=0.,al=mix(.30,1.,smoothstep(1.85,1.05,q.y)),pq=length(fwidth(q));
  for(int e=0;e<2;e++){float s=e==0?.0125:.0058,ve=1.-smoothstep(.15,.40,pq/s);if(ve<=0.)continue;vec2 c0=floor(q/s);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c=c0+vec2(i,j);if(h21(c+float(e)*31.)>uMo.y*.44*al)continue;vec2 o=(c+.5+.7*(vec2(h21(c+5.),h21(c+9.))-.5))*s;vec2 d=(q-o)/(s*(.15+.29*h21(c+2.3)));d.y=d.y*.84-.10*d.x*d.x;float l=dot(d,d);if(l<1.){g=d*ve;cob=max(cob,(1.-smoothstep(.72,1.,l))*ve);}}}
  /* gotas que juntam peso e descem, deixando rastro limpo */for(int k=0;k<3&&pq<.004;k++){float fk=float(k),w=.052+.023*fk,id=floor(q.x/w+fk*.37),h=h21(vec2(id,fk*7.+1.));if(h>uMo.y*.85)continue;float h2=h21(vec2(id,fk*3.+5.)),t=uMoC.w*(.07+.20*h2)+h*9.;t+=.045*sin(t*11.);float yc=1.90-mod(t,2.3),xc=(id-fk*.37+.5+.5*(h2-.5))*w+.0050*sin(q.y*(13.+9.*h)+h*40.)+.0016*sin(q.y*57.+h2*9.),dx=q.x-xc,dy=q.y-yc;vec2 d=vec2(dx/.0033,dy/(dy>0.?.0066:.0040));float l=dot(d,d);if(l<1.){g=d;cob=max(cob,1.-smoothstep(.75,1.,l));}else if(dy>0.){float la=.0021*(1.-smoothstep(.10,.75,dy))+.0004,f=abs(dx)/la;float x=(1.-smoothstep(.6,1.,f))*(1.-smoothstep(.45,.95,dy));if(x>tr){tr=x;if(cob<.01&&dy<.35){g.x=dx/la*.55;}}}}
  float n=ruido(vec3(q*5.,3.))*.7+ruido(vec3(q*23.,8.))*.3+.25*smoothstep(1.2,.1,q.y),ne=smoothstep(n*.62,n*.62+.38,uMo.x)*(1.-cob)*(1.-tr*.93);vec3 T=mat3(modelMatrix)*(lz?vec3(0.,0.,1.):vec3(1.,0.,0.));
  float m=max(cob,tr*.35);if(m>0.)N=normalize(N*sqrt(max(.06,1.-dot(g,g)))+(T*g.x+vec3(0.,g.y,0.))*.95*step(.001,m));alb=mix(alb,vec3(.93,.95,.96),ne);rug=mix(rug,.85,ne);opa=mix(opa,.84,ne);opa=mix(opa,.52,cob);cob=max(cob,tr*.22);}
#endif
 // luz do atlas
 vec3 E;vec3 D;float fdir;
#ifdef LM
 
#if RAP==1
 {vec2 q=clamp(vLm,(uLs.xy+.5)/uTam,(uLs.zw+.5)/uTam);vec4 e=textureLod(tE,q,0.);E=e.rgb;fdir=e.a;D=N0;}
#else
 {vec4 e=macia(tE,vLm);E=e.rgb;fdir=e.a;D=macia(tD,vLm).xyz;}
#endif

#else
 E=max(vE.rgb,0.);fdir=vE.a;D=vD;
#endif
 // luz da tela, separada: a cor do vídeo entra só na composição
 vec4 E6=vec4(0.);vec3 D6=vec3(0.);if(uR6>.5){
#ifdef LM
 E6=max(macia(tE6,vLm),0.);D6=macia(tD6,vLm).xyz;
#else
 E6=max(vE6,0.);D6=vD6;
#endif
 }
#if defined(DUPLA)&&!defined(TUFO)
 if(!gl_FrontFacing){E*=.82;E6.rgb*=.82;}
#endif
#ifdef TECIDO
 {float k=clamp(vCl,0.,1.);vec3 kk=mix(vec3(k),pow(vec3(k),max(vec3(1.)-alb*.75,vec3(.2))),.6);E*=kk;E6.rgb*=kk;}/* dobra funda escurece menos em pano claro (a luz rebate entre as dobras) */
#endif
 float dl=length(D);vec3 Ld=dl>1e-3?D/dl:N0;float foco=clamp((dl-.45)*1.9,0.,1.);
 vec3 Ng=N0;
#ifndef LM
 Ng=normalize(vNg);
#if defined(DUPLA)&&!defined(TUFO)
 if(!gl_FrontFacing)Ng=-Ng;
#endif
#endif
 float e0=mix(1.,max(dot(Ng,Ld),.12),foco),e1=mix(.5+.5*dot(N,Ng),max(dot(N,Ld),0.),foco);float rz=clamp(e1/e0,.12,2.4);
 rug=clamp(rug,.03,1.);
#if RAP==1
 float vr=0.;
#else
 vec3 dN=dFdx(N),dM=dFdy(N);float vr=min(.25,.5*(dot(dN,dN)+dot(dM,dM)));
#endif
 float r2=min(1.,sqrt(rug*rug*rug*rug+vr));float rr=sqrt(sqrt(r2*r2));rr=max(rug,sqrt(r2));
 float nv=clamp(abs(dot(N,V)),.02,1.);vec3 F0=mix(vec3(f0),alb,met);vec3 kS=EnvB(F0,rr,nv);
 vec3 dif=E*rz*alb*(1.-met)*(1.-kS)*.31830989*oc;
 // Metal escovado: reflexão alongada na direção transversal aos riscos.
 vec3 Ns=N;
 if(qd.x==4. && qd.y>0. && met>.5){
   vec3 eixo=mat3(modelMatrix)*(uM2.y>.5?vec3(1.,0.,0.):vec3(0.,1.,0.));
   vec3 b=eixo-N*dot(eixo,N);
   Ns=normalize(N+b*dot(b,V)*(.45*rr));
 }
 vec3 R=reflect(-V,Ns);R=normalize(mix(R,N,rr*rr*rr*.5));vec3 spec;
 float lE=dot(E,vec3(.2126,.7152,.0722));
 if(uPasse==0||met>.5){vec3 cg=cubo(vP,R,rr);
#if defined(PLANAR)&&RAP!=1
  {vec2 s=gl_FragCoord.xy/uRes;s.y=1.-s.y;vec3 du=N-N0;s+=vec2(du.x,-du.z)*.05;vec4 q0=textureLod(tPla,s,1.);float hh=clamp(q0.a,0.,3.);float cone=rr*rr*hh*1.6+rr*.02;float lod=clamp(log2(cone*uRes.y*.35/max(distance(vP,cameraPosition),.3)+1.),0.,6.);vec3 pl=vec3(0.);float a0=6.28*h21(gl_FragCoord.xy+fract(uT)*61.);float rk=exp2(lod)*.8;for(int i=0;i<4;i++){float a=a0+float(i)*1.5708;pl+=textureLod(tPla,s+vec2(cos(a),sin(a))*rk/uRes*(.5+.5*float(i&1)),max(lod-.6,0.)).rgb;}cg=mix(pl*.25,cg,smoothstep(.45,.75,rr));}
#endif
#ifdef ESPELHO
  {vec2 s=gl_FragCoord.xy/uRes;s.y=1.-s.y;vec3 du=N-N0;s+=vec2(du.x+du.z,du.y)*.03;cg=mix(cg,textureLod(tEsp,s,0.).rgb,uPasse==0?uBri:0.);}
#endif
#if !defined(PLANAR)&&!defined(ESPELHO)&&RAP==0
  if(uSSR>.5&&uPasse==0&&rr<.5){vec4 h=raioTela(vP,N0,R,rr);cg=mix(cg,h.rgb,h.a*(1.-smoothstep(.36,.5,rr)));}
#endif
  // onde a superfície é fosca, o brilho vem da luz local (coerente com a sombra); onde é lisa, do reflexo
  vec3 eR=E*mix(1.,mix(.5+.5*dot(R,N0),max(dot(R,Ld),0.)*2.,foco),.7)*.31830989;float md=smoothstep(.32,.8,rr);float oS=mix(1.,clamp(lE/max(uEm,.02),0.,1.),smoothstep(.12,.6,rr)*.85);
  // brilho das lâmpadas em superfícies meio-foscas
  float a2=rr*rr;a2*=a2;vec3 H=normalize(Ld+V);float nh=max(dot(N,H),0.);float dg=a2/(3.14159*pow(nh*nh*(a2-1.)+1.,2.)+1e-5);float lob=min(dg,24.)*max(dot(N,Ld),0.)*foco*fdir;spec=kS*(mix(cg*oS,eR,md))+F0*lob*E*.10*smoothstep(.25,.5,rr);spec*=mix(1.,oc,.6);
 }else spec=kS*E*.31830989;
 // A penugem devolve um pouco da luz mesmo nos tecidos de cor escura.
 vec3 fibra=vec3(0.);
 if(uPelo>0.){
   vec3 tom=mix(alb,sqrt(max(alb,vec3(0.))),.48);
   fibra=mix(tom,vec3(dot(tom,vec3(.333))),.4)*pow(1.-nv,3.)*uPelo*.31830989*1.9;
 }
 vec3 pelo=E*rz*fibra;
 vec3 c=dif+spec+pelo;
 if(uR6>.5&&(uPasse==0||uPasse==3)){float l6=length(D6);vec3 L6=l6>1e-3?D6/l6:N0;float f6=clamp((l6-.45)*1.9,0.,1.);float r6=clamp(mix(.5+.5*dot(N,Ng),max(dot(N,L6),0.),f6)/mix(1.,max(dot(Ng,L6),.12),f6),.12,2.4);
  vec3 c6=E6.rgb*r6*alb*(1.-met)*(1.-kS)*.31830989*oc;vec3 r_=E6.rgb*mix(1.,mix(.5+.5*dot(R,N0),max(dot(R,L6),0.)*2.,f6),.7)*.31830989;float ov=0.;
  float dn=dot(R,uTvN);if(uTvA>0.&&dn<-.02){float t=dot(uTvO-vP,uTvN)/dn;if(t>.02){vec3 q=vP+R*t-uTvO;float lu=length(uTvU),lv=length(uTvV);vec2 a=vec2(dot(q,uTvU)/lu,dot(q,uTvV)/lv),e=vec2(rr*rr*t*1.3+.004);vec2 k=smoothstep(-e,e,a)*(1.-smoothstep(vec2(lu,lv)-e,vec2(lu,lv)+e,a));ov=k.x*k.y*smoothstep(0.,.25,E6.a);}}
  c6+=kS*mix(ov*vec3(.62)+r_*.5,r_,smoothstep(.32,.8,rr))*mix(1.,oc,.6);
  c6+=E6.rgb*r6*fibra;
#ifdef ESPELHO
  {vec2 s=gl_FragCoord.xy/uRes;s.y=1.-s.y;c6=mix(c6,kS*textureLod(tEsp6,s,0.).rgb,uPasse==0?uBri:0.);}
#endif
  o1=vec4(min(c6,vec3(60.)),1.);}
#ifdef LAMPADA
 /* luz de dentro do aparelho (forno, geladeira, micro-ondas): perto, quente ou fria, só ali */if(abs(uLamp.w)>.001){/* w negativo: posição já no mundo, para o que gira com a porta */vec3 lw=(uLamp.w<0.?uLamp.xyz:(modelMatrix*vec4(uLamp.xyz,1.)).xyz)-vP;float d2=dot(lw,lw);vec3 l=lw/sqrt(d2);float nl=dot(N,l)*.75+.25;vec3 h=normalize(l+V);float sp=pow(max(dot(N,h),0.),mix(120.,8.,rr))*(1.-rr)*.8;c+=(alb*(1.-met*.6)*max(nl,0.)+sp*vec3(F0+.02)*4.)*uLampC*abs(uLamp.w)*3.4/(d2*22.+.25)*oc;/* a luz bate no forro branco e volta por todos os lados: produto nenhum fica com um lado preto */c+=alb*(1.-met*.5)*(.30+.12*N.y)*uLampC*abs(uLamp.w)/(1.+d2*5.)*oc;}
#endif
#ifdef LUZ
 {vec3 q=emi*uLig;/* corpo translúcido com desenho (a lua): a luz de dentro sai mais forte onde a casca é clara */if(uTex==1)q*=alb*alb*1.5;/* fita de LED com efeito: o brilho dela vai junto com a luz que pulsa */if(uViv!=6&&uEg>=0&&uEg==uViv&&uR6>.5&&(uPasse==0||uPasse==3)){o1=vec4(min(o1.rgb+q,vec3(60.)),1.);q=vec3(0.);}else if(uEg>=0)q*=uG[uEg];/* a imagem da tela entra na composição, sempre nítida */
#if RAP>0
 if(uTex==4)q=texture(tEmi,vUv).rgb*emi*uLig*textureLod(tOlho,vec2(.5),0.).g;
#else
 if(uTex==4)q=vec3(0.);
#endif
 c+=q;}
#endif
 float mk=1.;if(dot(emi,vec3(1.))>0.)mk=0.;
 c+=brilhoF*vec3(1.,.82,.55)*uEm*.9;
 if(uSel>0.&&uPasse==0)c+=uSel*uEm*(.10+1.1*pow(1.-nv,2.5))*vec3(1.,.82,.62);
#ifdef ESPELHO
 if(uMo.x>.002&&uPasse==0){float n=ruido(vec3(vP.xy*5.,vP.z*5.))*.7+ruido(vec3(vP*21.))*.3+.22*smoothstep(1.75,1.2,vP.y);c=mix(c,E*.27,smoothstep(n*.62,n*.62+.38,uMo.x)*.94);}
#endif
#ifdef VIDRO
#ifdef MOLHA
 spec+=cubo(vP,refract(-V,N,.76),.03)*cob*.50;
#endif
 /* espessura: de lado a luz atravessa mais vidro. A borda fica mais densa, puxa a cor da massa e mostra o ambiente dobrado */float bd=0.;
#ifdef GROSSO
 bd=(1.-exp(-(1./max(nv,.10)-1.)*.5))*min(1.,uOp*3.5+.15)*smoothstep(2.,8.,length(fwidth(vN))/max(length(fwidth(vP)),1e-6));/* só em vidro curvo: chapa plana de lado continua transparente */vec3 rgv=cubo(vP,refract(-V,N,.66),.03)*mix(vec3(1.),uCor,.8);spec+=rgv*bd*.86;opa*=1.-bd;
#endif
 float fr=mix(.04,1.,pow(1.-nv,5.));c=spec+dif*opa+emi*uLig*(uEg>=0?uG[uEg]:vec3(1.));opa=clamp(opa+fr*.9+bd,0.,1.);o0=vec4(c,opa);o1=vec4(o1.rgb*opa,opa);return;
#endif
#ifdef FOLHA
 if(opa<.5)discard;
#endif
 /* raio-X: parede translúcida de verdade, sem pontilhado */if(uDit>0.){float q=1.-uDit;o0=vec4(min(c,vec3(60.))*q,q);o1=vec4(o1.rgb*q,q);return;}
 if(uPasse==2){o0=vec4(min(c,vec3(60.)),max(dot(vP,uPlano.xyz)+uPlano.w,0.));return;}
 o0=vec4(min(c,vec3(200.)),uPasse==1?1.:uPasse==3?distance(vP,cameraPosition):mGua>1.5?7.+clamp(mk,0.,1.):mGua>0.?5.+mGua:mk);}`;
var lin = (c) => {
  if (Array.isArray(c)) return new Vector3(...c);
  const k = new Color(c);
  return new Vector3(k.r, k.g, k.b);
};
var linear = (c) => {
  const v = lin(c);
  return [v.x, v.y, v.z];
};
var um = (() => {
  const t = (a) => {
    const x = new DataTexture(new Uint8Array(a), 1, 1);
    x.needsUpdate = true;
    return x;
  };
  return { b: t([255, 255, 255, 255]), n: t([128, 128, 255, 255]), o: t([255, 255, 255, 255]) };
})();
var tCache = /* @__PURE__ */ new Map();
var baseTex = "tex/";
var pacs = /* @__PURE__ */ new Map();
var imagem = async (nome) => {
  nome = globalThis.CASA?.iguais?.[nome] || nome;
  const g = globalThis.CASA?.pacotes?.[nome];
  if (!g) {
    const r = await fetch(baseTex + nome + ".webp");
    if (!r.ok) throw new Error(nome);
    return r.blob();
  }
  if (typeof g === "string") {
    if (!pacs.has(g)) {
      const p = fetch(baseTex + g + ".json").then((r) => {
        if (!r.ok) throw new Error(g);
        return r.json();
      });
      p.catch(() => pacs.delete(g));
      pacs.set(g, p);
    }
    const s = (await pacs.get(g))[nome];
    return new Blob([Uint8Array.from(atob(s), (c) => c.charCodeAt(0))], { type: "image/webp" });
  }
  if (!pacs.has(g[0])) {
    const p = fetch(baseTex + g[0]).then((r) => {
      if (!r.ok) throw new Error(g[0]);
      return r.blob();
    });
    p.catch(() => pacs.delete(g[0]));
    pacs.set(g[0], p);
  }
  return (await pacs.get(g[0])).slice(g[1], g[1] + g[2], "image/webp");
};
function textura(nome, srgb) {
  const k = nome + (srgb ? "s" : "");
  if (tCache.has(k)) {
    const t2 = tCache.get(k);
    t2.casa = performance.now();
    return t2;
  }
  const t = new Texture();
  t.casa = performance.now();
  t.wrapS = t.wrapT = RepeatWrapping;
  t.flipY = false;
  t.minFilter = LinearMipmapLinearFilter;
  t.anisotropy = Math.min(16, globalThis.ANISO || 16);
  t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
  t.le = () => {
    t.pronto = imagem(nome).then(async (b) => {
      if (await compacta.poe(t, b, { cor: srgb, relevo: !srgb })) {
        chegou.push(t);
        aviso.f?.();
        return;
      }
      return createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    }).then((b) => {
      if (!b) return;
      t.image = b;
      t.needsUpdate = true;
      chegou.push(t);
      t.onUpdate = () => {
        t.onUpdate = null;
        const m = { width: b.width, height: b.height };
        t.image = m;
        setTimeout(() => b.close(), 0);
      };
      aviso.f?.();
    }).catch((e) => console.warn("textura", nome, e.message));
    const q = t.pronto;
    pendT.add(q);
    q.finally(() => pendT.delete(q));
  };
  t.le();
  tCache.set(k, t);
  return t;
}
function releTexturas() {
  for (const [k, t] of [...tCache]) if (!t.onUpdate) {
    t.version = 0;
    t.image = null;
    t.le();
  }
}
function limpaTexturas(usadas, idade = 45e3) {
  const n = performance.now();
  let q = 0;
  for (const [k, t] of tCache) if (!usadas.has(t) && t.image?.width && !pendT.has(t.pronto) && n - t.casa > idade) {
    tCache.delete(k);
    t.dispose();
    if (++q >= 12) break;
  }
  return q;
}
var pendT = /* @__PURE__ */ new Set();
var chegou = [];
var aviso = { f: null };
async function texturasProntas(ms = 2500) {
  if (compacta.on) ms = Math.max(ms, 12e3);
  const t0 = performance.now();
  while (pendT.size && performance.now() - t0 < ms) await Promise.race([Promise.allSettled([...pendT]), new Promise((k) => setTimeout(k, Math.max(1, ms - (performance.now() - t0))))]);
}
var nMat = 0;
function fisico(o) {
  if (o.emi || o.vidro || o.fogo || o.chuva || o.pula || o.espelho) return o;
  const q = { ...o }, c = linear(o.cor ?? "#ffffff"), y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2], mapa = o.tex || o.abo || o.piso;
  let k = 1, som = 0;
  if (o.met > 0.05 && o.met < 0.8) {
    if (o.met >= 0.5) {
      q.met = 1;
      k = 1.5;
    } else {
      q.met = 0;
      q.f0 = Math.max(o.f0 ?? 0.04, 0.07);
    }
  }
  if (!(q.met > 0.5) && !mapa && o.cor) {
    if (y > 0.8) k = 0.8 / y;
    else if (y < 0.012) som = 0.012 - y;
  }
  if (k !== 1 || som) {
    const v = c.map((x) => Math.min(1, x * k + som));
    q.cor = v;
  }
  if (!mapa && !q.det && !(q.met > 0.5) && q.rug >= 0.4 && q.rug <= 0.62) {
    q.det = "plastico";
    q.detE = 0.012;
    q.detA = 0.3;
  }
  return q;
}
var TRAMA = {
  // plástico, polido e pintura ficam de fora: nada se via e o desenho custava 60% mais
  tela: ["linho", 0.18, 0.605, 0.8, 1.1, 0.7, 0.66],
  linho: ["la", 0.26, 0.575, 0.7, 1.25, 0.8, 0.631],
  veludo: ["veludo", 0.42, 0.572, 1.1, 1, 0.8, 0.725],
  laco: ["la", 0.18, 0.575, 0.85, 1.4, 0.7, 0.631],
  pelo: ["la", 0.35, 0.575, 0.28, 0.5, 0.4, 0.631],
  couro: ["couro", 0.3, 0.514, 0.58, 0.9, 0.9, 0.663],
  madeira: ["carv", 0.82, 0.206, 0.6, 0.45, 0.35, 0.733],
  escovado: ["metal", 0.32, 0.712, 0.45, 0.9, 1.2, 0.47],
  cimento: ["reboco", 0.86, 0.487, 0.64, 1, 0.9, 0.907]
};
function trama(o) {
  if (o.tex || o.abo || o.mapa || o.tela || o.foto || o.emi || o.espelho || o.vidro || o.piso || o.fogo || o.folha || o.chuva || o.pula || o.pernas || o.detA === 0) return;
  if (o.det) return TRAMA[o.det];
  if (o.met > 0.5 && o.rug >= 0.32 && o.cor && o.suj !== 0 && o.op == null) return TRAMA.escovado;
}
function material(o = {}, lm = false) {
  o = fisico(o);
  const d = {};
  if (lm) d.LM = 1;
  if (o.piso) d.PISO = 1;
  if (o.piso && o.piso.parede) d.PARDE = 1;
  if (o.planar) d.PLANAR = 1;
  if (o.espelho) d.ESPELHO = 1;
  if (o.dupla) d.DUPLA = 1;
  if (o.tufo) d.TUFO = 1;
  if (o.vidro) d.VIDRO = 1;
  if (o.vidro && !o.fino && !o.molha && (o.op ?? 1) < 0.5 && (o.rug ?? 1) <= 0.12) d.GROSSO = 1;
  if (o.folha) d.FOLHA = 1;
  if (o.vento) d.VENTO = 1;
  if (o.sopro) d.SOPRO = 1;
  if (o.fogo) d.FOGO = o.fogo;
  if (o.ferve != null) d.FERVE = 1;
  if (o.lampada) d.LAMPADA = 1;
  if (o.molha) d.MOLHA = 1;
  if (o.chuva) d.CHUVA = 1;
  if (o.pula) d.PULA = 1;
  if (o.escoa) d.ESCOA = 1;
  if (o.tecido) d.TECIDO = 1;
  if (o.foto) d.FOTO = 1;
  if (o.emi || o.tela) d.LUZ = 1;
  const det = (n, e = o.detE, f = o.detN, a = o.detA) => {
    if (!n) return new Vector4(0, 0, 0, 0);
    const p = PAD[n];
    return new Vector4(DET[n], e ?? p[0], (f ?? 1) * p[1], (a ?? 1) * p[2]);
  };
  const u = { ...G, tAlb: { value: um.b }, tNor: { value: um.n }, tOrm: { value: um.o }, tEmi: { value: um.b }, uCor: { value: lin(o.cor ?? "#ffffff") }, uCor2: { value: lin(o.cor2 ?? "#ffffff") }, uRug: { value: o.rug ?? (o.tex || o.abo ? 1 : 0.5) }, uMet: { value: o.met ?? 0 }, uF0: { value: o.f0 ?? 0.04 }, uPelo: { value: o.pelo ?? 0 }, uOp: { value: o.op ?? 1 }, uSel: { value: 0 }, uLs: { value: new Vector4() }, uLig: { value: 1 }, uDit: { value: 0 }, uBri: { value: o.espelho ? 1 : 0 }, uSuj: { value: o.suj ?? 1 }, uEmi: { value: o.emi ? lin(o.emi).multiplyScalar(o.emiI ?? 1) : new Vector3() }, uEg: { value: o.grupo ?? -1 }, uTex: { value: 0 }, uEsc: { value: new Vector4(...o.esc ?? [1, 1], o.nor ?? 1, o.giro ? 1 : 0) }, uDet: { value: det(o.det) }, uDet2: { value: det(o.pernas?.det, void 0, void 0, void 0) }, uM2: { value: new Vector4(o.pernas?.y ?? 0, o.veio === "y" ? 1 : 0, 0, 0) }, uCorte: { value: new Vector4(0, 0, 0.05, 1) }, uCorteP: { value: new Vector4() }, uR0: { value: 0 }, uMov: { value: 0 }, uLm: { value: new Vector2() } };
  const camada = trama(o);
  u.uTrama = { value: new Vector4() };
  if (camada) {
    const [nome, escala, media, contraste, relevo, ganho, mediaR] = camada;
    const k = Math.min(1, o.detA ?? 1);
    u.uM2.value.z = nome === "carv" ? 1 : 0;
    u.uTrama.value.set(escala, media, contraste * k, relevo * k);
    u.uEsc.value.set(1, 1, ganho * k, mediaR);
    u.tAlb.value = textura("f_" + nome + "_c", true);
    u.tNor.value = textura("f_" + nome + "_n");
    u.uTex.value = 5;
  }
  if (o.ferve != null) {
    u.uFv = { value: 0 };
    u.uFe = { value: o.ferve };
  }
  if (o.lampada) {
    const l = o.lampada;
    u.uLamp = { value: new Vector4(l[0], l[1], l[2], 0) };
    u.uLampC = { value: new Vector3(l[3], l[4], l[5]) };
  }
  if (o.sopro) u.uSopro = { value: new Vector3(...o.sopro) };
  if (o.vento) u.uVento = { value: new Vector4(...o.vento, 0) };
  if (o.tex) {
    u.tAlb.value = textura(o.tex + "_c", true);
    u.tNor.value = textura(o.tex + "_n");
    u.uTex.value = 1;
  }
  if (o.abo) {
    const a = o.abo;
    u.tAlb.value = a.alb || um.b;
    u.tNor.value = a.nor || um.n;
    u.tOrm.value = a.orm || um.o;
    u.uTex.value = 2;
    u.uEsc.value.w = o.ocl ?? 1;
    if (a.emi) u.tEmi.value = a.emi;
  }
  if (o.foto) {
    u.tAlb.value = textura(o.foto + "_c", true);
    u.uFotoC = { value: new Vector3(...o.centro) };
    u.uFotoA = { value: new Vector3(...[o.rumo, ...o.faixa].map((g) => g * Math.PI / 180)) };
  }
  if (o.mapa) {
    u.tAlb.value = o.mapa;
    u.uTex.value = 3;
  }
  if (o.tela) {
    u.tEmi.value = o.tela;
    u.uTex.value = 4;
  }
  if (o.piso) {
    const p = o.piso;
    u.uPiso = { value: new Vector4(p.l[0], p.l[1], p.o?.[0] ?? 0, p.o?.[1] ?? 0) };
    u.uRej = { value: new Vector4(p.rejunte ?? 2e-3, p.tipo ?? 0, o.nor ?? 1, p.varia ?? 0.06) };
    u.uRejC = { value: lin(p.cor ?? "#8a8680") };
    u.uEsc.value.z = p.pedra ?? 0;
  }
  const m = new RawShaderMaterial({ glslVersion: GLSL3, vertexShader: VS, fragmentShader: FS, uniforms: u, defines: d, side: o.dupla ? DoubleSide : FrontSide });
  if (o.dentro) {
    m.polygonOffset = true;
    m.polygonOffsetFactor = 2;
    m.polygonOffsetUnits = 4;
  }
  if (o.vidro) {
    m.transparent = true;
    m.depthWrite = false;
    m.blending = CustomBlending;
    m.blendSrc = OneFactor;
    m.blendDst = OneMinusSrcAlphaFactor;
    m.blendSrcAlpha = ZeroFactor;
    m.blendDstAlpha = OneFactor;
  }
  m.nome = "m" + nMat++;
  m.opc = o;
  m.lm = lm;
  return m;
}
var MEDIA = { cor_piso: [73, 53, 48], corredor_madeira: [91, 68, 61], flor: [229, 229, 229], flor2: [229, 229, 229], chapisco: [246, 246, 246], coz: [150, 135, 110], nogueira: [112, 74, 48], carvalho: [202, 169, 125], carvalho_claro: [218, 197, 163], preto: [35, 33, 32], freijo: [178, 132, 84], cinza: [164, 155, 145], imbuia: [72, 43, 28], calacatta: [230, 227, 224], nero: [29, 29, 31], verde: [29, 70, 54], travertino: [213, 194, 166], queimado: [159, 159, 158], piso_real: [203, 202, 198], mescla: [91, 90, 91], cama_dono: [176, 175, 156], leao: [41, 41, 41], azul_fun: [47, 65, 89], azul_dir: [47, 66, 90], lav_escura: [61, 63, 67], lav_mureta: [107, 104, 98], lav_telha: [213, 204, 184], azulejo: [224, 221, 219], concreto: [150, 146, 141], porc_cinza: [203, 199, 194], porc_bege: [222, 210, 192], granilite: [204, 198, 190] };
function corLuz(o) {
  const c = linear(o.cor ?? "#ffffff");
  if (o.tex) {
    const m = MEDIA[o.tex] || [128, 128, 128];
    for (let i = 0; i < 3; i++) c[i] *= Math.pow(m[i] / 255, 2.2);
  }
  const k = o.met > 0.5 ? 0.75 : 1;
  return c.map((x) => Math.min(0.88, Math.max(0.015, x * k)));
}
function translucida(m, v) {
  const u = m.uniforms;
  if (!u?.uDit || m.opc?.vidro) return;
  u.uDit.value = v;
  const t = v > 0;
  if (!!m.userData.trs === t) return;
  m.userData.trs = t;
  m.transparent = t;
  m.depthWrite = !t;
  m.blending = t ? CustomBlending : NoBlending;
  m.blendSrc = OneFactor;
  m.blendDst = OneMinusSrcAlphaFactor;
  m.blendSrcAlpha = ZeroFactor;
  m.blendDstAlpha = OneFactor;
}

export {
  compacta,
  G,
  FS,
  linear,
  imagem,
  releTexturas,
  limpaTexturas,
  chegou,
  aviso,
  texturasProntas,
  material,
  MEDIA,
  corLuz,
  translucida
};
