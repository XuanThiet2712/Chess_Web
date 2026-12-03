/* FourController – ván cờ 4 người: bạn + 3 máy, 4 người 1 máy, hoặc online (tối đa 4 người, ghế trống do máy chơi, chủ phòng điều khiển máy). */
let G4=null;const P4CSS=['#d8403c','#3b78d8','#e3b93a','#3aa860'],CAM4=[0,-Math.PI/2,Math.PI,Math.PI/2];
function begin4(cfg){end4();mode='four';over=true;busy=false;
  G4={S:start4(),sel:-1,busy:false,over:false,lm:null,log:0,q:[],started:true,host:true,seat:0,m:'ai',names:['Bạn','Máy 1','Máy 2','Máy 3'],bots:[false,true,true,true],...cfg};
  document.body.classList.add('is4');mode4View(true);['menu','over'].forEach(i=>{$(i).style.display='none'});$('log').textContent='';tA=CAM4[Math.max(0,G4.seat)];draw4();paint4();p4ui();status4();botTurn()}
function new4(m){begin4(m==='local'?{m,names:P4NAME.slice(),bots:[false,false,false,false]}:{m:'ai'})}
function end4(){if(!G4)return;Object.values(PM4).forEach(g=>sc.remove(g));for(const k in PM4)delete PM4[k];G4=null;document.body.classList.remove('is4');mode4View(false)}
function p4ui(){const G=G4,s=G.S,box=$('p4c');box.innerHTML='';
  for(let c=0;c<4;c++){const d=document.createElement('div'),dot=document.createElement('i'),n=document.createElement('b'),e=document.createElement('em');d.className='p4c'+(s.t===c&&!G.over?' on':'')+(s.alive[c]?'':' dead');dot.style.background=P4CSS[c];
    n.textContent=G.names[c]+(G.bots[c]?' 🤖':'')+(G.m!=='local'&&c===G.seat?' (bạn)':'');e.textContent=s.alive[c]?s.sc[c]+' đ':'☠️';d.append(dot,n,e);box.appendChild(d)}
  $('p4go').style.display=G.started?'none':''}
function status4(){chip();const G=G4,s=G.S;if(!G.started)return;const mineT=!G.bots[s.t]&&(G.m==='local'||s.t===G.seat);$('st').textContent=`Lượt ${P4NAME[s.t]} · ${G.names[s.t]}${mineT&&G.m!=='local'?' – đến lượt bạn':''}`}
function paint4(){const G=G4,s=G.S,L=G.sel>=0?gen4(s,s.t).filter(m=>m.f===G.sel):[];
  T4.forEach((t,i)=>{if(!t)return;let e=0;if(G.lm&&(i===G.lm.f||i===G.lm.t))e=0x4a3a00;if(i===G.sel)e=0x8a6a00;t.material.emissive.setHex(e);D4[i].visible=R4[i].visible=false});
  L.forEach(m=>{(m.cap?R4:D4)[m.t].visible=true})}
function on4(q){const G=G4;if(!G||G.busy||G.over||!G.started||q<0)return;const s=G.S,c=s.t;if(G.bots[c]||(G.m!=='local'&&c!==G.seat))return;const p=s.b[q];
  if(G.sel>=0){const m=gen4(s,c).find(x=>x.f===G.sel&&x.t===q);if(m)return go4(m,false)}
  G.sel=p&&p.c===c?q:-1;paint4();if(G.sel>=0)snd(500,.05,'sine',.05)}
async function go4(m,remote){const G=G4;G.busy=true;G.sel=-1;paint4();const s=G.S,p=s.b[m.f],v=s.b[m.t],g=PM4[m.f],tp=pos4(m.t);
  if(v&&PM4[m.t]){const vg=PM4[m.t];burst(tp,P4HEX[v.c],18);snd(200,.2,'sawtooth',.14);shake=.2;await hop(g,tp,.45,.4);await anim(.25,t=>{vg.scale.setScalar(Math.max(.01,1-t))});sc.remove(vg)}
  else{await hop(g,tp,.45,.3);snd(320,.1,'sine',.1)}
  delete PM4[m.f];PM4[m.t]=g;if(m.pr){sc.remove(g);const q=mk4({t:'Q',c:p.c});q.position.copy(tp);sc.add(q);PM4[m.t]=q;burst(tp,0xffd36b,20)}
  const ns=make4(s,m);G.S=ns;G.lm=m;
  if(ns.elim>=0){for(const k of Object.keys(PM4))if(!ns.b[k]){burst(pos4(k),0x888888,6);sc.remove(PM4[k]);delete PM4[k]}toast(`☠️ ${G.names[ns.elim]} bị loại!`)}
  const L=$('log');L.textContent+=`${++G.log}. ${P4NAME[p.c]} ${p.t==='P'?'':p.t}${sqn4(m.f)}${v?'×':'→'}${sqn4(m.t)}\n`;L.scrollTop=1e5;
  if(G.m==='online'&&!remote&&netSend)netSend('m4',{m:{f:m.f,t:m.t},st:pack4(ns)});G.busy=false;afterMove4()}
function afterMove4(){const G=G4;if(!G)return;const R=result4(G.S);p4ui();paint4();if(R){G.over=true;p4ui();showEnd4(R);return}status4();const nx=G.q.shift();if(nx)return recv4(nx);botTurn()}
function showEnd4(R){const G=G4,w=R.w,mineW=G.m!=='local'&&w===G.seat;$('st').textContent=`${G.names[w]} (${P4NAME[w]}) thắng 🏆`;
  setTimeout(()=>overShow(mineW?'🏆 Bạn chiến thắng!':`🏁 ${G.names[w]} chiến thắng`,`${R.t}\nĐiểm: ${P4NAME.map((n,c)=>n+' '+G.S.sc[c]).join(' · ')}`,
    [...(G.m==='online'?[]:[['🔁 Chơi lại',()=>new4(G.m),'pri']]),['☰ Menu',()=>{$('menu').style.display='flex'}]]),900)}
function botTurn(){const G=G4;if(!G||G.over||G.busy||!G.started)return;const c=G.S.t;if(!G.bots[c]||(G.m==='online'&&!G.host))return;
  setTimeout(()=>{if(G4!==G||G.over||G.busy)return;const m=bot4(G.S,c);if(m)go4(m,false)},650)}
function recv4(x){const G=G4;if(!G||!x||!x.m)return;if(G.busy){G.q.push(x);return}const s=G.S,m=gen4(s,s.t).find(q=>q.f===x.m.f&&q.t===x.m.t);
  if(m)go4(m,true);else if(x.st){G.S=unpack4(x.st);draw4();paint4();p4ui();afterMove4()}}
function resign4(){const G=G4;if(!G||G.over||G.busy)return;if(G.m==='online')return toast('Đầu hàng chưa hỗ trợ khi chơi online – hãy rời phòng.');
  const s=G.S,c=G.m==='local'?s.t:G.seat;if(!s.alive[c])return;const b=s.b.map(p=>p&&p.c===c?null:p),alive=s.alive.slice();alive[c]=0;const ns={...s,b,alive,elim:c};ns.t=s.t===c?next4(ns,c):s.t;
  for(const k of Object.keys(PM4))if(!b[k]){sc.remove(PM4[k]);delete PM4[k]}G.S=ns;toast(`🏳 ${G.names[c]} đầu hàng`);afterMove4()}
/* Online 4 người: r = transport đã mở; host tự ngồi ghế 0 (Đỏ), người vào sau lần lượt ngồi ghế trống, bấm "Bắt đầu" thì ghế trống do máy chơi. */
function online4(r,host,init,code,auto){net=r;const seats=init?init.seats.slice():[myId,null,null,null],names=init?init.names.slice():[PF.d.name,'','',''];
  const send=(t,d)=>net&&net.emit(t,d).catch(()=>toast('Mất kết nối…'));netSend=send;
  const cfg=()=>({names:names.map((n,i)=>n||(seats[i]?`Người chơi ${i+1}`:`Máy ${i}`)),bots:seats.map(s=>!s),seat:Math.max(0,seats.indexOf(myId))});
  const refresh=()=>{if(!G4)return;const c=cfg();G4.names=c.names;G4.bots=c.bots;G4.seat=c.seat;p4ui()};
  const lobby=()=>{if(G4&&!G4.started)$('st').textContent=host?`Phòng ${code.toUpperCase()}: ${seats.filter(Boolean).length}/4 người · bấm "Bắt đầu" (ghế trống do máy chơi)`:'Đã vào phòng – chờ chủ phòng bắt đầu…'};
  begin4({m:'online',host,started:false,...cfg()});lobby();
  net.on('hi',msg=>{const x=msg.data;if(!host||msg.isMe||!x||!x.id||(G4&&G4.started))return;
    if(!seats.includes(x.id)){const i=seats.indexOf(null);if(i<0)return;seats[i]=x.id;names[i]=String(x.n||'Người chơi').slice(0,12)}refresh();send('seats',{seats,names});lobby()});
  net.on('seats',msg=>{const x=msg.data;if(host||!x||!x.seats)return;x.seats.forEach((s,i)=>{seats[i]=s;names[i]=x.names[i]});refresh();lobby()});
  net.on('start',msg=>{if(host||!G4)return;refresh();G4.started=true;p4ui();status4()});
  net.on('m4',msg=>{if(!msg.isMe)recv4(msg.data)});
  G4.startGame=()=>{if(!host||G4.started)return;G4.started=true;refresh();send('start',{seats,names});p4ui();status4();botTurn()};
  if(host&&auto)setTimeout(()=>{if(G4&&G4.startGame)G4.startGame()},5000);          // ghép trận tự động: tự bắt đầu sau 5 giây
  if(!host)send('hi',{id:myId,n:PF.d.name})}
const start4go=()=>{if(G4&&G4.startGame)G4.startGame()};
