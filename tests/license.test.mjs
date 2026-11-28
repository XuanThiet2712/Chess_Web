// Kiểm thử chữ ký VIP: mã hợp lệ qua, mã bị sửa / hết hạn / khoá khác thì bị từ chối
import fs from 'fs';import vm from 'vm';import {genKeys,sign} from '../tools/lib.mjs';
const src=fs.readFileSync(new URL('../app/Models/License.js',import.meta.url),'utf8'),A=await genKeys(),B=await genKeys();
const verify=pub=>vm.runInNewContext(src+';licVerify',{ENV:{LICENSE_PUBKEY:pub},crypto:globalThis.crypto,atob,TextDecoder,Date});
const good=await sign(A.priv,{n:'An',t:'vip',e:0}),old=await sign(A.priv,{n:'An',t:'vip',e:Date.now()-1}),other=await sign(B.priv,{n:'An',t:'vip',e:0});
const tamper=good.replace(/^(BC1-.)(.)/,(m,a,b)=>a+(b==='A'?'B':'A')),v=verify(A.pub),res=[(await v(good))?.n==='An',!await v(old),!await v(other),!await v(tamper),!await v('rác'),!await v('')];
console.log('license',res.map(Boolean).join(','));process.exit(res.every(Boolean)?0:1);
