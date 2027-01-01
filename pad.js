// Controller (Xbox, PlayStation und andere mit Standardbelegung) ueber die Gamepad-Schnittstelle des Browsers.
// Im Spiel: links laufen, rechts zielen, LT anvisieren (ruhiger, langsamer), RT schiessen. In Menues: Steuerkreuz oder linker Stick, A waehlt, B geht zurueck.
const TOT=.17,h=Math.hypot;let alt=[],altR='',wT=0,fok=null,G=null,ps=false;
export const p={an:false,geh:{x:0,z:0},ziel:{x:0,z:0,k:0},feuer:false,fest:false,tab:false,lx:0,ly:0};
export let da=false,name='';
const KN={xbox:['A','B','X','Y','LB','RB','LT','RT'],ps:['✕','○','□','△','L1','R1','L2','R2']};
export const taste=i=>KN[ps?'ps':'xbox'][i];
const stick=(x,y)=>{const l=h(x,y);if(l<TOT)return[0,0,0];const k=Math.min(1,(l-TOT)/(.97-TOT));return[x/l*k,y/l*k,k]};
const lebt=g=>g&&g.connected!==false&&g.buttons.length>=8&&g.axes.length>=2;
function lies(){let l=[];try{l=[...(navigator.getGamepads?.()||[])]}catch{}l=l.filter(lebt);if(!l.length)return null;return l.find(g=>g.index===G)||l.find(g=>g.mapping==='standard')||l[0]}
export function tick(dt,O){const g=lies();if(!g){if(da){da=false;name='';aus(O);O.weg?.()}return}
 if(!da){da=true;G=g.index;name=String(g.id||'Controller').replace(/\(.*?\)/g,'').trim().slice(0,40)||'Controller';ps=/054c|dualsense|dualshock|playstation|ps4|ps5/i.test(g.id)||/^wireless controller/i.test(g.id);alt=g.buttons.map(()=>true);O.neu?.(name)}
 const b=g.buttons.map((q,i)=>i===6||i===7?q.value>.28||q.pressed:q.pressed),neu=i=>b[i]&&!alt[i],[x,y,k]=stick(g.axes[0]||0,g.axes[1]||0),[rx,ry,rk]=stick(g.axes[2]||0,g.axes[3]||0);
 if(!p.an&&regt(g)&&(k>.3||rk>.3||b.some((v,i)=>v&&!alt[i])))ein();
 if(k>.3||rk>.3||b.some((v,i)=>v&&!alt[i]))document.body.classList.add('steu');
 p.lx=rx;p.ly=ry;const spiel=O.spiel();
 if(p.an&&spiel){if(fok)markiere(null);p.geh.x=x;p.geh.z=y;if(rk>.12){const l=h(rx,ry);p.ziel.x=rx/l;p.ziel.z=ry/l;p.ziel.k=rk}else p.ziel.k=0;p.feuer=b[7];p.fest=b[6];p.tab=!!b[8];
  for(let i=0;i<b.length;i++)if(neu(i)&&i!==7&&i!==6&&i!==8)O.druck(i)}
 else if(p.an){p.geh.x=p.geh.z=0;p.ziel.k=0;p.feuer=p.fest=p.tab=false;menue(dt,O,b,neu,x,y,rx,ry)}
 alt=b}
function ein(){p.an=true;const c=document.body;c.classList.add('pad');c.classList.remove('tast');[['ba',0],['bb',1],['bx',2],['by',3],['bl',4],['br',5],['bz',7]].forEach(([n,i])=>c.style.setProperty('--'+n,'"'+taste(i)+'"'))}
export function aus(){p.an=false;p.geh.x=p.geh.z=0;p.ziel.k=0;p.feuer=p.fest=p.tab=false;document.body.classList.remove('pad');markiere(null)}
addEventListener('pointerdown',e=>{if(e.isTrusted)document.body.classList.remove('steu');if(p.an&&e.isTrusted){aus();ruht=stand()}},true);
/* Meldet ein Controller seinen letzten Stand immer weiter (eingeschlafen, Verbindung weg), uebernimmt er nach einer Beruehrung erst wieder, wenn sich an ihm wirklich etwas aendert */let ruht=null;const stand=()=>{const g=lies();return g?[...g.axes]:null},regt=g=>{if(!ruht)return true;if(g.axes.some((v,i)=>Math.abs(v-(ruht[i]||0))>.12)||g.buttons.some((q,i)=>q.pressed&&!alt[i])){ruht=null;return true}return false};
// Mauszeiger: weg, solange man mit dem Controller spielt, wieder da, sobald sich die Maus wirklich bewegt
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&Math.abs(e.movementX)+Math.abs(e.movementY)>3)document.body.classList.remove('steu')},true);
// ---------- Menues
const sichtbar=e=>{if(e.disabled||e.closest('[hidden]'))return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&getComputedStyle(e).visibility!=='hidden'};
function markiere(e){if(fok===e)return;fok?.classList.remove('pf_ok');fok=e;if(e){e.classList.add('pf_ok');e.scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})}dispatchEvent(new CustomEvent('padwahl',{detail:e}))}
const alle=w=>[...w.querySelectorAll('button,a[href],input,select')].filter(sichtbar);
function menue(dt,O,b,neu,x,y,rx,ry){const w=O.blatt();if(!w)return;const l=alle(w);if(!l.length)return;if(!fok||!l.includes(fok))markiere(w.querySelector('[data-pad]:not([hidden])')&&l.includes(w.querySelector('[data-pad]'))?w.querySelector('[data-pad]'):l.find(e=>!e.matches('.zu,input'))||l[0]);
 let r=b[12]?'o':b[13]?'u':b[14]?'l':b[15]?'r':Math.abs(x)>.5||Math.abs(y)>.5?Math.abs(x)>Math.abs(y)?x<0?'l':'r':y<0?'o':'u':'';wT-=dt;
 if(r&&(r!==altR||wT<=0)){wT=r!==altR?.38:.12;geh(r,l,O)}altR=r;
 if(neu(0)&&fok){O.ton('klick');if(fok.tagName==='INPUT'&&fok.type!=='range')fok.focus();else if(fok.tagName==='SELECT'){fok.selectedIndex=(fok.selectedIndex+1)%fok.length;fok.dispatchEvent(new Event('change',{bubbles:true}))}else fok.click()}
 if(neu(1)||neu(9))O.zurueck(w);
 // X: der Hauptknopf des Blattes (kaufen, abholen)
 if(neu(2)){const b_=[...w.querySelectorAll('[data-x]')].find(e=>sichtbar(e));if(b_){O.ton('klick');b_.click()}}
 if(neu(4)||neu(5)){const t=[...w.querySelectorAll('[role=radiogroup],.reiter,#ltabs')].find(e=>sichtbar(e));if(t){const q=[...t.children].filter(e=>!e.disabled),i=q.findIndex(e=>e.getAttribute('aria-pressed')==='true'||e.getAttribute('aria-checked')==='true'),z=q[(i+(neu(5)?1:-1)+q.length)%q.length];const id=z?.dataset;z?.click();const n=id&&[...w.querySelectorAll('button')].find(e=>Object.keys(id).length&&Object.keys(id).every(k=>e.dataset[k]===id[k]));if(n)markiere(n)}}
 if(Math.abs(ry)>.1){const s=w.querySelector('.inhalt,#lchips,.gsl_')||w;s.scrollTop+=ry*dt*900}if(Math.abs(rx)>.1)O.dreh?.(rx*dt*3);if(b[6]!==b[7])O.zoom?.((b[7]?1.4:-1.4)*dt)}
function geh(r,l,O){if(fok.type==='range'&&(r==='l'||r==='r')){fok.value=+fok.value+(r==='r'?1:-1)*(+fok.step||1);fok.dispatchEvent(new Event('input',{bubbles:true}));fok.dispatchEvent(new Event('change',{bubbles:true}));return}
 const a=fok.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=1e9,z=null;for(const e of l){if(e===fok)continue;const q=e.getBoundingClientRect(),ux=q.left+q.width/2,uy=q.top+q.height/2,quer=r==='l'||r==='r',v=r==='l'?a.left-q.right:r==='r'?q.left-a.right:r==='o'?a.top-q.bottom:q.top-a.bottom;if(v<-6)continue;const s=quer?Math.max(0,Math.max(q.top-a.bottom,a.top-q.bottom)):Math.max(0,Math.max(q.left-a.right,a.left-q.right)),d=Math.max(0,v)+s*(quer?6:2.4)+(quer?Math.abs(uy-ay):Math.abs(ux-ax))*.15;if(quer&&s>4)continue;if(d<best){best=d;z=e}}
 if(z){markiere(z);O.ton('tab')}}
// Vibration: an/aus und Staerke 10-150 %
export const vib={an:1,k:1};export const kannVib=()=>!!lies()?.vibrationActuator?.playEffect;
export function rumms(st,lg,immer){if(!p.an&&!immer||!vib.an)return;st=Math.min(1,st*vib.k);try{const g=lies();g?.vibrationActuator?.playEffect?.('dual-rumble',{duration:lg,strongMagnitude:st,weakMagnitude:st*.7})?.catch?.(()=>{})}catch{}}
// Aenderungen an der Seite (neu gezeichnete Listen): Markierung auf das gleiche Element zurueckholen
export function halte(w){if(!p.an||!fok||document.contains(fok))return;const d=fok.dataset,i=fok.id,n=(i&&document.getElementById(i))||[...(w||document).querySelectorAll('button')].find(e=>Object.keys(d).length&&Object.keys(d).every(k=>e.dataset[k]===d[k]));fok=null;if(n&&sichtbar(n))markiere(n)}
