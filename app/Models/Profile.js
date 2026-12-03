/* Models/Profile.js – hồ sơ người chơi lưu cục bộ: tên, Elo (đấu máy, không dùng trợ giúp), thắng/thua/hòa, chuỗi thắng, thử thách đã giải, thành tích */
const PF={d:{name:'Người chơi',rating:1000,w:0,l:0,dr:0,streak:0,best:0,hw:0,pz:[],vs:[],ach:[]}},OPP={1:800,2:1200,3:1600};
let assisted=false,LASTDELTA='';
function pfLoad(){try{Object.assign(PF.d,JSON.parse(localStorage.getItem('bc.profile')||'{}'))}catch(e){}}
function pfSave(){try{localStorage.setItem('bc.profile',JSON.stringify(PF.d))}catch(e){}}
function pfRender(){const p=PF.d;$('pname').value=p.name;$('prate').textContent=p.rating;$('pst').textContent=`Chuỗi thắng ${p.streak} · tốt nhất ${p.best}`;$('pw').textContent=p.w;$('pl').textContent=p.l;$('pd').textContent=p.dr;$('pach').textContent=`${p.ach.length}/${ACH.length}`}
function onGameEnd(win){const p=PF.d;LASTDELTA='';if(mode==='local'||mode==='puzzle'||mode==='replay')return;const s=win===null?.5:win===me?1:0;
  if(!p.vs.includes(K()))p.vs.push(K());
  if(s===1){p.w++;p.streak++;p.best=Math.max(p.best,p.streak);if(mode==='ai'&&LEVEL()===3&&!assisted&&!RPG())p.hw++}else if(s===0){p.l++;p.streak=0}else p.dr++;
  if(mode==='ai'&&!RPG()){if(assisted)LASTDELTA='Ván có dùng gợi ý/đi lại – không tính Elo.';
    else{const e=1/(1+Math.pow(10,(OPP[LEVEL()]-p.rating)/400)),old=p.rating;p.rating=Math.max(100,Math.round(p.rating+24*(s-e)));LASTDELTA=`Elo ${old} → ${p.rating} (${p.rating>=old?'+':''}${p.rating-old})`}}
  pfSave();pfRender();achCheck();lbPost()}
