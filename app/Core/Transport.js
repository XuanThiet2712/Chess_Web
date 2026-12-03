/* Core/Transport.js – lớp truyền tin online thống nhất. Ưu tiên máy chủ WebSocket riêng (server/, KHÔNG cần Claude); nếu không có thì dùng phòng Claude `room`.
   Giao diện chung: { emit(topic,data):Promise, on(topic,fn({data,isMe})), leave():Promise } */
function wsConnect(url,room){return new Promise((res,rej)=>{let ws;try{ws=new WebSocket(url)}catch(e){return rej(e)}const subs={},to=setTimeout(()=>{try{ws.close()}catch(e){}rej(new Error('timeout'))},6000);
  const api={kind:'ws',emit:(topic,data)=>ws.readyState===1?(ws.send(JSON.stringify({t:'emit',topic,data})),Promise.resolve()):Promise.reject({code:'unavailable'}),
    on:(topic,f)=>{(subs[topic]=subs[topic]||[]).push(f)},leave:()=>{try{ws.close()}catch(e){}return Promise.resolve()}};
  ws.onopen=()=>ws.send(JSON.stringify({t:'join',room}));ws.onerror=()=>{clearTimeout(to);rej(new Error('ws'))};
  ws.onmessage=ev=>{let m;try{m=JSON.parse(ev.data)}catch(e){return}
    if(m.t==='joined'){clearTimeout(to);res(api)}else if(m.t==='full'){clearTimeout(to);rej(new Error('full'))}
    else if(m.t==='msg')for(const f of subs[m.topic]||[])f({topic:m.topic,data:m.data,isMe:false})}})}
function wsUrls(){const u=[];if(ENV.WS_URL)u.push(ENV.WS_URL);else if(/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname))u.push(location.origin.replace(/^http/,'ws')+'/ws');return u}
/* Kết nối "sảnh" (không vào phòng): tự ghép trận, phòng công khai, số người online. api = { send(obj), on(type,fn), onclose, close() } */
function lobbyOpen(){return new Promise((res,rej)=>{const url=wsUrls()[0];if(!url)return rej(new Error('no-ws'));let ws;try{ws=new WebSocket(url)}catch(e){return rej(e)}
  const subs={},to=setTimeout(()=>{try{ws.close()}catch(e){}rej(new Error('timeout'))},5000),api={send:o=>{if(ws.readyState===1)ws.send(JSON.stringify(o))},on:(t,f)=>{subs[t]=f},onclose:null,close:()=>{try{ws.close()}catch(e){}}};
  ws.onopen=()=>{clearTimeout(to);res(api)};ws.onerror=()=>{clearTimeout(to);rej(new Error('ws'))};ws.onclose=()=>{if(api.onclose)api.onclose()};
  ws.onmessage=ev=>{let m;try{m=JSON.parse(ev.data)}catch(e){return}if(subs[m.t])subs[m.t](m)}})}
async function netOpen(code){const name='bc-'+code.toLowerCase().replace(/[^a-z0-9]/g,''),urls=wsUrls();
  for(const u of urls){try{return await wsConnect(u,name)}catch(e){}}
  try{const room=window.claude&&await window.claude.use('room');if(room)return await room.join(name)}catch(e){}return null}
