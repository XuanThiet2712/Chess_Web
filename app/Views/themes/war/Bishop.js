/* Tượng = pháp sư cưỡi voi: thân, ngà, tai, vòi (vũ khí), 4 chân 2 đốt, kiệu có mái, gậy pha lê */
WAR.B=K=>{const{P,W,G,MT,m,wp}=K,A=(gm,mm,x,y,z,rx,rz)=>K.A(K.body,gm,mm,x,y,z,rx,rz);K.hh=.08;K.atk=[-1.3,0];
  P(G.sp(1,20),MT.el,0,.66,0).scale.set(.34,.34,.62);P(G.sp(.25),MT.el,0,.72,-.58);P(G.sp(.1,10),K.cape,0,.9,-.55);P(G.co(.05,.3,6),MT.el,0,.62,.62,.9);
  for(const s of[-1,1]){P(G.cy(.18,.18,.03),MT.el,s*.28,.76,-.48,0,Math.PI/2);P(G.co(.035,.38,8),MT.iv,s*.12,.52,-.78,-1.2);P(G.sp(.018,6),MT.dk,s*.17,.78,-.77)}
  for(const x of[-.18,.18])for(const z of[-.32,.32])K.limb(x,.5,z,.25,.25,.09,MT.el,(x>0)===(z>0)?1:-1,1);
  P(G.bx(.55,.06,.62),m,0,.99,0);
  K.up=.56;K.human(0);
  for(const x of[-.3,.3])for(const z of[-.28,.28])A(G.cy(.02,.02,.9),MT.gd,x,1.45,z);A(G.co(.46,.24,4),m,0,2.0,0,0,0);A(G.bx(.6,.04,.6),MT.gd,0,1.9,0);
  A(G.cy(.012,.012,.9),MT.dk,.26,1.4,-.12);A(G.sp(.06),K.glow,.26,1.87,-.12);P(G.co(.15,.25,6),m,0,1.18,0);
  wp.position.set(0,.68,-.78);W(G.cy(.07,.04,.5),MT.el,0,-.25,0)};
