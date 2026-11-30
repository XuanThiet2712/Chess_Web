/* Models/Leaderboard.js – bảng xếp hạng toàn cầu qua capability `db`: mỗi người chỉ ghi được dòng của mình (lb/<id>), ai cũng đọc được.
   Điểm do trình duyệt tự báo nên chỉ mang tính giải trí – không dùng cho giải thưởng. Không có `db` (chưa đăng nhập) thì ẩn, điểm vẫn lưu trên máy. */
const LB={db:null,uid:null,unsub:null,ok:false};let lbTimer=null;
async function lbInit(){try{if(!window.claude)return;LB.db=await window.claude.use('db');const u=await window.claude.use('user');LB.uid=u?await u.id():null;LB.ok=!!(LB.db&&LB.uid)}catch(e){}}
function lbPost(){clearTimeout(lbTimer);lbTimer=setTimeout(async()=>{if(!LB.ok)return;const p=PF.d;
  try{await LB.db.doc('lb/'+LB.uid).set({n:p.name.slice(0,16),r:p.rating,w:p.w,l:p.l,d:p.dr,b:p.best,z:p.pz.length,t:Date.now()});LB.err=null}catch(e){LB.err=e&&e.code||'lỗi'}},800)}
function lbWatch(field,cb,err){if(LB.unsub){LB.unsub();LB.unsub=null}if(!LB.db)return;
  LB.unsub=LB.db.collection('lb').orderBy(field,'desc').limit(50).onSnapshot(s=>cb(s.docs.map(d=>({id:d.id,...d.data()}))),e=>err&&err(e))}
