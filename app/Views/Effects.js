/* ===== HIỆU ỨNG ===== */
const ease=t=>t*t*(3-2*t);
const anim=(d,fn)=>new Promise(r=>{const t0=performance.now();(function s(){const t=Math.min(1,(performance.now()-t0)/(d*1000));fn(t);t<1?requestAnimationFrame(s):r()})()});
const wait=d=>anim(d,()=>{});
const hop=(g,to,d,h)=>{const f=g.position.clone(),Lm=g.userData.limbs||[];return anim(d,t=>{const e=ease(t);g.position.lerpVectors(f,to,e);g.position.y=Math.sin(Math.PI*e)*h;
 for(const[n,p,s,kn]of Lm){const ph=Math.sin(e*Math.PI*6);n.rotation.x=t>=1?0:s?-e*12.566:ph*.7*p;if(kn)kn.rotation.x=t>=1?0:-Math.abs(ph)*.9}})};   // chân/bánh xe chuyển động khi di chuyển
const decals=[],gore=()=>theme==='war'&&$('gore').checked;
function splat(p,r){const d=new THREE.Mesh(new THREE.CircleGeometry(r,20),new THREE.MeshBasicMaterial({color:0x6e0a10,transparent:true,opacity:.8,depthWrite:false}));d.rotation.x=-Math.PI/2;d.position.set(p.x+(Math.random()-.5)*.3,.012+decals.length*1e-4,p.z+(Math.random()-.5)*.3);d.scale.setScalar(.01);sc.add(d);decals.push(d);anim(.7,t=>d.scale.setScalar(.01+ease(t)))}
const parts=[];let shake=0,ac;
const PG=new THREE.SphereGeometry(.045,6,6),PMt={};   // hình học + vật liệu hạt dùng chung
function burst(p,color,n=18){for(let i=0;i<n*Q.part;i++){const cc=i%3?color:0xffd36b,m=new THREE.Mesh(PG,PMt[cc]||(PMt[cc]=new THREE.MeshBasicMaterial({color:cc})));m.position.copy(p);m.position.y+=.5;m.v=new THREE.Vector3((Math.random()-.5)*3,Math.random()*3+1,(Math.random()-.5)*3);m.life=1;sc.add(m);parts.push(m)}}
function snd(f,d,ty='square',v=.08){if(MUTE)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=ty;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(Math.max(30,f/3),n+d);g.gain.setValueAtTime(Math.max(.0001,v*SET.vol),n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(n+d)}catch(e){}}
const ATK={P:[1.5,.6],N:[2.4,0],B:[1.1,0],R:[1.6,0],Q:[1.7,0],K:[2.4,0]};  // [góc vung vũ khí, độ đâm tới]
function impact(v,u,i){if(gore()){burst(v.position,0x9a0710,34);splat(v.position,.16+i*.14)}const vp=v.position.clone(),mt=v.userData.mat,bd=v.userData.body,e0=mt.emissive.clone();burst(v.position,0xff5522,16+i*10);snd(200,.22,'sawtooth',.16);snd(1000,.1,'square',.08);shake=.22+.18*i;
 anim(.35,t=>{const s=Math.sin(Math.PI*t);v.position.copy(vp).addScaledVector(u,.22*s);bd.rotation.x=.5*s;mt.emissive.setRGB(e0.r+.9*(1-t),e0.g+.1*(1-t),e0.b)}).then(()=>{bd.rotation.x=0;v.position.copy(vp);mt.emissive.copy(e0)})}
async function play(m,surv){if(m.duck||m.drop)return playSpecial(m);const g=PM[m.f],U=g.userData,ch=U.ch,k=ch.toUpperCase(),w=col(ch)==='w',tp=pos(m.t),fp=pos(m.f),kn=k==='N';
 const vs=m.ep?m.t+(w?-8:8):m.t,v=m.cap?PM[vs]:null,wp=U.wp||new THREE.Object3D(),sh=U.sh||new THREE.Object3D();let rk=null;
 if(m.cs){const h=m.f&~7;rk=[PM[h+(m.cs>0?7:0)],h+(m.cs>0?7:0),h+(m.cs>0?5:3)]}
 if(v){const u=tp.clone().sub(fp),dist=u.length();u.normalize();
  if(dist>1.5)await hop(g,tp.clone().sub(u.clone().multiplyScalar(1.05)),.45,U.hh??(kn?1:.35));
  const ap=g.position.clone(),[ra,th]=U.atk||ATK[k],wz=wp.position.z;
  g.rotation.y=Math.atan2(-u.x,-u.z);v.rotation.y=Math.atan2(u.x,u.z);await wait(.2);
  for(let i=0;i<(surv?1:2);i++){let hit=0;
   await anim(.5,t=>{const f=t<.3?-.4*(t/.3):t<.55?-.4+(.4+ra)*((t-.3)/.25):ra*(1-(t-.55)/.45),s=Math.sin(Math.PI*Math.min(1,Math.max(0,(t-.25)/.5)));
    wp.rotation.x=-f;if(th)wp.position.z=wz-th*Math.max(0,f)/ra;sh.position.z=-.18-.35*s;   // vung/đâm vũ khí, húc khiên
    g.position.copy(ap).addScaledVector(u,.45*s);U.body.rotation.x=-.4*s;
    if(t>.5&&!hit){hit=1;impact(v,u,i);if(i===(surv?0:1))skill(k,{g,v,u,tp,fp})}})}
  wp.rotation.x=0;wp.position.z=wz;sh.position.z=-.18;U.body.rotation.x=0;await wait(.15);
  if(surv){g.rotation.y=U.base;await hop(g,fp,.4,.2);return}                                 // đối thủ còn sống: lùi về
  if(gore())splat(v.position,.55);await anim(.8,t=>{v.userData.body.rotation.x=1.55*Math.min(1,t*t*1.6)});await wait(.4);     // ngã ngửa như người thật
  await anim(.5,t=>{v.position.y=-.3*t;v.scale.setScalar(1-t)});
  sc.remove(v);burst(tp,0xaaaaaa,10);g.rotation.y=U.base;await hop(g,tp,.35,.15)}
 else await Promise.all([hop(g,tp,.5,U.hh??(kn?1:.25)),rk&&hop(rk[0],pos(rk[2]),.5,.3)]);
 snd(320,.1,'sine',.1);
 delete PM[m.f];if(v)delete PM[vs];PM[m.t]=g;if(rk){delete PM[rk[1]];PM[rk[2]]=rk[0]}
 if(m.pr){sc.remove(g);const q=mk(w?m.pr:m.pr.toLowerCase());q.position.copy(tp);sc.add(q);PM[m.t]=q;burst(tp,0xffd36b,24);snd(700,.3,'sine',.12);await anim(.4,t=>q.scale.setScalar(.3+.7*ease(t)))}
 if(m.cap&&K()==='atomic')await explodeVis(m,tp)}

/* Nước đi đặc biệt: thả quân (Crazyhouse) và đặt/di chuyển Vịt (Duck Chess) */
async function playSpecial(m){const tp=pos(m.t);
 if(m.duck){let g=m.f>=0?PM[m.f]:null;
  if(!g){g=mkDuck();g.position.set(tp.x,5,tp.z);sc.add(g);await anim(.5,t=>{g.position.y=5*(1-ease(t))});burst(tp,0xffd93b,16);snd(500,.15,'square',.1);PM[m.t]=g;return}
  await hop(g,tp,.5,.5);delete PM[m.f];PM[m.t]=g;snd(600,.1,'square',.08);return}
 const g=mk(S.t==='w'?m.drop:m.drop.toLowerCase());g.position.set(tp.x,4,tp.z);sc.add(g);PM[m.t]=g;
 await anim(.55,t=>{g.position.y=4*(1-ease(t))});burst(tp,0xffd36b,22);snd(220,.2,'sine',.15);shake=.15}
/* Atomic: vụ nổ xoá quân (trừ Tốt) quanh ô ăn và cả quân vừa ăn */
async function explodeVis(m,tp){const sq=[m.t],r=m.t>>3,f=m.t&7;
 for(let dr=-1;dr<=1;dr++)for(let df=-1;df<=1;df++){if(!dr&&!df)continue;const rr=r+dr,ff=f+df;if(rr<0||rr>7||ff<0||ff>7)continue;const q=rr*8+ff,p=S.b[q];if(q!==m.f&&p&&p!=='D'&&p.toUpperCase()!=='P')sq.push(q)}
 skill('boom',{tp});await wait(.15);await anim(.45,t=>{for(const q of sq)if(PM[q])PM[q].scale.setScalar(Math.max(.01,1-t))});
 for(const q of sq)if(PM[q]){burst(pos(q),0xff6622,10);sc.remove(PM[q]);delete PM[q]}}
