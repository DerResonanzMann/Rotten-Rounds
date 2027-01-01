// Raeume der Zombie-Karten: Netze, Texturen, Tueren. Gehoert zu spiel.js: Gemeinsames kommt von dort, veraenderliche Werte stehen in zustand.js
import*as T from'./lib/three.module.min.js';
import*as K_ from'./karte.js?v=2972f698';
import*as Ra from'./raum.js?v=2972f698';
import{ACHT,BODF,CLUB,HALLE,HANDY,HF,HOU,HOY,KR,LEER,LI,LICHT,LICHTV,LS,QUAD,R,RB,RU,S,TAU,TL,TP,U,VC,WB,bk1,bk2,breit,etB,lei_,lkarte,modus,objekte,ring,s,schnittU,stufe,
 wbM,zeit,zuf}from'./spiel.js?v=2972f698';
import{EGO,imBild,quad,we}from'./koerper.js?v=2972f698';
import{hautMale}from'./waffenbild.js?v=2972f698';
import{ALTM,funken}from'./effekte.js?v=2972f698';
import{amRand}from'./form.js?v=2972f698';
const AUTOART={techno:'fass',dnb:'box',electro:'box',rap:'auto'};
const TEX={};
function tex(n){return TEX[n]??=TL.load('texturen/'+n+'.jpg',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());t.needsUpdate=true})}
const hu_=l=>({value:Array.from({length:32},(_,i)=>new T.Vector4(...l.slice(i*4,i*4+4)))});
const ECKE='uniform vec4 hu[32];float hu1(float n,float k){int i=int(n+.5)*8+int(k+.5);return hu[i>>2][i&3];}vec2 ecke(float h0,float h1){float a=position.x*.785398,b=a+.785398;return vec2(h0*sin(b)-h1*sin(a),h1*cos(a)-h0*cos(b))*1.414214;}';
function paket(cap,namen,acht){const st=namen.length*4,a=new Float32Array(cap*st),b=new T.InstancedInterleavedBuffer(a,st,1).setUsage(T.DynamicDrawUsage),g=new T.InstancedBufferGeometry();g.setAttribute('position',acht?ACHT:QUAD);g.setIndex(acht?[0,1,2,0,2,3,0,3,4,0,4,5,0,5,6,0,6,7]:[0,1,2,0,2,3]);namen.forEach((k,i)=>g.setAttribute(k,new T.InterleavedBufferAttribute(b,4,i*4)));g.instanceCount=0;return{a,b,g,st,cap,n:0,los(){b.clearUpdateRanges();if(this.n){b.addUpdateRange(0,this.n*st);b.needsUpdate=true}g.instanceCount=this.n;const k=this.n;this.n=0;return k}}}
function strecke(x0,z0,x1,z1,r,f,i){if(LI.n>=LI.cap||i<.004||x1<500&&!imBild((x0+x1)/2,(z0+z1)/2,r+Math.hypot(x1-x0,z1-z0)/2+1))return;const k=LI.n++*8,a=LI.a;a[k]=x0;a[k+1]=z0;a[k+2]=x1;a[k+3]=z1;a[k+4]=(f.r??f.x??f[0])*i;a[k+5]=(f.g??f.y??f[1])*i;a[k+6]=(f.b??f.z??f[2])*i;a[k+7]=r}
const schein=(x,z,r,f,i)=>strecke(x,z,x,z,r,f,i);
const lichtring=(x,z,R0,r,f,i)=>strecke(x,z,1000+R0,0,r,f,i);
function lichtkarte(){hautMale();LI.los();R.setRenderTarget(lkarte);R.setClearColor(0,1);R.clear(true,false,false);R.render(LS,VC);
 const w=breit.uniforms;w.t.value=lkarte.texture;w.d.value.set(1.35/48,0);quad(breit,bk1);w.t.value=bk1.texture;w.d.value.set(0,1.35/48);quad(breit,bk2)}
let krN=0;
// Ein Stueck bricht heraus: Delle in der Wand (Rechnung im Bildpunkt) und Brocken, die herunterfallen
function krater(x,y,z,r){let i=-1;for(let k=0;k<KR.length;k++)if(KR[k].w>0&&Math.hypot(KR[k].x-x,KR[k].y-y,KR[k].z-z)<KR[k].w*.55){i=k;break}if(i>=0){const q=KR[i];q.w=Math.min(.95,q.w+r*.22);return}KR[krN++%KR.length].set(x,y,z,r);RU.krn.value=Math.min(KR.length,krN)}
const RISS_=`float riss(vec2 q){float w=ns(q*.9)*1.4+ns(q*2.6)*.5;float r=abs(w-.95),s=abs(ns(q*1.7+31.)+ns(q*4.1)*.4-.7);float m=smoothstep(.42,.62,ns(q*.33+7.));r+=(ns(q*23.)-.5)*.012;s+=(ns(q*27.)-.5)*.010;return max(smoothstep(.015,.003,r),smoothstep(.011,.002,s)*.75)*m;}
`;
const FUGE_=`/* Fuge mit Kante: Abstand zum Rand der Platte in Metern, dazu Licht auf der einen und Schatten auf der anderen Kante */vec3 fuge(vec3 P,vec3 F,vec2 t,vec2 g,float b){vec2 f=fract(t)-.5,d=(.5-abs(f))*g;float r=min(d.x,d.y),s=d.x<d.y?sign(f.x)*.7:sign(f.y);float k=smoothstep(b*3.2,b*1.3,r);P*=1.-.26*s*k;return mix(F,P,smoothstep(b*.55,b,r));}
`;
// Boden zeigt immer nach oben: jede Lampe einmal rechnen, matt und Glanz getrennt
const BODL=`vec3 glanzB(vec3 p,vec3 v,float sh){vec3 g=vec3(0.),l;for(int i=0;i<3;i++){if(kp[i].w<.004)continue;float k=kegel(kp[i],kd[i],kc[i].w,p,l);if(k<.004)continue;g+=kc[i].rgb*(k*pow(max(0.,normalize(l+v).y),sh));}return g;}
vec3 lichtB(vec3 p,vec3 v,float sh,float na,vec3 m,float ao,out vec3 gz){vec3 l,c=karte(p.xz)*ao+raum(p.xz)*.82*ao;gz=vec3(0.);bool g=na>.015;
 for(int i=0;i<3;i++){if(kp[i].w<.004)continue;float k=kegel(kp[i],kd[i],kc[i].w,p,l)*(i==0?m.x:i==1?m.y:m.z);if(k<.002)continue;c+=kc[i].rgb*(k*max(0.,l.y));if(g)gz+=kc[i].rgb*(k*pow(max(0.,normalize(l+v).y),sh));}
 if(lampe.w>.01){l=lampeP-p;float q=dot(l,l);l*=inversesqrt(q);float a=smoothstep(.80,.985,-dot(l,lampe.xyz));c+=vec3(1.,.96,.88)*lampe.w*a*(max(0.,l.y)*.9+.1)*9./(3.+q);}return c*(.35+.65*ao)+vec3(.9,.95,1.)*blitzL*.75*ao;}
`;
// Wand: Tapete, Fliesen, Putz, Ziegel, Risse, Wasserspuren und altes Blut. Haengt nur davon ab, wo man an der Wand ist, darum einmal je Raum gemalt
const WANDF=`vec3 farb_w(float h){h=fract(h)*7.;return h<1.?vec3(.10,.17,.13):h<2.?vec3(.24,.09,.055):h<3.?vec3(.075,.11,.17):h<4.?vec3(.27,.20,.085):h<5.?vec3(.17,.165,.15):h<6.?vec3(.12,.15,.085):vec3(.19,.085,.10);}vec3 wandF(vec2 q){vec3 al=texture2D(wD,q/3.).rgb;al*=al*1.6;float t=ns(q*3.);al*=mix(.6,1.3,t)*mix(vec3(1.1,1.,.88),vec3(.88,.98,1.12),ns(q*1.4+3.))*(.84+.32*ns(q*49.));al*=mix(.45,1.,smoothstep(0.,1.2,q.y+ns(q*4.)*.8));al*=fw;
 /* Jeder Raum hat eigene Waende: Sockel in verblasster Farbe, Betonfugen oder Streifen */if(mu<.5&&zerf>.5){float s0=hs(rc.zw*1.91+rc.xy*.53+4.),s1=fract(s0*53.7),lu=dot(al,vec3(.33));vec3 z2=texture2D(wD,vec2(q.x*.77+s0*9.,q.y+s1)/3.).rgb;z2*=z2*1.6*fw;al=mix(al,z2*(lu/max(.02,dot(z2,vec3(.33)))),smoothstep(.45,.58,ns(q*.8+17.)));al=mix(al,lu*mix(vec3(1.14,.98,.80),vec3(.82,.98,1.10),s1),.40);
  if(s0<.62){float ho=.95+.55*s1,c=smoothstep(ho+.008,ho-.008,q.y),tr=ns(q*2.1+s0*50.)*.55+ns(q*9.)*.30+ns(q*31.)*.15,ab=smoothstep(.36,.42,tr-.10*smoothstep(.5,.0,q.y));vec3 fa=farb_w(s1*3.1);al*=1.-.30*c*smoothstep(.32,.36,tr)*(1.-ab);al=mix(al,fa*(.5+2.1*lu)*(.86+.28*ns(q*41.)),c*ab*.88);al=mix(al,fa*.30,smoothstep(.030,.022,abs(q.y-ho))*ab*.9);}
  else if(s0<.85){vec2 g=vec2(1.7+s1*.9,1.25),f=(fract(q/g)-.5)*g,d=g*.5-abs(f);float r=min(d.x,d.y);al*=.80+.40*hs(floor(q/g)+s0*30.);al*=1.-.75*smoothstep(.022,.008,r);al*=1.+.25*smoothstep(.05,.03,r)*step(.022,r)*step(0.,-f.y);vec2 lo=abs(abs(f)-g*.5+vec2(.24,.22));al*=1.-.7*smoothstep(.030,.018,length(lo));}
  else{float st=step(.5,fract(q.x/(.22+.2*s1)));al*=mix(vec3(1.),mix(vec3(1.2,1.05,.85),vec3(.80,.92,1.12),s1),st*.55);}}if(mu>.5&&mu<1.5&&q.y<1.35){float s0=zerf>.5?hs(rc.zw*1.91+rc.xy*.53+4.):.1,s1=fract(s0*53.7);vec2 g_=s0<.35?vec2(.3):s0<.7?vec2(.3,.15):vec2(.15);vec2 t_=q/g_;if(s0>.35&&s0<.7)t_.x+=.5*mod(floor(t_.y),2.);float h=hs(floor(t_)+5.);vec3 F1=s1<.35?vec3(.36):s1<.55?vec3(.30,.36,.30):s1<.75?vec3(.28,.335,.37):vec3(.385,.345,.26);if(s0>.55&&q.y>.90&&q.y<1.05)F1=farb_w(s1*4.7)*1.3;al=fuge(F1*fw*(.7+.6*t)*(.84+.32*h)*(.94+.12*ns(q*37.)),vec3(.07,.066,.058),t_,g_,g_.y<.2?.005:.008)*mix(.5,1.,smoothstep(0.,.9,q.y));if(h>.955)al*=mix(vec3(1.),vec3(.34,.30,.26),smoothstep(.45,.55,ns(q*17.+h*90.)));if(q.y>1.24)al=s1<.4?vec3(.03,.22,.19):farb_w(s1*4.7);if(zerf>.5&&hs(floor(t_)+s0*70.)>.955&&q.y<1.24)al=vec3(.13,.115,.095)*(.5+.8*ns(q*37.));}if(mu>6.5){vec2 f=vec2(abs(fract(q.x/.9)-.5),q.y);float st_=smoothstep(.1,.0,abs(fract(q.x/.45)-.5)-.2);al=mix(al,al*vec3(1.5,1.1,.7),st_*.5);if(q.y<1.12){float ka=max(smoothstep(.40,.42,f.x),max(smoothstep(.22,.18,f.y),smoothstep(.92,.95,f.y)));al=vec3(.17,.075,.032)*(.7+.6*ns(vec2(q.x*20.,q.y*2.)))*(.78+.44*ns(vec2(q.x*71.,q.y*3.)))*(1.+.5*ka);if(q.y>1.05)al*=1.9;}}if(zerf>.5){float aw=ns(q*.55+rc.xy)*.70+ns(q*3.1)*.24+ns(q*13.)*.06,ab=smoothstep(.618,.632,aw)*(ms.w>.5?.5:1.);vec2 bk=q/vec2(.46,.2);bk.x+=.5*mod(floor(bk.y),2.);float zh=hs(floor(bk));vec3 zi=fuge(vec3(.20,.075,.045)*(.55+.85*zh)*(.70+.60*ns(q*41.+zh*30.))*(1.-.45*smoothstep(.72,.80,ns(q*23.+zh*70.))),vec3(.060,.055,.050)*(.6+.8*ns(q*53.)),bk,vec2(.46,.2),.012);/* Bruchkante vom Putz: heller Rand, darunter ein Schatten */al*=1.+.55*smoothstep(.590,.617,aw)*(1.-smoothstep(.617,.622,aw));zi*=1.-.60*smoothstep(.672,.632,aw);al=mix(al,zi,ab);al*=1.-.85*riss(q*vec2(1.1,.9)+rc.xy*.37);float na_=smoothstep(.52,.8,ns(vec2(q.x*2.7,q.y*.22)+rc.zw))*smoothstep(.2,2.6,q.y);al*=mix(vec3(1.),vec3(.45,.42,.33),na_*.8);}
  float bl=smoothstep(.695,.715,ns(q*.9+rc.xy*3.)*.68+ns(q*5.)*.30+ns(q*19.)*.07)*step(q.y,1.7);al=mix(al,vec3(.10,.004,.004),bl*.8);return al;}`;
function raumMat(i,teil=2,R0=K_.RAUM[i]){const c=CLUB[R0.tex];return new T.ShaderMaterial({side:T.FrontSide,defines:{TEIL:teil,LBAN:HF?1:0},uniforms:{...U,...RU,hoY:HOY,...(teil<1?{spT:HOU.spT,spP:HOU.spP,spV:HOU.spV}:{}),ebene_:{value:new T.Vector4(R0.h||0,R0.st?-R0.st/(R0.z1-R0.z0):0,R0.z1,0)},schnitt:schnittU,bk:{value:new T.Vector4()},bkT:{value:LEER},wkT:{value:LEER},wk:{value:new T.Vector4()},bD:{value:tex(R0.tex+'_b')},wD:{value:tex(R0.tex+'_w')},rc:{value:new T.Vector4(R0.x0,R0.z0,R0.x1,R0.z1)},ms:{value:new T.Vector4(c.mass,R0.nass??(R0.aussen?.75:c.nass*.7),c.hell,R0.aussen?1:0)},mu:{value:R0.mu||0},zerf:{value:R0.arena||stufe<1?0:1},fb:{value:new T.Vector3(...(R0.fb||[1,1,1]))},fw:{value:new T.Vector3(...(R0.fw||[1,1,1]))}},
 // Waende vor der Kamera werden als Ganzes niedriger, mit geschlossenem Deckel. zs = wo die Wand steht (z) und wo das Stueck unten anfaengt
 vertexShader:(teil===1?LICHTV.replace('if(lampe.w>.01){','if(false){'):'uniform vec4 held;')+'attribute vec3 farbe;attribute float art;attribute vec3 zs;uniform vec2 schnitt;varying vec3 p,n,f'+(teil===1?',vLw':'')+';varying float gv;varying float ab_;void main(){p=position;n=normal;f=farbe;gv=art;float c=mix(4.,.62,zs.z>.5?smoothstep(-.5,.9,(zs.x-held.x)*sign(schnitt.y))*abs(schnitt.y):smoothstep(-.5,.9,(zs.x-held.z)*sign(schnitt.x))*abs(schnitt.x));ab_=0.;if(zs.x>-900.){ab_=step(c,p.y);p.y=min(p.y,c);}'+(teil===1?/* festes und wanderndes Raumlicht je Ecke statt je Bildpunkt. Die Taschenlampe bleibt je Bildpunkt, sie hat einen scharfen Rand */'vLw=lichter(p,n,vec3(0.,1.,0.),16.,0.,vec3(1.),1.);':'')+'gl_Position=zs.x>-900.&&zs.y>c-.02?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}',
 fragmentShader:(teil===1?LICHT.replaceAll('+gl*pow(max(0.,dot(n,normalize(l+v))),sh)',''):LICHT)+`uniform float hoY;uniform sampler2D bD,wD,bkT,wkT;uniform vec4 bk,wk;uniform vec4 rc,ms;uniform float strom,mu,regen,schnee,zerf;uniform vec4 kr[14];uniform int krn;uniform vec3 fb,fw,bo;uniform sampler2D blutT;vec3 loch(vec3 p,inout vec3 N,vec3 al,inout float sch){for(int i=0;i<14;i++){if(i>=krn)break;float R=kr[i].w;vec3 d=p-kr[i].xyz;float q=length(d)/R;if(q>1.25)continue;q+=(ns((p.xz+p.y*1.7)*7.+float(i))-.5)*.55+(ns((p.zy+p.x)*19.)-.5)*.22;float k=smoothstep(.95,.80,q);if(k<=0.)continue;vec3 roh=vec3(.23,.215,.19)*(.55+.9*ns((p.xy+p.z)*23.))*(ns((p.zy+p.x*2.)*5.)>.66?vec3(.75,.42,.28):vec3(1.));al=mix(al,roh,k);sch=mix(sch,.30+.62*q,k);N=normalize(mix(N,normalize(N*.75-d/R*1.15+(vec3(ns(p.xy*31.),ns(p.yz*29.),ns(p.zx*33.))-.5)*1.1),k));}return al;}varying vec3 p,n,f;varying float gv,ab_;
#if TEIL==1
varying vec3 vLw;vec3 lampeW(vec3 p,vec3 n){vec3 l=lampeP-p;float q=dot(l,l);l*=inversesqrt(q);float a=smoothstep(.80,.985,-dot(l,lampe.xyz));return vec3(1.,.96,.88)*lampe.w*a*(max(0.,dot(n,l))*.9+.1)*9./(3.+q);}
#endif
${ALTM}float riss(vec2 q){float w=ns(q*.9)*1.4+ns(q*2.6)*.5;float r=abs(w-.95),s=abs(ns(q*1.7+31.)+ns(q*4.1)*.4-.7);float m=smoothstep(.42,.62,ns(q*.33+7.));r+=(ns(q*23.)-.5)*.012;s+=(ns(q*27.)-.5)*.010;return max(smoothstep(.015,.003,r),smoothstep(.011,.002,s)*.75)*m;}
${BODF}${BODL}${WANDF} uniform sampler2D lbT;
#if TEIL==0
uniform sampler2D spT;uniform vec3 spP;uniform vec2 spV;vec3 spiegel(vec3 c,vec3 v,float na){if(spP.z<.5||na<.05)return c;float n_=ns(p.xz*3.1);vec2 o=vec2(n_,.5+.5*sin(n_*13.+p.x))-.5;vec3 r=texture2D(spT,gl_FragCoord.xy*spP.xy+spV+o*mix(.016,.004,na)).rgb;float k=mix(.50,.95,na)*(.75+.9*pow(1.-clamp(v.y,0.,1.),2.))*(.72+.28*smoothstep(.3,.62,n_))*smoothstep(.05,.38,na);return mix(c,c*.78,k)+r*min(k,.95)*(1.-c*.6);}
#endif

#ifdef FERTIG
#define BKF true
#define BKW true
#else
#define BKF (bk.x>.5)
#define BKW (bk.y>.5)
#endif
#if LBAN==1
#define LBF true
#else
#define LBF false
#endif
#if LBAN==1&&TEIL==0
#define LBS_ 1.
#else
#define LBS_ 0.
#endif
void main(){float sF=-1.,naS=0.;vec3 c=vec3(0.),v=normalize(cameraPosition-p-vec3(0.,hoY,0.)),N=n;float hz=dot(p.xz-held.xz,kdir),sx=abs(dot(p.xz-held.xz,vec2(kdir.y,-kdir.x)));
 float g=gv;
#if TEIL==0
 g=0.;
#elif TEIL==1
 g=1.;
 if(n.y>.5){gl_FragColor=vec4(ton(vec3(.050,.046,.044)*(.7+.6*ns(p.xz*5.))*(.35+min(1.,dot(karte(p.xz)+raum(p.xz),vec3(.8))))),1.);return;}
#else
 g=max(g,2.);if(p.y>1.15&&hz>.2&&hz<3.&&sx<1.9){float d=smoothstep(3.,1.6,hz)*smoothstep(1.9,1.2,sx);if(hs(floor(gl_FragCoord.xy))<d*.9)discard;}
#endif
 vec2 e=min(p.xz-rc.xy,rc.zw-p.xz);
 if(g<.5){vec2 q=p.xz;float a1=0.,a2=0.,feu=0.;if(!BKF){a1=ns(q*1.7+rc.xy);a2=ns(q*.43+3.);}float ao=smoothstep(-.1,1.3,e.x)*.5+.5;ao*=smoothstep(-.1,1.3,e.y)*.5+.5;vec3 al;if(BKF){vec4 B=texture2D(bkT,(q-rc.xy)/(rc.zw-rc.xy),-.6);al=B.rgb*B.rgb;feu=B.a;}else{al=bodF(q,a1,a2,e);feu=ns(q*.62+9.)*.6+a2*.4;}
  vec4 LB=vec4(0.);if(LBF){vec3 qe=etq(q);LB=texture2D(lbT,(qe.xy-lmo.xy)*lmo.z+.5);if(qe.z<1.){LB.rgb=LB.rgb*qe.z+vec3(.07,.08,.10);LB.a=1.;}sF=LB.a;}float aF=(.35+.65*ao)*mix(ao,1.,.4);if(spar>.5){float bt=texture2D(blutT,(q-bo.xy)*bo.z+.5).r;al=mix(al,vec3(.10,.003,.002),smoothstep(.38,.52,bt)*.93);if(ms.w>.5)al=mix(al*(1.-.35*regen),vec3(.42,.46,.52),schnee*.5);
#if TEIL==0
 if(LBF){gl_FragColor=vec4(spiegel(ton_(al*LB.rgb*aF*sF),v,ms.y*smoothstep(.52,.70,feu)),1.);return;}
#endif
 c=al*lichter(p,vec3(0.,1.,0.),v,1.,0.,texture2D(smap,(etq(q).xy-lmo.xy)*lmo.z+.5,1.6).rgb,ao);gl_FragColor=vec4(ton(c),1.);return;}
  float na=ms.y*smoothstep(.52,.70,feu);naS=0.;if(ms.w>.5){al*=1.-.42*regen;na=max(na,regen*smoothstep(.26,.50,feu)*.98);vec2 rz=q*2.2,ri=floor(rz);float rt=fract(zeit*1.3+hs(ri)*7.),rr=length(fract(rz)-.5-(vec2(hs(ri+3.),hs(ri+5.))-.5)*.5);al+=vec3(.13,.15,.18)*regen*(.35+.65*na)*smoothstep(.05,.0,abs(rr-rt*.42))*(1.-rt);float sn=schnee*smoothstep(.30,.60,ns(q*.9+4.)*.55+ns(q*4.)*.25+.22);al=mix(al,vec3(.50,.55,.62)*(.8+.3*ns(q*17.)),sn);na*=1.-sn;}al*=1.-.5*na;vec3 br_=vec3(1.);{vec2 bq=(q-bo.xy)*bo.z+.5;float bt=texture2D(blutT,bq).r;if(bt>.28){bt+=(ns(q*5.)-.5)*.13+(ns(q*17.)-.5)*.05;float lb=smoothstep(.40,.46,bt),ti=smoothstep(.42,.95,bt);al=mix(al,mix(vec3(.13,.004,.003),vec3(.045,.0015,.0015),ti),lb*.94);na=max(na*(1.-lb),lb*(.55+.45*ti));br_=mix(vec3(1.),vec3(.19,.018,.015),lb);}}naS=na;if(LBF){vec3 lb=LB.rgb;c=(al*aF+.008)*lb;/* Nasse Stellen: nur noch der Glanz der drei Lampen kommt dazu, das matte Licht steht schon in der Karte. In der Ferne blendet er aus */float nh=na>.015?1.-smoothstep(7.5,10.5,distance(q,held.xz)):0.;if(na>.015)c+=lb*(.13*na)*br_;if(nh>.01)c+=glanzB(p,v,mix(18.,190.,na))*(mix(.05,.55,na)*nh)*min(vec3(1.),lb*2.2)*br_;}else{vec3 m=schat(q),gz;float sh=mix(18.,190.,na);c=al*lichtB(p,v,sh,na,m,ao,gz)+gz*mix(.05,.55,na)*br_;c+=(karte(q-vec2(0.,1.2))*.12+raum(q-vec2(0.,2.5))*.14)*na*br_+raum(q)*.02*br_;}}
 else if(g<1.5){
#if TEIL==1
 vec2 q=abs(n.x)>.5?p.zy:abs(n.y)>.5?p.xz:p.xy;vec3 al;if(n.y>.5)al=vec3(.03);else if(BKW&&n.y>-.5){vec3 B=texture2D(wkT,vec2((q.x-wk.x)*wk.y,q.y*wk.z),-.6).rgb;al=B*B;}else al=wandF(q);vec3 M_=n;float sc=1.;al=loch(p,M_,al,sc)*sc;vec3 Lw=vLw;if(sc<.999)Lw=lichter(p,M_,v,16.,.04,vec3(1.),1.);else if(lampe.w>.01)Lw+=lampeW(p,n);c=al*Lw*(ms.w>.5?.8:1.)+vLw*.008;
#endif
 }
 else if(g<2.5){vec3 al=altM(f,p,n);vec3 M_=n;float sc=1.;al=loch(p,M_,al,sc)*sc;al=mix(al,vec3(.62,.66,.72),schnee*ms.w*smoothstep(.6,.9,n.y)*.8);c=al*lichter(p,M_,v,34.,.16+.3*regen*ms.w,vec3(1.),mix(.6,1.,smoothstep(0.,.7,p.y)));}
 else if(g>5.5){float k=floor(g-5.5),a=floor(k/4.+.01),b=k-a*4.,t=floor(hoehe),m=mod(floor(hoehe/8.),4.),w=m<1.?t+mod(a+b,2.)*2.:m<2.?a+b+t:m<3.?floor(length(vec2(a,b)-1.5)*1.2)+3.-mod(t,4.):floor(hs(vec2(k*1.7+2.,t))*4.),i=mod(w+.01,4.),an=m<1.?.25+.75*mod(a+b+t,2.):1.;vec3 q=i<1.?vec3(1.,.02,.27):i<2.?vec3(.02,.48,1.):i<3.?vec3(1.,.40,.02):vec3(.24,.05,1.);c=mix(vec3(.010,.011,.015),q*an*(.55+.55*beat),strom)+lichter(p,n,v,40.,.2,vec3(1.),1.)*.012;}
 else{float an=g<3.5?1.:g<4.5?strom:1.-strom;vec2 gq=abs(n.y)>.6?p.xz:abs(n.x)>.5?p.zy:p.xy;float sm=ns(gq*5.+f.rg*7.),fl=.72+.28*ns(gq*1.3+floor(hoehe*.25)*.0);sm=mix(1.,.38,smoothstep(.50,.74,sm))*(.86+.28*ns(gq*34.));c=f*(an*(.9+.25*beat*strom)+.02)*1.5*sm*fl+f*lichter(p,n,v,20.,.1,vec3(1.),1.)*.3*sm;}
 gl_FragColor=vec4(ton_(c*(LBS_>.5?sF:sehe(p))),1.);
#if TEIL==0
 gl_FragColor.rgb=spiegel(gl_FragColor.rgb,v,naS);
#endif
}`})}
// Schilder ueber den Tueren. Eine Tafel je Raum, eine Zeile je Tuer
function tuerSchilder(i){const r=K_.RAUM[i],l=[];K_.TUER.forEach(t=>{if(t.str||t.a!==i&&t.b!==i)return;const n=Math.abs(t.z-r.z0)<.1&&!t.v,w=t.v&&Math.abs(t.x-r.x0)<.1;if(!n&&!w)return;let z=t.a===i?t.b:t.a,p='';if(K_.RAUM[z].treppe){let o=K_.TUER.find(q=>q!==t&&(q.a===z||q.b===z)),y=z;if(o?.tor){y=o.a===z?o.b:o.a;o=K_.TUER.find(q=>!q.tor&&(q.a===y||q.b===y))}if(o){const d=o.a===y?o.b:o.a;p=(K_.RAUM[d].h||0)>(r.h||0)?'▲ ':'▼ ';z=d}}l.push([t,n,p+K_.RAUM[z].name])});if(!l.length)return null;
 const c=document.createElement('canvas');c.width=512;c.height=96*l.length;const g=c.getContext('2d'),P=[],V=[],I=[],Q=[],f=r.aussen?['#1d3a6a','#e8eef8']:({klinik:['#0f5a52','#eafff8'],militaer:['#2c3322','#ffd24a'],ubahn:['#14365e','#ffffff'],markt:['#9a1a20','#ffffff'],knast:['#23282f','#ffb347'],hotel:['#2a160c','#e8b85a']}[K_.ZK[s.karte]?.id]||['#160d1c','#ff5aa8']);
 l.forEach(([t,n,x],k)=>{const y=k*96;g.fillStyle=f[0];g.fillRect(0,y,512,96);g.strokeStyle=f[1];g.lineWidth=5;g.strokeRect(9,y+9,494,78);g.fillStyle=f[1];g.textAlign='center';g.textBaseline='middle';let h=54;do g.font=`800 ${h}px "Arial Narrow",Arial,sans-serif`;while(g.measureText(x.toUpperCase()).width>460&&--h>22);g.fillText(x.toUpperCase(),256,y+51);
  /* Dreck und Kratzer */g.globalCompositeOperation='multiply';for(let j=0;j<26;j++){const a=(j*137+k*61+i*31)%512,b=(j*53+i*17)%96;g.fillStyle=`rgba(40,26,14,${.12+(j%5)*.06})`;g.beginPath();g.ellipse(a,y+b,8+(j*7)%34,4+(j*5)%16,j,0,7);g.fill()}g.globalCompositeOperation='source-over';
  const B_=1.0,H_=.19,Y=3.01,m=P.length/3;for(const[a,b]of[[-1,1],[1,1],[1,-1],[-1,-1]]){n?P.push(t.x+a*B_,Y+b*H_,r.z0+.27):P.push(r.x0+.27,Y+b*H_,t.z-a*B_);V.push(a*.5+.5,1-(y+(b>0?1:95))/c.height);Q.push(n?1:0)}I.push(m,m+2,m+1,m,m+3,m+2)});
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(V,2));q.setAttribute('nord',new T.Float32BufferAttribute(Q,1));q.setIndex(I);const tx=new T.CanvasTexture(c);tx.anisotropy=4;const m=new T.Mesh(q,new T.ShaderMaterial({uniforms:{t:{value:tx},strom:RU.strom,held:U.held,schnitt:schnittU},side:T.DoubleSide,vertexShader:'attribute float nord;uniform vec4 held;uniform vec2 schnitt;varying vec2 u;void main(){u=uv;float k=nord>.5?smoothstep(-.5,.9,(position.z-held.z)*sign(schnitt.x))*abs(schnitt.x):smoothstep(-.5,.9,(position.x-held.x)*sign(schnitt.y))*abs(schnitt.y);gl_Position=k>.2?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;uniform float strom;varying vec2 u;void main(){gl_FragColor=vec4(texture2D(t,u).rgb*mix(.34,.92,strom),1.);}'}));m.frustumCulled=false;m.renderOrder=.7;m.weg=()=>{q.dispose();tx.dispose();m.material.dispose()};return m}
const DK={},LE={},KABEL={};
let raumJetzt=-1;
/* Welcher Anteil eines Raums schaut unter der eigenen Etage hervor? */
const OU={};
function offenUnten(q,v){const k=K_.NR+q.x0+'/'+q.z0+'/'+etB;if(OU[k]!==undefined)return OU[k];let n=0,m=0;const o=K_.RAUM.filter(r=>r.e===etB);for(let x=q.x0+1;x<q.x1;x+=2)for(let z=q.z0+1;z<q.z1;z+=2){m++;if(!o.some(r=>x+v>r.x0&&x+v<r.x1&&z>r.z0&&z<r.z1))n++}return OU[k]=m?n/m:0}
function raeume(fx,fz){const zm=(s.art==='zombie'||s.arena)&&modus!=='start';HALLE.m.visible=!zm;if(!zm){if(raumJetzt!==-1){for(const i in RB)wirf(i);raumJetzt=-1}return}
 const j=s.arena?0:K_.raumVon(fx,fz),r=j<0?raumJetzt:j;if(r<0)return;const soll=new Set([r]);K_.TUER.forEach((t,i)=>{if(K_.offen(s,i)){if(t.a===r)soll.add(t.b);if(t.b===r)soll.add(t.a)}});/* Ego-Ansicht: Man schaut durch offene Tueren weiter. Auch die Raeume dahinter laden */if(EGO()&&!s.arena)for(let n=HANDY?lei_()>1?0:1:2;n--;){/* die naechsten zuerst, und nicht zu viele: jeder Raum braucht Speicher */const l=[],voll=HANDY?5:9;for(const j of soll)K_.TUER.forEach((t,i)=>{const z=t.a===j?t.b:t.b===j?t.a:-1;if(z>=0&&!soll.has(z)&&K_.offen(s,i)){const d=Math.hypot(t.x-fx,t.z-fz)-(RB[z]?2:0);if(d<(HANDY?18:34))l.push([d,z])}});l.sort((a,b)=>a[0]-b[0]);for(const[,z]of l)if(soll.size<voll)soll.add(z)}if(K_.ET&&etB>0&&!(K_.SEE&&etB===K_.SEE.e)){const l=[];K_.RAUM.forEach((q,i)=>{if(q.e>=etB||soll.has(i))return;const v=K_.ET.dx[etB]-K_.ET.dx[q.e],d=Math.hypot(Math.max(q.x0+v-fx,0,fx-q.x1-v),Math.max(q.z0-fz,0,fz-q.z1));if(d<(EGO()?9:15)&&offenUnten(q,v)>.07)l.push([d,i])});l.sort((a,b)=>a[0]-b[0]);for(const[,i]of l.slice(0,HANDY?3:6))soll.add(i)}if(K_.SEE&&etB===K_.SEE.e){const l=[];K_.RAUM.forEach((q,i)=>{if(q.e!==etB||soll.has(i))return;const d=Math.hypot(Math.max(q.x0-fx,0,fx-q.x1),Math.max(q.z0-fz,0,fz-q.z1));if(d<(EGO()?34:17)&&(q.aussen||q.treppe||d<9||EGO()))l.push([d+(q.aussen||q.treppe?0:6),i])});l.sort((a,b)=>a[0]-b[0]);for(const[,i]of l.slice(0,HANDY?4:7))soll.add(i)}if(K_.RAUM[r].str||K_.ZK[s.karte]?.hor){/* offene Stadt: auch die naechsten Strassen und Haeuser, an denen man vorbeilaeuft */const l=[],w=EGO()?34:17;K_.RAUM.forEach((q,i)=>{if(soll.has(i))return;const d=Math.hypot(Math.max(q.x0-fx,0,fx-q.x1),Math.max(q.z0-fz,0,fz-q.z1));if(d<w&&(q.str||d<9))l.push([d+(q.str?0:6),i])});l.sort((a,b)=>a[0]-b[0]);for(const[,i]of l.slice(0,HANDY?3:6))soll.add(i)}raumJetzt=r;
 for(const i in RB)if(!soll.has(+i)){if((RB[i].t+=1)>(HANDY?K_.ZK[s.karte]?.hor?45:140:240))wirf(i)}else RB[i].t=0;
 for(const i in RB){const q=K_.RAUM[i];RB[i].m.visible=!(K_.ET&&q.e>etB)&&!(K_.SEE&&etB===K_.SEE.e&&q.e<etB&&!q.treppe&&!K_.RAUM[r].treppe)&&imBild((q.x0+q.x1)/2,(q.z0+q.z1)/2,Math.hypot(q.x1-q.x0,q.z1-q.z0)/2+3,1.5)}
 for(const i of soll)if(!RB[i]){const m=new T.Mesh(Ra.baue(i),/* Reihenfolge: Moebel, Waende, Boden. So rechnet die Grafikkarte den Boden nur dort, wo man ihn sieht */[2,1,0].map(q=>raumMat(i,q)).reverse());m.frustumCulled=false;m.renderOrder=.6;S.add(m);RB[i]={m,t:0,tex:K_.RAUM[i].tex};{const z=tuerSchilder(+i);if(z){m.add(z);m.schild=z}}DK[i]=Ra.flecken(i);LE[i]=Ra.leichen(i);objekte.x=99;if(i!==r)break}}
function wirf(i){const q=RB[i];q.bk?.dispose();q.wk?.dispose();q.m.schild?.weg();S.remove(q.m);q.m.geometry.dispose();for(const m of q.m.material)m.dispose();delete RB[i];delete DK[i];delete LE[i];objekte.x=99;const t=q.tex;if(t!==s.club&&!Object.values(RB).some(k=>k.tex===t))for(const e of['_b','_w'])if(TEX[t+e]){TEX[t+e].dispose();delete TEX[t+e]}}
// Blut an Waenden: eigene Bilder, die an der Wand kleben, kurz auseinanderspritzen und dann nach unten laufen
const WBN=64,WBL=[];
function wandBlut(x,z,rx,rz,gr=1,weit=2.4,alle=0){if(s.art!=='zombie'||!s.deckung)return;const l=[],q=Math.hypot(rx,rz)||1;for(const k of s.deckung){if(!k.wand||k.fen||Math.abs(k.x-x)>k.w/2+weit+3&&Math.abs(k.z-z)>k.d/2+weit+3)continue;const[px,pz]=amRand(k,x,z),d=Math.hypot(px-x,pz-z);if(d<.03||d>weit)continue;const dx=(px-x)/d,dz=(pz-z)/d;if(!alle&&dx*rx/q+dz*rz/q<.25)continue;l.push([d,px,pz,-dx,-dz,k])}
 l.sort((a,b)=>a[0]-b[0]);for(const[d,px,pz,nx,nz,k]of l.slice(0,alle?3:1)){const kr=1-d/(weit*1.25),n=stufe<1?1:alle?3:kr>.5?2:1;for(let i=0;i<n;i++){let g=zuf(.38,.72)*gr*(.55+.7*kr),v=i?zuf(-.8,.8):zuf(-.15,.15),y=Math.min(2.3,zuf(.75,1.55));const X=px+nz*v,Z=pz-nx*v;/* passt es noch auf die Wand? */const drauf=a=>K_.drin_(k,X+nz*a-nx*.12,Z-nx*a-nz*.12,.03);while(g>.16&&!(drauf(g*.7)&&drauf(-g*.7)))g*=.8;if(g<=.16)continue;if(WBL.length>=WBN)WBL.shift();WBL.push([X+nx*(.018+i*.004),y,Z+nz*(.018+i*.004),g,Math.floor(Math.random()*4),.94,Math.random()*TAU,Math.atan2(nx,nz),zeit+d*.05,zuf(.3,1.1),0,0]);WB.neu=1}}}
const wandBlutBild=()=>{while(WBL.length&&zeit-WBL[0][8]>105){WBL.shift();WB.neu=1}wbM.visible=WBL.length>0&&s.art==='zombie'&&modus!=='start';if(WB.neu){WB.neu=0;WB.n=0;for(const q of WBL)WB.a.set(q,WB.n++*12);WB.los()}};
/* Worauf man gerade rutscht. Danach richten sich Farbe, Spritzer und Ton */
const bodenArt=(x,z)=>{const r=s.art==='zombie'&&!s.arena?K_.RAUM[raumJetzt]:null;if(!r)return'beton';if(r.aussen)return we.regen>.3?'wasser':we.schnee>.3?'schnee':'erde';if((r.nass??CLUB[r.tex]?.nass*.7??0)>.42)return'wasser';const k=K_.ZK[s.karte|0]?.id;return k==='hotel'?'teppich':k==='klinik'||k==='markt'?'fliese':k==='militaer'||k==='ubahn'?'metall':'beton'},BFX={beton:[[.44,.41,.36],8,1],erde:[[.26,.19,.12],10,0],schnee:[[.85,.9,1],10,0],wasser:[[.55,.68,.78],0,0],teppich:[[.36,.20,.17],5,0],fliese:[[.62,.62,.58],5,.5],metall:[[.40,.39,.37],4,2.2]};
function rutschB(x,z,w,dt,n){const a=bodenArt(x,z),[f,st,fu]=BFX[a],S_=Math.sin(w),C_=Math.cos(w);
 /* Staub oder Dreck wirbelt an den Schuhen auf und bleibt als kleine Fahne zurueck */for(let i=0;i<3;i++)if(st&&Math.random()<dt*7*st*n)TP.neu(x+S_*zuf(-.4,.7)+zuf(-.22,.22),.07,z+C_*zuf(-.4,.7)+zuf(-.22,.22),S_*zuf(.2,1.3)+zuf(-.8,.8),zuf(.3,1.2),C_*zuf(.2,1.3)+zuf(-.8,.8),zuf(.35,.75),f,zuf(.14,.38),8,-1.1,.3,Math.random()*6);
 /* Kruemel springen flach weg */if((a==='erde'||a==='beton'||a==='schnee')&&Math.random()<dt*30*n)TP.neu(x+S_*.7,.05,z+C_*.7,S_*zuf(1,3)+C_*zuf(-1.6,1.6),zuf(1,2.6),C_*zuf(1,3)-S_*zuf(-1.6,1.6),zuf(.3,.5),f.map(v=>v*.6),zuf(.03,.06),9,9);
 if(a==='wasser'){/* Bugwelle: Tropfen nach beiden Seiten, dazu Ringe */for(let i=0;i<4;i++)if(Math.random()<dt*52*n){const q=Math.random()<.5?-1:1;TP.neu(x+S_*.6+C_*q*.16,.05,z+C_*.6-S_*q*.16,S_*zuf(.6,2)+C_*q*zuf(.9,2.6),zuf(1.2,2.8),C_*zuf(.6,2)-S_*q*zuf(.9,2.6),zuf(.3,.5),f,zuf(.03,.075),9,9)}if(Math.random()<dt*16*n)ring(x+S_*.4,z+C_*.4,zuf(.5,.9),[.22,.30,.36],.35)}
 if(fu&&Math.random()<dt*26*fu*n)funken(x+S_*.75,.05,z+C_*.75,[1.7,1.0,.35],a==='metall'?4:2,3)}
/* Fuer andere Dateien: Werte setzen, die hier wohnen */
const setz_krN=v=>krN=v,setz_raumJetzt=v=>raumJetzt=v;
export{AUTOART,BFX,BODL,DK,ECKE,FUGE_,KABEL,LE,RISS_,WANDF,WBL,WBN,bodenArt,hu_,krN,krater,lichtkarte,lichtring,paket,raeume,raumJetzt,raumMat,rutschB,schein,setz_krN,
 setz_raumJetzt,strecke,tex,wandBlut,wandBlutBild,wirf};
