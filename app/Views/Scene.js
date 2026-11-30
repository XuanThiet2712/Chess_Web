/* ===== 3D ===== */
const R=new THREE.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;$('app').appendChild(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);
sc.add(new THREE.HemisphereLight(0xbcd0ff,0x332211,.85));
const sun=new THREE.DirectionalLight(0xfff0d8,1.1);sun.position.set(6,12,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});sun.shadow.camera.updateProjectionMatrix();sc.add(sun);
const rl=new THREE.PointLight(0x5588ff,.7);rl.position.set(-6,5,-6);sc.add(rl);
const frame=new THREE.Mesh(new THREE.BoxGeometry(9.6,.3,9.6),new THREE.MeshStandardMaterial({color:0x3b2616,roughness:.5}));frame.position.y=-.2;frame.receiveShadow=true;sc.add(frame);
const table=new THREE.Mesh(new THREE.CircleGeometry(16,48),new THREE.MeshStandardMaterial({color:0x10141c,roughness:.9}));table.rotation.x=-Math.PI/2;table.position.y=-.36;table.receiveShadow=true;sc.add(table);
const pos=q=>new THREE.Vector3((q&7)-3.5,0,3.5-(q>>3)),tiles=[],dots=[],rings=[];
for(let q=0;q<64;q++){const l=((q>>3)+(q&7))%2===1,t=new THREE.Mesh(new THREE.BoxGeometry(1,.2,1),new THREE.MeshStandardMaterial({color:l?0xead8b4:0x6b4a2f,roughness:.45}));
 t.position.copy(pos(q)).y=-.1;t.receiveShadow=true;t.userData.sq=q;sc.add(t);tiles[q]=t;
 const d=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.02,16),new THREE.MeshBasicMaterial({color:0x44dd77,transparent:true,opacity:.85}));d.position.copy(pos(q)).y=.02;d.visible=false;sc.add(d);dots[q]=d;
 const r=new THREE.Mesh(new THREE.RingGeometry(.34,.46,28),new THREE.MeshBasicMaterial({color:0xff3344,side:2}));r.rotation.x=-Math.PI/2;r.position.copy(pos(q)).y=.03;r.visible=false;sc.add(r);rings[q]=r}
