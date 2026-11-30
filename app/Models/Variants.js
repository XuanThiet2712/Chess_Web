/* Models/Variants.js – chế độ chơi & luật biến thể. VAR = "<loại>[:seed]". Dùng chung bộ luật cơ bản của Rules.js.
   Bắt Vua / nổ Vua / đua Vua… được xử lý ở result(); nước đi đặc biệt (thả quân, đặt Vịt, nổ) ở makeV(). */
let VAR='classic';
const K=()=>VAR.split(':')[0],POCKET=()=>({P:0,N:0,B:0,R:0,Q:0}),DIRS8=[...D,...G];
function makeState(v){
  const[k,seed]=v.split(':'),b=Array(64).fill(null),put=(f,r,p)=>{b[r*8+f]=p;b[(7-r)*8+f]=p.toLowerCase()};let s=init();
  if(['rpg','anti','duck','fog'].includes(k))s.c='';
  if(k==='crazy')s.pk={w:POCKET(),b:POCKET()};
  if(k==='threecheck')s.ck={w:0,b:0};
  if(k==='duck')s.ph=0;
  if(k==='skirmish'){put(0,0,'R');put(3,0,'Q');put(4,0,'K');put(6,0,'N');s={b,t:'w',c:'',ep:-1}}                  // 4v4
  if(k==='pawns'){for(let f=0;f<8;f++)put(f,1,'P');put(4,0,'K');s={b,t:'w',c:'',ep:-1}}                           // Chiến tranh Tốt
  if(k==='chess960'){let sd=+seed||1;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,o=Array(8).fill(null),emp=()=>o.map((p,i)=>p?-1:i).filter(i=>i>=0);
    o[[0,2,4,6][rnd()*4|0]]='B';o[[1,3,5,7][rnd()*4|0]]='B';let e=emp();o[e[rnd()*e.length|0]]='Q';for(let i=0;i<2;i++){e=emp();o[e[rnd()*e.length|0]]='N'}
    e=emp();o[e[0]]='R';o[e[1]]='K';o[e[2]]='R';o.forEach((p,f)=>{put(f,0,p);put(f,1,'P')});s={b,t:'w',c:'',ep:-1}}      // 2 Tượng khác màu, Vua giữa 2 Xe
  if(k==='horde'){for(let f=0;f<8;f++){for(let r=0;r<4;r++)b[r*8+f]='P';b[48+f]='p';b[56+f]='rnbqkbnr'[f]}[33,34,37,38].forEach(i=>b[i]='P');s={b,t:'w',c:'kq',ep:-1,hz:1}}   // 36 Tốt Trắng
  if(k==='racing'){const A='krbnNBRK',B='qrbnNBRQ';for(let f=0;f<8;f++){b[8+f]=A[f];b[f]=B[f]}s={b,t:'w',c:'',ep:-1}}
  return s}
const hasK=(s,c)=>s.b.includes(c==='w'?'K':'k');
function drops(s){const out=[],pk=s.pk[s.t];for(const p of'PNBRQ')if(pk[p])for(let q=0;q<64;q++){if(s.b[q]||(p==='P'&&((q>>3)===0||(q>>3)===7)))continue;out.push({f:-1,t:q,drop:p})}return out}
function makeAtomic(s,m){const n=make(s,m);if(m.cap){n.b[m.t]=null;const r=m.t>>3,f=m.t&7;
  for(const[dr,df]of DIRS8){const rr=r+dr,ff=f+df;if(rr<0||rr>7||ff<0||ff>7)continue;const q=rr*8+ff,p=n.b[q];if(p&&p!=='D'&&p.toUpperCase()!=='P')n.b[q]=null}}return n}
function makeV(s,m){const k=K(),o=s.t==='w'?'b':'w';
  if(m.duck){const b=s.b.slice();if(m.f>=0)b[m.f]=null;b[m.t]='D';return{...s,b,t:o,ph:0,dk:m.t,ep:-1}}
  if(m.drop){const b=s.b.slice(),pk={w:{...s.pk.w},b:{...s.pk.b}};b[m.t]=s.t==='w'?m.drop:m.drop.toLowerCase();pk[s.t][m.drop]--;return{...s,b,pk,t:o,ep:-1}}
  const vic=m.cap?s.b[m.ep?m.t+(s.t==='w'?-8:8):m.t]:null,n=k==='atomic'&&m.cap?makeAtomic(s,m):make(s,m);
  if(k==='crazy'&&vic&&vic.toUpperCase()!=='K'){n.pk={w:{...s.pk.w},b:{...s.pk.b}};n.pk[s.t][vic.toUpperCase()]++}
  if(k==='duck'){n.t=s.t;n.ph=1}
  if(k==='threecheck'&&chk(n)){n.ck={...s.ck};n.ck[s.t]++}
  return n}
function moves(s){const k=K(),me=s.t,own=me==='w'?'K':'k',foe=me==='w'?'k':'K';
  switch(k){
    case'rpg':case'fog':return gen(s);
    case'duck':if(s.ph===1){const out=[];for(let q=0;q<64;q++)if(!s.b[q])out.push({f:s.dk>=0&&s.dk!==undefined?s.dk:-1,t:q,duck:true});return out}return gen(s);
    case'atomic':return gen(s).filter(m=>{if(m.cap&&s.b[m.f].toUpperCase()==='K')return false;const n=makeV(s,m);return n.b.includes(own)&&(!n.b.includes(foe)||!chk(n,me))});
    case'crazy':return[...legal(s),...drops(s).filter(m=>!chk(makeV(s,m),me))];
    case'anti':{const a=gen(s),c=a.filter(m=>m.cap);return c.length?c:a}
    case'racing':return gen(s).filter(m=>{const n=make(s,m);return!chk(n,'w')&&!chk(n,'b')});
    default:return legal(s)}}
const DRAW={w:null};
function result(s,L){const k=K(),me=s.t,o=me==='w'?'b':'w',wk=s.b.indexOf('K'),bk=s.b.indexOf('k');
  if(k==='rpg'||k==='duck'||k==='fog'){if(wk<0)return{w:'b',t:'Vua Trắng đã bị bắt'};if(bk<0)return{w:'w',t:'Vua Đen đã bị bắt'};return L.length?null:{...DRAW,t:'Hòa'}}
  if(k==='atomic'){if(wk<0)return{w:'b',t:'Vua Trắng đã nổ tung'};if(bk<0)return{w:'w',t:'Vua Đen đã nổ tung'}}
  if(k==='anti'){const mine=s.b.some(p=>p&&col(p)===me);return!mine||!L.length?{w:me,t:mine?'Hết nước đi':'Hết quân'}:null}
  if(k==='racing'){const wr=wk>=56,br=bk>=56;if(br)return wr?{...DRAW,t:'Hòa – cả hai Vua tới đích'}:{w:'b',t:'Vua Đen tới hàng 8'};if(wr&&me==='w')return{w:'w',t:'Vua Trắng tới hàng 8'};if(wr)return null;return L.length?null:{...DRAW,t:'Hòa – hết nước đi'}}
  if(k==='koth'){if([27,28,35,36].includes(wk))return{w:'w',t:'Vua Trắng chiếm đỉnh đồi'};if([27,28,35,36].includes(bk))return{w:'b',t:'Vua Đen chiếm đỉnh đồi'}}
  if(k==='threecheck'){if(s.ck.w>=3)return{w:'w',t:'Chiếu 3 lần'};if(s.ck.b>=3)return{w:'b',t:'Chiếu 3 lần'}}
  if(k==='horde'&&!s.b.some(p=>p&&col(p)==='w'))return{w:'b',t:'Trắng hết quân'};
  if(!L.length)return chk(s)?{w:o,t:'Chiếu hết'}:{...DRAW,t:'Hòa – hết nước đi'};return null}
