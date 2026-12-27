// Freunde, Bestenliste und Einladungen: kleine Datenbank bei Supabase, nur ueber feste Funktionen erreichbar (siehe supabase.sql).
// Hier stehen nur die oeffentliche Adresse und der oeffentliche Schluessel. Beide duerfen im Browser sichtbar sein.
const ADR='https://pxnzlkidhyzblzkdudyg.supabase.co',KEY='sb_publishable_VRULPgvD8pu1psvNrG_RZg_ZtNbbCX3';
const Z=window.__sb||{url:ADR,key:KEY};
export const bereit=()=>!!(Z.url&&Z.key);
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',zuf=(n,a)=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>a[b%a.length]).join('');
let ich=null;try{ich=JSON.parse(localStorage.getItem('sr-ich')||'null')}catch{}
if(!ich||!/^[A-Z2-9]{8}$/.test(ich.code)||!(ich.geheim?.length>=20)){ich={code:zuf(8,ABC),geheim:zuf(40,ABC+ABC.toLowerCase())};try{localStorage.setItem('sr-ich',JSON.stringify(ich))}catch{}}
export const code=()=>ich.code;export let nameDa='',festDa=null,leerDa='';

export const putz=c=>String(c||'').toUpperCase().replace(/[^A-Z2-9]/g,'').slice(0,8);
export let ok=null;   // null = noch nicht versucht, true/false = letzter Versuch
async function ruf(name,o){if(!bereit())throw Error('aus');const a=new AbortController(),t=setTimeout(()=>a.abort(),9000);try{const r=await fetch(Z.url.replace(/\/+$/,'')+'/rest/v1/rpc/'+name,{method:'POST',signal:a.signal,headers:{'Content-Type':'application/json',apikey:Z.key},body:JSON.stringify(o)});if(!r.ok)throw Error(r.status);const d=await r.json();ok=true;return d}catch(e){ok=false;throw e}finally{clearTimeout(t)}}
const m=()=>({p_code:ich.code,p_geheim:ich.geheim});
const zahl=(v,a,b)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,Math.floor(v))):0},wort=(v,l=25)=>typeof v==='string'?v.replace(/[^\p{L}\p{N} _()\[\]{}.,!?+*#=~^|/:;@%-]/gu,'').slice(0,l):'';
const leute=e=>({code:putz(e.code),name:wort(e.name)||'Raver',lv:zahl(e.lv,0,1000),pr:zahl(e.pr,0,999)}),feld=l=>Array.isArray(l)?l.filter(e=>e&&typeof e==='object'):[];
export async function melden(p){const r=await ruf('sr_melden',{...m(),p_name:p.name,p_lv:p.lv,p_pr:p.pr,p_ou:p.ou,p_st:p.st,p_raum:p.raum||''});if(!r?.ok)throw Error('nein');nameDa=wort(r.name)||'';leerDa=typeof r.leer==='string'?r.leer.slice(0,20):'';festDa=r.fest&&typeof r.fest.t==='string'?{t:r.fest.t.slice(0,20),lv:zahl(r.fest.lv,0,1000),pr:zahl(r.fest.pr,0,999)}:null;return feld(r.post).map(e=>({von:putz(e.von),name:wort(e.name)||'Raver',raum:String(e.raum||'').replace(/[^A-Z0-9]/g,'').slice(0,5)})).filter(e=>e.raum.length===5)}
export const wert=(modus,[w,z,k,p,s])=>ruf('sr_wert2',{...m(),p_modus:modus,p_wert:Math.floor(w),p_zusatz:Math.floor(z||0),p_kills:Math.floor(k||0),p_punkte:Math.floor(p||0),p_sek:Math.floor(s||0)});
export const liste=async(modus,nach)=>feld(await ruf('sr_liste2',{p_modus:modus,p_nach:nach,p_code:ich.code})).map(e=>({kills:zahl(e.kills,0,1e9),punkte:zahl(e.punkte,0,2e9),sek:zahl(e.sek,0,1e9),...leute(e),platz:zahl(e.platz,1,1e9),wert:zahl(e.wert,0,1e9),zusatz:zahl(e.zusatz,0,1e9)}));
export const freunde=async codes=>codes.length?feld(await ruf('sr_freunde',{p_codes:codes.slice(0,60)})).map(e=>{const st={},best={};for(const k in e.st||{})st[k.slice(0,10)]=zahl(e.st[k],0,2e9);for(const k in e.best||{})if(Array.isArray(e.best[k]))best[k.slice(0,8)]=[zahl(e.best[k][0],0,1e9),zahl(e.best[k][1],0,1e9)];return{...leute(e),st,best,raum:!!e.raum,vor:zahl(e.vor,0,1e9)}}):[];
export const einladen=(an,raum)=>ruf('sr_einladen',{...m(),p_an:an,p_raum:raum});
// Freundesanfragen. fAn: null = noch nicht gefragt, false = der Dienst kennt sie noch nicht
export let fAn=null;const fRuf=async(n,o)=>{try{const r=await ruf(n,o);fAn=true;return r}catch(e){if(e.message==='404'){fAn=false;ok=true}throw e}};
export async function fliste(){const r=await fRuf('sr_fliste',m());if(!r?.ok)throw Error('nein');return{freunde:feld(r.freunde).map(leute),anfragen:feld(r.anfragen).map(leute),gesendet:feld(r.gesendet).map(leute)}}
export const fanfrage=an=>fRuf('sr_fanfrage',{...m(),p_an:an});
export const fantwort=(von,ja)=>fRuf('sr_fantwort',{...m(),p_von:von,p_ja:ja});
export const fweg=wer=>fRuf('sr_fweg',{...m(),p_wer:wer});
export const loeschen=()=>ruf('sr_loeschen',m());

// Konto (konto.js)
export const konto=(n,o)=>ruf('sr_konto_'+n,{...m(),...o});
export const salz=name=>ruf('sr_konto_salz',{p_name:name});
export async function kontoAn(name,pass){const geheim=zuf(40,ABC+ABC.toLowerCase()),r=await ruf('sr_konto_an',{p_name:name,p_pass:pass,p_geheim:geheim});return r?.ok&&/^[A-Z2-9]{8}$/.test(r.code)?{...r,geheim}:r}
export const wechsle=(code,geheim)=>{ich={code,geheim};localStorage.setItem('sr-ich',JSON.stringify(ich))};
