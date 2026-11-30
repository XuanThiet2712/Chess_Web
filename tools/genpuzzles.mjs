// Sinh thử thách chiếu hết bằng chính engine: mỗi bài có đúng 1 nước đầu thắng (mate trong 1 hoặc 2). Chạy: node tools/genpuzzles.mjs
import fs from 'fs';import vm from 'vm';import {fileURLToPath} from 'url';
const root=fileURLToPath(new URL('../',import.meta.url)),r=f=>fs.readFileSync(root+f,'utf8');
const ctx=vm.createContext({document:{getElementById(){}},Math});vm.runInContext(r('app/Core/Utils.js')+r('app/Models/Rules.js'),ctx);
const{legal,make,chk}=vm.runInContext('({legal,make,chk})',ctx);
let sd=20260101;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,ri=n=>rnd()*n|0;
const isMate=s=>!legal(s).length&&chk(s);
const mate1=s=>legal(s).filter(m=>isMate(make(s,m)));
const win2=s=>legal(s).filter(m=>{const n=make(s,m),L=legal(n);return L.length&&L.every(x=>mate1(make(n,x)).length>0)});
const SETS=[['K','Q'],['K','R','R'],['K','Q','B'],['K','R','N'],['K','Q','N']],BL=[[],['p'],['p','p'],['n'],['b','p'],['r']];
function rand(){const b=Array(64).fill(null),put=p=>{let q;do q=ri(64);while(b[q]||((p==='p'||p==='P')&&((q>>3)===0||(q>>3)===7)));b[q]=p};
  SETS[ri(SETS.length)].forEach(put);put('k');BL[ri(BL.length)].forEach(put);
  const wk=b.indexOf('K'),bk=b.indexOf('k');if(Math.max(Math.abs((wk>>3)-(bk>>3)),Math.abs((wk&7)-(bk&7)))<2)return null;
  const s={b,t:'w',c:'',ep:-1};return chk(s,'b')||chk(s,'w')?null:s}
const out=[],want={1:20,2:20},got={1:0,2:0},t0=Date.now();
while((got[1]<want[1]||got[2]<want[2])&&Date.now()-t0<110000){const s=rand();if(!s)continue;const m1=mate1(s);
  if(m1.length===1&&got[1]<want[1]){out.push({n:1,b:s.b.map(p=>p||'.').join('')});got[1]++;continue}
  if(!m1.length&&got[2]<want[2]){const w=win2(s);if(w.length===1){out.push({n:2,b:s.b.map(p=>p||'.').join('')});got[2]++}}}
out.sort((a,b)=>a.n-b.n);out.forEach((p,i)=>p.id=i+1);
fs.writeFileSync(root+'app/Models/PuzzleData.js','/* Sinh tự động bởi tools/genpuzzles.mjs – mỗi bài có đúng 1 nước đầu thắng. b: 64 ô (a1→h8), chữ HOA = Trắng, thường = Đen, "." = trống */\nconst PUZZLES='+JSON.stringify(out.map(p=>({id:p.id,n:p.n,b:p.b})))+';\n');
console.log('mate1',got[1],'mate2',got[2],(Date.now()-t0)/1000+'s');
