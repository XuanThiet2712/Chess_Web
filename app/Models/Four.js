/* Models/Four.js – Cờ 4 người (mỗi người một phe) trên bàn chữ thập 14×14. Ô = r*14+f (r: hàng từ dưới, f: cột từ trái).
   Quân: {t:'P|N|B|R|Q|K', c:0..3}. Không có chiếu/nhập thành: bắt được Vua thì phe đó bị loại (quân biến mất). Còn một phe là thắng; hết 300 nước thì tính điểm ăn quân. */
const N4=14,P4NAME=['Đỏ','Xanh dương','Vàng','Xanh lá'],P4HEX=[0xd8403c,0x3b78d8,0xe3b93a,0x3aa860],V4={P:1,N:3,B:3,R:5,Q:9,K:20},FWD4=[[1,0],[0,1],[-1,0],[0,-1]];
const ok4=(r,f)=>r>=0&&r<N4&&f>=0&&f<N4&&!((r<3||r>10)&&(f<3||f>10)),sqn4=i=>'abcdefghijklmn'[i%14]+((i/14|0)+1);
function start4(){const b=Array(196).fill(null),back='RNBQKBNR';
  for(let i=0;i<8;i++){const o=3+i;
    b[o]={t:back[i],c:0};b[14+o]={t:'P',c:0};                                  // Đỏ: đáy (hàng 0)
    b[o*14]={t:back[i],c:1};b[o*14+1]={t:'P',c:1};                              // Xanh dương: cột trái
    b[13*14+(13-o)]={t:back[i],c:2};b[12*14+(13-o)]={t:'P',c:2};                // Vàng: hàng trên
    b[(13-o)*14+13]={t:back[i],c:3};b[(13-o)*14+12]={t:'P',c:3}}                // Xanh lá: cột phải
  return{b,t:0,alive:[1,1,1,1],sc:[0,0,0,0],n:0}}
function gen4(s,c){const out=[],b=s.b,[dr,df]=FWD4[c];
  for(let i=0;i<196;i++){const p=b[i];if(!p||p.c!==c)continue;const r=i/14|0,f=i%14,k=p.t;
    const add=(rr,ff)=>{if(!ok4(rr,ff))return false;const j=rr*14+ff,q=b[j];if(q&&q.c===c)return false;out.push({f:i,t:j,cap:!!q});return !q};
    if(k==='P'){const dist=c===0?r:c===1?f:c===2?13-r:13-f,r1=r+dr,f1=f+df,pr=dist+1>=8;
      if(ok4(r1,f1)&&!b[r1*14+f1]){out.push({f:i,t:r1*14+f1,pr});if(dist===1){const r2=r1+dr,f2=f1+df;if(ok4(r2,f2)&&!b[r2*14+f2])out.push({f:i,t:r2*14+f2})}}
      for(const sd of[-1,1]){const rc=r1+(df?sd:0),fc=f1+(dr?sd:0);if(ok4(rc,fc)){const q=b[rc*14+fc];if(q&&q.c!==c)out.push({f:i,t:rc*14+fc,cap:true,pr})}}}
    else if(k==='N')for(const[a,d]of N)add(r+a,f+d);
    else if(k==='K')for(const[a,d]of[...D,...G])add(r+a,f+d);
    else{const ds=k==='R'?D:k==='B'?G:[...D,...G];for(const[a,d]of ds){let rr=r+a,ff=f+d;while(add(rr,ff)){rr+=a;ff+=d}}}}
  return out}
function next4(s,from){for(let k=1;k<=4;k++){const c=(from+k)%4;if(s.alive[c]&&gen4(s,c).length)return c}return from}
function make4(s,m){const b=s.b.slice(),p=b[m.f],v=b[m.t],alive=s.alive.slice(),sc=s.sc.slice();let elim=-1;
  b[m.f]=null;b[m.t]=m.pr?{t:'Q',c:p.c}:p;
  if(v){sc[p.c]+=V4[v.t];if(v.t==='K'){elim=v.c;alive[v.c]=0;for(let i=0;i<196;i++)if(b[i]&&b[i].c===v.c)b[i]=null}}
  const ns={b,alive,sc,n:s.n+1,t:s.t};ns.t=next4(ns,p.c);ns.elim=elim;return ns}
function result4(s){const al=[0,1,2,3].filter(c=>s.alive[c]);if(al.length<=1)return{w:al[0],t:'Phe cuối cùng còn Vua'};
  if(s.n>=300)return{w:al.sort((a,b)=>s.sc[b]-s.sc[a])[0],t:'Hết 300 nước – tính điểm ăn quân'};return null}
function attacked4(s,sq,c){for(let e=0;e<4;e++)if(e!==c&&s.alive[e]&&gen4(s,e).some(m=>m.t===sq))return true;return false}
function bot4(s,c){let best=null,bs=-1e9;for(const m of gen4(s,c)){const p=s.b[m.f],v=s.b[m.t];let x=Math.random()*.5;if(v)x+=V4[v.t]*1.2;if(m.pr)x+=8;
    const n=make4(s,m);if(!(v&&v.t==='K')&&n.alive[c]&&attacked4(n,m.t,c))x-=V4[p.t]*.9;if(p.t==='P')x+=.1;if(x>bs){bs=x;best=m}}return best}
const pack4=s=>({b:s.b.map(p=>p?p.t+p.c:'').join(','),t:s.t,alive:s.alive,sc:s.sc,n:s.n}),unpack4=x=>({b:x.b.split(',').map(z=>z?{t:z[0],c:+z[1]}:null),t:x.t,alive:x.alive,sc:x.sc,n:x.n});
