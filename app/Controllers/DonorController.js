/* DonorController – bảng vinh danh nhà hảo tâm: thống kê, top, danh sách gần đây; chủ game có form thêm/xoá. Mọi chữ của người khác chỉ gán bằng textContent. */
const vnd=v=>Number(v).toLocaleString('vi-VN')+'đ',el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function dwOpen(){$('donate').style.display='none';$('dw').style.display='flex';dwRender()}
function dwRender(){const st=donorStats(),sb=$('dws'),box=$('dwl');sb.innerHTML='';box.innerHTML='';
  for(const[v,l]of[[st.count,'lượt ủng hộ'],[st.people,'nhà hảo tâm'],[vnd(st.total),'tổng cộng']]){const d=el('div','stat');d.append(el('b','',v),el('small','',l));sb.appendChild(d)}
  if(!st.all.length){box.textContent='Chưa có ai – bạn có thể là người đầu tiên 💖';box.className='lbl empty'}
  else{box.className='lbl';box.appendChild(el('div','step','🏅 Top nhà hảo tâm'));
    st.top.slice(0,3).forEach((p,i)=>{const d=el('div','lbr me');d.append(el('span','',['🥇','🥈','🥉'][i]),el('b','',p.n.slice(0,20)),el('em','',vnd(p.a)));box.appendChild(d)});
    box.appendChild(el('div','step','🕒 Gần đây'));
    st.all.slice(0,30).forEach(x=>{const d=el('div','lbr dwr'),n=el('b','',`${tierOf(Number(x.a)||0)} ${String(x.n||'Ẩn danh').slice(0,20)}`);
      d.append(el('span','',x.t?new Date(x.t).toLocaleDateString('vi-VN'):''),n,el('em','',vnd(Number(x.a)||0)));
      if(x.m)d.appendChild(el('small','dwm',String(x.m).slice(0,80)));
      if(DN.owner&&!String(x.id).startsWith('s')){const b=el('button','','✕');b.title='Xoá';b.onclick=()=>LB.db.doc('donors/'+x.id).delete().catch(()=>{});d.appendChild(b)}box.appendChild(d)})}
  $('dwform').style.display=DN.owner?'flex':'none'}
async function dwAdd(){const n=$('dn1').value.trim().slice(0,20),a=Math.round(Number($('dn2').value)),m=$('dn3').value.trim().slice(0,80);
  if(!n||!(a>0))return toast('Nhập tên và số tiền hợp lệ');
  try{await LB.db.collection('donors').add({n,a,m,t:Date.now()});$('dn1').value=$('dn2').value=$('dn3').value='';toast('Đã thêm vào bảng vinh danh')}catch(e){toast('Không ghi được (cần quyền Editor/chủ game)')}}
