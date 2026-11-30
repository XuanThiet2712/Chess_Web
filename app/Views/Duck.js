/* Views/Duck.js – con Vịt của Duck Chess (dùng chung mọi giao diện) */
function mkDuck(){const g=new THREE.Group(),body=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0xffd93b,roughness:.5}),o=new THREE.MeshStandardMaterial({color:0xff8a1f}),bk=new THREE.MeshBasicMaterial({color:0x111111});
  const A=(geo,mm,x,y,z)=>{const q=new THREE.Mesh(geo,mm);q.position.set(x,y,z);q.castShadow=true;body.add(q);return q};
  A(new THREE.SphereGeometry(.32,18,14),m,0,.34,0).scale.set(1,.85,1.2);A(new THREE.SphereGeometry(.2,16,12),m,0,.72,-.18);A(new THREE.ConeGeometry(.09,.2,10),o,0,.7,-.42).rotation.x=-Math.PI/2;
  for(const s of[-1,1]){A(new THREE.SphereGeometry(.03,8,6),bk,s*.09,.78,-.33);A(new THREE.SphereGeometry(.14,10,8),m,s*.3,.38,.05).scale.set(.4,.8,1)}
  A(new THREE.ConeGeometry(.1,.25,8),m,0,.45,.38).rotation.x=Math.PI/2;g.add(body);g.userData={body,mat:m,ch:'D',base:0,limbs:[],hh:.25};return g}
