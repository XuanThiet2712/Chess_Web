/* Views/themes/Staunton.js – quân cờ 3D kiểu Staunton, RÕ NÉT: ngà vs gỗ mun, đế bậc, mão Hậu/Vua, lỗ khía Tượng, răng cưa Xe và đầu Mã đúc nổi từ hình ngựa thật. */
THEMES.staunton=(()=>{
  const base=[[0,0],[.40,0],[.40,.05],[.37,.09],[.31,.13],[.27,.17]],
    PROF={P:[...base,[.15,.30],[.13,.40],[.21,.44],[.21,.48],[0,.48]],R:[...base,[.20,.30],[.22,.52],[.30,.58],[.30,.80],[0,.80]],B:[...base,[.18,.32],[.12,.58],[.22,.62],[.10,.68],[0,.68]],
      Q:[...base,[.20,.32],[.14,.62],[.24,.76],[.15,.82],[.25,.92],[0,.92]],K:[...base,[.20,.32],[.14,.62],[.24,.78],[.15,.84],[.25,.94],[0,.94]],N:[...base,[.22,.24],[.17,.32],[0,.32]]};
  const NK=[[22,88],[22,80],[30,78],[34,60],[30,52],[38,40],[36,32],[40,22],[46,26],[50,16],[56,24],[66,34],[74,50],[70,56],[62,52],[58,56],[66,66],[70,78],[78,80],[78,88]];   // hình đầu ngựa (cùng dạng với sprite 2D)
  const cache={},G=(k,f)=>cache[k]||(cache[k]=f()),dark=new THREE.MeshStandardMaterial({color:0x1d140d,roughness:.5});
  const lg=k=>G('l'+k,()=>new THREE.LatheGeometry(PROF[k].map(([x,y])=>new THREE.Vector2(x,y)),32)),sph=r=>G('s'+r,()=>new THREE.SphereGeometry(r,18,14)),
    bx=(a,b,c)=>G(`b${a},${b},${c}`,()=>new THREE.BoxGeometry(a,b,c)),tor=(r,t)=>G(`t${r},${t}`,()=>new THREE.TorusGeometry(r,t,10,28)),
    knight=()=>G('N',()=>{const s=new THREE.Shape();NK.forEach(([x,y],i)=>{const X=(x-50)*.0095,Y=(88-y)*.0095+.18;i?s.lineTo(X,Y):s.moveTo(X,Y)});
      const g=new THREE.ExtrudeGeometry(s,{depth:.26,bevelEnabled:true,bevelSize:.022,bevelThickness:.03,bevelSegments:2});g.translate(0,0,-.13);return g});
  return function(ch){const c=col(ch),k=ch.toUpperCase(),m=mats[c].clone(),g=new THREE.Group(),body=new THREE.Group();g.add(body);
    const A=(geo,x=0,y=0,z=0,mm=m)=>{const o=new THREE.Mesh(geo,mm);o.position.set(x,y,z);o.castShadow=true;body.add(o);return o};
    A(lg(k));
    if(k==='P'){A(sph(.17),0,.64);A(tor(.17,.03),0,.46).rotation.x=Math.PI/2}
    if(k==='R')for(let i=0;i<6;i++){const a=i*Math.PI/3;A(bx(.14,.12,.10),Math.sin(a)*.25,.86,Math.cos(a)*.25).rotation.y=a}
    if(k==='B'){A(sph(.16),0,.86).scale.y=1.4;A(bx(.03,.26,.36),0,.88,0,dark).rotation.z=.7;A(sph(.05),0,1.14);A(tor(.16,.028),0,.68).rotation.x=Math.PI/2}
    if(k==='Q'){A(tor(.17,.035),0,.95).rotation.x=Math.PI/2;for(let i=0;i<8;i++){const a=i*Math.PI/4;A(sph(.045),Math.sin(a)*.17,1.02,Math.cos(a)*.17)}A(sph(.065),0,1.08)}
    if(k==='K'){A(tor(.17,.035),0,.97).rotation.x=Math.PI/2;A(bx(.07,.32,.07),0,1.18);A(bx(.22,.07,.07),0,1.23)}
    if(k==='N'){const h=A(knight());h.rotation.y=-Math.PI/2;for(const s of[-1,1])A(sph(.026),s*.13,.70,-.115,dark)}
    const base0=c==='b'?Math.PI:0;g.rotation.y=base0;g.userData={body,mat:m,ch,base:base0};return g}})();
