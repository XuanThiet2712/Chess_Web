const mats={w:new THREE.MeshStandardMaterial({color:0xf3ecda,roughness:.25,metalness:.15}),b:new THREE.MeshStandardMaterial({color:0x2b2b36,roughness:.25,metalness:.4})};
const lathe=(pts,m)=>new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),24),m);
const THEMES={};let theme='classic';const mk=ch=>ch==='D'?mkDuck():(THEMES[theme]||THEMES.classic)(ch);
let PM={};
function build(){decals.splice(0).forEach(d=>sc.remove(d));Object.values(PM).forEach(o=>sc.remove(o));PM={};S.b.forEach((p,i)=>{if(p){const g=mk(p);g.position.copy(pos(i));sc.add(g);PM[i]=g}})}
