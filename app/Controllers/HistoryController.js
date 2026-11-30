/* HistoryController – ghi lại nước đi, hộp thoại kết thúc ván (đấu lại / xem lại), lịch sử 20 ván gần nhất và trình xem lại */
const REC=[];let HS=[],RP=null;
const modeName=v=>{const m=MODES.find(x=>x[0]===v.split(':')[0]);return m?m[1]+' '+m[2]:v};
function hsLoad(){try{HS=JSON.parse(localStorage.getItem('bc.games')||'[]')}catch(e){HS=[]}}
function hsRecord(R,text){if(!REC.length||RPG()||mode==='puzzle'||mode==='replay')return;HS.unshift({v:VAR,m:mode,me,w:R?R.w:null,t:text,d:Date.now(),mv:REC.slice()});HS=HS.slice(0,20);try{localStorage.setItem('bc.games',JSON.stringify(HS))}catch(e){}}
function overShow(title,msg,btns){$('ovt').textContent=title;$('ovm').textContent=msg;const b=$('ovb');b.innerHTML='';
  for(const[l,f,c]of btns){const x=document.createElement('button');x.textContent=l;x.className=c||'';x.onclick=()=>{$('over').style.display='none';f()};b.appendChild(x)}$('over').style.display='flex'}
function gameOverModal(R,text){if(mode==='replay'||mode==='puzzle')return;const bs=botSide(),w=R&&R.w;
  const title=!w?'🤝 Hòa':mode==='local'?'🏆 '+(w==='w'?'Trắng':'Đen')+' thắng':w===bs?'🏆 Chiến thắng!':'😞 Thua cuộc';
  const btns=[];if(mode!=='online')btns.push(['🔁 Đấu lại',()=>newGame(mode,me,VAR.split(':')[0]),'pri']);
  btns.push(['▶ Xem lại',()=>replayStart(HS[0])],['☰ Menu',()=>{$('menu').style.display='flex'}]);
  setTimeout(()=>overShow(title,text+(LASTDELTA?'\n'+LASTDELTA:'')+`\n${REC.length} nước đi`,btns),900)}
function hsOpen(){const box=$('hsl');box.innerHTML='';if(!HS.length)box.textContent='Chưa có ván nào được lưu.';
  HS.forEach(g=>{const d=document.createElement('div');d.className='lbr hsr'+(g.w&&g.w===g.me?' me':'');const a=document.createElement('span');a.textContent=!g.w?'🤝':g.w===g.me?'🏆':'💀';
    const n=document.createElement('b');n.textContent=modeName(g.v);const v=document.createElement('em');v.textContent=new Date(g.d).toLocaleDateString('vi-VN');
    const b=document.createElement('button');b.textContent='Xem lại';b.onclick=()=>replayStart(g);d.append(a,n,v,b);box.appendChild(d)});$('hs').style.display='flex'}
function replayStart(g){if(!g)return;['hs','pz','lb','pf','set','over'].forEach(i=>$(i).style.display='none');leave();clockStop();mode='replay';me=g.me||'w';VAR=g.v;
  const st=[makeState(VAR)];for(const m of g.mv)st.push(makeV(st[st.length-1],m));RP={g,st,i:0,iv:null};over=true;busy=false;ended=true;sel=-1;selDrop=null;INIT0=st[0].b.slice();
  $('menu').style.display='none';$('rp').style.display='flex';replayGo(0)}
function replayGo(i){RP.i=Math.max(0,Math.min(RP.st.length-1,i));S=RP.st[RP.i];lm=RP.i?RP.g.mv[RP.i-1]:null;build();paint();marks();hud();
  $('st').textContent=`▶ Xem lại · nước ${RP.i}/${RP.st.length-1}`;$('rpi').textContent=`${RP.i}/${RP.st.length-1}`}
function replayPlay(){if(RP.iv){clearInterval(RP.iv);RP.iv=null;$('rp5').textContent='▶';return}$('rp5').textContent='⏸';RP.iv=setInterval(()=>{if(RP.i>=RP.st.length-1){replayPlay();return}replayGo(RP.i+1)},900)}
function replayClose(){if(RP&&RP.iv)replayPlay();$('rp').style.display='none';$('menu').style.display='flex'}
const clockStop=()=>{clearInterval(CK.iv);CK.on=false;clockShow()};
