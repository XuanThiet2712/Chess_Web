// Kiểm thử cờ 4 người: đối xứng khai cuộc, loại phe khi bắt Vua, mô phỏng máy đấu máy không lỗi, đóng gói trạng thái online
import fs from 'fs';import vm from 'vm';
const r=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'),ctx=vm.createContext({Math,JSON});
vm.runInContext(r('app/Core/Utils.js').replace("const $=id=>document.getElementById(id);","")+r('app/Models/Four.js'),ctx);
const run=c=>vm.runInContext(c,ctx),res=[],T=(n,ok)=>{res.push(!!ok);if(!ok)console.log('FAIL',n)};
T('mỗi phe 16 quân',run('(()=>{const s=start4();return[0,1,2,3].every(c=>s.b.filter(p=>p&&p.c===c).length===16)})()'));
T('20 nước mỗi phe lúc đầu',run('(()=>{const s=start4();return[0,1,2,3].map(c=>gen4(s,c).length).join()})()')==='20,20,20,20');
T('không quân ngoài bàn',run('start4().b.every((p,i)=>!p||ok4(i/14|0,i%14))'));
// Bắt Vua -> loại phe
run("var s1=start4();s1.b=Array(196).fill(null);s1.b[3*14+3]={t:'K',c:0};s1.b[3*14+5]={t:'R',c:0};s1.b[3*14+8]={t:'K',c:1};s1.b[10*14+10]={t:'K',c:2};s1.b[10*14+4]={t:'K',c:3};s1.t=0");
T('bắt Vua loại phe',run("(()=>{const m=gen4(s1,0).find(m=>m.t===3*14+8&&m.cap);const n=make4(s1,m);return m&&n.alive[1]===0&&n.sc[0]===20&&n.t===2})()"));
// Máy đấu máy 6 ván
let ok=true,ends=0;for(let g=0;g<6;g++){try{run("var GM=start4();for(let i=0;i<400&&!result4(GM);i++){const m=bot4(GM,GM.t);if(!m)break;GM=make4(GM,m)}");ends+=run("result4(GM)")?1:0}catch(e){ok=false;console.log(e.message)}}
T('máy đấu máy chạy ổn',ok);T('đóng gói',run('(()=>{const s=start4(),u=unpack4(pack4(s));return JSON.stringify(u.b)===JSON.stringify(s.b)&&u.t===0})()'));
console.log('four',res.join(','),'kết thúc '+ends+'/6');process.exit(res.every(Boolean)?0:1);
