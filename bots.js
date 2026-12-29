// Mitspieler-Bots: spielen auf eigene Rechnung. Sie verdienen Punkte, kaufen Tueren, Waffen und Perks, flicken Fenster,
// suchen sich eigene Ecken, helfen Verletzten und kommen zu Missionen, wenn sie gebraucht werden.
import{KOEN,E,ARTEN,mal,schaden,spieler,SAEULEN,SR,FELD}from'./logik.js?v=909557a2';
import*as K from'./karte.js?v=909557a2';
import*as Wa from'./waffen.js?v=909557a2';
import*as Mo from'./mods.js?v=909557a2';import*as Ki from'./kits.js';
import{platzFuer,druecke,DRUCK,verb,traegt}from'./auftrag.js?v=909557a2';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,dreh=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const STUFE={pistole:0,magnum:2,wueste:2,uzi:2,kurz:2.5,smg:3.2,schrot:3.4,pdw:4,stakk:4,sturm:5,ak:5,dmr:5,auto:5,sniper:4,mg:7,rotor:8,flamme:7,rohr:5,tesla:8,reihe:2,kanone:4,keller:2.5,vektor:4,hebel:2.5,brecher:6,fal:6,bull:5,riegel:7.5,donner:6,schiene:8,werfer:7,schlange:2.2,zwilling:2.4,nagler:3,trommel:3.6,walze:4,stachel:2.2,vierling:4,tuersteher:4.6,alpin:5.2,marine:5.6,bison:6,fluester:5,muskete:3.5,kreissaege:7.6,schnecke:7,bogen:7.5,lichter:7.6,bass:6,orgel:6.5};
export const wert=w=>(STUFE[w.id]||0)+w.up*2.5+(w.mods?.length||0);
// Jeder Bot hat einen eigenen Geschmack: Lieblingswaffen, Reihenfolge der Extras, Geduld beim Sparen
const ART=[{l:['sturm','mg'],p:['doppel','tonic','mate','wind']},{l:['schrot'],p:['tonic','mate','wind','doppel']},{l:['mp'],p:['mate','doppel','wind','tonic']},{l:['sniper','sturm'],p:['wind','mate','tonic','doppel']},{l:['spezial','mg'],p:['tonic','wind','doppel','mate']}];
function charakter(m,s){const weg=Object.values(s.bots||{}).map(b=>b.kart),frei=ART.map((_,i)=>i).filter(i=>!weg.includes(i)),l=frei.length?frei:ART.map((_,i)=>i);m.kart=l[Math.floor(s.rnd()*l.length)];m.geduld=.35+s.rnd()*.65;m.zock=s.rnd();m.modL=[...Mo.BASIS].sort(()=>s.rnd()-.5);m.launeW={};m.stuerze=0}
const laune=(s,m,k)=>m.launeW[k]??=s.rnd()*2-1;
export function neu(m,s){if(m.kart===undefined)charakter(m,s);Object.assign(m,{kT:s.zeit+3+s.rnd()*12,wunsch:null,geld:1000,l:[Wa.neueWaffe('pistole')],wi_:0,perk:{},gran:1,pz:0,plI:0,plT:0,mut:.35+s.rnd()*.6,fleiss:.3+s.rnd()*.7,ziel:null,zT:0,feld:null,fT:0,reak:0,zielE:0,dxs:0,dzs:0,sagT:4+s.rnd()*8,rast:0,kills:0,mz:[0,0,0,0]});m.w=m.l[0];m.mag=m.w.mag}
export const verdiene=(s,m,n)=>{const v=n*(s.macht.doppelt>0?2:1);m.geld+=v;m.verd=(m.verd||0)+v};
const sag=(s,m,k)=>{if(m.sagT>0)return;m.sagT=9+s.rnd()*12;E(s,'botSagt',{x:m.x,z:m.z,k})};
const tempoLade=m=>m.perk.mate?.5:1;
function wechsel(m,i){if(m.wi_===i)return;m.l[m.wi_].mag=m.mag;m.wi_=i;m.w=m.l[i];/* jede Waffe hat ihre eigene Tarnung */m.w.sk??=Wa.tarnung(Math.random);m.skin=m.w.sk;m.mag=m.w.mag;m.lad=0;m.cd=.35}
// Tueren: 0 = duerfen sie kaufen, 1 = nur mit deinem Ja, 2 = gar nicht
export const REGEL={tuer:0};
function darfTuer(s,m,i){if(REGEL.tuer===2)return false;if(!REGEL.tuer)return true;if((s.tuerJa?.[i]||0)>s.zeit)return true;if(!s.frage&&(s.tuerNein?.[i]||0)<s.zeit&&(s.frageT||0)<s.zeit){s.frage={i,name:m.name,bis:s.zeit+14};E(s,'botFragt',{x:m.x,z:m.z,i,name:m.name})}return false}
export function antwort(s,ja){const f=s.frage;if(!f)return;s.frage=null;if(f.fn){f.fn(ja);return}s.frageT=s.zeit+(ja?3:20);if(ja)(s.tuerJa??={})[f.i]=s.zeit+60;else(s.tuerNein??={})[f.i]=s.zeit+100}
// Was lohnt sich als Naechstes? Liefert Station oder Tuer, die bezahlbar und erreichbar ist
// Was braucht dieser Bot gerade am meisten? Er schaut auf Munition, Leben, Stuerze, Waffe und seinen Geschmack. Ist das Beste noch zu teuer, spart er darauf.
function einkauf(s,m){const Z=s.z,l=[],beste=Math.max(...m.l.map(wert)),r=Z.runde,rest=m.l.reduce((a,w)=>a+(w.id==='pistole'?0:w.res),0),C=ART[m.kart]||ART[0],andere=Object.values(s.bots||{}).filter(b=>b!==m&&b.l),
  knapp=m.l.length>1&&rest<Wa.WAFFE[m.l[1].id].res*.2||m.l.length<2&&r>2;if(s.zeit<m.kT&&!knapp||s.spar&&!knapp)return null;
  const dazu=(q,g,preis=0)=>{const k=q.art+(q.id||'');if(andere.some(b=>b.ziel?.art==='kauf'&&b.ziel.st.id===q.id&&b.ziel.st.art===q.art))g-=5;l.push([g+laune(s,m,k)*1.1-hyp(q.x-m.x,q.z-m.z)*.06,q,preis])};
 // Strom ist Sache der Menschen. Erst wenn laenger niemand hingeht, machen es die Bots
 if(!Z.strom){const q=Wa.STATION.find(q=>q.art==='strom');if(Z.da.has(q.r)){Z.stT??=s.zeit;if(Z.runde>=4&&s.zeit-Z.stT>120)dazu(q,7)}}
 for(const q of Wa.STATION){if(!Z.da.has(q.r)||q.e&&!Z.strom||!Wa.da_(s,q))continue;
  if(q.art==='waffe'){const da=m.l.find(w=>w.id===q.id),W=Wa.WAFFE[q.id];if(da){if(da.res<W.res*.28)dazu(q,(m.w===da||wert(da)>=beste?5:2.5)+(1-da.res/W.res)*3.5,Wa.muniP(q.id,da.up))}
   else if(STUFE[q.id]>beste-.5||m.l.length<2||rest<20&&STUFE[q.id]>=2)dazu(q,4+(STUFE[q.id]-Math.min(beste,8))*.7+(C.l.includes(W.typ)?1.8:0)-(m.l.length<2&&W.preis>1600?2:0)-andere.filter(b=>b.l.some(w=>w.id===q.id)).length*1.4,W.preis)}
  if(q.art==='perk'&&!m.perk[q.id]&&C.p.includes(q.id)){const n=C.p.indexOf(q.id);dazu(q,6.5-n*.7+(m.stuerze&&(q.id==='tonic'||q.id==='wind')?1.2*Math.min(2,m.stuerze):0)+(q.id==='tonic'&&m.hp<m.max*.5?.8:0)-(beste<2?2:0),Wa.PERK[q.id].preis)}
  if(q.art==='verst'&&m.w.id!=='pistole'){if(m.w.up<5)dazu(q,6.4-m.w.up*.4+Math.min(1.8,(r-4)*.35),Mo.vPreis(m.w)+300);if(m.w.mods.length<2)dazu(q,4.4+m.w.up*.5,Mo.MPREIS+300)}
  if(q.art==='platte'&&m.pz+m.plI<3&&r>2)dazu(q,4+(m.stuerze?1:0)+(m.hp<m.max*.5?.8:0)-(m.pz+m.plI)*.5-(m.plR===r?1.6:0),Math.max(1200,Wa.PREIS.platte));
  if(q.art==='turm'&&!m.bau&&r>3&&s.turm.length<1)dazu(q,3.6+m.fleiss*3,Wa.PREIS.turm+900);if(q.art==='minen'&&!m.bau&&r>3&&s.minen.length<3)dazu(q,3.2+m.fleiss*2.6,Wa.PREIS.minen+900);
  if(q.art==='kiste'&&!s.kiste&&!(s.z.kd>0)&&beste<6)dazu(q,2.4+m.zock*3.2,Wa.PREIS.kiste+300)}
 K.TUER.forEach((t,i)=>{if(K.offen(s,i)||t.e&&!Z.strom||!Z.da.has(t.a)&&!Z.da.has(t.b))return;if(r>1&&Z.da.size<3+r*.9&&darfTuer(s,m,i))dazu({art:'tuer',id:'t'+i,i,x:t.x,z:t.z,preis:t.preis},(s.tuerJa?.[i]||0)>s.zeit?12:3.2+m.fleiss*2.2,t.preis+(beste>2?0:900))});
 l.sort((a,b)=>b[0]-a[0]);const kann=l.find(q=>m.geld>=q[2]&&q[0]>1),traum=l[0];m.wunsch=traum?.[1].art+(traum?.[1].id||'');
 // Sparen: nur wenn das Ziel in Reichweite liegt und deutlich besser ist. Sonst nimmt er, was jetzt hilft.
 if(traum&&kann&&traum!==kann&&!knapp&&m.geld>=traum[2]*(1-m.geduld*.55)&&traum[0]-kann[0]>1.4-m.geduld&&kann[1].art!=='tuer'){m.kT=s.zeit+4+s.rnd()*6;return null}
 if(!kann)m.kT=s.zeit+2+s.rnd()*3;return kann?kann[1]:null}
function kaufe(s,m,q){const nimm=id=>{const w=Wa.neueWaffe(id);if(m.l.length<3)m.l.push(w);else{let b=1;for(let i=1;i<m.l.length;i++)if(wert(m.l[i])<wert(m.l[b]))b=i;m.l[b]=w;if(m.wi_===b)m.wi_=0;m.w=m.l[m.wi_]}wechsel(m,m.l.indexOf(w));m.w=w;m.mag=w.mag;m.wi_=m.l.indexOf(w)};
 const p=q.art==='tuer'?q.preis:q.art==='waffe'?(m.l.some(w=>w.id===q.id)?Wa.muniP(q.id,m.l.find(w=>w.id===q.id).up):Wa.WAFFE[q.id].preis):q.art==='perk'?Wa.PERK[q.id].preis:q.art==='verst'?0:q.art==='platte'?Wa.PREIS.platte:q.art==='kiste'?Wa.PREIS.kiste:q.art==='turm'?Wa.PREIS.turm:q.art==='minen'?Wa.PREIS.minen:0;if(q.art==='kiste'&&(!Wa.da_(s,q)||s.z.kd>0))return;if(m.geld<p||q.art==='tuer'&&m.bitte?.i!==q.i&&REGEL.tuer&&!((s.tuerJa?.[q.i]||0)>s.zeit&&REGEL.tuer===1))return;m.geld-=p;
 if(q.art==='tuer')Wa.oeffne(s,q.i);if(q.art==='turm')m.bau={art:'turm',n:1};if(q.art==='minen')m.bau={art:'mine',n:3};if(q.art==='strom')Wa.stromAn(s);if(q.art==='waffe'){const da=m.l.find(w=>w.id===q.id);if(da)da.res=Wa.WAFFE[q.id].res;else nimm(q.id)}if(q.art==='perk'){m.perk[q.id]=1;if(q.id==='tonic'){m.max+=3;m.hp=m.max}}if(q.art==='platte'){m.plI++;m.plR=s.z.runde}if(q.art==='verst'){const p=Mo.vPreis(m.w),w=m.w;if(w.mods.length<2&&m.geld>=Mo.MPREIS&&(w.up>w.mods.length||w.up>=5||m.geld<p)){m.geld-=Mo.MPREIS;const l=m.modL.filter(k=>Mo.danach(w.mods,k)),x=s.rnd()<.6&&l.find(k=>w.mods.some(q=>Mo.fusion(q,k)))||l[0];w.mods=Mo.danach(w.mods,x).mods}else if(w.up<5&&m.geld>=p){m.geld-=p;w.up++;Wa.vorrat(w);m.mag=Wa.magGr(w)}}if(q.art==='kiste'){const ted=!(s.macht?.verkauf>0)&&s.z.ku+1>=s.z.kt,l=Wa.WL.filter(k=>k!=='pistole'&&!m.l.some(w=>w.id===k));Wa.kisteBenutzt(s);if(ted){m.geld+=p;E(s,'teddy',{x:q.x,z:q.z})}else nimm(l[Math.floor(s.rnd()*l.length)])}
 m.launeW={};m.kT=s.zeit+(5+s.rnd()*16)/(1+m.geld/9000);E(s,'botKauft',{was:q.id||'',k:m.name,x:q.x,z:q.z,art_:q.art})}
const A_mis=s=>s.auftrag?.art==='zboeller';
function koerper(s,m,dt){/* schnelle Schritte in Stuecken, sonst springt er durch Waende */const v_=hyp(m.vx,m.vz)*dt,n_=v_>.2?Math.ceil(v_/.2):1;for(let i=1;i<n_;i++){m.x+=m.vx*dt/n_;m.z+=m.vz*dt/n_;Wa.drueck(s,m,.42);Wa.haltDrin(s,m)}dt/=n_;m.x=clamp(m.x+m.vx*dt,-FELD.x,FELD.x);m.z=clamp(m.z+m.vz*dt,-FELD.z,FELD.z);Wa.drueck(s,m,.42);for(const p of SAEULEN){const x=m.x-p[0],z=m.z-p[1],q=hyp(x,z),r=SR+.4;if(q<r&&q>1e-3){m.x=p[0]+x/q*r+z/q*.03;m.z=p[1]+z/q*r-x/q*.03}}for(const a of s.autos){const x=m.x-a.x,z=m.z-a.z,q=hyp(x,z);if(q<1.3&&q>1e-3){m.x=a.x+x/q*1.3+z/q*.03;m.z=a.z+z/q*1.3-x/q*.03}}}
function erholt(s,m,dt,alle){const nh=alle.filter(q=>q!==m&&!q.unten&&!q.geist&&hyp(q.x-m.x,q.z-m.z)<1.9).reduce((a,q)=>a+(q===s.h?Ki.helf(s):q.fu?.[5]||1),0),nah=nh>0,ZO=s.art==='zombie';m.hilfe=clamp(m.hilfe+(nah?dt*(1+.6*(nh-1))/6:-dt*.15),0,1);m.vx=m.vz=0;
 if(ZO){if(!nah)m.blut=(m.blut??Wa.BLUT)-dt;if(m.blut<=0&&!m.geist){m.geist=1;m.gr=s.z.runde;E(s,'botGeist',{name:m.name})}if(m.geist){m.hilfe=0;if(s.z.runde!==m.gr){const g=Math.floor(m.geld/20)*10,alt=m.max-(m.perk.tonic?3:0);neu(m,s);m.geld=g;m.max=alt;m.geist=0;m.gr=m.blut=undefined;m.unten=false;m.hp=m.max;m.x=s.h.x+.6;m.z=s.h.z;Wa.drueck(s,m,.42);m.schutz=3}return}}
 if(m.hilfe>=1){m.blut=undefined;m.unten=false;m.hilfe=0;m.hp=3;m.schutz=2;m.sagT=0;sag(s,m,'danke');E(s,'botAuf',{x:m.x,z:m.z,name:m.name})}}
// Vor einer zu Tuer: der Punkt auf der offenen Seite. Mitten im Rahmen zeigt das Wegfeld sonst manchmal in den verschlossenen Raum
function vorTuer(s,q){if(q.art!=='tuer')return{x:q.x,z:q.z};const t=K.TUER[q.i],r=K.RAUM[s.z.da.has(t.a)?t.a:t.b],w=1.2;return t.v?{x:t.x+Math.sign((r.x0+r.x1)/2-t.x)*w,z:t.z}:{x:t.x,z:t.z+Math.sign((r.z0+r.z1)/2-t.z)*w}}
// Ueberladung in Endlos: laedt sich mit jedem Kill auf und raeumt den Kreis leer, wenn es sich lohnt
function entladen(s,m,dt,nah){m.en=Math.min(100,(m.en||0)+Math.max(0,(m.kills||0)-(m.enK??m.kills??0))*3+dt*1);m.enK=m.kills||0;if(m.en<100||(m.enT=(m.enT||0)-dt)>0)return;m.enT=.3;
 let n=0,n2=0,bo=0;for(const e of s.g)if(e.hp>0){const d=hyp(e.x-m.x,e.z-m.z);if(d<9.5)n++;if(d<4)n2++;if(e.art==='boss'&&d<9)bo=1}if(!(n>=12||n2>=5||m.hp<=2&&n2>=2||bo&&n>=4))return;
 m.en=0;m.ulN=(m.ulN||0)+1;m.schutz=Math.max(m.schutz,1.1);E(s,'kurzschluss',{x:m.x,z:m.z,fremd:1});for(const e of[...s.g])if(e.hp>0&&hyp(e.x-m.x,e.z-m.z)<9.5){const p=s.punkte;schaden(s,e,s.spl?Wa.zHP(s.z.runde)*(e.art==='boss'?1.5:.7):e.art==='boss'?30+s.zeit/6:12+s.zeit/10,'koop');s.punkte=p;if(e.hp<=0){m.kills=(m.kills||0)+1;m.verd=(m.verd||0)+(ARTEN[e.art]?.p||10)*mal(s)}}m.enK=m.kills||0}
// Splitter und Upgrades: Bots steigen mit ihren eigenen Kills auf und ziehen zufaellige Faehigkeiten, wie die Spieler
const BK=['laser','gewitter','welle','akku','tempo','herz'];export const bk=(m,k)=>m.st?.[k]||0;
function treffer(s,m,e,n){const hp=e.hp,g=s.geld,p=s.punkte;schaden(s,e,n*Wa.zHP(Math.max(1,s.z.runde))*KOEN*1.6,'koop');s.geld=g;s.punkte=p;if(e.hp<=0&&hp>0){m.kills=(m.kills||0)+1;verdiene(s,m,30)}}
function aufstieg(s,m,dt){m.st??={};m.stN??=0;m.stK??=m.kills||0;const ks=(m.kills||0)-m.stK,z=5+m.stN*3;if(ks>=z&&m.stN<20){m.stK=m.kills;m.stN++;const l=BK.filter(k=>bk(m,k)<5),k=l[Math.floor(s.rnd()*l.length)];if(k){m.st[k]=bk(m,k)+1;if(k==='herz'){m.max++;m.hp=m.max}E(s,'botStufe',{x:m.x,z:m.z,k,n:m.st[k],name:m.name})}}
 const T=(k,t)=>{const l=bk(m,k);if(!l)return 0;m.stT??={};if((m.stT[k]=(m.stT[k]??t[l])-dt)>0)return 0;m.stT[k]=t[l];return l},da=(r)=>s.g.filter(e=>e.hp>0&&e.alter>.3&&e.zust!=='reiss'&&hyp(e.x-m.x,e.z-m.z)<r);let l;
 if(l=T('laser',[0,3,2.5,2,1.6,1.2])){const q=da(9).filter(e=>m.siehtN?.has(e.id)).sort((a,c)=>hyp(a.x-m.x,a.z-m.z)-hyp(c.x-m.x,c.z-m.z))[0];if(!q)m.stT.laser=.4;else{const w=Math.atan2(q.x-m.x,q.z-m.z),x1=m.x+Math.sin(w)*10,z1=m.z+Math.cos(w)*10;E(s,'laser',{x0:m.x,z0:m.z,x1,z1});for(const e of da(10)){const a=dreh(Math.atan2(e.x-m.x,e.z-m.z),w),d=hyp(e.x-m.x,e.z-m.z);if(Math.abs(a)<1.5&&Math.abs(Math.sin(a))*d<e.r+.25)treffer(s,m,e,1+l*.5)}}}
 if(l=T('gewitter',[0,3,2.4,1.9,1.5,1.1])){const q=da(12);if(!q.length)m.stT.gewitter=.4;else{const o=q[Math.floor(s.rnd()*q.length)];E(s,'einschlag',{x:o.x,z:o.z});for(const e of s.g.filter(e=>e.hp>0&&hyp(e.x-o.x,e.z-o.z)<1+e.r))treffer(s,m,e,2)}}
 if(l=T('welle',[0,6,5.2,4.5,3.8,3])){const r=2.2+l*.25,q=da(r);if(q.length<3)m.stT.welle=.3;else{E(s,'schock',{x:m.x,z:m.z,r});for(const e of q)treffer(s,m,e,1+l*.4)}}}
// Liegt jemand am Boden, teilen sich die Bots auf: genau einer hilft auf, alle anderen decken ihn. Hilft schon ein Mensch, decken alle.
function rolle(s,m,alle,bots){const l=alle.filter(q=>q.unten&&!q.geist).sort((a,b)=>(a.blut??99)-(b.blut??99));if(!l.length)return null;const frei=bots.filter(b=>!b.unten&&!b.geist),weg=new Set();let meins=null;
 for(const q of l){q.sani=null}for(const q of l){if(q===m)continue;const mensch=alle.some(p=>!p.bot&&!p.unten&&!p.geist&&p!==q&&hyp(p.x-q.x,p.z-q.z)<2.4);if(mensch){q.sani=1;continue}
  // Wer schon unterwegs ist, bleibt dabei, solange nicht jemand viel naeher steht
  let w=1e9,b_=null;for(const b of frei){if(weg.has(b)||b===q)continue;const d=hyp(b.x-q.x,b.z-q.z)-(b.rettet===q?5:0)+(b.hp<=1?6:0);if(d<w){w=d;b_=b}}if(b_){q.sani=b_;b_.rettet=q;weg.add(b_);if(b_===m)meins=q}}
 if(meins)return meins;m.rettet=null;return l.filter(q=>q!==m).sort((a,b)=>hyp(a.x-m.x,a.z-m.z)-hyp(b.x-m.x,b.z-m.z))[0]||null}
// Deckung geben: im Halbkreis zwischen den Verletzten und die Zombies, die am naechsten sind
function wache(s,m,am,bots){const ZO=s.art==='zombie',l=bots.filter(b=>!b.unten&&!b.geist&&am.sani!==b),i=Math.max(0,l.indexOf(m)),n=l.length;let x=0,z=0;for(const e of s.g){if(e.hp<=0)continue;const dx=e.x-am.x,dz=e.z-am.z,d=hyp(dx,dz)||1;if(d<14){x+=dx/d/(d+1);z+=dz/d/(d+1)}}
 const w0=hyp(x,z)>.02?Math.atan2(x,z):(am.wW??0);am.wW=w0;const w=w0+(n>1?(i-(n-1)/2)*Math.min(1.9,TAU/n):0);let b=null;for(const r of[2.9,2.2,1.6])for(const a of[0,.5,-.5,1,-1]){const q={x:am.x+Math.sin(w+a)*r,z:am.z+Math.cos(w+a)*r};if(!b&&(ZO?K.frei(s,q.x,q.z):Math.abs(q.x)<9.5&&Math.abs(q.z)<13.5&&SAEULEN.every(p=>hyp(p[0]-q.x,p[1]-q.z)>SR+.6))&&Wa.sicht(s,q,am))b=q}
 if(!b)b={x:am.x,z:am.z};return{art:'wache',x:b.x,z:b.z,q_:am}}
// Aufgabe waehlen, etwa alle halbe Sekunde
function plane(s,m,alle,bots){const ZO=s.art==='zombie',nahG=s.g.filter(e=>e.hp>0&&hyp(e.x-m.x,e.z-m.z)<5).length;
 const aufP=ZO&&s.auftrag?.art==='kalle'&&s.auftrag.los&&s.auftrag.p.some(q=>alle.some(p=>!p.bot&&!p.unten&&hyp(p.x-q.x,p.z-q.z)<1.3)),am=aufP?null:rolle(s,m,alle,bots);if(am){if(am.sani===m&&(nahG<9||m.mut>.6||(am.blut??99)<17)){if(m.hilftA!==am.x){m.hilftA=am.x;m.sagT=0;sag(s,m,'komme')}return{art:'hilfe',q:am}}return wache(s,m,am,bots)}
 if(!ZO){if(m.ziel?.art==='ecke'&&(m.ziel.t-=.5)>0)return m.ziel;const w=s.rnd()*TAU,r=3+s.rnd()*5;for(let i=0;i<6;i++){const q={x:clamp(s.h.x+Math.sin(w+i)*r,-9,9),z:clamp(s.h.z+Math.cos(w+i)*r,-13,13)};if(SAEULEN.every(p=>hyp(p[0]-q.x,p[1]-q.z)>SR+.7))return{art:'ecke',x:q.x,z:q.z,t:2.5+s.rnd()*4}}return null}
 // Ein Mitspieler hat gebeten, diese Tuer zu kaufen
 if(m.bitte&&!K.offen(s,m.bitte.i)&&m.geld>=m.bitte.p){const t=K.TUER[m.bitte.i],q={art:'tuer',id:'t'+m.bitte.i,i:m.bitte.i,x:t.x,z:t.z,preis:t.preis};return{art:'kauf',st:q,...vorTuer(s,q),fest:1}}
 // Tuer geteilt: Der Partner kommt dazu
 if(m.kommt){if(s.zeit>m.kommt.bis||hyp(m.kommt.x-m.x,m.kommt.z-m.z)<1.6)m.kommt=null;else return{art:'ecke',x:m.kommt.x,z:m.kommt.z,t:2,fest:1}}
 const A=s.auftrag;if(A){const q=platzFuer(s,m,bots);if(q&&(A.pf||traegt(A,Object.keys(s.bots).find(k=>s.bots[k]===m))>=0||A.art[0]==='k'||m.fleiss>.45||A.t<A.d*.75)){if(m.misA!==A.art){m.misA=A.art;m.sagT=0;sag(s,m,'mission')}const w=(q.platz||0)*2.1+m.mut*3;return{art:'mission',dr:DRUCK.has(A.art)?A.p.indexOf(q):-1,x:q.x+(q.nah?Math.sin(w)*q.nah*.75:0),z:q.z+(q.nah?Math.cos(w)*q.nah*.75:0),fest:1}}}else m.misA='';
 for(const p of s.drops||[])if(hyp(p.x-m.x,p.z-m.z)<9&&!bots.some(b=>b!==m&&b.ziel?.d===p))return{art:'drop',d:p,x:p.x,z:p.z};
 const ruhig=s.z.pause>0||nahG<(m.geld>7000?14:m.geld>3500?8:m.geld>1800?6:4);if(ruhig){if(m.ziel?.art==='kauf'&&!m.ziel.fertig&&m.geld>=(m.ziel.p||0))return m.ziel;const q=einkauf(s,m);if(q&&!bots.some(b=>b!==m&&b.ziel?.art==='kauf'&&b.ziel.st.id===q.id&&(q.art==='tuer'||q.art==='strom')))return{art:'kauf',st:q,...vorTuer(s,q)}}
 // Geschuetz oder Minen dahin, wo Zombies hereinkommen, nahe bei einem Menschen
 if(m.bau&&(ruhig||nahG<4)){if(m.ziel?.art==='bau'&&m.ziel.n===m.bau.n)return m.ziel;let b=null,g=1e9;const o=alle.find(q=>!q.bot&&!q.unten&&!q.geist)||m;K.EIN.forEach((e,i)=>{if(e.nx===undefined||!s.z.da.has(e.r)||Wa.zuF(s,i)||K.durch(s,i))return;const f=m.bau.art==='turm'?5.5:3.4,x=e.x+e.nx*f,z=e.z+e.nz*f,w=hyp(x-o.x,z-o.z)+hyp(x-m.x,z-m.z)*.4;if(w<g&&K.frei(s,x,z)&&!s.minen.some(q=>hyp(q.x-x,q.z-z)<2.2)&&!s.turm.some(q=>hyp(q.x-x,q.z-z)<5)){g=w;b={art:'bau',n:m.bau.n,x,z,w:Math.atan2(-e.nx,-e.nz)}}});if(b)return b}
 if(s.z.pause>0&&m.fleiss>.55){let b=null,g=13;K.EIN.forEach((e,i)=>{if(e.art!=='fenster'&&e.art!=='loch'||K.durch(s,i)||s.z.bretter[i]>3||!s.z.da.has(e.r))return;const x=e.x+e.nx*.9,z=e.z+e.nz*.9,w=hyp(x-m.x,z-m.z)*(1.4-m.fleiss*.6)+(bots.some(b=>b!==m&&b.ziel?.i===i)?9:0);if(w<g){g=w;b={art:'brett',i,x,z,fest:1}}});if(b)return b}
 // Eigene Stellung in einem offenen Bereich, nicht am Rockzipfel. Spaet im Spiel rueckt man zusammen.
 if(m.ziel?.art==='ecke'&&(m.ziel.t-=.5)>0)return m.ziel;const weit=clamp(26-s.z.runde,12,24),p=alle.filter(q=>q!==m&&!q.unten),t=p[Math.floor(s.rnd()*p.length)]||s.h;let b=null,g=-1e9;for(let i=0;i<10;i++){const[x,z]=K.ort(s,1,40,.5),d=hyp(x-t.x,z-t.z),n=Math.min(...p.map(q=>hyp(q.x-x,q.z-z)),30),w=-Math.max(0,d-weit)*2+Math.min(n,7)-hyp(x-m.x,z-m.z)*.15+s.rnd()*3-(K.EIN.some((e,i)=>e.nx!==undefined&&!K.durch(s,i)&&hyp(e.x-x,e.z-z)<5.5)?6:0);if(w>g){g=w;b={art:'ecke',x,z,t:7+s.rnd()*14}}}return b}
export function schritt(s,m,dt,k){const ZO=s.art==='zombie',alle=[Object.assign(s.h,{unten:s.unten,geist:s.geist,blut:s.unten?s.blut:undefined,ich:1}),...Object.values(s.koop.mit)],bots=Object.values(s.bots);if(!m.l)neu(m,s);m.sagT-=dt;
 if(m.unten)return erholt(s,m,dt,alle);
 m.ruhe=(m.ruhe||0)+dt;if(m.ruhe>4.5&&m.hp<m.max&&(m.rT=(m.rT||0)+dt)>1.3){m.hp++;m.rT=0}
 if(!ZO){const id=Wa.RUNDENWAFFE[Math.min(6,Math.floor(s.zeit/60))];if(m.w.id!==id){m.w=Wa.neueWaffe(id);m.l=[m.w];m.wi_=0;m.mag=m.w.mag}}
 // Bedrohung
 if((m.siT=(m.siT||0)-dt)<=0){m.siT=.16;m.siehtN=new Set();for(const e of s.g)if(e.hp>0&&hyp(e.x-m.x,e.z-m.z)<18&&Wa.sicht(s,m,e))m.siehtN.add(e.id)}
 let b=1e9,z=null,fx=0,fz=0,nah=0;for(const e of s.g){if(e.hp<=0||e.alter<.4||ZO&&e.zust==='reiss')continue;const dx=e.x-m.x,dz=e.z-m.z,d=hyp(dx,dz)||1;const Wq=m.ziel?.art==='wache'&&m.ziel.q_,w=d-(e.art==='zknall'&&d<6?3:0)-(e===m.zE?1.6:0)-(Wq?Math.max(0,6-hyp(e.x-Wq.x,e.z-Wq.z))*1.1:0);if(w<b&&(d<3||m.siehtN?.has(e.id))){b=w;z=e}if(d<5)nah++;if(d<3.4){fx-=dx/d*(3.4-d);fz-=dz/d*(3.4-d)}}const dz_=z?hyp(z.x-m.x,z.z-m.z):99;
 if((m.zT-=dt)<=0){m.zT=.4+s.rnd()*.3;m.ziel=plane(s,m,alle,bots);const z_=m.ziel?.q||m.ziel;
  // Das Wegfeld bleibt, solange das Ziel gleich ist. Sonst liefe der Bot nach jeder Ueberlegung kurz stur gegen die Wand.
  if(!z_||!m.fz||hyp(m.fz[0]-z_.x,m.fz[1]-z_.z)>.8||s.zeit-m.fz[2]>2.5||m.fz[3]!==s.z?.fassung){m.feld=null;m.fT=0;m.fz=z_?[z_.x,z_.z,s.zeit,s.z?.fassung]:null}}
 const Q=m.ziel,q0=Q?.q||Q;let gx=0,gz=0;
 if(Q){const dx=q0.x-m.x,dz=q0.z-m.z,d=hyp(dx,dz),da0=Q.art==='hilfe'?1.1:Q.art==='kauf'?1.85:Q.art==='ecke'?1.1:.45,da=da0+(m.dort?(Q.art==='ecke'?1.6:.35):0);m.dort=d<=da;
  if(d>da){if(ZO){if(!m.feld&&(m.fT-=dt)<=0){m.fT=.25;m.feld=d<7&&Wa.sicht(s,m,q0)&&Wa.gerade(s,m,q0)?0:m.fB=K.feld(s,[q0],m.fB)}if((m.wpT=(m.wpT||0)-dt)<=0||m.wp&&hyp(m.wp[0]-m.x,m.wp[1]-m.z)<.45){m.wpT=.22;const w=m.feld?Wa.wegBreit(s,m,m.feld):null;if(!w||!m.wp||hyp(m.wp[0]-m.x,m.wp[1]-m.z)<.5||m.feld[K.zelle(...w)]<m.feld[K.zelle(...m.wp)]||(m.wpA=(m.wpA||0)+1)>4){m.wp=w;m.wpA=0}}const w=m.feld?m.wp:null;if(w){const e=hyp(w[0]-m.x,w[1]-m.z)||1;gx=(w[0]-m.x)/e;gz=(w[1]-m.z)/e}else if(m.feld===0){gx=dx/d;gz=dz/d}else if(m.feld&&d<2.5){gx=dx/d;gz=dz/d}}else{gx=dx/d;gz=dz/d}}
  else if(Q.art==='kauf'){m.rast+=dt;if(m.rast>.45){m.rast=0;kaufe(s,m,Q.st);Q.fertig=1;m.ziel=null;m.zT=.3+s.rnd()*.5}}
  else if(Q.art==='mission'&&Q.dr>=0){const A=s.auftrag,q=A?.p[Q.dr];const vb=verb(A,Q.dr,k);if((m.drT=(m.drT||0)+dt)>.5&&q&&vb&&vb!=='leer'){const o=A.p[1-Q.dr],los=A.art!=='kdoppel'||!(q.t>1)&&(o.t>0||!alle.some(p=>!p.bot&&!p.unten&&hyp(p.x-o.x,p.z-o.z)<3)&&bots.some(p=>p!==m&&!p.unten&&hyp(p.x-o.x,p.z-o.z)<1.6));if(los){m.drT=0;druecke(s,Q.dr,k);m.zT=Math.min(m.zT,.15)}}}
  else if(Q.art==='bau'){if(m.bau&&(m.bT=(m.bT||0)+dt)>.5){m.bT=0;Wa.baue(s,m.bau.art,m.x,m.z,Q.w,m);if(--m.bau.n<1)m.bau=null;m.ziel=null;m.zT=0}}
  else if(Q.art==='brett'){if((m.brT=(m.brT||0)+dt)>.8){m.brT=0;if(s.z.bretter[Q.i]<5&&!s.g.some(e=>e.ein===Q.i&&e.zust==='klett')){s.z.bretter[Q.i]++;verdiene(s,m,10);m.mz[2]++;E(s,'brettRein',{x:K.EIN[Q.i].x,z:K.EIN[Q.i].z})}else m.zT=0}}
  else if(Q.art==='ecke'){// nicht herumstehen wie eine Statue: umsehen, kleine Schritte
   if((m.trT=(m.trT||0)-dt)<=0){const geh=!m.geht&&s.rnd()<.55;m.geht=geh;m.trT=geh?.9+s.rnd()*.8:1.6+s.rnd()*3;const w=Math.atan2(q0.x-m.x,q0.z-m.z)+(s.rnd()-.5)*2.2;m.tx=geh?Math.sin(w)*.42:0;m.tz=geh?Math.cos(w)*.42:0;m.um=geh?w:m.blick+(s.rnd()-.5)*2.4}gx=m.tx||0;gz=m.tz||0}}
 // Ausweichen: je naeher, desto wichtiger. Bei Missionen und beim Helfen wird mehr riskiert.
 // Wer aufhilft, laesst sich nicht wegdraengen: Er geht hin und bleibt da, ausser er ist selbst fast am Boden
 const hilf=Q?.art==='hilfe'&&(m.hp>2||m.max<3||m.hp>1&&nah<4)&&(!Q.q.bot||nah<3),beiihm=hilf&&hyp(q0.x-m.x,q0.z-m.z)<1.8;
 const halte=ZO&&Q?.art==='mission'&&s.auftrag?.art==='kalle'&&m.dort,k_=halte?0:hilf?(beiihm?0:.08):Q?.fest||Q?.art==='hilfe'?(b<1.4?.55:.1):Q?.art==='wache'&&m.hp>1?(dz_<1.6?.6:.2):1.05;m.fxs=(m.fxs||0)+(fx-(m.fxs||0))*Math.min(1,dt*6);m.fzs=(m.fzs||0)+(fz-(m.fzs||0))*Math.min(1,dt*6);if(hyp(m.fxs,m.fzs)>.12){let ax=m.fxs*k_,az=m.fzs*k_;/* Auf dem Weg zur Mission nicht rueckwaerts draengen lassen, sonst kommt er nie durch eine enge Tuer */if(Q?.fest&&!m.dort&&(gx||gz)&&m.hp>1){const g_=hyp(gx,gz),o=(ax*gx+az*gz)/g_;if(o<0){ax-=o*.85*gx/g_;az-=o*.85*gz/g_}const a_=hyp(ax,az);if(a_>.7){ax*=.7/a_;az*=.7/a_}}gx+=ax;gz+=az}if(!hilf&&!halte&&(!Q?.fest||m.dort)&&nah>3&&hyp(fx,fz)>.4){const s_=m.mut>.6?1:-1;gx+=fz*.35*s_;gz-=fx*.35*s_}const l=hyp(gx,gz);if(l>1){gx/=l;gz/=l}
 if(m.seitT>0){m.seitT-=dt;gx=m.seitX;gz=m.seitZ}
 m.renn=Math.max(0,Math.min(1,(m.renn||0)+(m.zielt_?-dt*6:dt*3)));const v=4.7*(1+.38*m.renn)*(m.zielt_?.92:1)*(1+.06*bk(m,'tempo'))*(m.perk.mate?1.1:1)*(Wa.WAFFE[m.w.id].lahm||1);{const l_=hyp(gx,gz);if(l_<.16){gx=gz=0}m.dxs+=(gx-m.dxs)*Math.min(1,dt*7);m.dzs+=(gz-m.dzs)*Math.min(1,dt*7);if(!gx&&!gz&&hyp(m.dxs,m.dzs)<.07)m.dxs=m.dzs=0}if(!(m.spr>0)){m.vx=m.dxs*v;m.vz=m.dzs*v}else if((m.spr-=dt)<=0){m.vx*=.15;m.vz*=.15}
 // Dash im letzten Moment
 if(!beiihm&&!halte&&dz_<1.35&&m.dash<=0&&nah>2&&s.rnd()<dt*5){m.dash=5+s.rnd()*3;m.spr=.13;const w=hilf?Math.atan2(q0.x-m.x,q0.z-m.z):Math.atan2(fx,fz)+(s.rnd()-.5)*.8;m.vx=Math.sin(w)*22;m.vz=Math.cos(w)*22;m.schutz=Math.max(m.schutz,.2);E(s,'sprung',{x0:m.x,z0:m.z,x1:m.x+Math.sin(w)*2.5,z1:m.z+Math.cos(w)*2.5,fremd:1})}m.sprung=m.spr>0;
 // Kommt der Bot seinem Ziel laenger nicht naeher, geht er kurz zur Seite und versucht es von dort neu
 if(ZO&&m.feld&&Q&&!m.dort){const c=m.feld[K.zelle(m.x,m.z)],key=m.fz?m.fz[0]+'/'+m.fz[1]:'';if(m.naK!==key||c<m.naB-.5){m.naK=key;m.naB=c;m.naT=0}else if((m.naT+=dt)>1.7){m.naT=Q.fest?0:.6;m.naN=(m.naN||0)+1;m.seitT=.45+s.rnd()*.35;const w=Math.atan2(gx,gz)+(m.naN%2?1.9:-1.9)+(s.rnd()-.5)*.9;m.seitX=Math.sin(w);m.seitZ=Math.cos(w);m.wp=null;m.wpT=0}}
 // Haengen geblieben? Neu planen
 if(l>.3&&!(Q?.art==='wache'&&m.dort)&&hyp(m.x-(m.ax??1e3),m.z-(m.az??1e3))<.25){if((m.hT=(m.hT||0)+dt)>1.6){m.hT=0;m.ziel=null;m.zT=0;if(ZO&&hyp(m.x-s.h.x,m.z-s.h.z)>8&&!Wa.sicht(s,m,s.h)){const[x,y]=K.ort(s,3,9,.4);if((m.fest_=(m.fest_||0)+1)>3){m.x=x;m.z=y;m.fest_=0}}}}else{m.hT=0;m.ax=m.x;m.az=m.z}
 koerper(s,m,dt);Wa.haltDrin(s,m);for(const p of s.drops||[])if(hyp(p.x-m.x,p.z-m.z)<1&&p.t<90){Wa.sammle?.(s,p,m)}
 // Waffe waehlen und zielen wie ein Mensch: Reaktionszeit, leichtes Zittern, Feuerstoesse
 const A=Wa.WAFFE[m.w.id];if(m.mag<1&&m.lad<=0){const j=m.l.findIndex((w,i)=>i!==m.wi_&&(w.id==='pistole'||w.mag+w.res>0));if(m.w.id!=='pistole'&&m.w.res<=0&&ZO)wechsel(m,Math.max(0,j));else if(dz_<3&&m.l[0].mag>0&&m.wi_>0)wechsel(m,0);else{m.lad=A.lade*tempoLade(m);if(nah>4)sag(s,m,'lade')}}
 else if(m.mag<Wa.magGr(m.w)*.4&&dz_>8&&m.lad<=0&&(m.w.res>0||m.w.id==='pistole'))m.lad=A.lade*tempoLade(m);
 if(ZO&&dz_>4&&m.lad<=0&&m.cd<=0){let i=-1,g=wert(m.w);m.l.forEach((w,j)=>{if(j!==m.wi_&&w.mag+w.res>0&&wert(w)>g){g=wert(w);i=j}});if(i>=0)wechsel(m,i)}
 if(z!==m.zE){m.zE=z;m.reak=.14+s.rnd()*.24*(1.4-m.mut)}m.reak-=dt;m.zitt=(m.zitt||0)+dt*(2+m.mut*2);const im=z&&dz_<A.w;m.zielt_=!!im;const soll=im?Math.atan2(z.x+(z.vx||0)*.05-m.x,z.z+(z.vz||0)*.05-m.z)+Math.sin(m.zitt)*.05*(1.3-m.mut):hyp(m.vx,m.vz)>.9?Math.atan2(m.vx,m.vz):Q?.art==='ecke'&&m.um!==undefined?m.um:m.blick;{const q=dreh(soll,m.blick),v_=Math.abs(q)<.015?0:clamp(q*(im?9:4),-(im?8:4),im?8:4);m.bv=(m.bv||0)+(v_-(m.bv||0))*Math.min(1,dt*18);m.blick+=m.bv*dt}
 // Granate: nur in einen Pulk, nie zwei Bots zugleich, und eine bleibt meist fuer den Notfall
 if(ZO){if(m.grR!==s.z.runde){m.grR=s.z.runde;m.gran=Math.min(2,m.gran+1)}
  if(m.gran>0&&(m.gT=(m.gT??10+s.rnd()*15)-dt)<=0&&!(s.botG>s.zeit)&&m.lad<=0){m.gT=.35;let bn=0,bz=null;for(const e of s.g){if(e.hp<=0||e.zust==='reiss'||!m.siehtN?.has(e.id))continue;const d=hyp(e.x-m.x,e.z-m.z);if(d<3.2||d>10)continue;let n=0;for(const o of s.g)if(o.hp>0&&hyp(o.x-e.x,o.z-e.z)<2.9)n+=o.art==='boss'?3:o.art==='zfett'||o.art==='zpanzer'?2:1;if(n>bn){bn=n;bz=e}}
   const not=nah>=5||m.hp<=2&&nah>2;if(bz&&bn>=(A_mis(s)?4:not?6:8)){m.gT=A_mis(s)?9:28+s.rnd()*20;s.botG=s.zeit+(A_mis(s)?4:18);m.gran--;const x=bz.x+(bz.vx||0)*.3,z_=bz.z+(bz.vz||0)*.3;s.wurf.push({x0:m.x,z0:m.z,x,z:z_,t:0,von:m});m.gLetzt=[(m.gLetzt?.[0]||0)+1,+x.toFixed(1),+z_.toFixed(1)];E(s,'botWurf',{x:m.x,z:m.z})}}}
 if(im&&m.reak<=0&&m.cd<=0&&m.lad<=0&&m.mag>0&&Math.abs(dreh(soll,m.blick))<.22&&Wa.sicht(s,m,z)){m.cd=A.t*(m.perk.doppel?1/1.45:1)*(s.macht?.tempo>0?1/1.6:1)/(1+.08*bk(m,'akku'))*(1+(A.t<.15&&m.mag%7===0?3:.12));if(!(s.macht?.endlos>0))m.mag--;m.n++;s.wer=m;m.wi=m.blick;Wa.feuer(s,m.x,m.z,m.blick,m.w,false,.04);
  const l=[z];if(A.durch||A.typ==='flamme')for(const e of s.g)if(e!==z&&e.hp>0&&l.length<=A.durch+Math.min(3,m.w.up)){const w=Math.atan2(e.x-m.x,e.z-m.z);if(Math.abs(dreh(w,m.blick))<.09&&hyp(e.x-m.x,e.z-m.z)<A.w)l.push(e)}
  if(ZO)Mo.treff(s,m.w,z,m);const g=s.geld,pu=s.punkte;for(const e of l){const hp=e.hp;schaden(s,e,(A.dmg*(A.n>1?A.n*.62:1)+(A.expl||0)*.6)*Mo.VF[m.w.up||0]*Wa.kraft(s)*(ZO?.62:.82)*(s.macht?.insta>0&&e.art!=='zfett'&&e.art!=='boss'?99:1),'koop');if(ZO){const g_=s.zeit-(m.vT??-9)>.24;if(g_)m.vT=s.zeit;verdiene(s,m,(g_?10:0)+(e.hp<=0&&hp>0?70:0));if(e.hp<=0)m.kills++}else if(e.hp<=0&&hp>0){m.kills=(m.kills||0)+1;m.verd=(m.verd||0)+(ARTEN[e.art]?.p||10)*mal(s)}}if(ZO){s.geld=g;s.punkte=pu}s.wer=null}
 if(!ZO||s.spl)entladen(s,m,dt,nah);if(ZO&&s.spl)aufstieg(s,m,dt);
 // Messer, wenn es eng wird
 if(ZO&&z&&dz_<1.35&&(m.meT=(m.meT||0)-dt)<=0){m.meT=.7;const hp=z.hp,g=s.geld,pu=s.punkte;E(s,'messer',{x:m.x,z:m.z,w:Math.atan2(z.x-m.x,z.z-m.z)});schaden(s,z,9+s.z.runde,'koop');s.geld=g;s.punkte=pu;m.mz[0]++;verdiene(s,m,10+(z.hp<=0&&hp>0?100:0))}
 if(ZO&&m.plI>0&&m.pz<3&&nah<2&&(m.plT+=dt)>1.6){m.plT=0;m.plI--;m.pz++}
 if(ZO&&nah>6&&m.hp<3)sag(s,m,'hilfe');void spieler;void k}
