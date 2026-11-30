/* ===== CAMERA & INPUT ===== */
let camA=0,camE=.9,camR=13,tA=0,tE=.9,tR=13,down=null,moved=0;
function fit(){const a=$('app'),w=a.clientWidth||innerWidth,h=a.clientHeight||innerHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();tR=w/h<1?19:13}
addEventListener('resize',fit);fit();camR=tR;
const cv=R.domElement;
cv.onpointerdown=e=>{down=[e.clientX,e.clientY];moved=0};
cv.onpointermove=e=>{if(!down)return;const dx=e.clientX-down[0],dy=e.clientY-down[1];moved+=Math.abs(dx)+Math.abs(dy);tA-=dx*.008;tE=Math.max(.25,Math.min(1.45,tE+dy*.006));down=[e.clientX,e.clientY]};
cv.onpointerup=e=>{if(moved<8)G4?on4(pick4(e)):onSq(pick(e));down=null};
cv.onwheel=e=>{tR=Math.max(8,Math.min(24,tR+e.deltaY*.01))};
function pick(e){const rc=new THREE.Raycaster(),r=cv.getBoundingClientRect();rc.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);
 const h=rc.intersectObjects([...tiles,...Object.values(PM)],true);if(!h.length)return-1;let o=h[0].object;
 while(o){if(o.userData.sq!==undefined)return o.userData.sq;const k=Object.keys(PM).find(k=>PM[k]===o);if(k)return+k;o=o.parent}return-1}
