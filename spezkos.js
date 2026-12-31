// Spezial-Kosmetik: lebende Effekte an der Figur (mantel.js). Nummer = Platz in LISTE und wird gespeichert, darum nur hinten anhaengen
import{LISTE as SP,DAZU,KRAFT}from'./spezialtarn.js?v=61160334';
/* 0.146: Preise steigen, starke Sachen kosten vier Stellen */
export const teuer=p=>{const v=p<=50?p*2:p<=200?100+(p-50)*3.33:p<=400?600+(p-200)*3:1200+(p-400),s=v<1000?10:50;return Math.round(v/s)*s};
export const ORT=['koerper','hand','fuss','kopf','ruecken'],ORTN=[['Körper','Body'],['Hände','Hands'],['Füße','Feet'],['Kopf','Head'],['Rücken','Back'],['Schöpfer','Creator'],['Schöpfer','Creator']];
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
export const LISTE=ORT.flatMap((o,j)=>W.map(([a,de,en,r],i)=>{r=+r;const alt=SP.filter(q=>q.a===a&&q.r>3&&q.re===undefined),q=alt[(j*2+i)%alt.length]||SP[0],f=q.f.split(' ').map(h=>[0,2,4].map(k=>(parseInt(h.slice(k,k+2),16)/255)**2.2));
 const p=r<5?Math.round(GELD[r]*[1.5,1,.8,1.1,1.6][j]/50)*50:r===5?ZIEL[z5++%ZIEL.length]:HART[z6++%HART.length];return{o:j,a,r,f,s:((i*7+j*3)%23)/23,b:r>4?DAZU[a]:'',K:KRAFT[Math.max(4,r)],p,de:de+T[j][0],en:en+' '+T[j][1]}}));
/* 150 und 151 gehoeren dem Macher: Blitze ueber den ganzen Koerper, dazu Flammen und Runen um Kopf und Fluegel */
const FM=(...l)=>l.map(h=>[0,2,4].map(k=>(parseInt(h.slice(k,k+2),16)/255)**2.2));
LISTE.push({o:5,a:'blitz',r:6,f:FM('b06bff','ffb21c'),s:.2,b:'flamme',K:KRAFT[6],p:['macher',1],de:'Schöpferblitze',en:'Creator lightning'},{o:6,a:'runen',r:6,f:FM('ffb21c','7a3cff'),s:.6,b:'blitz',K:KRAFT[6],p:['macher',1],de:'Schöpferaura',en:'Creator aura'});
export const N=LISTE.length,nr=n=>/^z\d+$/.test(n)?+n.slice(1):-1,PREIS=Object.fromEntries(LISTE.map((q,i)=>['z'+i,q.p])),NAMEN=Object.fromEntries(LISTE.map((q,i)=>['z'+i,[q.de,q.en]]));
/* Getragen: hoechstens einer je Ort und zwei zugleich, damit es nicht zu voll wird */
export const an=P=>(Array.isArray(P.spz)?P.spz:[]).filter(n=>LISTE[n]).slice(0,2);
export function schalte(P,n){const l=an(P),i=l.indexOf(n);if(i>=0)l.splice(i,1);else{const g=l.findIndex(m=>LISTE[m].o===LISTE[n].o);if(g>=0)l.splice(g,1);if(l.length>1)l.shift();l.push(n)}P.spz=l;return l}
/* Mit einem Teil, das man nur anprobiert */
export const mit=(P,n)=>{if(n<0||an(P).includes(n))return an(P);const Q={spz:an(P)};return schalte(Q,n)};
/* Lage in der Ruhehaltung: [Knochen, Mitte, Achse, halbe Laenge, Dicke] */
export const LAGE=[[[3,[0,1.18,0],'y',.62,.34]],[[13,[-.86,1.45,.02],'x',.17,.115],[9,[.86,1.45,.02],'x',.17,.115]],[[15,[.14,.20,.02],'y',.24,.15],[18,[-.14,.20,.02],'y',.24,.15]],[[5,[0,1.90,0],'y',.17,.19]],[[3,[.42,1.55,-.24],'l',.50,.17],[3,[-.42,1.55,-.24],'r',.50,.17]],[[3,[0,1.18,0],'y',.62,.36],[13,[-.86,1.45,.02],'x',.20,.14],[9,[.86,1.45,.02],'x',.20,.14],[15,[.14,.20,.02],'y',.26,.16],[18,[-.14,.20,.02],'y',.26,.16]],[[5,[0,1.92,0],'y',.20,.24],[3,[.50,1.62,-.24],'l',.62,.22],[3,[-.50,1.62,-.24],'r',.62,.22]]];
