// Tạo cặp khoá: khoá công khai ghi vào .env (LICENSE_PUBKEY), khoá riêng lưu storage/keys/private.jwk (TUYỆT ĐỐI không chia sẻ).
import fs from 'fs';import {fileURLToPath} from 'url';import {genKeys} from './lib.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),{pub,priv}=await genKeys();
fs.mkdirSync(root+'storage/keys',{recursive:true});fs.writeFileSync(root+'storage/keys/private.jwk',JSON.stringify(priv),{mode:0o600});
let env=fs.existsSync(root+'.env')?fs.readFileSync(root+'.env','utf8'):'';env=/^LICENSE_PUBKEY=.*$/m.test(env)?env.replace(/^LICENSE_PUBKEY=.*$/m,'LICENSE_PUBKEY='+pub):env+`\nLICENSE_PUBKEY=${pub}\n`;fs.writeFileSync(root+'.env',env);
console.log('Đã tạo khoá. Chạy `npm run build` rồi triển khai lại. Mã đã cấp bằng khoá cũ sẽ mất hiệu lực.');
