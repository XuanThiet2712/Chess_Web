/* Chất lượng đồ hoạ: độ phân giải, độ nét bóng, mật độ hạt. Chế độ Tự động hạ mức khi FPS thấp. */
const QUAL={low:{pr:1,sh:1024,part:.35},mid:{pr:1.5,sh:2048,part:.7},high:{pr:2,sh:4096,part:1}};
let Q=QUAL.mid,qName='mid',qAuto=true,qFrames=0,qT0=performance.now();
function applyQuality(){Q=QUAL[qName];R.setPixelRatio(Math.min(devicePixelRatio,Q.pr));sun.shadow.mapSize.set(Q.sh,Q.sh);
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}fit()}
function setQuality(n){qAuto=n==='auto';qName=qAuto?'mid':n;applyQuality()}
function perfTick(){qFrames++;const n=performance.now();if(n-qT0<2500)return;const fps=qFrames*1000/(n-qT0);qFrames=0;qT0=n;
  if(qAuto&&fps<28&&qName!=='low'){qName=qName==='high'?'mid':'low';applyQuality()}}
