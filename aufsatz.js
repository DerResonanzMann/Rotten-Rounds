// Waffen-Level und Aufsaetze. Jede Waffe steigt mit ihren eigenen Kills auf. Level schalten Aufsaetze und Plaetze frei, danach kauft man sie mit Marken.
import{W}from'./sprache.js?v=b0c9f8e0';
export const MAXLV=30,KILLS=n=>n<2?0:Math.round(6*(n-1)**1.7),level=k=>{let n=1;while(n<MAXLV&&k>=KILLS(n+1))n++;return n};
// Plaetze: [Level, Preis]. Von jeder Art passt ein Aufsatz an die Waffe
export const PLATZ=[[2,100],[6,250],[11,500],[18,900],[26,1500],[30,2200]];
export const ART={m:['Mündung','Muzzle'],l:['Lauf','Barrel'],o:['Visier','Optic'],g:['Griff','Grip'],z:['Magazin','Magazine'],s:['Schaft und Abzug','Stock and trigger']};
const LANG=['mp','sturm','mg','sniper','schrot'],OHNE=['pistole',...LANG];
// Neue immer hinten anhaengen: die Reihenfolge geht uebers Netz. e = Wirkung als Faktor (durch: dazu)
export const LISTE=[
 {k:'komp',a:'m',lv:2,p:160,n:['Kompensator','Compensator'],t:['pistole','mp','sturm','mg'],e:{streu:.75,w:.94}},
 {k:'schall',a:'m',lv:5,p:230,n:['Schalldämpfer','Suppressor'],t:['pistole','mp','sturm','sniper'],e:{streu:.85,w:1.08,dmg:.94}},
 {k:'lauf',a:'l',lv:9,p:360,n:['Langer Lauf','Long barrel'],t:['pistole','mp','sturm','mg','sniper'],e:{w:1.2,dmg:1.08,lahm:.96}},
 {k:'choke',a:'m',lv:3,p:210,n:['Würgebohrung','Choke'],t:['schrot'],e:{streu:.65,w:1.12,t:1.06}},
 {k:'schwer',a:'l',lv:15,p:570,n:['Schwerer Lauf','Heavy barrel'],t:LANG,e:{dmg:1.18,t:1.1,lahm:.97}},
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
 {k:'lampe',a:'g',lv:6,p:240,n:['Taktische Lampe','Tactical light'],t:OHNE,e:{streu:.88,w:1.04}},
 // 0.146: Muendung und Lauf sind zwei Plaetze. Dazu mehr Muendungen, Laeufe, Griffe und Schaefte
 {k:'flammd',a:'m',lv:2,p:140,n:['Flammendämpfer','Flash hider'],t:['pistole',...LANG],e:{streu:.88,lahm:1.02}},
 {k:'kurzd',a:'m',lv:4,p:200,n:['Kurzer Schalldämpfer','Short suppressor'],t:['pistole','mp','sturm'],e:{streu:.9,lahm:1.02,dmg:.97}},
 {k:'trich',a:'m',lv:7,p:290,n:['Entenschnabel','Duckbill'],t:['schrot'],e:{dmg:1.12,streu:1.12,w:1.04}},
 {k:'hai',a:'m',lv:10,p:370,n:['Haifischbremse','Shark brake'],t:['sturm','mg','sniper'],e:{streu:.7,lahm:.97}},
 {k:'krone',a:'m',lv:14,p:500,n:['Zackenkrone','Breacher crown'],t:OHNE,e:{dmg:1.07,w:.94}},
 {k:'titan',a:'m',lv:20,p:760,n:['Titan-Schalldämpfer','Titanium suppressor'],t:['mp','sturm','sniper'],e:{streu:.72,w:1.12,lahm:.95}},
 {k:'stutz',a:'l',lv:3,p:180,n:['Kurzer Lauf','Short barrel'],t:LANG,e:{lahm:1.07,lade:.96,w:.88}},
 {k:'riffel',a:'l',lv:6,p:270,n:['Geriffelter Lauf','Fluted barrel'],t:OHNE,e:{streu:.86,lahm:1.03}},
 {k:'karb',a:'l',lv:12,p:430,n:['Karbonlauf','Carbon barrel'],t:LANG,e:{w:1.1,lahm:1.04,dmg:.97}},
 {k:'kuehl',a:'l',lv:17,p:620,n:['Kühllauf','Cooled barrel'],t:['mp','sturm','mg'],e:{t:.92,lahm:.97}},
 {k:'praez',a:'l',lv:19,p:700,n:['Präzisionslauf','Match barrel'],t:['pistole','mp','sturm','sniper'],e:{streu:.62,w:1.15,t:1.05}},
 {k:'verst',a:'l',lv:25,p:980,n:['Verstärkter Lauf','Reinforced barrel'],t:LANG,e:{dmg:1.15,w:1.08,lahm:.93}},
 {k:'winkel',a:'g',lv:9,p:320,n:['Winkelgriff','Angle foregrip'],t:['mp','sturm','mg','schrot'],e:{streu:.82,lade:.96}},
 {k:'gummi',a:'g',lv:3,p:170,n:['Gummigriff','Rubber grip'],t:OHNE,e:{streu:.87}},
 {k:'finger',a:'g',lv:13,p:450,n:['Fingerstopp','Hand stop'],t:['mp','sturm','schrot','sniper'],e:{lahm:1.06,lade:.94}},
 {k:'panzg',a:'g',lv:20,p:740,n:['Schwerer Griff','Heavy grip'],t:['mp','sturm','mg','schrot'],e:{streu:.62,lahm:.94}},
 {k:'klinge',a:'g',lv:24,p:900,n:['Klingengriff','Blade grip'],t:['mp','sturm','mg','schrot'],e:{dmg:1.08,lahm:1.03,streu:1.06}},
 {k:'draht',a:'s',lv:3,p:170,n:['Drahtschaft','Wire stock'],t:LANG,e:{lahm:1.05,streu:1.05}},
 {k:'skel',a:'s',lv:9,p:330,n:['Skelettschaft','Skeleton stock'],t:LANG,e:{lahm:1.06,lade:.94,streu:1.08}},
 {k:'polst',a:'s',lv:8,p:300,n:['Gepolsterter Schaft','Padded stock'],t:LANG,e:{streu:.82}},
 {k:'takt',a:'s',lv:18,p:660,n:['Taktischer Schaft','Tactical stock'],t:LANG,e:{streu:.76,lade:.93}},
 {k:'schuetz',a:'s',lv:22,p:850,n:['Schützenschaft','Marksman stock'],t:['sturm','sniper','mg'],e:{streu:.55,w:1.1,lahm:.93}}];
/* 0.146: Preise angehoben */for(const q of LISTE)if(q.p)q.p=Math.round(q.p*1.7/10)*10;
/* So viel laenger wird die Waffe durch den Lauf: Die Muendung sitzt vorn darauf */
export const LANGL={lauf:.115,schwer:.095,stutz:.032,riffel:.075,karb:.105,kuehl:.085,praez:.130,verst:.090};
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
export const maske=l=>(l||[]).reduce((a,k)=>a+(k in NR?2**NR[k]:0),0),/* ueber 32 Aufsaetze: rechnen statt Bits schieben, geht bis 53 */ausMaske=m=>LISTE.filter((q,i)=>Math.floor(m/2**i)%2===1).map(q=>q.k);
// Anlegen: gleiche Art wird getauscht. Gibt false zurueck, wenn kein Platz frei ist
export function schalte(P,id,A,k){const o=stand(P,id);let l=an(P,id,A);if(l.includes(k))l=l.filter(q=>q!==k);else{const a=LISTE[NR[k]].a;l=l.filter(q=>LISTE[NR[q]].a!==a);if(l.length>=o.p)return false;l.push(k)}(P.auf??={})[id]={p:o.p,k:o.k,a:l};return true}
export function kaufe(P,id,k){const o=stand(P,id);if(k===undefined)o.p++;else if(!o.k.includes(k))o.k.push(k);(P.auf??={})[id]=o}
export const name=q=>W(...q.n),artName=a=>W(...ART[a]);
// Anzeige: [Name, Wert, Text, 1 = mehr ist besser, Vollausschlag]
export const zeilen=A=>[[W('Schaden','Damage'),A.dmg*A.n+(A.expl||0),1,v=>v>=100?Math.round(v):v.toFixed(1),120],[W('Schuss je Minute','Rounds per minute'),60/A.t,1,v=>Math.round(v),1300],[W('Präzision','Accuracy'),100*(1-Math.min(1,A.streu/.4)),1,v=>Math.round(v)+' %',100],[W('Reichweite','Range'),A.w,1,v=>v.toFixed(1)+' m',22],[W('Magazin','Magazine'),A.mag,1,v=>v,120],[W('Nachladen','Reload'),A.lade,0,v=>v.toFixed(2)+' s',5],[W('Durchschlag','Penetration'),A.durch,1,v=>v,8],[W('Beweglichkeit','Mobility'),100*(A.lahm||1),1,v=>Math.round(v)+' %',115]];
const EN={dmg:['Schaden','Damage'],t:['Feuerrate','Fire rate'],streu:['Präzision','Accuracy'],w:['Reichweite','Range'],mag:['Magazin','Magazine'],lade:['Nachladen','Reload'],lahm:['Beweglichkeit','Mobility'],durch:['Durchschlag','Penetration']},KLEIN={t:1,streu:1,lade:1};
export const wirkung=(q,A)=>Object.entries(q.e).map(([k,v])=>{if(k==='mag'&&A){const n=Math.max(1,Math.round(A.mag*v)),d=n-A.mag;return[d>=0,W('Magazin','Magazine'),W(`${n} Schuss`,`${n} rounds`)+` (${d<0?'−':'+'}${Math.abs(d)})`]}const gut=k==='durch'?v>0:KLEIN[k]?v<1:v>1,p=k==='durch'?(v>0?'+':'−')+Math.abs(v):(gut?'+':'−')+Math.round(Math.abs(k==='t'?1/v-1:v-1)*100)+' %';return[gut,W(...EN[k]),p]}).sort((a,b)=>b[0]-a[0]);
// Aussehen: gebaut wie die Waffen (modelle.js), Ursprung ist die Stelle an der Waffe
const F0=['#26282e','#3a3d45','#17181c','#8d929e','#ff3838'];
export const FORMEN={komp:['m',F0,[['r',0,.019,0,.058,0],['k',3,.012,.008,.020,.023,.030],['k',3,.032,.008,.040,.023,.030]]],schall:['m',F0,[['r',2,.022,0,.150,0],['r',1,.0235,.004,.016,0],['r',1,.0235,.134,.146,0]]],lauf:['m',F0,[['r',3,.011,0,.115,0],['r',0,.016,.090,.120,0]]],choke:['m',F0,[['r',3,.025,0,.040,0],['r',0,.021,.040,.056,0]]],schwer:['m',F0,[['r',0,.018,0,.100,0],['r',1,.024,.012,.030,0],['r',1,.024,.044,.062,0],['r',1,.024,.076,.094,0]]],
rot:['o',F0,[['k',0,-.030,-.002,.030,.010,.024],['p',0,.0178,.0022,-.006,.010,.006,.050],['k',0,-.006,.0470,.006,.0505,.040],['k',0,-.004,.0095,.004,.0135,.026],['g',0,.0155,-.001,.0135,.0465],['k',4,-.004,.0475,.002,.049,.008]]],laser:['o',F0,[['k',0,-.030,-.002,.045,.022,.024],['r',4,.008,.045,.050,.011],['k',1,-.012,.022,.012,.027,.014]]],fern:['o',F0,[['k',0,-.034,-.002,-.018,.020,.020],['k',0,.030,-.002,.046,.020,.020],['r',2,.017,-.075,.075,.034],['r',2,.024,.075,.120,.034],['r',2,.022,-.105,-.070,.034],['c',2,.017,.024,.062,.078,.034],['l',7,0.0205,0.1216,0.034,1,0],['l',6,0.019,-0.1062,0.034,-1,0.2],['r',3,.0232,-.1055,-.098,.034],['k',1,-.008,.048,.008,.060,.016],['d',3,.0085,0,.034,.056]]],
vorder:['g',F0,[['k',0,-.024,-.012,.024,.002,.026],['v',2,.026,-.013,-.010,.013,-.010,.016,-.088,-.012,-.088]]],schnell:['g',F0,[['v',0,.026,-.050,.002,.045,.002,.045,-.010,-.028,-.050,-.050,-.046]]],bein:['g',F0,[['k',0,-.016,-.018,.020,.002,.040],['r',3,.006,.010,.170,-.016,.024],['r',3,.006,.010,.170,-.016,-.024],['r',2,.010,.160,.178,-.016,.024],['r',2,.010,.160,.178,-.016,-.024]]],
leucht:['o',['#26282e','#3a3d45','#17181c','#8d929e','#7dff9e'],[['k',0,-.024,-.003,-.012,.011,.032],['k',4,-.0246,.011,-.018,.019,.030],['k',0,.060,-.003,.070,.012,.010],['k',4,.0595,.012,.069,.022,.007]]],
mini:['o',F0,[['k',0,-.020,-.003,.022,.007,.026],['k',1,-.004,.0345,.005,.0375,.032],['p',1,.0140,.0018,-.004,.006,.005,.036],['g',0,.0125,0,.0075,.0345]]],
holo:['o',['#26282e','#3a3d45','#17181c','#8d929e','#ff4a2a'],[['k',0,-.045,-.003,.045,.012,.032],['k',2,-.020,.010,.040,.022,.036],['k',1,-.028,.0530,.004,.0575,.044],['p',1,.0198,.0024,-.028,.010,.004,.055],['g',1,.0175,-.012,.0125,.0535]]],
tube:['o',['#26282e','#3a3d45','#17181c','#8d929e','#ff3838'],[['k',0,-.020,-.003,.020,.016,.022],['r',2,.021,-.045,.045,.034],['r',1,.0235,-.047,-.038,.034],['r',1,.0235,.038,.047,.034],['l',6,0.019,-0.0478,0.034,-1,0.62],['l',7,0.019,0.0478,0.034,1,0],['r',3,.007,-.006,.006,.060]]],
prisma:['o',['#2b2d33','#3a4038','#17181c','#8d929e','#ffb04a'],[['k',0,-.030,-.003,.030,.012,.026],['v',1,.034,-.045,.012,.030,.012,.050,.020,.050,.046,.020,.056,-.030,.052,-.045,.044],['r',2,.019,-.062,-.044,.031],['r',2,.022,.048,.072,.033],['l',7,0.0185,0.0726,0.033,1,0],['l',6,0.016,-0.0626,0.031,-1,0.28],['k',4,-.020,.055,.030,.060,.006]]],
nacht:['o',['#2b2d33','#3a4038','#17181c','#8d929e','#4dff86'],[['k',0,-.040,-.003,.045,.014,.030],['k',1,-.060,.012,.060,.056,.040],['r',2,.023,.058,.084,.034],['l',7,0.0195,0.0846,0.034,1,0],['r',2,.018,-.088,-.058,.034],['l',6,0.0152,-0.0888,0.034,-1,1.5],['k',2,-.030,.056,.010,.068,.022],['k',4,-.024,.0675,-.016,.0695,.008]]],
therm:['o',['#2b2d33','#4b4a40','#17181c','#8d929e','#ff7a1f'],[['k',0,-.045,-.003,.050,.014,.032],['v',1,.050,-.070,.012,.060,.012,.080,.024,.080,.054,.060,.064,-.070,.060],['r',2,.024,.078,.100,.038],['l',7,0.0205,0.1006,0.038,1,0],['k',2,-.082,.016,-.068,.056,.044],['g',2.5,.0175,-.0826,.021,.051,6],['k',3,-.050,.060,-.010,.070,.018]]],
weit:['o',F0,[['k',0,-.050,-.003,-.032,.022,.022],['k',0,.050,-.003,.068,.022,.022],['r',2,.017,-.110,.120,.038],['r',2,.029,.120,.185,.038],['r',1,.031,.178,.190,.038],['r',2,.024,-.160,-.105,.038],['c',2,.017,.029,.100,.124,.038],['l',7,0.0262,0.1908,0.038,1,0],['l',6,0.0205,-0.1608,0.038,-1,0.12],['r',3,.0252,-.1605,-.152,.038],['k',1,-.010,.052,.010,.074,.018],['k',3,-.008,.030,.008,.046,.052]]],
bremse:['m',F0,[['r',0,.019,0,.018,0],['r',2,.013,.016,.060,0],['r',1,.022,.024,.032,0],['r',1,.022,.040,.048,0],['r',0,.020,.056,.066,0]]],
stummel:['g',F0,[['k',0,-.022,-.010,.022,.002,.026],['v',2,.030,-.015,-.008,.015,-.008,.017,-.046,-.013,-.050]]],
lampe:['g',['#26282e','#3a3d45','#17181c','#8d929e','#fff2c0'],[['k',0,-.020,-.010,.022,.002,.024],['r',2,.013,-.030,.040,-.020],['r',1,.017,.036,.056,-.020],['r',4,.0135,.0555,.0572,-.020]]],
gross:['z',F0,[['k',0,-.021,-.046,.021,.006,.030],['k',3,-.024,-.052,.024,-.044,.034]]],
flink:['z',F0,[['k',1,-.024,-.012,.024,.004,.032],['k',3,-.012,-.040,-.006,-.010,.014],['k',3,.006,-.040,.012,-.010,.014],['k',3,-.012,-.046,.012,-.039,.014]]],
trommel:['z',F0,[['d',0,.056,.004,.020,.050],['d',1,.040,.004,.020,.056],['d',3,.012,.004,.020,.060]]],
panzer:['z',['#26282e','#3a3d45','#17181c','#8d929e','#3ddf7c'],[['k',4,-.024,.010,.024,.020,.034],['k',0,-.024,-.010,.024,.002,.034]]],
hohl:['z',['#26282e','#3a3d45','#17181c','#8d929e','#ffb02e'],[['k',4,-.024,.010,.024,.020,.034],['k',0,-.024,-.010,.024,.002,.034]]],
abzug:['a',['#26282e','#3a3d45','#17181c','#8d929e','#ff3838'],[['v',4,.010,-.006,.012,.004,.012,.003,-.006,.010,-.018,.003,-.020,-.005,-.006]]],
leicht:['s',F0,[['k',3,-.016,-.036,.002,.030,.018]]],flammd:['m',F0,[['r',0,.015,0,.020,0],['k',0,.018,.006,.062,.013,.006],['k',0,.018,-.013,.062,-.006,.006],['k',0,.018,-.003,.062,.003,.026],['r',1,.017,.018,.024,0]]],
kurzd:['m',F0,[['r',2,.024,0,.078,0],['r',1,.0255,.004,.014,0],['r',3,.0255,.066,.072,0]]],
trich:['m',F0,[['r',0,.022,0,.018,0],['v',2,.060,.014,-.012,.060,-.016,.060,.016,.014,.012],['k',1,.054,-.018,.062,.018,.066]]],
hai:['m',F0,[['r',0,.021,0,.062,0],['v',3,.046,.006,-.014,.020,-.022,.020,.022,.006,.014],['v',3,.046,.026,-.014,.040,-.022,.040,.022,.026,.014],['v',3,.040,.046,-.012,.058,-.018,.058,.018,.046,.012]]],
krone:['m',F0,[['r',0,.022,0,.040,0],['r',3,.0235,.006,.014,0],['v',3,.008,.038,.008,.066,.016,.038,.022],['v',3,.008,.038,-.022,.066,-.016,.038,-.008],['v',3,.040,.038,-.005,.064,.000,.038,.005]]],
titan:['m',['#8d929e','#c9ced8','#6d727d','#e6eaf2','#ff3838'],[['r',0,.027,0,.185,0],['r',1,.0285,.004,.020,0],['r',2,.0285,.050,.056,0],['r',2,.0285,.090,.096,0],['r',2,.0285,.130,.136,0],['r',3,.0285,.172,.182,0]]],
stutz:['m',F0,[['r',0,.020,0,.034,0],['r',3,.0215,.022,.030,0]]],
riffel:['m',F0,[['r',3,.013,0,.078,0],['r',0,.0165,.006,.012,0],['r',0,.0165,.020,.026,0],['r',0,.0165,.034,.040,0],['r',0,.0165,.048,.054,0],['r',0,.0165,.062,.068,0]]],
karb:['m',['#101216','#23262d','#17181c','#8d929e','#ff3838'],[['r',0,.017,0,.108,0],['r',1,.0178,.010,.030,0],['r',1,.0178,.050,.070,0],['r',3,.0185,.096,.108,0]]],
kuehl:['m',['#26282e','#3a3d45','#17181c','#8d929e','#59c8ff'],[['r',3,.012,0,.088,0],['r',0,.024,.006,.012,0],['r',0,.024,.020,.026,0],['r',0,.024,.034,.040,0],['r',0,.024,.048,.054,0],['r',0,.024,.062,.068,0],['r',4,.0135,.074,.080,0]]],
praez:['m',F0,[['r',3,.0145,0,.133,0],['r',0,.018,0,.030,0],['r',1,.0165,.118,.133,0]]],
verst:['m',F0,[['r',0,.023,0,.092,0],['k',1,.010,-.026,.080,-.018,.030],['k',1,.010,.018,.080,.026,.030],['r',3,.0245,.078,.090,0]]],
winkel:['g',F0,[['k',0,-.028,-.010,.034,.002,.026],['v',2,.028,.032,-.008,-.026,-.008,-.030,-.030,-.010,-.050,.012,-.044]]],
gummi:['g',['#17181c','#2a2c32','#101114','#8d929e','#ff3838'],[['k',0,-.040,-.010,.044,.002,.038],['k',1,-.034,-.014,-.026,.004,.041],['k',1,-.014,-.014,-.006,.004,.041],['k',1,.006,-.014,.014,.004,.041],['k',1,.026,-.014,.034,.004,.041]]],
finger:['g',F0,[['k',0,-.022,-.009,.022,.002,.026],['v',2,.026,.004,-.008,.020,-.008,.022,-.034,.010,-.032]]],
panzg:['g',F0,[['k',0,-.030,-.014,.030,.002,.034],['v',2,.036,-.018,-.012,.018,-.012,.022,-.096,-.018,-.098],['k',3,-.021,-.106,.025,-.094,.040]]],
klinge:['g',['#26282e','#3a3d45','#17181c','#d5dbe6','#ff3838'],[['k',0,-.024,-.012,.024,.002,.026],['v',2,.026,-.014,-.010,.012,-.010,.014,-.070,-.012,-.070],['v',3,.006,.012,-.060,.014,-.070,.120,-.052,.090,-.044]]],
draht:['s',F0,[['k',3,-.090,.026,.004,.033,.008],['k',3,-.086,-.046,.004,-.039,.008],['k',3,-.096,-.050,-.088,.034,.030]]],
skel:['s',F0,[['v',0,.018,.004,.026,-.110,.030,-.114,.018,.004,.012],['v',0,.018,.004,-.030,-.100,-.066,-.112,-.064,.004,-.044],['k',2,-.124,-.070,-.108,.036,.030]]],
polst:['s',['#26282e','#3a3d45','#5a3a28','#8d929e','#ff3838'],[['k',2,-.030,-.058,.002,.040,.040],['k',2,-.026,.038,.062,.052,.034]]],
takt:['s',F0,[['k',0,-.050,-.010,.004,.030,.026],['k',1,-.100,-.050,-.046,.040,.034],['k',2,-.112,-.056,-.098,.046,.038],['k',3,-.088,-.030,-.060,-.018,.037]]],
schuetz:['s',['#3a3226','#4b4030','#17181c','#8d929e','#ff3838'],[['v',0,.034,.004,.028,-.120,.032,-.124,-.070,-.090,-.072,.004,-.026],['k',1,-.110,.032,-.030,.052,.030],['k',2,-.138,-.074,-.122,.038,.038]]],
fest:['s',F0,[['k',2,-.030,-.058,.002,.040,.042],['k',1,-.020,.040,.075,.054,.030]]]};
