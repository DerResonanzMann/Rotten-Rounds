import{GLSL as SEU_}from'./seuche.js?v=c2b680d2';import*as So from'./sortier.js?v=c2b680d2';
import*as Kz from'./spezkos.js?v=c2b680d2';
import*as Da from'./damm.js?v=c2b680d2';
import*as Db from'./dammbild.js?v=c2b680d2';
import*as OnF from'./online.js?v=c2b680d2';
import{amRand,welt,weg as weg_,umriss}from'./form.js?v=c2b680d2';
import*as Mo from'./mods.js?v=c2b680d2';
import*as Ki from'./kits.js?v=c2b680d2';
import*as Bots_ from'./bots.js?v=c2b680d2';
import*as Pr from'./prof.js?v=c2b680d2';
import*as Du from'./duell.js?v=c2b680d2';
import*as Mini from'./mini.js?v=c2b680d2';
import*as Gd from'./gaudi.js?v=c2b680d2';
import*as Wert from'./wertung.js?v=c2b680d2';
import*as Sil from'./silvester.js?v=c2b680d2';
import*as Fl from'./flut.js?v=c2b680d2';
import*as Kr from'./krake.js?v=c2b680d2';
import*as KrB from'./krakenbild.js?v=c2b680d2';
import*as Hu from'./hund.js?v=c2b680d2';
import*as HuB from'./hundbild.js?v=c2b680d2';
import*as Bm from'./moment.js?v=c2b680d2';
import*as Fu from'./fund.js?v=c2b680d2';
import*as Fw from'./feuerwerk.js?v=c2b680d2';
import*as See from'./see.js?v=c2b680d2';import*as Wg from'./wagen.js?v=c2b680d2';import*as Kac from'./kachel.js?v=c2b680d2';import*as We from'./welt.js?v=c2b680d2';
import*as Bl from'./blase.js?v=c2b680d2';
import*as Pv from'./pvp.js?v=c2b680d2';
import*as Gg from'./gang.js?v=c2b680d2';
import*as Rag from'./ragdoll.js?v=c2b680d2';
import*as Sz from'./spezial.js?v=c2b680d2';
import*as Bo_ from'./bosse.js?v=c2b680d2';
import{mutation,HAUT,HAUTGL}from'./mutation.js?v=c2b680d2';
import*as Soz from'./sozial.js?v=c2b680d2';
import*as Rang from'./rang.js?v=c2b680d2';
import*as Erf from'./erfolge.js?v=c2b680d2';
import*as Tag from'./tag.js?v=c2b680d2';
import*as Geh from'./geheim.js?v=c2b680d2';
import*as Off from './offline.js?v=c2b680d2';
import*as Kt from'./konto.js?v=c2b680d2';import*as Gsk from'./geschenk.js?v=c2b680d2';
import*as Led from'./led.js?v=c2b680d2';
import*as Rei from'./reiter.js?v=c2b680d2';
import*as Bit from'./bitte.js?v=c2b680d2';
import*as Azb from'./aufsatz.js?v=c2b680d2';
import*as Lay from'./layout.js?v=c2b680d2';
import*as Pad from'./pad.js?v=c2b680d2';
import*as LB from'./lookbau.js?v=c2b680d2';
import*as Gr from'./greif.js?v=c2b680d2';
import*as Rd from'./rand.js?v=c2b680d2';
import{VERSION,NEU}from'./version.js?v=c2b680d2';
import*as Me from'./messung.js?v=c2b680d2';
import * as T from './lib/three.module.min.js';
import * as L from './logik.js?v=c2b680d2';
import * as Ton from './ton.js?v=c2b680d2';
import * as Netz from './netz.js?v=c2b680d2';
import * as Sp from './sprache.js?v=c2b680d2';
import * as Wa from './waffen.js?v=c2b680d2';
import * as K_ from './karte.js?v=c2b680d2';
import * as Ra from './raum.js?v=c2b680d2';
import * as Look from './look.js?v=c2b680d2';
import * as Mod from './modelle.js?v=c2b680d2';
import*as Ha from'./haut.js?v=c2b680d2';
import*as Zi from'./welten.js?v=c2b680d2';
import*as Man from'./mantel.js?v=c2b680d2';import*as Schau from'./neujahrsschau.js?v=c2b680d2';import*as Spg from'./spezialschuss.js?v=c2b680d2';import*as Schi from'./schild.js?v=c2b680d2';
import*as Zl from'./ziele.js?v=c2b680d2';
import*as Po from'./pose.js?v=c2b680d2';
import*as Sk from'./spkarte.js?v=c2b680d2';
import*as Tour from'./tour.js?v=c2b680d2';
import{distNeu,dist,B,DREH,EGO,FLN,H,ISO,LOE,RDUN,RGELB,RSTA,RSTAH,RUM_,SCHAU,SHAL,bild,blNeu,blut,bodenM_,brG_,drLos,drehL,drehN,drehZu,groesse,halbK,hsh2_,imBild,inWelt,lookZoom,
 male,pass,schK,setz_blNeu,setz_drLos,setz_spRT,setz_vollWar,spRT,vollB,vollWar,vollWill,wRT,wandM_,zo_}from'./koerper.js?v=c2b680d2';
import{AUTOART,BODL,ECKE,FUGE_,WBN,hu_,paket,raumMat,schein,tex}from'./raumbild.js?v=c2b680d2';
import{BV,WG_,aus,blitze,gk,gr_,gw,inst,koerper,res0,res_,setz_blitze,teilchen}from'./effekte.js?v=c2b680d2';
import{AUFM,AUTOS,FELN,HAUTS,HAUTT,LAC,NAHW,PP,STAN,ZP,gewehr,hautRT,setz_hautRT,tafel}from'./waffenbild.js?v=c2b680d2';
import{PORT,poseId,anzeigen,aushang,beende,blickW,blitzen,botTausch,btSetz,clubSchritt,egoAn,egoWeich,egoX,egoY,gefT,gehWelt,hMax_,haltL,hupP,koopStart,kopiere,legHin,lobby,
 lobbyAuf,lobbyB,lobbyNeu,maus,mausT,mausZiel,merke,nameAendern,nameMeld,nameNimm,name_,poJob,portMale,portQ,portRT,portrait,poseBild,poseMale,rausK,richt,setz_egoX,
 setz_egoY,setz_gefT,setz_hupP,setz_poJob,setz_portRT,setz_wache,springK,sprung,stellung,suche,tafelAn,taster,ult,wachBleiben,wache,wahlBot,wieAuf,zielEnde,zielLos,zielOpt,
 zielStart,zielZieh,zs,zurLobby,zurMaus}from'./lobby.js?v=c2b680d2';
import{LIL,ORG,TKR,allesLos,eing,fangW,fangen,feldF,finger,fingerPruefe,kartNeu,knZeig,knueppelWeg,lauf,lenkWill,los,mausFang,mausFrei,padR,rennWill,schildF,setz_fangW,
 setz_padR,setz_schildF,strgT,strgTipp,tastMod,taste,umlenken}from'./steuerung.js?v=c2b680d2';
import{LT,BI,MZ,SCHLOSS,WKB,ZB,aufAlle_,aufTipp,aufW,bilanz,bogenVon,farbSetz,katW,kumpel,laufMerk,laufNach,listDr,lookAuf_,lookMenue,lookRoll,lookSetz,lookTab,lookWaffe,
 lookZ,mehrVon,nurEigen,outfit,outfS,outfx,lohnMit,schluss,setz_aufW,setz_lookTab,setz_lookWaffe,setz_lookZ,setz_xpEnde,setz_spO,zbTakt,mehrTakt,setz_spF,teileMit,wbAn,werkbank,xpEnde,zbAttr,zbLack}from'./garderobe.js?v=c2b680d2';
import{TOA,er_,erfHol,freiL,freiPruef,hatS,hatT,melde,toast,zaehl}from'./fortschritt.js?v=c2b680d2';
import{leichen,rohrZ,sichten,skinVon,teil}from'./lichtregie.js?v=c2b680d2';
import{FXK,bmAuf,bmEnde,bmLos,bmQ,bmW,bmZ,bmZu,koopSchritt,setz_bmW}from'./mitfx.js?v=c2b680d2';
import{MI_,duellBild,markenWeg,miniZ,misI,name0,pauseNetz,pauseT,perkI,pvWahl,rueck,schauWeiter,setz_pauseT,setze,statistik,tabelle,tuerWeg,zahlen_}from'./anzeige.js?v=c2b680d2';
import{DU_,KFD,SCH,dinge,schritte,stimmen,teile}from'./wunder.js?v=c2b680d2';
import{KMT,ereignisse,misE,misT,setz_misE,setz_misT,zielText}from'./ereignis.js?v=c2b680d2';
import{ANZ,FINGO,anzListe,anzStil,anz_,aufZeig,dkMat_,drehAn,himM,himNeu,mStart,menue,okB,optAuf,optVon,optionen,schaZeig,tonProz}from'./menue.js?v=c2b680d2';
import{KAP_,LERN_,LK_,stilZurueck,lernA,lernFenster,lernNaechster,lernTakt,miniHud,miniT,setz_miniT}from'./uebung.js?v=c2b680d2';
import{PU_,bonB,bonT,bonW,bonusZeig,fbBild,fbInfo,fbRein,fbSag,fbSetz,fbStart,geldB,setz_bonT}from'./rueckmeldung.js?v=c2b680d2';
import{MZ_,feldAn,kitFluss,kitG,kitH,kitKlick,kitMenue,setz_kitG,setz_kitH,tafelAuf,tafelBild}from'./tafeln.js?v=c2b680d2';
import{drehV,egoF,zeichne}from'./bild.js?v=c2b680d2';
import * as Auf from './auftrag.js?v=c2b680d2';
const W=Sp.W,zahl=Sp.zahl;
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,K=Ton.k,TAU=Math.PI*2;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,MMF=matchMedia('(pointer:fine)'),MMC=matchMedia('(pointer:coarse)');
let gewaehlt=false,lahm=0,guete=2,strobo=true;
try{const g5=localStorage.getItem('kurzschluss-grafik5');gewaehlt=g5!==null;guete=+(g5??2);const q=localStorage.getItem('kurzschluss-strobo');if(q)strobo=q==='an'}catch{}
let club='techno',wahlTitel={techno:'betonfresser',dnb:'presslufthammer',electro:'starkstrom',rap:'driftkeller'};
try{const w=JSON.parse(localStorage.getItem('sr-titel6')||'{}');for(const c in w)if(Ton.TITEL[w[c]]?.club===c)wahlTitel[c]=w[c];const q=localStorage.getItem('kurzschluss-club');if(L.CLUBS.includes(q))club=q}catch{}
const R=new T.WebGLRenderer({canvas:$('c'),antialias:false,alpha:false,stencil:true,powerPreference:'high-performance'});
R.autoClear=false;
R.debug.checkShaderErrors=!!window.__halt&&!window.__schnell;
R.outputColorSpace=T.LinearSRGBColorSpace;
const S=new T.Scene();
S.background=new T.Color(0,0,0);
const cam=new T.PerspectiveCamera(46,1,1,140),SS=new T.Scene();
let sd=7;
const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},zuf=(a,b)=>a+(b-a)*Math.random();
const lin=h=>new T.Color(h);
// ================= Clubs
const CLUB={
 techno:{name:'Bunker 9',art:'Berliner Techno',boss:'Der Türsteher',fig:'tuer',rim:'#ff3040',a:'#ff1426',b:'#dfe9ff',nass:.8,mass:3.6,hell:.85},
 dnb:{name:'Kellerloch',art:'Drum and Bass',boss:'Das Bassmonster',fig:'bass',rim:'#ff7a1f',a:'#5dff1c',b:'#ff7a12',nass:.35,mass:2.4,hell:1.5},
 electro:{name:'Voltage',art:'Industrial und Electro',boss:'Der Disco-Titan',fig:'disco',rim:'#a33cff',a:'#ff1f8e',b:'#1f9cff',nass:.55,mass:3.4,hell:2.6},
 rap:{name:'Block 13',art:'Rap und Hip-Hop',boss:'Big Boss',fig:'koenig',rim:'#8a3cff',a:'#ff9a12',b:'#8a3cff',nass:.65,mass:4.2,hell:2}};
// Zombie-Bosse: Name, Figur, Hinweis
const ZB_={krake:{n:['Der Krake','The Kraken'],fig:'zd',t:['Erst die Fangarme erledigen, dann taucht sein Kopf auf. Vom Boot aus triffst du ihn härter!','Destroy the tentacles first, then his head comes up. You hit him harder from a boat!']},brecher:{n:['Der Brecher','The Crusher'],fig:'zd',t:['Er schleudert Zombies und rennt alles um. Nach dem Ansturm ist er benommen: jetzt drauf!','He hurls zombies and charges. After the charge he is dazed: hit him now!']},springer:{n:['Der Springer','The Leaper'],fig:'zc',t:['Er verschwindet nach oben. Lauf vor seinem Schatten weg! Nach der Landung ist er wehrlos.','He vanishes upwards. Run from his shadow! He is helpless after landing.']},mutter:{n:['Die Brüterin','The Broodmother'],fig:'zh',t:['Mach zuerst die Eier kaputt, sie schützen sie. Pass auf die Knochen aus dem Boden auf!','Destroy the eggs first, they shield her. Watch out for the bones from the floor!']},speier:{n:['Der Speier','The Spitter'],fig:'zb',t:['Sein Strahl schwenkt durch den Raum: hinlegen oder drunter durchrutschen! Wenn er hustet, drauf!','His beam sweeps the room: go prone or slide under it! Hit him while he coughs!']},giftbauch:{n:['Der Giftbauch','Toxic Belly'],fig:'zd',t:['Er saugt alles an. Lauf weg, schieß ihm ins offene Maul oder wirf eine Granate hinein!','He sucks everything in. Run, shoot into the open mouth or throw a grenade in!']}};
const BO=()=>{const z=ZB_[s.bossArt];return z?{fig:z.fig,boss:s.gh&&Geh.bossDa(s)?W(...Geh.karte(s).b.slice(1)):W(...z.n),tip:W(...z.t),q:L.ZBOSS[s.bossArt].q*(s.gh&&Geh.bossDa(s)?1.12:1)}:CLUB[s.bossArt]};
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
// Fertiges Bodenlicht von oben: alle Lampen, Schatten und die Sicht einmal je Bild auf kleiner Karte. Der Boden liest sie nur noch ab, statt fuer jeden Bildpunkt alle Lampen neu zu rechnen. 576 = drei Punkte je Schritt der Lichtkarte, so flimmert nichts
const lboden=new T.WebGLRenderTarget(576,576,RTH);
const FOWN=160,fowT=new T.DataTexture(new Float32Array(FOWN).fill(99),FOWN,1,T.RedFormat,T.FloatType);
fowT.needsUpdate=true;
const U={mond:{value:new T.Vector3()},kueste:{value:null},kuV:{value:new T.Vector4(0,0,1,1)},etP:{value:new T.Vector4()},etQ:{value:new T.Vector3()},fowT:{value:fowT},fowV:{value:new T.Vector4()},fowK:{value:new T.Vector4(0,1,.1,0)},fein:{value:0},spar:{value:0},kdir:{value:new T.Vector2(0,1)},rausch:{value:RAUSCH},zeit:{value:0},held:{value:new T.Vector4(0,1.5,0,1)},heldF:{value:lin('#58c8ff')},studio:{value:0},heldN:{value:v4(4)},blitzL:{value:0},bass:{value:0},hoehe:{value:0},stil:{value:0},rim:{value:lin('#7a3cff')},neonA:{value:lin('#ff2f93')},neonB:{value:lin('#2fb8ff')},
 kp:{value:v4(3)},kd:{value:v4(3)},kc:{value:v4(3)},lmap:{value:lkarte.texture},bmap:{value:bk2.texture},smap:{value:maske.texture},lbT:{value:lboden.texture},lmo:{value:new T.Vector3(0,-2,1/LK)},
 bodD:{value:punktTex(60,60,60)},bodN:{value:punktTex(128,128,128)},wanD:{value:punktTex(60,60,60)},hall:{value:null},spuren:{value:null},heissT:{value:null},heissP:{value:-1},mass:{value:4},nassU:{value:.6},hell:{value:1},rohre:{value:1},beat:{value:0},imp:{value:new T.Vector4()},lampe:{value:new T.Vector4()},lampeP:{value:new T.Vector3()},knochen:{value:null},ragT:{value:(()=>{const t=new T.DataTexture(Rag.bild,60,Rag.PLATZ+Rag.POSEN,T.RGBAFormat,T.FloatType);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})()},objT:{value:null}};
const LICHT=`uniform vec3 mond;uniform sampler2D rausch,lmap,bmap,smap,fowT;uniform vec4 fowV,fowK,etP;uniform vec3 etQ;uniform vec3 lmo;uniform vec4 kp[3],kd[3],kc[3];uniform vec4 held,imp;uniform float spar;uniform vec2 kdir;uniform vec4 lampe;uniform vec3 lampeP;uniform vec3 heldF;uniform float zeit,beat,blitzL,bass,hoehe,rohre;uniform vec3 rim,neonA,neonB;
float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.3);}
float ns(vec2 p){return texture2D(rausch,p/64.).r;}
// Etage darunter: bekommt das Licht von derselben Stelle, nur schwaecher
vec3 etq(vec2 q){if(etP.w<.5)return vec3(q,1.);float b=q.x<etP.x?0.:q.x<etP.y?1.:2.;return vec3(q.x+(etP.z<.5?etQ.x:etP.z<1.5?etQ.y:etQ.z)-(b<.5?etQ.x:b<1.5?etQ.y:etQ.z),q.y,b<etP.z-.5?.5:1.);}
vec3 karte(vec2 q_){vec3 q=etq(q_);return texture2D(lmap,(q.xy-lmo.xy)*lmo.z+.5).rgb*${KS}.*q.z;}
vec3 raum(vec2 q_){vec3 q=etq(q_);vec3 c=texture2D(bmap,(q.xy-lmo.xy)*lmo.z+.5).rgb*${KS}.*q.z+(q.z<1.?vec3(.10,.11,.14):vec3(0.));return c*.5+mond;}
vec3 schat(vec2 q_){vec2 q=etq(q_).xy;vec2 u=(q-lmo.xy)*lmo.z+.5;return texture2D(smap,u,1.6).rgb*.4+texture2D(smap,u,3.1).rgb*.6;}
// Sichtfeld: rund um den Spieler steht fuer jede Richtung, wie weit man sieht (Fog of War, Taschenlampe)
float fowA(float u){return texture2D(fowT,vec2((u+.5)/160.,.5)).r;}
float sehe(vec3 p){if(fowV.z<.01)return 1.;vec2 d=p.xz-fowV.xy;float r=length(d),u=(atan(d.x,d.y)/6.2831853+.5)*160.-.5,f=floor(u);float a=fowA(mod(f+160.,160.)),b=fowA(mod(f+161.,160.)),v=mix(smoothstep(a+.85,a+.35,r),smoothstep(b+.85,b+.35,r),u-f);if(fowV.w>1.5){float c=dot(d,fowK.xy)/max(r,.01);v*=max(smoothstep(.74,.90,c)*smoothstep(17.,6.,r),smoothstep(2.8,1.,r)*.5);}return mix(1.,mix(fowK.z,1.,v),fowV.z);}
#define ton(c) ton_((c)*sehe(p))
vec3 ton_(vec3 c){float mx=max(c.r,max(c.g,c.b));c*=1.15/(1.+.42*mx);float gr=dot(c,vec3(.3,.59,.11));c=max(vec3(0.),mix(vec3(gr),c,1.12));c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545))+(hs(gl_FragCoord.xy)-.5)*.007;}
float kegel(vec4 P,vec4 D,float ci,vec3 p,out vec3 l){l=P.xyz-p;float q=dot(l,l);l*=inversesqrt(q);float a=smoothstep(D.w,ci,-dot(l,D.xyz));return P.w*a*a*(1.6-.6*a)*40./(22.+q);}
vec3 lichter(vec3 p,vec3 n,vec3 v,float sh,float gl,vec3 m,float ao){vec3 l,c=karte(p.xz+n.xz*1.1)*(.5+.5*max(0.,n.y))*ao/(1.+p.y*.24)+raum(p.xz+n.xz*2.2)*(.62+.2*n.y)*ao/(1.+p.y*.07);float k;
 // Sparsam: nur weiches Licht, kein Glanz
 if(spar>.5){if(kp[0].w>.004){k=kegel(kp[0],kd[0],kc[0].w,p,l)*m.x;c+=kc[0].rgb*k*max(0.,dot(n,l));}if(kp[1].w>.004){k=kegel(kp[1],kd[1],kc[1].w,p,l)*m.y;c+=kc[1].rgb*k*max(0.,dot(n,l));}if(kp[2].w>.004){k=kegel(kp[2],kd[2],kc[2].w,p,l)*m.z;c+=kc[2].rgb*k*max(0.,dot(n,l));}return c*(.35+.65*ao)+vec3(.9,.95,1.)*blitzL*(.15+.6*max(0.,n.y))*ao;}
 if(kp[0].w>.004){k=kegel(kp[0],kd[0],kc[0].w,p,l)*m.x;c+=kc[0].rgb*k*(max(0.,dot(n,l))+gl*pow(max(0.,dot(n,normalize(l+v))),sh));}
 if(kp[1].w>.004){k=kegel(kp[1],kd[1],kc[1].w,p,l)*m.y;c+=kc[1].rgb*k*(max(0.,dot(n,l))+gl*pow(max(0.,dot(n,normalize(l+v))),sh));}
 if(kp[2].w>.004){k=kegel(kp[2],kd[2],kc[2].w,p,l)*m.z;c+=kc[2].rgb*k*(max(0.,dot(n,l))+gl*pow(max(0.,dot(n,normalize(l+v))),sh));}
 if(lampe.w>.01){l=lampeP-p;float q=dot(l,l);l*=inversesqrt(q);float a=smoothstep(.80,.985,-dot(l,lampe.xyz));c+=vec3(1.,.96,.88)*lampe.w*a*(max(0.,dot(n,l))*.9+.1+gl*pow(max(0.,dot(n,normalize(l+v))),sh))*9./(3.+q);}return c*(.35+.65*ao)+vec3(.9,.95,1.)*blitzL*(.15+.6*max(0.,n.y))*ao;}`;
{const TX=new T.TextureLoader(),h=(n,k)=>{U[k].value=TX.load('texturen/'+n+'.jpg');U[k].value.flipY=false};h('halle','hall');h('spuren','spuren');h('objekte','objT')}
const heissT=new T.DataTexture(new Uint8Array(L.KX*L.KZ*4),L.KX,L.KZ);
U.heissT.value=heissT;
heissT.needsUpdate=true;
// ================= Etagen und Spiegelung: Jeder Punkt der Szene laeuft durch HH(). Dort kommt die Hoehe des Stockwerks dazu; fuer das Spiegelbild wird vorher y umgedreht
const HOU={hoT:{value:null},hoB:{value:new T.Vector4()},hoS:{value:new T.Vector2()},spT:{value:null},spP:{value:new T.Vector3()},spV:{value:new T.Vector2()}};
/* Stockwerke uebereinander: etA = Grenzen in x, eigene Etage, an. etD = Versatz je Etage. Was tiefer liegt, wird unter die eigene Etage geschoben, was hoeher liegt, verschwindet */
const ETA=U.etP,ETD=U.etQ;
let etB=0;
const etX=x=>K_.ET&&ETA.value.w?K_.ET.dx[etB]-K_.ET.dx[K_.band(x)]:0,etU=x=>!!(K_.ET&&ETA.value.w)&&K_.band(x)>etB;
const HOY={value:0};
let yF=0,hoAn=false,hoK=0,hoNr='';
const HO=(x,z)=>hoAn?K_.hoehe(x,z):0;
T.Vector3.prototype.hoh=function(){if(hoAn){this.y+=K_.hoehe(this.x,this.z);if(K_.ET)this.x+=etX(this.x)}return this};
{const HF_=`uniform sampler2D hoT;uniform vec4 hoB,etA;uniform vec3 etD;uniform vec2 hoS;vec4 HH(vec4 w){float da_=1.;if(hoS.y>.5)w.y=-w.y;if(hoS.x>.5){
#ifdef EBENE
 w.y+=(ebene_.x+ebene_.y*(w.z-ebene_.z))*w.w;
#else
 vec2 q=w.xz-hoB.xy,c=floor(q);if(c.x>=0.&&c.y>=0.&&c.x<hoB.z&&c.y<hoB.w){vec4 h=texelFetch(hoT,ivec2(c),0);w.y+=(h.x+h.z*(q.y-c.y-.5))*w.w;da_=h.w;}else da_=0.;
#endif
 if(etA.w>.5){float b=w.x<etA.x?0.:w.x<etA.y?1.:2.;if(b>etA.z+.5||b>.5&&da_<.5)return vec4(0.);w.x+=(etA.z<.5?etD.x:etA.z<1.5?etD.y:etD.z)-(b<.5?etD.x:b<1.5?etD.y:etD.z);}
 }return w;}
`,ende=(t,i)=>{let k=i;while(k<t.length&&/[\w.]/.test(t[k]))k++;while(t[k]==='('||t[k]==='['){const a=t[k],z=a==='('?')':']';let n=0;do{if(t[k]===a)n++;else if(t[k]===z)n--;k++}while(n&&k<t.length);while(k<t.length&&/[\w.]/.test(t[k]))k++}return k};
 const um=v=>{for(const[w,vor]of[['modelViewMatrix*','modelMatrix*'],['viewMatrix*','']]){let i=0;while((i=v.indexOf(w,i))>=0){if(i&&/\w/.test(v[i-1])){i+=5;continue}const a=i+w.length;let e=ende(v,a);while(v[e]==='*')e=ende(v,e+1);const innen=v.slice(a,e);if(innen.startsWith('HH(')){i=e;continue}v=v.slice(0,i)+'viewMatrix*HH('+vor+innen+')'+v.slice(e);i=i+14}}return v};
 T.ShaderMaterial.prototype.onBeforeCompile=function(q){if(!/iewMatrix/.test(q.vertexShader)||q.vertexShader.includes('vec4 HH('))return;Object.assign(q.uniforms,{hoT:HOU.hoT,hoB:HOU.hoB,hoS:HOU.hoS,etA:ETA,etD:ETD});const v=um(q.vertexShader),i=v.indexOf('void main');q.vertexShader=(q.uniforms.ebene_?'#define EBENE\nuniform vec4 ebene_;\n':'')+HF_+v}}
const P3='varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}';
const boden=new T.Mesh(new T.PlaneGeometry(40,46).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:U,vertexShader:P3,fragmentShader:LICHT+`uniform sampler2D bodD,bodN,hall,spuren,heissT;uniform float nassU,mass,hell,stil,heissP;varying vec3 p;
void main(){vec2 q=p.xz;vec3 m=schat(q),l;vec3 E=karte(q)+raum(q)+blitzL+kc[0].rgb*kegel(kp[0],kd[0],kc[0].w,p,l)*m.x+kc[1].rgb*kegel(kp[1],kd[1],kc[1].w,p,l)*m.y+kc[2].rgb*kegel(kp[2],kd[2],kc[2].w,p,l)*m.z;vec3 c=vec3(0.);
 if(E.r+E.g+E.b>.006){vec2 u=q/mass,hu=vec2((q.x+15.)/30.,(q.y+19.63)/39.26);vec3 H=texture2D(hall,hu).rgb,Z=texture2D(spuren,hu).rgb,al=texture2D(bodD,u,-.5).rgb;al*=al*hell*1.8;al*=mix(.5,1.5,H.g)*(.75+.5*ns(q*2.3));al*=mix(vec3(1.1,1.,.88),vec3(.88,.98,1.12),clamp(H.g*1.4-.2,0.,1.));
  vec3 t=texture2D(bodN,u,-.5).rgb;float ro=clamp(t.b+Z.r*.25-(H.g-.5)*.18,.1,1.),na=nassU*H.b*(1.-Z.b);al=mix(al,al*1.9+.012,Z.r*.8)*(1.-Z.g*.7);al=mix(al,vec3(.42,.36,.10),Z.b*.5)*(1.-na*.45);vec2 nk=(t.rg*2.-1.)*(1.-na)*1.1;vec3 n=normalize(vec3(nk.x,1.,-nk.y)),v=normalize(cameraPosition-p);
  float gl=mix((1.-ro)*.35+.02,.9,na)*.5,sh=mix(mix(80.,12.,ro),220.,na);vec3 a=lichter(p,n,v,sh,0.,m,H.r);c=al*a;
  float k;vec3 g=vec3(0.);k=kegel(kp[0],kd[0],kc[0].w,p,l)*m.x;g+=kc[0].rgb*k*pow(max(0.,dot(n,normalize(l+v))),sh);k=kegel(kp[1],kd[1],kc[1].w,p,l)*m.y;g+=kc[1].rgb*k*pow(max(0.,dot(n,normalize(l+v))),sh);k=kegel(kp[2],kd[2],kc[2].w,p,l)*m.z;g+=kc[2].rgb*k*pow(max(0.,dot(n,normalize(l+v))),sh);c+=g*gl*H.r+(karte(q-vec2(0.,1.2))*.10+raum(q-vec2(0.,2.5))*.12)*na*H.r;
  vec2 r=abs(q)-vec2(11.5,15.5);float rd=abs(max(r.x,r.y));c+=vec3(.75,.5,.06)*smoothstep(.09,.06,rd)*step(.3,fract((r.x>r.y?q.y:q.x)*.5))*E*.4;c+=raum(q)*.022;}
 if(stil>1.5&&stil<2.5&&heissP<0.){vec2 t=(q+vec2(11.,15.125))/2.75,ti=floor(t),tf=abs(fract(t)-.5);c+=mix(neonA,neonB,step(.5,hs(ti+3.)))*step(.8,hs(ti+floor(hoehe*.5)*1.7))*(1.-smoothstep(.36,.49,max(tf.x,tf.y)))*(1.-.35*dot(tf,tf)*4.)*.34*beat*rohre;}
 if(heissP>=0.&&abs(q.x)<11.&&abs(q.y)<15.125){vec2 t=(q+vec2(11.,15.125))/2.75,tf=abs(fract(t)-.5);if(texture2D(heissT,t/vec2(${L.KX}.,${L.KZ}.)).r>.5){float r=max(tf.x,tf.y),e=smoothstep(.41,.44,r)*smoothstep(.485,.47,r),f=1.-smoothstep(.43,.46,r),w=heissP<.5?heissP*2.:0.,z=heissP>=.5&&heissP<.78?1.:0.;c+=vec3(1.7,.22,.04)*(e*(.35+w)+f*(w*w*.16+z*(1.1+.7*ns(q*5.+zeit*8.))))*step(heissP,.9);}}
 gl_FragColor=vec4(ton(c),1.);}`}));
boden.frustumCulled=false;
boden.renderOrder=1;
S.add(boden);
// Schatten: alles wird vom Licht aus auf den Boden gedrueckt und in einen Farbkanal der Maske gemalt
const SU={lp:{value:new T.Vector3(0,9,0)},mul:{value:new T.Vector3(0,1,1)},keg:{value:new T.Vector4(0,-1,0,-2)},lmo:U.lmo,knochen:U.knochen,ragT:U.ragT},PLATT='uniform vec3 lp,lmo;vec4 platt(vec3 P){float t=min(9.,lp.y/max(.25,lp.y-P.y));vec2 q=lp.xz+(P.xz-lp.xz)*t;return vec4((q-lmo.xy)*lmo.z*2.,0.,1.);}',MULT={transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor},SFR='uniform vec3 mul;void main(){gl_FragColor=vec4(mul,1.);}';
const objS=new T.ShaderMaterial({uniforms:SU,...MULT,vertexShader:PLATT+'void main(){gl_Position=platt((modelMatrix*instanceMatrix*vec4(position,1.)).xyz);}',fragmentShader:SFR});
const objM=new T.ShaderMaterial({uniforms:U,vertexShader:`attribute vec4 farbe;varying vec3 p,n,e;varying vec4 f;varying vec2 t;void main(){e=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);p=w.xyz;n=mat3(instanceMatrix)*normal;f=farbe;t=uv;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:LICHT+`uniform sampler2D objT,wanD;varying vec3 p,n,e;varying vec4 f;varying vec2 t;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-p);float a=f.a*255.,art=floor(a/40.+.02),gl=fract(a/40.+.0002)*2.;
 if(e.z>1.5&&dot(kdir,kdir)>.5){/* nur von oben: In der Ego-Ansicht bleibt alles fest */float hz=dot(p.xz-held.xz,kdir),vo=smoothstep(-.8,.4,hz)*(1.-smoothstep(5.,7.,hz))*(1.-smoothstep(1.5,2.6,abs(dot(p.xz-held.xz,vec2(kdir.y,-kdir.x))))),k=smoothstep(mix(1.5,.35,vo),mix(3.6,1.5,vo),p.y);if(k>.97||hs(floor(gl_FragCoord.xy)*1.37)<k)discard;}
 if(gl>.5){vec3 g=f.g<.01&&f.r>.99?neonA:f.r<.01&&f.g>.99?neonB:pow(f.rgb,vec3(2.2));float an=f.b>.2||max(f.r,f.g)<.99?1.:rohre*(.25+.75*max(beat,imp.y*step(.5,hs(vec2(floor(e.z*37.),floor(hoehe*4.))))));gl_FragColor=vec4(ton(g*gl*an*1.7*(1.-e.y)),1.);return;}
 vec3 al=pow(f.rgb,vec3(2.2)),b=texture2D(objT,t,-.6).rgb;float to=fract(e.z);if(art==1.){vec2 q=(abs(N.x)>.6?p.zy:abs(N.y)>.6?p.xz:p.xy)/2.6;vec3 w=texture2D(wanD,q).rgb;al*=w*w*2.6;}
 al*=mix(.62,1.42,b.b)*mix(vec3(1.12,.98,.86),vec3(.88,1.,1.13),to);float g=art==3.?.55:art==0.?.3:art==1.?.03:.14,sh=art==3.?38.:art==0.?60.:20.;vec3 bl=art==0.?vec3(.34,.35,.37):art==1.?al*2.1+.03:art==3.?vec3(.55,.56,.6):al*3.+.045;al=mix(al,bl,b.g*.75);al*=mix(1.,.55,smoothstep(.5,0.,p.y)*b.b);
 vec3 L=lichter(p,N,v,sh,g,vec3(1.),b.r);vec3 c=al*L+L*g*.05;c*=1.-e.y*.85;c=mix(c,vec3(1.5,.4,.12),clamp(e.x,0.,1.)*.7);gl_FragColor=vec4(ton(c),1.);}`});
// Beide grossen Dateien gleichzeitig laden und den Fortschritt zeigen
let geladen=0;
const holJ=async u=>{const a=await fetch(u);if(!a.ok)throw Error(u);if(!a.body)return a.json();const l=a.body.getReader(),d=new TextDecoder();let t='';for(;;){const{done,value}=await l.read();if(done)break;geladen+=value.length;window.__lade?.(Math.min(.97,geladen/5680000));t+=d.decode(value,{stream:true})}return JSON.parse(t)};
const [OJ,FJ,FD,GJ,ZJ,SPB,ZOB,GRB]=await Promise.all([...['objekte','figuren','daten','garderobe','zombies'].map(n=>holJ('figuren/'+n+'.json?v=c2b680d2')),fetch('figuren/spieler.bin?v=c2b680d2').then(a=>a.arrayBuffer()),fetch('figuren/zombies.bin?v=c2b680d2').then(a=>a.arrayBuffer()),fetch('figuren/griffe.bin?v=c2b680d2').then(a=>a.arrayBuffer())]);
const ent=t=>{const z=atob(t),a=new Uint8Array(z.length);for(let i=0;i<z.length;i++)a[i]=z.charCodeAt(i);return a.buffer},OB=ent(OJ.b);
OJ.b=null;
Look.lade(GJ);
Wa.setzAussehen(Look.zufallBot);
Wa.setzStufe(()=>[profil.stufe||1,profil.pr||0]);
function objGeo(n,l){const[a,b,c,k,i,m]=OJ.teile[n][l],g=new T.BufferGeometry(),q=new Float32Array(OB,a,k*5),P=new Float32Array(k*3),V=new Float32Array(k*2),N0=new Int8Array(OB,b,k*3),C0=new Uint8Array(OB,c,k*4),N=new Int8Array(k*4);for(let j=0;j<k;j++){P[j*3]=q[j*5];P[j*3+1]=q[j*5+1];P[j*3+2]=q[j*5+2];V[j*2]=q[j*5+3];V[j*2+1]=q[j*5+4];N[j*4]=N0[j*3];N[j*4+1]=N0[j*3+1];N[j*4+2]=N0[j*3+2]}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.BufferAttribute(V,2));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('farbe',new T.BufferAttribute(new Uint8Array(C0),4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(OB,i,m),1));return g}
const RB={};
const OBJ={};
function objekt(n,cap,schatten=true){const g=[objGeo(n,0),objGeo(n,1)],mm=g.map(q=>{const m=new T.InstancedMesh(q,objM,cap);m.frustumCulled=false;m.count=0;m.setColorAt(0,new T.Color());S.add(m);return m});let sch=null;if(schatten){sch=new T.InstancedMesh(g[1],objS,cap);sch.frustumCulled=false;sch.count=0;SS.add(sch)}return OBJ[n]={l:[],mm,sch}}
const OD=new T.Object3D(),OC=new T.Color();
function stell(n,x,y,z,ry=0,s=1,flag=0){OBJ[n].l.push({x,y,z,ry,s,ton:.08+.84*rnd()+flag,treff:0,tot:0,h:1})}
let stufe=1;
function objekte(nx,nz,nur){for(const n in OBJ){const o=OBJ[n];if(nur&&!(o.dyn&&o.wach))continue;const c=[0,0];let k=0;const cp=o.mm[0].instanceMatrix.count;for(const p of o.l){const d=Math.hypot(p.x-nx,p.z-nz);if((ISO()?!imBild(p.x,p.z,4):p.z-nz>11||p.z-nz<-17)||p.weg||p.r!==undefined&&(!RB[p.r]||Math.abs(p.x-nx)>17)||c[0]+c[1]>=cp)continue;OD.position.set(p.x,p.y,p.z);OD.rotation.set(0,p.ry,p.kipp||0);OD.scale.set(p.s,p.s*p.h,p.s);OD.updateMatrix();const i=d<(stufe>1?7.5:3.5)?0:1;o.mm[i].setMatrixAt(c[i],OD.matrix);OC.setRGB(p.treff,p.tot,p.ton);o.mm[i].setColorAt(c[i]++,OC);if(o.sch&&d<13)o.sch.setMatrixAt(k++,OD.matrix)}
 for(const i of[0,1]){const m=o.mm[i];m.count=c[i];m.visible=c[i]>0;if(c[i])m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true}if(o.sch){o.sch.count=k;o.sch.visible=k>0;if(k)o.sch.instanceMatrix.needsUpdate=true}}}
const F=(g,c,gl=0)=>{g=g.index?g.toNonIndexed():g;const k=lin(c),n=g.attributes.position.count,a=new Float32Array(n*3),b=new Float32Array(n).fill(gl);for(let i=0;i<n;i++)k.toArray(a,i*3);g.setAttribute('farbe',new T.BufferAttribute(a,3));g.setAttribute('glut',new T.BufferAttribute(b,1));g.deleteAttribute('uv');return g};
const eins=l=>{const g=new T.BufferGeometry();for(const n of['position','normal','farbe','glut']){const s=l[0].attributes[n].itemSize,a=new Float32Array(l.reduce((x,q)=>x+q.attributes[n].array.length,0));let o=0;for(const x of l){a.set(x.attributes[n].array,o);o+=x.attributes[n].array.length}g.setAttribute(n,new T.BufferAttribute(a,s))}return g};
const kug=(r,c,x,y,z,sx=1,sy=1,sz=1,gl=0,d=12)=>F(new T.SphereGeometry(r,d,Math.ceil(d*.7)).scale(sx,sy,sz).translate(x,y,z),c,gl);
const zack=(r,h,c,x,y,z,rx=0,rz=0,gl=0,n=6)=>F(new T.ConeGeometry(r,h,n).translate(0,h/2,0).rotateX(rx).rotateZ(rz).translate(x,y,z),c,gl);
const kiste=(w,h,d,c,x,y,z,gl=0,ry=0)=>F(new T.BoxGeometry(w,h,d).rotateY(ry).translate(x,y,z),c,gl);
const rohr=(r,h,c,x,y,z,gl=0,n=10,rx=0,rz=0,r2=r)=>F(new T.CylinderGeometry(r2,r,h,n).rotateX(rx).rotateZ(rz).translate(x,y,z),c,gl),PH=Math.PI/2;
// ================= Figuren: Menschen mit Skelett. Alle Bewegungen liegen als Knochenmatrizen in einer Textur, so laufen ueber hundert Leute auf einmal.
/* Die Zombies stehen hinter den Gaesten im selben Speicher */
const FB=(()=>{const a=ent(FD.b),n=Math.ceil(a.byteLength/4)*4,o=new Uint8Array(n+ZOB.byteLength);o.set(new Uint8Array(a));o.set(new Uint8Array(ZOB),n);for(const k in ZJ)FJ.modelle[k]={satz:ZJ[k].satz,...Object.fromEntries(['mittel','tief'].map(q=>[q,ZJ[k][q].map((v,i)=>i===0||i===2?v+n:v)]))};return o.buffer})();
/* Zeilen 0 bis 559 Gaeste, bis 1119 Spieler, danach je Satz die selbst gerechneten Laufbewegungen (gang.js) */
const GA0=FJ.texform[1]*2;
let TRK;
let ZA_;
{const[w,h]=FJ.texform,GRI_=GJ.griffe.ids,GRN=Math.ceil(GRI_.length/70)*GJ.griffe.stufen,/* erste Spalte bis Zeile 4095, ab 4096 die Haltungen je Waffe und Figurstufe */H0_=h*2+4*Gg.GZ+280+Gg.TN,H1_=GRN*560+560,HT_=Math.max(H0_,H1_),H_=4096+H1_,al_=ZA_=new Uint16Array(w*H_*4),te_=new Uint16Array(w*2*HT_*4),t=new T.DataTexture(te_,w*2,HT_,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.NearestFilter;al_.set(new Uint16Array(FB,FJ.tex,w*h*4));al_.set(new Uint16Array(SPB),w*h*4);al_.set(Gg.baue(),w*h*8);{const r=GA0+4*Gg.GZ;FJ.anim.trink=[r-2*FJ.zeilen,Gg.TN];TRK=[0,1].map(k=>Gg.trink(al_,(2+k)*FJ.zeilen,Math.min(280,FJ.zeilen),r+k*FJ.zeilen,k?1.6241:1.7165,k?.152:.163));for(const k of[2,3])Gg.kriech(al_,k,k*FJ.zeilen,Math.min(280,FJ.zeilen),GA0+k*Gg.GZ+Gg.GA.kriech[0])}{/* Haltung je Waffe (griffe.py): vier Schritte von gesenkt bis angelegt. Je 70 Waffen ein Block fuer Mann und Frau. Gespeichert sind Knochen 1 bis 13, der Rest kommt aus der alten Haltung */const Q=new Uint16Array(GRB),n=GRI_.length,bl=Math.ceil(n/70)*560,la=FJ.anim.lang[0]+3;for(let f=0;f<GJ.griffe.stufen;f++){const r0=4096+f*bl;for(let k=0;k<2;k++)for(let i=0;i<n;i++)for(let e=0;e<4;e++){const z=(r0+(i/70|0)*560+k*280+i%70*4+e)*240,q=(2+k)*FJ.zeilen+la,o=((f*2+k)*n+i)*4+e;al_.copyWithin(z,q*240,q*240+240);al_.set(Q.subarray(o*156,(o+1)*156),z+12)}GRI_.forEach((id,i)=>{FJ.anim['g_'+id+(f||'')]=[r0+(i/70|0)*560+i%70*4-2*FJ.zeilen,4]})}{const r0=4096+GRN*560,st=FJ.anim.steh[0]+3;for(let k=0;k<2;k++)for(let e=0;e<4;e++){const z=(r0+k*280+e)*240,q=(2+k)*FJ.zeilen+st,o=GJ.griffe.stufen*2*n*4+k*4+e;al_.copyWithin(z,q*240,q*240+240);al_.set(Q.subarray(o*156,(o+1)*156),z+12)}FJ.anim.finger=[r0-2*FJ.zeilen,4]}}for(let z=0;z<HT_;z++){if(z<H0_)te_.set(al_.subarray(z*240,z*240+240),z*480);if(z<H1_)te_.set(al_.subarray((4096+z)*240,(4096+z)*240+240),z*480+240)}t.needsUpdate=true;U.knochen.value=t;Rag.lade(al_,FJ.zeilen)}
// Zeile eines Bewegungsbildes in der Textur. o.z ist der Anfang des Satzes
const zeile_=(z,an,ph)=>{const g=Gg.GA[an];if(g)return GA0+z/FJ.zeilen*Gg.GZ+g[0]+Math.min(g[1]-1,Math.floor((ph-Math.floor(ph))*g[1]));const[r,n]=FJ.anim[an];return z+r+Math.min(n-1,Math.floor((ph-Math.floor(ph))*n))};
// ie: zweite Beinbewegung (Zeile, Anteil), Phase und Staerke, mit der der Oberkoerper mitschwingt
const LARM=TRK[0].b===9?11:7,KNOCHEN='\n#define NLA '+LARM+'.\n'+`uniform sampler2D knochen,ragT;/* ab Reihe 8192: fallende Koerper (ragdoll.js) */vec4 kn_(int x,int z){if(z>8191)return texelFetch(ragT,ivec2(x,z-8192),0);return texelFetch(knochen,ivec2(x+(z>>12)*60,z&4095),0);}attribute vec4 jw,ip,ia,ic,ie;
float hub_(float r){vec4 v=kn_(1,int(r+.5));return v.y*.98+v.w-.98;}
void satz(float r,float g,inout vec4 A,inout vec4 B,inout vec4 C){int z=int(r+.5),a=int(jw.x+.5)*3,b=int(jw.y+.5)*3;float w=jw.z/255.*g,x=(1.-jw.z/255.)*g;
 A+=kn_(a,z)*w;B+=kn_(a+1,z)*w;C+=kn_(a+2,z)*w;/* Viele Ecken haengen nur an einem Knochen: den zweiten dann gar nicht erst lesen */if(jw.z<254.5){A+=kn_(b,z)*x;B+=kn_(b+1,z)*x;C+=kn_(b+2,z)*x;}}
// ia.z ueber 1,5 = geteilt: Beine spielen die erste, der Oberkoerper die zweite Bewegung und dreht sich extra
float ob(float j){return j<.5||j>13.5?0.:j<1.5?.5:1.;}
// Fehlende Koerperteile: 1 Kopf, 2/4 Arme, 8/16 Beine, +32 = nur diese Teile zeigen
float glied(float j){return j<4.5?0.:j<5.5?1.:j<6.5?0.:j<9.5?2.:j<10.5?0.:j<13.5?4.:j<16.5?8.:16.;}
float weg_(float j,float M){float g=glied(j),a=g<.5?0.:mod(floor(M/g+.01),2.);return M>31.5?1.-a:a;}
float abteil(){float M=floor((ic.w+4.)/8.);return M<.5||M>63.5?0.:weg_(jw.x,M)*jw.z/255.+weg_(jw.y,M)*(1.-jw.z/255.);}
// Abgerissene Teile drehen sich um ihre eigene Mitte statt um die Fuesse: Mitte jedes Teils im letzten Bild von 'tod'
vec3 mitte_(float M){return M<33.5?vec3(0.,.22,-1.13):M<35.?vec3(.46,.21,-.95):M<37.?vec3(-.42,.12,-1.13):M<41.?vec3(.24,.14,.01):vec3(-.30,.10,-.02);}
/* Linker Arm beim Nachladen: Hand und Unterarm gehen ganz mit, der Oberarm halb */float nl1_(float j){return j<NLA-.5||j>NLA+2.5?0.:j<NLA+.5?.42:j<NLA+1.5?.88:1.;}float nlw_(){return nl1_(jw.x)*jw.z/255.+nl1_(jw.y)*(1.-jw.z/255.);}/* beide Arme, fuer die Waffe bei mitdrehender Kamera */float ar1_(float j){float k=j>10.5?j-11.:j-7.;return k<-.5||k>2.5||j>9.5&&j<10.5?0.:k<.5?.38:k<1.5?.85:1.;}float arw_(){return ar1_(jw.x)*jw.z/255.+ar1_(jw.y)*(1.-jw.z/255.);}
void figur(vec3 q,vec3 m,out vec3 P,out vec3 N){vec4 A=vec4(0.),B=vec4(0.),C=vec4(0.);float sp=step(1.5,ia.z),wo=ob(jw.x)*jw.z/255.+ob(jw.y)*(1.-jw.z/255.),wm=mix(ia.z,wo,sp);if(wm<.995){float w3=ie.y*sp;if(w3<.995)satz(ia.x,(1.-wm)*(1.-w3),A,B,C);if(w3>.005)satz(ie.x,(1.-wm)*w3,A,B,C);}if(wm>.005)satz(ia.y,wm,A,B,C);vec4 h=vec4(q,1.);P=vec3(dot(A,h),dot(B,h),dot(C,h))*ip.w;N=vec3(dot(A.xyz,m),dot(B.xyz,m),dot(C.xyz,m));
 /* Zwei Waffen: Beide Arme drehen sich an der Schulter nach aussen */float ak=step(3.,ie.w);if(ak>.5){float aw=(jw.x>6.5&&jw.x<9.5||jw.x>10.5&&jw.x<13.5?1.:0.)*jw.z/255.+(jw.y>6.5&&jw.y<9.5||jw.y>10.5&&jw.y<13.5?1.:0.)*(1.-jw.z/255.),sd=sign(q.x),sx=sd*.18*ip.w;if(aw>.01){float n_=floor(ie.w*.25+.001)-1.,an_=.06+.06*(sd>0.?mod(n_,32.):floor(n_/32.+.0001)),c=cos(an_),k=sin(an_)*sd;vec3 R=vec3(sx+(P.x-sx)*c+P.z*k,P.y,P.z*c-(P.x-sx)*k);P=mix(P,R,aw);N=mix(N,vec3(N.x*c+N.z*k,N.y,N.z*c-N.x*k),aw);}}
 if(sp>.5&&wo>.01){float f=ie.z*6.28319,a=mod(ie.w,4.)*wo;vec3 W=vec3(a*(.035*cos(2.*f)+.10),a*.115*cos(f),a*.05*sin(f)),q_=P-vec3(0.,1.02*ip.w,0.);P+=cross(W,q_);N+=cross(W,N);P.y+=(mix(hub_(ia.x),hub_(ie.x),ie.y)-hub_(ia.y))*wo*ip.w;}
 if(sp>.5){float t=((ia.z-2.)*6.28319-3.14159)*wo,s=sin(t),c=cos(t);P=vec3(P.x*c+P.z*s,P.y,P.z*c-P.x*s);N=vec3(N.x*c+N.z*s,N.y,N.z*c-N.x*s);}
 {float M=floor((ic.w+4.)/8.);if(M>79.5){/* Slide: k 0..1. Huefte runter, Oberkoerper zurueck, ein Bein gestreckt voraus, das andere eingeschlagen. Die Arme bleiben waagrecht */float k=(M-80.)/60.,g=ip.w,l1=(jw.x>13.5&&jw.x<16.5?1.:0.)*jw.z/255.+(jw.y>13.5&&jw.y<16.5?1.:0.)*(1.-jw.z/255.),l2=(jw.x>16.5?1.:0.)*jw.z/255.+(jw.y>16.5?1.:0.)*(1.-jw.z/255.),aw=(jw.x>6.5&&jw.x<9.5||jw.x>10.5&&jw.x<13.5?1.:0.)*jw.z/255.+(jw.y>6.5&&jw.y<9.5||jw.y>10.5&&jw.y<13.5?1.:0.)*(1.-jw.z/255.),lw=clamp(l1+l2,0.,1.),hy=.93*g,q_=l1>l2?1.:0.,kn=.48*g;
  vec2 d=vec2(P.y-hy,P.z),e;float t1=-.50*k,c1=cos(t1),s1=sin(t1);vec2 ru=vec2(d.x*c1-d.y*s1,d.x*s1+d.y*c1),S_=vec2(.49*g*c1,.49*g*s1),ra=S_+(d-vec2(.49*g,0.));ru=mix(ru,ra,aw);
  float a1=-mix(1.36,1.02,q_)*k,ca=cos(a1),sa=sin(a1),a2=mix(-1.38,1.42,q_)*k,cb=cos(a2),sb=sin(a2);vec2 K=vec2(-(hy-kn),0.),Kn=vec2(K.x*ca-K.y*sa,K.x*sa+K.y*ca),ob_=vec2(d.x*ca-d.y*sa,d.x*sa+d.y*ca),f_=d-K,un=Kn+vec2(f_.x*cb-f_.y*sb,f_.x*sb+f_.y*cb);float kb=smoothstep(.05*g,-.05*g,P.y-kn);vec2 rb=mix(ob_,un,kb);
  e=mix(ru,rb,lw);P.y=hy+e.x-.66*g*k;P.z=e.y+.10*g*k;float w_=mix(mix(t1,0.,aw),mix(a1,a2,kb),lw),cn=cos(w_),sn=sin(w_);N.yz=vec2(N.y*cn-N.z*sn,N.y*sn+N.z*cn);
  P.x+=lw*(l1>l2?-.05:.03)*g*k;}
  else if(M>63.5){float k=(M-64.)*.1,h0=.93*ip.w,u=clamp(P.y/h0,0.,1.);P.y-=h0*.46*k*u;P.z+=k*ip.w*(.34*sin(3.1416*u)-.10*u+.16*max(0.,P.y/h0-.55));}}
 {float M=floor((ic.w+4.)/8.);if(M>31.5&&M<63.5)P-=mitte_(M)*ip.w;}
 float nk=ic.w-8.*floor((ic.w+4.)/8.),s=sin(nk),c=cos(nk);
 /* Kriecher: Der Kopf hebt sich im Nacken, der Oberkoerper etwas an der Huefte. So schauen sie ihr Opfer an statt den Boden */if(nk>1.1&&nk<1.7){float ow=ob(jw.x)*jw.z/255.+ob(jw.y)*(1.-jw.z/255.),kw=(jw.x>4.5&&jw.x<5.5?1.:jw.x>3.5&&jw.x<4.5?.45:0.)*jw.z/255.+(jw.y>4.5&&jw.y<5.5?1.:jw.y>3.5&&jw.y<4.5?.45:0.)*(1.-jw.z/255.);
  if(kw>.01){int z0=int(ia.x+.5),z1=int(ia.y+.5);vec4 n=vec4(0.,1.47,-.02,1.);vec2 H=vec2(dot(mix(kn_(16,z0),kn_(16,z1),ia.z),n),dot(mix(kn_(17,z0),kn_(17,z1),ia.z),n))*ip.w;float a=-1.2*kw,sa=sin(a),ca=cos(a);vec2 d=P.yz-H;P.yz=H+vec2(d.x*ca-d.y*sa,d.x*sa+d.y*ca);N.yz=vec2(N.y*ca-N.z*sa,N.y*sa+N.z*ca);}
  /* Die Unterschenkel schleifen am Boden, statt in die Luft zu schlagen */float lw=(jw.x>14.5&&jw.x<16.5||jw.x>17.5?1.:0.)*jw.z/255.+(jw.y>14.5&&jw.y<16.5||jw.y>17.5?1.:0.)*(1.-jw.z/255.);
  if(lw>.01){int u=(jw.x>16.5||jw.x<13.5&&jw.y>16.5)?18:15,z0=int(ia.x+.5),z1=int(ia.y+.5);vec4 B1=mix(kn_(u*3+1,z0),kn_(u*3+1,z1),ia.z),C1=mix(kn_(u*3+2,z0),kn_(u*3+2,z1),ia.z);vec4 k0=vec4(0.,.50,0.,1.);vec2 H=vec2(dot(B1,k0),dot(C1,k0))*ip.w,r=-vec2(B1.y,C1.y);float a=clamp(atan(-r.y,-r.x),0.,2.2)*-.85*lw,sa=sin(a),ca=cos(a);vec2 d=P.yz-H;P.yz=H+vec2(d.x*ca-d.y*sa,d.x*sa+d.y*ca);N.yz=vec2(N.y*ca-N.z*sa,N.y*sa+N.z*ca);}
  if(ow>.01){float a=-.28*ow,sa=sin(a),ca=cos(a);vec2 H=vec2(1.*ip.w,0.),d=P.yz-H;P.yz=H+vec2(d.x*ca-d.y*sa,d.x*sa+d.y*ca);N.yz=vec2(N.y*ca-N.z*sa,N.y*sa+N.z*ca);}}
 P=vec3(P.x,P.y*c-P.z*s,P.y*s+P.z*c);N=vec3(N.x,N.y*c-N.z*s,N.y*s+N.z*c);s=sin(ia.w);c=cos(ia.w);P=vec3(P.x*c+P.z*s,P.y,P.z*c-P.x*s)+ip.xyz;N=vec3(N.x*c+N.z*s,N.y,N.z*c-N.x*s);}`;
// Licht fuer Vertex-Programme: ohne Bildraster gibt es keine Unschaerfe-Stufe und kein ton()
const LICHTV=LICHT.replace(/#define ton[^]*?(?=float kegel)/,'').replace(/vec3 schat[^\n]*\n/,'');
// Zombies und Gaeste: Licht je Eckpunkt statt je Bildpunkt (nur auf Maximal noch je Bildpunkt). Bei ihrer Groesse sieht man keinen Unterschied, es spart aber den groessten Teil der Arbeit
// Farbe je Wirkung: Feuer, Eis, Schall, Violett, Gift, Gold, Blut, Hirn, Strom
const WKF='vec3 WKF(float i){return i<1.5?vec3(1.7,.50,.07):i<2.5?vec3(.40,1.0,1.7):i<3.5?vec3(.25,.60,1.9):i<4.5?vec3(.95,.42,1.8):i<5.5?vec3(.35,1.35,.14):i<6.5?vec3(1.7,1.15,.16):i<7.5?vec3(1.6,.08,.10):i<8.5?vec3(1.6,.32,1.1):vec3(1.0,1.35,1.75);}';
const FVL={value:1};
// Kleidung der einfachen Zombies: Jeder zieht aus seiner Zufallszahl Hose, Schuhe, Oberteil, Aermel und Muster. zkt = Karte, ein Teil traegt, was zum Ort passt
const ZKT={value:0},ZKLEID=`uniform float zkt;vec3 ZF(float i){i=floor(mod(i,12.));return i<1.?vec3(.05,.10,.20):i<2.?vec3(.022,.023,.028):i<3.?vec3(.24,.19,.11):i<4.?vec3(.09,.11,.045):i<5.?vec3(.17,.175,.185):i<6.?vec3(.13,.07,.035):i<7.?vec3(.25,.028,.025):i<8.?vec3(.025,.045,.12):i<9.?vec3(.42,.40,.34):i<10.?vec3(.05,.20,.17):i<11.?vec3(.40,.23,.05):vec3(.17,.05,.19);}
void kleid(vec3 o,vec3 f,float g,float r,inout vec3 al){if(g>.02)return;if(g>.003){/* 2 = feste Farbe (Haut, Uniform), 4 = Haare und Muetzen: Farbe wird gewuerfelt */if(g>.0118){float q=fract(r*29.7),h=dot(f,vec3(.34));vec3 c=q<.24?vec3(.030,.026,.024):q<.44?vec3(.085,.050,.028):q<.56?vec3(.20,.12,.055):q<.66?vec3(.36,.26,.12):q<.76?vec3(.27,.27,.27):q<.84?vec3(.60,.58,.54):q<.90?vec3(.28,.055,.025):q<.94?vec3(.05,.16,.10):q<.97?vec3(.10,.08,.24):vec3(.30,.06,.16);al=c*(.75+1.1*h+.5*ns(o.xy*vec2(70.,16.)+o.z*40.));}return;}float r2=fract(r*17.31),r3=fract(r*43.7),r4=fract(r*91.13),r5=fract(r*7.77),ax=abs(o.x),lu=dot(f,vec3(.34));bool haut=f.r>f.g*1.12&&f.g>f.b*1.02&&f.r<f.g*2.4&&f.r>.09,arm=ax>.2&&o.y>1.15;vec3 hz=vec3(.40,.29,.21);float k=1.05+1.0*smoothstep(.0,.35,lu)+.25*(ns(o.xy*90.+o.z*40.)-.5);if(o.y>1.50&&!arm)return;
 vec3 t1=ZF(r2*12.),t2=ZF(r3*12.+3.),ho=ZF(r4*6.);float ort=0.;if(r5<.42){ort=1.;if(zkt<.5)ort=0.;else if(zkt<1.5){t1=r3<.55?vec3(.33,.47,.46):vec3(.52,.54,.52);t2=t1;ho=r3<.55?t1*.95:vec3(.45,.47,.47);}else if(zkt<2.5){t1=vec3(.085,.10,.045);t2=vec3(.16,.14,.08);ho=t1*.9;}else if(zkt<3.5){t1=vec3(.035,.05,.10);t2=vec3(.40,.30,.05);ho=vec3(.03,.035,.05);}else if(zkt<4.5){t1=vec3(.33,.03,.03);t2=vec3(.45,.43,.40);ho=vec3(.03,.03,.035);}else{t1=vec3(.52,.17,.02);t2=t1;ho=t1*.95;}}
 if(o.y<.94&&!arm){if(o.y<.095){al=mix(ZF(floor(r3*5.)+1.)*.55,vec3(.36,.35,.33),step(.78,r2))*k;return;}bool kurz=ort<.5&&r2>.80;if(kurz&&o.y<.52||haut){al=hz*k;return;}float fe=ns(o.xy*vec2(26.,9.)+r*50.);al=ho*k*(.8+.5*fe);if(r4<.17)al*=.75+.6*smoothstep(.3,.7,ns(o.xy*vec2(9.,5.)+r*30.));if(r3>.55&&abs(o.y-.50)<.05+.03*fe&&o.z>.0&&ns(o.xy*31.+r*9.)>.5)al=hz*k*.8;return;}
 if(haut&&!arm||ax>.60&&arm)return;if(arm&&(haut||ax>(ort>.5?.56:r3<.35?.40:.56))){al=hz*k;return;}
 vec3 c=t1;float y=o.y;if(ort>.5&&zkt>1.5&&zkt<2.5)c=ns(o.xy*17.+o.z*12.+r*20.)>.53?t2*.7:t1;else if(ort>.5&&zkt>3.5&&zkt<4.5)c=arm||y>1.38?t1:abs(o.x)<.13&&o.z>0.?t1:t2;else if(ort>.5){if(zkt>4.5&&abs(y-1.18)<.03&&o.z<0.)c=vec3(.03);}
 else if(r4<.16)c=mix(t1,t2,step(.5,fract(y*13.)));else if(r4<.32){float a=step(.5,fract(y*11.)),b=step(.5,fract((o.x+o.z)*11.));c=mix(t1,t2,(a+b)*.5);}else if(r4<.44)c=arm?t2:t1;else if(r4<.56)c=!arm&&o.z>.03&&length((o.xy-vec2(0.,1.24))*vec2(1.,1.15))<.085?t2:t1;else if(r4<.70)c=!arm&&o.z>.02&&ax<.028+.10*(y-1.0)?mix(vec3(.45,.44,.40),t2,step(ax,.014)):t1*.8;else if(r4<.78)c=t1*(.7+.6*step(.5,fract(o.x*22.)));
 al=c*k*(.82+.4*ns(o.xy*vec2(14.,20.)+r*80.));if(ns(o.xy*21.+r*66.+o.z*9.)>.68)al=hz*.6*k;}`;
const figM=new T.ShaderMaterial({uniforms:{...U,vli:FVL,zkt:ZKT},side:T.DoubleSide,vertexShader:LICHTV+KNOCHEN+`uniform float fein,vli;attribute vec4 fa;varying vec3 p,n,f,o,vL,vR;varying vec2 vK;varying float g,ab;varying vec4 e;void main(){vec3 N;figur(position,normal,p,N);n=N;vL=vR=vec3(0.);vK=vec2(1.);if(vli>.5){vec3 M=normalize(N),v=normalize(cameraPosition-p);vL=lichter(p,M,v,16.,0.,vec3(1.),1.);vR=fein>.5?lichter(p,normalize(reflect(-v,M)+vec3(0.,.35,0.)),v,10.,0.,vec3(1.),1.):vL*.7;vK=vec2(sehe(p),dot(karte(p.xz),vec3(.5)));}ab=abteil();f=fa.rgb*fa.rgb;g=fa.a;o=position;e=vec4(ic.xyz,fract(ip.w*137.3));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:LICHT+`uniform float fein,vli;uniform vec4 heldN[4];varying vec3 p,n,f,o,vL,vR;varying vec2 vK;varying vec4 e;varying float g,ab;${WKF}${ZKLEID}void main(){if(ab>.5)discard;if(!gl_FrontFacing&&ab<.004&&e.z<4.5)discard;vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),v=normalize(cameraPosition-p);float h=step(e.z,0.),k=1.;float zo=step(4.5,e.z),rz=zo>.5?e.z-5.:abs(e.z);vec3 hf=heldN[int(clamp(-e.z*2.-.5,0.,3.)+.2)].rgb,ra=mix(mix(rim,vec3(.42,.62,.30),zo),hf,h);float wi=zo*floor(e.z-5.),wt=0.;vec3 wf=vec3(0.);if(wi>.5){wf=WKF(wi);wt=fract(e.z);ra=wf;rz=.25+wt;}
 if(e.y>.001){float d=ns(o.xy*17.+o.z*9.)*.6+ns(o.zy*41.)*.4,s=e.y*1.12;if(d<s)discard;k=smoothstep(s,s+.13,d);}
 vec3 al=f*mix(vec3(1.18,1.,.85),vec3(.85,.98,1.18),e.w)*(.8+.45*fract(e.w*7.));if(zo>.5){float fz=fract(e.z);if(fz>.115&&fz<.125||fz>.415&&fz<.425||fz>.035&&fz<.045||wi>.5)kleid(o,f,g,fract(e.w*7.31),al);}al=mix(al,vec3(dot(al,vec3(.4,.4,.2))+.03)*vec3(.62,.82,.46),zo*(e.z>5.45?.8:.2));if(zo>.5)al=mix(al,vec3(.26,.014,.010),(g>.003&&o.y>1.35?.62:.85)*smoothstep(g>.003&&o.y>1.35?.62:.56,g>.003&&o.y>1.35?.72:.68,ns(o.xy*7.+e.w*37.)*.7+ns(o.zy*19.)*.3));if(ab>=.004){float st=gl_FrontFacing?smoothstep(.02,.30,ab+(ns(o.xy*40.)-.5)*.14):1.;al=mix(al,vec3(.30,.012,.01)*(.6+.8*ns(o.yz*60.)),st);}float ad_=0.,dun=1.-smoothstep(.0,.10,max(f.r,max(f.g,f.b)));al=mix(al,wf*(.12+.55*dot(al,vec3(.8))),wt*.95);
`+HAUTGL+` if(mu_>.5){float q1=ns(o.xy*7.+o.z*5.),q2=ns(o.zy*19.+3.)*.6+ns(o.xy*31.)*.4;al=mix(mix(mu1,mu2,smoothstep(.25,.8,q1*.65+q2*.4)),al*(mu1+mu2+.25),mu5);ad_=smoothstep(.06,.0,abs(ns(o.xy*4.6+o.z*6.+9.)*.7+ns(o.zy*12.)*.3-.5));al*=1.-.35*ad_*step(.01,mu4);}
 /* Greifer: nasses, wundes Fleisch mit leuchtenden Adern */float gz_=zo*(1.-step(.5,wi))*step(.322,fract(e.z))*step(fract(e.z),.338);if(gz_>.5){float q1=ns(o.xy*7.+o.z*5.),q2=ns(o.zy*19.+3.)*.6+ns(o.xy*31.)*.4;al=mix(mix(vec3(.022,.004,.010),vec3(.17,.036,.055),smoothstep(.3,.8,q1*.7+q2*.35)),al*vec3(.45,.20,.23),.20);ad_=smoothstep(.055,.0,abs(ns(o.xy*5.3+o.z*7.+9.)*.7+ns(o.zy*13.)*.3-.5));al*=1.-.4*ad_;}
 vec3 L,R;float gK;if(vli>.5){L=vL;R=vR;gK=vK.y;}else{L=lichter(p,N,v,16.,0.,vec3(1.),1.);R=L*.7;gK=dot(karte(p.xz),vec3(.5));if(fein>.5)R=lichter(p,normalize(reflect(-v,N)+vec3(0.,.35,0.)),v,10.,0.,vec3(1.),1.);}/* Nah vor der Lampe werden Zombies nicht mehr weiss, man erkennt Haut und Kleidung */if(zo>.5){L/=1.+.24*max(L.r,max(L.g,L.b));R/=1.+.5*max(R.r,max(R.g,R.b));}vec3 c=al*1.3*L+R*mix(mix(.03,.10,dun),.075,gz_)+vec3(1.,.07,.20)*ad_*gz_*(.16+.20*(.5+.5*sin(p.y*7.-zeit*4.)))+mu3*ad_*mu4*mu_*(.6+.7*(.5+.5*sin(p.y*6.-zeit*3.)));c=mix(c,c*vec3(.55,.33,.38),gz_*(1.-ad_*.8));/* Haut von Bossen und Besonderen: Farbe bleibt satt, auch nah vor der Lampe */if(mu_>.5){float ho=dot(c,vec3(.34));vec3 tz=(mu1*.5+mu2)/max(.05,max(mu2.r,max(mu2.g,mu2.b)));float n1=ns(o.xy*9.+o.z*6.)*.55+ns(o.zy*31.+o.x*17.)*.30+ns(o.xy*70.+o.z*50.)*.15,fl=.16+1.25*smoothstep(.30,.72,n1);fl*=mix(1.,.35,smoothstep(.05,.0,abs(ns(o.xy*12.+o.z*15.+4.)-.5)));c=mix(c,(ho/(1.+1.9*ho))*tz*tz*fl*.58+mu3*ad_*mu4*.55,.92);}
 float r=pow(1.-max(0.,dot(N,v)),3.);c+=ra*(h>.5?.32:rz)*r*(.45+gK);vec3 gf=h>.5&&f.b>f.r*1.5?hf:f;c+=mix(gf,vec3(1.3,.24,.03),zo)*g*step(.02,g)*(h>.5?.95:2.4+1.1*beat)*(1.+(1.-h)*step(1.5,o.y)*.8);c+=wf*wt*(.02+.75*r);
 c+=(e.x>0.?vec3(1.1,1.2,1.35):vec3(1.9,.16,.04))*abs(e.x)*(.05+al*3.+1.9*r);c=mix(mu_>.5&&mu2.r<.03?c*.25:ra*3.2+.2,c,k);gl_FragColor=vec4(ton_(c*(vli>.5?vK.x:sehe(p))),1.);}`});
const figS=new T.ShaderMaterial({uniforms:SU,...MULT,vertexShader:KNOCHEN+PLATT+'uniform vec4 keg;void main(){vec3 P,N;/* Wer ganz ausserhalb des Lichtkegels steht, wirft in diesem Licht keinen Schatten: gar nicht erst bewegen */vec3 zl=ip.xyz+vec3(0.,.95*ip.w,0.)-lp;float zq=length(zl),zr=min(.99,2.3*ip.w/max(zq,.01));if(ip.w<.01||keg.w>-1.&&acos(clamp(dot(zl,keg.xyz)/zq,-1.,1.))>acos(clamp(keg.w,-1.,1.))+asin(zr)){gl_Position=vec4(2.,2.,2.,1.);return;}figur(position,vec3(0.,1.,0.),P,N);gl_Position=platt(P);}',fragmentShader:SFR});
function figGeo(m,art,inst){const[o,n,io,ni]=FJ.modelle[m][art],g=new T.InstancedBufferGeometry(),dv=new DataView(FB),P=new Float32Array(n*3),N=new Int8Array(n*4),J=new Uint8Array(n*4),C=new Uint8Array(n*4);
 for(let i=0;i<n;i++){const b=o+i*16;for(let k=0;k<3;k++){P[i*3+k]=dv.getInt16(b+k*2,true)/32767*2.6;N[i*4+k]=dv.getInt8(b+8+k)}J[i*4]=dv.getUint8(b+6);J[i*4+1]=dv.getUint8(b+7);J[i*4+2]=dv.getUint8(b+11);for(let k=0;k<4;k++)C[i*4+k]=dv.getUint8(b+12+k)}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('jw',new T.BufferAttribute(J,4));g.setAttribute('fa',new T.BufferAttribute(C,4,true));g.setIndex(new T.BufferAttribute(new Uint16Array(FB,io,ni),1));g.instanceCount=0;return g}
// Alle Figuren stehen in EINEM Puffer, der einmal je Bild uebertragen wird
const FCAP=640,FA_=new Float32Array(FCAP*16),FP=new T.InstancedInterleavedBuffer(FA_,16,1).setUsage(T.DynamicDrawUsage),FIG={};
let fpos=0;
const HCAP=360,FA2=new Float32Array(HCAP*16),FP2=new T.InstancedInterleavedBuffer(FA2,16,1).setUsage(T.DynamicDrawUsage),HFIG={};
let hpos=0,hoB=0;
// Akimbo: Winkel, um den ein Arm nach aussen zeigt, in 32 Stufen
const akI=d=>clamp(Math.round(((d||0)+.36)/.06),0,31),akW=d=>akI(d)*.06-.36;
function figur(m,cap,det,schatten=true,ho=0){const PF=ho?FP2:FP,FAx=ho?FA2:FA_,o={m,cap,n:0,b:ho?hpos:fpos,z:FJ.modelle[m].satz*FJ.zeilen,netze:[]};if(ho)hpos+=cap;else fpos+=cap;const baue=(art,mat,sz)=>{const g=figGeo(m,art,{});['ip','ia','ic','ie'].forEach((k,i)=>g.setAttribute(k,new T.InterleavedBufferAttribute(PF,4,o.b*16+i*4)));const q=new T.Mesh(g,mat);q.frustumCulled=false;sz.add(q);o.netze.push(q);return q};baue(det,figM,S);if(schatten)o.sch=baue('tief',figS,SS);
 o.leer=()=>{o.n=0};o.los=()=>{for(const q of o.netze){q.geometry.instanceCount=o.n;q.visible=o.n>0}};
 o.setz=(x,y,z,gr,dr,an,ph,{treff=0,dunkel=0,rand=.35,neig=0,ab=0,an2=null,ph2=0,mi=0,halt=false,tw=null,g=null,mk=null,reihe=-1}={})=>{o.lz=null;y+=yF;if(o.n>=cap||!imBild(x,z,2.8,y+.9))return;o.lz=[x,y,z,gr,dr,an,ph,an2,ph2,tw,neig,halt,g];o.lz.re=reihe;if(mk)mk.lz=[o.lz,mi];const i=(o.b+o.n++)*16,[r0,nz]=an==='kriech'?[GA0+o.z/FJ.zeilen*Gg.GZ+Gg.GA.kriech[0]-o.z,Gg.KN]:FJ.anim[an]||[0,1];let q,w,m;if(halt){q=clamp(ph,0,1)*(nz-1);w=Math.min(nz-1,Math.floor(q)+1)}else{q=(ph-Math.floor(ph))*nz;w=(Math.floor(q)+1)%nz}m=q-Math.floor(q);q=Math.min(nz-1,Math.floor(q));let r1=o.z+r0+q,r2=o.z+r0+w;if(an2&&mi>0){const[r3,n3]=FJ.anim[an2];r2=o.z+r3+Math.min(n3-1,Math.floor((ph2-Math.floor(ph2))*n3));m=mi}if(tw!==null){const[r3,n3]=FJ.anim[an2];r2=o.z+r3+Math.min(n3-1,Math.floor((ph2-Math.floor(ph2))*n3));m=2+clamp((Math.atan2(Math.sin(tw),Math.cos(tw))+Math.PI)/TAU,0,.999)}if(reihe>=0){r1=r2=Rag.REIHE+reihe;m=0}
  const a=FAx;a[i]=x;a[i+1]=y;a[i+2]=z;a[i+3]=gr;a[i+4]=r1;a[i+5]=r2;a[i+6]=m;a[i+7]=dr;a[i+8]=treff;a[i+9]=dunkel;a[i+10]=rand;a[i+11]=neig+ab*8;if(g&&tw!==null){a[i+4]=zeile_(o.z,an,ph);a[i+12]=zeile_(o.z,g.an,g.ph);a[i+13]=g.w;a[i+14]=g.p;a[i+15]=Math.min(3.9,g.a)+(o.ak?4*(1+akI(o.akD?.[1])+32*akI(o.akD?.[0])):0)}else{a[i+12]=r1;a[i+13]=a[i+14]=a[i+15]=0}};return o}
// Zombies bekommen eine duenne helle Kante, damit man sie im Dunkeln erkennt. Nur sichtbar, wo der Zombie selbst sichtbar ist.
const zRand=new T.ShaderMaterial({uniforms:{knochen:U.knochen,ragT:U.ragT,dick:{value:.0042}},side:T.BackSide,vertexShader:KNOCHEN+WKF+'uniform float dick;varying vec3 f;varying float ab;void main(){/* Wer keinen Umriss bekommt, wird gar nicht erst bewegt */if(ic.y>.02||ip.w<.01||ic.z>=0.&&ic.z<5.08){f=vec3(0.);ab=0.;gl_Position=vec4(2.,2.,2.,1.);return;}vec3 P,N;figur(position,normal,P,N);ab=abteil();vec4 q=projectionMatrix*viewMatrix*vec4(P,1.),w=projectionMatrix*viewMatrix*vec4(P+normalize(N)*.1,1.);vec2 d=(w.xy/w.w-q.xy/q.w)*vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.);float l=length(d);if(l>1e-6)q.xy+=d/l*vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.)*dick*q.w;float wi=floor(ic.z-5.),a=ic.z-5.;f=a>.40?vec3(1.,.80,.08):a>.25?vec3(1.,.42,.16):a>.15?vec3(.52,.95,.30):vec3(.62,.74,.56);if(wi>.5){f=min(WKF(wi)*.75,vec3(1.));a=.3;}if(ic.z<0.){f=ic.z>-.75?vec3(.22,.85,1.):vec3(1.,.20,.10);a=.3;}gl_Position=a<.08||ic.y>.02||ip.w<.01?vec4(2.,2.,2.,1.):q+vec4(0.,0.,.0012*q.w,0.);}',fragmentShader:'varying vec3 f;varying float ab;void main(){if(ab>.5)discard;gl_FragColor=vec4(f*.92,1.);}'});
const HANDY=MMC.matches,DUENN=[];
{const w=()=>{DUENN.shift()?.();if(DUENN.length)setTimeout(w,90)};setTimeout(w,2500)}
const zUmriss=m=>{const o=FIG[m],q=new T.Mesh(o.netze[0].geometry,zRand);q.frustumCulled=false;S.add(q);o.zr=q;const los=o.los;/* In der Ansicht von oben sind Zombies klein. Dort reicht das halbe Netz, in der Ego-Ansicht nie */const fein=o.netze[0].geometry;DUENN.push(()=>{o.duenn=schlank(fein,.48,.010)});o.los=()=>{const g=o.duenn&&!EGO()&&stufe<3&&modus!=='start'?o.duenn:fein;o.netze[0].geometry=q.geometry=g;los();q.visible=o.n>0&&s.art==='zombie'&&modus!=='start'}};
// auf JEDER Grafikstufe: ohne Kante sieht man sie im Dunkeln nicht
// Detailstufen: Held und Bosse fein, Gegner mittel, Publikum und alle Schatten grob
for(const[m,c]of[['punk',26],['punkin',26],['raver',26],['flitz',40],['werferin',22],['box',20],['anzug',20],['swat',18],['bombe',18],['laser',18]])FIG[m]=figur(m,c,'mittel');
for(const m of['punk','punkin','raver','flitz','werferin','anzug','bombe','laser','swat'])zUmriss(m);
for(const m in ZJ){FIG[m]=figur(m,18,'mittel');zUmriss(m)}
for(const m of['tuer','disco','bass','koenig'])FIG[m]=figur(m,2,'hoch');
// Spieler: echte Kleidung statt Einheitsfarbe. Um jeden laeuft ein farbiger Umriss, der durch alles hindurch zu sehen ist.
const RANDL=Look.RANDF.map(h=>{const c=lin(h);return new T.Vector3(c.r,c.g,c.b)});
const sprW=h=>[h.vx||0,h.vz||0];
const EU={egoA:{value:0},egoO:{value:new T.Vector3()},egoR:{value:new T.Vector3()},/* Versatz im Blick: links, hoch, vor */egoV:{value:new T.Vector3()}};
let egoD=0,egoA_=0,zfW=false;
const OPT_={};
/* Kimme: Hoehe der Oberkante ueber dem Griff */
const VISH={},visier=id=>{if(VISH[id]===undefined){VISH[id]=Mod.visH(id)+.014}return VISH[id]};
// Spielerfigur: ein Stoffbild je Spieler, Relief aus dem Bild, dazu Gewebe, Leder und Metall aus der Rechnung
const figP=new T.ShaderMaterial({uniforms:{...U,bild:{value:null},...EU},side:T.DoubleSide,vertexShader:KNOCHEN+`uniform float zeit;uniform vec4 wind;vec3 wehe(vec3 P,float s,float zt){float g=length(wind.xy),t=wind.z+P.y*5.+wind.w*6.;P.xz+=wind.xy*s*(1.+.25*sin(t*1.7));P+=vec3(sin(t+P.x*6.),.45*cos(t*1.3+P.z*7.),cos(t*.9+P.y*4.))*s*(.028+.055*min(1.2,g*2.4));P.y+=g*s*.22;return P;}uniform float egoA;uniform vec3 egoO,egoR,nlv;attribute vec4 fa,fc;varying vec3 p,n,o;varying vec4 a,c;varying vec2 u;varying float e,ar,sv;uniform vec3 egoV;vec3 nick(vec3 q){vec3 f=vec3(egoR.x,0.,egoR.z);float v=dot(q,f),C=cos(egoR.y),S=sin(egoR.y);return q-f*v-vec3(0.,q.y,0.)+f*(v*C-q.y*S)+vec3(0.,q.y*C+v*S,0.);}
 float am(float j){return j>6.5&&j<9.5||j>10.5&&j<13.5?1.:0.;}
 void main(){vec3 N;figur(position,normal,p,N);{float wh=(fc.a<.5?fc.a:1.-fc.a)*2.125;if(wh>.004)p=wehe(p,wh,zeit);}p+=nlv*nlw_();if(egoA<.5)p+=egoV*arw_();n=N;ar=1.;if(egoA>.5&&ic.z>8.5){/* eigene Beine im Bild */float ob_=ic.z>9.2?4.5:2.5;/* Im Liegen auch die Brust, sonst schaut man in den Koerper hinein */ar=(jw.x>13.5||jw.x<ob_?1.:0.)*jw.z/255.+(jw.y>13.5||jw.y<ob_?1.:0.)*(1.-jw.z/255.);}else if(egoA>.5){ar=am(jw.x)*jw.z/255.+am(jw.y)*(1.-jw.z/255.);/* Schulterschmuck (Hoerner, Stacheln, Platten) steht sonst mitten im Bild */ar*=1.-step(abs(position.x),.38)*step(1.505,position.y);p=nick(p-egoO)+egoO;{float C=cos(egoR.y),S=sin(egoR.y);p+=vec3(egoR.z,0.,-egoR.x)*egoV.x+vec3(-S*egoR.x,C,-S*egoR.z)*egoV.y+vec3(C*egoR.x,S,C*egoR.z)*egoV.z;}n=nick(N);}a=fa;c=fc;u=uv;o=position;sv=jw.w;e=ic.x;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:LICHT+SEU_+`uniform sampler2D bild;uniform float studio,blu;varying vec3 p,n,o;varying vec4 a,c;varying vec2 u;varying float e,ar,sv;void main(){if(ar<.62)discard;float ty=a.z*255.,tz=floor(ty/16.+.03);ty-=16.*tz;vec4 b=texture2D(bild,u,-.7);if(c.a<.5&&ty>3.5&&ty<4.5&&b.a<.42)discard;vec3 f=c.a>.5?c.rgb:b.rgb;f*=f;float bl_=0.;if(blu>.01){float s_=.99-blu*.36;bl_=smoothstep(s_,s_+.05,ns(o.xy*11.+o.z*7.)*.70+ns(o.zy*43.+o.x*15.)*.42);f=mix(f,vec3(.21,.006,.005)*(.7+.6*ns(o.xz*40.)),bl_*.94);}
 vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.),v=normalize(cameraPosition-p),X=dFdx(p),Y=dFdy(p);float w=max(length(X),length(Y)),nah=1.-smoothstep(.0012,.0045,w),gl=mix(a.x,.78,bl_),me=a.y*(1.-bl_);vec3 se_=vec3(0.);if(tz>.5){float dk=step(8.,mod(sv+.1,32.)),hw=floor((sv+.1)/32.)*.7854;if(dk>.5)f=mix(vec3(dot(f,vec3(.3,.5,.2))),f,.55)*.30;se_=seuche_(tz,o,f,gl,me)*(1.-bl_*.7);if(hw>.1)se_=ton_h(se_,hw);}
 float h=c.a>.5||ty>4.5?0.:dot(b.rgb,vec3(.33))*.010;vec3 q=o*260.;
 if(ty>.5&&ty<1.5)h+=nah*.00022*(sin(q.x+q.z)*sin(q.y*1.6));else if(ty<2.5&&ty>1.5)h+=nah*.0011*abs(sin((o.x+o.z)*330.+sin(o.y*520.)*.7));else if(ty>2.5&&ty<3.5)h+=nah*.0011*ns(o.xy*170.+o.z*110.);
 vec3 R1=cross(Y,N),R2=cross(N,X);float D=dot(X,R1);vec3 g=sign(D)*(dFdx(h)*R1+dFdy(h)*R2);N=normalize(abs(D)*N-g*.9);
 float sh=mix(9.,90.,gl*gl),sp=mix(.015,.42,gl*gl);if(ty<.5&&me<.1&&c.a<.5&&gl<.2)sp=.035;
 vec3 L=lichter(p,N,v,sh,0.,vec3(1.),1.),R=lichter(p,normalize(reflect(-v,N)+vec3(0.,.3,0.)),v,mix(6.,22.,gl),0.,vec3(1.),1.);float fr=pow(1.-max(0.,dot(N,v)),4.);
 vec3 al=f*(1.-me*.55)*.62,k=al*(1.35*L+.05)+R*(sp+fr*(.05+gl*.4))*mix(vec3(1.),f*2.6,me);
 k+=al*studio*(.35+.75*max(0.,dot(N,normalize(vec3(-.45,.55,.8))))+.25*max(0.,dot(N,normalize(vec3(.8,.1,.3)))));
 if(ty>3.5&&ty<4.5)k+=R*f*.55*pow(max(0.,sin(o.y*46.+ns(o.xz*60.)*2.)),3.)*.35;
 k+=rim*.16*fr*(.4+dot(karte(p.xz),vec3(.5)));k+=f*a.w*(2.3+.8*beat)+se_*1.25;k+=(e>0.?vec3(1.1,1.2,1.35):vec3(1.9,.16,.04))*abs(e)*(.05+al*3.+1.9*fr);gl_FragColor=vec4(ton(k),1.);}`});
const umrissV=KNOCHEN+'uniform float dick,zeit;uniform vec4 wind;vec3 wehe(vec3 P,float s,float zt){float g=length(wind.xy),t=wind.z+P.y*5.+wind.w*6.;P.xz+=wind.xy*s*(1.+.25*sin(t*1.7));P+=vec3(sin(t+P.x*6.),.45*cos(t*1.3+P.z*7.),cos(t*.9+P.y*4.))*s*(.028+.055*min(1.2,g*2.4));P.y+=g*s*.22;return P;}uniform vec2 ver;uniform vec3 nlv,egoV;attribute vec4 glatt,fc;void main(){vec3 P,N;figur(position,glatt.xyz,P,N);{float wh=(fc.a<.5?fc.a:1.-fc.a)*2.125;if(wh>.004)P=wehe(P,wh,zeit);}P+=nlv*nlw_();P+=egoV*arw_();vec4 q=projectionMatrix*viewMatrix*vec4(P,1.),w=projectionMatrix*viewMatrix*vec4(P+normalize(N)*.1,1.);vec2 d=w.xy/w.w-q.xy/q.w;d*=vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.);float l=length(d);if(dick>0.&&l>1e-6)q.xy+=d/l*vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.)*dick*q.w;q.xy+=ver*vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.)*q.w;gl_Position=ip.w<.01?vec4(2.,2.,2.,1.):q;}';
const STZ={depthTest:false,depthWrite:false,stencilWrite:true,stencilRef:1,side:T.DoubleSide,transparent:true};
function spielerFig(i,kl){const WI={value:new T.Vector4(0,0,0,i)},NL={value:new T.Vector3()},EV=i?{value:new T.Vector3()}:EU.egoV;const o=figur('held',2,'hoch'),mm=new T.ShaderMaterial({uniforms:{nlv:NL,egoV:EV,wind:WI,zeit:U.zeit,knochen:U.knochen,ragT:U.ragT,dick:{value:0},ver:{value:new T.Vector2()}},...STZ,vertexShader:umrissV,fragmentShader:'void main(){gl_FragColor=vec4(0.);}',colorWrite:false,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp}),um=new T.ShaderMaterial({uniforms:{nlv:NL,egoV:EV,wind:WI,zeit:U.zeit,knochen:U.knochen,ragT:U.ragT,dick:{value:.007},ver:{value:new T.Vector2()},f:{value:new T.Vector3(1,1,1)}},...STZ,vertexShader:umrissV,fragmentShader:'uniform vec3 f;void main(){gl_FragColor=vec4(pow(f,vec3(.4545)),1.);}',stencilFunc:T.NotEqualStencilFunc}),K0=o.netze[0];o.nl=NL.value;const mat=new T.ShaderMaterial({uniforms:{...U,nlv:NL,wind:WI,bild:{value:null},blu:o.blu={value:0},...(i?{egoA:{value:0},egoO:{value:new T.Vector3()},egoR:{value:new T.Vector3()}}:EU)},side:T.DoubleSide,vertexShader:figP.vertexShader,fragmentShader:figP.fragmentShader});K0.material=mat;const tx=new T.DataTexture(new Uint8Array(4),1,1,T.RGBAFormat);tx.magFilter=T.LinearFilter;tx.flipY=false;tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;tx.anisotropy=4;mat.uniforms.bild.value=tx;let soll='';const lieg=Array.from({length:8},(_,i)=>{const m=um.clone(),w=i*Math.PI/4;m.uniforms={nlv:NL,egoV:EV,wind:WI,zeit:U.zeit,knochen:U.knochen,ragT:U.ragT,dick:{value:0},ver:{value:new T.Vector2(Math.cos(w)*.0062,Math.sin(w)*.0062)},f:um.uniforms.f};m.liegt=1;m.grade=i%2===0;return m});if(!kl)for(const[m,ro]of[[mm,8],[um,9],...lieg.map(m=>[m,9])]){const q=new T.Mesh(K0.geometry,m);q.frustumCulled=false;q.renderOrder=ro;q.umriss=1;S.add(q);o.netze.push(q)}
 o.wind=(x,z,dt)=>{/* Stoff haengt der Bewegung hinterher */const v=WI.value,k=Math.min(1,dt*4.5),q=Math.hypot(x,z),g=Math.min(1,q/6);v.x=lerp(v.x,-x/(q||1)*g*.42,k);v.y=lerp(v.y,-z/(q||1)*g*.42,k);/* Die Welle laeuft gleichmaessig weiter. Frueher stand hier Zeit mal Tempo: Jede kleine Tempoaenderung liess den Stoff springen, das sah nach Zittern aus */v.z=(v.z+dt*(3.2+3*Math.hypot(v.x,v.y)))%62.83185};o.um=um;o.ou='';o.zieh=ou=>{if(o.ou===ou||soll===ou)return;soll=ou;LB.hol(ou,kl||(HANDY?2:0),i===0?1:0).then(e=>{if(soll!==ou)return;o.an_(ou,e);e.rest?.then(()=>{if(o.ou===ou)o.rest_(e)},()=>{if(soll===ou&&o.ou===ou){soll='';o.ou=''}})}).catch(()=>{if(soll===ou)soll=''})};o.an_=(ou,e)=>{o.ou=ou;/* Neue Groesse heisst neue Textur auf der Karte */if(tx.image.width!==e.gr)tx.dispose();tx.image={data:e.px,width:e.gr,height:e.gr};tx.needsUpdate=true;{const n=e.fein;o.rz=n.rz;o.hx=n.hx;o.si=n.satz}const bau=(n,I)=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.BufferAttribute(n.P,3));g.setAttribute('normal',new T.BufferAttribute(n.N,4,true));g.setAttribute('jw',new T.BufferAttribute(n.W,4));g.setAttribute('uv',new T.BufferAttribute(n.U,2,true));g.setAttribute('fa',new T.BufferAttribute(n.A,4,true));g.setAttribute('fc',new T.BufferAttribute(n.C,4,true));if(n.G)g.setAttribute('glatt',new T.BufferAttribute(n.G,4,true));g.setIndex(new T.BufferAttribute(I,1));for(const k of['ip','ia','ic','ie'])g.setAttribute(k,K0.geometry.getAttribute(k));g.instanceCount=0;o.z=(2+n.satz)*FJ.zeilen;return g},A=bau(e.fein,e.fein.I),B_=kl||!e.grob?A:bau(e.grob,e.grob.I),C_=kl||!e.grob?A:bau(e.fein,e.liegt),alt=new Set(o.netze.map(q=>q.geometry));for(const q of o.netze)q.geometry=q===o.sch||q.umriss&&!q.material.liegt?B_:/* Umrisse von Liegenden: duennes Netz, spart je Figur bis zu 150.000 Dreiecke */q.umriss?C_:A;o.A=A;o.B=B_;o.C=C_;/* zweiter Schritt: einfaches Netz fuer Schatten und Umrisse nachreichen */o.rest_=e=>{const B=bau(e.grob,e.grob.I),C=bau(e.fein,e.liegt);for(const q of o.netze)q.geometry=q===o.sch||q.umriss&&!q.material.liegt?B:q.umriss?C:A;o.B=B;o.C=C};for(const g of alt)if(o.gebaut){for(const k of['ip','ia','ic','ie'])g.deleteAttribute(k);g.dispose()}o.gebaut=1};
 const los=o.los;o.los=()=>{if(!o.gebaut)o.n=0;else K0.geometry=modus==='start'||EGO()?o.A:o.C;los();if(o.gebaut&&!kl)o.netze.find(q=>q.material===mm).geometry=o.liegt?o.C:o.B;for(const q of o.netze)if(q.umriss)q.visible=o.n>0&&modus!=='start'&&(q.material===mm||!!q.material.liegt===!!o.liegt&&(!o.liegt||stufe>2||q.material.grade))};return o}
// Wo ist der Mund? Aus der Kopfstellung der gerade laufenden Bewegung, damit die Kippe wirklich zwischen den Lippen steckt
const h2f=v=>{const s=v&32768?-1:1,e=v>>10&31,m=v&1023;return e?s*2**(e-15)*(1+m/1024):s*2**-14*(m/1024)},SPH=new Uint16Array(SPB);
function mund(x,z,w,ou,an='steh',ph=0,g=1.14){const si=ou?.[0]==='1'?1:0,i=GJ.info[si?'w':'m'],[a0,n]=FJ.anim[an],f=((Math.floor(ph*n)%n)+n)%n,r=((si*FJ.zeilen+a0+f)*60+5*3)*4,M=k=>h2f(SPH[r+k]),p=[.010,i.auge-(si?.067:.073),si?.152:.163],q=[0,1,2].map(k=>M(k*4)*p[0]+M(k*4+1)*p[1]+M(k*4+2)*p[2]+M(k*4+3)),S_=Math.sin(w),C_=Math.cos(w);return{x:x+(q[2]*S_+q[0]*C_)*g,y:q[1]*g,z:z+(q[2]*C_-q[0]*S_)*g}}
// Wer am Boden liegt, liegt im Raum und nicht in der Wand: nimmt die naechste Richtung, in der der ganze Koerper Platz hat
const liegDr=(x,z,dr)=>{if(s.art!=='zombie'||!s.deckung)return dr;const platz=w=>{for(const l of[-.95,-.6,.5,.9]){const X=x+Math.sin(w)*l,Z=z+Math.cos(w)*l;for(const k of s.deckung)if(k.wand&&Math.abs(X-k.x)<k.w/2+.5&&Math.abs(Z-k.z)<k.d/2+.5&&K_.drin_(k,X,Z,.16))return false}return true};for(const o of[0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.4,-2.4,3.14])if(platz(dr+o))return dr+o;return dr};
// Weggesteckte Waffen: Lage von Ruecken (Knochen 3) und rechtem Oberschenkel (17) aus der gerade laufenden Bewegung
const KM_=new T.Matrix4(),KM2=new T.Matrix4(),KM3=new T.Matrix4(),KMe=new T.Euler();
const wV=new T.Vector3(),wM=new T.Matrix4(),KM4=new T.Matrix4(),hubZ=z=>{const r=z*240+4;return h2f(ZA_[r+1])*.98+h2f(ZA_[r+3])-.98};
// Mitschwingen des Oberkoerpers fuer alles, was die Figur traegt (gleiche Rechnung wie in KNOCHEN)
function schwingM(F,M){const[,,,gr,,an,ph,an2,ph2,,,,g]=F.lz;if(!g)return M;const[a,b,c]=Gg.schwung(g.p,g.a),wx=a+.10*g.a,py=1.02*gr,hu=(lerp(hubZ(zeile_(F.z,an,ph)),hubZ(zeile_(F.z,g.an,g.ph)),g.w)-hubZ(zeile_(F.z,an2,ph2)))*gr;KM4.set(1,-c,b,c*py,c,1,-wx,hu,-b,wx,1,-wx*py,0,0,0,1);return M.premultiply(KM4)}
function knochenM(F,b,ob){const[x,y,z,gr,dr,an,ph,an2,ph2,tw,neig,halt,g]=F.lz;if(F.lz.re>=0){const o=F.lz.re*240+b*12,B=Rag.bild;KM_.set(B[o],B[o+1],B[o+2],B[o+3],B[o+4],B[o+5],B[o+6],B[o+7],B[o+8],B[o+9],B[o+10],B[o+11],0,0,0,1);KM_.premultiply(KM2.makeScale(gr,gr,gr));KM2.makeRotationY(dr).setPosition(x,y,z);return KM2.multiply(KM_)}const oben=ob&&an2&&tw!==null,E=oben?an2:an,p=oben?ph2:ph,lies=(r,M)=>{r=r*240+b*12;const m=k=>h2f(ZA_[r+k]);return M.set(m(0),m(1),m(2),m(3),m(4),m(5),m(6),m(7),m(8),m(9),m(10),m(11),0,0,0,1)};
 lies(halt&&!oben?F.z+FJ.anim[an][0]+Math.floor(clamp(p,0,1)*(FJ.anim[an][1]-1)):zeile_(F.z,E,p),KM_);if(g&&!oben&&g.w>.005){lies(zeile_(F.z,g.an,g.ph),KM2);for(let i=0;i<16;i++)KM_.elements[i]=lerp(KM_.elements[i],KM2.elements[i],g.w)}
 KM_.premultiply(KM2.makeScale(gr,gr,gr));if(oben)schwingM(F,KM_);KM2.makeRotationFromEuler(KMe.set(neig||0,dr+(oben?tw:0),0,'YXZ'));KM2.setPosition(x,y,z);return KM2.multiply(KM_)}
// l: Kennungen der Waffen, die nicht in der Hand sind. dazu(id, Matrix, Skin, Stufe)
function weggesteckt(F,l,dazu,holster){if(!F?.lz)return;const h=F.si?-.095:0;let n=0,p=0;for(const[id,sk,up]of l){if(Wa.istPistole(id)){if(p++)continue;const M=knochenM(F,17,0),k=GJ.gg*.92;KM3.makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,-1,0));KM3.scale(new T.Vector3(k,k,k));KM3.setPosition(-(F.hx||.17)-.022,.90+h*.8,.012);dazu(id,M.clone().multiply(KM3),sk,up);holster(M.clone().multiply(new T.Matrix4().makeTranslation(-(F.hx||.17)-.022,.845+h*.8,.012)));continue}
 if(n>1)continue;const s_=n?-1:1,w=.40*s_,a=Mod.spitze(id),b=Mod.hinten(id),k=Math.min(GJ.gg*1.02,1.0/(a-b)),c=(a+b)/2*k,d=[Math.sin(w),Math.cos(w)];KM3.makeBasis(new T.Vector3(0,0,-s_),new T.Vector3(-d[1]*s_,d[0]*s_,0),new T.Vector3(d[0],d[1],0));KM3.scale(new T.Vector3(k,k,k));KM3.setPosition(-d[0]*c,1.30+h-d[1]*c,(F.rz||-.13)-.030-n*.055);dazu(id,knochenM(F,3,1).clone().multiply(KM3),sk,up);n++}}
// Aus der Kamera von oben braucht eine Figur keine 15.000 Dreiecke. Im Spiel laeuft eine Fassung mit rund einem Viertel, im Menue und in der Ego-Ansicht die volle
let MS_=null;
try{const m=await import('./lib/meshopt_simplifier.js');await m.MeshoptSimplifier.ready;if(m.MeshoptSimplifier.supported)MS_=m.MeshoptSimplifier}catch{}
function schlank(g,teil,fehler){if(!MS_||!g.index)return g;try{const I=new Uint32Array(g.index.array),P=g.attributes.position.array,[n]=MS_.simplify(I,P,3,Math.floor(I.length*teil/3)*3,fehler,[]);if(n.length>=I.length*.92)return g;const q=new T.InstancedBufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(new T.BufferAttribute(P.length/3<65536?new Uint16Array(n):n,1));q.instanceCount=0;return q}catch{return g}}
const SPF=[0,1,2,3].map(i=>spielerFig(i));
{const e=await LB.hol(Look.start,HANDY?2:0);SPF.forEach(o=>o.an_(Look.start,e))}
FIG.held=SPF[0];
for(let i=1;i<4;i++)FIG['sp'+i]=SPF[i];
/* Ab dem fuenften Spieler kommen Figuren erst dazu, wenn sie gebraucht werden. Am Handy die schlanken */
const SPn=i=>{if(!SPF[i]&&i===SPF.length&&i<8){const F=spielerFig(i,HANDY?1:0);SPF.push(F);FIG['sp'+i]=F}return SPF[i]};
FIG.dj=figur('dj',1,'mittel',false);
const ZFIG=[['punk','raver','punkin','za','zf','zg'],['zk1','zk2','za','ze','zf','zb'],['zm1','zm2','zb','zm1','zd','zc'],['zu1','zp1','zc','zd','ze','zf','za'],['za','zb','zc','ze','zf','zg','zd'],['zb','zp1','za','zc','zb','zd'],['zh','zg','ze','zh','za','zf']],ARTFIG={kriecher:['punk','raver','punkin'],flitzer:['flitz'],werfer:['werferin'],box:['box'],brocken:['anzug'],swat:['swat'],bombe:['bombe'],laser:['laser'],zombie:['punk','raver','punkin','anzug','werferin'],zfett:['zd'],zkrabb:['zb','zf','za'],zspuck:['laser'],zknall:['bombe'],zpanzer:['za'],zschrei:['zg'],zgreif:['zc','ze'],zspiegl:['zh'],zstrom:['zc'],zkleb:['zd'],zdieb:['zb'],zpuppe:['zh'],zdeck:['zc'],zei:['zc'],zspalt:['zd'],zschat:['zb'],zheil:['zh'],zramm:['zd'],zmagn:['zd'],zweck:['zh']},ZPFIG=[['za','zf'],['zk1','zk2'],['zm1','zm2'],['zu1','zp1'],['za','ze'],['zp1','zb'],['zh','zg']];
// Publikum hinter den Absperrungen, tanzt auf den Schlag
const PUB=['punk','punkin','raver','flitz','werferin'].map(m=>({f:figur(m,26,'tief',false),l:[]}));
{let i=0;const P=(x,z,d)=>PUB[i++%5].l.push({x,z,d,g:.93+rnd()*.12,a:['faust','arme','stampf','faust','arme'][Math.floor(rnd()*5)],p:rnd()<.8?Math.floor(rnd()*2)*.5+rnd()*.05:rnd()});
 for(const a of[-1,1])for(let k=0;k<44;k++)P(a*(12.15+(k%3)*.72+rnd()*.3),-14.2+k*.66+rnd()*.4,-a*(1.1+rnd()*.9)+(rnd()-.5)*.5);for(let k=0;k<30;k++)P(-9.4+k*.65+rnd()*.3,-16.2-(k%2)*.7-rnd()*.2,Math.PI+(rnd()-.5)*.8)}
const hsh=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)},tmp=new T.Vector3();
let rotor=0;
const HALLE={m:null};
U.isoH={value:0};
// ================= Halle: Waende, LED-Wand, Leuchtroehren, dazu die Requisiten
{const l=[],K1=(w,h,d,x,y,q,art,a=rnd())=>{const g=new T.BoxGeometry(w,h,d).toNonIndexed(),n=g.attributes.position.count,uv=g.attributes.uv.array,f=new Float32Array(n*3);for(let i=0;i<n;i++){f[i*3]=uv[i*2];f[i*3+1]=uv[i*2+1];f[i*3+2]=a}g.translate(x,y,q);g.deleteAttribute('uv');g.setAttribute('farbe',new T.BufferAttribute(f,3));g.setAttribute('glut',new T.BufferAttribute(new Float32Array(n).fill(art),1));l.push(g);return g};
 K1(34,11,1,0,5.5,-20.4,0);for(const a of[-1,1]){K1(1,8,44,a*15.3,4,0,0);for(let i=0;i<9;i++){K1(.7,8,.8,a*14.7,4,-16+i*4.2,0);K1(.09,2.9,.09,a*14.28,3.3,-13.9+i*4.2,3,i+a*9)}}
 K1(11.5,5,.3,0,5,-19.7,1);K1(12,.7,2.4,0,.35,-18.6,2);for(let i=0;i<8;i++)K1(1.3,.05,.04,-5.3+i*1.51,.6,-17.38,3,i);
 const m=new T.Mesh(eins(l),new T.ShaderMaterial({uniforms:U,vertexShader:'attribute vec3 farbe;attribute float glut;uniform float isoH;varying vec3 p,n,f;varying float g;void main(){p=position;if(isoH>.5&&p.x>14.)p.y=min(p.y,.6);n=normal;f=farbe;g=glut;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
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
 gl_FragColor=vec4(ton(c),1.);}`}));m.frustumCulled=false;m.renderOrder=.5;S.add(m);HALLE.m=m}
for(const[n,c,q]of[['saeule',6,1],['fass',8,1],['box',8,1],['auto',6,1],['gitter',40,0],['turm',4,0],['case',8,1],['case2',8,1],['kisten',14,1],['truss',20,0],['pult',1,0],['kanal',14,0],['kopf',14,0]])objekt(n,c,!!q);
for(const[x,z]of L.SAEULEN)stell('saeule',x,0,z,0,1,2);
for(const a of[-1,1]){for(let i=0;i<13;i++)stell('gitter',a*11.62+(rnd()-.5)*.05,0,-14.2+i*2.3,(rnd()-.5)*.035);for(let i=0;i<9;i++)stell('kanal',a*14.35,6.6,-16+i*4.2);for(let i=0;i<2;i++)stell('turm',a*(7+i*2.02),0,-18.9,a*-.12)}
for(let i=0;i<10;i++)stell('gitter',-10.4+i*2.3,0,-15.62,Math.PI/2+(rnd()-.5)*.03);
for(const[n,x,z,r]of[['case2',-14.05,-9.8,1.5],['case',14.05,-5.9,-1.6],['kisten',-14.0,2.6,.3],['case',-14.1,3.9,1.62],['case2',14.05,6.8,-1.5],['kisten',13.95,8,2],['case',-14.05,11.2,1.55],['case2',14.05,12.1,-1.62]])stell(n,x,0,z,r);
stell('pult',0,.7,-17.9);
for(let i=0;i<9;i++){stell('truss',-12+i*3,7.6,-17.2);if(i<8)stell('kopf',-10.5+i*3,7.0,-17)}
for(const n of['fass','box','auto'])OBJ[n].dyn=1;
// Texturen je Club
const TL=new T.TextureLoader();
const QUAD=new T.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3);
// Die Bilder fuer Flecken, Rauch und Funken sind am Rand leer. Statt eines vollen Vierecks wird nur das Achteck gezeichnet, in dem etwas zu sehen ist: gleiche Optik, etwa halbe Flaeche.
// HUD_/HUF_: je Bild acht Abstaende vom Mittelpunkt, einer je 45 Grad (aus deko.png und fx.png ausgemessen)
const ACHT=new T.BufferAttribute(new Float32Array(Array.from({length:24},(_,i)=>i%3?0:i/3)),3),HUD_=hu_([.687,.658,.64,.856,.857,.675,.75,.522,.494,.354,.349,.421,.605,.772,.841,.711,.798,.833,.872,.733,.616,.786,.762,.833,.648,.889,.888,.861,.884,.716,.463,.374,.994,.853,.321,.836,.955,.747,.313,.831,.51,.513,.762,.652,.632,.833,.66,.463,.77,.767,.754,.778,.758,.792,.746,.736,.916,.886,.908,.803,.668,.953,1,.828,.609,1.026,.892,1.101,.774,.644,.79,.889,.282,.574,.766,.942,.805,.683,.731,.366,.798,.811,.565,.875,.908,.909,.935,.789,.766,.719,.64,.719,.794,.672,.66,.736,.817,.819,.817,.819,.817,.819,.817,.819,.439,1.009,1,.987,.439,.998,.994,.978,.916,1.131,.908,.992,.9,1.204,.896,1.098,.857,.945,.727,.928,.865,.9,.924,.97]),HUF_=hu_([.9,.901,.9,.901,.9,.901,.9,.901,1,.846,.283,.802,1,.802,.283,.846,.9,1.012,1,1.001,1,1.012,1,.984,1,.973,1,.99,1,1.001,1,.995,1,.995,.963,1.006,.932,1.017,.994,1.012,1,.995,.955,.951,.971,1.012,1,1.006,1,.802,1,.802,1,.802,1,.802,.94,.94,.932,.94,.932,.951,.932,.945,.604,.603,.549,.36,.291,.365,.424,.454,.682,.713,.619,.597,.658,.564,.643,.807,.744,.686,.799,.852,.807,.724,.775,.84,.869,.785,1,.912,.869,.874,.94,.929,.869,.763,.971,.918,.979,.929,.971,1.001,.815,.885,1,.934,.908,.968,.955,.979,.854,.829,1,.973,1,1.012,1,1.017,.893,.84,1,.945,1,.962,.994,.99]);
// ================= Lichtkarte: ein Zeichenaufruf fuer alle kleinen Lichter
const LI=paket(230,['a','b']),LS=new T.Scene(),liM=new T.Mesh(LI.g,new T.ShaderMaterial({uniforms:{lmo:U.lmo},transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,
 vertexShader:'uniform vec3 lmo;attribute vec4 a,b;varying vec2 q;varying vec4 s,c;void main(){s=a;c=b;if(a.z>500.){q=a.xy+position.xy*(a.z-1000.+b.w);}else{vec2 d=a.zw-a.xy;float l=length(d);vec2 u=l>.001?d/l:vec2(1.,0.),n=vec2(-u.y,u.x);q=(a.xy+a.zw)*.5+u*position.x*(l*.5+b.w)+n*position.y*b.w;}gl_Position=vec4((q-lmo.xy)*lmo.z*2.,0.,1.);}',
 fragmentShader:`varying vec2 q;varying vec4 s,c;void main(){vec2 e=q-s.xy;float x;if(s.z>500.)x=abs(length(e)-s.z+1000.)/c.w;else{vec2 d=s.zw-s.xy;x=length(e-d*clamp(dot(e,d)/max(dot(d,d),1e-5),0.,1.))/c.w;}x*=x;float w=max(0.,1.-x);gl_FragColor=vec4(c.rgb*w*w/(1.+4.5*x)*${(1.7/KS).toFixed(4)},1.);}`}));
liM.frustumCulled=false;
LS.add(liM);
// ================= Lichtstrahlen: je Strahl ein weiches Rechteck zwischen Lampe und Boden
const SG=paket(64,['a','b','c']),sgM=new T.Mesh(SG.g,new T.ShaderMaterial({uniforms:{zeit:U.zeit,rausch:U.rausch},transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'attribute vec4 a,b,c;varying vec2 u;varying vec4 f;varying vec3 w;void main(){float t=position.y*.5+.5;vec3 P=mix(a.xyz,b.xyz,t);w=P;vec4 A=viewMatrix*vec4(a.xyz,1.),B=viewMatrix*vec4(b.xyz,1.),V=mix(A,B,t);vec2 d=normalize(B.xy/B.z-A.xy/A.z+1e-5);V.xy+=vec2(-d.y,d.x)*position.x*mix(a.w,b.w,t);u=vec2(position.x,t);f=c;gl_Position=projectionMatrix*V;}',
fragmentShader:'uniform sampler2D rausch;uniform float zeit;varying vec2 u;varying vec4 f;varying vec3 w;void main(){float x=abs(u.x),d=exp(-x*x*4.2)*(1.-x*x),n=.45+1.1*texture2D(rausch,(w.xz*.7+vec2(w.y*.9-zeit*.5,zeit*.25)+u.x)/22.).r;gl_FragColor=vec4(f.rgb*f.a*d*n*(1.15/(1.+7.*u.y)+.05)*smoothstep(0.,.02,u.y)*smoothstep(1.,.62,u.y),1.);}'}));
sgM.frustumCulled=false;
sgM.renderOrder=6;
S.add(sgM);
try{Object.assign(gr_,JSON.parse(localStorage.getItem('sr-grafik')||'{}'))}catch{}
if(!gr_.f60){gr_.f60=1;gr_.fpsm=60}
if(gr_.akkua===undefined)gr_.akkua=HANDY?1:0;
if(!gr_.fps1){gr_.fps1=1;gr_.fps=1}
if(!gr_.spieg1){gr_.spieg1=1;gr_.spieg=1}
// Bis 0.83 war der Regler je Stufe anders geeicht: alte Werte einmal umrechnen
if(!gr_.res3){gr_.res3=1;delete gr_.res}
/* alte, umgerechnete Werte (z. B. 28 %) verwerfen */
if(gr_.res){const l=Object.values(gr_.res).filter(v=>v>=10&&v<=200);if(l.length)gr_.resF=l[l.length-1];delete gr_.res}
/* ein Wert fuer alle Grafikstufen */
if(!gr_.res4){gr_.res4=1;delete gr_.resF;try{localStorage.setItem('sr-grafik',JSON.stringify(gr_))}catch{}}
// ================= Teilchen: die Grafikkarte rechnet alles aus Startwerten, der Prozessor schreibt nur neue dazu
const FXT=new T.TextureLoader().load('texturen/fx.png');
FXT.flipY=false;
const TIEF_={wt:{value:null},wp:{value:new T.Vector4()}},WS=new T.Scene();
const TW=teilchen(360,5,1),TP=teilchen(1300,5),TS=teilchen(180,4);
TP.ende(1300);
TW.ende(360);
// ================= Zeichen am Boden: Ringe, Warnflaechen, Linien, Bogen
const FL=paket(150,['a','b','c']);
const flM=new T.Mesh(FL.g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:'attribute vec4 a,b,c;varying vec2 q,w;varying vec4 f,g;void main(){float s=sin(c.y),k=cos(c.y);vec2 o=vec2(position.x*a.z,position.y*a.w);w=a.xy+vec2(o.x*k+o.y*s,o.y*k-o.x*s);q=position.xy;f=b;g=vec4(c.x,c.z,a.z,a.w);gl_Position=projectionMatrix*viewMatrix*vec4(w.x,.025,w.y,1.);}',
fragmentShader:`uniform sampler2D rausch;uniform float zeit;varying vec2 q,w;varying vec4 f,g;float ns(vec2 p){return texture2D(rausch,p/64.).r;}void main(){float t=g.x,m=g.y,r=length(q),n=ns(w*3.+zeit*3.);vec3 c=vec3(0.);float a=0.;
 if(t<.5){float k=m*(.96+.05*n),x=(r-k)*g.z;c=f.rgb*f.a*(smoothstep(.10,.055,abs(x))*.95+exp(-abs(x)*13.)*.35+(x<0.?exp(x*2.4)*.09*(.4+n):0.))*step(r,1.);}
 else if(t<1.5){if(r>1.)discard;float k=smoothstep(m,m-.02,r);c=vec3(1.5,.10,.03)*(smoothstep(.93,.965,r)+k*.20*(.6+.8*n)+.04+smoothstep(.03,.0,abs(r-m))*.6);a=.25*k;}
 else if(t>12.5){vec2 d=abs(q);float b=max(smoothstep(.10,.03,(1.-d.x)*g.z),smoothstep(.10,.03,(1.-d.y)*g.w));c=f.rgb*f.a*(b*.9+.10*(1.-.5*r));}
 else if(t>11.5){float y=q.y*g.w,v=fract((y*m+abs(q.x)*.42)*1.5-zeit*.9),e=smoothstep(1.,.45,abs(q.y));c=f.rgb*f.a*e*(smoothstep(.10,.02,abs(abs(q.x)-.92)*g.z)*.9+(abs(q.x)<.70?smoothstep(.0,.12,v)*smoothstep(.34,.20,v)*.75:0.)+.07);}
 else if(t>10.5){if(r>1.)discard;float k=smoothstep(m,m-.02,r);c=f.rgb*(smoothstep(.925,.965,r)*1.1+k*.22*(.6+.8*n)+.05+smoothstep(.03,.0,abs(r-m))*.7);a=.25*k;}
 else if(t<2.5){float x=abs(r-m)*g.z;c=vec3(2.4,.45,.10)*(smoothstep(.22,.05,x)*(.5+.8*n)+exp(-x*3.2)*.22)*step(r,1.);}
 else if(t<3.5){float x=abs(q.y);c=f.rgb*f.a*(exp(-x*6.)*.3+smoothstep(.17,.10,x))*smoothstep(1.,.96,abs(q.x));}
 else if(t<4.5){float d=smoothstep(1.,.25,r+(n-.5)*.7);c=vec3(1.9,.5,.08)*d*(.35+.9*n)*f.a;a=d*.5*f.a;}
 else if(t<5.5){float x=abs(r-m)*g.z;c=f.rgb*f.a*smoothstep(.05,.015,x);}
 else if(t>6.5){float b=atan(q.x,q.y)/6.2832+.5,x=abs(r-.9)*g.z;c=f.rgb*f.a*(smoothstep(.09,.05,x)*(b<m?1.:.18)+(r<.9?.05+.05*n:0.)*step(r,1.));}
 else{float b=atan(q.x,q.y),x=(r-.82)*g.z;float d=smoothstep(1.0,.45,abs(b))*(smoothstep(.12,.06,abs(x))*.8+exp(-abs(x)*11.)*.4+(x<0.?exp(x*2.6)*.2*(.4+n):0.));c=f.rgb*f.a*d;}
 gl_FragColor=vec4(c,a);}`}));
flM.frustumCulled=false;
flM.renderOrder=2;
S.add(flM);
// Fadenkreuz: gleiche Zeichen, aber auf Hoehe der Waffe und immer obenauf
const FO=paket(12,['a','b','c']),foM=new T.Mesh(FO.g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:flM.material.vertexShader.replace('.025','1.15'),fragmentShader:flM.material.fragmentShader}));
foM.frustumCulled=false;
foM.renderOrder=9;
S.add(foM);
const bA=new Float32Array(BV*8),bB=new T.InterleavedBuffer(bA,8).setUsage(T.DynamicDrawUsage),bg=new T.BufferGeometry();
{const i=[];for(let k=0;k<BV/4;k++)i.push(k*4,k*4+1,k*4+2,k*4+1,k*4+3,k*4+2);bg.setIndex(i)}
bg.setAttribute('position',new T.InterleavedBufferAttribute(bB,3,0));
bg.setAttribute('fa',new T.InterleavedBufferAttribute(bB,4,3));
bg.setAttribute('u',new T.InterleavedBufferAttribute(bB,1,7));
const blitzM=new T.Mesh(bg,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'attribute vec4 fa;attribute float u;varying vec4 f;varying float x;void main(){f=fa;x=u;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'varying vec4 f;varying float x;void main(){float a=abs(x);gl_FragColor=vec4((f.rgb*max(0.,exp(-a*7.)*.42-.004)+(f.rgb*.7+.8)*smoothstep(.135,.075,a)*1.35)*f.a,1.);}',side:2}));
blitzM.frustumCulled=false;
S.add(blitzM);
const bd=new T.Vector3(),bs=new T.Vector3(),bv=new T.Vector3();
const FLUG=Array.from({length:70},()=>({an:false,x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,d:1,t:0,l:1,v:60,w:.1,f:WG_})),MF=Array.from({length:16},()=>({an:false,x:0,y:0,z:0,w:0,l:1,b:1,f:WG_,t:0,m:.07}));
const platten=inst(eins([rohr(.42,.05,'#15131c',0,0,0,0,22),rohr(.13,.06,'#8fe8ff',0,.002,0,1.1,14),F(new T.TorusGeometry(.32,.012,4,22).rotateX(Math.PI/2).translate(0,.03,0),'#8a93c4',.5)]),koerper(),16),saegen=inst(eins([rohr(.62,.05,'#8d929c',0,0,0,0,18),rohr(.26,.07,'#ff7a1f',0,.002,0,1.6,14),...Array.from({length:12},(_,i)=>F(new T.ConeGeometry(.13,.3,3).rotateZ(-Math.PI/2).scale(1,.25,1).translate(.72,0,.05).rotateY(i/12*TAU),'#c4c9d4'))]),koerper(),12),rak=inst(eins([rohr(.09,.4,'#e8e6f2',0,0,0,.15,8,Math.PI/2),F(new T.ConeGeometry(.1,.22,8).rotateX(Math.PI/2).translate(0,0,.3),'#ff3b2a',.8),kug(.12,'#ffb02a',0,0,-.25,1,1,1.5,4,7)]),koerper(),20),drohnen=inst(eins([kug(.2,'#d8e0f4',0,0,0,1.2,.7,1.2,.15,12),kug(.09,'#ff2a4a',0,0,.2,1,1,.7,5,8),F(new T.TorusGeometry(.3,.03,6,18).rotateX(Math.PI/2).translate(0,.08,0),'#7deaff',1.6)]),koerper(),7),herzen=inst(eins([rohr(.17,.42,'#1c2a22',0,0,0,0,14),rohr(.175,.12,'#38ff8a',0,.06,0,1.5,14),rohr(.175,.07,'#38ff8a',0,-.10,0,1.5,14),rohr(.07,.08,'#c4c9d4',0,.25,0,0,8)]),koerper(),4),kippen=inst(eins([rohr(.055,.30,'#c9702a',0,-.36,0,.12,10),rohr(.055,.62,'#e9e6df',0,.10,0,.10,10),rohr(.057,.03,'#c9a24a',0,-.20,0,.2,10),rohr(.058,.05,'#5a5552',0,.42,0,0,10),rohr(.052,.07,'#ff5a14',0,.47,0,2.6,10,0,0,.035)]),koerper(),8);
/* Linsen der Visiere: In der Ego-Ansicht zeigt das Okular wirklich, was vor einem liegt, auch ohne anzulegen. Dafuer wird die Bildmitte des letzten Bildes kopiert (koerper.js) */
const LINSE={linT:{value:null},linA:{value:0}};
const waffM=new T.ShaderMaterial({stencilWrite:true,stencilRef:1,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp,uniforms:{...U,nahW:NAHW,eigF:{value:RANDL},hautT:HAUTT,hautS:HAUTS,...LINSE},vertexShader:'attribute vec3 farbe;attribute float feld;varying vec3 p,n,f,o;varying float z;varying vec3 e;void main(){mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(position,1.);p=w.xyz;n=mat3(m)*normal;f=farbe;o=position;z=feld;e=instanceColor;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:LICHT+Mod.SKINGLSL+`uniform sampler2D hautT;uniform float hautS;${Ha.ORTGLSL}
// Bewegte Tarnung: liest nur die fertige Kachel. k = Platz im Bild, 0 ist die eigene Waffe und viermal so gross
void hautL(float k,vec3 o,float z,inout vec3 al,inout float sh,inout float gl,inout vec3 em){if(z>3.5)return;/* Ausserhalb der Kachel wird gespiegelt statt gezogen */vec2 w=clamp(abs(mod(hautOrt(o)+1.,2.)-1.),.006,.994)*hautS;vec4 r=k<.5?vec4(0.,0.,1.,.33203125):vec4(mod(k-1.,2.)*.5,.33203125+floor((k-1.)*.5)*.166015625,.5,.166015625);vec4 c=texture2D(hautT,r.xy+w*r.zw);vec3 f=c.rgb*c.rgb*2.;bool gr=z>1.5&&z<2.5;float g=max(c.a,.16);al=f*(1.-c.a*.8)*(gr?.5:.85);em+=f*g*(gr?.55:1.35);sh=gr?30.:90.;gl=gr?.4:1.1;}
uniform vec3 eigF[8];uniform float nahW;// Overdrive-Tarnungen, eine je Stufe
void stufeT(float u,vec3 o,float z,inout vec3 al,inout float sh,inout float gl,inout vec3 em,float t,float be){vec2 q=o.zy*nahW;float r=o.x*22.;u=u<1.5?3.:u<2.5?1.:u<3.5?2.:u<4.5?5.:4.;if(z>3.5){em*=1.4;return;}
 if(u<1.5){vec2 g=abs(fract(q*34.)-.5),G=abs(fract(q*8.5)-.5);float l=smoothstep(.43,.5,max(g.x,g.y))*.35+smoothstep(.465,.5,max(G.x,G.y)),lauf=smoothstep(.90,1.,sin(q.x*30.-t*3.)*.5+.5);al=vec3(.008,.028,.085);em+=vec3(.10,.62,1.3)*(l*.55+l*lauf*1.6);sh=50.;gl=.6;}
 else if(u<2.5){vec2 c=q*42.+r*.3,f=floor(c),b=vec2(9.);float id=0.;for(int i=-1;i<2;i++)for(int k=-1;k<2;k++){vec2 n=f+vec2(float(i),float(k)),p_=n+vec2(hs(n),hs(n+7.))-c;float d=dot(p_,p_);if(d<b.x){b.y=b.x;b.x=d;id=hs(n+3.);}else if(d<b.y)b.y=d;}float ra=1.-smoothstep(.02,.16,sqrt(b.y)-sqrt(b.x));al=mix(vec3(.05,.008,.12),vec3(.20,.05,.42),id);em+=vec3(.50,.10,1.25)*(ra*.30+pow(id,8.)*(.35+.35*sin(t*2.+id*40.)));sh=130.;gl=1.3;}
 else if(u<3.5){float k=ns(vec2(q.x*46.,q.y*30.+t*.55)+r*.2)*.6+ns(vec2(q.x*110.,q.y*60.+t*.9))*.4,s=smoothstep(.46,.56,k),bl=smoothstep(.72,.80,ns(q*150.+vec2(0.,t*2.)));al=mix(vec3(.016,.02,.014),vec3(.05,.17,.01),s);em+=vec3(.22,.85,.03)*(s*.22+bl*s*.9+smoothstep(.06,.0,abs(k-.47))*.5);sh=90.;gl=mix(.5,1.8,s);}
 else if(u<4.5){float k=abs(ns(q*30.+r*.2)-.5)*2.+abs(ns(q*74.+9.)-.5)*.9,ri=1.-smoothstep(.05,.30,k),pu=.7+.4*sin(t*2.2+ns(q*16.)*9.);al=vec3(.022,.017,.016)*(.6+.9*ns(q*160.));em+=mix(vec3(1.5,.05,.02),vec3(2.7,.42,.12),ri*ri)*ri*pu*1.5;sh=22.;gl=.25;}
 else{float n=ns(q*18.+vec2(t*.25,-t*.12)+r*.1),m=ns(q*40.-vec2(t*.2,0.)),st=step(.965,hs(floor(q*520.)))*(.5+.5*sin(t*4.+hs(floor(q*520.)+2.)*30.));vec3 h=clamp(abs(fract(n*1.3+t*.08+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);float ad=1.-smoothstep(.0,.055,abs(ns(q*26.+vec2(0.,t*.1))-.5));al=mix(vec3(.30,.17,.03),vec3(1.,.66,.16),max(ad,smoothstep(.45,.7,m)*.8));em+=mix(vec3(1.1,.72,.12),h*h,.18)*smoothstep(.52,.80,m)*.55*(.7+.5*be)+vec3(1.8)*st+vec3(1.6,.85,.15)*ad*.45;sh=100.;gl=mix(.7,2.6,ad);}}
varying vec3 p,n,f,o,e;varying float z;uniform sampler2D linT;uniform float linA;
/* 6 Okular: f.xy Lage auf der Linse, f.z Ausschnitt. 7 Objektiv mit Verguetung. 8 Reflexglas: durchsichtig bis auf Rand, Schimmer und Leuchtpunkt */
void linse(vec3 f,float z,vec3 N,vec3 v){vec2 q=f.xy*2.-1.;float r=length(q);if(z>7.5){vec2 a=abs(q);float ra=max(a.x,a.y),d=length(q*vec2(1.,1.15)),k=f.z>.5?smoothstep(.075,.02,d)+smoothstep(.035,.0,abs(d-.36))*.8+step(abs(d-.46),.07)*step(min(a.x,a.y),.03)*.8:smoothstep(.13,.04,d)+.35*smoothstep(.38,.0,d);float s=smoothstep(.05,.0,abs(q.x+q.y*.7-.75)),e=smoothstep(.90,1.,ra);if(k+s+e<.16)discard;gl_FragColor=vec4(vec3(1.,.10,.06)*k*1.5+vec3(.45,.65,.85)*(s*.35+e*.4),1.);return;}
 float fr=pow(1.-abs(dot(N,v)),2.);vec3 R=lichter(p,normalize(reflect(-v,N)+vec3(0.,.3,0.)),v,12.,0.,vec3(1.),1.);if(z>6.5){vec3 c=mix(vec3(.02,.012,.06),vec3(.20,.05,.34),smoothstep(1.,.2,length(q-vec2(-.25,.3))));c+=vec3(.05,.42,.34)*smoothstep(.75,.0,length(q-vec2(.35,-.3)))*.7+vec3(.9,.95,1.)*smoothstep(.20,.05,length(q-vec2(-.38,.42)))*.7;c*=smoothstep(1.,.86,r)*.8+.2;gl_FragColor=vec4(ton(c*.6+R*(.12+fr*.5)),1.);return;}
 vec3 c;if(linA>.5){bool th=f.z>2.,na=f.z>1.&&!th;float zo=f.z>1.?.5:f.z;c=texture2D(linT,.5+vec2(-q.x,q.y)*.5*zo).rgb;if(na){float g=dot(c,vec3(.35,.55,.1));c=vec3(.10,1.,.32)*pow(g,.75)*1.15+.02;}if(th){float g=dot(c,vec3(.35,.5,.15));c=mix(mix(vec3(.05,.0,.16),vec3(.75,.06,.28),smoothstep(.0,.35,g)),mix(vec3(1.,.50,.05),vec3(1.,.96,.70),smoothstep(.6,1.,g)),smoothstep(.25,.65,g));}c*=1.05;if(zo<.4){float px=fwidth(r),li=max(step(min(abs(q.x),abs(q.y)),max(.012,px*.7))*step(.10,r),0.)+step(min(abs(q.x),abs(q.y)),.035)*step(.55,r);c=mix(c,vec3(.01),clamp(li,0.,1.)*.9);}c+=vec3(1.1,.05,.03)*smoothstep(zo<.4?.055:.10,.015,r);if(!th){c*=smoothstep(1.,.80,r);c+=vec3(.35,.5,.7)*smoothstep(.10,.0,abs(r-.94))*.16;}}
 else c=ton(vec3(.012,.016,.024)+vec3(.10,.16,.26)*smoothstep(.9,.0,length(q-vec2(-.2,.35)))*.5+R*(.10+fr*.4));gl_FragColor=vec4(c,1.);}
void main(){if(z>5.5){linse(f,z,normalize(n),normalize(cameraPosition-p));return;}vec3 N=normalize(n),v=normalize(cameraPosition-p),al=f,em=z>3.5?f*1.4:vec3(0.);float sh=z<.5||z>2.5?50.:18.,gl=z<.5||z>2.5?.7:.18;vec3 eig=eigF[int(clamp(e.z+.5,0.,7.))];/* Oben und vorn liegt das Muster quer, sonst zieht es sich dort zu Streifen */vec3 fn=abs(normalize(cross(dFdx(o),dFdy(o)))),ob=fn.y>.74&&fn.y>fn.z?vec3(0.,o.x+.02,o.z):fn.z>.74?vec3(0.,o.y,o.x+.05):vec3(0.,o.y,o.z);if(e.x>999.5)hautL(floor(e.x-999.5),ob,z,al,sh,gl,em);else lack(floor(e.x+.5),ob,z,al,sh,gl,em,zeit,beat,eig);stoffW(z,o,N,al,sh,gl,p);
 if(e.y>.5)stufeT(floor(e.y+.5),ob,z,al,sh,gl,em,zeit,beat);
 vec3 L=lichter(p,N,v,sh,gl,vec3(1.),1.),R=lichter(p,normalize(reflect(-v,N)+vec3(0.,.3,0.)),v,12.,0.,vec3(1.),1.);float fr=pow(1.-max(0.,dot(N,v)),4.);gl_FragColor=vec4(ton(al*(L*1.55+.16)+al*R*gl*.5+R*fr*gl*.18+em),1.);}`});
for(const id of[...Wa.WL,...Wa.SCHAU]){const m=inst(Mod.netz(id),waffM,Wa.WAFFE[id].schau?2:10);m.setColorAt(0,new T.Color());m.renderOrder=1;gewehr[id]=m}
for(const k in Azb.FORMEN){const[,f,t]=Azb.FORMEN[k],m=inst(Mod.netz('',{f,t}),waffM,14);m.setColorAt(0,new T.Color());m.renderOrder=1;AUFM[k]=m}
const auM=new T.Matrix4(),auN=new T.Matrix4(),auE=new T.Euler(),auV=new T.Vector3();
const holM=inst(eins([kiste(.040,.125,.072,'#17181c',0,0,0),kiste(.048,.018,.080,'#2c2f35',0,.050,0),kiste(.044,.014,.076,'#8d929e',0,-.02,0)]),koerper(),8);
const dosM=(()=>{const g=new T.CylinderGeometry(.043,.043,.155,12,1),m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:{},vertexShader:'attribute vec3 fd;varying vec3 f,n;varying float y;void main(){f=fd;y=position.y;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 f,n;varying float y;void main(){float d=.35+.65*max(0.,dot(normalize(n),normalize(vec3(.3,.8,.5))));vec3 c=abs(y)>.055?vec3(.62,.65,.70):abs(y-.012)<.016?vec3(.95):f*1.25;gl_FragColor=vec4(pow(c*d,vec3(.4545)),1.);}'}),8);g.setAttribute('fd',new T.InstancedBufferAttribute(new Float32Array(24),3));m.frustumCulled=false;m.count=0;S.add(m);return m})();
const LADM=new T.Matrix4(),LADV=new T.Vector3(),LADH=new T.Vector3(),LADE_=new T.Euler();
Man.bau(S);Spg.bau(S);const MUEND=Object.fromEntries([...Wa.WL,...Wa.SCHAU].map(id=>[id,Mod.spitze(id)])),GG=1.14*GJ.gg;
// ---------- Bewegte Tarnungen: ein Bild 1024 x 1024 mit neun Plaetzen. Platz 0 = eigene Waffe, 1 bis 8 = alle anderen
const HP=Array.from({length:9},()=>({sk:-1,z:-9})),hautG=new T.PlaneGeometry(2,2);
const deckG=eins([kiste(1,1,1,'#565a62',0,.5,0),kiste(1.03,.05,1.03,'#b8921f',0,.985,0),kiste(1.02,.10,1.02,'#2c2f35',0,.05,0)]),deckM=inst(deckG,koerper(),16),deckS=new T.InstancedMesh(deckG,objS,16);
deckS.frustumCulled=false;
deckS.instanceMatrix=deckM.instanceMatrix;
SS.add(deckS);
// Schilder: eine gemalte Tafel mit allen Angeboten, ein Zeichenaufruf fuer alle Stationen
const WP=Object.fromEntries(Wa.WL.map(id=>[id,Mod.bild(id)]));
const TAF=document.createElement('canvas');
TAF.width=1024;
TAF.height=2048;
const tafT=new T.CanvasTexture(TAF);
tafT.flipY=false;
tafT.generateMipmaps=false;
tafT.minFilter=T.LinearFilter;
let MUT=null;
const muC=new T.Vector3(),muA=new T.Matrix4(),muB=new T.Matrix4();
setTimeout(()=>{MUT??=mutation(T)},5000);
const lacM=(()=>{const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));g.setIndex([0,2,1,0,3,2]);g.setAttribute('a',new T.InstancedBufferAttribute(new Float32Array(LAC*4),4));g.setAttribute('b',new T.InstancedBufferAttribute(new Float32Array(LAC*4),4));g.instanceCount=0;const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{zeit:U.zeit},transparent:true,depthWrite:false,vertexShader:'attribute vec4 a,b;varying vec2 q;varying vec4 f;varying float s;void main(){q=position.xz*1.35;f=b;s=a.x*3.1+a.y*7.7;gl_Position=projectionMatrix*viewMatrix*vec4(a.x+position.x*a.z*1.35,.022+a.w,a.y+position.z*a.z*1.35,1.);}',fragmentShader:'uniform float zeit;varying vec2 q;varying vec4 f;varying float s;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+1.),u.x),u.y);}void main(){float w=atan(q.y,q.x),r=length(q),e=.78+.34*(n(vec2(cos(w),sin(w))*1.8+s)-.5)+.10*(n(vec2(cos(w),sin(w))*5.+s)-.5),d=smoothstep(e,e-.10,r);if(d<.01)discard;float b=n(q*5.+s+zeit*.35),l=smoothstep(.62,.80,n(q*3.2+s*2.-zeit*.2)),k=smoothstep(e-.24,e-.02,r);vec3 c=f.rgb*(.30+.35*b)*(1.-.45*k)+f.rgb*k*.35+vec3(1.)*l*.22+f.rgb*smoothstep(.55,.9,b)*max(0.,f.a-1.);gl_FragColor=vec4(c,d*min(1.,f.a)*.86);}'}));m.frustumCulled=false;m.renderOrder=1;S.add(m);return m})();
const staM=inst(eins([zack(.13,1.5,'#d8c49a',0,0,0,.06,.05),zack(.08,1.0,'#b8a070',.20,0,.06,.1,-.28),zack(.07,.85,'#c8b488',-.18,0,-.05,-.12,.30)]),koerper(),STAN);
const felM=inst((()=>{const g=new T.IcosahedronGeometry(1,0),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.78+.4*Math.abs(Math.sin(x*7.3+y*3.1+z*5.7));P.setXYZ(i,x*k,y*k*.8,z*k)}g.computeVertexNormals();return F(g,'#6e675c')})(),koerper(),FELN);
/* Kielwasser: bis zu vier Boote als Ort, Richtung, Tempo */
const KIEL=[0,1,2,3].map(()=>new T.Vector4(0,0,0,-1));
/* Sturmflut: Wasser im Keller. Durchsichtig, wird mit der Tiefe dunkler, Ringe um alle, die darin stehen */
const FLU={sturm:{value:0},wer:{value:[0,1,2,3,4,5,6,7].map(()=>new T.Vector3(0,0,-9))}};
const NEIG={value:new T.Vector2(.8,.6)};
// ================= Raeume der Zombie-Karte: je Raum ein Netz mit eigenen Texturen, gebaut wenn man in die Naehe kommt
const KR=Array.from({length:14},()=>new T.Vector4(0,-9,0,0)),blutT=new T.WebGLRenderTarget(768,768,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false}),RU={blutT:{value:blutT.texture},bo:{value:new T.Vector3(0,0,1/64)},strom:{value:0},regen:{value:0},schnee:{value:0},kr:{value:KR},krn:{value:0}};
const BODF=FUGE_+`float kies(vec2 q,out float h){vec2 i=floor(q),f=fract(q);float a=9.,b=9.;h=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),o=vec2(hs(i+g+.5),hs(i+g+7.5)),d=g+o-f;float l=dot(d,d);if(l<a){b=a;a=l;h=hs(i+g+3.);}else b=min(b,l);}return sqrt(b)-sqrt(a);}
/* verblasste Anstriche */vec3 farb_(float h){h=fract(h)*7.;return h<1.?vec3(.10,.17,.13):h<2.?vec3(.24,.09,.055):h<3.?vec3(.075,.11,.17):h<4.?vec3(.27,.20,.085):h<5.?vec3(.17,.165,.15):h<6.?vec3(.12,.15,.085):vec3(.19,.085,.10);}
vec3 bodF(vec2 q,float a1,float a2,vec2 e){vec3 al=texture2D(bD,q/ms.x).rgb;al*=al*ms.z*1.7;
 /* Jeder Raum bekommt seinen eigenen Boden, gerechnet aus seiner Lage. Wird nur beim Backen gemalt, kostet im Spiel nichts */
 if(mu<.5&&zerf>.5){float s0=hs(rc.xy*1.37+rc.zw*.71+2.),s1=fract(s0*37.3);/* zweite, gedrehte Lage gegen das Wiederholen */vec3 z2=texture2D(bD,vec2(q.y,-q.x)/ms.x*.83+s0*17.).rgb;z2*=z2*ms.z*1.7;al=mix(al,z2,smoothstep(.44,.56,ns(q*.9+11.)*.7+ns(q*4.3)*.3));float lu=dot(al,vec3(.33));al=mix(al,lu*mix(vec3(1.15,.97,.76),vec3(.80,.97,1.13),s1),.55);
  if(s0<.28){/* abgetretener Anstrich mit Streifen am Rand */float w=min(e.x,e.y),tr=ns(q*1.3+5.)*.55+ns(q*6.1)*.30+ns(q*27.)*.15+.14*smoothstep(2.4,.6,w)-.06,ab=smoothstep(.44,.50,tr);vec3 fa=farb_(s1);float li=smoothstep(.07,.055,abs(w-1.0));fa=mix(fa,vec3(.42,.30,.05),li);al*=1.-.35*smoothstep(.40,.44,tr)*(1.-ab);al=mix(al,fa*(.55+2.2*lu)*(.85+.3*ns(q*39.)),ab*.88);}
  else if(s0<.52){/* grosse gegossene Platten, jede etwas anders */vec2 g=vec2(2.6+s1*1.2,2.0+s1*.9),t=q/g+vec2(.0,.0);float h=hs(floor(t)+s0*40.);al*=.62+.70*h;al=mix(al,vec3(dot(al,vec3(.33)))*vec3(.92,1.,1.04),h*.5);al=fuge(al,vec3(.022,.021,.019),t,g,.018);}
  else if(s0<.76){/* geflickt: dunkler Asphalt und heller Estrich in Rechtecken */for(int k=0;k<2;k++){float K=float(k);vec2 z=vec2(3.9,4.7)-K*1.1,c=floor(q/z+K*.37),o=(fract(q/z+K*.37)-.5)*z;float h=hs(c+s0*9.+K*5.);if(h>.42){vec2 g=vec2(.45+.75*hs(c+1.+K),.35+.85*hs(c+2.+K)),d=abs(o-(vec2(hs(c+3.),hs(c+4.+K))-.5)*1.1)-g;float r=max(d.x,d.y)+(ns(q*9.)-.5)*.03,l=dot(al,vec3(.33));al=mix(al,(h>.74?vec3(.95,.93,.86):vec3(.36,.36,.38))*(l*1.0+.03)*(.75+.5*ns(q*33.)),smoothstep(.012,-.006,r)*.86);al*=1.-.62*smoothstep(.030,.004,abs(r));}}}
  else{/* blanker, polierter Estrich mit Wolken */float w=ns(q*.55+s0*30.)*.6+ns(q*1.9)*.3+ns(q*7.)*.1;al*=.55+1.0*smoothstep(.30,.72,w);al=mix(al,al*vec3(1.18,.94,.72),smoothstep(.56,.72,ns(q*.7+40.)));}
  /* Ringe von Faessern, Oel, Laufspuren */{vec2 c=floor(q/2.3),o=fract(q/2.3)-.5;float h=hs(c+s0*21.);vec2 m=(vec2(hs(c+6.),hs(c+8.))-.5)*.5;float r=length(o-m)*2.3;if(h>.66)al*=1.-.42*smoothstep(.035,.008,abs(r-.29+(ns(q*5.)-.5)*.02))*smoothstep(.25,.6,ns(q*3.7+h*9.));else if(h<.20)al*=1.-.66*smoothstep(.62,.12,r+(ns(q*3.1)-.5)*.7);}}
if(mu>.5){float tx=.72+al.g*3.2;vec3 P=vec3(.2);if(mu<1.5){/* Fliesen: jeder Raum mit eigenem Format, Farbton und Muster */float s0=zerf>.5?hs(rc.xy*1.37+rc.zw*.71+2.):.1,s1=fract(s0*37.3);vec2 g=s0<.22?vec2(.6):s0<.40?vec2(.32):s0<.58?vec2(.64,.32):s0<.76?vec2(.9):vec2(.45);vec2 t=q/g;if(s0>.40&&s0<.58||s0>.76&&s1>.5)t.x+=.5*mod(floor(t.y),2.);float h=hs(floor(t)+3.),ma=abs(ns(q*2.3+h*40.)+.5*ns(q*7.1+h*9.)-.76);vec3 F1=s1<.25?vec3(.40):s1<.45?vec3(.42,.385,.31):s1<.62?vec3(.31,.37,.335):s1<.80?vec3(.315,.345,.385):vec3(.40,.33,.285),F2=s1<.5?vec3(.13,.145,.15):vec3(.20,.095,.065);float mz=s0<.22?0.:s0<.40?step(.5,hs(floor(t/2.)+s0*9.))*step(mod(floor(t.x)+floor(t.y),2.),.5):s0<.58?0.:s0<.76?step(.86,hs(floor(t)+s0*31.)):step(abs(min(e.x,e.y)-.95),.24);F1=mix(F1,F2,mz);P=fuge(F1*(.82+.36*h)*(1.-.13*smoothstep(.022,.0,ma)*smoothstep(.50,.62,ns(q*1.1+h*30.)))*(.93+.14*ns(q*47.)),vec3(.055,.052,.046)*(.6+.8*ns(q*39.)),t,g,.011);/* herausgebrochene Fliesen: Moertelbett mit Kleberiefen */if(zerf>.5&&hs(floor(t)+s0*70.)>.968){vec2 f=abs(fract(t)-.5)*g;float r=max(f.x-g.x*.5,f.y-g.y*.5)+.02+(ns(q*19.)-.5)*.05;vec3 mo=vec3(.13,.12,.10)*(.6+.7*ns(q*31.))*(.75+.4*smoothstep(.35,.65,fract(q.x*26.+ns(q*3.)*2.)));P=mix(P,mo,smoothstep(.0,-.02,r));}}
   else if(mu<2.5){vec2 t=q/1.2;float h=hs(floor(t)+3.),ma=abs(ns(q*1.7+h*40.)+.5*ns(q*6.3+h*9.)-.76);P=mix(vec3(.42,.41,.38),vec3(.16,.19,.21),mod(floor(t.x)+floor(t.y),2.))*(.88+.24*h);P*=1.-.22*smoothstep(.022,.0,ma)*smoothstep(.50,.62,ns(q*1.1+h*30.));P*=.90+.20*ns(q*51.);P=fuge(P,vec3(.05),t,vec2(1.2),.010);}
   else if(mu<3.5){vec2 t=q/2.6;float po=smoothstep(.80,.88,ns(q*29.));P=vec3(.21)*(.8+.4*hs(floor(t)+9.))*(.84+.32*ns(q*43.))*(1.-.5*po);P=fuge(P,vec3(.035),t,vec2(2.6),.014);}
   else if(mu<4.5){float kh,kd=kies(q*31.,kh);P=vec3(.125,.128,.135)*(.7+.6*ns(q*6.))*(.62+.66*kh)*(.55+.45*smoothstep(.02,.16,kd));}
   else if(mu<5.5){float k=smoothstep(.40,.62,ns(q*.7+5.));P=mix(vec3(.115,.090,.055),vec3(.055,.105,.032),k)*(.6+.8*ns(q*9.));float ha=ns(vec2(q.x*61.+ns(q*3.)*9.,q.y*13.)),kh,kd=kies(q*17.,kh);P*=mix((.65+.6*kh)*(.55+.45*smoothstep(.02,.2,kd)),.55+.95*ha,k);}
   else if(mu>7.5){vec2 t=vec2(q.x/1.6,q.y/.19);t.x+=.37*floor(t.y);vec2 f=abs(fract(t)-.5);P=mix(vec3(.30,.165,.075),vec3(.44,.26,.13),hs(floor(t)+2.))*(.75+.5*ns(vec2(q.x*2.,q.y*24.)))*(.80+.40*ns(vec2(q.x*3.1+hs(floor(t))*50.,q.y*83.)));float as=length(vec2(fract(t.x)-hs(floor(t)+5.),(fract(t.y)-.5)*.35)*vec2(1.6,.55));P*=1.-.55*smoothstep(.030,.012,as)*step(.62,hs(floor(t)+8.));P=fuge(P,vec3(.03,.018,.01),t,vec2(1.6,.19),.006);}
   else if(mu>6.5){vec2 t=q/1.1;t.x+=.5*mod(floor(t.y),2.);vec2 f=fract(t)-.5;float m=abs(f.x)+abs(f.y),o=smoothstep(.03,.0,abs(m-.36))+smoothstep(.10,.06,m)+smoothstep(.02,.0,abs(m-.22))*.6;P=mix(vec3(.150,.024,.030),vec3(.27,.175,.060),clamp(o,0.,1.)*.8)*(.6+.8*ns(q*21.));float rb=smoothstep(.62,.50,min(e.x,e.y));P=mix(P,mix(vec3(.07,.045,.10),vec3(.50,.33,.10),step(.40,min(e.x,e.y))),rb);}
   else{float kh,kd=kies(q*13.,kh);P=vec3(.085,.078,.07)*(.45+1.5*kh)*(.25+.95*smoothstep(.02,.26,kd))*(.8+.4*ns(q*41.));float zz=q.y-(rc.y+rc.w)*.5,sw=step(abs(zz),1.25)*step(.62,fract(q.x*1.25));P=mix(P,vec3(.075,.048,.028)*(.7+.6*ns(q*5.)),sw);float sch=smoothstep(.09,.06,abs(abs(zz)-.74));P=mix(P,vec3(.42,.43,.46),sch);}
   al=P*fb*tx*.9;}
  al*=mix(.36,1.25,a2)*(.72+.5*a1);al*=mix(vec3(1.12,1.,.82),vec3(.84,.97,1.08),a1);/* Feine Koernung und Kratzer. Das wird nur einmal gemalt und kostet danach nichts mehr */{float ko=ns(q*57.),kr=abs(ns(vec2(q.x*1.7+q.y*13.,q.y*3.1-q.x*1.9)+17.)-.5),kr2=abs(ns(vec2(q.y*1.9-q.x*11.,q.x*2.7)+41.)-.5),wo=smoothstep(.45,.62,ns(q*.8+23.));al*=.88+.24*ko;al*=1.+(smoothstep(.012,.002,kr)*.35-smoothstep(.010,.002,kr2)*.30)*wo;}if(zerf>.5){float rs=(mu>4.5?0.:riss(q*.8));al*=1.-.82*rs;float dr=smoothstep(1.7,.0,min(e.x,e.y)+ns(q*2.3)*1.1-.35);al=mix(al,vec3(.052,.043,.030)*(.6+.8*ns(q*11.)),dr*.72);}
 return al;}
`;
const schnittU={value:new T.Vector2(1,0)};
// Tueren, Bretter, Fundkiste, Geraete, Geschuetze, Minen, Granaten
const tuerM=inst(eins([kiste(2.5,2.25,.10,'#4a3a2c',0,1.13,0),kiste(2.56,.16,.16,'#8a8f98',0,.6,0),kiste(2.56,.16,.16,'#8a8f98',0,1.7,0),kiste(.16,2.2,.16,'#6b727d',-1.1,1.12,0),kiste(.16,2.2,.16,'#6b727d',1.1,1.12,0),kiste(.5,.5,.18,'#ffc93f',0,1.15,0,.25)]),koerper(),17),brettM=inst(eins([kiste(1.95,.17,.06,'#7d5a34',0,0,0),kiste(.05,.05,.08,'#c4c9d4',.8,0,0),kiste(.05,.05,.08,'#c4c9d4',-.8,0,0)]),koerper(),70),fundM=inst(eins([/* Fundkiste: beschlagene Holztruhe, das Licht kommt nur aus den Ritzen */kiste(2.02,.10,.90,'#15120e',0,.06,0),...[0,1,2].map(i=>kiste(2.0,.19,.88,i%2?'#5a3d22':'#6b4a2a',0,.22+i*.205,0)),kiste(1.92,.02,.80,'#ffc93f',0,.735,0,1.1),...[-.36,-.12,.12,.36].map((z,i)=>kiste(2.08,.09,.215,i%2?'#64452a':'#573a20',0,.81,z)),...[-.92,-.46,.46,.92].flatMap(x=>[kiste(.09,.72,.94,'#4a4f57',x,.40,0),kiste(.10,.04,1.0,'#5d636c',x,.875,0)]),...[-1,1].flatMap(a=>[kiste(.03,.10,.30,'#2a2d33',a*1.02,.50,0),kiste(.05,.05,.34,'#9aa0a8',a*1.05,.46,0)]),kiste(.40,.34,.05,'#7d838c',0,.52,.46),kiste(.20,.20,.03,'#ffc93f',0,.52,.49,.9),kiste(.06,.10,.03,'#15120e',0,.52,.505),kiste(.44,.012,.44,'#ffc93f',0,.862,0,.8),kiste(.10,.02,.20,'#1a140c',0,.868,.0)]),koerper(),1),anlM=inst(eins([kiste(1.1,1.7,.9,'#1d1f26',0,.85,0),rohr(.36,.05,'#50555f',0,.55,.46,0,16,PH),rohr(.24,.05,'#50555f',0,1.25,.46,0,16,PH),kiste(1.14,.05,.94,'#59e6ff',0,1.72,0,1.2)]),koerper(),8),kistM=inst(eins([kiste(.8,.6,.8,'#7a5a34',0,.32,0),kiste(.86,.08,.86,'#3a3d45',0,.08,0),kiste(.86,.08,.86,'#3a3d45',0,.56,0),kiste(.3,.02,.3,'#ffc93f',0,.63,0,.9)]),koerper(),1),wagM=inst(eins([kiste(1.0,.10,1.5,'#4a4e58',0,.38,0),kiste(.9,.75,1.1,'#1d1f26',0,.80,.05),kiste(.94,.05,1.14,'#ffc93f',0,1.18,.05,.8),kiste(.06,.7,.06,'#8d929e',.42,.75,-.74),kiste(.06,.7,.06,'#8d929e',-.42,.75,-.74),kiste(.9,.06,.06,'#8d929e',0,1.08,-.74),...[[.45,.55],[-.45,.55],[.45,-.55],[-.45,-.55]].map(([x,z])=>rohr(.18,.08,'#0c0c10',x,.18,z,0,12,0,PH))]),koerper(),1),sichM=inst(eins([kiste(.7,.95,.3,'#6b727d',0,.95,0),kiste(.1,.5,.1,'#33363d',0,.25,0),kiste(.56,.10,.03,'#ffc93f',0,1.2,.16,1.2),kiste(.5,.4,.03,'#22252b',0,.85,.16)]),koerper(),3),turmM=inst(eins([...[0,2.094,4.189].flatMap(w=>{const x=Math.sin(w),z=Math.cos(w);return[F(new T.CylinderGeometry(.035,.045,.62,7).rotateX(-.92).rotateY(w).translate(x*.24,.24,z*.24),'#33373f'),F(new T.CylinderGeometry(.020,.020,.40,6).rotateX(-1.25).rotateY(w).translate(x*.17,.17,z*.17),'#8d949e'),rohr(.085,.03,'#17191e',x*.49,.02,z*.49,0,10)]}),
 rohr(.075,.34,'#4c525c',0,.50,0,0,10),rohr(.17,.06,'#22252b',0,.68,0,0,16),rohr(.19,.025,'#ffc93f',0,.655,0,.25,16),kiste(.10,.30,.16,'#3a4133',-.20,.84,0),kiste(.10,.30,.16,'#3a4133',.20,.84,0),rohr(.055,.46,'#8d949e',0,.90,0,0,10,0,PH),
 kiste(.30,.26,.50,'#48533a',0,.92,-.02),F(new T.CylinderGeometry(.15,.15,.30,12).rotateZ(PH).translate(0,.92,-.26),'#48533a'),kiste(.24,.05,.40,'#5d6a4b',0,1.07,-.02),kiste(.31,.03,.12,'#ffc93f',0,.98,.16,.15),
 ...[-1,1].flatMap(a=>[rohr(.052,.34,'#2a2d34',a*.085,.90,.40,0,10,PH),rohr(.030,.66,'#6b727d',a*.085,.90,.56,0,8,PH),rohr(.045,.08,'#17191e',a*.085,.90,.90,0,10,PH),...[0,1,2,3].map(i=>rohr(.060,.018,'#4c525c',a*.085,.90,.29+i*.075,0,10,PH))]),
 rohr(.15,.13,'#3a4133',.27,.80,-.10,0,14,0,PH),rohr(.10,.14,'#22252b',.27,.80,-.10,0,10,0,PH),kiste(.10,.05,.10,'#c9a227',.17,.88,-.02),kiste(.10,.05,.10,'#c9a227',.20,.86,-.06,0,.3),
 F(new T.BoxGeometry(.24,.42,.03).rotateY(.35).translate(-.26,.96,.26),'#5d6a4b'),F(new T.BoxGeometry(.24,.42,.03).rotateY(-.35).translate(.26,.96,.26),'#5d6a4b'),kiste(.05,.30,.035,'#ffc93f',-.27,.96,.275,.2,.35),kiste(.05,.30,.035,'#ffc93f',.27,.96,.275,.2,-.35),
 kiste(.13,.11,.18,'#22252b',0,1.15,.06),rohr(.042,.03,'#ff3a1a',0,1.15,.16,2.2,12,PH),rohr(.012,.34,'#17191e',-.10,1.26,-.18,0,5),kug(.022,'#ff3a1a',-.10,1.44,-.18,1,1,1,2,8)]),koerper(),8),mineM=inst(eins([rohr(.26,.10,'#2f3238',0,.05,0,0,14),rohr(.08,.04,'#ff3a1a',0,.12,0,1.8,8)]),koerper(),24),granM=inst(eins([kug(.13,'#3b4a30',0,0,0,1,1.2,1,0,10),kiste(.06,.10,.06,'#c4c9d4',0,.16,0),kiste(.10,.03,.10,'#ff7a1f',0,.02,0,1.2)]),koerper(),8);
const boxM_=inst(eins([kiste(.9,1.5,.75,'#17181e',0,.75,0),rohr(.32,.05,'#50555f',0,.48,.38,0,16,PH),rohr(.20,.05,'#50555f',0,1.08,.38,0,16,PH),kiste(.94,.05,.79,'#ff4a9e',0,1.52,0,1.4),kiste(.94,.05,.79,'#ff4a9e',0,.03,0,1.2)]),koerper(),4),droM_=inst(eins([kiste(.34,.12,.34,'#2b2f38',0,0,0),kiste(.12,.08,.05,'#ff4a2a',0,-.02,.19,1.8),...[[.26,.26],[-.26,.26],[.26,-.26],[-.26,-.26]].map(([x,z])=>rohr(.14,.03,'#ffc93f',x,.05,z,.9,10))]),koerper(),4),saegM_=inst(eins([rohr(.34,.04,'#c9d2de',0,0,0,.25,18),rohr(.10,.07,'#ff3b30',0,0,0,.8,8),...Array.from({length:8},(_,i)=>kiste(.12,.04,.12,'#e8edf4',Math.sin(i*.785)*.36,0,Math.cos(i*.785)*.36,.3))]),koerper(),12);
// Flecken und Muell am Boden, im Raumlicht
const DT=new T.TextureLoader().load('texturen/deko.webp');
DT.flipY=false;
DT.anisotropy=4;
const DP=paket(640,['a','b'],1),dekM=new T.Mesh(DP.g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...U,hu:HUD_,blutT:RU.blutT,bo:RU.bo,dt:{value:DT}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:LICHT.replace(/#define ton[^]*?(?=float kegel)/,'').replace(/vec3 schat[^\n]*\n/,'')+ECKE+'attribute vec4 a,b;varying vec3 p,li;varying vec2 u;varying float al,bl_;void main(){bl_=step(b.x,3.5);float s=sin(a.w),c=cos(a.w);vec2 e=ecke(hu1(b.x,position.x),hu1(b.x,mod(position.x+1.,8.))),o=e*a.z;p=vec3(a.x+o.x*c+o.y*s,.014,a.y+o.y*c-o.x*s);u=(vec2(mod(b.x,4.),floor(b.x/4.))+e*.496+.5)*.25;al=b.y;vec2 z=(etq(p.xz).xy-lmo.xy)*lmo.z+.5;vec3 m=textureLod(smap,z,1.6).rgb*.4+textureLod(smap,z,3.1).rgb*.6;li=lichter(p,vec3(0.,1.,0.),normalize(cameraPosition-p),60.,.10,m,1.)*sehe(p);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
 // Das Licht wird je Ecke eines Flecks gerechnet statt je Bildpunkt. Sieht gleich aus und kostet einen Bruchteil.
 fragmentShader:LICHT+'uniform sampler2D dt,blutT;uniform vec3 bo;varying vec3 p,li;varying vec2 u;varying float al,bl_;void main(){vec4 t=texture2D(dt,u,-.6);t.a*=al;if(t.a<.01)discard;if(bl_>.5){t.rgb*=vec3(.50,.42,.42);t.a*=1.-.96*smoothstep(.36,.50,texture2D(blutT,(p.xz-bo.xy)*bo.z+.5).r);float g_=dot(t.rgb,vec3(.34));t.rgb=mix(vec3(g_),t.rgb,.26)*vec3(1.25,1.12,.92);}gl_FragColor=vec4(ton_(t.rgb*t.rgb*1.1*li)*t.a,t.a);}'}));
dekM.frustumCulled=false;
dekM.renderOrder=1.4;
S.add(dekM);
// Auf Sparsam faerben die Flecken den Boden nur ein und brauchen kein eigenes Licht. Vorher rechnete jeder Blutfleck das ganze Licht noch einmal, darum wurde es mit jeder Runde langsamer.
const dekVoll=dekM.material,dekSpar=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...U,hu:HUD_,dt:{value:DT}},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.SrcColorFactor,vertexShader:dekVoll.vertexShader,fragmentShader:'uniform sampler2D dt;varying vec2 u;varying float al,bl_;void main(){vec4 t=texture2D(dt,u,-.6);float a=t.a*al;if(a<.03)discard;vec3 c=min(vec3(1.),t.rgb*(bl_>.5?vec3(.55,.30,.28):vec3(1.5))+.02);gl_FragColor=vec4(mix(vec3(.5),c,a),1.);}'});
const WB=paket(WBN,['a','b','d']),wbM=new T.Mesh(WB.g,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...U,dt:{value:DT},schnitt:schnittU},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
 vertexShader:LICHT.replace(/#define ton[^]*?(?=float kegel)/,'').replace(/vec3 schat[^\n]*\n/,'')+'uniform vec2 schnitt;attribute vec4 a,b,d;varying vec3 li;varying vec2 u;varying float al,hy,hc;void main(){vec3 n=vec3(sin(b.w),0.,cos(b.w)),t=vec3(n.z,0.,-n.x);float alt=max(0.,zeit-d.x),g=a.w*(.35+.65*min(1.,alt*9.)),lauf=min(1.,alt*.10)*d.y;float s=sin(b.z),c=cos(b.z);vec2 o=position.xy*g;u=(vec2(mod(b.x,4.),floor(b.x/4.))+vec2(position.x*c-position.y*s,position.x*s+position.y*c)*.496+.5)*.25;float y=o.y<0.?o.y*(1.+lauf):o.y;vec3 p=a.xyz+t*o.x+vec3(0.,y,0.);al=b.y*(1.-smoothstep(88.,104.,alt));hy=p.y;float zx=smoothstep(-.5,.9,(a.x-held.x)*sign(schnitt.y))*abs(schnitt.y)*step(.4,abs(n.x)),zz=smoothstep(-.5,.9,(a.z-held.z)*sign(schnitt.x))*abs(schnitt.x)*step(.4,abs(n.z));hc=mix(4.,.62,max(zx,zz));vec2 z=(etq(p.xz+n.xz*.3).xy-lmo.xy)*lmo.z+.5;vec3 m=textureLod(smap,z,1.6).rgb;li=lichter(p+n*.05,n,normalize(cameraPosition-p),60.,.10,m,1.)*sehe(p);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
 fragmentShader:LICHT+'uniform sampler2D dt;varying vec3 li;varying vec2 u;varying float al,hy,hc;void main(){if(hy>hc||hy<.02)discard;vec4 t=texture2D(dt,u,-.6);t.a*=al;if(t.a<.02)discard;gl_FragColor=vec4(ton_(t.rgb*t.rgb*1.5*li)*t.a,t.a);}'}));
wbM.frustumCulled=false;
wbM.renderOrder=1.5;
wbM.visible=false;
S.add(wbM);
/* Masse je Teil gelten fuer die Kiste des Koerperteils von -1 bis 1 */
const RG={helm:[5,eins([halbK(RDUN,1.16,1.12,1.18,-.05),kiste(2.36,.16,2.40,RSTAH,0,-.10,0),kiste(1.5,.34,.10,'#9fc7d8',0,-.42,1.16),kiste(.16,.9,2.0,RGELB,0,.62,0)])],
 brust:[3,eins([kiste(1.66,1.55,.34,RDUN,0,.0,.86),kiste(1.34,.34,.14,RSTAH,0,.42,1.06),kiste(.56,.42,.20,RSTA,-.42,-.42,1.06),kiste(.56,.42,.20,RSTA,.42,-.42,1.06),kiste(1.66,1.55,.34,RDUN,0,.0,-.90),kiste(.22,.16,1.7,RSTA,-.58,.80,0),kiste(.22,.16,1.7,RSTA,.58,.80,0),kiste(.14,.50,1.7,RSTA,-.88,-.30,0),kiste(.14,.50,1.7,RSTA,.88,-.30,0)])],
 schL:[7,eins([kiste(1.0,1.9,2.1,RSTAH,-.55,.25,0),kiste(.7,1.5,2.3,RDUN,.10,.15,0),kiste(.16,2.0,2.2,RGELB,-.02,.26,0)])],schR:[11,0],
 beinL:[14,eins([kiste(1.7,1.25,.34,RDUN,0,.05,1.06),kiste(1.2,.24,.16,RSTAH,0,.42,1.24),kiste(1.2,.24,.16,RSTAH,0,-.22,1.24)])],beinR:[17,0],
 schiL:[15,eins([kiste(1.7,1.5,.36,RSTA,0,.0,1.08),kiste(1.9,.44,.46,RSTAH,0,.86,1.12)])],schiR:[18,0]};
RG.schR[1]=eins([kiste(1.0,1.9,2.1,RSTAH,.55,.25,0),kiste(.7,1.5,2.3,RDUN,-.10,.15,0),kiste(.16,2.0,2.2,RGELB,.02,.26,0)]);
RG.beinR[1]=RG.beinL[1];
RG.schiR[1]=RG.schiL[1];
/* Schild in vier Zustaenden: heil, gerissen, zerfetzt, und das abgefallene Reststueck */
{const rand=[kiste(.66,.045,.05,RSTAH,0,.555,0),kiste(.66,.045,.05,RSTAH,0,-.555,0),kiste(.045,1.12,.05,RSTAH,-.315,0,0),kiste(.045,1.12,.05,RSTAH,.315,0,0)],fen=kiste(.40,.16,.03,'#9fc7d8',0,.32,.012),str=kiste(.50,.10,.012,'#d9dee4',0,.05,.030),griff=[kiste(.05,.34,.06,RDUN,0,-.02,-.05)];
RG.sch0=[-1,eins([kiste(.62,1.10,.030,RDUN,0,0,0),fen,str,...rand,...griff])];
RG.sch1=[-1,eins([kiste(.62,1.10,.030,RDUN,0,0,0),fen,str,...rand,...griff,schK('#0b0d10',-.12,.30,.30,.016,.7),schK('#0b0d10',.04,.22,.26,.014,-.5),schK('#0b0d10',.10,-.20,.34,.016,1.0),schK('#0b0d10',-.10,-.30,.22,.014,-.3),schK(RSTAH,.16,-.10,.05,.05),schK(RSTAH,-.18,.08,.045,.045),schK(RSTAH,-.05,-.38,.05,.05)])];
RG.sch2=[-1,eins([kiste(.62,.62,.030,RDUN,0,-.24,0),kiste(.26,.30,.030,RDUN,-.18,.20,.004),kiste(.12,.16,.028,RDUN,-.24,.42,.01),kiste(.10,.14,.028,RDUN,.20,.12,.014),kiste(.66,.045,.05,RSTAH,0,-.555,0),kiste(.045,1.06,.05,RSTAH,-.315,-.03,0),kiste(.045,.62,.05,RSTAH,.315,-.25,0),str,...griff,schK('#0b0d10',.05,-.22,.40,.018,.8),schK('#0b0d10',-.12,-.34,.30,.016,-.6),schK('#0b0d10',-.16,.14,.20,.014,1.2),schK(RSTAH,.14,-.34,.06,.06),schK(RSTAH,-.20,-.12,.05,.05)])]}
for(const k in RG){const m=inst(RG[k][1],koerper(),28);m.name='ruest';RUM_[k]=m}
const RMA=new T.Matrix4(),RMB=new T.Matrix4(),RQ=new T.Quaternion(),RP=new T.Vector3(),RS_=new T.Vector3();
const flG=brG_().scale(1,.62,1.25),fleM=inst(F(flG,'#6e1410'),koerper(),FLN);
const BLC=new T.OrthographicCamera(-32,32,32,-32,-1,1),BLS=new T.Scene(),BLP=paket(64,['a']);
BLS.add(new T.Mesh(BLP.g,new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,uniforms:{bo:RU.bo},vertexShader:'uniform vec3 bo;attribute vec4 a;varying vec2 u;varying float k;void main(){u=position.xy;k=a.w;gl_Position=vec4((a.xy+position.xy*a.z-bo.xy)*bo.z*2.,0.,1.);}',fragmentShader:'varying vec2 u;varying float k;void main(){float d=1.-smoothstep(.15,1.,length(u));gl_FragColor=vec4(d*k);}'})));
BLS.children[0].frustumCulled=false;
// ---------- Boden backen: Belag, Risse, Dreck und alle festen Flecken eines Raums einmal in ein Bild malen. Danach kostet der Boden je Bildpunkt nur noch einen Griff in dieses Bild.
const BKS=new T.Scene(),BKQ=new T.Mesh(new T.PlaneGeometry(2,2)),BKP=paket(640,['a','b']),BKD=new T.Mesh(BKP.g,new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthTest:false,depthWrite:false,uniforms:{dt:{value:null},rc:{value:new T.Vector4()}},blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,
 vertexShader:'uniform vec4 rc;attribute vec4 a,b;varying vec2 u;varying float al,bl_;void main(){bl_=step(b.x,3.5);float s=sin(a.w),c=cos(a.w);vec2 o=position.xy*a.z,q=vec2(a.x+o.x*c+o.y*s,a.y+o.y*c-o.x*s);u=(vec2(mod(b.x,4.),floor(b.x/4.))+position.xy*.496+.5)*.25;al=b.y;gl_Position=vec4((q-rc.xy)/(rc.zw-rc.xy)*2.-1.,0.,1.);}',
 fragmentShader:'uniform sampler2D dt;varying vec2 u;varying float al,bl_;void main(){vec4 t=texture2D(dt,u,-.6);t.a*=al;if(t.a<.01)discard;if(bl_>.5){t.rgb*=vec3(.50,.42,.42);float g_=dot(t.rgb,vec3(.34));t.rgb=mix(vec3(g_),t.rgb,.26)*vec3(1.25,1.12,.92);}gl_FragColor=vec4(min(vec3(1.),t.rgb*1.05)*t.a,t.a);}'}));
BKQ.frustumCulled=BKD.frustumCulled=false;
BKD.renderOrder=1;
BKS.add(BKQ,BKD);
const LEER=new T.DataTexture(new Uint8Array(4),1,1);
LEER.needsUpdate=true;
// Regen draussen: feste Tropfen, die Grafikkarte laesst sie fallen
const regM=(()=>{const n=190,P=paket(n,['a']);for(let i=0;i<n;i++){P.a[i*4]=rnd();P.a[i*4+1]=rnd();P.a[i*4+2]=rnd();P.a[i*4+3]=.8+rnd()*.5}P.n=n;P.los();const m=new T.Mesh(P.g,new T.ShaderMaterial({uniforms:{zeit:U.zeit,held:U.held,lmap:U.lmap,lmo:U.lmo},transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:'uniform float zeit;uniform vec4 held;attribute vec4 a;varying vec3 w;varying vec2 u;void main(){vec2 q=held.xz+(fract(a.xy-held.xz/vec2(18.,22.))-.5)*vec2(18.,22.)+vec2(0.,-1.);w=vec3(q.x,fract(a.z-zeit*1.7*a.w)*8.,q.y);u=position.xy;vec3 p=w+vec3(position.x*.012,position.y*.26,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:'uniform sampler2D lmap;uniform vec3 lmo;varying vec3 w;varying vec2 u;void main(){vec3 l=texture2D(lmap,(w.xz-lmo.xy)*lmo.z+.5).rgb;gl_FragColor=vec4((vec3(.10,.13,.19)+l*.35)*(1.-abs(u.y))*.75,1.);}'}));m.frustumCulled=false;m.visible=false;m.renderOrder=6;S.add(m);return m})();
const tropG=new T.InstancedBufferGeometry();
tropG.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));
tropG.setIndex([0,1,2,0,2,3]);
tropG.instanceCount=0;
{const a=new Float32Array(900*4);for(let i=0;i<a.length;i++)a[i]=Math.random();tropG.setAttribute('z',new T.InstancedBufferAttribute(a,4))}
const tropU={zeit:U.zeit,mit:{value:new T.Vector3()},re:{value:[0,1,2].map(()=>new T.Vector4())},sn:{value:0},st:{value:0},gr:{value:17}},tropM=new T.Mesh(tropG,new T.ShaderMaterial({uniforms:tropU,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`uniform float zeit,sn,gr;uniform vec3 mit;uniform vec4 re[3];attribute vec4 z;varying float a;varying vec2 q;void main(){float v=mix(17.+z.w*6.,1.3+z.w*1.1,sn),H=12.;vec3 p;p.y=H-mod(zeit*v+z.y*H*7.,H);p.xz=mod(z.xz*gr*2.+mit.xz*-1.+vec2(zeit*mix(1.6,.5,sn),0.)+gr,gr*2.)-gr+mit.xz;p.x+=sn*sin(zeit*1.3+z.w*40.)*.35;float drin=0.;for(int i=0;i<3;i++)if(p.x>re[i].x+.2&&p.x<re[i].z-.2&&p.z>re[i].y+.2&&p.z<re[i].w-.2)drin=1.;vec3 o=vec3(p.x+(1.-sn)*p.y*.09,p.y,p.z);vec4 c=viewMatrix*vec4(o,1.),u=viewMatrix*vec4(o+mix(vec3(-.07,.85,0.),vec3(0.,.05,0.),sn),1.);vec2 d=u.xy-c.xy;float l=length(d);vec2 n=vec2(-d.y,d.x)/max(l,1e-4);float br=mix(.013+.004*z.w,.032+z.w*.02,sn);q=vec2(position.x,position.y*2.-1.);if(sn>.5){c.xy+=vec2(position.x,position.y*2.-1.)*br;}else{c.xyz=mix(c.xyz,u.xyz,position.y);c.xy+=n*position.x*br;}a=drin*smoothstep(0.,1.2,p.y)*smoothstep(.4,2.,-c.z);gl_Position=drin<.5?vec4(2.,2.,2.,1.):projectionMatrix*c;}`,fragmentShader:'uniform float sn,st;uniform float zeit;varying float a;varying vec2 q;void main(){float k=mix(1.-abs(q.x),smoothstep(1.,.2,length(q)),sn);gl_FragColor=vec4(mix(vec3(.55,.66,.82),vec3(.92,.95,1.),sn),a*st*k*mix(.62,.8,sn));}'}));
tropM.frustumCulled=false;
tropM.renderOrder=6;
tropM.visible=false;
S.add(tropM);
// ================= Truemmer: Brocken fallen, prallen einmal ab und bleiben liegen
const brG=brG_();
{const p=brG.attributes.position;for(let i=0;i<p.count;i++){const k=.72+.5*hsh2_(Math.round(p.getX(i)*90)*7+Math.round(p.getY(i)*90)*13+Math.round(p.getZ(i)*90)*3);p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*.8,p.getZ(i)*k)}brG.computeVertexNormals()}
const brM=inst(F(brG,'#8b857a'),koerper(),150);
// ================= Nachbearbeitung: nur ein weiches Leuchten, in 8 Bit und kleiner Aufloesung. Auf der kleinsten Stufe entfaellt sie ganz.
const voll=new T.Mesh(new T.PlaneGeometry(2,2)),VS=new T.Scene(),VC=new T.Camera();
voll.frustumCulled=false;
VS.add(voll);
const hell=pass({t:{value:null},w_:{value:null},wa:{value:0},px:{value:new T.Vector2()}},`uniform sampler2D t,w_;uniform float wa;uniform vec2 px;void main(){vec3 c=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb;c*=.25;if(wa>.5){vec4 W=texture2D(w_,u);c=c*(1.-W.a)+W.rgb;}float m=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.52,1.,m),1.);}`);
const weich=pass({t:{value:null},d:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.20;c+=(texture2D(t,u+d*1.4).rgb+texture2D(t,u-d*1.4).rgb)*.22;c+=(texture2D(t,u+d*3.4).rgb+texture2D(t,u-d*3.4).rgb)*.13;c+=(texture2D(t,u+d*6.).rgb+texture2D(t,u-d*6.).rgb)*.05;gl_FragColor=vec4(c,1.);}`);
const fertig=pass({w_:{value:null},wa:{value:0},bw:{value:new T.Vector2()},bm:{value:new T.Vector2(.5,.5)},t:{value:null},g1:{value:null},ab:{value:0},not:{value:0},rf_:{value:new T.Vector3(.8,.03,.02)},satt:{value:1},zeit_:{value:0},sch:{value:new T.Vector3()},gs:{value:1},kant:{value:0}},`uniform vec2 bw,bm;uniform sampler2D t,g1,w_;uniform float wa;uniform vec3 sch;uniform float kant;uniform vec3 rf_;uniform float ab,not,satt,zeit_,gs;`.replace(/\bnot\b/,'rotr')+`void main(){vec2 q=u-.5;vec3 c=texture2D(t,u).rgb;if(ab>.001){c.r=texture2D(t,u+q*ab).r;c.b=texture2D(t,u-q*ab).b;}if(sch.z>.01||kant>.5){vec3 A=texture2D(t,u+vec2(sch.x,0.)).rgb,B=texture2D(t,u-vec2(sch.x,0.)).rgb,C=texture2D(t,u+vec2(0.,sch.y)).rgb,D=texture2D(t,u-vec2(0.,sch.y)).rgb,lo=min(c,min(min(A,B),min(C,D))),hi=max(c,max(max(A,B),max(C,D)));vec3 H=vec3(.3,.59,.11);float ko=dot(hi-lo,H);if(kant>.5&&ko>.06){vec2 gr=vec2(dot(A-B,H),dot(C-D,H)),ta=vec2(-gr.y,gr.x)/max(length(gr),1e-3)*sch.xy;${MMC.matches?'vec3 E=(texture2D(t,u+ta*1.05).rgb+texture2D(t,u-ta*1.05).rgb)*.4+c*.2;':'vec3 E=(texture2D(t,u+ta*.6).rgb+texture2D(t,u-ta*.6).rgb)*.3+(texture2D(t,u+ta*1.6).rgb+texture2D(t,u-ta*1.6).rgb)*.2;'}c=mix(c,E,smoothstep(.06,.17,ko)*.85);if(sch.z>.9)c=clamp(c+(c-(A+B+C+D)*.25)*(sch.z-.85)*.8,lo-(hi-lo)*.1,hi+(hi-lo)*.1);}else c=clamp(c+(c-(A+B+C+D)*.25)*sch.z,lo-(hi-lo)*max(.18,sch.z*.24),hi+(hi-lo)*max(.18,sch.z*.24));}if(dot(bw,bw)>1e-7){vec2 e=u-bm;e.x*=1.4;float m=smoothstep(.05,.24,length(e));if(m>.01){${MMC.matches?'vec3 s=c+texture2D(t,u+bw).rgb+texture2D(t,u-bw).rgb+texture2D(t,u+bw*.5).rgb+texture2D(t,u-bw*.5).rgb;c=mix(c,s*.2,m);':'vec3 s=c+texture2D(t,u+bw).rgb+texture2D(t,u-bw).rgb+texture2D(t,u+bw*.66).rgb+texture2D(t,u-bw*.66).rgb+texture2D(t,u+bw*.33).rgb+texture2D(t,u-bw*.33).rgb;c=mix(c,s/7.,m);'}}}if(wa>.5){/* Rauch liegt in halber Groesse vor: vier versetzte Proben machen die Kanten an Figuren weich */vec2 o=sch.xy*vec2(1.1,-1.1),O=sch.xy*1.1;vec4 W=texture2D(w_,u);/* ohne Rauch an dieser Stelle reicht eine Probe */if(W.a+W.r+W.g+W.b>.004){W=(texture2D(w_,u+o)+texture2D(w_,u-o)+texture2D(w_,u+O)+texture2D(w_,u-O))*.25;c=c*(1.-W.a)+W.rgb;}}vec3 g=texture2D(g1,u).rgb*.62*gs;c=1.-(1.-c)*(1.-min(g,1.));float l=dot(c,vec3(.3,.59,.11)),v=dot(q,q);c=mix(vec3(l),c,satt)*(1.-v*.45);c=mix(c,rf_,rotr*smoothstep(.08,.5,v));c+=(fract(sin(dot(gl_FragCoord.xy+zeit_*61.,vec2(12.9898,78.233)))*43758.5)-.5)*.005;gl_FragColor=vec4(c,1.);}`);
fertig.uniforms.rotr=fertig.uniforms.not;
const breit=pass({t:{value:null},d:{value:new T.Vector2()}},`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.13;for(float i=1.;i<7.;i++){float w=.13*exp(-i*i*.075);c+=(texture2D(t,u+d*i).rgb+texture2D(t,u-d*i).rgb)*w;}gl_FragColor=vec4(c,1.);}`);
// Kamera: isometrisch oder Ego. Ego laesst sich im Spiel per Knopf umschalten.
let ego=false,egoW=0,egoP=0;
let dreh=false;
let drehW=false;
try{drehW=dreh=localStorage.getItem('sr-dreh')==='1'}catch{}
/* Drehbar: Beim Umschauen dreht sich der Raum um die Figur, sie schaut immer nach oben im Bild. Steuerung wie in der Ego-Ansicht (egoW = Blickrichtung) */
let IY=Math.PI/4;
let drAb=0,drTr=0;
try{drAb=clamp(+localStorage.getItem('sr-drab')||0,0,90);drTr=+localStorage.getItem('sr-drtr')?1:0}catch{}
// Liegt eine Stelle im Bild? Alles andere wird nicht gezeichnet, nicht bewegt und bekommt keine Teilchen
const bPV=new T.Matrix4();
// Vollbild am PC: Der Browser erlaubt es erst nach einem Klick oder Tastendruck, darum beim ersten davon
let vollAn=null;
try{vollAn=localStorage.getItem('sr-voll')}catch{}
const vollKann=!!document.documentElement.requestFullscreen&&MMF.matches;
for(const k of['pointerup','keydown'])addEventListener(k,e=>{if(vollWar||!vollWill()||!e.isTrusted||e.key==='F11'||e.key==='Escape'||e.target?.closest?.('#gvoll'))return;vollB(true)},true);
let kamAb=.85;
try{kamAb=clamp(+localStorage.getItem('sr-kamab3')||.85,.5,1)}catch{}
window.__blitzAus=()=>{strobo=false;merke('kurzschluss-strobo','aus')};
let lookDr=0,lookY=0;
let feinA=1;
addEventListener('resize',()=>{groesse();if(typeof zug!=='undefined'&&zug)knueppelWeg()});
if(navigator.standalone)for(const t of[80,400,1200,3000,6000])setTimeout(()=>{if(innerHeight!==H||innerWidth!==B)groesse()},t);
R.info.autoReset=false;
// Bewegungsunschaerfe: wie weit ist ein fester Punkt am Boden seit dem letzten Bild gewandert? In diese Richtung wird verwischt, die eigene Figur bleibt scharf
let unsch=.05;
try{const q=localStorage.getItem('sr-unsch');if(q!==null)unsch=clamp(+q||0,0,1)}catch{}
const SL={p:new T.Vector3(),a:new T.Vector3(),b:new T.Vector3(),m:new T.Matrix4(),x:0,y:0,ok:0};
const LBM=new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,vertexShader:'uniform vec3 lmo;varying vec3 p;void main(){vec2 q=lmo.xy+position.xy*.5/lmo.z;p=vec3(q.x,0.,q.y);gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:LICHT+BODL+'varying vec3 p;void main(){vec3 g;gl_FragColor=vec4(lichtB(p,vec3(0.,1.,0.),1.,0.,schat(p.xz),1.,g),sehe(p));}'}),LBQ=new T.Mesh(new T.PlaneGeometry(2,2),LBM),LBS=new T.Scene();
LBQ.frustumCulled=false;
LBS.add(LBQ);
const glF=(()=>{const g=R.getContext(),o=g.frontFace.bind(g);let um=false,jetzt=g.CCW;g.frontFace=m=>{jetzt=m;o(um?(m===g.CW?g.CCW:g.CW):m)};return an=>{um=an;g.frontFace(jetzt)}})();
const spOrt=new T.Vector3(),spA_=new T.Vector3(),spB_=new T.Vector3();
const fein_=MMF.matches;
S.matrixWorldAutoUpdate=false;
let grafWeg=0,grafUhr=0;
/* Das Handy darf einer Seite den Grafikspeicher jederzeit wegnehmen, etwa nach einem Anruf oder wenn er knapp wird. Bilder und Netze laedt three selbst wieder hoch. Alles, was die Grafikkarte einmal gemalt hat, muss neu gemalt werden */
{const c_=R.domElement;let ka=null;const weg=()=>{ka?.remove();ka=null},frag=()=>{if(ka||!grafWeg)return;if(document.hidden){grafUhr=setTimeout(frag,3000);return}ka=document.createElement('button');ka.id='grafNeu';ka.className='haupt';ka.textContent=W('Bild ist weg. Tippen zum Neuladen','Picture lost. Tap to reload');ka.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:99;padding:18px 24px;width:auto;max-width:86vw';ka.onclick=()=>location.reload();document.body.append(ka)};
c_.addEventListener('webglcontextlost',e=>{e.preventDefault();grafWeg=1;if(allein())halt(true);clearTimeout(grafUhr);grafUhr=setTimeout(frag,5000)});
c_.addEventListener('webglcontextrestored',()=>{grafWeg=0;clearTimeout(grafUhr);weg();setz_blNeu(1);smV=0;hoNr=-1;gem.length=0;ruhe_=40;alt=0;spRT?.dispose();setz_spRT(null);HOU.spT.value=null;hautRT?.dispose();setz_hautRT(null);portRT?.dispose();setz_portRT(null);malP=0;
for(const i in RB){const q=RB[i];q.bk?.dispose();q.wk?.dispose();q.bk=q.wk=null;for(const m of q.m.material){m.uniforms.bk?.value.set(0,0,0,0);if(m.defines?.FERTIG){delete m.defines.FERTIG;m.needsUpdate=true}}}
/* Kommt das am Handy vor, war der Speicher knapp: ab jetzt eine Stufe sparsamer */if(HANDY&&stufe>1)setzStufe(1);else groesse()})}
// ================= Ablauf
let profil={marken:0,kauf:{},held:'blitz',helden:['blitz'],nacht:1,wahl:1,ou:Look.start,teile:[],skins:{},lack:[],st:{}};
try{Object.assign(profil,JSON.parse(localStorage.getItem('kurzschluss-profil')||'{}'))}catch{}
if(profil.lv!==2){profil.lv=2;profil.ou=Look.start}
profil.ou=Look.ersetze(Look.text(Look.ohneDoppelt(Look.lies(profil.ou))));if(Array.isArray(profil.outf)){profil.outf=profil.outf.map(Look.ersetze);/* Outfit, das man gerade traegt: Effekte dazuschreiben */if(!Array.isArray(profil.outs))profil.outs=profil.outf.map(o=>o&&o===profil.ou?Kz.an(profil):null)}
{/* doppelte Teile: Marken zurueck, Grundteil bekommt man dafuer */let z=0;const gr=[];profil.teile=profil.teile.filter(n=>{const d=Look.DOPPELT[n];if(!d)return true;const p=Look.preis(n),D_=profil.dop??=[];if(!D_.includes(n)){D_.push(n);z+=typeof p==='number'?p:0;if(Look.preis(d[0])&&!profil.teile.includes(d[0]))gr.push(d[0])}return false});profil.teile.push(...new Set(gr));if(z){profil.marken+=z;profil.dopR=(profil.dopR||0)+z}}
/* Rote Punkte: Was man noch nicht angeschaut hat. gs.k = gesehene Stufen je Upgrade, gs.w = gesehenes Level je Waffe, gs.g = angeschaute Waffen. Alles waechst nur, so vertraegt es sich mit dem Abgleich der Geraete */
function neuStart(){const alt=(profil.st?.spiele||0)>0;if(!profil.gs){const g={k:{},w:{},g:{}};for(const id in Ki.TEILE)g.k[id]=Ki.frei(profil,id);for(const id of Wa.WL){g.w[id]=Azb.level(profil.st['kw_'+id]||0);if(!alt||Wa.WL.indexOf(id)<=Wa.WL.indexOf('ksg'))g.g[id]=1}profil.gs=g}profil.gs.k??={};profil.gs.w??={};profil.gs.g??={};if(!profil.gs.t){profil.gs.t={};for(const id of Wa.WL)profil.gs.t[id]=profil.st['kw_'+id]||0}}
const neuK=id=>Ki.frei(profil,id)>(profil.gs.k[id]||0),neuKG=g=>Ki.ids(g).some(neuK),neuG=id=>!profil.gs.g[id],neuA=(id,a)=>{const A=Wa.WAFFE[id],v=profil.gs.w[id]||1,n=Azb.level(profil.st['kw_'+id]||0);return!A.wun&&n>v&&((!a||a==='p')&&Azb.PLATZ.some(q=>q[0]>v&&q[0]<=n)||a!=='p'&&Azb.fuer(A).some(q=>q.lv>v&&q.lv<=n&&(!a||q.a===a||q.k===a)))};
/* Aufsaetze und Tarnungen, die seit dem letzten Hinsehen dazugekommen sind */
const neuAL=id=>{const A=Wa.WAFFE[id],v=profil.gs.w[id]||1,n=Azb.level(profil.st['kw_'+id]||0);return A.wun||n<=v?0:Azb.fuer(A).filter(q=>q.lv>v&&q.lv<=n).length+Azb.PLATZ.filter(q=>q[0]>v&&q[0]<=n).length},neuCL=(id,v=profil.gs.t[id]||0)=>{const n=profil.st['kw_'+id]||0;return n>v?Mod.KWT.filter(q=>q[1]>v&&q[1]<=n).map(q=>q[0]):[]},neuW=id=>neuG(id)||neuA(id)||neuCL(id).length>0,schildN=id=>{const l=[];if(neuG(id))l.push(['ng_',W('Neue Waffe','New gun')]);if(neuA(id))l.push(['na_',W('Aufsatz','Attachment')]);if(neuCL(id).length)l.push(['nc_',W('Tarnung','Camo')]);return l.length?`<span class="nb_">${l.map(([k,t])=>`<var class="${k}">${t}</var>`).join('')}</span>`:''},zahlN=n=>n?`<em class="neu__">${n} ${W('neu','new')}</em>`:'',PKT=an=>an?`<u class="np_" aria-label="${W('Neu','New')}"></u>`:'';
let kitNeu={},aufNe_={},tarNeu={};
const punkteB=()=>{if(!profil.gs)return;for(const[k,an]of[['laden2',['c','p','m','a'].some(neuKG)],['waffk',Wa.WL.some(neuW)]]){const b=$(k);let u=b.querySelector('.np_');if(an&&!u)b.insertAdjacentHTML('beforeend',PKT(1));else if(!an&&u)u.remove()}},waffGesehen=()=>{const t=katW(Wa.WL[lookW]);for(const id of Wa.WL)if(katW(id)===t)profil.gs.g[id]=1};
Tag.setzGabe(()=>{const l=[...new Set([0,1].flatMap(g=>Look.SLOTS.flatMap(q=>Look.liste(g,q)).concat(Look.MEHR.schmuck,Look.MEHR.anbau)))].filter(n=>{const p=Look.preis(n);return typeof p==='number'&&p>0&&!hatT(n)});if(!l.length)return'';const n=l[Math.floor(Math.random()*l.length)];profil.teile.push(n);return Look.NAMEN[n]?.[Sp.lang==='de'?0:1]||n});
let lookSkin=0;
/* wt = wann zuletzt etwas am Aussehen oder an der Auswahl geaendert wurde. Damit gewinnt beim Abgleich das neuere Geraet */
/* Vier Gruppen mit eigener Uhr: Wer am Handy nur die Waffe wechselt, ueberschreibt damit nicht die Spielerkarte vom PC. Es zaehlt nur, was jemand wirklich gedrueckt hat, nicht was das Spiel beim Start selbst geradezieht */
const wahlJ=()=>({pk:JSON.stringify(profil.pk||{}),ou:JSON.stringify([profil.ou,profil.outf,profil.outs,profil.spz]),sk:JSON.stringify([profil.skins,Object.entries(profil.auf||{}).map(q=>[q[0],q[1]?.a])]),ki:JSON.stringify([profil.held,profil.kit?.an,profil.kit?.i,profil.kit?.k])});
let wahlA=wahlJ(),handT=-1e9;for(const e of['pointerdown','click','keydown','input','change'])addEventListener(e,()=>{handT=performance.now()},true);
const sichern=fremd=>{const w=wahlJ();if(wahlA!==null&&fremd!==1&&performance.now()-handT<15000)for(const k in w)if(w[k]!==wahlA[k]){(profil.wtz??={})[k]=Date.now();profil.wt=Date.now()}wahlA=w;try{localStorage.setItem('kurzschluss-profil',JSON.stringify(profil))}catch{}Kt.bald()};
let fow_=0;
try{fow_=+localStorage.getItem('sr-fow')||0}catch{}
const kListe=a=>K_.AK_.filter(q=>a==='duell'||!q.irr);
let karten_={z:0,a:0,h:14};/* z Zombies, a Arenen und PVP, h Horde: dort ist Rotten City vorgewaehlt */
try{Object.assign(karten_,JSON.parse(localStorage.getItem('sr-karten')||'{}'))}catch{}
const koop={rolle:null,summen:{},alt:null,name:'',start:0,still:0};
const ARTEN_=['endlos','tour','zombie','duell','pvp'];
let pvm='tdm',pvg=8,pvk=0;
try{const q=JSON.parse(localStorage.getItem('sr-pvp')||'{}');if(['duell',...Pv.MODI].includes(q.m))pvm=q.m;if(Pv.GROESSE.includes(q.g))pvg=q.g;pvk=clamp(q.k|0,0,4)}catch{}
const pvMerk=()=>merke('sr-pvp',JSON.stringify({m:pvm,g:pvg,k:pvk})),mZ=a=>a==='zombie'||a==='pvp',pvN=()=>W({tdm:'Team Deathmatch',ffa:'Jeder gegen jeden',markt:'Schwarzmarkt',duell:'Duell'},{tdm:'Team Deathmatch',ffa:'Free for All',markt:'Black Market',duell:'Duel'});
let ALLES=!!window.__halt;
queueMicrotask(()=>{Erf.ruhe.an=!ALLES});
try{ALLES||=localStorage.getItem('sr-alles')==='1'}catch{}
/* Endlos und Tour ruhen gerade. Siebenmal auf die Versionsnummer tippen oeffnet sie */
const RUHT=a=>!ALLES&&(a==='endlos'||a==='tour');
/* So viele passen in eine Lobby. Ein Duell bleibt klein */
const pMax=a=>a==='duell'?4:8,pz_=()=>Math.min(platz_,pMax(koop.rolle?koop.art||art:art));
let art='zombie',nBots=0,zRek={};
try{const q=localStorage.getItem('kurzschluss-art');if(ARTEN_.includes(q)&&!RUHT(q))art=q;nBots=clamp(+localStorage.getItem('sr-bots')||0,0,7);zRek=JSON.parse(localStorage.getItem('sr-runden')||'{}')}catch{}
let s=L.neu(club,Math.random,'tour',{held:profil.held}),modus='start',zeit=0,wackel=0,langsam=0,faktor=1,ab=0,rest=0,alt=0,gesagt={},tippBis=0,puffer=null,kx=0,kz=0,zoom=1,strom=0,ko=0,letztStufe=-1,rekord=0;
try{rekord=+localStorage.getItem('kurzschluss-rekord')||0}catch{}
const ringe=[],lichter=[];
const ring=(x,z,r,f,l=.45)=>{if(ringe.length>7)ringe.shift();ringe.push({x,z,r,f,l,m:l})},leucht=(x,y,z,f,i,l)=>{if(lichter.length>=NF)lichter.shift();lichter.push({x,y,z,f,i,l,m:l})};
const CY=[.2,.65,1.25],WE=[.8,1.1,1.5],GE=[1.6,.9,.2],RT_=[1.8,.2,.2],MA=[1.5,.2,.8],RO=[1.6,.15,.08],GR=[.3,1.6,.6],OR=[1.6,.5,.1];
const held={};
const OBJ0={},AA=()=>s.art==='zombie'?'fass':AUTOART[s.club],WEGL=['saeule','gitter','turm','case','case2','kisten','truss','pult','kanal','kopf'];
function farben(){kartNeu();const f=CLUB[s.club],eng=s.art==='zombie'||s.arena;if(!OBJ0.da){OBJ0.da=1;for(const n of WEGL)OBJ0[n]=OBJ[n].l}for(const n of WEGL)OBJ[n].l=eng?[]:OBJ0[n];for(const[k,n]of[['bodD','_b'],['bodN','_b_n'],['wanD','_w']])U[k].value=tex(s.club+n);U.mass.value=f.mass;U.hell.value=f.hell;U.rim.value.set(f.rim);U.neonA.value.set(f.a);U.neonB.value.set(f.b);U.nassU.value=f.nass;U.stil.value=L.CLUBS.indexOf(s.club);for(const n of['fass','box','auto'])OBJ[n].l=[];for(const a of s.autos){stell(AA(),a.x,0,a.z,a.rz);if(s.art==='zombie')OBJ.fass.l.at(-1).r=K_.raumVon(a.x,a.z)}if(eng){for(const p of K_.PROP)if(OBJ[p.o]&&p.o!=='auto'){stell(p.o,p.x,0,p.z,p.ry,{kisten:1.35,case:1.22,case2:1.18}[p.o]||1);OBJ[p.o].l.at(-1).r=p.r}blut.length=LOE.length=0;for(const k in SHAL)delete SHAL[k];setz_schildF('')}objekte.x=99;sichten.clear();leichen.length=0;Rag.leer();U.heldF.value.set(L.HELDEN[s.held].farbe)}
// Ton pruefen: sagt, ob das Spiel wirklich etwas ausgibt oder ob es am Browser oder an Windows liegt
$('tontest').onclick=async()=>{const t=$('tontx');t.hidden=false;t.textContent=W('Hör hin …','Listen …');const r=await Ton.testen();t.textContent=!tonAn?W('Der Ton ist hier im Spiel ausgeschaltet.','Sound is turned off in the game.'):r==='zu'?W('Der Browser blockiert den Ton. Klick links neben der Adresse auf das Symbol und erlaube Ton für diese Seite.','The browser is blocking sound. Click the icon left of the address and allow sound for this page.'):r==='datei'?W('Die Töne konnten nicht geladen werden. Lade die Seite neu.','Sounds could not be loaded. Reload the page.'):r==='leise'?W('Die Regler für Musik und Effekte stehen auf 0.','The music and effects sliders are at 0.'):r==='gut'?W('Das Spiel gibt Ton aus. Hörst du nichts? Rechtsklick auf den Tab: Ist er stummgeschaltet? Sonst wähle darunter dein Ausgabegerät.','The game is playing sound. Hear nothing? Right-click the tab: is it muted? Otherwise choose your output device below.'):W('Es kommt kein Signal an. Lade die Seite neu und teste noch einmal.','No signal. Reload the page and test again.')};
// Jede Eingabe darf den Ton wecken, nicht nur Knoepfe
for(const a of['pointerup','keydown','touchend'])addEventListener(a,()=>Ton.wecken(),{capture:true,passive:true});
setInterval(()=>{if(!document.hidden)Ton.wacht()},1000);
/* Ohne eigene Wahl kommt bei jedem Spiel ein anderes unserer Stuecke */
const zufT=()=>{let g={};try{g=JSON.parse(localStorage.getItem('sr-titel6')||'{}')||{}}catch{}if(g[s.club])return wahlTitel[s.club];const l=Object.keys(Ton.TITEL).filter(k=>Ton.TITEL[k].club===s.club&&Ton.TITEL[k].von==='Rotten Rounds'&&Ton.TITEL[k].bpm>=142);return wahlTitel[s.club]=l[Math.random()*l.length|0]||wahlTitel[s.club]};
const titelStart=()=>{Ton.vorhoeren(modus==='start');Ton.start();Ton.gefahr(0);if(modus!=='spiel')Ton.szene('');else zufT();Ton.spiele(wahlTitel[s.club])};
/* Tipps zur Steuerung haben ihren eigenen Platz, alles andere (Power-ups, Hinweise) steht woanders */
const STEUER=new Set(['a','ego','u','dk1','b','c','fo','pe','sp','d','z1','un']);
let infoBis=0;
/* Steuerungstipps hoechstens dreimal, danach kennt man sie */
let tipN={};
try{tipN=JSON.parse(localStorage.getItem('sr-tipn'))||{}}catch{}
function sag(id,t,d=4){if(bmZ||gesagt[id])return;gesagt[id]=1;if(STEUER.has(id)&&id!=='un'){const n=tipN[id]|0;if(n>=3&&!s?.lern)return;tipN[id]=n+1;merke('sr-tipn',JSON.stringify(tipN))}const b=zeit+d*1.5+.8;if(STEUER.has(id)){$('tipp').textContent=t;tippBis=b}else{$('info').textContent=t;infoBis=b}}
// Einblendungen: grosse Meldungen (g) stehen fest oben in der Mitte und bleiben gut lesbar stehen, kleine schweben am Ort
$('mitte').onclick=()=>{scAn=!scAn;void 0};
const gros=[],groQ=[];
// Grosse Ansagen kommen nacheinander, nie zwei zugleich. Kleine Texte in der Welt suchen sich eine freie Stelle.
const wRand=u=>u>0?Mo.SFARBE[u]:'#9aa0ae';
function ruf(t,x,z,k='',unter='',art='rd_'){if(bmZ)return;if(k==='g'){if(groQ.some(q=>q.t===t))return;groQ.push({t,b:zeit+7,unter,art});while(groQ.length>2)groQ.shift();return}const d=document.createElement('div');d.textContent=t;d.className='ruf '+k;tmp.set(x,1.6,z).hoh().project(cam);const g=k==='t'?19:24,w=Math.min(B-20,t.length*g*.56+10),p=freiPl(clamp((tmp.x+1)/2*B,w/2+8,B-w/2-8),clamp((1-tmp.y)/2*H,B>H?70:200,H-(B>H?40:190)),w,g+8,9,k==='t'?1.3:1.9);if(!p){if(k==='t')return}const[X,Y]=p||[(tmp.x+1)/2*B,(1-tmp.y)/2*H];d.style.left=X+'px';d.style.top=Y+'px';$('rufe').append(d);setTimeout(()=>d.remove(),k==='t'?1300:1900)}
// OB: Namen, Zielmarken und Karten in diesem Bild; TWT: Texte, die gerade noch zu sehen sind. Jeder Eintrag [links, oben, rechts, unten]
const TOB=[],TWT=[];
let hudU=0,hudK=[],hudN=0;
const trifft=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1],belegt=r=>hudK.some(q=>trifft(q,r))||TOB.some(q=>trifft(q,r))||TWT.some(q=>q[4]>zeit&&trifft(q,r));
function freiPl(x,y,w,h,n,dauer){for(let i=TWT.length;i--;)if(TWT[i][4]<=zeit)TWT.splice(i,1);for(let i=0;i<n;i++){const X=clamp(x+(i>=5?(i%2?1:-1)*(w*.6+8):0),w/2+4,B-w/2-4),Y=y-(i%5)*(h+2),r=[X-w/2,Y-h/2-12,X+w/2,Y+h/2];if(Y>h&&!belegt(r)){TWT.push([...r,zeit+dauer]);return[X,Y]}}return null}
// Reihenfolge oben in der Mitte: neue Mission, dann Ansage, dann Tipp. Wer wartet, verliert keine Zeit.
let misR=0,misU=0;
let hudT=0;
function texte(){const mi=$('mis'),da=false,voll=false,sc=!$('score').hidden,dt=clamp(zeit-hudT,0,.1);hudT=zeit;while(groQ.length&&groQ[0].b<zeit)groQ.shift();
 if(!gros.length&&!voll&&!sc&&groQ.length){const d=document.createElement('div');const q=groQ.shift(),ms=q.unter?3000:1900;d.textContent=q.t;d.className='ruf g '+q.art;if(q.unter){const e=document.createElement('small');e.textContent=q.unter;d.append(e);d.style.animationDuration=ms/1e3+'s'}gros.push(d);$('rufe').append(d);setTimeout(()=>{d.remove();gros.length=0},ms)}
 const zu=da||sc;setze('tz',zu?1:0,v=>{$('tipp').style.visibility=$('info').style.visibility=v?'hidden':''});if(zu&&tippBis>zeit-.2)tippBis+=dt;if((zu||gros[0]?.classList.contains('pw_'))&&infoBis>zeit-.2)infoBis+=dt;
 // Plaetze ausmessen: Unter der Rundenanzeige (im Hochformat unter der Spielerliste) kommt die Mission, darunter Ansage oder Tipp
 setze('hk',(mi.hidden?0:1)+'/'+gros.length+zu+$('tipp').textContent.length+'/'+$('info').textContent.length+'/'+sc,()=>hudU=-9);if(zeit-hudU>1.1||hudU>zeit){hudU=zeit;const R_=i=>$(i).getBoundingClientRect();{const q=mi.hidden?null:R_('mis');misR=q?q.right:0;misU=q?q.bottom:0}setze('tm',Math.round(R_('links').bottom)+8,v=>$('hud').style.setProperty('--tm',v+'px'));const oben_=i=>{const e=$(i);if(B>H||!e||e.hidden)return 0;const q=R_(i);return q.width>12&&q.top<H*.4?q.bottom:0},t0=Math.round(Math.max(R_('mitte').bottom,$('damm').hidden?0:R_('damm').bottom,oben_('links'),oben_('perks'))+7),t1=t0+(B<H&&!mi.hidden&&!sc&&!Lay.frei('mis')?mi.offsetHeight+8:0);setze('t0',t0+'/'+t1,()=>{$('hud').style.setProperty('--t0',t0+'px');$('hud').style.setProperty('--t1',t1+'px')});hudN=0;hudK=['links','mitte','mis','tipp','info','score','kauf','macht','geist'].map($).filter(e=>e&&!e.hidden&&(e.id!=='tipp'&&e.id!=='info'||e.textContent&&!zu)&&(e.id!=='mis'||!sc)).concat(gros).map(e=>{const r=e.getBoundingClientRect();return[r.left-4,r.top-4,r.right+4,r.bottom+4]}).filter(r=>r[2]-r[0]>12);hudN=hudK.length;for(const i of['mini','waffe','laden_','granate','blitz','hinl','spring','ziel','pause','kamk','deckk','stell','panzer','ult','mess']){const e=$(i);if(!e||e.hidden)continue;const r=e.getBoundingClientRect();if(r.width>12)hudK.push([r.left,r.top,r.right,r.bottom])}}}
const uhr=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
let bestZeit={};
try{bestZeit=JSON.parse(localStorage.getItem('kurzschluss-zeit4')||'{}')}catch{}
const zeige=i=>{for(const k of['start','wahl','halt','ende','shop','lobby','kaempfer','optionen','look','runde','neues','feedb','geldb','bonus','njgr','messung','profil_','karted','freunde','besten','wie','hallo','erfolge','lernb','geschenk'])$(k).hidden=k!==i;if(modus==='spiel'||modus==='pause'||modus==='ende')i?mausFrei():mausFang();$('mess').style.visibility=i==='messung'?'hidden':'';if(i==='runde')lobbyB()};
const hudArt=()=>('neu '+s.art)+(s.spl?' spl':'')+(s.pv?' pvp '+s.pv.m:'');
function neuesSpiel(){bmEnde();bmS=null;Bm.leer();Ton.start();Rd.still();Rd.setzRauschen(RAUSCH);setTimeout(()=>{if(s&&!grafWeg)Rd.vorbereiten(R,s.kit?.c,s.art==='zombie'&&!s.pv)},1500);if((koop.rolle?koop.art:art)==='zombie')setTimeout(()=>Ton.ansageLaden(Sp.lang),3000);bilanz(0);{const k=koop.rolle;const ar=k?koop.art||'endlos':art;const pv=ar==='pvp'?k==='gast'?koop.pv:{m:pvm,g:pvg}:null;s=L.neu(club,Math.random,pv?'zombie':ar,{extra:ar==='duell'||pv?{}:profil.kauf,held:profil.held,nacht:k?koop.nacht||1:art==='endlos'?profil.wahl:1,karte:k?koop.karte||0:karteVon(ar)});s.an_=1;s.ichId=k==='gast'?Netz.ichId():'host';s.njAus=k!=='gast'&&!njs_;if(ar==='zombie'&&!pv&&(k==='host'||!k)&&exp_)s.exp=1;if(ar==='zombie'&&!pv&&(k?koop.hor:hor_)&&!s.test){s.horde=1;s.hMax=hMax_();s.geld=1500;s.w.l.unshift(Wa.neueWaffe('uzi'));s.w.i=0;Da.neu(s);Wg.neu(s);if((k?koop.hor:hor_)===2&&s.wg){We.neu(s,k==='gast'||weltNeu?null:profil.wes);weltNeu=false}}if(pv)Pv.start(s,{...pv,kl:pvk});if(s.art==='zombie'&&!pv&&(k?koop.spl:spl_)){s.spl=1;s.xpZiel=6;s.truhe=0;setTimeout(()=>modus==='spiel'&&s.spl&&sag('spl',W('Mit Splittern und Upgrades','With shards and upgrades'),3),5200)}if(s.art==='zombie'&&!pv){const v=profil.vt||{};s.geld+=250*(v.geld||0);s.h.pz=Math.min(3,v.panzer||0);s.eq.gran+=v.gran||0}if(s.art==='zombie'&&!pv)Ki.anlegen(s,profil);if(s.art==='zombie'&&!pv&&!s.db){const v=profil.vt||{};s.eq.pl=Math.min(5,(s.eq.pl||0)+(v.platten||0));if(v.leben){s.zweite=(s.zweite||0)+(v.leben>2?2:1);if(v.leben>1){s.h.max++;s.h.hp=s.h.max}}if(v.waffe){const w=Wa.neueWaffe(v.waffe>1?'sturm':'uzi');if(v.waffe>2)w.up=1;s.w.l.unshift(w);s.w.i=0}if(v.start){s.eq.turm=v.start>2?2:1;if(v.start>1)s.eq.mine=(s.eq.mine||0)+2}}s.aufs=ar==='zombie'?Azb.alle(profil,Wa.WAFFE):null;feldF.length=0;s.gAlt=s.geld;s.verd=0;scAn=0;groQ.length=0;TWT.length=0;setz_misE(null);setz_xpEnde(0);s.szl=[];s.vor_={boss:profil.st.boss||0,mission:profil.st.mission||0};s.zMax=zMax_;s.ichId=k==='gast'?Netz.ichId():'host';s.saat=(k&&koop.start||Date.now())%1e6;s.fow=ar==='duell'||pv?!pv&&Wa.irr(s)?2:k?koop.fow||0:fow_:0;Netz.setzBots({});if(!k&&(nBots>0||ar==='duell'||pv)){s.koop={rolle:'host',mit:{},lokal:1};Wa.botsNeu(s,pv?pv.g-1:ar==='duell'?Math.max(1,nBots):nBots,false);Object.assign(s.koop.mit,s.bots);for(const q in kumpel)delete kumpel[q]}if(k){s.koop={rolle:k,mit:{}};if(k==='host'){const m=Netz.kollegen().length,n=pv?Math.max(0,pv.g-1-m):Math.max(Math.min(nBots,pz_()-1-m),ar==='duell'&&!m?1:0);if(n>0)Wa.botsNeu(s,n,true);s.netz=true;erb={}}koop.summen={start:koop.start};koop.alt=null;koop.still=0;Netz.yieldSchaden.length=0;for(const q in kumpel)delete kumpel[q]}}if(s.art==='zombie'&&!s.pv&&!s.bots&&allein()){s.zweite++;s.frei1=1;TOA.push([W('Allein unterwegs','On your own'),W('Einmal stehst du von selbst wieder auf','You get back up once for free'),W('Auch ohne Perk. Danach ist Schluss.','No perk needed. After that it is over.')])}$('kfeed').textContent='';for(const k in KFD)delete KFD[k];modus='spiel';markenWeg();farben();gesagt={};strom=0;letztStufe=-1;puffer=null;zug=null;ringe.length=lichter.length=0;setz_blitze([]);zeige('');$('hud').hidden=false;$('hud').className=hudArt();hz={};if(s.art==='zombie'&&!s.pv)tafel();zielLos();Ton.gedaempft(false);titelStart();Ton.kombo(0);
 if(s.art==='zombie'||s.arena)ruf((s.art==='zombie'?K_.ZK:K_.AK_)[s.karte].name,s.h.x,s.h.z-3,'g');sag('a',Pad.p.an?W(`Links laufen, rechts umschauen, ${Pad.taste(6)} zielen, ${Pad.taste(7)} schießen, ${Pad.taste(1)} Slide, R3 hinlegen, ${Pad.taste(0)} kaufen oder springen, ${Pad.taste(2)} nachladen, Select halten für die Punktetafel.`,`Left stick to move, right stick to look around, ${Pad.taste(6)} to aim, ${Pad.taste(7)} to shoot, ${Pad.taste(1)} to slide, R3 to go prone, ${Pad.taste(0)} to buy or jump, ${Pad.taste(2)} to reload, hold Select for the scoreboard.`):MMF.matches?W('WASD laufen, Shift rennen, rechte Maustaste anvisieren, linke schießen, Leertaste springen, C rutschen, X Fähigkeit, Strg hinlegen (beim Laufen hechten), F kaufen und benutzen, E Granate, G Panzerplatte, Q aufstellen, V Perspektive, 1 bis 3 Waffe wechseln, Mausrad Kameraabstand, R nachladen, Tab halten für die Punktetafel.','WASD to move, Shift to sprint, right mouse button to aim, left to shoot, space to jump, C to slide, X for your ability, Ctrl to go prone (dive while moving), F to buy and use, E grenade, G armor plate, Q to place, V view, 1 to 3 to switch guns, mouse wheel for camera distance, R to reload, hold Tab for the scoreboard.'):W('Links ziehen: laufen. Rechts am Fadenkreuz ziehen: zielen und schießen.','Drag on the left to run. Drag the crosshair on the right to aim and shoot.'),5)}
const ICON={kette:'<path d="M8 14 26 24 20 34 42 30 36 44 56 50" /><circle cx="8" cy="14" r="4"/><circle cx="42" cy="30" r="4"/><circle cx="56" cy="50" r="4"/>',welle:'<circle cx="32" cy="32" r="7"/><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="25"/>',kugel:'<circle cx="32" cy="32" r="21" stroke-dasharray="5 8"/><circle cx="32" cy="11" r="6" fill="currentColor"/><circle cx="50" cy="43" r="6" fill="currentColor"/><circle cx="14" cy="43" r="6" fill="currentColor"/>',akku:'<rect x="10" y="20" width="40" height="24" rx="5"/><path d="M55 28v8M19 27v10M28 27v10M37 27v10"/>',spur:'<path d="M8 52C18 40 14 32 26 30S40 20 54 10"/><path d="M20 54c6-5 6-9 13-11M34 50c4-6 9-7 14-14"/>',gewitter:'<path d="M18 28a10 10 0 0 1 3-19 14 14 0 0 1 26 3 8 8 0 0 1 0 16z"/><path d="M34 32 26 44h9l-5 13"/>',echo:'<path d="M12 48 34 26M24 25h11v11"/><path d="M28 52 52 28M41 27h12v12" stroke-dasharray="5 5"/>',laser:'<path d="M10 32h44"/><path d="M10 24v16M46 24l8 8-8 8M20 20l4 4M20 44l4-4"/>',platten:'<circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="8"/><path d="M32 18a14 14 0 0 1 14 14"/>',raketen:'<path d="M42 10c8-2 12 2 10 10L34 38l-10-8zM24 30l-10 2-4 8 12-2M34 38l-2 10-8 6 2-12M14 50l8-8"/>',bass:'<path d="M10 24h8l12-10v36L18 40h-8z"/><path d="M38 24c4 5 4 11 0 16M46 17c8 9 8 21 0 30"/>',drohne:'<circle cx="32" cy="34" r="11"/><circle cx="32" cy="34" r="3" fill="currentColor"/><path d="M12 18h14M38 18h14M19 18l6 8M45 18l-6 8"/>',nebel:'<path d="M12 40c0-8 8-10 11-7 1-9 17-10 18 0 8-2 12 4 10 9"/><path d="M12 48h30M22 55h30"/>',strobo:'<circle cx="32" cy="32" r="9"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/>',magnet:'<path d="M16 12v22a16 16 0 0 0 32 0V12H38v22a6 6 0 0 1-12 0V12z"/><path d="M16 21h10M38 21h10M10 52l5-5M54 52l-5-5M32 60v-5"/>',tempo:'<path d="M10 42V26l10 4 8-6 12 12c6 3 14 2 14 8v4H10z"/><path d="M28 34l4-4M34 39l4-4"/>',herz:'<rect x="20" y="14" width="24" height="42" rx="5"/><path d="M28 9h8M32 26v18M23 35h18"/>'},KF={laser:'#ff5140',platten:'#ff4a9e',raketen:'#ffb02a',bass:'#b18cff',drohne:'#7dff9e',nebel:'#7dff2a',strobo:'#ffffff',tempo:'#ffc93f',magnet:'#59e6ff',kette:'#59e6ff',welle:'#ff4a9e',kugel:'#ffc93f',akku:'#7dff9e',spur:'#59e6ff',gewitter:'#b18cff',echo:'#ff4a9e',herz:'#7dff9e'};
let wahlAb=0;
function karten(){wahlAb=performance.now()+260;$('mischen').hidden=s.mischen<1;$('mischen').textContent=W('Neu mischen','Reroll')+' ('+s.mischen+')';$('karten').className=s.karten.length>3?'vier':'';$('karten').innerHTML=s.karten.map((k,i)=>{if(k.startsWith('evo:')){const w=k.slice(4),e=L.EVO[w];return`<button class="evo" data-k="${k}" style="--f:#ff4350"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${ICON[w]}</svg><span><b>${e[1]}</b><u>${W('Verwandlung','Evolution')}</u><small>${e[2]}</small></span></button>`}const n=L.stufe(s,k),pa=L.EVO[k]&&!s.evo[k]?L.KARTEN[L.EVO[k][0]][0]:'';return`<button data-k="${k}" style="--f:${KF[k]};animation-delay:${i*70}ms"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg><span><b>${L.KARTEN[k][0]}</b>${n?'':`<u>${W('Neu','New')}</u>`}<small>${n?L.KARTEN[k][2]:L.KARTEN[k][1]}${pa&&n>1?` <i class="pa">${W(`Mit ${pa} auf Stufe 5: Verwandlung`,`Evolves with ${pa} at level 5`)}</i>`:''}</small><em>${[1,2,3,4,5].map(j=>`<i class="${j<=n?'an':j===n+1?'neu':''}"></i>`).join('')}</em></span></button>`}).join('');zeige('wahl');K('stufe',{laut:.8});Ton.gedaempft(true);knueppelWeg()}
$('karten').onclick=e=>{const b=e.target.closest('button');if(!b||performance.now()<wahlAb||!s.karten)return;K(b.dataset.k.startsWith('evo:')?'klick':'wahl',{laut:.8});L.waehle(s,b.dataset.k);zeige('');Ton.gedaempft(false);alt=0};
const raus_=(b,on)=>{b.innerHTML=on?W('Lobby verlassen<small>(Hauptmenü)</small>','Leave lobby<small>(main menu)</small>'):W('Hauptmenü','Main menu')};
function haltKn(){haltL();const on=!!koop.rolle;$('zlobby2').textContent=W('Zurück zur Lobby','Back to lobby');$('zlobby2').hidden=koop.rolle!=='host';$('aufgeben').hidden=koop.rolle==='gast';raus_($('zurueck'),on)}
// Echte Mitspieler da? Sonst darf das Spiel stehen bleiben, auch in einer offenen Lobby mit Bots
const allein=()=>!s.koop||!!s.koop.lokal||koop.rolle==='host'&&!Netz.kollegen().length;
function halt(an){if(mess_||an&&modus!=='spiel'||modus==='ende'||modus==='start')return;if(!an&&modus==='spiel'&&!$('halt').hidden){zeige('');return}if(!allein()){haltKn();$('halt').hidden?zeige(an?'halt':''):zeige('');return}if(!an&&modus!=='pause')return;modus=an?'pause':'spiel';if(an){setz_pauseT(0);haltKn();zeige('halt');Ton.gedaempft(true);knueppelWeg()}else{zeige(s.modus==='wahl'?'wahl':'');Ton.gedaempft(s.modus==='wahl');alt=0}}
// Sicherheitsnetz: Ist das Spiel vorbei oder angehalten und trotzdem kein Fenster zu sehen, kommt das passende von selbst zurueck
setInterval(()=>{if(window.__halt||mess_||modus!=='ende'&&modus!=='pause'&&modus!=='start')return;if(BLATT.some(k=>k!=='hallo'&&!$(k).hidden)||tafelAn||!$('hallo').hidden)return;zeige(modus==='ende'?'ende':modus==='pause'?'halt':'start')},700);
$('nochmal').onclick=()=>koop.rolle==='host'?koopStart():koop.rolle==='gast'?(zeige('runde'),lobby()):neuesSpiel();
$('aufgeben').onclick=()=>koop.rolle==='host'?koopStart():koop.rolle?0:neuesSpiel();
$('pause').onclick=()=>halt(true);
$('weiter').onclick=()=>halt(false);
const neuerClub=()=>{club=s.club;farben();strom=0;$('hud').className=hudArt();titelStart();gesagt.n=0;sag('n',CLUB[club].name+W(': Hier sind sie stärker.',': They are stronger here.'),4)};
$('nacht').onclick=()=>{Ton.start();club=L.CLUBS[(L.CLUBS.indexOf(s.club)+1)%4];L.naechsterClub(s,club);modus='spiel';farben();strom=0;zeige('');$('hud').hidden=false;$('hud').className=hudArt();Ton.gedaempft(false);titelStart();gesagt.n=0;sag('n',CLUB[club].name+W(': Hier sind sie stärker.',': They are stronger here.'),4)};
for(const b of $('pvm').children)b.onclick=()=>{if(koop.rolle==='gast')return;pvm=b.dataset.m;pvMerk();art=pvm==='duell'?'duell':'pvp';merke('kurzschluss-art',art);K('tab',{laut:.6});menue();lobby()};
$('pvgw').onclick=e=>{const n=+e.target.closest('button')?.dataset.n;if(!n||koop.rolle==='gast')return;pvg=n;pvMerk();lobbyB()};
for(const b of document.querySelectorAll('[data-art]'))b.onclick=()=>{if(RUHT(b.dataset.art)){K('leer',{laut:.35});$('modt').textContent=W('Dieser Modus wird gerade überarbeitet und kommt in einem späteren Update zurück.','This mode is being reworked and will return in a later update.');return}art=b.dataset.art;hor_=false;if(art==='pvp'&&pvm==='duell')art='duell';merke('kurzschluss-art',art);menue();lobby()};
const lobbyZu=()=>{try{$('mname').value=localStorage.getItem('kurzschluss-name')||''}catch{}menue();zeige('runde');lobby()};
$('play').onclick=()=>{if(mussLernen()){lernStart();s.lern.neu=1;lernFenster();return}wieAuf()};
// Wer neu ist, macht zuerst die Uebungsrunde. Ausnahme: Man wurde gerade in eine Runde eingeladen
const lernNeu=()=>{try{return localStorage.getItem('sr-lernneu')==='1'}catch{return false}},mussLernen=()=>!window.__halt&&(lernNeu()||!profil.lernd&&(profil.stufe||0)<5&&!(profil.pr>0)&&(profil.st.spiele||0)<5)&&!Netz.linkCode()&&!Netz.imSaal()&&!koop.rolle;
$('losk').onclick=()=>{if(Netz.zustand==='verbindet'&&!Netz.imSaal())return;if(koop.rolle==='gast')return;if(koop.rolle==='host')return koopStart();koop.rolle=null;neuesSpiel()};
$('mein').onclick=async()=>{$('lname').value=$('mname').value;await $('lauf').onclick();menue()};
$('mbei').onclick=()=>{const n=$('mname').value;lobbyAuf();if(n)$('lname').value=n};
$('maus_').onclick=()=>{Netz.verlasse();koop.rolle=null;$('halt').hidden=true;menue();if(location.search)history.replaceState(null,'',location.pathname);zeige('start')};
$('fow').onclick=e=>{const q=e.target.dataset.f;if(q===undefined||$('fow').classList.contains('fest'))return;fow_=+q;merke('sr-fow',fow_);menue();lobbyB()};
const kFach=a=>a==='zombie'?hor_?'h':'z':'a',karteVon=a=>{if(a==='zombie'&&hor_===2)return K_.ZK.length-1;const l=mZ(a)?K_.ZK:kListe(a),i=clamp(karten_[kFach(a)]||0,0,l.length-1);return l[i].hor&&kFach(a)!=='h'?0:i},kartName=a=>(a==='zombie'?K_.ZK:K_.AK_)[karteVon(a)].name,kartSchritt=(a,d)=>{const l=(mZ(a)?K_.ZK:kListe(a)).length;{let n=(karteVon(a)+d+l)%l;if(mZ(a)&&K_.ZK[n].hor&&kFach(a)!=='h')n=(n+d+l)%l;karten_[kFach(a)]=n}merke('sr-karten',JSON.stringify(karten_));menue();lobby()};
$('kminus').onclick=()=>kartSchritt(art,-1);
$('kplus').onclick=()=>kartSchritt(art,1);
$('km2').onclick=()=>kartSchritt(koop.art||'endlos',-1);
$('kp2').onclick=()=>kartSchritt(koop.art||'endlos',1);
const botZahl=d=>{const m=0;nBots=clamp(Math.max(nBots,m)+d,m,pMax(art)-1);merke('sr-bots',nBots);menue();lobby()};
$('bminus').onclick=$('bm2').onclick=()=>botZahl(-1);
$('bplus').onclick=$('bp2').onclick=()=>botZahl(1);
$('lart').onclick=e=>{const q=e.target.dataset.la;if(q){koop.art=q;merke('sr-lart',q);lobby()}};
let neuGelesen='';
try{neuGelesen=localStorage.getItem('sr-neu')||''}catch{}
$('rundek').onclick=()=>{menue();zeige('runde')};
$('kartenw').onclick=e=>{const b=e.target.closest('button');if(!b)return;karten_[kFach(art)]=+b.dataset.k;merke('sr-karten',JSON.stringify(karten_));menue();lobbyB()};
const HSYM={blitz:'<svg viewBox="0 0 24 24"><path d="M14 1 4 14h6l-2 9L19 9h-7z"/></svg>',klinge:'<svg viewBox="0 0 24 24"><path d="M21 2c-7 1-12 6-14 11l4 4C16 15 21 10 21 2zM6 14l4 4-2 1 1 2-2 1-2-2-2 2-1-1 2-2-2-2 1-2 2 1z"/></svg>',nova:'<svg viewBox="0 0 24 24"><path d="m12 0 2.500 7 6.500-4-4 6.500 7 2.500-7 2.500 4 6.500-6.500-4L12 24l-2.500-7L3 21l4-6.500L0 12l7-2.500L3 3l6.500 4z"/></svg>'};
Led.anlegen();
const wenigB=matchMedia('(prefers-reduced-motion:reduce)');
$('neuk').onclick=()=>{neuGelesen=VERSION;merke('sr-neu',VERSION);const i=Sp.lang==='de'?0:1,/* Wenig Text: Stichwort fett, darunter hoechstens ein Satz. Lange Listen klappen nach fuenf Punkten zu, Behobenes ist ganz zugeklappt */pkt=q=>{let t=q[i],j=t.indexOf(': '),k,r='';if(j>2&&j<48){k=t.slice(0,j);r=t.slice(j+2)}else{const p=t.search(/[.!?] |, (?!\d)/);if(t.length>64&&p>14&&p<70){k=t.slice(0,p);r=t.slice(p+2)}else k=t}const e=r.search(/[.!?] /);if(e>20)r=r.slice(0,e);r=r&&r[0].toUpperCase()+r.slice(1);return`<li><b>${k}</b>${r?`<span>${r}</span>`:''}</li>`},mehr=(t,a)=>`<details class="nvm"><summary>${t}</summary><ul>${a.map(pkt).join('')}</ul></details>`,l=(t,a,zu)=>!a?.length?'':zu?`<h4>${t}</h4>`+mehr(W(`${a.length} Korrektur${a.length>1?'en':''} ansehen`,`Show ${a.length} fix${a.length>1?'es':''}`),a):`<h4>${t}</h4><ul>${a.slice(0,a.length<8?8:5).map(pkt).join('')}</ul>${a.length>7?mehr(W(`${a.length-5} weitere ansehen`,`Show ${a.length-5} more`),a.slice(5)):''}`;$('neuinh').innerHTML=NEU.map((n,j)=>{const gr=n.gross||(n.neu||[]).length+(n.besser||[]).length>7;return`<details class="nv${gr?' gr_':''}"${j?'':' open'}><summary><b>${n.v}</b><small>${n.d}${n.z?W(', '+n.z+' Uhr',', '+n.z):''}</small>${gr?`<em>${W('Großes Update','Big update')}</em>`:''}</summary>${l(W('Was ist neu','What\'s new'),n.neu)}${l(W('Verbesserungen','Improvements'),n.besser)}${l(W('Behoben','Fixed'),n.fix,(n.neu||[]).length+(n.besser||[]).length>0)}</details>`}).join('');menue();zeige('neues')};
// ---------- Rueckmeldung der Spieler: Fehler oder Idee schreiben, geht in die Datenbank
let fbArt='bug',fbLauf=false;
$('geldi').onclick=e=>{const k=e.target.closest('[data-gz]')?.dataset.gz;if(k==='w')$('waffk').click();if(k==='l')$('lookk').click();if(k==='a')$('tagm').click()};
$('boni').onclick=e=>{if(e.target.closest('[data-bz]')){zeige('start');menue();return}if(e.target.closest('[data-h]')){setz_bonT(Soz.hol('bonus'));bonB();$('boni').querySelector('[data-bz]')?.focus()}};
$('fbk').onclick=()=>{fbSag('');if(!$('fbt').value)try{$('fbt').value=localStorage.getItem('sr-feedback')||''}catch{}fbBild();zeige('feedb')};
$('fba').onclick=e=>{const b=e.target.closest('button');if(b){fbArt=b.dataset.f;fbSag('');const e_=$('fbt');if(fbArt==='bug'&&!fbRein())e_.value='';if(fbArt==='idee'&&fbRein()&&!/^•/m.test(e_.value))e_.value=fbRein().split('\n').map(z=>PU_+z).join('\n').slice(0,1000);fbBild()}};
$('fbt').onfocus=()=>{if(fbArt==='idee'&&!$('fbt').value.trim())setTimeout(()=>{fbStart();fbBild()},0)};
$('fbt').addEventListener('beforeinput',e=>{if(fbArt!=='idee'||e.isComposing||!/^insert(LineBreak|Paragraph)$/.test(e.inputType))return;e.preventDefault();const f=$('fbt'),a=f.selectionStart,b=f.selectionEnd,z0=f.value.lastIndexOf('\n',a-1)+1;if(f.value.slice(z0,a).trim()==='•')fbSetz(z0,b,'');else fbSetz(a,b,'\n'+PU_)});
$('fbt').oninput=()=>{fbSag('');merke('sr-feedback',$('fbt').value);fbBild()};
for(const k of['keydown','keyup'])$('fbt').addEventListener(k,e=>{if(e.key!=='Escape')e.stopPropagation()});
$('fbf').onsubmit=async e=>{e.preventDefault();const t=fbRein();if(fbLauf||t.length<5)return;fbLauf=true;fbBild();fbSag(W('Wird gesendet …','Sending …'));try{const r=await OnF.feedback(fbArt,t.slice(0,1000),fbInfo());if(r?.ok){$('fbt').value='';merke('sr-feedback','');fbSag(W('Danke! Deine Nachricht ist angekommen.','Thanks! Your message has arrived.'),'gut')}else fbSag(r?.grund==='zuviel'?W('Du hast gerade schon viel geschickt. Versuch es in einer Stunde noch einmal, dein Text bleibt hier stehen.','You have sent a lot just now. Try again in an hour, your text stays here.'):W('Das hat nicht geklappt. Dein Text bleibt hier stehen, versuch es später noch einmal.','That did not work. Your text stays here, please try again later.'),'schlecht')}catch{fbSag(W('Keine Verbindung. Dein Text bleibt hier stehen, versuch es später noch einmal.','No connection. Your text stays here, please try again later.'),'schlecht')}fbLauf=false;fbBild()};
let geh7=0,geh7T=0;
$('neuinh').addEventListener('click',e=>{if(!e.target.closest('details.nv:first-child summary b'))return;e.preventDefault();const j=Date.now();geh7=j-geh7T<1500?geh7+1:1;geh7T=j;if(geh7<7)return;geh7=0;ALLES=!ALLES;merke('sr-alles',ALLES?'1':'0');Erf.ruhe.an=!ALLES;if(RUHT(art)){art='zombie';merke('kurzschluss-art',art)}K('evo',{laut:.6});e.target.closest('b').insertAdjacentHTML('afterend',`<small class="g7">${ALLES?W('Endlos und Tour sind für dich offen','Endless and Tour are open for you'):W('Endlos und Tour sind wieder zu','Endless and Tour are locked again')}</small>`);menue();lobbyB()});
// ---------- Clubwahl
/* ---------- Leben auf der Buehne im Hauptmenue: Die Taenzer tragen echte Teile aus dem Look. Ab und zu laeuft eine kleine Szene: MT.s = {a:Bots, z:Zombies, g:Ablaeufe} */
const MT={F:[],A:[],l:1.5,t:zuf(9,16),s:null,alt:-1,b:[]},MTX=HANDY?5:8,FINGM=(()=>{const ma=koerper();ma.uniforms={...U,haut:{value:new T.Color()}};ma.fragmentShader=ma.fragmentShader.replace('varying float g;','varying float g;uniform vec3 haut;').replace('vec3 al=g>.02?f:altM(f,o*1.4+vec3(0.,.6,0.),normalize(on))*1.12;','vec3 al=haut;').replace('+f*g','');const m=inst(eins([rohr(.0125,.075,'#ffffff',0,0,0,0,10),kug(.0128,'#ffffff',0,.0375,0)]),ma,2);m.count=0;return m})();
let okSicher=0;
$('okonto').onclick=e=>{const b=e.target.closest('[data-k]'),k=b?.dataset.k;if(!k)return;Ton.start();if(k!=='ab'){okSicher=0;kontoAuf(k,'optionen');return}if(!okSicher){okSicher=1;okB();return}b.disabled=true;okSicher=0;Kt.ab().then(r=>{if(r!=='ok'){okB();$('okonto').lastElementChild.insertAdjacentHTML('beforeend','<p role="alert" class="warn_">'+W('Zum Abmelden brauchst du Internet, damit nichts verloren geht.','You need internet to sign out so nothing is lost.')+'</p>');$('okonto').dataset.h=''}})};
let tonAn=true;
$('gumls').oninput=()=>{uml=clamp(+$('gumls').value||0,0,200);merke('sr-umlms',uml);optionen()};
try{Object.assign(anz_,JSON.parse(localStorage.getItem('sr-anz')||'{}'))}catch{}
$('anzl').onclick=e=>{const b=e.target.closest('button'),k=b?.parentNode.dataset.a;if(!k)return;const an=b.dataset.s==='1';if(an)delete anz_[k];else anz_[k]=0;merke('sr-anz',JSON.stringify(anz_));if(k==='chat')Bl.setzAn(an);if(k==='mini'){gr_.mini=an?1:0;merke('sr-grafik',JSON.stringify(gr_))}anzStil();anzListe()};
$('anzalle').onclick=e=>{const an=e.target.dataset.s;if(an===undefined)return;for(const q of ANZ)if(an==='1')delete anz_[q[0]];else anz_[q[0]]=0;merke('sr-anz',JSON.stringify(anz_));Bl.setzAn(an==='1');gr_.mini=+an;merke('sr-grafik',JSON.stringify(gr_));anzStil();anzListe()};
queueMicrotask(anzStil);
try{L.HUERDE.an=localStorage.getItem('sr-auto')!=='0'}catch{}
$('gauto').onclick=e=>{const v=e.target.dataset.s;if(v===undefined)return;L.HUERDE.an=v==='1';merke('sr-auto',v);optionen()};
$('mehr').onclick=()=>optAuf('start');
$('opt2').onclick=()=>optAuf('halt');
$('optzu').onclick=()=>zeige(optVon);
$('layk').onclick=()=>{knueppelWeg();Lay.bearbeite(()=>{alt=0;delete hz.pe},ZP.turm,perkI(Object.keys(Wa.PERK).slice(0,5)),{mis:`${misI('zhalten')}<div><b>${L.AUFTRAG.zhalten[0].replace(/!$/,'')}</b><p>${L.AUFTRAG.zhalten[1]}</p><i><u style="transform:scaleX(.6)"></u></i></div><span><b>60%</b><small>0:24</small></span>`,toast:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8.500 14-1.500 8 5-3 5 3-1.500-8"/></svg><div><small>${W('Erfolg','Achievement')}</small><b>${W('Beispiel','Example')}</b><p>${W('Erfolge und Freischaltungen','Achievements and unlocks')}</p><u>+50 ◆</u></div>`,fb:`<b style="--f:#ff4350">${W('Ansage','Big news')}</b><small>${W('Große Meldungen','Large messages')}</small>`,rund:W('Runde 5','Round 5'),info:W('Instakill! Jeder Treffer tötet.','Instakill! Every hit kills.'),tipp:W('Tipps zur Steuerung','Control tips'),chat:`<p><b style="color:#59e6ff">Marla:</b> ${W('Ich nehm die linke Seite!','I take the left side!')}</p><p><b style="color:#ffc93f">Jonte:</b> ${W('Lade nach!','Reloading!')}</p>`,mini_:e=>{if(modus==='spiel'||modus==='pause')return;const x=e.getContext('2d');e.width=e.height=160;x.fillStyle='#6d789a';x.strokeStyle='#c9d2ea';x.lineWidth=4;for(const[a,b,c,d]of[[20,50,56,64],[76,34,66,52],[82,92,48,48]]){x.fillRect(a,b,c,d);x.strokeRect(a,b,c,d)}x.fillStyle='#fff';x.beginPath();x.moveTo(80,66);x.lineTo(92,94);x.lineTo(80,87);x.lineTo(68,94);x.fill()}})};
$('sprache').onclick=e=>{const l=e.target.dataset.l;if(!l)return;Sp.setz(l);hz={};menue();optionen()};
$('stroboz').onclick=e=>{const q=e.target.dataset.s;if(!q)return;strobo=q==='1';merke('kurzschluss-strobo',strobo?'an':'aus');optionen()};
$('tonz').onclick=e=>{const q=e.target.dataset.s;if(!q)return;Ton.start();if((q==='1')!==tonAn)tonAn=Ton.schalter();optionen()};
$('kamk').onclick=e=>{e.stopPropagation();egoAn(!ego);K('wahl',{laut:.5});!s?.lern&&sag('ego',(Pad.p.an?W('Rechter Stick dreht den Blick, '+Pad.taste(6)+' visiert an, '+Pad.taste(7)+' schießt.','Right stick to look, '+Pad.taste(6)+' to aim, '+Pad.taste(7)+' to shoot.'):document.body.classList.contains('tast')?W('Die Maus dreht den Blick. Rechte Taste visiert an, linke schießt.','Mouse to look. Right button aims, left button shoots.'):W('Rechts wischen dreht den Blick. Links läufst du. Du schießt von selbst, wenn das Kreuz auf einem Gegner liegt.','Swipe on the right to look around, move on the left. You fire automatically when the crosshair is on an enemy.')),4)};
try{if(localStorage.getItem('sr-ego')==='1')setTimeout(()=>egoAn(true))}catch{}
$('kamz').onclick=e=>{const q=e.target.dataset.s;if(!q)return;egoAn(q==='e');drehAn();optionen()};
/* Dunkel hinter Oeffnungen: Wo hinter einer Tuer kein Raum geladen ist, hinter Loechern und Fenstern steht ein dunkler Kasten, sonst saehe man dort den Himmel */
const dunM=(()=>{const g=new T.BoxGeometry(1,1,1),m=new T.InstancedMesh(g,new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 o;void main(){o=position;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 o;void main(){float d=clamp(.5-o.z,0.,1.);vec3 c=mix(vec3(.034,.030,.034),vec3(.004,.004,.006),smoothstep(0.,.75,d));c*=mix(1.25,.7,o.y+.5);gl_FragColor=vec4(c,1.);}'}),80);m.frustumCulled=false;m.count=0;m.visible=false;m.renderOrder=.55;S.add(m);return m})();
$('gdrab').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;drAb=+q;setz_drLos(0);merke('sr-drab',q);optionen()};
$('gdrtr').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;drTr=+q;merke('sr-drtr',q);optionen()};
$('gdreh').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;drehW=q==='1';merke('sr-dreh',q);drehAn();optionen()};
for(const[i,k]of[['gschatten','schatten'],['gleucht','leucht'],['gwetter','wetter'],['gspieg','spieg'],['gakku','akku'],['gakkua','akkua'],['gzerl','zerl'],['gfps','fps'],['gzahl','zahlen'],['gwege','wege'],['gdyn','dyn'],['grand_','rand'],['gphys','phys'],['gmom','moment2']])$(i).onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;gr_[gk(k)]=+q;merke('sr-grafik',JSON.stringify(gr_));if(k==='dyn'||k==='akku'){feinA=1;groesse()}messZ();optionen()};
$('gfpsm').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;gr_.fpsm=+q;merke('sr-grafik',JSON.stringify(gr_));gem.length=0;feinA=1;groesse();optionen()};
$('gvollz').hidden=!vollKann;
$('gvoll').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;vollAn=q;merke('sr-voll',q);setz_vollWar(q==='1');vollB(q==='1');optionen()};
$('guns').oninput=()=>{unsch=clamp(+$('guns').value/100,0,1);merke('sr-unsch',unsch);$('gunsw').textContent=Math.round(unsch*100)+' %'};
$('gkam').oninput=()=>{kamAb=clamp(+$('gkam').value/100,.5,1);merke('sr-kamab3',kamAb);$('gkamw').textContent=Math.round(kamAb*100)+' %';groesse()};
$('gzmax').oninput=()=>{zMax_=clamp(+$('gzmax').value,10,40);merke('sr-zmax',zMax_);$('gzmaxw').textContent=zMax_;if(s)s.zMax=zMax_};
$('gauflz').onclick=()=>{delete gr_.resF;merke('sr-grafik',JSON.stringify(gr_));feinA=1;groesse();messZ();aufZeig()};
$('gauflw').onchange=()=>{$('gaufl').value=clamp(Math.round(+$('gauflw').value)||res0(stufe),10,200);$('gauflw').blur();$('gaufl').oninput({target:$('gaufl')})};
$('gauflw').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('gauflw').blur()};
$('gscha').oninput=e=>{gr_.scharfW=clamp(Math.round(+e.target.value||0),0,200);schaZeig();merke('sr-grafik',JSON.stringify(gr_))};
$('gschaw').onchange=()=>{$('gscha').value=clamp(Math.round(+$('gschaw').value||0),0,200);$('gschaw').blur();$('gscha').oninput({target:$('gscha')})};
$('gschaw').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('gschaw').blur()};
let aufT=0;
$('gaufl').oninput=e=>{const v=clamp(Math.round(+e.target.value),10,200);gr_.resF=v;aufZeig();clearTimeout(aufT);aufT=setTimeout(()=>{merke('sr-grafik',JSON.stringify(gr_));feinA=1;groesse();messZ()},120)};
$('gqual').onchange=e=>{gewaehlt=true;guete=+e.target.value;feinA=1;merke('kurzschluss-grafik5',guete);gesperrt=9;setzStufe(guete<0?1:guete);optionen()};
$('sempf').oninput=e=>{EMPF=+e.target.value;merke('sr-empf',EMPF)};
$('smus').oninput=e=>{Ton.start();Ton.setzLaut(+e.target.value,null);tonProz()};
$('sfx').oninput=e=>{Ton.start();Ton.setzLaut(null,+e.target.value);tonProz()};
{/* Bildschirmgrenzen: rueckt alle Anzeigen vom Rand weg. Beim Schieben zeigt ein Rahmen, wo der Rand liegt */const r=document.createElement('div');r.id='rahm_';r.hidden=true;document.body.append(r);let t=0;const z=()=>{const x=Lay.rand();$('grax').value=x;$('graxw').textContent=x+' %';r.style.inset=Lay.randPx()+'px'};z();$('grax').oninput=()=>{Lay.setzRand(+$('grax').value);z();r.hidden=false;clearTimeout(t);t=setTimeout(()=>r.hidden=true,1500)}}
$('sfx').onchange=()=>K('wahl',{laut:.8});
$('figur').onclick=()=>{menue();zeige('kaempfer')};
for(const b of document.querySelectorAll('[data-zu]'))b.onclick=()=>zeige('start');
// Bedienklaenge fuer jeden Knopf
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.closest('#karten')||b.closest('#waren')||b.closest('#helden')||b.closest('#hud')&&b.id!=='pause')return;Ton.start();if(b.id==='losk'||b.id==='llos'||b.id==='nochmal'||b.id==='nacht'||b.id==='aufgeben')K('los',{laut:.7});else if(b.matches('[data-zu]')||b.id==='lzu'||b.id==='optzu'||b.id==='zurueck'||b.id==='zurueck2'||b.id==='weiter')K('zu',{laut:.6});else if(b.closest('#modi,.paar,#zusatz,#buehne,#tv,#lart,.zeile_'))K('tab',{laut:.6});else K('klick',{laut:.6})},true);
// ---------- Zusammen spielen
let platz_=4,erb={};
try{platz_=clamp(+localStorage.getItem('sr-platz')||4,2,8)}catch{}
$('wie').onclick=e=>{const w=e.target.closest('[data-wie]')?.dataset.wie;if(!w)return;Ton.start();if(w==='horde'||w==='welt'){hor_=w==='welt'?2:true;art='zombie';merke('kurzschluss-art',art);$('wie').querySelector('[data-wie=allein]').click();return}if(w==='lern'){nameAendern($('wname_').value);lernStart()}else if(w==='allein'){nameAendern($('wname_').value);koop.rolle=null;lobbyZu()}else if(w==='bei'){const n=$('wname_').value;lobbyAuf();if(n)$('lname').value=n}else lobbyNeu(w==='offen')};
const portK=new T.PerspectiveCamera(27,.8,.1,12);
portK.layers.set(5);
const poM4=new T.Matrix4(),poM5=new T.Matrix4();
const poV=new T.Vector3();
/* Kartenbilder malen: zuegig, solange etwas ansteht, sonst kaum wach. Ist im Hauptmenue nichts zu tun, entsteht die eigene Karte schon vorab */
let eigT=0;const malLauf=()=>{let w=300;{/* lange nichts angefasst: auch die kleinen Bewegungen der Seite ruhen */const r=modus!=='spiel'&&ruhLang(HANDY?40:90);if(document.body.classList.contains('ruht_')!==r)document.body.classList.toggle('ruht_',r)}try{if(portQ.length){portMale();w=HANDY?34:24}else if(modus==='start'&&!document.hidden&&!$('start').hidden&&++eigT>4){eigT=0;if(!tippt_())poseBild(profil.ou,Sk.mein())}}catch(e){window.__pf=String(e?.stack||e);portQ.shift();setz_poJob(null)}setTimeout(malLauf,w)};setTimeout(malLauf,1500);
$('hleute').onclick=e=>{rausK(e,haltL)};
Netz.an(()=>{if(!$('halt').hidden)haltL()});
$('sicht_').onclick=e=>{const q=e.target.closest('button')?.dataset.o;if(!q||koop.rolle!=='host'||!Netz.imSaal())return;Netz.zeigAn(q==='1'?aushang():null);lobbyB()};
$('platzw').onclick=e=>{const n=+e.target.closest('button')?.dataset.n;if(!n)return;platz_=n;merke('sr-platz',n);lobbyB()};
$('slots').onclick=e=>{if(rausK(e,lobbyB))return;const b=e.target.closest('button[data-sl]');if(!b||koop.rolle==='gast')return;const q=stellung(),m=Netz.imSaal()?Netz.kollegen().length:0,da=clamp(nBots,0,q.platz-1-m);/* genau der Angetippte geht */if(b.dataset.an==='1')Wa.VORB.splice(+b.dataset.sl-1-m,1);nBots=clamp(b.dataset.an==='1'?Math.max(da,art==='duell'&&!m?1:0)-1:da+1,0,pMax(art)-1);if(art==='duell'&&!m&&!nBots){nBots=1;K('leer',{laut:.3})}merke('sr-bots',nBots);menue();lobbyB()};
/* Nur fuer diese Sitzung: Wer das Spiel neu oeffnet, startet ohne Splitter *//* Besondere Zombies: bleibt gemerkt */
let exp_=localStorage.getItem('sr-exp')==='1';
$('expj').onclick=()=>{exp_=!exp_;merke('sr-exp',exp_?1:0);K('klick',{laut:.4});lobbyB()};
let hor_=false;
/* Grosser Moment zu Neujahr: an, solange man ihn nicht abschaltet */let njs_=true;try{njs_=localStorage.getItem('sr-njs')!=='0'}catch{}
$('njsj').onclick=()=>{njs_=!njs_;try{localStorage.setItem('sr-njs',njs_?'1':'0')}catch{}K('klick',{laut:.4});lobbyB()};
$('horm').onclick=()=>{hor_=true;art='zombie';merke('kurzschluss-art',art);K('klick',{laut:.4});menue();lobby()};
$('welm').onclick=()=>{hor_=2;art='zombie';merke('kurzschluss-art',art);K('klick',{laut:.4});menue();lobby()};
let weltNeu=false;$('weltj').onclick=()=>{weltNeu=!weltNeu;K('klick',{laut:.4});lobbyB()};
$('horj').onclick=()=>{hor_=!hor_;K('klick',{laut:.4});lobbyB()};
let spl_=false;
$('splj').onclick=()=>{spl_=!spl_;K('klick',{laut:.4});lobbyB()};
let btuer=clamp(+(localStorage.getItem('sr-bt')||0),0,2);
Bots_.REGEL.tuer=btuer;
$('btj').onclick=()=>btSetz(1);
$('btn').onclick=()=>btSetz(2);
for(const[k,t]of[['btb',0],['btt',1]])$(k).onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(modus==='spiel'){Ton.start();Bit.frage(s,t)}};
$('frj').onclick=()=>Bots_.antwort(s,true);
$('frn').onclick=()=>Bots_.antwort(s,false);
for(const i of['frj','frn'])$(i).onpointerdown=e=>e.stopPropagation();
$('rcodek').onclick=()=>kopiere();
$('rteil').onclick=()=>$('lteil').onclick();
let praesA='';
Netz.an(()=>{if(Netz.imSaal()){const q=Soz.praesenz(),z=Netz.code+JSON.stringify(q);if(z!==praesA){praesA=z;Netz.lobbyStand(q)}Soz.treffe(Netz.kollegen())}else praesA='';/* in der Lobby rausgeworfen: zurueck zur Seite zum Beitreten, dort steht warum */if(Netz.geworfen&&koop.rolle==='gast'&&modus==='start'){koop.rolle=null;zeige('lobby')}lobby()});
$('zusammen').onclick=lobbyAuf;
$('lzu').onclick=()=>{Netz.verlasse();koop.rolle=null;if(location.search)history.replaceState(null,'',location.pathname);zeige('start')};
$('lauf').onclick=async()=>{Ton.start();koop.name=name_();koop.rolle='host';koop.nacht=profil.wahl;koop.art=art;try{await Netz.eroeffne(koop.name,CLUB[club].name)}catch{koop.rolle=null}lobby()};
$('lbeit').onclick=async()=>{Ton.start();titelStart();koop.name=name_();koop.rolle='gast';koop.start=0;try{await Netz.beitritt($('lcodein').value,koop.name,Soz.praesenz().fc)}catch{koop.rolle=null}lobby()};
$('lcodein').oninput=()=>{const e=$('lcodein');e.value=Netz.sauber(e.value.includes('r=')?e.value.split('r=')[1]:e.value)};
$('lkop').onclick=kopiere;
$('lteil').onclick=async()=>{const d={title:'Rotten Rounds',text:koop.name+W(' lädt dich auf eine Runde Rotten Rounds ein. Tipp auf den Link, dann bist du drin.',' invites you to a round of Rotten Rounds. Tap the link and you are in.'),url:Netz.link()};if(navigator.share)try{await navigator.share(d)}catch(e){if(e.name!=='AbortError')kopiere()}else kopiere()};
// Bildschirm anlassen, solange gespielt oder gewartet wird
// Safari erlaubt Ton erst nach einer Beruehrung: beim ersten Tippen irgendwo laeuft die Musik los
{const los_=()=>{if(modus==='start'&&!Ton.klingt()&&!Ton.laedt)titelStart()};for(const k of['pointerup','touchend','keydown','click'])addEventListener(k,los_,true)}
Ton.beiLaden(v=>{$('tv').classList.toggle('laedt',v)});
addEventListener('pointerdown',wachBleiben);
$('zlobby').onclick=zurLobby;
$('zlobby2').onclick=()=>{if(!beende())zurLobby()};
setInterval(anzeigen,4000);
$('loeff').onclick=e=>{const q=e.target.dataset.o;if(!q)return;if(q==='1')Netz.zeigAn({name:koop.name,m:koop.art||'endlos',k:club,n:1+Netz.kollegen().length});else Netz.zeigAn(null);lobby()};
$('lsuch').onclick=suche;
$('llos').onclick=()=>koopStart();
$('cz').onclick=()=>clubSchritt(-1);
$('cv').onclick=()=>clubSchritt(1);
{let x0=null;const e=$('start');e.addEventListener('pointerdown',q=>{x0=q.target.closest('#menue')?null:q.clientX});e.addEventListener('pointerup',q=>{if(x0===null)return;const d=q.clientX-x0;x0=null;if(Math.abs(d)>45){Ton.start();K('tab',{laut:.6});clubSchritt(d<0?1:-1)}})}
$('tv').onclick=()=>{const l=Object.keys(Ton.TITEL).filter(k=>Ton.TITEL[k].club===club);wahlTitel[club]=l[(l.indexOf(wahlTitel[club])+1)%l.length];merke('sr-titel6',JSON.stringify(wahlTitel));menue();titelStart()};
$('helden').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.h;if(!profil.helden.includes(k)){if(profil.marken<L.HELDEN[k].preis){Ton.start();K('nein',{laut:.6});b.animate?.([{translate:'-5px'},{translate:'5px'},{translate:'0'}],{duration:160});return}profil.marken-=L.HELDEN[k].preis;profil.helden.push(k);Ton.start();K('evo',{laut:.7})}else{Ton.start();K('wahl',{laut:.6})}profil.held=k;sichern();s=L.neu(club,Math.random,'tour',{held:k});farben();menue()};
$('nminus').onclick=()=>{profil.wahl--;sichern();menue()};
$('nplus').onclick=()=>{profil.wahl++;sichern();menue()};
$('laden').onclick=()=>{geldB();zeige('geldb')};
$('laden2').onclick=()=>{setz_kitH('');kitNeu={};kitT={c:'',p:'',m:'',a:''};zeige('shop');kitMenue();$('kinfo').hidden=true;if(!window.__halt&&!tourWar('kit'))kitInfo()};
$('waren').onclick=kitKlick;
$('mischen').onclick=()=>{if(L.mischeNeu(s)){karten()}};
$('zurueck').onclick=()=>{if(!beende())$('zurueck2').onclick()};
$('zurueck2').onclick=()=>{bilanz(0);if(koop.rolle){Netz.verlasse();koop.rolle=null}modus='start';s=L.neu(club);farben();s=L.neu(club,Math.random,'tour',{held:profil.held});farben();$('hud').hidden=true;Ton.gedaempft(false);Ton.kombo(9);titelStart();menue();zeige('start')};
$('grafik').onclick=()=>{guete=guete>2?-1:guete+1;merke('kurzschluss-grafik5',guete);gesperrt=9;setzStufe(guete<0?1:guete);optionen()};
$('test').onclick=()=>messen();
$('messzu').onclick=()=>zeige(modus==='start'?'start':'halt');
if(guete>=0)stufe=guete;
$('spring').onpointerdown=e=>{e.preventDefault();e.stopPropagation();springK()};
$('hinl').onpointerdown=e=>{e.preventDefault();e.stopPropagation();if(modus==='spiel'){Ton.start();legHin()}};
$('feldk').onpointerdown=e=>{e.preventDefault();e.stopPropagation();feldAn()};
$('ult').onpointerdown=e=>{e.preventDefault();e.stopPropagation();ult()};
$('blitz').onpointerdown=e=>{e.preventDefault();e.stopPropagation();blitzen()};
// Aus Tasten oder Stick wird eine Richtung in der Welt. Mit Maus und Tastatur fuehrt W zum Mauszeiger, S von ihm weg, A und D seitlich
let freiB=true;
try{freiB=localStorage.getItem('sr-frei')!=='0'}catch{}
let mausL=true;
try{mausL=localStorage.getItem('sr-mlauf')!=='0'}catch{}
const zk=$('ziel').firstElementChild;
addEventListener('blur',()=>{maus.d=maus.r=maus.auf=false;if(s?.ziel)s.ziel.an=s.ziel.fest=false});
{const z=$('ziel');z.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();zielStart(e)});z.addEventListener('pointermove',zielZieh);z.addEventListener('pointerup',zielEnde);z.addEventListener('pointercancel',zielEnde)}
taster('waffe',()=>Wa.wechsle(s));
taster('laden_',()=>Wa.nachladen(s));
// Kaufen erst beim Loslassen und nie im Moment, in dem der Knopf gerade auftaucht
{const k=$('kauf');let q=null,da=0;new MutationObserver(()=>{if(!k.hidden)da=performance.now()}).observe(k,{attributes:true,attributeFilter:['hidden']});k.onpointerdown=e=>{e.preventDefault();e.stopPropagation();q=s.nah?.art==='mis'||performance.now()-da>350?[e.pointerId,e.clientX,e.clientY]:null};k.onpointerup=e=>{e.stopPropagation();if(q&&q[0]===e.pointerId&&Math.hypot(e.clientX-q[1],e.clientY-q[2])<18&&modus==='spiel'){Ton.start();Wa.kaufe(s)}q=null};k.onpointercancel=()=>q=null}
taster('deckk',()=>{if(!Du.decke(s))K('leer',{laut:.3})});
taster('panzer',()=>{if(!Wa.platte(s))K('leer',{laut:.35})});
taster('granate',()=>{if(s.art==='zombie'&&!Wa.granate(s))K('leer',{laut:.4})});
taster('stell',()=>{if(s.art==='zombie'){if(!s.eq.turm&&!s.eq.mine)K('leer',{laut:.35});else Wa.stelle(s)}});
try{const r=localStorage.getItem('sr-zruhe'),h=localStorage.getItem('sr-zhilf');if(r!==null)Wa.ZIELEN.ruhe=clamp(+r||0,0,1);if(h!==null)Wa.ZIELEN.hilfe=h==='0'?0:2}catch{}
Rei.fest($('optr'),$('optionen').querySelector('.inhalt'),'opt','allg');
$('gruhe').oninput=e=>{Wa.ZIELEN.ruhe=+e.target.value/100;merke('sr-zruhe',Wa.ZIELEN.ruhe);zielOpt()};
$('gzhilf').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;Wa.ZIELEN.hilfe=+q;merke('sr-zhilf',q);zielOpt()};
let zMax_=32;
try{if(!localStorage.getItem('sr-zmax32')){localStorage.setItem('sr-zmax32','1');localStorage.removeItem('sr-zmax')}zMax_=clamp(+localStorage.getItem('sr-zmax')||32,10,40)}catch{}
let EMPF=1;
try{EMPF=+localStorage.getItem('sr-empf')||1}catch{}
let plx=0,ply=0;
// Liegt der Mauszeiger auf einem Gegner? Dann zaehlt der Koerper, sonst der Punkt am Boden
const ebeneB=new T.Plane(new T.Vector3(0,1,0),-.05),umP=new T.Vector3();
let uml=40;
try{const v=localStorage.getItem('sr-umlms'),a=localStorage.getItem('sr-uml');uml=v!==null?clamp(+v||0,0,200):a==='0'?0:a==='2'?70:40}catch{}
let zug=null;
const c=$('c'),kn=$('knueppel'),kk=kn.firstElementChild;
c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
c.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
let sperrT=-1e9;
document.addEventListener('pointerlockchange',()=>{const an=document.pointerLockElement===c;if(!an&&gefT&&SCHAU()&&modus==='spiel'&&eing()&&s.modus!=='wahl'){sperrT=performance.now();setz_fangW(true);halt(true)}setz_gefT(an)});
c.addEventListener('pointerdown',e=>{if(modus!=='spiel'||s.modus==='wahl')return;Ton.start();
 if(e.pointerType==='mouse'){maus.x=e.clientX;maus.y=e.clientY;maus.t=zeit;maus.auf=true;mausT(e);if(SCHAU()&&document.pointerLockElement!==c){if(tafelAn){if(tafelAn!==3)tafelAuf(0);return}maus.d=maus.r=false;fangen()}return}
 if(!zs&&e.clientX>B*.5){zielStart(e,true);return}
 try{c.setPointerCapture(e.pointerId)}catch{}
 if(zug){finger.set(e.pointerId,{x:e.clientX,y:e.clientY,f:0});return}
 zug={id:e.pointerId,ax:e.clientX,ay:e.clientY,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:e.timeStamp,p:[e.clientX,e.clientY,e.timeStamp],rx:0,ry:0};kn.hidden=false;knZeig()});
c.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('pointerup',e=>{if(e.pointerType==='mouse')maus.d=maus.r=maus.auf=false});
addEventListener('pointercancel',e=>{if(e.pointerType==='mouse')maus.d=maus.r=maus.auf=false});
/* Kommt eine zweite Maustaste dazu, meldet der Browser das nur als Bewegung */
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&maus.auf)mausT(e)});
c.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){if(document.pointerLockElement===c){const E_=EMPF*egoF;egoW-=e.movementX*.0023*E_;if(DREH())drehZu(-e.movementY*.0021*E_);else egoP=clamp(egoP-e.movementY*.0021*E_,-1.2,1.1);return}maus.x=e.clientX;maus.y=e.clientY;maus.t=zeit;return}if(zs&&e.pointerId===zs.id){zs.fx=e.clientX;zs.fy=e.clientY;zielZieh(e);return}const f=finger.get(e.pointerId);if(f){f.lx=e.clientX;f.ly=e.clientY;const x=e.clientX-f.x,y=e.clientY-f.y;if(!f.f&&Math.hypot(x,y)>16){f.f=1;sprung(...inWelt(x,y))}return}
 if(!zug||e.pointerId!==zug.id)return;const X=zug.lx=e.clientX,Y=zug.ly=e.clientY,t=e.timeStamp;{let x=X-zug.ax,y=Y-zug.ay,l=Math.hypot(x,y);if(l>62){zug.ax=X-x/l*62;zug.ay=Y-y/l*62;x=X-zug.ax;y=Y-zug.ay;l=62}zug.x=zug.ax;zug.y=zug.ay;const k=l<7?0:Math.min(1,.38+(l-7)/42);s.geh=l<7?{x:0,z:0}:{x:x/l*k,z:y/l*k};umlenken(X,Y,t,x,y);zug.rx=x/36;zug.ry=y/36;knZeig();return}});
c.addEventListener('pointerup',e=>los(e,1));
c.addEventListener('pointercancel',e=>los(e,0));
for(const a of['touchstart','touchend','touchcancel'])addEventListener(a,fingerPruefe,{capture:true,passive:true});
for(const a of['blur','pagehide','orientationchange'])addEventListener(a,allesLos);
document.addEventListener('visibilitychange',()=>{if(document.hidden)allesLos()});
const peil=new T.Raycaster(),ebene=new T.Plane(new T.Vector3(0,1,0),-.6),pkt=new T.Vector3(),ebeneZ=new T.Plane(new T.Vector3(0,1,0),-1.15);
tastMod(MMF.matches&&!matchMedia('(any-pointer:coarse)').matches);
addEventListener('pointerdown',e=>tastMod(e.pointerType==='mouse'));
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&(e.movementX||e.movementY))tastMod(true)});
addEventListener('keydown',e=>{if(e.isTrusted&&e.target?.tagName!=='INPUT')tastMod(true);if(e.key==='Tab'&&modus==='spiel')e.preventDefault();if(e.repeat)return;const k=e.key.toLowerCase();taste[k]=1;if(k==='escape'&&modus==='spiel'&&(tafelAn===1||tafelAn===2)){tafelAuf(0);return}if((k==='escape'||k==='p')&&performance.now()-sperrT>400)halt(modus==='spiel');if(modus==='spiel'&&eing()){if(tafelAn===3&&k>='1'&&k<='4'&&k.length===1){const b=$('tfm').children[+k-1];if(b)wahlBot(b.dataset.bw);return}if(s.pv&&s.pv.m!=='markt'&&(s.unten||s.d.pause>0)&&k>='1'&&k<='5'&&k.length===1){pvWahl(+k-1);return}if(s.frage&&(k==='j'||k==='y'||k==='n')){Bots_.antwort(s,k!=='n');return}if(s.unten&&s.art==='zombie'&&!s.pv&&(k==='arrowleft'||k==='arrowright'||k==='a'||k==='d')){schauWeiter(k==='arrowleft'||k==='a'?-1:1);return}if(k===' '||k==='c'&&s.art!=='duell'&&!e.repeat){e.preventDefault();const q=lauf();s.geh=q.x||q.z?q:s.geh;if(k===' '&&s.art==='zombie')springK();else blitzen()}if(Wa.NEU(s)){if(k==='f'||k==='e'&&s.art!=='zombie')Wa.kaufe(s);if(s.art==='duell'&&k==='c')Du.decke(s);if(s.art==='zombie'){if(k==='e')Wa.granate(s);if(k==='g')Wa.platte(s);if(k==='control'&&!e.repeat){legHin();if(k==='control')strgTipp()}if(k==='x'||k==='y'&&!s.frage)feldAn();if(k==='q'||k==='t')Wa.stelle(s)}}else if(k==='e'||k==='enter')ult();if(s.art==='zombie'&&(k==='b'||k==='h'))Bit.frage(s,k==='h'?1:0);if(k==='r')Wa.nachladen(s);if(k==='v')$('kamk').onclick({stopPropagation(){}});if('1234'.includes(k)||k==='q'&&s.art!=='zombie')if(s.modus!=='wahl')Wa.wechsle(s,k==='q'?undefined:+k-1);if(s.modus==='wahl'&&'1234'.includes(k))$('karten').children[+k-1]?.click()}});
addEventListener('keyup',e=>taste[e.key.toLowerCase()]=0);
/* Strg + W schliesst im normalen Fenster die Seite, das darf ein Spiel nicht verhindern. Darum fragt der Browser vorher nach. Im Vollbild des Spiels gehoeren die Tasten uns */
addEventListener('beforeunload',e=>{if(modus==='spiel'&&MMF.matches&&(taste.control||zeit-strgT<1.5)){e.preventDefault();e.returnValue=''}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt(true);Ton.pause(document.hidden);alt=0});
const FA={zgreif:[.75,.10,.05],zspiegl:[.6,1.0,1.4],zstrom:[.4,1.1,1.8],zkleb:[1.0,1.3,.15],zdieb:[.75,.10,.05],zpuppe:[.75,.05,.05],zdeck:[.8,.10,.05],zei:[1.3,.6,.15],zspalt:[.8,.12,.06],zschat:[.12,.05,.10],zheil:[.3,1.2,.5],zramm:[.8,.12,.06],zmagn:[.7,.12,.10],zweck:[1.4,.7,.15],zpanzer:[.75,.10,.05],zschrei:[.75,.10,.05],zkrabb:[.75,.10,.05],zspuck:[.3,1.2,.1],zknall:[.4,1.4,.15],zombie:[.75,.10,.05],zfett:[1.2,.15,.06],box:OR,kriecher:[1.6,.3,.12],flitzer:[1.0,1.5,.12],werfer:[.25,1.6,.6],brocken:WE,swat:RO,bombe:ORG,laser:LIL,boss:RO};
// Fundkiste: Teddy steigt heraus, die Kiste hebt ruettelnd ab, und am neuen Platz faellt sie vom Himmel
const teddyM=inst(eins([kug(.34,'#7a4a22',0,.36,0,1,1.05,.92),kug(.24,'#c89a62',0,.36,.17,.9,.95,.75),kug(.29,'#7a4a22',0,.90,0),kug(.12,'#c89a62',0,.84,.23,1.1,.85,.8),kug(.05,'#15100c',0,.88,.33),kug(.10,'#7a4a22',-.21,1.13,0),kug(.10,'#7a4a22',.21,1.13,0),kug(.045,'#ff3b30',-.10,.97,.25,1,1,1,1.6),kug(.045,'#ff3b30',.10,.97,.25,1,1,1,1.6),kug(.12,'#7a4a22',-.35,.52,.08,.8,1.4,.8),kug(.12,'#7a4a22',.35,.52,.08,.8,1.4,.8),kug(.14,'#7a4a22',-.19,.10,.18,.9,.8,1.4),kug(.14,'#7a4a22',.19,.10,.18,.9,.8,1.4),kiste(.62,.07,.10,'#ff3f9a',0,1.18,0,.8),kug(.13,'#ff3f9a',-.32,.92,0,.6,1,1,.8),kug(.13,'#ff3f9a',.32,.92,0,.6,1,1,.8)]),koerper(),1);
const stTuM=inst(eins([kiste(2.5,2.3,.14,'#2b3038',0,1.15,0),kiste(.10,2.3,.17,'#0c0d10',0,1.15,0),...[-1,1].flatMap(a=>[kiste(1.0,.8,.17,'#3a4a58',a*.62,1.62,0),kiste(1.0,.8,.17,'#3a4a58',a*.62,.62,0),kiste(.10,.46,.19,'#59e6ff',a*.20,1.15,0,.35)]),...[0,1,2,3,4,5,6,7].map(i=>kiste(.30,.12,.18,i%2?'#15161b':'#ffc93f',-1.07+i*.306,.10,0))]),koerper(),17);
// Hebel legen sich um, Druckplatten sinken ein, Lampen zeigen den Zustand: grau aus, gelb gefragt, gruen erledigt
const hebM=inst(eins([kiste(.12,.62,.10,'#d7dbe2',0,.31,0),kiste(.34,.16,.18,'#ff3b30',0,.66,.02,.25)]),koerper(),10),druM=inst(eins([kiste(1.16,.08,1.16,'#2b2f37',0,0,0),kiste(.98,.02,.98,'#3c424c',0,.045,0),...[-1,1].flatMap(a=>[kiste(.70,.012,.05,'#8a6a22',0,.06,a*.36),kiste(.05,.012,.70,'#8a6a22',a*.36,.06,0)]),...[-1,1].map(a=>kiste(.13,.012,.34,'#15171c',a*.13,.06,a*.03))]),koerper(),14);
// Teile zum Tragen und der Generator
const sicM=inst(eins([rohr(.11,.46,'#d9b48a',0,0,0,.25,12),rohr(.135,.10,'#d7dbe2',0,.23,0,.1,12),rohr(.135,.10,'#d7dbe2',0,-.23,0,.1,12),kiste(.05,.05,.24,'#ffc93f',0,0,0,1.2)]),koerper(),8),kanM=inst(eins([kiste(.46,.52,.24,'#c02a20',0,0,0),kiste(.34,.05,.06,'#e8e8e8',0,.33,0),rohr(.05,.12,'#15161b',.16,.32,0,0,8),kiste(.30,.05,.25,'#ffc93f',0,.02,0,.3),kiste(.05,.36,.25,'#8d1c14',-.1,0,0)]),koerper(),8),batM=inst(eins([kiste(.44,.3,.28,'#20242c',0,0,0),kiste(.45,.06,.29,'#59e6ff',0,.05,0,1.1),rohr(.04,.08,'#ff5140',.13,.19,0,.4,8),rohr(.04,.08,'#d7dbe2',-.13,.19,0,0,8)]),koerper(),8),genM=inst(eins([kiste(1.9,.16,1.15,'#23262d',0,.10,0),kiste(1.5,.72,.92,'#3d4a35',-.1,.56,0),kiste(.5,.5,.8,'#8a3a1c',.72,.45,0),rohr(.24,.95,'#c02a20',-.1,1.08,0,0,14,0,PH),rohr(.07,.6,'#6b727d',.72,1.0,-.25,0,8),kiste(.44,.34,.05,'#15161b',-.45,.66,.47),kiste(.10,.10,.04,'#ffc93f',-.55,.72,.5,1),kiste(.10,.10,.04,'#ff5140',-.36,.72,.5,.8),...[-1,1].map(a=>kiste(.07,1.15,1.1,'#8d959c',a*1.0,.66,0))]),koerper(),1);
// Teile des Overdrive: Spule, Energiezelle und Platine in einem
const odM=inst(eins([rohr(.17,.34,'#2a2140',0,0,0,0,14),rohr(.20,.06,'#d18bff',0,.17,0,1.4,14),rohr(.20,.06,'#d18bff',0,-.17,0,1.4,14),rohr(.10,.46,'#c4cad4',0,0,0,0,10),kiste(.44,.10,.10,'#6b7079',0,0,0),kiste(.10,.22,.10,'#b8653a',.22,0,0),kiste(.10,.22,.10,'#b8653a',-.22,0,0)]),koerper(),8);
const kisG=eins([kiste(.92,.40,.50,'#a5261c',0,.22,0),kiste(.96,.07,.54,'#1b1d22',0,.04,0),kiste(.10,.42,.53,'#5d1611',-.34,.22,0),kiste(.10,.42,.53,'#5d1611',.34,.22,0),kiste(.80,.04,.40,'#08080a',0,.425,0),kiste(.16,.10,.03,'#d7dbe2',0,.36,.26),kiste(.5,.06,.02,'#ffc93f',0,.20,.255,.7)]),kisM=inst(kisG,koerper(),8),dekG=eins([kiste(.94,.12,.52,'#c02f22',0,.06,.26),kiste(.12,.14,.54,'#5d1611',-.34,.06,.26),kiste(.12,.14,.54,'#5d1611',.34,.06,.26),kiste(.34,.05,.06,'#d7dbe2',0,.145,.26)]),dekK=inst(dekG,koerper(),8);
const TKmat=koerper(),tkP=Array.from({length:TKR+1},()=>new T.Vector3()),tkT=new T.Vector3(),tkN=new T.Vector3(),tkB=new T.Vector3(),tkA=new T.Vector3(),tkO=new T.Vector3();
const gkA=new T.Vector3(),gkD=new T.Vector3(),gkS=new T.Vector3(),gkH=new T.Vector3(),gkP=new T.Vector3();
const tkM_=new T.Matrix4(),tkM2=new T.Matrix4(),tkM3=new T.Matrix4(),tkM4=new T.Matrix4();
// Schwarzes Loch: eine schwarze Kugel mit gluehendem Rand und ein Strudel am Boden, der alles hineinzieht
const LOCH=[0,1,2].map(()=>{const u={z:U.zeit,k:{value:0}},m=(vs,fs)=>new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:vs,fragmentShader:'uniform float z,k;varying vec2 u;'+fs}),
 b=new T.Mesh(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),m('varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}','void main(){float r=length(u);if(r>1.)discard;float a=atan(u.y,u.x),l=log(r+.02),s=.5+.5*sin(a*3.+l*7.+z*9.),q=.5+.5*sin(a*7.-l*11.+z*14.),ri=pow(s,3.)*.8+pow(q,8.)*.7,h=smoothstep(.30,.20,r),au=smoothstep(1.,.55,r);vec3 c=mix(vec3(.55,.12,1.7),vec3(1.5,.9,2.4),pow(s,6.))*ri*au*(1.+.9*smoothstep(.6,.25,r));gl_FragColor=vec4(c*(1.-h)*k,max(h,au*(.55+.4*ri)*.85)*k);}')),
 h=new T.Mesh(new T.PlaneGeometry(2,2),m('varying vec2 u;void main(){u=uv*2.-1.;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);float s=length(modelMatrix[0].xyz);q.xy+=position.xy*s;q.z+=.6;gl_Position=projectionMatrix*q;}','void main(){float r=length(u);if(r>1.)discard;float a=atan(u.y,u.x),w=.014*sin(a*5.+z*7.)+.010*sin(a*9.-z*11.),K=smoothstep(.56,.53,r),R=exp(-pow((r-.58-w)*15.,2.)),G=exp(-max(0.,r-.55)*7.);vec3 c=vec3(1.9,1.3,2.6)*R+vec3(.65,.18,1.6)*G*(1.-K);gl_FragColor=vec4(c*k,max(K,min(1.,R+G*.55)*smoothstep(1.,.8,r))*k);}'));
 for(const q of[b,h]){q.visible=false;q.frustumCulled=false;q.renderOrder=5;S.add(q)}h.renderOrder=6;return{b,h,u}});
const DKUG=[0,1,2].map(()=>{const m=new T.Mesh(new T.IcosahedronGeometry(.46,3),new T.ShaderMaterial({uniforms:{zeit:U.zeit},vertexShader:'varying vec3 o,w;void main(){o=normalize(position);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:'uniform float zeit;varying vec3 o,w;void main(){float br=floor(asin(clamp(o.y,-1.,1.))*6.4+.5)/6.4,n=max(3.,floor(cos(br)*20.)),la=atan(o.z,o.x)/6.28318*n,k=floor(la);vec2 f=vec2(fract(la),fract(asin(clamp(o.y,-1.,1.))*6.4+.5));float rd=step(.07,f.x)*step(f.x,.93)*step(.07,f.y)*step(f.y,.93),z=fract(sin(k*12.99+br*78.2)*43758.5),s=pow(.5+.5*sin(zeit*7.+z*40.),6.);vec3 fa=.5+.5*cos(6.2832*(z+vec3(0.,.33,.67)+zeit*.12)),v=normalize(cameraPosition-w);float li=.25+.75*max(0.,dot(normalize(o+.4*(vec3(z,fract(z*7.),fract(z*13.))-.5)),v));gl_FragColor=vec4((mix(vec3(.5,.55,.66),fa,.45)*li+fa*s*1.3+s*.5)*(.12+.88*rd),1.);}'}));m.visible=false;m.frustumCulled=false;m.renderOrder=3;S.add(m);return m});
const NJSCH=Schau.bau(S);const FW=Fw.bau({TP,leucht,schein,ton:(a,l,r)=>Ton.feuerwerk(a,l,r),stufe:()=>stufe,rechts:()=>{const e=cam.matrixWorld.elements,q=Math.hypot(e[0],e[2])||1;return[e[0]/q,e[2]/q]}});
const HUTF=['#ff3d6e','#38a8ff','#ffd23c','#3ee07a','#b56bff'].map(h=>new T.Color(h));
const scheinM=(()=>{const c=document.createElement('canvas');c.width=64;c.height=32;const x=c.getContext('2d');x.fillStyle='#5f9e58';x.fillRect(0,0,64,32);x.strokeStyle='#d5ecc4';x.lineWidth=3;x.strokeRect(3.5,3.5,57,25);x.fillStyle='#d5ecc4';x.beginPath();x.arc(32,16,8,0,7);x.fill();x.fillStyle='#3c6e3a';x.font='bold 14px sans-serif';x.textAlign='center';x.fillText('$',32,21);const m=new T.InstancedMesh(new T.PlaneGeometry(.34,.17),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide,color:'#e0e0e0'}),SCH);m.frustumCulled=false;m.count=0;S.add(m);return m})();
const ZIEL=new Proxy({fluff:()=>W('Ein Geschenk vom Entwickler','A gift from the developer'),macher:()=>W('Das Outfit des Entwicklers','The developer’s own outfit'),neujahr:()=>W('Zwischen dem 1. und 3. Januar spielen','Play between January 1 and 3'),pl:n=>Rang.plText(n),lv:n=>W(`Level ${n} erreichen`,`Reach level ${n}`),pr:n=>`Prestige ${n}`,runde:n=>W(`Zombies: Runde ${n} erreichen`,`Zombies: reach round ${n}`),boss:n=>n===1?W('Einen Boss besiegen','Beat a boss'):W(`${n} Bosse besiegen`,`Beat ${n} bosses`),g_zgreif:n=>W(`${zahl(n)} Greifer erledigen`,`Kill ${zahl(n)} grabbers`),mission:n=>W(`${n} Missionen schaffen`,`Complete ${n} missions`),geheim:n=>n===1?W('Ein Geheimnis lösen','Solve a secret'):W(`${n} Geheimnisse lösen`,`Solve ${n} secrets`),ghalle:n=>W(`Die Geheimnisse von ${n} verschiedenen Karten lösen`,`Solve the secrets of ${n} different maps`),toete:n=>W(`${zahl(n)} Gegner erledigen`,`Take out ${zahl(n)} enemies`)},{get:(o,k)=>o[k]||(typeof k==='string'&&k.startsWith('1m_')?n=>ZIEL[k.slice(3)](n)+W(', in einem einzigen Match',', in a single match'):KMT[k]?n=>W(...KMT[k])+(n>1?W(`, ${n}-mal`,`, ${n} times`):''):null)||(n=>{const e=Erf.LISTE.find(q=>q.k===k);return e?W(e.t(n),e.te(n)):''})});
if(profil.kauf&&Object.keys(profil.kauf).length){let n=0;for(const k in profil.kauf)n+=(L.LADEN[k]?.[2]||[]).slice(0,profil.kauf[k]).reduce((a,b)=>a+b,0);profil.kauf={};if(n){profil.marken+=n;profil.kitR=n}}
Ki.stand(profil);
Tag.stelleEin(profil);
Tag.wEin(profil);
neuStart();
if(!profil.erf){profil.st.zk=profil.st.toete||0;profil.erh={};Erf.pruefe(profil);sichern()}
profil.erh??={...profil.erf};
let lookW=0,lookNeu='';
let lookFi='alle',lookAuf='';
setInterval(()=>{if(document.hidden||modus==='spiel')return;mehrTakt();if(!document.querySelector('[data-zb]'))return;if(!Zi.bereit())return Zi.lade();zbTakt()},40);
let ofFrage=-1;
addEventListener('resize',()=>{if(!$('look').hidden)lookMenue()});
let flagS=0;
$('lfarb').addEventListener('scroll',e=>{if(e.target.className==='flg_')flagS=e.target.scrollTop},true);
let lookAlt='',lookNF={};
/* Mausrad im Spiel: Waffe wechseln, je Raste eine */
let radS=0,radT=0;
/* Isometrisch: Mausrad stellt den Kameraabstand ein, Umschalt + Mausrad wechselt die Waffe. In der Ego-Ansicht wechselt das Rad die Waffe */
let radZ=0,radL_=0;const radLauf=()=>{const d=radZ-kamAb;if(Math.abs(d)<.004){kamAb=radZ;radL_=0;merke('sr-kamab3',kamAb)}else{kamAb+=d*.22;requestAnimationFrame(radLauf)}distNeu()};
addEventListener('wheel',e=>{if(modus!=='spiel'||e.ctrlKey||e.shiftKey||EGO()||e.target.closest?.('.blatt,#layz,#stand,#tafel')||!$('halt').hidden)return;const y=e.deltaMode?e.deltaY*40:e.deltaY;radZ=clamp((radL_?radZ:kamAb)*Math.exp(clamp(y,-120,120)*.0009),.5,1);if(!radL_){radL_=1;requestAnimationFrame(radLauf)}},{passive:true});
addEventListener('wheel',e=>{if(modus!=='spiel'||e.ctrlKey||!EGO()&&!e.shiftKey||!s.w?.l||s.w.l.length<2||e.target.closest?.('.blatt,#layz,#stand,#tafel')||!$('halt').hidden)return;const t=performance.now();if(t-radT>250)radS=0;radT=t;{const y=e.deltaY||e.deltaX;radS+=e.deltaMode?y*40:y}if(Math.abs(radS)<45||t-radL<110)return;const n=s.w.l.length;Wa.wechsle(s,(s.w.i+(radS>0?1:n-1))%n);radL=t;radS=0},{passive:true});
let radL=0;
addEventListener('wheel',e=>{const w=e.target.closest?.('.lz,.lseg,.wisch,#ltabs,.fr_>div');if(w&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&w.scrollWidth>w.clientWidth+2){w.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$('waffk').onclick=()=>{lookAuf_(true);if(!window.__halt&&!tourWar('waff')){tourMerk('waff');setTimeout(()=>{if(!$('look').hidden&&lookTab==='waffen')Tour.starte(TOUR_WAFF(),g=>g&&tutFertig('waffen'))},450)}};
$('lookk').onclick=()=>lookAuf_(false);
$('lookzu').onclick=()=>{if(lookTab==='waffen')waffGesehen();profil.ou=lookAlt;lookNeu='';setz_lookWaffe('');sichern();zeige('start');menue()};
$('ltabs').onclick=e=>{const kn=e.target.closest('button'),t=kn?.dataset.t;if(!t)return;if(t==='karte_'){profil.ou=lookAlt;lookNeu='';sichern();return Sk.auf('look')}lookAuf='';lookFi='alle';lookRoll.clear();profil.ou=lookAlt;lookNeu='';ofFrage=-1;setz_lookTab(t);setz_lookZ(1);lookY=0;lookDr={ruecken:Math.PI-.5,waffen:.72,ohr:.95,hand:.35,guertel:.2}[t]||0;lookMenue();kn.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};
{/* Regler fuer das Koerperfett: die Figur folgt sofort, gespeichert wird beim Loslassen */let ft=0;const nimm=(e,fest)=>{if(e.target.id!=='figs')return;const a=Look.lies(lookAlt);a[42]=+e.target.value;profil.ou=Look.text(a);lookAlt=profil.ou;clearTimeout(ft);ft=setTimeout(sichern,300)};$('lchips').addEventListener('input',nimm)}
$('lchips').onclick=e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;Ton.start();if(c==='zurueck'){if(lookTab==='waffen')listDr();lookAuf='';setz_aufW('');lookFi='alle';if(lookNeu!==''){profil.ou=lookAlt;lookNeu=''}}else if(c==='or')So.klappe();else if(c.startsWith('or:')){So.setze(c.slice(3));K('klick',{laut:.4})}else if(c.startsWith('fi:'))lookFi=c.slice(3);else if(c.startsWith('sg:')){setz_spF(c.slice(3));lookFi='alle'}else if(c.startsWith('so:')){setz_spO(c==='so:alle'?-1:+c.slice(3));lookFi='alle'}else if(lookTab==='spezial'){if(c==='ohne'){profil.spz=[];lookNeu=''}else{const n=Kz.nr(c);if(n<0)return;if(hatT(c)){Kz.schalte(profil,n);lookNeu='';K('wahl',{laut:.6})}else lookNeu=lookNeu===c?'':c}}else if(lookTab==='outfits'){const i=+c[2],o=outfit(i),f=ofFrage;ofFrage=-1;if(c[1]==='d'){if(f!==i+10){ofFrage=i+10;K('klick',{laut:.4})}else{outfS(i,'',null);K('klick',{laut:.6})}}else if(c[1]==='s'){if(o&&f!==i){ofFrage=i;K('klick',{laut:.4})}else{outfS(i,Look.text(Look.lies(lookAlt)),Kz.an(profil));K('kauf',{laut:.6})}}else if(o){const a=Look.lies(o),fx=outfx(i);nurEigen(a);lookAlt=profil.ou=Look.text(a);if(fx)profil.spz=fx.filter(n=>hatT('z'+n));K('wahl',{laut:.6})}}else if(lookTab==='koerper'){let a=Look.lies(lookAlt);if(c==='zuf'){for(let v=0;v<40;v++){a=Look.lies(Look.zufall(Math.random));if(Look.SLOTS.every(q=>hatT(Look.wahl(a,q))))break;for(const q of Look.SLOTS)if(!hatT(Look.wahl(a,q)))Look.setze(a,q,Look.liste(a[0],q).find(hatT))}}else if(a[0]!==+c[1])Look.tausche(a);nurEigen(a);lookAlt=profil.ou=Look.text(a)}
 else if(lookTab==='waffen'){const id=Wa.WL[lookW];if(c.startsWith('typ:')){waffGesehen();lookW=Wa.WL.findIndex(q=>katW(q)===c.slice(4));lookNeu=''}else if(c==='tragen'){profil.pk.w=profil.pk.w===lookW+1?0:lookW+1;K('wahl',{laut:.6})}else if(c==='anpassen'){lookNeu='';lookAuf='w';lookFi='alle';wbAn();tarNeu={id,l:neuCL(id)};profil.gs.t[id]=profil.st['kw_'+id]||0}else if(c[0]==='A')aufTipp(id,c);else if(c[0]==='w'){/* Erst nur ansehen. Anpassen hat einen eigenen Knopf */lookW=+c.slice(1);lookNeu='';profil.gs.g[Wa.WL[lookW]]=1;K('wahl',{laut:.4})}else if(c==='alle'){const i=skinVon(id);for(const q of Wa.WL)if(hatS(i,q))profil.skins[q]=i;K('wahl',{laut:.6})}else{const i=+c.slice(1);if(hatS(i,id)){profil.skins[id]=i;lookNeu=''}else lookNeu=String(i)}}
 else if(lookTab==='schmuck'&&c==='ohne'||mehrVon(c)&&hatT(c)){const a=Look.lies(lookAlt);if(!Look.wechsle(a,mehrVon(c)||'schmuck',c)){K('leer',{laut:.4});return}lookAlt=profil.ou=Look.text(a);lookNeu=''}
 else{lookNF={};lookSetz(lookTab,c);if(hatT(c)){lookAlt=profil.ou;lookNeu=''}else lookNeu=c;if(!lookAuf&&!mehrVon(c)&&c!=='ohne'&&Look.motive(Look.lies(profil.ou)[0],lookTab,c).length>1){lookAuf=c;lookFi='alle'}}sichern();lookMenue()};
$('lfarb').onclick=e=>{const q=e.target.dataset.f;if(!q)return;const[art_,i]=q.split(':'),a=Look.lies(lookAlt);if(art_==='F'){a[43]=+i;lookAlt=profil.ou=Look.text(a);K('wahl',{laut:.4});sichern();lookMenue();return}if(lookNeu&&lookTab!=='waffen'&&(mehrVon(lookNeu)?art_===String(Look.anbauF(lookNeu)):art_===lookTab||lookTab==='haar'&&art_==='2'))lookNF[art_]=+i;else farbSetz(a,art_,+i);lookAlt=Look.text(a);if(lookNeu&&lookTab!=='waffen')lookSetz(lookTab,lookNeu);else profil.ou=lookAlt;sichern();lookMenue()};
$('lkauf').onclick=()=>{const w=lookTab==='waffen',p=w?Mod.SKINS[+lookNeu][3]:Look.preis(lookNeu);if(Array.isArray(p)){if(!Erf.wartet(profil,p[0],p[1]))return;Soz.hol(p[0]);if(Kz.nr(lookNeu)>=0)Kz.schalte(profil,Kz.nr(lookNeu));if(w)profil.skins[Wa.WL[lookW]]=+lookNeu;else lookAlt=profil.ou;lookNeu='';sichern();lookMenue();return}if(profil.marken<p)return;profil.marken-=p;if(w){profil.lack.push(+lookNeu);profil.skins[Wa.WL[lookW]]=+lookNeu}else{profil.teile.push(lookNeu);if(Kz.nr(lookNeu)>=0)Kz.schalte(profil,Kz.nr(lookNeu));lookAlt=profil.ou}lookNeu='';sichern();Ton.start();K('kauf',{laut:.8});lookMenue()};
// Drehen (ziehen), hoch und runter (ziehen, wenn herangezoomt), Zoom mit zwei Fingern, Mausrad, + und - oder LT/RT
{const f=$('lflaeche'),P=new Map();let ab=0;f.onpointerdown=e=>{P.set(e.pointerId,[e.clientX,e.clientY]);ab=0;f.setPointerCapture(e.pointerId)};f.onpointermove=e=>{const p=P.get(e.pointerId);if(!p)return;const x=e.clientX-p[0],y=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size>1){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(ab)lookZoom(d/ab);ab=d}else{lookDr+=x*.012;if(werkbank())WKB.kp=clamp(WKB.kp+y*.008,-1.1,1.2);else lookY=clamp(lookY+y*.0016*zo_[1],-1.4,1.4)}};f.onpointerup=f.onpointercancel=e=>{P.delete(e.pointerId);ab=0};f.addEventListener('wheel',e=>{lookZoom(Math.exp(-e.deltaY*.0013));e.preventDefault()},{passive:false});$('lzp').onclick=()=>lookZoom(1.3);$('lzm').onclick=()=>lookZoom(1/1.3)}
// Taste E (oder X/Quadrat am Controller) drueckt den Hauptknopf des offenen Blattes: kaufen, abholen
addEventListener('keydown',e=>{if(e.repeat||e.target?.tagName==='INPUT'||e.code!=='KeyE'&&e.code!=='KeyF'||modus==='spiel')return;const b=padO.blatt()?.querySelector('[data-x]:not([hidden]):not(:disabled)');if(b)b.click()});
addEventListener('keydown',e=>{if($('look').hidden||e.target?.tagName==='INPUT')return;if((e.key==='Escape'||e.key==='Backspace')&&lookAuf){$('lchips').querySelector('[data-c=zurueck]')?.click();e.preventDefault();return}if((e.key==='q'||e.key==='Q'||e.key==='PageUp'||e.key==='PageDown')){const l=[...$('ltabs').children],i=l.findIndex(b=>b.getAttribute('aria-pressed')==='true');l[(i+(e.key==='PageDown'?1:-1)+l.length)%l.length].click()}if(e.key==='+'||e.key==='=')lookZoom(1.2);if(e.key==='-')lookZoom(1/1.2)});
addEventListener('pagehide',()=>laufMerk(1));
document.addEventListener('visibilitychange',()=>{if(document.hidden)laufMerk(1)});
const D=new T.Object3D(),C=new T.Color();
$('eq').innerHTML='<i></i>'.repeat(12);
const eq=[...$('eq').children];
// ---------- Lichtregie: 14 bewegte Scheinwerfer, dazu Verfolger, Gegenlicht, Laser, Roehren. Alles haengt an einzelnen Stimmen der Musik.
const HL=[{p:new T.Vector3(),z:new T.Vector3(),st:0,w:.62,v:7},{p:new T.Vector3(),z:new T.Vector3(),st:0,w:.35,v:5},{p:new T.Vector3(),z:new T.Vector3(),st:0,w:.56,v:30}],WEISS=new T.Vector3(.92,.96,1),WARM=new T.Vector3(1,.93,.80),VA=new T.Vector3(),VB=new T.Vector3();
const ROTL=new T.Vector3(1,.12,.05),MONDL=new T.Vector3(.42,.56,1);
const KO=Array.from({length:14},(_,i)=>({x:0,z:0,st:0,hint:i<8,i}));
let smV=0;
for(const k in profil.skins)if(profil.skins[k]>=Mod.SKINS.length)profil.skins[k]=0;
void aufAlle_;
/* Handy quer: Auch in der Liste schwebt die Waffe gross im Bild, sonst sieht man von ihr kaum etwas */
const QUER=matchMedia('(orientation:landscape) and (max-height:560px)');
const wbE=new T.Euler(),wbV=new T.Vector3();
QUER.addEventListener?.('change',()=>{if(!$('look').hidden&&lookTab==='waffen'&&!lookAuf)listDr()});
let scAn=0;
// Grosser Text, solange aufgeholfen wird: fuer den, der liegt, und fuer den, der hilft
const KUGI=Object.keys(L.KARTEN).indexOf('kugel');
Object.assign(MI_,{l_sicht:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',l_gegner:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 10h.01M15 10h.01M9 15h6',l_arsenal:'M2 9h15V7h2v2h3v4h-8l-1 2h-3l-2 5H4l2-7H2z',l_lauf:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',l_dash:'M4 5l7 7-7 7M12 5l7 7-7 7',l_schuss:MI_.zjagd,l_granate:MI_.zboeller,l_brett:'M3 5h18v5H3zM3 14h18v5H3zM7 7.500h.1M17 7.500h.1M7 16.500h.1M17 16.500h.1',l_waffe:'M2 6h20v5h-9l-1.500 3.500H9L7 20H3l2-9H2z',l_tuer:'M6 21V3h12v18M3 21h18M14.500 12v.6',l_strom:MI_.zstrom,l_perk:'M9.500 2h5v4.500L17 10v12H7V10l2.500-3.500zM7 14h10',l_verst:'M5 12l7-8 7 8M5 20l7-8 7 8',l_laden:'M19 8a8 8 0 1 0 1 6M20 3v6h-6',l_wechsel:'M4 8h15l-4-4M20 16H5l4 4',l_anzeige:'M4 5h16M4 12h16M4 19h9',l_mini:'M4 4h16v16H4zM4 11h7V4M14 20v-6h6',l_muni:'M4 8h16v11H4zM8 8V5h8v3M9 12v4M12 12v4M15 12v4',l_akimbo:'M3 7h9v4H7l-1 5H3zM21 7h-6v4h2l1 5h3z',l_mission:'M12 3v18M12 4h8l-2 3 2 3h-8',l_upg:'M12 20V5M5 12l7-7 7 7',l_extra:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z',l_umlenk:'M20 8H6M10 4 6 8l4 4M4 16h14M14 12l4 4-4 4',l_feld:'M12 2c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 2 2 2 0-4-1-5 1-8z',l_platte:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',l_teilen:'M5 21V3h14v18M12 3v18M3 21h18',l_mod:'M8 4a5 5 0 1 0 0 10A5 5 0 0 0 8 4zM16 10a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',l_rette:'M12 5v14M5 12h14',l_ende:'M4 13l5 5L20 6',l_geh:'M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.500 15.500 21 21'});
MI_.hund='M7 9.500 14.500 17a2.600 2.600 0 1 0 4.500 1.800 2.600 2.600 0 1 0-1.800-4.500L9.700 6.800A2.600 2.600 0 1 0 5.200 5 2.600 2.600 0 1 0 7 9.500z';
MI_.zsperr=MI_.zjagd;
MI_.zgen='M13 2 5 13h6l-1 9 9-12h-6z';
MI_.kkreis=MI_.zjagd;
MI_.kkette='M10 14a4 4 0 0 1 0-6l3-3a4 4 0 0 1 6 6l-2 2M14 10a4 4 0 0 1 0 6l-3 3a4 4 0 0 1-6-6l2-2';
const KAP={lauf:KAP_.b,spring:KAP_.b,dash:KAP_.b,hinl:KAP_.b,umlenk:KAP_.b,st_iso:KAP_.c,st_dreh:KAP_.c,st_ego:KAP_.c,st_wahl:KAP_.c,schuss:KAP_.k,laden:KAP_.k,granate:KAP_.k,feld:KAP_.k,anzeige:KAP_.u,platte:KAP_.u,brett:KAP_.u,mini:KAP_.e,muni:KAP_.e,akimbo:KAP_.s,mission:KAP_.z,waffe:KAP_.e,wechsel:KAP_.e,tuer:KAP_.e,teilen:KAP_.e,strom:KAP_.s,perk:KAP_.s,verst:KAP_.s,mod:KAP_.s,rette:KAP_.t,upg:KAP_.z,gegner:KAP_.z,arsenal:KAP_.z,extra:KAP_.z};
let LERN=LERN_,LZ_=LERN.length-1;
/* kurz: nur die drei Steuerungen ausprobieren, aus den Einstellungen heraus */function lernStart(kurz){const alt=[art,nBots,karten_.z,spl_];koop.rolle=null;art='zombie';nBots=0;karten_.z=0;spl_=false;try{neuesSpiel()}finally{[art,nBots,karten_.z,spl_]=alt}LERN=LERN_.filter(q=>(!q.nur||q.nur())&&(!kurz||q.k.startsWith('st_')||q.k==='ende'));LZ_=LERN.length-1;s.lern={n:0,x:s.h.x,z:s.h.z,k:0,t:0,kurz:kurz?1:0};s.an_=0;s.geld=0;s.zweite=s.frei1=0;TOA.length=0;lernFenster()}
$('lernw').onclick=()=>{K('klick',{laut:.4});if(!s.lern||LK_()==='ende'){const n=s.lern?.neu;$('zurueck').onclick();if(n)wieAuf();return}if(LERN[s.lern.n].info){lernNaechster();return}modus='spiel';zeige('');alt=0;setz_misT(zeit);s.lern.t=0;if(SCHAU()&&document.body.classList.contains('tast'))fangen()};
$('lernu').onclick=()=>{K('klick',{laut:.4});const k=LK_(),b=Object.values(s.bots||{})[0];if(k==='strom')Wa.stromAn(s);if(b){b.unten=false;b.hp=b.max;b.hilfe=0}lernNaechster()};
$('lernv').onclick=()=>{stilZurueck();$('zurueck').onclick()};$('kamprobe').onclick=()=>{K('klick',{laut:.4});Ton.start();lernStart(1)};
const gehV=new T.Vector3();
const mp=new T.Vector3();
// Schilder springen nicht: Jedes behaelt seinen Platz, solange er frei ist, wechselt erst nach kurzer Zeit und gleitet dann hin
const NAMK=[0,-28,28,-56,56,-84,84,112,-112,140].map(d=>[0,d]);
$('geist').onclick=e=>{const b=e.target.closest('button');if(b)schauWeiter(+b.dataset.n)};
$('geist').onpointerdown=e=>e.stopPropagation();
// Perks der anderen: Bots tragen sie beim Gastgeber als Liste, ueber das Netz kommt eine Zahl mit einem Bit je Perk
const PKL=Object.keys(Wa.PERK);
let hz={};
$('pvkl').onpointerdown=e=>{e.stopPropagation();const b=e.target.closest('button');if(b){e.preventDefault();pvWahl(+b.dataset.i)}};
const RUHIG_=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FXI=Object.fromEntries(FXK.map((k,i)=>[k,i]));
let gehR={x:0,z:0},gehA=null,langB=1/60;
let bmS=null,bmPad=0;
function bmSchritt(dt){if(bmS&&(setz_bmW(bmW-(dt)))<=0){const b=Bm.nimm();bmS=null;if(b&&gw('moment2')&&modus==='spiel'&&Bm.gut(b)&&s.z.runde>=(s.bmN||0)&&(s.bmN=s.z.runde+3)&&!s.unten&&!s.geist&&s.z.pause>5.5&&!tafelAn)bmLos(b)}if(!bmQ)return;const q=bmQ;q.echt+=dt;{let a=0;for(const p of navigator.getGamepads?.()||[])if(p&&(p.buttons[0]?.pressed||p.buttons[1]?.pressed))a=1;if(a&&!bmPad&&q.echt>.4)q.aus=1;bmPad=a}
 /* Wer sich bewegt oder schiesst, will weiterspielen */if(q.echt>.7&&(lauf().x||lauf().z))q.aus=1;if(q.aus||modus!=='spiel'||s.unten||s.z.pause<=.6&&koop.rolle||q.echt>7.5){bmEnde();return}const v=q.echt<.25?0:Bm.tempo(q),d=dt*v;q.t+=d;q.v=v;Ton.lupe(lerp(1,.55,1-v));if(q.t>q.z-.22*v&&!q.zu){q.zu=1;$('bm').classList.add('zu')}if(q.t>=q.z){bmEnde();return}
 Bm.stell(q,s);/* Kamera: Held und alle Treffer passen immer ganz ins Bild, kein Kopf wird abgeschnitten. Nur bei Weitschuessen wandert sie vom Schuetzen zum Ziel */
 {const u=clamp((q.t-q.a)/(q.z-q.a),0,1),h=q.o.h,K_=q.b.k,l=Math.max(...K_.map(p=>Math.hypot(p.x-h.x,p.z-h.z))),w_=l>10?clamp((q.t-q.b.t0+.6)/.5,0,1):-1;q.iy=q.iy0+q.dr*(.22-u*.44);q.ne=34;
 const P=w_<0?[h,...K_]:w_<.5?[h]:K_,cr=Math.cos(q.iy),sr=Math.sin(q.iy),sn=Math.sin(q.ne*Math.PI/180);let r0=1e9,r1=-1e9,d0=1e9,d1=-1e9;for(const p of P){const r=p.x*cr-p.z*sr,d=p.x*sr+p.z*cr;r0=Math.min(r0,r);r1=Math.max(r1,r);d0=Math.min(d0,d);d1=Math.max(d1,d)}
 const r=(r0+r1)/2,d=(d0+d1)/2-.75/sn*.5,hh=Math.max(((r1-r0)/2+1.5)/cam.aspect,((d1-d0)/2*sn+1.55)/.84,2.1),tx=r*cr+d*sr,tz=-r*sr+d*cr,f=q.cx===undefined?1:1-Math.exp(-dt*5);
 q.cx=lerp(q.cx??tx,tx,f);q.cz=lerp(q.cz??tz,tz,f);const zo=hh/Math.tan(cam.fov*Math.PI/360)/(dist*1.12*Math.tan(23*Math.PI/180)/Math.tan(10*Math.PI/180))*(1.04-.10*u);q.zo=lerp(q.zo??zo,zo,f)}
 bmAuf();try{ereignisse();dinge(d)}finally{bmZu()}if(q.n!==q.nz){q.nz=q.n;const e=$('bm').querySelector('strong');if(q.b.n>1&&q.n){e.textContent='×'+q.n;e.classList.remove('p');void e.offsetWidth;e.classList.add('p')}}}
for(const a of['keydown','pointerdown'])addEventListener(a,e=>{if(!Db.film||modus!=='spiel'&&!Db.film.nj)return;if(a==='keydown'&&(e.repeat||!['Space','Enter','KeyF','KeyE'].includes(e.code)))return;if(Db.ueber()){e.preventDefault();e.stopPropagation()}},true);
for(const a of['keydown','pointerdown'])addEventListener(a,e=>{if(!bmQ||bmQ.echt<.4)return;if(a==='keydown'){if(e.repeat||!['Space','Enter','Escape','KeyF','KeyE'].includes(e.code))return}bmQ.aus=1;e.preventDefault();e.stopPropagation()},true);
function spielSchritt(dt){if(s.lern&&modus==='spiel')lernTakt(dt);s.solo=allein();if(s.modus==='wahl'&&!s.solo){s.modus=s.vorher;s.wahlT=L.WAHLT}if(s.art==='zombie'&&modus==='spiel'){const g=s.geld;if(g>s.gAlt)s.verd+=g-s.gAlt;s.gAlt=g}
 if(modus!=='spiel')return;if(langsam>0){langsam-=dt;if(!s.koop)dt*=faktor}if(eing())mausZiel();else{s.ziel.x=s.ziel.z=0;s.ziel.an=s.ziel.fest=false;s.ziel.schau=null;s.ziel.hebel=0}if(!zug){const q=lauf();if(q.x||q.z||s.tast){gehA=null;s.geh=q;s.tast=q.x||q.z}}
 if(hupP&&zeit<hupP){const[x,z]=gehWelt();if(L.huepfe(s,x,z,blickW()))setz_hupP(0)}if(puffer){if(zeit>puffer.bis)puffer=null;else if(L.springe(s,puffer.x,puffer.z,false))puffer=null}
 if(ISO()||EGO()||zurMaus()){if(s.geh!==gehA)gehR=s.geh;const[x,z]=richt(gehR,!zug);s.geh=gehA={x,z}}else if(s.geh===gehA&&gehA){s.geh=gehR;gehA=null}
 rennWill(dt);lenkWill();
 {const TK=Ton.takt();s.bt=window.__bt?s.zeit*2.2:TK.n+TK.p}if(s.kxp)kitFluss(dt);langB=langB*.92+dt*.08;const sd_=langB>.024?1/50:1/90;rest+=dt;while(rest>=sd_){if(!bmQ||s.koop&&koop.rolle)L.schritt(s,sd_);else s.ereig.length=0;rest-=sd_}if(!bmQ)Bm.schreib(s,dt);if(modus==='spiel'&&!s.lern&&!bmQ){Sil.takt(s,dt);Fl.takt(s,dt)}if(s.koop){Pr.auf('netz');koopSchritt(dt);Pr.zu('netz')}Pr.auf('ereig');ereignisse();Pr.zu('ereig');statistik();rueck(dt);zahlen_();laufMerk();duellBild(dt);stimmen(dt);schritte(dt);if(!bmQ)dinge(dt);bmSchritt(dt);
 if(!Wa.NEU(s)&&gesagt.a&&zeit>tippBis&&s.kills>5&&!MMF.matches)sag('b',W('Der Blitz ist zum Ausweichen da. Er braucht ein paar Sekunden zum Laden.','Dash is for dodging. It takes a few seconds to recharge.'),4.5);if((!Wa.NEU(s)||s.spl)&&s.kills>5&&zeit>tippBis&&s.perlen.length>3)sag('c',W('Sammel die Splitter ein. Damit steigst du auf.','Collect the shards to level up.'),3.5);if(!Wa.NEU(s)&&s.kills>10&&zeit>tippBis)sag('fo',W('Lauf ruhig statt zu zappeln: Der Ring füllt sich, und du schießt viel schneller.','Run smoothly: the ring fills up and you shoot much faster.'),5);if(!Wa.NEU(s)&&s.kills>30&&zeit>tippBis)sag('pe',W('Blitz erst im letzten Moment weg: Das gibt einen Konter.','Dash at the last moment for a counter.'),5);if(!Wa.NEU(s)&&s.kills>45&&zeit>tippBis)sag('sp',W('Im weißen Lichtkegel lädst du schneller und bekommst mehr Splitter.','In the white spotlight you recharge faster and get more shards.'),5);if(!Wa.NEU(s)&&s.kills>160&&zeit>tippBis)sag('d',s.club==='rap'?W('Autos explodieren, wenn du hindurchschießt.','Cars explode when you shoot through them.'):s.club==='techno'?W('Fässer explodieren, wenn du hindurchschießt.','Barrels explode when you shoot through them.'):W('Boxentürme explodieren, wenn du hindurchschießt.','Speaker stacks explode when you shoot through them.'),3.5);
 if(s.art==='tour'&&koop.rolle&&s.modus==='sieg'&&s.nacht<4){if(s.warte<=0&&koop.rolle==='host'){L.naechsterClub(s,L.CLUBS[(L.CLUBS.indexOf(s.club)+1)%4]);neuerClub()}}
 else if((s.modus==='tot'||s.modus==='sieg')&&s.warte<=0||s.d?.ende&&(s.d.endT=(s.d.endT||0)+dt)>1.2)schluss();
}
// Startbild: die Stadt kaempft von selbst
function demo(){const h=s.h;s.g.length=s.perlen.length=s.ereig.length=0;s.spot=null;s.geh={x:0,z:0};h.x=0;h.z=MZ;h.vx=h.vz=0;h.blick=$('look').hidden?Math.sin(zeit*.5)*.35:lookDr;held.dr=$('look').hidden?held.dr:lookDr;h.hp=5;h.schutz=0}
// Misst die echte Bildrate und waehlt die passende Grafikstufe. Faellt sie ab, geht es sofort eine Stufe runter.
const gem=[];
/* Handy: Reicht die gesenkte Aufloesung nicht, wird in drei kleinen Schritten gespart, die man kaum sieht. 1 = Raumlicht jedes zweite Bild, 2 = keine Spiegelung auf nassem Boden, 3 = Aufloesung noch ein Stueck tiefer. Geht von selbst zurueck */
let leicht=0,leiZ=0,leiW=30,leiT=0,heiss_=0,hzT=0,hzW=60,gutZ=0,gesperrt=9,ruhe_=0,hochT=0,hochW=12;
const lei_=()=>mess_||test_||!gr_.dyn||!HANDY?0:leicht;
const setzStufe=n=>{stufe=clamp(n,0,3);groesse();gem.length=0;gutZ=0;ruhe_=24};
function regel(){if(ruhe_>0){ruhe_--;gem.length=0;return}if(gem.length<30)return;const so=[...gem].sort((a,b)=>a-b);if(geraet30){if(so[17]<25)geraet30=0;else for(let i=0;i<so.length;i++)so[i]/=2}let m=so[17];/* Trotz gesenkter Aufloesung genau 30 Bilder: kurz pruefen, ob das Geraet selbst bremst */if(!geraet30&&modus==='spiel'&&grenze()<17&&m>31&&m<36&&feinA<.87&&performance.now()-rafT>6e4){rafT=performance.now();rafP=4;rafN.length=0;gem.length=0;return}if(geraet30&&feinA<1){feinA=1;gutZ=0;gem.length=0;groesse();ruhe_=14;return}const haenger=so[26]>so[8]*1.55;gem.length=0;$('fps').textContent=Math.round(1e3/m)+W(' Bilder pro Sekunde, Grafikstufe ',' frames per second, graphics level ')+(stufe+1)+W(' von 4',' of 4');if(test_||mess_||!gr_.dyn)return;/* Dynamik aus: Aufloesung und Stufe bleiben genau, wie sie eingestellt sind *//* Am Handy liegt der Standard schon tief, darunter wird es schnell matschig: nicht tiefer als frueher gehen */const uB=HANDY?clamp([24,33,40,55][stufe]/res_(),.62,.85)*(leicht>2?.88:1):stufe<1?.5:.62,Z_=stufe>2&&guete===3?33.4:16.7;
 // Feste Stufe: Reicht die Leistung nicht fuer 60 (Maximal: 30) Bilder, wird die Aufloesung ein Stueck gesenkt, spaeter wieder angehoben
 if(guete>=0){if(!gewaehlt&&stufe>0&&m>38&&modus==='spiel'){if((lahm+=m>60?2:1)>=6){lahm=0;gewaehlt=true;guete=stufe>1&&m<60?1:0;merke('kurzschluss-grafik5',guete);setzStufe(guete);toast(W('Grafik angepasst','Graphics adjusted'),guete?W('Mittel','Medium'):W('Sparsam','Low'),'',W('Mehr Bilder pro Sekunde','More frames per second'));return}}
  /* Springt das Bild zwischen 60 und 30, liegt die Grafikkarte knapp ueber der Grenze: auch dann etwas senken */
  /* Schon an der Untergrenze und trotzdem viel zu langsam: Das Geraet ist heiss oder ueberlastet. Dann hilft eine Stufe weniger, spaeter geht es von selbst zurueck */
  if(modus==='spiel'&&stufe>0&&m>Z_*1.6&&feinA<=uB+.03){if(++heiss_>=5){heiss_=0;hzW=Math.min(480,hzW*1.6);hzT=performance.now()+hzW*1e3;setzStufe(stufe-1);toast(W('Gerät ist überlastet oder heiß','Device is overloaded or hot'),W('Grafik kurz gesenkt','Graphics lowered for now'),'',W('Geht von selbst zurück','Goes back by itself'));return}}else if(heiss_>0)heiss_--;
  if(stufe<guete&&performance.now()>hzT&&m<Z_*1.08&&feinA>.97){hzT=performance.now()+6e4;setzStufe(stufe+1);return}
  const zu=m>Z_*1.14||haenger&&so[26]>Z_*1.6;if(HANDY&&modus==='spiel'){if(zu&&feinA<=uB+.02&&leicht<3){if(++leiZ>=3){leiZ=0;leicht++;if(leiT&&performance.now()-leiT<3e4)leiW=Math.min(240,leiW*2);leiT=0;ruhe_=20;return}}else if(!zu&&m<Z_*1.03&&leicht>0&&feinA>.97){if(--leiZ<-leiW){leiZ=0;leicht--;leiT=performance.now();ruhe_=20;return}}else if(leiZ)leiZ-=Math.sign(leiZ)}
  if(zu&&feinA>uB+.02){if(hochT&&performance.now()-hochT<9000)hochW=Math.min(200,hochW*2);hochT=0;feinA=Math.max(uB,feinA*(m>Z_*1.5?.80:m>Z_*1.25?.87:.93));gutZ=0;groesse();ruhe_=14}else if(!zu&&m<Z_*1.03&&feinA<1){if(++gutZ>hochW){gutZ=0;feinA=Math.min(1,feinA*1.05);hochT=performance.now();groesse();ruhe_=20}}else gutZ=0;return}
 if(m>19.5&&feinA>uB+.02&&(stufe<2||feinA>.85)){feinA=Math.max(uB,feinA*(m>26?.80:.90));gutZ=0;groesse();ruhe_=14}else if(m>20&&stufe>0){gesperrt=stufe;setzStufe(stufe-1)}else if(m<17.4&&feinA<1){if(++gutZ>5){gutZ=0;feinA=Math.min(1,feinA*1.06);groesse();ruhe_=14}}else if(m<17.6&&++gutZ>9&&stufe+1<gesperrt&&stufe<3)setzStufe(stufe+1)}
// Kleine Anzeige oben rechts: Bilder je Sekunde, Dauer eines Bildes, im Netz auch der Ping
const mz_={f:[],t:0,cpu:0,log:0};
const messZ=()=>{$('mess').hidden=!gr_.fps};
messZ();
function anzeigeM(f,t){mz_.f.push(f);if(t-mz_.t<500)return;mz_.t=t;if(!gr_.fps||!mz_.f.length)return mz_.f.length=0;if(!mess_&&modus!=='spiel'){mz_.f.length=0;const e=$('mess');e.className='';e.dataset.g=0;e.textContent=modus==='pause'?W('Pause · spart Akku','Paused · saving battery'):W('Menü · spart Akku','Menu · saving battery');return}const m=mz_.f.reduce((a,b)=>a+b,0)/mz_.f.length,fps=Math.round(1000/m),w=modus==='start'?null:Netz.mess();mz_.f.length=0;const e=$('mess');{e.className='';e.textContent=fps+' FPS  '+m.toFixed(1)+' ms'+(w?'  Ping '+w.ping:'')+(gr_.fpsm===30||gr_.akku?W('  Limit 30 eingestellt','  limit 30 set'):ruhigT&&performance.now()-ruhigT>1200?W('  ruhig, spart Akku','  calm, saving battery'):geraet30?W('  Gerät begrenzt auf 30','  device limits to 30'):'')}e.dataset.g=fps>=50?0:fps>=33?1:2}
const FI_={c_feuer:MZ_.feuer,c_frost:MZ_.eis,c_schock:'M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM12 4.500a7.500 7.500 0 1 1 0 15 7.500 7.500 0 0 1 0-15zm0 2a5.500 5.500 0 1 0 0 11 5.500 5.500 0 0 0 0-11zM12 .5a11.500 11.500 0 1 1 0 23 11.500 11.500 0 0 1 0-23zm0 2a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19z',c_geist:'M12 2a7.500 7.500 0 0 1 7.500 7.500V22l-2.500-2-2.500 2-2.500-2-2.500 2-2.500-2-2.500 2V9.500A7.500 7.500 0 0 1 12 2zM9 8.500a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400zm6 0a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400z',c_heil:'M12 1a11 11 0 1 1 0 22 11 11 0 0 1 0-22zm0 2a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM10 7h4v3h3v4h-3v3h-4v-3H7v-4h3z',c_drohne:'M4 4a3 3 0 0 1 3 2l3 3h4l3-3a3 3 0 1 1 2 3l-3 2v3l3 2a3 3 0 1 1-3 3l-2-3h-4l-2 3a3 3 0 1 1-3-3l3-2v-3L5 9a3 3 0 0 1-1-5zM12 10.500a1.700 1.700 0 1 0 0 3.400 1.700 1.700 0 0 0 0-3.400z',c_zeit:'M5 1h14v3l-1 1c0 4-3 5-4 7 1 2 4 3 4 7l1 1v3H5v-3l1-1c0-4 3-5 4-7-1-2-4-3-4-7L5 4zM9 6c0 2 2 3 3 4 1-1 3-2 3-4z',c_box:'M5 1h14v22H5zM12 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',c_klon:'M8 2a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM2 21v-6c0-3 2-5 6-5s6 2 6 5v6zM17 4a3 3 0 1 1-1 5.800A6 6 0 0 0 16.500 4zM16 11c4 0 6 2 6 5v5h-6v-6c0-1.500-.5-3-1.500-4z',c_regen:'M12 1a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm-1 2v6h2V3zM5 12a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM19 12a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zM12 15a4 4 0 1 1 0 8 4 4 0 0 1 0-8z'};
let kitT={c:'',p:'',m:'',a:''};
$('tfs').onclick=e=>{e.stopPropagation();if(Mo.verstaerke(s))tafelBild()};
$('tfa').onclick=e=>{e.stopPropagation();if(Mo.akKauf(s))tafelBild()};
$('tfm').onclick=e=>{e.stopPropagation();const b=e.target.closest('button');if(b?.dataset.bw)return wahlBot(b.dataset.bw);if(b&&(b.dataset.p?Wa.barKauf(s,b.dataset.p)&&(zaehl('bark',1),1):Mo.modKauf(s,b.dataset.m)))tafelBild()};
$('tfz').onclick=e=>{e.stopPropagation();if(tafelAn===3)return wahlBot();tafelAuf(0)};
for(const k of['pointerdown','touchstart'])$('tafel').addEventListener(k,e=>e.stopPropagation());
let mess_=null;
function messen(){if(mess_)return;const online=s.koop&&!s.koop.lokal,altG=guete,altS=stufe,altE=ego,altF=feinA;feinA=1;mess_={plan:Me.plan(),i:0,erg:[],s:null,online,fertig(){for(const k in aus)aus[k]=0;ego=altE;document.body.classList.toggle('ego',ego);guete=altG;setzStufe(altS);$('messlauf').style.display='';mess_=null;Pr.P.an=0;feinA=altF;groesse()}};guete=0;
 if(modus==='start'||!online){if(modus==='start'){const a=art,b=nBots;art='zombie';nBots=2;koop.rolle=null;const ka=karten_.z;karten_.z=0;neuesSpiel();art=a;nBots=b;karten_.z=ka;mess_.eigen=1}else{modus='spiel';zeige('')}}else zeige('');const z=s;if(z.z&&mess_.eigen){z.an_=0;z.z.runde=9;z.z.alt=9;z.z.pause=0;z.z.rest=z.z.ges=400;z.z.misT=9999;z.h.max=z.h.hp=9999;/* gleich volle Besetzung, sonst kommen waehrend der Messung immer mehr Zombies dazu und spaetere Zeilen wirken schlechter */for(let i=0;i<22;i++)Wa.zNeu(z,'zombie')}
 mess_.stufe=()=>{const[n,st,o]=mess_.plan[mess_.i];for(const k in aus)aus[k]=0;for(const k in o)if(k in aus)aus[k]=1;ego=!!o.ego;$('hud').style.display=aus.hud?'none':'';stufe=st;groesse();mess_.s=new Me.Sammler();$('messlauf').style.display='block';$('messlauf').textContent=W('Messe ','Measuring ')+(mess_.i+1)+'/'+mess_.plan.length+': '+n};mess_.stufe()}
function messSchritt(f){const m=mess_;if(m.eigen){s.h.hp=s.h.max;s.unten=false;if(Math.random()<.02&&s.g.length>4){const g=s.g[Math.floor(Math.random()*s.g.length)];s.ereig.push({art:'explosionG',x:g.x,z:g.z,r:2.6})}}/* Das Spiel darf waehrend der Messung nicht stehen, sonst misst man ein Standbild */if(!m.online&&modus!=='spiel'){modus='spiel';zeige('')}if(s.modus==='wahl'||s.modus==='tot')m.steht=1;m.s.bild(f,mz_.cpu,mz_.log);if(!m.s.fertig())return;const p=m.plan[m.i];if(!p[3])m.erg.push([p[0],{...m.s.werte(R),res:bild&&!aus.bloom?bild.width+'×'+bild.height:R.domElement.width+'×'+R.domElement.height}]);if(++m.i<m.plan.length)return m.stufe();
 const n=W(['Sparsam','Mittel','Gut','Maximal'],['Low','Medium','High','Ultra']),l=m.erg.slice(0,4),b=l.findIndex(q=>q[1].fps>=55),px=Math.round(B*(devicePixelRatio||1))+'×'+Math.round(H*(devicePixelRatio||1));$('messinh').innerHTML=(m.steht?`<p class="warn_">${W('Das Spiel stand während der Messung still, die Werte sind zu gut. Bitte im Hauptmenü unter Einstellungen messen.','The game was standing still during the test, so the numbers look too good. Please measure from the main menu settings.')}</p>`:'')+Me.bericht(m.erg,Me.geraet(R),px,Netz.mess(),b<0?n[0]:n[3-b]);const eig=m.eigen;$('hud').style.display='';m.fertig();if(eig)$('zurueck2').onclick();else if(!m.online){modus='spiel';halt(true)}zeige('messung')}
// Leistungstest: schaltet Teile einzeln ab und misst, was das Handy wirklich bremst
let test_=null;
function leistungstest(){if(test_)return;const alt=stufe,plan=W([['Stufe 4',3],['Stufe 3',2],['Stufe 2',1],['Stufe 1',0],['ohne Leuchten',1,'bloom'],['ohne Schatten',1,'schatten'],['ohne Figuren',1,'figuren'],['ohne Boden',1,'boden'],['ohne Strahlen',1,'strahl'],['nur Karte',0,'alles']],[['Level 4',3],['Level 3',2],['Level 2',1],['Level 1',0],['no glow',1,'bloom'],['no shadows',1,'schatten'],['no characters',1,'figuren'],['no floor',1,'boden'],['no beams',1,'strahl'],['map only',0,'alles']]);let i=-1;const erg=[];test_=m=>{if(m!==null)erg.push(plan[i][0]+': '+Math.round(1e3/m));for(const k in aus)aus[k]=0;if(++i>=plan.length){test_=null;setzStufe(alt);$('test').textContent=W('Nochmal testen','Test again');$('testerg').textContent=erg.join(' · ');return}const p=plan[i];stufe=p[1];groesse();if(p[2])aus[p[2]]=1;gem.length=0;$('testerg').textContent=W('Teste ','Testing ')+p[0]+' …'};test_(null)}
// Controller: Knoepfe im Spiel, Blaetter in den Menues
const BLATT=['geschenk','hallo','njgr','lernb','einl','wahl','halt','ende','shop','lobby','kaempfer','optionen','look','runde','neues','feedb','geldb','bonus','messung','profil_','karted','freunde','besten','erfolge','wie','start'];
const padO={spiel:()=>modus==='spiel'&&s.modus!=='wahl'&&!tafelAn&&BLATT.every(k=>k==='start'||$(k).hidden),blatt:()=>Tour.offen()?$('tour'):!$('kinfo').hidden&&!$('shop').hidden?$('kinfo'):modus==='spiel'&&tafelAn?$('tafel'):BLATT.map($).find(e=>e&&!e.hidden)||null,ton:k=>{Ton.start();K(k,{laut:.5})},dreh:v=>{if(!$('look').hidden)lookDr+=v},zoom:v=>{if(!$('look').hidden)lookZoom(Math.exp(v))},
 neu:n=>{$('padn').textContent=n;$('padt').hidden=false;setTimeout(()=>$('padt').hidden=true,3200);wachBleiben();optPad()},weg:()=>{optPad();if(modus==='spiel'&&!(s.koop&&!s.koop.lokal))halt(true)},
 zurueck:w=>{if(w.id==='tour')return Tour.schliesse();if(w.id==='kinfo')return $('kizu')?.click();if(modus==='spiel'&&tafelAn)return tafelAn===3?wahlBot():tafelAuf(0);const b=w.id==='halt'?$('weiter'):w.id==='einl'?w.querySelector('[data-n]'):w.id==='start'?null:w.id==='wahl'?w.querySelector('#dfertig'):(w.id==='look'&&lookAuf?w.querySelector('[data-c=zurueck]'):null)||w.querySelector('.zu')||w.querySelector('[data-zu],#lzu,#lookzu,#zurueck2');b?.click()},
 druck:i=>{Ton.start();if(Db.film){if(i===0||i===1)Db.ueber();return}if(s.frage&&(i===14||i===15)){Bots_.antwort(s,i===15);return}if(s.pv&&s.pv.m!=='markt'&&(s.unten||s.d.pause>0)&&(i===4||i===5)){pvWahl(s.pv.wahl+(i===4?-1:1));return}if(s.unten&&s.art==='zombie'&&!s.pv&&(i===4||i===5)){schauWeiter(i===4?-1:1);return}if((i===14||i===15)&&Bit.kann(s)>=0&&!Bit.laeuft(s)){Bit.frage(s,i===15?1:0);return}const ZO=s.art==='zombie',DU=s.art==='duell',NE=Wa.NEU(s),nein=()=>K('leer',{laut:.35});/* A kaufen, B Dash, X nachladen, Y Waffe, LB Granate, RB Geschuetz, Kreuz: runter Panzer, hoch Faehigkeit, links Kamera, rechts Waffe. LT, RT und Select werden gehalten (pad.js) */if(i===0){if(DU){if(!Du.decke(s))nein()}else if(!$('kauf').hidden)Wa.kaufe(s);else if(ZO)springK()}else if(i===1)blitzen();else if(i===2)Wa.nachladen(s);else if(i===3||i===15)Wa.wechsle(s);else if(i===4){if(ZO){if(!Wa.granate(s))nein()}else if(!DU)ult()}else if(i===5){if(ZO)Wa.stelle(s);else if(!NE)ult()}else if(i===13){if(DU){if(!Du.decke(s))nein()}else if(ZO&&!s.pv){if(!Wa.platte(s))nein()}}else if(i===10&&NE)setz_padR(padR?0:1);else if(i===11&&ZO&&!s.pv)legHin();else if(i===12||i===10||i===11){if(ZO)feldAn();else if(!NE)ult()}else if(i===14)$('kamk').onclick({stopPropagation(){}});else if(i===9)halt(true)}};
{let v={};try{v=JSON.parse(localStorage.getItem('sr-vib')||'{}')}catch{}if(v.an===0)Pad.vib.an=0;if(v.k>=.1&&v.k<=1.5)Pad.vib.k=v.k}
const vibZeig=()=>{for(const b of $('gvib').children)b.setAttribute('aria-pressed',+b.dataset.s===Pad.vib.an);$('gvibz').hidden=!Pad.vib.an;$('gvibs').value=Math.round(Pad.vib.k*100);$('gvibw').textContent=Math.round(Pad.vib.k*100)+' %';const n=Pad.da&&!Pad.kannVib();$('vibtx').hidden=!n;if(n)$('vibtx').textContent=W('Dieser Browser gibt die Vibration nicht an den Controller weiter.','This browser does not pass vibration on to the controller.')},vibMerk=()=>{merke('sr-vib',JSON.stringify(Pad.vib));vibZeig()};
let vibT=0;
$('gvib').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;Pad.vib.an=+q;vibMerk();Pad.rumms(.8,220,true)};
$('gvibs').oninput=e=>{Pad.vib.k=+e.target.value/100;vibMerk();clearTimeout(vibT);vibT=setTimeout(()=>Pad.rumms(.8,220,true),120)};
// Spielstand als Text mitnehmen: alles, was dieses Spiel im Browser ablegt
{const PRE=/^(kurzschluss-|sr-)/,sagt=(a,b)=>$('svx').textContent=W(a,b);
$('svk').onclick=async()=>{sichern();const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(PRE.test(k)&&k!=='sr-lauf')o[k]=localStorage.getItem(k)}const t='SR1.'+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o))));
 try{await navigator.clipboard.writeText(t);$('svb').hidden=true;sagt('Kopiert. Öffne das Spiel am anderen Ort, geh hierher und tippe auf Laden. Gib den Text niemandem.','Copied. Open the game in the other place, come here and tap Load. Do not share the text with anyone.')}catch{$('svb').hidden=false;$('svo').hidden=true;$('svt').value=t;$('svt').select();sagt('Markiere den ganzen Text und kopiere ihn.','Select the whole text and copy it.')}};
$('svl').onclick=()=>{$('svb').hidden=false;$('svo').hidden=false;$('svt').value='';$('svt').focus();sagt('Füge den kopierten Text ein. Der Spielstand hier wird dabei ersetzt.','Paste the copied text. It replaces the save on this device.')};
$('svo').onclick=()=>{let o;try{const t=$('svt').value.replace(/\s+/g,'');if(!t.startsWith('SR1.'))throw 0;o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(4)),c=>c.charCodeAt(0))));if(!o||typeof o['kurzschluss-profil']!=='string')throw 0;JSON.parse(o['kurzschluss-profil'])}catch{return sagt('Das ist kein vollständiger Spielstand. Kopier ihn noch einmal.','That is not a complete save. Copy it again.')}
 for(const k of Object.keys(localStorage))if(PRE.test(k))localStorage.removeItem(k);for(const k in o)if(PRE.test(k)&&typeof o[k]==='string'&&o[k].length<4e5)localStorage.setItem(k,o[k].replace(/[<>`]/g,'')/* ein fremder Spielstand darf keinen Code mitbringen */);localStorage.setItem=()=>{};Storage.prototype.setItem=()=>{};location.reload()}}
// Offline spielen
const offZeig=()=>{const o=Off.L_,k=$('offk'),t=$('offt'),an=o.art==='aus'||o.art==='fehlt'||o.art==='voll';k.disabled=!an;k.textContent=o.art==='da'?W('Bereit','Ready'):o.art==='laedt'?Math.round(o.n*100)+' %':o.art==='nie'?W('Geht nicht','Not available'):W('Herunterladen','Download');
 t.textContent=o.art==='da'?W('Das Spiel startet jetzt auch ohne Internet, allein oder mit Bots.','The game now starts without internet, solo or with bots.'):o.art==='laedt'?W(`Lädt einmalig ${Math.round(o.mb)} MB. Lass das Spiel so lange offen.`,`Downloading ${Math.round(o.mb)} MB once. Keep the game open until it is done.`):o.art==='fehlt'?W('Verbindung unterbrochen. Tippe noch einmal, es geht dort weiter.','Connection lost. Tap again to continue where it stopped.'):o.art==='voll'?W('Auf dem Gerät ist zu wenig Speicher frei.','There is not enough free storage on this device.'):o.art==='nie'?W('Dieser Browser kann das Spiel nicht speichern.','This browser cannot store the game.'):W('Speichert das Spiel auf dem Gerät, rund 60 MB. Danach geht es auch ohne Internet.','Stores the game on this device, about 60 MB. After that it works without internet.')};
Off.bei(offZeig);
$('offk').onclick=()=>Off.laden();
if(!window.__halt||window.__off)setTimeout(()=>Off.start().then(offZeig),window.__off?0:4000);
$('freiz').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;freiB=q==='1';merke('sr-frei',q);optionen()};
$('gmlauf').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;mausL=q==='1';merke('sr-mlauf',q);optionen()};
$('gans').onclick=e=>{const q=e.target.dataset.s;if(q===undefined)return;Ton.start();Ton.setzAnsagen(q==='1');if(q==='1')Ton.ansage('doppelt',Sp.lang);optionen()};
const optPad=()=>{for(const b of $('freiz').children)b.setAttribute('aria-pressed',(b.dataset.s==='1')===freiB);for(const b of $('gans').children)b.setAttribute('aria-pressed',(b.dataset.s==='1')===Ton.ansagen());for(const b of $('gmlauf').children)b.setAttribute('aria-pressed',(b.dataset.s==='1')===mausL);offZeig();vibZeig();$('padstand').textContent=Pad.da?Pad.name+W(' ist verbunden',' is connected'):W('Kein Controller verbunden','No controller connected');$('padh').innerHTML=[['LS',W('Laufen, reindrücken zum Rennen','Move, press in to sprint')],['RS',W('Umschauen, mit LT oder RT zielen','Look around, aim with LT or RT').replace('LT',Pad.taste(6)).replace('RT',Pad.taste(7))],[Pad.taste(6),W('Anvisieren: genauer, aber langsamer','Focus: more precise, but slower')],[Pad.taste(7),W('Schießen','Shoot')],[Pad.taste(0),W('Kaufen und benutzen, sonst springen, im Duell Deckung','Buy and use, otherwise jump, cover in duels')],[Pad.taste(1),W('Slide','Slide')],['R3',W('Hinlegen, im Laufen hechten','Prone, dive while moving')],[Pad.taste(2),W('Nachladen','Reload')],[Pad.taste(3),W('Waffe wechseln','Switch weapon')],[Pad.taste(4),W('Granate','Grenade')],[Pad.taste(5),W('Geschütz oder Mine','Turret or mine')],['▼',W('Panzerplatte anlegen','Put on armor plate')],['▲',W('Fähigkeit zünden','Use ability')],['◀',W('Kamera','Camera')],['◀ / ▶',W('An Türen: bitten oder Kosten teilen','At doors: ask or split the cost')],['Select',W('Halten: Punktetafel','Hold: scoreboard')],['Start','Pause']].map(q=>`<p><b>${q[0]}</b><span>${q[1]}</span></p>`).join('')};
// Punktetafel, solange Select (Controller) oder Tab (Tastatur) gehalten wird
let standT=0;
function standBild(dt){const an=modus==='spiel'&&s.modus!=='wahl'&&!tafelAn&&!!(Pad.p.tab||taste.tab),e=$('stand');if(!an){if(!e.hidden)e.hidden=true;standT=0;return}if((standT-=dt)>0&&!e.hidden)return;standT=.4;const du=DU_(),D=s.d,T_=s.pv?Pv.teams(s):null,tm=D?.tm?.[s.ichId]||0,ort=s.art==='zombie'?K_.ZK[s.karte].name:s.arena?K_.AK_[s.karte].name:CLUB[s.club].name;e.innerHTML=`<header><b>${T_?D.pt[tm]+' : '+D.pt[1-tm]:du?W('Punktestand','Score'):s.art==='zombie'?W('Runde ','Round ')+(s.z?.runde||1):W('Welle ','Wave ')+(s.welle||1)}</b><span>${ort}</span></header>`+tabelle();e.hidden=false}
function padTick(dt){drehN();Pad.tick(dt,padO);standBild(dt);if(SCHAU()&&modus==='spiel')egoWeich(dt);else setz_egoX(setz_egoY(0));const pe=Pad.p.an&&modus==='spiel'&&SCHAU(),pk=1-Math.exp(-dt*(40-Wa.ZIELEN.ruhe*26));plx+=((pe?Pad.p.lx:0)-plx)*pk;ply+=((pe?Pad.p.ly:0)-ply)*pk;if(pe&&(Math.abs(plx)>.002||Math.abs(ply)>.002)){const v=q=>q*Math.abs(q)*(.55+.45*Math.abs(q));egoW-=v(plx)*dt*3.6*EMPF*egoF;if(DREH())drehZu(-v(ply)*dt*.95*EMPF);else egoP=clamp(egoP-v(ply)*dt*2.1*EMPF*egoF,-.9,.8)}}
// Bildgrenze: spart Akku und haelt das Handy kuehl. Menues und Pause brauchen nur 30 Bilder
let bildT_=0,tippZ_=0;
for(const k of['pointerdown','pointermove','keydown','wheel'])addEventListener(k,()=>{tippZ_=performance.now()},{passive:true,capture:true});
const tippt_=()=>performance.now()-tippZ_<900;
/* Seit so vielen Sekunden hat niemand etwas angefasst */
const ruhLang=n=>performance.now()-tippZ_>n*1000&&!Pad.da;
let malP=0;
/* Bildschirm darf im Menue und in der Pause nach zwei Minuten ohne Beruehrung von selbst ausgehen. In einer Lobby und im Spiel bleibt er an */
setInterval(()=>{if(wache&&!wache.released&&modus!=='spiel'&&!koop.rolle&&!mess_&&ruhLang(60)){wache.release().catch(()=>{});setz_wache(null)}},10000);
/* Akku-Automatik: Im Match reichen 30 Bilder, solange man stillsteht, nichts antippt und kein Gegner in der Naehe ist. Bei der kleinsten Bewegung sofort wieder voll. Nie gegen echte Spieler */
let ruhigT=0;const ruhigB=()=>{if(!gr_.akkua||s.pv||s.fa||s.sprung||s.huerde||performance.now()-tippZ_<1800||Math.hypot(s.geh?.x||0,s.geh?.z||0)>.05||Pad.p.an&&Math.abs(Pad.p.lx||0)+Math.abs(Pad.p.ly||0)>.06)return ruhigT=0;for(const e of s.g)if(e.hp>0&&Math.hypot(e.x-s.h.x,e.z-s.h.z)<17)return ruhigT=0;const t=performance.now();ruhigT||=t;return t-ruhigT>1200};
const grenze=()=>mess_||test_?0:modus==='pause'?66.6:modus==='start'||modus==='ende'?$('look').hidden?/* Liegt ein Blatt ueber dem Raum, sieht man kaum etwas davon. Wenige Bilder reichen, das Scrollen bleibt fluessig */modus==='start'&&$('start').hidden&&$('kaempfer').hidden&&!Pad.da?ruhLang(20)?500:200:ruhLang(HANDY?35:60)?HANDY?330:200:ruhLang(12)&&HANDY?100:tippt_()||Pad.da?33.3:MT.s?HANDY?50:33.3:66.6:/* Waffen und Look: voll nur solange man dreht oder tippt */HANDY&&!tippt_()&&!Pad.da?ruhLang(20)?160:ruhLang(4)?50:33.3:gr_.fpsm===0?0:16.6:!$('optionen').hidden&&allein()?66.6:gr_.fpsm===30||gr_.akku||ruhigB()?33.3:gr_.fpsm===0?0:16.6;
/* Manche Geraete geben selbst nur 30 Bilder je Sekunde frei (Stromsparmodus, Hitze). Gemessen wird nach Bildern, in denen nichts gerechnet wurde. Dann bringt weniger Grafik nichts */
let rafA=0,rafL=0,rafP=0,rafT=-1e9,geraet30=0;
const rafN=[];
function frame(t){requestAnimationFrame(frame);if(rafL&&!document.hidden){const d=t-rafA;if(d>4&&d<120){rafN.push(d);if(rafN.length>=(rafP>0||modus==='spiel'?3:12)){const m=[...rafN].sort((a,b)=>a-b)[rafN.length>>1];geraet30=m>28&&m<40?1:0;rafN.length=0}}}rafA=t;rafL=1;if(rafP>0){rafP--;return}const gz=grenze();if(gz){if(t-bildT_<gz-4)return;bildT_=t-bildT_>gz*3?t:Math.min(t,Math.max(bildT_+gz,t-gz*.5))}else bildT_=t;rafL=0;const roh_=alt?t-alt:0;const dt=alt?Math.min(.05,(t-alt)/1000):.016;alt=t;if(window.__halt)return;if(mess_&&aus.takt){if(roh_>4&&roh_<900){mz_.cpu=mz_.log=0;messSchritt(roh_)}return}if(modus==='start')demo();padTick(dt);const t1=performance.now();pauseNetz(dt);spielSchritt(dt);const t2=performance.now();mz_.log=t2-t1;if(roh_>4&&roh_<900&&!document.hidden){anzeigeM(roh_,t);if(mess_)messSchritt(roh_);if(modus==='spiel'||test_||mess_)gem.push((gr_.fpsm===30||gr_.akku||ruhigT&&gz>30)&&!mess_&&!test_?roh_/2:roh_);else gem.length=0;if(test_&&gem.length>=34){const m=[...gem.slice(8)].sort((a,b)=>a-b)[13];test_(m)}else regel()}/* In der Pause steht das Bild. Es noch einmal zu malen kostet nur Akku, einmal je Sekunde reicht */if(modus==='pause'&&!test_&&!mess_&&!tippt_()&&t-malP<1000)return;malP=t;zeichne(modus==='pause'?(test_?.001:0):langsam>0?dt*lerp(faktor,1,.35):dt);mz_.cpu=performance.now()-t2}
Sp.binde({...L,CLUB,...Wa,RAUM:K_.RAUM});
groesse();
farben();
menue();
{const v=[];S.traverse(o=>{if(o.isMesh){v.push([o,o.visible]);o.visible=true}});/* Mit demselben Ziel wie im Spiel, sonst baut three alles beim ersten Bild noch einmal */const zi_=bild&&stufe>0?bild:null;R.setRenderTarget(zi_);S.updateMatrixWorld();R.compile(S,cam);try{/* Raum-Programme schon beim Laden bauen, sonst ruckelt der erste Raum */const V_=new T.Scene(),g_=new T.PlaneGeometry(1,1);for(const f of[0,1])for(const n of f?[0,1]:[0,1,2]){const m=raumMat(0,n,K_.RAUM[0]||{tex:club,x0:0,z0:0,x1:1,z1:1});if(f)m.defines.FERTIG=1;V_.add(new T.Mesh(g_,m))}V_.add(new T.Mesh(g_,LBM));/* Himmel und Decke der Ego-Ansicht: sonst hakt der erste Wechsel */V_.add(new T.Mesh(g_,dkMat_(K_.RAUM[0]||{x0:0,z0:0,x1:1,z1:1},0)));himNeu();V_.add(himM.clone());himM.visible=false;{const u=raumMat(0,2,K_.RAUM[0]||{tex:club,x0:0,z0:0,x1:1,z1:1}).uniforms;for(const m of[bodenM_(u,1),wandM_(u,new T.Vector3())])V_.add(new T.Mesh(g_,m));V_.add(BKD.clone())}R.compile(V_,cam)}catch(e){if(window.__halt)window.__vf=String(e.stack||e)}R.setRenderTarget(lkarte);R.compile(SS,VC);R.compile(LS,VC);if(wRT){R.setRenderTarget(wRT);R.compile(WS,cam)}R.setRenderTarget(null);for(const[o,x]of v)o.visible=x}
Ton.vorladen(wahlTitel[club]);
// Liegt auf dem Server schon eine neuere Fassung? Dann im Hauptmenue einmal frisch laden, damit nie eine alte aus dem Speicher laeuft.
{const ich=new URL(import.meta.url).searchParams.get('v');let zul=0;const schau=async()=>{if(!ich||performance.now()-zul<60000&&zul)return;zul=performance.now();try{const v=(await(await fetch('stand.txt?'+Date.now(),{cache:'no-store'})).text()).trim();if(/^[0-9a-f]{8}$/.test(v)&&v!==ich&&modus==='start'&&!koop.rolle&&sessionStorage.getItem('sr-neu')!==v){sessionStorage.setItem('sr-neu',v);sessionStorage.setItem('sr-direkt','1');const u=new URL(location.href);u.searchParams.set('n',v);location.replace(u)}}catch{}};document.addEventListener('visibilitychange',()=>{if(!document.hidden)schau()})}
/* Info-Fenster: mit der Maus drueber, antippen oder mit dem Controller auswaehlen */
{const e=document.createElement('div');e.id='infof';e.setAttribute('role','tooltip');e.hidden=true;document.body.append(e);let wo=null,fest=0;const zu=()=>{e.hidden=true;wo?.classList.remove('da_');wo=null;fest=0},auf=(b)=>{if(!b.dataset.info)return zu();wo?.classList.remove('da_');wo=b;b.classList.add('da_');const n=b.querySelector('span,strong');e.innerHTML='';const t=document.createElement('b');t.textContent=b.classList.contains('koek')?W('Können','Skill'):n?.textContent||'';e.append(t,b.dataset.info);e.hidden=false;const r=b.getBoundingClientRect(),q=e.getBoundingClientRect(),oben=r.top-q.height-8;e.style.left=clamp(r.left+r.width/2-q.width/2,8,innerWidth-q.width-8)+'px';e.style.top=(oben>8?oben:Math.min(innerHeight-q.height-8,r.bottom+8))+'px'};
 document.addEventListener('pointerover',v=>{if(v.pointerType!=='mouse'||fest)return;const b=v.target.closest?.('[data-info]');if(b&&b!==wo)auf(b);else if(!b&&wo)zu()});
 document.addEventListener('click',v=>{const b=v.target.closest?.('[data-info]');if(!b){if(wo)zu();return}/* sonst zeichnet das Profil sich neu */v.stopPropagation();if(wo===b&&fest)zu();else{auf(b);fest=1}},true);document.addEventListener('scroll',()=>{if(wo)zu()},true);addEventListener('resize',zu);addEventListener('keydown',v=>{if(wo&&v.key==='Escape')zu()},true);addEventListener('focusout',zu);/* Controller: kurz auf einer Zeile bleiben genuegt */let pt=0;addEventListener('padwahl',v=>{clearTimeout(pt);if(wo)zu();const b=v.detail;if(b?.dataset?.info)pt=setTimeout(()=>{if(b.isConnected&&b.classList.contains('pf_ok'))auf(b)},420)})}
/* Nur auf dem eigenen Rechner zum Testen: Online bekommt niemand Zugriff auf das Innere */
if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))window.__spiel={Kac,Wg,We,lernStart,Man,Spg,R_:R,Da,Db,setHor:v=>hor_=v===2?2:!!v,ereignisse:()=>ereignisse(),zbLack,Zl,ZIEL,zielText,melde_:(...a)=>melde(...a),freiPruef:()=>freiPruef(),er__:(...a)=>er_(...a),TOA:TOA,OBJ,Zi,Po,Sk,poseBild,poseMale,portrait,Wert_:Wert,get egoW_(){return egoW},bm_:()=>bmQ?.b,gewehr,Gr,MT,mStart,FINGO,tutSync:()=>tutSync(),Azb,get dreh_(){return[IY,drehL,drehV]},K:K_,R,male,figGeo,miniHud_:f=>{if(f)setz_miniT(-9);miniHud()},get miniZ_(){return miniZ},Mo_:Mo,get teile_(){return teile},get leichen_(){return leichen},Auf,PORT,portQ,portMale:()=>portMale(),aushang:()=>aushang(),gr_,Lay_:Lay,S_:S,lz:(z,y)=>{setz_lookZ(z);lookY=y},aus,Ki,feldAn,Kt,Geh,tuerWeg:q=>tuerWeg(q),lernA:()=>lernA,pauseNetz,halt,AUTOS,hallo,Pad,padO,padTick,Netz,koop,lobbyB,botTausch,setPlatz:n=>{platz_=n},Soz,bilanz,schluss,Mo,tafelAuf,held,SPF,Look,Mod,Auf,Gd,Bl,profil_:()=>profil,look(t,o){if(o)profil.ou=lookAlt=o;setz_lookTab(t);zeige('look');lookMenue()},setLookW(i){lookW=i;lookMenue()},setDr(v){lookDr=v},blick(w,p){egoW=w;egoP=p},egoAn,K_,RB,zurLobby,suche,Wa,tafel,setBots(n){nBots=n},setKarte(n){karten_={z:n,a:n,h:n}},get s(){return s},set s(v){s=v},get modus(){return modus},spielSchritt,zeichne,demo,L,Ton,karten,groesse,U,cam,S,boden,OBJ,profil,menue,R,PUB,figM,objM,HL,KO,Netz,koop,aus,setzStufe,get stufe(){return stufe},Rd,get leicht(){return leicht},set leicht(v){leicht=v},gem,get feinA(){return feinA},get grafWeg(){return grafWeg},get teil(){return teil},leistungstest,get rohrZ(){return rohrZ},setGuete(v){guete=v;if(v>=0)setzStufe(v)},FIG,sichten,setFow(v){fow_=v},Du,setArt(v){art=v},regel,setClub(c){club=c;s=L.neu(c);farben();menue()},neuesSpiel};
{/* Banner fuer Perks und Waffen. Die Waffe erscheint als Umriss aus ihrem Vorschaubild */const L_=[...Zi.EXTRA],w=['adern','neon','patronen','portal','rost','bass','strom','dornen','gold','strobo','gold','saege'];Object.keys(Wa.PERK).forEach((k,i)=>{const P_=Wa.PERK[k],c=new T.Color(P_.farbe),h={};c.getHSL(h);const p=[Math.round(h.h*360),Math.round(h.h*360+(i%2?35:325))%360],bild=(g,W_)=>{/* Flasche mit dem Zeichen des Perks */g.save();g.scale(W_/128,W_/128);g.beginPath();g.moveTo(52,8);g.lineTo(76,8);g.lineTo(76,34);g.quadraticCurveTo(94,44,94,62);g.lineTo(94,112);g.quadraticCurveTo(94,121,85,121);g.lineTo(43,121);g.quadraticCurveTo(34,121,34,112);g.lineTo(34,62);g.quadraticCurveTo(34,44,52,34);g.closePath();g.fill();g.globalCompositeOperation='destination-out';g.fillRect(50,15,28,4);g.translate(64-32*.84,84-17*.84);g.scale(.84,.84);g.fill(new Path2D(PP[k]));g.restore()};
 L_.push({m:'perk_'+k,n:[P_.name,P_.name],w:w[i%w.length],p,r:4,bild,z:['uk_p_'+k,2500]},{m:'perk_'+k,n:[P_.name+W(': Stammgast',': Regular'),P_.name+': Regular'],w:['plasma','nova','leere'][i%3],p,r:6,bild,z:['p_'+k,150]})});
 const im=new Image();im.src='figuren/bilder/waffen.webp';const WM=['panzer','rost','glut','stadt','strom','neon','schatten','beton','feuer','laser','ketten','patronen','blut','platine','wut','frost'];Wa.WL.forEach((id,i)=>{const n=Wa.WAFFE[id].name,bild=(g,W_)=>{const q=BI?.waffen,j=q?q.n.indexOf(id):-1;if(j<0)return;const x=j%q.s[2]*q.s[0],y=(j/q.s[2]|0)*q.s[1];g.drawImage(im,x,y,q.s[0],q.s[1],W_*.02,W_*.26,W_*.96,W_*.48)};bild.da=()=>{if(!BI)bogenVon('waffen',id);return!!BI&&im.complete&&im.naturalWidth>0};
 L_.push({m:'w_'+id,n:[n+' · Komplett',n+' · Complete'],w:WM[i%WM.length],r:4,bild,ms:2.1,res:256,z:['kw_'+id,Azb.KILLS(Azb.MAXLV)]},{m:'w_'+id,n:[n+' · Gold',n+' · Gold'],w:'gold',w2:['nova','feuer','schatten','kristall','strom'][i%5],p:[44,46],r:6,bild,ms:2.1,res:256,z:['kw_'+id,12000]})});Zi.sonder(L_)}
Wa.setzBotKarte(Sk.botKarte);
Gsk.init({zurueck:()=>Soz.profilAuf(),tarnB:t=>bogenVon('tarn','x'+t),/* auf die Waffe der Spielerkarte, sonst auf die Pistole */tarne:t=>{const j=Mod.SKINS.findIndex(q=>q[0]==='x'+t),w=profil.pk.w>0&&profil.pk.w<=200?Wa.WL[profil.pk.w-1]:Wa.WL[0];if(j>0&&w)profil.skins[w]=j},bogen:n=>{const a=Look.devArt(n)||Look.artVon(n),g=Look.lies(profil.ou)[0]?'w_':'m_';return bogenVon(g+a,n)},zb:zbAttr,slot:s=>({...LT(),anbau:LT().ruecken})[s]||s,pose:(ou,k)=>poseBild(ou,k,1),profil,sichern,zeige,K,name:()=>name0(),gesehen:k=>void OnF.besitz(k).catch(()=>{}),frei:()=>modus==='start'&&!document.hidden&&!$('start').hidden&&BLATT.every(k=>k==='start'||$(k).hidden)&&!Tour.offen()});
Sk.init({besitz:async()=>Kt.da()?OnF.besitz():null,geschenk:l=>Gsk.zeige(l),tarn:n=>Mod.SKINS.findIndex(q=>q[0]==='x'+n),schwach:()=>HANDY,code:()=>OnF.code(),profil,sichern,zahl,K,zb:zbAttr,schloss:SCHLOSS,zeige:i=>zeige(i),modus:()=>modus,ou:()=>lookAlt||profil.ou,name:()=>name0(),bild:(ou,k,ohneW)=>poseBild(ou,k,ohneW),bildId:(ou,k)=>poseId(ou,k),ruht:n=>ruhLang(n),fx:()=>Kz.an(profil),waffe:i=>Wa.karteW(i+1),skin:id=>Wa.WAFFE[id].schau?0:skinVon(id),maske:id=>Wa.WAFFE[id].schau?0:Azb.maske(Azb.an(profil,id,Wa.WAFFE[id])),waffen:()=>Wa.WL.map((id,i)=>({i,n:Wa.WAFFE[id].name,b:bogenVon('waffen',id)})),ziel:(k,n)=>zielText([k,n]),zurueck:v=>{if(v==='look'){zeige('look');lookMenue()}else Soz.profilAuf()}});
Sk.start();
Soz.init({karteN:i=>K_.ZK?.[i]?.name||'',konto:w=>kontoAuf(w,'profil_'),figur:ou=>{let b='';try{b=portrait(Look.text(Look.lies(ou)),1)}catch{}return b?`<img src="${b}" alt="">`:''},inLobby:()=>koop.rolle?Netz.kollegen().map(k=>k.p?.fc).filter(Boolean):[],profil,sichern,zeige,menue,zahl,K,zRek,bestZeit,ruht:()=>ruhLang(120),modus:()=>modus,ou:()=>lookAlt||profil.ou,name:roh=>{if(!roh)return name0();try{return localStorage.getItem('kurzschluss-name')||''}catch{return''}},setzName:n=>nameAendern(n),nameDa:(n,war)=>{let jetzt='';try{jetzt=localStorage.getItem('kurzschluss-name')||''}catch{}if(!n||n===jetzt||war!==(jetzt||'Raver'))return;if(Kt.da()){if(Kt.nameVom(n))nameNimm(n);return}nameNimm(n);if(war!=='Raver')nameMeld(W(`Den Namen „${war}“ gibt es schon. Du heißt jetzt ${n}. Mit einem Passwort gehört dir ein Name fest.`,`The name “${war}” is taken. You are now ${n}. With a password you keep a name for good.`))},
 raum:async_=>{if(!async_)return Netz.imSaal()?Netz.code:'';return(async()=>{if(Netz.imSaal())return Netz.code;$('lname').value=name0();await $('lauf').onclick();menue();return Netz.imSaal()?Netz.code:''})()},
 tritt:c=>{if(koop.rolle){Netz.verlasse();koop.rolle=null}lobbyAuf();$('lcodein').value=c;$('lbeit').onclick()},hinweis:h=>sag('einl'+zeit,h,4),erfolge:erfHol,frei:()=>freiL.splice(0),teile:(k,n)=>teileMit(k,q=>q===n),teileBis:(k,a,b)=>teileMit(k,q=>q>a&&q<=b),lohn:(k,a,b)=>lohnMit(k,a,b),set:(i,z)=>Gsk.set(i,z)});
laufNach();
// Beim ersten Start: Name eintragen, dann laeuft das Online-Profil von selbst
/* Einmal beim ersten Mal: kurz zeigen, was wo ist. Danach jederzeit in den Einstellungen unter Spiel */
const TOUR_MENU=()=>[
 {t:()=>W('Willkommen!','Welcome!'),x:()=>W('Kurz gezeigt, was wo ist.','A quick look at what is where.')},
 {el:'play',t:()=>W('Spielen','Play'),x:()=>W('Allein, mit Bots oder mit Freunden. Modus und Karte kommen danach.','Alone, with bots or with friends. Mode and map come next.')},
 {el:'tagm',t:()=>W('Bonus und Aufgaben','Bonus and tasks'),x:()=>W('Jeden Tag ein Bonus und drei Aufgaben, dazu drei große je Woche.','A bonus and three tasks every day, plus three big ones every week.')},
 {el:'laden',t:()=>W('Deine Marken','Your tokens'),x:()=>W('Damit kaufst du Aufsätze, Tarnungen und Kleidung. Antippen zeigt, woher du mehr bekommst.','They buy attachments, camos and clothes. Tap to see how to get more.')},
 {el:'prok',t:()=>W('Dein Profil','Your profile'),x:()=>W('Level, Statistik und deine Spielerkarte. Mit Konto auf jedem Gerät.','Level, stats and your player card. With an account on every device.')},
 {el:'erfk',t:()=>W('Erfolge','Achievements'),x:()=>W('Hier holst du Belohnungen ab. Vieles gibt es nur so.','Collect rewards here. Many things only come this way.')},
 {el:'lookk',t:()=>W('Look','Look'),x:()=>W('Kleidung, Haare, Körper und Effekte. Mit dem Pfeil-Symbol sortierst du alles.','Clothes, hair, body and effects. The arrow icon sorts everything.')},
 {el:'freuk',t:()=>W('Freunde','Friends'),x:()=>W('Freunde hinzufügen und in die Lobby holen.','Add friends and bring them into your lobby.')},
 {el:'laden2',t:()=>W('Upgrades','Upgrades'),x:()=>W('Deine Fähigkeit, bessere Perks und Munition. Das „i“ dort erklärt alles.','Your ability, better perks and ammo. The “i” in there explains it.')},
 {el:'waffk',t:()=>W('Waffen','Weapons'),x:()=>W('Werte, Tarnungen und Aufsätze. Ein roter Punkt zeigt Neues.','Stats, camos and attachments. A red dot marks new things.')},
 {el:'mehr',t:()=>W('Einstellungen','Settings'),x:()=>W('Grafik, Steuerung, Kamera, Ton und Sprache. Diese Führung findest du dort unter „Spiel“.','Graphics, controls, camera, sound and language. Find this tour there under “Game”.')}];
const qw=q=>()=>$('waren').querySelector(q),TOUR_KIT=()=>[
 {el:qw('.kkits'),t:()=>W('Drei Kits','Three kits'),x:()=>W('Drei Plätze, zum Beispiel einer für allein und einer fürs Team.','Three slots, for example one for solo and one for the team.')},
 {el:qw('.kgr'),t:()=>W('Drei Bereiche','Three sections'),x:()=>W('Deine Fähigkeit („Field Upgrades“), Perks und Munition.','Your ability (“Field Upgrades”), perks and ammo.')},
 {el:qw('.kteile'),t:()=>W('Aussuchen','Pick one'),x:()=>W('Zur Seite wischen und antippen. Die Punkte zeigen, wie viel schon frei ist.','Swipe sideways and tap. The dots show how much is unlocked.')},
 {el:qw('.kkn'),t:()=>W('Ausrüsten und leveln','Equip and level'),x:()=>W('„Ausrüsten“ nimmt es mit ins Spiel. „Dieses leveln“ bestimmt, was XP sammelt.','“Equip” takes it into the game. “Level this” decides what collects XP.')},
 {el:qw('.krang'),t:()=>W('Upgrades wählen','Pick upgrades'),x:()=>W('Neun je Teil, eins pro Spalte ist aktiv. Neue tippst du selbst an.','Nine per item, one per column is active. Tap new ones yourself.')}];
const lw_=q=>()=>$('look').querySelector(q),TOUR_WAFF=()=>[
 {el:lw_('#lchips .lseg'),t:()=>W('Waffenarten','Gun types'),x:()=>W('Zur Seite wischen, ganz rechts sind die Wunderwaffen.','Swipe sideways, wonder weapons are at the far right.')},
 {el:lw_('.kz_'),t:()=>W('Werte','Stats'),x:()=>W('Mit deinen Aufsätzen. Grün: besser als ab Werk, Rot: schlechter.','Including your attachments. Green: better than stock, red: worse.')},
 {el:lw_('.wkn_'),t:()=>W('Anpassen','Customize'),x:()=>W('Tarnung und Aufsätze, auch gesperrte kannst du ansehen. Zieh die Waffe, um sie zu drehen.','Camo and attachments, you can preview locked ones too. Drag the gun to turn it.')}];
const tourMerk=k=>merke('sr-fuehrung-'+k,'1'),tourWar=k=>{try{return localStorage.getItem('sr-fuehrung-'+k)==='1'}catch{return true}};
const tourMenue=()=>{tourMerk('menue');Tour.starte(TOUR_MENU(),g=>g&&tutFertig('menue'))},tourKit=()=>{tourMerk('kit');$('kinfo').hidden=true;setz_kitG('c');kitMenue();Tour.starte(TOUR_KIT(),g=>g&&tutFertig('upgrades'))};
/* Stand der Tutorials in der Datenbank. sr-tut = {offen:[noch zu melden], da:{schon gemeldet}}. Steht online false, obwohl schon gemeldet, hat der Betreiber es zurueckgesetzt: dann kommt es wieder */
const TUTK={menue:'menue',waffen:'waff',upgrades:'kit'};
let tutL=0;
const tutS=()=>{try{const q=JSON.parse(localStorage.getItem('sr-tut')||'null');if(q&&Array.isArray(q.offen)&&q.da)return q}catch{}return{offen:profil.lernd?['uebungsrunde']:[],da:{}}},tutM=q=>merke('sr-tut',JSON.stringify(q)),tutWeg=k=>{if(k==='uebungsrunde'){profil.lernd=0;merke('sr-lernneu','1');sichern()}else try{localStorage.removeItem('sr-fuehrung-'+TUTK[k])}catch{}},tutSync=async()=>{if(tutL||!OnF.bereit()||profil.online!==1||modus==='spiel')return;tutL=1;try{const q=tutS(),raus=[...q.offen],r=await OnF.tutorial(raus);if(r?.ok){const z=tutS(),n={offen:z.offen.filter(k=>!raus.includes(k)),da:{}};for(const k of[...Object.keys(TUTK),'uebungsrunde']){if(r.neu)tutWeg(k);else if(r[k]){n.da[k]=1;if(k==='uebungsrunde'){if(!profil.lernd){profil.lernd=1;profil.lernM=1;sichern()}localStorage.removeItem('sr-lernneu')}else tourMerk(TUTK[k])}else if(z.da[k]&&!raus.includes(k))tutWeg(k)}if(r.neu)n.offen=[];tutM(n)}}catch{}tutL=0};
function tutFertig(k){const q=tutS();if(!q.offen.includes(k)&&!q.da[k])q.offen.push(k);tutM(q);tutSync()}
if(!window.__halt)setTimeout(tutSync,5000);
$('tourk_').onclick=()=>{K('klick',{laut:.4});zeige('start');menue();setTimeout(tourMenue,60)};
/* Startet von selbst, sobald das Hauptmenue zum ersten Mal frei zu sehen ist */
setInterval(()=>{if(window.__halt||modus!=='start'||tourWar('menue')&&(!Tag.bonusTag(profil).da||bonW===Tag.heute())||Tour.offen()||$('start').hidden||koop.rolle||Netz.imSaal()||Netz.linkCode()||$('ladeb')&&!$('ladeb').hidden&&!document.body.classList.contains('drin')&&getComputedStyle($('ladeb')).display!=='none'&&getComputedStyle($('ladeb')).opacity!=='0'||BLATT.some(k=>k!=='start'&&!$(k).hidden))return;/* Um Mitternacht erst feiern, dann der Bonus */if(Sil.an()&&Sil.rest()<20&&Sil.rest()>-60)return;tourWar('menue')?bonusZeig():tourMenue()},900);
const kitInfo=()=>{const e=$('kinfo'),p=(b,x)=>`<li><div><b>${b}</b><span>${x}</span></div></li>`;e.innerHTML=`<div><h3>${W('So baust du ein Kit','How to build a kit')}</h3><p>${W('Ein Kit ist deine Ausrüstung für den Zombie-Modus: eine Fähigkeit und dazu Verbesserungen für Perks und Munition. Es gilt in jeder Runde und bleibt für immer.','A kit is your loadout for Zombies: one ability plus improvements for perks and ammo. It works in every game and stays forever.')}</p><ol>${p(W('Kit aussuchen','Pick a kit'),W('Oben gibt es drei Plätze: Kit 1, 2 und 3. Es gilt immer das, was gerade ausgewählt ist.','There are three slots at the top: Kit 1, 2 and 3. The selected one is always in use.'))}${p(W('Fähigkeit ausrüsten','Equip an ability'),W('Such dir unter „Field Upgrades“ eine aus und tipp auf „Ausrüsten“. Im Spiel zündest du sie mit der Flamme, sobald der Ring voll ist.','Choose one under “Field Upgrades” and tap “Equip”. In the game you fire it with the flame button once the ring is full.'))}${p(W('Leveln','Level up'),W('Tipp auf „Dieses leveln“. Ein Teil bekommt XP, wenn du es im Spiel benutzt. In jedem Bereich levelt immer nur eins.','Tap “Level this”. An item earns XP when you use it in a game. Only one item per section levels at a time.'))}${p(W('Upgrades wählen','Pick upgrades'),W('Jedes Teil hat neun Upgrades in drei Spalten: Minor, Bonus und Major. Aus jeder Spalte ist eins aktiv. Tipp ein anderes an, um zu tauschen. Hast du ein neues freigeschaltet, siehst du einen roten Punkt. Aktiv wird es erst, wenn du es antippst.','Every item has nine upgrades in three columns: Minor, Bonus and Major. One per column is active. Tap another one to swap. A red dot shows newly unlocked ones. They only become active when you tap them.'))}${p(W('Wann es wirkt','When it works'),W('Die Fähigkeit hast du sofort. Perk-Upgrades wirken, sobald du den Perk im Spiel kaufst. Munitions-Upgrades wirken, wenn die Mod in deiner Waffe steckt.','You have the ability right away. Perk upgrades work once you buy the perk in the game. Ammo upgrades work when the mod is in your gun.'))}</ol><div class="kib_"><button id="kizeig">${W('Zeig es mir','Show me')}</button><button id="kizu">${W('Verstanden','Got it')}</button></div></div>`;e.hidden=false;e.scrollTop=0;$('kizeig').onclick=()=>{K('klick',{laut:.4});tourKit()};$('kizu').onclick=()=>{K('klick',{laut:.4});tourMerk('kit');e.hidden=true};Pad.halte(e)};
$('kinfok').onclick=()=>{K('klick',{laut:.4});kitInfo()};
function neuAuto(){if(neuGelesen!==VERSION&&!Netz.linkCode()&&!$('start').hidden)$('neuk').onclick()}
// kA: neu = registrieren, an = anmelden, pass = neues Passwort. kZu: wohin es danach geht ('' = Startseite)
let kA='neu',kZu='',kFrage=false,kNetz=false;
const kSag=t=>{$('hfe').hidden=!t;$('hfe').textContent=t||''};
function kontoB(){const neu=kA==='neu',an=kA==='an',f=!!kFrage;$('hti').textContent=neu?f?W('Sichere dein Profil','Secure your profile'):W('Leg dein Profil an','Create your profile'):an?W('Anmelden','Sign in'):W('Neues Passwort','New password');
 $('htx').textContent=neu?W('Warum? So liegt dein Fortschritt online. Löschst du das Spiel, wechselst das Gerät oder spielst mal im Browser und mal in der App, meldest du dich an und alles ist da. Name, Level, Look und Statistik sehen auch andere.','Why? Your progress is stored online. If you delete the game, switch devices or play in the browser one day and in the app the next, just sign in and everything is there. Others can also see your name, level, look and statistics.'):an?W('Dein Fortschritt kommt zurück. Hast du auf diesem Gerät schon gespielt, wird beides zusammengelegt.','Your progress comes back. If you have already played on this device, both are combined.'):W('Alle anderen Geräte werden dabei abgemeldet.','All other devices will be signed out.');
 $('hname').hidden=kA==='pass';$('hname').placeholder=W('Name','Name');$('hname').setAttribute('aria-label',W('Name','Name'));$('hpass').placeholder=neu?W('Passwort (ab 8 Zeichen)','Password (8 or more)'):kA==='pass'?W('Neues Passwort','New password'):W('Passwort','Password');$('hpass').setAttribute('aria-label',W('Passwort','Password'));$('hpass').autocomplete=an?'current-password':'new-password';
 $('hja').disabled=false;$('hja').textContent=neu?W('Registrieren','Register'):an?W('Anmelden','Sign in'):W('Speichern','Save');$('hum').hidden=kA==='pass';$('hum').textContent=neu?W('Ich habe schon ein Profil','I already have a profile'):W('Neues Profil anlegen','Create a new profile');$('hnein').textContent=kZu||kA==='pass'?W('Zurück','Back'):W('Ohne Profil spielen','Play without a profile');$('hoh').hidden=!!kZu||kA==='pass'}
function kontoAuf(w,zu=''){kA=w;kZu=zu;kSag('');$('hpass').value='';$('hpass').type='password';$('hzeig').checked=false;try{$('hname').value=(w==='an'&&Kt.letzte())||localStorage.getItem('kurzschluss-name')||''}catch{}if(zu)$(zu).hidden=true;kontoB();$('hallo').hidden=false}
const kontoZu=()=>{$('hallo').hidden=true;$('hpass').value='';if(kZu){$(kZu).hidden=false;Soz.profilNeu();okB()}else{menue();neuAuto()}};
// Fragt beim Start nach dem Profil: registrieren, anmelden oder ohne. Wer ohne spielt, wird nicht mehr gefragt
function hallo(){if(!Soz.fragt())return false;kNetz=false;kFrage=!!(profil.stufe>0||profil.st?.spiele>0);kontoAuf(Kt.raus()?'an':'neu');return true}
const KFE={kurz:()=>W('Der Name braucht mindestens 3 Zeichen.','The name needs at least 3 characters.'),passkurz:()=>W('Das Passwort braucht mindestens 8 Zeichen.','The password needs at least 8 characters.'),vergeben:()=>W('Den Namen gibt es schon. Nimm einen anderen oder melde dich an.','That name is taken. Pick another one or sign in.'),falsch:()=>W('Name oder Passwort stimmt nicht.','Name or password is wrong.'),pause:()=>W('Zu viele falsche Versuche. Warte fünf Minuten.','Too many wrong attempts. Wait five minutes.'),schon:()=>W('Dieses Profil hat schon ein Passwort. Melde dich damit an.','This profile already has a password. Sign in with it.'),form:()=>W('Dieser Name geht nicht. Nimm Buchstaben, Zahlen und einfache Zeichen wie ( ) [ ] ! ? _ -','This name does not work. Use letters, numbers and simple characters like ( ) [ ] ! ? _ -')};
$('hbox').onsubmit=async e=>{e.preventDefault();if($('hja').disabled)return;Ton.start();const n=$('hname').value,p=$('hpass').value;$('hja').disabled=true;kSag('');$('hja').textContent=W('Moment …','One moment …');const war=profil.online;const r=kA==='neu'?await Kt.registriere(n,p):kA==='an'?await Kt.melde(n,p):await Kt.neuPass(p);if(r==='ok'){if(kA==='an')return;if(kA==='neu')Soz.anmelden(1);K('sieg',{laut:.5});kontoZu();return}if(war===undefined)delete profil.online;else profil.online=war;if(!KFE[r])kNetz=true;kontoB();kSag((KFE[r]||(()=>W('Keine Verbindung zum Online-Dienst. Versuch es gleich noch einmal.','No connection to the online service. Try again in a moment.')))())};
$('hum').onclick=()=>{kA=kA==='neu'?'an':'neu';kSag('');kontoB()};
$('hzeig').onchange=()=>{$('hpass').type=$('hzeig').checked?'text':'password'};
$('hnein').onclick=()=>{if(!kZu){nameNimm($('hname').value);if(!kNetz)Soz.anmelden(0)}kontoZu()};
Kt.init({profil,sichern,rek:()=>({rekord,bestZeit,zRek}),setzRek:o=>{if(o.rekord>=0)rekord=+o.rekord||0;for(const[z,q]of[[bestZeit,o.bestZeit],[zRek,o.zRek]])if(q&&typeof q==='object'){for(const k in z)delete z[k];Object.assign(z,q)}try{localStorage.setItem('kurzschluss-rekord',rekord);localStorage.setItem('kurzschluss-zeit4',JSON.stringify(bestZeit));localStorage.setItem('sr-runden',JSON.stringify(zRek))}catch{}},name:()=>{try{return localStorage.getItem('kurzschluss-name')||''}catch{return''}},setzName:n=>nameNimm(n),imSpiel:()=>modus!=='start',lobby:()=>!!koop.rolle||Netz.imSaal(),neu:()=>{menue();Soz.profilNeu();okB()},weg:()=>{Soz.profilNeu();okB();if(modus==='start'&&!$('start').hidden&&$('hallo').hidden)hallo()}});
$('play').disabled=false;
window.__lade?.(1);
document.body.classList.add('bereit');
const los1=()=>{if(Netz.linkCode())lobbyAuf();if(!hallo())neuAuto()};
if(window.__halt||!$('ladeb'))los1();else window.__tipp=()=>{if(window.__direkt)addEventListener('pointerup',()=>titelStart(),{once:true});else titelStart();K('los',{laut:.5});los1();clearInterval(pi)};
const pi=setInterval(()=>{if([...(navigator.getGamepads?.()||[])].some(g=>g?.buttons.some(b=>b.pressed)))window.__los?.()},120);
requestAnimationFrame(frame);
/* Fuer andere Dateien: Werte setzen, die hier wohnen */
const setz_IY=v=>IY=v,setz_MUT=v=>MUT=v,setz_ab=v=>ab=v,setz_alt=v=>alt=v,setz_aufNe_=v=>aufNe_=v,
 setz_bmS=v=>bmS=v,setz_btuer=v=>btuer=v,setz_club=v=>club=v,setz_dreh=v=>dreh=v,setz_ego=v=>ego=v,setz_egoA_=v=>egoA_=v,setz_egoD=v=>egoD=v,setz_egoP=v=>egoP=v,
 setz_egoW=v=>egoW=v,setz_etB=v=>etB=v,setz_faktor=v=>faktor=v,setz_hoAn=v=>hoAn=v,setz_hoB=v=>hoB=v,setz_hoK=v=>hoK=v,setz_hoNr=v=>hoNr=v,setz_ko=v=>ko=v,setz_kx=v=>kx=v,
 setz_kz=v=>kz=v,setz_langsam=v=>langsam=v,setz_letztStufe=v=>letztStufe=v,setz_lookAlt=v=>lookAlt=v,setz_lookAuf=v=>lookAuf=v,setz_lookDr=v=>lookDr=v,
 setz_lookFi=v=>lookFi=v,setz_drehW=v=>drehW=v,setz_lookNeu=v=>lookNeu=v,setz_lookSkin=v=>lookSkin=v,setz_lookY=v=>lookY=v,setz_modus=v=>modus=v,setz_okSicher=v=>okSicher=v,
 setz_puffer=v=>puffer=v,setz_pvk=v=>pvk=v,setz_rekord=v=>rekord=v,setz_rotor=v=>rotor=v,setz_s=v=>s=v,setz_smV=v=>smV=v,setz_tippBis=v=>tippBis=v,setz_wackel=v=>wackel=v,
 setz_yF=v=>yF=v,setz_zeit=v=>zeit=v,setz_zfW=v=>zfW=v,setz_zoom=v=>zoom=v,setz_zug=v=>zug=v;
export{eins,inst,kiste,koerper,kug,rohr};
export{NJSCH,$,AA,ACHT,ARTEN_,ARTFIG,BKD,BKP,BKQ,BKS,BLATT,BLP,BLS,BO,BODF,C,CLUB,CY,D,DKUG,DP,DT,EMPF,ETA,ETD,EU,F,FA,FIG,FINGM,FI_,FJ,FL,FLU,FLUG,FO,FOWN,FP,FP2,FVL,FW,FXI,
 FXT,GE,GG,GJ,GR,HALLE,HANDY,HCAP,HF,HFIG,HL,HO,HOU,HOY,HP,HSYM,HUF_,HUTF,ICON,IY,K,KAP,KFE,KIEL,KM2,KM_,KMe,KO,KR,KUGI,LADE_,LADH,LADM,LADV,LARM,LBS,LEER,LERN,LI,LINSE,LICHT,
 LICHTV,LK,LOCH,LS,LZ_,MA,MF,MMC,MMF,MONDL,MT,MTX,MUEND,MUT,NAMK,NEIG,OBJ,OD,OPT_,OR,PH,PKL,PKT,PUB,QUAD,QUER,R,RANDL,RB,RG,RMA,RMB,RO,ROTL,RP,RQ,RS_,RT,RT_,RU,RUHIG_,RUHT,
 S,SG,SL,SPF,SPn,SS,SU,TAF,TAU,TIEF_,TKmat,TL,TOB,TP,TRK,TS,TW,TWT,U,VA,VB,VC,VS,W,WARM,WB,WE,WEISS,WP,WS,ZB_,ZFIG,ZIEL,ZKT,ZPFIG,ab,akW,allein,alt,anlM,art,auE,auM,auN,
 auV,aufNe_,bA,bB,bPV,batM,bd,bestZeit,bg,bk1,bk2,blitzM,blutT,bmS,boden,boxM_,brM,breit,brettM,bs,btuer,bv,c,cam,clamp,club,deckM,deckS,dekK,dekM,dekSpar,dekVoll,dosM,
 drAb,drTr,dreh,drehW,droM_,drohnen,druM,dunM,ebene,ebeneB,ego,egoA_,egoD,egoP,egoW,eq,erb,etB,etU,etX,exp_,faktor,farben,fbArt,fbLauf,feinA,fein_,felM,fertig,figur,flM,
 flagS,fleM,foM,fowT,fow_,freiB,freiPl,fundM,gehA,gehV,genM,gesagt,gkA,gkD,gkH,gkP,gkS,glF,grafWeg,granM,guete,halt,hautG,hebM,held,hell,herzen,hoAn,hoB,hoK,hoNr,holM,njs_,hor_,weltNeu,
 hpos,hsh,hudArt,hudK,hudN,hz,infoBis,kListe,kamAb,kanM,kartName,karteVon,karten,kippen,kisM,kistM,kitNeu,kitT,kk,kn,knochenM,ko,koop,kx,kz,lacM,langsam,lboden,lei_,
 lernNeu,lerp,letztStufe,leucht,lichter,liegDr,lin,lkarte,lobbyZu,lookAlt,lookAuf,lookDr,lookFi,lookNF,lookNeu,lookSkin,lookW,lookY,mZ,maske,mausL,mess_,mineM,misR,misU,
 modus,mp,muA,muB,mund,nBots,neuA,neuAL,neuCL,neuGelesen,neuK,neuKG,neuW,neuerClub,neuesSpiel,objekte,odM,ofFrage,okSicher,optPad,pMax,peil,pkt,platten,platz_,poM4,poV,
 portK,profil,puffer,punkteB,pvMerk,pvN,pvg,pvk,pvm,pz_,rak,raus_,regM,rekord,ring,ringe,rotor,ruf,s,saegM_,saegen,sag,scAn,scheinM,schildN,schnittU,schwingM,setz_IY,
 setz_MUT,setz_ab,setz_alt,setz_aufNe_,setz_bmS,setz_btuer,setz_club,setz_drehW,setz_dreh,setz_ego,setz_egoA_,setz_egoD,setz_egoP,setz_egoW,setz_etB,setz_faktor,setz_hoAn,setz_hoB,
 setz_hoK,setz_hoNr,setz_ko,setz_kx,setz_kz,setz_langsam,setz_letztStufe,setz_lookAlt,setz_lookAuf,setz_lookDr,setz_lookFi,setz_lookNeu,setz_lookSkin,setz_lookY,setz_modus,
 setz_okSicher,setz_puffer,setz_pvk,setz_rekord,setz_rotor,setz_s,setz_smV,setz_tippBis,setz_wackel,setz_yF,setz_zeit,setz_zfW,setz_zoom,setz_zug,sgM,sicM,sichM,sichern,
 smV,spA_,spB_,spOrt,spielerFig,spl_,sprW,stTuM,staM,still,strobo,stufe,tafT,tarNeu,teddyM,test_,texte,tippBis,titelStart,tkA,tkB,tkM2,tkM3,tkM4,tkM_,tkN,tkO,tkP,tkT,tmp,
 tonAn,trifft,tropG,tropM,tropU,tuerM,turmM,tutFertig,uhr,umP,uml,unsch,visier,voll,vollAn,vollKann,wM,wRand,wV,wackel,waffM,wagM,wahlTitel,wbE,wbM,wbV,weggesteckt,
 weich,wenigB,yF,zMax_,zRek,zahl,zahlN,zeige,zeile_,zeit,zfW,zk,zoom,zuf,zug};
