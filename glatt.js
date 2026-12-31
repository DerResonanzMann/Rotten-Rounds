// Mitspieler fluessig zeigen: Jede Meldung traegt die Uhr des Absenders. Gezeigt wird ein kleines Stueck in der Vergangenheit, damit fast immer
// zwei Meldungen da sind, zwischen denen man sauber gleiten kann. Fehlt eine, laeuft die Figur kurz mit ihrem Tempo weiter.
const hyp=Math.hypot,dr=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export const neu=()=>({b:[],off:null,d:80,sp:0});
/* h: [x,z,vx,vz,blick, … ,15: Uhr in ms]. jetzt: eigene Uhr in ms */
export function rein(p,h,jetzt){const ts=typeof h[15]==='number'?h[15]:jetzt,l=p.b[p.b.length-1];if(l&&ts===l.t)return;if(l&&(ts<l.t-2000||ts>l.t+6000)){p.b.length=0;p.off=null}else if(l&&ts<l.t)return;
 /* Kleinster Abstand der Uhren = schnellster Weg. Waechst langsam nach, falls die Leitung traeger wird */const o=jetzt-ts;if(p.off===null)p.off=o;else p.off=o<p.off?o:p.off+Math.min(.4,(o-p.off)*.004);
 const spaet=o-p.off;p.sp=spaet>p.sp?p.sp+(spaet-p.sp)*.35:p.sp+(spaet-p.sp)*.03;const ab=l?Math.min(140,ts-l.t):50;p.ab=(p.ab??50)+(ab-(p.ab??50))*.1;
 p.b.push({t:ts,x:+h[0]||0,z:+h[1]||0,vx:+h[2]||0,vz:+h[3]||0,w:+h[4]||0});if(p.b.length>14)p.b.shift()}
/* Stelle zum Zeitpunkt jetzt */
export function raus(p,jetzt,dt=16){const b=p.b,n=b.length;if(!n)return null;/* so viel Vorlauf wie noetig, nie mehr als eine Viertelsekunde */const soll=Math.max(45,Math.min(230,p.ab*1.15+p.sp*1.15+8));p.d+=Math.max(-dt*.05,Math.min(dt*.12,soll-p.d));const T=jetzt-p.off-p.d,e=b[n-1];
 if(T>=e.t){/* nichts Neueres da: kurz weiterlaufen, dann sanft stehen bleiben */const u=Math.min(180,T-e.t),k=(u-u*u/720)/1000;return{x:e.x+e.vx*k,z:e.z+e.vz*k,vx:T-e.t>400?0:e.vx,vz:T-e.t>400?0:e.vz,blick:e.w,alt:T-e.t}}
 let i=n-2;while(i>0&&b[i].t>T)i--;const a=b[Math.max(0,i)],c=b[Math.max(0,i)+1]||a;if(T<=a.t||a===c)return{x:a.x,z:a.z,vx:a.vx,vz:a.vz,blick:a.w,alt:0};const D=(c.t-a.t)/1000,u=(T-a.t)/(c.t-a.t),L=hyp(c.x-a.x,c.z-a.z);
 if(L>3.5+D*9)return{x:c.x,z:c.z,vx:c.vx,vz:c.vz,blick:c.w,alt:0};/* Beim Rutschen passt das gemeldete Tempo nicht immer zum Weg. Dann gerade gleiten */const m=L/Math.max(.001,D),ok=v=>hyp(v.vx,v.vz)<m*2.2+.6&&D<.3,u2=u*u,u3=u2*u;let x,z;
 if(ok(a)&&ok(c)&&L>.01){const h0=2*u3-3*u2+1,h1=u3-2*u2+u,h2=3*u2-2*u3,h3=u3-u2;x=h0*a.x+h1*D*a.vx+h2*c.x+h3*D*c.vx;z=h0*a.z+h1*D*a.vz+h2*c.z+h3*D*c.vz}else{x=a.x+(c.x-a.x)*u;z=a.z+(c.z-a.z)*u}
 return{x,z,vx:a.vx+(c.vx-a.vx)*u,vz:a.vz+(c.vz-a.vz)*u,blick:a.w+dr(c.w,a.w)*u,alt:0}}
