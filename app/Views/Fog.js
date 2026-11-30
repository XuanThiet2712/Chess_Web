/* Views/Fog.js – Fog of War: chỉ thấy ô quân mình đứng hoặc đi tới được; quân địch ở ô tối bị ẩn. Hết ván thì lộ hết. */
let FOGT=null;
function fogUpdate(){const on=!!S&&K()==='fog'&&mode!=='local'&&!over;
  if(!FOGT){FOGT=[];for(let q=0;q<64;q++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:0x05070c,transparent:true,opacity:.72,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.copy(pos(q));m.position.y=.016;m.visible=false;sc.add(m);FOGT.push(m)}}
  const vs=botSide(),vis=new Set();
  if(on){S.b.forEach((p,q)=>{if(p&&col(p)===vs)vis.add(q)});gen({...S,t:vs,ep:-1}).forEach(m=>vis.add(m.t))}
  for(let q=0;q<64;q++){FOGT[q].visible=on&&!vis.has(q);if(PM[q])PM[q].visible=!on||vis.has(q)}}
