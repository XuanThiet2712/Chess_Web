/* Models/Donors.js – danh sách nhà hảo tâm: TĨNH (config/donors.json, nhúng lúc build – dùng được ở mọi nơi) + ĐỘNG (db `donors`: chủ/biên tập viên ghi, ai đăng nhập cũng đọc).
   Game không thể tự biết ai đã chuyển khoản; chủ game xác nhận tiền rồi mới thêm tên vào danh sách. */
const DN={live:[],owner:false};
const donorsAll=()=>[...DONORS_STATIC.map((d,i)=>({id:'s'+i,...d})),...DN.live].sort((a,b)=>(b.t||0)-(a.t||0));
const tierOf=a=>a>=1e6?'💎':a>=5e5?'🥇':a>=2e5?'🥈':a>=5e4?'🥉':'💖';
function donorStats(){const all=donorsAll(),by={};let total=0;
  for(const d of all){const a=Math.max(0,Number(d.a)||0);total+=a;const k=String(d.n||'Ẩn danh').trim().toLowerCase();by[k]=by[k]||{n:String(d.n||'Ẩn danh'),a:0,c:0};by[k].a+=a;by[k].c++}
  return{all,total,count:all.length,people:Object.keys(by).length,top:Object.values(by).sort((x,y)=>y.a-x.a)}}
async function donorsInit(){try{if(!LB.db)return;const u=await window.claude.use('user');DN.owner=u?await u.canEdit():false;
  LB.db.collection('donors').orderBy('t','desc').limit(300).onSnapshot(s=>{DN.live=s.docs.map(d=>({id:d.id,...d.data()}));if($('dw').style.display==='flex')dwRender()},()=>{})}catch(e){}}
