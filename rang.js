// Spielerlevel bis 1000, Prestige ab 50, Abzeichen. Nur Regeln, keine Anzeige von Blaettern.
export const MAXLV=1000,PRAB=50,MAXVT=3;
/* pl = Prestige und Level in einer Zahl: 3025 = Prestige 3, Level 25 */
export const pl=p=>(p.pr||0)*1000+Math.min(999,p.stufe||0),plText=n=>{const p=Math.floor(n/1000),l=n%1000;return p?`Prestige ${p}`+(l?`, Level ${l}`:''):`Level ${l}`};
/* So steht es neben dem Balken: Zahlen mit Trennpunkt, Prestige-Ziele in Worten. Anteil fuer den Balken */
export const stand=(k,v,z,zahl)=>k==='pl'?plText(Math.min(v,z)):zahl(Math.min(v,z)),anteil=(k,v,z)=>{if(k!=='pl')return Math.min(1,v/z);const w=n=>Math.floor(n/1000)*PRAB+Math.min(PRAB,n%1000);return v>=z?1:Math.min(.99,w(v)/w(z))};
export const braucht=l=>Math.min(6000,600+60*l);
export const bonus=p=>1+.1*(p.vt?.erf||0);
// Erfahrung einer Runde, Teil fuer Teil, damit man sieht, wofuer es was gab
export function ertrag(e){const t=[['toete',e.toete*10],['boss',e.boss*250],['mission',e.mission*120]];
 if(e.art==='zombie')t.push(['runde',e.runde*(60+e.runde*6)]);if(e.art==='endlos')t.push(['zeit',Math.floor(e.sek*3.2)]);if(e.art==='tour'){t.push(['welle',e.welle*110]);if(e.sieg)t.push(['sieg',600])}
 if(e.art==='duell'){t.push(['punkt',e.punkte*110]);t.push([e.sieg?'sieg':'dabei',e.fertig?e.sieg?450:120:0])}/* Horde: sehr viele leichte Kills, darum nur gut ein Zehntel */if(e.horde)for(const q of t)q[1]=Math.round(q[1]*.12);return t.filter(q=>q[1]>0)}
export function gib(p,n){const a=p.stufe;p.xp+=Math.round(n);let marken=0;while(p.stufe<MAXLV&&p.xp>=braucht(p.stufe)){p.xp-=braucht(p.stufe);p.stufe++;marken+=2+(p.stufe%10===0?25:0)}if(p.stufe>=MAXLV)p.xp=0;p.marken+=marken;return{von:a,bis:p.stufe,marken}}
// Vorteile: ein Punkt je Prestige. Im Duell wirken sie nicht, dort zaehlt nur Koennen.
export const VT={geld:[['Startkapital','Starting cash'],['Zombies: +250 Punkte zum Start','Zombies: start with +250 points']],panzer:[['Vorbereitet','Prepared'],['Zombies: +1 Panzerplatte zum Start','Zombies: start with +1 armor plate']],gran:[['Taschen voll','Deep pockets'],['Zombies: +1 Granate zum Start','Zombies: start with +1 grenade']],mark:[['Sammler','Collector'],['+15 % Marken nach jeder Runde','+15% tokens after every run']],erf:[['Fleißig','Dedicated'],['+10 % Erfahrung','+10% XP']]};
export const punkte=p=>p.pr-Object.values(p.vt||{}).reduce((a,b)=>a+b,0);
export const lohn=pr=>250+Math.min(10,pr)*75;
export function prestige(p){if(p.stufe<PRAB)return 0;p.pr++;p.stufe=0;p.xp=0;const n=lohn(p.pr);p.marken+=n;return n}
// ---------- Abzeichen: die Form zeigt das Prestige, die Farbe die Level-Klasse
const F=['#a9acb8','#7dd0a0','#59e6ff','#4d86ff','#b46bff','#ff4a9e','#ff7a1f','#ffc93f'],GR=[10,25,50,100,200,400,700];
export const klasse=lv=>F[GR.filter(g=>lv>=g).length];
const Z=['M17 3 7 18h7l-2 11 11-16h-7z','M16 3l4 8.500 9 1.200-6.600 6.300L24 28l-8-4.400L8 28l1.600-9L3 12.700l9-1.200z','M4 24 3 9l7 6 6-11 6 11 7-6-1 15z','M17 2c1 6 8 9 8 17a9 9 0 0 1-18 0c0-4 2-6 4-9 1 2 2 3 3 3 0-4 0-7 3-11z','M9 4h14l6 8-13 17L3 12z','M16 4C9 4 5 9 5 14c0 4 2 6 4 7v6h14v-6c2-1 4-3 4-7 0-5-4-10-11-10zM11.500 12a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zM20.500 12a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z','M16 8c-2-3-7-5-14-4 1 9 5 13 11 14l-3 10 6-6 6 6-3-10c6-1 10-5 11-14-7-1-12 1-14 4z','M16 2l12 5v9c0 7-5 11-12 14C9 27 4 23 4 16V7zM16 8l-2 5H9l4 3.500L11.500 22l4.500-3 4.500 3-1.500-5.500L23 13h-5z','M2 16C6 9 11 6 16 6s10 3 14 10c-4 7-9 10-14 10S6 23 2 16zM16 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM16 13a3 3 0 1 1 0 6 3 3 0 0 1 0-6z','M16 1l3 9 9-3-5 8 8 4-9 2 1 9-7-6-7 6 1-9-9-2 8-4-5-8 9 3z'];
const PF=['#ffc93f','#ff5a3c','#b46bff','#3dff8a'];
export const zeichen=pr=>pr?`<svg class="pz_" viewBox="0 0 32 32" style="color:${PF[Math.floor((pr-1)/10)%PF.length]}"><path fill="currentColor" fill-rule="evenodd" d="${Z[(pr-1)%10]}"/></svg>`:'';
export const abz=(lv,pr,gr='')=>`<i class="rg ${gr}" style="--g:${klasse(lv)}">${pr?`<tt class="prn" style="--p:${PF[Math.floor((pr-1)/10)%PF.length]}">${zeichen(pr)}P${pr}</tt>`:''}<em>${lv|0}</em></i>`;

// Bots: Was koennte jemand mit diesem Level und Prestige schon freigeschaltet haben? p ist eine Zahl (Marken) oder [Art, Menge]
const ERF={runde:.5,boss:.4,mission:.6,toete:150,zk:120,verd:2e4,stueck:.4,kw:120,geheim:.025,ghalle:.04};
export function denkbar(p,lv,pr=0){const E=lv+PRAB*pr;if(!Array.isArray(p))return(p||0)<=15+E*6;if(p[0]==='lv')return Math.max(lv,pr?PRAB:0)>=p[1];if(p[0]==='pr')return pr>=p[1];if(/^(k?w[a-z\d]\d*|kw)$/.test(p[0]))return E*25>=p[1];if(p[0].startsWith('1m_'))return E*4>=p[1];return ERF[p[0]]?E*ERF[p[0]]>=p[1]:p[0]==='pl'?pr*1000+Math.min(50,lv)>=p[1]:/^(k_|uk_|kk_)/.test(p[0])?E*60>=p[1]:/^(mk_|g_)/.test(p[0])?E*6>=p[1]:/^(p_|pu_|b_|kb_|mi_|km_|kr_)/.test(p[0])?E*.3>=p[1]:E*1.5>=p[1]}
// Bots sind wie echte Leute gemischt: Neulinge, welche auf deinem Stand, alte Hasen mit mehr Prestige und irgendwer dazwischen
export function botRang(lv,pr,r){const x=r(),g=(a,b)=>a+Math.floor(r()*(b-a+1));if(x<.3)return[g(1,Math.min(15,Math.max(4,lv+50*pr))),0];if(x<.58)return[Math.max(1,Math.min(MAXLV,Math.round(lv*(.65+r()*.7))+g(-2,3))),pr];if(x<.8)return[g(1,60),pr+g(1,pr?4:2)];return[g(1,49),g(0,pr+1)]}
