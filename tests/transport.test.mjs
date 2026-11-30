// Kiểm thử lớp truyền tin phía client (Core/Transport.js) với máy chủ thật: mã phòng hoa/thường vào cùng phòng, tin nhắn tới đúng người
import fs from 'fs';import vm from 'vm';
if(!fs.existsSync(new URL('../server/node_modules/ws',import.meta.url))){console.log('transport SKIP');process.exit(0)}
const {start}=await import('../server/index.js'),srv=start(0),port=srv.address().port;
const ctx=vm.createContext({WebSocket,ENV:{WS_URL:`ws://localhost:${port}/ws`},location:{protocol:'http:',hostname:'localhost',origin:'http://localhost'},window:{},setTimeout,clearTimeout,Promise,JSON,Error});
vm.runInContext(fs.readFileSync(new URL('../app/Core/Transport.js',import.meta.url),'utf8')+';this.netOpen=netOpen',ctx);
const a=await ctx.netOpen('AB12'),b=await ctx.netOpen('ab12'),c=await ctx.netOpen('zz99'),got=[],other=[];
b.on('mv',m=>got.push(m));c.on('mv',m=>other.push(m));await a.emit('mv',{f:12,t:28});await new Promise(r=>setTimeout(r,150));
const ok=[got.length===1&&got[0].data.f===12&&got[0].isMe===false,other.length===0,a.kind==='ws'];
console.log('transport',ok.join(','));[a,b,c].forEach(x=>x.leave());srv.close();process.exit(ok.every(Boolean)?0:1);
