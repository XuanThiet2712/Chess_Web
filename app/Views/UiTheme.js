/* Views/UiTheme.js – giao diện Sáng/Tối/Tự động + màu nhấn; đồng bộ cả mặt bàn 3D. */
const ACCENTS={gold:['#e0b157','#1b1305'],blue:['#5aa2ff','#06182e'],green:['#4fd18b','#05231a'],violet:['#a98bff','#150a33'],rose:['#ff7aa8','#32101e']};
const isDark=()=>SET.ui==='dark'||(SET.ui==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
function applyUi(){const dark=isDark(),r=document.documentElement,[a,f]=ACCENTS[SET.accent]||ACCENTS.gold;r.dataset.theme=dark?'dark':'light';r.dataset.layout=SET.layout;r.dataset.compact=SET.compact?'1':'0';setTimeout(()=>{if(typeof fit==='function')fit()},0);r.style.setProperty('--ac',a);r.style.setProperty('--acfg',f);
  table.material.color.setHex(dark?0x10141c:0xcdd4e4);const ic=SET.ui==='auto'?'auto':dark?'moon':'sun';ico('uibtn',ic);ico('uibtn2',ic)}
const cycleUi=()=>{SET.ui={auto:'dark',dark:'light',light:'auto'}[SET.ui]||'auto';setSave();applyUi()};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(SET.ui==='auto')applyUi()});
