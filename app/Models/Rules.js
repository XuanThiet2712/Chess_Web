/* ===== LUẬT CỜ ĐẦY ĐỦ ===== */
const init=()=>{const b=Array(64).fill(null),o='RNBQKBNR';for(let f=0;f<8;f++){b[f]=o[f];b[8+f]='P';b[48+f]='p';b[56+f]=o[f].toLowerCase()}return{b,t:'w',c:'KQkq',ep:-1}};
function att(b,s,by){const r=s>>3,f=s&7,w=by==='w';
 const at=(rr,ff,ch)=>rr>=0&&rr<8&&ff>=0&&ff<8&&b[rr*8+ff]===(w?ch:ch.toLowerCase());
 const pr=w?r-1:r+1;if(at(pr,f-1,'P')||at(pr,f+1,'P'))return true;
 for(const[d,e]of N)if(at(r+d,f+e,'N'))return true;
 for(const[d,e]of[...D,...G])if(at(r+d,f+e,'K'))return true;
 for(const[ds,ps]of[[D,'RQ'],[G,'BQ']])for(const[d,e]of ds){let rr=r+d,ff=f+e;while(rr>=0&&rr<8&&ff>=0&&ff<8){const p=b[rr*8+ff];if(p){if((w?ps:ps.toLowerCase()).includes(p))return true;break}rr+=d;ff+=e}}
 return false}
function gen(s){const{b,t}=s,out=[],w=t==='w';
 for(let i=0;i<64;i++){const p=b[i];if(!p||col(p)!==t)continue;const k=p.toUpperCase(),r=i>>3,f=i&7;
  const pp=m=>{if(m.pr)for(const x of'QRBN')out.push({...m,pr:x});else out.push(m)},add=(rr,ff)=>{if(rr<0||rr>7||ff<0||ff>7)return false;const j=rr*8+ff,q=b[j];if(q==='D')return false;if(q&&col(q)===t)return false;out.push({f:i,t:j,cap:!!q});return !q};
  if(k==='P'){const d=w?1:-1,r2=r+d,pe=w?7:0;
   if(r2>=0&&r2<8){if(!b[r2*8+f]){pp({f:i,t:r2*8+f,pr:r2===pe});if((r===(w?1:6)||(s.hz&&w&&r===0))&&!b[(r+2*d)*8+f])out.push({f:i,t:(r+2*d)*8+f})}
    for(const e of[-1,1]){const ff=f+e;if(ff<0||ff>7)continue;const j=r2*8+ff,q=b[j];if(q&&q!=='D'&&col(q)!==t)pp({f:i,t:j,cap:true,pr:r2===pe});else if(j===s.ep)out.push({f:i,t:j,cap:true,ep:true})}}}
  else if(k==='N')for(const[d,e]of N)add(r+d,f+e);
  else if(k==='K'){for(const[d,e]of[...D,...G])add(r+d,f+e);
   const h=w?0:56,o=w?'b':'w',R=w?'R':'r';
   if(i===h+4&&!att(b,i,o)){
    if(s.c.includes(w?'K':'k')&&!b[h+5]&&!b[h+6]&&b[h+7]===R&&!att(b,h+5,o)&&!att(b,h+6,o))out.push({f:i,t:h+6,cs:1});
    if(s.c.includes(w?'Q':'q')&&!b[h+3]&&!b[h+2]&&!b[h+1]&&b[h]===R&&!att(b,h+3,o)&&!att(b,h+2,o))out.push({f:i,t:h+2,cs:-1})}}
  else{const ds=k==='R'?D:k==='B'?G:[...D,...G];for(const[d,e]of ds){let rr=r+d,ff=f+e;while(add(rr,ff)){rr+=d;ff+=e}}}}
 return out}
function make(s,m){const b=s.b.slice(),p=b[m.f],w=col(p)==='w';let c=s.c,ep=-1;
 if(m.ep)b[m.t+(w?-8:8)]=null;
 b[m.t]=m.pr?(w?m.pr:m.pr.toLowerCase()):p;b[m.f]=null;
 if(m.cs){const h=m.f&~7;if(m.cs>0){b[h+5]=b[h+7];b[h+7]=null}else{b[h+3]=b[h];b[h]=null}}
 if(p.toUpperCase()==='P'&&Math.abs(m.t-m.f)===16)ep=(m.t+m.f)/2;
 const rm=x=>{c=c.replace(x,'')};if(p==='K'){rm('K');rm('Q')}if(p==='k'){rm('k');rm('q')}
 for(const[q,x]of[[0,'Q'],[7,'K'],[56,'q'],[63,'k']])if(m.f===q||m.t===q)rm(x);
 return{...s,b,t:w?'b':'w',c,ep}}
const chk=(s,t=s.t)=>{const k=s.b.indexOf(t==='w'?'K':'k');return k>=0&&att(s.b,k,t==='w'?'b':'w')};
const legal=s=>gen(s).filter(m=>!chk(make(s,m),s.t));
const sqn=q=>'abcdefgh'[q&7]+((q>>3)+1);
