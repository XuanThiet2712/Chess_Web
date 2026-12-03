/* HudController – thanh người chơi (tên, quân bị ăn, đồng hồ), âm thanh, thông báo nhanh */
const GLYPH={P:'♟',N:'♞',B:'♝',R:'♜',Q:'♛'};let MUTE=false,INIT0=[],ended=false;
const botSide=()=>mode==='local'?'w':me;
const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return(s/60|0)+':'+String(s%60).padStart(2,'0')};
function toast(t){const d=$('toast');d.textContent=t;d.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>d.classList.remove('on'),3400)}
function lostOf(color){const cnt=a=>{const c={};a.forEach(p=>{if(p&&col(p)===color){const k=p.toUpperCase();c[k]=(c[k]||0)+1}});return c},a=cnt(INIT0),b=cnt(S.b);let s='';
  for(const k of'QRBNP')for(let i=0;i<(a[k]||0)-(b[k]||0);i++)s+=GLYPH[k];return s}
function clockShow(){const bs=botSide(),ts=bs==='w'?'b':'w';$('kb').style.display=$('kt').style.display=CK.on?'':'none';if(CK.on){$('kb').textContent=fmt(CK[bs]);$('kt').textContent=fmt(CK[ts])}}
function chip(){const m=MODES.find(x=>x[0]===K()),how={ai:'Đấu máy',local:'2 người',online:'Online',puzzle:'Thử thách',replay:'Xem lại'}[mode];
  $('modechip').textContent=G4?'👥 4 người · '+{ai:'đấu máy',local:'4 người 1 máy',online:'online'}[G4.m]:(m?m[1]+' '+m[2]:'')+(how?' · '+how:'')}
function hud(){chip();if(!S||G4)return;const bs=botSide(),ts=bs==='w'?'b':'w';
  $('nb').textContent=PF.d.name+(isVip()?' 👑':'');$('nt').textContent=mode==='ai'?'Máy · '+['','Dễ','Vừa','Khó'][LEVEL()]:mode==='online'?'Đối thủ online':mode==='puzzle'?'Thế cờ thử thách':mode==='replay'?'Xem lại ván':'Người chơi 2';
  $('cb').textContent=lostOf(ts);$('cb').className='cap '+ts;$('ct').textContent=lostOf(bs);$('ct').className='cap '+bs;      // mình ăn được quân đối phương
  $('pb').classList.toggle('on',!over&&S.t===bs);$('pt').classList.toggle('on',!over&&S.t===ts);clockShow();pocketRender();evalBar()}
function pocketRender(){const on=K()==='crazy'&&S&&S.pk;$('pk').style.display=$('pkt').style.display=on?'flex':'none';if(!on)return;const bs=botSide(),ts=bs==='w'?'b':'w';
  const fill=(side,el,click)=>{el.innerHTML='';for(const p of'QRBNP'){const n=S.pk[side][p],b=document.createElement('button');b.className='pkb'+(click&&selDrop===p?' on':'');b.disabled=!n;b.innerHTML=`${GLYPH[p]}<small>${n}</small>`;b.style.color=side==='w'?'#f4efe0':'#e8837a';
    if(click)b.onclick=()=>{if(!mine()||S.t!==side)return;selDrop=selDrop===p?null:p;sel=-1;paint();marks();pocketRender()};el.appendChild(b)}};
  fill(bs,$('pk'),true);fill(ts,$('pkt'),false)}
const toggleSound=()=>{MUTE=!MUTE;ico('sbtn',MUTE?'mute':'sound')};

/* Thanh lợi thế (Trắng ở dưới): vật chất + vị trí từ evalPos; ẩn ở Solo RPG */
function evalBar(){const el=$('evb');if(!S||G4||RPG()||mode==='puzzle'){el.style.display='none';return}el.style.display='block';
  const v=(S.t==='w'?1:-1)*evalPos(S);$('evf').style.height=(50+50*Math.tanh(v/500)).toFixed(1)+'%';el.title='Lợi thế: '+(v/100).toFixed(1)}
