/* Online: phòng chơi qua capability `room` của Artifact.
   Lưu ý nền tảng: tên phòng bắt buộc viết thường (a-z0-9_.-); chỉ người đã đăng nhập claude.ai và được chia sẻ mới vào được;
   gửi nước đi cần quyền Contributor trở lên. */
const roomName=c=>'bc-'+c.toLowerCase().replace(/[^a-z0-9]/g,'');
const say=t=>{$('msg').textContent=t};
let netSend=null;
async function online(code,host){
 say('Đang kết nối…');let room=null;
 try{room=window.claude&&await window.claude.use('room')}catch(e){}
 if(!room)return say('Không kết nối được phòng online: cần mở trang bằng tài khoản Claude đã đăng nhập (link công khai không dùng được).');
 try{net=await room.join(roomName(code))}catch(e){net=null;return say('Không vào được phòng ('+(e&&e.code||'lỗi')+'). Thử lại hoặc đổi mã.')}
 newGame('online',host?'w':'b');let got=false,tries=0;
 const send=(t,d)=>net&&net.emit(t,d).catch(e=>{$('st').textContent=e&&e.code==='not_permitted'?'Bạn chưa có quyền gửi nước đi (cần quyền Contributor trở lên).':'Mất kết nối, đang thử lại…'});
 netSend=send;
 net.on('mv',msg=>{const x=msg&&msg.data;if(!x||msg.isMe||busy||over||S.t===me)return;const y=x.m||{},m=LM.find(q=>q.f===y.f&&q.t===y.t&&q.drop===y.drop&&!!q.duck===!!y.duck);
  if(m)go(m,true);else if(x.st){S=x.st;lm=null;build();paint();marks();updateStatus()}});     // lệch trạng thái -> đồng bộ lại theo bản của đối thủ
 net.on('hi',msg=>{const x=msg&&msg.data;if(!x||msg.isMe)return;
  if(host){send('hi',{v:VAR});$('st').textContent='Đối thủ đã vào phòng – bắt đầu!';setTimeout(updateStatus,2500)}
  else if(!got){got=true;if(x.v&&x.v!==VAR)newGame('online','b',x.v);$('st').textContent='Đã vào phòng – bắt đầu!';setTimeout(updateStatus,2500)}});
 if(host)$('st').textContent=`Mã phòng: ${code.toUpperCase()} – chờ đối thủ…`;
 else{$('st').textContent='Đang tìm chủ phòng…';const iv=setInterval(()=>{if(got||!net||++tries>20){clearInterval(iv);if(!got&&net)$('st').textContent='Không thấy chủ phòng – kiểm tra lại mã.';return}send('hi',{})},1500);send('hi',{})}}
const leave=()=>{if(net&&net.leave)net.leave().catch(()=>{});net=null;netSend=null};
