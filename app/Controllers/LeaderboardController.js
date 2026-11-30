/* LeaderboardController – hộp thoại bảng xếp hạng (Elo / Thắng / Giải đố / Chuỗi thắng). Dữ liệu người khác chỉ được gán bằng textContent. */
const LBT=[['r','Elo','🏆'],['w','Thắng','⚔️'],['z','Giải đố','🧩'],['b','Chuỗi','🔥']];let lbTab='r';
function lbOpen(){$('lb').style.display='flex';if(LB.ok&&PF.d.w+PF.d.l+PF.d.dr+PF.d.pz.length>0)lbPost();lbShow()}
function lbShow(){const tabs=$('lbtabs'),box=$('lbrows');tabs.innerHTML='';
  LBT.forEach(([f,n,i])=>{const b=document.createElement('button');b.textContent=i+' '+n;b.className=f===lbTab?'on':'';b.onclick=()=>{lbTab=f;lbShow()};tabs.appendChild(b)});
  if(!LB.ok){box.textContent='Bảng xếp hạng toàn cầu cần mở trang khi đã đăng nhập Claude. Điểm của bạn vẫn được lưu trên máy này.';return}
  box.textContent='Đang tải…';const to=setTimeout(()=>{box.textContent='Không tải được bảng xếp hạng.'},10000);
  lbWatch(lbTab,rows=>{clearTimeout(to);box.innerHTML='';if(!rows.length){box.textContent='Chưa có ai – chơi một ván để lên bảng!';return}
    rows.forEach((r,i)=>{const d=document.createElement('div');d.className='lbr'+(r.id===LB.uid?' me':'');const a=document.createElement('span');a.textContent=i<3?['🥇','🥈','🥉'][i]:String(i+1);
      const n=document.createElement('b');n.textContent=String(r.n||'Ẩn danh').slice(0,16);const v=document.createElement('em');v.textContent=String(Number(r[lbTab])||0);d.append(a,n,v);box.appendChild(d)})},
    ()=>{clearTimeout(to);box.textContent='Lỗi tải bảng xếp hạng.'})}
$('lbnote').textContent='Điểm do trình duyệt tự báo – chỉ mang tính giải trí. Cần quyền Contributor trở lên để ghi tên lên bảng.';
