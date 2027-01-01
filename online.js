// Freunde, Bestenliste und Einladungen: kleine Datenbank bei Supabase, nur ueber feste Funktionen erreichbar (siehe supabase.sql).
// Hier stehen nur die oeffentliche Adresse und der oeffentliche Schluessel. Beide duerfen im Browser sichtbar sein.
const ADR='https://pxnzlkidhyzblzkdudyg.supabase.co',KEY='sb_publishable_VRULPgvD8pu1psvNrG_RZg_ZtNbbCX3';
const Z=window.__sb||{url:ADR,key:KEY};
export const bereit=()=>!!(Z.url&&Z.key);
import{entschaerfe}from'./netz.js?v=22763473';
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',zuf=(n,a)=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>a[b%a.length]).join('');
let ich=null;try{ich=JSON.parse(localStorage.getItem('sr-ich')||'null')}catch{}
if(!ich||!/^[A-Z2-9]{8}$/.test(ich.code)||!(ich.geheim?.length>=20)){ich={code:zuf(8,ABC),geheim:zuf(40,ABC+ABC.toLowerCase())};try{localStorage.setItem('sr-ich',JSON.stringify(ich))}catch{}}
export const code=()=>ich.code;export let nameDa='',festDa=null,leerDa='';

export const putz=c=>String(c||'').toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,8);
export let ok=null;   // null = noch nicht versucht, true/false = letzter Versuch
async function ruf(name,o){if(!bereit())throw Error('aus');const a=new AbortController(),t=setTimeout(()=>a.abort(),9000);try{const r=await fetch(Z.url.replace(/\/+$/,'')+'/rest/v1/rpc/'+name,{method:'POST',signal:a.signal,headers:{'Content-Type':'application/json',apikey:Z.key},body:JSON.stringify(o)});if(!r.ok)throw Error(r.status);const d=entschaerfe(await r.json());ok=true;return d}catch(e){ok=false;throw e}finally{clearTimeout(t)}}
const m=()=>({p_code:ich.code,p_geheim:ich.geheim});
const zahl=(v,a,b)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,Math.floor(v))):0},wort=(v,l=25)=>typeof v==='string'?v.replace(/[^\p{L}\p{N} _()\[\]{}.,!?+*#=~^|/:;@%-]/gu,'').slice(0,l):'';
const leute=e=>({code:putz(e.code),name:wort(e.name)||'Raver',lv:zahl(e.lv,0,1000),pr:zahl(e.pr,0,999)}),feld=l=>Array.isArray(l)?l.filter(e=>e&&typeof e==='object'):[];
export async function melden(p){const r=await ruf('rottenrounds_melden',{...m(),p_name:p.name,p_lv:p.lv,p_pr:p.pr,p_ou:p.ou,p_st:p.st,p_raum:p.raum||''});if(!r?.ok)throw Error('nein');nameDa=wort(r.name)||'';leerDa=typeof r.leer==='string'?r.leer.slice(0,20):'';festDa=r.fest&&typeof r.fest.t==='string'?{t:r.fest.t.slice(0,20),lv:zahl(r.fest.lv,0,1000),pr:zahl(r.fest.pr,0,999)}:null;return feld(r.post).map(e=>({von:putz(e.von),name:wort(e.name)||'Raver',raum:String(e.raum||'').replace(/[^A-Z0-9]/g,'').slice(0,5)})).filter(e=>e.raum.length===5)}
// Welche Tutorials fertig sind. Der Betreiber kann sie in der Tabelle rottenrounds_tutorial zuruecksetzen
export const tutorial=fertig=>ruf('rottenrounds_tutorial_stand',{...m(),p_fertig:fertig});
// Rueckmeldung an den Entwickler: Art, Text und ein paar Angaben zum Geraet
export const feedback=(art,text,info)=>ruf('rottenrounds_feedback_senden',{...m(),p_art:art,p_text:text,p_info:info});
export const wert=(modus,[w,z,k,p,s])=>ruf('rottenrounds_wert2',{...m(),p_modus:modus,p_wert:Math.floor(w),p_zusatz:Math.floor(z||0),p_kills:Math.floor(k||0),p_punkte:Math.floor(p||0),p_sek:Math.floor(s||0)});
export const liste=async(modus,nach)=>feld(await ruf('rottenrounds_liste2',{p_modus:modus,p_nach:nach,p_code:ich.code})).map(e=>({kills:zahl(e.kills,0,1e9),punkte:zahl(e.punkte,0,2e9),sek:zahl(e.sek,0,1e9),...leute(e),platz:zahl(e.platz,1,1e9),wert:zahl(e.wert,0,1e9),zusatz:zahl(e.zusatz,0,1e9)}));
export const freunde=async codes=>codes.length?feld(await ruf('rottenrounds_freunde',{p_codes:codes.slice(0,60)})).map(e=>{const st={},best={};for(const k in e.st||{})st[k.slice(0,10)]=zahl(e.st[k],0,2e9);for(const k in e.best||{})if(Array.isArray(e.best[k]))best[k.slice(0,8)]=[zahl(e.best[k][0],0,1e9),zahl(e.best[k][1],0,1e9)];return{...leute(e),ou:typeof e.ou==='string'?e.ou.replace(/[^\w.,;:|/-]/g,'').slice(0,400):'',st,best,raum:!!e.raum,vor:zahl(e.vor,0,1e9)}}):[];
/* Was nur einem gehoert (DEV-Set, Geschenke): Das weiss die Datenbank. g = diese Meldung ist gesehen */const namen_=l=>Array.isArray(l)?l.filter(q=>q==='macher'||q==='fluff'):[];export const besitz=async(g='')=>{const r=await ruf('rottenrounds_besitz_stand',{...m(),p_gesehen:g});return r?.ok?{da:namen_(r.da),neu:namen_(r.neu)}:null};
export const einladen=(an,raum)=>ruf('rottenrounds_einladen',{...m(),p_an:an,p_raum:raum});
// Freundesanfragen. fAn: null = noch nicht gefragt, false = der Dienst kennt sie noch nicht
export let fAn=null;const fRuf=async(n,o)=>{try{const r=await ruf(n,o);fAn=true;return r}catch(e){if(e.message==='404'){fAn=false;ok=true}throw e}};
export async function fliste(){const r=await fRuf('rottenrounds_fliste',m());if(!r?.ok)throw Error('nein');return{freunde:feld(r.freunde).map(leute),anfragen:feld(r.anfragen).map(leute),gesendet:feld(r.gesendet).map(leute)}}
export const fanfrage=an=>fRuf('rottenrounds_fanfrage',{...m(),p_an:an});
export const fantwort=(von,ja)=>fRuf('rottenrounds_fantwort',{...m(),p_von:von,p_ja:ja});
export const fweg=wer=>fRuf('rottenrounds_fweg',{...m(),p_wer:wer});
export const loeschen=()=>ruf('rottenrounds_loeschen',m());

// Zaehler und Erfolge reisen als ein kurzer Text statt als drei lange Listen: Name, Zaehler, erreichte und abgeholte Stufe. So passt auch ein Profil mit allen Erfolgen auf den Server
export function packe(s){const p=s?.profil;if(!p||typeof p.st!=='object')return s;const st={},erf={...p.erf},erh={...p.erh},l=[];for(const k of new Set([...Object.keys(p.st||{}),...Object.keys(erf),...Object.keys(erh)])){const v=p.st[k];if(!/^\w+$/.test(k)||v!==undefined&&!(Number.isSafeInteger(v)&&v>=0)||!Number.isInteger(erf[k]??0)||!Number.isInteger(erh[k]??0)){if(v!==undefined)st[k]=v;continue}const a=v===undefined?'':v.toString(36),b=erf[k]?erf[k].toString(36):'',c=erh[k]===erf[k]?'':'.'+(erh[k]||0).toString(36);l.push(k+'='+a+(b||c?','+b+c:''));delete erf[k];delete erh[k]}return{...s,profil:{...p,st,erf,erh:p.erh?erh:undefined,pk:l.join(';'),pe:p.erh?1:0}}}
export function auspacken(s){const p=s?.profil;if(!p||typeof p.pk!=='string')return s;const st={...p.st},erf={...p.erf},erh={...p.erh},M=(o,k,v)=>{if(v>(typeof o[k]==='number'?o[k]:-1))o[k]=v},z=v=>{const n=parseInt(v,36);return Number.isSafeInteger(n)&&n>=0?n:0};for(const e of p.pk.split(';')){const q=/^(\w+)=([0-9a-z]*)(?:,([0-9a-z]*)(?:\.([0-9a-z]+))?)?$/.exec(e);if(!q)continue;const[,k,a,b,c]=q;if(a)M(st,k,z(a));if(b)M(erf,k,z(b));const h=c!==undefined?z(c):b?z(b):0;if(h)M(erh,k,h)}const o={...p,st,erf,erh};delete o.pk;delete o.pe;if(!p.pe&&!Object.keys(p.erh||{}).length)delete o.erh;return{...s,profil:o}}
// Konto (konto.js)
export const konto=async(n,o)=>{const r=await ruf('rottenrounds_konto_'+n,{...m(),...(o?.p_stand?{...o,p_stand:packe(o.p_stand)}:o)});return r?.stand?{...r,stand:auspacken(r.stand)}:r};
export const salz=name=>ruf('rottenrounds_konto_salz',{p_name:name});
export async function kontoAn(name,pass){const geheim=zuf(40,ABC+ABC.toLowerCase()),r=await ruf('rottenrounds_konto_an',{p_name:name,p_pass:pass,p_geheim:geheim});return r?.ok&&/^[A-Z2-9]{8}$/.test(r.code)?{...r,...(r.stand?{stand:auspacken(r.stand)}:{}),geheim}:r}
export const wechsle=(code,geheim)=>{ich={code,geheim};localStorage.setItem('sr-ich',JSON.stringify(ich))};
