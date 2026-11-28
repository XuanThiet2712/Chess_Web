/* ClockController – đồng hồ cờ. Tạm dừng khi đang chạy hoạt ảnh hoặc đang mở menu. */
const CK={w:0,b:0,on:false,side:'w',t0:0,iv:null};
function clockInit(){clearInterval(CK.iv);const m=+$('tc').value;CK.on=m>0;CK.w=CK.b=m*60000;CK.side='w';CK.t0=performance.now();if(CK.on)CK.iv=setInterval(clockTick,200);clockShow()}
function clockTurn(){CK.side=S.t;clockShow()}
function clockTick(){const n=performance.now(),d=n-CK.t0;CK.t0=n;if(!CK.on||over||busy||$('menu').style.display==='flex')return;
  CK[CK.side]-=d;clockShow();if(CK[CK.side]<=0){CK[CK.side]=0;clockShow();endGame(CK.side==='w'?'b':'w','Hết giờ!')}}
function endGame(w,msg){if(over&&ended)return;over=true;ended=true;busy=false;$('st').textContent=msg+(w?(w==='w'?' Trắng thắng 🏆':' Đen thắng 🏆'):'');onGameEnd(w)}
