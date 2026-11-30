/* PuzzleController – thử thách chiếu hết: chọn bài, kiểm tra từng nước bằng engine, đối thủ đáp trả, ghi nhận hoàn thành */
let PZ=null;
function pzOpen(){const g=$('pzgrid'),day=Math.floor(Date.now()/864e5)%PUZZLES.length;g.innerHTML='';
  PUZZLES.forEach((p,i)=>{const b=document.createElement('button'),done=PF.d.pz.includes(p.id);b.className='pzb'+(done?' done':'')+(i===day?' day':'');b.innerHTML=`<b>${done?'✓':p.id}</b><small>${p.n===1?'1 nước':'2 nước'}</small>`;b.onclick=()=>pzStart(p);g.appendChild(b)});
  $('pzs').textContent=`Đã giải ${PF.d.pz.length}/${PUZZLES.length} · ô viền vàng là thử thách hôm nay`;$('pz').style.display='flex'}
function pzStart(p){['pz','over','menu'].forEach(i=>$(i).style.display='none');leave();mode='puzzle';me='w';VAR='classic';PZ={p,rem:p.n,fails:0};S=puzzleState(p);INIT0=S.b.slice();
  over=false;ended=false;busy=false;sel=-1;selDrop=null;lm=null;hintM=null;hist=0;HIST.length=0;REC.length=0;assisted=false;$('log').textContent='';$('rp').style.display='none';
  build();tA=0;paint();marks();updateStatus();clockInit()}
function pzEnd(ok){const p=PZ.p;if(ok&&!PF.d.pz.includes(p.id)){PF.d.pz.push(p.id);pfSave();achCheck();lbPost()}
  const next=PUZZLES[p.id%PUZZLES.length];
  overShow('🧩 Giải đúng!',`Thử thách #${p.id} hoàn thành${PZ.fails?` (sai ${PZ.fails} lần)`:' ngay lần đầu'}.`,[['Bài tiếp',()=>pzStart(next),'pri'],['Danh sách',pzOpen],['☰ Menu',()=>{$('menu').style.display='flex'}]])}
