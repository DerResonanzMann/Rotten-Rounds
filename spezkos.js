// Spezial-Kosmetik: lebende Effekte an der Figur (mantel.js). Nummer = Platz in LISTE und wird gespeichert, darum nur hinten anhaengen
import{schweif,nurFuer}from'./kleiddev.js?v=0a330d88';import{FX as PFX}from'./prestige.js?v=0a330d88';import{LISTE as SP,DAZU,KRAFT,ALT_N}from'./spezialtarn.js?v=0a330d88';import{zielNeu}from'./ziele.js?v=0a330d88';
/* 0.146: Preise steigen, starke Sachen kosten vier Stellen */
export{teuer}from'./preise.js?v=0a330d88';
export const ORT=['koerper','hand','fuss','kopf','ruecken'],ORTN=[['Körper','Body'],['Hände','Hands'],['Füße','Feet'],['Kopf','Head'],['Rücken','Back'],['Ganzer Körper','Whole body'],['Kopf und Rücken','Head and back'],['Schweife','Tails']];
/* Wort de|en, Rang je Ort */
const W=`flamme|Flammen|Flame|5
blitz|Blitz|Lightning|6
tentakel|Tentakel|Tentacle|5
eis|Frost|Frost|4
runen|Runen|Rune|5
blut|Blut|Blood|4
schatten|Schatten|Shadow|4
laser|Laser|Laser|4
disko|Disco|Disco|3
ranke|Dornen|Thorn|3
glitch|Störungs|Glitch|4
sog|Strudel|Vortex|6
sterne|Sternen|Star|5
schall|Bass|Bass|2
ketten|Ketten|Chain|3
netz|Spinnen|Spider|3
augen|Augen|Eye|6
zaehne|Zahn|Tooth|5
schleim|Schleim|Slime|2
helix|Gen|Gene|3
code|Code|Code|4
waben|Waben|Honeycomb|3
galaxie|Galaxie|Galaxy|6
draht|Stachel|Barbed|2
gitter|Neon|Neon|2
sirene|Alarm|Alarm|3
funken|Funken|Spark|2
saege|Sägen|Saw|5
blasen|Blasen|Bubble|2
holo|Holo|Hologram|4`.split('\n').map(z=>z.split('|')),T=[['mantel','Cloak'],['fäuste','Fists'],['schritte','Steps'],['krone','Crown'],['schwingen','Wings']],
 GELD=[0,0,1000,1800,3200],ZIEL=[['lv',45],['pl',3020],['bossr',12],['pl',6030],['uk_c_schock',300],['pl',9040],['dunkk',2500],['pl',12020],['lv',90],['pl',15050]],HART=[['pl',18030],['bossr',40],['pl',22040],['geheim',12],['pl',26020],['kr_10',30],['pl',30030],['1m_sauber',6]];
let z5=0,z6=0;
/* Erst alle Effekte fuer den Koerper, dann Haende und so weiter. Koerper und Fluegel sind teurer */
export const LISTE=ORT.flatMap((o,j)=>W.map(([a,de,en,r],i)=>{r=+r;const alt=SP.slice(0,ALT_N).filter(q=>q.a===a&&q.r>3&&q.re===undefined),q=alt[(j*2+i)%alt.length]||SP[0],f=q.f.split(' ').map(h=>[0,2,4].map(k=>(parseInt(h.slice(k,k+2),16)/255)**2.2));
 const p=r<5?Math.round(GELD[r]*[1.5,1,.8,1.1,1.6][j]/50)*50:r===5?ZIEL[z5++%ZIEL.length]:HART[z6++%HART.length];return{o:j,a,r,f,s:((i*7+j*3)%23)/23,b:r>4?DAZU[a]:'',K:KRAFT[Math.max(4,r)],p,de:de+T[j][0],en:en+' '+T[j][1]}}));
/* 150 und 151 gehoeren dem Macher: Blitze ueber den ganzen Koerper, dazu Flammen und Runen um Kopf und Fluegel */
const FM=(...l)=>l.map(h=>[0,2,4].map(k=>(parseInt(h.slice(k,k+2),16)/255)**2.2));
LISTE.push({o:5,a:'blitz',r:6,f:FM('b06bff','ffb21c'),s:.2,b:'flamme',K:KRAFT[6],p:['macher',1],de:'Schöpferblitze',en:'Creator lightning'},{o:6,a:'runen',r:6,f:FM('ffb21c','7a3cff'),s:.6,b:'blitz',K:KRAFT[6],p:['macher',1],de:'Schöpferaura',en:'Creator aura'});
/* Ab 152 (0.147.0): zwoelf neue Effekte an allen fuenf Orten, dazu die alten als Untoten-Ausgabe mit einem der neuen Effekte darueber */
{const NW=`haende|Hände|Hand
schaedel|Schädel|Skull
spinnen|Arachniden|Arachnid
hirn|Hirn|Brain
geister|Geister|Ghost
atom|Atom|Atom
feuerwerk|Feuerwerks|Firework
magma|Magma|Magma
fledermaus|Fledermaus|Bat
zahnrad|Uhrwerk|Clockwork
maden|Maden|Maggot
splitter|Splitter|Shard`.split('\n').map(z=>z.split('|')),f_=h=>h.split(' ').map(h=>[0,2,4].map(k=>(parseInt(h.slice(k,k+2),16)/255)**2.2));
 ORT.slice(0,5).forEach((o,j)=>NW.forEach(([a,de,en],i)=>{const alt=SP.filter(q=>q.a===a&&q.r>4&&q.re===undefined),q=alt[(j+i)%alt.length],r=5+(i+j)%2,t=T[j][0];LISTE.push({o:j,a,r,f:f_(q.f),s:((i*5+j*7)%23)/23,b:r>5?DAZU[a]:'',K:KRAFT[6],p:zielNeu(50,j*12+i,r,0,.3),de:de+t,en:en+' '+T[j][1]})}));
 [0,3,4].forEach((j,jj)=>W.forEach(([a,de,en],i)=>{const alt=SP.slice(0,ALT_N).filter(q=>q.a===a&&q.r>2&&q.re===undefined),q=alt[(j+i*3+1)%alt.length],r=i%3?5:6;LISTE.push({o:j,a,r,f:f_(q.f).reverse(),s:((i*11+j*5)%23)/23,b:NW[(i+jj*5)%12][0],K:KRAFT[6],p:zielNeu(51,jj*30+i,r,0,.3),de:'Untoten-'+de+T[j][0],en:'Undead '+en+' '+T[j][1]})}))}
/* Ganz hinten: Schoepferflammen (DEV) und das Geschenk */LISTE.push({o:6,a:'flamme',r:6,f:FM('ff6a10','ffe04a'),s:.3,b:'blitz',K:KRAFT[6],p:['macher',1],de:'Schöpferflammen',en:'Creator flames'},{o:5,a:'sterne',r:6,f:FM('1f7bff','7fe8ff'),s:.5,b:'funken',K:KRAFT[6].map(v=>v*.7),p:['fluff',1],de:'Fuchsfeuer',en:'Foxfire'},{o:7,a:'flamme',r:6,f:FM('0f5cff','4fc8ff'),s:.2,b:'blitz',K:[.62,.80,1.05,.80],p:['fluff',1],de:'Brennende Schweife',en:'Burning tails'});
/* 0.149.0, wieder nur angehaengt: Untoten-Ausgaben auch fuer Haende und Fuesse, damit jede Art von Kopf bis Fuss da ist.
   Danach die Sets: fuer jede Stelle am Koerper ein eigenes Teil. d = zweite Art, die zugleich darueber liegt */
{const B=LISTE.slice(0,150),U=LISTE.slice(212,302);[1,2].forEach((j,jj)=>W.forEach(([a,de,en],i)=>{const u=U[i],r=(i+jj)%3?5:6;LISTE.push({...B[j*30+i],o:j,r,f:u.f,s:((i*13+j*5)%23)/23,b:u.b,K:KRAFT[6],p:zielNeu(52,jj*30+i,r,0,.3),de:'Untoten-'+de+T[j][0],en:'Undead '+en+' '+T[j][1]})}))}
for(const[wem,a,d,f,s,K,de,en]of[['macher','blitz','funken','b06bff ffb21c',.2,KRAFT[6].map(v=>v*.62),'Schöpferblitz','Creator lightning'],['macher','flamme','runen','ff6a10 ffe04a',.3,KRAFT[6].map(v=>v*.62),'Schöpferflammen','Creator flame'],['macher','glitch','code','ffb21c 9a4cff',.6,KRAFT[6].map(v=>v*.62),'Schöpfercode','Creator code'],['fluff','flamme','sterne','0f5cff 7fe8ff',.5,[.62,.80,1.05,.80],'Fuchsfeuer','Foxfire'],['fluff','magma','funken','ff8a1c ffe27a',.4,KRAFT[6].map(v=>v*.8),'Sonnen','Sun']])
 ORT.forEach((_,j)=>LISTE.push({o:j,a,r:6,f:FM(...f.split(' ')),s,b:d,d:1,K,p:[wem,1],g:[de,en],de:de+T[j][0],en:en+' '+T[j][1]}));
/* Prestige (prestige.js): je Set fuenf Stellen, dazwischen Veteranen-Ausgaben */
for(const q of PFX){const b=LISTE.find(e=>e.a===q.a&&e.o===q.o);LISTE.push({o:q.o,a:q.a,r:q.r,f:FM(...q.c.split(' ')),s:(LISTE.length*7%23)/23,b:q.b||'',d:q.d,K:q.d?[.62,1,1.05,.58]:KRAFT[q.r],p:q.z,de:q.k?q.k[0]+T[q.o][0]:'Veteranen-'+b.de,en:q.k?q.k[1]+' '+T[q.o][1].toLowerCase():'Veteran '+b.en.toLowerCase(),gk:q.gk||'v_'+q.a,g:q.k})}
/* Reihenfolge im Menue: gleiche Art nebeneinander, von Kopf bis Fuss. Die Nummern bleiben, wie sie sind */
const KF=[1,2,4,0,3,-2,-1,5],UN=q=>q.de.startsWith('Untoten'),wem=q=>Array.isArray(q.p)?nurFuer(q.p):'',gr=q=>q.gk||(q.d?q.p[0]+q.a:wem(q)||(UN(q)?'u_':'')+q.a),GN={macher:['Schöpfer','Creator'],fluff:['Fuchs','Fox']};
LISTE.forEach((q,i)=>{const g=gr(q);if(!GN[g])GN[g]=q.g||[T[q.o][0],T[q.o][1]].map((e,s)=>[q.de,q.en][s].slice(0,-e.length).trim())});
export const ORTE=[3,0,1,4,2],trifft=(q,o)=>o<0||q.o===o||q.o===5&&o===0||q.o===6&&(o===3||o===4)||q.o===7&&o===4;
/* l: [{n: Nummer, ...}]. fest = Standard-Reihenfolge, sonst bestimmt das zuerst gefundene Teil den Platz seiner Art */
export function familien(l,fest){const M=new Map();if(fest)l=[...l].sort((a,b)=>a.n-b.n);for(const q of l){const g=gr(LISTE[q.n]);(M.get(g)||M.set(g,[]).get(g)).push(q)}const k=[...M.keys()],eig=k.filter(g=>/^(macher|fluff)/.test(g)),o=k.filter(g=>!eig.includes(g));const ord=fest?o.filter(g=>!/^[uv]_/.test(g)).flatMap(g=>[g,'u_'+g,'v_'+g].filter(e=>M.has(e))):o;for(const g of o)if(!ord.includes(g))ord.push(g);
 return[...eig,...ord].map(g=>({name:GN[g],l:M.get(g).sort((a,b)=>KF[LISTE[a.n].o]-KF[LISTE[b.n].o]||a.n-b.n)}))}
/* die fuenf Effekte eines Prestige-Sets */export const vonSet=i=>LISTE.map((q,n)=>q.gk==='pset'+i?n:-1).filter(n=>n>=0);
export const N=LISTE.length,nr=n=>/^z\d+$/.test(n)?+n.slice(1):-1,PREIS=Object.fromEntries(LISTE.map((q,i)=>['z'+i,q.p])),NAMEN=Object.fromEntries(LISTE.map((q,i)=>['z'+i,[q.de,q.en]]));
/* Getragen: einer je Koerperteil, also von Kopf bis Fuss alles zusammen. Ganzer Koerper zaehlt wie Koerper */
export const an=P=>(Array.isArray(P.spz)?P.spz:[]).filter(n=>LISTE[n]).slice(0,5);
const stelle=n=>LISTE[n].o===5?0:LISTE[n].o;
export function schalte(P,n){const l=an(P),i=l.indexOf(n);if(i>=0)l.splice(i,1);else{const g=l.findIndex(m=>stelle(m)===stelle(n));if(g>=0)l.splice(g,1);if(l.length>4)l.shift();l.push(n)}P.spz=l;return l}
/* Mit einem Teil, das man nur anprobiert */
export const mit=(P,n)=>{if(n<0||an(P).includes(n))return an(P);const Q={spz:an(P)};return schalte(Q,n)};
/* Lage in der Ruhehaltung: [Knochen, Mitte, Achse, halbe Laenge, Dicke] */
/* Stellen am Koerper: [Knochen, Mitte, Achse, halbe Laenge, Reichweite nach aussen, Dicke des Koerperteils]. Jedes Glied einzeln, damit der Effekt dem Umriss folgt */
const paar=(a,b,x,y,z,ax,hl,R,r)=>[[a,[x,y,z],ax,hl,R,r],[b,[-x,y,z],ax,hl,R,r]],GL=k=>[[3,[0,1.24,0],'y',.30,.17*k,.155],...paar(7,11,.31,1.45,0,'x',.15,.125*k,.055),...paar(8,12,.57,1.45,.01,'x',.14,.12*k,.045),...paar(14,17,.11,.70,0,'y',.22,.13*k,.085),...paar(15,18,.13,.30,.02,'y',.20,.125*k,.065)];
/* Fluegel: je Seite drei Federn vom Schulterblatt aus, gefaechert */const FLUEG=g=>[1,-1].flatMap(s=>[[.72,.66,-.22,.40],[.95,.22,-.22,.37],[.90,-.34,-.26,.27]].map(([x,y,z,hl])=>{const l=Math.hypot(x,y,z),d=[x*s/l,y/l,z/l];return[3,[.10*s+d[0]*hl*g,1.40+d[1]*hl*g,-.15+d[2]*hl*g],d,hl*g,.115*g,.014]}));
export const LAGE=[GL(1),paar(9,13,.80,1.45,.02,'x',.16,.15,.05),paar(15,18,.14,.20,.03,'y',.22,.16,.075),[[5,[0,1.72,.01],'y',.15,.19,.125]],FLUEG(1),GL(1.15),[[5,[0,1.72,.01],'y',.15,.24,.125],...FLUEG(1.3)],/* die neun Schweife des Sonnenfuchses, aeussere Haelfte */Array.from({length:9},(_,i)=>{const a=schweif(i,.52),b=schweif(i,1.06),z=p=>[-p[0],p[1]+.99,-p[2]-.10],A=z(a),B=z(b),d=B.map((v,j)=>v-A[j]),l=Math.hypot(...d);return[0,A.map((v,j)=>(v+B[j])/2),d.map(v=>v/l),l/2,.125,.035]})];
