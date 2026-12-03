/* GameController – luồng một ván cờ cho mọi chế độ (chuẩn, biến thể, RPG, thử thách): đi quân, đi lại, gợi ý, chọn quân phong cấp */
let S,mode,me='w',over=true,busy=false,sel=-1,selDrop=null,lm=null,LM=[],net=null,hist=0,hintM=null;const HIST=[],myId=Math.random().toString(36).slice(2);
const NOCHK=['rpg','duck','fog','anti','racing'],hill=q=>(K()==='koth'&&[27,28,35,36].includes(q))||(K()==='racing'&&q>=56);
function paint(){fogUpdate();info();const ch=!NOCHK.includes(K())&&chk(S);
  for(let q=0;q<64;q++){let e=hill(q)?0x2a2400:0;if(lm&&(q===lm.f||q===lm.t))e=0x4a3a00;if(hintM&&(q===hintM.f||q===hintM.t))e=0x1f6b3a;if(q===sel)e=0x8a6a00;if(ch&&S.b[q]===(S.t==='w'?'K':'k'))e=0x990000;tiles[q].material.emissive.setHex(e)}}
function marks(){for(let q=0;q<64;q++){dots[q].visible=rings[q].visible=false}
  const L=S.ph===1?LM:selDrop?LM.filter(m=>m.drop===selDrop):sel>=0?LM.filter(m=>m.f===sel&&!m.drop):[];L.forEach(m=>{(m.cap?rings:dots)[m.t].visible=m.cap||SET.dots})}
function updateStatus(){LM=moves(S);const R=result(S,LM);let t;
  if(R){over=true;t=R.w?`${R.t}! ${R.w==='w'?'Trắng':'Đen'} thắng 🏆`:R.t}
  else t=(S.t==='w'?'Lượt Trắng':'Lượt Đen')+(S.ph===1?' – đặt Vịt 🦆':'')+(!NOCHK.includes(K())&&chk(S)?' – CHIẾU!':'')+(S.ck?` · Chiếu T${S.ck.w}/3 Đ${S.ck.b}/3`:'');
  if(mode==='puzzle'&&!over)t=`🧩 Thử thách #${PZ.p.id} · Trắng chiếu hết trong ${PZ.rem} nước`;
  if(mode==='online')t+=` · Bạn: ${me==='w'?'Trắng':'Đen'}`;$('st').textContent=t;
  if(over&&!ended){ended=true;if(mode==='puzzle')pzEnd(!!(R&&R.w==='w'));else{onGameEnd(R?R.w:null);hsRecord(R,t);gameOverModal(R,t)}}hud()}
function newGame(m,c,v=$('vr').value){end4();if(v==='fourp')return new4(m==='local'?'local':'ai');if(v==='chess960')v+=':'+(1+Math.random()*9e6|0);mode=m;me=c;VAR=v;S=makeState(v);INIT0=S.b.slice();over=false;ended=false;busy=false;sel=-1;selDrop=null;lm=null;hintM=null;hist=0;
  HIST.length=0;REC.length=0;assisted=false;LASTDELTA='';PZ=null;if(RP&&RP.iv)clearInterval(RP.iv);$('rp').style.display='none';$('over').style.display='none';$('log').textContent='';
  build();tA=c==='b'?Math.PI:0;paint();marks();updateStatus();rpgInit();clockInit();$('menu').style.display='none'}
const mine=()=>!busy&&!over&&(mode==='local'||S.t===me||mode==='puzzle');
async function go(m,remote){
  if(mode==='puzzle'&&!remote){if(!puzzleMoveOk(S,m,PZ.rem)){PZ.fails++;toast('❌ Chưa đúng – thử nước khác');sel=-1;paint();marks();return}PZ.rem--}
  busy=true;sel=-1;selDrop=null;hintM=null;marks();
  if(mode!=='online'&&!RPG())HIST.push({S,lm,hist,log:$('log').textContent,rec:REC.length});
  const p=m.duck?'D':m.drop||S.b[m.f],txt=m.duck?`🦆${sqn(m.t)}`:m.drop?`${p}@${sqn(m.t)}`:`${p.toUpperCase()==='P'?'':p.toUpperCase()}${sqn(m.f)}${m.cap?'×':'→'}${sqn(m.t)}${m.pr?'='+m.pr:''}`;
  if(await duel(m))S={...S,t:S.t==='w'?'b':'w',ep:-1};else{await play(m);moveSt(m);S=makeV(S,m)}
  REC.push({...m});lm=m;paint();const L=$('log');L.textContent+=(S.t==='b'?`${++hist}. `:'      ')+txt+'\n';L.scrollTop=1e5;
  if(net&&netSend&&!remote)netSend('mv',{m:{f:m.f,t:m.t,drop:m.drop,duck:m.duck,pr:m.pr},st:S});
  if(SET.flip&&mode==='local')tA=S.t==='w'?0:Math.PI;
  busy=false;updateStatus();rpgTurn();clockTurn();
  if(!over&&mode==='ai'&&S.t!==me)setTimeout(aiMove,350);
  if(!over&&mode==='puzzle'&&S.t==='b')setTimeout(()=>go(puzzleDefense(S),true),550)}
function aiMove(){rpgAI();if(over||mode!=='ai')return;const L=moves(S);if(!L.length)return;go(SEARCH.includes(K())&&!RPG()?aiBest(S,LEVEL()):aiGreedy(L),false)}
function undo(){if(G4||busy||!HIST.length||mode==='online'||mode==='puzzle'||mode==='replay'||RPG())return;let h;
  if(mode==='ai'){do{h=HIST.pop()}while(HIST.length&&!(h.S.t===me&&!h.S.ph))}else h=HIST.pop();
  S=h.S;lm=h.lm;hist=h.hist;$('log').textContent=h.log;REC.length=h.rec;over=false;ended=false;assisted=true;hintM=null;sel=-1;selDrop=null;build();paint();marks();updateStatus();clockTurn();$('over').style.display='none'}
function hint(){if(!mine()||(mode==='local'&&0))return;assisted=true;const m=mode==='puzzle'?puzzleWinMove(S,PZ.rem):SEARCH.includes(K())&&!RPG()?aiBest(S,2):aiGreedy(LM);if(!m)return;
  hintM=m;paint();toast('💡 Gợi ý: '+(m.drop?m.drop+'@'+sqn(m.t):m.duck?'đặt Vịt '+sqn(m.t):sqn(m.f)+' → '+sqn(m.t)))}
function promoAsk(L){const el=$('promob');el.innerHTML='';for(const m of L){const b=document.createElement('button');b.textContent=GLYPH[m.pr];b.style.color=S.t==='w'?'#f4efe0':'#e8837a';b.onclick=()=>{$('promo').style.display='none';go(m,false)};el.appendChild(b)}$('promo').style.display='flex'}
function onSq(q){if(q<0||!mine())return;const p=S.b[q];
  if(S.ph===1){const m=LM.find(x=>x.t===q);if(m)go(m,false);return}                                     // Duck: đặt Vịt
  if(selDrop){const m=LM.find(x=>x.drop===selDrop&&x.t===q);if(m){selDrop=null;return go(m,false)}selDrop=null}   // Crazyhouse: thả quân
  if(sel>=0){const L=LM.filter(x=>x.f===sel&&x.t===q&&!x.drop);if(L.length===1)return go(L[0],false);if(L.length>1)return SET.autoQ?go(L.find(x=>x.pr==='Q'),false):promoAsk(L)}
  sel=p&&p!=='D'&&col(p)===S.t&&(mode==='local'||mode==='puzzle'||col(p)===me)?q:-1;paint();marks();hud();if(sel>=0)snd(500,.05,'sine',.05)}
