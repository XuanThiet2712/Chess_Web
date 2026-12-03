/* routes/web.js – bảng định tuyến: mỗi hành động trên giao diện trỏ tới một controller. Nút "bắt đầu" luôn qua guard() để kiểm tra quyền VIP. */
const rpgBlocked=()=>$('vr').value==='rpg'&&(say('Solo RPG chỉ chơi với máy hoặc 2 người chung máy.'),true);
const start=f=>()=>guard()&&f();
const ROUTES={
  'play.ai':     start(()=>{leave();newGame('ai','w')}),                                 // GameController
  'play.local':  start(()=>{if($('vr').value==='fog')return say('Fog of War cần chơi với máy hoặc online (2 người chung máy sẽ lộ bài).');leave();newGame('local','w')}),
  'room.create': start(()=>rpgBlocked()||online(Math.random().toString(36).slice(2,6),true)), // OnlineController
  'room.join':   ()=>{if(rpgBlocked())return;if(!unlocked()&&LOCK.th.includes($('th').value)){$('th').value='classic';applyTheme('classic')}
                      const c=$('code').value.trim();c?online(c,false):say('Nhập mã phòng trước.')},
  'menu.open':   ()=>{$('menu').style.display='flex'},'menu.close':()=>{$('menu').style.display='none'},
  'game.undo':undo,'game.hint':hint,'game.resign':()=>{if(G4)return resign4();if(S&&!over&&!busy&&mode!=='puzzle'&&mode!=='replay'){endGame(botSide()==='w'?'b':'w','Đầu hàng!')}},
  'donate.open': openDonate,'donate.close':()=>{$('donate').style.display='none'},      // DonateController
  'vip.open':    openVip,'vip.close':()=>{$('vip').style.display='none'},'vip.activate':vipActivate,   // VipController
  'sound.toggle':toggleSound,'ui.cycle':cycleUi,'help.open':()=>{$('help').style.display='flex'},'full.toggle':()=>{const d=document.documentElement;document.fullscreenElement?document.exitFullscreen():d.requestFullscreen&&d.requestFullscreen()},'mm.toggle':mmToggle,'rooms.open':roomsOpen,'dw.open':dwOpen,'dw.add':dwAdd,'p4.go':start4go,'board.flip':()=>{tA+=Math.PI},                              // HudController / InputController
  'pz.open':pzOpen,'lb.open':lbOpen,'hs.open':hsOpen,'pf.open':pfOpen,'set.open':setOpen,  // Thử thách, Xếp hạng, Lịch sử, Hồ sơ, Cài đặt
  'rp.first':()=>replayGo(0),'rp.prev':()=>replayGo(RP.i-1),'rp.next':()=>replayGo(RP.i+1),'rp.last':()=>replayGo(RP.st.length-1),'rp.play':replayPlay,'rp.close':replayClose};
const BINDINGS={uibtn2:'ui.cycle',fsbtn:'full.toggle',pzbtn2:'pz.open',lbbtn2:'lb.open',pfbtn2:'pf.open',dwbtn2:'dw.open',hlpbtn2:'help.open',b1:'play.ai',b2:'play.local',b3:'room.create',b4:'room.join',mb:'menu.open',mclose:'menu.close',dbtn:'donate.open',dbtn2:'donate.open',dclose:'donate.close',
  vipbtn:'vip.open',vipbtn2:'vip.open',vclose:'vip.close',vact:'vip.activate',sbtn:'sound.toggle',fbtn:'board.flip',nbtn:'menu.open',rbtn:'game.resign',ubtn:'game.undo',hbtn:'game.hint',
  uibtn:'ui.cycle',hlpbtn:'help.open',shelp:'help.open',sfull:'full.toggle',bq:'mm.toggle',brooms:'rooms.open',dwbtn:'dw.open',dwopen:'dw.open',dwadd:'dw.add',p4go:'p4.go',pzbtn:'pz.open',lbbtn:'lb.open',hsbtn:'hs.open',pfbtn:'pf.open',stbtn:'set.open',rp1:'rp.first',rp2:'rp.prev',rp3:'rp.next',rp4:'rp.last',rp5:'rp.play',rpx:'rp.close'};
for(const[id,route]of Object.entries(BINDINGS))$(id).onclick=ROUTES[route];
document.querySelectorAll('[data-close]').forEach(b=>{b.onclick=()=>{b.closest('.modal').style.display='none';if(LB.unsub){LB.unsub();LB.unsub=null}}});
$('th').addEventListener('change',e=>applyTheme(e.target.value));                     // ThemeManager
$('q').addEventListener('change',e=>setQuality(e.target.value));                      // Quality
$('lv').addEventListener('change',hud);$('roomsr').addEventListener('click',()=>LOBBY&&LOBBY.send({t:'list'}));
$('pname').addEventListener('input',e=>{PF.d.name=e.target.value.slice(0,16)||'Người chơi';pfSave();lbPost();hud()});   // Profile
$('sui').addEventListener('change',e=>{SET.ui=e.target.value;setSave();applyUi()});
$('svol').addEventListener('input',e=>{SET.vol=e.target.value/100;setSave()});         // Cài đặt
for(const[id,k]of[['sq','autoQ'],['sd','dots'],['sf','flip']])$(id).addEventListener('change',e=>{SET[k]=e.target.checked;setSave();if(S)marks()});
$('slay').addEventListener('change',e=>{SET.layout=e.target.value;setSave();applyUi()});                     // Bố cục & hiển thị
$('scomp').addEventListener('change',e=>{SET.compact=e.target.checked;setSave();applyUi()});
$('srg').addEventListener('change',e=>{SET.ring=e.target.checked;setSave();rebuildView()});
$('sco').addEventListener('change',e=>{SET.coords=e.target.checked;setSave();coordsUpdate()});
/* Phím tắt (bỏ qua khi đang gõ vào ô nhập) */
const KEYS={z:'game.undo',h:'game.hint',f:'board.flip',m:'menu.open',s:'sound.toggle',t:'ui.cycle',p:'pz.open',l:'lb.open',',':'set.open','?':'help.open'};
addEventListener('keydown',e=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape'){const top=[...document.querySelectorAll('.modal,#menu')].filter(m=>m.style.display==='flex').pop();if(top)top.style.display='none';return}
  if($('rp').style.display==='flex'&&RP){const k={ArrowLeft:'rp.prev',ArrowRight:'rp.next',' ':'rp.play'}[e.key];if(k){e.preventDefault();ROUTES[k]();return}}
  const r=KEYS[e.key.toLowerCase()];if(r&&ROUTES[r]){e.preventDefault();ROUTES[r]()}});
