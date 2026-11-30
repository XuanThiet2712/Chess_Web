/* Hậu = nữ chiến binh: váy giáp, áo choàng, tóc dài, vương miện gai, vai gai vàng, kiếm năng lượng, hào quang dưới chân */
WAR.Q=K=>{const{P,W,G,MT,m}=K;K.human();
  P(G.co(.28,.5,20),m,0,.4,0);P(G.cy(.25,.27,.03,20),MT.gd,0,.17,0);P(G.bx(.44,.8,.03),K.cape,0,.68,.21,.1);
  P(G.cy(.205,.17,.12),MT.gd,0,.8,0);P(G.sp(.04,8),K.glow,0,.76,-.2);
  P(G.bx(.2,.5,.05),MT.hair,0,.88,.11,.1);P(G.sp(.12,12),MT.hair,0,1.03,.03).scale.set(1,.8,1);
  for(let i=0;i<5;i++){const a=i*1.2566;P(G.co(.03,.17,6),MT.gd,Math.sin(a)*.1,1.17,Math.cos(a)*.1)}P(G.to(.105,.015,16),MT.gd,0,1.1,0,Math.PI/2);
  for(const x of[-.26,.26]){P(G.sp(.09,10),MT.gd,x,.88,0);P(G.co(.03,.14,6),MT.gd,x*1.15,.98,0)}
  P(G.to(.4,.02),K.glow,0,.03,0,Math.PI/2);P(G.to(.3,.015),K.glow,0,.06,0,Math.PI/2);
  W(G.bx(.055,.95,.015),K.glow,0,.42,0);W(G.bx(.28,.04,.04),MT.gd,0,.02,0);W(G.cy(.02,.02,.14),MT.dk,0,-.07,0);K.scale=1.06};
