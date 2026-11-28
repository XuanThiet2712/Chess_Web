// Kiểm thử các biến thể: nổ Atomic, thả quân Crazyhouse, bắt buộc ăn Antichess, cấm chiếu Racing Kings, đếm Three-check, Horde, Chess960, Duck, King of the Hill
import fs from 'fs';import vm from 'vm';
const r=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),ctx=vm.createContext({document:{getElementById(){}},Math});
vm.runInContext(r('app/Core/Utils.js')+r('app/Models/Rules.js')+r('app/Models/Variants.js')+'function setVar(v){VAR=v}',ctx);
const run=c=>vm.runInContext(c,ctx),res=[],T=(n,ok)=>{res.push(ok);if(!ok)console.log('FAIL',n)};
const st=(v,pieces,t='w',extra='')=>run(`setVar('${v}');(()=>{const s=makeState('${v}');s.b=Array(64).fill(null);${Object.entries(pieces).map(([q,p])=>`s.b[${q}]='${p}'`).join(';')};s.t='${t}';${extra};return s})()`);
// Atomic: Qd1xd7 nổ Vua e8, Hậu biến mất
let s=st('atomic',{3:'Q',7:'K',51:'p',60:'k'});let m=run('(s=>moves(s).find(m=>m.f===3&&m.t===51))').call?null:null;
ctx.s=s;m=run('moves(s).find(m=>m.f===3&&m.t===51)');ctx.m=m;const n=run('makeV(s,m)');ctx.n=n;
T('atomic nổ',m&&n.b[51]===null&&n.b[60]===null&&run('result(n,moves(n))').w==='w');
// Crazyhouse: Xe ăn Mã -> túi có Mã -> có nước thả
s=st('crazy',{0:'R',7:'K',56:'n',60:'k'});ctx.s=s;m=run('moves(s).find(m=>m.f===0&&m.t===56)');ctx.m=m;const c1=run('makeV(s,m)');T('crazy túi',c1.pk.w.N===1);
ctx.c1=c1;c1.t='w';T('crazy thả',run('moves(c1).some(m=>m.drop==="N")'));
// Antichess: có nước ăn thì mọi nước đều là ăn
s=st('anti',{0:'R',4:'K',56:'p',60:'k'});ctx.s=s;T('anti bắt buộc',run('(L=>L.length>0&&L.every(m=>m.cap))(moves(s))'));
// Racing Kings: không nước nào gây chiếu
s=run("(()=>{setVar('racing');return makeState('racing')})()");ctx.s=s;T('racing cấm chiếu',run('moves(s).every(m=>{const n=make(s,m);return!chk(n,"w")&&!chk(n,"b")})')&&run('moves(s).length')>0);
// Three-check: chiếu lần thứ 3 thắng
s=st('threecheck',{0:'R',7:'K',60:'k'},'w','s.ck={w:2,b:0}');ctx.s=s;m=run('moves(s).find(m=>m.f===0&&m.t===56)');ctx.m=m;const n3=run('makeV(s,m)');ctx.n3=n3;T('3-check',n3.ck.w===3&&run('result(n3,moves(n3))').w==='w');
// Horde: 36 Tốt Trắng, Đen đủ 16 quân
s=run("makeState('horde')");T('horde',s.b.filter(p=>p==='P').length===36&&s.b.filter(p=>p&&p===p.toLowerCase()).length===16);
// Chess960: 2000 thế khai cuộc hợp lệ
let ok960=true;for(let i=1;i<=2000;i++){const b=run(`makeState('chess960:${i}')`).b.slice(0,8),B=b.map((p,j)=>p==='B'?j%2:-1).filter(x=>x>=0),k=b.indexOf('K'),R=b.map((p,j)=>p==='R'?j:-1).filter(x=>x>=0);
  if(B.length!==2||B[0]===B[1]||!(R[0]<k&&k<R[1])||b.filter(Boolean).length!==8){ok960=false;break}}T('chess960',ok960);
// Duck: sau nước quân phải đặt Vịt (cùng bên), rồi mới đổi lượt
s=run("(()=>{setVar('duck');return makeState('duck')})()");ctx.s=s;m=run('moves(s).find(m=>m.f===12&&m.t===28)');ctx.m=m;const d1=run('makeV(s,m)');ctx.d1=d1;
const dm=run('moves(d1)');T('duck pha 1',d1.ph===1&&d1.t==='w'&&dm.length===32&&dm.every(x=>x.duck));ctx.dm0=dm[0];const d2=run('makeV(d1,dm0)');T('duck đổi lượt',d2.ph===0&&d2.t==='b'&&d2.b.includes('D'));
// King of the Hill
s=st('koth',{27:'K',60:'k'},'b');ctx.s=s;T('koth',run('result(s,moves(s))').w==='w');
console.log('variants',res.map(Boolean).join(','));process.exit(res.every(Boolean)?0:1);
