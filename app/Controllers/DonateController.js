/* DonateController – tạo payload VietQR (chuẩn EMV, CRC16) từ DONATE rồi vẽ mã QR bằng qrcodejs. Dùng cho Ủng hộ và mua VIP (có sẵn số tiền + nội dung). */
const tlv=(i,v)=>i+String(v.length).padStart(2,'0')+v;
const crc16=s=>{let c=0xFFFF;for(const ch of s){c^=ch.charCodeAt(0)<<8;for(let i=0;i<8;i++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')};
function vietqr(amount,note){const D=DONATE;let s=tlv('00','01')+tlv('01',amount?'12':'11')+tlv('38',tlv('00','A000000727')+tlv('01',tlv('00',D.bin)+tlv('01',D.acc))+tlv('02','QRIBFTTA'))+tlv('53','704');
  if(amount)s+=tlv('54',String(amount));s+=tlv('58','VN');if(note)s+=tlv('62',tlv('08',note.slice(0,25)));s+='6304';return s+crc16(s)}
function qrInto(el,text){el.innerHTML='';if(!text||!window.QRCode)return false;new QRCode(el,{text,width:220,height:220,colorDark:'#000000',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});return true}
const hasBank=()=>DONATE.bin&&DONATE.acc;
function openDonate(){const ok=qrInto($('qr'),hasBank()?vietqr(0,DONATE.note):DONATE.link);
  $('dn').textContent=ok?(DONATE.name?DONATE.name+' · ':'')+'Quét bằng app ngân hàng hoặc ví điện tử':'Mã nhận donate chưa được cài đặt (điền trong .env).';$('donate').style.display='flex'}
function drawVipQr(){const price=VIP.price,ok=hasBank()&&qrInto($('vqr'),vietqr(price,'VIP '+PF.d.name.replace(/[^\w ]/g,'')));
  $('vqr').style.display=ok?'':'none';$('vprice').textContent=(price?price.toLocaleString('vi-VN')+'đ · mua một lần':'Liên hệ chủ game để mua')+(ok?' – quét mã, rồi gửi ảnh chuyển khoản để nhận mã kích hoạt.':'')}
