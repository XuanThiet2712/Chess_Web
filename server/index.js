// Máy chủ online ĐỘC LẬP (không cần Claude): chuyển tiếp theo phòng + TỰ GHÉP TRẬN + phòng công khai + đếm người online, và phục vụ luôn thư mục ../public.
// Chạy: cd server && npm install && npm start   (PORT mặc định 3000). Biến môi trường: PORT, ALLOWED_ORIGINS (danh sách origin cách nhau bởi dấu phẩy, bỏ trống = cho tất cả).
// Giao thức (JSON): phòng: join/emit → joined/msg/peers/full · sảnh: hello/queue/cancel/publish/list → stats/queued/matched/rooms. Phòng tối đa 8 người, 40 tin/giây/kết nối.
import http from 'http';import fs from 'fs';import path from 'path';import {fileURLToPath,pathToFileURL} from 'url';import {WebSocketServer} from 'ws';
const PUB=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../public'),MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.ico':'image/x-icon'};
export function start(port=process.env.PORT||3000,opts={}){
  const FOUR_WAIT=opts.fourWait??15000,TICK=opts.tick??2000,ORIGINS=(process.env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean);
  const server=http.createServer((req,res)=>{
    if(req.url==='/healthz'){res.end('ok');return}
    let p;try{p=decodeURIComponent((req.url||'/').split('?')[0])}catch{res.writeHead(400).end();return}
    if(p.endsWith('/'))p+='index.html';const f=path.join(PUB,path.normalize(p));
    if(!f.startsWith(PUB)){res.writeHead(403).end();return}                                   // chặn ../
    fs.readFile(f,(e,d)=>{if(e){res.writeHead(404).end('404');return}res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'}).end(d)})});
  const wss=new WebSocketServer({server,path:'/ws',maxPayload:64*1024,verifyClient:i=>!ORIGINS.length||ORIGINS.includes(i.origin)});
  const rooms=new Map(),lobby=new Set(),queues=new Map(),pub=new Map();
  const send=(w,o)=>{if(w.readyState===1)w.send(JSON.stringify(o))},clean=s=>String(s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,20),num=(v,a,b,d)=>Number.isFinite(+v)?Math.min(b,Math.max(a,+v)):d;
  const queued=()=>{let n=0;for(const q of queues.values())n+=q.length;return n},stats=()=>({t:'stats',online:lobby.size,queued:queued()});
  const leave=w=>{const s=w.room&&rooms.get(w.room);if(!s)return;s.delete(w);if(!s.size)rooms.delete(w.room);else for(const p of s)send(p,{t:'peers',n:s.size});w.room=null};
  const unq=w=>{for(const[k,q]of queues){const i=q.findIndex(e=>e.ws===w);if(i>=0)q.splice(i,1);if(!q.length)queues.delete(k)}};
  const rid=()=>'q'+Math.random().toString(36).slice(2,8);
  function pair(a,b,key){const room=rid(),h=Math.random()<.5?a:b,j=h===a?b:a;                                   // h = chủ phòng (cầm Trắng)
    send(h.ws,{t:'matched',room,key,host:true,opp:{name:j.name,rating:j.rating}});send(j.ws,{t:'matched',room,key,host:false,opp:{name:h.name,rating:h.rating}})}
  function group(g,key){const room=rid();g.forEach((e,i)=>send(e.ws,{t:'matched',room,key,host:i===0,auto:true,players:g.map(x=>x.name)}))}
  function matchTick(){const now=Date.now();
    for(const key of[...queues.keys()]){const q=queues.get(key).filter(e=>e.ws.readyState===1);queues.set(key,q);
      if(key.startsWith('fourp')){if(q.length>=4||(q.length>=2&&now-q[0].since>=FOUR_WAIT))group(q.splice(0,4),key)}      // cờ 4 người: đủ 4, hoặc chờ lâu thì ghép ≥2 (ghế trống do máy)
      else{const win=e=>150+Math.floor((now-e.since)/1000)*40;                                                       // khoảng Elo cho phép nới dần theo thời gian chờ
        for(let i=0;i<q.length;i++){const a=q[i],j=q.findIndex((b,k)=>k>i&&Math.abs(b.rating-a.rating)<=Math.max(win(a),win(b)));if(j>=0){const b=q[j];q.splice(j,1);q.splice(i,1);i--;pair(a,b,key)}}}
      if(!q.length)queues.delete(key)}}
  wss.on('connection',ws=>{ws.alive=true;ws.room=null;ws.tokens=40;ws.name='Khách';ws.rating=1000;ws.on('pong',()=>{ws.alive=true});
    ws.on('message',raw=>{if(--ws.tokens<0)return;let m;try{m=JSON.parse(raw)}catch{return}if(!m||typeof m!=='object')return;
      if(m.t==='join'){if(!/^[a-z0-9_-]{1,32}$/.test(m.room||''))return;leave(ws);let s=rooms.get(m.room);if(!s)rooms.set(m.room,s=new Set());
        if(s.size>=8){send(ws,{t:'full'});return}s.add(ws);ws.room=m.room;send(ws,{t:'joined',n:s.size});for(const p of s)if(p!==ws)send(p,{t:'peers',n:s.size})}
      else if(m.t==='emit'&&ws.room){const topic=String(m.topic||'').slice(0,16);for(const p of rooms.get(ws.room))if(p!==ws)send(p,{t:'msg',topic,data:m.data})}
      else if(m.t==='hello'){ws.name=clean(m.name)||'Khách';ws.rating=num(m.rating,0,4000,1000);lobby.add(ws);send(ws,stats())}
      else if(m.t==='queue'){if(!/^[a-z0-9:|_-]{1,40}$/.test(m.key||''))return;unq(ws);lobby.add(ws);let q=queues.get(m.key);if(!q)queues.set(m.key,q=[]);
        if(q.length<200)q.push({ws,name:ws.name,rating:ws.rating,since:Date.now()});send(ws,{t:'queued'})}
      else if(m.t==='cancel')unq(ws);
      else if(m.t==='publish'){const code=String(m.code||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,12),vr=/^[a-z0-9]{1,16}$/.test(m.vr||'')?m.vr:'classic';
        if(code)pub.set(ws,{code,room:'bc-'+code,vr,tc:num(m.tc,0,60,0),name:ws.name,rating:ws.rating,cap:vr==='fourp'?4:2,t:Date.now()})}
      else if(m.t==='list'){const list=[];for(const[w,p]of pub){const occ=rooms.get(p.room)?.size||0;if(w.readyState!==1||(occ===0&&Date.now()-p.t>20000)){pub.delete(w);continue}
          if(occ>0&&occ<p.cap)list.push({code:p.code,vr:p.vr,tc:p.tc,name:p.name,rating:p.rating,occ,cap:p.cap})}send(ws,{t:'rooms',list:list.slice(0,30)})}});
    ws.on('close',()=>{leave(ws);unq(ws);lobby.delete(ws);pub.delete(ws)})});
  let tick=0;const iv=setInterval(()=>{tick++;for(const w of wss.clients){w.tokens=40;if(tick%25===0){if(!w.alive){w.terminate();continue}w.alive=false;w.ping()}}if(tick%5===0)for(const w of lobby)send(w,stats())},1000);iv.unref();
  const mv=setInterval(matchTick,TICK);mv.unref();wss.on('close',()=>{clearInterval(iv);clearInterval(mv)});server.listen(port);return server}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href){start();console.log('Battle Chess server: http://localhost:'+(process.env.PORT||3000))}
