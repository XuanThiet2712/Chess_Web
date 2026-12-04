// Build: đọc .env (chỉ khoá công khai) -> ghép module theo config/build.json -> public/index.html (+ assets, log)
import fs from 'fs';import {fileURLToPath} from 'url';
const root=fileURLToPath(new URL('./',import.meta.url)),r=f=>fs.readFileSync(root+f,'utf8'),cfg=JSON.parse(r('config/build.json')),env={};
if(fs.existsSync(root+'.env'))for(const l of r('.env').split('\n')){const m=l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);if(m&&cfg.publicEnv.includes(m[1]))env[m[1]]=m[2].replace(/^["']|["']$/g,'')}
for(const k of cfg.publicEnv)if(process.env[k]!==undefined)env[k]=process.env[k];   // biến môi trường của nơi triển khai (Render/Railway…) ghi đè .env
const donors=fs.existsSync(root+'config/donors.json')?JSON.parse(r('config/donors.json')):[];
const js=[`const ENV=${JSON.stringify(env)};`,`const DONORS_STATIC=${JSON.stringify(donors)};`,...cfg.order.map(m=>`/* ---- ${m} ---- */\n`+r(m))].join('\n');
const vendor=JSON.parse(r('vendor/libs.json')).map(l=>`<script src="${l.url}"></script>`).join('\n'),css=r('assets/css/styles.css');
fs.mkdirSync(root+'public/assets/css',{recursive:true});fs.writeFileSync(root+'public/assets/css/styles.css',css);
fs.writeFileSync(root+'public/index.html',r('app/Views/layout.html').replace('/*CSS*/',()=>css).replace('<!--VENDOR-->',()=>vendor).replace('/*JS*/',()=>js));
fs.mkdirSync(root+'storage/logs',{recursive:true});fs.writeFileSync(root+'storage/bundle.js',js);
fs.appendFileSync(root+'storage/logs/build.log',`${new Date().toISOString()} ok ${(js.length/1024).toFixed(1)}KB env=${Object.keys(env).length}\n`);
console.log('OK',(js.length/1024).toFixed(1)+'KB');
