// Cấp mã VIP:  node tools/issue.mjs "Tên khách" [số ngày hiệu lực | bỏ trống = vĩnh viễn]
import fs from 'fs';import {fileURLToPath} from 'url';import {sign} from './lib.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),[name='VIP',days]=process.argv.slice(2);
const priv=JSON.parse(fs.readFileSync(root+'storage/keys/private.jwk','utf8')),p={n:name.slice(0,24),t:'vip',e:days?Date.now()+days*864e5:0,i:Date.now().toString(36)};
console.log(await sign(priv,p));
