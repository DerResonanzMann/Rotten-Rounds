import * as T from './lib/three.module.min.js';
import * as L from './logik.js';
import * as Ton from './ton.js';
import * as Netz from './netz.js';
import * as Sp from './sprache.js';
const W=Sp.W,zahl=Sp.zahl;
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,K=Ton.k,TAU=Math.PI*2;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let guete=-1,strobo=!still;try{guete=+(localStorage.getItem('kurzschluss-grafik5')??-1);const q=localStorage.getItem('kurzschluss-strobo');if(q)strobo=q==='an'}catch{}
let club='techno',wahlTitel={techno:'kraftwerk',dnb:'acid',electro:'glitch',rap:'hardmode'};try{const w=JSON.parse(localStorage.getItem('kurzschluss-titel5')||'{}');for(const c in w)if(Ton.TITEL[w[c]]?.club===c)wahlTitel[c]=w[c];const q=localStorage.getItem('kurzschluss-club');if(L.CLUBS.includes(q))club=q}catch{}
const R=new T.WebGLRenderer({canvas:$('c'),antialias:false,alpha:false,stencil:false,powerPreference:'high-performance'});R.autoClear=false;R.outputColorSpace=T.LinearSRGBColorSpace;
const S=new T.Scene();S.background=new T.Color(0,0,0);const cam=new T.PerspectiveCamera(46,1,1,90),SS=new T.Scene();
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},zuf=(a,b)=>a+(b-a)*Math.random();
const lin=h=>new T.Color(h);

// ================= Clubs
const CLUB={
 techno:{name:'Bunker 9',art:'Berliner Techno',boss:'Der Türsteher',fig:'tuer',rim:'#ff3040',a:'#ff1426',b:'#dfe9ff',nass:.8,mass:3.6,hell:.85},
 dnb:{name:'Kellerloch',art:'Drum and Bass',boss:'Das Bassmonster',fig:'bass',rim:'#ff7a1f',a:'#5dff1c',b:'#ff7a12',nass:.35,mass:2.4,hell:1.5},
 electro:{name:'Voltage',art:'Industrial und Electro',boss:'Der Disco-Titan',fig:'disco',rim:'#a33cff',a:'#ff1f8e',b:'#1f9cff',nass:.55,mass:3.4,hell:2.6},
 rap:{name:'Block 13',art:'Rap und Hip-Hop',boss:'Big Boss',fig:'koenig',rim:'#8a3cff',a:'#ff9a12',b:'#8a3cff',nass:.65,mass:4.2,hell:2}};
const RAUSCH=(()=>{const d=new Uint8Array(64*64*4);for(let i=0;i<d.length;i++)d[i]=rnd()*255;const t=new T.DataTexture(d,64,64);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t})();
const punktTex=(r,g,b)=>{const t=new T.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t};


// ================= Licht, schlank gebaut fuers Handy:
//  * lmap: kleine Karte von oben, in die alle kleinen Lichter gezeichnet werden (ein Aufruf)
//  * smap: Schattenmaske von oben, je Farbkanal ein Scheinwerfer. Figuren werden dafuer platt auf den Boden projiziert.
//  * drei Hauptlichter: 0 Helmlampe, 1 Verfolger (die Zone), 2 Gegenlicht im Takt
const v4=n=>Array.from({length:n},()=>new T.Vector4()),RT={depthBuffer:false,stencilBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter};
// Die Lichtkarte rechnet mit halber Fliesskomma-Genauigkeit: keine Stufen, kein sichtbarer Rand. bkarte = dasselbe Licht weit verteilt (vom Raum zurueckgeworfen).
const HF=R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'),KS=HF?1:4,RTH={...RT,type:HF?T.HalfFloatType:T.UnsignedByteType};
const LK=36,lkarte=new T.WebGLRenderTarget(192,192,RTH),bk1=new T.WebGLRenderTarget(48,48,RTH),bk2=new T.WebGLRenderTarget(48,48,RTH),maske=new T.WebGLRenderTarget(512,512,{...RT,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),NF=18;
const U={rausch:{value:RAUSCH},zeit:{value:0},held:{value:new T.Vector4(0,1.5,0,1)},heldF:{value:lin('#58c8ff')},heldN:{value:v4(4)},blitzL:{value:0},bass:{value:0},hoehe:{value:0},stil:{value:0},rim:{value:lin('#7a3cff')},neonA:{value:lin('#ff2f93')},neonB:{value:lin('#2fb8ff')},
 kp:{value:v4(3)},kd:{value:v4(3)},kc:{value:v4(3)},lmap:{value:lkarte.texture},bmap:{value:bk2.texture},smap:{value:maske.texture},lmo:{value:new T.Vector3(0,-2,1/LK)},
 bodD:{value:punktTex(60,60,60)},bodN:{value:punktTex(128,128,128)},wanD:{value:punktTex(60,60,60)},hall:{value:null},spuren:{value:null},heissT:{value:null},heissP:{value:-1},mass:{value:4},nassU:{value:.6},hell:{value:1},rohre:{value:1},beat:{value:0},imp:{value:new T.Vector4()},knochen:{value:null},objT:{value:null}};
const LICHT=`uniform sampler2D rausch,lmap,bmap,smap;uniform vec3 lmo;uniform vec4 kp[3],kd[3],kc[3];uniform vec4 held,imp;uniform vec3 heldF;uniform float zeit,beat,blitzL,bass,hoehe,rohre;uniform vec3 rim,neonA,neonB;
float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.3);}
float ns(vec2 p){return texture2D(rausch,p/64.).r;}
vec3 karte(vec2 q){return texture2D(lmap,(q-lmo.xy)*lmo.z+.5).rgb*${KS}.;}
vec3 raum(vec2 q){vec3 c=texture2D(bmap,(q-lmo.xy)*lmo.z+.5).rgb*${KS}.;return c*.5;}
vec3 schat(vec2 q){vec2 u=(q-lmo.xy)*lmo.z+.5;return texture2D(smap,u,1.6).rgb*.4+texture2D(smap,u,3.1).rgb*.6;}
vec3 ton(vec3 c){float mx=max(c.r,max(c.g,c.b));c*=1.15/(1.+.42*mx);float gr=dot(c,vec3(.3,.59,.11));c=max(vec3(0.),mix(vec3(gr),c,1.12));c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545))+(hs(gl_FragCoord.xy)-.5)*.007;}
float kegel(vec4 P,vec4 D,float ci,vec3 p,out vec3 l){l=P.xyz-p;float q=dot(l,l);l*=inversesqrt(q);float a=smoothstep(D.w,ci,-dot(l,D.xyz));return P.w*a*a*(1.6-.6*a)*40./(22.+q);}
vec3 lichter(vec3 p,vec3 n,vec3 v,float sh,float gl,vec3 m,float ao){vec3 l,c=karte(p.xz+n.xz*1.1)*(.5+.5*max(0.,n.y))*ao/(1.+p.y*.24)+raum(p.xz+n.xz*2.2)*(.62+.2*n.y)*ao/(1.+p.y*.07);float k;
 k=kegel(kp[0],kd[0],kc[0].w,p,l)*m.x;c+=kc[0].rgb*k*(max(0.,dot(n,l))+gl*pow(max(0.,dot(n,normalize(l+v))),sh));
 k=kegel(kp[1],kd[1],kc[1].w,p,l)*m.y;c+=kc[1].rgb*k*(max(0.,dot(n,l))+gl*pow(max(0.,dot(n,normalize(l+v))),sh));
 k=kegel(kp[2],kd[2],kc[2].w,p,l)*m.z;c+=kc[2].rgb*k*(max(0.,dot(n,l))+gl*pow(max(0.,dot(n,normalize(l+v))),sh));
 return c*(.35+.65*ao)+vec3(.9,.95,1.)*blitzL*(.15+.6*max(0.,n.y))*ao;}`;
{const TX=new T.TextureLoader(),h=(n,k)=>{U[k].value=TX.load('texturen/'+n+'.jpg');U[k].value.flipY=false};h('halle','hall');h('spuren','spuren');h('objekte','objT')}
const heissT=new T.DataTexture(new Uint8Array(L.KX*L.KZ*4),L.KX,L.KZ);U.heissT.value=heissT;heissT.needsUpdate=true;
const P3='varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const boden=new T.Mesh(new T.PlaneGeometry(40,46).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:U,vertexShader:P3,fragmentShader:LICHT+`uniform sampler2D bodD,bodN,hall,spuren,heissT;uniform float nassU,mass,hell,stil,heissP;varying vec3 p;
void main(){vec2 q=p.xz;vec3 m=schat(q),l;vec3 E=karte(q)+raum(q)+blitzL+kc[0].rgb*kegel(kp[0],kd[0],kc[0].w,p,l)*m.x+kc[1].rgb*kegel(kp[1],kd[1],kc[1].w,p,l)*m.y+kc[2].rgb*kegel(kp[2],kd[2],kc[2].w,p,l)*m.z;vec3 c=vec3(0.);
 if(E.r+E.g+E.b>.006){vec2 u=q/mass,hu=vec2((q.x+15.)/30.,(q.y+19.63)/39.26);vec3 H=texture2D(hall,hu).rgb,Z=texture2D(spuren,hu).rgb,al=texture2D(bodD,u).rgb;al*=al*hell*1.8;al*=mix(.5,1.5,H.g)*(.75+.5*ns(q*2.3));al*=mix(vec3(1.1,1.,.88),vec3(.88,.98,1.12),clamp(H.g*1.4-.2,0.,1.));
  vec3 t=texture2D(bodN,u).rgb;float ro=clamp(t.b+Z.r*.25-(H.g-.5)*.18,.1,1.),na=nassU*H.b*(1.-Z.b);al=mix(al,al*1.9+.012,Z.r*.8)*(1.-Z.g*.7);al=mix(al,vec3(.42,.36,.10),Z.b*.5)*(1.-na*.45);vec2 nk=(t.rg*2.-1.)*(1.-na)*1.1;vec3 n=normalize(vec3(nk.x,1.,-nk.y)),v=normalize(cameraPosition-p);
  float gl=mix((1.-ro)*.35+.02,.9,na)*.5,sh=mix(mix(80.,12.,ro),220.,na);vec3 a=lichter(p,n,v,sh,0.,m,H.r);c=al*a;
  float k;vec3 g=vec3(0.);k=kegel(kp[0],kd[0],kc[0].w,p,l)*m.x;g+=kc[0].rgb*k*pow(max(0.,dot(n,normalize(l+v))),sh);k=kegel(kp[1],kd[1],kc[1].w,p,l)*m.y;g+=kc[1].rgb*k*pow(max(0.,dot(n,normalize(l+v))),sh);k=kegel(kp[2],kd[2],kc[2].w,p,l)*m.z;g+=kc[2].rgb*k*pow(max(0.,dot(n,normalize(l+v))),sh);c+=g*gl*H.r+(karte(q-vec2(0.,1.2))*.10+raum(q-vec2(0.,2.5))*.12)*na*H.r;
  vec2 r=abs(q)-vec2(11.5,15.5);float rd=abs(max(r.x,r.y));c+=vec3(.75,.5,.06)*smoothstep(.09,.06,rd)*step(.3,fract((r.x>r.y?q.y:q.x)*.5))*E*.4;c+=raum(q)*.022;}
 if(stil>1.5&&stil<2.5&&heissP<0.){vec2 t=(q+vec2(11.,15.125))/2.75,ti=floor(t),tf=abs(fract(t)-.5);c+=mix(neonA,neonB,step(.5,hs(ti+3.)))*step(.8,hs(ti+floor(hoehe*.5)*1.7))*(1.-smoothstep(.36,.49,max(tf.x,tf.y)))*(1.-.35*dot(tf,tf)*4.)*.34*beat*rohre;}
 if(heissP>=0.&&abs(q.x)<11.&&abs(q.y)<15.125){vec2 t=(q+vec2(11.,15.125))/2.75,tf=abs(fract(t)-.5);if(texture2D(heissT,t/vec2(${L.KX}.,${L.KZ}.)).r>.5){float r=max(tf.x,tf.y),e=smoothstep(.41,.44,r)*smoothstep(.485,.47,r),f=1.-smoothstep(.43,.46,r),w=heissP<.5?heissP*2.:0.,z=heissP>=.5&&heissP<.78?1.:0.;c+=vec3(1.7,.22,.04)*(e*(.35+w)+f*(w*w*.16+z*(1.1+.7*ns(q*5.+zeit*8.))))*step(heissP,.9);}}
 gl_FragColor=vec4(ton(c),1.);}`}));boden.frustumCulled=false;boden.renderOrder=1;S.add(boden);
// Schatten: alles wird vom Licht aus auf den Boden gedrueckt und in einen Farbkanal der Maske gemalt
const SU={lp:{value:new T.Vector3(0,9,0)},mul:{value:new T.Vector3(0,1,1)},lmo:U.lmo,knochen:U.knochen},PLATT='uniform vec3 lp,lmo;vec4 platt(vec3 P){float t=min(9.,lp.y/max(.25,lp.y-P.y));vec2 q=lp.xz+(P.xz-lp.xz)*t;return vec4((q-lmo.xy)*lmo.z*2.,0.,1.);}',MULT={transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor},SFR='uniform vec3 mul;void main(){gl_FragColor=vec4(mul,1.);}';
const objS=new T.ShaderMaterial({uniforms:SU,...MULT,vertexShader:PLATT+'void main(){gl_Position=platt((modelMatrix*instanceMatrix*vec4(position,1.)).xyz);}',fragmentShader:SFR});
const objM=new T.ShaderMaterial({uniforms:U,vertexShader:`attribute vec4 farbe;varying vec3 p,n,e;varying vec4 f;varying vec2 t;void main(){e=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);p=w.xyz;n=mat3(instanceMatrix)*normal;f=farbe;t=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:LICHT+`uniform sampler2D objT,wanD;varying vec3 p,n,e;varying vec4 f;varying vec2 t;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-p);float a=f.a*255.,art=floor(a/40.+.02),gl=fract(a/40.+.0002)*2.;
 if(e.z>1.5){float vo=smoothstep(-.8,.4,p.z-held.z)*(1.-smoothstep(5.,7.,p.z-held.z))*(1.-smoothstep(1.5,2.6,abs(p.x-held.x))),k=smoothstep(mix(1.5,.35,vo),mix(3.6,1.5,vo),p.y);if(k>.97||hs(floor(gl_FragCoord.xy)*1.37)<k)discard;}
 if(gl>.5){vec3 g=f.g<.01&&f.r>.99?neonA:f.r<.01&&f.g>.99?neonB:pow(f.rgb,vec3(2.2));float an=f.b>.2||max(f.r,f.g)<.99?1.:rohre*(.25+.75*max(beat,imp.y*step(.5,hs(vec2(floor(e.z*37.),floor(hoehe*4.))))));gl_FragColor=vec4(ton(g*gl*an*1.7*(1.-e.y)),1.);return;}
 vec3 al=pow(f.rgb,vec3(2.2)),b=texture2D(objT,t).rgb;float to=fract(e.z);if(art==1.){vec2 q=(abs(N.x)>.6?p.zy:abs(N.y)>.6?p.xz:p.xy)/2.6;vec3 w=texture2D(wanD,q).rgb;al*=w*w*2.6;}
 al*=mix(.62,1.42,b.b)*mix(vec3(1.12,.98,.86),vec3(.88,1.,1.13),to);float g=art==3.?.55:art==0.?.3:art==1.?.03:.14,sh=art==3.?38.:art==0.?60.:20.;vec3 bl=art==0.?vec3(.34,.35,.37):art==1.?al*2.1+.03:art==3.?vec3(.55,.56,.6):al*3.+.045;al=mix(al,bl,b.g*.75);al*=mix(1.,.55,smoothstep(.5,0.,p.y)*b.b);
 vec3 L=lichter(p,N,v,sh,g,vec3(1.),b.r);vec3 c=al*L+L*g*.05;c*=1.-e.y*.85;c=mix(c,vec3(1.5,.4,.12),clamp(e.x,0.,1.)*.7);gl_FragColor=vec4(ton(c),1.);}`});
// Beide grossen Dateien gleichzeitig laden und den Fortschritt zeigen
let geladen=0;const holJ=async u=>{const a=await fetch(u);if(!a.ok)throw Error(u);if(!a.body)return a.json();const l=a.body.getReader(),d=new TextDecoder();let t='';for(;;){const{done,value}=await l.read();if(done)break;geladen+=value.length;window.__lade?.(Math.min(.97,geladen/5636500));t+=d.decode(value,{stream:true})}return JSON.parse(t)};
const[OJ,FJ,FD]=await Promise.all(['objekte','figuren','daten'].map(n=>holJ('figuren/'+n+'.json')));const ent=t=>{const z=atob(t),a=new Uint8Array(z.length);for(let i=0;i<z.length;i++)a[i]=z.charCodeAt(i);return a.buffer},OB=ent(OJ.b);OJ.b=null;
function objGeo(n,l){const[a,b,c,k,i,m]=OJ.teile[n][l],g=new T.BufferGeometry(),q=new Float32Array(OB,a,k*5),P=new Float32Array(k*3),V=new Float32Array(k*2),N0=new Int8Array(OB,b,k*3),C0=new Uint8Array(OB,c,k*4),N=new Int8Array(k*4);for(let j=0;j<k;j++){P[j*3]=q[j*5];P[j*3+1]=q[j*5+1];P[j*3+2]=q[j*5+2];V[j*2]=q[j*5+3];V[j*2+1]=q[j*5+4];N[j*4]=N0[j*3];N[j*4+1]=N0[j*3+1];N[j*4+2]=N0[j*3+2]}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.BufferAttribute(V,2));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('farbe',new T.BufferAttribute(new Uint8Array(C0),4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(OB,i,m),1));return g}
const OBJ={};function objekt(n,cap,schatten=true){const g=[objGeo(n,0),objGeo(n,1)],mm=g.map(q=>{const m=new T.InstancedMesh(q,objM,cap);m.frustumCulled=false;m.count=0;m.setColorAt(0,new T.Color());S.add(m);return m});let sch=null;if(schatten){sch=new T.InstancedMesh(g[1],objS,cap);sch.frustumCulled=false;sch.count=0;SS.add(sch)}return OBJ[n]={l:[],mm,sch}}
const OD=new T.Object3D(),OC=new T.Color();function stell(n,x,y,z,ry=0,s=1,flag=0){OBJ[n].l.push({x,y,z,ry,s,ton:.08+.84*rnd()+flag,treff:0,tot:0,h:1})}
let stufe=1;
function objekte(nx,nz,nur){for(const n in OBJ){const o=OBJ[n];if(nur&&!(o.dyn&&o.wach))continue;const c=[0,0];let k=0;for(const p of o.l){const d=Math.hypot(p.x-nx,p.z-nz);if(p.z-nz>11||p.z-nz<-17||p.weg)continue;OD.position.set(p.x,p.y,p.z);OD.rotation.set(0,p.ry,p.kipp||0);OD.scale.set(p.s,p.s*p.h,p.s);OD.updateMatrix();const i=d<(stufe>1?7.5:3.5)?0:1;o.mm[i].setMatrixAt(c[i],OD.matrix);OC.setRGB(p.treff,p.tot,p.ton);o.mm[i].setColorAt(c[i]++,OC);if(o.sch&&d<13)o.sch.setMatrixAt(k++,OD.matrix)}
 for(const i of[0,1]){const m=o.mm[i];m.count=c[i];m.visible=c[i]>0;if(c[i])m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true}if(o.sch){o.sch.count=k;o.sch.visible=k>0;if(k)o.sch.instanceMatrix.needsUpdate=true}}}

const F=(g,c,gl=0)=>{g=g.index?g.toNonIndexed():g;const k=lin(c),n=g.attributes.position.count,a=new Float32Array(n*3),b=new Float32Array(n).fill(gl);for(let i=0;i<n;i++)k.toArray(a,i*3);g.setAttribute('farbe',new T.BufferAttribute(a,3));g.setAttribute('glut',new T.BufferAttribute(b,1));g.deleteAttribute('uv');return g};
const eins=l=>{const g=new T.BufferGeometry();for(const n of['position','normal','farbe','glut']){const s=l[0].attributes[n].itemSize,a=new Float32Array(l.reduce((x,q)=>x+q.attributes[n].array.length,0));let o=0;for(const x of l){a.set(x.attributes[n].array,o);o+=x.attributes[n].array.length}g.setAttribute(n,new T.BufferAttribute(a,s))}return g};
const kug=(r,c,x,y,z,sx=1,sy=1,sz=1,gl=0,d=12)=>F(new T.SphereGeometry(r,d,Math.ceil(d*.7)).scale(sx,sy,sz).translate(x,y,z),c,gl);
const zack=(r,h,c,x,y,z,rx=0,rz=0,gl=0,n=6)=>F(new T.ConeGeometry(r,h,n).translate(0,h/2,0).rotateX(rx).rotateZ(rz).translate(x,y,z),c,gl);
const kiste=(w,h,d,c,x,y,z,gl=0,ry=0)=>F(new T.BoxGeometry(w,h,d).rotateY(ry).translate(x,y,z),c,gl);
const rohr=(r,h,c,x,y,z,gl=0,n=10,rx=0,rz=0,r2=r)=>F(new T.CylinderGeometry(r2,r,h,n).rotateX(rx).rotateZ(rz).translate(x,y,z),c,gl),PH=Math.PI/2;



// ================= Figuren: Menschen mit Skelett. Alle Bewegungen liegen als Knochenmatrizen in einer Textur, so laufen ueber hundert Leute auf einmal.
const FB=ent(FD.b);
{const[w,h]=FJ.texform,t=new T.DataTexture(new Uint16Array(FB,FJ.tex,w*h*4),w,h,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;U.knochen.value=t}
const KNOCHEN=`uniform sampler2D knochen;attribute vec4 jw,ip,ia,ic;
void satz(float r,float g,inout vec4 A,inout vec4 B,inout vec4 C){int z=int(r+.5),a=int(jw.x+.5)*3,b=int(jw.y+.5)*3;float w=jw.z/255.*g,x=(1.-jw.z/255.)*g;
 A+=texelFetch(knochen,ivec2(a,z),0)*w+texelFetch(knochen,ivec2(b,z),0)*x;B+=texelFetch(knochen,ivec2(a+1,z),0)*w+texelFetch(knochen,ivec2(b+1,z),0)*x;C+=texelFetch(knochen,ivec2(a+2,z),0)*w+texelFetch(knochen,ivec2(b+2,z),0)*x;}
void figur(vec3 q,vec3 m,out vec3 P,out vec3 N){vec4 A=vec4(0.),B=vec4(0.),C=vec4(0.);satz(ia.x,1.-ia.z,A,B,C);if(ia.z>.01)satz(ia.y,ia.z,A,B,C);vec4 h=vec4(q,1.);P=vec3(dot(A,h),dot(B,h),dot(C,h))*ip.w;N=vec3(dot(A.xyz,m),dot(B.xyz,m),dot(C.xyz,m));
 float s=sin(ic.w),c=cos(ic.w);P=vec3(P.x,P.y*c-P.z*s,P.y*s+P.z*c);N=vec3(N.x,N.y*c-N.z*s,N.y*s+N.z*c);s=sin(ia.w);c=cos(ia.w);P=vec3(P.x*c+P.z*s,P.y,P.z*c-P.x*s)+ip.xyz;N=vec3(N.x*c+N.z*s,N.y,N.z*c-N.x*s);}`;
const figM=new T.ShaderMaterial({uniforms:U,vertexShader:KNOCHEN+`attribute vec4 fa;varying vec3 p,n,f,o;varying float g;varying vec4 e;void main(){vec3 N;figur(position,normal,p,N);n=N;f=fa.rgb*fa.rgb;g=fa.a;o=position;e=vec4(ic.xyz,fract(ip.w*137.3));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:LICHT+`uniform vec4 heldN[4];varying vec3 p,n,f,o;varying vec4 e;varying float g;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-p);float h=step(e.z,0.),k=1.;vec3 hf=heldN[int(clamp(-e.z*2.-.5,0.,3.)+.2)].rgb,ra=mix(rim,hf,h);
 if(e.y>.001){float d=ns(o.xy*17.+o.z*9.)*.6+ns(o.zy*41.)*.4,s=e.y*1.12;if(d<s)discard;k=smoothstep(s,s+.13,d);}
 vec3 al=f*mix(vec3(1.18,1.,.85),vec3(.85,.98,1.18),e.w)*(.8+.45*fract(e.w*7.));float dun=1.-smoothstep(.0,.10,max(f.r,max(f.g,f.b)));
 vec3 L=lichter(p,N,v,mix(16.,42.,dun),0.,vec3(1.),1.),R=lichter(p,normalize(reflect(-v,N)+vec3(0.,.35,0.)),v,10.,0.,vec3(1.),1.);vec3 c=al*1.3*L+R*mix(.03,.10,dun);
 float r=pow(1.-max(0.,dot(N,v)),3.);c+=ra*(h>.5?.32:abs(e.z))*r*(.45+dot(karte(p.xz),vec3(.5)));vec3 gf=h>.5&&f.b>f.r*1.5?hf:f;c+=gf*g*(h>.5?.95:2.4+1.1*beat)*(1.+(1.-h)*step(1.5,o.y)*.8);
 c+=(e.x>0.?vec3(1.1,1.2,1.35):vec3(1.9,.16,.04))*abs(e.x)*(.05+al*3.+1.9*r);c=mix(ra*3.2+.2,c,k);gl_FragColor=vec4(ton(c),1.);}`});
const figS=new T.ShaderMaterial({uniforms:SU,...MULT,vertexShader:KNOCHEN+PLATT+'void main(){vec3 P,N;figur(position,vec3(0.,1.,0.),P,N);gl_Position=ip.w<.01?vec4(2.,2.,2.,1.):platt(P);}',fragmentShader:SFR});
function figGeo(m,art,inst){const[o,n,io,ni]=FJ.modelle[m][art],g=new T.InstancedBufferGeometry(),dv=new DataView(FB),P=new Float32Array(n*3),N=new Int8Array(n*4),J=new Uint8Array(n*4),C=new Uint8Array(n*4);
 for(let i=0;i<n;i++){const b=o+i*16;for(let k=0;k<3;k++){P[i*3+k]=dv.getInt16(b+k*2,true)/32767*2.6;N[i*4+k]=dv.getInt8(b+8+k)}J[i*4]=dv.getUint8(b+6);J[i*4+1]=dv.getUint8(b+7);J[i*4+2]=dv.getUint8(b+11);for(let k=0;k<4;k++)C[i*4+k]=dv.getUint8(b+12+k)}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('jw',new T.BufferAttribute(J,4));g.setAttribute('fa',new T.BufferAttribute(C,4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(FB,io,ni),1));g.instanceCount=0;return g}
// Alle Figuren stehen in EINEM Puffer, der einmal je Bild uebertragen wird
const FCAP=600,FA_=new Float32Array(FCAP*12),FP=new T.InstancedInterleavedBuffer(FA_,12,1).setUsage(T.DynamicDrawUsage),FIG={};let fpos=0;
function figur(m,cap,det,schatten=true){const o={m,cap,n:0,b:fpos,z:FJ.modelle[m].satz*FJ.zeilen,netze:[]};fpos+=cap;const baue=(art,mat,sz)=>{const g=figGeo(m,art,{});['ip','ia','ic'].forEach((k,i)=>g.setAttribute(k,new T.InterleavedBufferAttribute(FP,4,o.b*12+i*4)));const q=new T.Mesh(g,mat);q.frustumCulled=false;sz.add(q);o.netze.push(q);return q};baue(det,figM,S);if(schatten)o.sch=baue('tief',figS,SS);
 o.leer=()=>{o.n=0};o.los=()=>{for(const q of o.netze){q.geometry.instanceCount=o.n;q.visible=o.n>0}};
 o.setz=(x,y,z,gr,dr,an,ph,{treff=0,dunkel=0,rand=.35,neig=0,an2=null,ph2=0,mi=0,halt=false}={})=>{if(o.n>=cap)return;const i=(o.b+o.n++)*12,[r0,nz]=FJ.anim[an];let q,w,m;if(halt){q=clamp(ph,0,1)*(nz-1);w=Math.min(nz-1,Math.floor(q)+1)}else{q=(ph-Math.floor(ph))*nz;w=(Math.floor(q)+1)%nz}m=q-Math.floor(q);q=Math.min(nz-1,Math.floor(q));let r1=o.z+r0+q,r2=o.z+r0+w;if(an2&&mi>0){const[r3,n3]=FJ.anim[an2];r2=o.z+r3+Math.min(n3-1,Math.floor((ph2-Math.floor(ph2))*n3));m=mi}
  const a=FA_;a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=gr;a[i+4]=r1;a[i+5]=r2;a[i+6]=m;a[i+7]=dr;a[i+8]=treff;a[i+9]=dunkel;a[i+10]=rand;a[i+11]=neig};return o}
// Detailstufen: Held und Bosse fein, Gegner mittel, Publikum und alle Schatten grob
for(const[m,c]of[['punk',26],['punkin',26],['raver',26],['flitz',40],['werferin',22],['box',20],['anzug',20],['swat',18],['bombe',18],['laser',18]])FIG[m]=figur(m,c,'mittel');for(const m of['tuer','disco','bass','koenig'])FIG[m]=figur(m,2,'hoch');FIG.held=figur('held',4,'hoch');FIG.dj=figur('dj',1,'mittel',false);
const ARTFIG={kriecher:['punk','raver','punkin'],flitzer:['flitz'],werfer:['werferin'],box:['box'],brocken:['anzug'],swat:['swat'],bombe:['bombe'],laser:['laser']};
// Publikum hinter den Absperrungen, tanzt auf den Schlag
const PUB=['punk','punkin','raver','flitz','werferin'].map(m=>({f:figur(m,26,'tief',false),l:[]}));
{let i=0;const P=(x,z,d)=>PUB[i++%5].l.push({x,z,d,g:.93+rnd()*.12,a:['faust','arme','stampf','faust','arme'][Math.floor(rnd()*5)],p:rnd()<.8?Math.floor(rnd()*2)*.5+rnd()*.05:rnd()});
 for(const a of[-1,1])for(let k=0;k<44;k++)P(a*(12.15+(k%3)*.72+rnd()*.3),-14.2+k*.66+rnd()*.4,-a*(1.1+rnd()*.9)+(rnd()-.5)*.5);for(let k=0;k<30;k++)P(-9.4+k*.65+rnd()*.3,-16.2-(k%2)*.7-rnd()*.2,Math.PI+(rnd()-.5)*.8)}

const hsh=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)},tmp=new T.Vector3();let rotor=0;
// ================= Halle: Waende, LED-Wand, Leuchtroehren, dazu die Requisiten
{const l=[],K1=(w,h,d,x,y,q,art,a=rnd())=>{const g=new T.BoxGeometry(w,h,d).toNonIndexed(),n=g.attributes.position.count,uv=g.attributes.uv.array,f=new Float32Array(n*3);for(let i=0;i<n;i++){f[i*3]=uv[i*2];f[i*3+1]=uv[i*2+1];f[i*3+2]=a}g.translate(x,y,q);g.deleteAttribute('uv');g.setAttribute('farbe',new T.BufferAttribute(f,3));g.setAttribute('glut',new T.BufferAttribute(new Float32Array(n).fill(art),1));l.push(g);return g};
 K1(34,11,1,0,5.5,-20.4,0);for(const a of[-1,1]){K1(1,8,44,a*15.3,4,0,0);for(let i=0;i<9;i++){K1(.7,8,.8,a*14.7,4,-16+i*4.2,0);K1(.09,2.9,.09,a*14.28,3.3,-13.9+i*4.2,3,i+a*9)}}
 K1(11.5,5,.3,0,5,-19.7,1);K1(12,.7,2.4,0,.35,-18.6,2);for(let i=0;i<8;i++)K1(1.3,.05,.04,-5.3+i*1.51,.6,-17.38,3,i);
 const m=new T.Mesh(eins(l),new T.ShaderMaterial({uniforms:U,vertexShader:'attribute vec3 farbe;attribute float glut;varying vec3 p,n,f;varying float g;void main(){p=position;n=normal;f=farbe;g=glut;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
 fragmentShader:LICHT+`uniform sampler2D wanD;uniform float stil;varying vec3 p,n,f;varying float g;
 void main(){vec3 c=vec3(0.);
 if(g<.5||g>1.5&&g<2.5){vec2 q=abs(n.x)>.5?vec2(p.z*sign(n.x),p.y):abs(n.y)>.5?p.xz:p.xy;vec3 L=lichter(p,n,normalize(cameraPosition-p),18.,0.,vec3(1.),1.);float z=mod(p.z+13.9+2.1,4.2)-2.1;if(abs(p.x)>14.)L+=mix(neonB,neonA,step(.5,fract((floor((p.z+16.)/4.2)+(p.x>0.?9.:-9.))*.5)))*rohre*rohre*exp(-abs(z)*1.6)*smoothstep(6.,2.,abs(p.y-3.3)+1.)*1.8;
  if(L.r+L.g+L.b>.004){vec3 al=texture2D(wanD,q/3.6).rgb;al*=al*1.7;float t=ns(q*3.+f.z*9.);al*=mix(.6,1.35,t);al*=mix(vec3(1.12,1.,.86),vec3(.86,.98,1.14),ns(q*1.4+3.));float ao=mix(.35,1.,smoothstep(0.,1.1,p.y));if(abs(n.x)>.5&&abs(p.x)>14.6)ao*=mix(.45,1.,smoothstep(.35,1.1,abs(z)));if(abs(p.x)<14.5&&abs(p.x)>14.)al=mix(al,al*2.4+.03,smoothstep(.10,.0,min(f.x,1.-f.x))*step(.5,abs(n.x))*step(.5,ns(p.yz*37.)));c=al*L*ao*1.1+raum(p.xz+n.xz*2.)*.022/(1.+p.y*.1);}}
 else if(g<1.5){if(n.z>.5&&rohre>.01){vec2 u=f.xy,z=vec2(56.,24.),i=floor(u*z),k=fract(u*z)-.5,w=(i+.5)/z;float d=0.;vec3 a;
   if(stil<.5){float t=mod(floor(hoehe/8.),4.);if(t<1.){float y=abs(w.x-.5)*2.;d=step(abs(w.y-.5)*2.,(.06+.94*imp.x)*(1.-y*.8)*(.6+.4*hs(vec2(i.x,floor(hoehe*2.)))));}else if(t<2.){d=step(.5,fract(w.x*5.-imp.w*.37))*(.1+.9*imp.z);}else if(t<3.){d=step(.70,hs(vec2(floor(i.x/4.),floor(imp.w))+floor(i.y/3.)*.37))*max(imp.x,imp.z);}else{d=step(abs(w.y-fract(imp.w*.23)),.06)*(.3+.7*imp.z);}a=mix(neonB,neonA,step(.5,fract(floor(hoehe/16.)*.5)));}
   else if(stil<1.5){float r=length((w-.5)*vec2(2.2,1.));d=smoothstep(.12,.0,abs(fract(r*2.4-hoehe*.5)-.5)-.12)*(.3+.8*beat);a=mix(neonA,neonB,step(.5,fract(r*1.2-hoehe*.25)));}
   else if(stil<2.5){d=step(w.y,.08+.9*abs(sin(i.x*1.7+floor(hoehe*2.)*2.3))*(.3+.7*beat));a=mix(neonB,neonA,w.y*1.4);}
   else{d=step(abs(w.y-.5),.42)*step(.3,hs(vec2(i.x,floor(hoehe))+i.y*.13*step(.5,beat)))*(.3+.7*beat);a=mix(neonA,neonB,step(.5,fract(w.x*3.+floor(hoehe)*.33)));}
   d*=.55+.45*step(.12,hs(floor(i/8.)+2.));d*=smoothstep(.5,.34,max(abs(k.x),abs(k.y)));c=a*d*2.*rohre;}}
 else{float z=hs(vec2(floor(f.z*8.+.5),7.)),la=hs(vec2(floor(f.z*5.+.5),floor(hoehe*4.)));c=mix(neonB,neonA,step(.5,fract(f.z*.5)))*(1.9*rohre*step(.10,z)*max(beat,imp.y*step(.45,la)*1.2));}
 gl_FragColor=vec4(ton(c),1.);}`}));m.frustumCulled=false;m.renderOrder=.5;S.add(m)}
for(const[n,c,q]of[['saeule',6,1],['fass',6,1],['box',6,1],['auto',6,1],['gitter',40,0],['turm',4,0],['case',8,1],['case2',8,1],['kisten',8,1],['truss',20,0],['pult',1,0],['kanal',14,0],['kopf',14,0]])objekt(n,c,!!q);
for(const[x,z]of L.SAEULEN)stell('saeule',x,0,z,0,1,2);
for(const a of[-1,1]){for(let i=0;i<13;i++)stell('gitter',a*11.62+(rnd()-.5)*.05,0,-14.2+i*2.3,(rnd()-.5)*.035);for(let i=0;i<9;i++)stell('kanal',a*14.35,6.6,-16+i*4.2);for(let i=0;i<2;i++)stell('turm',a*(7+i*2.02),0,-18.9,a*-.12)}
for(let i=0;i<10;i++)stell('gitter',-10.4+i*2.3,0,-15.62,Math.PI/2+(rnd()-.5)*.03);
for(const[n,x,z,r]of[['case2',-14.05,-9.8,1.5],['case',14.05,-5.9,-1.6],['kisten',-14.0,2.6,.3],['case',-14.1,3.9,1.62],['case2',14.05,6.8,-1.5],['kisten',13.95,8,2],['case',-14.05,11.2,1.55],['case2',14.05,12.1,-1.62]])stell(n,x,0,z,r);
stell('pult',0,.7,-17.9);for(let i=0;i<9;i++){stell('truss',-12+i*3,7.6,-17.2);if(i<8)stell('kopf',-10.5+i*3,7.0,-17)}
for(const n of['fass','box','auto'])OBJ[n].dyn=1;
const AUTOART={techno:'fass',dnb:'box',electro:'box',rap:'auto'};
// Texturen je Club
const TL=new T.TextureLoader(),TEX={};function tex(n){return TEX[n]??=TL.load('texturen/'+n+'.jpg',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true})}

const QUAD=new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3);
function paket(cap,namen){const st=namen.length*4,a=new Float32Array(cap*st),b=new T.InstancedInterleavedBuffer(a,st,1).setUsage(T.DynamicDrawUsage),g=new T.InstancedBufferGeometry();g.setAttribute('position',QUAD);g.setIndex([0,1,2,0,2,3]);namen.forEach((k,i)=>g.setAttribute(k,new T.InterleavedBufferAttribute(b,4,i*4)));g.instanceCount=0;return{a,b,g,st,cap,n:0,los(){b.clearUpdateRanges();if(this.n){b.addUpdateRange(0,this.n*st);b.needsUpdate=true}g.instanceCount=this.n;const k=this.n;this.n=0;return k}}}
// ================= Lichtkarte: ein Zeichenaufruf fuer alle kleinen Lichter
const LI=paket(230,['a','b']),LS=new T.Scene(),liM=new T.Mesh(LI.g,new T.ShaderMaterial({uniforms:{lmo:U.lmo},transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,
 vertexShader:'uniform vec3 lmo;attribute vec4 a,b;varying vec2 q;varying vec4 s,c;void main(){s=a;c=b;if(a.z>500.){q=a.xy+position.xy*(a.z-1000.+b.w);}else{vec2 d=a.zw-a.xy;float l=length(d);vec2 u=l>.001?d/l:vec2(1.,0.),n=vec2(-u.y,u.x);q=(a.xy+a.zw)*.5+u*position.x*(l*.5+b.w)+n*position.y*b.w;}gl_Position=vec4((q-lmo.xy)*lmo.z*2.,0.,1.);}',
 fragmentShader:`varying vec2 q;varying vec4 s,c;void main(){vec2 e=q-s.xy;float x;if(s.z>500.)x=abs(length(e)-s.z+1000.)/c.w;else{vec2 d=s.zw-s.xy;x=length(e-d*clamp(dot(e,d)/max(dot(d,d),1e-5),0.,1.))/c.w;}x*=x;float w=max(0.,1.-x);gl_FragColor=vec4(c.rgb*w*w/(1.+4.5*x)*${(1.7/KS).toFixed(4)},1.);}`}));liM.frustumCulled=false;LS.add(liM);
function strecke(x0,z0,x1,z1,r,f,i){if(LI.n>=LI.cap||i<.004)return;const k=LI.n++*8,a=LI.a;a[k]=x0;a[k+1]=z0;a[k+2]=x1;a[k+3]=z1;a[k+4]=(f.r??f.x??f[0])*i;a[k+5]=(f.g??f.y??f[1])*i;a[k+6]=(f.b??f.z??f[2])*i;a[k+7]=r}
const schein=(x,z,r,f,i)=>strecke(x,z,x,z,r,f,i);
const lichtring=(x,z,R0,r,f,i)=>strecke(x,z,1000+R0,0,r,f,i);
function lichtkarte(){LI.los();R.setRenderTarget(lkarte);R.setClearColor(0,1);R.clear(true,false,false);R.render(LS,VC);
 const w=breit.uniforms;w.t.value=lkarte.texture;w.d.value.set(1.35/48,0);quad(breit,bk1);w.t.value=bk1.texture;w.d.value.set(0,1.35/48);quad(breit,bk2)}
// ================= Lichtstrahlen: je Strahl ein weiches Rechteck zwischen Lampe und Boden
const SG=paket(64,['a','b','c']),sgM=new T.Mesh(SG.g,new T.ShaderMaterial({uniforms:{zeit:U.zeit,rausch:U.rausch},transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'attribute vec4 a,b,c;varying vec2 u;varying vec4 f;varying vec3 w;void main(){float t=position.y*.5+.5;vec3 P=mix(a.xyz,b.xyz,t);w=P;vec4 A=viewMatrix*vec4(a.xyz,1.),B=viewMatrix*vec4(b.xyz,1.),V=mix(A,B,t);vec2 d=normalize(B.xy/B.z-A.xy/A.z+1e-5);V.xy+=vec2(-d.y,d.x)*position.x*mix(a.w,b.w,t);u=vec2(position.x,t);f=c;gl_Position=projectionMatrix*V;}',
fragmentShader:'uniform sampler2D rausch;uniform float zeit;varying vec2 u;varying vec4 f;varying vec3 w;void main(){float x=abs(u.x),d=exp(-x*x*4.2)*(1.-x*x),n=.45+1.1*texture2D(rausch,(w.xz*.7+vec2(w.y*.9-zeit*.5,zeit*.25)+u.x)/22.).r;gl_FragColor=vec4(f.rgb*f.a*d*n*(1.15/(1.+7.*u.y)+.05)*smoothstep(0.,.02,u.y)*smoothstep(1.,.62,u.y),1.);}'}));sgM.frustumCulled=false;sgM.renderOrder=6;S.add(sgM);
function strahl(x,y,z,X,Y,Z,w0,w1,f,i){if(SG.n>=SG.cap||i<.01||aus.strahl)return;const k=SG.n++*12,a=SG.a;a[k]=x;a[k+1]=y;a[k+2]=z;a[k+3]=w0;a[k+4]=X;a[k+5]=Y;a[k+6]=Z;a[k+7]=w1;a[k+8]=f.x??f.r??f[0];a[k+9]=f.y??f.g??f[1];a[k+10]=f.z??f.b??f[2];a[k+11]=i}
const aus={bloom:0,schatten:0,figuren:0,boden:0,strahl:0,teilchen:0};
// ================= Teilchen: die Grafikkarte rechnet alles aus Startwerten, der Prozessor schreibt nur neue dazu
const FXT=new T.TextureLoader().load('texturen/fx.png');FXT.flipY=false;
function teilchen(N,ord){const P=paket(N,['p0','v0','c0','e0']),g=P.g,Q=P.a;for(let i=0;i<N;i++)Q[i*16+3]=-99;
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{zeit:U.zeit,fx:{value:FXT},lmap:U.lmap,lmo:U.lmo},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:`uniform float zeit;attribute vec4 p0,v0,c0,e0;varying vec2 u;varying vec4 c;varying float ty,t;varying vec3 w;
 void main(){float a=zeit-p0.w;t=a/v0.w;ty=e0.x;c=c0;if(t<0.||t>1.){gl_Position=vec4(2.,2.,2.,1.);return;}float k=e0.y<0.?-e0.y:2.2;vec3 q=p0.xyz+v0.xyz*(1.-exp(-k*a))/k;q.y+=e0.y<0.?0.:-.5*e0.y*a*a;if(e0.y>0.)q.y=max(q.y,.05);w=q;
  vec4 m=viewMatrix*vec4(q,1.);float s=c0.w*(1.+e0.z*t);vec2 o=position.xy;if(ty>.5&&ty<1.5){vec3 v=v0.xyz*exp(-k*a);v.y-=max(e0.y,0.)*a;vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(1.,0.);o=d*o.x*s*(1.+min(5.,l*.55))+vec2(-d.y,d.x)*o.y*s*.55*(1.-t*.6);}else{float r=e0.w,cs=cos(r),sn=sin(r);o=vec2(o.x*cs-o.y*sn,o.x*sn+o.y*cs)*s;}m.xy+=o;m.z+=.25;u=position.xy*.5+.5;gl_Position=projectionMatrix*m;}`,
 fragmentShader:`uniform sampler2D fx,lmap;uniform vec3 lmo;varying vec2 u;varying vec4 c;varying float ty,t;varying vec3 w;vec3 feld(float n){vec2 q=clamp(u,.01,.99);return texture2D(fx,(vec2(mod(n,4.),floor(n/4.))+q)*.25).rgb;}
 void main(){if(ty>7.5){float f=t*7.99;vec3 a=mix(feld(8.+floor(f)),feld(8.+min(7.,floor(f)+1.)),fract(f));float h=a.g*(1.-t*.75);vec3 k=mix(vec3(.05,.045,.05),c.rgb*.5,smoothstep(.02,.35,h));k=mix(k,c.rgb*2.6,smoothstep(.3,.65,h));k=mix(k,vec3(4.5,4.,3.2),smoothstep(.7,1.,h));float d=a.r*(1.-smoothstep(.65,1.,t));gl_FragColor=vec4(min(k,1.4)*d,d*.85);return;}
  if(ty>1.5&&ty<5.5){float d=feld(ty).r*(1.-t)*smoothstep(0.,.12,t);vec3 l=texture2D(lmap,(w.xz-lmo.xy)*lmo.z+.5).rgb;gl_FragColor=vec4((c.rgb*.06+l*.5)*d,d*.30);return;}
  float d=feld(ty).r,f=ty>6.5?(1.-t)*(1.-t):1.-t*t;gl_FragColor=vec4((c.rgb*d+vec3(1.)*max(c.r,max(c.g,c.b))*pow(d,4.)*.6)*f,0.);}`}));m.frustumCulled=false;m.renderOrder=ord;S.add(m);
 let i=0,von=1e9,bis=-1;return{m,N,neu(x,y,z,vx,vy,vz,l,f,s,ty,g=0,gr=0,rot=0,ab=0){const k=i*16;i=(i+1)%N;Q[k]=x;Q[k+1]=y;Q[k+2]=z;Q[k+3]=zeit+ab;Q[k+4]=vx;Q[k+5]=vy;Q[k+6]=vz;Q[k+7]=l;Q[k+8]=f[0];Q[k+9]=f[1];Q[k+10]=f[2];Q[k+11]=s;Q[k+12]=ty;Q[k+13]=g;Q[k+14]=gr;Q[k+15]=rot;if(k<von)von=k;if(k+16>bis)bis=k+16},los(){if(bis<0)return;P.b.clearUpdateRanges();P.b.addUpdateRange(von,bis-von);P.b.needsUpdate=true;von=1e9;bis=-1},null(){i=0},ende(n){g.instanceCount=n;m.visible=n>0}}}
const TP=teilchen(700,5),TS=teilchen(180,4);TP.ende(700);let nsp=0;
const bildchen=(x,y,z,s,ty,f,rot=0)=>{if(nsp++<180)TS.neu(x,y,z,0,0,0,1,f,s,ty,0,0,rot,-.0001)};
function funken(x,y,z,f,n,v=4,g=7,l=.6,s=.16){n=Math.ceil(n*(stufe?.8:.5));for(let i=0;i<n;i++){const a=Math.random()*TAU,q=v*(.3+Math.random()*.9);TP.neu(x,y,z,Math.cos(a)*q*1.3,v*(.15+Math.random()*1.0),Math.sin(a)*q*1.3,l*(.45+Math.random()*.75),[f[0]*1.8,f[1]*1.8,f[2]*1.8],s*(.35+Math.random()*.5),1,Math.max(.01,g))}}
const stern=(x,y,z,f,s,l=.16)=>TP.neu(x,y,z,0,0,0,l,[f[0]*2.2,f[1]*2.2,f[2]*2.2],s,6,0,-.5,Math.random()*.8);
function rauch(x,y,z,n,s,f=[.5,.5,.55],l=1.1){for(let i=0;i<n;i++)TP.neu(x+zuf(-.3,.3)*s,y,z+zuf(-.3,.3)*s,zuf(-.8,.8),zuf(.4,1.3),zuf(-.8,.8),l*zuf(.7,1.3),f,s*zuf(.7,1.1),2+Math.floor(Math.random()*4),-1.6,1.1,Math.random()*6)}
function feuer(x,z,gr,f=[1.6,.55,.12]){stern(x,.9,z,WE,gr*2.1,.12);TP.neu(x,.7*gr,z,0,.8,0,.55,f,gr*1.25,8,-2,.25,Math.random()*6);TP.neu(x+zuf(-.3,.3)*gr,.5*gr,z+zuf(-.3,.3)*gr,0,1.4,0,.75,f,gr*.9,8,-2,.4,Math.random()*6,.05);rauch(x,.8,z,3,gr*.9);funken(x,.7,z,f,14*gr,7,9,.7,.2);leucht(x,1,z,f,3*gr,.34)}
// ================= Zeichen am Boden: Ringe, Warnflaechen, Linien, Bogen
const FL=paket(80,['a','b','c']);
const flM=new T.Mesh(FL.g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'attribute vec4 a,b,c;varying vec2 q,w;varying vec4 f,g;void main(){float s=sin(c.y),k=cos(c.y);vec2 o=vec2(position.x*a.z,position.y*a.w);w=a.xy+vec2(o.x*k+o.y*s,o.y*k-o.x*s);q=position.xy;f=b;g=vec4(c.x,c.z,a.z,a.w);gl_Position=projectionMatrix*viewMatrix*vec4(w.x,.025,w.y,1.);}',
fragmentShader:`uniform sampler2D rausch;uniform float zeit;varying vec2 q,w;varying vec4 f,g;float ns(vec2 p){return texture2D(rausch,p/64.).r;}void main(){float t=g.x,m=g.y,r=length(q),n=ns(w*3.+zeit*3.);vec3 c=vec3(0.);float a=0.;
 if(t<.5){float k=m*(.96+.05*n),x=(r-k)*g.z;c=f.rgb*f.a*(exp(-abs(x)*9.)*1.1+(x<0.?exp(x*1.7)*.16*(.4+n):0.))*step(r,1.);}
 else if(t<1.5){if(r>1.)discard;float k=smoothstep(m,m-.02,r);c=vec3(1.5,.10,.03)*(smoothstep(.93,.965,r)+k*.20*(.6+.8*n)+.04+smoothstep(.03,.0,abs(r-m))*.6);a=.25*k;}
 else if(t<2.5){float x=abs(r-m)*g.z;c=vec3(2.4,.45,.10)*(smoothstep(.22,.05,x)*(.5+.8*n)+exp(-x*3.2)*.22)*step(r,1.);}
 else if(t<3.5){float x=abs(q.y);c=f.rgb*f.a*(exp(-x*3.5)*.55+smoothstep(.22,.05,x))*smoothstep(1.,.96,abs(q.x));}
 else if(t<4.5){float d=smoothstep(1.,.25,r+(n-.5)*.7);c=vec3(1.9,.5,.08)*d*(.35+.9*n)*f.a;a=d*.5*f.a;}
 else if(t<5.5){float x=abs(r-m)*g.z;c=f.rgb*f.a*smoothstep(.05,.015,x);}
 else if(t>6.5){float b=atan(q.x,q.y)/6.2832+.5,x=abs(r-.9)*g.z;c=f.rgb*f.a*(smoothstep(.09,.05,x)*(b<m?1.:.18)+(r<.9?.05+.05*n:0.)*step(r,1.));}
 else{float b=atan(q.x,q.y),x=(r-.82)*g.z;float d=smoothstep(1.0,.45,abs(b))*(exp(-abs(x)*7.)+(x<0.?exp(x*2.2)*.35*(.4+n):0.));c=f.rgb*f.a*d;}
 gl_FragColor=vec4(c,a);}`}));flM.frustumCulled=false;flM.renderOrder=2;S.add(flM);
function flach(ty,x,z,sx,sz,f,al,m=0,rot=0){if(FL.n>=FL.cap)return;const k=FL.n++*12,a=FL.a;a[k]=x;a[k+1]=z;a[k+2]=sx;a[k+3]=sz;a[k+4]=f[0];a[k+5]=f[1];a[k+6]=f[2];a[k+7]=al;a[k+8]=ty;a[k+9]=rot;a[k+10]=m}
const flachLos=()=>{flM.visible=FL.los()>0};
const klecks=()=>{};

const koerper=()=>new T.ShaderMaterial({uniforms:U,vertexShader:`attribute vec3 farbe;attribute float glut;varying vec3 p,n,f;varying float g;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);p=w.xyz;n=mat3(m)*normal;f=farbe;g=glut;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:LICHT+`varying vec3 p,n,f;varying float g;void main(){vec3 N=normalize(n);gl_FragColor=vec4(ton(f*lichter(p,N,normalize(cameraPosition-p),34.,.4,vec3(1.),1.)+f*g),1.);}`});

// ================= Blitze und Strahlen als Baender
const BV=1800,bA=new Float32Array(BV*8),bB=new T.InterleavedBuffer(bA,8).setUsage(T.DynamicDrawUsage),bg=new T.BufferGeometry();{const i=[];for(let k=0;k<BV/4;k++)i.push(k*4,k*4+1,k*4+2,k*4+1,k*4+3,k*4+2);bg.setIndex(i)}bg.setAttribute('position',new T.InterleavedBufferAttribute(bB,3,0));bg.setAttribute('fa',new T.InterleavedBufferAttribute(bB,4,3));bg.setAttribute('u',new T.InterleavedBufferAttribute(bB,1,7));
const blitzM=new T.Mesh(bg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'attribute vec4 fa;attribute float u;varying vec4 f;varying float x;void main(){f=fa;x=u;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'varying vec4 f;varying float x;void main(){float a=abs(x);gl_FragColor=vec4((f.rgb*max(0.,exp(-a*4.6)*.6-.006)+(f.rgb*.6+.9)*smoothstep(.17,.05,a)*1.3)*f.a,1.);}',side:2}));blitzM.frustumCulled=false;S.add(blitzM);
let blitze=[],bn=0;
function blitz(x0,y0,z0,x1,y1,z1,w,f,l,zack=.3){if(blitze.length>34)blitze.shift();blitze.push({a:[x0,y0,z0],b:[x1,y1,z1],w,f,l,m:l,zack,s:Math.random()*99})}
const bd=new T.Vector3(),bs=new T.Vector3(),bv=new T.Vector3();
function band(p,q,w,f,a){if(bn+4>BV)return;bd.set(q[0]-p[0],q[1]-p[1],q[2]-p[2]);bs.crossVectors(bd,bv).normalize().multiplyScalar(w);for(const[r,s]of[[p,-1],[p,1],[q,-1],[q,1]]){const k=bn++*8;bA[k]=r[0]+bs.x*s;bA[k+1]=r[1]+bs.y*s;bA[k+2]=r[2]+bs.z*s;bA[k+3]=f[0];bA[k+4]=f[1];bA[k+5]=f[2];bA[k+6]=a;bA[k+7]=s}}
function laserfaecher(){if(rotor){const h=s.h;for(const a of[0,Math.PI]){const w=s.rotor+a,x=h.x+Math.sin(w)*6.5,z=h.z+Math.cos(w)*6.5;band([h.x+Math.sin(w)*.5,1.15,h.z+Math.cos(w)*.5],[x,.9,z],.26+.04*Math.sin(zeit*50),[2.6,.35,.2],1);strecke(h.x,h.z,x,z,2.2,[1.8,.25,.12],.75);if(Math.random()<.5)funken(x,.6,z,RO,1,4,8,.3,.14)}}}
function zeichneBlitze(dt){bn=0;cam.getWorldDirection(bv);laserfaecher();for(const b of blitze){b.l-=dt;if(b.l<=0)continue;const a=b.l/b.m;strecke(b.a[0],b.a[2],b.b[0],b.b[2],2.6+b.w*3,b.f,a*a*.24);const d=Math.hypot(b.b[0]-b.a[0],b.b[2]-b.a[2]),n=clamp(Math.ceil(d*2.6),3,14);let p=b.a;const s=b.s+Math.floor(zeit*28);
  for(let i=1;i<=n;i++){const t=i/n,k=i<n?b.zack:0,h=j=>{const v=Math.sin((s*13.7+i*7.3+j*3.1))*43758.5;return(v-Math.floor(v)-.5)*2*k};const q=[lerp(b.a[0],b.b[0],t)+h(1),lerp(b.a[1],b.b[1],t)+h(2)*.7,lerp(b.a[2],b.b[2],t)+h(3)];band(p,q,b.w*(.5+.5*a),b.f,a);if(k&&h(4)>k*.55)band(q,[q[0]+h(5)*2.4,q[1]+h(6),q[2]+h(7)*2.4],b.w*.45,b.f,a*.7);p=q}}
 blitze=blitze.filter(b=>b.l>0);bg.setDrawRange(0,bn/4*6);blitzM.visible=bn>0;bB.clearUpdateRanges();if(bn){bB.addUpdateRange(0,bn*8);bB.needsUpdate=true}}


const inst=(g,m,n)=>{const i=new T.InstancedMesh(g,m,n);i.frustumCulled=false;i.count=0;S.add(i);return i};
const platten=inst(eins([rohr(.42,.05,'#15131c',0,0,0,0,22),rohr(.13,.06,'#8fe8ff',0,.002,0,1.1,14),F(new T.TorusGeometry(.32,.012,4,22).rotateX(Math.PI/2).translate(0,.03,0),'#8a93c4',.5)]),koerper(),16),saegen=inst(eins([rohr(.62,.05,'#8d929c',0,0,0,0,18),rohr(.26,.07,'#ff7a1f',0,.002,0,1.6,14),...Array.from({length:12},(_,i)=>F(new T.ConeGeometry(.13,.3,3).rotateZ(-Math.PI/2).scale(1,.25,1).translate(.72,0,.05).rotateY(i/12*TAU),'#c4c9d4'))]),koerper(),12),rak=inst(eins([rohr(.09,.4,'#e8e6f2',0,0,0,.15,8,Math.PI/2),F(new T.ConeGeometry(.1,.22,8).rotateX(Math.PI/2).translate(0,0,.3),'#ff3b2a',.8),kug(.12,'#ffb02a',0,0,-.25,1,1,1.5,4,7)]),koerper(),20),drohnen=inst(eins([kug(.2,'#d8e0f4',0,0,0,1.2,.7,1.2,.15,12),kug(.09,'#ff2a4a',0,0,.2,1,1,.7,5,8),F(new T.TorusGeometry(.3,.03,6,18).rotateX(Math.PI/2).translate(0,.08,0),'#7deaff',1.6)]),koerper(),7),herzen=inst(eins([rohr(.17,.42,'#1c2a22',0,0,0,0,14),rohr(.175,.12,'#38ff8a',0,.06,0,1.5,14),rohr(.175,.07,'#38ff8a',0,-.10,0,1.5,14),rohr(.07,.08,'#c4c9d4',0,.25,0,0,8)]),koerper(),4),kippen=inst(eins([rohr(.055,.30,'#c9702a',0,-.36,0,.12,10),rohr(.055,.62,'#e9e6df',0,.10,0,.10,10),rohr(.057,.03,'#c9a24a',0,-.20,0,.2,10),rohr(.058,.05,'#5a5552',0,.42,0,0,10),rohr(.052,.07,'#ff5a14',0,.47,0,2.6,10,0,0,.035)]),koerper(),8);

// ================= Nachbearbeitung: nur ein weiches Leuchten, in 8 Bit und kleiner Aufloesung. Auf der kleinsten Stufe entfaellt sie ganz.
const voll=new T.Mesh(new T.PlaneGeometry(2,2)),VS=new T.Scene(),VC=new T.Camera();voll.frustumCulled=false;VS.add(voll);
const pass=(u,f)=>new T.ShaderMaterial({uniforms:u,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;'+f,depthTest:false,depthWrite:false});let bild,gl1,gl2;
const hell=pass({t:{value:null},px:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb;c*=.25;float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.42,.95,m),1.);}`);
const weich=pass({t:{value:null},d:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.20;c+=(texture2D(t,u+d*1.4).rgb+texture2D(t,u-d*1.4).rgb)*.22;c+=(texture2D(t,u+d*3.4).rgb+texture2D(t,u-d*3.4).rgb)*.13;c+=(texture2D(t,u+d*6.).rgb+texture2D(t,u-d*6.).rgb)*.05;gl_FragColor=vec4(c,1.);}`);
const fertig=pass({t:{value:null},g1:{value:null},ab:{value:0},not:{value:0},satt:{value:1},zeit_:{value:0}},`uniform sampler2D t,g1;uniform float ab,not,satt,zeit_;`.replace(/\bnot\b/,'rotr')+`void main(){vec2 q=u-.5;vec3 c=texture2D(t,u).rgb;if(ab>.001){c.r=texture2D(t,u+q*ab).r;c.b=texture2D(t,u-q*ab).b;}vec3 g=texture2D(g1,u).rgb*.85;c=1.-(1.-c)*(1.-min(g,1.));float l=dot(c,vec3(.3,.59,.11)),v=dot(q,q);c=mix(vec3(l),c,satt)*(1.-v*.7);c=mix(c,vec3(.8,.03,.02),rotr*smoothstep(.08,.5,v));c+=(fract(sin(dot(gl_FragCoord.xy+zeit_*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.012;gl_FragColor=vec4(c,1.);}`);fertig.uniforms.rotr=fertig.uniforms.not;
const breit=pass({t:{value:null},d:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.13;for(float i=1.;i<7.;i++){float w=.13*exp(-i*i*.075);c+=(texture2D(t,u+d*i).rgb+texture2D(t,u-d*i).rgb)*w;}gl_FragColor=vec4(c,1.);}`);
const quad=(m,z)=>{voll.material=m;R.setRenderTarget(z);R.render(VS,VC)};
let B=1,H=1,dist=20;const STUFEN=[{d:1,b:0,m:0},{d:1.25,b:1,m:0},{d:1.5,b:1,m:4},{d:2,b:1,m:4}];
function groesse(){B=innerWidth;H=innerHeight;const q=STUFEN[stufe],p=Math.min(devicePixelRatio||1,q.d);R.setPixelRatio(p);R.setSize(B,H,false);const w=Math.round(B*p),h=Math.round(H*p);cam.aspect=B/H;dist=Math.max(16.4,4.7/(Math.tan(23*Math.PI/180)*cam.aspect));cam.updateProjectionMatrix();
 for(const r of[bild,gl1,gl2])r?.dispose();bild=gl1=gl2=null;if(q.b){bild=new T.WebGLRenderTarget(w,h,{stencilBuffer:false,samples:q.m,minFilter:T.LinearFilter,magFilter:T.LinearFilter});const a=Math.round(w/5),b=Math.round(h/5);gl1=new T.WebGLRenderTarget(a,b,RT);gl2=new T.WebGLRenderTarget(a,b,RT)}objekte.x=99}
addEventListener('resize',groesse);
function male(){lichtkarte();schattenmaske();boden.visible=!aus.boden;R.setClearColor(0,1);const b=bild&&!aus.bloom;R.setRenderTarget(b?bild:null);R.clear();if(!aus.alles)R.render(S,cam);if(!b)return;const w=weich.uniforms,f=fertig.uniforms;
 hell.uniforms.t.value=bild.texture;hell.uniforms.px.value.set(1.2/bild.width,1.2/bild.height);quad(hell,gl1);w.t.value=gl1.texture;w.d.value.set(1/gl1.width,0);quad(weich,gl2);w.t.value=gl2.texture;w.d.value.set(0,1/gl1.height);quad(weich,gl1);f.t.value=bild.texture;f.g1.value=gl1.texture;quad(fertig,null)}


// ================= Ablauf
let profil={marken:0,kauf:{},held:'blitz',helden:['blitz'],nacht:1,wahl:1};try{Object.assign(profil,JSON.parse(localStorage.getItem('kurzschluss-profil')||'{}'))}catch{}const sichern=()=>{try{localStorage.setItem('kurzschluss-profil',JSON.stringify(profil))}catch{}};
const koop={rolle:null,summen:{},alt:null,name:'',start:0,still:0};let art='endlos';try{if(localStorage.getItem('kurzschluss-art')==='tour')art='tour'}catch{}
let s=L.neu(club,Math.random,'tour',{held:profil.held}),modus='start',zeit=0,wackel=0,langsam=0,faktor=1,ab=0,rest=0,alt=0,gesagt={},tippBis=0,puffer=null,kx=0,kz=0,zoom=1,lichtI=1,strom=0,ko=0,letztStufe=-1,rekord=0,strl=0,nebelZ=.3,dropAlt=false,bilder=[],ruckel=0;
try{rekord=+localStorage.getItem('kurzschluss-rekord')||0}catch{}
const ringe=[],lichter=[];
const ring=(x,z,r,f,l=.45)=>{if(ringe.length>7)ringe.shift();ringe.push({x,z,r,f,l,m:l})},leucht=(x,y,z,f,i,l)=>{if(lichter.length>=NF)lichter.shift();lichter.push({x,y,z,f,i,l,m:l})};
const CY=[.2,.65,1.25],WE=[.8,1.1,1.5],GE=[1.6,.9,.2],MA=[1.5,.2,.8],RO=[1.6,.15,.08],GR=[.3,1.6,.6],OR=[1.6,.5,.1];
const held={};
function farben(){const f=CLUB[s.club];for(const[k,n]of[['bodD','_b'],['bodN','_b_n'],['wanD','_w']])U[k].value=tex(s.club+n);U.mass.value=f.mass;U.hell.value=f.hell;U.rim.value.set(f.rim);U.neonA.value.set(f.a);U.neonB.value.set(f.b);U.nassU.value=f.nass;U.stil.value=L.CLUBS.indexOf(s.club);for(const n of['fass','box','auto'])OBJ[n].l=[];for(const a of s.autos)stell(AUTOART[s.club],a.x,0,a.z,a.rz);objekte.x=99;sichten.clear();leichen.length=0;U.heldF.value.set(L.HELDEN[s.held].farbe)}
const titelStart=()=>{Ton.start();Ton.spiele(wahlTitel[s.club])};
function sag(id,t,d=4){if(gesagt[id])return;gesagt[id]=1;$('tipp').textContent=t;tippBis=zeit+d}
function ruf(t,x,z,k=''){const d=document.createElement('div');d.textContent=t;d.className='ruf '+k;tmp.set(x,1.6,z).project(cam);d.style.left=clamp((tmp.x+1)/2*B,70,B-70)+'px';d.style.top=clamp((1-tmp.y)/2*H,130,H-150)+'px';$('rufe').append(d);setTimeout(()=>d.remove(),760)}
const uhr=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');let bestZeit={};try{bestZeit=JSON.parse(localStorage.getItem('kurzschluss-zeit4')||'{}')}catch{}
const zeige=i=>{for(const k of['start','wahl','halt','ende','shop','lobby','kaempfer','optionen'])$(k).hidden=k!==i};
function neuesSpiel(){Ton.start();{const k=koop.rolle;s=L.neu(club,Math.random,k?'endlos':art,{extra:profil.kauf,held:profil.held,nacht:k?koop.nacht||1:art==='endlos'?profil.wahl:1});if(k){s.koop={rolle:k,mit:{}};koop.summen={};koop.alt=null;koop.still=0;Netz.yieldSchaden.length=0;for(const q in kumpel)delete kumpel[q]}}modus='spiel';markenWeg();farben();gesagt={};strom=0;letztStufe=-1;puffer=null;zug=null;ringe.length=lichter.length=0;blitze=[];zeige('');$('hud').hidden=false;$('hud').className='';Ton.gedaempft(false);titelStart();Ton.kombo(0);
 sag('a',matchMedia('(pointer:fine)').matches?W('WASD zum Laufen, Klick oder Leertaste zum Blitzen. Geschossen wird von selbst.','WASD to move, click or space to dash. You shoot automatically.'):W('Finger auflegen und ziehen: Du läufst. Geschossen wird von selbst.','Touch and drag to run. You shoot automatically.'),5)}
const ICON={kette:'<path d="M8 14 26 24 20 34 42 30 36 44 56 50" /><circle cx="8" cy="14" r="4"/><circle cx="42" cy="30" r="4"/><circle cx="56" cy="50" r="4"/>',welle:'<circle cx="32" cy="32" r="7"/><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="25"/>',kugel:'<circle cx="32" cy="32" r="21" stroke-dasharray="5 8"/><circle cx="32" cy="11" r="6" fill="currentColor"/><circle cx="50" cy="43" r="6" fill="currentColor"/><circle cx="14" cy="43" r="6" fill="currentColor"/>',akku:'<rect x="10" y="20" width="40" height="24" rx="5"/><path d="M55 28v8M19 27v10M28 27v10M37 27v10"/>',spur:'<path d="M8 52C18 40 14 32 26 30S40 20 54 10"/><path d="M20 54c6-5 6-9 13-11M34 50c4-6 9-7 14-14"/>',gewitter:'<path d="M18 28a10 10 0 0 1 3-19 14 14 0 0 1 26 3 8 8 0 0 1 0 16z"/><path d="M34 32 26 44h9l-5 13"/>',echo:'<path d="M12 48 34 26M24 25h11v11"/><path d="M28 52 52 28M41 27h12v12" stroke-dasharray="5 5"/>',laser:'<path d="M10 32h44"/><path d="M10 24v16M46 24l8 8-8 8M20 20l4 4M20 44l4-4"/>',platten:'<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="8"/><path d="M32 18a14 14 0 0 1 14 14"/>',raketen:'<path d="M42 10c8-2 12 2 10 10L34 38l-10-8zM24 30l-10 2-4 8 12-2M34 38l-2 10-8 6 2-12M14 50l8-8"/>',bass:'<path d="M10 24h8l12-10v36L18 40h-8z"/><path d="M38 24c4 5 4 11 0 16M46 17c8 9 8 21 0 30"/>',drohne:'<circle cx="32" cy="34" r="11"/><circle cx="32" cy="34" r="3" fill="currentColor"/><path d="M12 18h14M38 18h14M19 18l6 8M45 18l-6 8"/>',nebel:'<path d="M12 40c0-8 8-10 11-7 1-9 17-10 18 0 8-2 12 4 10 9"/><path d="M12 48h30M22 55h30"/>',strobo:'<circle cx="32" cy="32" r="9"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/>',magnet:'<path d="M16 12v22a16 16 0 0 0 32 0V12H38v22a6 6 0 0 1-12 0V12z"/><path d="M16 21h10M38 21h10M10 52l5-5M54 52l-5-5M32 60v-5"/>',tempo:'<path d="M10 42V26l10 4 8-6 12 12c6 3 14 2 14 8v4H10z"/><path d="M28 34l4-4M34 39l4-4"/>',herz:'<rect x="20" y="14" width="24" height="42" rx="5"/><path d="M28 9h8M32 26v18M23 35h18"/>'},KF={laser:'#ff5140',platten:'#ff4a9e',raketen:'#ffb02a',bass:'#b18cff',drohne:'#7dff9e',nebel:'#7dff2a',strobo:'#ffffff',tempo:'#ffc93f',magnet:'#59e6ff',kette:'#59e6ff',welle:'#ff4a9e',kugel:'#ffc93f',akku:'#7dff9e',spur:'#59e6ff',gewitter:'#b18cff',echo:'#ff4a9e',herz:'#7dff9e'};
let wahlAb=0;
function karten(){wahlAb=performance.now()+260;$('mischen').hidden=s.mischen<1;$('mischen').textContent=W('Neu mischen','Reroll')+' ('+s.mischen+')';$('karten').className=s.karten.length>3?'vier':'';$('karten').innerHTML=s.karten.map((k,i)=>{if(k.startsWith('evo:')){const w=k.slice(4),e=L.EVO[w];return`<button class="evo" data-k="${k}" style="--f:#ffc93f"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${ICON[w]}</svg><span><b>${e[1]}</b><u>${W('Verwandlung','Evolution')}</u><small>${e[2]}</small></span></button>`}const n=L.stufe(s,k),pa=L.EVO[k]&&!s.evo[k]?L.KARTEN[L.EVO[k][0]][0]:'';return`<button data-k="${k}" style="--f:${KF[k]};animation-delay:${i*70}ms"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg><span><b>${L.KARTEN[k][0]}</b>${n?'':`<u>${W('Neu','New')}</u>`}<small>${n?L.KARTEN[k][2]:L.KARTEN[k][1]}${pa&&n>1?` <i class="pa">${W(`Mit ${pa} auf Stufe 5: Verwandlung`,`Evolves with ${pa} at level 5`)}</i>`:''}</small><em>${[1,2,3,4,5].map(j=>`<i class="${j<=n?'an':j===n+1?'neu':''}"></i>`).join('')}</em></span></button>`}).join('');zeige('wahl');K('stufe',{laut:.8});Ton.gedaempft(true);knueppelWeg()}
$('karten').onclick=e=>{const b=e.target.closest('button');if(!b||performance.now()<wahlAb||!s.karten)return;K(b.dataset.k.startsWith('evo:')?'klick':'wahl',{laut:.8});L.waehle(s,b.dataset.k);zeige('');Ton.gedaempft(false);alt=0};
function halt(an){if(an&&modus!=='spiel')return;if(s.koop){$('halt').hidden?zeige(an?'halt':''):zeige('');return}if(!an&&modus!=='pause')return;modus=an?'pause':'spiel';if(an){zeige('halt');Ton.gedaempft(true);knueppelWeg()}else{zeige(s.modus==='wahl'?'wahl':'');Ton.gedaempft(s.modus==='wahl');alt=0}}
$('nochmal').onclick=()=>koop.rolle==='host'?koopStart():koop.rolle==='gast'?(zeige('lobby'),lobby()):neuesSpiel();$('aufgeben').onclick=()=>koop.rolle==='host'?koopStart():koop.rolle?0:neuesSpiel();$('pause').onclick=()=>halt(true);$('weiter').onclick=()=>halt(false);
$('nacht').onclick=()=>{Ton.start();club=L.CLUBS[(L.CLUBS.indexOf(s.club)+1)%4];L.naechsterClub(s,club);modus='spiel';farben();strom=0;zeige('');$('hud').hidden=false;$('hud').className='';Ton.gedaempft(false);titelStart();gesagt.n=0;sag('n',CLUB[club].name+W(': Hier sind sie stärker.',': They are stronger here.'),4)};
for(const b of document.querySelectorAll('[data-art]'))b.onclick=()=>{art=b.dataset.art;merke('kurzschluss-art',art);menue()};$('play').onclick=()=>{koop.rolle=null;neuesSpiel()};
// ---------- Clubwahl
function menue(){const c=CLUB[club];$('mk').textContent=zahl(profil.marken);document.documentElement.style.setProperty('--club',c.a);$('cname').textContent=c.name;$('cart').textContent=c.art;
 $('helden').innerHTML=Object.entries(L.HELDEN).map(([k,h])=>{const da=profil.helden.includes(k);return`<button data-h="${k}" aria-pressed="${k===profil.held}" style="--a:${h.farbe}"><b>${h.name}</b><small>${h.text}</small>${da?'':`<u>${h.preis} ◆</u>`}</button>`}).join('');
 $('nachtz').hidden=profil.nacht<2||art!=='endlos';$('nwert').textContent=W('Nacht ','Night ')+profil.wahl;$('nminus').disabled=profil.wahl<2;$('nplus').disabled=profil.wahl>=profil.nacht;
 {const t=Ton.TITEL[wahlTitel[club]];$('tname').textContent=t.titel;$('tvon').textContent=t.spuren?t.bpm+' BPM':t.von.replace('Steven (QuantenBeatz)','QuantenBeatz')}
 $('waren').innerHTML=Object.entries(L.LADEN).map(([k,[n,w,p]])=>{const x=profil.kauf[k]||0,voll=x>=p.length;return`<button data-w="${k}" ${voll||profil.marken<p[x]?'disabled':''}><span><b>${n}</b><small>${w}</small><em>${p.map((_,i)=>`<i class="${i<x?'an':''}"></i>`).join('')}</em></span><u>${voll?W('Voll','Max'):p[x]+' ◆'}</u></button>`}).join('');$('mk2').textContent=W(`Du hast ${zahl(profil.marken)} ◆. Marken bekommst du in jeder Runde.`,`You have ${zahl(profil.marken)} ◆. You earn tokens in every run.`);
 for(const b of document.querySelectorAll('[data-art]'))b.setAttribute('aria-checked',b.dataset.art===art);$('best').textContent=art==='tour'?W('6 Wellen und ein Boss','6 waves and a boss'):bestZeit[club]?W('Rekord ','Best ')+uhr(bestZeit[club]):W('So lange du durchhältst','As long as you last')}
function optionen(){for(const b of $('sprache').children)b.setAttribute('aria-pressed',b.dataset.l===Sp.lang);for(const b of $('stroboz').children)b.setAttribute('aria-pressed',b.dataset.s===(strobo?'1':'0'));for(const b of $('tonz').children)b.setAttribute('aria-pressed',b.dataset.s===(tonAn?'1':'0'));$('grafik').textContent=guete<0?W('Automatisch','Automatic'):W(['Sparsam','Mittel','Gut','Maximal'],['Low','Medium','High','Ultra'])[guete]}
let optVon='start',tonAn=true;const optAuf=v=>{optVon=v;optionen();zeige('optionen')};$('mehr').onclick=()=>optAuf('start');$('opt2').onclick=()=>optAuf('halt');$('optzu').onclick=()=>zeige(optVon);
$('sprache').onclick=e=>{const l=e.target.dataset.l;if(!l)return;Sp.setz(l);hz={};menue();optionen()};$('stroboz').onclick=e=>{const q=e.target.dataset.s;if(!q)return;strobo=q==='1';merke('kurzschluss-strobo',strobo?'an':'aus');optionen()};$('tonz').onclick=e=>{const q=e.target.dataset.s;if(!q)return;Ton.start();if((q==='1')!==tonAn)tonAn=Ton.schalter();optionen()};
$('figur').onclick=()=>{menue();zeige('kaempfer')};for(const b of document.querySelectorAll('[data-zu]'))b.onclick=()=>zeige('start');
// Bedienklaenge fuer jeden Knopf
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('#karten')||b.closest('#waren')||b.closest('#helden')||b.id==='blitz'||b.id==='ult')return;Ton.start();if(b.id==='play'||b.id==='llos'||b.id==='nochmal'||b.id==='nacht'||b.id==='aufgeben')K('los',{laut:.7});else if(b.matches('[data-zu]')||b.id==='lzu'||b.id==='optzu'||b.id==='zurueck'||b.id==='zurueck2'||b.id==='weiter')K('zu',{laut:.6});else if(b.closest('#modi,.paar,#nachtz,#buehne,#tv'))K('tab',{laut:.6});else K('klick',{laut:.6})},true);
// ---------- Zusammen spielen
const lobby=()=>{const im=Netz.imSaal(),host=koop.rolle==='host',w=Netz.wartet();
 if(modus!=='spiel'&&!$('lobby').hidden){$('lstat').textContent=Netz.meldung||(im?host?(Netz.kollegen().length?W('Alle da? Dann los.','Everyone here? Let\'s go.'):W('Schick den Link an deine Freunde. Sie landen direkt hier.','Send the link to your friends. It brings them right here.')):W('Du bist drin. Gleich startet der Gastgeber.','You\'re in. The host will start soon.'):Netz.linkCode()?W('Du wurdest eingeladen. Tipp auf Mitspielen.','You\'ve been invited. Tap Join.'):'');
 $('lrunden').replaceChildren(...(im?[{name:koop.name+W(' (du)',' (you)')},...Netz.kollegen()].map(p=>{const d=document.createElement('div');d.textContent=p.name+(p.host?W(' · Gastgeber',' · Host'):'');return d}):[]));
 const frei=!im&&!w&&Netz.zustand!=='verbindet';$('lauf').hidden=!frei;$('lbei').hidden=!frei;$('leinl').hidden=!(im&&host);$('llos').hidden=!(im&&host);$('llos').textContent=Netz.kollegen().length?W('Los gehts','Let\'s go'):W('Schon mal anfangen','Start already');$('lname').hidden=!frei;$('lcode').textContent=Netz.code}
 if(im&&koop.rolle==='gast'){const h=Netz.kollegen().find(k=>k.host),a=h?.p.start;if(a&&typeof a==='object'&&+a.t!==koop.start&&modus!=='spiel'){koop.start=+a.t;if(L.CLUBS.includes(a.club))club=a.club;koop.nacht=clamp(+a.nacht||1,1,10);neuesSpiel()}}};
const name_=()=>{const n=($('lname').value||'Raver').replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,14)||'Raver';merke('kurzschluss-name',n);return n};Netz.an(()=>lobby());
const lobbyAuf=()=>{try{$('lname').value=localStorage.getItem('kurzschluss-name')||''}catch{}zeige('lobby');const c=Netz.linkCode();if(c)$('lcodein').value=c;$('lauf').classList.toggle('leise',!!c);$('lbeit').classList.toggle('haupt',!!c);lobby()};
$('zusammen').onclick=lobbyAuf;$('lzu').onclick=()=>{Netz.verlasse();koop.rolle=null;if(location.search)history.replaceState(null,'',location.pathname);zeige('start')};
$('lauf').onclick=async()=>{Ton.start();koop.name=name_();koop.rolle='host';koop.nacht=profil.wahl;try{await Netz.eroeffne(koop.name,CLUB[club].name)}catch{koop.rolle=null}lobby()};
$('lbeit').onclick=async()=>{Ton.start();titelStart();koop.name=name_();koop.rolle='gast';koop.start=0;try{await Netz.beitritt($('lcodein').value,koop.name)}catch{koop.rolle=null}lobby()};
$('lcodein').oninput=()=>{const e=$('lcodein');e.value=Netz.sauber(e.value.includes('r=')?e.value.split('r=')[1]:e.value)};
const kopiere=async()=>{try{await navigator.clipboard.writeText(Netz.link());$('lkop').textContent=W('Kopiert','Copied')}catch{prompt(W('Link zum Kopieren','Link to copy'),Netz.link())}setTimeout(()=>$('lkop').textContent=W('Link kopieren','Copy link'),1800)};$('lkop').onclick=kopiere;
$('lteil').onclick=async()=>{const d={title:'Strobe Riot',text:koop.name+W(' lädt dich auf eine Runde Strobe Riot ein. Tipp auf den Link, dann bist du drin.',' invites you to a round of Strobe Riot. Tap the link and you are in.'),url:Netz.link()};if(navigator.share)try{await navigator.share(d)}catch(e){if(e.name!=='AbortError')kopiere()}else kopiere()};
// Bildschirm anlassen, solange gespielt oder gewartet wird
let wache=null;const wachBleiben=async()=>{try{if(!document.hidden&&navigator.wakeLock&&(!wache||wache.released))wache=await navigator.wakeLock.request('screen')}catch{}};addEventListener('pointerdown',wachBleiben);
$('llos').onclick=()=>koopStart();function koopStart(){koop.start=Date.now();koop.nacht=profil.wahl;Netz.schliesse();Netz.meldeStart({t:koop.start,club,nacht:koop.nacht});neuesSpiel()}
const merke=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const clubSchritt=d=>{club=L.CLUBS[(L.CLUBS.indexOf(club)+d+4)%4];merke('kurzschluss-club',club);s=L.neu(club,Math.random,'tour',{held:profil.held});farben();menue();titelStart();blende=.8};$('cz').onclick=()=>clubSchritt(-1);$('cv').onclick=()=>clubSchritt(1);
{let x0=null;const e=$('start');e.addEventListener('pointerdown',q=>{x0=q.target.closest('#menue')?null:q.clientX});e.addEventListener('pointerup',q=>{if(x0===null)return;const d=q.clientX-x0;x0=null;if(Math.abs(d)>45){Ton.start();K('tab',{laut:.6});clubSchritt(d<0?1:-1)}})}
$('tv').onclick=()=>{const l=Object.keys(Ton.TITEL).filter(k=>Ton.TITEL[k].club===club);wahlTitel[club]=l[(l.indexOf(wahlTitel[club])+1)%l.length];merke('kurzschluss-titel5',JSON.stringify(wahlTitel));menue();titelStart()};
$('helden').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.h;if(!profil.helden.includes(k)){if(profil.marken<L.HELDEN[k].preis){Ton.start();K('nein',{laut:.6});b.animate?.([{translate:'-5px'},{translate:'5px'},{translate:'0'}],{duration:160});return}profil.marken-=L.HELDEN[k].preis;profil.helden.push(k);Ton.start();K('evo',{laut:.7})}else{Ton.start();K('wahl',{laut:.6})}profil.held=k;sichern();s=L.neu(club,Math.random,'tour',{held:k});farben();menue()};
$('nminus').onclick=()=>{profil.wahl--;sichern();menue()};$('nplus').onclick=()=>{profil.wahl++;sichern();menue()};
$('laden').onclick=$('laden2').onclick=()=>{menue();zeige('shop')};$('waren').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.w,p=L.LADEN[k][2],x=profil.kauf[k]||0;if(x>=p.length||profil.marken<p[x])return;profil.marken-=p[x];profil.kauf[k]=x+1;sichern();Ton.start();K('kauf',{laut:.8});menue()};
$('mischen').onclick=()=>{if(L.mischeNeu(s)){karten()}};
$('zurueck').onclick=$('zurueck2').onclick=()=>{if(koop.rolle){Netz.verlasse();koop.rolle=null}modus='start';s=L.neu(club);farben();s=L.neu(club,Math.random,'tour',{held:profil.held});farben();$('hud').hidden=true;Ton.gedaempft(false);Ton.kombo(9);titelStart();menue();zeige('start')};
$('grafik').onclick=()=>{guete=guete>2?-1:guete+1;merke('kurzschluss-grafik5',guete);gesperrt=9;setzStufe(guete<0?1:guete);optionen()};$('test').onclick=()=>leistungstest();if(guete>=0)stufe=guete;
$('ult').onpointerdown=e=>{e.preventDefault();e.stopPropagation();ult()};$('blitz').onpointerdown=e=>{e.preventDefault();e.stopPropagation();blitzen()};
function blitzen(){const g=s.geh,l=Math.hypot(g.x,g.z);sprung(l>.05?g.x:Math.sin(s.h.blick),l>.05?g.z:Math.cos(s.h.blick))}
function ult(){if(modus==='spiel'&&s.modus!=='wahl')L.kurzschluss(s)}
function sprung(x,z){if(modus!=='spiel')return;Ton.start();if(!L.springe(s,x,z,false))puffer={x,z,bis:zeit+.18}}
// ---------- Steuerung: Finger auflegen und ziehen = sofort volles Tempo. Zweiter Finger, Blitzknopf oder kurzer Wisch = Blitzsprung.
let zug=null;const c=$('c'),kn=$('knueppel'),kk=kn.firstElementChild,TOT=2.5,RAD=18;
c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});c.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
function knueppelWeg(){zug=null;s.geh={x:0,z:0};kn.hidden=true}
const knZeig=()=>{kn.style.transform=`translate(${zug.x}px,${zug.y}px)`;kk.style.transform=`translate(${zug.rx*30}px,${zug.ry*30}px)`};
const finger=new Map();
c.addEventListener('pointerdown',e=>{if(modus!=='spiel'||s.modus==='wahl')return;Ton.start();
 if(e.pointerType==='mouse'){if(e.button===2){ult();return}const q=boden2(e.clientX,e.clientY);if(q)sprung(q.x-s.h.x,q.z-s.h.z);return}
 try{c.setPointerCapture(e.pointerId)}catch{}
 if(zug){finger.set(e.pointerId,{x:e.clientX,y:e.clientY,f:0});return}
 zug={id:e.pointerId,ax:e.clientX,ay:e.clientY,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:e.timeStamp,p:[e.clientX,e.clientY,e.timeStamp],rx:0,ry:0};kn.hidden=false;knZeig()});
c.addEventListener('contextmenu',e=>e.preventDefault());
c.addEventListener('pointermove',e=>{const f=finger.get(e.pointerId);if(f){const x=e.clientX-f.x,y=e.clientY-f.y;if(!f.f&&Math.hypot(x,y)>16){f.f=1;sprung(x,y)}return}
 if(!zug||e.pointerId!==zug.id)return;const X=e.clientX,Y=e.clientY,t=e.timeStamp;zug.x=X;zug.y=Y;let x=X-zug.ax,y=Y-zug.ay,l=Math.hypot(x,y);
 // Schnelle Fingerbewegung zaehlt sofort als neue Richtung, ohne erst zurueck zur Mitte zu muessen
 zug.p.push(X,Y,t);while(zug.p.length>6&&t-zug.p[0]>-1&&t-zug.p[2]>34)zug.p.splice(0,3);const q=zug.p,bx=X-q[0],by=Y-q[1],b=Math.hypot(bx,by);
 if(b>4&&b/Math.max(8,t-q[2])>.16){const k=Math.min(1,b/9),sx=x/(l||1)*(1-k)+bx/b*k,sy=y/(l||1)*(1-k)+by/b*k,m=Math.hypot(sx,sy)||1;x=sx/m*RAD;y=sy/m*RAD;l=RAD;zug.ax=X-x;zug.ay=Y-y}
 else if(l>RAD){zug.ax=X-x/l*RAD;zug.ay=Y-y/l*RAD}
 if(l>TOT){s.geh={x:x/l,z:y/l}}zug.rx=x/(l||1);zug.ry=y/(l||1);knZeig()});
const los=(e,ok)=>{const f=finger.get(e.pointerId);if(f){finger.delete(e.pointerId);if(ok&&!f.f)blitzen();return}if(!zug||e.pointerId!==zug.id)return;const x=e.clientX-zug.x0,y=e.clientY-zug.y0;if(ok&&e.timeStamp-zug.t0<190&&Math.hypot(x,y)>22)sprung(x,y);knueppelWeg()};
c.addEventListener('pointerup',e=>los(e,1));c.addEventListener('pointercancel',e=>los(e,0));
const peil=new T.Raycaster(),ebene=new T.Plane(new T.Vector3(0,1,0),-.6),pkt=new T.Vector3();function boden2(x,y){peil.setFromCamera(new T.Vector2(x/B*2-1,1-y/H*2),cam);return peil.ray.intersectPlane(ebene,pkt)}
const taste={};addEventListener('keydown',e=>{if(e.repeat)return;const k=e.key.toLowerCase();taste[k]=1;if(k==='escape'||k==='p')halt(modus==='spiel');if(modus==='spiel'){if(k===' '){e.preventDefault();const q=lauf();s.geh=q.x||q.z?q:s.geh;blitzen()}if(k==='e'||k==='enter')ult();if(s.modus==='wahl'&&'1234'.includes(k))$('karten').children[+k-1]?.click()}});addEventListener('keyup',e=>taste[e.key.toLowerCase()]=0);
const lauf=()=>{const x=(taste.d||taste.arrowright?1:0)-(taste.a||taste.arrowleft?1:0),z=(taste.s||taste.arrowdown?1:0)-(taste.w||taste.arrowup?1:0),l=Math.hypot(x,z)||1;return{x:x/l,z:z/l}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt(true);Ton.pause(document.hidden);alt=0});

const ORG=[1.7,.55,.10],LIL=[1.0,.35,1.6];const striche=[];const strich=(e,f,l)=>{if(striche.length>14)striche.shift();striche.push({x0:e.x0,z0:e.z0,x1:e.x1,z1:e.z1,f,l,m:l})};
const FA={box:OR,kriecher:[1.6,.3,.12],flitzer:[1.0,1.5,.12],werfer:[.25,1.6,.6],brocken:WE,swat:RO,bombe:ORG,laser:LIL,boss:RO};
let titelNr=0,mk_=0;const HART=['kraftwerk','nebelraum','trafohaus'];
function ereignisse(){let tode=0;for(const e of s.ereig){const a=e.art;
 if(a==='sprung'&&e.leer){K('dash',{laut:.22,rate:1.5});funken(e.x0,.4,e.z0,WE,5,2)}
 if(a==='sprung'&&!e.leer){K('dash',{laut:.55,rate:zuf(.92,1.1)});strich(e,CY,.3);for(let i=0;i<9;i++){const t=i/8;TP.neu(lerp(e.x0,e.x1,t),.7,lerp(e.z0,e.z1,t),zuf(-.6,.6),zuf(.2,1),zuf(-.6,.6),.35,CY,.24,0,-1.5,-.7)}blitz(e.x0,.8,e.z0,e.x1,.8,e.z1,.30,CY,.26,.2);blitz(e.x0,.5,e.z0,e.x1,.9,e.z1,.12,WE,.3,.42);ring(e.x0,e.z0,1.5,CY,.3);leucht(e.x1,1,e.z1,CY,1.6,.2);wackel=Math.max(wackel,.09);funken(e.x0,.6,e.z0,CY,8,3);if(gesagt.a&&!gesagt.b)tippBis=Math.min(tippBis,zeit+1.2)}
 if(a==='laser'){K('laser',{laut:.34,rate:zuf(.94,1.06),min:.08});blitz(e.x0,1.1,e.z0,e.x1,.9,e.z1,.24,[2.2,.25,.15],.18,0);strich(e,[1.8,.2,.1],.18);stern(e.x0,1.1,e.z0,RO,.7,.1)}
 if(a==='wurf')K('dash',{laut:.25,rate:1.7});if(a==='raketen')K('schuss',{laut:.45,rate:.75});if(a==='drohne')K('laser',{laut:.09,rate:1.5,min:.07});if(a==='bass')K('welle',{laut:.42,rate:.8});
 if(a==='knall'){K('explosion',{laut:.55,rate:1.25,min:.04});feuer(e.x,e.z,1.6);ring(e.x,e.z,e.r,OR,.4);wackel=Math.max(wackel,.2)}
 if(a==='zuend')K('alarm',{laut:.3,rate:1.6,min:.08});
 if(a==='boeslaser'){K('laser',{laut:.5,rate:.62,min:.06});blitz(e.x0,1.25,e.z0,e.x1,1,e.z1,.34,[1.6,.45,2.4],.24,0);strich(e,[1.4,.4,2],.24)}
 if(a==='sub'){K('kurzschluss',{laut:.4,rate:1.5});K('welle',{laut:.6,rate:.5});ring(e.x,e.z,5.4,LIL,.5);ring(e.x,e.z,3.6,LIL,.35);leucht(e.x,1,e.z,LIL,3,.3);wackel=Math.max(wackel,.14)}
 if(a==='perfekt'){K('bereit',{laut:.5,rate:1.5});stern(e.x,1,e.z,GE,2,.25);ring(e.x,e.z,3.2,GE,.4);leucht(e.x,1,e.z,GE,2.4,.35);ruf(W('Konter!','Counter!'),e.x,e.z,'g');langsam=.32;faktor=.28;navigator.vibrate?.(30)}
 if(a==='auftrag'){const[t,h]=L.AUFTRAG[e.name];ruf(t,s.h.x,s.h.z-2.4,'g');delete gesagt.au;sag('au',h,3.2);K('alarm',{laut:.3,rate:1.3});K('schlag',{laut:.3})}
 if(a==='punkt'){K('bereit',{laut:.5});ring(e.x,e.z,3,GE,.5);leucht(e.x,1,e.z,GE,2.5,.4);Ton.wunsch('voll',8)}
 if(a==='geschafftA'){K('sieg',{laut:.7});ruf(W('Geschafft! +8 Marken','Done! +8 tokens'),e.x,e.z-1.5,'g');ring(e.x,e.z,6,GE,.7);Ton.wunsch('break',1)}
 if(a==='verpasst')ruf(W('Zu langsam','Too slow'),s.h.x,s.h.z-1.5,'r');
 if(a==='unten'){K('ende',{laut:.7});ruf(W('Am Boden!','You\'re down!'),e.x,e.z,'r');delete gesagt.un;sag('un',W('Dein Team kann dir aufhelfen. Sie müssen neben dir stehen.','Your team can revive you. They have to stand next to you.'),5)}
 if(a==='auf'){K('kurzschluss',{laut:.7});ruf(W('Wieder da!','Back up!'),e.x,e.z,'g');ring(e.x,e.z,4,GR,.6)}
 if(a==='evo'){K('evo',{laut:1});ruf(L.EVO[e.k][1]+'!',s.h.x,s.h.z-2,'g');ring(s.h.x,s.h.z,6,GE,.8);leucht(s.h.x,1,s.h.z,GE,4,.7)}
 if(a==='marke'){K('kauf',{laut:.4});ruf('+'+e.n+W(' Marken',' tokens'),e.x,e.z,'t')}
 if(a==='zweite'){K('kurzschluss',{laut:1});ruf(W('Zweite Chance!','Second chance!'),e.x,e.z,'g');ring(e.x,e.z,7,GR,.8);leucht(e.x,1,e.z,GR,5,.7);wackel=.5}
 if(a==='phase'){Ton.wunsch(e.name==='blackout'?'break':'voll',e.name==='blackout'?4:8);const[t,h]=L.PHASEN[e.name];ruf(t+'!',s.h.x,s.h.z-2.4,'g');delete gesagt.ph;sag('ph',h,3.2);K('alarm',{laut:.4,rate:.7});K('welle',{laut:.7,rate:.45})}
 if(a==='phaseEnde'){K('licht',{laut:.5});ruf(W('Überstanden','Survived'),e.x,e.z-1.5)}
 if(a==='zuendung'){s.zuend=.3;K('explosion',{laut:.5,rate:.9});K('schlag',{laut:.5});wackel=Math.max(wackel,.18);for(let i=0;i<s.heiss.length;i++)if(s.heiss[i]){const x=-11+(i%L.KX+.5)*L.KL,z=-15.125+(Math.floor(i/L.KX)+.5)*L.KL;if(Math.abs(z-kz)<9&&Math.abs(x-kx)<8){schein(x,z,2.4,ORG,1);if(Math.random()<.5)funken(x,.1,z,ORG,4,5,9,.6,.2);leucht(x,.5,z,ORG,1.1,.3)}}}
 if(a==='gitter')K('zap0',{laut:.3,rate:.5});
 if(a==='geschafft'){K('sieg',{laut:1});ruf(W('5 Minuten! Nacht '+s.nacht+' geschafft','5 minutes! Night '+s.nacht+' cleared'),s.h.x,s.h.z-2.6,'g');if(profil.nacht<=s.nacht){profil.nacht=Math.min(10,s.nacht+1);sichern()}}
 if(a==='einschlagR'){K('explosion',{laut:.26,rate:1.7,min:.05});feuer(e.x,e.z,s.evo.raketen?1.25:.8)}
 if(a==='basswelle'){K('welle',{laut:e.gross?.8:.4,rate:e.gross?.55:.7});if(e.gross)wackel=Math.max(wackel,.25)}
 if(a==='blendung'){K('bereit',{laut:.3,rate:1.6});ring(e.x,e.z,6.5,WE,.35);leucht(e.x,3,e.z,WE,2.4,.25)}
 if(a==='blitz'){K('zap'+Math.floor(Math.random()*3),{laut:e.klein?.13:.26,rate:zuf(.9,1.25),min:.05});blitz(e.x0,e.klein?1:.75,e.z0,e.x1,.75,e.z1,e.klein?.1:.18,CY,.2,.28);if(!e.klein)leucht(e.x1,1,e.z1,CY,.8,.16)}
 if(a==='treffer'){K('treff',{laut:.30,rate:zuf(.9,1.1)});funken(e.x,.9,e.z,WE,5,4)}
 if(a==='tod'){tode++;const f=FA[e.g],gr=e.g==='brocken'||e.g==='swat';{const v=sichten.get(e.id);if(v&&e.id){if(leichen.length>26)leichen.shift();const w=Math.atan2(e.x-s.h.x,e.z-s.h.z),k=e.g==='boss'?0:zuf(2.5,6);leichen.push({m:v.m,x:e.x,z:e.z,dr:v.dr??0,gr:v.gr,t:0,vx:Math.sin(w)*k,vz:Math.cos(w)*k,gross:e.g==='boss'})}}K('tod',{laut:gr?.6:.32,rate:gr?.6:zuf(.85,1.2),min:.03});Ton.note(e.combo);funken(e.x,1,e.z,f,gr?16:6,gr?7:4.5);if(tode<8)klecks(e.x,e.z,gr?.95:zuf(.35,.65),f);if(gr)rauch(e.x,.8,e.z,2,1);if(gr||tode<4)leucht(e.x,1.1,e.z,f,gr?1.7:.8,.2);if(gr){ring(e.x,e.z,2.6,f);wackel=Math.max(wackel,.22);K('explosion',{laut:.35,rate:1.3})}if(e.combo&&e.combo%(s.art==='endlos'?100:25)===0)ruf('×'+e.combo+'!',e.x,e.z,'g')}
 if(a==='schock'){K('welle',{laut:.38,rate:zuf(.95,1.1)});ring(e.x,e.z,e.r,MA,.38)}
 if(a==='echo'){K('dash',{laut:.3,rate:1.35});blitz(e.x0,.7,e.z0,e.x1,.7,e.z1,.26,MA,.28,.3)}
 if(a==='einschlag'){K('zap0',{laut:.5,rate:.6});stern(e.x,.5,e.z,[.9,.7,1.8],1.6,.18);funken(e.x,.2,e.z,[.9,.7,1.8],8,6);blitz(e.x+zuf(-1,1),11,e.z-3,e.x,.1,e.z,.24,[.7,.5,1.6],.26,.5);ring(e.x,e.z,1.1,[.7,.5,1.6],.3);leucht(e.x,1.5,e.z,[.7,.5,1.6],1.8,.25)}
 if(a==='alarm'){for(let i=0;i<4;i++)setTimeout(()=>K('alarm',{laut:.25,rate:1+i*.12}),i*210)}
 if(a==='explosion'){K('explosion',{laut:.85});ring(e.x,e.z,3.3,OR,.5);feuer(e.x,e.z,2.3);wackel=.45;ruf(W('Bumm!','Boom!'),e.x,e.z,'g')}
 if(a==='schuss'){K('schuss',{laut:e.gross?.5:.28,rate:e.gross?.6:1});funken(e.x,1,e.z,MA,4,2)}
 if(a==='pariert'){K('zap1',{laut:.35,rate:1.5});funken(e.x,.8,e.z,MA,10,5)}
 if(a==='schlag'){K('schlag',{laut:.6});ring(e.x,e.z,e.r,RO,.4);wackel=Math.max(wackel,.26);funken(e.x,.2,e.z,OR,12,5)}
 if(a==='aua'){held.aua=s.zeit;K('aua',{laut:.8});wackel=.4;ab=.009;langsam=.05;faktor=.3;ring(e.x,e.z,3,WE,.45);leucht(e.x,1.2,e.z,RO,2.5,.35);funken(e.x,.9,e.z,WE,20,6);navigator.vibrate?.(60)}
 if(a==='kettenriss'&&e.n>=10)ruf(W('Kette gerissen','Combo lost'),s.h.x,s.h.z,'r');
 if(a==='bereit'){K('bereit',{laut:.7});sag('u',matchMedia('(pointer:fine)').matches?W('Voll geladen! Rechtsklick oder E löst die Überladung aus.','Fully charged! Right click or E triggers Overload.'):W('Voll geladen! Der gelbe Knopf räumt den Floor leer.','Fully charged! The yellow button clears the floor.'),5)}
 if(a==='kurzschluss'){K('kurzschluss',{laut:1});ring(e.x,e.z,10,CY,.75);ring(e.x,e.z,6,WE,.5);leucht(e.x,3,e.z,WE,5,.55);wackel=.55;ab=.01;langsam=.09;faktor=.4;for(let i=0;i<12;i++){const w=i/12*TAU;blitz(e.x,1,e.z,e.x+Math.cos(w)*8,.6,e.z+Math.sin(w)*8,.24,CY,.42,.6)}funken(e.x,1,e.z,CY,40,11,4,.9);gesagt.u=1}
 if(a==='kippeDa')sag('ki',W('Da liegt eine Kippe! Hol sie dir für eine Raucherpause.','There is a cigarette! Grab it for a smoke break.'),4);
 if(a==='kippe'){K('kippe',{laut:.9});ruf(W('Raucherpause!','Smoke break!'),e.x,e.z-1,'g');leucht(e.x,1,e.z,ORG,1.4,.5);rauch(e.x,1.2,e.z,5,1.1,[.55,.55,.6],1.6);sag('ki2',W('Du schießt schneller und der Rauch bremst Gegner. Danach hustest du kurz.','You shoot faster and the smoke slows enemies. You will cough afterwards.'),4.5)}
 if(a==='husten'){K('husten',{laut:.8});ruf(W('Hust!','Cough!'),e.x,e.z,'r');rauch(e.x,1.5,e.z,4,.7,[.5,.5,.55],1)}
 if(a==='herz'){K('herz',{laut:.8});funken(e.x,.6,e.z,GR,16,4);ruf(W('+1 Batterie','+1 battery'),e.x,e.z)}
 if(a==='welle'&&e.n>1)ruf(W('Welle ','Wave ')+e.n,s.h.x,s.h.z-2,'g');
 if(a==='welleFertig'){K('licht',{laut:.6});K('sieg',{laut:.35,takt:true});ruf(W('Floor gesichert','Floor secured'),s.h.x,s.h.z-2,'g')}
 if(a==='wahl')karten();if(a==='gewaehlt'&&s.koop){zeige('');Ton.gedaempft(false)}
 if(a==='perle')K('perle',{laut:.10,rate:zuf(.98,1.02),min:.06});
 if(a==='ereignis'){const[t,h]={moshpit:[W('Moshpit!','Mosh pit!'),W('Sie kreisen dich ein. Blitz dich raus!','They are closing in. Dash out!')],bomben:[W('Bombenstimmung!','Bomb squad!'),W('Triff sie früh, dann fliegen die anderen mit.','Hit them early and they take the others with them.')],schuetzen:[W('Laserschützen!','Laser snipers!'),W('Raus aus der Linie, bevor sie weiß wird.','Get off the line before it turns white.')],ansturm:[W('Ansturm!','Stampede!'),W('Eine ganze Welle Sprinter.','A whole wave of sprinters.')],security:[W('Security!','Security!'),W('Harte Brocken. Bleib in Bewegung.','Tough guys. Keep moving.')],flaschen:[W('Flaschenhagel!','Bottle rain!'),W('Weich den Würfen aus.','Dodge the throws.')]}[e.name];ruf(t,s.h.x,s.h.z-2.4,'g');delete gesagt.er;sag('er',h,2.6);K('alarm',{laut:.35,rate:.8});K('bruell',{laut:.35,rate:1.3})}
 if(a==='boss'){Ton.wunsch('break',2);K('bruell',{laut:1});wackel=1.1;ring(e.x,e.z,7,RO,1);delete gesagt['bo'+s.nacht];sag('bo'+s.nacht,CLUB[s.bossArt].boss+'! '+{techno:W('Weich den roten Kreisen aus.','Dodge the red circles.'),dnb:W('Spring durch seine Basswellen.','Dash through his bass waves.'),electro:W('Spring durch seine Schüsse.','Dash through his shots.'),rap:W('Geh aus dem Weg, wenn er losstürmt.','Get out of the way when he charges.')}[s.bossArt],4.5);$('hud').className='boss'}
 if(a==='bruell'){K('bruell',{laut:.8});wackel=.6;ring(e.x,e.z,6,RO,.7)}
 if(a==='ausholen')K('schuss',{laut:.5,rate:.45});
 if(a==='benommen'){K('schlag',{laut:.9,rate:.8});wackel=.4;ruf(W('Benommen! Doppelter Schaden','Stunned! Double damage'),e.x,e.z,'g')}
 if(a==='bossTot'){K('explosion',{laut:1,rate:.7});K('bruell',{laut:.9,rate:.7});K('sieg',{laut:.9});langsam=1.5;faktor=.22;wackel=1.2;for(let i=0;i<4;i++)ring(e.x,e.z,4+i*3,[RO,OR,CY,WE][i],.7+i*.25);leucht(e.x,3,e.z,WE,6,1);funken(e.x,2,e.z,OR,90,12,5,1.6);setTimeout(()=>K('licht',{laut:1}),900);if(e.weiter){$('hud').className='';langsam=.7;const l=s.club==='techno'?HART:Object.keys(Ton.TITEL).filter(k=>Ton.TITEL[k].club===s.club),n=l[(l.indexOf(Ton.pruef().lied)+1)%l.length];Ton.spiele(n);ruf(W('Boss erledigt!','Boss down!'),e.x,e.z,'g');delete gesagt.ti;sag('ti',W('Nächster Titel: ','Next track: ')+Ton.TITEL[n].titel,4)}}
 if(a==='ende'){K('ende',{laut:.8});K('explosion',{laut:.5});langsam=.8;faktor=.3;funken(e.x,.8,e.z,CY,40,7,5,1.2)}}
 s.ereig.length=0;if(tode>=5&&!still)wackel=Math.max(wackel,.16);if(tode>=(s.art==='endlos'?12:7))ruf(tode+W(' auf einmal!',' at once!'),s.h.x,s.h.z-1.5,'g')}
function schluss(){modus='ende';profil.marken+=s.marken;sichern();$('emk').textContent=W(`+${s.marken} Marken, jetzt ${profil.marken}`,`+${s.marken} tokens, now ${profil.marken}`);const end=s.art==='endlos',sieg=s.modus==='sieg',neu=end?s.zeit>(bestZeit[s.club]||0):s.punkte>rekord,altZeit=bestZeit[s.club];if(end&&neu){bestZeit[s.club]=Math.floor(s.zeit);merke('kurzschluss-zeit4',JSON.stringify(bestZeit))}if(s.punkte>rekord){rekord=s.punkte;try{localStorage.setItem('kurzschluss-rekord',rekord)}catch{}}$('hud').hidden=true;$('et').textContent=sieg?CLUB[s.club].name+W(' ist befreit!',' is yours!'):neu?W('Neuer Rekord!','New record!'):W('Akku leer','Out of power');$('epkt').textContent=end?uhr(s.zeit):zahl(s.punkte);
 $('ep').textContent=end?CLUB[s.club].name+': '+W(`${zahl(s.kills)} umgehauen, Stufe ${s.stufen+1}`,`${zahl(s.kills)} knocked out, level ${s.stufen+1}`)+(s.bossNr?', '+s.bossNr+(s.bossNr>1?W(' Bosse',' bosses'):W(' Boss',' boss')):'')+', '+zahl(s.punkte)+W(' Punkte.',' points.')+(s.nacht>1?W(' Nacht ',' Night ')+s.nacht+'.':'')+(neu?altZeit?W(' Vorher: ',' Before: ')+uhr(altZeit):'':W(' Dein Rekord: ',' Your record: ')+uhr(altZeit)):CLUB[s.club].name+': '+(sieg?CLUB[s.club].boss+W(' besiegt',' defeated'):s.boss?W('bis zum Boss','made it to the boss'):W('Welle ','Wave ')+s.welle)+', '+s.kills+W(' umgehauen, beste Kombo ×',' knocked out, best combo ×')+s.best+'.'+(neu?'':W(' Rekord: ',' Record: ')+zahl(rekord));$('nacht').hidden=!sieg;$('nacht').textContent=W('Weiter: ','Next: ')+CLUB[L.CLUBS[(L.CLUBS.indexOf(s.club)+1)%4]].name;$('nochmal').className=sieg?'leise':'';zeige('ende');Ton.gedaempft(!sieg)}




const kumpel={},MZ=-10.6,TANZ=[['punk',-1.9,-1.7],['raver',2.0,-1.9],['werferin',-3.3,-.7],['flitz',3.5,-.9],['punkin',-3.0,-3.1],['box',3.2,-3.3],['anzug',.9,-3.6],['raver',-1.0,-3.9],['swat',-4.8,-2.4],['punk',5.0,-2.2]];
const D=new T.Object3D(),C=new T.Color(),PEGEL=()=>W(['Warm-up','Tanzfläche','Voll im Gange','Peak Time'],['Warm-up','Dancefloor','In full swing','Peak time']);$('eq').innerHTML='<i></i>'.repeat(12);const eq=[...$('eq').children];
// ---------- Lichtregie: 14 bewegte Scheinwerfer, dazu Verfolger, Gegenlicht, Laser, Roehren. Alles haengt an einzelnen Stimmen der Musik.
const HL=[{p:new T.Vector3(),z:new T.Vector3(),st:0,w:.62,v:7},{p:new T.Vector3(),z:new T.Vector3(),st:0,w:.35,v:5},{p:new T.Vector3(),z:new T.Vector3(),st:0,w:.56,v:30}],WEISS=new T.Vector3(.92,.96,1),WARM=new T.Vector3(1,.93,.80),VA=new T.Vector3(),VB=new T.Vector3();
const KO=Array.from({length:14},(_,i)=>({x:0,z:0,st:0,hint:i<8,i}));let teil='groove',rohrZ=0,blende=0,altTeil='',altS=-1,laserB=0,laserW=0,altK=-1;
function lichtregie(dt,TK,beat){const h=s.h,hx=h.x,hz=h.z,spiel=modus!=='start',I=window.__imp?()=>window.__imp:Ton.impuls,k=I('k',4.5),ha=I('h',14),le=I('l',7),st=I('s',2.6),pe=I('p',8),nK=TK.n,nL=Ton.zaehler('l'),nS=Ton.zaehler('s'),nH=Math.floor((TK.n+TK.p)*4),bt=TK.n+TK.p;
 VA.set(U.neonA.value.r,U.neonA.value.g,U.neonA.value.b);VB.set(U.neonB.value.r,U.neonB.value.g,U.neonB.value.b);U.imp.value.set(k,ha,Math.max(le,st),nL%4096);
 teil=window.__teil||(s.phase==='blackout'?'schwarz':TK.teil);const bild=Math.floor(TK.n/16)%4,rest=TK.rest??9,vorDrop=teil==='break'&&rest<8,stille=rest<2&&(teil==='break'||TK.k===0&&teil!=='break'&&teil!=='schwarz'),F1=bild%2?VB:VA,F2=bild%2?VA:VB;
 if(teil==='drop'&&altTeil!=='drop'){blende=1;wackel=Math.max(wackel,.35);0}altTeil=teil;if(nS!==altS){altS=nS;laserW=hsh(nS*3.7);laserB=st>.2?1:0}
 // --- Helmlampe
 const l=HL[0],dr=held.dr??0;l.r=l.r===undefined?dr:l.r+Math.atan2(Math.sin(dr-l.r),Math.cos(dr-l.r))*Math.min(1,dt*13);const lx=Math.sin(l.r),lz=Math.cos(l.r);l.p.set(hx+lx*.45,2.5,hz+lz*.45);l.z.set(hx+lx*6,0,hz+lz*6);l.w=.62-.16*s.fokus;l.f=WEISS;l.soll=s.modus==='tot'||s.unten?0:spiel?(teil==='schwarz'?.8:.42)+.4*s.fokus:0;
 // --- Verfolger: der eine weisse Lichtkegel, in dem man stehen will
 const v=HL[1];if(s.spot&&spiel){v.p.set(s.spot.x+1.4,9.2,s.spot.z-3.6);v.z.set(s.spot.x,0,s.spot.z);v.soll=stille?0:.85+.25*k+(s.imLicht?.3:0)}else{v.p.set(1.6,8.4,MZ+4.5);v.z.set(0,.6,MZ);v.soll=.75+.2*k}v.f=WARM;
 // --- Gegenlicht: Silhouetten und lange Schatten, folgt der Kick
 const g=HL[2];g.p.set(clamp(hx*.6,-5,5)+Math.sin(bt*.1)*1.5,8.6,Math.min(hz-8.5,-3));g.z.set(hx,0,hz+.5);g.f=F1;let gs=0,ro=0;
 // --- Einzelne Szenen
 const N=14,kopf=(i,x,z_,s_,f,v_=9)=>{const o=KO[i];const e=Math.min(1,dt*v_);o.x=lerp(o.x,x,e);o.z=lerp(o.z,z_,e);o.soll=s_;o.f=f};for(const o of KO){o.soll=0;o.f=F1}
 if(teil==='schwarz'){}
 else if(teil==='auf'){for(let i=0;i<8;i++)kopf(i,hx-5.2+i*1.5+Math.sin(bt*.2+i)*1.4,hz-4+Math.cos(bt*.16+i*.7)*2,.22+.5*(nH%8===i?ha:0),i%2?WEISS:F1,3);gs=.55*k;ro=.10+.25*k}
 else if(teil==='break'){if(vorDrop){const t=8-rest,q=t<4?2:4,an=Math.floor(bt*q)%2;if(rest>1.2){for(let i=0;i<14;i++)kopf(i,hx+(i-6.5)*.35,hz-1,an===i%2?.5+t*.10:0,WEISS,20);ro=an*.5}}
  else{for(const i of[2,5])kopf(i,hx+(i-3.5)*1.6+Math.sin(bt*.22+i)*2.4,hz-2+Math.cos(bt*.17+i)*2.6,.55,F2,2.5);for(let i=8;i<14;i++)kopf(i,hx+(i%2?1:-1)*(3+((nL+i)%3)),hz-5+((nL*3+i)%6)*1.6,1.1*le*((nL+i)%3===0?1:0),F1,30);ro=.05+.35*le}}
 else if(teil==='drop'){for(let i=0;i<14;i++){const w=i/14*TAU+bt*Math.PI/16,r=2.6+2.2*Math.sin(bt*Math.PI/8+i%2*2);kopf(i,hx+Math.sin(w)*r*1.25,hz-1+Math.cos(w)*r*1.5,(i%2===nK%2?1.25*k:.25)+.7*st,i%7===3?WEISS:i%2?F1:F2,14)}gs=.95*k;ro=.35+.65*Math.max(k,ha)}
 else if(teil==='roh'){for(let i=0;i<14;i++)kopf(i,hx+(i%7-3)*1.5,hz-5.5+Math.floor(i/7)*7+Math.sin(nK*2.1+i)*.8,1.5*k*(hsh(nK*1.7+i*3.1)<.55?1:0),WEISS,60);gs=.9*k*(nK%2);ro=.7*pe}
 else if(teil==='voll'){for(let i=0;i<8;i++){const a=i%2?1:-1;kopf(i,hx+a*(1.2+(i>>1)*1.25)+Math.sin(bt*Math.PI/8+(i>>1)*.6)*1.9*a,hz-3+Math.cos(bt*Math.PI/8+(i>>1)*.6)*3,.30+.95*k*((nK+(i>>1))%2),F1)}for(let i=8;i<14;i++)kopf(i,hx+(i%2?1:-1)*3.4,hz-4+(i-8)*1.5,1.3*pe+.9*st,WEISS,30);gs=.8*k;ro=.2+.6*ha}
 else{// groove: Lauflicht auf den Hats, Sequenz springt von Lampe zu Lampe
  if(bild<2)for(let i=0;i<8;i++){const d=(nH-i+800)%8;kopf(i,hx-5.4+i*1.54,hz-3.6+Math.sin(i*.9+bt*.2)*1.7,(d<3?1.15*(1-d*.32):0)*(TK.spuren?.h??1),F1,25)}
  else for(let i=0;i<8;i++){const w=bt*Math.PI/16+i*.42;kopf(i,hx+Math.sin(w)*5,hz-2.4+Math.cos(w*2)*2.6,.28+.8*(nL%8===i?le:0),i%2?F1:F2,8)}
  for(let i=8;i<14;i++)kopf(i,hx+(i%2?1:-1)*(2.2+(nL*5+i)%3),hz-5+(nL*7+i*2)%9,1.25*le*(nL%6===i-8?1:0),F2,60);gs=.65*k*(nK%2?1:.55);ro=.12+.5*ha}
 if(s.boss&&teil!=='drop'){g.f=VA;gs=Math.max(gs,.25+.7*k)}if(stille){gs=0;ro=0;for(const o of KO)o.soll=0}if(!spiel){gs=Math.max(gs,.35+.5*k)}
 g.soll=gs;if(s.zuend>0)ro=1;rohrZ=lerp(rohrZ,ro,Math.min(1,dt*(ro>rohrZ?45:11)));U.rohre.value=rohrZ<.012?0:rohrZ;
 blende=Math.max(0,blende-dt*2.6);U.blitzL.value=(strobo?blende*blende*.6:blende*blende*.2)+(strobo&&teil==='drop'&&nK%4===3?Math.exp(-TK.p*13)*.3:0);
 HL.forEach((q,i)=>{q.st=lerp(q.st,q.soll,Math.min(1,dt*q.v));if(q.st<.006)q.st=0;tmp.subVectors(q.z,q.p).normalize();U.kp.value[i].set(q.p.x,q.p.y,q.p.z,q.st*(i===1?1.9:1.75));U.kd.value[i].set(tmp.x,tmp.y,tmp.z,Math.cos(q.w));U.kc.value[i].set(q.f.x,q.f.y,q.f.z,Math.cos(q.w*(i===1?.12:i?.2:.1)))});
 if(l.st&&spiel)schein(hx+lx*3,hz+lz*3,5,WEISS,.05*l.st);if(v.st)schein(v.z.x,v.z.z,6,WARM,.09*v.st);if(g.st)schein(hx,hz-2,8,g.f,.09*g.st);
 // --- Strahlen zeichnen, jeder Strahl hinterlaesst einen Fleck auf der Lichtkarte
 if(v.st)strahl(v.p.x,v.p.y,v.p.z,v.z.x,.0,v.z.z,.14,3.1,WARM,.62*v.st);
 if(l.st&&spiel)strahl(l.p.x,2.05,l.p.z,hx+lx*5,.3,hz+lz*5,.05,1.7+(1-s.fokus)*.9,WEISS,.10*l.st);
 let su=0;for(const o of KO)su+=o.st;const dq=Math.min(1,3.2/(su||1)),ds=Math.min(1,.45+2.2/(su||1));
 for(const o of KO){o.st=lerp(o.st,o.soll,Math.min(1,dt*32));if(o.st<.012)continue;const i=o.i,ax=o.hint?clamp(hx*.5,-5,5)-6.3+i*1.8:hx+(i%2?1:-1)*7.6,ay=o.hint?9:7.6,az=o.hint?hz-9.5:hz-6+((i-8)>>1)*4.2;strahl(ax,ay,az,o.x,0,o.z,.10,1.5,o.f,.85*o.st*ds);strahl(ax,ay,az,o.x,0,o.z,.03,.4,o.f===WEISS?WEISS:o.f,.35*o.st*ds);const ex=(o.x-ax)*.10,ez=(o.z-az)*.10;strecke(o.x-ex,o.z-ez,o.x+ex,o.z+ez,2.9,o.f,.62*o.st*dq);schein(o.x,o.z,1.3,WEISS,.08*o.st*dq)}
 // --- Laser: Faecher von der Buehne, neuer Winkel bei jedem Stab
 {const an=teil==='drop'?.55+.6*st:teil==='voll'?st*1.1:teil==='break'&&!vorDrop?.18+.25*le:0;if(an>.03&&spiel||!spiel){const n=teil==='drop'?10:7,f=laserW<.5?VA:VB,b=.5+laserW*1.3,m=(hsh(nS*7.1)-.5)*.7+Math.sin(bt*Math.PI/8)*.18;for(let i=0;i<n;i++){const w=(i/(n-1)-.5)*b+m,q=36;strahl(0,5.6,-17.4,Math.sin(w)*q,.05,-17.4+Math.cos(w)*q,.035,.075,f,(spiel?an:.5)*3.2);strecke(Math.sin(w)*9,-17.4+Math.cos(w)*9,Math.sin(w)*q,-17.4+Math.cos(w)*q,1.5,f,(spiel?an:.5)*.16)}}}
 // --- Lichtlinien am Boden: jede Note der Sequenz schiebt die Linie weiter
 if(spiel&&le>.05&&teil!=='schwarz'&&teil!=='auf'){const q=hz-8+((nL*2.3)%13),r=hx-5.5+((nL*3.1)%11);if(bild%2)strecke(r,hz-12,r,hz+8,2.4,F2,.5*le);else strecke(hx-9,q,hx+9,q,2.4,F2,.5*le)}
 if(gs>.05)strecke(hx-9,hz-10,hx+9,hz-10,7,g.f,.32*k);
 if(rohrZ>.03){for(const a of[-1,1])strecke(a*13.6,-14,a*13.6,20,6.5,a<0?VA:VB,rohrZ*.34);strecke(-5,-17,5,-17,9,F1,.45*Math.max(k,le))}
}
// ---------- Schattenmaske: ein Durchgang je Licht, jeweils in einen eigenen Farbkanal
const KAN=[[0,1,1],[1,0,1],[1,1,0]];function schattenmaske(){R.setRenderTarget(maske);R.setClearColor(0xffffff,1);R.clear(true,false,false);if(aus.schatten)return;for(let i=0;i<3;i++){const q=HL[i];if(!q.st||stufe<1&&i===2)continue;SU.lp.value.copy(q.p);SU.mul.value.fromArray(KAN[i]);FIG.held.sch.visible=i>0&&FIG.held.n>0;R.render(SS,VC)}}
const sichten=new Map(),leichen=[];
const LAUF={kriecher:['renn',.95],flitzer:['sprint',1.3],werfer:['renn',.78],box:['geh',1.25],brocken:['renn',.72],swat:['renn',.78],bombe:['sprint',1.15],laser:['geh',1.3]},DAUER={brocken:.8,swat:.8,flitzer:.2,kriecher:.27,werfer:.6,box:.75,bombe:.5,laser:1.15};
function zeichne(dt){
 const h=s.h,TK=Ton.takt(),beat=Math.exp(-TK.p*3.8)*(.35+.65*TK.bass),tot=s.modus==='tot';zeit+=dt;U.zeit.value=zeit;U.beat.value=beat;U.bass.value=TK.bass;U.hoehe.value=(TK.n+TK.p)%256;const HF3=U.heldF.value;
 ko=lerp(ko,modus==='start'?.8:Math.min(1,s.combo/40),Math.min(1,dt*3));
 // Kamera sitzt starr am Helden
 zoom=lerp(zoom,s.boss?1.1:s.modus==='wahl'?.95:1,Math.min(1,dt*2));let zx=clamp(h.x,-7.6,7.6),zz=clamp(h.z-1.4,-11.2,11.5);if(modus==='start'){zx=0;zz=MZ}const fz=s.zeit-s.letzterSprung<.25&&modus==='spiel'?Math.min(1,dt*24):1;kx=lerp(kx,zx,fz);kz=lerp(kz,zz,fz);wackel=Math.max(0,wackel-dt);const wk=still?0:Math.min(.5,wackel)**1.3*.8,x=kx+Math.sin(zeit*71)*wk,z=kz+Math.cos(zeit*59)*wk,q=dist*zoom*(modus==='start'?.8:1),W=(modus==='start'?34:53)*Math.PI/180;
 cam.position.set(x,Math.sin(W)*q,z+Math.cos(W)*q);cam.lookAt(x,modus==='start'?1.8:.4,z);if(modus==='start'){const b=$('kaempfer').hidden?0:1;mk_=lerp(mk_,b,Math.min(1,dt*7));const a=Math.sin(zeit*.22)*.55,D0=Math.max(6.3,3.4/cam.aspect)-mk_*1.5;cam.position.set(a*1.6,1.75+mk_*.1,MZ+D0);cam.lookAt(a*.3,1.22-mk_*.6,MZ)}cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();
 U.held.value.set(h.x,1.3,h.z,1);{const dr=h.blick;held.dr=held.dr===undefined?0:held.dr+Math.atan2(Math.sin(dr-held.dr),Math.cos(dr-held.dr))*Math.min(1,dt*(s.sprung?60:42))}
 LI.n=SG.n=FL.n=0;lichtregie(dt,TK,beat);
 // ---------- kleine Lichter
 if(!tot)schein(h.x,h.z,2.1,HF3,.15+(s.energie>=100?.10+.08*Math.sin(zeit*12):0)+(s.sprung?1.2:0)+(s.konter>0?.5:0));
 for(let i=lichter.length-1;i>=0;i--){const l=lichter[i];l.l-=dt;if(l.l<=0){lichter.splice(i,1);continue}const q=l.l/l.m;schein(l.x,l.z,3.6+l.i*1.5,l.f,q*q*(3-2*q)*Math.min(2.6,l.i)*.5)}
 // ---------- Zeichen am Boden
 for(const k of s.ringe){flach(2,k.x,k.z,k.max,k.max,WE,1,k.r/k.max);schein(k.x,k.z,k.r+1.6,OR,.22)}
 for(let i=ringe.length-1;i>=0;i--){const r=ringe[i];r.l-=dt;if(r.l<=0){ringe.splice(i,1);continue}const t=1-r.l/r.m,R1=r.r*1.08;const wq=1-(1-t)**2.4;flach(0,r.x,r.z,R1,R1,r.f,(1-t)*(1-t)*.55,wq/1.08);lichtring(r.x,r.z,r.r*wq,1.1+r.r*.22,r.f,(1-t)*(1-t)*.5)}
 for(const g of s.gefahr)flach(1,g.x,g.z,g.r,g.r,WE,1,1-g.t/g.d);
 for(const g of s.feuer){flach(4,g.x,g.z,g.r*1.25,g.r*1.25,WE,Math.min(1,g.t*1.6));schein(g.x,g.z,2.8,ORG,.38+.1*Math.sin(zeit*17+g.x))}
 for(const g of s.spuren){const X=g.x1-g.x0,Z=g.z1-g.z0,l=Math.hypot(X,Z),al=Math.min(1,g.t*2);flach(3,(g.x0+g.x1)/2,(g.z0+g.z1)/2,l/2+.1,.34*(.9+.2*Math.sin(zeit*40)),[HF3.r,HF3.g,HF3.b],al*1.2,0,Math.atan2(-Z,X));strecke(g.x0,g.z0,g.x1,g.z1,1.7,HF3,.35*al)}
 for(const p of s.eigene)if(p.art==='bass'){const r=p.r*1.35;flach(6,p.x-Math.sin(p.w)*r*.6,p.z-Math.cos(p.w)*r*.6,r,r,LIL,1.3*(1-p.t/.9),0,p.w);schein(p.x,p.z,2.2,LIL,.5)}
 if(modus==='spiel'&&!tot&&!s.unten){flach(7,h.x,h.z,.86,.86,s.konter>0?[1.6,1.1,.2]:[HF3.r,HF3.g,HF3.b],.35+.5*s.fokus,s.fokus);if(s.fokus>.98)flach(5,h.x,h.z,1.05,1.05,[HF3.r,HF3.g,HF3.b],.5+.5*beat,.92)}
 if(s.unten)flach(7,h.x,h.z,1.6,1.6,[.3,1.6,.6],.9,s.hilfe||0);
 if(s.spot&&modus==='spiel'){flach(5,s.spot.x,s.spot.z,2.5,2.5,[1.2,1.05,.7],s.imLicht?.9:.45,.955)}
 {const A=s.auftrag;let zx_=null;if(A&&modus==='spiel'){for(const q of A.p){if(q.f>=1){schein(q.x,q.z,2.4,GR,.35);continue}const R0=A.art==='halten'?2.7:1.4;flach(7,q.x,q.z,R0,R0,[1.7,1.1,.2],.9,q.f);strahl(q.x,8,q.z,q.x,0,q.z,.12,.42,[1,.68,.15],.55+.3*beat);schein(q.x,q.z,2.6,[1,.68,.15],.5);if(!zx_||Math.hypot(q.x-h.x,q.z-h.z)<Math.hypot(zx_.x-h.x,zx_.z-h.z))zx_=q}if(A.art==='kurier'){const e=s.g.find(e=>e.id===A.id||e.id%46656===A.id%46656);if(e){zx_=e;strahl(e.x,8,e.z,e.x,0,e.z,.12,.42,[1,.68,.15],.7)}}}
  else if(s.kippen.length&&modus==='spiel')zx_=s.kippen[0];else if(s.spot&&!s.imLicht&&modus==='spiel')zx_=s.spot;
  // Wegweiser: kurzer Pfeil am Boden in Richtung Ziel
  if(zx_){const dx=zx_.x-h.x,dz=zx_.z-h.z,d=Math.hypot(dx,dz);if(d>3.2){const w=Math.atan2(dx,dz),f=A?[1.7,1.1,.2]:[1.2,1.1,.8];for(const q of[-1,1])flach(3,h.x+dx/d*1.55-Math.sin(w+q*.9)*.17,h.z+dz/d*1.55-Math.cos(w+q*.9)*.17,.24,.05,f,.8,0,w+q*.9-Math.PI/2)}}}
 for(const e of s.g)if(e.zust==='zielt'){const l=8,k=1-e.t/1.15,X=e.x+Math.sin(e.w)*l,Z=e.z+Math.cos(e.w)*l;flach(3,X,Z,l,.05+.10*k*k,e.t<.32?[2.2,1.6,2.4]:[1.2,.25,1.7],.35+k*.9,0,e.w-Math.PI/2)}
 if(s.nebelR&&modus==='spiel'){flach(4,h.x,h.z,s.nebelR*1.2,s.nebelR*1.2,WE,.0);schein(h.x,h.z,s.nebelR*1.35,[.25,1,.15],.35);if(Math.random()<dt*9)TP.neu(h.x+zuf(-1,1)*s.nebelR,.4,h.z+zuf(-1,1)*s.nebelR,0,.3,0,1.1,[.3,1.6,.2],1.1,2+Math.floor(Math.random()*4),-1,.5,Math.random()*6)}
 for(const g of s.gitter){const X=g.a==='x'?g.p:0,Z=g.a==='x'?0:g.p,l=g.a==='x'?15.2:11.2,r=g.a==='x'?Math.PI/2:0;flach(3,X,Z,l,.15,[2.4,.15,.12],1.4,0,r);const e=g.v>0?1:-1;flach(3,X+(g.a==='x'?e*.9:0),Z+(g.a==='x'?0:e*.9),l,.03,[1.4,.1,.1],.5,0,r);strecke(g.a==='x'?g.p:-11,g.a==='x'?-15:g.p,g.a==='x'?g.p:11,g.a==='x'?15:g.p,2.4,[1.8,.12,.08],.55)}
 // ---------- Figuren
 for(const m in FIG)FIG[m].leer();const nurOhne=aus.figuren,bt=(TK.n+TK.p)/2,bx=dist*zoom*.45*Math.max(.62,cam.aspect)+1.6;
 if(!nurOhne)for(const e of s.g){let v=sichten.get(e.id);if(!v){const l=ARTFIG[e.art];sichten.set(e.id,v={m:e.art==='boss'?CLUB[s.bossArt].fig:l[e.id%l.length],ph:Math.random(),gr:e.art==='boss'?2.7:(e.q||1)*(.95+.1*Math.random())})}v.da=zeit;v.dr=v.dr===undefined?e.blick:v.dr+Math.atan2(Math.sin(e.blick-v.dr),Math.cos(e.blick-v.dr))*Math.min(1,dt*(e.art==='boss'?6:13));
  const dk=e.z-kz;if(e.art!=='boss'&&(dk<-16||dk>10||Math.abs(e.x-kx)>bx+Math.max(0,-dk)*.35))continue;const auf=Math.min(1,e.alter/.4),F=FIG[v.m],o={dunkel:1-auf,treff:e.treff*2.6+(e.starr>0?.25:0),rand:e.elite?2.4:.5};let an,ph;
  if(e.elite)schein(e.x,e.z,2.4,U.rim.value,.45);
  if(e.art==='boss'){const ein=clamp(1-s.warte/1.4,0,1);o.dunkel=s.warte>0?1-ein:0;o.treff=Math.min(.14,e.treff*2)+(e.zust==='benommen'?.12+.12*Math.sin(zeit*12):0);o.rand=1.3;o.halt=true;schein(e.x,e.z,5.5,U.rim.value,.55+.4*beat);
   if(e.zust==='komm'){v.ph+=dt*.95;an='geh';ph=v.ph;o.halt=false}else if(e.zust==='sturm'){if(e.t<.72){v.ph+=dt*1.9;an='sprint';ph=v.ph;o.halt=false}else{an='wurf';ph=.25+.05*Math.sin(zeit*30)}}else if(e.zust==='schlag'){an='schlag';ph=clamp(1-(e.t-.35)/1.2,0,1)}else if(e.zust==='salve'){an='wurf';ph=clamp(1-(e.t-.2)/1.2,0,1)}else if(e.zust==='benommen'){an='treffer';ph=.5+.4*Math.sin(zeit*5)}else{an=e.zust==='bass'?'stampf':'arme';ph=bt;o.halt=false}
   if(s.warte>0){an='arme';ph=bt;o.halt=false}F.setz(e.x,0,e.z,v.gr,v.dr,an,ph,o);continue}
  const[la,lv]=LAUF[e.art],zi=e.zust==='zielt',hol=e.zust==='hol'||e.zust==='ziel'||e.zust==='pump'||zi||e.zust==='zuend';v.ph+=dt*(e.starr>0||s.phase==='strobo'&&TK.p>.36?0:lv*clamp(e.lauf??1,.25,1.35)*(s.phase==='strobo'?2:1));
  if(hol){v.hol=1-clamp(e.t/DAUER[e.art],0,1);v.nach=zi?0:.25}else if(v.nach>0)v.nach-=dt;
  if(zi){an='ziel';ph=zeit*.5}else if(e.zust==='zuend'){an='sprint';ph=v.ph;o.treff=Math.sin(zeit*60)>0?-.9:0;schein(e.x,e.z,2.6,ORG,.6)}
  else if(hol||v.nach>0){if(e.art==='box'){an='stampf';ph=v.hol*1.5}else{an=e.art==='werfer'?'wurf':'schlag';ph=hol?v.hol*.55:.55+(1-v.nach/.25)*.4;o.halt=true}}else{an=la;ph=v.ph}
  if(e.art==='bombe')schein(e.x,e.z,1.7,ORG,.30+.2*Math.sin(zeit*9+e.id));if(hol&&o.treff<.05&&e.art!=='box'&&!zi&&e.zust!=='zuend')o.treff=-.35-.3*Math.sin(zeit*38);F.setz(e.x,0,e.z,v.gr,v.dr,an,ph,o)}
 if(sichten.size>260)for(const[k,v]of sichten)if(zeit-v.da>1)sichten.delete(k);
 for(let i=leichen.length-1;i>=0;i--){const l=leichen[i];l.t+=dt;if(l.t>(l.gross?1.5:.62)){leichen.splice(i,1);continue}l.x+=l.vx*dt;l.z+=l.vz*dt;const r=Math.exp(-dt*5);l.vx*=r;l.vz*=r;FIG[l.m].setz(l.x,0,l.z,l.gr,l.dr,'tod',l.t/(l.gross?1.5:.8),{halt:true,treff:Math.max(0,.3-l.t*3),dunkel:clamp((l.t-(l.gross?.6:.14))/(l.gross?.9:.46),0,1),rand:.4})}
 {const sp=s.sprung,v=Math.hypot(h.vx,h.vz);held.ph=(held.ph||0)+dt*v*.235;held.lauf=lerp(held.lauf||0,v>.5?1:0,Math.min(1,dt*34));const tr=h.schutz>.3&&!sp&&modus==='spiel'&&s.zeit-(held.aua??-9)<1.5?.3+.3*Math.sin(zeit*34):0,F=FIG.held;
  U.heldN.value[0].set(HF3.r,HF3.g,HF3.b,1);if(!tot&&!s.unten){const o={treff:tr,rand:-.5,neig:sp?.55:.12*held.lauf};if(sp)F.setz(h.x,.12,h.z,1.14,held.dr,'sprint',.32,o);else if(held.lauf<.98&&held.lauf>.02)F.setz(h.x,0,h.z,1.14,held.dr,'renn',held.ph,{...o,an2:'steh',ph2:zeit*.4,mi:1-held.lauf});else F.setz(h.x,0,h.z,1.14,held.dr,held.lauf>.5?'renn':'steh',held.lauf>.5?held.ph:zeit*.4,o);held.tod=0}
  else F.setz(h.x,0,h.z,1.14,held.dr,'tod',held.tod=Math.min(1,(held.tod||0)+dt*.8),{halt:true,rand:-.5});
  // Mitspieler
  if(s.koop){let i=1;for(const k in s.koop.mit){const m=s.koop.mit[k],q=kumpel[k]??={ph:0,dr:m.blick,lauf:0},v=Math.hypot(m.vx,m.vz);m.x+=m.vx*dt*.9;m.z+=m.vz*dt*.9;q.ph+=dt*v*.235;q.dr+=Math.atan2(Math.sin(m.blick-q.dr),Math.cos(m.blick-q.dr))*Math.min(1,dt*18);const f=lin(L.HELDEN[m.held]?.farbe||'#5fd8ff'),o={rand:-(i+1)*.5};U.heldN.value[i].set(f.r,f.g,f.b,1);if(m.unten){F.setz(m.x,0,m.z,1.14,q.dr,'tod',1,{...o,halt:true});flach(7,m.x,m.z,1.6,1.6,[.3,1.6,.6],.9,m.hilfe)}else F.setz(m.x,0,m.z,1.14,q.dr,m.sprung?'sprint':v>.4?'renn':'steh',v>.4?q.ph:zeit*.4,o);schein(m.x,m.z,2.2,f,m.sprung?1.1:.3);flach(5,m.x,m.z,.8,.8,[f.r,f.g,f.b],.5,.9);i++}}}
 if(modus==='start')for(const[m,x,z]of TANZ)FIG[m].setz(x,0,MZ+z,1.06,-x*.12,['arme','faust','stampf'][(x*7&3)%3],bt+(z*3&1)*.5,{rand:.3});
 if(kz<-4)FIG.dj.setz(0,.72,-18.75,1.25,0,'dj',bt,{rand:.4});for(const m in FIG)FIG[m].los();
 const ruh=TK.teil==='break';for(const p of PUB){p.f.leer();if(!nurOhne)for(const o of p.l){if(stufe<1&&o.p>.4)continue;const dk=o.z-kz;if(dk>-14&&dk<9&&Math.abs(o.x-kx)<bx+Math.max(0,-dk)*.35)p.f.setz(o.x,0,o.z,o.g,o.d,ruh?'steh':o.a,ruh?zeit*.4+o.p:bt+o.p,{rand:.12})}p.f.los()}
 FP.needsUpdate=true;
 // ---------- Requisiten
 {const l=OBJ[AUTOART[s.club]].l;s.autos.forEach((a,i)=>{const p=l[i];if(!p)return;p.h=a.zust===2?.45:1;p.kipp=a.zust===2?.1:0;p.treff=a.zust===1?.16+.16*Math.sign(Math.sin(zeit*30)):0;p.tot=a.zust===2?.8:0;if(a.zust===2){schein(a.x,a.z,2.6,ORG,.22+.05*Math.sin(zeit*13));if(Math.random()<dt*4)rauch(a.x,.7,a.z,1,.8,[.4,.4,.42],1.6)}});
  OBJ[AUTOART[s.club]].wach=s.autos.some(a=>a.zust===1)||s.autos.some((a,i)=>(l[i]?.z_)!==a.zust);s.autos.forEach((a,i)=>{if(l[i])l[i].z_=a.zust});const gl=Math.hypot(kx-(objekte.x??99),kz-(objekte.z??99))>1.1;if(gl){objekte.x=kx;objekte.z=kz}objekte(kx,kz,!gl)}
 // ---------- Bildchen: Geschosse, Splitter, Kugeln
 TS.null();nsp=0;for(const p of s.perlen){if(Math.abs(p.z-kz)>12)continue;const y=.34+.08*Math.sin(zeit*4+p.x*3),g=.20+Math.min(.2,p.v*.025);bildchen(p.x,y,p.z,g,6,p.v>5?[2.4,1.5,.3]:[.35,1.5,2.0],zeit*1.5+p.x)}
 for(const o of s.schuss){bildchen(o.x,.8,o.z,.62,0,[1.5,.18,.75]);bildchen(o.x,.8,o.z,.55+.12*Math.sin(zeit*30),6,[2.2,.9,1.6],zeit*9);schein(o.x,o.z,1.9,[1.5,.2,.8],.55);if(Math.random()<dt*20)TP.neu(o.x,.8,o.z,0,0,0,.3,[1.2,.15,.6],.16,0,-1,-.7)}
 for(const o of s.kugeln){bildchen(o.x,.8,o.z,.5,0,[.5,.8,1.6]);bildchen(o.x,.8,o.z,.6,6,[1.4,1.8,2.4],zeit*7);schein(o.x,o.z,1.8,[.5,.8,1.6],.5)}
 const mk=s.herzen;for(const o of mk){bildchen(o.x,.7,o.z,.75+.1*Math.sin(zeit*5),0,[.1,.9,.35]);schein(o.x,o.z,2,[.2,1.4,.5],.4)}
 const setz=(m,l,f)=>{m.count=Math.min(l.length,m.instanceMatrix.count);m.visible=m.count>0;for(let i=0;i<m.count;i++){f(l[i],i);D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.instanceMatrix.needsUpdate=true};D.rotation.set(0,0,0);
 {const E=k=>s.eigene.filter(p=>p.art===k&&p.t>=0),pl=E('platte');setz(platten,pl.filter(p=>!p.gross),o=>{D.position.set(o.x,.85,o.z);D.rotation.set(.16,zeit*16,0);D.scale.setScalar(1);schein(o.x,o.z,1.6,HF3,.35)});setz(saegen,pl.filter(p=>p.gross),o=>{D.position.set(o.x,.8,o.z);D.rotation.set(.1,-zeit*22,0);D.scale.setScalar(1.05*Math.min(1,o.t*6));schein(o.x,o.z,2.2,[1.6,.7,.2],.45);if(Math.random()<dt*14)funken(o.x,.6,o.z,ORG,1,3,8,.3,.13)});
  setz(rak,E('rakete'),o=>{D.position.set(o.x,.9,o.z);D.rotation.set(0,Math.atan2(o.vx,o.vz),0);D.scale.setScalar(1.05);schein(o.x,o.z,2,ORG,.6);if(Math.random()<dt*50){TP.neu(o.x-o.vx*.03,.9,o.z-o.vz*.03,zuf(-.3,.3),0,zuf(-.3,.3),.22,[1.9,.7,.15],.24,0,-1,-.6);if(Math.random()<.4)TP.neu(o.x-o.vx*.05,.95,o.z-o.vz*.05,0,.4,0,.7,[.4,.4,.45],.3,3,-2,1.2,zeit*9)}});
  for(const o of E('schuss')){TS.neu(o.x,1.2,o.z,o.vx*.03,0,o.vz*.03,1,[1.3,2.2,2.6],.42,1,.01,0,0,-.0001);nsp++;schein(o.x,o.z,1.3,[.6,1.2,1.6],.4)}
  setz(drohnen,s.drohnen,o=>{D.position.set(o.x,1.75+.1*Math.sin(zeit*5+o.x),o.z);D.rotation.set(0,o.w??0,0);D.scale.setScalar(.95);schein(o.x,o.z,1.3,HF3,.2)});D.rotation.set(0,0,0)}
 setz(herzen,mk,o=>{D.position.set(o.x,.62+.1*Math.sin(zeit*4),o.z);D.rotation.set(.25,zeit*2,0);D.scale.setScalar(o.t>9?.6+.4*Math.sin(zeit*16):1)});
 {const l=s.kippen.map(o=>({x:o.x,y:.95+.12*Math.sin(zeit*3.2),z:o.z,g:o.t>12.5?.85+.35*Math.sin(zeit*15):1.25,b:1}));if(s.rauch>0&&!tot&&!s.unten)l.push({x:h.x,y:1.66,z:h.z,g:.36,w:held.dr});if(s.koop)for(const k in s.koop.mit){const m=s.koop.mit[k];if(m.rauch&&!m.unten)l.push({x:m.x,y:1.66,z:m.z,g:.36,w:m.blick})}if(modus==='start')l.push({x:h.x,y:1.66,z:h.z,g:.34,w:held.dr});
  setz(kippen,l,o=>{D.scale.setScalar(o.g);if(o.b){D.position.set(o.x,o.y,o.z);D.rotation.set(0,zeit*1.6,.7);schein(o.x,o.z,2.7,ORG,.42);flach(5,o.x,o.z,1,1,[1.5,.8,.3],.5+.3*beat,.93);if(Math.random()<dt*7)TP.neu(o.x-.35,o.y+.55,o.z,zuf(-.1,.1),zuf(.5,.9),0,1.5,[.55,.55,.6],.32,3,-1.2,1.5,zeit*9)}
   else{const X=Math.sin(o.w),Z=Math.cos(o.w);D.position.set(o.x+X*.33,o.y,o.z+Z*.33);D.rotation.order='YXZ';D.rotation.set(Math.PI/2,o.w,0);bildchen(o.x+X*.52,o.y,o.z+Z*.52,.085+.025*Math.sin(zeit*4),0,[1.3,.4,.08]);if(modus!=='start')schein(o.x+X*.5,o.z+Z*.5,1.5,ORG,.07);if(Math.random()<dt*(modus==='start'?4:6)){const g=modus==='start'?.16:.32;TP.neu(o.x+X*.5,o.y+.05,o.z+Z*.5,zuf(-.25,.25)*g,zuf(.5,1),zuf(-.25,.25)*g,modus==='start'?1.8:1.5,[.6,.6,.66],g,3,-1.1,modus==='start'?1.6:2.4,zeit*9)}}});D.rotation.order='XYZ';D.rotation.set(0,0,0)}
 if(s.rauch>0&&Math.random()<dt*6){const w=Math.random()*TAU,q=Math.random()*2.6;TP.neu(h.x+Math.sin(w)*q,.5,h.z+Math.cos(w)*q,0,.35,0,1.7,[.42,.42,.47],1.05,2+Math.floor(Math.random()*4),-1,.6,w)}
 // Ein paar Leute im Publikum rauchen
 if(stufe>0&&Math.random()<dt*1.6){const g=PUB[Math.floor(Math.random()*5)].l,o=g[Math.floor(Math.random()*g.length)];if(o&&Math.abs(o.z-kz)<10)rauch(o.x,1.7,o.z,1,.45,[.45,.45,.5],2)}
 if(s.evo.laser&&s.rotor!==undefined&&modus==='spiel'&&!tot)rotor=1;else rotor=0;
 zeichneBlitze(dt);TS.ende(aus.teilchen?0:Math.min(180,nsp));TS.los();TP.los();flachLos();sgM.visible=SG.los()>0;
 ab=Math.max(0,ab-dt*.05);const f=fertig.uniforms;f.ab.value=still?0:ab;f.not.value=modus==='spiel'&&h.hp===1?.35+.15*Math.sin(zeit*6):0;f.satt.value=1.08;f.zeit_.value=zeit%7;f.gift&&0;
 if(modus==='start'&&!$('start').hidden){document.documentElement.style.setProperty('--puls',still||!strobo?0:beat.toFixed(2));const u=$('teq').children;for(let i=0;i<3;i++)u[i].style.transform=`scaleY(${(.15+.85*[beat,TK.hoch*Math.exp(-(TK.p*2%1)*3),Ton.impuls('l',7)][i]).toFixed(2)})`}
 male(dt);if(modus==='spiel'||modus==='pause')hud(beat);
}

// ---------- Marken ueber den Spielern. Wer nicht im Bild ist, bekommt am Rand Icon, Namen und Pfeil.
const HZ={blitz:'<path d="M13 2 5 14h6l-2 8 9-13h-6z"/>',klinge:'<path d="M20 3 9 14l-2 5-3 2 1-4 5-2zM6 12l6 6" stroke-width="2.6"/>',nova:'<path d="m12 2 2.8 6.8L22 12l-7.2 3.2L12 22l-2.8-6.8L2 12l7.2-3.2z"/>'},mk={},mp=new T.Vector3();
function marke(k){const e=document.createElement('div');e.className='marke';e.innerHTML='<div class="sym"><svg class="pf_" viewBox="0 0 60 60"><path d="M30 1 39 12H21z"/></svg><svg class="ic" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"></svg></div><b></b>';$('marken').append(e);return mk[k]={e,sym:e.firstChild,pf:e.querySelector('.pf_'),ic:e.querySelector('.ic'),b:e.lastChild,z:''}}
function marken(){const da={},alle=Object.entries(s.koop.mit);if(!s.unten)alle.push(['ich',{x:s.h.x,z:s.h.z,held:s.held,ich:1}]);
 for(const[k,m]of alle){da[k]=1;const q=mk[k]??marke(k),H0=L.HELDEN[m.held]||L.HELDEN.blitz;mp.set(m.x,m.unten?1.1:2.55,m.z).applyMatrix4(cam.matrixWorldInverse);const hinten=mp.z>-.1;mp.applyMatrix4(cam.projectionMatrix);let x=(mp.x+1)/2*B,y=(1-mp.y)/2*H;if(hinten){x=B-x;y=H*2}
  const oben=150,unten=H-34,raus=!m.ich&&(x<16||x>B-16||y<oben-26||y>unten);let art=raus?'raus':'',X=x,Y=y;
  if(raus){const mx=B/2,my=(oben+unten)/2,dx=x-mx,dy=y-my,t=Math.min((B/2-32)/Math.max(1,Math.abs(dx)),(unten-oben)/2/Math.max(1,Math.abs(dy)));X=mx+dx*t;Y=my+dy*t;if(X>B-130&&Y>H-250)Y=H-250;art+=X>B/2?' re':' li';q.pf.style.transform=`rotate(${Math.atan2(x-X,Y-y).toFixed(2)}rad)`}
  const st=(m.unten?' unten_':'')+(m.ich?' ich':'');const z=art+st+m.held+m.name;if(q.z!==z){q.z=z;q.e.className='marke '+art+st;q.e.style.setProperty('--f',H0.farbe);q.ic.innerHTML=HZ[m.held]||HZ.blitz}
  const txt=m.ich?'':m.unten?m.name+W(': Hilfe!',': Help!'):raus?m.name+' '+Math.round(Math.hypot(m.x-s.h.x,m.z-s.h.z))+' m':m.name;if(q.t!==txt){q.t=txt;q.b.textContent=txt}
  q.e.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`}
 for(const k in mk)if(!da[k]){mk[k].e.remove();delete mk[k]}}
const markenWeg=()=>{for(const k in mk){mk[k].e.remove();delete mk[k]}};
let hz={};const setze=(k,v,f)=>{if(hz[k]!==v){hz[k]=v;f(v)}};
function hud(beat){const h=s.h;setze('hp',h.hp+'/'+h.max,()=>{$('hp').innerHTML=Array.from({length:h.max},(_,i)=>`<i class="${i<h.hp?'an':''}"></i>`).join('');$('hp').className=h.hp<2?'arm':''});setze('pkt',s.punkte,v=>$('pkt').textContent=zahl(v));
 const end=s.art==='endlos',wn=s.boss||s.modus==='boss'||s.modus==='sieg'?CLUB[s.bossArt].boss:end?uhr(s.zeit):W('Welle ','Wave ')+s.welle+'/'+L.WELLENZAHL;setze('wn',wn,v=>$('wname').textContent=v);const an=s.boss?s.boss.hp/s.boss.max:s.modus==='sieg'?0:end?1-clamp((L.BOSSTAKT*(s.bossNr+1)-s.zeit)/L.BOSSTAKT,0,1):1-(s.warteschlange.length+s.g.length)/s.wgesamt;setze('ba',an.toFixed(3),v=>$('balken').firstChild.style.transform=`scaleX(${v})`);
 setze('k',s.combo>1?s.combo:0,v=>{$('kombo').hidden=!v;if(v){$('kz').textContent='×'+v;if(!still)$('kombo').animate?.([{transform:'scale(1.22)'},{transform:'scale(1)'}],{duration:140})}});setze('km',L.mal(s),v=>$('km').textContent=v>1?W(v+'-fache Punkte','×'+v+' points'):W('Kombo','Combo'));if(s.combo>1)$('kt').firstChild.style.transform=`scaleX(${clamp(s.comboT/L.comboDauer(s),0,1).toFixed(2)})`;
 setze('st',W('Stufe ','Level ')+(s.stufen+1),v=>$('stufe').textContent=v);{const A=s.auftrag,n=A?L.AUFTRAG[A.art][0]:s.phase?L.PHASEN[s.phase][0]:'';setze('ph',n,v=>{$('phase').hidden=!v;$('phase').firstChild.textContent=v;$('phase').className=A?'auf':''});if(n)$('phase').lastChild.style.transform=`scaleX(${clamp(A?A.t/A.d:s.phaseT/18,0,1).toFixed(2)})`}setze('la',Math.round((h.ladung>=L.maxLadung(s)?1:h.lade)*20),v=>$('blitz').style.setProperty('--l',v*5+'%'));setze('bl',h.ladung>0?1:0,v=>$('blitz').className=v?'':'leer');setze('l',h.ladung+'/'+L.maxLadung(s),()=>$('ladung').innerHTML=Array.from({length:L.maxLadung(s)},(_,i)=>`<i class="${i<h.ladung?'an':''}"></i>`).join(''));
 setze('u',Math.round(s.energie),v=>{$('uring').setAttribute('stroke-dasharray',v+' 100');$('ult').className=v>=100?'voll':'';$('ublitz').setAttribute('fill',v>=100?'#ffc93f':'#ffffff55')});
 setze('ra',s.rauch>0?Math.ceil(s.rauch/L.RAUCH*50):0,v=>{$('rauch').hidden=!v;$('rauch').style.setProperty('--r_',v/50)});if(s.koop)marken();
 setze('xp',Math.min(1,s.xp/s.xpZiel).toFixed(2),v=>$('xp').firstChild.style.transform=`scaleX(${v})`);
 const st=Ton.kombo(s.combo,!!s.boss);if(st!==letztStufe){$('pegel').textContent=PEGEL()[st];$('eq').dataset.s=st;if(st>letztStufe&&st===3&&modus==='spiel'&&s.art==='tour')ruf(W('Peak Time!','Peak time!'),s.h.x,s.h.z-2.2,'g');letztStufe=st}
 const TK=Ton.takt();for(let i=0;i<12;i++)eq[i].style.transform=`scaleY(${(.1+.9*(i<5?TK.bass:TK.hoch)*Math.exp(-TK.p*(1.5+i*.12))*(.55+.45*Math.abs(Math.sin(i*2.3+TK.n)))*(.45+.18*st)).toFixed(2)})`;if(zeit>tippBis&&$('tipp').textContent)$('tipp').textContent=''}
function koopSchritt(dt){const w=Netz.lies(s,koop.summen),gast=s.koop.rolle==='gast';if(gast){if(w&&w!==koop.alt){koop.alt=w;koop.still=0;L.entpacke(s,w)}else if((koop.still+=dt)>7&&s.modus!=='tot'&&(sag('wart',W('Verbindung hakt. Warte auf den Gastgeber …','Connection is lagging. Waiting for the host …'),4),koop.still>25)){s.modus='tot';s.warte=.5;s.ereig.push({art:'ende',x:s.h.x,z:s.h.z});sag('weg',W('Der Gastgeber ist weg.','The host has left.'),4)}
  const d={};let n=0;for(const e of s.g){const v=s.dmgOut[e.id];if(v&&n++<70)d[e.id]=Math.round(v*10)/10}Netz.sende(s,{d})}
 else{for(const[e,n]of Netz.yieldSchaden.splice(0))if(e.hp>0){s.roh=1;L.schaden(s,e,n,'koop');s.roh=0}Netz.sende(s,{},()=>L.packe(s))}}
function spielSchritt(dt){
 if(modus!=='spiel')return;if(langsam>0){langsam-=dt;if(!s.koop)dt*=faktor}if(!zug){const q=lauf();if(q.x||q.z||s.tast){s.geh=q;s.tast=q.x||q.z}}
 if(puffer){if(zeit>puffer.bis)puffer=null;else if(L.springe(s,puffer.x,puffer.z,false))puffer=null}
 {const TK=Ton.takt();s.bt=window.__bt?s.zeit*2.2:TK.n+TK.p}rest+=dt;while(rest>=1/90){L.schritt(s,1/90);rest-=1/90}if(s.koop)koopSchritt(dt);ereignisse();
 if(gesagt.a&&zeit>tippBis&&s.kills>5&&!matchMedia('(pointer:fine)').matches)sag('b',W('Der Blitz ist zum Ausweichen da. Er braucht ein paar Sekunden zum Laden.','Dash is for dodging. It takes a few seconds to recharge.'),4.5);if(s.kills>12&&zeit>tippBis&&s.perlen.length>3)sag('c',W('Sammel die Splitter ein. Damit steigst du auf.','Collect the shards to level up.'),3.5);if(s.kills>10&&zeit>tippBis)sag('fo',W('Lauf ruhig statt zu zappeln: Der Ring füllt sich, und du schießt viel schneller.','Run smoothly: the ring fills up and you shoot much faster.'),5);if(s.kills>30&&zeit>tippBis)sag('pe',W('Blitz erst im letzten Moment weg: Das gibt einen Konter.','Dash at the last moment for a counter.'),5);if(s.kills>45&&zeit>tippBis)sag('sp',W('Im weißen Lichtkegel lädst du schneller und bekommst mehr Splitter.','In the white spotlight you recharge faster and get more shards.'),5);if(s.kills>160&&zeit>tippBis)sag('d',s.club==='rap'?W('Autos explodieren, wenn du hindurchschießt.','Cars explode when you shoot through them.'):s.club==='techno'?W('Fässer explodieren, wenn du hindurchschießt.','Barrels explode when you shoot through them.'):W('Boxentürme explodieren, wenn du hindurchschießt.','Speaker stacks explode when you shoot through them.'),3.5);
 if((s.modus==='tot'||s.modus==='sieg')&&s.warte<=0)schluss();
}
// Startbild: die Stadt kaempft von selbst
function demo(){const h=s.h;s.g.length=s.perlen.length=s.ereig.length=0;s.spot=null;s.geh={x:0,z:0};h.x=0;h.z=MZ;h.vx=h.vz=0;h.blick=Math.sin(zeit*.5)*.35;h.hp=5;h.schutz=0}
// Misst die echte Bildrate und waehlt die passende Grafikstufe. Faellt sie ab, geht es sofort eine Stufe runter.
const gem=[];let gutZ=0,gesperrt=9,ruhe_=0;const setzStufe=n=>{stufe=clamp(n,0,3);groesse();gem.length=0;gutZ=0;ruhe_=24};
function regel(){if(ruhe_>0){ruhe_--;gem.length=0;return}if(gem.length<30)return;const m=[...gem].sort((a,b)=>a-b)[17];gem.length=0;$('fps').textContent=Math.round(1e3/m)+W(' Bilder pro Sekunde, Grafikstufe ',' frames per second, graphics level ')+(stufe+1)+W(' von 4',' of 4');if(guete>=0||test_)return;if(m>20&&stufe>0){gesperrt=stufe;setzStufe(stufe-1)}else if(m<17.6&&++gutZ>9&&stufe+1<gesperrt&&stufe<3)setzStufe(stufe+1)}
// Leistungstest: schaltet Teile einzeln ab und misst, was das Handy wirklich bremst
let test_=null;function leistungstest(){if(test_)return;const alt=stufe,plan=W([['Stufe 4',3],['Stufe 3',2],['Stufe 2',1],['Stufe 1',0],['ohne Leuchten',1,'bloom'],['ohne Schatten',1,'schatten'],['ohne Figuren',1,'figuren'],['ohne Boden',1,'boden'],['ohne Strahlen',1,'strahl'],['nur Karte',0,'alles']],[['Level 4',3],['Level 3',2],['Level 2',1],['Level 1',0],['no glow',1,'bloom'],['no shadows',1,'schatten'],['no characters',1,'figuren'],['no floor',1,'boden'],['no beams',1,'strahl'],['map only',0,'alles']]);let i=-1;const erg=[];test_=m=>{if(m!==null)erg.push(plan[i][0]+': '+Math.round(1e3/m));for(const k in aus)aus[k]=0;if(++i>=plan.length){test_=null;setzStufe(alt);$('test').textContent=W('Nochmal testen','Test again');$('testerg').textContent=erg.join(' · ');return}const p=plan[i];stufe=p[1];groesse();if(p[2])aus[p[2]]=1;gem.length=0;$('testerg').textContent=W('Teste ','Testing ')+p[0]+' …'};test_(null)}
function frame(t){requestAnimationFrame(frame);const roh_=alt?t-alt:0;const dt=alt?Math.min(.05,(t-alt)/1000):.016;alt=t;if(window.__halt)return;if(modus==='start')demo();spielSchritt(dt);if(roh_>4&&roh_<900&&!document.hidden){gem.push(roh_);if(test_&&gem.length>=34){const m=[...gem.slice(8)].sort((a,b)=>a-b)[13];test_(m)}else regel()}zeichne(modus==='pause'?(test_?.001:0):langsam>0?dt*lerp(faktor,1,.35):dt)}
const hsh_alt=0,hsh2=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)};
Sp.binde({...L,CLUB});groesse();farben();menue();{const v=[];S.traverse(o=>{if(o.isMesh){v.push([o,o.visible]);o.visible=true}});R.compile(S,cam);R.compile(SS,VC);R.compile(LS,VC);for(const[o,x]of v)o.visible=x}Ton.vorladen(wahlTitel[club]);
window.__spiel={get s(){return s},set s(v){s=v},get modus(){return modus},spielSchritt,zeichne,demo,L,Ton,karten,groesse,U,cam,S,boden,OBJ,profil,menue,R,PUB,figM,objM,HL,KO,Netz,koop,aus,setzStufe,get stufe(){return stufe},get teil(){return teil},leistungstest,get rohrZ(){return rohrZ},setGuete(v){guete=v;if(v>=0)setzStufe(v)},FIG,sichten,setArt(v){art=v},regel,setClub(c){club=c;s=L.neu(c);farben();menue()},neuesSpiel};
$('play').disabled=false;window.__lade?.(1);document.body.classList.add('bereit');if(Netz.linkCode())lobbyAuf();requestAnimationFrame(frame);
