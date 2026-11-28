/* GameController – luồng một ván cờ cho mọi chế độ (chuẩn, biến thể, RPG) */
let S,mode,me='w',over=true,busy=false,sel=-1,selDrop=null,lm=null,LM=[],net=null,hist=0;const myId=Math.random().toString(36).slice(2);
const NOCHK=['rpg','duck','fog','anti','racing'],hill=q=>(K()==='koth'&&[27,28,35,36].includes(q))||(K()==='racing'&&q>=56);
function paint(){fogUpdate();info();const ch=!NOCHK.includes(K())&&chk(S);
  for(let q=0;q<64;q++){let e=hill(q)?0x2a2400:0;if(lm&&(q===lm.f||q===lm.t))e=0x4a3a00;if(q===sel)e=0x8a6a00;if(ch&&S.b[q]===(S.t==='w'?'K':'k'))e=0x990000;tiles[q].material.emissive.setHex(e)}}
function marks(){for(let q=0;q<64;q++){dots[q].visible=rings[q].visible=false}
  const L=S.ph===1?LM:selDrop?LM.filter(m=>m.drop===selDrop):sel>=0?LM.filter(m=>m.f===sel&&!m.drop):[];L.forEach(m=>{(m.cap?rings:dots)[m.t].visible=true})}
function updateStatus(){LM=moves(S);const R=result(S,LM);let t;
  if(R){over=true;t=R.w?`${R.t}! ${R.w==='w'?'Trắng':'Đen'} thắng 🏆`:R.t}
  else t=(S.t==='w'?'Lượt Trắng':'Lượt Đen')+(S.ph===1?' – đặt Vịt 🦆':'')+(!NOCHK.includes(K())&&chk(S)?' – CHIẾU!':'')+(S.ck?` · Chiếu T${S.ck.w}/3 Đ${S.ck.b}/3`:'');
  if(mode==='online')t+=` · Bạn: ${me==='w'?'Trắng':'Đen'}`;$('st').textContent=t;
  if(over&&!ended){ended=true;onGameEnd(R?R.w:null)}hud()}
function newGame(m,c,v=$('vr').value){if(v==='chess960')v+=':'+(1+Math.random()*9e6|0);mode=m;me=c;VAR=v;S=makeState(v);INIT0=S.b.slice();over=false;ended=false;busy=false;sel=-1;selDrop=null;lm=null;hist=0;
  $('log').textContent='';build();tA=c==='b'?Math.PI:0;paint();marks();updateStatus();rpgInit();clockInit();$('menu').style.display='none'}
const mine=()=>!busy&&!over&&(mode==='local'||S.t===me);
async function go(m,remote){busy=true;sel=-1;selDrop=null;marks();
  const p=m.duck?'D':m.drop||S.b[m.f],txt=m.duck?`🦆${sqn(m.t)}`:m.drop?`${p}@${sqn(m.t)}`:`${p.toUpperCase()==='P'?'':p.toUpperCase()}${sqn(m.f)}${m.cap?'×':'→'}${sqn(m.t)}`;
  if(await duel(m))S={...S,t:S.t==='w'?'b':'w',ep:-1};else{await play(m);moveSt(m);S=makeV(S,m)}
  lm=m;paint();const L=$('log');L.textContent+=(S.t==='b'?`${++hist}. `:'      ')+txt+'\n';L.scrollTop=1e5;
  if(net&&netSend&&!remote)netSend('mv',{m:{f:m.f,t:m.t,drop:m.drop,duck:m.duck},st:S});
  busy=false;updateStatus();rpgTurn();clockTurn();if(!over&&mode==='ai'&&S.t!==me)setTimeout(ai,350)}
function ai(){rpgAI();if(over)return;const L=moves(S);if(!L.length)return;go(SEARCH.includes(K())&&!RPG()?aiBest(S,LEVEL()):aiGreedy(L),false)}
function onSq(q){if(q<0||!mine())return;const p=S.b[q];
  if(S.ph===1){const m=LM.find(x=>x.t===q);if(m)go(m,false);return}                                     // Duck: đặt Vịt
  if(selDrop){const m=LM.find(x=>x.drop===selDrop&&x.t===q);if(m){selDrop=null;return go(m,false)}selDrop=null}   // Crazyhouse: thả quân
  if(sel>=0){const m=LM.find(x=>x.f===sel&&x.t===q&&!x.drop);if(m)return go(m,false)}
  sel=p&&p!=='D'&&col(p)===S.t&&(mode==='local'||col(p)===me)?q:-1;paint();marks();hud();if(sel>=0)snd(500,.05,'sine',.05)}
