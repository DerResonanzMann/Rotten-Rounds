// Scheinwerfer, Schatten. Gehoert zu spiel.js: Gemeinsames kommt von dort, veraenderliche Werte stehen in zustand.js
import*as Ton from'./ton.js?v=cbbb0165';
import*as K_ from'./karte.js?v=cbbb0165';
import*as Gg from'./gang.js?v=cbbb0165';
import*as Pv from'./pvp.js?v=cbbb0165';
import{FIG,HANDY,HL,KO,MONDL,R,ROTL,SS,SU,TAU,U,VA,VB,VC,WARM,WEISS,clamp,held,hsh,lerp,maske,modus,profil,s,setz_smV,setz_wackel,smV,strobo,stufe,tmp,wackel,zeit}from'./spiel.js?v=cbbb0165';
import{raumJetzt,schein,strecke}from'./raumbild.js?v=cbbb0165';
import{aus,gw,strahl}from'./effekte.js?v=cbbb0165';
import{LF,LP,lampZ,netzD}from'./steuerung.js?v=cbbb0165';
import{MZ}from'./garderobe.js?v=cbbb0165';
import{blende,setz_blende}from'./ereignis.js?v=cbbb0165';
import{DUCK,SLE}from'./waffenbild.js?v=cbbb0165';
import{EGO}from'./koerper.js?v=cbbb0165';
let lamp=null;
let teil='groove',rohrZ=0,altTeil='',altS=-1,laserB=0,laserW=0;
function lichtregie(dt,TK,beat){const h=s.h,hx=h.x,hz=h.z,spiel=modus!=='start',I=window.__imp?()=>window.__imp:Ton.impuls,k=I('k',4.5),ha=I('h',14),le=I('l',7),st=I('s',2.6),pe=I('p',8),nK=TK.n,nL=Ton.zaehler('l'),nS=Ton.zaehler('s'),nH=Math.floor((TK.n+TK.p)*4),bt=TK.n+TK.p;
 VA.set(U.neonA.value.r,U.neonA.value.g,U.neonA.value.b);VB.set(U.neonB.value.r,U.neonB.value.g,U.neonB.value.b);U.imp.value.set(k,ha,Math.max(le,st),nL%4096);
 teil=window.__teil||(s.phase==='blackout'?'schwarz':TK.teil);const bild=Math.floor(TK.n/16)%4,rest=TK.rest??9,vorDrop=teil==='break'&&rest<8,stille=rest<2&&(teil==='break'||TK.k===0&&teil!=='break'&&teil!=='schwarz'),F1=bild%2?VB:VA,F2=bild%2?VA:VB;
 if(teil==='drop'&&altTeil!=='drop'){setz_blende(1);setz_wackel(Math.max(wackel,.35));0}altTeil=teil;if(nS!==altS){altS=nS;laserW=hsh(nS*3.7);laserB=st>.2?1:0}
 // --- Helmlampe
 const l=HL[0],dr=held.dr??0;l.r=l.r===undefined?dr:l.r+Math.atan2(Math.sin(dr-l.r),Math.cos(dr-l.r))*Math.min(1,dt*13);const lx=Math.sin(l.r),lz=Math.cos(l.r);l.p.set(hx+lx*.45,2.5,hz+lz*.45);l.z.set(hx+lx*6,0,hz+lz*6);l.w=.62-.16*s.fokus;l.f=WEISS;l.soll=s.modus==='tot'||s.unten?0:spiel?(teil==='schwarz'?.8:.42)+.4*s.fokus:0;
 // --- Verfolger: der eine weisse Lichtkegel, in dem man stehen will
 const v=HL[1];if(s.spot&&spiel){v.p.set(s.spot.x+1.4,9.2,s.spot.z-3.6);v.z.set(s.spot.x,0,s.spot.z);v.soll=stille?0:.85+.25*k+(s.imLicht?.3:0)}else if(spiel&&s.art==='zombie'){const R0=K_.RAUM[raumJetzt];if(R0&&!R0.aussen){let b=1e9,z=null;for(const l of LP[raumJetzt]){if(s.z.strom&&LP[raumJetzt].length>1&&!lampZ(raumJetzt,LP[raumJetzt].indexOf(l)))continue;const d=Math.hypot(l[0]-hx,l[1]-hz);if(d<b){b=d;z=l}}if(z&&(!lamp||z[0]!==lamp[0]||z[1]!==lamp[1])){v.soll=0;if(v.st<.05||!lamp)lamp=z}else v.soll=(s.z.strom?.80*netzD:.26+.12*Math.sin(zeit*2.1))*(Math.sin(zeit*37)*Math.sin(zeit*5.1)>.93?.3:1)}else{v.soll=0;lamp=null}if(lamp){v.p.set(lamp[0],5.6,lamp[1]);v.z.set(lamp[0],0,lamp[1]+.01)}v.w=1.02}else if(spiel){v.p.set(1.4,9.2,-3.6);v.z.set(0,0,0);v.soll=s.art==='duell'&&!stille?.55+.2*k:0}else{v.p.set(1.6,8.4,MZ+4.5);v.z.set(0,.6,MZ);v.soll=.75+.2*k}v.f=spiel&&s.art==='zombie'?s.z.strom?LF[raumJetzt]||WARM:ROTL:WARM;if(!(spiel&&s.art==='zombie'))v.w=.35;
 // --- Gegenlicht: Silhouetten und lange Schatten, folgt der Kick
 const g=HL[2];g.p.set(clamp(hx*.6,-5,5)+Math.sin(bt*.1)*1.5,8.6,Math.min(hz-8.5,-3));g.z.set(hx,0,hz+.5);g.f=F1;let gs=0,ro=0;
 // --- Einzelne Szenen
 const N=14,kopf=(i,x,z_,s_,f,v_=9)=>{const o=KO[i];const e=Math.min(1,dt*v_);o.x=lerp(o.x,x,e);o.z=lerp(o.z,z_,e);o.soll=s_;o.f=f};for(const o of KO){o.soll=0;o.f=F1}
 if(teil==='schwarz'){}
 else if(teil==='auf'){for(let i=0;i<8;i++)kopf(i,hx-5.2+i*1.5+Math.sin(bt*.2+i)*1.4,hz-4+Math.cos(bt*.16+i*.7)*2,.22+.5*(nH%8===i?ha:0),i%2?WEISS:F1,3);gs=.55*k;ro=.10+.25*k}
 else if(teil==='break'){if(vorDrop){const t=8-rest,q=t<4?2:4,an=Math.floor(bt*q)%2;if(rest>1.2){for(let i=0;i<14;i++)kopf(i,hx+(i-6.5)*.35,hz-1,an===i%2?.5+t*.10:0,WEISS,20);ro=an*.5}}
  else{for(const i of[2,5])kopf(i,hx+(i-3.5)*1.6+Math.sin(bt*.22+i)*2.4,hz-2+Math.cos(bt*.17+i)*2.6,.55,F2,2.5);for(let i=8;i<14;i++)kopf(i,hx+(i%2?1:-1)*(3+((nL+i)%3)),hz-5+((nL*3+i)%6)*1.6,1.1*le*((nL+i)%3===0?1:0),F1,30);ro=.05+.35*le}}
 else if(teil==='drop'){for(let i=0;i<14;i++){const w=i/14*TAU+bt*Math.PI/16,r=2.6+2.2*Math.sin(bt*Math.PI/8+i%2*2);kopf(i,hx+Math.sin(w)*r*1.25,hz-1+Math.cos(w)*r*1.5,(i%2===nK%2?1.25*k:.25)+.7*st,i%7===3?WEISS:i%2?F1:F2,14)}gs=.95*k;ro=.35+.65*Math.max(k,ha)}
 else if(teil==='roh'){for(let i=0;i<14;i++)kopf(i,hx+(i%7-3)*1.5,hz-5.5+Math.floor(i/7)*7+Math.sin(nK*2.1+i)*.8,1.5*k*(hsh(nK*1.7+i*3.1)<.55?1:0),WEISS,60);gs=.9*k*(nK%2);ro=.7*pe}
 else if(teil==='voll'){for(let i=0;i<8;i++){const a=i%2?1:-1;kopf(i,hx+a*(1.2+(i>>1)*1.25)+Math.sin(bt*Math.PI/8+(i>>1)*.6)*1.9*a,hz-3+Math.cos(bt*Math.PI/8+(i>>1)*.6)*3,.30+.95*k*((nK+(i>>1))%2),F1)}for(let i=8;i<14;i++)kopf(i,hx+(i%2?1:-1)*3.4,hz-4+(i-8)*1.5,1.3*pe+.9*st,WEISS,30);gs=.8*k;ro=.2+.6*ha}
 else{// groove: Lauflicht auf den Hats, Sequenz springt von Lampe zu Lampe
  if(bild<2)for(let i=0;i<8;i++){const d=(nH-i+800)%8;kopf(i,hx-5.4+i*1.54,hz-3.6+Math.sin(i*.9+bt*.2)*1.7,(d<3?1.15*(1-d*.32):0)*(TK.spuren?.h??1),F1,25)}
  else for(let i=0;i<8;i++){const w=bt*Math.PI/16+i*.42;kopf(i,hx+Math.sin(w)*5,hz-2.4+Math.cos(w*2)*2.6,.28+.8*(nL%8===i?le:0),i%2?F1:F2,8)}
  for(let i=8;i<14;i++)kopf(i,hx+(i%2?1:-1)*(2.2+(nL*5+i)%3),hz-5+(nL*7+i*2)%9,1.25*le*(nL%6===i-8?1:0),F2,60);gs=.65*k*(nK%2?1:.55);ro=.12+.5*ha}
 if(s.boss&&teil!=='drop'){g.f=VA;gs=Math.max(gs,.25+.7*k)}if(stille){gs=0;ro=0;for(const o of KO)o.soll=0}if(!spiel){gs=Math.max(gs,.35+.5*k)}
 if(s.art==='zombie'&&spiel){const da=raumJetzt===0&&s.z.strom&&!s.karte,au=!!K_.RAUM[raumJetzt]?.aussen;ro=0;for(const o of KO)o.soll*=da?.42:0;gs=au?.8:0;if(au){g.f=MONDL;g.p.set(hx-5,15,hz-7);g.z.set(hx,0,hz);g.w=.95}else g.w=.56;l.soll=Math.max(l.soll,.85);l.w=.62;schein(hx,hz,au?9:7,au?MONDL:WEISS,au?.26:.14)}else g.w=.56;g.soll=gs;if(s.zuend>0)ro=1;rohrZ=lerp(rohrZ,ro,Math.min(1,dt*(ro>rohrZ?45:11)));U.rohre.value=rohrZ<.012?0:rohrZ;
 setz_blende(Math.max(0,blende-dt*2.6));U.blitzL.value=(strobo?blende*blende*.6:blende*blende*.2)+(strobo&&teil==='drop'&&nK%4===3?Math.exp(-TK.p*13)*.3:0);
 HL.forEach((q,i)=>{q.st=lerp(q.st,q.soll,Math.min(1,dt*q.v));if(q.st<.006)q.st=0;tmp.subVectors(q.z,q.p).normalize();U.kp.value[i].set(q.p.x,q.p.y,q.p.z,q.st*(i===1?1.9:1.75));U.kd.value[i].set(tmp.x,tmp.y,tmp.z,Math.cos(q.w));U.kc.value[i].set(q.f.x,q.f.y,q.f.z,Math.cos(q.w*(i===1?.12:i?.2:.1)))});
 if(l.st&&spiel)schein(hx+lx*3,hz+lz*3,5,WEISS,.05*l.st);if(v.st)schein(v.z.x,v.z.z,6,v.f,.09*v.st);if(g.st)schein(hx,hz-2,8,g.f,.09*g.st);
 // --- Strahlen zeichnen, jeder Strahl hinterlaesst einen Fleck auf der Lichtkarte
 if(v.st)strahl(v.p.x,v.p.y,v.p.z,v.z.x,.0,v.z.z,.14,spiel&&s.art==='zombie'?4.4:3.1,v.f,(spiel&&s.art==='zombie'?.22:.62)*v.st);
 if(l.st&&spiel)strahl(l.p.x,2.05,l.p.z,hx+lx*5,.3,hz+lz*5,.05,1.7+(1-s.fokus)*.9,WEISS,.10*l.st);
 if(spiel&&s.fow>1){for(const o of KO)o.soll=0;for(const q of HL)q.soll=0}
 let su=0;for(const o of KO)su+=o.st;const dq=Math.min(1,3.2/(su||1)),ds=Math.min(1,.45+2.2/(su||1));
 for(const o of KO){o.st=lerp(o.st,o.soll,Math.min(1,dt*32));if(o.st<.012)continue;const i=o.i,ax=o.hint?clamp(hx*.5,-5,5)-6.3+i*1.8:hx+(i%2?1:-1)*7.6,ay=o.hint?9:7.6,az=o.hint?hz-9.5:hz-6+((i-8)>>1)*4.2;strahl(ax,ay,az,o.x,0,o.z,.10,1.5,o.f,.85*o.st*ds);strahl(ax,ay,az,o.x,0,o.z,.03,.4,o.f===WEISS?WEISS:o.f,.35*o.st*ds);const ex=(o.x-ax)*.10,ez=(o.z-az)*.10;strecke(o.x-ex,o.z-ez,o.x+ex,o.z+ez,2.9,o.f,.62*o.st*dq);schein(o.x,o.z,1.3,WEISS,.08*o.st*dq)}
 // --- Laser: Faecher von der Buehne, neuer Winkel bei jedem Stab
 if(!(spiel&&s.fow>1)&&!(spiel&&s.art==='zombie'&&!(raumJetzt===0&&s.z.strom&&!s.karte))){const an=teil==='drop'?.55+.6*st:teil==='voll'?st*1.1:teil==='break'&&!vorDrop?.18+.25*le:0;if(an>.03&&spiel||!spiel){const n=teil==='drop'?10:7,f=laserW<.5?VA:VB,b=.5+laserW*1.3,m=(hsh(nS*7.1)-.5)*.7+Math.sin(bt*Math.PI/8)*.18;for(let i=0;i<n;i++){const w=(i/(n-1)-.5)*b+m,q=36;strahl(0,5.6,-17.4,Math.sin(w)*q,.05,-17.4+Math.cos(w)*q,.035,.075,f,(spiel?an:.5)*3.2);strecke(Math.sin(w)*9,-17.4+Math.cos(w)*9,Math.sin(w)*q,-17.4+Math.cos(w)*q,1.5,f,(spiel?an:.5)*.16)}}}
 // --- Lichtlinien am Boden: jede Note der Sequenz schiebt die Linie weiter
 if(spiel&&s.art!=='zombie'&&le>.05&&teil!=='schwarz'&&teil!=='auf'){const q=hz-8+((nL*2.3)%13),r=hx-5.5+((nL*3.1)%11);if(bild%2)strecke(r,hz-12,r,hz+8,2.4,F2,.5*le);else strecke(hx-9,q,hx+9,q,2.4,F2,.5*le)}
 if(gs>.05)strecke(hx-9,hz-10,hx+9,hz-10,7,g.f,.32*k);
 if(rohrZ>.03&&raumJetzt<0){for(const a of[-1,1])strecke(a*13.6,-14,a*13.6,20,6.5,a<0?VA:VB,rohrZ*.34);strecke(-5,-17,5,-17,9,F1,.45*Math.max(k,le))}
}
// ---------- Schattenmaske: ein Durchgang je Licht, jeweils in einen eigenen Farbkanal
const KAN=[[0,1,1],[1,0,1],[1,1,0]];
let smN=0;
function schattenmaske(){const an_=!(aus.schatten||!gw('schatten')),gl=R.getContext(),halb=HANDY&&stufe<3&&an_&&smV,neb=1+(++smN&1);setz_smV(an_?1:0);R.setRenderTarget(maske);R.setClearColor(0xffffff,1);/* Handy: das Hauptlicht jedes Bild, die beiden anderen abwechselnd. Jedes Licht hat seinen eigenen Farbkanal, der andere bleibt einfach stehen */if(halb)gl.colorMask(true,neb===1,neb===2,true);try{R.clear(true,false,false);if(!an_)return;for(let i=0;i<3;i++){const q=HL[i];if(!q.st||stufe<1&&i===2||halb&&i&&i!==neb)continue;SU.lp.value.copy(q.p);SU.mul.value.fromArray(KAN[i]);SU.keg.value.copy(U.kd.value[i]);FIG.held.sch.visible=i>0&&FIG.held.n>0;R.render(SS,VC)}}finally{if(halb)gl.colorMask(true,true,true,true)}}
// Beine laufen dahin, wohin man laeuft, der Oberkoerper zielt. Rueckwaerts laufen die Beine rueckwaerts.
/* Hinlegen und Aufstehen: erst in die Hocke, dann gleiten Koerper und Waffe in den Liegestuetz und auf den Bauch, zurueck genauso */
const LGK=.38,lgDuck=q=>q.lg>0&&q.lg<=LGK?SLE(q.lg/LGK):q.lg>LGK?1:0,lgU=q=>SLE(clamp(((q?.lg||0)-LGK)/(1-LGK),0,1)),lgMix=q=>q.lg>=.995?{}:{an2:'steh',ph2:.1,mi:Math.max(.004,.60*(1-lgU(q)))};
function beine(q,vx,vz,ziel,dt){const ego_=q===held&&EGO(),D=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),M=Gg.WMAX;q.sx=lerp(q.sx||0,vx,Math.min(1,dt*16));q.sz=lerp(q.sz||0,vz,Math.min(1,dt*16));vx=q.sx;vz=q.sz;let v=Math.hypot(vx,vz);q.geh_=v>(q.geh_?.45:.9);if(!q.geh_)v=0;q.bdr??=ziel;q.bph??=0;let soll=q.bdr,tr=0;const an=v>.35;
 if(an){const w=D(Math.atan2(vx,vz),ziel);q.rw=Math.abs(w)>(q.rw?1.75:2.1);if(q.rw)soll=Math.atan2(-vx,-vz);else soll=ziel+w-clamp(w*.55,-M,M)}else if(Math.abs(D(ziel,q.bdr))>.75)soll=ziel;
 q.bdr+=D(soll,q.bdr)*Math.min(1,dt*(an?15:7));q.rwd=lerp(q.rwd||0,an&&q.rw?1:0,Math.min(1,dt*11));q.gw=lerp(q.gw||0,an?1:0,Math.min(1,dt*(an?13:10)));
 /* Schnell unterwegs und geradeaus: lange Schritte */q.spr=lerp(q.spr||0,an&&!q.rw&&v>5.3&&Math.abs(D(Math.atan2(vx,vz),ziel))<.5?1:0,Math.min(1,dt*8));q.bph=(q.bph+dt*v/lerp(Gg.WEG.lauf,Gg.WEG.renn,q.spr))%1;q.gph=((q.gph||0)-dt*v*.40)%8+8;
 let tw=D(ziel,q.bdr);if(Math.abs(tw)>1.6){q.bdr+=tw-Math.sign(tw)*1.6;tw=Math.sign(tw)*1.6}
 /* Welche Beinbewegung: Richtung der Beine gegen die Huefte, dazwischen wird gemischt */if(an&&!q.rw)q.bw=lerp(q.bw||0,clamp(D(Math.atan2(vx,vz),q.bdr),-M,M),Math.min(1,dt*18));const n=Gg.RI-1,u=clamp(((q.bw||0)/M*.5+.5)*n,0,n),i=Math.min(n-1,Math.floor(u)),f=u-i,nah='g'+Math.round(u),A=q.rwd>.5?['geh',q.gph]:q.spr>.5?['gr',q.bph]:[nah,q.bph];let B,w;
 if(q.gw<.97){B=['steh',zeit*.4];w=1-q.gw}else if(q.rwd>.03&&q.rwd<.97){B=q.rwd>.5?[nah,q.bph]:['geh',q.gph];w=q.rwd>.5?1-q.rwd:q.rwd}else if(q.spr>.03&&q.spr<.97){B=q.spr>.5?[nah,q.bph]:['gr',q.bph];w=q.spr>.5?1-q.spr:q.spr}else if(q.rwd<.5&&q.spr<.5){A[0]='g'+i;B=['g'+(i+1),q.bph];w=f}else{B=A;w=0}
 q.gang={an:B[0],ph:B[1],w,p:q.rwd>.5?-q.gph:q.bph,a:q.gw*lerp(1+q.spr*.9,.35,q.rwd)*(q.anl>.5?.55:1)};
 return{dr:q.bdr,tw,an:A[0],ph:A[1],ab:DUCK(Math.max(q.du||0,q.rwd*.3,q.lgd||0)),neig:-.07*q.rwd,g:ego_?null:q.gang}}
const sichten=new Map(),leichen=[];
// Das Spiel gibt jedem in der Lobby eine eigene Farbe. Gastgeber zuerst, dann nach Kennung sortiert, darum stimmt sie auf allen Geraeten ueberein.
let randC={},randK='',randZ=-1;
function randVon(k){if(s.pv&&modus!=='start')return k==='ich'||k===s.ichId||!Pv.feind(s,s.ichId,k)?0:4;if(randZ===zeit&&k in randC)return randC[k];randZ=zeit;const l=[[s.ichId||'host','ich'],...Object.keys(s.koop?.mit||{}).map(k=>[k,k])].sort((a,b)=>(a[0]==='host'?-1:b[0]==='host'?1:a[0]<b[0]?-1:1)),key=l.map(q=>q[0]).join();if(key!==randK){randK=key;randC={};l.forEach((q,i)=>randC[q[1]]=i%8)}return randC[k]??0}
const skinVon=id=>profil.skins[id]||0;
/* Fuer andere Dateien: Werte setzen, die hier wohnen */
const setz_lamp=v=>lamp=v;
export{LGK,beine,lamp,leichen,lgDuck,lgMix,lgU,lichtregie,randVon,rohrZ,schattenmaske,setz_lamp,sichten,skinVon,teil};
