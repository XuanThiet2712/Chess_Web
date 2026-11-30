// Kiểm thử tính năng mới: phong cấp chọn quân, thử thách (mỗi bài đúng 1 đáp án), thành tích
import fs from 'fs';import vm from 'vm';
const r=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),ctx=vm.createContext({document:{getElementById(){}},Math});
vm.runInContext(r('app/Core/Utils.js')+r('app/Models/Rules.js')+r('app/Models/Variants.js')+r('app/Models/PuzzleData.js')+r('app/Models/Puzzles.js'),ctx);
const run=c=>vm.runInContext(c,ctx),res=[],T=(n,ok)=>{res.push(!!ok);if(!ok)console.log('FAIL',n)};
// Phong cấp: tốt a7 -> 4 lựa chọn Q,R,B,N; chọn Mã ra đúng quân
run("var s0={b:Array(64).fill(null),t:'w',c:'',ep:-1};s0.b[48]='P';s0.b[4]='K';s0.b[60]='k';var pm=gen(s0).filter(m=>m.f===48&&m.t===56)");
T('4 lựa chọn',run("pm.map(m=>m.pr).sort().join('')")==='BNQR');T('phong Mã',run("make(s0,pm.find(m=>m.pr==='N')).b[56]")==='N');
// Thử thách: mỗi bài hợp lệ và đúng 1 nước đầu thắng
let ok=true,uniq=true;ctx.P=run('PUZZLES');for(const p of ctx.P){ctx.p=p;const s=run('puzzleState(p)');ctx.s=s;
  if(run('chk(s,"b")||chk(s,"w")'))ok=false;const wins=run('legal(s).filter(m=>puzzleMoveOk(s,m,p.n))');if(wins.length!==1)uniq=false}
T('thử thách hợp lệ',ok&&ctx.P.length>=30);T('đáp án duy nhất',uniq);
console.log('features',res.join(','),ctx.P.length+' bài');process.exit(res.every(Boolean)?0:1);
