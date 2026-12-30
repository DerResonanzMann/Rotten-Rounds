// Waffen-Level und Aufsaetze. Jede Waffe steigt mit ihren eigenen Kills auf. Level schalten Aufsaetze und Plaetze frei, danach kauft man sie mit Marken.
import{W}from'./sprache.js?v=72412fe8';
export const MAXLV=30,KILLS=n=>n<2?0:Math.round(6*(n-1)**1.7),level=k=>{let n=1;while(n<MAXLV&&k>=KILLS(n+1))n++;return n};
// Plaetze: [Level, Preis]. Von jeder Art passt ein Aufsatz an die Waffe
export const PLATZ=[[2,40],[6,90],[11,180],[18,320],[26,500]];
export const ART={m:['Mündung','Muzzle'],o:['Visier','Optic'],g:['Griff','Grip'],z:['Magazin','Magazine'],s:['Schaft und Abzug','Stock and trigger']};
const LANG=['mp','sturm','mg','sniper','schrot'],OHNE=['pistole',...LANG];
// Neue immer hinten anhaengen: die Reihenfolge geht uebers Netz. e = Wirkung als Faktor (durch: dazu)
export const LISTE=[
 {k:'komp',a:'m',lv:2,p:60,n:['Kompensator','Compensator'],t:['pistole','mp','sturm','mg'],e:{streu:.75,w:.94}},
 {k:'schall',a:'m',lv:5,p:90,n:['Schalldämpfer','Suppressor'],t:['pistole','mp','sturm','sniper'],e:{streu:.85,w:1.08,dmg:.94}},
 {k:'lauf',a:'m',lv:9,p:140,n:['Langer Lauf','Long barrel'],t:['pistole','mp','sturm','mg','sniper'],e:{w:1.2,dmg:1.08,lahm:.96}},
 {k:'choke',a:'m',lv:3,p:80,n:['Würgebohrung','Choke'],t:['schrot'],e:{streu:.65,w:1.12,t:1.06}},
 {k:'schwer',a:'m',lv:15,p:220,n:['Schwerer Lauf','Heavy barrel'],t:LANG,e:{dmg:1.18,t:1.1,lahm:.97}},
 {k:'rot',a:'o',lv:3,p:70,n:['Rotpunktvisier','Red dot sight'],t:OHNE,e:{streu:.82,lade:1.04}},
 {k:'laser',a:'o',lv:8,p:120,n:['Laser','Laser'],t:['pistole','mp','schrot','sturm','mg'],e:{streu:.68,w:.92}},
 {k:'fern',a:'o',lv:12,p:170,n:['Zielfernrohr','Scope'],t:['sturm','mg','sniper'],e:{w:1.25,streu:.8,lahm:.94}},
 {k:'vorder',a:'g',lv:4,p:80,n:['Vordergriff','Foregrip'],t:['mp','sturm','mg','schrot'],e:{streu:.78,lade:1.06}},
 {k:'schnell',a:'g',lv:7,p:110,n:['Schräger Griff','Angled grip'],t:['mp','sturm','mg','schrot'],e:{lade:.85,lahm:1.03,streu:1.1}},
 {k:'bein',a:'g',lv:17,p:240,n:['Zweibein','Bipod'],t:['sturm','mg','sniper'],e:{streu:.55,dmg:1.05,lahm:.9}},
 {k:'gross',a:'z',lv:5,p:100,n:['Erweitertes Magazin','Extended mag'],t:0,e:{mag:1.35,lade:1.12}},
 {k:'flink',a:'z',lv:10,p:140,n:['Schnellmagazin','Fast mag'],t:0,e:{lade:.7,mag:.85}},
 {k:'trommel',a:'z',lv:21,p:320,n:['Trommelmagazin','Drum mag'],t:['mp','sturm','mg'],e:{mag:1.8,lade:1.3,lahm:.94}},
 {k:'panzer',a:'z',lv:16,p:230,n:['Panzerbrechend','Armor piercing'],t:OHNE,e:{durch:2,dmg:.94}},
 {k:'hohl',a:'z',lv:23,p:350,n:['Hohlspitz','Hollow point'],t:OHNE,e:{dmg:1.2,w:.92,durch:-1}},
 {k:'leicht',a:'s',lv:6,p:100,n:['Leichter Schaft','Light stock'],t:LANG,e:{lahm:1.07,lade:.95,streu:1.12}},
 {k:'fest',a:'s',lv:11,p:150,n:['Schwerer Schaft','Heavy stock'],t:LANG,e:{streu:.72,lahm:.95}},
 {k:'abzug',a:'s',lv:14,p:210,n:['Feiner Abzug','Hair trigger'],t:0,e:{t:.87,streu:1.15}}];
export const NR=Object.fromEntries(LISTE.map((q,i)=>[q.k,i]));
export const passt=(A,q)=>(!q.t||q.t.includes(A.typ))&&!(q.e.mag&&A.mag<3)&&!(q.a==='z'&&q.e.mag===1.8&&A.mag<15);
export const fuer=A=>LISTE.filter(q=>passt(A,q)).sort((a,b)=>a.lv-b.lv);
// Werte einer Waffe mit ihren Aufsaetzen
export function rechne(A,l){const o={...A,lahm:A.lahm||1};for(const k of l||[]){const q=LISTE[NR[k]];if(!q)continue;for(const x in q.e)if(x==='durch')o.durch=Math.max(0,o.durch+q.e.durch);else o[x]*=q.e[x];if(q.e.dmg&&o.expl)o.expl*=q.e.dmg}o.mag=Math.max(1,Math.round(o.mag));return o}
const Z=new Map();export const werte=(A,l)=>{const s=A.name+l.join();let o=Z.get(s);if(!o)Z.set(s,o=rechne(A,l));return o};
// Spielstand: profil.auf[Waffe] = {p: gekaufte Plaetze, k: gekaufte Aufsaetze, a: angelegt}
export const stand=(P,id)=>{const o=P.auf?.[id];return{p:Math.max(0,Math.min(PLATZ.length,o?.p|0)),k:Array.isArray(o?.k)?o.k.filter(k=>k in NR):[],a:Array.isArray(o?.a)?o.a.filter(k=>k in NR):[]}};
export function an(P,id,A){const o=stand(P,id),r=[],art=new Set();for(const k of o.a){const q=LISTE[NR[k]];if(r.length>=o.p||art.has(q.a)||!o.k.includes(k)||!passt(A,q))continue;art.add(q.a);r.push(k)}return r}
export const alle=(P,WA)=>{const o={};for(const id in P.auf||{})if(WA[id]){const l=an(P,id,WA[id]);if(l.length)o[id]=l}return o};
export const maske=l=>(l||[]).reduce((a,k)=>a|1<<NR[k],0),ausMaske=m=>LISTE.filter((q,i)=>m>>i&1).map(q=>q.k);
// Anlegen: gleiche Art wird getauscht. Gibt false zurueck, wenn kein Platz frei ist
export function schalte(P,id,A,k){const o=stand(P,id);let l=an(P,id,A);if(l.includes(k))l=l.filter(q=>q!==k);else{const a=LISTE[NR[k]].a;l=l.filter(q=>LISTE[NR[q]].a!==a);if(l.length>=o.p)return false;l.push(k)}(P.auf??={})[id]={p:o.p,k:o.k,a:l};return true}
export function kaufe(P,id,k){const o=stand(P,id);if(k===undefined)o.p++;else if(!o.k.includes(k))o.k.push(k);(P.auf??={})[id]=o}
export const name=q=>W(...q.n),artName=a=>W(...ART[a]);
// Anzeige: [Name, Wert, Text, 1 = mehr ist besser, Vollausschlag]
export const zeilen=A=>[[W('Schaden','Damage'),A.dmg*A.n+(A.expl||0),1,v=>v>=100?Math.round(v):v.toFixed(1),120],[W('Schuss je Minute','Rounds per minute'),60/A.t,1,v=>Math.round(v),1300],[W('Präzision','Accuracy'),100*(1-Math.min(1,A.streu/.4)),1,v=>Math.round(v)+' %',100],[W('Reichweite','Range'),A.w,1,v=>v.toFixed(1)+' m',22],[W('Magazin','Magazine'),A.mag,1,v=>v,120],[W('Nachladen','Reload'),A.lade,0,v=>v.toFixed(2)+' s',5],[W('Durchschlag','Penetration'),A.durch,1,v=>v,8],[W('Beweglichkeit','Mobility'),100*(A.lahm||1),1,v=>Math.round(v)+' %',115]];
const EN={dmg:['Schaden','Damage'],t:['Feuerrate','Fire rate'],streu:['Präzision','Accuracy'],w:['Reichweite','Range'],mag:['Magazin','Magazine'],lade:['Nachladen','Reload'],lahm:['Beweglichkeit','Mobility'],durch:['Durchschlag','Penetration']},KLEIN={t:1,streu:1,lade:1};
export const wirkung=q=>Object.entries(q.e).map(([k,v])=>{const gut=k==='durch'?v>0:KLEIN[k]?v<1:v>1,p=k==='durch'?(v>0?'+':'−')+Math.abs(v):(gut?'+':'−')+Math.round(Math.abs(k==='t'?1/v-1:v-1)*100)+' %';return[gut,W(...EN[k]),p]}).sort((a,b)=>b[0]-a[0]);
// Aussehen: gebaut wie die Waffen (modelle.js), Ursprung ist die Stelle an der Waffe
const F0=['#26282e','#3a3d45','#17181c','#8d929e','#ff3838'];
export const FORMEN={komp:['m',F0,[['r',0,.019,0,.058,0],['k',3,.012,.008,.020,.023,.030],['k',3,.032,.008,.040,.023,.030]]],schall:['m',F0,[['r',2,.022,0,.150,0],['r',1,.0235,.004,.016,0],['r',1,.0235,.134,.146,0]]],lauf:['m',F0,[['r',3,.011,0,.115,0],['r',0,.016,.090,.120,0]]],choke:['m',F0,[['r',3,.025,0,.040,0],['r',0,.021,.040,.056,0]]],schwer:['m',F0,[['r',0,.018,0,.100,0],['r',1,.024,.012,.030,0],['r',1,.024,.044,.062,0],['r',1,.024,.076,.094,0]]],
rot:['o',F0,[['k',0,-.030,-.002,.030,.010,.024],['k',0,-.006,.010,.006,.050,.040],['k',4,-.0066,.019,.0066,.042,.026]]],laser:['o',F0,[['k',0,-.030,-.002,.045,.022,.024],['r',4,.008,.045,.050,.011],['k',1,-.012,.022,.012,.027,.014]]],fern:['o',F0,[['k',0,-.034,-.002,-.018,.020,.020],['k',0,.030,-.002,.046,.020,.020],['r',2,.017,-.075,.075,.034],['r',2,.024,.075,.120,.034],['r',2,.022,-.105,-.070,.034],['r',4,.018,.119,.1215,.034],['k',1,-.008,.048,.008,.062,.016]]],
vorder:['g',F0,[['k',0,-.024,-.012,.024,.002,.026],['v',2,.026,-.013,-.010,.013,-.010,.016,-.088,-.012,-.088]]],schnell:['g',F0,[['v',0,.026,-.050,.002,.045,.002,.045,-.010,-.028,-.050,-.050,-.046]]],bein:['g',F0,[['k',0,-.016,-.018,.020,.002,.040],['r',3,.006,.010,.170,-.016,.024],['r',3,.006,.010,.170,-.016,-.024],['r',2,.010,.160,.178,-.016,.024],['r',2,.010,.160,.178,-.016,-.024]]],
leicht:['s',F0,[['k',3,-.016,-.036,.002,.030,.018]]],fest:['s',F0,[['k',2,-.030,-.058,.002,.040,.042],['k',1,-.020,.040,.075,.054,.030]]]};
