// Kiểm thử tích hợp giao diện: nạp trang thật (jsdom + three.js thật, chỉ giả lập WebGL), bấm nút, chơi vài nước, đổi giao diện, mở mọi hộp thoại, chạy 4 người/thử thách – không được có lỗi
import fs from 'fs';import vm from 'vm';import {createRequire} from 'module';
let JSDOM;try{({JSDOM}=createRequire(import.meta.url)('jsdom'))}catch{console.log('dom SKIP (npm install để có jsdom)');process.exit(0)}
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
let html=read('public/index.html');const js=html.match(/<script>([\s\S]*)<\/script>\s*<\/body>/)[1];html=html.replace(/<script src=[^>]*><\/script>/g,'').replace(/<script>[\s\S]*<\/script>/,'');
const dom=new JSDOM(html,{url:'http://localhost/',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window,errs=[];
w.addEventListener('error',e=>errs.push('error: '+e.message));w.addEventListener('unhandledrejection',e=>errs.push('reject: '+(e.reason&&e.reason.message)));
w.matchMedia=w.matchMedia||(q=>({matches:false,addEventListener(){},removeEventListener(){}}));w.HTMLCanvasElement.prototype.getContext=()=>new Proxy({},{get:(t,k)=>k==='createLinearGradient'?()=>({addColorStop(){}}):()=>{},set:()=>true});
const ctx=dom.getInternalVMContext(),run=c=>new vm.Script(c).runInContext(ctx);   // vm.Script: const/let toàn cục tồn tại giữa các lần chạy (eval thì không)
run(fs.readFileSync(createRequire(import.meta.url).resolve('three/build/three.min.js'),'utf8'));
w.THREE.WebGLRenderer=class{constructor(){this.domElement=w.document.createElement('canvas');this.shadowMap={}}setPixelRatio(){}setSize(){}render(){}};
run(js);const ev=run,click=id=>w.document.getElementById(id).click(),ok=[],T=(n,c)=>{ok.push(!!c);if(!c)console.log('FAIL',n)};
await sleep(100);T('trang chủ hiện',ev("$('menu').style.display")==='flex');T('có thẻ chế độ',ev("$('modes').children.length")>=15);T('có thẻ giao diện',ev("$('thc').children.length")===6);
click('b1');await sleep(100);T('ván đấu máy bắt đầu',ev("S.t")==='w'&&ev("Object.keys(PM).length")===32&&ev("$('menu').style.display")==='none');
ev("onSq(12);onSq(28)");await sleep(2600);T('đi quân + máy đáp trả',ev("REC.length")>=2&&ev("S.t")==='w');
ev("hint()");T('gợi ý',!!ev("hintM"));ev("undo()");await sleep(200);T('đi lại',ev("REC.length")===0);
for(const th of['war','soldier','classic','flat','neon','staunton']){ev(`$('th').value='${th}';$('th').dispatchEvent(new Event('change'))`);await sleep(30);T('giao diện '+th,ev("Object.keys(PM).length")===32)}
for(const id of['pzbtn','lbbtn','hsbtn','pfbtn','stbtn','hlpbtn','dwbtn','dbtn','vipbtn','uibtn','sbtn','fbtn','fsbtn','brooms'])try{click(id)}catch(e){errs.push(id+': '+e.message)}
ev("document.querySelectorAll('.modal').forEach(m=>m.style.display='none')");
for(const v of['atomic','crazy','duck','fog','threecheck','koth','anti','horde','racing','chess960','skirmish','pawns','rpg']){ev(`$('vr').value='${v}';newGame('ai','w')`);await sleep(40);T('chế độ '+v,ev("Object.keys(PM).length")>0&&!/undefined/.test(ev("$('st').textContent")))}
ev("$('vr').value='fourp';newGame('local','w')");await sleep(80);T('cờ 4 người',ev("G4&&Object.keys(PM4).length")===64);
ev("pzStart(PUZZLES[0])");await sleep(60);T('thử thách',ev("mode")==='puzzle'&&ev("Object.keys(PM).length")>0);
ev("$('vr').value='classic';newGame('local','w')");ev("endGame('w','Đầu hàng!')");await sleep(1100);T('hộp thoại kết thúc',ev("$('over').style.display")==='flex'&&ev("HS.length")>=0);
ev("ROUTES['ui.cycle']();ROUTES['ui.cycle']();ROUTES['ui.cycle']()");T('sáng/tối',ev("document.documentElement.dataset.theme")==='dark'||ev("document.documentElement.dataset.theme")==='light');
console.log('dom',ok.map(Boolean).join(','),errs.length?'\nLỖI:\n'+errs.join('\n'):'');process.exit(ok.every(Boolean)&&!errs.length?0:1);
