// Kleine Vorschaubilder aus grossen Boegen. Ein Bogen belegt entpackt bis zu 20 MB, und der Browser haelt ihn ganz fest, auch wenn nur eine Kachel daraus zu sehen ist.
// Auf dem iPhone lief damit der Speicher voll. Darum wird ein Bogen nach dem anderen kurz geoeffnet, die gebrauchten Kacheln ausgeschnitten und der Bogen gleich wieder geschlossen.
// Im Stil steht nur eine Variable (--ka…). Sobald die Kachel fertig ist, bekommt sie ihren Wert, und alle Stellen zeigen sie von selbst
const DA=new Map(),WILL=new Map(),MAX=420;let laeuft=0,nr=0,T=0;
const wurzel=()=>document.documentElement.style;
/* Kachel (c,y) aus einem Bogen mit sp Spalten und z Zeilen. Rueckgabe: var(--ka…) fuer background-image oder mask-image */
export function kachel(url,sp,z,c,y){const k=url+'|'+c+'|'+y;let q=DA.get(k);if(q){DA.delete(k);DA.set(k,q);q.t=++T;if(q.u||q.w)return`var(${q.v})`}else{q={v:'--ka'+(++nr).toString(36),u:'',w:0,t:++T};DA.set(k,q)}
 q.w=1;let l=WILL.get(url);if(!l)WILL.set(url,l=[]);l.push([q,sp,z,c,y]);if(!laeuft){laeuft=1;setTimeout(lauf,0)}return`var(${q.v})`}
export const stil=(url,sp,z,c,y)=>`style="background-image:${kachel(url,sp,z,c,y)};background-size:100% 100%;background-position:0 0;background-repeat:no-repeat"`;
const alsBild=b=>new Promise((ok,nein)=>{const i=new Image(),u=URL.createObjectURL(b);i.onload=()=>{URL.revokeObjectURL(u);ok(i)};i.onerror=()=>{URL.revokeObjectURL(u);nein(Error('Bogen'))};i.src=u});
async function lauf(){const c=document.createElement('canvas'),g=c.getContext('2d');
 while(WILL.size){/* was zuletzt verlangt wurde, ist gerade zu sehen */const url=[...WILL.keys()].pop(),l=WILL.get(url);WILL.delete(url);let b=null;
  try{const r=await fetch(url);if(!r.ok)throw Error('Bogen');const d=await r.blob();try{b=await createImageBitmap(d)}catch{b=await alsBild(d)}const fertig=[];
   for(const[q,sp,z,i,j]of l){if(q.u)continue;const W=b.width/sp,H=b.height/z;c.width=Math.round(W);c.height=Math.round(H);g.drawImage(b,i*W,j*H,W,H,0,0,c.width,c.height);const p=await new Promise(ok=>c.toBlob(ok,'image/webp',.86));if(p)fertig.push([q,URL.createObjectURL(p)]);else q.w=0}
   /* alle auf einmal setzen: nur ein Durchgang fuer den Browser */for(const[q,u]of fertig){q.u=u;q.w=0;wurzel().setProperty(q.v,`url(${u})`)}}
  catch{for(const[q]of l)q.w=0}
  finally{b?.close?.()}
  raeume()}
 c.width=c.height=0;laeuft=0}
/* Kacheln, die nirgends mehr auf der Seite stehen, gehen wieder */
function raeume(){if(DA.size<=MAX)return;const da=new Set();for(const e of document.querySelectorAll('[style*="--ka"]'))for(const m of e.getAttribute('style').matchAll(/var\((--ka\w+)\)/g))da.add(m[1]);
 for(const[k,q]of DA){if(DA.size<=MAX*.7)break;if(q.w||q.t>T-130||da.has(q.v))continue;if(q.u){URL.revokeObjectURL(q.u);wurzel().removeProperty(q.v)}DA.delete(k)}}
export const zahl=()=>[DA.size,WILL.size,laeuft];
