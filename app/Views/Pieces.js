const mats={w:new THREE.MeshStandardMaterial({color:0xf3ecda,roughness:.25,metalness:.15}),b:new THREE.MeshStandardMaterial({color:0x2b2b36,roughness:.25,metalness:.4})};
const lathe=(pts,m)=>new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),24),m);
const THEMES={};let theme='classic';/* Vòng màu dưới chân quân: nhận ra phe ngay cả khi quân giống nhau (tắt được trong Cài đặt) */
const RING_G=new THREE.RingGeometry(.37,.45,36),RING_W=new THREE.MeshBasicMaterial({color:0x6fd0ff}),RING_B=new THREE.MeshBasicMaterial({color:0xff7a5c});
function ringed(ch,g){if(!SET.ring||theme==='flat')return g;const r=new THREE.Mesh(RING_G,col(ch)==='w'?RING_W:RING_B);r.rotation.x=-Math.PI/2;r.position.y=.015;g.add(r);return g}
const mk=ch=>ch==='D'?mkDuck():ringed(ch,(THEMES[theme]||THEMES.classic)(ch));
let PM={};
function build(){decals.splice(0).forEach(d=>sc.remove(d));Object.values(PM).forEach(o=>sc.remove(o));PM={};S.b.forEach((p,i)=>{if(p){const g=mk(p);g.position.copy(pos(i));sc.add(g);PM[i]=g}})}
