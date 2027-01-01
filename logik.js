import*as Kr from'./krake.js?v=b0c9f8e0';import*as Fu from'./fund.js?v=b0c9f8e0';import*as Pr from'./prof.js?v=b0c9f8e0';
import{drin}from'./form.js?v=b0c9f8e0';import*as K_ from'./karte.js?v=b0c9f8e0';import*as See from'./see.js?v=b0c9f8e0';import*as Wg from'./wagen.js?v=b0c9f8e0';import*as We from'./welt.js?v=b0c9f8e0';
import*as Wa from'./waffen.js?v=b0c9f8e0';import*as Gr from'./greif.js?v=b0c9f8e0';import*as Sz from'./spezial.js?v=b0c9f8e0';import*as Bo from'./bosse.js?v=b0c9f8e0';import*as Pv from'./pvp.js?v=b0c9f8e0';import*as Da from'./damm.js?v=b0c9f8e0';import*as Ki from'./kits.js?v=b0c9f8e0';import*as Geh from'./geheim.js?v=b0c9f8e0';
// Kurzschluss: Spielregeln ohne Grafik. x nach rechts, z nach vorn (zum Spieler). Einheiten = Meter.
export const FELD={x:11,z:15};
export const SAEULEN=[[-5.6,-7.6],[5.6,-7.6],[-5.6,.4],[5.6,.4],[-5.6,8.4],[5.6,8.4]],SR=.62;
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
export const ARTEN={
 kriecher:{hp:1,r:.42,v:2.6,p:10,q:1},flitzer:{hp:1,r:.36,v:4.3,p:15,q:.97},werfer:{hp:2,r:.44,v:2.3,p:20,q:1},brocken:{hp:9,r:.58,v:2.35,p:50,q:1.32},swat:{hp:20,r:.66,v:2.6,p:90,q:1.42},box:{hp:4,r:.5,v:2.1,p:30,q:1},
 bombe:{hp:3,r:.46,v:3.6,p:30,q:1.08},laser:{hp:3,r:.42,v:2.1,p:40,q:1.04},boss:{hp:1250,r:1.25,v:2.1,p:1000,q:1},zombie:{hp:1,r:.42,v:2,p:50,q:1},zfett:{hp:1,r:.66,v:1.9,p:500,q:1.5},zkrabb:{hp:1,r:.36,v:3,p:60,q:.92},zspuck:{hp:1,r:.42,v:2,p:80,q:1.05},zknall:{hp:1,r:.5,v:2.5,p:70,q:1.15},zpanzer:{hp:1,r:.48,v:1.7,p:90,q:1.2},zschrei:{hp:1,r:.4,v:2.3,p:90,q:1.04},zgreif:{hp:1,r:.46,v:1.9,p:120,q:1.12},zspiegl:{hp:1,r:.46,v:2,p:140,q:1.12},zstrom:{hp:1,r:.44,v:2.3,p:120,q:1.06},zkleb:{hp:1,r:.54,v:1.6,p:120,q:1.18},zdieb:{hp:1,r:.40,v:3.7,p:150,q:.96},zpuppe:{hp:1,r:.44,v:2,p:200,q:1.24},zdeck:{hp:1,r:.42,v:2.9,p:130,q:1.0},zei:{hp:1,r:.42,v:0,p:60,q:1},zspalt:{hp:1,r:.48,v:2.1,p:110,q:1.14},zschat:{hp:1,r:.42,v:2.7,p:130,q:1.04},zheil:{hp:1,r:.44,v:2,p:150,q:1.06},zramm:{hp:1,r:.58,v:2,p:170,q:1.32},zmagn:{hp:1,r:.54,v:1.6,p:170,q:1.24},zweck:{hp:1,r:.46,v:2.5,p:140,q:1.08},ztent:{hp:1,r:1.15,v:0,p:150,q:1}};
// Zombie-Bosse: r Umfang, q Groesse, v Tempo, hp Faktor. sch = wann und wo sie verwundbar sind
export const ZBOSS={brecher:{r:1.5,q:3.25,v:1.9,hp:1.5},springer:{r:1.05,q:2.5,v:3.2,hp:1.05},mutter:{r:1.35,q:2.8,v:1.55,hp:1.2},speier:{r:1.2,q:2.75,v:1.8,hp:1.2},giftbauch:{r:1.55,q:3.0,v:1.65,hp:1.6}},ZBL=Object.keys(ZBOSS);/* nur auf der Sturmfeste */ZBOSS.krake={r:2.0,q:3.2,v:0,hp:1.5};
// Schwachstelle: mehr als 1 = Treffer sitzt, weniger = prallt teilweise ab. w = von wo geschossen wird
export function schwach(s,e,w=s.wer||s.h){const vorn=Math.cos(Math.atan2(w.x-e.x,w.z-e.z)-e.blick);
 if(e.art==='zpanzer'){/* gerade Nummer = Schildtraeger: Solange der Schild haelt, von hinten treffen. Ungerade = Ruestung: Mit jedem Teil, das abfaellt, geht mehr durch */const f=Math.max(0,Math.min(1,e.hp/(e.max||e.hp||1)));return Math.floor(e.id)%2===0?f>.45?vorn>.2?.35:vorn<-.2?2:1:1:Math.min(1.1,.45+.65*(1-f))}if(e.art==='zfett')return vorn<-.3?1.6:1;if(e.art==='ztent'||e.art==='boss'&&s.bossArt==='krake')return Kr.schwach(s,e,w);if(e.art!=='boss')return 1;
 if(ZBOSS[s.bossArt])return Bo.schwach(s,e,vorn);return e.zust==='benommen'?2:1}
export const MAXSTUFE=5,RAUCH=7;
// [Name, Beschreibung, was jede weitere Stufe bringt]
export const KARTEN={
 laser:['Laserblick','Schießt von selbst einen Laser durch alle Gegner in einer Linie.','Öfter, stärker, bis zu drei Strahlen'],
 platten:['Schallplatten','Wirft Platten, die zu dir zurückfliegen.','Mehr Platten, mehr Schaden'],
 raketen:['Raketen','Feuert zielsuchende Raketen ab.','Größere Salven'],
 bass:['Basskanone','Schickt eine Druckwelle in die Menge.','Breiter, härter, öfter'],
 drohne:['Drohne','Fliegt mit dir und schießt.','Schneller, bis zu drei Drohnen'],
 kette:['Kettenblitz','Deine Blitze springen auf mehr Gegner über.','Zwei weitere Ziele, mehr Reichweite'],
 fokus:['Tunnelblick','Fokus baut sich schneller auf und wirkt stärker.','Noch schneller, noch stärker'],
 welle:['Schockwelle','Jeder Blitzsprung endet mit einem Knall.','Größer und stärker'],
 kugel:['Kreiskugeln','Energiekugeln kreisen um dich.','Mehr Kugeln, mehr Schaden'],
 spur:['Funkenspur','Dein Sprung hinterlässt brennenden Strom.','Brennt länger und stärker'],
 echo:['Echo','Ein zweiter Blitz folgt deinem Sprung.','Breiter und stärker'],
 gewitter:['Gewitter','Blitze schlagen von selbst ein.','Viel öfter'],
 nebel:['Säurenebel','Giftiger Nebel um dich ätzt und bremst Gegner.','Größer und ätzender'],
 strobo:['Strobo-Schock','Lässt Gegner um dich regelmäßig erstarren.','Öfter und länger'],
 akku:['Schnelllader','Der Blitzsprung lädt deutlich schneller.','Lädt noch schneller, auf Stufe 3 ein Sprung mehr'],
 tempo:['Turnschuhe','Du läufst schneller und springst weiter.','Noch schneller, noch weiter'],
 magnet:['Magnet','Zieht Energiesplitter aus der Ferne an.','Zieht noch weiter und lädt die Überladung'],
 herz:['Notstrom','1 Leben mehr, und du bist wieder voll.','Noch 1 Leben, wieder voll']};
// Verwandlung: Waffe auf Stufe 5 plus passende Faehigkeit ergibt etwas voellig Neues
export const EVO={laser:['akku','Rotorlaser','Zwei Dauerlaser kreisen um dich und schneiden durch alles.'],platten:['tempo','Sägewerk','Riesige Sägeblätter ziehen Spiralen durch die Halle.'],raketen:['nebel','Flächenbrand','Doppelte Salven. Jeder Einschlag hinterlässt Feuer.'],bass:['welle','Subwoofer','Eine Druckwelle in alle Richtungen fegt die Tanzfläche leer.'],drohne:['kugel','Schwarm','Sechs Drohnen feuern ohne Pause.'],kette:['gewitter','Teslaspule','Blitze springen ununterbrochen von dir durch die Menge.']};
// Dauerhafte Verbesserungen aus dem Laden: [Name, Wirkung, Preise je Stufe]
export const LADEN={leben:['Zusatzleben','+1 Leben zum Start',[40,120,300]],schaden:['Überspannung','+12 % Schaden',[30,70,140,260,450]],tempo:['Neue Sohlen','+3 % Lauftempo',[30,80,180]],magnet:['Spulenkern','Splitter kommen von weiter her',[25,70,160]],start:['Vorglühen','Du startest mit einem Level-Up mehr',[60,200,420]],karte:['Vierte Karte','Bei jedem Level-Up eine Karte mehr zur Wahl',[250]],neu:['Neu mischen','Karten einmal je Runde neu ziehen',[50,130,280]],zweite:['Zweite Chance','Einmal je Runde wieder aufstehen',[350]]};
export const HELDEN={blitz:{name:'Blitz',text:'Ausgewogen. Startet mit Laserblick.',preis:0,waffe:'laser',farbe:'#5fd8ff'},klinge:{name:'Klinge',text:'Blitzsprung trifft doppelt so hart, dafür 1 Leben weniger.',preis:180,waffe:'kugel',farbe:'#ff3b52'},nova:{name:'Nova',text:'2 Leben mehr und Basskanone, läuft langsamer.',preis:320,waffe:'bass',farbe:'#b46bff'}};
export const PHASEN={blackout:['Blackout','Licht aus. Achte auf ihre Augen.'],tanzboden:['Heißer Boden','Leuchtende Platten schlagen gleich ein.'],gitter:['Lasergitter','Blitz dich durch die Laser hindurch.'],strobo:['Zeitlupe','Sie rucken nur im Takt vorwärts.']};
export const WAFFEN=['laser','platten','raketen','bass','drohne'];
export const CLUBS=['techno','dnb','electro','rap'];
// Wellen: [Art, Anzahl], max = gleichzeitig auf dem Platz
const WELLEN=[
 {max:12,g:[['kriecher',26]]},{max:14,g:[['kriecher',28],['flitzer',10],['box',2]]},{max:16,g:[['kriecher',30],['flitzer',10],['werfer',8],['box',4]]},
 {max:18,g:[['kriecher',30],['flitzer',14],['werfer',7],['brocken',3],['box',4],['bombe',5]]},{max:20,g:[['kriecher',34],['flitzer',16],['werfer',8],['brocken',5],['box',5],['bombe',7],['laser',3]]},{max:22,g:[['kriecher',40],['flitzer',20],['werfer',9],['brocken',6],['box',6],['bombe',8],['laser',4],['swat',3]]}];
export const WELLENZAHL=WELLEN.length;
export const AUTOS=[{x:-8.6,z:-3.6,rz:.4},{x:8.7,z:-3.9,rz:-.35},{x:0,z:-4.6,rz:.1},{x:-8.4,z:4.6,rz:2.7},{x:8.5,z:4.4,rz:.9},{x:.2,z:10.6,rz:.2}];
let ID=1;
export function neu(club='techno',rnd=Math.random,art='tour',{extra={},held='blitz',nacht=1,karte=0}={}){Wa.felder(art,karte);
  const s={rnd,club,art,karte,arena:art!=='zombie'&&karte>0?1:0,perlen:[],bossNr:0,extra,held,druck:.8,ruhe:0,bt:0,taktserie:0,evo:{},feuer:[],linien:[],fokus:0,konter:0,wx:0,wz:1,spot:null,spotNr:0,imLicht:false,auftrag:null,aufT:34,aufNr:0,s16:-1,neu16:true,koop:null,dmgOut:{},unten:0,feu:0,gitter:[],phase:null,phaseT:0,phaseAlt:'',phasen:30,marken:0,mk:0,mischen:extra.neu||0,zweite:extra.zweite||0,dmg:1+.12*(extra.schaden||0),bossArt:club,truhe:0,ereigT:26,zeit:0,nacht,xp:0,xpZiel:11,stufen:0,eigene:[],ringe:[],drohnen:[],uhr:{},welle:0,modus:'welle',warte:.6,h:{x:0,z:3,vx:0,vz:0,blick:0,hp:5,max:5,schutz:0,ladung:3,lade:0,zap:.5},geh:{x:0,z:0},sprung:null,letzterSprung:-9,
   g:[],schuss:[],spuren:[],echos:[],kugeln:[],gefahr:[],herzen:[],kippen:[],kippT:16,rauch:0,husten:0,autos:AUTOS.map(a=>({...a,t:0,zust:0})),f:{},combo:0,comboT:0,best:0,punkte:0,kills:0,energie:0,warteschlange:[],spawnT:0,wetter:1,karten:null,boss:null,ereig:[],licht:0};
  const H=HELDEN[held]||HELDEN.blitz;s.f[H.waffe]=1;s.h.max=s.h.hp=5+(extra.leben||0)+(held==='klinge'?-1:held==='nova'?2:0);s.truhe=extra.start||0;
  Wa.ausruesten(s);if(Wa.NEU(s)){s.welle=1;s.wmax=16;s.wgesamt=1;s.warte=.5}else if(art==='endlos'){s.xpZiel=6;s.welle=1;s.wmax=16;s.wgesamt=1;s.warte=.5}else welle(s,1);return s;
}
const NM_=()=>true;
// Aufhelfen: allein dauert es 6 Sekunden, jeder weitere Helfer macht es deutlich schneller (6 / 3,8 / 2,7 s)
export const HILFNAH=1.9,hilfTempo=n=>n<1?0:(1+.6*(n-1))/6,helfer=(s,q)=>{let n=0;if(q!==s.h&&!s.unten&&hyp(s.h.x-q.x,s.h.z-q.z)<HILFNAH)n+=Ki.helf(s);for(const m of Object.values(s.koop?.mit||{}))if(m!==q&&!m.unten&&!m.geist&&hyp(m.x-q.x,m.z-q.z)<HILFNAH)n+=m.fu?.[5]||1;return n};
export const stufe=(s,k)=>s.f[k]||0;
export const maxLadung=s=>3+(stufe(s,'akku')>2?1:0)+(stufe(s,'akku')>4?1:0);
// Naechster Held aus Sicht eines Gegners (im Koop mehrere)
const qualmt=(s,e)=>{if(s.rauch>0&&hyp(s.h.x-e.x,s.h.z-e.z)<3.2)return true;if(s.koop)for(const k in s.koop.mit){const m=s.koop.mit[k];if(m.rauch&&hyp(m.x-e.x,m.z-e.z)<3.2)return true}return false};
// Zombies teilen sich gerecht auf: Jeder bekommt der Reihe nach einen Spieler zugewiesen. Ab und zu (s.z.best) geht rund die Haelfte
// auf den, der in dieser Runde am besten ist. Wer direkt an jemandem vorbeilaeuft, greift trotzdem den Naechsten an.
export function zielVerteilt(s,e){const h=s.h;if(!s.koop){e.zF=null;return h}if((e.zkT-=1)<=0||!wach(s,e.zk)){const vor_=wach(s,e.zk)?e.zk:'';e.zkT=24+e.id%13;const l=lebende(s);if(!l.length){e.zk='';e.zF=null;return zielHeld(s,e)}let na='',nd=1e9;for(const k of l){const m=k===ICH(s)?h:s.koop.mit[k],d=hyp(e.x-m.x,e.z-m.z);if(d<nd){nd=d;na=k}}
  const b=s.z.best&&l.length>1?l.indexOf(s.z.best):-1,n=l.length,i=(e.id%46656)%(n+(b>=0?n:0)),k=i<n?l[i]:s.z.best,m=k===ICH(s)?h:s.koop.mit[k],d=hyp(e.x-m.x,e.z-m.z);/* Beim Ziel bleiben: gewechselt wird erst, wenn jemand deutlich naeher ist. Sonst dreht sich der Zombie zwischen zwei Spielern hin und her */const va=vor_&&(vor_===ICH(s)?h:s.koop.mit[vor_]),vd=va?hyp(e.x-va.x,e.z-va.z):1e9;e.zk=va&&vd<=nd+3.2&&(vd<9||vor_===k||e.zkF===vor_)?vor_:nd<2.6&&d>nd+1.5||d>nd+20?na:k;e.zkF=e.zk}
 e.zF=s.z.felder?.[e.zk]||null;return e.zk===ICH(s)?h:s.koop.mit[e.zk]||h}
const ICH=s=>s.ichId||'host',wach=(s,k)=>k&&!(s.vh?.[k]>s.zeit)&&(k===ICH(s)?!s.unten&&!Ki.versteckt(s)&&!(s.karten&&s.modus!=='wahl'):!!s.koop.mit[k]&&!s.koop.mit[k].unten&&!s.koop.mit[k].wl);
export const lebende=s=>{const l=[];if(wach(s,ICH(s)))l.push(ICH(s));if(s.koop)for(const k in s.koop.mit)if(wach(s,k))l.push(k);return l.sort()};
export function zielHeld(s,e){const h=s.h;if(!s.koop)return h;let b=s.unten||s.karten&&s.modus!=='wahl'?1e8:hyp(e.x-h.x,e.z-h.z),z=h;for(const k in s.koop.mit){const m=s.koop.mit[k];if(m.unten||m.wl)continue;const d=hyp(e.x-m.x,e.z-m.z);if(d<b){b=d;z=m}}return z}
export const spieler=s=>s.koop?1+Object.keys(s.koop.mit).length:1;
export const comboDauer=s=>Math.max(1.9,3.1-s.combo*.012);
export function E(s,art,o){s.ereig.push({art,...o})}
function mische(s,a){for(let i=a.length-1;i>0;i--){const j=Math.floor(s.rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function welle(s,n){
  s.welle=n;s.modus='welle';s.warte=.7;const w=WELLEN[n-1],k=1+(s.nacht-1)*.35;s.wmax=Math.min(46,Math.round(w.max*1.35*(1+(s.nacht-1)*.2)*(1+.25*(spieler(s)-1))));
  s.warteschlange=mische(s,w.g.flatMap(([a,z])=>Array(Math.round(z*k*1.15*(1+.45*(spieler(s)-1)))).fill(a)));s.wgesamt=s.warteschlange.length;
  for(const a of s.autos)if(a.zust===2){a.zust=0;a.t=0}
  E(s,'welle',{n});
}
export const frei=(x,z)=>!SAEULEN.some(p=>hyp(p[0]-x,p[1]-z)<1.2);
function randpunkt(s){for(let k=0;k<24;k++){const vor=hyp(s.geh.x,s.geh.z)>.3&&s.rnd()<.5,w=vor?Math.atan2(s.geh.z,s.geh.x)+(s.rnd()-.5)*1.5:s.rnd()*TAU,f=k<14?1:.8,x=clamp(s.h.x+Math.cos(w)*7.6*f,-FELD.x+.4,FELD.x-.4),z=clamp(s.h.z-1+Math.sin(w)*11*f,-FELD.z+.4,FELD.z-.4);if((Math.abs(x-s.h.x)>5.6*f||Math.abs(z-s.h.z)>7.5*f)&&frei(x,z))return[x,z]}return[s.h.x>0?-9:9,s.h.z>0?-13:13]}
const BOSSHP=430;
export const haerte=s=>1.7*(1+s.zeit/120+(s.zeit/210)**3)*(1+.6*(spieler(s)-1))*(1+.4*(s.nacht-1));
// Vorrat an Gegnern: Wer weg ist, wird nach ein paar Sekunden wiederverwendet. So entsteht beim Hereinkommen nichts Neues im Speicher
const VORRAT=[],leer=()=>({id:0,art:'',x:0,z:0,hp:0,max:0,r:0,q:0,vx:0,vz:0,blick:0,zust:'komm',t:0,alter:0,treff:0,kug:0,elite:0,mi:0,kurier:0,takt:0,dreh:1,ein:undefined,takt_:undefined,dtS:undefined,lauf:undefined,fT:0,skT:0,sieht:false,frei:false,wp:null,klemm:0,fx:undefined,fz:undefined,pause:0,eil:0,umweg:0,hirn:0,hirnK:0,gx_:undefined,gz_:undefined,zkF:'',brennt:0,starr:0,eis:0,w:0,versetzt:0,zk:'',zkT:0,zF:null,raus:0}),VOR=leer(),VK=Object.keys(VOR);
function hole(s){for(let i=0;i<VORRAT.length;i++){const e=VORRAT[i];if(Math.abs(s.zeit-e.raus)>4){VORRAT[i]=VORRAT[VORRAT.length-1];VORRAT.pop();for(const k in e)if(!(k in VOR))return leer();for(let j=0;j<VK.length;j++)e[VK[j]]=VOR[VK[j]];return e}}return leer()}
export function raeumAb(s){const g=s.g;let n=0;for(let i=0;i<g.length;i++){const e=g[i];if(e.hp>0){if(n!==i)g[n]=e;n++}else if(e.art!=='boss'&&VORRAT.length<64){e.raus=s.zeit;e.zF=null;VORRAT.push(e)}}g.length=n}
export function spawn(s,art,x,z){
  if(x===undefined)[x,z]=randpunkt(s);const A=ARTEN[art],hp=Wa.NEU(s)?10:s.art==='endlos'?Math.round(art==='boss'?BOSSHP*(1+s.bossNr*1.1+s.bossNr*s.bossNr*.5)*(1+.4*(s.nacht-1)):A.hp*haerte(s))*(1):art==='boss'?Math.round(A.hp*(1+(s.nacht-1)*.8)*(1+.6*(spieler(s)-1))):Math.max(A.hp,Math.round(A.hp*(1+(s.nacht-1)*.7+Math.max(0,s.welle-3)*.3)));
  const e=art==='boss'?leer():hole(s);e.id=ID++;e.art=art;e.x=x;e.z=z;e.hp=e.max=hp;e.r=A.r;e.q=A.q;e.takt=s.rnd()*6;e.dreh=s.rnd()<.5?-1:1;s.g.push(e);E(s,'spawn',{x,z});return e;
}
// Was die Karten anrichten. Im Zombie-Modus waechst es mit dem Leben der Zombies, zahlt aber kein Treffergeld
const KOENNEN=new Set(['laser','kette','bass','platte','platten','rakete','schuss','nebel','feuer','kugel','spur','echo','welle','gewitter','sprung']);
// Womit wurde getroffen? Fuer das Bild: hoechstens fuenfmal pro Sekunde je Zombie
export const trf=(s,e,k)=>{if(k&&s.art==='zombie'&&!((e.wkT||0)>s.zeit&&e.wkT<s.zeit+1)){e.wkT=s.zeit+.2;E(s,'trf',{x:e.x,z:e.z,id:e.id,k,g:e.art})}};
export function schaden(s,e,n,q=''){
  if(!(n===n)||!(e.hp===e.hp)){if(e.hp===e.hp)return false;e.hp=1}
  if(e.hp<=0||e.alter<.25&&e.art!=='boss')return false;/* Diener der Hirnfaeule gehoeren zum Team: Kugeln, Granaten und Messer tun ihnen nichts */if(e.hirn>0&&!s.stumm&&!s.intern&&q!=='tod'&&n<9e4)return false;if(e.art==='boss'){if(s.warte>0)return false}if(s.art==='zombie'&&!s.intern&&q!=='tod')trf(s,e,q==='messer'?s.perk?.klinge&&'p_klinge':s.qu==='c'||q==='feld'&&!s.qu?s.kit?.c:s.qu);let kr=0;if(!s.roh&&n<9e3&&q!=='tod'){const f=schwach(s,e)*(Sz.IST.has(e.art)?Sz.panzer(s,e,Math.cos(Math.atan2(s.h.x-e.x,s.h.z-e.z)-e.blick),q):1);n*=f;if(f>1.5)kr=1;if(e.pupT>s.zeit)n*=.55;if(e.magT>s.zeit&&q==='kugelw'&&!s.roh&&!s.intern)n=Sz.magnet(s,e,n);if(f<.2&&e.art==='zspiegl'&&!s.roh&&!s.stumm&&!s.intern&&q!=='koop')Sz.zurueck(s,e)}if(!s.roh)n*=s.dmg*1.15;if(s.spl&&KOENNEN.has(q)&&!s.roh&&!s.intern)n*=Wa.zHP(Math.max(1,s.z.runde))*KOEN;if(q==='kugelw'&&!s.stumm&&!s.roh&&s.rnd()<.1+Ki.krit(s)+(s.hv?Da.wKrit(s):0)){n*=1.75;kr=1}
  if(e.art==='swat'&&q!=='sprung'&&q!=='ult'&&Math.cos(Math.atan2(s.h.x-e.x,s.h.z-e.z)-e.blick)>.35)n*=.35;
  if(s.szl&&!s.roh&&!s.intern&&q!=='koop'&&q!=='tod'&&n<9e3&&s.szl.length<60)s.szl.push([e.id,e.x,e.z,n,kr,e.art==='boss'?2.6:1.9,e,s.helf?1:0]);(s.letzt??={});
  if(s.koop?.rolle==='gast'&&!s.intern){if(e.art==='boss'&&q!=='tod')s.bossIch=1;if(q!=='tod'){s.lqT=e.lq=s.bummW?'kugelw':q;e.lqu=s.qu||''}if(q!=='tod')s.dmgOut[e.id]=(s.dmgOut[e.id]||0)+n;if(s.art==='zombie'){if(!s.stumm&&!(s.spl&&KOENNEN.has(q)))Wa.treffGeld(s,e);}s.letzt[e.id]=s.zeit;e.treff=.14;const a=Math.atan2(e.x-s.h.x,e.z-s.h.z);if(!dick(e)&&e.art!=='boss'){e.vx+=Math.sin(a)*2;e.vz+=Math.cos(a)*2}s.energie=Math.min(100,s.energie+.12);E(s,'treffer',{x:e.x,z:e.z,g:e.art,id:e.id,helf:s.helf?1:0,q});return true}
  if(e.art==='boss'&&!s.intern&&q!=='koop')s.bossIch=1;e.hp-=n;e.treff=.14;if(e.hp<.05)e.hp=0;const a=Math.atan2(e.x-s.h.x,e.z-s.h.z),k=e.art==='boss'?0:q==='kugelw'?(dick(e)?.15:.8):e.art==='brocken'||e.art==='swat'?1.2:3.4;if(s.art==='zombie'&&!s.intern&&!s.stumm&&q!=='koop'&&!(s.spl&&KOENNEN.has(q)))Wa.treffGeld(s,e);e.vx+=Math.sin(a)*k;e.vz+=Math.cos(a)*k;
  if(e.hp>0){E(s,'treffer',{x:e.x,z:e.z,g:e.art,id:e.id,helf:s.helf?1:0,q});return true}
  const A=ARTEN[e.art],meins=s.intern?s.zeit-(s.letzt[e.id]??-9)<1.2:q!=='koop';if(meins)s.ek=(s.ek||0)+1;if(s.art==='zombie'){Wa.gefallen(s,e);if(s.spl)perle(s,e.x,e.z,e.art==='boss'?30:e.art==='zfett'?6:e.art==='zpanzer'||e.art==='zschrei'?3:1.6);const mein=s.intern?s.zeit-(s.letzt[e.id]??-9)<1.2:q!=='koop';if(e.art==='boss'){s.boss=null;s.schuss=[];s.gefahr=[];s.ringe=[];s.marken+=20;E(s,'bossTot',{x:e.x,z:e.z,weiter:1})}if(mein){s.kills++;Wa.zTod(s,e,s.intern?e.lq||q:q,s.intern?e.lqu:s.qu);E(s,'erf',{k:'tot',g:e.art,q:s.bummW?'kugelw':q||s.lqT||'',w:Wa.aktiv(s).id,up:Wa.aktiv(s).up||0,x:e.x,z:e.z,u:(s.intern?e.lqu:s.qu)||'',m:Wa.aktiv(s).mods||[]});s.mk+=s.horde?.1:1;if(s.mk>=20){s.mk=0;s.marken++}}s.combo++;s.comboT=comboDauer(s);s.best=Math.max(s.best,s.combo);E(s,'tod',{helf:s.helf?1:0,x:e.x,z:e.z,g:e.art,q,combo:0,r:e.r,id:e.id,ich:mein?1:0});if(Sz.IST.has(e.art))Sz.tod(s,e);if(e.art==='ztent'||e.art==='boss'&&s.bossArt==='krake')Kr.tod(s,e);return true}
  s.kills++;perle(s,e.x,e.z,e.art==='brocken'||e.art==='swat'?4:(e.elite?12:0)+1.6*(e.art==='box'||e.art==='werfer'||e.art==='laser'||e.art==='bombe'?2:1));if(e.elite){s.marken+=3;E(s,'marke',{x:e.x,z:e.z,n:3})}if(e.art==='bombe')s.linien.push({art:'zuend',x:e.x,z:e.z,t:.16});s.mk+=1;if(s.mk>=45){s.mk=0;s.marken++}s.combo++;s.comboT=comboDauer(s);s.best=Math.max(s.best,s.combo);s.punkte+=A.p*mal(s);if(meins)s.ep=(s.ep||0)+A.p*mal(s);s.energie=Math.min(100,s.energie+(e.art==='brocken'||e.art==='swat'?5:1.6)*(s.art==='endlos'?.9:1)*(s.imLicht?1.8:1));if(s.energie>=100&&!s.voll){s.voll=1;E(s,'bereit')}
  E(s,'tod',{helf:s.helf?1:0,x:e.x,z:e.z,g:e.art,q,combo:s.combo,r:e.r,id:e.id});
  if(e.art!=='boss'&&s.rnd()<(e.art==='brocken'?.3:s.art==='endlos'?.0035:.018)&&s.h.hp<s.h.max&&s.herzen.length<2)s.herzen.push({x:e.x,z:e.z,t:0});
  if(e.art==='boss'&&s.art==='endlos'){s.boss=null;s.bossNr++;s.truhe+=3;s.marken+=15+s.bossNr*8;s.schuss=[];s.gefahr=[];s.ringe=[];s.punkte+=1000*s.bossNr;s.herzen.push({x:e.x,z:e.z,t:0});for(let i=0;i<14;i++){const w=i/14*TAU;perle(s,clamp(e.x+Math.sin(w)*1.6,-FELD.x,FELD.x),clamp(e.z+Math.cos(w)*1.6,-FELD.z,FELD.z),2)}
    for(const g of [...s.g])if(g!==e&&g.hp>0&&hyp(g.x-e.x,g.z-e.z)<7){g.hp=0;s.kills++;perle(s,g.x,g.z,1);E(s,'tod',{helf:s.helf?1:0,x:g.x,z:g.z,g:g.art,q:'',combo:s.combo,r:g.r,id:g.id})}E(s,'bossTot',{x:e.x,z:e.z,weiter:1})}
  else if(e.art==='boss'){s.boss=null;s.modus='sieg';s.warte=3.2;s.schuss=[];s.gefahr=[];s.punkte+=1000*s.nacht;for(const g of s.g)if(g!==e&&g.hp>0){g.hp=0;E(s,'tod',{helf:s.helf?1:0,x:g.x,z:g.z,g:g.art,q:'',combo:s.combo,r:g.r,id:g.id})}s.licht=1;E(s,'bossTot',{x:e.x,z:e.z})}
  return true;
}
export const mal=s=>Math.min(s.art==='endlos'?10:99,1+Math.floor(s.combo/10));
function perle(s,x,z,v){/* Jeder Bot sammelt seine eigenen Splitter (bots.js aufstieg) */if(s.spl&&s.bots)for(const k in s.bots){const l=s.bots[k].spq??=[];if(l.length>60)l[Math.floor(s.rnd()*60)][2]+=v;else l.push([x,z,v])}if(s.perlen.length>60){s.perlen[Math.floor(s.rnd()*60)].v+=v;return}s.perlen.push({x:x+(s.rnd()-.5)*.5,z:z+(s.rnd()-.5)*.5,v,t:0,an:0})}
// Endlos: der Laden wird immer voller. Alle halbe Minute passiert etwas, alle zwei Minuten kommt ein Boss.
export const MAXGEGNER=58,BOSSTAKT=105,ZIELZEIT=300;
const EREIG=['moshpit','ansturm','security','bomben','flaschen','schuetzen'];
function endlos(s,dt){
  if(s.koop?.rolle==='gast'){s.ruhe+=dt;phasen(s,dt);return}
  const T=s.zeit,n1=s.nacht-1;s.ruhe+=dt;
  // Wer lange nicht getroffen wird, bekommt mehr Druck. Nach einem Treffer laesst er kurz nach.
  s.druck=Math.min(2.4,s.druck+dt*(.0075+.0012*n1)*(s.ruhe>8?1:.3));const D=s.druck;
  const ziel=Math.min(MAXGEGNER,(9+T*.115+n1*3)*D*(1+.6*(spieler(s)-1)))*(s.boss?.5:1);s.wmax=ziel;s.licht=Math.min(1,T/240);
  if(!s.geschafft&&T>=ZIELZEIT){s.geschafft=1;s.marken+=30+15*s.nacht;E(s,'geschafft',{x:s.h.x,z:s.h.z})}
  phasen(s,dt);buehne(s,dt);if(s.warte>0)return;
  if((s.spawnT-=dt)<=0&&s.g.length<ziel){const voll=s.g.length/ziel,m=voll<.4?5:voll<.75?3:1;
    for(let i=0;i<m;i++){const g=[['kriecher',10],['flitzer',T>14?1.6+T/50:0],['werfer',T>30?1+T/170:0],['box',T>45?.9+T/240:0],['bombe',T>60?.9+T/200:0],['brocken',T>80?.8+T/220:0],['laser',T>100?.6+T/320:0],['swat',T>150?.4+T/380:0]];let q=s.rnd()*g.reduce((a,b)=>a+b[1],0),art='kriecher';for(const[a,w]of g)if((q-=w)<=0){art=a;break}
      const e=spawn(s,art);if(T>40&&(art==='kriecher'||art==='flitzer')&&s.rnd()<.012+T/20000){e.elite=1;e.q*=1.38;e.r*=1.3;e.hp=e.max=Math.round(e.hp*9+4)}}
    s.spawnT=Math.max(.10,.42-T*.0012)/D}
  if(!s.boss&&(s.ereigT-=dt)<=0){s.ereigT=26;const n=s.ereigNr=(s.ereigNr??-1)+1,a=EREIG[n%6],k=Math.min(4,Math.floor(T/75)),h=s.h;E(s,'ereignis',{name:a});
    if(a==='moshpit'){const m=13+k*3;for(let i=0;i<m;i++){const w=i/m*TAU,x=h.x+Math.sin(w)*5.4,z=h.z+Math.cos(w)*5.4;if(Math.abs(x)<FELD.x&&Math.abs(z)<FELD.z&&frei(x,z))spawn(s,'kriecher',x,z)}}
    if(a==='ansturm'){const v=h.x>0?-1:1;for(let i=0;i<8+k*3;i++)spawn(s,'flitzer',clamp(h.x+v*(7+s.rnd()*3),-FELD.x+.3,FELD.x-.3),clamp(h.z+(s.rnd()-.5)*9,-FELD.z+.3,FELD.z-.3))}
    if(a==='security')for(let i=0;i<3+k;i++)spawn(s,k>0&&i%2?'swat':'brocken');
    if(a==='bomben')for(let i=0;i<4+k;i++)spawn(s,'bombe');
    if(a==='flaschen')for(let i=0;i<4+k;i++)spawn(s,'werfer');
    if(a==='schuetzen')for(let i=0;i<3+k;i++)spawn(s,'laser')}
  if(!s.boss&&T>BOSSTAKT*(s.bossNr+1)){s.phase=null;s.gitter=[];s.phasen=Math.max(s.phasen,14);s.bossArt=CLUBS[(CLUBS.indexOf(s.club)+s.bossNr)%4];s.warte=1.6;const[x,z]=[clamp(s.h.x,-7,7),s.h.z>-4?s.h.z-6.5:s.h.z+6.5];s.boss=spawn(s,'boss',x,clamp(z,-12,12));E(s,'boss',{x:s.boss.x,z:s.boss.z})}
}
// Der Scheinwerfer wandert durch die Halle. Wer in ihm kaempft, laedt schneller und bekommt mehr.
export const AUFTRAG={amps:['Verstärker an!','Stell dich nacheinander an die drei Lichtsäulen.'],kurier:['Schnapp den Kurier!','Er trägt Marken und haut gleich ab.'],halten:['Halt die Fläche!','Bleib im Kreis, bis er voll ist.'],zhalten:['Funkspruch absetzen!','Leg den Hebel um und halt die Stellung, bis der Balken voll ist.'],zschutz:['Beschütz die Anlage!','Sie darf nicht kaputtgehen, bis die Zeit um ist.'],zrepa:['Reparier die Sicherungen!','Such neue Sicherungen und bau sie in die gelben Kästen ein.'],zod:['Bau den Overdrive zusammen!','Such drei Teile, bau sie ein und fahr die Maschine hoch.'],zgen:['Bring den Generator zum Laufen!','Such Kanister, füll den Tank, wirf ihn an und halt die Stellung.'],zsammel:['Batterien für den Notstrom!','Sammel drei Batterien ein und setz sie in den gelben Kasten.'],zjagd:['Jagd!','Schalte den markierten Brocken aus, bevor die Zeit um ist.'],
 zliefer:['Munition holen!','Bring die Munitionskisten zur Lichtsäule. Danach sind alle Waffen vom Team wieder voll.'],zstrom:['Strom einschalten!','Ohne Strom gehen keine Automaten und Stromtüren.'],zsperr:['Räum die Sperrzone!','Es zählen nur Zombies, die im Kreis fallen.'],zboeller:['Jag sie in die Luft!','Triff Zombies mit Granaten oder Minen. Du hast drei extra.'],zmesser:['Nur mit dem Messer!','Geh nah ran und stich zu.'],zbrett:['Alles vernageln!','Flickt zusammen die Fenster und Löcher.'],zsauber:['Nicht erwischen lassen!','20 Sekunden lang darf keiner getroffen werden.'],zlauf:['Strom durchschalten!','Leg die markierten Schalter der Reihe nach um.'],zkarre:['Schieb den Wagen!','Er rollt nur, wenn jemand danebensteht.'],
 kdoppel:['Zwei Schalter, gleichzeitig!','Legt beide Hebel innerhalb von fünf Sekunden um.'],kalle:['Alle auf Position!','Stellt euch zugleich auf die Druckplatten neben der Tür.'],kteil:['Teilt euch auf!','Haltet beide Bereiche.'],kschwer:['Barrikade bauen!','Schiebt die Bassbox zu zweit vors Fenster. Dort kommt dann vier Runden lang keiner mehr rein.'],kkreis:['Bleibt im Lichtkegel!','Er wandert. Alle müssen drin sein.'],kkette:['Bildet eine Kette!','Steht so, dass der Strom von Kasten zu Kasten springt.']};
export const platz=(s,a,b)=>{if(s.art==='zombie')return Wa.ort(s,a,b+3);for(let i=0;i<30;i++){const w=s.rnd()*TAU,d=a+s.rnd()*(b-a),x=clamp(s.h.x+Math.sin(w)*d,-9.5,9.5),z=clamp(s.h.z+Math.cos(w)*d,-13,13);if(frei(x,z)&&(!s.arena||K_.KANTE.every(([a,b,d])=>x*a+z*b<d-1))&&!s.autos.some(q=>hyp(q.x-x,q.z-z)<2)&&hyp(x-s.h.x,z-s.h.z)>a*.7)return[x,z]}return[0,4]};
function buehne(s,dt){const h=s.h,T=s.zeit;
  if(!s.spot||(s.spot.t-=dt)<=0){const[x,z]=platz(s,s.spot?4:2.5,s.spot?7.5:4);s.spot={x:s.spot?.zx??x,z:s.spot?.zz??z,zx:x,zz:z,t:15};if(s.spotNr++===0){s.spot.x=x;s.spot.z=z}}
  const p=s.spot,k=Math.min(1,dt*1.1);p.x+=(p.zx-p.x)*k;p.z+=(p.zz-p.z)*k;
  const A=s.auftrag;if(!A){if((s.aufT-=dt)<=0&&!s.boss&&!s.phase){const l=['amps','halten','kurier'],a=l[s.aufNr++%3];s.auftrag={art:a,t:a==='kurier'?24:32,d:a==='kurier'?24:32,p:[],id:0};if(a==='amps')for(let i=0;i<3;i++){const[x,z]=platz(s,4+i*1.5,8+i);s.auftrag.p.push({x,z,f:0})}if(a==='halten'){const[x,z]=platz(s,4,7);s.auftrag.p.push({x,z,f:0})}if(a==='kurier'){const e=spawn(s,'flitzer');e.elite=1;e.kurier=1;e.q*=1.2;e.hp=e.max=Math.round(16*haerte(s));s.auftrag.id=e.id}E(s,'auftrag',{name:a})}return}
  A.t-=dt;let fertig=false;const alle=[h,...(s.koop?Object.values(s.koop.mit):[])];
  if(A.art==='kurier')fertig=!s.g.some(e=>e.id===A.id);
  else for(const q of A.p){const da=q.f<1&&alle.some(m=>!m.unten&&hyp(m.x-q.x,m.z-q.z)<(A.art==='halten'?2.6:1.3)),v=q.f;q.f=clamp(q.f+(da?dt/(A.art==='halten'?9:1.5):A.art==='halten'&&q.f<1?-dt*.05:0),0,1);if(v<1&&q.f>=1)E(s,'punkt',{x:q.x,z:q.z})}
  if(A.p.length&&A.p.every(q=>q.f>=1))fertig=true;
  if(fertig){s.auftrag=null;s.aufT=30;lohn(s)}else if(A.t<=0){s.g=s.g.filter(e=>e.id!==A.id);s.auftrag=null;s.aufT=24;E(s,'verpasst',{})}}
export function lohn(s,gut){if(s.art==='zombie')return Wa.zLohn(s,gut);if(s.koop?.rolle==='host')s.lohnNr=(s.lohnNr||0)+1;s.truhe++;s.marken+=8;s.h.hp=Math.min(s.h.max,s.h.hp+1);E(s,'geschafftA',{x:s.h.x,z:s.h.z})}
// So lange bleibt die Auswahl online offen, danach entscheidet der Zufall
export const WAHLT=8;
// Schaden der Faehigkeiten in Zombies, als Anteil am Leben eines Zombies. Bei .3 raeumten sie die Karte allein leer.
export const KOEN=.045;
// Koop: am Boden liegende Mitspieler aufhelfen
function helfen(s,dt){const h=s.h;if(s.karten){h.schutz=Math.max(h.schutz,.5);if((s.wahlT-=dt)<=0)waehle(s,s.karten[Math.floor(Math.random()*s.karten.length)])}
  if(s.unten){const nh=helfer(s,h),nah=nh>0;s.hilfe=s.geist?0:clamp((s.hilfe||0)+(nah?dt*hilfTempo(nh):-dt*.15),0,1);if(s.art==='zombie'&&!s.geist)Wa.blute(s,dt,nah);if(s.hilfe>=1){s.blut=s.pkT=undefined;s.unten=0;s.hilfe=0;h.hp=Math.min(h.max,3);h.schutz=2;Ki.auf(s);E(s,'auf',{x:h.x,z:h.z})}else if(s.koop.rolle!=='gast'&&!Object.values(s.koop.mit).some(m=>!m.unten)){s.modus='tot';s.warte=1.3;E(s,'ende',{x:h.x,z:h.z})}}}
// Schnappschuss fuer Mitspieler: kurz genug fuer 10 Sendungen pro Sekunde
const Z36=(n,l)=>Math.max(0,Math.min(36**l-1,Math.round(n))).toString(36).padStart(l,'0'),AL=Object.keys(ARTEN),ZL=['komm','hol','ziel','pump','zuend','zielt','schlag','sturm','salve','bass','ruf','benommen','reiss','klett','steigt','faellt','spring','tanz','schau'];
export function packe(s){const g=s.g.filter(e=>e.hp>0).map(e=>Z36(e.id%46656,3)+Z36(AL.indexOf(e.art),1)+Z36((e.x+60)*50,3)+Z36((e.z+60)*50,3)+Z36(Math.ceil(e.hp*10),4)+Z36(Math.max(0,ZL.indexOf(e.zust))+(e.hirn>0&&ZL.indexOf(e.zust)<17?19:0),1)+Z36(Math.min(640,Math.max(0,e.t)*20)+(e.mi||e.elite?648:0),2)).join('');
  return{t:+s.zeit.toFixed(2),g,b:s.boss?[s.boss.id%46656,Math.round(s.boss.max),s.bossArt,+Math.max(0,s.warte).toFixed(1)]:0,p:s.phase?[s.phase,+s.phaseT.toFixed(1)]:0,h:s.heiss?[...s.heiss].join(''):0,q:s.gitter.map(g=>[g.a,+g.p.toFixed(1),+g.v.toFixed(1)]),s:s.spot?[+s.spot.x.toFixed(1),+s.spot.z.toFixed(1)]:0,a:s.auftrag?[s.auftrag.art,+s.auftrag.t.toFixed(1),s.auftrag.id%46656,s.auftrag.p.map(q=>q.k?[+q.x.toFixed(1),+q.z.toFixed(1),+q.f.toFixed(2),q.k,q.w||'']:[+q.x.toFixed(1),+q.z.toFixed(1),+q.f.toFixed(2)]),s.auftrag.n||0,s.auftrag.z||0,s.auftrag.pf||0,s.auftrag.zo||0]:0,n:s.bossNr,l:s.lohnNr||0,lg:s.lohnGut||0,z:s.z?[s.z.runde,s.z.rest,s.z.ges,+Math.max(0,s.z.pause).toFixed(1),s.z.tuer,s.z.strom,s.z.bretter.join(''),s.z.wild,s.z.dn||0,(s.z.zu||[]).map(q=>q[0]),s.z.best||'',s.z.ki??0,s.z.ku||0,s.z.kt||9,(s.z.sn||0)*2+(s.z.sl?.length?0:1),s.z.od||0,s.z.fund||0]:0,d:s.pv?Pv.sende(s):s.d?[s.d.nr,s.d.st,s.d.ende||0]:0,m:s.modus==='tot'?1:0,...(s.gh?{y:Geh.packe(s)}:{}),...(s.z&&!s.pv?Gr.packe(s):{}),...(s.db?{dm:Da.packe(s)}:{}),...(s.wg&&(s.wgP=((s.wgP||0)+1)%9)===1?{wg:Wg.stand(s)}:{}),...(s.we&&s.wgP%4===2?{we:We.packe(s)}:{}),...(s.art==='tour'?{w:[s.welle,TM.indexOf(s.modus==='wahl'?s.vorher:s.modus),s.warteschlange.length,s.nacht,CLUBS.indexOf(s.club),s.wgesamt||1]}:{})}}
const TM=['welle','pause','boss','sieg'];
// Tour online: Der Gastgeber fuehrt Wellen, Boss und Club, der Gast zieht nach
function tourGast(s,w){const[n,m,rest,nacht,c,ges]=w.map(q=>+q||0),neu=TM[m]||'welle',cl=CLUBS[c]||s.club;if(nacht>s.nacht){while(s.nacht<nacht-1)s.nacht++;naechsterClub(s,cl);E(s,'neuerClub',{})}s.warteschlange=Array(clamp(rest,0,900)).fill('kriecher');s.wgesamt=Math.max(1,ges);if(n>s.welle&&n<=WELLEN.length){s.welle=n;E(s,'welle',{n})}
  if(neu!==s.modus&&s.modus!=='tot'){if(neu==='pause'&&s.modus==='welle'){s.h.hp=Math.min(s.h.max,s.h.hp+1);s.schuss=[];s.gefahr=[];s.licht=s.welle/(WELLEN.length+1);E(s,'welleFertig',{n:s.welle})}if(neu==='sieg'){s.warte=3.2;s.licht=1;s.schuss=[];s.gefahr=[];s.karten=null}s.modus=neu}}
export function entpacke(s,o){if(typeof o?.g!=='string'||o.g.length>3400)return;const z=(a,b)=>parseInt(o.g.slice(a,b),36)||0,da=new Set();s.zeit+=Math.abs(o.t-s.zeit)>1.5?o.t-s.zeit:(o.t-s.zeit)*.1;s.intern=1;
  if(s.z&&Array.isArray(o.z)){const n=Math.min(999,+o.z[0]||0);if(n>s.z.runde){s.z.runde=n;E(s,'runde',{n})}if(+o.z[3]>0&&!(s.z.pause>0)&&n){E(s,'rundeEnde',{n});Wa.rundeLohn(s,n)}{const q=+o.z[14]||0;if(s.z.sq!==undefined&&(q>>1)>(s.z.sq>>1))E(s,'schub',{l:q&1});s.z.sq=q}s.z.fund=(s.z.fund||0)|(+o.z[16]||0);s.z.rest=+o.z[1]||0;s.z.ges=+o.z[2]||1;s.z.pause=+o.z[3]||0;for(let i=0,m=o.z[4]&~s.z.tuer;i<Wa.tuerZahl();i++)if(m>>i&1)Wa.oeffne(s,i);if(o.z[5])Wa.stromAn(s);if(o.z[15]&&!s.z.od){s.z.od=1;if(s.zeit>2)E(s,'odFertig',{x:s.auftrag?.p[0]?.x??s.h.x,z:s.auftrag?.p[0]?.z??s.h.z})}if(typeof o.z[6]==='string'&&o.z[6].length===s.z.bretter.length)for(let i=0;i<s.z.bretter.length;i++){const n=clamp(+o.z[6][i]||0,0,5);if(n<s.z.bretter[i]){const q=K_.EIN[i];if(q)E(s,'brett',{x:q.x,z:q.z})}s.z.bretter[i]=n}if(o.z[7]&&!s.z.wild)E(s,'wild',{});s.z.wild=o.z[7]?1:0;{const b=typeof o.z[10]==='string'?o.z[10].slice(0,40):'';if(b&&b!==s.z.best)E(s,'jagd',{k:b});s.z.best=b}if(typeof o.z[11]==='number'){const n=Math.max(-1,Math.min(20,o.z[11]|0)),a=s.z.ki;s.z.ku=+o.z[12]||0;s.z.kt=+o.z[13]||9;if(!s.z.kiS){s.z.kiS=1;s.z.ki=n}else if(n!==a){s.z.ki=n;if(a>=0){s.z.kalt=a;Wa.kisteWeg(s,a)}if(n>=0)Wa.kisteNeu(s,n)}}s.z.zu=Array.isArray(o.z[9])?o.z[9].slice(0,8).map(q=>[q|0,999]):[];if(Array.isArray(o.z[8])){const[n,i]=o.z[8];if(s.z.dnS===undefined)s.z.dnS=+n||0;else if(+n>s.z.dnS){s.z.dnS=+n;Wa.dingFern(s,+i|0)}}}
  if(s.pv&&Array.isArray(o.d))Pv.lies(s,o.d);else if(s.d&&Array.isArray(o.d)&&o.d[1]&&typeof o.d[1]==='object'){const n=+o.d[0]||0,st={};for(const k of Object.keys(o.d[1]).slice(0,5))st[k.slice(0,12)]=clamp(+o.d[1][k]||0,0,99);for(const k in st)if(st[k]>(s.d.st[k]||0)&&s.d.nr)E(s,'punkt_',{k});s.d.st=st;if(n>s.d.nr)Wa.neueRunde(s,n,Wa.platzNr(Object.keys(st),s.ichId,n));if(o.d[2])s.d.ende=String(o.d[2]).slice(0,12)}
  for(let i=0;i+17<=o.g.length;i+=17){const id=z(i,i+3),ar=z(i+3,i+4),art=AL[ar]||'kriecher',x=z(i+4,i+7)/50-60,zz=z(i+7,i+10)/50-60,hp=z(i+10,i+14)/10,zuR=z(i+14,i+15),hi_=zuR>18,zu=ZL[zuR%19]||'komm',tm_=z(i+15,i+17),mi_=tm_>=648?1:0,t=(tm_-mi_*648)/20;da.add(id);let e=s.g.find(q=>q.id===id);if(e)e.hirn=hi_?5:0;if(!e){e=spawn(s,art,x,zz);e.id=id;e.mi=mi_;e.elite=mi_&&ar<9?1:0;if(e.elite)e.mi=0;if(e.elite){e.q*=1.38;e.r*=1.3}e.max=hp;if(art==='boss'){s.boss=e;s.bossArt=CLUBS.includes(o.b?.[2])||ZBOSS[o.b?.[2]]?o.b[2]:s.bossArt;if(ZBOSS[s.bossArt])e.r=ZBOSS[s.bossArt].r;s.warte=+o.b?.[3]||0;E(s,'boss',{x,z:zz})}}
    const d=hyp(e.x-x,e.z-zz);if(!(d<=2.5)){e.x=x;e.z=zz;e.kx=e.kz=0}else{e.kx=(x-e.x)*.4;e.kz=(zz-e.z)*.4}e.hp=hp;if(art==='boss'&&o.b)e.max=+o.b[1]||hp;if(e.zust!==zu&&(zu!=='komm'||e.t<=0)){if(art==='boss'&&s.art==='zombie'&&ANGRIFF[s.bossArt]?.includes(zu)&&e.zust!==zu)bossAngriff(s,e,zielHeld(s,e),zu,e.wut||0,1);e.zust=zu;e.t=t;if(zu==='zielt')e.w=e.blick}}
  for(const e of [...s.g])if(!da.has(e.id)&&e.alter>.3){const b=e.art==='boss',k=s.modus;schaden(s,e,1e9,'tod');if(b)s.modus=k;e.hp=0}s.g=s.g.filter(e=>e.hp>0);s.intern=0;
  if(s.art==='tour'&&Array.isArray(o.w))tourGast(s,o.w);if(s.art==='zombie'&&o.y)Geh.entpacke(s,o.y);if(s.art==='zombie'&&!s.pv)Gr.entpacke(s,o.gf);if(s.db&&o.dm)Da.entpacke(s,o.dm);if(o.wg)Wg.standRein(s,o.wg);if(s.we&&o.we)We.entpacke(s,o.we);
  if(o.p&&PHASEN[o.p[0]]){if(s.phase!==o.p[0]){s.phase=o.p[0];E(s,'phase',{name:o.p[0]})}s.phaseT=+o.p[1]||1}else if(s.phase){s.phase=null;s.heiss=null}
  if(typeof o.h==='string'&&o.h.length===KX*KZ){if(!s.heiss)s.heiss=new Uint8Array(KX*KZ);for(let i=0;i<KX*KZ;i++)s.heiss[i]=o.h[i]==='1'?1:0}
  if(Array.isArray(o.q))s.gitter=o.q.slice(0,8).map(q=>({a:q[0]==='z'?'z':'x',p:+q[1]||0,v:+q[2]||0}));if(Array.isArray(o.s)){if(!s.spot)s.spot={x:+o.s[0]||0,z:+o.s[1]||0,zx:0,zz:0,t:9};s.spot.x=+o.s[0]||0;s.spot.z=+o.s[1]||0}
  if(Array.isArray(o.a)&&AUFTRAG[o.a[0]]){if(!s.auftrag||s.auftrag.art!==o.a[0])E(s,'auftrag',{name:o.a[0],pf:o.a[6]?1:0});s.auftrag={art:o.a[0],t:+o.a[1]||0,d:s.auftrag?.art===o.a[0]?s.auftrag.d:+o.a[1]||32,id:+o.a[2]||0,n:+o.a[4]||0,z:+o.a[5]||0,pf:o.a[6]?1:0,...(Array.isArray(o.a[7])?{zo:[o.a[7][0]==='r'?'r':'k',clamp(+o.a[7][1]||2,.5,9),clamp(+o.a[7][2]||2,.5,9),String(o.a[7][3]||'').slice(0,1)]}:{}),p:(o.a[3]||[]).slice(0,8).map(q=>q[3]?{x:+q[0]||0,z:+q[1]||0,f:+q[2]||0,k:clamp(q[3]|0,1,3),w:String(q[4]||'').slice(0,12)}:{x:+q[0]||0,z:+q[1]||0,f:+q[2]||0})}}else s.auftrag=null;
  if(o.l>(s.lohnNr||0)){if(s.lohnNr!==undefined)lohn(s,o.lg);s.lohnNr=o.l}else s.lohnNr??=o.l;if(o.m&&s.modus!=='tot'){s.modus='tot';s.warte=1;E(s,'ende',{x:s.h.x,z:s.h.z})}}
// Phasen: fuer zwanzig Sekunden gelten andere Regeln
export const KX=8,KZ=11,KL=2.75;
export const platte=(x,z)=>clamp(Math.floor((x+11)/KL),0,KX-1)+clamp(Math.floor((z+15.125)/KL),0,KZ-1)*KX;
function phasen(s,dt){const gast=s.koop?.rolle==='gast';if(gast&&!s.phase)return;
  if(!s.phase){if(!s.boss&&(s.phasen-=dt)<=0&&s.warte<=0){const l=Object.keys(PHASEN).filter(p=>p!==s.phaseAlt);s.phase=s.phaseNr===undefined?'blackout':l[Math.floor(s.rnd()*l.length)];s.phaseNr=(s.phaseNr??0)+1;s.phaseAlt=s.phase;s.phaseT=18;s.gitter=[];s.gitT=1.2;s.hiN=-1;s.heiss=null;E(s,'phase',{name:s.phase})}return}
  s.phaseT-=dt;const h=s.h;
  if(s.phase==='tanzboden'){const n=Math.floor(s.bt/8);if(gast)s.gezuendet=n===s.hiN?s.gezuendet:0,s.hiN=n;else if(n!==s.hiN){s.hiN=n;s.heiss=new Uint8Array(KX*KZ);for(let i=0;i<KX*KZ;i++)s.heiss[i]=s.rnd()<.42?1:0;s.gezuendet=0}
    const p=(s.bt/8)%1;s.hp_=p;if(p>.5&&p<.78){if(!s.gezuendet){s.gezuendet=1;E(s,'zuendung',{x:h.x,z:h.z});for(const e of [...s.g])if(e.hp>0&&s.heiss?.[platte(e.x,e.z)])schaden(s,e,4+s.zeit/40,'feuer')}if(s.heiss?.[platte(h.x,h.z)])verletzt(s)}}
  if(s.phase==='gitter'){if(!gast&&(s.gitT-=dt)<=0&&s.phaseT>3){s.gitT=2.3-Math.min(.9,s.zeit/500);const a=s.rnd()<.5?'x':'z',v=s.rnd()<.5?-1:1,L=a==='x'?FELD.x:FELD.z;s.gitter.push({a,p:-v*(L+1),v:v*(3.6+Math.min(2,s.zeit/200))});E(s,'gitter')}}
  for(const g of s.gitter){const alt=g.p;g.p+=g.v*dt;const q=g.a==='x'?h.x:h.z;if(Math.abs(q-g.p)<.24||(alt-q)*(g.p-q)<0)verletzt(s)}s.gitter=s.gitter.filter(g=>Math.abs(g.p)<17);
  if(s.phaseT<=0&&!gast){s.phase=null;s.heiss=null;s.phasen=20;E(s,'phaseEnde',{x:h.x,z:h.z});for(let i=0;i<8;i++){const w=i/8*TAU;perle(s,clamp(h.x+Math.sin(w)*2,-FELD.x,FELD.x),clamp(h.z+Math.cos(w)*2,-FELD.z,FELD.z),1+Math.floor(s.zeit/60))}}
}
const h0=x=>x;
function kette(s,von,dmg,schon){
  let a=von;const n=1+stufe(s,'kette')*2,w=2.4+stufe(s,'kette')*.3;
  for(let i=0;i<n;i++){let b=w,z=null;for(const e of s.g)if(e.hp>0&&!schon.has(e.id)&&e.alter>.25){const d=hyp(e.x-a.x,e.z-a.z)-e.r;if(d<b){b=d;z=e}}
    if(!z)break;schon.add(z.id);E(s,'blitz',{x0:a.x,z0:a.z,x1:z.x,z1:z.z,q:i});const p={x:z.x,z:z.z};schaden(s,z,dmg,'kette');a=p}
}
export function flaeche(s,x,z,r,n,q){for(const e of [...s.g])if(e.hp>0&&hyp(e.x-x,e.z-z)<r+e.r)schaden(s,e,n,q);s.schuss=s.schuss.filter(b=>hyp(b.x-x,b.z-z)>r)}
// Wischrichtung rastet leicht auf Gegner ein, damit es sich auf dem Handy treffsicher anfuehlt
function ziele(s,dx,dz){const w0=Math.atan2(dx,dz);let b=1e9,r=null;for(const e of s.g){if(e.hp<=0)continue;const d=hyp(e.x-s.h.x,e.z-s.h.z);if(d>6.5)continue;const w=Math.atan2(e.x-s.h.x,e.z-s.h.z);let k=Math.abs(Math.atan2(Math.sin(w-w0),Math.cos(w-w0)));if(k>.42)continue;const v=k*5+d*.35;if(v<b){b=v;r=w}}return r??w0}
// Steht ein Treffer unmittelbar bevor?
function knapp(s){const h=s.h;return s.g.some(e=>{const d=hyp(e.x-h.x,e.z-h.z);if(e.zust==='hol')return e.t<.24&&d<(e.r>.5?2.6:1.75);if(e.zust==='zuend')return e.t<.3&&d<2.3;if(e.zust==='sturm')return e.t<.8&&d<3.2;if(e.zust==='zielt'){if(e.t>.32)return false;const vx=Math.sin(e.w),vz=Math.cos(e.w),q=Math.abs((h.x-e.x)*vz-(h.z-e.z)*vx);return q<.7&&(h.x-e.x)*vx+(h.z-e.z)*vz>0}return false})||s.gefahr.some(k=>!k.nur&&k.t<.34&&hyp(h.x-k.x,h.z-k.z)<k.r+.2)||s.schuss.some(b=>hyp(b.x-h.x,b.z-h.z)<1.35)||s.ringe.some(k=>{const d=hyp(h.x-k.x,h.z-k.z)-k.r;return d>-.1&&d<1.1})}
// Der Blitzsprung schiebt Zombies zur Seite und betaeubt sie ganz kurz. Fuer Mitspieler und Bots rechnet das der Gastgeber
const FEST=new Set(['steigt','faellt','klett','reiss']);export function remple(s,x0,z0,x1,z1,schon){const vx=x1-x0,vz=z1-z0,l=hyp(vx,vz);if(l<.02||s.art!=='zombie'||s.pv)return;const ux=vx/l,uz=vz/l;for(const e of s.g){if(e.hp<=0||e.alter<.25||e.art==='boss'||FEST.has(e.zust)||schon.has(e.id)||!linieTrifft(e,x0,z0,x1,z1,.95))continue;schon.add(e.id);
 const q=(e.x-x0)*-uz+(e.z-z0)*ux,se=Math.abs(q)<.05?(e.id%2?1:-1):Math.sign(q),k=e.art==='zfett'||e.art==='zpanzer'?.8:1.8;e.vx=(-uz*se*.92+ux*.4)*k;e.vz=(ux*se*.92+uz*.4)*k;e.starr=Math.max(e.starr||0,.08)}}
function rempler(s){if(s.koop?.rolle==='gast'||s.art!=='zombie'||s.pv||!s.koop)return;const R=s.rem??={};for(const k in s.koop.mit){const m=s.koop.mit[k],q=R[k]??={x:m.x,z:m.z,bis:0,schon:new Set()};if(m.sprung){if(s.zeit>q.bis)q.schon.clear();q.bis=s.zeit+.3}if(s.zeit<q.bis&&!m.unten&&hyp(m.x-q.x,m.z-q.z)<5)remple(s,q.x,q.z,m.x,m.z,q.schon);q.x=m.x;q.z=m.z}}
// Hinlegen, aufstehen, Hechtsprung. Wer rennt, hechtet nach vorn und landet im Liegen. Kostet keine Ladung
/* Springen auf Knopfdruck: steht etwas Niedriges in Laufrichtung, geht es darueber, sonst ein kurzer Huepfer. Kostet keine Ladung */
const vorAus=(s,dx,dz,blick)=>{const h=s.h,l=hyp(dx,dz),g0=l>.1?Math.atan2(dx,dz):blick??(s.w.zielt>0?s.w.wi:h.blick);for(const o of l>.1?[0,.3,-.3,.6,-.6]:[0,.3,-.3,.6,-.6,.9,-.9]){const p=K_.drueber(s,h.x,h.z,Math.sin(g0+o),Math.cos(g0+o),1);if(p)return[p,g0+o]}return null};
const klettAb=(s,p,g,y0=0)=>{const h=s.h,v=hyp(h.vx,h.vz);s.huerde={x0:h.x,z0:h.z,x1:p[0],z1:p[1],t:0,d:clamp(p[2]/Math.max(3.7,v*1.05),.34,.8),w:g,L:p[2],kl:1,y0}};
/* Steht man so, dass der Knopf klettert statt springt? Fuer das Bild auf dem Knopf */
export const klettBar=(s,dx=0,dz=0,blick)=>s.art==='zombie'&&!s.unten&&!s.fa&&!s.lieg&&!!vorAus(s,dx,dz,blick);
export function huepfe(s,dx=0,dz=0,blick){const h=s.h;if(s.art!=='zombie'||!(s.modus==='welle'||s.modus==='boss')||s.unten||s.fest||s.fa||s.huerde||s.sprung||s.zeit<(s.huC||0))return false;if(s.lieg){s.lieg=0;E(s,'aufstehen',{x:h.x,z:h.z});return true}
 const p=vorAus(s,dx,dz,blick);/* Normaler Sprung: Man laeuft und lenkt in der Luft einfach weiter */if(p)klettAb(s,p[0],p[1]);else s.huerde={t:0,d:.52,hp:1};
 s.huC=s.zeit+s.huerde.d+.03;E(s,'huerde',{x:h.x,z:h.z,kl:p?1:0});return true}
/* bl: wohin die Figur schaut, wenn die Kamera es besser weiss als die Laufrichtung */
export function hinlegen(s,dx=0,dz=0,blk){const h=s.h;if(s.art!=='zombie'||s.pv||!(s.modus==='welle'||s.modus==='boss')||s.unten||s.fest||s.fa||s.sprung&&!(s.sprung.t>.55&&!s.sprung.hecht))return false;if(s.lieg){s.lieg=0;E(s,'aufstehen',{x:h.x,z:h.z});return true}
 /* Wer sich bewegt, hechtet in die Laufrichtung, auch zur Seite und nach hinten. Im Stehen legt man sich hin */const ren=(s.renn||0)>.35||(s.eilK||0)>.2||!!s.sprung;if((hyp(dx,dz)>.3||s.sprung)&&!(s.zeit<(s.hkT||0))){const w=s.sprung?s.sprung.w:Math.atan2(dx,dz),L=Math.max(.05,Math.min(ren?4.2:3.4,Wa.frei_(s,h.x,h.z,w,4.8,false,true)[0]-.5)),x1=h.x+Math.sin(w)*L,z1=h.z+Math.cos(w)*L;s.hkT=s.zeit+1.1;const bl=blk??(s.w.zielt>0?s.w.wi:h.blick),dq=Math.atan2(Math.sin(w-bl),Math.cos(w-bl)),vorn=Math.abs(dq)<.9;if(!vorn)h.blick=bl;if(vorn)h.blick=w;s.huerde=null;s.rueck=Math.abs(dq)>2?1:0;s.lw=w;s.sprung={w,w0:w,L,te:0,x0:h.x,z0:h.z,x1,z1,t:0,leer:true,hecht:1,q:vorn?0:dq,d:Math.max(.34,.62*Math.min(1,.3+.7*L/4)),schon:new Set(),n:0};E(s,'hecht',{x0:h.x,z0:h.z,x1,z1});return true}
 s.lieg=1;s.rueck=0;s.lw=blk??(s.w.zielt>0?s.w.wi:h.blick);h.vx=h.vz=0;E(s,'hinlegen',{x:h.x,z:h.z});return true}
/* Liegen: s.lw = wohin der Kopf zeigt. Wer zielt und still liegt, rollt nur (Bauch, Seite, Ruecken). Beim Kriechen dreht sich der Koerper langsam zum Ziel oder davon weg, je nachdem was naeher ist */
export const liegZiel=s=>s.w.zielt>0?s.w.wi:s.ziel&&typeof s.ziel.schau==='number'?s.ziel.schau:s.h.blick;
function rolle(s,dt){const z=liegZiel(s);s.lw??=z;let a=Math.atan2(Math.sin(z-s.lw),Math.cos(z-s.lw));const v=hyp(s.geh.x,s.geh.z);if(s.lieg&&!s.sprung){const frei=!(s.w.zielt>0)&&!(s.ziel&&(s.ziel.an||s.ziel.fest)),k=Math.abs(a)>1.75&&!frei?a-Math.sign(a)*Math.PI:a,m=dt*(frei?v>.1?5:0:v>.1?1.7:0);const d=clamp(k,-m,m);s.lw+=d;a-=d}s.rueck=Math.cos(a)<-.35?1:0}
export function springe(s,dx,dz,takt=false){
  if(!(s.modus==='welle'||s.modus==='boss')||s.sprung||s.unten||s.fest||s.fa||hyp(dx,dz)<1e-3)return false;const leer=s.h.ladung<1;
  if(leer||s.leimT>0&&!takt)return false;s.lieg=0;const w=Math.atan2(dx,dz),h=s.h,L=s.art==='zombie'?Math.max(.05,Math.min(5,Wa.frei_(s,h.x,h.z,w,5.6,false,true)[0]-.5)):(leer?2.4:5)*(1+.07*stufe(s,'tempo')),x1=clamp(h.x+Math.sin(w)*L,-FELD.x,FELD.x),z1=clamp(h.z+Math.cos(w)*L,-FELD.z,FELD.z);
  if(!leer)h.ladung--;h.blick=w;if(!leer&&knapp(s)){h.ladung=Math.min(maxLadung(s),h.ladung+1);s.konter=2.4;s.fokus=1;s.energie=Math.min(100,s.energie+8);E(s,'perfekt',{x:h.x,z:h.z});for(const e of s.g)if(e.art==='boss'&&hyp(e.x-h.x,e.z-h.z)<4.5){e.zust='benommen';e.t=1.6}}else if(!leer)s.fokus=Math.max(0,s.fokus-.45);
  s.sprung={w,w0:w,L:hyp(x1-h.x,z1-h.z),te:0,x0:h.x,z0:h.z,x1,z1,t:0,leer,takt:takt&&!leer,/* kurze Wege dauern auch kuerzer, das Tempo bleibt gleich */d:leer?.09:Math.max(.30,.70*Math.min(1,.25+.75*L/5)),schon:new Set(),n:0};h.schutz=Math.max(h.schutz,leer?.12:.24);s.letzterSprung=s.zeit;E(s,'sprung',{x0:h.x,z0:h.z,x1,z1,leer});return true;
}
export function kurzschluss(s){
  if(!(s.modus==='welle'||s.modus==='boss')||s.energie<100)return false;s.ulN=(s.ulN||0)+1;s.energie=0;s.voll=0;s.h.schutz=Math.max(s.h.schutz,1.1);s.schuss=[];E(s,'kurzschluss',{x:s.h.x,z:s.h.z});
  for(const e of [...s.g])if(e.hp>0&&hyp(e.x-s.h.x,e.z-s.h.z)<9.5)schaden(s,e,e.art==='boss'?30+s.zeit/6:12+s.zeit/10,'ult');return true;
}
function linieTrifft(e,x0,z0,x1,z1,b){const vx=x1-x0,vz=z1-z0,l=vx*vx+vz*vz||1e-6,t=clamp(((e.x-x0)*vx+(e.z-z0)*vz)/l,0,1);return hyp(e.x-x0-vx*t,e.z-z0-vz*t)<b+e.r}
function auto(s,a){if(a.zust===0){a.zust=1;a.t=.95;E(s,'alarm',{x:a.x,z:a.z})}}
/* Bomben Bowle: Explosionen, Säure und Schleim tun nichts */export const spreng=s=>s.art==='zombie'&&!!s.perk?.strobe;
export function verletzt(s,x,z){
  const h=s.h;if(h.schutz>0||s.sprung&&s.sprung.t<.5||s.unten||s.modus==='sieg'||s.modus==='tot'||s.fa&&Wg.faengt(s)||Ki.treffer(s)||s.hv&&Da.abwehr(s))return;if(s.mz)s.mz[3]++;if(h.pz>0){if(!Ki.platteHaelt(s))h.pz--;s.plT=0;E(s,'platteWeg',{x:h.x,z:h.z})}else h.hp-=s.art==='zombie'?Wa.aua(s,h):s.art==='endlos'&&s.zeit>390?2:1;s.ruhe=0;s.druck=Math.max(.7,s.druck*.78);s.fokus=0;h.schutz=s.art==='zombie'?Math.max(.75,1.45-s.z.runde*.05):1.45;s.combo=Math.floor(s.combo/2);if(s.combo)s.comboT=comboDauer(s);
  E(s,'aua',{x:h.x,z:h.z});for(const e of s.g)if(e.art!=='boss'){const d=hyp(e.x-h.x,e.z-h.z);if(d<3){const a=Math.atan2(e.x-h.x,e.z-h.z);e.vx+=Math.sin(a)*9;e.vz+=Math.cos(a)*9;e.zust='komm';e.t=0}}
  s.schuss=s.schuss.filter(b=>hyp(b.x-h.x,b.z-h.z)>2.5);
  Ki.nachTreffer(s);
  if(h.hp<=0&&Fu.auf(s)){h.hp=Math.ceil(h.max/2);h.schutz=3;Ki.auf(s);E(s,'zweite',{x:h.x,z:h.z});flaeche(s,h.x,h.z,6,20,'ult');return}
  if(h.hp<=0&&s.zweite>0){s.zweite--;h.hp=Math.ceil(h.max/2);h.schutz=3;Ki.auf(s);E(s,'zweite',{x:h.x,z:h.z});flaeche(s,h.x,h.z,6,20,'ult');return}
  if(h.hp<=0&&s.koop&&(s.koop.rolle==='gast'||Object.values(s.koop.mit).some(m=>!m.unten))){h.hp=0;s.unten=1;s.hilfe=0;s.karten=null;E(s,'unten',{x:h.x,z:h.z});return}
  if(h.hp<=0){if(s.koop)s.unten=1;s.modus='tot';s.warte=1.3;E(s,'ende',{x:h.x,z:h.z})}
}
const knall=(s,x,z,r,t,o={})=>s.gefahr.push({x,z,r,t,d:t,...o});
export function gibKarten(s){const k=mische(s,Object.keys(KARTEN).filter(k=>stufe(s,k)<MAXSTUFE)),nk=3+(s.extra.karte||0),r=k.slice(0,nk),ev=Object.keys(EVO).find(w=>!s.evo[w]&&stufe(s,w)>=MAXSTUFE&&stufe(s,EVO[w][0])>0);if(s.rnd()<.75){const alt=k.filter(x=>stufe(s,x)>0&&!r.includes(x)&&(WAFFEN.includes(x)||EVO.kette&&x==='kette'||Object.values(EVO).some(e=>e[0]===x)));if(alt.length&&r.filter(x=>stufe(s,x)>0).length<2)r[1]=alt[0]}if(ev)r[0]='evo:'+ev;
  // am Anfang ist immer mindestens eine Schusswaffe dabei
  if(!ev&&s.stufen<3&&!r.some(x=>WAFFEN.includes(x))){const w=k.find(x=>WAFFEN.includes(x));if(w)r[Math.floor(s.rnd()*3)]=w}return r}
export function mischeNeu(s){if(s.modus!=='wahl'||s.mischen<1)return false;s.mischen--;s.karten=gibKarten(s);return true}
export function waehle(s,k){if(!s.karten)return;if(k.startsWith('evo:')){s.evo[k.slice(4)]=1;E(s,'evo',{k:k.slice(4)})}else s.f[k]=stufe(s,k)+1;if(k==='herz'){s.h.max++;s.h.hp=s.h.max}s.h.ladung=Math.min(maxLadung(s),s.h.ladung+1);s.h.schutz=Math.max(s.h.schutz,.7);s.karten=null;if(s.modus==='wahl')s.modus=s.vorher;E(s,'gewaehlt',{k})}
function bossRein(s){s.modus='boss';s.warte=2.3;s.bossArt=s.club;s.boss=spawn(s,'boss',0,-10);if(hyp(s.h.x,s.h.z+10)<4)s.h.z=-3;E(s,'boss',{x:0,z:-10})}
export function naechsterClub(s,club){s.nacht++;s.club=club;s.licht=0;s.h.hp=s.h.max;s.g=[];s.eigene=[];s.ringe=[];s.schuss=[];s.gefahr=[];s.herzen=[];s.kippen=[];s.perlen=[];s.h.x=0;s.h.z=3;s.combo=0;s.boss=null;s.karten=null;s.unten=0;s.geist=0;s.hilfe=0;s.blut=undefined;for(const k in s.bots||{}){const m=s.bots[k];m.unten=0;m.geist=0;m.hilfe=0;m.hp=m.max}for(const a of s.autos){a.zust=0;a.t=0}welle(s,1)}
const naechster=(s,x,z,w,ohne)=>{let b=w,r=null;for(const e of s.g)if(e.hp>0&&e.alter>.3&&!ohne?.has(e.id)&&!Kr.zu(s,e)){const d=hyp(e.x-x,e.z-z)-e.r;if(d<b&&(!s.spl||Wa.sicht(s,{x,z},e))){b=d;r=e}}return r};
// Wer zielt, bestimmt die Richtung: Laserblick und Schallplatten bleiben hoechstens acht Grad neben der Ziellinie
const aufLinie=(s,wi,w,ohne)=>{let b=w,r=null;for(const e of s.g)if(e.hp>0&&e.alter>.3&&!ohne?.has(e.id)&&!Kr.zu(s,e)){const d=hyp(e.x-s.h.x,e.z-s.h.z),a=Math.atan2(e.x-s.h.x,e.z-s.h.z)-wi;if(d<b&&Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.14&&(!s.spl||Wa.sicht(s,s.h,e))){b=d;r=e}}return r};
function waffen(s,dt){if(s.unten)return;dt*=s.feu;const zi_=s.w?.zielt>0,wi_=s.w?.wi??s.h.blick;const V=s.evo,st=1+s.zeit/240;
  const h=s.h,u=s.uhr,F=k=>stufe(s,k),tick=(k,t)=>{u[k]=(u[k]??.4)-dt;if(u[k]>0||!s.neu16)return false;u[k]=Math.max(0,u[k]+t);return true};let f;
  if(V.laser){const w=s.zeit*2.6;s.rotor=w;if(tick('rotor',.11))for(const a of[0,Math.PI]){const x1=h.x+Math.sin(w+a)*6.5,z1=h.z+Math.cos(w+a)*6.5;for(const e of [...s.g])if(e.hp>0&&linieTrifft(e,h.x,h.z,x1,z1,.34))schaden(s,e,1.5*st,'laser')}}
  if(V.kette&&tick('tesla',.42)){const schon=new Set();let a={x:h.x,z:h.z};for(let i=0;i<9;i++){const z=naechster(s,a.x,a.z,i?3.2:5.5,schon);if(!z)break;schon.add(z.id);E(s,'blitz',{x0:a.x,z0:a.z,x1:z.x,z1:z.z,q:i,tesla:1});a={x:z.x,z:z.z};schaden(s,z,2*st,'kette')}}
  if(V.bass&&tick('sub',1.7)){E(s,'sub',{x:h.x,z:h.z});for(const e of [...s.g])if(e.hp>0){const d=hyp(e.x-h.x,e.z-h.z);if(d<5.2){if(e.art!=='boss'){e.vx+=(e.x-h.x)/d*13;e.vz+=(e.z-h.z)/d*13}schaden(s,e,3*st,'bass')}}s.schuss=s.schuss.filter(b=>hyp(b.x-h.x,b.z-h.z)>5.2)}
  if((f=V.laser?0:F('laser'))&&tick('laser',[0,1.5,1.25,1.05,.85,.65][f])){const ohne=new Set();let n=0;for(let i=0;i<[0,1,1,2,2,3][f];i++){const z=zi_?aufLinie(s,wi_,9,ohne):naechster(s,h.x,h.z,8,ohne);if(!z&&(!zi_||!naechster(s,h.x,h.z,9)))break;if(z)ohne.add(z.id);n++;const w=z?Math.atan2(z.x-h.x,z.z-h.z):wi_+[0,.1,-.1][i],LL=s.spl?Wa.frei_(s,h.x,h.z,w,9)[0]:9,x1=h.x+Math.sin(w)*LL,z1=h.z+Math.cos(w)*LL;E(s,'laser',{x0:h.x,z0:h.z,x1,z1});for(const e of [...s.g])if(e.hp>0&&linieTrifft(e,h.x,h.z,x1,z1,.3))schaden(s,e,[0,1,2,2,3,4][f],'laser')}if(!n)u.laser=.15}
  if(V.platten&&tick('saege',.5)){const w=s.zeit*3.1;s.eigene.push({art:'platte',gross:1,x:h.x,z:h.z,w,r0:.6,vx:0,vz:0,t:0,n:2.2*st,r:.85,schon:new Map()})}
  if(!V.platten&&(f=F('platten'))&&tick('platten',2.3-.2*f)){const z=naechster(s,h.x,h.z,8),w0=zi_?wi_:z?Math.atan2(z.x-h.x,z.z-h.z):h.blick,n=[0,1,2,2,3,5][f];for(let i=0;i<n;i++){const w=w0+(i-(n-1)/2)*(zi_?Math.min(.17,.34/Math.max(1,n-1)):.5);s.eigene.push({art:'platte',x:h.x,z:h.z,vx:Math.sin(w)*10,vz:Math.cos(w)*10,t:0,n:[0,1,1,2,2,3][f],r:.42,schon:new Map()})}E(s,'wurf',{x:h.x,z:h.z})}
  if((f=F('raketen'))&&s.g.length&&tick('raketen',3.4-.3*f)){const n=[0,2,3,4,6,8][f]*(V.raketen?1.75:1)|0,ohne=new Set();for(let i=0;i<n;i++){const z=naechster(s,h.x,h.z,12,ohne)||naechster(s,h.x,h.z,12);if(!z)break;ohne.add(z.id);const w=h.blick+Math.PI+(i-(n-1)/2)*.45;s.eigene.push({art:'rakete',x:h.x,z:h.z,vx:Math.sin(w)*5,vz:Math.cos(w)*5,t:-.04*i,n:f>2?3:2,ziel:z.id,r:.3})}E(s,'raketen',{x:h.x,z:h.z})}
  if(!V.bass&&(f=F('bass'))&&tick('bass',2.1-.22*f)){const z=naechster(s,h.x,h.z,6);if(z){const w=Math.atan2(z.x-h.x,z.z-h.z);s.eigene.push({art:'bass',x:h.x,z:h.z,vx:Math.sin(w)*9.5,vz:Math.cos(w)*9.5,w,t:0,n:[0,1,1,2,2,3][f],r:.7,wr:1.1+.28*f,schon:new Map()});E(s,'bass',{x:h.x,z:h.z})}else u.bass=.15}
  f=F('drohne');const dn=V.drohne?6:[0,1,1,2,2,3][f];while(s.drohnen.length<dn)s.drohnen.push({x:h.x,z:h.z,t:.3});s.drohnen.forEach((d,i)=>{const w=s.zeit*1.4+i*TAU/dn,x=h.x+Math.sin(w)*1.3,z=h.z+Math.cos(w)*1.3,k=Math.min(1,dt*7);d.x+=(x-d.x)*k;d.z+=(z-d.z)*k;if((d.t-=dt)<=0){const e=naechster(s,d.x,d.z,7);if(e){const a=Math.atan2(e.x-d.x,e.z-d.z);d.w=a;d.t=V.drohne?.13:[0,.62,.42,.42,.3,.22][f];s.eigene.push({art:'schuss',x:d.x,z:d.z,vx:Math.sin(a)*15,vz:Math.cos(a)*15,t:0,n:f>3?2:1,r:.18});E(s,'drohne',{x:d.x,z:d.z})}else d.t=.1}});
  if((f=F('nebel'))){s.nebelR=1.5+.33*f;if(tick('nebel',.85-.09*f))for(const e of [...s.g])if(e.hp>0&&hyp(e.x-h.x,e.z-h.z)<s.nebelR+e.r)schaden(s,e,f>3?2:1,'nebel')}else s.nebelR=0;
  if((f=F('strobo'))&&s.g.length&&tick('strobo',7.5-.8*f)){for(const e of s.g)if(e.art!=='boss'&&hyp(e.x-h.x,e.z-h.z)<6.5)e.starr=.8+.25*f;E(s,'blendung',{x:h.x,z:h.z})}
  for(const p of s.eigene){p.t+=dt;if(p.t<0){p.x=h.x;p.z=h.z;continue}
    if(p.gross){p.w+=dt*3.4;const q=.6+p.t*3.1;p.x=h.x+Math.sin(p.w)*q;p.z=h.z+Math.cos(p.w)*q;if(p.t>2.6)p.weg=1}
    else if(p.art==='platte'&&p.t>.42){const d=hyp(h.x-p.x,h.z-p.z)||1,v=9+p.t*6;p.vx+=((h.x-p.x)/d*v-p.vx)*Math.min(1,dt*7);p.vz+=((h.z-p.z)/d*v-p.vz)*Math.min(1,dt*7);if(d<.6||p.t>2.6)p.weg=1}
    if(p.art==='rakete'){let z=s.g.find(e=>e.id===p.ziel&&e.hp>0);if(!z){z=naechster(s,p.x,p.z,9);p.ziel=z?.id}if(z){const d=hyp(z.x-p.x,z.z-p.z)||1,v=Math.min(12,5+p.t*9),k=Math.min(1,dt*(3+p.t*9));p.vx+=((z.x-p.x)/d*v-p.vx)*k;p.vz+=((z.z-p.z)/d*v-p.vz)*k}if(p.t>2.4)p.weg=1}
    if(p.art==='bass'){p.r=.7+(p.wr-.7)*Math.min(1,p.t/.35);if(p.t>.8)p.weg=1}if(p.art==='schuss'&&p.t>.6)p.weg=1;
    p.x+=p.vx*dt;p.z+=p.vz*dt;
    for(const e of [...s.g]){if(e.hp<=0||p.weg||hyp(e.x-p.x,e.z-p.z)>p.r+e.r)continue;
      if(p.art==='rakete'){p.weg=1;E(s,'einschlagR',{x:p.x,z:p.z});flaeche(s,p.x,p.z,V.raketen?1.6:1.05,p.n*(V.raketen?st:1),'rakete');if(V.raketen&&s.feuer.length<24)s.feuer.push({x:p.x,z:p.z,r:1.25,t:2.6,tick:0});break}
      if(p.art==='schuss'){p.weg=1;schaden(s,e,p.n,'schuss');break}
      if(s.zeit<(p.schon.get(e.id)||0))continue;p.schon.set(e.id,s.zeit+(p.art==='bass'?9:.3));if(p.art==='bass'&&e.art!=='boss'){e.vx+=p.vx*.9;e.vz+=p.vz*.9}schaden(s,e,p.n,p.art)}
    if(p.art==='bass')s.schuss=s.schuss.filter(b=>hyp(b.x-p.x,b.z-p.z)>p.r)}
  s.eigene=s.eigene.filter(p=>!p.weg);
  for(const p of s.feuer){p.t-=dt;if((p.tick-=dt)<=0){p.tick=.35;for(const e of [...s.g])if(e.hp>0&&hyp(e.x-p.x,e.z-p.z)<p.r+e.r)schaden(s,e,1.2*st,'feuer')}}s.feuer=s.feuer.filter(p=>p.t>0);
}
const ANGRIFF={techno:['schlag','sturm','schlag','ruf'],dnb:['bass','schlag','bass','ruf'],electro:['salve','ruf','salve','schlag'],rap:['sturm','salve','ruf','sturm'],...Bo.ALLES};
// Ein Angriff beginnt. Beim Gast kommt er mit der Sendung vom Gastgeber, die Warnkreise zeichnet jeder selbst
function bossAngriff(s,e,h,a,wut,fern=0){const d=hyp(h.x-e.x,h.z-e.z)||1,ux=(h.x-e.x)/d,uz=(h.z-e.z)/d,ZO=s.art==='zombie';e.letzt=a;e.zust=a;e.n=0;if(ZO&&Bo.start(s,e,h,a,wut,fern))return;
      if(a==='schlag'){e.t=1.7-.15*wut;const n=3+wut;for(let i=0;i<n;i++){const q=i===0?0:1.4+s.rnd()*1.6,w=s.rnd()*TAU;knall(s,clamp(h.x+Math.sin(w)*q,-FELD.x,FELD.x),clamp(h.z+Math.cos(w)*q,-FELD.z,FELD.z),1.5,1+i*.17)}E(s,'ausholen',{x:e.x,z:e.z})}
      if(a==='bass'){e.t=1.9;E(s,'ausholen',{x:e.x,z:e.z})}
      if(a==='salve'){e.t=1.5;E(s,'ausholen',{x:e.x,z:e.z})}
      if(a==='ruf'){e.t=ZO?2.2:.9;if(!fern)for(let i=0;i<4+wut;i++)ZO?Wa.zNeu(s,s.bossArt==='mutter'&&i%2?'zkrabb':'zombie'):spawn(s,i%3===2?'flitzer':'kriecher');E(s,'bruell',{x:e.x,z:e.z})}
      if(a==='spring'){e.t=1.55;e.x0=e.x;e.z0=e.z;const l=Math.min(d,9),f=1-1.1/Math.max(1.2,l);e.wx=e.x+ux*l*f;e.wz=e.z+uz*l*f;const p={x:e.wx,z:e.wz};if(ZO&&!Wa.sicht(s,e,p)){e.wx=e.x;e.wz=e.z}knall(s,e.wx,e.wz,2.1,1.1);E(s,'ausholen',{x:e.x,z:e.z})}
      if(a==='sturm'){e.t=1.65;e.wx=ux;e.wz=uz;for(let i=1;i<7;i++)knall(s,e.x+ux*i*1.35,e.z+uz*i*1.35,1.15,.9+i*.04,{nur:1});E(s,'ausholen',{x:e.x,z:e.z})}}
function bossDenkt(s,e,dt){
  const ZO=s.art==='zombie',gast=s.koop?.rolle==='gast',V=ZBOSS[s.bossArt]?.v||ARTEN.boss.v,h=zielHeld(s,e),wut=e.hp/e.max<.34?2:e.hp/e.max<.67?1:0;if(wut>(e.wut||0)){e.wut=wut;if(ZO)Bo.rast(s,e,wut);s.herzen.push(ZO?{x:e.x,z:e.z,t:0}:{x:clamp(h.x+3*(h.x>0?-1:1),-9,9),z:clamp(h.z,-13,13),t:0});E(s,'bruell',{x:e.x,z:e.z});if(!gast||!ZO)for(let i=0;i<4+wut*2;i++)ZO?Wa.zNeu(s,i%3?'zombie':'zkrabb'):spawn(s,wut>1&&i%3===0?'flitzer':'kriecher')}
  e.t-=dt;const d=hyp(h.x-e.x,h.z-e.z)||1,ux=(h.x-e.x)/d,uz=(h.z-e.z)/d;if(ZO&&e.zust!=='komm'&&Bo.denkt(s,e,dt,wut))return;
  if(e.zust==='komm'){e.blick=ZO?e.blick+clamp(Math.atan2(Math.sin(Math.atan2(ux,uz)-e.blick),Math.cos(Math.atan2(ux,uz)-e.blick)),-2.4*dt,2.4*dt):Math.atan2(ux,uz);if(d>e.r+.65){const q=ZO?Wa.weg(s,e,h,ux,uz,d):[ux,uz];e.x+=q[0]*V*dt*(1+wut*.25);e.z+=q[1]*V*dt*(1+wut*.25)}
    if(e.t<=0&&!(gast&&ZO)){const A=ZO?Bo.plan(s.bossArt,wut):ANGRIFF[s.bossArt];let a=A[(e.nr=(e.nr||0)+1)%A.length];if(a==='ruf'&&s.bossArt!=='mutter'&&s.g.length>(s.art==='endlos'?60:s.bossArt==='mutter'?22:14))a=ZO?'schlag':A[0];if(a==='spring'&&d<2.4)a='schlag';bossAngriff(s,e,h,a,wut)}}
  else if(e.zust==='spring'){const k=clamp((1.1-e.t)/.65,0,1);if(e.x0!==undefined&&k>0){e.x=e.x0+(e.wx-e.x0)*k;e.z=e.z0+(e.wz-e.z0)*k}}
  else if(e.zust==='salve'){const n=e.t<.95&&e.n===0||e.t<.45&&e.n===1&&wut>0;if(n){const m=12+wut*2;for(let i=0;i<m;i++){const w=e.blick+(i+e.n*.5)/m*TAU;s.schuss.push({x:e.x+Math.sin(w)*1.6,z:e.z+Math.cos(w)*1.6,vx:Math.sin(w)*3.6,vz:Math.cos(w)*3.6,t:0})}e.n++;E(s,'schuss',{x:e.x,z:e.z,gross:1})}}
  else if(e.zust==='bass'){const k=[1.25,.85,.45][e.n];if(e.n<2+(wut>0?1:0)&&e.t<k){e.n++;s.ringe.push({x:e.x,z:e.z,r:1.4,max:9.5,v:6.2});E(s,'basswelle',{x:e.x,z:e.z,gross:1})}}
  else if(e.zust==='sturm'&&e.t<.72){const v=12.5;e.x+=(e.wx||0)*v*dt;e.z+=(e.wz||0)*v*dt;if(s.art!=='zombie'){e.x=clamp(e.x,-9.8,9.8);e.z=clamp(e.z,-13.8,13.8)}if(hyp(s.h.x-e.x,s.h.z-e.z)<e.r+.5)verletzt(s);for(const a of s.autos)if(a.zust===0&&hyp(a.x-e.x,a.z-e.z)<2.4)auto(s,a)}
  if(e.t<=0&&e.zust!=='komm'){if(e.zust==='sturm'||e.zust==='spring'){e.zust='benommen';e.t=ZO?2.6:2;E(s,'benommen',{x:e.x,z:e.z})}else{e.zust='komm';e.t=.95-.25*wut+s.rnd()*.3}}
  if(d<e.r+.45&&e.zust!=='benommen'){if((e.nah=(e.nah||0)+dt)>.4){e.nah=0;if(h===s.h)verletzt(s)}}else e.nah=0;
}
const dick=e=>e.art==='brocken'||e.art==='swat'||e.art==='zfett';
const NKOPF=new Int16Array(96*96),NNAECH=new Int16Array(600),nk_=(x,z)=>Math.max(1,Math.min(94,Math.floor(x/1.5+48)))*96+Math.max(1,Math.min(94,Math.floor(z/1.5+48)));
/* Einstellung: automatisch ueber Tische, Kisten und Baenke */export const HUERDE={an:true};
export function schritt(s,dt){
  const h=s.h;s.zeit+=dt;if(s.taktserie&&(s.flowT-=dt)<=0){s.taktserie=0}if(s.warte>0)s.warte-=dt;
  if(s.modus==='wahl')return;
  if(s.modus==='tot'||s.modus==='sieg'){s.eigene=[];s.ringe=[];for(const e of s.g)e.alter+=dt;s.g=s.g.filter(e=>e.hp>0);return}
  h.schutz=Math.max(0,h.schutz-dt);s.imLicht=!!s.spot&&hyp(h.x-s.spot.x,h.z-s.spot.z)<2.35;
  if(h.ladung<maxLadung(s)){h.lade+=dt/(2.9/(1+.22*stufe(s,'akku')))*(s.imLicht?1.35:1)*Ki.blitzL(s);if(h.lade>=1){h.lade=0;h.ladung++}}
  if(s.combo>0&&(s.comboT-=dt)<=0){E(s,'kettenriss',{n:s.combo});s.combo=0}
  if(s.art==='zombie'&&!s.pv){Gr.schritt(s,dt);Sz.takt(s,dt);Bo.takt(s,dt)}
  // Held
  const sp=s.sprung;
  if(sp){const x=h.x,z=h.z;sp.t+=dt/sp.d;const t=1-(1-Math.min(1,sp.t))**1.55;/* Slide: schnell los, weich aus */const ds_=(t-sp.te)*sp.L;sp.te=t;
    /* Leicht lenken: s.lenk ist die Richtung, in die man will. Hoechstens gut 50 Grad Bogen je Slide */if(typeof s.lenk==='number'&&!sp.leer){const q=Math.atan2(Math.sin(s.lenk-sp.w),Math.cos(s.lenk-sp.w)),m=dt*2*Math.min(1,Math.abs(q)/.3),n=sp.w0+clamp(sp.w+clamp(q,-m,m)-sp.w0,-.95,.95);if(Math.abs(n-sp.w)>1e-6){sp.w=n;sp.b=1}}
    if(sp.b){h.x=clamp(h.x+Math.sin(sp.w)*ds_,-FELD.x,FELD.x);h.z=clamp(h.z+Math.cos(sp.w)*ds_,-FELD.z,FELD.z);h.blick=sp.w;if(s.art==='zombie')Wa.drueck(s,h,.4)}else{h.x=sp.x0+(sp.x1-sp.x0)*t;h.z=sp.z0+(sp.z1-sp.z0)*t}if(!sp.leer)remple(s,x,z,h.x,h.z,sp.weg??=new Set());
    for(const e of [...s.g])if(!sp.leer&&e.hp>0&&!sp.schon.has(e.id)&&linieTrifft(e,x,z,h.x,h.z,sp.takt?.95:.62)){sp.schon.add(e.id);sp.n++;Ki.sprung(s,e);if(e.art==='boss')sp.bossTreffer=1;const p={x:e.x,z:e.z};if(schaden(s,e,(s.konter>2.2?5:1.2)*(s.held==='klinge'?2.5:1)*(1+s.zeit/300),'sprung')&&sp.n<=2)kette(s,p,1,sp.schon)}
    const v=s.schuss.length;s.schuss=s.schuss.filter(b=>!linieTrifft({x:b.x,z:b.z,r:.2},x,z,h.x,h.z,.6));if(s.schuss.length<v){s.energie=Math.min(100,s.energie+(v-s.schuss.length));E(s,'pariert',{x:h.x,z:h.z})}
    for(const a of s.autos)if(a.zust===0&&linieTrifft({x:a.x,z:a.z,r:.7},x,z,h.x,h.z,.3))auto(s,a);
    if(sp.t>=1){s.sprung=null;if(sp.hecht){s.lieg=1;E(s,'aufprall',{x:h.x,z:h.z});Ki.hecht(s,sp.L)}{if(sp.b){sp.x1=h.x;sp.z1=h.z}const w=sp.w,g=hyp(s.geh.x,s.geh.z)>.1&&!sp.leer?3.6:0;h.vx=Math.sin(w)*g;h.vz=Math.cos(w)*g}Wa.drueck(s,h,.4);
      const w=sp.leer?0:stufe(s,'welle');if(w){const r=1.6+w*.38;E(s,'schock',{x:h.x,z:h.z,r});flaeche(s,h.x,h.z,r,1+Math.floor(w/2),'welle')}
      const f=sp.leer?0:stufe(s,'spur');if(f)s.spuren.push({x0:sp.x0,z0:sp.z0,x1:sp.x1,z1:sp.z1,t:.8+f*.45,tick:0,n:f>3?2:1});
      if(!sp.leer&&stufe(s,'echo'))s.echos.push({x0:sp.x0,z0:sp.z0,x1:sp.x1,z1:sp.z1,t:.42})}
  }else{/* Wer weder zielt noch schiesst, laeuft nach einem Moment knapp 40 % schneller, beim Zielen 15 % langsamer. In der Ego-Ansicht zaehlt nur Anvisieren und Schiessen */{if(s.unten)s.lieg=0;if(s.lieg||s.sprung?.hecht)rolle(s,dt);s.liegK=clamp((s.liegK||0)+(s.lieg?dt*4.5:-dt*4),0,1);if(s.lieg){s.eil=0;s.rennW=.2}const z=s.ziel,/* Wer zur Seite oder nach hinten schaut, rennt nicht */weg=z&&typeof z.schau==='number'&&hyp(s.geh.x,s.geh.z)>.05&&s.geh.x*Math.sin(z.schau)+s.geh.z*Math.cos(z.schau)<.5*hyp(s.geh.x,s.geh.z),an=z&&(z.an||z.fest||weg&&!s.eil||(z.x||z.z)&&!z.ego)||s.w?.cd>0;s.eilK=clamp((s.eilK||0)+(s.eil&&!an?dt*5:-dt*7),0,1);const zi=z&&!s.unten&&(z.fest||(z.x||z.z)&&!z.ego&&!z.maus)?1:an?.45:0;s.zlg=clamp((s.zlg||0)+clamp(zi-(s.zlg||0),-dt*7,dt*9),0,1);s.rennW=an?.12:Math.max(0,(s.rennW??0)-dt);s.renn=clamp((s.renn||0)+(an?-dt*10:s.rennW>0?0:dt*6),0,1)}
   const l=hyp(s.geh.x,s.geh.z),v=(s.unten||s.fest?0:4.7)*(1-.58*(s.liegK||0))*(1+.38*(s.renn||0)+.2*(s.eilK||0))*(1-.15*(s.zlg||0))*(1+.06*stufe(s,'tempo')+.03*(s.extra.tempo||0))*(s.held==='nova'?.92:1)*(s.husten>0?.7:1)*(s.perk?.mate?1.1:1)*(s.leimT>0?.48:1)*(s.wat>.15?1-.48*Math.min(1,s.wat-.15)*(s.perk?.mate?.7:1):1)*(Ki.tempo(s)+(s.hv?Da.wTempo(s):0))*Ki.lahm(s,Wa.stat(Wa.aktiv(s)).lahm)*(s.d?.pause>0?0:1)*(s.pvL>s.zeit?.5:1)*(h.dk>=0?.55:1);{const k=NM_(s)?1-Math.exp(-dt*24):1,rw=NM_(s)&&s.w.zielt>0&&(s.geh.x*Math.sin(s.w.wi)+s.geh.z*Math.cos(s.w.wi))<-.3?.86:1;h.vx+=(s.geh.x*v*rw-h.vx)*k;h.vz+=(s.geh.z*v*rw-h.vz)*k}if(s.huerde?.hp&&(s.huerde.t+=dt/s.huerde.d,s.huerde.t>=1||s.unten||s.fa||s.sprung)){if(!s.unten&&!s.fa&&!s.sprung)E(s,'lande',{x:h.x,z:h.z});s.huerde=null}if(s.huerde&&!s.huerde.hp){/* im Sprung ueber ein niedriges Hindernis */const q=s.huerde;q.t=Math.min(1,q.t+dt/q.d);h.x=q.x0+(q.x1-q.x0)*q.t;h.z=q.z0+(q.z1-q.z0)*q.t;h.vx=(q.x1-q.x0)/q.d;h.vz=(q.z1-q.z0)/q.d;h.gx=undefined;if(q.t>=1||s.unten){if(q.kl)E(s,'lande',{x:h.x,z:h.z});s.huerde=null}}else if(See.sitze(s),s.fa?.art==='wagen'?Wg.schritt(s,dt):See.schritt(s,dt)){if(l>.05)h.blick=Math.atan2(s.geh.x,s.geh.z)}else{h.x+=h.vx*dt;h.z+=h.vz*dt}if(l>.05)h.blick=Math.atan2(s.geh.x,s.geh.z);
    for(const a of s.autos){const x=h.x-a.x,z=h.z-a.z,d=hyp(x,z);if(d<1.25&&d>1e-3){h.x=a.x+x/d*1.25;h.z=a.z+z/d*1.25}}}
  for(const p of SAEULEN){const x=h.x-p[0],z=h.z-p[1],d=hyp(x,z),m=SR+.36;if(d<m&&d>1e-3){h.x=p[0]+x/d*m;h.z=p[1]+z/d*m}}
  const vx0_=h.x,vz0_=h.z;if(s.wg&&!s.fa)Wg.stoss(s,h,.35);if(!sp&&!s.fa&&(!s.huerde||s.huerde.hp))Wa.drueck(s,h,s.art==='zombie'?.35:.42);h.x=clamp(h.x,-FELD.x,FELD.x);h.z=clamp(h.z,-FELD.z,FELD.z);if((!sp||s.art==='zombie')&&!s.fa&&(!s.huerde||s.huerde.hp))Wa.haltDrin(s,h);
  /* Bleibt man an etwas Niedrigem haengen, geht es von allein darueber */if((HUERDE.an||s.huerde?.hp)&&s.art==='zombie'&&!sp&&!s.fa&&(!s.huerde||s.huerde.hp)&&!s.unten&&!s.lieg&&!s.fest&&!(s.liegK>.2)){const l_=hyp(s.geh.x,s.geh.z),w_=l_>.45?[s.geh.x/l_,s.geh.z/l_]:null,v_=hyp(h.vx,h.vz)*dt,zurueck=w_?-((h.x-vx0_)*w_[0]+(h.z-vz0_)*w_[1]):0;/* Sofort abspringen, sobald man darauf zulaeuft. Frueher musste man erst dagegen laufen und wartete dann oft sekundenlang. Klappt es geradeaus nicht, geht es schraeg darueber */s.hueT=Math.max(0,(s.hueT||0)-dt);if(w_&&v_>.01&&!(s.hueT>0)&&(zurueck>v_*.2||K_.niedVor(s,h.x,h.z,w_[0],w_[1]))){const g0=Math.atan2(w_[0],w_[1]);let p=null,g=g0;for(const o of zurueck>v_*.2?[0,.35,-.35,.7,-.7,1.05,-1.05]:[0,.3,-.3]){g=g0+o;p=K_.drueber(s,h.x,h.z,Math.sin(g),Math.cos(g));if(p)break}if(p&&s.huerde){/* Im Sprung gegen etwas Niedriges: gleich darueber */klettAb(s,p,g,Math.sin(Math.PI*s.huerde.t)*.72)}else if(p){s.huerde={x0:h.x,z0:h.z,x1:p[0],z1:p[1],t:0,d:Math.max(.24,p[2]/Math.max(5.6,hyp(h.vx,h.vz)*1.1)),w:g,L:p[2]};E(s,'huerde',{x:h.x,z:h.z})}else s.hueT=.07}}
  Wa.schiesse(s,dt);if(s.triffAuto){auto(s,s.triffAuto);s.triffAuto=null}if(s.modus==='tot'||s.modus==='sieg')return;const NM=Wa.NEU(s);
  // Fokus: waechst, solange du ruhig laeufst oder stehst, faellt beim Zappeln
  {const l=hyp(s.geh.x,s.geh.z),k=Math.min(1,dt*3.2),f=stufe(s,'fokus');if(l>.1){const c=(s.geh.x*s.wx+s.geh.z*s.wz)/(hyp(s.wx,s.wz)||1);if(c<-.15)s.fokus=Math.max(0,s.fokus-dt*(2.6-.25*f));else s.fokus=Math.min(1,s.fokus+dt*(.30+.09*f)*(.4+.6*Math.max(0,c)));s.wx+=(s.geh.x-s.wx)*k;s.wz+=(s.geh.z-s.wz)*k}else s.fokus=Math.min(1,s.fokus+dt*(.42+.09*f));
   if(s.konter>0)s.konter-=dt;s.feu=(1+(.7+.12*f)*s.fokus)*(s.konter>0?1.8:1)*(s.rauch>0?1.35:1)}
  {const q=Math.floor(s.bt*4);s.still16=q!==s.s16?0:(s.still16||0)+dt;s.neu16=q!==s.s16||s.still16>.18;s.s16=q}
  if(s.koop&&!s.d)helfen(s,dt);rempler(s);if(s.bots&&s.koop?.rolle==='host'){Pr.auf('bots');Wa.botsSchritt(s,dt);Pr.zu('bots')}
  // kleiner Blitz von selbst
  if(s.art==='zombie'&&(h.zap-=dt)<=0&&!sp&&!s.unten&&!s.pv&&Wa.messer(s))h.zap=.65*Ki.messerT(s);if(!NM&&(h.zap-=dt*s.feu)<=0&&!sp&&s.neu16&&!s.unten){let b=1.7,z=null;for(const e of s.g)if(e.hp>0&&e.alter>.3){const d=hyp(e.x-h.x,e.z-h.z)-e.r;if(d<b){b=d;z=e}}if(z){h.zap=.72;E(s,'blitz',{x0:h.x,z0:h.z,x1:z.x,z1:z.z,q:0,klein:1});schaden(s,z,1,'zap')}else h.zap=.08}
  // Faehigkeiten
  const kn=stufe(s,'kugel');s.kugeln.length=0;if(kn)for(let i=0,kz=[0,2,3,3,4,6][kn];i<kz;i++){const w=s.zeit*3.3+i*TAU/kz,x=h.x+Math.sin(w)*1.75,z=h.z+Math.cos(w)*1.75;s.kugeln.push({x,z});for(const e of s.g)if(e.hp>0&&s.zeit>e.kug&&hyp(e.x-x,e.z-z)<e.r+.3){e.kug=s.zeit+(e.art==='boss'?.9:.45);schaden(s,e,kn>2?2:1,'kugel')}}
  for(const p of s.spuren){p.t-=dt;if((p.tick-=dt)<=0){p.tick=.3;for(const e of [...s.g])if(e.hp>0&&linieTrifft(e,p.x0,p.z0,p.x1,p.z1,.4))schaden(s,e,p.n,'spur')}}s.spuren=s.spuren.filter(p=>p.t>0);
  for(const p of s.echos)if((p.t-=dt)<=0){E(s,'echo',p);const schon=new Set();for(const e of [...s.g])if(e.hp>0&&linieTrifft(e,p.x0,p.z0,p.x1,p.z1,.4+.17*stufe(s,'echo')))schaden(s,e,1+Math.floor(stufe(s,'echo')/2),'echo')}s.echos=s.echos.filter(p=>p.t>0);
  const gw=stufe(s,'gewitter');if(gw&&(s.wetter-=dt)<=0){const l=s.g.filter(e=>e.hp>0&&e.alter>.3);if(l.length){const e=l[Math.floor(s.rnd()*l.length)];s.wetter=[0,1.8,1.35,1,.7,.45][gw];E(s,'einschlag',{x:e.x,z:e.z});flaeche(s,e.x,e.z,.8,2,'gewitter')}}
  if(!NM||s.spl)waffen(s,dt);
  // Energiesplitter: fliegen zum Helden, sobald er nah genug ist
  {const w=1.75+.75*stufe(s,'magnet')+.5*(s.extra.magnet||0),alle=s.modus==='pause'||s.spl&&s.z.pause>0;for(const p of s.perlen){p.t+=dt;const d=hyp(h.x-p.x,h.z-p.z)||1e-3;if(!p.an&&(alle||p.t>.25&&d<w))p.an=.01;if(p.an){p.an+=dt;const v=(5+p.an*26)*dt;if(d<v+.35){p.weg=1;s.xp+=p.v*(s.imLicht?1.6:1);s.energie=Math.min(100,s.energie+stufe(s,'magnet')*.06);E(s,'perle',{x:p.x,z:p.z})}else{p.x+=(h.x-p.x)/d*v;p.z+=(h.z-p.z)/d*v}}}s.perlen=s.perlen.filter(p=>!p.weg)}
  // Autos
  for(const a of s.autos)if(a.zust===1&&(a.t-=dt)<=0){a.zust=2;E(s,'explosion',{x:a.x,z:a.z});flaeche(s,a.x,a.z,3.1,4,'auto')}
  // Gegner
  if(s.art==='endlos')endlos(s,dt);else if(s.art==='zombie'){Pr.auf('zlogik');Wa.zombie(s,dt);Pr.zu('zlogik')}else if(s.art==='duell')Wa.duell(s,dt);
  else if(s.koop?.rolle!=='gast'&&s.modus==='welle'&&s.warte<=0){const da=s.g.length;if(s.warteschlange.length&&da<s.wmax&&(s.spawnT-=dt)<=0){const m=Math.min(s.warteschlange.length,da<s.wmax*.4?4:2);for(let i=0;i<m;i++)spawn(s,s.warteschlange.pop());s.spawnT=.3}
    if(!s.warteschlange.length&&!s.g.length){s.modus='pause';s.warte=1.25;s.schuss=[];s.gefahr=[];h.hp=Math.min(h.max,h.hp+1);s.licht=s.welle/(WELLEN.length+1);E(s,'welleFertig',{n:s.welle})}}
  if(s.modus==='pause'){s.comboT=Math.max(s.comboT,1.6);if(s.warte<=0&&s.koop?.rolle!=='gast'){if(s.welle>=WELLEN.length)bossRein(s);else welle(s,s.welle+1);return}}
  const rest=s.warteschlange.length+s.g.length,ruck=s.phase==='strobo'?((s.bt%1)<.34?2.9:.06):s.phase==='blackout'?1.12:1,eile=(NM?1:s.art==='endlos'?1+Math.min(.3,s.zeit/1100)+(s.druck-1)*.16+(s.nacht-1)*.035:s.modus==='welle'&&rest<=6?1.5:.98)*ruck;
  // Raster fuer das Gedraenge: jeder schaut nur in seine Nachbarfelder
  /* Raster fuer den Abstand zwischen Gegnern, als feste Listen, die jeden Schritt wiederverwendet werden */NKOPF.fill(-1);const GL=s.g,gn=Math.min(GL.length,NNAECH.length);for(let i=0;i<gn;i++){const e=GL[i];if(e.hp>0&&e.art!=='boss'){const k=nk_(e.x,e.z);NNAECH[i]=NKOPF[k];NKOPF[k]=i}}
  // Zombies weit weg von allen Menschen sind nicht im Bild: Sie rechnen seltener, dafuer in groesseren Schritten
  const DT=dt,TK=s.tk=((s.tk||0)+1)%36000,spar=s.art==='zombie',men=spar?[h,...Object.values(s.koop?.mit||{}).filter(m=>!m.bot)]:null;Pr.auf('zombies');
  for(const e of s.g){let dt=DT;
    if(spar&&e.art!=='boss'){if((TK+e.id)%15===0||e.takt_===undefined){let d=1e9;for(const m of men)d=Math.min(d,hyp(m.x-e.x,m.z-e.z));e.takt_=d>28?6:d>17?3:1}if(e.takt_>1){e.dtS=(e.dtS||0)+DT;if((TK+e.id)%e.takt_)continue;dt=e.dtS;e.dtS=0}else if(e.dtS){dt+=e.dtS;e.dtS=0}}
    e.alter+=dt;e.treff=Math.max(0,e.treff-dt);if(e.hp<=0)continue;if(e.art==='boss'){if(s.warte<=0){if(s.bossArt==='krake'){Kr.denkt(s,e,dt);continue}bossDenkt(s,e,dt);if(s.art==='zombie')Wa.drueck(s,e,.7)}continue}if(e.art==='ztent'){Kr.arm(s,e,dt);continue}
    const lahm=(s.nebelR&&hyp(h.x-e.x,h.z-e.z)<s.nebelR+.3?.62:1)*(qualmt(s,e)?.68:1);const Z=s.art==='zombie'?Wa.zZiel(s,e,zielVerteilt(s,e)):zielHeld(s,e),eigen=Z===h,A=ARTEN[e.art],dx=Z.x-e.x,dz=Z.z-e.z,d=hyp(dx,dz)||1,ux=dx/d,uz=dz/d;let gx=0,gz=0;e.t-=dt;
    if(s.art==='zombie'&&Wa.zEin(s,e))continue;if(e.alter<.4&&s.art!=='zombie'){e.blick=Math.atan2(ux,uz);continue}
    if(e.starr>0){e.starr-=dt;e.t+=dt;const q=Math.exp(-dt*7);e.x=clamp(e.x+e.vx*dt,-FELD.x,FELD.x);e.z=clamp(e.z+e.vz*dt,-FELD.z,FELD.z);e.vx*=q;e.vz*=q;e.lauf=0;continue}
    if(s.art==='zombie'&&(e.zust==='tanz'||e.zust==='schau')){Wa.tanzen(s,e,dt);continue}
    if(e.art==='zei'){e.blick=e.blick||0;e.vx=e.vz=0;continue}let sz_;if(Sz.IST.has(e.art)&&(sz_=Sz.zug(s,e,Z,d,ux,uz,dt))){[gx,gz]=sz_;if(e.hp<=0)continue}else if(e.zust==='komm'){const bl0=e.blick||0;e.blick=Math.atan2(ux,uz);
      if(e.art==='werfer'){const k=d>5?1:d<3.4?-1:0;gx=ux*k-uz*e.dreh*.6;gz=uz*k+ux*e.dreh*.6;if(e.t<=0&&d<7.5&&e.alter>1){e.zust='ziel';e.t=.6}}
      else if(e.art==='box'){const k=d>2.4?1:0;gx=ux*k;gz=uz*k;if(d<3&&e.t<=0){e.zust='pump';e.t=.75}}
      else if(e.kurier){const w=Math.sin(s.zeit*.9+e.id)*1.1;gx=-(ux*Math.cos(w)-uz*Math.sin(w));gz=-(uz*Math.cos(w)+ux*Math.sin(w));if(Math.abs(e.x)>9.5)gx=-Math.sign(e.x);if(Math.abs(e.z)>13.5)gz=-Math.sign(e.z);const k=d<6?.86:.35;gx*=k;gz*=k}
      else if(e.art==='bombe'){gx=ux;gz=uz;if(d<1.5){e.zust='zuend';e.t=.5;E(s,'zuend',{x:e.x,z:e.z})}}
      else if(e.art==='laser'){const k=d>6.2?1:d<4?-1:0;gx=ux*k-uz*e.dreh*.5;gz=uz*k+ux*e.dreh*.5;if(e.t<=0&&d<8.5&&e.alter>.8){e.zust='zielt';e.t=1.15;e.w=Math.atan2(ux,uz)}}
      else{const vh=Math.min(1,d/6)*.42;const px=dx+(Z.vx||0)*vh*(e.id%3?0:1),pz=dz+(Z.vz||0)*vh*(e.id%3?0:1),pl=hyp(px,pz)||1;gx=px/pl;gz=pz/pl;if(s.art==='zombie'){[gx,gz]=Wa.weg(s,e,Z,gx,gz,d);/* Laufrichtung und Blick folgen weich: kein Zittern, wenn der Weg kurz hin und her springt */const kk=1-Math.exp(-dt*(d<2?16:8));e.gx_=(e.gx_??gx)+(gx-(e.gx_??gx))*kk;e.gz_=(e.gz_??gz)+(gz-(e.gz_??gz))*kk;gx=e.gx_;gz=e.gz_;const bw=d<2.2||e.frei?Math.atan2(ux,uz):Math.atan2(gx,gz),bd=Math.atan2(Math.sin(bw-bl0),Math.cos(bw-bl0));e.blick=bl0+clamp(bd*Math.min(1,dt*11),-dt*8,dt*8)}if(e.art==='zschrei'&&e.frei&&d<9&&e.t<=0){e.zust='ruf';e.t=1.3;E(s,'schrei',{x:e.x,z:e.z})}else if(e.art==='zspuck'&&e.frei&&d<8.5){if(d<5){gx=gz=0}if(e.t<=0&&s.rnd()<dt*1.1){e.zust='ziel';e.t=.6}}else if(e.art==='zgreif'&&Gr.denkt(s,e,Z,d))continue;const n=dick(e)?2.1:1.05+(Z.obj?.5:0);if(e.hirn>0&&!Z.obj){if(d<3.2)gx=gz=0}else if(d<n+.05&&(s.art!=='zombie'||e.sieht)){e.zust='hol';e.t=dick(e)?.8:e.art==='flitzer'?.2:e.art==='zombie'?.42:.27;if(dick(e))knall(s,e.x+ux*.9,e.z+uz*.9,1.75,.8,{von:e.id})}}}
    else if(e.zust==='hol'){if(e.t<=0){if(!dick(e)){e.vx+=ux*7;e.vz+=uz*7;if(Z.obj)Wa.zHau(s,Z,e);else if(!(e.hirn>0)&&d<1.18+(s.art==='zombie'?.12:0)){if(e.art==='zdieb'){if(eigen&&!(h.schutz>0&&!s.tGott)&&!s.sprung)Sz.klau(s,e);if(s.koop?.rolle!=='gast'){e.zust='sturm';e.t=13;e.fT=0}}else if(eigen)verletzt(s);else if(Z.bot)Wa.botAua(s,Z)}}if(e.zust!=='sturm'){e.zust='komm';e.t=0;e.pause=dick(e)?.9:.45}}}
    else if(e.zust==='zuend'){if(e.t<=0){if(s.koop?.rolle==='gast'){e.zust='komm';e.t=.4;e.alter=0;continue}e.hp=0;E(s,'tod',{helf:s.helf?1:0,x:e.x,z:e.z,g:'bombe',q:'',combo:s.combo,r:e.r,id:e.id});s.linien.push({art:'zuend',x:e.x,z:e.z,t:.01,boese:1});continue}}
    else if(e.zust==='zielt'){if(e.t>.32){const w=Math.atan2(ux,uz);e.w+=Math.atan2(Math.sin(w-e.w),Math.cos(w-e.w))*Math.min(1,dt*5)}e.blick=e.w;if(e.t<=0){const x1=e.x+Math.sin(e.w)*16,z1=e.z+Math.cos(e.w)*16;E(s,'boeslaser',{x0:e.x,z0:e.z,x1,z1});if(linieTrifft({x:h.x,z:h.z,r:.3},e.x,e.z,x1,z1,.12))verletzt(s);e.zust='komm';e.t=1.9+s.rnd()}}
    else if(e.zust==='ruf'){gx=gz=0;e.blick=Math.atan2(ux,uz);if(e.t<=0){for(const g of s.g)if(g!==e&&g.hp>0&&hyp(g.x-e.x,g.z-e.z)<9)g.eil=s.zeit+7;if(s.koop?.rolle!=='gast'&&s.g.length<34)for(let i=0;i<2;i++)Wa.zNeu(s,'zombie');e.zust='komm';e.t=9+s.rnd()*4}}
    else if(e.zust==='greif'){gx=gz=0;if(!s.gf?.some(q=>q.e===e.id%46656))e.zust='komm'}
    else if(e.zust==='pump'){if(e.t<=0){s.ringe.push({x:e.x,z:e.z,r:.4,max:3.6,v:5});E(s,'basswelle',{x:e.x,z:e.z});e.zust='komm';e.t=2.6}}
    else if(e.zust==='ziel'){e.blick=Math.atan2(ux,uz);if(e.t<=0){s.schuss.push({x:e.x+ux*.5,z:e.z+uz*.5,vx:(dx+(Z.vx||0)*.4)/d*5.2,vz:(dz+(Z.vz||0)*.4)/d*5.2,t:0});E(s,'schuss',{x:e.x,z:e.z});e.zust='komm';e.t=1.5+s.rnd()}}
    if(e.pause>0){e.pause-=dt;gx*=.15;gz*=.15}
    const SEP=s.horde?8.5:3.2,nk=nk_(e.x,e.z);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=nk+a*96+b;if(k<0||k>=NKOPF.length)continue;for(let j=NKOPF[k];j>=0;j=NNAECH[j]){const o=GL[j];if(o===e||!o)continue;const x=e.x-o.x,z=e.z-o.z,m=(e.r+o.r)*1.05,D2=x*x+z*z;if(D2<m*m&&D2>1e-6){const D=Math.sqrt(D2);gx+=x/D*(m-D)*SEP;gz+=z/D*(m-D)*SEP}}}
    /* Horde: Die Masse drueckt nicht in die Spieler hinein */if(s.horde&&d<.95&&d>1e-3){const q=(.95-d)*9;gx-=ux*q;gz-=uz*q;if(d<.62){e.x-=ux*(.62-d)*.5;e.z-=uz*(.62-d)*.5}}
    for(const p of SAEULEN){const x=e.x-p[0],z=e.z-p[1],D=hyp(x,z),m=SR+e.r+.12;if(D<m&&D>1e-3){const sg=(x*uz-z*ux)>0?1:-1;gx+=x/D*(m-D)*7+uz*sg*.8;gz+=z/D*(m-D)*7-ux*sg*.8}}
    if(s.art==='endlos'&&s.koop?.rolle!=='gast'&&d>15&&e.zust==='komm'){[e.x,e.z]=randpunkt(s);e.alter=0;e.versetzt=1;continue}
    for(const a of s.autos){const x=e.x-a.x,z=e.z-a.z,D=hyp(x,z),m=1.05+e.r;if(D<m&&D>1e-3){const sg=(x*uz-z*ux)>0?1:-1;gx+=x/D*(m-D)*5+uz*sg*.7;gz+=z/D*(m-D)*5-ux*sg*.7}}
    const zv=s.art==='zombie'?Wa.zLauf(s,e):A.v;e.x+=(gx*zv*lahm*eile*(s.art==='endlos'?1:1+(s.nacht-1)*.08)+e.vx)*dt;e.z+=(gz*zv*lahm*eile*(s.art==='endlos'?1:1+(s.nacht-1)*.08)+e.vz)*dt;const q=Math.exp(-dt*7);e.vx*=q;e.vz*=q;e.lauf=hyp(gx,gz);
    e.x=clamp(e.x,-FELD.x,FELD.x);e.z=clamp(e.z,-FELD.z,FELD.z);if(s.art==='zombie'){Wa.drueck(s,e,Math.min(.33,e.r));if(s.wg&&e.zust==='komm')Wg.stoss(s,e,e.r*.7);if(e.zust==='komm'&&e.art!=='boss')Wa.haltDrin(s,e)}else if(s.arena)K_.klemm(e);
  }
  Pr.zu('zombies');raeumAb(s);
  for(const k of s.linien){if((k.t-=dt)<=0){k.weg=1;E(s,'knall',{x:k.x,z:k.z,r:2.1});flaeche(s,k.x,k.z,2.1,5+s.zeit/40,'auto');if((k.boese||1)&&hyp(h.x-k.x,h.z-k.z)<(k.boese?2:1.5)&&!spreng(s))verletzt(s)}}s.linien=s.linien.filter(k=>!k.weg);
  for(const k of s.gefahr){k.t-=dt;if(k.von&&!s.g.some(e=>e.id===k.von)){k.weg=1;continue}if(k.t<=0){k.weg=1;if(!k.nur){E(s,'schlag',{x:k.x,z:k.z,r:k.r,st:k.st,sl:k.sl,zw:k.zw,tr:k.tr});if(hyp(h.x-k.x,h.z-k.z)<k.r&&!(k.sl&&spreng(s)))verletzt(s);if(k.sl)Bo.nachher(s,k)}}}s.gefahr=s.gefahr.filter(k=>!k.weg);
  for(const k of s.ringe){k.r+=k.v*dt;if(!sp&&!s.fa&&Math.abs(hyp(h.x-k.x,h.z-k.z)-k.r)<.24){k.weg=k.max<5;verletzt(s)}if(k.r>k.max)k.weg=1}s.ringe=s.ringe.filter(k=>!k.weg);
  for(const b of s.schuss){b.t+=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;if(!sp&&hyp(b.x-h.x,b.z-h.z)<.52){b.t=9;if(spreng(s)&&!b.na)E(s,'perlt',{x:h.x,z:h.z});else verletzt(s)}}if(s.art==='zombie')for(const b of s.schuss)if((s.deckung||[]).some(k=>drin(k,b.x,b.z,0)))b.t=9;s.schuss=s.schuss.filter(b=>b.t<4.5&&Math.abs(b.x)<FELD.x+1&&Math.abs(b.z)<FELD.z+1);
  for(const p of s.herzen){p.t+=dt;if(hyp(p.x-h.x,p.z-h.z)<.95){p.t=99;h.hp=Math.min(h.max,h.hp+1);E(s,'herz',{x:p.x,z:p.z})}}s.herzen=s.herzen.filter(p=>p.t<12);
  // Kippe: sieben Sekunden Raucherpause. Du schiesst schneller, der Rauch bremst Gegner. Danach hustest du und bist kurz lahm.
  if(s.husten>0)s.husten-=dt;if(s.rauch>0){s.rauch-=dt;s.fokus=Math.max(s.fokus,.55);if(s.unten)s.rauch=0;else if(s.rauch<=0){s.husten=1.8;E(s,'husten',{x:h.x,z:h.z})}}
  else if(s.art!=='duell'&&!s.kippen.length&&s.modus!=='tot'&&(s.kippT-=dt)<=0){const[x,z]=platz(s,3,6.5);s.kippen.push({x,z,t:0});s.kippT=26+s.rnd()*12;E(s,'kippeDa',{x,z})}
  for(const p of s.kippen){p.t+=dt;if(!s.unten&&hyp(p.x-h.x,p.z-h.z)<1){p.t=99;s.rauch=RAUCH;s.husten=0;E(s,'kippe',{x:p.x,z:p.z})}}s.kippen=s.kippen.filter(p=>p.t<16);
  // Waffenkiste in Endlos und Tour: ein Magazin zum Austoben, danach wieder die Pistole
  if(!NM){Wa.aktiv(s).ewig??=s.w.i===0;if(!s.kisten.length&&(s.kisteT-=dt)<=0){const[x,z]=platz(s,3,6.5),l=['smg','schrot','sturm','magnum','mg','sniper','tesla','brecher','fal','werfer','vektor'];s.kisten.push({x,z,t:0,id:l[Math.floor(s.rnd()*l.length)]});s.kisteT=34;E(s,'kisteDa',{x,z})}
   for(const p of s.kisten){p.t+=dt;if(!s.unten&&hyp(p.x-h.x,p.z-h.z)<1.05){p.t=99;Wa.nimm(s,p.id,false);const w=Wa.aktiv(s);w.res=Math.round(Wa.WAFFE[p.id].mag*2);E(s,'waffeDa',{x:p.x,z:p.z,id:p.id})}}s.kisten=s.kisten.filter(p=>p.t<18)}
  if((!NM||s.spl)&&(s.xp>=s.xpZiel||s.truhe>0)&&(s.modus==='welle'||s.modus==='boss'||s.modus==='pause')&&!s.sprung&&!s.karten){if(s.truhe>0)s.truhe--;else{s.xp-=s.xpZiel;s.stufen++;if(s.art==='endlos'&&s.stufen%5===0)s.h.hp=Math.min(s.h.max,s.h.hp+1);s.xpZiel=s.art==='endlos'||s.spl?Math.round((s.art==='zombie'?1.8:1)*(6+s.stufen*5+s.stufen**1.75*.75)):Math.round(11+s.stufen*5.2)}const k=gibKarten(s);if(k.length){s.vorher=s.modus;s.karten=k;if(s.koop&&!s.koop.lokal&&!s.solo)s.wahlT=WAHLT;else s.modus='wahl';E(s,'wahl')}}
 if(K_.TORE.length&&s.art==='zombie'){const sp=dx=>{const q=s.sprung;if(q){if(q.x0!==undefined)q.x0+=dx;if(q.x1!==undefined)q.x1+=dx}s.h.ax=undefined};K_.tor(h,sp);for(const e of s.g)if(e.hp>0)K_.tor(e);for(const k in s.bots||{}){const m=s.bots[k];if(K_.tor(m)){m.feld=null;m.fT=0;m.zT=Math.min(m.zT||0,.1);m.dort=false}}}
}
