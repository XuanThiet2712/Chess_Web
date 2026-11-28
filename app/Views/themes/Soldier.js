/* Giao diện "Chiến binh": nhân vật hình người, vũ khí gắn trên khớp tay (wp) để vung/đâm khi chiến đấu */
THEMES.soldier=function(ch){
  const c=col(ch),k=ch.toUpperCase(),m=mats[c].clone(),g=new THREE.Group(),body=new THREE.Group(),wp=new THREE.Group();g.add(body);body.add(wp);
  const M=o=>new THREE.MeshStandardMaterial(o),sk=M({color:0xe3b48c,roughness:.7}),dk=M({color:0x3a2a1c,roughness:.8}),bk=M({color:0x111111}),
    mt=M({color:0xc4cad3,metalness:.8,roughness:.3}),gd=M({color:0xffc83d,metalness:.9,roughness:.25}),gem=M({color:0x66ccff,emissive:0x2266aa});
  let up=0,sh=null;
  const Cy=(a,b,h)=>new THREE.CylinderGeometry(a,b,h,12),Sp=r=>new THREE.SphereGeometry(r,14,10),Bx=(x,y,z)=>new THREE.BoxGeometry(x,y,z),Co=(r,h)=>new THREE.ConeGeometry(r,h,12);
  const P=(geo,mm,x,y,z,rx=0,rz=0)=>{const o=new THREE.Mesh(geo,mm);o.position.set(x,y+up,z);o.rotation.set(rx,0,rz);o.castShadow=true;body.add(o);return o};
  const W=(geo,mm,y)=>{const o=new THREE.Mesh(geo,mm);o.position.y=y;o.castShadow=true;wp.add(o);return o};   // vũ khí, gốc tại bàn tay
  P(Cy(.32,.35,.06),dk,0,.03,0);
  if(k==='N'){P(Sp(1),m,0,.5,0).scale.set(.25,.25,.5);P(Bx(.16,.4,.2),m,0,.75,-.4,.5);P(Bx(.14,.14,.3),m,0,.95,-.55,.3);
    for(const x of[-.1,.1])for(const z of[-.25,.25])P(Cy(.03,.04,.4),dk,x,.25,z);up=.3}
  else if(k==='B'||k==='Q')P(Co(.28,.6),m,0,.36,0);
  else for(const x of[-.09,.09]){P(Cy(.065,.075,.4),dk,x,.26,0);P(Sp(.07),dk,x,.05,-.03)}
  P(Cy(.17,.21,.4),m,0,.62,0);P(Cy(.19,.19,.04),dk,0,.5,0);
  for(const x of[-.26,.26]){P(Cy(.05,.05,.36),m,x,.62,0,0,x>0?-.25:.25);P(Sp(.05),sk,x*1.2,.43,0)}
  P(Sp(.13),sk,0,.93,0);for(const x of[-.05,.05])P(Sp(.018),bk,x,.95,-.12);
  wp.position.set(.34,.62+up,-.05);
  if(k==='P'){W(Cy(.014,.014,1.1),dk,.13);W(Co(.04,.14),mt,.75);P(Sp(.14),mt,0,.99,0).scale.y=.7}                 // lính giáo
  if(k==='N'){W(Bx(.04,.7,.012),mt,.4);W(Bx(.18,.03,.03),gd,.05);P(Sp(.14),mt,0,1.0,0).scale.y=.7}                // kỵ sĩ kiếm
  if(k==='B'){W(Cy(.014,.014,1.2),dk,.18);W(Sp(.06),gem,.82);P(Co(.15,.4),m,0,1.15,0)}                            // pháp sư
  if(k==='R'){W(Cy(.02,.02,.5),dk,.1);W(Sp(.1),mt,.4);sh=P(Bx(.4,.5,.06),mt,-.28,.62,-.18);P(Cy(.17,.17,.2),mt,0,1.07,0)} // khiên + chùy
  if(k==='Q'){W(Cy(.014,.014,1),dk,.1);W(Sp(.07),gd,.65);P(new THREE.TorusGeometry(.12,.03,8,14),gd,0,1.08,0,Math.PI/2)}
  if(k==='K'){W(Bx(.05,.9,.012),mt,.35);W(Bx(.22,.04,.04),gd,0);P(new THREE.TorusGeometry(.13,.035,8,14),gd,0,1.08,0,Math.PI/2);P(Bx(.4,.6,.05),M({color:0x7a1020}),0,.55,.2)}
  body.scale.setScalar({P:.85,K:1.12,Q:1.05}[k]||1);
  const base=c==='b'?Math.PI:0;g.rotation.y=base;g.userData={body,mat:m,ch,base,wp,sh};return g};
