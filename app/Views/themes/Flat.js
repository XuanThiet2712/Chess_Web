/* Views/themes/Flat.js – giao diện 2D thật: quân cờ là sprite vector phẳng (vẽ bằng Canvas) nằm trên bàn nhìn từ trên xuống, luôn đứng thẳng theo hướng nhìn.
   Bàn xanh–kem kiểu cờ trực tuyến, toạ độ ở góc ô. Mọi hoạt ảnh/hiệu ứng 3D khác vẫn dùng được. */
const SPR={},NK2=[[22,88],[22,80],[30,78],[34,60],[30,52],[38,40],[36,32],[40,22],[46,26],[50,16],[56,24],[66,34],[74,50],[70,56],[62,52],[58,56],[66,66],[70,78],[78,80],[78,88]];
function spriteTex(t,c){const key=t+c;if(SPR[key])return SPR[key];const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d');x.scale(2.56,2.56);
  const W=c==='w',fill=W?'#f6efdc':'#33343f',shade=W?'#cbbf9f':'#16171d',line=W?'#2e281c':'#05050a',hi=W?'#ffffff':'#6a6e84';
  x.lineJoin=x.lineCap='round';x.lineWidth=3;const gr=x.createLinearGradient(22,0,78,0);gr.addColorStop(0,hi);gr.addColorStop(.3,fill);gr.addColorStop(1,shade);
  const poly=p=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath()},rr=(a,b,w,h,r)=>{x.beginPath();x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h)},circ=(a,b,r)=>{x.beginPath();x.arc(a,b,r,0,7)};
  const fs=()=>{x.fillStyle=gr;x.fill();x.strokeStyle=line;x.stroke()};
  x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=6;x.shadowOffsetY=3;rr(24,80,52,10,4);fs();rr(30,72,40,10,3);fs();                       // đế chung
  if(t==='P'){poly([[41,50],[59,50],[65,72],[35,72]]);fs();rr(35,44,30,7,3);fs();circ(50,32,12);fs()}
  else if(t==='R'){poly([[36,36],[64,36],[69,72],[31,72]]);fs();poly([[28,14],[28,30],[72,30],[72,14],[63,14],[63,21],[55,21],[55,14],[45,14],[45,21],[37,21],[37,14]]);fs();rr(32,30,36,7,2);fs()}
  else if(t==='B'){poly([[40,50],[60,50],[66,72],[34,72]]);fs();rr(36,44,28,7,3);fs();x.beginPath();x.ellipse(50,30,11,16,0,0,7);fs();circ(50,10,4.5);fs();
    x.beginPath();x.moveTo(45,24);x.lineTo(56,34);x.strokeStyle=line;x.stroke()}
  else if(t==='Q'){poly([[36,50],[64,50],[69,72],[31,72]]);fs();rr(34,46,32,7,3);fs();poly([[28,22],[37,46],[43,24],[50,46],[57,24],[63,46],[72,22],[69,48],[31,48]]);fs();for(const[a,b]of[[28,20],[43,22],[57,22],[72,20],[50,14]]){circ(a,b,4.2);fs()}}
  else if(t==='K'){poly([[36,50],[64,50],[69,72],[31,72]]);fs();rr(34,46,32,7,3);fs();poly([[34,30],[66,30],[70,48],[30,48]]);fs();x.beginPath();x.ellipse(50,30,16,7,0,0,7);fs();rr(46,4,8,22,2);fs();rr(40,10,20,7,2);fs()}
  else{poly(NK2);fs();circ(44,34,2.6);x.fillStyle=line;x.fill();x.beginPath();x.moveTo(52,22);x.quadraticCurveTo(62,30,64,44);x.strokeStyle=line;x.lineWidth=2.4;x.stroke()}
  return SPR[key]=new THREE.CanvasTexture(cv)}
THEMES.flat=function(ch){const c=col(ch),k=ch.toUpperCase(),g=new THREE.Group(),body=new THREE.Group(),spin=new THREE.Group();g.add(body);body.add(spin);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.94,.94),new THREE.MeshBasicMaterial({map:spriteTex(k,c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.07;spin.add(m);
  g.userData={body,spin,mat:new THREE.MeshStandardMaterial(),ch,base:0,hh:.12};return g};
