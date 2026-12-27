// Stoppuhr fuer die Leistungsmessung. Laeuft nur waehrend der Messung, sonst kostet sie nichts.
export const P={an:0,d:{},n:{},f:0};const st={};
export const auf=k=>{if(P.an)st[k]=performance.now()};
export const zu=(k,n=1)=>{if(P.an){P.d[k]=(P.d[k]||0)+performance.now()-(st[k]??performance.now());P.n[k]=(P.n[k]||0)+n}};
export const zaehl=(k,n=1)=>{if(P.an)P.n[k]=(P.n[k]||0)+n};
export const neu=()=>{P.d={};P.n={};P.f=0;P.gpu=[]};
// Echte Zeit der Grafikkarte, wo der Browser sie verraet (Chrome, Edge, Opera am PC)
let ext,offen=null;P.gpu=[];
export function gpuAuf(gl){if(!P.an)return;if(ext===undefined)ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')||null;if(!ext)return;
 if(offen?.zu){if(!gl.getQueryParameter(offen.q,gl.QUERY_RESULT_AVAILABLE))return;if(!gl.getParameter(ext.GPU_DISJOINT_EXT)&&offen.nr===P.nr)P.gpu.push(gl.getQueryParameter(offen.q,gl.QUERY_RESULT)/1e6);gl.deleteQuery(offen.q);offen=null}
 if(!offen){offen={q:gl.createQuery(),nr:P.nr};gl.beginQuery(ext.TIME_ELAPSED_EXT,offen.q);offen.laeuft=1}}
export function gpuZu(gl){if(offen?.laeuft){gl.endQuery(ext.TIME_ELAPSED_EXT);offen.laeuft=0;offen.zu=1}}
