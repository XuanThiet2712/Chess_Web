/* Giao diện 2D: quân là đồng xu phẳng có ký hiệu, camera nhìn từ trên xuống */
THEMES.flat=function(ch){const c=col(ch),k=ch.toUpperCase(),m=mats[c].clone(),g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d');
 x.fillStyle=c==='w'?'#f4efe0':'#2c2c3a';x.beginPath();x.arc(64,64,62,0,7);x.fill();x.lineWidth=6;x.strokeStyle='#d4a24c';x.stroke();
 x.font='80px "Segoe UI Symbol",serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle=c==='w'?'#1b1b22':'#f4efe0';x.fillText('♚♛♜♝♞♟'['KQRBNP'.indexOf(k)]+'\uFE0E',64,70);
 const o=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.12,40),[m,new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv),roughness:.5}),m]);o.position.y=.06;o.castShadow=true;body.add(o);
 const base=c==='b'?Math.PI:0;g.rotation.y=base;g.userData={body,mat:m,ch,base};return g};
