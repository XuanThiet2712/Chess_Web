/* MatchController – tự tìm đối thủ (hàng chờ theo chế độ + giờ, ghép theo Elo), phòng công khai, đếm người online.
   Cần máy chủ online riêng (thư mục server/); trong Claude không có sảnh nên chỉ dùng được mã phòng. */
let LOBBY=null,searching=false;
async function lobbyConnect(){if(LOBBY)return LOBBY;
  try{const l=await lobbyOpen();l.on('stats',m=>{$('onl').textContent=`🟢 ${m.online} người đang online${m.queued?` · ${m.queued} đang tìm trận`:''}`});l.on('matched',onMatched);l.on('rooms',roomsRender);
    l.onclose=()=>{LOBBY=null;searching=false;mmUi();$('onl').textContent=''};LOBBY=l;l.send({t:'hello',name:PF.d.name,rating:PF.d.rating})}catch(e){LOBBY=null}return LOBBY}
function mmUi(){$('bq').textContent=searching?'✕ Huỷ tìm kiếm':'🔎 Tìm đối thủ tự động';$('bq').classList.toggle('pri',!searching)}
async function mmToggle(){
  if(searching){if(LOBBY)LOBBY.send({t:'cancel'});searching=false;mmUi();return say('Đã huỷ tìm kiếm.')}
  if($('vr').value==='rpg')return say('Solo RPG chỉ chơi với máy.');if(!guard())return;
  if(!await lobbyConnect())return say('Tìm đối thủ cần máy chủ online riêng (thư mục server/). Khi mở trong Claude, hãy dùng "Tạo phòng" và gửi mã phòng.');
  LOBBY.send({t:'hello',name:PF.d.name,rating:PF.d.rating});LOBBY.send({t:'queue',key:$('vr').value+'|'+$('tc').value});searching=true;mmUi();
  say($('vr').value==='fourp'?'Đang tìm người chơi… (đủ 4 người hoặc sau ~15 giây sẽ bắt đầu, ghế trống do máy chơi)':'Đang tìm đối thủ có Elo gần bạn…')}
function onMatched(m){searching=false;mmUi();const[vr,tc]=String(m.key||'classic|0').split('|');$('vr').value=vr;$('tc').value=tc||'0';modesRender();menuHint();
  toast(m.opp?`🤝 Đã ghép với ${m.opp.name} (${m.opp.rating} Elo)`:'🤝 Đã tìm đủ người chơi');say('');online(m.room,m.host,!!m.auto)}
async function roomsOpen(){if(!await lobbyConnect())return say('Danh sách phòng công khai cần máy chủ online riêng (thư mục server/).');$('roomsl').textContent='Đang tải…';$('rooms').style.display='flex';LOBBY.send({t:'list'})}
function roomsRender(m){const box=$('roomsl');box.innerHTML='';if(!m.list.length){box.className='lbl empty';box.textContent='Chưa có phòng công khai nào đang chờ. Hãy tạo phòng và tick "Công khai"!';return}box.className='lbl';
  for(const r of m.list){const d=el('div','lbr rmr'),n=el('b','',`${String(r.name).slice(0,16)} · ${r.rating} Elo`),sm=el('small','',`${(MODES.find(x=>x[0]===r.vr)||[0,'',r.vr])[2]}${r.tc?` · ${r.tc}p`:''} · ${r.occ}/${r.cap}`),b=el('button','','Vào');
    b.onclick=()=>{$('rooms').style.display='none';$('menu').style.display='flex';if(MODES.some(x=>x[0]===r.vr))$('vr').value=r.vr;$('tc').value=String(r.tc||0);modesRender();menuHint();online(r.code,false)};d.append(n,sm,b);box.appendChild(d)}}
