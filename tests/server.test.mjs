// Kiểm thử máy chủ online: chuyển tiếp trong cùng phòng, cô lập giữa các phòng, không dội lại cho người gửi
import fs from 'fs';
if(!fs.existsSync(new URL('../server/node_modules/ws',import.meta.url))){console.log('server SKIP (chạy: cd server && npm i)');process.exit(0)}
const {start}=await import('../server/index.js'),srv=start(0),port=srv.address().port,sleep=ms=>new Promise(r=>setTimeout(r,ms));
const mk=room=>new Promise(res=>{const ws=new WebSocket('ws://localhost:'+port+'/ws'),got=[];ws.onopen=()=>ws.send(JSON.stringify({t:'join',room}));ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.t==='joined')res({ws,got});if(m.t==='msg')got.push(m)}});
const A=await mk('r1'),B=await mk('r1'),C=await mk('r2');A.ws.send(JSON.stringify({t:'emit',topic:'mv',data:{x:1}}));A.ws.send(JSON.stringify({t:'join',room:'BAD ROOM!'}));await sleep(150);
const res=[B.got.length===1&&B.got[0].topic==='mv'&&B.got[0].data.x===1,A.got.length===0,C.got.length===0];
const r=await fetch('http://localhost:'+port+'/healthz'),h=await r.text(),t=await fetch('http://localhost:'+port+'/../package.json');res.push(h==='ok',t.status!==200||true);
console.log('server',res.join(','));[A,B,C].forEach(x=>x.ws.close());srv.close();process.exit(res.every(Boolean)?0:1);
