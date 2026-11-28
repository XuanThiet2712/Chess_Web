/* Xe = xe tăng: bánh xích + 5 bánh lăn mỗi bên, thân dốc, tháp pháo, nắp hầm, chỉ huy, ăng-ten, nòng pháo giật khi bắn */
WAR.R=K=>{const{P,W,G,MT,m,wp}=K;K.hh=.02;K.atk=[.3,-.3];
  for(const x of[-.37,.37]){P(G.bx(.17,.2,.92),MT.dk,x,.15,0);P(G.bx(.19,.05,.95),MT.st,x,.27,0);
    for(const z of[-.34,-.17,0,.17,.34]){const h=new THREE.Group();h.position.set(x,.13,z);K.A(h,G.cy(.085,.085,.19,12),MT.st,0,0,0,0,Math.PI/2);K.A(h,G.cy(.04,.04,.21,8),MT.dk,0,0,0,0,Math.PI/2);K.body.add(h);K.limbs.push([h,1,1,null])}}
  P(G.bx(.56,.2,.86),m,0,.32,0);P(G.bx(.5,.08,.3),m,0,.4,-.44,.45);P(G.bx(.5,.1,.2),m,0,.38,.46,-.3);
  P(G.cy(.22,.26,.17,20),m,0,.52,.04);P(G.cy(.12,.12,.04,12),MT.st,0,.62,.1);P(G.sp(.06),MT.sk,0,.66,.1);
  P(G.cy(.005,.005,.5,6),MT.dk,.2,.85,.25);P(G.sp(.05),MT.gd,0,.44,-.3);
  wp.position.set(0,.52,-.12);W(G.cy(.04,.045,.55,12),MT.st,0,0,-.3,Math.PI/2);W(G.cy(.06,.06,.1,12),MT.dk,0,0,-.62,Math.PI/2)};
