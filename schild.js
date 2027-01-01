// Namensschilder ueber den Koepfen: dunkles, schraeges Blech wie die Knoepfe im Spiel, dahinter der Banner von der Spielerkarte.
// Gemalt wird jeder Banner nur einmal je Nummer, danach ist es ein stehendes Bild und kostet im Kampf nichts mehr.
import*as Zi from'./welten.js?v=22763473';
const BR=360,HO=60,BILD=new Map();let naechst=0;
/* Banner so ausschneiden, dass sein Motiv rechts neben dem Namen sitzt */
function male(n){const c=document.createElement('canvas'),W=640,x0=n>Zi.ZOMB?W-BR:62;c.width=BR;c.height=HO;const q=document.createElement('canvas');q.width=W;q.height=HO;if(!Zi.male('ba',n,q.getContext('2d'),W,HO,4.2))return null;c.getContext('2d').drawImage(q,x0,0,BR,HO,0,0,BR,HO);return`url(${c.toDataURL('image/webp',.86)})`}
/* Bild zu einer Bannernummer oder '' , solange es noch nicht da ist. Hoechstens ein neues Bild je Zehntelsekunde, sonst ruckelt es */
export function bild(n,jetzt){if(!n||!Zi.TH[n-1])return'';let b=BILD.get(n);if(b!==undefined)return b;if(!Zi.bereit()){Zi.lade();return''}if(jetzt<naechst&&naechst-jetzt<1)return'';naechst=jetzt+.1;b=male(n);if(!b)return'';BILD.set(n,b);if(BILD.size>40)BILD.delete(BILD.keys().next().value);return b}
/* e ist das <b> im Schild. o merkt sich, was schon draufsteht */
export function setz(o,e,n,jetzt){n|=0;if(o.bn_===n&&(o.bb_||!n))return;o.bn_=n;const b=bild(n,jetzt);o.bb_=!!b;if(b)e.style.setProperty('--bb',b);else e.style.removeProperty('--bb');e.classList.toggle('bb_',!!b)}
