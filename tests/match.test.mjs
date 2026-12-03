// Kiểm thử tự ghép trận & phòng công khai trên máy chủ thật
import fs from 'fs';
if(!fs.existsSync(new URL('../server/node_modules/ws',import.meta.url))){console.log('match SKIP');process.exit(0)}
const {start}=await import('../server/index.js'),srv=start(0,{tick:80,fourWait:350}),port=srv.address().port,sleep=ms=>new Promise(r=>setTimeout(r,ms));
const cl=()=>new Promise(res=>{const ws=new WebSocket('ws://localhost:'+port+'/ws'),inbox=[];ws.onmessage=e=>inbox.push(JSON.parse(e.data));ws.onopen=()=>res({ws,inbox,send:o=>ws.send(JSON.stringify(o))})});
const A=await cl(),B=await cl(),C=await cl(),D=await cl(),E=await cl();
A.send({t:'hello',name:'An',rating:1000});B.send({t:'hello',name:'Binh',rating:1050});C.send({t:'hello',name:'Chi',rating:2600});
A.send({t:'queue',key:'classic|0'});B.send({t:'queue',key:'classic|0'});C.send({t:'queue',key:'classic|0'});await sleep(300);
const ma=A.inbox.find(m=>m.t==='matched'),mb=B.inbox.find(m=>m.t==='matched'),mc=C.inbox.find(m=>m.t==='matched');
const res=[!!ma&&!!mb&&ma.room===mb.room&&ma.host!==mb.host,!mc,ma&&ma.opp.name==='Binh'];
C.send({t:'cancel'});                                                       // hàng chờ 4 người: 2 người chờ quá hạn -> bắt đầu, người đầu làm chủ phòng
D.send({t:'hello',name:'D',rating:1000});E.send({t:'hello',name:'E',rating:1000});D.send({t:'queue',key:'fourp|0'});E.send({t:'queue',key:'fourp|0'});await sleep(700);
const md=D.inbox.find(m=>m.t==='matched'),me=E.inbox.find(m=>m.t==='matched');res.push(!!md&&!!me&&md.room===me.room&&md.host&&!me.host&&md.auto);
// Phòng công khai: chủ vào phòng + đăng, người khác thấy; khi đủ 2 người thì biến mất
const room=n=>new Promise(r=>{const w=new WebSocket('ws://localhost:'+port+'/ws');w.onopen=()=>w.send(JSON.stringify({t:'join',room:n}));w.onmessage=e=>{if(JSON.parse(e.data).t==='joined')r(w)}});
const hw=await room('bc-abcd');A.send({t:'publish',code:'ABCD',vr:'atomic',tc:5});await sleep(100);B.send({t:'list'});await sleep(150);
const l1=B.inbox.filter(m=>m.t==='rooms').pop();res.push(l1&&l1.list.length===1&&l1.list[0].code==='abcd'&&l1.list[0].vr==='atomic');
const jw=await room('bc-abcd');B.send({t:'list'});await sleep(150);const l2=B.inbox.filter(m=>m.t==='rooms').pop();res.push(l2.list.length===0);
console.log('match',res.map(Boolean).join(','));[A,B,C,D,E].forEach(x=>x.ws.close());hw.close();jw.close();srv.close();process.exit(res.every(Boolean)?0:1);
