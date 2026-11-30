/* Tốt = lính bộ binh: mũ sắt, giáp ngực, giáo, khiên tròn, ba lô */
WAR.P=K=>{const{P,W,G,MT}=K;K.human();
  P(G.sp(.135),MT.st,0,1.04,0).scale.set(1,.8,1);P(G.cy(.15,.15,.02),MT.st,0,1.0,0);P(G.bx(.02,.07,.02),MT.st,0,.98,-.13);
  P(G.bx(.26,.2,.04),MT.st,0,.76,-.14);P(G.bx(.2,.3,.08),MT.lea,0,.74,.16);
  W(G.cy(.014,.014,1.1),MT.dk,0,.15,0);W(G.co(.04,.16,8),MT.st,0,.78,0);W(G.sp(.025,8),MT.gd,0,.5,0);
  K.sh=P(G.cy(.16,.16,.03),MT.st,-.34,.66,-.12,Math.PI/2);K.scale=.88};
