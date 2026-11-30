THEMES.classic=function(ch){const c=col(ch),k=ch.toUpperCase(),m=mats[c].clone(),g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const add=o=>{o.castShadow=true;body.add(o);return o},bs=[[0,0],[.38,0],[.38,.08],[.3,.14]];
 const pf={P:[...bs,[.17,.4],[.24,.46],[0,.48]],R:[...bs,[.24,.2],[.22,.6],[.34,.66],[.34,.86],[0,.86]],N:[...bs,[.22,.3],[.2,.5],[0,.5]],B:[...bs,[.16,.35],[.26,.42],[.14,.6],[0,.6]],Q:[...bs,[.2,.4],[.3,.5],[.16,.8],[.28,.95],[0,.95]],K:[...bs,[.2,.4],[.3,.5],[.18,.85],[.28,.95],[0,.95]]};
 add(lathe(pf[k],m));const S=(r,y)=>{const o=add(new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m));o.position.y=y;return o};
 if(k==='P')S(.17,.62);
 if(k==='B'){S(.17,.78).scale.y=1.4;S(.06,1.05)}
 if(k==='Q'){const t=add(new THREE.Mesh(new THREE.TorusGeometry(.2,.04,8,16),m));t.rotation.x=Math.PI/2;t.position.y=.98;S(.07,1.1)}
 if(k==='K'){const a=add(new THREE.Mesh(new THREE.BoxGeometry(.1,.36,.1),m)),b2=add(new THREE.Mesh(new THREE.BoxGeometry(.3,.1,.1),m));a.position.y=1.15;b2.position.y=1.2}
 if(k==='N'){const h=add(new THREE.Mesh(new THREE.BoxGeometry(.28,.6,.36),m));h.position.set(0,.75,.05);h.rotation.x=.3;const n=add(new THREE.Mesh(new THREE.BoxGeometry(.2,.2,.34),m));n.position.set(0,.72,-.25);
  for(const x of[-.08,.08]){const e=add(new THREE.Mesh(new THREE.ConeGeometry(.05,.15,6),m));e.position.set(x,1.1,.08)}}
 const base=c==='b'?Math.PI:0;g.rotation.y=base;g.userData={body,mat:m,ch,base};return g};
