/* Bộ dựng dùng chung cho giao diện Chiến trường: cache hình học/vật liệu, khớp chi 2 đốt, cơ thể người chi tiết */
const WAR={};   // WAR.P/R/N/B/Q/K = hàm dựng từng quân (mỗi quân một file)
const WarKit=(()=>{
  const gc={},mc={},geo=(k,f)=>gc[k]||(gc[k]=f()),mat=(k,o)=>mc[k]||(mc[k]=new THREE.MeshStandardMaterial({roughness:.6,...o}));
  const G={cy:(a,b,h,s=14)=>geo(`cy${a},${b},${h},${s}`,()=>new THREE.CylinderGeometry(a,b,h,s)),
    sp:(r,s=16)=>geo(`sp${r},${s}`,()=>new THREE.SphereGeometry(r,s,Math.max(8,s*.7|0))),
    bx:(x,y,z)=>geo(`bx${x},${y},${z}`,()=>new THREE.BoxGeometry(x,y,z)),
    co:(r,h,s=12)=>geo(`co${r},${h},${s}`,()=>new THREE.ConeGeometry(r,h,s)),
    to:(r,t,s=24)=>geo(`to${r},${t},${s}`,()=>new THREE.TorusGeometry(r,t,8,s))};
  const MT={sk:mat('sk',{color:0xe3b48c,roughness:.7}),dk:mat('dk',{color:0x2b2118,roughness:.85}),lea:mat('lea',{color:0x4a3322,roughness:.8}),
    st:mat('st',{color:0xaab2bd,metalness:.85,roughness:.3}),gd:mat('gd',{color:0xffc83d,metalness:.9,roughness:.25}),el:mat('el',{color:0x7f7d86,roughness:.9}),
    iv:mat('iv',{color:0xf3ecd8}),hair:mat('hair',{color:0x2a1608,roughness:.9}),red:mat('red',{color:0x7a0f1c})};
  function create(ch){
    const c=col(ch),k=ch.toUpperCase(),m=mats[c].clone(),g=new THREE.Group(),body=new THREE.Group(),wp=new THREE.Group();g.add(body);body.add(wp);
    const K={c,k,m,body,wp,G,MT,mat,up:0,sh:null,atk:null,hh:.1,scale:1,limbs:[],
      cape:mat('cape'+c,{color:c==='w'?0x1b2f6e:0x5b0f16}),
      glow:mat('glow'+c,{color:c==='w'?0x66e0ff:0xff6a3a,emissive:c==='w'?0x1590cc:0xcc3300,roughness:.3})};
    K.A=(par,gm,mm,x,y,z,rx=0,rz=0)=>{const o=new THREE.Mesh(gm,mm);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=true;par.add(o);return o};
    K.P=(gm,mm,x,y,z,rx,rz)=>K.A(body,gm,mm,x,y+K.up,z,rx,rz);          // gắn lên thân (cộng độ cao K.up khi cưỡi)
    K.W=(gm,mm,x,y,z,rx)=>K.A(wp,gm,mm,x,y,z,rx);                        // gắn lên vũ khí (khớp wp)
    K.limb=(x,y,z,l1,l2,r,mm,p,foot)=>{                                    // chân 2 đốt: háng + gối (+ bàn chân)
      const h=new THREE.Group(),kn=new THREE.Group();h.position.set(x,y+K.up,z);kn.position.y=-l1;h.add(kn);
      K.A(h,G.cy(r,r*.85,l1),mm,0,-l1/2,0);K.A(kn,G.cy(r*.85,r*.7,l2),mm,0,-l2/2,0);K.A(kn,G.sp(r*.9,10),mm,0,0,0);
      if(foot)K.A(kn,G.bx(r*1.7,.05,r*3),MT.dk,0,-l2,-r*.5);
      body.add(h);K.limbs.push([h,p,0,kn]);return h};
    K.arm=(s,swing)=>{const h=new THREE.Group(),el=new THREE.Group();h.position.set(s*.23,.86+K.up,0);el.position.y=-.17;h.add(el);
      K.A(h,G.sp(.065,10),m,0,0,0);K.A(h,G.cy(.05,.042,.17),m,0,-.085,0);K.A(el,G.cy(.042,.036,.16),MT.sk,0,-.08,0);K.A(el,G.sp(.042,8),MT.sk,0,-.17,0);
      el.rotation.x=.5;body.add(h);if(swing)K.limbs.push([h,-1,0,null]);else h.rotation.x=.3;return h};
    K.human=(walk=1)=>{const{P}=K;                                          // người đầy đủ: chân, hông, ngực, cổ, đầu, mặt, 2 tay
      if(walk){K.limb(-.09,.5,0,.23,.23,.06,MT.dk,1,1);K.limb(.09,.5,0,.23,.23,.06,MT.dk,-1,1)}
      else for(const s of[-1,1]){P(G.cy(.06,.05,.3),MT.dk,s*.26,.46,-.06,0,s*.3);P(G.cy(.05,.045,.28),MT.dk,s*.3,.2,-.04);P(G.bx(.09,.05,.16),MT.dk,s*.3,.05,-.08)}
      P(G.cy(.17,.15,.1),MT.lea,0,.5,0);P(G.cy(.2,.16,.3),m,0,.72,0);P(G.cy(.165,.165,.06),MT.lea,0,.57,0);P(G.bx(.05,.04,.02),MT.gd,0,.57,-.17);
      P(G.cy(.04,.05,.07),MT.sk,0,.9,0);P(G.sp(.115),MT.sk,0,1.0,0).scale.set(1,1.1,1);P(G.co(.018,.05,6),MT.sk,0,.99,-.12,-Math.PI/2);
      for(const s of[-1,1]){P(G.sp(.016,6),MT.dk,s*.045,1.02,-.1);P(G.sp(.025,6),MT.sk,s*.115,1.0,0);P(G.sp(.07,10),m,s*.22,.86,0)}
      P(G.bx(.04,.008,.01),MT.dk,0,.96,-.11);K.arm(-1,1);K.arm(1,0);wp.position.set(.27,.58+K.up,-.12)};
    K.done=()=>{body.scale.setScalar(K.scale);const base=c==='b'?Math.PI:0;g.rotation.y=base;
      g.userData={body,mat:m,ch,base,wp,sh:K.sh,limbs:K.limbs,hh:K.hh,atk:K.atk};return g};
    return K}
  return{create,G,MT,mat}})();
