/* Solo RPG: máu / công / khiên + thẻ bài ngẫu nhiên. Ăn quân = giao đấu, chưa chết thì đối thủ trụ lại. */
const BASE={P:[6,2],N:[10,4],B:[10,4],R:[14,5],Q:[18,7],K:[22,3]},NAME={P:'Tốt',N:'Mã',B:'Tượng',R:'Xe',Q:'Hậu',K:'Vua'};
const CARDS={rage:['⚔️','Cuồng nộ','+3 công'],heal:['💚','Hồi máu','+6 máu'],shield:['🛡️','Khiên','chặn 1 đòn'],crit:['🎯','Chí mạng','đòn sau ×2'],fire:['🔥','Hỏa cầu','-4 máu 1 quân địch']};
let ST={},HAND={w:[],b:[]};const RPG=()=>VAR==='rpg';
const fill=(g,s)=>{const r=Math.max(0,s.hp/s.max),f=g.userData.fill;f.scale.x=Math.max(.001,r);f.position.x=-.33*(1-r);f.material.color.setHex(r>.5?0x44dd66:r>.25?0xffc233:0xff4444)};
const refresh=()=>{for(const q in PM)if(ST[q]&&PM[q].userData.fill)fill(PM[q],ST[q])};
function bar(g,q){const b=new THREE.Group(),mk=(w,h,c,o)=>{const x=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,depthTest:false}));x.renderOrder=o;return x};
 const f=mk(.66,.05,0x44dd66,11);f.position.z=.001;b.add(mk(.7,.09,0x111111,10),f);b.position.y=1.65;g.add(b);g.userData.bar=b;g.userData.fill=f;fill(g,ST[q])}
function rebar(){if(RPG())for(const q in PM)if(ST[q])bar(PM[q],q)}
function rpgInit(){ST={};HAND={w:[],b:[]};$('info').style.display='none';
 if(RPG()){S.b.forEach((p,q)=>{if(p){const[h,a]=BASE[p.toUpperCase()];ST[q]={hp:h,max:h,atk:a,sh:0,crit:0}}});rebar();rpgTurn()}hand()}
function hand(){const el=$('cards');if(!RPG()){el.style.display='none';return}const t=mode==='local'?S.t:me;el.style.display='flex';el.innerHTML='';
 (HAND[t]||[]).forEach((id,i)=>{const c=CARDS[id],d=document.createElement('div');d.className='card';d.innerHTML=`<b>${c[0]}</b>${c[1]}<br><small>${c[2]}</small>`;d.onclick=()=>useCard(i,t);el.appendChild(d)})}
function rpgTurn(){if(!RPG()||over)return;const h=HAND[S.t];if(h.length<3)h.push(Object.keys(CARDS)[Math.random()*5|0]);hand()}
function info(){const el=$('info'),s=RPG()&&sel>=0&&ST[sel];if(!s){el.style.display='none';return}
 el.style.display='block';el.innerHTML=`<b>${NAME[S.b[sel].toUpperCase()]}</b> ❤ ${s.hp}/${s.max} · ⚔ ${s.atk}${s.sh?' · 🛡️':''}${s.crit?' · 🎯':''}`}
function flt(t,q,c='#ff6b5a'){if(!PM[q])return;const v=PM[q].position.clone();v.y=1.5;v.project(cam);const d=document.createElement('div');d.className='flt';d.textContent=t;
 d.style.left=(v.x+1)/2*innerWidth+'px';d.style.top=(1-v.y)/2*innerHeight+'px';d.style.color=c;document.body.appendChild(d);setTimeout(()=>d.remove(),1200)}
const apply=(id,s)=>{if(id==='rage')s.atk+=3;if(id==='heal')s.hp=Math.min(s.max,s.hp+6);if(id==='shield')s.sh=1;if(id==='crit')s.crit=1};
function moveSt(m){if(!RPG())return;const w=col(S.b[m.f])==='w';if(m.ep)delete ST[m.t+(w?-8:8)];ST[m.t]=ST[m.f];delete ST[m.f];
 if(m.pr){const[h,a]=BASE[m.pr];ST[m.t]={hp:h,max:h,atk:a,sh:0,crit:0}}const g=PM[m.t];if(g&&!g.userData.bar)bar(g,m.t);refresh()}
async function duel(m){if(!RPG()||!m.cap)return 0;const w=col(S.b[m.f])==='w',vs=m.ep?m.t+(w?-8:8):m.t,A=ST[m.f],B=ST[vs];
 let d=A.atk+(Math.random()*3|0),tx='';if(A.crit){d*=2;A.crit=0;tx=' CHÍ MẠNG!'}if(B.sh){B.sh=0;d=0;tx=' 🛡️ chặn!'}B.hp-=d;
 if(B.hp<=0){flt(`-${d}${tx}`,vs);return 0}
 await play(m,1);fill(PM[vs],B);flt(`-${d}${tx}`,vs);return 1}
async function killAt(q){const v=PM[q];burst(v.position,0xff6622,24);if(gore())splat(v.position,.5);await anim(.8,t=>{v.userData.body.rotation.x=1.55*Math.min(1,t*t*1.6)});await anim(.4,t=>{v.position.y=-.3*t;v.scale.setScalar(1-t)});
 sc.remove(v);delete PM[q];delete ST[q];S.b[q]=null;paint()}
async function useCard(i,t){if(busy||over||!(mode==='local'||S.t===me))return;const id=HAND[t][i];
 if(id==='fire'){busy=true;HAND[t].splice(i,1);hand();const e=Object.keys(ST).filter(q=>col(S.b[q])!==t),q=e[Math.random()*e.length|0],B=ST[q];
  burst(PM[q].position,0xff6622,26);snd(120,.4,'sawtooth',.15);shake=.3;
  if(B.sh){B.sh=0;flt('🛡️ chặn!',q,'#7cf')}else{B.hp-=4;flt('-4 🔥',q)}
  if(B.hp<=0)await killAt(q);else fill(PM[q],B);busy=false;updateStatus();return}
 if(sel<0||!ST[sel]||col(S.b[sel])!==t){$('st').textContent='Chọn một quân của bạn trước, rồi bấm thẻ';return}
 apply(id,ST[sel]);HAND[t].splice(i,1);hand();refresh();paint();flt(CARDS[id][1],sel,'#8f8');snd(800,.15,'sine',.1)}
function rpgAI(){if(!RPG())return;const t=S.t,h=HAND[t],q=Object.keys(ST).filter(q=>col(S.b[q])===t),i=h.findIndex(c=>c!=='fire');
 if(i<0||!q.length||Math.random()<.35)return;apply(h.splice(i,1)[0],ST[q[Math.random()*q.length|0]]);refresh()}
