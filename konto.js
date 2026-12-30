// Konto: Name und Passwort, Fortschritt liegt online und kommt auf jedem Geraet wieder. Das Passwort verlaesst den Browser nur gehasht.
import*as On from'./online.js?v=b6bc630d';
const LS='sr-konto';let K=null,O,P,laeuft=null,T=0;try{K=JSON.parse(localStorage.getItem(LS)||'null')}catch{}
export const da=()=>K&&!K.raus?K.name:'',raus=()=>!!K?.raus,letzte=()=>K?.name||'';export let lage='';
const merkK=()=>{try{K?localStorage.setItem(LS,JSON.stringify(K)):localStorage.removeItem(LS)}catch{}};
export const putzN=n=>String(n||'').normalize('NFC').replace(/[^\p{L}\p{N} _()\[\]{}.,!?+*#=~^|/:;@%-]/gu,'').trim().slice(0,25).trim();const klein=n=>putzN(n).toLowerCase();
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
async function schluessel(salz,pw){const e=new TextEncoder(),k=await crypto.subtle.importKey('raw',e.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveBits']);
 return Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:e.encode('strobe-riot/'+salz),iterations:210000},k,256)),b=>b.toString(16).padStart(2,'0')).join('')}
const stand=()=>({profil:{...P,letzte:(P.letzte||[]).slice(0,20)},rek:O.rek()});
// ---------- Zwei Staende zusammenlegen: Man behaelt immer das Bessere
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v),zahlL=l=>l.every(v=>typeof v==='number');
export function mische(a,b,vor='a'){if(a===undefined||a===null)return b;if(b===undefined||b===null)return a;if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);if(typeof a==='boolean'&&typeof b==='boolean')return a||b;
 if(Array.isArray(a)&&Array.isArray(b)){if(a.length&&b.length&&zahlL(a)&&zahlL(b)){for(let i=0;i<Math.max(a.length,b.length);i++)if((a[i]||0)!==(b[i]||0))return(a[i]||0)>(b[i]||0)?a:b;return a}const g=new Set(),k=v=>obj(v)&&v.code?v.code:JSON.stringify(v);return[...a,...b].filter(v=>!g.has(k(v))&&g.add(k(v)))}
 if(obj(a)&&obj(b)){const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=mische(a[k],b[k],vor);return o}return vor==='a'?a:b}
const rang=p=>[p.pr||0,p.stufe||0,p.xp||0],hoeher=(a,b)=>{const x=rang(a),y=rang(b);for(let i=0;i<3;i++)if(x[i]!==y[i])return x[i]>y[i];return true};
export function mischeP(a,b,vor){const o=mische(a,b,vor),fa=a.fest||'',fb=b.fest||'',h=fa!==fb?fa>fb?a:b:hoeher(a,b)?a:b;if(fa||fb)o.fest=fa>fb?fa:fb;/* Ein Stand von vor dem Abholen: dort war alles schon ausgezahlt */{const x=a.erh||a.erf,y=b.erh||b.erf;if(x||y)o.erh=mische(x,y)}for(const k of['pr','stufe','xp','vt'])if(h[k]!==undefined)o[k]=h[k];/* Aussehen, Tarnungen, Held und Upgrade-Auswahl: Es gilt, was zuletzt gewaehlt wurde, egal auf welchem Geraet. Bei Gleichstand der Stand vom Konto */{const w=(a.wt||0)>(b.wt||0)?a:b;for(const k of['ou','outf','skins','held'])if(w[k]!==undefined)o[k]=w[k];if(o.kit&&w.kit)for(const k of['an','i','k'])if(w.kit[k]!==undefined)o.kit[k]=w.kit[k];for(const id in o.auf||{}){const q=(w.auf||{})[id];if(q&&obj(o.auf[id])&&Array.isArray(q.a))o.auf[id].a=q.a}o.wt=Math.max(a.wt||0,b.wt||0)}const hz=q=>(q.h||[]).filter(Boolean).length;o.tag=!a.tag?b.tag:!b.tag?a.tag:a.tag.d===b.tag.d?hz(a.tag)!==hz(b.tag)?hz(a.tag)>hz(b.tag)?a.tag:b.tag:((a.tag.f||[]).filter(Boolean).length>=(b.tag.f||[]).filter(Boolean).length?a.tag:b.tag):a.tag.d>b.tag.d?a.tag:b.tag;return o}
const zusammen=(l,s,vor)=>({profil:mischeP(l.profil,s.profil||{},vor),rek:mische(l.rek,s.rek||{},vor)});
function setze(s){for(const k in P)delete P[k];Object.assign(P,s.profil);P.online=1;O.setzRek(s.rek||{});O.sichern(1)}
// ---------- Abgleich
export function sync(){return laeuft??=(async()=>{if(!K||K.raus||!P)return false;try{for(let v=0;v<3;v++){const l=stand(),t=JSON.stringify(l),neu=hash(t)!==K.h,r=await On.konto('stand',{p_ver:K.ver,p_stand:neu?l:null});
  if(!r?.ok){if(r?.grund==='keins'){K=null;merkK();lage='';O.weg()}else if(r?.grund==='geraet'){K.raus=1;merkK();lage='raus';O.weg()}else lage='fehler';return false}
  if(r.stand){if(O.imSpiel())return false;const lr=r.stand.profil?.leer;if(typeof lr==='string'&&lr>(P.leer||'')){leeren(lr);return false}const jetzt=stand(),fest=r.stand.fest&&r.stand.fest!==K.fest,neu=!fest&&hash(JSON.stringify(jetzt))!==K.h,z=neu?zusammen(jetzt,r.stand,'a'):r.stand;setze(z);if(fest)K.fest=r.stand.fest;K.ver=r.ver;K.h=neu?'':hash(JSON.stringify(stand()));merkK();O.neu();if(!neu){lage='gut';return true}continue}
  K.ver=r.ver;if(neu)K.h=hash(t);merkK();lage='gut';return true}return true}catch{lage='fehler';return false}})().finally(()=>{laeuft=null})}
export function bald(){T||=setTimeout(()=>{T=0;sync()},O?.imSpiel()?45000:4000)}
export async function registriere(name,pw){name=putzN(name);if(name.length<3)return'kurz';if(pw.length<6)return'passkurz';try{const salz=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join(''),k=await schluessel(salz,pw);P.online=1;O.setzName(name);O.sichern();const l=stand(),r=await On.konto('neu',{p_name:name,p_salz:salz,p_pass:k,p_stand:l});if(!r?.ok)return r?.grund||'netz';K={name,ver:r.ver,h:hash(JSON.stringify(l))};merkK();lage='gut';return'ok'}catch{return'netz'}}
// Anmelden: Der Fortschritt vom Geraet und der vom Konto werden zusammengelegt, danach startet die Seite neu
export async function melde(name,pw){name=putzN(name);if(name.length<3||pw.length<6)return'falsch';try{const salz=await On.salz(klein(name));if(!salz)return'falsch';const r=await On.kontoAn(klein(name),await schluessel(salz,pw));if(!r?.ok)return r?.grund||'netz';
  const l=stand(),fremd=K&&On.code()!==r.code,frisch=!(P.st?.spiele>0)&&!(P.stufe>0)&&!(P.marken>0),z=fremd||frisch||r.stand?.fest&&K?.fest!==r.stand.fest&&K?r.stand:zusammen(l,r.stand,'b');
  if(!K&&P.online===1&&On.code()!==r.code)await On.loeschen().catch(()=>{});setze(z);P.offenW=Object.keys(P.best||{});P.fneu=1;O.sichern();O.setzName(putzN(r.name)||name);K={name:putzN(r.name)||name,ver:r.ver,h:'',fest:r.stand?.fest};merkK();On.wechsle(r.code,r.geheim);neustart();return'ok'}catch{return'netz'}}
const neustart=()=>{Storage.prototype.setItem=()=>{};location.reload()};
// Umbenennen gilt fuer das Konto: Mit dem neuen Namen meldet man sich dann auch an
export async function nenne(name){name=putzN(name);if(name.length<3)return'kurz';if(name===K.name)return'ok';try{const r=await On.konto('name',{p_name:name});if(!r?.ok)return r?.grund||'netz';K.name=putzN(r.name)||name;K.nt=Date.now();merkK();O.setzName(K.name);return'ok'}catch{return'netz'}}
// Der Name kann sich auf einem anderen Geraet geaendert haben
export const nameVom=n=>{if(K&&!K.raus&&n&&n!==K.name&&Date.now()-(K.nt||0)>15000){K.name=n;merkK();return true}return false};
// Der Betreiber hat das ganze Profil zurueckgesetzt: alles auf dem Geraet loeschen, angemeldet bleiben, neu anfangen
export function leeren(t){if(O.lobby())return;try{for(const k of['kurzschluss-rekord','kurzschluss-zeit4','sr-runden','sr-lauf'])localStorage.removeItem(k);localStorage.setItem('kurzschluss-profil',JSON.stringify({leer:t,online:1,fneu:1}));if(K){K.ver=0;K.h='';merkK()}sessionStorage.setItem('sr-direkt','1')}catch{}neustart()}
export async function neuPass(pw){if(pw.length<6)return'passkurz';try{return await On.konto('pass',{p_neu:await schluessel(await On.salz(klein(K.name)),pw)})===true?'ok':'netz'}catch{return'netz'}}
export async function ab(){if(!K)return'ok';if(!K.raus){if(!await sync())return'netz';try{await On.konto('ab',{})}catch{return'netz'}}for(const k of['kurzschluss-profil','kurzschluss-rekord','kurzschluss-zeit4','sr-runden','sr-lauf','kurzschluss-name','sr-ich',LS])try{localStorage.removeItem(k)}catch{}neustart();return'ok'}
export const vergiss=()=>{K=null;merkK()};
export function init(o){O=o;P=o.profil;if(!On.bereit())return;if(K&&!K.raus)setTimeout(sync,window.__halt?0:1200);setInterval(()=>{if(K&&!document.hidden)sync()},60000);document.addEventListener('visibilitychange',()=>{if(K)sync()})}
