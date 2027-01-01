// Horde "Dammbruch": Bild, Anzeige, Filmszenen, Kartenwahl. Regeln in damm.js, Texte in dammtext.js
import*as Da from'./damm.js?v=0a330d88';import*as Wa from'./waffen.js?v=0a330d88';import*as We from'./welt.js?v=0a330d88';
import{KARTE,KNR,KAPITEL,ENDLOS,RAUSCH,WERT,zahlW}from'./dammtext.js?v=0a330d88';
import*as T from'./lib/three.module.min.js';
import*as K_ from'./karte.js?v=0a330d88';
import*as Pad from'./pad.js?v=0a330d88';
import{$,GE,HO,IY,K,LICHT,S,TP,U,W,WE,CY,clamp,gesagt,leucht,modus,ring,ruf,s,setz_wackel,stufe,wackel,zahl,zeige,zeit,zuf}from'./spiel.js?v=0a330d88';
import{schein}from'./raumbild.js?v=0a330d88';
import{blitz,flach,funken,rauch,strahl}from'./effekte.js?v=0a330d88';
import{fetzen}from'./koerper.js?v=0a330d88';
import{fern}from'./garderobe.js?v=0a330d88';
const RT=[2.2,.12,.08],OR=[1.9,.7,.12],BL=[.4,1.3,2.2],GN=[.3,1.7,.6],F_=[[1.6,1.6,1.7],BL,OR];
const an=()=>!!s?.db&&modus!=='start',tuer=i=>K_.TUER[i];
/* ---------- Koerper: Leichenberg und Hubschrauber, alles aus Kapseln und Kaesten in einem Netz */
const mat=()=>new T.ShaderMaterial({uniforms:{...U},vertexShader:`attribute vec3 farbe;varying vec3 p,nn,ff;void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);nn=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
#ifdef BUNT
 float h=fract(sin(float(gl_InstanceID)*12.9898)*43758.5453),g=fract(h*17.31);ff=farbe.r>.9?mix(vec3(.045,.04,.045),mix(vec3(.12,.05,.04),vec3(.05,.065,.09),step(.5,g)),h):farbe.g>.9?mix(vec3(.022,.028,.045),vec3(.06,.045,.03),g):farbe;
#else
 ff=farbe;
#endif
 p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:LICHT+`varying vec3 p,nn,ff;void main(){vec3 v=normalize(cameraPosition-p),N=normalize(nn);vec2 q=p.xz;float d=ns(q*7.+p.y*9.)*.6+ns(q*23.+p.y*17.)*.4;vec3 al=ff*(.65+.7*d);al=mix(al,vec3(.060,.004,.003),smoothstep(.55,.75,ns(q*2.7+p.y*5.))*BLUT);vec3 c=al*lichter(p,N,v,18.,.08,vec3(1.),1.)*1.25+al*raum(q)*.5+al*.05;gl_FragColor=vec4(ton(c),1.);}`});
export function netz(l,bunt,blut,n){const P=[],N=[],F=[];for(const[g0,f]of l){const g=g0.index?g0.toNonIndexed():g0,p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(q.getX(i),q.getY(i),q.getZ(i));F.push(...f)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('farbe',new T.Float32BufferAttribute(F,3));const m=mat();m.defines={BLUT:blut?'1.':'0.',...(bunt?{BUNT:1}:{})};const i=new T.InstancedMesh(g,m,n);i.frustumCulled=false;i.visible=false;S.add(i);return i}
const kap=(r,l,x,y,z,rx,ry,rz)=>new T.CapsuleGeometry(r,l,2,7).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z),box=(w,h,d,x,y,z,rx=0,ry=0,rz=0)=>new T.BoxGeometry(w,h,d).rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z);
let berg=null,heli=null,rotor=null,bAn=0,heH=30;const BO=[],M=new T.Matrix4(),Q=new T.Quaternion(),E_=new T.Euler(),V=new T.Vector3(),V1=new T.Vector3(1,1,1);
function bergBau(){const R=[1,0,0],H=[0,1,0],h=[.095,.115,.075];berg=netz([[kap(.17,.42,0,0,0,Math.PI/2,0,0),R],[kap(.105,.06,.02,.03,.42,0,0,0),h],[kap(.055,.5,.30,.02,.22,0,.9,Math.PI/2),R],[kap(.055,.48,-.28,-.02,.05,.3,-.5,Math.PI/2),R],[kap(.045,.05,.55,.02,.38,0,0,0),h],[kap(.08,.62,.13,0,-.62,Math.PI/2,.18,0),H],[kap(.08,.58,-.15,.02,-.58,Math.PI/2,-.35,0),H],[box(.10,.09,.24,.20,.0,-1.0),[.03,.03,.035]],[box(.10,.09,.24,-.34,.02,-.95),[.03,.03,.035]]],1,1,46);
 for(let i=0;i<46;i++){const u=i/46,e=Math.floor(Math.sqrt(u)*4);void e;const a=i*2.4,r=(1-u*.86)*1.75*Math.sqrt((i*.618)%1);BO.push([Math.sin(a)*r*1.15,.14+u*1.35*(1-.25*r/1.75),Math.cos(a)*r*.8,(i*1.7)%6.28,((i*.37)%1-.5)*1.1,((i*.73)%1-.5)*1.3])}}
function heliBau(){const g=[.07,.10,.09],d=[.03,.035,.04],c=[.10,.22,.28],r=[.42,.05,.03],e=(rx,ry,rz,x,y,z)=>new T.SphereGeometry(1,14,10).scale(rx,ry,rz).translate(x,y,z);
 heli=netz([[e(1.15,1.05,2.1,0,1.5,.2),g],[e(.98,.72,.9,0,1.72,1.45),c],[kap(.24,3.6,0,1.9,-3.1,Math.PI/2-.06,0,0),g],[box(.09,1.3,.65,0,2.5,-5.0,-.35),r],[box(1.5,.07,.4,0,2.05,-4.5),r],[box(.09,.09,3.4,1.0,.12,.2),d],[box(.09,.09,3.4,-1.0,.12,.2),d],...[-.8,1.1].flatMap(z=>[-1,1].map(x=>[box(.07,.8,.07,x*.85,.48,z,0,0,x*.35),d])),[box(.7,.35,1.5,0,2.6,-.1),d],[box(.16,.5,.16,0,2.95,0),d],[box(.04,1.1,1.1,1.13,1.45,-.2),d],[box(2.32,.16,2.2,0,1.2,.1),r],[box(.5,.5,.06,-1.12,1.6,.5,0,1.4),c]],0,0,1);
 rotor=netz([[box(.30,.05,8.6,0,0,0),d],[box(8.6,.05,.30,0,0,0),d]],0,0,2)}
/* ---------- Filmszene: {f, t, d, texte, von, nach, auf, titel} */
export let film=null;
const mitte=i=>{const r=K_.RAUM[i];return r?[(r.x0+r.x1)/2,(r.z0+r.z1)/2]:[s.h.x,s.h.z]};
/* Laeuft gerade eine Szene auf Augenhoehe? Dann gehoeren Himmel und Decken ins Bild */export const tief=()=>!!film&&film.m!=='start'&&modus!=='start';
export const filmAuf=()=>film&&film.m!=='start'&&modus==='spiel'?{x:film.fx,z:film.fz}:null;
/* Einstellungen: Die Kamera steht auf Augenhoehe mitten im Geschehen, wie im Kino. Jede zeigt etwas Bestimmtes: dich, dein Team, den Anfuehrer, den Hubschrauber, die Strasse
   z = Ziel [x, z] (folgt), w Winkel der Kamera um das Ziel (von, nach), r Abstand, y Hoehe der Kamera, l Blickhoehe, f Brennweite als Bildwinkel, a Anteil an der Dauer */
const ich_=()=>[s.h.x,s.h.z],LEN=(x,z,w,r)=>{const L=Wa.frei_(s,x,z,w,r+.6,0,0,-1,-1,0)[0];let m=Math.min(r,L-.45);/* auch geparkte Wagen stehen nicht im Bild */for(const q of s.wg||[])if(!(q.tot>0)&&s.fa?.n!==q.n)for(let i=1.6;i<m;i+=.7)if(Math.hypot(x+Math.sin(w)*i-q.x,z+Math.cos(w)*i-q.z)<1.9){m=i-.3;break}return m};
/* Bester Winkel nahe am Wunsch: dort, wo die Kamera am meisten Platz hat und nichts davorsteht */
function winkel(x,z,w,r){let b=w,g=-9;for(const o of[0,.3,-.3,.6,-.6,.95,-.95,1.3,-1.3,1.7,-1.7,2.2,-2.2,2.8]){const q=Math.min(LEN(x,z,w+o,r),LEN(x,z,w+o+.16,r),LEN(x,z,w+o-.16,r))/r-Math.abs(o)*.16;if(q>g+.02){g=q;b=w+o}}return b}
const E1=(z,w,r,y,l,o={})=>({z,w,r,y,l,a:1,f:38,...o}),vorn=()=>s.h.blick||0;
const gruppe=()=>{let n=1,x=s.h.x,z=s.h.z;for(const m of Object.values(s.koop?.mit||{}))if(!m.unten&&Math.hypot(m.x-s.h.x,m.z-s.h.z)<6){x+=m.x;z+=m.z;n++}return[x/n,z/n,n]};
/* Strasse: laengste freie Blickrichtung vom Spieler aus */
const weite=()=>{let b=0,g=-1;for(let i=0;i<16;i++){const w=i*Math.PI/8,l=Wa.frei_(s,s.h.x,s.h.z,w,30,0,0,-1,-1,1)[0];if(l>g){g=l;b=w}}return[b,g]};
const ANFANG=()=>{const[w,l]=weite();/* ueber die Schulter in die Ferne, dann dein Gesicht */return[E1(ich_,[w+Math.PI+.42,w+Math.PI+.18],[l>12?4.6:3.4,3],[2.3,1.9],[1.5,1.45],{a:.5,f:48,dort:[w,Math.min(14,l)]}),E1(ich_,[vorn()+.55,vorn()+.2],[3.3,2.3],[1.35,1.5],[1.25,1.42],{a:.5})]};
function filmLos(f,texte,titel='',o={}){const D=s.db,h=s.h;let G;
 if(f==='raum'){/* dein Blick zum Ausgang */const t=tuer(D.zt)||{x:mitte(D.z)[0],z:mitte(D.z)[1]},w=Math.atan2(t.x-h.x,t.z-h.z);G=[E1(ich_,[w+Math.PI+.35,w+Math.PI+.2],[3.4,2.6],[2.1,1.9],[1.4,1.4],{f:50,dort:[w,Math.min(12,Math.hypot(t.x-h.x,t.z-h.z))],kurz:1})]}
 else if(f==='heli')G=[E1(ich_,[vorn()+.35,vorn()+.1],[2.9,2.3],[.75,.9],[1.5,1.7],{a:.5,f:42}),E1(()=>[D.hx,D.hz],[1.2,.7],[9,7.5],[1.6,1.9],[.6,.8],{a:.5,f:44})];
 else if(f==='da')G=[E1(()=>[D.hx,D.hz],[.9,.45],[10,8.5],[1.1,1.4],[2.6,1.9],{f:46,hoch:1})];
 else if(f==='weg')G=[E1(()=>[D.hx,D.hz],[.6,1.1],[10,13],[1.2,1.6],[1.8,2.2],{f:50,hoch:1})];
 else if(f==='boss'){const b=s.boss;G=[E1(()=>s.boss?[s.boss.x,s.boss.z]:[o.x,o.z],[(b?.blick??0)+.5,(b?.blick??0)+.15],[11.5,9.5],[1,1.4],[2.5,2.8],{f:48})]}
 else if(f==='start'||f==='kap')G=ANFANG();
 else{/* Funkspruch zwischen zwei Fluten: das Team, nah und ruhig */const g=gruppe(),w=vorn();G=g[2]>1?[E1(()=>gruppe(),[w+.7,w+.25],[4.8,3.9],[1.5,1.6],[1.15,1.25],{f:42})]:[E1(ich_,[w+.6,w+.15],[3.2,2.4],[1.4,1.5],[1.25,1.4])]}
 const d=o.d||(f==='raum'?2.2:f==='boss'?2.6:f==='da'?3:Math.max(4.4,texte.length*3.4));film={f,t:0,d,G,texte,titel,i:-1,k:-1,fx:h.x,fz:h.z};const e=$('dfilm');e.hidden=false;e.className='';void e.offsetWidth;e.className='an';e.querySelector('h3').textContent=titel;$('dfw').textContent=document.body.classList.contains('pad')?W('A: überspringen','A: skip'):document.body.classList.contains('tast')?W('Leertaste: überspringen','Space: skip'):W('Tippen: überspringen','Tap to skip');document.body.classList.add('dfilm');K('dash',{laut:.4,rate:.5})}
export function welFilm(texte,titel){filmLos('kap',texte,titel);if(s.wahl_?.length&&s.db.ph==='bau')wahlWart=1}
export function filmEnde(){if(!film)return;const alt_=film;film=null;const e=$('dfilm');e.className='zu';document.body.classList.remove('dfilm');setTimeout(()=>{if(!film)e.hidden=true},380);if(wahlWart){wahlWart=0;wahlAuf()}alt_.weg?.()}
export function ueber(){/* Neujahr: erst nach ein paar Sekunden und nur mit zweimal druecken, damit niemand den Film aus Versehen wegschiesst */if(film?.nj){if(film.t<film.frei)return false;if(!film.w1||film.t-film.w1>2.5){film.w1=film.t;njTx(1);return true}if(film.t-film.w1<.35)return true;filmEnde();return true}if(film&&film.t>.6){filmEnde();return true}return false}
const weich=t=>t*t*(3-2*t);
/* ---------- Neujahrsfilm: K = Kamera [Zeit, Ziel, Abstand, Hoehe, Blickhoehe, Winkel], jeweils von/nach, X = Texte [Zeit, Dauer, wer, Text], TU = [Zeit, Aufruf] */
export function njFilm(o){if(film){film.nj?film.weg?.(1):0;film=null}film={nj:1,t:0,d:o.d,K:o.K,X:o.X||[],TU:(o.TU||[]).slice(),k:-1,x:-1,m:modus,weg:o.weg,fx:s.h.x,fz:s.h.z,frei:o.frei??6,z:[0,0]};const e=$('dfilm');e.hidden=false;e.className='';void e.offsetWidth;e.className='an';e.querySelector('h3').textContent=o.titel||'';$('dft').textContent='';$('dfn').hidden=true;njTx(0);document.body.classList.add('dfilm')}
const njTx=n=>{const b=document.body.classList,p=b.contains('pad'),t=b.contains('tast');$('dfw').textContent=n?(p?W('Nochmal A: Film beenden','A again: end film'):t?W('Nochmal Leertaste: Film beenden','Space again: end film'):W('Nochmal tippen: Film beenden','Tap again: end film')):p?W('A: überspringen','A: skip'):t?W('Leertaste: überspringen','Space: skip'):W('Tippen: überspringen','Tap to skip')};
function njKam(cam,dt){const q=film;q.t+=dt;if(q.t>=q.d||modus!==q.m&&modus!=='pause'){filmEnde();return false}while(q.TU.length&&q.TU[0][0]<=q.t)q.TU.shift()[1]();if(film!==q)return false;
 let k=0;while(k+1<q.K.length&&q.K[k+1][0]<=q.t)k++;const c=q.K[k];if(k!==q.k){q.k=k;q.z=q.m==='start'?[0,-10.6]:c[1]?.()||[s.h.x,s.h.z];if(q.m!=='start')q.dw=winkel(q.z[0],q.z[1],(k===0||!c[1]?vorn():IY||Math.PI/4)+(c[5][0]+c[5][1])/2,c[2][1])-(c[5][0]+c[5][1])/2}const u=weich(clamp((q.t-c[0])/((q.K[k+1]?.[0]??q.d)-c[0]),0,1)),l=i=>c[i][0]+(c[i][1]-c[i][0])*u,[x,z]=q.z,eng=clamp(1.25/cam.aspect,1,1.75),w=(q.m==='start'?0:q.dw??0)+l(5)*(q.m==='start'?.6:1),r0_=l(2)*eng,r=q.m==='start'?r0_:Math.max(1.2,LEN(x,z,w,r0_)),h0=q.m==='start'?0:HO(x,z);if(q.m!=='start'){q.fx=x;q.fz=z;cam.fov=cam.aspect<.8?50:36;cam.near=.08;cam.updateProjectionMatrix()}cam.position.set(x+Math.sin(w)*r,l(3)+h0,z+Math.cos(w)*r);cam.lookAt(x,l(4)+h0,z);
 let i=-1;q.X.forEach((a,n)=>{if(q.t>=a[0]&&q.t<a[0]+a[1])i=n});if(i!==q.x){q.x=i;const a=q.X[i];$('dfn').hidden=!a;$('dft').textContent=a?W(...a[3].split('|')):'';$('dfn').textContent=a?W(...a[2].split('|')):'';if(a)K('klick',{laut:.4,rate:.6})}
 if(q.w1&&q.t-q.w1>2.5){q.w1=0;njTx(0)}if(q.m==='spiel')s.h.schutz=Math.max(s.h.schutz,.4);return true}
export function kamera(cam,dt){if(!film)return false;const q=film;if(q.nj)return njKam(cam,dt);q.t+=dt;if(q.t>=q.d||modus!=='spiel'||s.modus==='tot'&&q.f!=='weg'){filmEnde();return false}let k=0,t0=0;while(k<q.G.length-1&&q.t>t0+q.G[k].a*q.d)t0+=q.G[k++].a*q.d;const g=q.G[k],u=weich(clamp((q.t-t0)/(g.a*q.d),0,1)),L_=p=>p[0]+(p[1]-p[0])*u,[X,Z]=g.z(),hoch=cam.aspect<.8,F=(hoch?1.34:1)*g.f;
 if(q.k!==k){/* neue Einstellung: Platz suchen */q.k=k;const w0=(g.w[0]+g.w[1])/2,w1=winkel(X,Z,w0,g.r[0]*(hoch?1.25:1));q.dw=w1-w0;q.rr=null}
 const w=L_(g.w)+q.dw,r1=L_(g.r)*(hoch?1.25:1),frei=Math.max(1.15,LEN(X,Z,w,r1));q.rr=q.rr===null?frei:q.rr+(frei-q.rr)*Math.min(1,dt*(frei<q.rr?9:2.5));const r=q.rr,H0=HO(X,Z),h_=g.hoch?Math.max(0,heH-.2)*(q.f==='weg'?.95:.8):0;q.fx=X;q.fz=Z;cam.fov=F;cam.near=.08;cam.updateProjectionMatrix();
 cam.position.set(X+Math.sin(w)*r,L_(g.y)+H0,Z+Math.cos(w)*r);let lx=X,lz=Z,ly=L_(g.l)+H0+h_;if(g.dort){/* an der Figur vorbei dorthin, wohin sie schaut */const[a,n]=g.dort,e=.55;lx=X+Math.sin(a)*n*e;lz=Z+Math.cos(a)*n*e}cam.lookAt(lx,ly,lz);
 const i=Math.min(q.texte.length-1,Math.floor(q.t/q.d*q.texte.length));if(i!==q.i&&i>=0){q.i=i;$('dft').textContent=q.texte[i]?W(...q.texte[i].split('|')):'';$('dfn').textContent=q.wer||'Mara';$('dfn').hidden=!q.texte[i];if(q.texte[i])K('klick',{laut:.5,rate:.6})}s.h.schutz=Math.max(s.h.schutz,.4);return true}
/* ---------- Kartenwahl und Ausruestung */
let wahlWart=0,offen=0;
const kText=(k,n)=>W(k.dt,k.et).replace('#',zahl(zahlW(k.id,n)).replace(/&nbsp;/g,' '));
const BILD={schuss:'M8 32h30M30 22l12 10-12 10M48 20v24',herz:'M32 54C14 40 8 32 8 22a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 10-6 18-24 32z',tod:'M32 8c-13 0-20 9-20 20 0 7 3 11 7 14v8h26v-8c4-3 7-7 7-14 0-11-7-20-20-20zM24 28v5M40 28v5M28 50v6M36 50v6',uhr:'M32 10a22 22 0 1 0 .1 0zM32 18v14l9 7',kiste:'M10 24h44v28H10zM10 24l8-12h28l8 12M32 24v28M22 38h20',stern:'M32 8l7 16 17 2-13 12 4 17-15-9-15 9 4-17L8 26l17-2z'};
const GRUP={abprall:'schuss',kette:'schuss',durch:'schuss',takt:'schuss',kraft:'schuss',krit:'schuss',frei:'schuss',zwilling:'schuss',spreng:'schuss',brand:'schuss',magnet:'schuss',weit:'schuss',nah:'schuss',erst:'schuss',rest:'schuss',letzt:'schuss',raserei:'schuss',herz:'herz',platte:'herz',tempo:'herz',dorn:'herz',schild:'herz',haut:'herz',vampir:'herz',seele:'herz',glut:'uhr',wirbel:'uhr',stoss:'uhr',drohne:'uhr',moerser:'uhr',gewitter:'uhr',turm:'kiste',minen:'kiste',granat:'kiste',gruss:'kiste',auswahl:'stern',doppelt:'stern',risiko:'stern',rausch:'stern'};
const svg=(d,g=64)=>`<svg viewBox="0 0 ${g} ${g}" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export function wahlAuf(){if(!an()||s.db.ph!=='bau'||modus!=='spiel'||s.unten)return;offen=1;hoere();const e=$('wahl');e.classList.add('damm');e.querySelector('h2').textContent=s.we?W('Tag ','Day ')+s.we.tag:s.z.runde?W(`Flut ${s.z.runde} überstanden`,`Flood ${s.z.runde} survived`):W('Macht euch bereit','Get ready');malen();zeige('wahl')}
export function wahlZu(){if(!offen)return;offen=0;$('wahl').classList.remove('damm');zeige('')}
let sig='';
function malen(){const l=s.wahl_||[];const n_=s.hv||{};$('mischen').hidden=true;$('karten').className=l.length>3?'vier':'';$('karten').innerHTML=l.map((id,i)=>{const k=KARTE[KNR[id]],n=n_[id]||0,m=Math.min(k.mx,n+(s.dopp>0&&id!=='doppelt'?2:1));return`<button data-d="${id}" style="--f:${k.f};animation-delay:${i*70}ms">${svg(BILD[GRUP[id]||'tod'])}<span><b>${W(k.de,k.en)}</b>${n?'':`<u>${W('Neu','New')}</u>`}<small>${kText(k,m)}${n?` <i class="pa">${W('bisher','now')} ${zahl(zahlW(id,n))}</i>`:''}</small><em>${Array.from({length:k.mx},(_,j)=>`<i class="${j<n?'an':j<m?'neu':''}"></i>`).join('')}</em></span></button>`}).join('');
 let d=$('dladen');if(!d){d=document.createElement('div');d.id='dladen';$('karten').after(d)}d.innerHTML=(l.length?'':`<p>${W('Ausrüstung für die nächste Flut','Gear for the next flood')}</p>`)+`<div>${Da.LADEN.map((q,i)=>`<button data-l="${i}"${s.geld<q[3]?' class="arm"':''}><b>${W(q[1],q[2])}</b><small>${zahl(q[3])}</small></button>`).join('')}</div><button id="dfertig">${l.length?W('Später wählen','Choose later'):W('Los gehts','Let’s go')}</button>`;sig=''}
let hoert=0;function hoere(){if(hoert)return;hoert=1;$('wahl').addEventListener('click',e=>{if(!offen)return;const b=e.target.closest('button');if(!b)return;e.stopPropagation();if(b.id==='dfertig'){K('klick',{laut:.6});wahlZu()}else if(b.dataset.d){if(Da.nimm(s,b.dataset.d)){K('wahl',{laut:.9});malen();if(document.body.classList.contains('pad'))$('dfertig').focus()}}else if(b.dataset.l){if(Da.kaufe(s,+b.dataset.l)){K('kauf',{laut:.7});malen()}else K('nein',{laut:.5})}},true);}
/* ---------- Ereignisse */
const satz=n=>KAPITEL[n-1]?KAPITEL[n-1][3]:[ENDLOS[(n-11)%ENDLOS.length]],titel=n=>KAPITEL[n-1]?W('Kapitel ','Chapter ')+n+': '+W(KAPITEL[n-1][0],KAPITEL[n-1][1]):W('Flut ','Flood ')+n;
let plN=0,los_=0;
export function ereignis(e){const D=s.db,k=e.k;if(!D)return;const h=s.h;
 if(k==='plan'){plN=e.n;delete gesagt.dmp;los_=1.1}
 if(k==='film'){const n=s.z.runde+1;if(e.f==='start')los_=.5;else if(e.f==='chef')los_=1.1;else if(e.f==='raum'){wahlZu();filmLos('raum',[`Der Raum fällt! Zurück in: ${K_.RAUM[D.z]?.name||''}|The room is lost! Fall back to: ${K_.RAUM[D.z]?.name||''}`],W('Der Damm bricht','The dam breaks'));K('zboss',{laut:.8,rate:.5});setz_wackel(Math.max(wackel,.3))}
  else if(e.f==='heli'){filmLos('heli',['Hier Falke. Ich sehe euch. Gebt mir eine Minute, dann lande ich.|Falcon here. I see you. Give me a minute, then I will land.'],W('Letzter Flug','Last Flight'));film.wer=W('Falke','Falcon')}
  else if(e.f==='weg'){filmLos('weg',['Festhalten! Wir sind raus.|Hold on! We are out.'],W('Ihr habt es geschafft','You made it'));film.wer=W('Falke','Falcon');K('sieg',{laut:.8})}void n}
 if(k==='gleich'){K('alarm',{laut:.6});wahlZu();filmEnde();ruf(W('Sie kommen!','Here they come!'),h.x,h.z-3,'g')}
 if(k==='bruch'){const l=fern(e);wahlZu();K('explosion',{laut:.9*Math.max(.4,l),rate:.6});K('bruell',{laut:.8,rate:.7});ring(e.x,e.z,6,OR,.6);leucht(e.x,1.4,e.z,OR,3,.6);rauch(e.x,1,e.z,16,2.2,[.4,.35,.3],1.6);funken(e.x,1.2,e.z,[1.6,.9,.3],30,8);fetzen(e.x,1,e.z,0,0,12,.9);setz_wackel(Math.max(wackel,.8*Math.max(.4,l)));Pad.rumms(.9,380);const f=Da.flut(s);setTimeout(()=>an()&&ruf(s.we?W('Nacht ','Night ')+s.we.tag:W('Flut ','Flood ')+s.z.runde,h.x,h.z-3,'g',W(f.de,f.en)),250)}
 if(k==='eng'){K('zboss',{laut:.8});ruf(W('Kein Ausweg!','No way out!'),h.x,h.z-3,'g',W('Kämpft euch frei','Fight your way free'))}
 if(k==='gehalten'){K('bereit',{laut:.8});ruf(W('Neue Stellung','New position'),h.x,h.z-3,'g',W('Hier wird gehalten','Hold this room'))}
 if(k==='chef'){K('zboss',{laut:1,rate:.5});setTimeout(()=>{if(an()&&modus==='spiel'&&s.boss&&!film&&!s.unten)filmLos('boss',[''],W('Hordenführer','Horde Leader'),{x:e.x,z:e.z})},1300);ruf(W('Hordenführer!','Horde Leader!'),h.x,h.z-3,'g')}
 if(k==='chefTot'){K('sieg',{laut:.5});ruf(W('Hordenführer besiegt','Horde Leader down'),h.x,h.z-3,'g',W('Der Druck lässt nach','The pressure drops'))}
 if(k==='steig'){K('sieg',{laut:.6});if(!film&&!s.unten)filmLos('da',['Ich bin unten! Alle in den Kreis.|I am down! Everyone into the circle.'],W('Falke ist gelandet','Falcon has landed')),film.wer=W('Falke','Falcon');ruf(W('Einsteigen oder bleiben?','Board or stay?'),h.x,h.z-3,'g',W('Alle in den Kreis = ihr entkommt. Bleiben = Punkte mal zwei, aber es geht weiter','Everyone in the circle = you escape. Stay = points times two, but it goes on'))}
 if(k==='bleiben'){K('zg',{laut:.8,rate:.6});ruf(W('Ihr bleibt! Punkte ×','You stay! Points ×')+s.db.mul,h.x,h.z-3,'g')}
 if(k==='berg'){const l=fern(e);rauch(e.x,.8,e.z,10,1.8,[.35,.1,.08],1.1);for(let i=0;i<3;i++)fetzen(e.x+zuf(-1,1),zuf(.4,1.2),e.z+zuf(-1,1),zuf(-1,1),zuf(-1,1),7,1);K('zg',{laut:.6*l,rate:.7,var:3})}
 if(k==='karte'&&e.auto){const q=KARTE[KNR[e.id]];if(q)ruf(W('Automatisch gewählt: ','Picked for you: ')+W(q.de,q.en),h.x,h.z-3,'g')}
 if(k==='karte'){leucht(h.x,1.4,h.z,GE,2,.5);ring(h.x,h.z,2,GE,.5)}
 if(k==='rausch'){const q=RAUSCH[e.n];K('evo',{laut:.8,rate:.9+.12*e.n});K('bereit',{laut:.5,rate:1+.15*e.n});ruf(W(q[1],q[2])+'!',h.x,h.z-3,'g');ring(h.x,h.z,2.4+e.n,RT,.5);leucht(h.x,1.2,h.z,RT,2.4,.6);Pad.rumms(.5,200)}
 if(k==='luft'){K('dash',{laut:.9,rate:.35});ruf(W('LUFTSCHLAG','AIR STRIKE'),h.x,h.z-3,'g');Pad.rumms(.8,500)}
 if(k==='blitz'){blitz(e.x+zuf(-1,1),9,e.z+zuf(-1,1),e.x,.8,e.z,.12,[.8,1.5,2.2],.16);leucht(e.x,1,e.z,BL,2,.2);K('zap1',{laut:.35*fern(e),min:.06})}
 if(k==='schild'){ring(h.x,h.z,1.6,GE,.35);K('glas',{laut:.5,rate:1.4})}
 if(k==='falle'){K(e.n===1?'zap1':'schlag',{laut:.8,rate:.7});ring(e.x,e.z,3.2,F_[e.n],.5);ruf(W(Da.FALLE[e.n][0],Da.FALLE[e.n][1])+'!',e.x,e.z-1,'g')}}
/* ---------- Jedes Bild */
let fliegT=0,njW=0;
export function bild(dt){const a=an()&&s.modus!=='sieg';if(!a){if(berg)berg.visible=false;if(heli)heli.visible=rotor.visible=false;if(film&&!film.nj)filmEnde();if(offen&&modus!=='spiel'&&modus!=='pause'){offen=0;$('wahl').classList.remove('damm')}if(!$('damm').hidden){$('damm').hidden=true;$('ddunkel').className='';$('dfilm').hidden=true}return}
 const D=s.db,h=s.h;
 const nj=Da.schau(s);if(nj){if(film&&!film.nj&&film.f!=='weg'){wahlWart=0;filmEnde()}if(offen){wahlZu();njW=1}if(los_>0&&los_<.2)los_=.2}else if(njW){njW=0;wahlAuf()}
 if(los_>0&&modus==='spiel'&&(los_-=dt)<=0)if(s.we){if(!film&&s.z.runde)wahlAuf();else if(film)wahlWart=1}else{const n=plN||1;filmLos(n===1?'start':'funk',satz(n),titel(n));wahlWart=1}
 if(offen&&(D.ph!=='bau'||s.unten))wahlZu();if(offen){const q=s.geld+'/'+(s.wahl_||[]).length;if(q!==sig){if(sig)malen();sig=q}}
 const bau=D.ph==='bau',pu=.5+.5*Math.sin(zeit*(bau&&D.t<6?14:5));
 /* Tuer, durch die sie kommen */
 for(const i of[D.tu,D.tu2]){const t=tuer(i);if(!t||s.we&&bau&&D.t>16||!bau&&D.ph!=='flut'&&D.ph!=='heli')continue;const f=bau?.55+.45*pu:.35;schein(t.x,t.z,bau?4.2:3,RT,f);if(bau){const x=t.v?0:1.1,z=t.v?1.1:0;for(const o of[-1,1])strahl(t.x+x*o,0,t.z+z*o,t.x+x*o,2.6,t.z+z*o,.10,.10,RT,.8+.8*pu);strahl(t.x-x,2.6,t.z-z,t.x+x,2.6,t.z+z,.10,.10,RT,.8+.8*pu);if(D.t<4&&Math.random()<dt*9){rauch(t.x+zuf(-.8,.8),zuf(.2,2),t.z+zuf(-.8,.8),1,.8,[.4,.35,.3],.7);K('brettRein',{laut:.5,rate:zuf(.5,.8),min:.18});setz_wackel(Math.max(wackel,.12))}}}
 /* Fallen */
 if(!(s.we&&bau&&D.t>16))D.fallen.forEach((q,i)=>{const zu=Da.falleZu(s,i),f=F_[i];flach(7,q[0],q[1],1.0,1.0,f,zu>0?.18:.6,zu>0?1-zu/Da.FALLE[i][2]:1);if(!zu){schein(q[0],q[1],1.5,f,.10+.05*pu);strahl(q[0],1.5,q[1],q[0],0,q[1],.04,.18,f,.4)}});
 /* Rueckzug */
 if(D.ph==='rueck'){const t=tuer(D.zt),z=mitte(D.z);if(t){strahl(t.x,9,t.z,t.x,0,t.z,.3,.9,GN,.8);schein(t.x,t.z,3.6,GN,.5+.3*pu)}schein(z[0],z[1],5,GN,.4)}
 /* Leichenberg */
 bAn+=(D.be-bAn)*Math.min(1,dt*3);const t=tuer(D.tu);if(t&&bAn>.04&&!bau){if(!berg)bergBau();const R=mitte(D.R),n=Math.min(46,Math.round((stufe>1?46:26)*Math.min(1,bAn*1.15))),l=Math.hypot(R[0]-t.x,R[1]-t.z)||1,vx=(R[0]-t.x)/l*.7,vz=(R[1]-t.z)/l*.7,w=t.v?Math.PI/2:0,c=Math.cos(w),s_=Math.sin(w);for(let i=0;i<n;i++){const b=BO[i],x=b[0]*c+b[2]*s_,z=-b[0]*s_+b[2]*c;E_.set(b[4],b[3],b[5]);M.compose(V.set(t.x+vx+x,b[1]*(.6+.55*bAn),t.z+vz+z),Q.setFromEuler(E_),V1);berg.setMatrixAt(i,M)}berg.count=n;berg.instanceMatrix.needsUpdate=true;berg.visible=true}else if(berg)berg.visible=false;
 /* Hubschrauber */
 const hAn=D.ph==='heli'&&D.t<14||D.ph==='steig'||D.ph==='ende';if(hAn){if(!heli)heliBau();const zi=D.ph==='heli'?2.8+D.t*1.7:D.ph==='ende'?1+Math.pow(3.2-D.t,2)*2.4:0;heH+=(zi-heH)*Math.min(1,dt*(D.ph==='ende'?6:1.8));const dx=D.ph==='ende'?Math.pow(3.2-D.t,2)*1.2:0,w=.7+Math.sin(zeit*.7)*.03;E_.set(D.ph==='ende'?.18:Math.sin(zeit*1.3)*.02,w,Math.sin(zeit*1.7)*.025);Q.setFromEuler(E_);M.compose(V.set(D.hx+dx,heH,D.hz+dx),Q,V1);heli.setMatrixAt(0,M);heli.count=1;heli.instanceMatrix.needsUpdate=true;heli.visible=true;for(let i=0;i<2;i++){E_.set(0,zeit*24+i*.5,0);M.compose(V.set(D.hx+dx,heH+3.2,D.hz+dx),Q.setFromEuler(E_),V1);rotor.setMatrixAt(i,M)}rotor.count=2;rotor.instanceMatrix.needsUpdate=true;rotor.visible=true;schein(D.hx,D.hz,6,WE,.5);if(Math.random()<dt*20)TP.neu(D.hx+zuf(-2,2),.1,D.hz+zuf(-2,2),zuf(-6,6),zuf(.1,.8),zuf(-6,6),.8,[.3,.28,.25],zuf(.4,.9),3,-.4,1);if((fliegT-=dt)<0){fliegT=.13;K('dash',{laut:.22*fern({x:D.hx,z:D.hz}),rate:.4,min:.1})}}else{if(heli)heli.visible=rotor.visible=false;heH=30}
 if(D.ph==='steig'){flach(7,D.hx,D.hz,3.2,3.2,GN,.95,D.t/18);schein(D.hx,D.hz,4.4,GN,.5+.2*pu);strahl(D.hx,14,D.hz,D.hx,0,D.hz,.4,1.6,GN,.35)}
 /* Drohne */
 /* gezeichnet wird sie in bild.js mit den anderen Drohnen */{const o=Da.drohn(s);if(o)schein(o.x,o.z,1.2,CY,.25)}
 if(s.hv?.glut){const r=WERT.glut(s.hv.glut);if(Math.random()<dt*14){const w=Math.random()*6.28;TP.neu(h.x+Math.sin(w)*r,.1,h.z+Math.cos(w)*r,0,zuf(1,2),0,.5,[1.8,.6,.1],.14,1,-.5)}schein(h.x,h.z,r+.6,OR,.22)}
 if(Da.flut(s).brand&&!bau){let n=0;for(const e of s.g)if(e.hp>0&&n<14&&Math.hypot(e.x-h.x,e.z-h.z)<13&&Math.random()<dt*7){n++;TP.neu(e.x+zuf(-.2,.2),zuf(.7,1.7),e.z+zuf(-.2,.2),0,zuf(1,2.2),0,.45,[2,.7,.12],zuf(.14,.28),1,-.6)}}
 anzeige(dt)}
let anz="";
function anzeige(){const D=s.db,e=$('damm'),bau=D.ph==='bau',f=Da.flut(s),R=s.hr;if(e.hidden)e.hidden=false;
 const n=s.z.runde+(bau?1:0),v=[D.ph,Math.ceil(D.t),D.fl,n,Math.round(D.dr*50),Da.summe(s),R.st,Math.round(Math.min(1,R.n/Da.schwelle(s,Math.min(4,R.st+1)))*20),D.mul,s.z.rest+s.g.length,K_.RAUM.length].join();
 const dk=!bau&&f.dunkel?'dunkel':'',ne=!bau&&f.nebel?' nebel':'';const kl=film?'':dk+ne;if($('ddunkel').className!==kl)$('ddunkel').className=kl;if(v===anz)return;anz=v;
 $('dmt').textContent=D.ph==='rueck'?W('Zurück in: ','Fall back to: ')+(K_.RAUM[D.z]?.name||''):D.ph==='heli'?W('Haltet durch, Falke kommt','Hold on, Falcon is coming'):D.ph==='steig'?W('Einsteigen oder bleiben','Board or stay'):s.we?bau?W('Tag ','Day ')+s.we.tag+W(': Nacht in',': night in'):W('Nacht ','Night ')+s.we.tag+': '+W(f.de,f.en):(bau?W('Nächste Flut: ','Next flood: '):W('Flut ','Flood ')+n+': ')+W(f.de,f.en);
 $('dmz').textContent=D.ph==='flut'?zahl(Math.max(0,s.z.rest+s.g.length)):Math.ceil(D.t)+' s';$('dmz').className=bau&&D.t<6||D.ph==='rueck'?'rot':'';
 e.className=D.ph;const q=bau?D.t/(s.we?We.TAG:s.z.runde?Da.BAU:Da.ERST):D.ph==='heli'?1-D.t/Da.HELI:D.ph==='rueck'?D.t/Da.RUECK:D.ph==='steig'?D.t/18:D.dr;$('dmb').style.width=Math.round(q*100)+'%';$('dmb').parentNode.className=D.ph==='flut'&&D.dr>.7?'heiss':'';$('dmd').textContent=D.ph==='flut'?W('Druck','Pressure'):'';
 $('dmk').innerHTML=`<b>${zahl(Da.summe(s))}</b>${W('erledigt','down')}${D.mul>1?` <i>×${D.mul}</i>`:''}`;
 const r=$('drausch');r.className=R.st||R.n>3?'an s'+R.st:'';r.querySelector('b').textContent=R.st?W(RAUSCH[R.st][1],RAUSCH[R.st][2]):W('Blutrausch','Blood Frenzy');r.querySelector('u').style.width=Math.min(100,R.n/Da.schwelle(s,Math.min(4,R.st+1))*100)+'%'}
/* Ende: Punkte */
export const punkte=()=>Math.round((Da.summe(s)*10+s.z.runde*500)*(s.db.sieg?s.db.mul:s.db.mul>1?s.db.mul/2:1));

export const drohne=()=>s?.db&&s.hv?Da.drohn(s):null;
