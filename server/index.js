// Máy chủ chuyển tiếp realtime ĐỘC LẬP (không cần Claude) + phục vụ luôn thư mục ../public.
// Chạy: cd server && npm install && npm start   (PORT mặc định 3000). Client tự nối tới wss://<cùng tên miền>/ws.
// Giao thức: {t:'join',room} → {t:'joined',n}; {t:'emit',topic,data} → các người khác trong phòng nhận {t:'msg',topic,data}. Phòng tối đa 8 người.
import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url';import {WebSocketServer} from 'ws';
const PUB=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public'),MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon'};
export function start(port=process.env.PORT||3000){
  const server=http.createServer((req,res)=>{
    if(req.url==='/healthz'){res.end('ok');return}
    let p;try{p=decodeURIComponent((req.url||'/').split('?')[0])}catch{res.writeHead(400).end();return}
    if(p.endsWith('/'))p+='index.html';const f=path.join(PUB,path.normalize(p));
    if(!f.startsWith(PUB)){res.writeHead(403).end();return}                                   // chặn ../
    fs.readFile(f,(e,d)=>{if(e){res.writeHead(404).end('404');return}res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'}).end(d)})});
  const wss=new WebSocketServer({server,path:'/ws',maxPayload:64*1024}),rooms=new Map(),send=(w,o)=>{if(w.readyState===1)w.send(JSON.stringify(o))};
  const leave=w=>{const s=w.room&&rooms.get(w.room);if(!s)return;s.delete(w);if(!s.size)rooms.delete(w.room);else for(const p of s)send(p,{t:'peers',n:s.size});w.room=null};
  wss.on('connection',ws=>{ws.alive=true;ws.room=null;ws.tokens=40;ws.on('pong',()=>{ws.alive=true});
    ws.on('message',raw=>{if(--ws.tokens<0)return;let m;try{m=JSON.parse(raw)}catch{return}                     // giới hạn 40 tin/giây
      if(m.t==='join'){if(!/^[a-z0-9_-]{1,32}$/.test(m.room||''))return;leave(ws);let s=rooms.get(m.room);if(!s)rooms.set(m.room,s=new Set());
        if(s.size>=8){send(ws,{t:'full'});return}s.add(ws);ws.room=m.room;send(ws,{t:'joined',n:s.size});for(const p of s)if(p!==ws)send(p,{t:'peers',n:s.size})}
      else if(m.t==='emit'&&ws.room){const topic=String(m.topic||'').slice(0,16);for(const p of rooms.get(ws.room))if(p!==ws)send(p,{t:'msg',topic,data:m.data})}});
    ws.on('close',()=>leave(ws))});
  let tick=0;const iv=setInterval(()=>{tick++;for(const w of wss.clients){w.tokens=40;if(tick%25===0){if(!w.alive){w.terminate();continue}w.alive=false;w.ping()}}},1000);iv.unref();
  wss.on('close',()=>clearInterval(iv));server.listen(port);return server}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){start();console.log('Battle Chess server: http://localhost:'+(process.env.PORT||3000))}
