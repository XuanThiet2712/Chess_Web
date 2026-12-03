/* MenuController – lưới chế độ chơi (như chess.com/variants), gợi ý, giá trị mặc định từ .env */
const MODES=[['classic','♟','Cờ vua chuẩn','Luật quốc tế'],['atomic','💥','Atomic','Ăn quân gây nổ lan 8 ô, nổ Vua là thắng'],['crazy','🪂','Crazyhouse','Quân ăn được về tay bạn và thả lại bàn cờ'],
 ['duck','🦆','Duck Chess','Vịt chặn ô, đặt lại sau mỗi nước, bắt Vua để thắng'],['fog','🌫️','Fog of War','Chỉ thấy ô mình đi tới được (đấu máy/online)'],['threecheck','✓✓✓','Three-check','Chiếu Vua đối thủ 3 lần là thắng'],
 ['koth','⛰️','King of the Hill','Đưa Vua vào 4 ô giữa bàn'],['anti','🎯','Antichess','Bắt buộc ăn quân; hết quân hoặc bị bí là thắng'],['horde','🧟','Horde','36 Tốt Trắng đấu quân Đen'],
 ['racing','🏁','Racing Kings','Đua Vua tới hàng 8, cấm chiếu'],['chess960','🎲','Chess960','Hàng sau xếp ngẫu nhiên (không nhập thành)'],['rpg','🃏','Solo RPG','Máu, công, thẻ bài ngẫu nhiên'],
 ['fourp','👥','4 người (FFA)','Bốn phe trên bàn chữ thập 14×14: bạn + 3 máy, 4 người 1 máy hoặc online. Bắt Vua để loại phe khác'],['skirmish','⚔️','Đại chiến 4v4','Vua, Hậu, Xe, Mã mỗi bên'],['pawns','🛡️','Chiến tranh Tốt','Vua và 8 Tốt']];
const THEME_HINT={staunton:'Quân 3D kiểu Staunton chuẩn, dễ nhìn nhất – khuyên dùng.',classic:'Quân cờ đá cổ điển.',soldier:'Nhân vật hình người cầm vũ khí.',war:'Chiến trường: lính, xe tăng, kỵ sĩ, voi, Vua & Hậu chiến binh, có máu.',flat:'2D thật: quân vector phẳng trên bàn nhìn từ trên xuống.',neon:'Quân phát sáng kiểu cyber.'};
const menuHint=()=>{const m=MODES.find(x=>x[0]===$('vr').value);$('hint').textContent=THEME_HINT[$('th').value]+' '+(m?m[3]+'.':'')};
function modesRender(){segAll();themesRender();const g=$('modes'),sel=$('vr');if(!sel.options.length){MODES.forEach(([k,,n])=>sel.add(new Option(n,k)));sel.value='classic'}g.innerHTML='';
  for(const[k,i,n,d]of MODES){const b=document.createElement('button'),lock=!unlocked()&&LOCK.vr.includes(k);b.className='mc'+(sel.value===k?' on':'');b.innerHTML=`<b>${lock?'🔒':i}</b><span>${n}</span><small>${d}</small>`;b.onclick=()=>{sel.value=k;modesRender();menuHint()};g.appendChild(b)}}
$('th').addEventListener('change',menuHint);
if(ENV.DEFAULT_THEME)$('th').value=ENV.DEFAULT_THEME;if(ENV.QUALITY)$('q').value=ENV.QUALITY;

/* Nút phân đoạn: mỗi <select data-seg> được vẽ lại thành một dãy nút (select vẫn là nguồn dữ liệu) */
function segRender(sel){let box=sel.nextElementSibling;if(!box||!box.classList.contains('seg')){box=document.createElement('div');box.className='seg';sel.after(box)}box.innerHTML='';
  for(const o of sel.options){const b=document.createElement('button');b.type='button';b.textContent=o.textContent;b.className=o.value===sel.value?'on':'';
    b.onclick=()=>{sel.value=o.value;sel.dispatchEvent(new Event('change'));segRender(sel)};box.appendChild(b)}}
const segAll=()=>document.querySelectorAll('select[data-seg]').forEach(segRender);
/* Thẻ giao diện quân có xem trước màu bàn và màu quân */
const THEME_CARD={staunton:['♞','Staunton 3D','Rõ nét nhất'],war:['⚔️','Chiến trường','Có hiệu ứng máu'],soldier:['🪖','Chiến binh','Quân hình người'],classic:['♜','Cổ điển','Đá cổ điển'],flat:['▦','2D thật','Quân vector phẳng'],neon:['💠','Neon','Phát sáng']};
const hex6=n=>'#'+n.toString(16).padStart(6,'0');
function themesRender(){const g=$('thc'),sel=$('th');g.innerHTML='';
  for(const o of sel.options){const[i,n,d]=THEME_CARD[o.value]||['',o.text,''],p=PAL[o.value],b=document.createElement('button');b.type='button';b.className='tc'+(sel.value===o.value?' on':'');
    b.innerHTML=`<span class="pv"><i style="background:${hex6(p.l)}"></i><i style="background:${hex6(p.d)}"></i><i style="background:${hex6(p.d)}"></i><i style="background:${hex6(p.l)}"></i><em style="left:14%;background:${hex6(p.w)}"></em><em style="right:14%;top:auto;bottom:8px;background:${hex6(p.b)}"></em></span><b>${i} ${n}</b><small>${d}</small>`;
    b.onclick=()=>{sel.value=o.value;sel.dispatchEvent(new Event('change'));themesRender()};g.appendChild(b)}}
const dayPuzzle=()=>PUZZLES[Math.floor(Date.now()/864e5)%PUZZLES.length];
$('pzdaily').textContent=`Bài #${dayPuzzle().id} · chiếu hết trong ${dayPuzzle().n} nước. Giải mỗi ngày để mở huy hiệu!`;
modesRender();menuHint();setQuality($('q').value);applyTheme($('th').value);   // khởi tạo menu (đặt cuối file để mọi const phía trên đã sẵn sàng)
