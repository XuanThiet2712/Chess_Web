/* Vua = hiệp sĩ giáp nặng: giáp ngực + huy hiệu, vai gai, mũ có khe nhìn, vương miện sừng vàng, áo choàng đỏ thẫm, đại kiếm */
WAR.K=K=>{const{P,W,G,MT}=K;K.human();
  P(G.cy(.24,.2,.24),MT.st,0,.78,0);P(G.bx(.12,.12,.03),MT.gd,0,.8,-.2);P(G.bx(.55,.95,.04),MT.red,0,.66,.22,.07);
  for(const x of[-.31,.31]){P(G.sp(.13,12),MT.st,x,.93,0);P(G.co(.04,.2,6),MT.st,x*1.08,1.06,0);P(G.cy(.06,.05,.08),MT.gd,x,.9,0,0,Math.PI/2)}
  P(G.sp(.15,14),MT.st,0,1.04,0).scale.set(1,.95,1);P(G.bx(.18,.03,.02),MT.dk,0,1.02,-.145);
  P(G.to(.15,.035,16),MT.gd,0,1.17,0,Math.PI/2);for(const x of[-.14,.14])P(G.co(.05,.32,6),MT.gd,x,1.3,0,0,x>0?-.45:.45);P(G.sp(.04,8),K.glow,0,1.2,-.14);
  P(G.to(.42,.025),MT.gd,0,.03,0,Math.PI/2);P(G.to(.5,.015),K.glow,0,.05,0,Math.PI/2);
  W(G.bx(.1,1.2,.02),MT.st,0,.52,0);W(G.bx(.04,1.15,.025),K.glow,0,.52,0);W(G.bx(.34,.06,.06),MT.gd,0,0,0);W(G.cy(.02,.02,.16),MT.dk,0,-.1,0);K.scale=1.2};
