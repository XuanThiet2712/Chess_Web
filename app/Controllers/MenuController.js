/* MenuController – lưới chế độ chơi (như chess.com/variants), gợi ý, giá trị mặc định từ .env */
const MODES=[['classic','♟','Cờ vua chuẩn','Luật quốc tế'],['atomic','💥','Atomic','Ăn quân gây nổ lan 8 ô, nổ Vua là thắng'],['crazy','🪂','Crazyhouse','Quân ăn được về tay bạn và thả lại bàn cờ'],
 ['duck','🦆','Duck Chess','Vịt chặn ô, đặt lại sau mỗi nước, bắt Vua để thắng'],['fog','🌫️','Fog of War','Chỉ thấy ô mình đi tới được (đấu máy/online)'],['threecheck','✓✓✓','Three-check','Chiếu Vua đối thủ 3 lần là thắng'],
 ['koth','⛰️','King of the Hill','Đưa Vua vào 4 ô giữa bàn'],['anti','🎯','Antichess','Bắt buộc ăn quân; hết quân hoặc bị bí là thắng'],['horde','🧟','Horde','36 Tốt Trắng đấu quân Đen'],
 ['racing','🏁','Racing Kings','Đua Vua tới hàng 8, cấm chiếu'],['chess960','🎲','Chess960','Hàng sau xếp ngẫu nhiên (không nhập thành)'],['rpg','🃏','Solo RPG','Máu, công, thẻ bài ngẫu nhiên'],
 ['fourp','👥','4 người (FFA)','Bốn phe trên bàn chữ thập 14×14: bạn + 3 máy, 4 người 1 máy hoặc online. Bắt Vua để loại phe khác'],['skirmish','⚔️','Đại chiến 4v4','Vua, Hậu, Xe, Mã mỗi bên'],['pawns','🛡️','Chiến tranh Tốt','Vua và 8 Tốt']];
const THEME_HINT={classic:'Quân cờ đá cổ điển.',soldier:'Nhân vật hình người cầm vũ khí.',war:'Chiến trường: lính, xe tăng, kỵ sĩ, voi, Vua & Hậu chiến binh, có máu.',flat:'Bàn cờ 2D nhìn từ trên xuống.',neon:'Quân phát sáng kiểu cyber.'};
const menuHint=()=>{const m=MODES.find(x=>x[0]===$('vr').value);$('hint').textContent=THEME_HINT[$('th').value]+' '+(m?m[3]+'.':'')};
function modesRender(){const g=$('modes'),sel=$('vr');if(!sel.options.length){MODES.forEach(([k,,n])=>sel.add(new Option(n,k)));sel.value='classic'}g.innerHTML='';
  for(const[k,i,n,d]of MODES){const b=document.createElement('button'),lock=!unlocked()&&LOCK.vr.includes(k);b.className='mc'+(sel.value===k?' on':'');b.innerHTML=`<b>${lock?'🔒':i}</b><span>${n}</span><small>${d}</small>`;b.onclick=()=>{sel.value=k;modesRender();menuHint()};g.appendChild(b)}}
$('th').addEventListener('change',menuHint);
if(ENV.DEFAULT_THEME)$('th').value=ENV.DEFAULT_THEME;if(ENV.QUALITY)$('q').value=ENV.QUALITY;
modesRender();menuHint();setQuality($('q').value);applyTheme($('th').value);
