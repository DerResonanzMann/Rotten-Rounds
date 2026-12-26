// Garderobe: setzt aus einzelnen Koerperteilen eine Figur zusammen und beschreibt sie als kurze Zeichenkette
export const FARBEN=['#17181d','#3c404a','#8a8f9c','#e4e6ec','#6b4a2c','#b8976a','#7d1420','#ff3b30','#ff7a1f','#ffc93f','#4c5b2e','#3dff8a','#0f6b66','#59e6ff','#2458c8','#1b2340','#7a3cff','#ff4a9e'];
export const HAUT=['#f3cfae','#e0ac82','#c68a5e','#a06a42','#74492c','#4a2d1c'];
export const HAARF=['#17120f','#3a2517','#6b4423','#a8743a','#d9b36a','#ece4d2','#8f8f98','#8c2b16','#ff3b30','#ff4a9e','#7a3cff','#2458ff','#59e6ff','#3dff8a'];
export const RANDF=['#59e6ff','#ff4a9e','#ffc93f','#3dff8a','#ff5a3c','#b46bff','#ffffff','#4d86ff'];
// Preis in Marken. Zahl = kaufen, [art, n] = freispielen
const P={weste:40,sakko:60,warnweste:40,offen:30,jacke:80,latz:60,schutzweste:120,raumanzug:260,ruestung:400,kleid:60,mieder:140,robe:200,cargo:60,bade:30,arbeit:40,raumhose:160,beinschutz:240,rock:40,zerrissen:40,roehre:60,stiefel:30,leder:40,latschen:20,kampf:60,moon:140,eisen:200,absatz:40,pumps:40,wild:60,surfer:30,wild_:30,iro:80,dutt:30,bob:40,wellen:40,zopf:40,
 bauhelm:40,stroh:50,einsatz:140,kapuze:60,vollhelm:['runde',10],krone:['runde',20],hexe:160,eckig:30,rund:30,ski:70,tuch:40,visier:180,led:['boss',1],hoerer:60,creolen:50,silber:40,gold:140,platte:220,leucht:['mission',10],katana:240,tank:90,ghetto:200,fluegel:['runde',15],rucksack:60};
export const NAMEN={tshirt:['T-Shirt','T-shirt'],pulli:['Pullover','Sweater'],hemd:['Hemd','Shirt'],weste:['Weste','Vest'],sakko:['Sakko','Suit jacket'],warnweste:['Warnweste','Hi-vis vest'],offen:['Offenes Hemd','Open shirt'],jacke:['Jacke','Jacket'],latz:['Latzhemd','Overalls'],schutzweste:['Schutzweste','Tactical vest'],raumanzug:['Raumanzug','Space suit'],ruestung:['Rüstung','Armour'],kleid:['Kleid','Dress'],mieder:['Mieder','Corset'],robe:['Robe','Robe'],
 jeans:['Jeans','Jeans'],kurz:['Kurz','Short'],anzug:['Anzughose','Suit trousers'],cargo:['Cargohose','Cargo pants'],bade:['Badehose','Trunks'],arbeit:['Arbeit','Work'],raumhose:['Raumhose','Space pants'],beinschutz:['Beinschutz','Greaves'],zerrissen:['Zerrissen','Ripped'],rock:['Rock','Skirt'],roehre:['Röhre','Skinny'],
 sneaker:['Sneaker','Sneakers'],skater:['Skater','Skate shoes'],stiefel:['Stiefel','Boots'],leder:['Lederschuhe','Leather shoes'],latschen:['Latschen','Sliders'],kampf:['Kampfstiefel','Combat boots'],moon:['Moonboots','Moon boots'],eisen:['Eisenschuhe','Iron boots'],absatz:['Absatz','Heels'],pumps:['Pumps','Pumps'],wild:['Wild','Messy'],
 undercut:['Undercut','Undercut'],scheitel:['Scheitel','Side part'],surfer:['Surfer','Surfer'],iro:['Iro','Mohawk'],lang:['Lang','Long'],dutt:['Dutt','Bun'],bob:['Bob','Bob'],zopf:['Zopf','Ponytail'],wellen:['Wellen','Waves'],
 kappe:['Kappe','Cap'],muetze:['Mütze','Beanie'],bauhelm:['Bauhelm','Hard hat'],stroh:['Strohhut','Straw hat'],einsatz:['Einsatzhelm','Riot helmet'],kapuze:['Kapuze','Hood'],vollhelm:['Vollhelm','Full helmet'],krone:['Krone','Crown'],hexe:['Hexenhut','Witch hat'],
 sonne:['Sonnenbrille','Sunglasses'],eckig:['Eckig','Square'],rund:['Rund','Round'],ski:['Skibrille','Goggles'],tuch:['Halstuch','Bandana'],visier:['Visier','Visor'],led:['LED-Maske','LED mask'],hoerer:['Kopfhörer','Headphones'],creolen:['Ohrringe','Earrings'],
 silber:['Silberkette','Silver chain'],gold:['Goldkette','Gold chain'],platte:['Schallplatte','Record pendant'],leucht:['Leuchtkette','Glow chain'],katana:['Katana','Katana'],tank:['Tank','Tank'],ghetto:['Ghettoblaster','Boombox'],fluegel:['Lichtflügel','Light wings'],rucksack:['Rucksack','Backpack'],ohne:['Ohne','None']};
let J=null,B=null;export const lade=(j,b)=>{J=j;B=b};
export const preis=n=>P[n]||0;
// Reihenfolge der Zeichen. Platz 0 heisst bei Hut, Haar, Brille, Ohr, Schmuck, Ruecken: nichts
const SLOT={top:[3,4],hose:[5,6],schuh:[7,8],haar:[9,2,1],hut:[10,11,1],brille:[12,13,1],ohr:[14,-1,1],schmuck:[15,-1,1],ruecken:[16,17,1]};
export const SLOTS=Object.keys(SLOT);
export const liste=(g,slot)=>[...(SLOT[slot][2]?['ohne']:[]),...Object.keys(J.teile[g?'w':'m'][slot])];
export const lies=t=>{const a=Array.from({length:20},(_,i)=>parseInt(t?.[i]||'0',36)||0);a[0]&=1;a[1]%=HAUT.length;a[2]%=HAARF.length;for(const s of SLOTS){const[i,f]=SLOT[s];a[i]=Math.min(a[i],liste(a[0],s).length-1);if(f>2)a[f]%=FARBEN.length}a[18]%=FARBEN.length+1;a[19]%=RANDF.length;return a};
export const text=a=>a.map(v=>v.toString(36)).join('');
export const start='01110'+'0e03'+'20000000000';
export const wahl=(a,slot)=>liste(a[0],slot)[a[SLOT[slot][0]]];
export const setze=(a,slot,name)=>{const i=liste(a[0],slot).indexOf(name);if(i>=0)a[SLOT[slot][0]]=i};
export const farbe=(a,slot,f)=>{if(f===undefined)return a[SLOT[slot][1]];a[SLOT[slot][1]]=f};
export const hatFarbe=slot=>SLOT[slot][1]>=0;
export function tausche(a){const alt={};for(const s of SLOTS)alt[s]=wahl(a,s);a[0]^=1;for(const s of SLOTS){const l=liste(a[0],s),i=l.indexOf(alt[s]);a[SLOT[s][0]]=i<0?(SLOT[s][2]&&s!=='haar'?0:SLOT[s][2]?1:0):i}}
// Zufaelliges Aussehen, zum Beispiel fuer Mitspieler-Bots
export function zufall(r){const z=n=>Math.floor(r()*n),a=lies('');a[0]=z(2);a[1]=z(HAUT.length);a[2]=z(9);for(const s of['top','hose','schuh','haar']){const l=liste(a[0],s);a[SLOT[s][0]]=SLOT[s][2]?1+z(l.length-1):z(l.length)}for(const[s,p]of[['hut',.45],['brille',.4],['ohr',.25],['schmuck',.35],['ruecken',.3]])if(r()<p)a[SLOT[s][0]]=1+z(liste(a[0],s).length-1);for(const i of[4,6,8,11,13,17])a[i]=z(FARBEN.length);if(r()<.3)a[18]=1+z(FARBEN.length);return text(a)}
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const SCHNITT={kappe:-.10,muetze:-.115,bauhelm:-.10,stroh:-.10,hexe:-.10},KAHL=new Set(['einsatz','kapuze','vollhelm']),KOPF=[1.826,1.789];
// Alle Teile in ein Netz: Farben einrechnen, Haare unter Hueten kuerzen, dazu weiche Normalen fuer den Umriss
export function netz(ou,fein=true){const a=lies(ou),g=a[0],T=J.teile[g?'w':'m'],hut=wahl(a,'hut'),teile=[['kopf',Object.keys(T.kopf)[0],null],['bein','b',null]];for(const s of SLOTS){const n=wahl(a,s);if(n==='ohne'||s==='haar'&&KAHL.has(hut))continue;teile.push([s,n,SLOT[s][1]>=0?a[SLOT[s][1]]:0])}
 const dv=new DataView(B),q=teile.map(([s,n,f])=>{const[fi,gr,pal]=T[s][n];return{s,n,f,d:fein?fi:gr,pal}}),nv=q.reduce((x,o)=>x+o.d[1],0),ni=q.reduce((x,o)=>x+o.d[3],0),P=new Float32Array(nv*3),N=new Int8Array(nv*4),W=new Uint8Array(nv*4),C=new Uint8Array(nv*4),I=new Uint16Array(ni);let v0=0,i0=0;
 for(const o of q){const[ab,n,io,m]=o.d,fa=o.pal.map(([k,h,l])=>{let c=k==='h'?hx(HAUT[a[1]]):k==='o'?hx(a[18]?FARBEN[a[18]-1]:HAUT[a[1]]):k==='b'?hx(HAARF[a[2]]):k==='x'?hx(h):hx(FARBEN[o.f||0]);if((o.s==='top'||o.s==='hose')&&(k==='f'||k==='g')){const h=hx(HAUT[a[1]]);if(Math.hypot(...c.map((v,i)=>v-h[i]))<95)c=c.map((v,i)=>[36,38,46][i]*.8+v*.12)}if(k==='g')c=c.map(v=>v*.55+14);return[...c,l*255]});
  for(let i=0;i<n;i++){const b=ab+i*16,j=v0+i;for(let k=0;k<3;k++){P[j*3+k]=dv.getInt16(b+k*2,true)/32767*2.6;N[j*4+k]=dv.getInt8(b+8+k)}W[j*4]=dv.getUint8(b+6);W[j*4+1]=dv.getUint8(b+7);W[j*4+2]=dv.getUint8(b+11);const c=fa[dv.getUint8(b+12)]||[255,0,255,0],h=(.25+.75*dv.getUint8(b+13)/255)**.45;for(let k=0;k<3;k++)C[j*4+k]=c[k]*h;C[j*4+3]=c[3]}
  const grenze=o.s==='haar'&&SCHNITT[hut]?KOPF[g]+SCHNITT[hut]:9;for(let i=0;i<m;i+=3){const t=[0,1,2].map(k=>dv.getUint16(io+(i+k)*2,true)+v0);if(t.some(k=>P[k*3+1]>grenze))continue;I[i0++]=t[0];I[i0++]=t[1];I[i0++]=t[2]}v0+=n}
 let G=null;if(fein){const M=new Map();G=new Int8Array(nv*4);const key=i=>Math.round(P[i*3]*250)+','+Math.round(P[i*3+1]*250)+','+Math.round(P[i*3+2]*250);for(let i=0;i<nv;i++){const k=key(i),e=M.get(k)||[0,0,0];for(let j=0;j<3;j++)e[j]+=N[i*4+j];M.set(k,e)}for(let i=0;i<nv;i++){const e=M.get(key(i)),l=Math.hypot(...e)||1;for(let j=0;j<3;j++)G[i*4+j]=e[j]/l*127}}
 return{P,N,W,C,G,I:I.slice(0,i0),satz:g}}
