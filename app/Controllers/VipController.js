/* VipController – bản MIỄN PHÍ (FREE=1 trong .env) mở khoá tất cả; đặt FREE=0 để bật lại bán VIP. Mục khoá vẫn xem trước được. */
const LOCK={th:['war','soldier','neon'],vr:['rpg'],lv:['3']},unlocked=()=>FREE||isVip();
function vipRefresh(){for(const id in LOCK)for(const o of $(id).options)if(LOCK[id].includes(o.value)){o.dataset.t=o.dataset.t||o.textContent;o.textContent=(unlocked()?'':'🔒 ')+o.dataset.t}
  $('vipbtn').textContent=isVip()?'👑 '+(LIC.info.n||'VIP'):'👑';$('vipbtn').style.display=$('vipbtn2').style.display=FREE||isVip()?'none':'';if($('modes'))modesRender();hud()}
const guard=()=>{for(const id in LOCK)if(LOCK[id].includes($(id).value)&&!unlocked()){openVip();return false}return true};
function openVip(){$('vip').style.display='flex';$('vmsg').textContent='';drawVipQr()}
async function vipActivate(){const p=await licActivate($('vkey').value);
  if(p){$('vmsg').textContent='✅ Kích hoạt thành công! Cảm ơn bạn đã ủng hộ.';vipRefresh();toast('Chào mừng VIP '+(p.n||''))}else $('vmsg').textContent='❌ Mã không hợp lệ hoặc đã hết hạn.'}
