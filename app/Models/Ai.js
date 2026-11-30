/* Models/Ai.js – máy đánh cờ: negamax + cắt tỉa alpha-beta + sắp xếp nước ăn quân; đánh giá = vật chất + vị trí. Mức 1/2/3 = độ sâu 1/2/3. */
const LEVEL=()=>+$('lv').value||2;
const PV={P:100,N:320,B:330,R:500,Q:900,K:0};
function evalPos(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const k=p.toUpperCase(),w=p===k,r=i>>3,f=i&7,cen=3.5-Math.max(Math.abs(f-3.5),Math.abs(r-3.5));let x=PV[k]||0;
  if(k==='N'||k==='B')x+=cen*8;else if(k==='P')x+=(w?r:7-r)*6+cen*2;else if(k==='Q')x+=cen*2;v+=w?x:-x}return s.t==='w'?v:-v}
const order=(s,m)=>(m.cap?10*PV[(s.b[m.t]||'P').toUpperCase()]-PV[s.b[m.f].toUpperCase()]:0)+(m.pr==='Q'?800:0);
function negamax(s,d,a,b){const L=legal(s);if(!L.length)return chk(s)?-99999-d:0;if(!d)return evalPos(s);
  L.sort((x,y)=>order(s,y)-order(s,x));for(const m of L){const v=-negamax(make(s,m),d-1,-b,-a);if(v>a){a=v;if(a>=b)break}}return a}
function aiBest(s,lv){const L=legal(s);L.sort((x,y)=>order(s,y)-order(s,x));let best=L[0],bv=-1e9;
  for(const m of L){const v=-negamax(make(s,m),lv-1,-1e9,1e9)+Math.random()*(lv===1?60:lv===2?8:1);if(v>bv){bv=v;best=m}}return best}
const SEARCH=['classic','chess960','koth','threecheck','skirmish','pawns','horde'];   // chế độ dùng được tìm kiếm negamax
function aiGreedy(L){let best=null,bs=-1e9;const opp=S.t==='w'?'b':'w',k=K();            // các chế độ còn lại: chấm điểm 1 nước
  for(const m of L){let s=Math.random()*.6;
    if(!m.duck){const p=m.drop||S.b[m.f].toUpperCase(),n=makeV(S,m);
      if(m.cap){const cv=V[(S.b[m.t]||'p').toUpperCase()]||0;s+=(k==='anti'?-cv:cv)*1.2}if(m.pr==='Q')s+=8;if(m.drop)s+=.3;
      if(k!=='anti'&&n.b[m.t]&&att(n.b,m.t,opp))s-=(V[p]||0)*.9;
      if(k==='racing'&&p==='K'&&(m.t>>3)>(m.f>>3))s+=3;
      if(['atomic','duck','fog','rpg'].includes(k)&&!n.b.includes(opp==='w'?'K':'k'))s+=100}
    if(s>bs){bs=s;best=m}}return best}
