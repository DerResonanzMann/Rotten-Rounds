// Waffen-Level und Aufsaetze. Jede Waffe steigt mit ihren eigenen Kills auf. Level schalten Aufsaetze und Plaetze frei, danach kauft man sie mit Marken.
import{W}from'./sprache.js?v=25a5de85';
export const MAXLV=30,KILLS=n=>n<2?0:Math.round(6*(n-1)**1.7),level=k=>{let n=1;while(n<MAXLV&&k>=KILLS(n+1))n++;return n};
// Plaetze: [Level, Preis]. Von jeder Art passt ein Aufsatz an die Waffe
export const PLATZ=[[2,100],[6,250],[11,500],[18,900],[26,1500]];
export const ART={m:['Mündung','Muzzle'],o:['Visier','Optic'],g:['Griff','Grip'],z:['Magazin','Magazine'],s:['Schaft und Abzug','Stock and trigger']};
const LANG=['mp','sturm','mg','sniper','schrot'],OHNE=['pistole',...LANG];
// Neue immer hinten anhaengen: die Reihenfolge geht uebers Netz. e = Wirkung als Faktor (durch: dazu)
export const LISTE=[
 {k:'komp',a:'m',lv:2,p:160,n:['Kompensator','Compensator'],t:['pistole','mp','sturm','mg'],e:{streu:.75,w:.94}},
 {k:'schall',a:'m',lv:5,p:230,n:['Schalldämpfer','Suppressor'],t:['pistole','mp','sturm','sniper'],e:{streu:.85,w:1.08,dmg:.94}},
 {k:'lauf',a:'m',lv:9,p:360,n:['Langer Lauf','Long barrel'],t:['pistole','mp','sturm','mg','sniper'],e:{w:1.2,dmg:1.08,lahm:.96}},
 {k:'choke',a:'m',lv:3,p:210,n:['Würgebohrung','Choke'],t:['schrot'],e:{streu:.65,w:1.12,t:1.06}},
 {k:'schwer',a:'m',lv:15,p:570,n:['Schwerer Lauf','Heavy barrel'],t:LANG,e:{dmg:1.18,t:1.1,lahm:.97}},
 {k:'rot',a:'o',lv:3,p:180,n:['Rotpunktvisier','Red dot sight'],t:OHNE,e:{streu:.82,lade:1.04}},
 {k:'laser',a:'o',lv:8,p:310,n:['Laser','Laser'],t:['pistole','mp','schrot','sturm','mg'],e:{streu:.68,w:.92}},
 {k:'fern',a:'o',lv:12,p:440,n:['Zielfernrohr','Scope'],z:1,t:['sturm','mg','sniper'],e:{w:1.25,streu:.8,lahm:.94}},
 {k:'vorder',a:'g',lv:4,p:210,n:['Vordergriff','Foregrip'],t:['mp','sturm','mg','schrot'],e:{streu:.78,lade:1.06}},
 {k:'schnell',a:'g',lv:7,p:290,n:['Schräger Griff','Angled grip'],t:['mp','sturm','mg','schrot'],e:{lade:.85,lahm:1.03,streu:1.1}},
 {k:'bein',a:'g',lv:17,p:620,n:['Zweibein','Bipod'],t:['sturm','mg','sniper'],e:{streu:.55,dmg:1.05,lahm:.9}},
 {k:'gross',a:'z',lv:5,p:260,n:['Erweitertes Magazin','Extended mag'],t:0,e:{mag:1.35,lade:1.12}},
 {k:'flink',a:'z',lv:10,p:360,n:['Schnellmagazin','Fast mag'],t:0,e:{lade:.7,mag:.85}},
 {k:'trommel',a:'z',lv:21,p:830,n:['Trommelmagazin','Drum mag'],t:['mp','sturm','mg'],e:{mag:1.8,lade:1.3,lahm:.94}},
 {k:'panzer',a:'z',lv:16,p:600,n:['Panzerbrechend','Armor piercing'],t:OHNE,e:{durch:2,dmg:.94}},
 {k:'hohl',a:'z',lv:23,p:910,n:['Hohlspitz','Hollow point'],t:OHNE,e:{dmg:1.2,w:.92,durch:-1}},
 {k:'leicht',a:'s',lv:6,p:260,n:['Leichter Schaft','Light stock'],t:LANG,e:{lahm:1.07,lade:.95,streu:1.12}},
 {k:'fest',a:'s',lv:11,p:390,n:['Schwerer Schaft','Heavy stock'],t:LANG,e:{streu:.72,lahm:.95}},
 {k:'abzug',a:'s',lv:14,p:550,n:['Feiner Abzug','Hair trigger'],t:0,e:{t:.87,streu:1.15}},
 // 0.137: mehr Visiere und Kleinteile. z = zum Durchschauen (Fernrohrbild)
 {k:'leucht',a:'o',lv:2,p:120,n:['Leuchtkimme','Glow sights'],t:OHNE,e:{streu:.88,lade:.96}},
 {k:'mini',a:'o',lv:4,p:210,n:['Mini-Reflexvisier','Mini reflex sight'],t:OHNE,e:{streu:.86,lahm:1.03}},
 {k:'holo',a:'o',lv:7,p:300,n:['Holovisier','Holo sight'],t:['pistole',...LANG],e:{streu:.74,w:1.05,lade:1.05}},
 {k:'tube',a:'o',lv:10,p:360,n:['Röhrenvisier','Tube sight'],t:LANG,e:{streu:.75,w:1.1,lahm:.97}},
 {k:'prisma',a:'o',lv:15,p:520,z:1,n:['Prismenvisier 3x','Prism sight 3x'],t:['mp','sturm','mg','sniper'],e:{w:1.18,streu:.72,lahm:.96}},
 {k:'nacht',a:'o',lv:18,p:640,n:['Nachtsichtvisier','Night vision sight'],t:LANG,e:{streu:.66,w:1.14,lahm:.93}},
 {k:'therm',a:'o',lv:22,p:820,z:1,n:['Wärmebildvisier','Thermal sight'],t:['sturm','mg','sniper'],e:{streu:.6,w:1.2,lahm:.91}},
 {k:'weit',a:'o',lv:26,p:1050,z:1,n:['Zielfernrohr 8x','Scope 8x'],t:['sturm','sniper'],e:{w:1.4,streu:.6,dmg:1.06,lahm:.88}},
 {k:'bremse',a:'m',lv:12,p:420,n:['Mündungsbremse','Muzzle brake'],t:['pistole',...LANG],e:{t:.94,streu:.9,w:.95}},
 {k:'stummel',a:'g',lv:11,p:360,n:['Stummelgriff','Stubby grip'],t:['mp','sturm','mg','schrot'],e:{streu:.84,lahm:1.05}},
 {k:'lampe',a:'g',lv:6,p:240,n:['Taktische Lampe','Tactical light'],t:OHNE,e:{streu:.88,w:1.04}}];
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
leucht:['o',['#26282e','#3a3d45','#17181c','#8d929e','#7dff9e'],[['k',0,-.024,-.003,-.012,.011,.032],['k',4,-.0246,.011,-.018,.019,.030],['k',0,.060,-.003,.070,.012,.010],['k',4,.0595,.012,.069,.022,.007]]],
mini:['o',F0,[['k',0,-.020,-.003,.022,.007,.026],['v',1,.034,-.004,.006,.006,.006,.004,.037,-.006,.037],['k',4,-.0046,.012,.0002,.031,.024]]],
holo:['o',['#26282e','#3a3d45','#17181c','#8d929e','#ff4a2a'],[['k',0,-.045,-.003,.045,.012,.032],['k',2,-.020,.010,.040,.022,.036],['v',1,.044,-.030,.012,.006,.012,.000,.056,-.024,.056],['k',4,-.0315,.020,.0025,.048,.032]]],
tube:['o',['#26282e','#3a3d45','#17181c','#8d929e','#ff3838'],[['k',0,-.020,-.003,.020,.016,.022],['r',2,.021,-.045,.045,.034],['r',1,.0235,-.047,-.038,.034],['r',1,.0235,.038,.047,.034],['r',4,.0165,-.0476,-.046,.034],['r',4,.0165,.046,.0476,.034],['r',3,.007,-.006,.006,.060]]],
prisma:['o',['#2b2d33','#3a4038','#17181c','#8d929e','#ffb04a'],[['k',0,-.030,-.003,.030,.012,.026],['v',1,.034,-.045,.012,.030,.012,.050,.020,.050,.046,.020,.056,-.030,.052,-.045,.044],['r',2,.019,-.062,-.044,.031],['r',2,.022,.048,.072,.033],['r',4,.017,.071,.0726,.033],['k',4,-.020,.055,.030,.060,.006]]],
nacht:['o',['#2b2d33','#3a4038','#17181c','#8d929e','#4dff86'],[['k',0,-.040,-.003,.045,.014,.030],['k',1,-.060,.012,.060,.056,.040],['r',2,.023,.058,.084,.034],['r',4,.018,.083,.0846,.034],['r',2,.018,-.088,-.058,.034],['r',4,.013,-.0888,-.087,.034],['k',2,-.030,.056,.010,.068,.022],['k',4,-.024,.0675,-.016,.0695,.008]]],
therm:['o',['#2b2d33','#4b4a40','#17181c','#8d929e','#ff7a1f'],[['k',0,-.045,-.003,.050,.014,.032],['v',1,.050,-.070,.012,.060,.012,.080,.024,.080,.054,.060,.064,-.070,.060],['r',2,.024,.078,.100,.038],['r',4,.019,.099,.1006,.038],['k',2,-.082,.016,-.068,.056,.044],['k',4,-.0828,.022,-.0815,.050,.036],['k',3,-.050,.060,-.010,.070,.018]]],
weit:['o',F0,[['k',0,-.050,-.003,-.032,.022,.022],['k',0,.050,-.003,.068,.022,.022],['r',2,.017,-.110,.120,.038],['r',2,.029,.120,.185,.038],['r',1,.031,.178,.190,.038],['r',2,.024,-.160,-.105,.038],['r',4,.024,.189,.1906,.038],['k',1,-.010,.052,.010,.074,.018],['k',3,-.008,.030,.008,.046,.052]]],
bremse:['m',F0,[['r',0,.019,0,.018,0],['r',2,.013,.016,.060,0],['r',1,.022,.024,.032,0],['r',1,.022,.040,.048,0],['r',0,.020,.056,.066,0]]],
stummel:['g',F0,[['k',0,-.022,-.010,.022,.002,.026],['v',2,.030,-.015,-.008,.015,-.008,.017,-.046,-.013,-.050]]],
lampe:['g',['#26282e','#3a3d45','#17181c','#8d929e','#fff2c0'],[['k',0,-.020,-.010,.022,.002,.024],['r',2,.013,-.030,.040,-.020],['r',1,.017,.036,.056,-.020],['r',4,.0135,.0555,.0572,-.020]]],
gross:['z',F0,[['k',0,-.021,-.046,.021,.006,.030],['k',3,-.024,-.052,.024,-.044,.034]]],
flink:['z',F0,[['k',1,-.024,-.012,.024,.004,.032],['k',3,-.012,-.040,-.006,-.010,.014],['k',3,.006,-.040,.012,-.010,.014],['k',3,-.012,-.046,.012,-.039,.014]]],
trommel:['z',F0,[['d',0,.056,.004,.020,.050],['d',1,.040,.004,.020,.056],['d',3,.012,.004,.020,.060]]],
panzer:['z',['#26282e','#3a3d45','#17181c','#8d929e','#3ddf7c'],[['k',4,-.024,.010,.024,.020,.034],['k',0,-.024,-.010,.024,.002,.034]]],
hohl:['z',['#26282e','#3a3d45','#17181c','#8d929e','#ffb02e'],[['k',4,-.024,.010,.024,.020,.034],['k',0,-.024,-.010,.024,.002,.034]]],
abzug:['a',['#26282e','#3a3d45','#17181c','#8d929e','#ff3838'],[['v',4,.010,-.006,.012,.004,.012,.003,-.006,.010,-.018,.003,-.020,-.005,-.006]]],
leicht:['s',F0,[['k',3,-.016,-.036,.002,.030,.018]]],fest:['s',F0,[['k',2,-.030,-.058,.002,.040,.042],['k',1,-.020,.040,.075,.054,.030]]]};
