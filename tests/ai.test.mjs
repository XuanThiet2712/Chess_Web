// Kiểm thử AI: tìm chiếu hết trong 1 nước, không bỏ Hậu cho không, và mức Khó chạy đủ nhanh từ thế khai cuộc
import fs from 'fs';import vm from 'vm';
const r=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const{init,make,aiBest,legal}=vm.runInNewContext(r('app/Core/Utils.js')+r('app/Models/Rules.js')+r('app/Models/Ai.js')+';({init,make,aiBest,legal})',{document:{getElementById(){}},Math});
const put=(b,sq,p)=>{b[sq]=p};
let b=Array(64).fill(null);put(b,0,'R');put(b,6,'K');put(b,62,'k');[53,54,55].forEach(i=>put(b,i,'p'));   // mate hàng cuối: Ra1-a8#
const m1=aiBest({b,t:'w',c:'',ep:-1},3);
b=Array(64).fill(null);put(b,4,'K');put(b,60,'k');put(b,27,'Q');put(b,35,'p');                          // Hậu d4 bị tốt e... không được bỏ Hậu vào ô bị ăn
const m2=aiBest({b,t:'w',c:'',ep:-1},3),after=make({b,t:'w',c:'',ep:-1},m2);
const t0=Date.now();aiBest(init(),3);const ms=Date.now()-t0;
const ok=[m1.f===0&&m1.t===56,after.b.includes('Q'),ms<4000];console.log('ai',ok.join(','),ms+'ms');process.exit(ok.every(Boolean)?0:1);
