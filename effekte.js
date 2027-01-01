// Lichtstrahlen, Teilchen, Bodenzeichen, Blitze. Gehoert zu spiel.js: Gemeinsames kommt von dort, veraenderliche Werte stehen in zustand.js
import*as T from'./lib/three.module.min.js';
import{FL,FLUG,FO,FXT,HANDY,HUF_,LICHT,MF,RO,S,SG,TAU,TIEF_,TP,TS,TW,U,WE,WS,bA,bB,bd,bg,blitzM,bs,bv,cam,clamp,flM,foM,lerp,leucht,rotor,s,stufe,zeit,zuf}from'./spiel.js?v=e07f95d6';
import{imBild}from'./koerper.js?v=e07f95d6';
import{ECKE,paket,strecke}from'./raumbild.js?v=e07f95d6';
import{nsp,setz_nsp}from'./bild.js?v=e07f95d6';
import{boegen}from'./wunder.js?v=e07f95d6';
function strahl(x,y,z,X,Y,Z,w0,w1,f,i){if(SG.n>=SG.cap||i<.01||aus.strahl||!imBild((x+X)/2,(z+Z)/2,Math.hypot(X-x,Z-z)/2+3))return;const k=SG.n++*12,a=SG.a;a[k]=x;a[k+1]=y;a[k+2]=z;a[k+3]=w0;a[k+4]=X;a[k+5]=Y;a[k+6]=Z;a[k+7]=w1;a[k+8]=f.x??f.r??f[0];a[k+9]=f.y??f.g??f[1];a[k+10]=f.z??f.b??f[2];a[k+11]=i}
// Grafikwuensche aus den Einstellungen
const gr_={moment2:0,spieg:1,akku:0,zerl:1,aufl:1,scharf:1,schatten:1,leucht:1,wetter:1,fps:1,zahlen:1,mini:1,wege:1,dyn:1,rand:1,phys:1,fpsm:60};
/* einmal fuer alle einschalten */
// Sparsam hat fuer Schatten, Leuchten und Koerperteile eigene Schalter, die zuerst aus sind
const scharf_=()=>clamp(gr_.scharfW??(gr_.scharf?200:0),0,200);
const EIG=['schatten','leucht','zerl'],gk=k=>stufe<1&&EIG.includes(k)?'s_'+k:k,gw=k=>gr_[gk(k)]??0;
// Aufloesung in Prozent vom Bildschirm. Standard (Wunsch von Oliver): PC immer 100 %, Handy Sparsam 35, Mittel 40, Gut 50 %. Maximal bleibt wie bisher
const DPR=()=>devicePixelRatio||1,res0=i=>HANDY?[35,40,50,Math.round(Math.min(DPR(),2.7)/DPR()*100)][i]:100,res_=()=>clamp(gr_.resF??res0(stufe),10,200);
/* einmal auf die neuen Standardwerte */
const aus={spieg:0,klein:0,bloom:0,schatten:0,figuren:0,boden:0,strahl:0,teilchen:0,kanten:0,hud:0,takt:0};
function teilchen(N,ord,halb){const P=paket(N,['p0','v0','c0','e0'],1),g=P.g,Q=P.a;for(let i=0;i<N;i++)Q[i*16+3]=-99;
 const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{hu:HUF_,zeit:U.zeit,fx:{value:FXT},lmap:U.lmap,lmo:U.lmo},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:ECKE+`uniform float zeit;attribute vec4 p0,v0,c0,e0;varying vec2 u;varying vec4 c;varying float ty,t;varying vec3 w;
 void main(){float a=zeit-p0.w;t=a/v0.w;ty=e0.x;c=c0;if(t<0.||t>1.){gl_Position=vec4(2.,2.,2.,1.);return;}float k=e0.y<0.?-e0.y:2.2;vec3 q=p0.xyz+v0.xyz*(1.-exp(-k*a))/k;q.y+=e0.y<0.?0.:-.5*e0.y*a*a;if(e0.y>0.)q.y=max(q.y,.05);w=q;
  vec4 m=viewMatrix*vec4(q,1.);float s=c0.w*(1.+e0.z*t);float k1=mod(position.x+1.,8.),h0=.95,h1=.95;if(ty<7.5){h0=hu1(ty,position.x);h1=hu1(ty,k1);}else if(ty<8.5){float f0=8.+floor(t*7.99),f1=min(15.,f0+1.);h0=max(hu1(f0,position.x),hu1(f1,position.x));h1=max(hu1(f0,k1),hu1(f1,k1));}vec2 e=ecke(h0+.05,h1+.05),o=e;if(ty>.5&&ty<1.5){vec3 v=v0.xyz*exp(-k*a);v.y-=max(e0.y,0.)*a;vec2 d=(viewMatrix*vec4(v,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(1.,0.);o=d*o.x*s*(1.+min(5.,l*.55))+vec2(-d.y,d.x)*o.y*s*.55*(1.-t*.6);}else{float r=e0.w,cs=cos(r),sn=sin(r);o=vec2(o.x*cs-o.y*sn,o.x*sn+o.y*cs)*s;}m.xy+=o;m.z+=.25;u=e*.5+.5;gl_Position=projectionMatrix*m;}`,
 fragmentShader:`uniform sampler2D fx,lmap;uniform vec3 lmo;varying vec2 u;varying vec4 c;varying float ty,t;varying vec3 w;
#ifdef HALB
uniform sampler2D wt;uniform vec4 wp;float wz(float d){return wp.z*wp.w/(wp.w-d*(wp.w-wp.z));}
#endif
vec3 feld(float n){vec2 q=clamp(u,.01,.99);return texture2D(fx,(vec2(mod(n,4.),floor(n/4.))+q)*.25).rgb;}
 void main(){if(ty>8.5){float d=1.-smoothstep(.16,.46,length(u-.5)),a=d*(1.-smoothstep(.75,1.,t));vec3 l=texture2D(lmap,(w.xz-lmo.xy)*lmo.z+.5).rgb;gl_FragColor=vec4(pow(c.rgb*(l*1.6+.10),vec3(.55))*a,a*.95);return;}if(ty>7.5){float f=t*7.99;vec3 a=mix(feld(8.+floor(f)),feld(8.+min(7.,floor(f)+1.)),fract(f));a.r=smoothstep(.10,.44,a.r);float h=smoothstep(.04,.9,a.g)*(1.-t*.75);vec3 k=mix(vec3(.05,.045,.05),c.rgb*.5,smoothstep(.02,.35,h));k=mix(k,c.rgb*2.6,smoothstep(.3,.65,h));k=mix(k,vec3(4.5,4.,3.2),smoothstep(.7,1.,h));float d=a.r*(1.-smoothstep(.65,1.,t));gl_FragColor=vec4(min(k,1.4)*d,d*.85);return;}
  if(ty>1.5&&ty<5.5){float d=smoothstep(.08+.30*t,.62+.2*t,feld(ty).r)*(1.-t)*smoothstep(0.,.10,t);vec3 l=texture2D(lmap,(w.xz-lmo.xy)*lmo.z+.5).rgb;gl_FragColor=vec4((c.rgb*.07+l*.30)*d,d*.36);return;}
  float d=feld(ty).r;if(ty<.5)d=d*d*.8+smoothstep(.6,.95,d)*.35;else if(ty<1.5)d=smoothstep(.12,.72,d);float f=ty>6.5?(1.-t)*(1.-t):1.-t*t;gl_FragColor=vec4((c.rgb*d+vec3(1.)*max(c.r,max(c.g,c.b))*pow(d,4.)*.6)*f,0.);}`}));m.frustumCulled=false;m.renderOrder=ord;S.add(m);
 let m2=null;if(halb){/* Rauch, Feuer und Blutnebel sind gross und weich: in halber Aufloesung sieht man keinen Unterschied, es kostet aber nur ein Viertel */const M_=m.material,a=new T.ShaderMaterial({uniforms:{...M_.uniforms,...TIEF_},defines:{HALB:1},depthTest:false,depthWrite:false,transparent:true,blending:M_.blending,blendSrc:M_.blendSrc,blendDst:M_.blendDst,vertexShader:M_.vertexShader});a.fragmentShader=M_.fragmentShader.replace('void main(){','void mal();void main(){float z0=wz(texture2D(wt,gl_FragCoord.xy*wp.xy).r)-wz(gl_FragCoord.z);if(z0<.0)discard;mal();gl_FragColor*=min(1.,z0*3.);}void mal(){');m2=new T.Mesh(g,a);m2.frustumCulled=false;WS.add(m2)}
 const E_=new Float64Array(N);let i=0,ho=0,von=1e9,bis=-1;return{m,N,ende_:0,knapp(){while(ho>0&&E_[ho-1]<zeit)ho--;g.instanceCount=ho;return ho>0},neu(x,y,z,vx,vy,vz,l,f,s,ty,g=0,gr=0,rot=0,ab=0){if(N>1000&&(ty>1.5&&ty<5.5||ty===8))return TW.neu(x,y,z,vx,vy,vz,l,f,s,ty,g,gr,rot,ab);if(!imBild(x,z,s+1.5,y))return;if(N>200){if(i>0&&E_[0]<zeit)i=0;for(let v=0;v<N&&E_[i]>zeit;v++)i=(i+1)%N;E_[i]=zeit+ab+l;if(i>=ho)ho=i+1}const k=i*16;i=(i+1)%N;Q[k]=x;Q[k+1]=y;Q[k+2]=z;Q[k+3]=zeit+ab;if(zeit+ab+l>this.ende_)this.ende_=zeit+ab+l;Q[k+4]=vx;Q[k+5]=vy;Q[k+6]=vz;Q[k+7]=l;Q[k+8]=f[0];Q[k+9]=f[1];Q[k+10]=f[2];Q[k+11]=s;Q[k+12]=ty;Q[k+13]=g;Q[k+14]=gr;Q[k+15]=rot;if(k<von)von=k;if(k+16>bis)bis=k+16},los(){if(bis<0)return;P.b.clearUpdateRanges();P.b.addUpdateRange(von,bis-von);P.b.needsUpdate=true;von=1e9;bis=-1},weg(){for(let v=0;v<N;v++){Q[v*16+3]=-99;E_[v]=0}von=0;bis=N*16;i=0},null(){i=0},ende(n){g.instanceCount=n;m.visible=n>0}}}
const bildchen=(x,y,z,s,ty,f,rot=0)=>{if((setz_nsp(nsp+1)-1)<180)TS.neu(x,y,z,0,0,0,1,f,s,ty,0,0,rot,-.0001)};
function funken(x,y,z,f,n,v=4,g=7,l=.6,s=.16){n=Math.ceil(n*(stufe?.8:.5));for(let i=0;i<n;i++){const a=Math.random()*TAU,q=v*(.3+Math.random()*.9);TP.neu(x,y,z,Math.cos(a)*q*1.3,v*(.15+Math.random()*1.0),Math.sin(a)*q*1.3,l*(.45+Math.random()*.75),[f[0]*1.8,f[1]*1.8,f[2]*1.8],s*(.35+Math.random()*.5),1,Math.max(.01,g))}}
const stern=(x,y,z,f,s,l=.16)=>TP.neu(x,y,z,0,0,0,l,[f[0]*2.2,f[1]*2.2,f[2]*2.2],s,6,0,-.5,Math.random()*.8);
function spritz(x,y,z,n,w=null,v=3.4,f=[.42,.012,.008]){n=Math.ceil(n*(gw('zerl')?[1.1,2,2.4,2.6][stufe]:[.5,1,1,1][stufe]));if(gw('zerl')&&n>5&&f[0]>f[1])for(let i=0;i<3;i++)TP.neu(x+zuf(-.15,.15),y+zuf(-.2,.2),z+zuf(-.15,.15),w===null?zuf(-1,1):Math.sin(w)*zuf(.5,2),zuf(.1,.8),w===null?zuf(-1,1):Math.cos(w)*zuf(.5,2),zuf(.25,.42),[.26,.006,.004],zuf(.35,.6),3,1.5,1.6,zuf(0,6));for(let i=0;i<n;i++){const a=w===null?Math.random()*TAU:w+zuf(-.55,.55),q=v*(.3+Math.random());TP.neu(x,y+zuf(-.25,.25),z,Math.sin(a)*q,zuf(.6,2.8),Math.cos(a)*q,zuf(.5,.85),f,zuf(.05,.13),9,9)}}
function rauch(x,y,z,n,s,f=[.5,.5,.55],l=1.1){if(stufe<1)n=Math.max(1,Math.round(n*.4));for(let i=0;i<n;i++)TP.neu(x+zuf(-.3,.3)*s,y,z+zuf(-.3,.3)*s,zuf(-.8,.8),zuf(.4,1.3),zuf(-.8,.8),l*zuf(.7,1.3),f,s*zuf(.7,1.1),2+Math.floor(Math.random()*4),-1.6,1.1,Math.random()*6)}
function feuer(x,z,gr,f=[1.6,.55,.12]){stern(x,.9,z,WE,gr*2.1,.12);TP.neu(x,.7*gr,z,0,.8,0,.55,f,gr*1.25,8,-2,.25,Math.random()*6);TP.neu(x+zuf(-.3,.3)*gr,.5*gr,z+zuf(-.3,.3)*gr,0,1.4,0,.75,f,gr*.9,8,-2,.4,Math.random()*6,.05);rauch(x,.8,z,3,gr*.9);funken(x,.7,z,f,14*gr,7,9,.7,.2);leucht(x,1,z,f,3*gr,.34);if(gr<1.4)return;
 // Grosser Knall: Nachbrenner, Staubring ueber dem Boden, Rauchsaeule und Glut, die noch lange in der Luft haengt
 const n=[.4,.7,1,1.25][stufe];for(let i=0;i<3;i++){const w=Math.random()*TAU,q=zuf(.4,.9)*gr*.6;TP.neu(x+Math.sin(w)*q,zuf(.4,1.2),z+Math.cos(w)*q,Math.sin(w)*1.5,zuf(.6,2),Math.cos(w)*1.5,zuf(.4,.65),f,gr*zuf(.45,.75),8,-2,.5,Math.random()*6,.04+i*.05)}
 for(let i=0,N=Math.round(16*n);i<N;i++){const w=i/N*TAU+zuf(-.15,.15),v=zuf(5,8.5)*Math.sqrt(gr/2);TP.neu(x+Math.sin(w)*.5,zuf(.12,.35),z+Math.cos(w)*.5,Math.sin(w)*v,zuf(.1,.6),Math.cos(w)*v,zuf(.8,1.4),[.34,.31,.27],zuf(.5,.85),2+Math.floor(Math.random()*4),-3.2,1.9,Math.random()*6)}
 for(let i=0,N=Math.round(6*n);i<N;i++)TP.neu(x+zuf(-.4,.4),zuf(.6,1.2),z+zuf(-.4,.4),zuf(-.4,.4),zuf(1.4,2.8),zuf(-.4,.4),zuf(1.6,2.8),[.16,.15,.15],zuf(.8,1.3)*gr*.5,2+Math.floor(Math.random()*4),-.9,1.5,Math.random()*6,zuf(.08,.5));
 for(let i=0,N=Math.round(22*n);i<N;i++){const w=Math.random()*TAU,v=zuf(.6,4.2);TP.neu(x,zuf(.4,1.1),z,Math.sin(w)*v,zuf(1.5,5),Math.cos(w)*v,zuf(1.1,2.9),[2.6,zuf(.55,1.1),.12],zuf(.03,.075),0,-1.5,-.5,0,zuf(0,.12))}
 for(let i=0,N=Math.round(8*n);i<N;i++){const w=Math.random()*TAU,v=zuf(8,15);TP.neu(x,.7,z,Math.sin(w)*v,zuf(2,7),Math.cos(w)*v,zuf(.35,.7),[3.2,1.8,.6],zuf(.12,.2),1,12)}}
function flach(ty,x,z,sx,sz,f,al,m=0,rot=0){if(FL.n>=FL.cap||!imBild(x,z,Math.max(sx,sz)+.5,0))return;const k=FL.n++*12,a=FL.a;a[k]=x;a[k+1]=z;a[k+2]=sx;a[k+3]=sz;a[k+4]=f[0];a[k+5]=f[1];a[k+6]=f[2];a[k+7]=al;a[k+8]=ty;a[k+9]=rot;a[k+10]=m}
const flachLos=()=>{flM.visible=FL.los()>0;foM.visible=FO.los()>0};
const klecks=()=>{};
const ALTM=`// Gebrauchte Oberflaechen: Koernung, Kratzer, Rostflecken, Laufspuren und Dreck am Fuss. Auf jeder Seite gerade aufgetragen, nicht mehr schraeg verschmiert
vec3 altM(vec3 f,vec3 p,vec3 n){vec3 w=abs(n);vec2 q=w.y>.6?p.xz:w.x>w.z?p.zy:p.xy;q+=n.xz*3.7;float a=ns(q*4.3+f.rg*9.),k=ns(q*51.);vec3 al=f*(.60+.50*a+.36*k);float un=smoothstep(0.,.55,p.y);if(spar<.5){float b=ns(q*14.+5.),s=ns(vec2(q.x*2.1+q.y*22.,q.y*5.-q.x*3.)+3.),ro=smoothstep(.585,.70,a*.58+b*.42+.10*(1.-un)+(k-.5)*.16);al=mix(al,al*1.9+.025,smoothstep(.016,.003,abs(s-.52))*smoothstep(.42,.58,b)*.85);al=mix(al,mix(vec3(.17,.075,.032),vec3(.05,.045,.042),k)*(.55+.9*k),ro*.58);if(w.y<.5)al*=1.-.42*smoothstep(.52,.80,ns(vec2(q.x*9.+2.,q.y*.8)))*smoothstep(.40,.60,a);}return al*mix(.60,1.,un);}
`;
const koerper=()=>new T.ShaderMaterial({uniforms:U,vertexShader:`attribute vec3 farbe;attribute float glut;varying vec3 p,n,f,o,on;varying float g;void main(){o=position;on=normal;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);p=w.xyz;n=mat3(m)*normal;f=farbe;g=glut;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:LICHT+`varying vec3 p,n,f,o,on;varying float g;${ALTM}void main(){vec3 N=normalize(n);vec3 al=g>.02?f:altM(f,o*1.4+vec3(0.,.6,0.),normalize(on))*1.12;gl_FragColor=vec4(ton(al*lichter(p,N,normalize(cameraPosition-p),34.,.4,vec3(1.),1.)+f*g),1.);}`});
// ================= Blitze und Strahlen als Baender
const BV=1800;
let blitze=[],bn=0;
function blitz(x0,y0,z0,x1,y1,z1,w,f,l,zack=.3){if(blitze.length>34)blitze.shift();blitze.push({a:[x0,y0,z0],b:[x1,y1,z1],w,f,l,m:l,zack,s:Math.random()*99})}
const band=(p,q,w,f,a)=>bandZ(p[0],p[1],p[2],q[0],q[1],q[2],w,f,a);
function eckeB(x,y,z,s,f,a){const k=bn++*8;bA[k]=x+bs.x*s;bA[k+1]=y+bs.y*s;bA[k+2]=z+bs.z*s;bA[k+3]=f[0];bA[k+4]=f[1];bA[k+5]=f[2];bA[k+6]=a;bA[k+7]=s}
function bandZ(x0,y0,z0,x1,y1,z1,w,f,a){if(bn+4>BV)return;bd.set(x1-x0,y1-y0,z1-z0);bs.crossVectors(bd,bv).normalize().multiplyScalar(w);eckeB(x0,y0,z0,-1,f,a);eckeB(x0,y0,z0,1,f,a);eckeB(x1,y1,z1,-1,f,a);eckeB(x1,y1,z1,1,f,a)}
function laserfaecher(){if(rotor){const h=s.h;for(const a of[0,Math.PI]){const w=s.rotor+a,x=h.x+Math.sin(w)*6.5,z=h.z+Math.cos(w)*6.5;band([h.x+Math.sin(w)*.5,1.15,h.z+Math.cos(w)*.5],[x,.9,z],.26+.04*Math.sin(zeit*50),[2.6,.35,.2],1);strecke(h.x,h.z,x,z,2.2,[1.8,.25,.12],.75);if(Math.random()<.5)funken(x,.6,z,RO,1,4,8,.3,.14)}}}
// Geschosse fliegen sichtbar: ein heller Kopf mit Schweif rast vom Lauf zum Ziel. MF = Feuerzunge am Lauf
// Fester Vorrat: 70 Geschosse und 16 Muendungsfeuer liegen von Anfang an bereit und werden immer wieder benutzt
const WG_=[2.6,2.4,1.9];
let flugI=0,mfI=0;
function geschoss(x0,y0,z0,x1,y1,z1,d,l,v,w,f,up=0){if(up){const p=PAP[clamp(up|0,1,5)];l*=p.k;v*=p.v;w*=p.d}for(let n=0;n<70;n++){const q=FLUG[flugI];flugI=(flugI+1)%70;if(q.an)continue;q.an=true;q.x0=x0;q.y0=y0;q.z0=z0;q.x1=x1;q.y1=y1;q.z1=z1;q.d=d;q.t=.6;q.l=l;q.v=v;q.w=w;q.f=f;return}}
const blauW=new Set(['tesla','schiene','bogen','mahlstrom','frostbiss','disco','spule','kometen','mikrowelle','hochdruck']);
function mfeuer(x,y,z,w,l,b,f,st=0){const q=MF[mfI];mfI=(mfI+1)%16;q.an=true;q.x=x;q.y=y;q.z=z;q.w=w;q.l=l;q.b=b;q.f=f;q.st=st;q.t=q.m=.07}
// Verstaerkte Waffen: jede Stufe hat Farbe, Geschossgroesse und Spur. k = Laenge, d = Dicke, v = Tempo
const PAP=[null,{f:[.5,2.6,.3],k:.85,d:1.35,v:.85},{f:[.3,1.2,2.8],k:1.2,d:1.4,v:1.08},{f:[1.5,.5,2.8],k:1.1,d:1.65,v:1},{f:[2.7,1.9,.4],k:1.5,d:1.9,v:1.15},{f:[3,.25,.15],k:1.45,d:2.4,v:1.2}],upF=u=>PAP[clamp(u|0,1,5)].f;
const F_BL=[.5,1.7,2.6],F_NO=[2.5,1.35,.35],F_MF=[2.6,1.3,.3];
function zeichneFlug(dt){for(let i=0;i<70;i++){const q=FLUG[i];if(!q.an)continue;q.t+=dt*q.v;if(q.t-q.l>=q.d){q.an=false;continue}const a=Math.max(0,q.t-q.l)/q.d,b=Math.min(1,q.t/q.d),dx=q.x1-q.x0,dy=q.y1-q.y0,dz=q.z1-q.z0,m=a+(b-a)*.45,X=q.x0+dx*b,Y=q.y0+dy*b,Z=q.z0+dz*b;bandZ(q.x0+dx*a,q.y0+dy*a,q.z0+dz*a,X,Y,Z,q.w*2.1,q.f,.55);bandZ(q.x0+dx*m,q.y0+dy*m,q.z0+dz*m,X,Y,Z,q.w,WG_,1)}
 for(let i=0;i<16;i++){const q=MF[i];if(!q.an)continue;q.t-=dt;if(q.t<=0){q.an=false;continue}const k=q.t/q.m,cs=1/Math.hypot(1,q.st||0),hy=(q.st||0)*cs,s_=Math.sin(q.w)*cs,c_=Math.cos(q.w)*cs,L_=q.l*(.6+.4*k);bandZ(q.x,q.y,q.z,q.x+s_*L_,q.y-.05*cs+hy*L_,q.z+c_*L_,q.b*k,q.f,k);bandZ(q.x,q.y,q.z,q.x+s_*L_*.6,q.y-.03*cs+hy*L_*.6,q.z+c_*L_*.6,q.b*.5*k,WG_,k);for(let o=-.75;o<1;o+=1.5)bandZ(q.x,q.y,q.z,q.x+Math.sin(q.w+o)*cs*L_*.42,q.y+hy*L_*.42,q.z+Math.cos(q.w+o)*cs*L_*.42,q.b*.45*k,q.f,k*.9)}}
function zeichneBlitze(dt){bn=0;zeichneFlug(dt);cam.getWorldDirection(bv);laserfaecher();boegen(dt);for(const b of blitze){b.l-=dt;if(b.l<=0)continue;const a=b.l/b.m;strecke(b.a[0],b.a[2],b.b[0],b.b[2],2.6+b.w*3,b.f,a*a*.24);const d=Math.hypot(b.b[0]-b.a[0],b.b[2]-b.a[2]),n=clamp(Math.ceil(d*2.6),3,14);let p=b.a;const s=b.s+Math.floor(zeit*28);
  for(let i=1;i<=n;i++){const t=i/n,k=i<n?b.zack:0,h=j=>{const v=Math.sin((s*13.7+i*7.3+j*3.1))*43758.5;return(v-Math.floor(v)-.5)*2*k};const q=[lerp(b.a[0],b.b[0],t)+h(1),lerp(b.a[1],b.b[1],t)+h(2)*.7,lerp(b.a[2],b.b[2],t)+h(3)];band(p,q,b.w*(.5+.5*a),b.f,a);if(k&&h(4)>k*.55)band(q,[q[0]+h(5)*2.4,q[1]+h(6),q[2]+h(7)*2.4],b.w*.45,b.f,a*.7);p=q}}
 blitze=blitze.filter(b=>b.l>0);bg.setDrawRange(0,bn/4*6);blitzM.visible=bn>0;bB.clearUpdateRanges();if(bn){bB.addUpdateRange(0,bn*8);bB.needsUpdate=true}}
const inst=(g,m,n)=>{const i=new T.InstancedMesh(g,m,n);i.frustumCulled=false;i.count=0;S.add(i);return i};
/* Fuer andere Dateien: Werte setzen, die hier wohnen */
const setz_blitze=v=>blitze=v;
export{stufe,ALTM,BV,DPR,F_BL,F_MF,F_NO,WG_,aus,band,bildchen,blauW,blitz,blitze,feuer,flach,flachLos,funken,geschoss,gk,gr_,gw,inst,klecks,koerper,mfeuer,rauch,res0,res_,
 scharf_,setz_blitze,spritz,stern,strahl,teilchen,upF,zeichneBlitze};
