/* Kỹ năng đặc biệt của quân chủ lực – kích hoạt ở đòn kết liễu. Toàn bộ là hiệu ứng cộng sáng (additive), không thêm đèn để giữ hiệu năng. */
const SKILLS=(()=>{
  const glow=(geo,color,op=.9)=>{const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));sc.add(m);return m};
  const run=(m,d,fn,op=.9)=>anim(d,t=>{fn(t);m.material.opacity=op*(1-t*t)}).then(()=>{sc.remove(m);m.geometry.dispose();m.material.dispose()});
  const ring=(p,color,r,d)=>{const m=glow(new THREE.RingGeometry(.25,.4,48),color);m.rotation.x=-Math.PI/2;m.position.set(p.x,.04,p.z);run(m,d,t=>m.scale.setScalar(1+t*r))};
  const pillar=(p,color,h=4)=>{const m=glow(new THREE.CylinderGeometry(.3,.3,h,20,1,true),color);m.position.set(p.x,h/2,p.z);run(m,.6,t=>m.scale.set(1-t*.7,1,1-t*.7))};
  return{
    Q({g,u,tp}){const f=g.position.clone();f.y=.75;                                   // Kiếm khí trăng khuyết
      for(const rz of[0,Math.PI/2]){const m=glow(new THREE.RingGeometry(.4,.55,40,1,0,Math.PI),0x66e0ff);m.position.copy(f);m.lookAt(f.clone().add(u));m.rotateZ(rz);run(m,.55,t=>{m.position.addScaledVector(u,.08);m.scale.setScalar(1+t*1.5)})}
      pillar(tp,0x66e0ff);ring(tp,0x66e0ff,3,.6);snd(900,.4,'sine',.1);shake+=.15},
    K({g,tp}){ring(g.position,0xffc83d,6,.8);ring(tp,0xffc83d,5,.7);pillar(tp,0xfff2a0,6);   // Chấn động + sét đánh
      for(let i=0;i<3;i++){const pts=[];let x=tp.x+(Math.random()-.5)*.8,z=tp.z+(Math.random()-.5)*.8;for(let y=7;y>=0;y-=.9)pts.push(new THREE.Vector3(x+(Math.random()-.5)*.5,y,z+(Math.random()-.5)*.5));pts.push(new THREE.Vector3(tp.x,0,tp.z));
        const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xffffaa,transparent:true}));sc.add(l);run(l,.35,()=>{l.visible=Math.random()>.3},1)}
      burst(tp,0xffe066,30);snd(80,.6,'sawtooth',.2);shake+=.5},
    R({g,u,tp}){const mz=g.position.clone().addScaledVector(u,.9);mz.y=.55;                // Pháo kích: lửa nòng + cầu lửa nổ
      const a=glow(new THREE.SphereGeometry(.2,12,10),0xffee99);a.position.copy(mz);run(a,.25,t=>a.scale.setScalar(1+t*2));
      const b=glow(new THREE.SphereGeometry(.4,16,12),0xff7a1a);b.position.set(tp.x,.5,tp.z);run(b,.6,t=>b.scale.setScalar(1+t*2.4));
      const c=glow(new THREE.SphereGeometry(.2,12,10),0xffffff);c.position.copy(b.position);run(c,.35,t=>c.scale.setScalar(1+t*3));
      ring(tp,0xffa040,4,.6);burst(tp,0x555555,24);snd(70,.5,'sawtooth',.25);shake+=.6},
    boom({tp}){const b=glow(new THREE.SphereGeometry(.5,16,12),0xff7a1a);b.position.set(tp.x,.5,tp.z);run(b,.7,t=>b.scale.setScalar(1+t*3.2));
      const c=glow(new THREE.SphereGeometry(.25,12,10),0xffffff);c.position.copy(b.position);run(c,.4,t=>c.scale.setScalar(1+t*4));ring(tp,0xffa040,5,.7);burst(tp,0x555555,30);snd(60,.6,'sawtooth',.25);shake+=.7},
    B({g,tp}){ring(g.position,0xc9b27a,4,.7);ring(tp,0xc9b27a,5,.8);burst(tp,0x8a7a5a,26);snd(60,.5,'square',.2);shake+=.55},   // Voi giậm đất
    N({tp,fp}){const L=tp.distanceTo(fp),m=glow(new THREE.BoxGeometry(.1,.1,1),0xffffff);                                  // Xung phong: vệt tốc độ
      m.position.copy(fp).add(tp).multiplyScalar(.5);m.position.y=.7;m.scale.z=L;m.lookAt(tp.x,.7,tp.z);run(m,.4,()=>{});
      const s=glow(new THREE.RingGeometry(.1,.22,6),0xffe9a0);s.position.set(tp.x,.7,tp.z);s.lookAt(cam.position);run(s,.4,t=>s.scale.setScalar(1+t*5));
      burst(tp,0xffe9a0,22);snd(1200,.2,'square',.1);shake+=.3}};
})();
const skill=(k,c)=>SKILLS[k]&&SKILLS[k](c);
