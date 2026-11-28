/* Models/Profile.js – hồ sơ người chơi lưu cục bộ (localStorage): tên, điểm Elo (đấu máy), thắng/thua/hòa, chuỗi thắng */
const PF={d:{name:'Người chơi',rating:1000,w:0,l:0,dr:0,streak:0}},OPP={1:800,2:1200,3:1600};
function pfLoad(){try{Object.assign(PF.d,JSON.parse(localStorage.getItem('bc.profile')||'{}'))}catch(e){}}
function pfSave(){try{localStorage.setItem('bc.profile',JSON.stringify(PF.d))}catch(e){}}
function pfRender(){const p=PF.d;$('pname').value=p.name;$('prate').textContent=p.rating;$('pst').textContent=`${p.w} thắng · ${p.l} thua · ${p.dr} hòa · chuỗi ${p.streak}`}
function onGameEnd(win){const p=PF.d;if(mode==='local')return;const s=win===null?.5:win===me?1:0;
  if(s===1){p.w++;p.streak++}else if(s===0){p.l++;p.streak=0}else p.dr++;
  if(mode==='ai'&&!RPG()){const e=1/(1+Math.pow(10,(OPP[LEVEL()]-p.rating)/400)),old=p.rating;p.rating=Math.max(100,Math.round(p.rating+24*(s-e)));toast(`${s===1?'Thắng':s===0?'Thua':'Hòa'} · Elo ${old} → ${p.rating}`)}
  pfSave();pfRender()}
