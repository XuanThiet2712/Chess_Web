/* Views/Coords.js – toạ độ a–h / 1–8 nhỏ ở góc các ô; nhãn luôn đứng thẳng theo hướng nhìn của camera (Bootstrap xoay spin mỗi khung hình). */
const COORDS=[];
function coordTex(txt,onLight){const cv=document.createElement('canvas');cv.width=cv.height=64;const x=cv.getContext('2d');x.font='bold 40px "Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';
  x.fillStyle=onLight?'rgba(30,25,20,.85)':'rgba(255,248,230,.92)';x.fillText(txt,32,34);return new THREE.CanvasTexture(cv)}
function coordsInit(){const add=(sq,txt,dx,dz)=>{const r=sq>>3,f=sq&7,h=new THREE.Group(),spin=new THREE.Group();h.position.copy(pos(sq));h.position.x+=dx;h.position.z+=dz;h.position.y=.106;h.add(spin);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(.2,.2),new THREE.MeshBasicMaterial({map:coordTex(txt,(r+f)%2===1),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;spin.add(m);sc.add(h);COORDS.push({h,spin})};
  for(let i=0;i<8;i++){add(i,'abcdefgh'[i],.34,.34);add(i*8,String(i+1),-.34,-.34)}coordsUpdate()}
function coordsUpdate(){for(const o of COORDS)o.h.visible=!!SET.coords&&!G4}
