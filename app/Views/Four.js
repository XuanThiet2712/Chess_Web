/* Views/Four.js – bàn cờ 4 người 14×14: tái dùng quân Cổ điển, tô màu theo phe. Bàn 8×8 và bàn này luôn hiện luân phiên. */
let B4=null;const T4=[],D4=[],R4=[],PM4={},ROT4=[0,-Math.PI/2,Math.PI,Math.PI/2];
const pos4=i=>new THREE.Vector3((i%14)-6.5,0,6.5-(i/14|0));
function board4(){if(B4)return;B4=new THREE.Group();sc.add(B4);const fr=new THREE.MeshStandardMaterial({color:0x3b2616,roughness:.5});
  for(const[w,d]of[[14,8],[8,14]]){const m=new THREE.Mesh(new THREE.BoxGeometry(w+.6,.3,d+.6),fr);m.position.y=-.2;m.receiveShadow=true;B4.add(m)}
  const gd=new THREE.BoxGeometry(1,.2,1),dg=new THREE.CylinderGeometry(.15,.15,.02,16),rg=new THREE.RingGeometry(.34,.46,28),dm=new THREE.MeshBasicMaterial({color:0x44dd77,transparent:true,opacity:.85}),rm=new THREE.MeshBasicMaterial({color:0xff3344,side:2});
  for(let r=0;r<14;r++)for(let f=0;f<14;f++){if(!ok4(r,f))continue;const i=r*14+f,t=new THREE.Mesh(gd,new THREE.MeshStandardMaterial({color:(r+f)%2?0xead8b4:0x6b4a2f,roughness:.45}));
    t.position.copy(pos4(i));t.position.y=-.1;t.receiveShadow=true;t.userData.sq=i;B4.add(t);T4[i]=t;
    const d=new THREE.Mesh(dg,dm);d.position.copy(pos4(i));d.position.y=.02;d.visible=false;B4.add(d);D4[i]=d;
    const o=new THREE.Mesh(rg,rm);o.rotation.x=-Math.PI/2;o.position.copy(pos4(i));o.position.y=.03;o.visible=false;B4.add(o);R4[i]=o}}
function mode4View(on){board4();B4.visible=on;tiles.forEach(t=>{t.visible=!on});frame.visible=!on;Object.values(PM).forEach(g=>{g.visible=!on});
  for(let q=0;q<64;q++){dots[q].visible=rings[q].visible=false}if(FOGT)FOGT.forEach(m=>{m.visible=false});
  const k=sun.shadow.camera,e=on?11:7;k.left=k.bottom=-e;k.right=k.top=e;k.updateProjectionMatrix();if(COORDS.length)coordsUpdate();tR=on?Math.max(tR,23):($('app').clientWidth/$('app').clientHeight<1?19:13)}
function mk4(p){const g=THEMES.classic(p.t);g.userData.mat.color.setHex(P4HEX[p.c]);g.rotation.y=g.userData.base=ROT4[p.c];return g}
function draw4(){Object.values(PM4).forEach(g=>sc.remove(g));for(const k in PM4)delete PM4[k];G4.S.b.forEach((p,i)=>{if(p){const g=mk4(p);g.position.copy(pos4(i));sc.add(g);PM4[i]=g}})}
function pick4(e){const rc=new THREE.Raycaster(),r=cv.getBoundingClientRect();rc.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);
  const h=rc.intersectObjects([...T4.filter(Boolean),...Object.values(PM4)],true);if(!h.length)return-1;let o=h[0].object;
  while(o){if(o.userData.sq!==undefined)return o.userData.sq;const k=Object.keys(PM4).find(k=>PM4[k]===o);if(k)return+k;o=o.parent}return-1}
