// Eigene Geschosse der Spezial-Tarnungen: Die Flugbahn selbst wird zum Effekt (FX aus mantel.js), mit duennem, farbigem Kern, dazu ein Einschlag in derselben Art. Nur zum Ansehen: Treffer und Schaden rechnet weiter waffen.js.
// Alle sind ein Zeichenaufruf. d0.w >= 0: Bahn vom Lauf zum Ziel, d0.w < 0: Einschlag am Ziel
import*as T from'./lib/three.module.min.js';import{ART,FX}from'./mantel.js?v=b0c9f8e0';
const MAX=72,TEMPO=85,NACH=.26;let N=null,nr=0,bis=0;
const VS=`attribute vec4 a0,b0,d0;attribute vec3 f1,f2;uniform float t;varying vec2 u,up_;varying vec4 z_;varying vec3 c1,c2;varying float D_,T_,G_;
void main(){float al=t-a0.w;c1=f1;c2=f2;z_=vec4(d0.x,al,d0.z,abs(d0.w));T_=b0.w;vec3 A=a0.xyz,B=b0.xyz,r=B-A,C;float D=max(.05,length(r));r/=D;D_=D;G_=d0.y;
 if(al<0.||al>b0.w+${NACH}+.12||(d0.w<0.&&al<b0.w)){gl_Position=vec4(2.,2.,2.,1.);return;}
 if(d0.w<0.){/* Einschlag: Tafel zur Kamera */vec3 R_=normalize((vec4(1.,0.,0.,0.)*viewMatrix).xyz),U_=normalize((vec4(0.,1.,0.,0.)*viewMatrix).xyz),v=normalize(cameraPosition-B);float g=d0.y*2.6;u=position.xy*2.;up_=u;D_=-1.;gl_Position=projectionMatrix*viewMatrix*vec4(B+(R_*u.x+U_*u.y)*g+v*.12,1.);return;}
 C=A+r*(position.y+.5)*D;vec3 v=cameraPosition-C;float di=length(v);vec3 s=cross(r,v/di);float n_=length(s);s=n_>.02?s/n_:normalize((vec4(1.,0.,0.,0.)*viewMatrix).xyz);
 /* Dicht vor den Augen duenn, damit es in der Ego-Ansicht nicht das Bild fuellt */float g=d0.y*mix(.16,1.,smoothstep(.6,6.,di));u=vec2(position.x*2.,(position.y+.5)*D);up_=vec2(s.y,r.y);gl_Position=projectionMatrix*viewMatrix*vec4(C+s*u.x*g,1.);}`;
const FS=`varying vec2 u,up_;varying vec4 z_;varying vec3 c1,c2;varying float D_,T_,G_;${FX}
void main(){vec3 o=vec3(0.),W=vec3(1.);float al=0.,a_=z_.x,t=z_.y,sa=z_.w,f;
 if(D_<0.){/* Einschlag */float k=(t-T_)/.30,r=length(u);if(k>1.||r>1.)discard;float an=atan(u.x,u.y),O=(r-.10-.16*k)/(.30+.50*sqrt(k)),px=fwidth(r)/(.30+.50*sqrt(k));f=(1.-k)*(1.-k*.4);fx(a_,O,(an/6.2832+.5)*9.+sa*3.,9.,u.y/max(r,.01),u*2.2,px,t*1.6+sa*9.,sa,c1,c2,o,al);o=(o*1.25+mix(c1,c2,.7)*exp(-r*r*70.)*(1.-k)*1.1)*f*SS(1.,.75,r);al*=f*SS(1.,.75,r);}
 else{float s=u.y,fr=D_*t/T_,x=u.x,w=abs(x),px=fwidth(x);if(s>fr)discard;float zu=1.-SS(T_,T_+${NACH},t);f=(exp(-(fr-s)*.38)*.75+.45)*zu*SS(.0,.35,s);
  /* Kern: je nach Art gerade, gezackt oder geschwungen */float m=0.;float tk=floor(t*26.);if(a_==1.||a_==10.||a_==26.)m=(n(vec2(s*1.25,tk+sa*9.))-.5)*1.05+(n(vec2(s*4.6,tk*3.))-.5)*.42;else if(a_==2.||a_==5.||a_==9.||a_==11.||a_==18.||a_==19.||a_==6.||a_==22.)m=.30*sin(s*2.1-t*17.+sa*6.);m*=SS(0.,1.2,s);
  float l=abs(x-m);if(a_==1.){/* zweiter und dritter Ast */for(int i=1;i<3;i++){float j=float(i),q=(n(vec2(s*1.5+j*9.,tk+j*5.))-.5)*1.9+(n(vec2(s*6.,tk*2.+j))-.5)*.5;float e=abs(x-q*SS(0.,1.,s));o+=(mix(c2,W,.35)*li(e,.022,px)*1.1+c1*gl(e,.08)*.8)*step(.3,h(vec2(tk+floor(s*.6),j)));}}
  float kern=a_==14.||a_==23.||a_==17.||a_==27.||a_==5.||a_==18.?.0:1.;o+=(mix(c2,W,.55)*li(l,.045,px)*1.7+c1*gl(l,.16)*1.1)*kern;
  vec3 o2=vec3(0.);float a2=0.;if(a_!=1.){float S_=x<m?60.:0.;fx(a_,(w-.07)/.90,s*2.3+S_+sa*5.,40.,x*up_.x>0.?abs(up_.x):-abs(up_.x),vec2(x,s*1.7),px/.90,t*1.5+sa*11.,sa,c1,c2,o2,a2);float r_=SS(1.,.7,w)*SS(.02,.12,w);o2*=r_;a2*=r_;}
  o+=o2*1.15;al=max(al,a2);o+=mix(c1,c2,.6)*exp(-pow((fr-s)*1.6,2.)-w*w*34.)*1.1*step(t,T_+.04);o*=f;al*=f;}
 o*=z_.z*.62;if(dot(o,vec3(1.))+al<.01)discard;gl_FragColor=vec4(pow(clamp(o,0.,1.7),vec3(.4545)),clamp(al,0.,1.));}`;
export function bau(Z){const q=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry();g.index=q.index;g.setAttribute('position',q.attributes.position);for(const[k,z]of[['a0',4],['b0',4],['d0',4],['f1',3],['f2',3]])g.setAttribute(k,new T.InstancedBufferAttribute(new Float32Array(MAX*z),z).setUsage(T.DynamicDrawUsage));for(let i=0;i<MAX;i++)g.attributes.a0.setW(i,-99),g.attributes.b0.setW(i,1);g.instanceCount=MAX;
 N=new T.Mesh(g,new T.ShaderMaterial({uniforms:{t:{value:0}},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendEquation:T.AddEquation}));N.frustumCulled=false;N.visible=false;N.renderOrder=7;Z.add(N)}
let jz=0;/* Ein Schuss von A nach B. gr = halbe Breite in Metern. Gibt die Flugzeit zurueck */
export function flieg(A,B,sp,gr,tempo=1,ein=1){if(!N)return 0;const d=Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]),T_=Math.max(.03,d/(TEMPO*tempo)),a=N.geometry.attributes,sa=Math.random()*.98+.01,art=Math.max(0,ART.indexOf(sp.a));
 for(let k=0;k<(ein?2:1);k++){const i=nr;nr=(nr+1)%MAX;a.a0.setXYZW(i,...A,jz);a.b0.setXYZW(i,...B,T_);a.d0.setXYZW(i,art,k?.34+.9*gr:gr*(1.35+.10*sp.r),.62+.10*sp.r,k?-sa:sa);a.f1.setXYZ(i,...sp.f[0]);a.f2.setXYZ(i,...sp.f[1])}
 for(const k in a)if(k!=='position')a[k].needsUpdate=true;bis=Math.max(bis,jz+T_+.42);return T_}
/* jedes Bild: Uhr weiterstellen. Eigene Uhr, damit die Zahlen auf dem Handy klein und genau bleiben */
export function takt(dt){if(!N)return;jz+=dt;N.visible=jz<bis;if(jz>300&&jz>bis){jz=0;bis=0;const a=N.geometry.attributes.a0;for(let i=0;i<MAX;i++)a.setW(i,-99);a.needsUpdate=true}N.material.uniforms.t.value=jz}
