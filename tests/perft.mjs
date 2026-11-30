// Kiểm thử bộ luật: đếm số nước đi hợp lệ (perft) từ thế cờ ban đầu, đối chiếu giá trị chuẩn quốc tế
import fs from 'fs';import vm from 'vm';
const r=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const{init,legal,make}=vm.runInNewContext(r('app/Core/Utils.js')+r('app/Models/Rules.js')+';({init,legal,make})',{document:{getElementById(){}}});
const perft=(s,d)=>d?legal(s).reduce((n,m)=>n+perft(make(s,m),d-1),0):1,exp=[1,20,400,8902,197281];let ok=true;
for(let d=1;d<=4;d++){const n=perft(init(),d),p=n===exp[d];ok&&=p;console.log('perft',d,n,p?'OK':'FAIL (cần '+exp[d]+')')}
process.exit(ok?0:1);
