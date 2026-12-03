/* OnlineController – phòng chơi online 2 người (4 người xem FourController). Truyền tin qua Core/Transport. */
const say=t=>{$('msg').textContent=t};
let netSend=null;
async function online(code,host,auto){
 say('Đang kết nối…');let r=null;try{r=await netOpen(code)}catch(e){}
 if(!r)return say('Không kết nối được. Hãy chạy máy chủ online (thư mục server/) hoặc mở bằng Claude khi đã đăng nhập.');
 net=r;if(host&&$('pubroom').checked&&LOBBY)LOBBY.send({t:'publish',code,vr:$('vr').value,tc:$('tc').value});
 if(host&&$('vr').value==='fourp')return online4(r,true,null,code,auto);
 newGame('online',host?'w':'b',$('vr').value==='fourp'?'classic':$('vr').value);let got=false,tries=0;
 const send=(t,d)=>net&&net.emit(t,d).catch(e=>{$('st').textContent=e&&e.code==='not_permitted'?'Bạn chưa có quyền gửi nước đi (cần quyền Contributor trở lên).':'Mất kết nối, đang thử lại…'});netSend=send;
 net.on('mv',msg=>{const x=msg&&msg.data;if(!x||msg.isMe||busy||over||S.t===me)return;const y=x.m||{},m=LM.find(q=>q.f===y.f&&q.t===y.t&&q.drop===y.drop&&q.pr===y.pr&&!!q.duck===!!y.duck);
  if(m)go(m,true);else if(x.st){S=x.st;lm=null;build();paint();marks();updateStatus()}});     // lệch trạng thái -> đồng bộ lại theo bản của đối thủ
 net.on('hi',msg=>{const x=msg&&msg.data;if(!x||msg.isMe)return;
  if(host){send('hi',{v:VAR});$('st').textContent='Đối thủ đã vào phòng – bắt đầu!';setTimeout(updateStatus,2500)}
  else if(!got){got=true;if(x.v&&x.v!==VAR)newGame('online','b',x.v);$('st').textContent='Đã vào phòng – bắt đầu!';setTimeout(updateStatus,2500)}});
 net.on('seats',msg=>{const x=msg&&msg.data;if(!host&&!got&&x&&x.seats&&x.seats.includes(myId)){got=true;online4(net,false,x,code)}});   // chủ phòng chọn cờ 4 người
 if(host)$('st').textContent=`Mã phòng: ${code.toUpperCase()} – chờ đối thủ…`;
 else{$('st').textContent='Đang tìm chủ phòng…';const hi=()=>send('hi',{id:myId,n:PF.d.name}),iv=setInterval(()=>{if(got||!net||++tries>20){clearInterval(iv);if(!got&&net)$('st').textContent='Không thấy chủ phòng – kiểm tra lại mã.';return}hi()},1500);hi()}}
const leave=()=>{end4();if(net&&net.leave)net.leave().catch(()=>{});net=null;netSend=null};
